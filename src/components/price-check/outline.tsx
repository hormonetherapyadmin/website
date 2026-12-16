import type { ReactNode } from "react";
import { HUB_MATCH_BUTTON } from "@/lib/site";
import { ChartEmailForm } from "./email-form";
import { HubName } from "./hub-name";
import styles from "./price-check.module.css";

const MATCH_PREVIEW = [
  {
    question: "Ideal Monthly Budget",
    a: "Lower Monthly Cost: Focus on budget-friendly self-pay plans or lower monthly ranges.",
    b: "Flexible / All-Inclusive: Willing to invest more for broader support or bundled care options.",
  },
  {
    question: "Lab Testing vs. Symptom-Based Care",
    a: "Skip Labs for Now: Save upfront costs and start based on your symptoms alone.",
    b: "Baseline Lab Work First: Complete hormone-level lab testing before your clinician review.",
  },
  {
    question: "Specialized Vitality & Support Options",
    a: "Core Menopause Care: Focus strictly on everyday relief without specialized add-ons.",
    b: "Added Vitality Support: Explore platforms offering broader energy, strength & wellness options.",
  },
  {
    question: "Clinician Interaction Style",
    a: "Async / Messaging Care: Complete intake online on your own schedule—no live video call.",
    b: "1-on-1 Video Visit: Speak face-to-face with a clinician to talk through your questions.",
  },
  {
    question: "Weight Management & Healthy Aging",
    a: "Menopause Focus Only: Keep your care plan centered on core midlife & menopause needs.",
    b: "Broader Wellness Options: Include platforms with weight & healthy-aging program options.",
  },
] as const;

const COSTS = [
  {
    title: "Work & Focus",
    body: "Restless nights, brain fog, and afternoon slumps can make busy workdays and big projects feel much harder than they need to be.",
  },
  {
    title: "Trial-and-Error Programs",
    body: "Spending hundreds (or thousands) of dollars a year on generic plans, apps, and short-term programs that aren't tailored to midlife changes.",
  },
  {
    title: "Over-the-Counter Supplements",
    body: "Paying $40 to $80 a month for shelves of general blends and gummies that end up sitting unused.",
  },
  {
    title: "Updating Your Closet",
    body: "Buying replacement workwear and everyday staples when your body's needs shift.",
  },
  {
    title: "Everyday Comfort & Sleep",
    body: "Buying extra fans, bedding, and quick fixes to manage individual symptoms one by one.",
  },
  {
    title: "Feeling Like Yourself",
    body: "Constant fatigue and frustration can take a toll on your day-to-day drive and confidence.",
  },
] as const;

function GoToHub({ children }: { children: ReactNode }) {
  return <p className={styles.instruction}>{children}</p>;
}

/**
 * The ads outline. Shown until a Micro Site document is published with
 * slices. HormoneTherapyHub.com is text, never a link.
 */
export function PriceCheckOutline() {
  return (
    <article className={styles.story}>
      <header className={styles.hero}>
        <h1>Find My Menopause Match</h1>
        <p className={styles.dek}>
          Where, How, and What It Will Cost to Treat Your Symptoms
        </p>
      </header>

      <section className={styles.section} aria-labelledby="chart-heading">
        <h2 id="chart-heading">Free, Side-by-Side Comparison Chart</h2>
        <p>
          I put together a free, side-by-side price comparison chart that breaks
          down what to expect with online menopause care—consultation fees,
          membership requirements, insurance questions, lab-testing approaches,
          and typical monthly out-of-pocket costs, along with how different care
          models compare (1:1 video calls or not). Head over to <HubName />
          —where you’ll also find coupon codes and details to help you get
          started—or enter your email below and I’ll send that Price Comparison
          Chart straight to your inbox.
        </p>
        <h3 className={styles.subhead}>How Do I Know?</h3>
        <p>
          I’m a consumer advocate and patient reviewer—not a doctor. When my own
          symptoms began, I was shocked by how hard it was to find out what care
          really costs. So, over the course of a few years, I signed up with 9
          different online providers and went through each provider’s process
          myself—so you don’t have to.
        </p>
        <ChartEmailForm id="chart-top" />
      </section>

      <section className={styles.section} aria-labelledby="match-heading">
        <p className={styles.kicker}>
          Find My Menopause Match – A Personalized Tool with 5 Quick Questions
        </p>
        <h2 id="match-heading">Want to Skip the Hours of Research?</h2>
        <p>
          Rather than guessing, I researched and compared 9 telehealth providers
          across the practical details women care about most, weighting each
          question so your priorities shape your results.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table} aria-labelledby="match-heading">
            <thead>
              <tr>
                <th scope="col">Quiz Question</th>
                <th scope="col">Option A</th>
                <th scope="col">Option B</th>
              </tr>
            </thead>
            <tbody>
              {MATCH_PREVIEW.map((row) => (
                <tr key={row.question}>
                  <th scope="row">{row.question}</th>
                  <td>{row.a}</td>
                  <td>{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GoToHub>
          Open a new tab and type <HubName /> into your browser, then click the
          “{HUB_MATCH_BUTTON}” button in the upper right-hand corner to take the
          5-question quiz in just a couple of minutes.
        </GoToHub>
      </section>

      <section className={styles.section} aria-labelledby="cost-heading">
        <h2 id="cost-heading">
          Menopause: The Real Cost of Trial-and-Error Fixes
        </h2>
        <p>
          Many women hesitate to explore menopause care because they worry about
          the cost—and honestly, many don’t realize insurance may cover part of
          the costs. What often gets overlooked is what unaddressed symptoms can
          cost you day to day in time, energy, and convenience.
        </p>
        <ul className={styles.costs}>
          {COSTS.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
        <GoToHub>
          Open a new tab and go to <HubName />, then click the{" "}
          {HUB_MATCH_BUTTON} button in the upper right-hand corner to take the
          quiz and see how your answers line up with different providers.
        </GoToHub>
      </section>

      <section className={styles.section} aria-labelledby="waiting-heading">
        <h2 id="waiting-heading">
          Why Waiting on Menopause Care Can Cost More Than You Think
        </h2>
        <p>
          If you’re on the fence about looking into menopause care right now, I
          get it—I was right there too.
        </p>
        <p>
          Like plenty of women in their 50s, I’m used to handling a lot. With 30
          years in commercial banking and corporate sales, plus life as a wife,
          mom, and grandmother, my default is to push through. When my sleep
          suffered, I tried extra cooling gear. When my routine felt harder, I
          reached for another coffee and kept going. Like so many women, I held
          off because I wasn’t sure what care cost, how insurance worked, or who
          to trust.
        </p>
        <h3>The Turning Point</h3>
        <p>
          Once I felt like myself again, I saw how much time and money I’d
          already spent on piecemeal fixes—and once I discovered professional
          online care, I realized how simple and surprisingly affordable
          menopause care could actually be. What remained frustrating, though,
          was how hard it was to compare online care pricing clearly. When the
          first option didn’t help as much as I wanted, I continued the search
          until I found the best fit for me. That’s why, as an independent
          patient reviewer, I went through 9 different online providers
          firsthand (yes, I really did that so you don’t have to!) and tracked
          consultation fees, membership rules, insurance questions, lab steps,
          and typical monthly out-of-pocket costs.
        </p>
        <h3>Today vs. Five Years From Now</h3>
        <p>
          Looking back, getting clear information earlier would have saved me a
          lot of guesswork.
        </p>
        <div className={styles.split}>
          <div className={styles.card}>
            <h4>How you feel today</h4>
            <p>
              Waking up more rested, walking into meetings with a clearer head,
              wearing clothes that feel comfortable, and having steadier energy
              for your evenings and family.
            </p>
          </div>
          <div className={styles.card}>
            <h4>Looking ahead</h4>
            <p>
              Perimenopause and menopause are a major life transition, not a
              quick one-year detour. Having reliable information now helps you
              plan for your energy and well-being over the years ahead.
            </p>
          </div>
        </div>
        <h3>You Don’t Have to Guess (Or Sign Up With 9 Portals Like I Did)</h3>
        <p>
          If cost questions or confusing options have kept you on pause, start
          with clear side-by-side facts. I put what I gathered from testing
          those 9 providers into a free Price Comparison Chart so you can see
          the numbers upfront. I also have a YouTube channel, Hormone Therapy
          Hub, as well.
        </p>
        <GoToHub>
          Open a new tab and type <HubName /> into your browser to read my
          reviews, check available offers and savings details, and take the
          quick quiz on my home page to match your symptoms, budget, and care
          preferences with a fitting option—or drop your email below and I’ll
          send that Price Comparison Chart straight to your inbox.
        </GoToHub>
        <ChartEmailForm id="chart-bottom" />
      </section>
    </article>
  );
}
