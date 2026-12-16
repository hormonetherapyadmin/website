/**
 * Sources the newsletter route will tag. `provider-quiz` is the clinic
 * quiz. `price-check` is the menopausepricecheck.com chart form. The
 * trusted-providers signup is a later slice. Add its source here when
 * that slice is built, and post to the same route.
 */
export const NEWSLETTER_SOURCES = ["provider-quiz", "price-check"] as const;

export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number];

/** What the quiz may say after the route responds. */
export type NewsletterResult =
  "pending" | "already" | "subscribed" | "unavailable";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isNewsletterEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function newsletterSource(value: unknown): NewsletterSource | null {
  if (typeof value !== "string") return null;
  return NEWSLETTER_SOURCES.find((source) => source === value) ?? null;
}
