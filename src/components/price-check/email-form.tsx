"use client";

import { useId, useState, type FormEvent } from "react";
import { isNewsletterEmail } from "@/lib/newsletter";
import { PRIVACY_HREF } from "@/lib/site";
import styles from "./price-check.module.css";

type Status = "idle" | "sending" | "pending" | "accepted" | "unavailable";

function trackSignup(result: string) {
  const gtag = (
    globalThis as typeof globalThis & {
      gtag?: (
        command: string,
        name: string,
        params: Record<string, string>,
      ) => void;
    }
  ).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", "newsletter_signup", { source: "price-check", result });
}

/**
 * Asks for the price chart. The address goes to EmailOctopus and is
 * not sent to analytics. The confirmation email still has to include
 * the chart URL before this promise is fulfilled.
 */
export function ChartEmailForm({ id }: { id?: string }) {
  const reactId = useId();
  const base = id ?? `chart${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const inputId = `${base}-email`;
  const errorId = `${base}-error`;
  const consentId = `${base}-consent`;
  const statusId = `${base}-status`;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!isNewsletterEmail(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source: "price-check" }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const outcome =
        payload && typeof payload === "object" && "result" in payload
          ? payload.result
          : null;
      if (outcome === "pending") {
        trackSignup("pending");
        setStatus("pending");
        return;
      }
      if (outcome === "already" || outcome === "subscribed") {
        trackSignup("accepted");
        setStatus("accepted");
        return;
      }
    } catch {
      // The message below covers a network failure.
    }
    trackSignup("unavailable");
    setStatus("unavailable");
  }

  if (status === "pending" || status === "accepted") {
    return (
      <p
        id={statusId}
        className={styles.formStatus}
        role="status"
        tabIndex={-1}
      >
        {status === "pending"
          ? "Check your email to confirm."
          : "That address is already on the list."}
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label className={styles.emailLabel} htmlFor={inputId}>
        Email address
      </label>
      <div className={styles.formRow}>
        <input
          id={inputId}
          className={styles.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          name={`${reactId}-email`}
          placeholder="you@example.com"
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${consentId} ${errorId}` : consentId}
          disabled={status === "sending"}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
            if (status === "unavailable") setStatus("idle");
          }}
        />
        <button
          type="submit"
          className={styles.button}
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Email me the chart"}
        </button>
      </div>
      {error ? (
        <p id={errorId} className={styles.formError} role="alert">
          {error}
        </p>
      ) : null}
      {status === "unavailable" ? (
        <p className={styles.formError} role="alert">
          I couldn’t add that address just now. Try again in a minute.
        </p>
      ) : null}
      <p id={consentId} className={styles.consent}>
        Sending this asks me to email you the price comparison chart. You can
        unsubscribe any time. <a href={PRIVACY_HREF}>Privacy policy</a>
      </p>
    </form>
  );
}
