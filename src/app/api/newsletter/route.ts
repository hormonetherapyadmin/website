import { addNewsletterContact } from "@/lib/email-octopus";
import {
  isNewsletterEmail,
  newsletterSource,
  type NewsletterResult,
} from "@/lib/newsletter";

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function result(status: number, value: NewsletterResult | "invalid") {
  return Response.json({ result: value }, { status });
}

/**
 * Quiz signup, and later the trusted-providers form. The address is not
 * written to analytics. A failure still lets the quiz show results.
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return result(403, "unavailable");

  const payload: unknown = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object") return result(400, "invalid");

  const email = "email" in payload ? payload.email : null;
  const source = newsletterSource("source" in payload ? payload.source : null);
  if (typeof email !== "string" || !isNewsletterEmail(email) || !source) {
    return result(400, "invalid");
  }

  const outcome = await addNewsletterContact(email, source);
  if (outcome === "unavailable") return result(502, outcome);
  return result(200, outcome);
}
