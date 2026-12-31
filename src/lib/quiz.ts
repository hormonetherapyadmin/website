/**
 * Clinic match quiz. Questions, points, and the tie-break stay here.
 * Result cards are published Brand documents, loaded by UID in
 * quiz-brands.ts.
 *
 * Tie-break order is the 28 Nov 2026 quiz guide. It is not the
 * homepage comparison chart order. A tied score keeps the earlier
 * brand in this list.
 *
 * There are no hard filters. A brand stays in the ranking even when an
 * answer gives it zero points.
 */

import { QUIZ_PATH } from "@/lib/site";

/** Earlier brands win an exact score tie. */
export const QUIZ_BRANDS = [
  "joi",
  "musely",
  "effecty",
  "ivim",
  "inner-balance",
  "winona",
  "alloy",
  "hello-wisp",
  "hone-health",
  "thrive-hrt",
  "menorx",
  "midi",
] as const;

export type QuizBrand = (typeof QUIZ_BRANDS)[number];

export const QUIZ_RESULT_COUNT = 3;

export type QuizQuestionId =
  "budget" | "labs" | "testosterone" | "visit" | "extras";

export type QuizAnswers = {
  budget?: "under-50" | "guided" | "comprehensive";
  labs?: "symptoms" | "testing";
  testosterone?: "yes" | "maybe" | "no";
  visit?: "messaging" | "ongoing";
  extras?: "yes" | "maybe" | "no";
};

export type QuizOption = {
  id: string;
  label: string;
  detail?: string;
};

export type QuizQuestion = {
  id: QuizQuestionId;
  /** 1–5, in the order the quiz asks them. */
  step: number;
  prompt: string;
  /** Line under the prompt. It is not an answer. */
  note?: string;
  options: readonly QuizOption[];
};

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "budget",
    step: 1,
    prompt: "What is your ideal monthly budget for hormone therapy?",
    note: "Every matched telehealth provider pairs you with a real medical doctor or clinician licensed in your state.",
    options: [
      {
        id: "under-50",
        label: "Under $50/month",
        detail:
          "Targeted prescriptions with limited text-based support and no monthly membership fee.",
      },
      {
        id: "guided",
        label: "$50–$199/month",
        detail:
          "Guided plan with prescriptions and ongoing text-based doctor messaging. No video or in-person visits.",
      },
      {
        id: "comprehensive",
        label: "$139–$200+/month",
        detail:
          "Comprehensive plan. It may include labs, custom formulations, subscriptions, or ongoing 1:1 video consultations.",
      },
    ],
  },
  {
    id: "labs",
    step: 2,
    prompt:
      "Would you like hormone level lab testing done before you speak with a doctor, or do you prefer to save some money, skip the testing and rely on your symptoms?",
    options: [
      {
        id: "symptoms",
        label: "Symptom-based prescribing",
        detail: "No lab testing or blood draws required to start.",
      },
      {
        id: "testing",
        label: "Lab testing before prescribing",
        detail: "Comprehensive blood or saliva lab testing before prescribing.",
      },
    ],
  },
  {
    id: "testosterone",
    step: 3,
    prompt:
      "Are you specifically looking for female testosterone therapy to help with low libido, energy, or muscle tone?",
    options: [
      {
        id: "yes",
        label: "Yes",
        detail: "Testosterone is a top priority for me.",
      },
      {
        id: "maybe",
        label: "Possibly",
        detail: "I’m open to it if my clinician or lab results recommend it.",
      },
      { id: "no", label: "No" },
    ],
  },
  {
    id: "visit",
    step: 4,
    prompt: "How would you like to interact with your prescribing clinician?",
    options: [
      {
        id: "messaging",
        label: "On-your-own-time messaging",
        detail:
          "Fast online intake and doctor messaging. No video calls required.",
      },
      {
        id: "ongoing",
        label: "Ongoing check-ins",
        detail:
          "Regular follow-up visits, messaging access, or lab reviews. A recurring subscription or quarterly follow-up visit is required to stay in active care.",
      },
    ],
  },
  {
    id: "extras",
    step: 5,
    prompt:
      "Are you also interested in GLP-1 weight loss medications or longevity treatments (like NAD+ or peptides)?",
    options: [
      {
        id: "yes",
        label: "Yes",
        detail:
          "I want access to GLP-1 weight loss or longevity peptides in one place.",
      },
      {
        id: "maybe",
        label: "Maybe",
        detail: "If I qualify, or if my prescribing clinician recommends it.",
      },
      {
        id: "no",
        label: "No",
        detail: "I want to focus strictly on hormone balance.",
      },
    ],
  },
];

/** Budget through the weight-loss question. */
export const QUIZ_STEP_COUNT = QUIZ_QUESTIONS.length;

type ScoreMap = Record<QuizBrand, number>;

/**
 * Points from the 28 Nov 2026 guide, with one change. A missing brand
 * scores zero for that answer. Question 5’s Yes gave IVIM 38 in the
 * guide, which put IVIM first on every path. It is 16, so IVIM leads
 * when the other answers also fit, and a clearer match can finish
 * ahead. Exact ties still break in QUIZ_BRANDS order.
 */
const POINTS: Record<QuizQuestionId, Record<string, Partial<ScoreMap>>> = {
  budget: {
    "under-50": { musely: 8 },
    guided: {
      "inner-balance": 7,
      ivim: 6,
      effecty: 6,
      winona: 3,
      alloy: 3,
      "hello-wisp": 3,
      "hone-health": 1,
    },
    comprehensive: {
      joi: 7,
      menorx: 3,
      "hone-health": 3,
      midi: 2,
      "thrive-hrt": 2,
    },
  },
  labs: {
    symptoms: {
      "inner-balance": 6,
      musely: 5,
      effecty: 4,
      alloy: 3,
      winona: 3,
      "hello-wisp": 3,
      menorx: 3,
      midi: 1,
    },
    testing: { joi: 9, "hone-health": 3, "thrive-hrt": 3 },
  },
  testosterone: {
    yes: { joi: 10 },
    maybe: { joi: 6, midi: 2 },
    no: {
      musely: 5,
      "inner-balance": 5,
      effecty: 3,
      alloy: 3,
      winona: 3,
      "hello-wisp": 3,
      menorx: 3,
      "hone-health": 3,
      "thrive-hrt": 3,
      ivim: 2,
    },
  },
  visit: {
    messaging: {
      musely: 5,
      "inner-balance": 5,
      alloy: 5,
      effecty: 4,
      winona: 3,
    },
    ongoing: {
      joi: 9,
      menorx: 6,
      "hello-wisp": 4,
      ivim: 4,
      "hone-health": 4,
      "thrive-hrt": 4,
      midi: 3,
    },
  },
  extras: {
    yes: {
      ivim: 16,
      effecty: 7,
      joi: 6,
      "hone-health": 4,
      "thrive-hrt": 4,
    },
    maybe: {
      ivim: 4,
      joi: 3,
      effecty: 3,
      musely: 3,
      "inner-balance": 3,
      "hone-health": 2,
      "thrive-hrt": 2,
    },
    no: {
      musely: 5,
      "inner-balance": 4,
      effecty: 3,
      "hello-wisp": 3,
      alloy: 3,
      winona: 3,
      menorx: 2,
      midi: 2,
    },
  },
};

/**
 * How much an answer matters when choosing “Why you matched” bullets.
 * The order is the tie-break when two weighted scores match.
 */
const REASON_WEIGHT: Record<QuizQuestionId, number> = {
  budget: 1.3,
  testosterone: 1.25,
  extras: 1.25,
  labs: 1.2,
  visit: 1.15,
};

const REASON_ORDER: readonly QuizQuestionId[] = [
  "budget",
  "testosterone",
  "extras",
  "labs",
  "visit",
];

const REASON_COPY: Record<string, string> = {
  "budget:under-50":
    "Fits your under-$50/month budget with targeted prescriptions and zero ongoing membership fees.",
  "budget:guided":
    "Matches your $50–$199/month budget with prescriptions and ongoing text-based messaging from a state-licensed clinician.",
  "budget:comprehensive":
    "Aligns with your comprehensive care budget, including custom formulations, labs, or 1:1 video consultations.",
  "labs:symptoms":
    "No blood or saliva lab draws required to start. Your clinician prescribes based on your symptom profile.",
  "labs:testing":
    "Includes comprehensive baseline lab testing so your provider can calibrate dosages to your exact hormone levels.",
  "testosterone:yes":
    "Offers female testosterone therapy options tailored to support energy, libido, and muscle tone.",
  "testosterone:maybe":
    "Offers female testosterone therapy options tailored to support energy, libido, and muscle tone.",
  "testosterone:no":
    "Focuses on targeted hormone symptom relief without unnecessary testosterone add-ons.",
  "visit:messaging":
    "100% online intake and on-your-own-time doctor messaging with no video calls required.",
  "visit:ongoing":
    "Provides ongoing clinician check-ins and follow-ups to adjust your plan as your symptoms evolve.",
  "extras:yes":
    "Combines hormone therapy with GLP-1 weight loss or longevity peptides under one medical team.",
  "extras:maybe":
    "Keeps future weight loss or longevity options open if you qualify or your clinician recommends them later.",
  "extras:no":
    "Focuses strictly on hormone balance without weight loss or longevity add-ons.",
};

function blankScores(): ScoreMap {
  return {
    joi: 0,
    musely: 0,
    effecty: 0,
    ivim: 0,
    "inner-balance": 0,
    winona: 0,
    alloy: 0,
    "hello-wisp": 0,
    "hone-health": 0,
    "thrive-hrt": 0,
    menorx: 0,
    midi: 0,
  };
}

function add(scores: ScoreMap, points: Partial<ScoreMap>) {
  for (const brand of QUIZ_BRANDS) {
    scores[brand] += points[brand] ?? 0;
  }
}

function isOneOf<T extends string>(
  value: string,
  options: readonly T[],
): value is T {
  return options.some((option) => option === value);
}

function pointsFor(question: QuizQuestionId, answer: string, brand: QuizBrand) {
  return POINTS[question][answer]?.[brand] ?? 0;
}

export function quizQuestion(id: QuizQuestionId): QuizQuestion {
  const question = QUIZ_QUESTIONS.find((item) => item.id === id);
  if (!question) throw new Error(`Unknown quiz question: ${id}`);
  return question;
}

/** Records one choice. An unknown option leaves the answers unchanged. */
export function applyAnswer(
  answers: QuizAnswers,
  question: QuizQuestionId,
  optionId: string,
): QuizAnswers {
  if (question === "budget") {
    if (!isOneOf(optionId, ["under-50", "guided", "comprehensive"] as const)) {
      return answers;
    }
    return { ...answers, budget: optionId };
  }
  if (question === "labs") {
    if (!isOneOf(optionId, ["symptoms", "testing"] as const)) return answers;
    return { ...answers, labs: optionId };
  }
  if (question === "testosterone") {
    if (!isOneOf(optionId, ["yes", "maybe", "no"] as const)) return answers;
    return { ...answers, testosterone: optionId };
  }
  if (question === "visit") {
    if (!isOneOf(optionId, ["messaging", "ongoing"] as const)) return answers;
    return { ...answers, visit: optionId };
  }
  if (!isOneOf(optionId, ["yes", "maybe", "no"] as const)) return answers;
  return { ...answers, extras: optionId };
}

/** All five answers, or null when any choice is missing or unknown. */
export function completedAnswers(value: unknown): QuizAnswers | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  let answers: QuizAnswers = {};
  for (const question of QUIZ_QUESTIONS) {
    const option = record[question.id];
    if (typeof option !== "string") return null;
    const next = applyAnswer(answers, question.id, option);
    if (next === answers) return null;
    answers = next;
  }
  return answers;
}

function questionIndex(id: QuizQuestionId) {
  return QUIZ_QUESTIONS.findIndex((question) => question.id === id);
}

export function nextQuestion(id: QuizQuestionId): QuizQuestionId | "results" {
  return QUIZ_QUESTIONS[questionIndex(id) + 1]?.id ?? "results";
}

export function previousQuestion(id: QuizQuestionId): QuizQuestionId | "intro" {
  return QUIZ_QUESTIONS[questionIndex(id) - 1]?.id ?? "intro";
}

/** One mark per question on this path. No half steps. */
export type ProgressMark = "done" | "current" | "upcoming";

export type QuizProgress = {
  step: number;
  total: number;
  marks: readonly ProgressMark[];
};

export function quizProgress(id: QuizQuestionId): QuizProgress {
  const step = quizQuestion(id).step;
  const total = QUIZ_STEP_COUNT;
  const marks = Array.from({ length: total }, (_, index): ProgressMark => {
    const number = index + 1;
    if (number < step) return "done";
    if (number > step) return "upcoming";
    return "current";
  });
  return { step, total, marks };
}

export function scoreQuiz(answers: QuizAnswers): ScoreMap {
  const scores = blankScores();
  for (const question of QUIZ_QUESTIONS) {
    const answer = answers[question.id];
    if (!answer) continue;
    add(scores, POINTS[question.id][answer] ?? {});
  }
  return scores;
}

export function rankBrands(
  answers: QuizAnswers,
): { brand: QuizBrand; score: number }[] {
  const scores = scoreQuiz(answers);
  return QUIZ_BRANDS.map((brand) => ({ brand, score: scores[brand] })).sort(
    (a, b) =>
      b.score - a.score ||
      QUIZ_BRANDS.indexOf(a.brand) - QUIZ_BRANDS.indexOf(b.brand),
  );
}

/**
 * “Why you matched” lines for one brand. Only answers that gave the
 * brand points are included. The best match asks for 4. A runner-up
 * asks for 2. Fewer scoring answers show fewer lines.
 */
export function matchReasons(
  answers: QuizAnswers,
  brand: QuizBrand,
  limit: number,
): string[] {
  const reasons = REASON_ORDER.flatMap((question) => {
    const answer = answers[question];
    if (!answer || pointsFor(question, answer, brand) <= 0) return [];
    const text = REASON_COPY[`${question}:${answer}`];
    if (!text) return [];
    return [
      {
        text,
        weight: pointsFor(question, answer, brand) * REASON_WEIGHT[question],
        order: REASON_ORDER.indexOf(question),
      },
    ];
  });
  reasons.sort((a, b) => b.weight - a.weight || a.order - b.order);
  return reasons.slice(0, limit).map((reason) => reason.text);
}

export function affiliateClickParams(input: {
  provider: string;
  href: string;
  offer?: string;
  placement?: string;
}) {
  let linkDomain = "";
  try {
    linkDomain = new URL(input.href).hostname.replace(/^www\./, "");
  } catch {
    linkDomain = "";
  }
  return {
    provider: input.provider,
    offer: input.offer ?? "",
    placement: input.placement ?? "quiz_result",
    page_type: "quiz",
    page_path: QUIZ_PATH,
    link_domain: linkDomain,
  };
}

type Gtag = (
  command: "event",
  name: string,
  params: Record<string, string | number>,
) => void;

/** `budget_1`, `guided_1`, `joi_2`. The number is the question or result place. */
export function numberedId(id: string, number: number) {
  if (!id) return "";
  return `${id}_${number}`;
}

/** Sends a GA4 event when the production tag is on the page. */
export function trackEvent(
  name: string,
  params: Record<string, string | number>,
) {
  const gtag = (globalThis as typeof globalThis & { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", name, params);
}
