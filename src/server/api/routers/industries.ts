import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const industriesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.industryNode.findMany({
      where: { level: 1 },
      orderBy: { uid: "asc" },
    });
  }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.industryNode.findUnique({
        where: { slug: input.slug },
      });
    }),
});
