import type { RichTextField } from "@prismicio/client";
import { describe, expect, it } from "vitest";
import {
  introCopy,
  questionWording,
  quizWordingFrom,
  QUIZ_INTRO_LEDE,
  type QuizWording,
} from "./quiz-copy";
import type { QuizDocument } from "../../prismicio-types";

const empty = [] as unknown as RichTextField;

function data(
  overrides: Partial<QuizDocument["data"]> = {},
): QuizDocument["data"] {
  return {
    budget: empty,
    budget_note: empty,
    labs: empty,
    testosterone: empty,
    visit: empty,
    extras: empty,
    intro_heading: empty,
    intro_lede: empty,
    intro_note: empty,
    ...overrides,
  };
}

const paragraph = (text: string) =>
  [{ type: "paragraph", text, spans: [] }] as unknown as RichTextField;

describe("quizWordingFrom", () => {
  it("keeps a blank field out of the wording", () => {
    expect(quizWordingFrom(data())).toEqual({ prompts: {}, notes: {} });
  });

  it("reads a rewritten question", () => {
    const wording = quizWordingFrom(
      data({
        budget: paragraph("What can you spend each month?"),
      }),
    );
    expect(wording.prompts.budget).toBe("What can you spend each month?");
    expect(wording.prompts.labs).toBeUndefined();
  });

  it("reads the opening screen and the budget note", () => {
    expect(
      quizWordingFrom(
        data({
          intro_heading: paragraph("Find my clinic"),
          intro_lede: paragraph("A short note from me."),
          intro_note: paragraph("Skip the email if you want."),
          budget_note: paragraph("Every clinic here is telehealth."),
        }),
      ),
    ).toMatchObject({
      heading: "Find my clinic",
      lede: "A short note from me.",
      note: "Skip the email if you want.",
      notes: { budget: "Every clinic here is telehealth." },
    });
  });
});

describe("introCopy", () => {
  it("keeps the built-in opening screen until Peggy writes one", () => {
    expect(introCopy({ prompts: {}, notes: {} }).heading).toBe(
      "Match me an online provider",
    );
    expect(introCopy({ prompts: {}, notes: {} }).lede).toBe(QUIZ_INTRO_LEDE);
  });

  it("uses the heading, opening, and name note she wrote", () => {
    expect(
      introCopy({
        heading: "Find a clinic",
        lede: "Three lines about how I pick.",
        note: "Your email is optional.",
        prompts: {},
        notes: {},
      }),
    ).toEqual({
      heading: "Find a clinic",
      lede: "Three lines about how I pick.",
      note: "Your email is optional.",
    });
  });
});

describe("questionWording", () => {
  const wording: QuizWording = {
    prompts: { budget: "What can you spend each month?" },
    notes: { budget: "Every clinic on this list is telehealth." },
  };

  it("uses Peggy's question and leaves the answer choices alone", () => {
    const question = questionWording(wording, "budget");
    expect(question.prompt).toBe("What can you spend each month?");
    expect(question.options.map((option) => option.id)).toEqual([
      "under-50",
      "guided",
      "comprehensive",
    ]);
    expect(question.options[0]?.label).toBe("Under $50/month");
    expect(question.note).toBe("Every clinic on this list is telehealth.");
  });

  it("keeps the built-in question when she has not written one", () => {
    const question = questionWording({ prompts: {}, notes: {} }, "budget");
    expect(question.prompt).toBe(
      "What is your ideal monthly budget for hormone therapy?",
    );
    expect(question.note).toContain("real medical doctor or clinician");
  });
});
