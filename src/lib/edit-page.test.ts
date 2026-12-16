import { afterEach, describe, expect, it, vi } from "vitest";
import {
  addressWithoutEditFlag,
  editTarget,
  prismicEditorHref,
} from "./edit-page";
import { repositoryName } from "@/prismicio";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("edit target", () => {
  it("maps the homepage, a post, a page, and the quiz", () => {
    expect(editTarget("/")).toEqual({ kind: "single", type: "homepage" });
    expect(editTarget("/post/alloy-review")).toEqual({
      kind: "uid",
      type: "post",
      uid: "alloy-review",
    });
    expect(editTarget("/how-i-review")).toEqual({
      kind: "uid",
      type: "page",
      uid: "how-i-review",
    });
    expect(editTarget("/provider-quiz")).toEqual({
      kind: "single",
      type: "quiz",
    });
  });

  it("maps the price-check homepage to the Micro Site document", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE", "price-check");
    expect(editTarget("/")).toEqual({ kind: "single", type: "micro_site" });
  });

  it("ignores a query string, a trailing slash, and routes the app owns", () => {
    expect(editTarget("/post/alloy-review/?edit=1")).toEqual({
      kind: "uid",
      type: "post",
      uid: "alloy-review",
    });
    expect(editTarget("/search")).toBeNull();
    expect(editTarget("/sitemap")).toBeNull();
    expect(editTarget("/post")).toBeNull();
    expect(editTarget("/post/one/two")).toBeNull();
    expect(editTarget("/mockup/about")).toBeNull();
    expect(editTarget("https://example.com")).toBeNull();
    expect(editTarget(null)).toBeNull();
  });
});

describe("edit flag in the address", () => {
  it("drops edit and keeps any other query", () => {
    expect(addressWithoutEditFlag("/", "?edit=1")).toBe("/");
    expect(addressWithoutEditFlag("/post/alloy-review", "edit=1")).toBe(
      "/post/alloy-review",
    );
    expect(addressWithoutEditFlag("/", "page=2&edit=1")).toBe("/?page=2");
    expect(addressWithoutEditFlag("/", "page=2")).toBeNull();
  });
});

describe("Prismic editor link", () => {
  it("opens the document in the Page Builder", () => {
    expect(prismicEditorHref("asWb3hIAACsA34Wx")).toBe(
      `https://${repositoryName}.prismic.io/builder/pages/asWb3hIAACsA34Wx`,
    );
  });
});
