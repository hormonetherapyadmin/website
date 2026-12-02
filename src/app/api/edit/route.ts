import { NotFoundError, ParsingError } from "@prismicio/client";
import { editTarget, prismicEditorHref } from "@/lib/edit-page";
import { createClient } from "@/prismicio";

/**
 * The Page Builder link for the public path in `path`. Used by the
 * edit button. A path with no document answers with an empty link.
 */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path");
  const target = editTarget(path);
  if (!target) return Response.json({ href: null });

  try {
    const client = createClient({}, { preview: false });
    const document =
      target.kind === "single"
        ? await client.getSingle(target.type)
        : await client.getByUID(target.type, target.uid);
    return Response.json({ href: prismicEditorHref(document.id) });
  } catch (error) {
    if (error instanceof NotFoundError) return Response.json({ href: null });
    if (
      error instanceof ParsingError &&
      error.message.includes("my.page.uid")
    ) {
      return Response.json({ href: null });
    }
    throw error;
  }
}
