import { afterEach, describe, expect, it, vi } from "vitest";
import { addNewsletterContact } from "./email-octopus";

const LIST_ID = "00000000-0000-0000-0000-000000000000";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function configured() {
  vi.stubEnv("EMAIL_OCTOPUS_API_KEY", "secret-key");
  vi.stubEnv("EMAIL_OCTOPUS_LIST_ID", LIST_ID);
}

function jsonResponse(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("addNewsletterContact", () => {
  it("does nothing when the server has no EmailOctopus config", async () => {
    const fetchImpl = vi.fn();
    vi.stubEnv("EMAIL_OCTOPUS_API_KEY", undefined);
    vi.stubEnv("EMAIL_OCTOPUS_LIST_ID", undefined);

    await expect(
      addNewsletterContact("peggy@example.com", "provider-quiz", fetchImpl),
    ).resolves.toBe("unavailable");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("creates a pending contact and tags the quiz", async () => {
    configured();
    const fetchImpl = vi.fn<typeof fetch>(async () =>
      jsonResponse(201, {
        email_address: "peggy@example.com",
        status: "pending",
      }),
    );

    await expect(
      addNewsletterContact(" peggy@example.com ", "provider-quiz", fetchImpl),
    ).resolves.toBe("pending");

    const call = fetchImpl.mock.calls[0];
    expect(call).toBeDefined();
    if (!call) return;
    const [url, init] = call;
    expect(url).toBe(`https://api.emailoctopus.com/lists/${LIST_ID}/contacts`);
    expect(init?.method).toBe("POST");
    const headers = new Headers(init?.headers);
    expect(headers.get("Authorization")).toBe("Bearer secret-key");
    expect(JSON.parse(String(init?.body))).toEqual({
      email_address: "peggy@example.com",
      tags: ["provider-quiz"],
      status: "pending",
    });
  });

  it("treats an existing contact as already on the list", async () => {
    configured();
    const fetchImpl = vi.fn(async () =>
      jsonResponse(409, { detail: "Resource already exists." }),
    );

    await expect(
      addNewsletterContact("peggy@example.com", "provider-quiz", fetchImpl),
    ).resolves.toBe("already");
  });

  it("reports a subscribed create so the quiz does not ask them to confirm", async () => {
    configured();
    const fetchImpl = vi.fn(async () =>
      jsonResponse(201, { status: "subscribed" }),
    );

    await expect(
      addNewsletterContact("peggy@example.com", "provider-quiz", fetchImpl),
    ).resolves.toBe("subscribed");
  });

  it("fails closed when EmailOctopus rejects the contact", async () => {
    configured();
    const fetchImpl = vi.fn(async () => jsonResponse(422, { detail: "no" }));

    await expect(
      addNewsletterContact("peggy@example.com", "provider-quiz", fetchImpl),
    ).resolves.toBe("unavailable");
  });

  it("fails closed when the request does not finish", async () => {
    configured();
    const fetchImpl = vi.fn(async () => {
      throw new Error("network");
    });

    await expect(
      addNewsletterContact("peggy@example.com", "provider-quiz", fetchImpl),
    ).resolves.toBe("unavailable");
  });
});
