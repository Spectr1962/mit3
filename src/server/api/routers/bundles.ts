import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

const SCALE_MULTIPLIERS = {
  T1_Solo: 1.0,
  T2_Small: 1.4,
  T3_Mid: 2.2,
  T4_Enterprise: 3.5,
} as const;

export const bundlesRouter = createTRPCRouter({
  getAll: publicProcedure
    .input(
      z
        .object({
          facet: z.string().optional(),
          includeBeta: z.boolean().default(true),
        })
        .optional(),
    )
    .query(async ({ ctx, input }) => {
      const stages: Array<"active" | "beta"> = input?.includeBeta
        ? ["active", "beta"]
        : ["active"];

      const items = await ctx.db.bundle.findMany({
        where: {
          lifecycleStage: { in: stages },
          ...(input?.facet
            ? {
                OR: [
                  { allowedFacets: { has: "fct_01:all" } },
                  { allowedFacets: { has: `fct_01:${input.facet}` } },
                ],
              }
            : {}),
        },
        orderBy: { uid: "asc" },
      });

      return items.map((b) => ({
        ...b,
        startPriceRub: Math.max(25000, b.passThroughCost + b.aiValueBase),
      }));
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const bundle = await ctx.db.bundle.findUnique({
        where: { slug: input.slug },
      });
      if (!bundle) return null;

      return {
        ...bundle,
        startPriceRub: Math.max(25000, bundle.passThroughCost + bundle.aiValueBase),
      };
    }),

  calculatePrice: publicProcedure
    .input(
      z.object({
        bundleUid: z.string(),
        scaleTier: z.enum(["T1_Solo", "T2_Small", "T3_Mid", "T4_Enterprise"]),
        infraStage: z.enum(["I0_Zero", "I1_Basic", "I2_CRM", "I3_Enterprise"]),
        industryUid: z.string().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const bundle = await ctx.db.bundle.findUnique({
        where: { uid: input.bundleUid },
      });
      if (!bundle) throw new Error("Bundle not found");

      const industry = input.industryUid
        ? await ctx.db.industryNode.findUnique({ where: { uid: input.industryUid } })
        : null;

      const scaleMult = SCALE_MULTIPLIERS[input.scaleTier];
      const nicheMult = industry?.complexityMultiplier ?? 1.15;
      const effectiveNicheMult = input.scaleTier === "T1_Solo" ? 1.0 : nicheMult;

      const rawPrice =
        bundle.passThroughCost +
        Math.round((bundle.aiValueBase * scaleMult * effectiveNicheMult) / 1000) * 1000;

      const bundlePrice = Math.max(25000, rawPrice);

      const prerequisiteAdded =
        input.infraStage === "I0_Zero" && Boolean(bundle.requiredPrerequisiteUid);

      const prerequisitePrice = prerequisiteAdded ? 35000 : 0;

      return {
        bundleUid: bundle.uid,
        bundleTitle: bundle.title,
        bundlePrice,
        prerequisiteAdded,
        prerequisiteUid: prerequisiteAdded ? bundle.requiredPrerequisiteUid : null,
        prerequisitePrice,
        totalPrice: bundlePrice + prerequisitePrice,
      };
    }),
});
