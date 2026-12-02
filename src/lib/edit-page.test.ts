import { describe, expect, it } from "vitest";
import { editTarget, prismicEditorHref } from "./edit-page";
import { repositoryName } from "@/prismicio";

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

describe("Prismic editor link", () => {
  it("opens the document in the Page Builder", () => {
    expect(prismicEditorHref("asWb3hIAACsA34Wx")).toBe(
      `https://${repositoryName}.prismic.io/builder/pages/asWb3hIAACsA34Wx`,
    );
  });
});
