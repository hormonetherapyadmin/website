// Server-only environment access. Never import from client components.

export function isIndexingAllowed(): boolean {
  return process.env.ALLOW_INDEXING === "true";
}

// Preview deployments are production builds, so NODE_ENV is not the gate.
// Vercel sets VERCEL_ENV to "production" only for the production deployment.
export function isGoogleAnalyticsEnabled(): boolean {
  return process.env.VERCEL_ENV === "production";
}

export function getPrismicWebhookSecret(): string {
  const secret = process.env.PRISMIC_WEBHOOK_SECRET;
  if (!secret) {
    throw new Error("PRISMIC_WEBHOOK_SECRET is not set");
  }
  return secret;
}

// Optional while the repository API is public. Required once API access is private.
export function getPrismicAccessToken(): string | undefined {
  const token = process.env.PRISMIC_ACCESS_TOKEN;
  if (!token) return undefined;
  return token;
}

const LIST_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * EmailOctopus v2. Both values stay server-side. A missing or malformed
 * pair means the signup route cannot add a contact.
 */
export function getEmailOctopusConfig(): {
  apiKey: string;
  listId: string;
} | null {
  const apiKey = process.env.EMAIL_OCTOPUS_API_KEY?.trim();
  const listId = process.env.EMAIL_OCTOPUS_LIST_ID?.trim();
  if (!apiKey || !listId || !LIST_ID.test(listId)) return null;
  return { apiKey, listId };
}
