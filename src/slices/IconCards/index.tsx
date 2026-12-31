import { asText, isFilled, type RichTextField } from "@prismicio/client";
import { CardIcon, hasCardIcon } from "@/components/card-icon";
import { RichText } from "@/components/rich-text";
import {
  SliceSection,
  type SliceSectionFields,
} from "@/components/slice-section";
import styles from "./icon-cards.module.css";

type IconCard = {
  icon?: string | null;
  heading?: RichTextField | null;
  text?: RichTextField | null;
  navy?: boolean | null;
};

type IconCardsPrimary = Partial<SliceSectionFields> & {
  cards?: readonly IconCard[] | null;
};

/** Two or four cards sit two across. Any other count is three across. */
export function cardsAcross(count: number) {
  return count === 2 || count === 4 ? 2 : 3;
}

/**
 * White cards, each with an icon, a heading, and a sentence. Navy card
 * turns one card dark. A card with no heading and no sentence is hidden.
 */
export function IconCards({ primary }: { primary: IconCardsPrimary }) {
  const Title = asText(primary.heading ?? []).trim() ? "h3" : "h2";
  const cards = (primary.cards ?? []).filter(
    (card) => isFilled.richText(card.heading) || isFilled.richText(card.text),
  );

  return (
    <SliceSection section={primary}>
      {cards.length > 0 ? (
        <ul
          className={styles.cards}
          data-across={String(cardsAcross(cards.length))}
        >
          {cards.map((card, index) => (
            <li
              key={index}
              className={styles.card}
              data-navy={card.navy ? "true" : undefined}
            >
              {hasCardIcon(card.icon) ? (
                <span className={styles.icon}>
                  <CardIcon name={card.icon} size={34} />
                </span>
              ) : null}
              <RichText
                field={card.heading}
                as={Title}
                unstyled
                className={styles.title}
              />
              <RichText
                field={card.text}
                as="p"
                unstyled
                className={styles.text}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </SliceSection>
  );
}

export default IconCards;
