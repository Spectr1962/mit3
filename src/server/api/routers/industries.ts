import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const industriesRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.industryNode.findMany({
      where: { level: 1 },
      include: {
        bridges: {
          where: { complianceChecked: true },
          include: { bundle: { select: { slug: true, title: true } } },
          orderBy: { rolloutBatch: "asc" },
        },
      },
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

  getBridgePage: publicProcedure
    .input(
      z.object({
        industrySlug: z.string(),
        solutionSlug: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const industry = await ctx.db.industryNode.findUnique({
        where: { slug: input.industrySlug },
      });
      if (!industry) return null;

      const bundle = await ctx.db.bundle.findUnique({
        where: { slug: input.solutionSlug },
      });
      if (!bundle) return null;

      const bridge = await ctx.db.nicheSolutionBridge.findUnique({
        where: {
          industryUid_bundleUid: {
            industryUid: industry.uid,
            bundleUid: bundle.uid,
          },
        },
      });
      if (!bridge) return null;

      return { industry, bundle, bridge };
    }),
});
