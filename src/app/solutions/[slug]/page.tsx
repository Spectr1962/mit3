import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { BundleDetailClient } from "~/components/solutions/BundleDetailClient";
import { JsonLdGraph } from "~/components/seo/JsonLdGraph";

export const dynamic = "force-dynamic";

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = await api.bundles.getBySlug({ slug });

  if (!bundle) {
    notFound();
  }

  return (
    <>
      <JsonLdGraph bundle={bundle} />
      <BundleDetailClient bundle={bundle} />
    </>
  );
}
