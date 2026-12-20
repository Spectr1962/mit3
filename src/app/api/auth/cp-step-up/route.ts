import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";
import {
  CP_SESSION_COOKIE_NAME,
  CP_SESSION_TTL_SECONDS,
  createControlPlaneCookieValue,
  extractIpSubnet,
  hashUserAgent,
} from "~/server/domain/security";

const StepUpSchema = z.object({
  code: z.string().min(6).max(32),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = StepUpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Неверный формат кода" }, { status: 400 });
  }

  const expectedCode = process.env.CP_STEP_UP_DEV_CODE;
  const secret = process.env.CP_SESSION_SECRET ?? "";
  const ownerTgId = process.env.OWNER_TELEGRAM_ID ?? "";

  if (!secret || !ownerTgId || !expectedCode || parsed.data.code.trim() !== expectedCode) {
    return NextResponse.json({ error: "Код не принят" }, { status: 403 });
  }

  const adminUser = await db.user.upsert({
    where: { telegramChatId: ownerTgId },
    update: { role: "SUPERADMIN" },
    create: {
      telegramChatId: ownerTgId,
      email: process.env.OWNER_EMAIL ?? "founder@mit3.ru",
      role: "SUPERADMIN",
    },
  });

  const nowUnix = Math.floor(Date.now() / 1000);
  const ipSubnet = extractIpSubnet(request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip"));
  const uaHash = await hashUserAgent(request.headers.get("user-agent"));

  const cookieValue = await createControlPlaneCookieValue(
    {
      userId: adminUser.id,
      telegramChatId: ownerTgId,
      ipSubnet,
      uaHash,
      expiresAtUnix: nowUnix + CP_SESSION_TTL_SECONDS,
    },
    secret
  );

  await db.adminAuditLog.create({
    data: {
      actorUserId: adminUser.id,
      actionType: "CP_STEP_UP_ACTIVATED",
      ipSubnet,
      userAgent: (request.headers.get("user-agent") ?? "unknown").slice(0, 256),
      metadata: { method: "step_up_code" },
    },
  });

  const response = NextResponse.json({ ok: true, redirectTo: "/workspace/cp" });
  response.cookies.set("mit3_session", adminUser.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 24 * 3600,
  });
  response.cookies.set(CP_SESSION_COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    maxAge: CP_SESSION_TTL_SECONDS,
  });

  return response;
}
