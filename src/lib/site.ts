/**
 * The price-check Vercel project sets this. The hub project leaves it
 * unset. Both builds come from this repo.
 */
export function isPriceCheckSite(): boolean {
  return process.env.NEXT_PUBLIC_SITE === "price-check";
}

const PRICE_CHECK = isPriceCheckSite();

// Canonical origin of the site this build serves. Canonicals always use
// this, even on deploy previews.
export const SITE_URL = PRICE_CHECK
  ? "https://menopausepricecheck.com"
  : "https://www.hormonetherapyhub.com";

export const SITE_NAME = PRICE_CHECK
  ? "Menopause Price Check"
  : "Hormone Therapy Hub";

/** Plain-text name of the hub. The microsite prints it and does not link it. */
export const HUB_DISPLAY_NAME = "HormoneTherapyHub.com";

/** Upper-right button on the hub. The microsite tells people to click it. */
export const HUB_MATCH_BUTTON = "Find My HRT Match";

/**
 * Peggy's existing GA4 measurement ID. The other web stream,
 * G-BH971N6ZDY, is unused.
 */
export const GA_MEASUREMENT_ID = "G-VK8P9CJBX2";

/**
 * Measurement ID for this build. The hub keeps `G-VK8P9CJBX2`. The
 * price-check site loads a new stream in that same property, and only
 * when `PRICE_CHECK_GA_MEASUREMENT_ID` is set. It does not send hub hits.
 */
export function googleAnalyticsId(): string | null {
  if (isPriceCheckSite()) {
    const id = process.env.PRICE_CHECK_GA_MEASUREMENT_ID?.trim();
    return id || null;
  }
  return GA_MEASUREMENT_ID;
}

/** Designer lockups. Color on light pages, white on the dark footer. */
export const BRAND_LOGO = {
  color: "/logos/HTH_Logo_color.svg",
  black: "/logos/HTH_Logo_Black.svg",
  white: "/logos/HTH_Logo_white.svg",
} as const;

export const BRAND_LOGO_WIDTH = 720;
export const BRAND_LOGO_HEIGHT = 144;

export const DISCLOSURE_HREF = "/affiliate-disclosures";

/**
 * Privacy policy. No Page is published here. Wix returned 404, and the
 * live site still does. The quiz consent line links here anyway.
 */
export const PRIVACY_HREF = "/privacy-policy";

/**
 * The public price chart. The quiz email screen calls this the free
 * HRT provider comparison guide. There is no separate PDF.
 */
export const PRICE_COMPARISON_PATH = "/hrt-price-comparison-chart";

/** Peggy's editorial standards page. A Page, not a separate singleton. */
export const HOW_I_REVIEW_HREF = "/how-i-review";

/** Clinic match quiz. Questions stay in code. Results read Brand documents. */
export const QUIZ_PATH = "/provider-quiz";
export const QUIZ_TITLE = "Match me an online provider";

/**
 * The first public address of the quiz. `next.config.ts` redirects it
 * to `QUIZ_PATH`. It stays reserved so a Page cannot occupy it.
 */
export const QUIZ_PREVIOUS_PATH = "/find-your-clinic";

/**
 * Top-level paths the app owns. A Page with one of these UIDs never shows,
 * so search and the sitemap leave the path out. `/blog` is not here until
 * the blog index route exists; until then a Page can be `/blog`.
 * `slice-simulator` is the Page Builder thumbnail route.
 * `provider-quiz` is the clinic quiz. `find-your-clinic` is its old address.
 * `price-check-lost` is the price-check 404 rewrite. It has no page.
 */
export const APP_ROUTE_UIDS: ReadonlySet<string> = new Set([
  "search",
  "sitemap",
  "blog-feed.xml",
  "post",
  "api",
  "mockup",
  "slice-simulator",
  "provider-quiz",
  "find-your-clinic",
  "price-check-lost",
]);
