import { describe, expect, it } from "vitest";
import { leadInputSchema, normalizeContact } from "../src/server/leads/validation";

describe("lead contact validation", () => {
  it.each([
    ["8 (999) 123-45-67", "+79991234567"],
    ["9991234567", "+79991234567"],
    ["+7 999 123 45 67", "+79991234567"],
  ])("normalizes %s to E.164", (input, expected) => {
    expect(normalizeContact(input)).toBe(expected);
  });

  it("keeps a non-phone contact unchanged", () => {
    expect(normalizeContact("@customer")).toBe("@customer");
  });

  it("rejects submission when personal-data consent is absent", () => {
    const result = leadInputSchema.safeParse({
      name: "Иван",
      contact: "89991234567",
      consent: false,
    });

    expect(result.success).toBe(false);
  });
});
