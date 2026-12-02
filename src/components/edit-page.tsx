"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { addressWithoutEditFlag } from "@/lib/edit-page";
import styles from "./edit-page.module.css";

const STORAGE_KEY = "hth-edit";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function storedEditFlag() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeEditFlag(on: boolean) {
  try {
    if (on) sessionStorage.setItem(STORAGE_KEY, "1");
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private browsing can block storage. The flag in the address still counts.
  }
  for (const listener of listeners) listener();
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
  const flag = searchParams.get("edit");
  const stored = useSyncExternalStore(subscribe, storedEditFlag, () => false);
  const hidden =
    pathname.startsWith("/mockup") || pathname.startsWith("/slice-simulator");
  const on = !hidden && flag !== "0" && (flag === "1" || stored);
  const [link, setLink] = useState<{ path: string; href: string } | null>(null);

  useEffect(() => {
    if (flag !== "1" && flag !== "0") return;
    writeEditFlag(flag === "1");
    const next = addressWithoutEditFlag(pathname, searchParams.toString());
    if (next) router.replace(next, { scroll: false });
  }, [flag, pathname, router, searchParams]);

  useEffect(() => {
    if (!on) return;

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
      .then((href) => {
        if (controller.signal.aborted || !href) return;
        setLink({ path: pathname, href });
      })
      .catch(() => {});

    return () => controller.abort();
  }, [on, pathname]);

  if (!on || link?.path !== pathname) return null;

  return (
    <a
      className={styles.link}
      href={link.href}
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
