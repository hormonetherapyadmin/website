import { describe, expect, it } from "vitest";
import { isPriceCheckPathAllowed } from "./price-check-routes";

describe("price-check paths", () => {
  it("keeps the one page, the sitemap, and the signup route", () => {
    expect(isPriceCheckPathAllowed("/")).toBe(true);
    expect(isPriceCheckPathAllowed("/sitemap.xml")).toBe(true);
    expect(isPriceCheckPathAllowed("/robots.txt")).toBe(true);
    expect(isPriceCheckPathAllowed("/api/newsletter")).toBe(true);
    expect(isPriceCheckPathAllowed("/price-check-lost")).toBe(true);
  });

  it("keeps the publish webhook and edit link, not preview", () => {
    expect(isPriceCheckPathAllowed("/api/revalidate")).toBe(true);
    expect(isPriceCheckPathAllowed("/api/edit")).toBe(true);
    expect(isPriceCheckPathAllowed("/api/preview")).toBe(false);
    expect(isPriceCheckPathAllowed("/api/exit-preview")).toBe(false);
  });

  it("leaves hub pages off the domain", () => {
    expect(isPriceCheckPathAllowed("/provider-quiz")).toBe(false);
    expect(isPriceCheckPathAllowed("/post/alloy-review")).toBe(false);
    expect(isPriceCheckPathAllowed("/search")).toBe(false);
    expect(isPriceCheckPathAllowed("/hrt-price-comparison-chart")).toBe(false);
  });
});
