import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }
  return [];
}

export const taxonomyRouter = createTRPCRouter({
  /**
   * 1. Дерево навигации для верхнего меню (7 доменов L1 + категории L2)
   */
  getNavigationTree: publicProcedure.query(async ({ ctx }) => {
    const nodes = await ctx.db.taxonomy_nodes.findMany({
      where: {
        deleted_at: null,
        node_type: { in: ["domain", "category"] },
        lifecycle_stage: { in: ["active", "beta"] },
      },
      orderBy: [{ sort_order: "asc" }, { tree_path: "asc" }],
      select: {
        uid: true,
        primary_parent_uid: true,
        tree_path: true,
        level: true,
        node_type: true,
        slug: true,
        title: true,
        semantic_summary: true,
        lifecycle_stage: true,
        sort_order: true,
      },
    });

    const domains = nodes.filter((n) => n.node_type === "domain");
    const categories = nodes.filter((n) => n.node_type === "category");

    return domains.map((domain) => ({
      ...domain,
      categories: categories.filter(
        (cat) => cat.primary_parent_uid === domain.uid
      ),
    }));
  }),

  /**
   * 2. Справочники фасетных фильтров (fct_01..fct_04)
   */
  getFacets: publicProcedure.query(async ({ ctx }) => {
    const facets = await ctx.db.taxonomy_nodes.findMany({
      where: {
        deleted_at: null,
        node_type: "facet",
        lifecycle_stage: "active",
      },
      orderBy: [{ sort_order: "asc" }, { tree_path: "asc" }],
      select: {
        uid: true,
        slug: true,
        title: true,
        semantic_summary: true,
        synonyms: true,
      },
    });

    return facets.map((f) => ({
      uid: f.uid,
      slug: f.slug,
      title: f.title,
      description: f.semantic_summary,
      options: asStringArray(f.synonyms).map((raw) => {
        const [valSlug, ...labelParts] = raw.split(":");
        return {
          value: `${f.uid}:${(valSlug ?? "").trim()}`,
          slug: (valSlug ?? "").trim(),
          label: labelParts.join(":").trim() || (valSlug ?? "").trim(),
        };
      }),
    }));
  }),

  /**
   * 3. Каталог услуг и пакетов (.strict() Zod + лимит пагинации max(50) по стандарту AppSec 4.4)
   */
  listSolutions: publicProcedure
    .input(
      z
        .object({
          domainTreePath: z.string().max(32).optional(),
          categoryUid: z.string().max(32).optional(),
          categoryTreePath: z.string().max(32).optional(),
          facets: z.array(z.string().max(64)).max(10).optional(),
          nodeTypes: z
            .array(z.enum(["atom", "bundle", "class"]))
            .max(3)
            .default(["atom", "bundle"]),
          includeBeta: z.boolean().default(true),
          search: z.string().trim().max(100).optional(),
          featuredOnly: z.boolean().optional(),
          limit: z.number().int().min(1).max(50).default(24),
          offset: z.number().int().min(0).default(0),
        })
        .strict()
    )
    .query(async ({ ctx, input }) => {
      const stages = input.includeBeta ? ["active", "beta"] : ["active"];

      const candidates = await ctx.db.taxonomy_nodes.findMany({
        where: {
          deleted_at: null,
          node_type: { in: input.nodeTypes },
          lifecycle_stage: { in: stages },
          ...(input.featuredOnly ? { is_featured: true } : {}),
          ...(input.domainTreePath
            ? { tree_path: { startsWith: `${input.domainTreePath}.` } }
            : {}),
        },
        orderBy: [
          { is_featured: "desc" },
          { sort_order: "asc" },
          { tree_path: "asc" },
        ],
        select: {
          uid: true,
          primary_parent_uid: true,
          secondary_parent_uids: true,
          tree_path: true,
          level: true,
          node_type: true,
          lifecycle_stage: true,
          slug: true,
          title: true,
          semantic_summary: true,
          synonyms: true,
          negative_keywords: true,
          artifact: true,
          kpi: true,
          pricing_model: true,
          tier: true,
          allowed_facets: true,
          price_from_kopecks: true,
          duration_days: true,
          is_featured: true,
        },
      });

      const query = input.search?.toLowerCase() ?? "";

      const filtered = candidates.filter((node) => {
        if (input.categoryUid || input.categoryTreePath) {
          const secondary = asStringArray(node.secondary_parent_uids);
          const isDirectChild =
            Boolean(input.categoryUid) &&
            node.primary_parent_uid === input.categoryUid;
          const isInBranch =
            Boolean(input.categoryTreePath) &&
            node.tree_path.startsWith(`${input.categoryTreePath}.`);
          const isSecondary =
            Boolean(input.categoryUid) &&
            secondary.includes(input.categoryUid!);

          if (!isDirectChild && !isInBranch && !isSecondary) {
            return false;
          }
        }

        if (input.facets && input.facets.length > 0) {
          const allowed = asStringArray(node.allowed_facets);
          const matchesAll = input.facets.every((selectedFacet) => {
            const [groupUid] = selectedFacet.split(":");
            return (
              allowed.includes(selectedFacet) ||
              allowed.includes(`${groupUid}:all`)
            );
          });
          if (!matchesAll) return false;
        }

        if (query.length >= 2) {
          const negs = asStringArray(node.negative_keywords).map((s) =>
            s.toLowerCase()
          );
          if (negs.some((stopWord) => query.includes(stopWord))) {
            return false;
          }

          const syns = asStringArray(node.synonyms).map((s) => s.toLowerCase());
          const inTitle = node.title.toLowerCase().includes(query);
          const inSummary = node.semantic_summary.toLowerCase().includes(query);
          const inSynonyms = syns.some((s) => s.includes(query));

          if (!inTitle && !inSummary && !inSynonyms) {
            return false;
          }
        }

        return true;
      });

      const items = filtered.slice(input.offset, input.offset + input.limit);

      return {
        items,
        total: filtered.length,
        hasMore: input.offset + input.limit < filtered.length,
      };
    }),

  /**
   * 4. Детальная карточка услуги/бандла по slug + SEO-метаданные + связанные узлы
   */
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string().min(1).max(160) }).strict())
    .query(async ({ ctx, input }) => {
      const node = await ctx.db.taxonomy_nodes.findFirst({
        where: {
          slug: input.slug,
          deleted_at: null,
        },
      });

      if (!node) return null;

      if (node.lifecycle_stage === "deprecated" && node.replaced_by_uid) {
        const replacement = await ctx.db.taxonomy_nodes.findFirst({
          where: { uid: node.replaced_by_uid, deleted_at: null },
          select: { slug: true, title: true },
        });
        return {
          redirectToSlug: replacement?.slug ?? null,
          node,
          prerequisites: [],
          upsells: [],
          bundleIncludes: [],
        };
      }

      const prereqUids = asStringArray(node.prerequisite_uids);
      const upsellUids = asStringArray(node.upsell_uids);
      const includeUids = asStringArray(node.includes_uids);

      const allRelatedUids = Array.from(
        new Set([...prereqUids, ...upsellUids, ...includeUids])
      );

      const relatedNodes =
        allRelatedUids.length > 0
          ? await ctx.db.taxonomy_nodes.findMany({
              where: {
                uid: { in: allRelatedUids },
                deleted_at: null,
                lifecycle_stage: { in: ["active", "beta"] },
              },
              select: {
                uid: true,
                slug: true,
                title: true,
                semantic_summary: true,
                artifact: true,
                pricing_model: true,
                tier: true,
                price_from_kopecks: true,
                duration_days: true,
                node_type: true,
              },
            })
          : [];

      const byUid = new Map(relatedNodes.map((r) => [r.uid, r]));

      return {
        redirectToSlug: null,
        node,
        prerequisites: prereqUids
          .map((uid) => byUid.get(uid))
          .filter((x): x is NonNullable<typeof x> => Boolean(x)),
        upsells: upsellUids
          .map((uid) => byUid.get(uid))
          .filter((x): x is NonNullable<typeof x> => Boolean(x)),
        bundleIncludes: includeUids
          .map((uid) => byUid.get(uid))
          .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      };
    }),

  /**
   * 5. Выборка для динамической генерации /llms.txt (Стандарт 73_SEO_GEO_Schema, Блок 5)
   */
  getForLlmsTxt: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.taxonomy_nodes.findMany({
      where: {
        deleted_at: null,
        no_index: false,
        lifecycle_stage: "active",
        node_type: { in: ["domain", "category", "atom", "bundle"] },
      },
      orderBy: [{ tree_path: "asc" }],
      select: {
        uid: true,
        tree_path: true,
        node_type: true,
        slug: true,
        title: true,
        semantic_summary: true,
        artifact: true,
        price_from_kopecks: true,
      },
    });
  }),
});
