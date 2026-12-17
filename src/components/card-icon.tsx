import {
  Brain01Icon,
  Calendar03Icon,
  FanIcon,
  HeartCheckIcon,
  Medicine02Icon,
  MoneyBag02Icon,
  SmileIcon,
  SparklesIcon,
  Sun03Icon,
  TestTube01Icon,
  TShirtIcon,
  Video01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

/** The Icon choices on Quiz preview and Icon cards, in Prismic order. */
const CARD_ICONS: Readonly<Record<string, IconSvgElement>> = {
  Wallet: Wallet01Icon,
  "Lab test": TestTube01Icon,
  Sparkles: SparklesIcon,
  "Video call": Video01Icon,
  Heart: HeartCheckIcon,
  Brain: Brain01Icon,
  Money: MoneyBag02Icon,
  Medicine: Medicine02Icon,
  Clothes: TShirtIcon,
  Fan: FanIcon,
  Smile: SmileIcon,
  Sun: Sun03Icon,
  Calendar: Calendar03Icon,
};

/** An empty or retired choice draws nothing. */
export function CardIcon({
  name,
  size = 28,
}: {
  name: string | null | undefined;
  size?: number;
}) {
  const icon = name ? CARD_ICONS[name] : undefined;
  if (!icon) return null;
  return (
    <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} aria-hidden />
  );
}

export function hasCardIcon(name: string | null | undefined) {
  return Boolean(name && CARD_ICONS[name]);
}
