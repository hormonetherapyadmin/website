import { completedAnswers, type QuizAnswers } from "@/lib/quiz";

/**
 * Finished quiz answers, so a return visit can open the results.
 * The value is the five choices. It has no name and no email.
 */
export const QUIZ_RESULTS_COOKIE = "hth_quiz_results";

/** One year. Retake quiz deletes it sooner. */
export const QUIZ_RESULTS_MAX_AGE = 60 * 60 * 24 * 365;

export function serializeQuizResults(answers: QuizAnswers): string | null {
  const complete = completedAnswers(answers);
  if (!complete) return null;
  return JSON.stringify(complete);
}

/** Reads a cookie value from the request or from `document.cookie`. */
export function readQuizResultsCookie(
  value: string | null | undefined,
): QuizAnswers | null {
  if (!value) return null;
  return parseQuizResults(value) ?? parseQuizResults(safeDecode(value));
}

export function quizResultsCookieAssignment(
  answers: QuizAnswers,
  secure: boolean,
): string | null {
  const value = serializeQuizResults(answers);
  if (!value) return null;
  return `${QUIZ_RESULTS_COOKIE}=${encodeURIComponent(value)}; ${cookieSuffix(QUIZ_RESULTS_MAX_AGE, secure)}`;
}

export function clearQuizResultsCookieAssignment(secure: boolean): string {
  return `${QUIZ_RESULTS_COOKIE}=; ${cookieSuffix(0, secure)}`;
}

export function writeQuizResultsCookie(answers: QuizAnswers) {
  assignCookie(quizResultsCookieAssignment(answers, isSecurePage()));
}

export function clearQuizResultsCookie() {
  assignCookie(clearQuizResultsCookieAssignment(isSecurePage()));
}

function cookieSuffix(maxAge: number, secure: boolean) {
  return `Path=/; Max-Age=${maxAge}; SameSite=Lax${secure ? "; Secure" : ""}`;
}

function parseQuizResults(value: string): QuizAnswers | null {
  try {
    return completedAnswers(JSON.parse(value));
  } catch {
    return null;
  }
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function isSecurePage() {
  return typeof location !== "undefined" && location.protocol === "https:";
}

function assignCookie(cookie: string | null) {
  if (!cookie || typeof document === "undefined") return;
  document.cookie = cookie;
}
