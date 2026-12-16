import { describe, expect, it } from "vitest";
import { isNewsletterEmail, newsletterSource } from "./newsletter";

describe("isNewsletterEmail", () => {
  it("accepts a normal address", () => {
    expect(isNewsletterEmail("  peggy@example.com ")).toBe(true);
  });

  it("rejects a blank or incomplete address", () => {
    expect(isNewsletterEmail("")).toBe(false);
    expect(isNewsletterEmail("peggy@example")).toBe(false);
    expect(isNewsletterEmail("not an email")).toBe(false);
  });
});

describe("newsletterSource", () => {
  it("allows the quiz, the price-check form, and nothing else yet", () => {
    expect(newsletterSource("provider-quiz")).toBe("provider-quiz");
    expect(newsletterSource("price-check")).toBe("price-check");
    expect(newsletterSource("trusted-providers")).toBeNull();
    expect(newsletterSource(null)).toBeNull();
  });
});
