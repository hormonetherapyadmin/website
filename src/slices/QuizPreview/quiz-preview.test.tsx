import { renderToStaticMarkup } from "react-dom/server";
import type { RichTextField } from "@prismicio/client";
import { describe, expect, it } from "vitest";
import type { SliceSectionFields } from "@/components/slice-section";
import { QuizPreview } from "./index";

const rich = (value: string) =>
  [{ type: "paragraph", text: value, spans: [] }] as RichTextField;

const emptyRich = [] as RichTextField;

function section(heading = ""): SliceSectionFields {
  return {
    small_heading: emptyRich,
    heading: heading ? rich(heading) : emptyRich,
    intro: emptyRich,
    link: { link_type: "Any" },
    background: "Transparent",
    space_above: "None",
    space_below: "None",
  };
}

const budget = {
  question: rich("Ideal Monthly Budget"),
  icon: "Wallet",
  option_a: "Lower Monthly Cost",
  option_a_text: "Focus on budget-friendly self-pay plans.",
  option_b: "Flexible / All-Inclusive",
  option_b_text: "Willing to invest more for broader support.",
};

const labs = {
  question: rich("Lab Testing vs. Symptom-Based Care"),
  icon: "Lab test",
  option_a: "Skip Labs for Now",
  option_a_text: "",
  option_b: "Baseline Lab Work First",
  option_b_text: "",
};

describe("QuizPreview", () => {
  it("numbers the questions under the section heading", () => {
    const markup = renderToStaticMarkup(
      <QuizPreview
        primary={{
          ...section("Want to Skip the Hours of Research?"),
          questions: [budget, labs, { ...labs, question: emptyRich }],
        }}
      />,
    );
    expect(markup).toContain("<h3");
    expect(markup).toContain("Ideal Monthly Budget");
    expect(markup).toContain("Option A");
    expect(markup).toContain("Willing to invest more for broader support.");
    expect(markup.match(/<li/g)).toHaveLength(2);
    expect(markup).toContain(">2</span>");
  });

  it("draws no icon on the first question", () => {
    const markup = renderToStaticMarkup(
      <QuizPreview primary={{ ...section(), questions: [budget, labs] }} />,
    );
    expect(markup.match(/<svg/g)).toHaveLength(1);
    expect(markup).toContain("<h2");
  });

  it("drops the or when one answer is blank", () => {
    const markup = renderToStaticMarkup(
      <QuizPreview
        primary={{ ...section(), questions: [{ ...budget, option_b: "" }] }}
      />,
    );
    expect(markup).not.toContain(">or<");
    expect(markup).not.toContain("Option B");
  });

  it("shows the hub drawing only beside how to take the quiz", () => {
    const without = renderToStaticMarkup(
      <QuizPreview primary={{ ...section(), questions: [budget] }} />,
    );
    expect(without).not.toContain("HormoneTherapyHub.com");

    const withSteps = renderToStaticMarkup(
      <QuizPreview
        primary={{
          ...section(),
          questions: [budget],
          text: rich("Open a new tab and take the quiz."),
        }}
      />,
    );
    expect(withSteps).toContain("HormoneTherapyHub.com");
    expect(withSteps).toContain("Find My HRT Match");
    expect(withSteps).toContain("Open a new tab and take the quiz.");
  });
});
