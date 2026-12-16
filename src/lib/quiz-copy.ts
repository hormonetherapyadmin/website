import {
  asText,
  NotFoundError,
  ParsingError,
  type RichTextField,
} from "@prismicio/client";
import type { QuizDocument } from "../../prismicio-types";
import { quizQuestion, type QuizQuestionId } from "@/lib/quiz";
import { QUIZ_TITLE } from "@/lib/site";
import { createClient } from "@/prismicio";

/**
 * Opening screen and question wording from the Clinic quiz singleton.
 * Answer choices and scores stay in quiz.ts. A blank field keeps the
 * built-in wording.
 */
export type QuizWording = {
  heading?: string;
  lede?: string;
  note?: string;
  prompts: Partial<Record<QuizQuestionId, string>>;
  notes: Partial<Record<QuizQuestionId, string>>;
};

export const QUIZ_INTRO_LEDE =
  "Five short questions. I’ll point you toward clinics I’ve used, based on budget and how you want to get care. This is my experience, not medical advice.";

export const QUIZ_INTRO_NOTE =
  "I won’t ask for your name. At the end you can add your email for coupon codes and price updates, or skip it.";

const EMPTY_WORDING: QuizWording = { prompts: {}, notes: {} };

const QUESTION_FIELDS: readonly QuizQuestionId[] = [
  "budget",
  "labs",
  "testosterone",
  "visit",
  "extras",
];

export function plainQuizText(field: RichTextField | null | undefined) {
  const value = asText(field ?? [])
    .replace(/\s+/g, " ")
    .trim();
  return value || undefined;
}

export function quizWordingFrom(
  data: QuizDocument["data"] | null | undefined,
): QuizWording {
  if (!data) return EMPTY_WORDING;
  const prompts: QuizWording["prompts"] = {};
  for (const id of QUESTION_FIELDS) {
    const text = plainQuizText(data[id]);
    if (text) prompts[id] = text;
  }
  const notes: QuizWording["notes"] = {};
  const budgetNote = plainQuizText(data.budget_note);
  if (budgetNote) notes.budget = budgetNote;
  const heading = plainQuizText(data.intro_heading);
  const lede = plainQuizText(data.intro_lede);
  const note = plainQuizText(data.intro_note);
  return {
    ...(heading ? { heading } : {}),
    ...(lede ? { lede } : {}),
    ...(note ? { note } : {}),
    prompts,
    notes,
  };
}

/** The opening screen: Peggy's wording when she has written it. */
export function introCopy(wording: QuizWording) {
  return {
    heading: wording.heading || QUIZ_TITLE,
    lede: wording.lede || QUIZ_INTRO_LEDE,
    note: wording.note || QUIZ_INTRO_NOTE,
  };
}

/** The question visitors see: Peggy's wording when she has written it. */
export function questionWording(wording: QuizWording, id: QuizQuestionId) {
  const question = quizQuestion(id);
  return {
    ...question,
    prompt: wording.prompts[id] || question.prompt,
    note: wording.notes[id] || question.note,
  };
}

/** Published Clinic quiz wording, or blanks when that document is absent. */
export async function loadQuizWording(): Promise<QuizWording> {
  try {
    const document = await createClient().getSingle("quiz");
    return quizWordingFrom(document.data);
  } catch (error) {
    if (error instanceof NotFoundError || error instanceof ParsingError) {
      return EMPTY_WORDING;
    }
    throw error;
  }
}
