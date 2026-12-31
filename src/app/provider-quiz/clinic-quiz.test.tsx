import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ClinicQuiz } from "./clinic-quiz";

vi.mock("next/image", () => ({
  default: (props: { alt?: string; src?: string }) =>
    createElement("img", { alt: props.alt ?? "", src: props.src }),
}));

describe("ClinicQuiz", () => {
  it("starts with the intro and keeps the questions off the first screen", () => {
    const html = renderToStaticMarkup(
      createElement(ClinicQuiz, { brands: [] }),
    );
    expect(html).toContain("Match me an online provider");
    expect(html).toContain("not medical advice");
    expect(html).toContain("Five short questions");
    expect(html).toContain("I won’t ask for your name");
    expect(html).toContain("Start");
    expect(html).not.toContain("Which insurance carrier");
    expect(html).not.toContain("ideal monthly budget");
    expect(html).not.toContain("Best match");
  });

  it("uses the opening screen Peggy wrote", () => {
    const html = renderToStaticMarkup(
      createElement(ClinicQuiz, {
        brands: [],
        wording: {
          heading: "Find my clinic",
          lede: "A short note from me.",
          note: "Skip the email if you want.",
          prompts: {},
          notes: {},
        },
      }),
    );
    expect(html).toContain("Find my clinic");
    expect(html).toContain("A short note from me.");
    expect(html).toContain("Skip the email if you want.");
    expect(html).not.toContain("Match me an online provider");
  });

  it("opens saved results and keeps the opening screen off that visit", () => {
    const html = renderToStaticMarkup(
      createElement(ClinicQuiz, {
        brands: [],
        savedAnswers: {
          budget: "under-50",
          labs: "symptoms",
          testosterone: "no",
          visit: "messaging",
          extras: "no",
        },
      }),
    );
    expect(html).toContain("Clinics that fit");
    expect(html).toContain("Retake quiz");
    expect(html).not.toContain("Five short questions");
    expect(html).not.toContain(">Start<");
  });
});
