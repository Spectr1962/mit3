import type { Metadata } from "next";
import { LegalDocumentPage } from "~/components/legal/LegalDocumentPage";
import {
  PRIVACY_DOCUMENT_CONFIG,
  PRIVACY_POLICY_CONTENT,
} from "~/lib/legal-documents";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных — MIT3",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      title="Политика обработки персональных данных и конфиденциальности"
      documentName="Политика конфиденциальности"
      version={PRIVACY_DOCUMENT_CONFIG.version}
      effectiveDate={PRIVACY_DOCUMENT_CONFIG.effectiveDate}
      content={PRIVACY_POLICY_CONTENT}
    />
  );
}
