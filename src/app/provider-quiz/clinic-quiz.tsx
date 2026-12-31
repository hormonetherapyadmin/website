"use client";

import { RefreshIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type RefObject,
} from "react";
import { isNewsletterEmail, NEWSLETTER_SOURCES } from "@/lib/newsletter";
import {
  DISCLOSURE_HREF,
  PRICE_COMPARISON_PATH,
  PRIVACY_HREF,
} from "@/lib/site";
import { visitLinkProps } from "@/lib/affiliate-link";
import { introCopy, questionWording, type QuizWording } from "@/lib/quiz-copy";
import {
  clearQuizResultsCookie,
  writeQuizResultsCookie,
} from "@/lib/quiz-results-cookie";
import type { QuizBrandCard } from "@/lib/quiz-brands";
import {
  QUIZ_QUESTIONS,
  QUIZ_RESULT_COUNT,
  affiliateClickParams,
  applyAnswer,
  matchReasons,
  nextQuestion,
  numberedId,
  previousQuestion,
  quizProgress,
  rankBrands,
  trackEvent,
  type QuizAnswers,
  type QuizQuestionId,
} from "@/lib/quiz";
import { Fireworks } from "./fireworks";
import styles from "./clinic-quiz.module.css";

const QUIZ_ID = "find-your-clinic";
const QUIZ_SOURCE = NEWSLETTER_SOURCES[0];

type Phase = "intro" | "newsletter" | "results" | QuizQuestionId;
type MailNotice = "pending" | null;

type ShownResult = {
  card: QuizBrandCard;
  reasons: readonly string[];
};

function shownResults(
  answers: QuizAnswers,
  brands: readonly QuizBrandCard[],
): ShownResult[] {
  return rankBrands(answers)
    .flatMap((item) => {
      const card = brands.find((brand) => brand.uid === item.brand);
      return card ? [{ card, brand: item.brand }] : [];
    })
    .slice(0, QUIZ_RESULT_COUNT)
    .map((item, index) => ({
      card: item.card,
      reasons: matchReasons(answers, item.brand, index === 0 ? 4 : 2),
    }));
}

export function ClinicQuiz({
  brands,
  wording = { prompts: {}, notes: {} },
  savedAnswers = null,
}: {
  brands: readonly QuizBrandCard[];
  wording?: QuizWording;
  savedAnswers?: QuizAnswers | null;
}) {
  const [phase, setPhase] = useState<Phase>(savedAnswers ? "results" : "intro");
  const [answers, setAnswers] = useState<QuizAnswers>(savedAnswers ?? {});
  const [mail, setMail] = useState<MailNotice>(null);
  const [mailOffer, setMailOffer] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [phase]);

  function start() {
    if (!started.current) {
      started.current = true;
      trackEvent("quiz_start", { quiz_id: QUIZ_ID });
    }
    const first = QUIZ_QUESTIONS[0];
    if (first) setPhase(first.id);
  }

  function choose(question: QuizQuestionId, optionId: string) {
    const nextAnswers = applyAnswer(answers, question, optionId);
    if (nextAnswers === answers) return;
    setAnswers(nextAnswers);
    const step = quizProgress(question).step;
    trackEvent("quiz_answer", {
      quiz_id: QUIZ_ID,
      question_id: numberedId(question, step),
      answer_id: numberedId(optionId, step),
      step,
    });
    const next = nextQuestion(question);
    setPhase(next === "results" ? "newsletter" : next);
  }

  function showResults(
    choice: "submit" | "skip",
    hasEmail: boolean,
    notice: MailNotice = null,
  ) {
    trackEvent("quiz_newsletter", {
      quiz_id: QUIZ_ID,
      choice,
      has_email: hasEmail ? "yes" : "no",
    });
    setMail(hasEmail ? notice : null);
    setMailOffer(choice === "skip");
    writeQuizResultsCookie(answers);
    setCelebrate(true);
    const ranked = shownResults(answers, brands);
    trackEvent("quiz_complete", {
      quiz_id: QUIZ_ID,
      top_provider: numberedId(ranked[0]?.card.uid ?? "", 1),
      providers: ranked
        .map((item, index) => numberedId(item.card.uid, index + 1))
        .join(","),
    });
    setPhase("results");
  }

  function back() {
    if (phase === "intro") return;
    if (phase === "results") {
      setPhase("newsletter");
      return;
    }
    if (phase === "newsletter") {
      const last = QUIZ_QUESTIONS[QUIZ_QUESTIONS.length - 1];
      if (last) setPhase(last.id);
      return;
    }
    setPhase(previousQuestion(phase));
  }

  function restart() {
    clearQuizResultsCookie();
    started.current = false;
    setAnswers({});
    setMail(null);
    setMailOffer(false);
    setCelebrate(false);
    setPhase("intro");
  }

  return (
    <div className={styles.wrap}>
      <div
        className={
          phase === "results"
            ? `${styles.panel} ${styles.panelWide}`
            : phase === "intro"
              ? styles.introStage
              : styles.panel
        }
      >
        {phase === "intro" ? (
          <Intro wording={wording} onStart={start} />
        ) : phase === "newsletter" ? (
          <Newsletter
            headingRef={headingRef}
            onContinue={showResults}
            onBack={back}
          />
        ) : phase === "results" ? (
          <Results
            headingRef={headingRef}
            answers={answers}
            brands={brands}
            mail={mail}
            mailOffer={mailOffer}
            celebrate={celebrate}
            onJoined={(notice) => {
              setMail(notice);
              setMailOffer(false);
            }}
            onRestart={restart}
          />
        ) : (
          <Question
            headingRef={headingRef}
            id={phase}
            answers={answers}
            wording={wording}
            onChoose={choose}
            onBack={back}
          />
        )}
      </div>
    </div>
  );
}

function BackArrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

function Intro({
  wording,
  onStart,
}: {
  wording: QuizWording;
  onStart: () => void;
}) {
  const intro = introCopy(wording);
  return (
    <div className={styles.intro}>
      <h1 className={styles.heading}>{intro.heading}</h1>
      <div className={styles.introCopy}>
        <p className={styles.lede}>{intro.lede}</p>
        <p className={styles.privacy}>{intro.note}</p>
        <button type="button" className={styles.primary} onClick={onStart}>
          Start
        </button>
      </div>
    </div>
  );
}

function Question({
  headingRef,
  id,
  answers,
  wording,
  onChoose,
  onBack,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  id: QuizQuestionId;
  answers: QuizAnswers;
  wording: QuizWording;
  onChoose: (question: QuizQuestionId, optionId: string) => void;
  onBack: () => void;
}) {
  const question = questionWording(wording, id);
  const selected = answers[id];
  const progress = quizProgress(id);

  return (
    <>
      <div className={styles.progressRow}>
        <p className={styles.progress}>
          Question {progress.step} of {progress.total}
        </p>
        <ol className={styles.track} aria-hidden="true">
          {progress.marks.map((mark, index) => (
            <li key={index} className={styles.bubble} data-state={mark} />
          ))}
        </ol>
      </div>
      <h1
        ref={headingRef}
        id="quiz-prompt"
        tabIndex={-1}
        className={styles.prompt}
      >
        {question.prompt}
      </h1>
      {question.note ? <p className={styles.support}>{question.note}</p> : null}
      <div
        className={styles.options}
        role="group"
        aria-labelledby="quiz-prompt"
      >
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.option}
            aria-pressed={selected === option.id}
            onClick={() => onChoose(id, option.id)}
          >
            <span className={styles.optionLabel}>{option.label}</span>
            {option.detail ? (
              <span className={styles.optionDetail}>{option.detail}</span>
            ) : null}
          </button>
        ))}
      </div>
      <button type="button" className={styles.back} onClick={onBack}>
        <BackArrow />
        Back
      </button>
    </>
  );
}

type SignupAttempt = "pending" | "accepted" | "unavailable";

async function requestNewsletter(email: string): Promise<SignupAttempt> {
  try {
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: QUIZ_SOURCE }),
    });
    const payload: unknown = await response.json().catch(() => null);
    const outcome =
      payload && typeof payload === "object" && "result" in payload
        ? payload.result
        : null;
    if (outcome === "pending") return "pending";
    if (outcome === "already" || outcome === "subscribed") return "accepted";
    return "unavailable";
  } catch {
    return "unavailable";
  }
}

function Newsletter({
  headingRef,
  onContinue,
  onBack,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  onContinue: (
    choice: "submit" | "skip",
    hasEmail: boolean,
    mail?: MailNotice,
  ) => void;
  onBack: () => void;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const inputId = "quiz-email";
  const errorId = "quiz-email-error";
  const consentId = "quiz-email-consent";
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (value && !isNewsletterEmail(value)) {
      setError("Enter a valid email address, or leave this blank.");
      return;
    }
    setError("");
    if (!value) {
      onContinue("submit", false);
      return;
    }

    setSending(true);
    const attempt = await requestNewsletter(value);
    if (!alive.current) return;
    setSending(false);
    onContinue("submit", true, attempt === "pending" ? "pending" : null);
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 ref={headingRef} tabIndex={-1} className={styles.prompt}>
        Would you like to be added to our Newsletter for Coupon Codes and
        pricing updates?
      </h1>
      <p className={styles.lede}>
        Get verified telehealth promo codes, monthly price-drop alerts, and our
        free HRT provider comparison guide delivered to your inbox.
      </p>
      <label className={styles.emailLabel} htmlFor={inputId}>
        Email address <span className={styles.optional}>(optional)</span>
      </label>
      <input
        id={inputId}
        className={styles.email}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Enter your email address"
        value={email}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${consentId} ${errorId}` : consentId}
        disabled={sending}
        onChange={(event) => {
          setEmail(event.target.value);
          if (error) setError("");
        }}
      />
      {error ? (
        <p id={errorId} className={styles.formError} role="alert">
          {error}
        </p>
      ) : null}
      <p id={consentId} className={styles.consent}>
        <HugeiconsIcon
          icon={Tick02Icon}
          size={18}
          strokeWidth={2}
          className={styles.consentMark}
          aria-hidden="true"
        />
        <span>
          Sending this signs you up for those coupon codes and price updates.
          You can unsubscribe any time.{" "}
          <Link href={PRIVACY_HREF}>Privacy policy</Link>
        </span>
      </p>
      <div className={styles.signupActions}>
        <button type="submit" className={styles.primary} disabled={sending}>
          {sending ? "Sending…" : "Send Updates & See My Match"}
        </button>
        <hr className={styles.signupRule} />
        <button
          type="button"
          className={styles.skip}
          onClick={() => onContinue("skip", false)}
          disabled={sending}
        >
          No thanks, skip straight to my results →
        </button>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.back}
          onClick={onBack}
          disabled={sending}
        >
          <BackArrow />
          Back
        </button>
      </div>
    </form>
  );
}

function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className={styles.copy}
      onClick={copy}
      aria-label={copied ? `Copied code ${code}` : `Copy code ${code}`}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Offer({ card }: { card: QuizBrandCard }) {
  if (card.uid === "winona" && !card.offerCode) {
    return (
      <p className={styles.autoOffer}>15% off applied automatically via link</p>
    );
  }
  if (!card.offerCode && !card.offerNote) return null;
  return (
    <div className={styles.offerRow}>
      {card.offerCode ? (
        <p className={styles.dealCode}>
          <span className={styles.code}>Use code: {card.offerCode}</span>
          <CopyCode code={card.offerCode} />
        </p>
      ) : null}
      {card.offerNote ? (
        <p className={styles.codeNote}>{card.offerNote}</p>
      ) : null}
    </div>
  );
}

function WhyMatched({ reasons }: { reasons: readonly string[] }) {
  if (reasons.length === 0) return null;
  return (
    <div className={styles.whyBlock}>
      <p className={styles.whyLabel}>Why you matched</p>
      <ul className={styles.why}>
        {reasons.map((reason) => (
          <li key={reason}>
            <span className={styles.whyMark} aria-hidden="true">
              <HugeiconsIcon icon={Tick02Icon} size={11} strokeWidth={2.5} />
            </span>
            <span>{reason}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultCard({
  card,
  reasons,
  featured,
}: {
  card: QuizBrandCard;
  reasons: readonly string[];
  featured: boolean;
}) {
  const Title = featured ? "h2" : "h3";
  const identity = (
    <div className={styles.cardHead}>
      {card.logo ? (
        <span className={styles.logoTile}>
          <Image
            src={card.logo.src}
            alt={card.logo.alt}
            width={card.logo.width}
            height={card.logo.height}
            className={styles.logo}
          />
        </span>
      ) : null}
      <div>
        <Title className={styles.cardName}>{card.name}</Title>
      </div>
    </div>
  );
  const price = card.priceAmount ? (
    <p className={styles.price}>
      <span className={styles.amount}>{card.priceAmount}</span>
      {card.perMonth ? <span className={styles.per}>/mo</span> : null}
      {card.priceNote ? (
        <span className={styles.priceNote}>{card.priceNote}</span>
      ) : null}
    </p>
  ) : null;
  const links =
    card.reviewHref || card.pageHref ? (
      <div className={styles.links}>
        {card.reviewHref ? <Link href={card.reviewHref}>My review</Link> : null}
        {card.pageHref ? (
          <Link href={card.pageHref}>Products & pricing</Link>
        ) : null}
      </div>
    ) : null;
  const visit = card.visitHref ? (
    <a
      href={card.visitHref}
      className={styles.primary}
      {...visitLinkProps(card.name, "quiz_result")}
      onClick={() =>
        trackEvent(
          "affiliate_click",
          affiliateClickParams({
            provider: card.name,
            href: card.visitHref ?? "",
            offer: card.offerCode,
          }),
        )
      }
    >
      View {card.name} Plan →
      <span className="sr-only"> (affiliate link, opens in a new tab)</span>
    </a>
  ) : null;

  if (featured) {
    return (
      <article className={`${styles.card} ${styles.cardBest}`}>
        <div className={styles.bestCopy}>
          <p className={styles.badge}>Best match</p>
          {identity}
          <WhyMatched reasons={reasons} />
          {links}
        </div>
        <div className={styles.bestOffer}>
          {price}
          <Offer card={card} />
          {visit}
        </div>
      </article>
    );
  }

  return (
    <article className={styles.card}>
      {identity}
      {price}
      <WhyMatched reasons={reasons} />
      <Offer card={card} />
      {visit}
      {links}
    </article>
  );
}

function InsuranceNote({ brands }: { brands: readonly QuizBrandCard[] }) {
  const menorx = brands.find((brand) => brand.uid === "menorx");
  const name = menorx?.name ?? "MyMenopauseRx";
  const href = menorx?.visitHref;
  const clinic = href ? (
    <a
      href={href}
      {...visitLinkProps(name, "quiz_insurance")}
      onClick={() =>
        trackEvent(
          "affiliate_click",
          affiliateClickParams({
            provider: name,
            href,
            offer: menorx?.offerCode,
            placement: "quiz_insurance",
          }),
        )
      }
    >
      {name}
      <span className="sr-only"> (affiliate link, opens in a new tab)</span>
    </a>
  ) : (
    name
  );

  return (
    <section className={styles.insurance}>
      <h2>Prefer to use commercial medical and prescription insurance?</h2>
      <p>
        Most online HRT clinics operate on transparent flat self-pay pricing
        (and accept HSA/FSA cards) with no deductibles or surprise bills.
        However, if you want to attempt to use commercial medical and
        prescription insurance, check out {clinic}. They offer 1:1 video visits
        for $99 (if paying out of pocket or if your plan isn’t in-network) and
        will send standard prescriptions directly to your local pharmacy. Please
        verify your specific plan coverage with them before booking.
      </p>
      {menorx?.reviewHref || menorx?.pageHref ? (
        <div className={styles.links}>
          {menorx.reviewHref ? (
            <Link href={menorx.reviewHref}>My review</Link>
          ) : null}
          {menorx.pageHref ? (
            <Link href={menorx.pageHref}>Products & pricing</Link>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

function ResultsSignup({
  onJoined,
}: {
  onJoined: (notice: MailNotice) => void;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const inputId = "results-email";
  const errorId = "results-email-error";
  const consentId = "results-email-consent";
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!isNewsletterEmail(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSending(true);
    const attempt = await requestNewsletter(value);
    if (!alive.current) return;
    setSending(false);
    trackEvent("quiz_newsletter", {
      quiz_id: QUIZ_ID,
      choice: "submit",
      has_email: "yes",
    });
    if (attempt === "unavailable") return;
    onJoined(attempt === "pending" ? "pending" : null);
  }

  return (
    <form className={styles.resultsSignup} onSubmit={submit} noValidate>
      <h2>Still want the coupon codes and price updates?</h2>
      <p>
        I can send promo codes, price alerts, and the free HRT provider
        comparison chart. You can unsubscribe any time.
      </p>
      <label className={styles.emailLabel} htmlFor={inputId}>
        Email address
      </label>
      <input
        id={inputId}
        className={styles.email}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Enter your email address"
        value={email}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${consentId} ${errorId}` : consentId}
        disabled={sending}
        onChange={(event) => {
          setEmail(event.target.value);
          if (error) setError("");
        }}
      />
      {error ? (
        <p id={errorId} className={styles.formError} role="alert">
          {error}
        </p>
      ) : null}
      <p id={consentId} className={styles.consent}>
        <HugeiconsIcon
          icon={Tick02Icon}
          size={18}
          strokeWidth={2}
          className={styles.consentMark}
          aria-hidden="true"
        />
        <span>
          Sending this signs you up for those coupon codes and price updates.{" "}
          <Link href={PRIVACY_HREF}>Privacy policy</Link>
        </span>
      </p>
      <button type="submit" className={styles.primary} disabled={sending}>
        {sending ? "Sending…" : "Send updates"}
      </button>
    </form>
  );
}

function Results({
  headingRef,
  answers,
  brands,
  mail,
  mailOffer,
  celebrate,
  onJoined,
  onRestart,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  answers: QuizAnswers;
  brands: readonly QuizBrandCard[];
  mail: MailNotice;
  mailOffer: boolean;
  celebrate: boolean;
  onJoined: (notice: MailNotice) => void;
  onRestart: () => void;
}) {
  const cards = shownResults(answers, brands);
  const disclosure = cards.some((item) => item.card.visitHref) ? (
    <p className={styles.resultsNote}>
      If you use a visit link, I may earn a commission, at no extra cost to you.{" "}
      <Link href={DISCLOSURE_HREF}>Affiliate disclosure</Link>
    </p>
  ) : null;

  return (
    <>
      {celebrate ? <Fireworks /> : null}
      <div className={styles.resultsHead}>
        <h1 ref={headingRef} tabIndex={-1} className={styles.heading}>
          Clinics that fit
        </h1>
        <button type="button" className={styles.restart} onClick={onRestart}>
          <span aria-hidden="true">
            <HugeiconsIcon icon={RefreshIcon} size={18} strokeWidth={1.75} />
          </span>
          Retake quiz
        </button>
      </div>
      <p className={styles.lede}>
        Based on what you told me, I’d start with the best match. This is my
        experience, not medical advice.
      </p>
      {mail === "pending" ? (
        <p className={styles.note}>
          Check your email and confirm. I won’t send coupon codes or price
          updates until you do.
        </p>
      ) : null}
      {cards.length === 0 ? (
        <p className={styles.note}>
          I couldn’t load those clinics just now. Please try again in a minute.
        </p>
      ) : (
        <div className={styles.results}>
          {cards[0] ? (
            <ResultCard
              card={cards[0].card}
              reasons={cards[0].reasons}
              featured
            />
          ) : null}
          {cards.length > 1 ? (
            <div className={styles.also}>
              <p className={styles.alsoLabel}>Also close</p>
              <ol className={styles.alsoList}>
                {cards.slice(1).map((item) => (
                  <li key={item.card.uid}>
                    <ResultCard
                      card={item.card}
                      reasons={item.reasons}
                      featured={false}
                    />
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          {mailOffer ? <ResultsSignup onJoined={onJoined} /> : null}
          <InsuranceNote brands={brands} />
          {disclosure}
        </div>
      )}
      <hr className={styles.resultsRule} />
      <div className={styles.resultsLinks}>
        <Link href={PRICE_COMPARISON_PATH}>
          Compare all 12 providers side by side
        </Link>
      </div>
    </>
  );
}
