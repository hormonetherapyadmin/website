import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PriceCheckOutline } from "./outline";

describe("price-check outline", () => {
  it("names the hub in bold text and does not link it", () => {
    const html = renderToStaticMarkup(<PriceCheckOutline />);
    expect(html).toContain("<strong>HormoneTherapyHub.com</strong>");
    expect(html).not.toMatch(/href="[^"]*hormonetherapyhub/i);
    expect(html).toContain("Find My HRT Match");
    expect(html).toContain("Ideal Monthly Budget");
    expect(html).toContain("Email me the chart");
  });
});
