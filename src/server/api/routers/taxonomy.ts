import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const taxonomyRouter = createTRPCRouter({
  getDomains: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.taxonomyNode.findMany({
      where: { level: 1, lifecycleStage: "active" },
      orderBy: { treePath: "asc" },
    });
  }),

  getBuilderCatalog: publicProcedure.query(async ({ ctx }) => {
    const [domains, categories, services, bundles] = await Promise.all([
      ctx.db.taxonomyNode.findMany({
        where: { level: 1, lifecycleStage: "active" },
        orderBy: { treePath: "asc" },
      }),
      ctx.db.taxonomyNode.findMany({
        where: { level: 2, lifecycleStage: "active" },
        orderBy: { treePath: "asc" },
      }),
      ctx.db.taxonomyNode.findMany({
        where: { level: { in: [3, 4] }, lifecycleStage: { in: ["active", "beta"] } },
        orderBy: { treePath: "asc" },
      }),
      ctx.db.bundle.findMany({
        where: { lifecycleStage: { in: ["active", "beta"] } },
        orderBy: { uid: "asc" },
      }),
    ]);

    const bundleOptions = bundles.map((b) => ({
      uid: b.uid,
      title: `[Пакет] ${b.title}`,
      semanticSummary: b.semanticSummary,
      artifact: b.artifact,
      startPriceRub: Math.max(25000, b.passThroughCost + b.aiValueBase),
      treePath: b.treePath,
      parentUid: b.primaryParentUid,
    }));

    const serviceOptions = services.map((s) => ({
      uid: s.uid,
      title: s.title,
      semanticSummary: s.semanticSummary,
      artifact: s.artifact ?? "Фиксированный артефакт по стандарту MIT3",
      startPriceRub: s.startPriceRub,
      treePath: s.treePath,
      parentUid: s.primaryParentUid ?? "",
    }));

    return {
      domains,
      categories,
      options: [...bundleOptions, ...serviceOptions],
    };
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
