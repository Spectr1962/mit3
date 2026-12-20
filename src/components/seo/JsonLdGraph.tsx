import React from "react";

interface JsonLdBundleProps {
  canonicalUrl: string;
  title: string;
  description: string;
  startPriceRub?: number;
  updatedAt?: Date;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
}

export function JsonLdGraph({ bundle }: { bundle: JsonLdBundleProps }) {
  const canonicalUrl = bundle.canonicalUrl;
  const offer = bundle.startPriceRub
    ? {
        "@type": "Offer",
        priceCurrency: "RUB",
        price: bundle.startPriceRub,
        url: canonicalUrl,
      }
    : undefined;
  const dateModified = bundle.updatedAt?.toISOString();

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
        ...(dateModified ? { dateModified } : {}),
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: bundle.title,
        description: bundle.description,
        provider: {
          "@type": "Organization",
          name: "MIT3 Digital & MarTech",
          url: "https://mit3.ru",
        },
        areaServed: { "@type": "Country", name: "Russia" },
        ...(offer ? { offers: offer } : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: bundle.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
