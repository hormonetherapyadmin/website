/**
 * Paths the price-check domain may serve. Every other path is a 404.
 * Preview is off here: a published edit goes live through the webhook.
 */
export function isPriceCheckPathAllowed(pathname: string): boolean {
  if (
    pathname === "/" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname === "/slice-simulator" ||
    pathname === "/price-check-lost"
  ) {
    return true;
  }
  return (
    pathname === "/api/newsletter" ||
    pathname === "/api/revalidate" ||
    pathname === "/api/edit"
  );
}
