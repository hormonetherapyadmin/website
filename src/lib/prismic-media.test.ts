import { describe, expect, it } from "vitest";
import { sameOriginPrismicIcon } from "./prismic-media";

describe("sameOriginPrismicIcon", () => {
  it("keeps a local icon address", () => {
    expect(sameOriginPrismicIcon("/icons/shield.svg")).toBe(
      "/icons/shield.svg",
    );
  });

  it("loads a Prismic CDN icon from this site", () => {
    expect(
      sameOriginPrismicIcon(
        "https://1shr96di.cdn.prismic.io/1shr96di/logo.svg",
      ),
    ).toBe(
      "/_next/image?url=https%3A%2F%2F1shr96di.cdn.prismic.io%2F1shr96di%2Flogo.svg&w=64&q=75",
    );
  });

  it("loads an images.prismic.io icon from this site", () => {
    expect(
      sameOriginPrismicIcon(
        "https://images.prismic.io/1shr96di/shield.png?auto=format,compress",
      ),
    ).toBe(
      "/_next/image?url=https%3A%2F%2Fimages.prismic.io%2F1shr96di%2Fshield.png%3Fauto%3Dformat%2Ccompress&w=64&q=75",
    );
  });
});
