import { revalidatePath, revalidateTag } from "next/cache";
import { getPrismicWebhookSecret } from "@/lib/env";

// Called by the Prismic webhook on publish/unpublish. Prismic retries any
// non-200 response and disables the webhook after five consecutive failures.
export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const secret =
    payload && typeof payload === "object" && "secret" in payload
      ? payload.secret
      : null;

  if (secret !== getPrismicWebhookSecret()) {
    return Response.json({ revalidated: false }, { status: 401 });
  }

  revalidateTag("prismic", { expire: 0 });
  // Tag expiry alone leaves prerendered routes such as /sitemap.xml on
  // the last build. Refresh the cached layout and the metadata routes
  // that read Prismic so the next request shows the published document.
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/blog-feed.xml");
  return Response.json({ revalidated: true });
}
