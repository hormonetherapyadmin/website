import { asText, isFilled, type RichTextField } from "@prismicio/client";
import { CardIcon, hasCardIcon } from "@/components/card-icon";
import { HubSteps } from "@/components/price-check/hub-steps";
import { RichText } from "@/components/rich-text";
import {
  SliceSection,
  type SliceSectionFields,
} from "@/components/slice-section";
import styles from "./quiz-preview.module.css";

type QuizQuestion = {
  question?: RichTextField | null;
  icon?: string | null;
  option_a?: string | null;
  option_a_text?: string | null;
  option_b?: string | null;
  option_b_text?: string | null;
};

type QuizPreviewPrimary = Partial<SliceSectionFields> & {
  questions?: readonly QuizQuestion[] | null;
  text?: RichTextField | null;
};

function Choice({
  tag,
  title,
  text,
}: {
  tag: string;
  title?: string | null;
  text?: string | null;
}) {
  const name = title?.trim();
  if (!name) return null;
  return (
    <div className={styles.choice}>
      <span className={styles.choiceTag}>{tag}</span>
      <strong>{name}</strong>
      {text?.trim() ? (
        <span className={styles.choiceText}>{text.trim()}</span>
      ) : null}
    </div>
  );
}

/**
 * The quiz questions, each with its two answers. The first question is
 * the large navy card. A question with no words is hidden. How to take
 * the quiz sits beside a drawing of the hub's Find My HRT Match button.
 */
export function QuizPreview({ primary }: { primary: QuizPreviewPrimary }) {
  const Title = asText(primary.heading ?? []).trim() ? "h3" : "h2";
  const questions = (primary.questions ?? []).filter((row) =>
    isFilled.richText(row.question),
  );

  return (
    <SliceSection section={primary} align="center">
      {questions.length > 0 ? (
        <ol className={styles.questions}>
          {questions.map((row, index) => {
            const both = Boolean(row.option_a?.trim() && row.option_b?.trim());
            return (
              <li key={index}>
                <div className={styles.top} aria-hidden="true">
                  <span className={styles.number}>{index + 1}</span>
                  {index > 0 && hasCardIcon(row.icon) ? (
                    <span className={styles.icon}>
                      <CardIcon name={row.icon} size={26} />
                    </span>
                  ) : null}
                </div>
                <RichText
                  field={row.question}
                  as={Title}
                  unstyled
                  className={styles.title}
                />
                <div className={styles.choices} data-count={both ? "2" : "1"}>
                  <Choice
                    tag="Option A"
                    title={row.option_a}
                    text={row.option_a_text}
                  />
                  {both ? (
                    <span className={styles.or} aria-hidden="true">
                      or
                    </span>
                  ) : null}
                  <Choice
                    tag="Option B"
                    title={row.option_b}
                    text={row.option_b_text}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      ) : null}
      {isFilled.richText(primary.text) ? (
        <div className={styles.steps}>
          <HubSteps />
          <RichText field={primary.text} className={styles.stepsText} />
        </div>
      ) : null}
    </SliceSection>
  );
}

export default QuizPreview;
