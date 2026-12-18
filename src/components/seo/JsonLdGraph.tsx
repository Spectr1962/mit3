interface JsonLdBundleProps {
  slug: string;
  title: string;
  semanticSummary: string;
  startPriceRub: number;
  updatedAt: Date;
}

export function JsonLdGraph({ bundle }: { bundle: JsonLdBundleProps }) {
  const canonicalUrl = `https://mit3.ru{bundle.slug}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: bundle.title,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#direct-answer-box", "h1"],
        },
        dateModified: bundle.updatedAt.toISOString(),
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: bundle.title,
        description: bundle.semanticSummary,
        provider: {
          "@type": "Organization",
          name: "MIT3 Digital & MarTech",
          url: "https://mit3.ru",
          taxID: process.env.NEXT_PUBLIC_COMPANY_INN ?? "",
        },
        areaServed: { "@type": "Country", name: "Russia" },
        offers: {
          "@type": "Offer",
          priceCurrency: "RUB",
          price: bundle.startPriceRub,
          availability: "https://schema.org",
        },
      },
    ],
  };

  const safeJsonLd = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd }}
    />
  );
}
