import type { ReactNode } from "react";
import { Figtree } from "next/font/google";
import Link from "next/link";
import mock from "@/app/mockup/_shared/mockup.module.css";
import { HeaderRule } from "@/components/header-rule";
import { SITE_NAME } from "@/lib/site";
import { HubName } from "./hub-name";
import styles from "./price-check.module.css";

const figtree = Figtree({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--mock-font-body",
});

/** Stand-in wordmark until the simple logo arrives. */
function Wordmark() {
  return (
    <>
      Menopause <em>Price Check</em>
    </>
  );
}

/** Header and disclosure for menopausepricecheck.com. No hub menu. */
export function PriceCheckFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${mock.page} ${figtree.variable} ${mock.paletteNavyRaspberry} ${mock.serifSite} ${styles.site}`}
    >
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.wordmark} aria-label={SITE_NAME}>
            <Wordmark />
          </Link>
          <HeaderRule />
        </div>
      </header>
      {children}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerName}>
            <Wordmark />
          </p>
          <p className={styles.disclosure}>
            <strong>Disclosure & Disclaimer: </strong>I am an independent
            patient reviewer and consumer advocate sharing firsthand experience
            with online telehealth pricing, care models, and onboarding
            processes. This site is strictly for informational and comparison
            purposes—not medical advice, diagnosis, or prescribing. Some offers
            and links referenced on <HubName /> may be affiliate links, meaning
            I may earn a commission at no extra cost to you if you choose a
            provider.
          </p>
        </div>
      </footer>
    </div>
  );
}
