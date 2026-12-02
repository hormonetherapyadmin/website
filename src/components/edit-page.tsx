"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { addressWithoutEditFlag } from "@/lib/edit-page";
import styles from "./edit-page.module.css";

const STORAGE_KEY = "hth-edit";

function rememberEditFlag(flag: string | null) {
  try {
    if (flag === "1") sessionStorage.setItem(STORAGE_KEY, "1");
    if (flag === "0") sessionStorage.removeItem(STORAGE_KEY);
    if (flag === "1") return true;
    if (flag === "0") return false;
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return flag === "1";
  }
}

/**
 * Edit button for the page Peggy is on. `?edit=1` turns it on for this
 * browser tab, then the address drops that flag. `?edit=0` turns it
 * off and drops the flag too. The Page Builder asks her to sign in.
 */
export function EditPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [href, setHref] = useState<string | null>(null);
  const [shownPath, setShownPath] = useState<string | null>(null);

  useEffect(() => {
    if (
      pathname.startsWith("/mockup") ||
      pathname.startsWith("/slice-simulator")
    ) {
      setHref(null);
      return;
    }

    const flag = searchParams.get("edit");
    if (flag === "1" || flag === "0") {
      rememberEditFlag(flag);
      const next = addressWithoutEditFlag(pathname, searchParams.toString());
      if (next) router.replace(next, { scroll: false });
      if (flag === "0") setHref(null);
      return;
    }

    const on = rememberEditFlag(null);
    if (!on) {
      setHref(null);
      return;
    }

    const controller = new AbortController();
    fetch(`/api/edit?path=${encodeURIComponent(pathname)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const body: unknown = await response.json();
        if (!body || typeof body !== "object" || !("href" in body)) return null;
        return typeof body.href === "string" ? body.href : null;
      })
      .then((next) => {
        if (controller.signal.aborted) return;
        setHref(next);
        setShownPath(pathname);
      })
      .catch(() => {});

    return () => controller.abort();
  }, [pathname, router, searchParams]);

  if (!href || shownPath !== pathname) return null;

  return (
    <a
      className={styles.link}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Edit this page (opens in a new tab)"
    >
      <PencilIcon />
      Edit
    </a>
  );
}

function PencilIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
    </svg>
  );
}
