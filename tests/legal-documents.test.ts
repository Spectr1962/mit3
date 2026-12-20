import { describe, expect, it } from "vitest";
import {
  ACTIVE_LEGAL_DOCUMENTS,
  OFFER_DOCUMENT_CONFIG,
  PRIVACY_DOCUMENT_CONFIG,
  PRIVACY_POLICY_CONTENT,
  PUBLIC_OFFER_CONTENT,
} from "../src/lib/legal-documents";

describe("published legal documents", () => {
  it("uses the supplied operator details and retention term in the active privacy version", () => {
    const activePolicyVersions = ACTIVE_LEGAL_DOCUMENTS.filter(
      (document) => document.docType === "PRIVACY_POLICY_152FZ",
    );

    expect(activePolicyVersions).toHaveLength(1);
    expect(activePolicyVersions[0]?.versionCode).toBe(
      PRIVACY_DOCUMENT_CONFIG.version,
    );
    expect(activePolicyVersions[0]?.contentMd).toBe(PRIVACY_POLICY_CONTENT);
    expect(PRIVACY_DOCUMENT_CONFIG.effectiveDate).toBe("21 декабря 2026 года");
    expect(PRIVACY_POLICY_CONTENT).toContain("Ларионов Игорь Владиславович");
    expect(PRIVACY_POLICY_CONTENT).toContain("772878167587");
    expect(PRIVACY_POLICY_CONTENT).toContain("г. Москва");
    expect(PRIVACY_POLICY_CONTENT).toContain("larionov.main@gmail.com");
    expect(PRIVACY_POLICY_CONTENT).toContain(PRIVACY_DOCUMENT_CONFIG.retention);
  });

  it("seeds the published NPD offer version and contains no draft placeholders", () => {
    const activeOffer = ACTIVE_LEGAL_DOCUMENTS.find(
      (document) => document.docType === "PUBLIC_OFFER_NPD",
    );

    expect(activeOffer?.versionCode).toBe(OFFER_DOCUMENT_CONFIG.version);
    expect(activeOffer?.contentMd).toBe(PUBLIC_OFFER_CONTENT);
    expect(OFFER_DOCUMENT_CONFIG.effectiveDate).toBe("21 декабря 2026 года");

    for (const content of [PRIVACY_POLICY_CONTENT, PUBLIC_OFFER_CONTENT]) {
      expect(content).not.toMatch(
        /\[(?:ОБЯЗАТЕЛЬНО|TODO)|черновик|для юридической проверки/i,
      );
    }
  });
});
