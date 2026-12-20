import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";

const dbMocks = vi.hoisted(() => ({
  settingFindUnique: vi.fn(),
  settingUpdate: vi.fn(),
  nicheFindMany: vi.fn(),
  nicheFindUnique: vi.fn(),
  nicheUpdateMany: vi.fn(),
  eventFindUnique: vi.fn(),
  eventFindMany: vi.fn(),
  eventUpsert: vi.fn(),
}));

vi.mock("~/server/db", () => ({
  db: {
    systemSetting: {
      findUnique: dbMocks.settingFindUnique,
      update: dbMocks.settingUpdate,
    },
    nicheSolutionPage: {
      findMany: dbMocks.nicheFindMany,
      findUnique: dbMocks.nicheFindUnique,
      updateMany: dbMocks.nicheUpdateMany,
    },
    webhookEventLog: {
      findUnique: dbMocks.eventFindUnique,
      findMany: dbMocks.eventFindMany,
      upsert: dbMocks.eventUpsert,
    },
  },
}));

import { POST } from "~/app/api/cron/drip-feed/route";
import SolutionDetailPage from "~/app/solutions/[slug]/page";

const validFaqs = [
  {
    q: "Сколько стоит запуск?",
    a: "Базовая стоимость указана в составе пакета.",
  },
  {
    q: "За какой срок запускается решение?",
    a: "Срок запуска согласуется до начала работ.",
  },
  {
    q: "Что входит в передачу проекта?",
    a: "Передаются настройки и инструкции по проекту.",
  },
];

const nicheRecord = {
  id: "niche-record-1",
  fullSlug: "stomatologiya/ai-sales-system",
  h1Title: "Система продаж с AI-ботом для стоматологии",
  directAnswerBox:
    "Решение для стоматологии помогает принимать обращения, систематизировать первичные вопросы и передавать заявки сотрудникам. Состав и сроки работ согласуются перед запуском.",
  faqJson: validFaqs,
  updatedAt: new Date("2026-12-20T12:00:00.000Z"),
  industry: {
    name: "Стоматология",
    macroSector: { uid: "sec_build" },
  },
  bundle: {
    slug: "ai-sales-system",
    status: "ACTIVE",
    title: "Система продаж с AI-ботом",
    subtitle: "Пакет для организации обработки обращений.",
    basePriceRub: 95000,
    slaDays: 10,
    tierBadge: "Growth",
    items: [
      {
        id: "bundle-item-1",
        service: {
          title: "Настройка обработки обращений",
          deliverableText: "Настроенный сценарий передачи обращений.",
        },
      },
    ],
  },
  dripStatus: "PUBLISHED",
};

const originalCronSecret = process.env.CRON_SECRET;
const originalIndexNowKey = process.env.INDEXNOW_KEY;
let claimedStatus: string;

describe("Drip-Feed publication route and public solution rendering", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.CRON_SECRET = "test-cron-secret";
    process.env.INDEXNOW_KEY = "test-indexnow-key-1234";
    claimedStatus = "QUEUED";

    dbMocks.settingFindUnique.mockResolvedValue({
      valueJson: {
        enabled: true,
        nextRunAt: "2026-01-01T00:00:00.000Z",
        intervalMinutes: 1440,
      },
    });
    dbMocks.settingUpdate.mockResolvedValue({});
    dbMocks.nicheFindMany.mockResolvedValue([nicheRecord]);
    dbMocks.nicheFindUnique.mockResolvedValue(nicheRecord);
    dbMocks.nicheUpdateMany.mockImplementation(async (args) => {
      if (claimedStatus !== "QUEUED" || args.where.dripStatus !== "QUEUED") {
        return { count: 0 };
      }
      claimedStatus = args.data.dripStatus;
      return { count: 1 };
    });
    dbMocks.eventFindUnique.mockResolvedValue(null);
    dbMocks.eventFindMany.mockResolvedValue([]);
    dbMocks.eventUpsert.mockResolvedValue({});
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 200 })),
    );
  });

  afterEach(() => {
    if (originalCronSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = originalCronSecret;
    if (originalIndexNowKey === undefined) delete process.env.INDEXNOW_KEY;
    else process.env.INDEXNOW_KEY = originalIndexNowKey;
    vi.unstubAllGlobals();
  });

  it("atomically claims a queued niche page once and serves that exact content at its submitted URL", async () => {
    let findManyCalls = 0;
    let releaseCandidates: () => void = () => {};
    const bothRequestsSelected = new Promise<void>((resolve) => {
      releaseCandidates = resolve;
    });
    dbMocks.nicheFindMany.mockImplementation(async () => {
      findManyCalls += 1;
      if (findManyCalls === 2) releaseCandidates();
      await bothRequestsSelected;
      return [nicheRecord];
    });

    const makeRequest = () =>
      new NextRequest("http://localhost/api/cron/drip-feed", {
        method: "POST",
        headers: { authorization: "Bearer test-cron-secret" },
      });
    const [firstResponse, secondResponse] = await Promise.all([
      POST(makeRequest()),
      POST(makeRequest()),
    ]);
    const firstBody = (await firstResponse.json()) as {
      publishedCount: number;
      indexNowResults: Array<{ url: string; status: string }>;
    };
    const secondBody = (await secondResponse.json()) as {
      publishedCount: number;
      indexNowResults: Array<{ url: string; status: string }>;
    };
    const published = [firstBody, secondBody].flatMap(
      (body) => body.indexNowResults,
    );
    const publishedResult = published.find(
      (result) => result.status === "SUBMITTED",
    );

    expect(firstBody.publishedCount + secondBody.publishedCount).toBe(1);
    expect(dbMocks.nicheUpdateMany).toHaveBeenCalledTimes(2);
    expect(published).toHaveLength(1);
    expect(publishedResult?.url).toBe(
      "https://mit3.ru/solutions/stomatologiya~ai-sales-system",
    );
    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(1);

    const routeSlug = new URL(publishedResult?.url ?? "").pathname
      .split("/")
      .at(-1);
    const page = await SolutionDetailPage({
      params: Promise.resolve({ slug: routeSlug ?? "" }),
    });
    const html = renderToStaticMarkup(page);

    expect(dbMocks.nicheFindUnique).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { fullSlug: "stomatologiya/ai-sales-system" },
      }),
    );
    expect(html).toContain(nicheRecord.h1Title);
    expect(html).toContain(nicheRecord.directAnswerBox);
    expect(html).toContain("application/ld+json");
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain(publishedResult?.url);
  });
});
