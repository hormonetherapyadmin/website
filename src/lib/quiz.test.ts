import { describe, expect, it, vi } from "vitest";
import {
  affiliateClickParams,
  applyAnswer,
  completedAnswers,
  matchReasons,
  nextQuestion,
  previousQuestion,
  quizProgress,
  rankBrands,
  scoreQuiz,
  numberedId,
  trackEvent,
  type QuizAnswers,
} from "./quiz";

const budgets = ["under-50", "guided", "comprehensive"] as const;
const labs = ["symptoms", "testing"] as const;
const testosterone = ["yes", "maybe", "no"] as const;
const visits = ["messaging", "ongoing"] as const;
const extras = ["yes", "maybe", "no"] as const;

function everyPath(visit: (answers: QuizAnswers) => void) {
  for (const budget of budgets) {
    for (const lab of labs) {
      for (const hormone of testosterone) {
        for (const visitStyle of visits) {
          for (const extra of extras) {
            visit({
              budget,
              labs: lab,
              testosterone: hormone,
              visit: visitStyle,
              extras: extra,
            });
          }
        }
      }
    }
  }
}

describe("questions", () => {
  it("walks budget through the weight-loss question", () => {
    expect(previousQuestion("budget")).toBe("intro");
    expect(nextQuestion("budget")).toBe("labs");
    expect(previousQuestion("labs")).toBe("budget");
    expect(nextQuestion("visit")).toBe("extras");
    expect(nextQuestion("extras")).toBe("results");
  });

  it("counts budget as question 1 of 5", () => {
    expect(quizProgress("budget")).toEqual({
      step: 1,
      total: 5,
      marks: ["current", "upcoming", "upcoming", "upcoming", "upcoming"],
    });
    expect(quizProgress("labs")).toMatchObject({ step: 2, total: 5 });
    expect(quizProgress("extras")).toMatchObject({ step: 5, total: 5 });
  });

  it("ignores an option that is not on the question", () => {
    expect(applyAnswer({ budget: "guided" }, "budget", "yes")).toEqual({
      budget: "guided",
    });
  });

  it("accepts a finished answer set and rejects a partial one", () => {
    const answers: QuizAnswers = {
      budget: "under-50",
      labs: "symptoms",
      testosterone: "no",
      visit: "messaging",
      extras: "no",
    };
    expect(completedAnswers(answers)).toEqual(answers);
    expect(completedAnswers({ ...answers, budget: "free" })).toBeNull();
    expect(completedAnswers({ budget: "guided" })).toBeNull();
  });
});

describe("scoreQuiz", () => {
  it("scores the guide’s points for one answer", () => {
    const scores = scoreQuiz({ budget: "under-50" });
    expect(scores.musely).toBe(8);
    expect(scores.joi).toBe(0);
    expect(scores.ivim).toBe(0);
  });

  it("keeps every brand in the ranking", () => {
    const ranked = rankBrands({
      budget: "under-50",
      labs: "symptoms",
      testosterone: "no",
      visit: "messaging",
      extras: "no",
    });
    expect(ranked).toHaveLength(12);
    expect(ranked.map((item) => item.brand)).toContain("joi");
    expect(ranked[0]?.brand).toBe("musely");
  });

  it("gives IVIM a GLP-1 lead that a clearer match can beat", () => {
    expect(scoreQuiz({ extras: "yes" }).ivim).toBe(16);
    expect(
      rankBrands({
        budget: "guided",
        labs: "symptoms",
        testosterone: "no",
        visit: "ongoing",
        extras: "yes",
      })[0]?.brand,
    ).toBe("ivim");

    const messaging = rankBrands({
      budget: "guided",
      labs: "symptoms",
      testosterone: "no",
      visit: "messaging",
      extras: "yes",
    });
    expect(messaging[0]?.brand).toBe("effecty");
    expect(messaging[1]?.brand).toBe("ivim");
    expect(messaging[0]?.score).toBe(messaging[1]?.score);

    expect(
      rankBrands({
        budget: "comprehensive",
        labs: "testing",
        testosterone: "yes",
        visit: "ongoing",
        extras: "yes",
      })[0]?.brand,
    ).toBe("joi");

    const cheap = rankBrands({
      budget: "under-50",
      labs: "symptoms",
      testosterone: "no",
      visit: "messaging",
      extras: "yes",
    });
    expect(cheap[0]?.brand).toBe("musely");
    expect(cheap.slice(0, 3).map((item) => item.brand)).toContain("ivim");
  });

  it("breaks an exact tie in the guide’s brand order", () => {
    const ranked = rankBrands({});
    expect(ranked.every((item) => item.score === 0)).toBe(true);
    expect(ranked[0]?.brand).toBe("joi");
    expect(ranked[1]?.brand).toBe("musely");
    expect(ranked.at(-1)?.brand).toBe("midi");
  });

  it("keeps Midi out of the top three on every path", () => {
    let max = 0;
    everyPath((answers) => {
      max = Math.max(max, scoreQuiz(answers).midi);
      const top = rankBrands(answers)
        .slice(0, 3)
        .map((item) => item.brand);
      expect(top).not.toContain("midi");
    });
    expect(max).toBe(10);
  });
});

describe("matchReasons", () => {
  const answers: QuizAnswers = {
    budget: "under-50",
    labs: "symptoms",
    testosterone: "no",
    visit: "messaging",
    extras: "no",
  };

  it("orders a brand’s reasons by points times importance", () => {
    expect(matchReasons(answers, "musely", 4)).toEqual([
      "Fits your under-$50/month budget with targeted prescriptions and zero ongoing membership fees.",
      "Focuses on targeted hormone symptom relief without unnecessary testosterone add-ons.",
      "Focuses strictly on hormone balance without weight loss or longevity add-ons.",
      "No blood or saliva lab draws required to start. Your clinician prescribes based on your symptom profile.",
    ]);
    expect(matchReasons(answers, "musely", 2)).toHaveLength(2);
  });

  it("skips an answer that gave the brand no points", () => {
    expect(matchReasons({ budget: "under-50" }, "joi", 4)).toEqual([]);
  });
});

describe("events", () => {
  it("fills the affiliate click properties from the brand link", () => {
    expect(
      affiliateClickParams({
        provider: "Musely",
        href: "https://www.musely.com/start?code=peggy",
        offer: "PEGGY",
      }),
    ).toEqual({
      provider: "Musely",
      offer: "PEGGY",
      placement: "quiz_result",
      page_type: "quiz",
      page_path: "/provider-quiz",
      link_domain: "musely.com",
    });
  });

  it("puts the question or result place on an analytics id", () => {
    expect(numberedId("budget", 1)).toBe("budget_1");
    expect(numberedId("guided", 1)).toBe("guided_1");
    expect(numberedId("joi", 2)).toBe("joi_2");
    expect(numberedId("", 1)).toBe("");
  });

  it("sends an event only when gtag is present", () => {
    const gtag = vi.fn();
    vi.stubGlobal("gtag", gtag);
    trackEvent("quiz_start", { quiz_id: "find-your-clinic" });
    expect(gtag).toHaveBeenCalledWith("event", "quiz_start", {
      quiz_id: "find-your-clinic",
    });
    vi.unstubAllGlobals();

    trackEvent("quiz_start", { quiz_id: "find-your-clinic" });
  });
});
