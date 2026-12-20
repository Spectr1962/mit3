import type { Metadata } from "next";
import { LegalDocumentPage } from "~/components/legal/LegalDocumentPage";
import {
  OFFER_DOCUMENT_CONFIG,
  PUBLIC_OFFER_CONTENT,
} from "~/lib/legal-documents";

export const metadata: Metadata = {
  title: "Публичная оферта — MIT3",
  robots: { index: false, follow: false },
};

export default function PublicOfferPage() {
  return (
    <LegalDocumentPage
      title="Публичная оферта на оказание услуг MIT3"
      documentName="Публичная оферта"
      version={OFFER_DOCUMENT_CONFIG.version}
      effectiveDate={OFFER_DOCUMENT_CONFIG.effectiveDate}
      content={PUBLIC_OFFER_CONTENT}
    />
  );
}
