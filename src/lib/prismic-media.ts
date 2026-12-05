const PRISMIC_MEDIA =
  /^https:\/\/(?:images\.prismic\.io|[a-z0-9-]+\.cdn\.prismic\.io)\//i;

/**
 * A CSS mask cannot set `crossorigin`, so a Prismic icon URL would send
 * the same third-party cookies as a plain image request. Serve it from
 * this site instead. Width 64 and quality 75 are in the Next image
 * allow-list.
 */
export function sameOriginPrismicIcon(url: string) {
  if (!PRISMIC_MEDIA.test(url)) return url;
  const params = new URLSearchParams({ url, w: "64", q: "75" });
  return `/_next/image?${params.toString()}`;
}
