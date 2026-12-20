import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";
import { sanitizeTextFromPdn } from "~/server/domain/security";

const DemoHookSchema = z.object({
  industrySlug: z.string().min(1),
  userMessage: z.string().min(1).max(600),
});

export async function POST(request: NextRequest) {
  const killSwitch = await db.systemSetting.findUnique({ where: { key: "enable_niche_ai_demos" } });
  const enabled = (killSwitch?.valueJson as { enabled?: boolean } | undefined)?.enabled !== false;
  if (!enabled) {
    return NextResponse.json({ error: "Демо-режим временно приостановлен" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = DemoHookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const industry = await db.industryNode.findUnique({
    where: { slug: parsed.data.industrySlug },
    include: { macroSector: true },
  });

  if (!industry) {
    return NextResponse.json({ error: "Отрасль не найдена" }, { status: 404 });
  }

  const sanitizedInput = sanitizeTextFromPdn(parsed.data.userMessage);
  const reply = [
    `Предварительный AI-разбор для направления «${industry.name}» по вашему запросу («${sanitizedInput}»):`,
    `• Сценарий: ${industry.aiHookTitle ?? "Автоматическая квалификация и расчёт сметы за 15 секунд"}.`,
    `• Сектор экономики: ${industry.macroSector.name} (средний чек ниши: ${industry.avgCheckLabel ?? "от 100 тыс. ₽"}).`,
    `• Рекомендуемый старт: экспресс-диагностика или запуск PWA-витрины с интеграцией в CRM и Telegram.`,
  ].join("\n");

  return NextResponse.json({ ok: true, reply }, { status: 200 });
}
