import { repositoryName } from "@/prismicio";
import { APP_ROUTE_UIDS, isPriceCheckSite, QUIZ_PATH } from "@/lib/site";

/** A public path that belongs to one Prismic document. */
export type EditTarget =
  | { kind: "single"; type: "homepage" | "quiz" | "micro_site" }
  | { kind: "uid"; type: "page" | "post"; uid: string };

/**
 * The document behind a public path. App routes such as search and the
 * sitemap are not documents, so they have no edit target.
 */
export function editTarget(path: string | null | undefined): EditTarget | null {
  const clean = normalizePath(path);
  if (!clean) return null;
  if (clean === "/") {
    return {
      kind: "single",
      type: isPriceCheckSite() ? "micro_site" : "homepage",
    };
  }
  if (clean === QUIZ_PATH) return { kind: "single", type: "quiz" };

  if (clean.startsWith("/post/")) {
    const uid = clean.slice("/post/".length);
    if (!isUid(uid)) return null;
    return { kind: "uid", type: "post", uid };
  }

  const uid = clean.slice(1);
  if (!isUid(uid) || APP_ROUTE_UIDS.has(uid)) return null;
  return { kind: "uid", type: "page", uid };
}

/**
 * The same address with `edit` removed. Other query parameters stay.
 * Returns null when `edit` is not present.
 */
export function addressWithoutEditFlag(pathname: string, search: string) {
  const params = new URLSearchParams(search);
  if (!params.has("edit")) return null;
  params.delete("edit");
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

/** Page Builder address for one document. The id is the Prismic document id. */
export function prismicEditorHref(documentId: string) {
  return `https://${repositoryName}.prismic.io/builder/pages/${documentId}`;
}

function normalizePath(path: string | null | undefined) {
  if (!path) return null;
  let value = path.trim();
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  try {
    value = decodeURIComponent(value);
  } catch {
    return null;
  }
  value = value.split(/[?#]/)[0] ?? value;
  if (value.length > 1 && value.endsWith("/")) value = value.slice(0, -1);
  if (value.includes("\\") || value.includes("..")) return null;
  return value;
}

function isUid(uid: string) {
  return uid.length > 0 && !uid.includes("/");
}
