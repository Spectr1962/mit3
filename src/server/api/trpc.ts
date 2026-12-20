import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { ZodError } from "zod";
import { db } from "../db";
import {
  checkZeroBurnKnowledgeAccess,
  CP_SESSION_COOKIE_NAME,
  extractIpSubnet,
  hashUserAgent,
  hasWorkspacePermission,
  verifyControlPlaneCookieValue,
  type GlobalRoleKey,
  type WorkspacePermission,
  type WorkspaceRoleKey,
} from "../domain/security";

export interface SessionUser {
  id: string;
  email: string | null;
  telegramChatId: string | null;
  role: GlobalRoleKey;
}

export const createTRPCContext = async (opts: { headers: Headers }) => {
  const cookieHeader = opts.headers.get("cookie") ?? "";
  const cookiesMap = Object.fromEntries(
    cookieHeader.split(";").map((part) => {
      const idx = part.indexOf("=");
      if (idx === -1) return ["", ""];
      return [
        part.slice(0, idx).trim(),
        decodeURIComponent(part.slice(idx + 1).trim()),
      ];
    }),
  );

  const cpCookieVal = cookiesMap[CP_SESSION_COOKIE_NAME];
  const impWsId = cookiesMap["mit3_impersonate_ws"] ?? null;
  const sessUserId = cookiesMap["mit3_session"];

  let resolvedUser: SessionUser | null = null;
  if (sessUserId) {
    const dbUser = await db.user.findUnique({
      where: { id: sessUserId },
      select: { id: true, email: true, telegramChatId: true, role: true },
    });
    if (dbUser) {
      resolvedUser = {
        id: dbUser.id,
        email: dbUser.email,
        telegramChatId: dbUser.telegramChatId,
        role: dbUser.role as GlobalRoleKey,
      };
    }
  }

  return {
    db,
    user: resolvedUser,
    headers: opts.headers,
    cpCookieValue: cpCookieVal,
    impersonatedWorkspaceId: impWsId,
  };
};

export type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError:
          error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createCallerFactory = t.createCallerFactory;
export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

const enforceUserIsAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Требуется вход в систему",
    });
  }
  return next({ ctx: { ...ctx, user: ctx.user } });
});

export const protectedProcedure = t.procedure.use(enforceUserIsAuthed);

export function createWorkspaceProcedure(
  requiredPermission?: WorkspacePermission,
) {
  return protectedProcedure.use(async ({ ctx, type, getRawInput, next }) => {
    const rawInput = (await getRawInput()) as
      { workspaceId?: string } | undefined;
    const workspaceId = rawInput?.workspaceId;

    if (!workspaceId || typeof workspaceId !== "string") {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Не передан идентификатор рабочего пространства",
      });
    }

    const isImpersonating =
      ctx.user.role === "SUPERADMIN" &&
      ctx.impersonatedWorkspaceId === workspaceId;

    if (isImpersonating && type === "mutation") {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Мутации запрещены в режиме Read-Only Impersonation",
      });
    }

    const workspace = await ctx.db.clientWorkspace.findUnique({
      where: { id: workspaceId },
      select: {
        id: true,
        isPaidActive: true,
        scaleTier: true,
        infraTier: true,
        upgradeCreditRub: true,
      },
    });

    if (!workspace) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Рабочее пространство не найдено",
      });
    }

    let memberRole: WorkspaceRoleKey | null = null;
    if (isImpersonating) {
      memberRole = "OWNER";
    } else {
      const membership = await ctx.db.workspaceMember.findUnique({
        where: { workspaceId_userId: { workspaceId, userId: ctx.user.id } },
        select: { role: true },
      });
      memberRole = (membership?.role as WorkspaceRoleKey | undefined) ?? null;
    }

    if (!memberRole) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Нет доступа к данному кабинету",
      });
    }

    if (
      requiredPermission &&
      !hasWorkspacePermission(memberRole, requiredPermission)
    ) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Недостаточно прав для этого действия",
      });
    }

    return next({
      ctx: { ...ctx, workspace, memberRole, isImpersonating },
    });
  });
}

export const paidWorkspaceProcedure = createWorkspaceProcedure(
  "workspace:manage_knowledge_rag",
).use(({ ctx, next }) => {
  const gate = checkZeroBurnKnowledgeAccess({
    role: ctx.memberRole,
    isPaidActive: ctx.workspace.isPaidActive,
  });
  if (!gate.allowed) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message:
        "Загрузка базы знаний RAG доступна после оплаты стартового пакета",
    });
  }
  return next({ ctx });
});

export const controlPlaneProcedure = protectedProcedure.use(
  async ({ ctx, next, type }) => {
    if (ctx.user.role !== "SUPERADMIN") {
      throw new TRPCError({ code: "NOT_FOUND" });
    }

    if (type === "mutation" && ctx.impersonatedWorkspaceId) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Мутации запрещены в режиме Read-Only Impersonation",
      });
    }

    const secret = process.env.CP_SESSION_SECRET;
    const ownerTgId = process.env.OWNER_TELEGRAM_ID;
    if (!secret || !ownerTgId) {
      throw new TRPCError({ code: "NOT_FOUND" });
    }
    const ipSubnet = extractIpSubnet(
      ctx.headers.get("x-forwarded-for") ?? ctx.headers.get("x-real-ip"),
    );
    const uaHash = await hashUserAgent(ctx.headers.get("user-agent"));

    const check = await verifyControlPlaneCookieValue({
      cookieValue: ctx.cpCookieValue,
      secret,
      expectedOwnerTelegramId: ownerTgId,
      currentIpSubnet: ipSubnet,
      currentUaHash: uaHash,
    });

    if (!check.valid) {
      throw new TRPCError({ code: "NOT_FOUND" });
    }

    return next({
      ctx: {
        ...ctx,
        cpSession: check.payload!,
        cpCookieName: CP_SESSION_COOKIE_NAME,
      },
    });
  },
);
