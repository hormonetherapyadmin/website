import { HUB_DISPLAY_NAME } from "@/lib/site";

/** Bold plain text. Never an anchor. */
export function HubName() {
  return <strong>{HUB_DISPLAY_NAME}</strong>;
}
