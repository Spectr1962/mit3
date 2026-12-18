import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";

const ipHits = new Map<string, { count: number; resetAt: number }>();

const DemoInputSchema = z.object({
  industryUid: z.string().min(1),
  userInput: z
    .string()
    .trim()
    .min(3, "Слишком короткий запрос (минимум 3 символа)")
    .max(300, "Максимум 300 символов для демо-режима"),
});

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const record = ipHits.get(ip);

  if (record && record.resetAt > now) {
    if (record.count >= 5) {
      return NextResponse.json(
        {
          error:
            "Превышен лимит демо-запросов (5 в час). Оставьте заявку для полного теста.",
        },
        { status: 429 },
      );
    }
    record.count += 1;
  } else {
    ipHits.set(ip, { count: 1, resetAt: now + 3600_000 });
  }

  const body: unknown = await req.json().catch(() => null);
  const parsed = DemoInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Некорректный запрос" },
      { status: 400 },
    );
  }

  const industry = await db.industryNode.findUnique({
    where: { uid: parsed.data.industryUid },
  });

  if (!industry) {
    return NextResponse.json({ error: "Отрасль не найдена" }, { status: 404 });
  }

  const sanitizedInput = parsed.data.userInput.replace(/[<>]/g, "");

  const reply = [
    `Предварительный AI-разбор для направления «${industry.title}» по вашему запросу («${sanitizedInput}»):`,
    `• Сценарий: ${industry.aiHookTitle ?? "Автоматическая квалификация и расчёт сметы за 15 секунд"}.`,
    `• Требования комплаенса РФ (2026): ${industry.complianceRules}.`,
    `• Рекомендуемый трек старта: пакеты ${industry.entryBundles.join(", ").toUpperCase()} с интеграцией в CRM и передачей заявки менеджеру.`,
  ].join("\n\n");

  return NextResponse.json({
    ok: true,
    reply,
    recommendedBundleUid: industry.entryBundles[0] ?? "bnd_005",
  });
}
