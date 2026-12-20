import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { db } from "~/server/db";

const LoginSchema = z.object({
  email: z.string().email(),
  companyName: z.string().max(150).optional(),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Введите корректный Email" }, { status: 400 });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const ownerEmail = (process.env.OWNER_EMAIL ?? "").trim().toLowerCase();
  const isOwner = Boolean(ownerEmail && email === ownerEmail);

  const user = await db.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      role: isOwner ? "SUPERADMIN" : "USER",
      telegramChatId: isOwner ? (process.env.OWNER_TELEGRAM_ID ?? null) : null,
    },
  });

  let membership = await db.workspaceMember.findFirst({
    where: { userId: user.id },
    select: { workspaceId: true },
  });

  if (!membership) {
    const ws = await db.clientWorkspace.create({
      data: {
        slug: `ws-${Date.now().toString(36)}`,
        companyName: parsed.data.companyName?.trim() || `Проект ${email.split("@")[0]}`,
        members: {
          create: { userId: user.id, role: "OWNER" },
        },
      },
    });
    membership = { workspaceId: ws.id };
  }

  const response = NextResponse.json({
    ok: true,
    userId: user.id,
    role: user.role,
    workspaceId: membership.workspaceId,
  });

  response.cookies.set("mit3_session", user.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 30 * 24 * 3600,
  });

  return response;
}
