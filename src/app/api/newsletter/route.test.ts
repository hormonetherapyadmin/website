import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

vi.mock("@/lib/email-octopus", () => ({
  addNewsletterContact: vi.fn(),
}));

import { addNewsletterContact } from "@/lib/email-octopus";

const addContact = vi.mocked(addNewsletterContact);

afterEach(() => {
  addContact.mockReset();
});

function post(
  body: unknown,
  options?: { origin?: string | null; raw?: string },
) {
  const headers = new Headers({ "content-type": "application/json" });
  if (options?.origin !== null) {
    headers.set("origin", options?.origin ?? "http://localhost:3000");
  }
  return new Request("http://localhost:3000/api/newsletter", {
    method: "POST",
    headers,
    body: options?.raw ?? JSON.stringify(body),
  });
}

describe("POST /api/newsletter", () => {
  it("adds a pending quiz contact and does not return the address", async () => {
    addContact.mockResolvedValue("pending");

    const response = await POST(
      post({ email: "Peggy@example.com", source: "provider-quiz" }),
    );

    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body).toEqual({ result: "pending" });
    expect(addContact).toHaveBeenCalledWith(
      "Peggy@example.com",
      "provider-quiz",
    );
    expect(JSON.stringify(body)).not.toContain("@");
  });

  it("keeps going when the address is already on the list", async () => {
    addContact.mockResolvedValue("already");

    const response = await POST(
      post({ email: "peggy@example.com", source: "provider-quiz" }),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ result: "already" });
  });

  it("does not claim a contact was added when EmailOctopus is unavailable", async () => {
    addContact.mockResolvedValue("unavailable");

    const response = await POST(
      post({ email: "peggy@example.com", source: "provider-quiz" }),
    );

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ result: "unavailable" });
  });

  it("rejects another site posting an address", async () => {
    const response = await POST(
      post(
        { email: "peggy@example.com", source: "provider-quiz" },
        { origin: "https://example.com" },
      ),
    );

    expect(response.status).toBe(403);
    expect(addContact).not.toHaveBeenCalled();
  });

  it("rejects a missing origin, a bad address, and a source the route does not tag", async () => {
    const missingOrigin = await POST(
      post(
        { email: "peggy@example.com", source: "provider-quiz" },
        { origin: null },
      ),
    );
    const badEmail = await POST(
      post({ email: "not-an-email", source: "provider-quiz" }),
    );
    const otherSource = await POST(
      post({ email: "peggy@example.com", source: "trusted-providers" }),
    );
    const notJson = await POST(post(null, { raw: "not json" }));

    expect(missingOrigin.status).toBe(403);
    expect(badEmail.status).toBe(400);
    expect(otherSource.status).toBe(400);
    expect(notJson.status).toBe(400);
    expect(addContact).not.toHaveBeenCalled();
  });
});
