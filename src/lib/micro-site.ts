import { isFilled, NotFoundError } from "@prismicio/client";
import type { Metadata } from "next";
import { isIndexingAllowed } from "@/lib/env";
import { isPriceCheckSite, SITE_NAME } from "@/lib/site";
import { createClient } from "@/prismicio";
import type { MicroSiteDocument } from "../../prismicio-types";

const FALLBACK_TITLE = "Find My Menopause Match";
const FALLBACK_DESCRIPTION =
  "Where, how, and what it will cost to treat your symptoms.";

/** The published Micro Site document, or null when it does not exist yet. */
export async function loadMicroSite(): Promise<MicroSiteDocument | null> {
  if (!isPriceCheckSite()) return null;
  try {
    return await createClient().getSingle("micro_site");
  } catch (error) {
    if (error instanceof NotFoundError) return null;
    throw error;
  }
}

export async function priceCheckMetadata(): Promise<Metadata> {
  const page = await loadMicroSite();
  const title = page?.data.meta_title?.trim() || FALLBACK_TITLE;
  const description =
    page?.data.meta_description?.trim() || FALLBACK_DESCRIPTION;
  const index = isIndexingAllowed() && page?.data.indexing !== false;
  const image =
    page && isFilled.image(page.data.meta_image)
      ? page.data.meta_image.url
      : undefined;

  return {
    title,
    description,
    alternates: { canonical: "/" },
    robots: { index, follow: index },
    openGraph: {
      title,
      description,
      url: "/",
      siteName: SITE_NAME,
      ...(image ? { images: [image] } : {}),
    },
  };
}
