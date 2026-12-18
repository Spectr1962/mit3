import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { NicheQualifierClient } from "~/components/industries/NicheQualifierClient";
import { JsonLdGraph } from "~/components/seo/JsonLdGraph";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ niche: string; solution: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { niche, solution } = await params;
  const data = await api.industries.getBridgePage({
    industrySlug: niche,
    solutionSlug: solution,
  });

  if (!data) {
    return { title: "Страница не найдена" };
  }

  const isIndexed =
    data.bridge.complianceChecked &&
    data.bridge.indexStatus === "INDEX" &&
    Boolean(data.bridge.publishedAt);

  return {
    title: data.bridge.staticH1,
    description: data.bridge.directAnswerBlock.slice(0, 160),
    alternates: {
      canonical: `https://mit3.ru${niche}/${solution}`,
    },
    robots: isIndexed ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function NicheSolutionBridgePage({ params }: PageProps) {
  const { niche, solution } = await params;
  const data = await api.industries.getBridgePage({
    industrySlug: niche,
    solutionSlug: solution,
  });

  if (!data) {
    notFound();
  }

  const basePrice = Math.max(
    25000,
    data.bundle.passThroughCost + data.bundle.aiValueBase,
  );
  const nichePrice =
    Math.round((basePrice * data.industry.complexityMultiplier) / 1000) * 1000;


  return (
    <>
      <JsonLdGraph
        bundle={{
          slug: `${niche}/${solution}`,
          title: data.bridge.staticH1,
          semanticSummary: data.bridge.directAnswerBlock,
          startPriceRub: nichePrice,
          updatedAt: data.bridge.updatedAt,
        }}
      />
      <NicheQualifierClient
        industry={data.industry}
        bundle={data.bundle}
        bridge={data.bridge}
      />
    </>
  );
}
