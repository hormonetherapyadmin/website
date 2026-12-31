import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SiteShell } from "@/components/site-shell";
import { isIndexingAllowed } from "@/lib/env";
import { introCopy, loadQuizWording } from "@/lib/quiz-copy";
import { loadQuizBrands } from "@/lib/quiz-brands";
import {
  QUIZ_RESULTS_COOKIE,
  readQuizResultsCookie,
} from "@/lib/quiz-results-cookie";
import { QUIZ_PATH } from "@/lib/site";
import { ClinicQuiz } from "./clinic-quiz";

const QUIZ_DESCRIPTION =
  "Answer five questions and I’ll point you to HRT clinics I’ve used, based on budget and how you want to get care.";

export async function generateMetadata(): Promise<Metadata> {
  const index = isIndexingAllowed();
  const wording = await loadQuizWording();
  return {
    title: introCopy(wording).heading,
    description: wording.lede ?? QUIZ_DESCRIPTION,
    alternates: { canonical: QUIZ_PATH },
    robots: { index, follow: index },
  };
}

export default async function FindYourClinicPage() {
  const jar = await cookies();
  const [brands, wording] = await Promise.all([
    loadQuizBrands(),
    loadQuizWording(),
  ]);

  return (
    <SiteShell>
      <ClinicQuiz
        brands={brands}
        wording={wording}
        savedAnswers={readQuizResultsCookie(
          jar.get(QUIZ_RESULTS_COOKIE)?.value,
        )}
      />
    </SiteShell>
  );
}
