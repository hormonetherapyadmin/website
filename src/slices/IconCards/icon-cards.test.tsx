import { renderToStaticMarkup } from "react-dom/server";
import type { RichTextField } from "@prismicio/client";
import { describe, expect, it } from "vitest";
import type { SliceSectionFields } from "@/components/slice-section";
import { cardsAcross, IconCards } from "./index";

const rich = (value: string) =>
  [{ type: "paragraph", text: value, spans: [] }] as RichTextField;

const emptyRich = [] as RichTextField;

function section(heading = ""): SliceSectionFields {
  return {
    small_heading: emptyRich,
    heading: heading ? rich(heading) : emptyRich,
    intro: emptyRich,
    link: { link_type: "Any" },
    background: "Transparent",
    space_above: "None",
    space_below: "None",
  };
}

const card = (heading: string, icon = "Brain", navy = false) => ({
  icon,
  heading: rich(heading),
  text: rich(`About ${heading}.`),
  navy,
});

describe("cardsAcross", () => {
  it("puts two or four cards two across and the rest three", () => {
    expect([1, 2, 3, 4, 5, 6].map(cardsAcross)).toEqual([3, 2, 3, 2, 3, 3]);
  });
});

describe("IconCards", () => {
  it("renders each card under the section heading and hides empty cards", () => {
    const markup = renderToStaticMarkup(
      <IconCards
        primary={{
          ...section("Menopause: The Real Cost of Trial-and-Error Fixes"),
          cards: [
            card("Work & Focus"),
            card("Over-the-Counter Supplements", "Medicine", true),
            { icon: "Fan", heading: emptyRich, text: emptyRich, navy: false },
          ],
        }}
      />,
    );
    expect(markup.match(/<li/g)).toHaveLength(2);
    expect(markup).toContain("<h3");
    expect(markup).toContain("About Work &amp; Focus.");
    expect(markup).toContain('data-navy="true"');
    expect(markup).toContain('data-across="2"');
  });

  it("leaves the icon off for a blank choice and uses h2 without a heading", () => {
    const markup = renderToStaticMarkup(
      <IconCards
        primary={{ ...section(), cards: [card("Looking ahead", "")] }}
      />,
    );
    expect(markup).not.toContain("<svg");
    expect(markup).toContain("<h2");
  });
});
