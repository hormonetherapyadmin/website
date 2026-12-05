// Wix blog tag archives. They are not pages. Checked against the Wix
// tags API on 2026-12-05 (105 tags) and the 2026-10-08 post export.
//
// A tag whose slug is a live page goes to that page. A tag whose only
// post uses that slug in its address goes to that post. The two sleep
// tags below are the same case: each has one post, the Musely sleep
// cream review, and the slug splits that name with an extra word.
// Every other `/blog/tags/…` address goes to the blog.
//
// These ship from the app, like the quiz move. They are not rows on
// the Redirect document. A CMS row with the same From path wins.

import type { RedirectRule } from "./site-redirects";

export type ExplainedRedirect = RedirectRule & { reason: string };

const page = "The tag slug is the public address of a page.";
const namedPost =
  "The only post on this tag, and the post address contains the tag slug.";
const sleepReview =
  "The only post on this tag is the Musely sleep-cream review.";

export const TAG_REDIRECTS: readonly ExplainedRedirect[] = [
  {
    source: "/blog/tags/bodymatched",
    destination:
      "/post/inner-balance-bodymatched-review-does-finasteride-reduce-facial-hair",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/eye-serum",
    destination:
      "/post/musely-eye-serum-review-can-it-fix-menopausal-dark-circles-wrinkles",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/fountain-hrt",
    destination: "/post/fountain-hrt-vs-winona-vs-midi-health",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/inner-balance",
    destination: "/inner-balance",
    permanent: true,
    reason: page,
  },
  {
    source: "/blog/tags/ivim",
    destination: "/post/ivim-review-hrt-glp-1-menopause-weight-gain",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/menopause-sleep",
    destination:
      "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/musely",
    destination: "/musely",
    permanent: true,
    reason: page,
  },
  {
    source: "/blog/tags/musely-sleep-cream",
    destination:
      "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
    permanent: true,
    reason: sleepReview,
  },
  {
    source: "/blog/tags/mymenopauserx",
    destination: "/mymenopauserx",
    permanent: true,
    reason: page,
  },
  {
    source: "/blog/tags/perimenopause-sleep",
    destination:
      "/post/musely-sleep-well-cream-review-ingredients-fix-menopause-sleep",
    permanent: true,
    reason: sleepReview,
  },
  {
    source: "/blog/tags/proov",
    destination:
      "/post/beyond-standard-blood-work-using-proov-and-mira-tests-for-insights-into-perimenopause",
    permanent: true,
    reason: namedPost,
  },
  {
    source: "/blog/tags/sleep",
    destination: "/sleep",
    permanent: true,
    reason: page,
  },
];

/** Every remaining Wix tag archive, including `/blog/tags` itself. */
export const TAG_ARCHIVE_REDIRECT: ExplainedRedirect = {
  source: "/blog/tags/:slug*",
  destination: "/blog",
  permanent: true,
  reason:
    "Wix tag archive. Tags are not pages. The blog is the list of those posts.",
};

/** Wix category archives, including `/blog/categories` itself. */
export const BLOG_CATEGORY_REDIRECT: ExplainedRedirect = {
  source: "/blog/categories/:slug*",
  destination: "/blog",
  permanent: true,
  reason:
    "Wix category archive. Categories are filters on the blog, not their own pages.",
};

/** Wix numbered blog pages, including `/blog/page` itself. Later pages of this blog are `/blog?page=N`. */
export const BLOG_PAGE_REDIRECT: ExplainedRedirect = {
  source: "/blog/page/:page*",
  destination: "/blog",
  permanent: true,
  reason: "Wix blog pagination. The blog index is /blog.",
};

const wixSitemap = "Wix sitemap. The site sitemap is /sitemap.xml.";

/** The three Wix sitemap files. This site serves one sitemap at /sitemap.xml. */
export const WIX_SITEMAP_REDIRECTS: readonly ExplainedRedirect[] = [
  {
    source: "/pages-sitemap.xml",
    destination: "/sitemap.xml",
    permanent: true,
    reason: wixSitemap,
  },
  {
    source: "/blog-posts-sitemap.xml",
    destination: "/sitemap.xml",
    permanent: true,
    reason: wixSitemap,
  },
  {
    source: "/blog-categories-sitemap.xml",
    destination: "/sitemap.xml",
    permanent: true,
    reason: wixSitemap,
  },
];

function asRule({
  source,
  destination,
  permanent,
}: ExplainedRedirect): RedirectRule {
  return { source, destination, permanent };
}

/** Exact redirects first, then the archive patterns. CMS paths are left out. */
export function tagRedirectRules(
  alreadyClaimed: ReadonlySet<string> = new Set(),
): RedirectRule[] {
  const rules = [...TAG_REDIRECTS, ...WIX_SITEMAP_REDIRECTS]
    .filter((rule) => !alreadyClaimed.has(rule.source))
    .map(asRule);
  for (const pattern of [
    TAG_ARCHIVE_REDIRECT,
    BLOG_CATEGORY_REDIRECT,
    BLOG_PAGE_REDIRECT,
  ]) {
    if (!alreadyClaimed.has(pattern.source)) rules.push(asRule(pattern));
  }
  return rules;
}
