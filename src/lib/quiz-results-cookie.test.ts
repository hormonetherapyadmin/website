import { describe, expect, it } from "vitest";
import {
  QUIZ_RESULTS_COOKIE,
  QUIZ_RESULTS_MAX_AGE,
  clearQuizResultsCookieAssignment,
  quizResultsCookieAssignment,
  readQuizResultsCookie,
  serializeQuizResults,
} from "./quiz-results-cookie";
import type { QuizAnswers } from "./quiz";

const answers: QuizAnswers = {
  budget: "guided",
  labs: "symptoms",
  testosterone: "maybe",
  visit: "messaging",
  extras: "no",
};

describe("quiz results cookie", () => {
  it("stores the five answers and nothing else", () => {
    expect(serializeQuizResults(answers)).toBe(JSON.stringify(answers));
    expect(serializeQuizResults({ budget: "guided" })).toBeNull();
    expect(readQuizResultsCookie(JSON.stringify(answers))).toEqual(answers);
  });

  it("reads an encoded cookie and rejects a broken one", () => {
    const encoded = encodeURIComponent(JSON.stringify(answers));
    expect(readQuizResultsCookie(encoded)).toEqual(answers);
    expect(readQuizResultsCookie("not-json")).toBeNull();
    expect(readQuizResultsCookie(undefined)).toBeNull();
    expect(
      readQuizResultsCookie(
        JSON.stringify({ ...answers, budget: "free", email: "a@b.c" }),
      ),
    ).toBeNull();
  });

  it("sets the cookie for a year and clears it on the same path", () => {
    const saved = quizResultsCookieAssignment(answers, true);
    expect(saved).toContain(`${QUIZ_RESULTS_COOKIE}=`);
    expect(saved).toContain(`Max-Age=${QUIZ_RESULTS_MAX_AGE}`);
    expect(saved).toContain("Path=/");
    expect(saved).toContain("SameSite=Lax");
    expect(saved).toContain("Secure");
    expect(saved).not.toContain("a@b.c");

    const plain = quizResultsCookieAssignment(answers, false);
    expect(plain).not.toContain("Secure");

    expect(clearQuizResultsCookieAssignment(true)).toBe(
      `${QUIZ_RESULTS_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax; Secure`,
    );
    expect(quizResultsCookieAssignment({ budget: "guided" }, false)).toBeNull();
  });
});
