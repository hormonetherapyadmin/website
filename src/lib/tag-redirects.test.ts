import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { WIX_REDIRECTS } from "../migration/wix-redirects";
import {
  BLOG_CATEGORY_REDIRECT,
  BLOG_PAGE_REDIRECT,
  TAG_ARCHIVE_REDIRECT,
  TAG_REDIRECTS,
  WIX_SITEMAP_REDIRECTS,
  tagRedirectRules,
} from "./tag-redirects";

const require = createRequire(import.meta.url);
const { pathToRegexp } = require("next/dist/compiled/path-to-regexp") as {
  pathToRegexp: (
    path: string,
    keys: unknown[],
    options: { strict: boolean; sensitive: boolean; delimiter: string },
  ) => RegExp;
};

function matches(source: string, path: string) {
  return pathToRegexp(source, [], {
    strict: true,
    sensitive: false,
    delimiter: "/",
  }).test(path);
}

describe("tag archives", () => {
  const rules = tagRedirectRules();

  it("sends the indexed sleep tags to the sleep-cream review", () => {
    expect(rules).toEqual(
      expect.arrayContaining([
        {
          source: "/blog/tags/menopause-sleep",
          destination:
            "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
          permanent: true,
        },
        {
          source: "/blog/tags/perimenopause-sleep",
          destination:
            "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
          permanent: true,
        },
      ]),
    );
  });

  it("puts archive patterns after the exact tags and leaves a CMS path to the CMS", () => {
    const patterns = [
      TAG_ARCHIVE_REDIRECT.source,
      BLOG_CATEGORY_REDIRECT.source,
      BLOG_PAGE_REDIRECT.source,
    ];
    expect(rules.slice(-patterns.length).map((rule) => rule.source)).toEqual(
      patterns,
    );
    const withoutSleep = tagRedirectRules(
      new Set(["/blog/tags/menopause-sleep", BLOG_PAGE_REDIRECT.source]),
    );
    expect(
      withoutSleep.some((rule) => rule.source === "/blog/tags/menopause-sleep"),
    ).toBe(false);
    expect(
      withoutSleep.some((rule) => rule.source === BLOG_PAGE_REDIRECT.source),
    ).toBe(false);
    expect(withoutSleep.at(-1)?.source).toBe(BLOG_CATEGORY_REDIRECT.source);
  });

  it("is one hop, and only the archive patterns are patterns", () => {
    const sources = rules.map((rule) => rule.source);
    const patterns = new Set([
      TAG_ARCHIVE_REDIRECT.source,
      BLOG_CATEGORY_REDIRECT.source,
      BLOG_PAGE_REDIRECT.source,
    ]);
    expect(new Set(sources).size).toBe(sources.length);
    const cmsSources = new Set(WIX_REDIRECTS.map((rule) => rule.from));
    for (const rule of rules) {
      expect(rule.permanent).toBe(true);
      expect(rule.destination.startsWith("/blog/tags")).toBe(false);
      expect(rule.destination.startsWith("/blog/categories")).toBe(false);
      expect(rule.destination.startsWith("/blog/page")).toBe(false);
      expect(sources).not.toContain(rule.destination);
      expect(cmsSources.has(rule.destination)).toBe(false);
      expect(rule.source.includes(":")).toBe(patterns.has(rule.source));
    }
    for (const rule of TAG_REDIRECTS)
      expect(rule.reason.trim().length).toBeGreaterThan(0);
  });

  it("matches tag archives and leaves posts and the blog alone", () => {
    const pattern = TAG_ARCHIVE_REDIRECT.source;
    expect(matches(pattern, "/blog/tags")).toBe(true);
    expect(matches(pattern, "/blog/tags/menopause-sleep")).toBe(true);
    expect(matches(pattern, "/blog/tags/estrogen-face-creams-2aaf3d6e")).toBe(
      true,
    );
    expect(matches(pattern, "/blog")).toBe(false);
    expect(matches(pattern, "/blog/categories/formulations-dosages")).toBe(
      false,
    );
    expect(
      matches(
        pattern,
        "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
      ),
    ).toBe(false);

    const sleep = rules.find(
      (rule) => rule.source === "/blog/tags/menopause-sleep",
    );
    expect(sleep).toBeDefined();
    expect(matches(sleep!.source, "/blog/tags/menopause-sleep")).toBe(true);
    expect(matches(sleep!.source, "/blog/tags/perimenopause-sleep")).toBe(
      false,
    );
  });

  it("sends Wix category and page archives to the blog", () => {
    expect(BLOG_CATEGORY_REDIRECT.destination).toBe("/blog");
    expect(BLOG_PAGE_REDIRECT.destination).toBe("/blog");
    expect(matches(BLOG_CATEGORY_REDIRECT.source, "/blog/categories")).toBe(
      true,
    );
    expect(
      matches(
        BLOG_CATEGORY_REDIRECT.source,
        "/blog/categories/formulations-dosages",
      ),
    ).toBe(true);
    expect(
      matches(
        BLOG_CATEGORY_REDIRECT.source,
        "/blog/categories/comparisons-1-1",
      ),
    ).toBe(true);
    expect(matches(BLOG_PAGE_REDIRECT.source, "/blog/page")).toBe(true);
    expect(matches(BLOG_PAGE_REDIRECT.source, "/blog/page/2")).toBe(true);
    expect(matches(BLOG_CATEGORY_REDIRECT.source, "/blog")).toBe(false);
    expect(matches(BLOG_PAGE_REDIRECT.source, "/blog")).toBe(false);
    expect(
      matches(BLOG_PAGE_REDIRECT.source, "/blog/tags/menopause-sleep"),
    ).toBe(false);
  });

  it("sends the three Wix sitemaps to the site sitemap", () => {
    for (const rule of WIX_SITEMAP_REDIRECTS) {
      expect(rules).toContainEqual({
        source: rule.source,
        destination: "/sitemap.xml",
        permanent: true,
      });
      expect(matches(rule.source, rule.source)).toBe(true);
    }
    expect(rules.some((rule) => rule.source === "/sitemap.xml")).toBe(false);
    expect(matches("/pages-sitemap.xml", "/sitemap.xml")).toBe(false);
  });
});
