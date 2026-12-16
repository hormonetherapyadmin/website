import { PageSliceZone } from "@/components/page-slice-zone";
import { PriceCheckFrame } from "@/components/price-check/frame";
import { PriceCheckOutline } from "@/components/price-check/outline";
import { loadPageSliceContext } from "@/lib/page-slice-context";
import { loadMicroSite } from "@/lib/micro-site";

/** Published slices replace the outline. The disclosure stays in the frame. */
export async function PriceCheckHome({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const page = await loadMicroSite();
  const slices = page?.data.slices ?? [];

  return (
    <PriceCheckFrame>
      {slices.length > 0 ? (
        <PageSliceZone
          slices={slices}
          context={await loadPageSliceContext(slices, searchParams)}
        />
      ) : (
        <PriceCheckOutline />
      )}
    </PriceCheckFrame>
  );
}
