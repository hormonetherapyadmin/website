import {
  Brain01Icon,
  Calendar03Icon,
  CreditCardIcon,
  FanIcon,
  HeartCheckIcon,
  Medicine02Icon,
  MoneyBag02Icon,
  Shield01Icon,
  SmileIcon,
  SparklesIcon,
  StethoscopeIcon,
  Sun03Icon,
  TestTube01Icon,
  TShirtIcon,
  Video01Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import Image from "next/image";
import { HUB_MATCH_BUTTON } from "@/lib/site";
import { ChartEmailForm } from "./email-form";
import { HubName } from "./hub-name";
import { HubSteps } from "./hub-steps";
import styles from "./price-check.module.css";

type Item = { icon: IconSvgElement; label: string };

/** The chart topics named in the opening paragraph. */
const CHART_TOPICS: readonly Item[] = [
  { icon: StethoscopeIcon, label: "Consultation fees" },
  { icon: CreditCardIcon, label: "Membership requirements" },
  { icon: Shield01Icon, label: "Insurance questions" },
  { icon: TestTube01Icon, label: "Lab-testing approaches" },
  { icon: Wallet01Icon, label: "Typical monthly out-of-pocket costs" },
  { icon: Video01Icon, label: "Care models (1:1 video calls or not)" },
];

const MATCH_PREVIEW = [
  {
    icon: Wallet01Icon,
    question: "Ideal Monthly Budget",
    a: [
      "Lower Monthly Cost",
      "Focus on budget-friendly self-pay plans or lower monthly ranges.",
    ],
    b: [
      "Flexible / All-Inclusive",
      "Willing to invest more for broader support or bundled care options.",
    ],
  },
  {
    icon: TestTube01Icon,
    question: "Lab Testing vs. Symptom-Based Care",
    a: [
      "Skip Labs for Now",
      "Save upfront costs and start based on your symptoms alone.",
    ],
    b: [
      "Baseline Lab Work First",
      "Complete hormone-level lab testing before your clinician review.",
    ],
  },
  {
    icon: SparklesIcon,
    question: "Specialized Vitality & Support Options",
    a: [
      "Core Menopause Care",
      "Focus strictly on everyday relief without specialized add-ons.",
    ],
    b: [
      "Added Vitality Support",
      "Explore platforms offering broader energy, strength & wellness options.",
    ],
  },
  {
    icon: Video01Icon,
    question: "Clinician Interaction Style",
    a: [
      "Async / Messaging Care",
      "Complete intake online on your own schedule—no live video call.",
    ],
    b: [
      "1-on-1 Video Visit",
      "Speak face-to-face with a clinician to talk through your questions.",
    ],
  },
  {
    icon: HeartCheckIcon,
    question: "Weight Management & Healthy Aging",
    a: [
      "Menopause Focus Only",
      "Keep your care plan centered on core midlife & menopause needs.",
    ],
    b: [
      "Broader Wellness Options",
      "Include platforms with weight & healthy-aging program options.",
    ],
  },
] as const;

const COSTS = [
  {
    icon: Brain01Icon,
    title: "Work & Focus",
    body: "Restless nights, brain fog, and afternoon slumps can make busy workdays and big projects feel much harder than they need to be.",
  },
  {
    icon: MoneyBag02Icon,
    title: "Trial-and-Error Programs",
    body: "Spending hundreds (or thousands) of dollars a year on generic plans, apps, and short-term programs that aren't tailored to midlife changes.",
  },
  {
    icon: Medicine02Icon,
    title: "Over-the-Counter Supplements",
    body: "Paying $40 to $80 a month for shelves of general blends and gummies that end up sitting unused.",
    figure: "$40–$80",
    unit: "a month",
  },
  {
    icon: TShirtIcon,
    title: "Updating Your Closet",
    body: "Buying replacement workwear and everyday staples when your body's needs shift.",
  },
  {
    icon: FanIcon,
    title: "Everyday Comfort & Sleep",
    body: "Buying extra fans, bedding, and quick fixes to manage individual symptoms one by one.",
  },
  {
    icon: SmileIcon,
    title: "Feeling Like Yourself",
    body: "Constant fatigue and frustration can take a toll on your day-to-day drive and confidence.",
  },
] as const;

function Icon({ icon, size = 22 }: { icon: IconSvgElement; size?: number }) {
  return (
    <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} aria-hidden />
  );
}

function Chevron() {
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
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" className={styles.check} aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.5 10.5l3 3 6-6.5" />
    </svg>
  );
}

/**
 * The ads outline. Shown until a Micro Site document is published with
 * slices. HormoneTherapyHub.com is text, never a link.
 */
export function PriceCheckOutline() {
  return (
    <article className={styles.story}>
      <header className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={`${styles.heroTitle} ${styles.rise}`}>
              Find My Menopause <em>Match</em>
            </h1>
            <p className={`${styles.heroDek} ${styles.rise}`}>
              Where, How, and What It Will Cost to Treat Your Symptoms
            </p>
            <div className={`${styles.heroActions} ${styles.rise}`}>
              <a href="#get-the-chart" className={styles.buttonBig}>
                Email me the free chart
              </a>
              <a href="#match" className={styles.buttonText}>
                See the 5 questions
                <Chevron />
              </a>
            </div>
            <ul className={`${styles.heroFacts} ${styles.rise}`}>
              <li>
                <Check />9 online providers, tried firsthand
              </li>
              <li>
                <Check />5 quick questions
              </li>
              <li>
                <Check />
                Patient reviewer—not a doctor
              </li>
            </ul>
          </div>
          <figure className={`${styles.heroFigure} ${styles.riseLate}`}>
            <Image
              className={styles.heroPhoto}
              src="/mockup/peggy-portrait.jpg"
              alt="Portrait of me, the patient reviewer behind this chart"
              width={1389}
              height={1600}
              sizes="(max-width: 960px) 90vw, 576px"
              priority
            />
          </figure>
        </div>
      </header>

      <section
        id="get-the-chart"
        className={`${styles.band} ${styles.navy}`}
        aria-labelledby="chart-heading"
      >
        <div className={`${styles.wrap} ${styles.chartGrid}`}>
          <div className={styles.reveal}>
            <h2 id="chart-heading" className={styles.h2}>
              Free, Side-by-Side Comparison Chart
            </h2>
            <p className={styles.lead}>
              I put together a free, side-by-side price comparison chart that
              breaks down what to expect with online menopause care—consultation
              fees, membership requirements, insurance questions, lab-testing
              approaches, and typical monthly out-of-pocket costs, along with
              how different care models compare (1:1 video calls or not). Head
              over to <HubName />
              —where you’ll also find coupon codes and details to help you get
              started—or enter your email below and I’ll send that Price
              Comparison Chart straight to your inbox.
            </p>
            <ul className={styles.topics}>
              {CHART_TOPICS.map((topic) => (
                <li key={topic.label}>
                  <span className={styles.topicIcon}>
                    <Icon icon={topic.icon} size={30} />
                  </span>
                  {topic.label}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.formCard} ${styles.reveal}`}>
            <p className={styles.formCardTitle}>
              Get the Price Comparison Chart
            </p>
            <p className={styles.formCardDek}>Straight to your inbox. Free.</p>
            <ChartEmailForm id="chart-top" />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="know-heading">
        <div className={`${styles.wrap} ${styles.knowGrid}`}>
          <figure className={`${styles.knowFigure} ${styles.reveal}`}>
            <Image
              src="/mockup/test-kits/peggy-standing.jpg"
              alt="Me at home in a black top and jeans, arms crossed and smiling"
              width={1000}
              height={1500}
              sizes="(max-width: 960px) 90vw, 480px"
            />
          </figure>
          <div className={styles.reveal}>
            <h2 id="know-heading" className={styles.h2}>
              How Do I Know?
            </h2>
            <p className={styles.lead}>
              I’m a consumer advocate and patient reviewer—not a doctor. When my
              own symptoms began, I was shocked by how hard it was to find out
              what care really costs. So, over the course of a few years, I
              signed up with 9 different online providers and went through each
              provider’s process myself—so you don’t have to.
            </p>
            <a href="#get-the-chart" className={styles.buttonBig}>
              Email me the free chart
            </a>
          </div>
        </div>
      </section>

      <section
        id="match"
        className={`${styles.band} ${styles.white} ${styles.squiggles}`}
        aria-labelledby="match-heading"
      >
        <div className={styles.wrap}>
          <div className={`${styles.centerHead} ${styles.reveal}`}>
            <p className={styles.eyebrow}>
              Find My Menopause Match – A Personalized Tool with 5 Quick
              Questions
            </p>
            <h2 id="match-heading" className={styles.h2}>
              Want to Skip the Hours of Research?
            </h2>
            <p className={styles.lead}>
              Rather than guessing, I researched and compared 9 telehealth
              providers across the practical details women care about most,
              weighting each question so your priorities shape your results.
            </p>
          </div>
          <ol className={styles.questions}>
            {MATCH_PREVIEW.map((row, index) => (
              <li key={row.question} className={styles.reveal}>
                <div className={styles.questionTop} aria-hidden="true">
                  <span className={styles.questionNumber}>{index + 1}</span>
                  {index > 0 ? (
                    <span className={styles.questionIcon}>
                      <Icon icon={row.icon} size={26} />
                    </span>
                  ) : null}
                </div>
                <h3 className={styles.questionTitle}>{row.question}</h3>
                <div className={styles.choices}>
                  <div className={styles.choice}>
                    <span className={styles.choiceTag}>Option A</span>
                    <strong>{row.a[0]}</strong>
                    <span className={styles.choiceText}>{row.a[1]}</span>
                  </div>
                  <span className={styles.or} aria-hidden="true">
                    or
                  </span>
                  <div className={styles.choice}>
                    <span className={styles.choiceTag}>Option B</span>
                    <strong>{row.b[0]}</strong>
                    <span className={styles.choiceText}>{row.b[1]}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className={`${styles.stepsRow} ${styles.reveal}`}>
            <HubSteps />
            <p className={styles.instruction}>
              Open a new tab and type <HubName /> into your browser, then click
              the “{HUB_MATCH_BUTTON}” button in the upper right-hand corner to
              take the 5-question quiz in just a couple of minutes.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`${styles.band} ${styles.white} ${styles.squiggleBottom}`}
        aria-labelledby="cost-heading"
      >
        <div className={styles.wrap}>
          <div className={`${styles.costHead} ${styles.reveal}`}>
            <div>
              <h2 id="cost-heading" className={styles.h2}>
                Menopause: The Real Cost of Trial-and-Error Fixes
              </h2>
              <p className={styles.lead}>
                Many women hesitate to explore menopause care because they worry
                about the cost—and honestly, many don’t realize insurance may
                cover part of the costs. What often gets overlooked is what
                unaddressed symptoms can cost you day to day in time, energy,
                and convenience.
              </p>
            </div>
            <div className={styles.costPhoto}>
              <Image
                src="/mockup/clinic-life/inner-balance-morning.jpg"
                alt="A smiling woman with short gray hair holding a cup of coffee among green plants"
                width={1500}
                height={500}
                sizes="(max-width: 960px) 90vw, 640px"
              />
            </div>
          </div>
          <ul className={styles.costs}>
            {COSTS.map((item) => (
              <li
                key={item.title}
                className={`${styles.reveal} ${"figure" in item ? styles.costFeature : ""}`}
              >
                <span className={styles.costIcon}>
                  <Icon icon={item.icon} size={34} />
                </span>
                <h3>{item.title}</h3>
                {"figure" in item ? (
                  <p className={styles.costFigure} aria-hidden="true">
                    {item.figure} <span>{item.unit}</span>
                  </p>
                ) : null}
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <p
            className={`${styles.instruction} ${styles.instructionBox} ${styles.reveal}`}
          >
            Open a new tab and go to <HubName />, then click the{" "}
            {HUB_MATCH_BUTTON} button in the upper right-hand corner to take the
            quiz and see how your answers line up with different providers.
          </p>
        </div>
      </section>

      <section
        className={`${styles.band} ${styles.cream}`}
        aria-labelledby="waiting-heading"
      >
        <div className={`${styles.wrap} ${styles.storyGrid}`}>
          <div className={styles.reveal}>
            <h2 id="waiting-heading" className={styles.h2}>
              Why Waiting on Menopause Care Can Cost More Than You Think
            </h2>
            <p className={styles.pull}>
              If you’re on the fence about looking into menopause care right
              now, I get it—I was right there too.
            </p>
            <p>
              Like plenty of women in their 50s, I’m used to handling a lot.
              With 30 years in commercial banking and corporate sales, plus life
              as a wife, mom, and grandmother, my default is to push through.
              When my sleep suffered, I tried extra cooling gear. When my
              routine felt harder, I reached for another coffee and kept going.
              Like so many women, I held off because I wasn’t sure what care
              cost, how insurance worked, or who to trust.
            </p>
          </div>
          <div className={`${styles.turning} ${styles.reveal}`}>
            <h3>The Turning Point</h3>
            <p>
              Once I felt like myself again, I saw how much time and money I’d
              already spent on piecemeal fixes—and once I discovered
              professional online care, I realized how simple and surprisingly
              affordable menopause care could actually be. What remained
              frustrating, though, was how hard it was to compare online care
              pricing clearly. When the first option didn’t help as much as I
              wanted, I continued the search until I found the best fit for me.
              That’s why, as an independent patient reviewer, I went through 9
              different online providers firsthand (yes, I really did that so
              you don’t have to!) and tracked consultation fees, membership
              rules, insurance questions, lab steps, and typical monthly
              out-of-pocket costs.
            </p>
          </div>
        </div>

        <div className={`${styles.wrap} ${styles.timeline}`}>
          <div className={`${styles.centerHead} ${styles.reveal}`}>
            <h3 className={styles.h3}>Today vs. Five Years From Now</h3>
            <p>
              Looking back, getting clear information earlier would have saved
              me a lot of guesswork.
            </p>
          </div>
          <div className={styles.compare}>
            <div className={`${styles.compareCard} ${styles.reveal}`}>
              <span className={styles.compareIcon}>
                <Icon icon={Sun03Icon} size={34} />
              </span>
              <h4>How you feel today</h4>
              <p>
                Waking up more rested, walking into meetings with a clearer
                head, wearing clothes that feel comfortable, and having steadier
                energy for your evenings and family.
              </p>
            </div>
            <div className={`${styles.compareCard} ${styles.reveal}`}>
              <span className={styles.compareIcon}>
                <Icon icon={Calendar03Icon} size={34} />
              </span>
              <h4>Looking ahead</h4>
              <p>
                Perimenopause and menopause are a major life transition, not a
                quick one-year detour. Having reliable information now helps you
                plan for your energy and well-being over the years ahead.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${styles.band} ${styles.blush}`}
        aria-labelledby="guess-heading"
      >
        <div className={`${styles.wrap} ${styles.finalGrid}`}>
          <div className={styles.reveal}>
            <h2 id="guess-heading" className={styles.h2}>
              You Don’t Have to Guess (Or Sign Up With 9 Portals Like I Did)
            </h2>
            <p className={styles.lead}>
              If cost questions or confusing options have kept you on pause,
              start with clear side-by-side facts. I put what I gathered from
              testing those 9 providers into a free Price Comparison Chart so
              you can see the numbers upfront. I also have a YouTube channel,
              Hormone Therapy Hub, as well.
            </p>
            <p className={`${styles.instruction} ${styles.instructionBox}`}>
              Open a new tab and type <HubName /> into your browser to read my
              reviews, check available offers and savings details, and take the
              quick quiz on my home page to match your symptoms, budget, and
              care preferences with a fitting option—or drop your email below
              and I’ll send that Price Comparison Chart straight to your inbox.
            </p>
          </div>
          <div className={`${styles.formCard} ${styles.reveal}`}>
            <p className={styles.formCardTitle}>
              Get the Price Comparison Chart
            </p>
            <p className={styles.formCardDek}>Straight to your inbox. Free.</p>
            <ChartEmailForm id="chart-bottom" />
          </div>
        </div>
      </section>
    </article>
  );
}
