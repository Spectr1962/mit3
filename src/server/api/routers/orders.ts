import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

function verifyAdminKey(secret: string) {
  const expected = process.env.ADMIN_SECRET ?? process.env.CRON_SECRET;
  if (!expected || secret !== expected) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Неверный ключ доступа администратора",
    });
  }
}

export const ordersRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        clientName: z.string().min(1).max(120).optional(),
        clientPhone: z.string().min(6).max(32),
        clientEmail: z.string().email().optional().or(z.literal("")),
        scaleTier: z.enum(["T1_Solo", "T2_Small", "T3_Mid", "T4_Enterprise"]),
        infraStage: z.enum(["I0_Zero", "I1_Basic", "I2_CRM", "I3_Enterprise"]),
        industryUid: z.string().optional(),
        items: z.array(
          z.object({
            uid: z.string(),
            title: z.string(),
            price: z.number().int().nonnegative(),
            quantity: z.number().int().positive().default(1),
            isAutoAddedPrerequisite: z.boolean().optional(),
          }),
        ),
        totalAmountRub: z.number().int().min(25000),
        attributionJson: z.record(z.string(), z.string()).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const order = await ctx.db.order.create({
        data: {
          clientName: input.clientName ?? null,
          clientPhone: input.clientPhone,
          clientEmail: input.clientEmail?.trim() ? input.clientEmail.trim() : null,
          scaleTier: input.scaleTier,
          infraStage: input.infraStage,
          industryUid: input.industryUid ?? null,
          itemsJson: input.items,
          totalAmountRub: input.totalAmountRub,
          attributionJson: input.attributionJson ?? {},
          status: "new",
        },
      });
      return { id: order.id, status: order.status };
    }),

  getAllAdmin: publicProcedure
    .input(z.object({ adminSecret: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      verifyAdminKey(input.adminSecret);
      return ctx.db.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      });
    }),

  updateStatusAdmin: publicProcedure
    .input(
      z.object({
        adminSecret: z.string().min(1),
        orderId: z.string(),
        status: z.enum(["new", "in_progress", "completed", "cancelled"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      verifyAdminKey(input.adminSecret);
      return ctx.db.order.update({
        where: { id: input.orderId },
        data: { status: input.status },
      });
    }),
});
