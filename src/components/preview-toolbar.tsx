import { draftMode } from "next/headers";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";

/**
 * The Prismic toolbar script, only during preview.
 *
 * On a public page the script loads `prismic.js` and the preview shell.
 * The shell sets third-party cookies, including Hotjar cookies Prismic
 * uses in the toolbar. Draft mode is already on when `/api/preview`
 * redirects to the page, so update and exit still have the toolbar.
 */
export async function PreviewToolbar() {
  if (!(await draftMode()).isEnabled) return null;
  return <PrismicPreview repositoryName={repositoryName} />;
}
