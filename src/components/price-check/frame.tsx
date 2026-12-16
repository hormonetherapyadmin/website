import type { ReactNode } from "react";
import { Figtree } from "next/font/google";
import Link from "next/link";
import mock from "@/app/mockup/_shared/mockup.module.css";
import { SITE_NAME } from "@/lib/site";
import { HubName } from "./hub-name";
import styles from "./price-check.module.css";

const figtree = Figtree({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--mock-font-body",
});

function HeaderRule() {
  return (
    <svg
      className={mock.headerRule}
      viewBox="0 0 1000 48"
      preserveAspectRatio="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
    >
      <path
        className={mock.headerRuleWide}
        fill="currentColor"
        d="M0 24C420 24 485 19.2 500 19.2C515 19.2 580 24 1000 24C580 24 515 28.8 500 28.8C485 28.8 420 24 0 24Z"
      />
      <path
        className={mock.headerRuleCompact}
        fill="currentColor"
        d="M0 24C25 24 40 21 70 21C250 21 400 16.8 500 16.8C600 16.8 750 21 930 21C960 21 975 24 1000 24C975 24 960 27 930 27C750 27 600 31.2 500 31.2C400 31.2 250 27 70 27C40 27 25 24 0 24Z"
      />
    </svg>
  );
}

/** Header and disclosure for menopausepricecheck.com. No hub menu. */
export function PriceCheckFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${mock.page} ${figtree.variable} ${mock.paletteNavyRaspberry} ${mock.serifSite}`}
    >
      <header className={mock.header}>
        <HeaderRule />
        <Link href="/" className={`${mock.wordmark} ${styles.wordmark}`}>
          {SITE_NAME}
        </Link>
      </header>
      {children}
      <footer className={mock.footer}>
        <div className={mock.footerInner}>
          <p className={`${mock.footerWordmark} ${styles.footerName}`}>
            {SITE_NAME}
          </p>
          <p className={styles.disclosure}>
            <strong>Disclosure & Disclaimer: </strong>
            I am an independent patient reviewer and consumer advocate sharing
            firsthand experience with online telehealth pricing, care models,
            and onboarding processes. This site is strictly for informational
            and comparison purposes—not medical advice, diagnosis, or
            prescribing. Some offers and links referenced on <HubName /> may be
            affiliate links, meaning I may earn a commission at no extra cost to
            you if you choose a provider.
          </p>
        </div>
      </footer>
    </div>
  );
}
