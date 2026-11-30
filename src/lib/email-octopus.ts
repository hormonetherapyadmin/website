import { getEmailOctopusConfig } from "@/lib/env";
import {
  isNewsletterEmail,
  type NewsletterResult,
  type NewsletterSource,
} from "@/lib/newsletter";

const CONTACTS = "https://api.emailoctopus.com/lists";

/**
 * Adds one pending contact. A 409 means the address is already on the
 * list, including imported subscribers. This does not send a campaign.
 */
export async function addNewsletterContact(
  email: string,
  source: NewsletterSource,
  fetchImpl: typeof fetch = fetch,
): Promise<NewsletterResult> {
  const config = getEmailOctopusConfig();
  const address = email.trim();
  if (!config || !isNewsletterEmail(address)) return "unavailable";

  let response: Response;
  try {
    response = await fetchImpl(`${CONTACTS}/${config.listId}/contacts`, {
      method: "POST",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: address,
        tags: [source],
        status: "pending",
      }),
    });
  } catch {
    return "unavailable";
  }

  if (response.status === 409) return "already";
  if (response.status !== 200 && response.status !== 201) return "unavailable";

  const body: unknown = await response.json().catch(() => null);
  const status =
    body &&
    typeof body === "object" &&
    "status" in body &&
    typeof body.status === "string"
      ? body.status.toLowerCase()
      : null;
  if (status === "subscribed") return "subscribed";
  if (status === "pending") return "pending";
  return "unavailable";
}
