import { PrismicNextImage, type PrismicNextImageProps } from "@prismicio/next";

/**
 * A Prismic image that stays on Prismic's CDN.
 *
 * The CDN does not set cookies. A browser that is signed in to Prismic
 * still sends that session's cookies (`prismic-auth`, `SESSION`, `did`,
 * Hotjar) with an ordinary image request, and Lighthouse counts them as
 * third-party cookies. Anonymous CORS loads the picture and leaves the
 * cookies off. Prismic's CDN answers those requests with
 * `Access-Control-Allow-Origin: *`.
 */
export function PrismicImage({
  crossOrigin = "anonymous",
  ...props
}: PrismicNextImageProps) {
  return <PrismicNextImage {...props} crossOrigin={crossOrigin} />;
}
