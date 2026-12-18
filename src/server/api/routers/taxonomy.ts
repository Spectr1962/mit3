import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const taxonomyRouter = createTRPCRouter({
  getDomains: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.taxonomyNode.findMany({
      where: { level: 1, lifecycleStage: "active" },
      orderBy: { treePath: "asc" },
    });
  }),

  getByParent: publicProcedure
    .input(z.object({ parentUid: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.taxonomyNode.findMany({
        where: {
          primaryParentUid: input.parentUid,
          lifecycleStage: { in: ["active", "beta"] },
        },
        orderBy: { treePath: "asc" },
      });
    }),
});
