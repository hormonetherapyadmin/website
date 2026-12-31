// Sends the price-check outline as the Micro Site document, built from
// slices. The copy is the outline in src/components/price-check/outline.tsx.
// Never publishes the release. Without --write it only prints the slices.
//
//   node scripts/import-micro-site.mts            dry run
//   node scripts/import-micro-site.mts --write    send the document
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import {
  createClient,
  createMigration,
  createWriteClient,
  type ExistingPrismicDocument,
  type PrismicMigrationAsset,
} from "@prismicio/client";
import type { MicroSiteDocument } from "../prismicio-types";
import prismicConfig from "../prismic.config.json" with { type: "json" };

const REPOSITORY = prismicConfig.repositoryName;
const STATE_FILE = "migration/state/micro-site.json";
const HUB = "HormoneTherapyHub.com";
const MATCH_BUTTON = "Find My HRT Match";
const CHART_ANCHOR = "/#free-side-by-side-comparison-chart";
const QUIZ_ANCHOR = "/#want-to-skip-the-hours-of-research";

type Asset = {
  id: string;
  url: string;
  filename: string;
  width?: number;
  height?: number;
};

const { values: args } = parseArgs({
  options: { write: { type: "boolean", default: false } },
});

function loadEnv(text: string) {
  const env: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const index = trimmed.indexOf("=");
    env[trimmed.slice(0, index)] = trimmed.slice(index + 1);
  }
  return env;
}

type Span = { type: string; start: number; end: number; data?: unknown };

/** A paragraph. Bold and italic mark every match; note covers it all. */
function p(
  text: string,
  marks: { strong?: string[]; em?: string[]; note?: boolean } = {},
) {
  const spans: Span[] = [];
  for (const [type, words] of [
    ["strong", marks.strong ?? []],
    ["em", marks.em ?? []],
  ] as const) {
    for (const word of words) {
      const start = text.indexOf(word);
      if (start < 0) throw new Error(`"${word}" is not in "${text}"`);
      spans.push({ type, start, end: start + word.length });
    }
  }
  if (marks.note) {
    spans.push({
      type: "label",
      start: 0,
      end: text.length,
      data: { label: "note" },
    });
  }
  return { type: "paragraph", text, spans };
}

const li = (text: string) => ({ type: "list-item", text, spans: [] });
const one = (text: string, marks?: Parameters<typeof p>[1]) => [p(text, marks)];
const hub = { strong: [HUB] };

function web(text: string, url: string, variant: "Solid" | "Ghost") {
  return { link_type: "Web", url, text, variant };
}

type Section = {
  small_heading?: unknown[];
  heading?: unknown[];
  intro?: unknown[];
  background?: string;
  space_above: string;
  space_below: string;
};

function section(fields: Section) {
  return {
    small_heading: [],
    heading: [],
    background: "Transparent",
    ...fields,
  };
}

function slice(
  slice_type: string,
  variation: string,
  primary: Record<string, unknown>,
) {
  return { slice_type, variation, primary, items: [] };
}

function divider() {
  return slice("divider", "default", {
    line: "Squiggly",
    color: "Soft",
    background: "White",
    space_above: "None",
    space_below: "None",
  });
}

function emailForm(fields: Section & { text: unknown[] }) {
  return slice("side_by_side", "form", {
    ...section(fields),
    text: fields.text,
    button: [],
    form_title: "Get the Price Comparison Chart",
    form_text: "Straight to your inbox. Free.",
    side: "Media right",
    media_position: "Center",
  });
}

type LocalImage = { path: string; filename: string; alt: string };

const IMAGES = {
  portrait: {
    path: "public/mockup/peggy-portrait.jpg",
    filename: "peggy-portrait.jpg",
    alt: "Portrait of me, the patient reviewer behind this chart",
  },
  standing: {
    path: "public/mockup/test-kits/peggy-standing.jpg",
    filename: "peggy-standing.jpg",
    alt: "Me at home in a black top and jeans, arms crossed and smiling",
  },
  coffee: {
    path: "public/mockup/clinic-life/inner-balance-morning.jpg",
    filename: "inner-balance-morning.jpg",
    alt: "A smiling woman with short gray hair holding a cup of coffee among green plants",
  },
} satisfies Record<string, LocalImage>;

const QUESTIONS = [
  [
    "Ideal Monthly Budget",
    "Wallet",
    "Lower Monthly Cost",
    "Focus on budget-friendly self-pay plans or lower monthly ranges.",
    "Flexible / All-Inclusive",
    "Willing to invest more for broader support or bundled care options.",
  ],
  [
    "Lab Testing vs. Symptom-Based Care",
    "Lab test",
    "Skip Labs for Now",
    "Save upfront costs and start based on your symptoms alone.",
    "Baseline Lab Work First",
    "Complete hormone-level lab testing before your clinician review.",
  ],
  [
    "Specialized Vitality & Support Options",
    "Sparkles",
    "Core Menopause Care",
    "Focus strictly on everyday relief without specialized add-ons.",
    "Added Vitality Support",
    "Explore platforms offering broader energy, strength & wellness options.",
  ],
  [
    "Clinician Interaction Style",
    "Video call",
    "Async / Messaging Care",
    "Complete intake online on your own schedule—no live video call.",
    "1-on-1 Video Visit",
    "Speak face-to-face with a clinician to talk through your questions.",
  ],
  [
    "Weight Management & Healthy Aging",
    "Heart",
    "Menopause Focus Only",
    "Keep your care plan centered on core midlife & menopause needs.",
    "Broader Wellness Options",
    "Include platforms with weight & healthy-aging program options.",
  ],
] as const;

const COSTS = [
  [
    "Work & Focus",
    "Brain",
    "Restless nights, brain fog, and afternoon slumps can make busy workdays and big projects feel much harder than they need to be.",
  ],
  [
    "Trial-and-Error Programs",
    "Money",
    "Spending hundreds (or thousands) of dollars a year on generic plans, apps, and short-term programs that aren't tailored to midlife changes.",
  ],
  [
    "Over-the-Counter Supplements",
    "Medicine",
    "Paying $40 to $80 a month for shelves of general blends and gummies that end up sitting unused.",
  ],
  [
    "Updating Your Closet",
    "Clothes",
    "Buying replacement workwear and everyday staples when your body's needs shift.",
  ],
  [
    "Everyday Comfort & Sleep",
    "Fan",
    "Buying extra fans, bedding, and quick fixes to manage individual symptoms one by one.",
  ],
  [
    "Feeling Like Yourself",
    "Smile",
    "Constant fatigue and frustration can take a toll on your day-to-day drive and confidence.",
  ],
] as const;

function slices(image: (image: LocalImage) => unknown) {
  return [
    slice("hero", "home", {
      ...section({ space_above: "Medium", space_below: "Large" }),
      heading: one("Find My Menopause Match", { em: ["Match"] }),
      benefits: [],
      intro: one("Where, How, and What It Will Cost to Treat Your Symptoms"),
      button: [
        web("Email me the free chart", CHART_ANCHOR, "Solid"),
        web("See the 5 questions", QUIZ_ANCHOR, "Ghost"),
      ],
      trust_lines: [
        { text: "9 online providers, tried firsthand" },
        { text: "5 quick questions" },
        { text: "Patient reviewer—not a doctor" },
      ],
      image: image(IMAGES.portrait),
      photo_greeting: "",
      caption: [],
    }),
    emailForm({
      heading: one("Free, Side-by-Side Comparison Chart"),
      text: [
        p(
          `I put together a free, side-by-side price comparison chart that breaks down what to expect with online menopause care—consultation fees, membership requirements, insurance questions, lab-testing approaches, and typical monthly out-of-pocket costs, along with how different care models compare (1:1 video calls or not). Head over to ${HUB}—where you’ll also find coupon codes and details to help you get started—or enter your email below and I’ll send that Price Comparison Chart straight to your inbox.`,
          hub,
        ),
        li("Consultation fees"),
        li("Membership requirements"),
        li("Insurance questions"),
        li("Lab-testing approaches"),
        li("Typical monthly out-of-pocket costs"),
        li("Care models (1:1 video calls or not)"),
      ],
      background: "Navy",
      space_above: "Large",
      space_below: "Large",
    }),
    slice("side_by_side", "image", {
      ...section({
        heading: one("How Do I Know?"),
        space_above: "Large",
        space_below: "Large",
      }),
      text: one(
        "I’m a consumer advocate and patient reviewer—not a doctor. When my own symptoms began, I was shocked by how hard it was to find out what care really costs. So, over the course of a few years, I signed up with 9 different online providers and went through each provider’s process myself—so you don’t have to.",
      ),
      quote: [],
      button: [web("Email me the free chart", CHART_ANCHOR, "Solid")],
      image: image(IMAGES.standing),
      image_link: { link_type: "Any" },
      caption: [],
      caption_on_photo: false,
      side: "Media left",
      media_position: "Center",
    }),
    divider(),
    slice("quiz_preview", "default", {
      ...section({
        small_heading: one(
          "Find My Menopause Match – A Personalized Tool with 5 Quick Questions",
        ),
        heading: one("Want to Skip the Hours of Research?"),
        intro: one(
          "Rather than guessing, I researched and compared 9 telehealth providers across the practical details women care about most, weighting each question so your priorities shape your results.",
        ),
        background: "White",
        space_above: "Large",
        space_below: "Large",
      }),
      questions: QUESTIONS.map(([question, icon, a, aText, b, bText]) => ({
        question: one(question),
        icon,
        option_a: a,
        option_a_text: aText,
        option_b: b,
        option_b_text: bText,
      })),
      text: one(
        `Open a new tab and type ${HUB} into your browser, then click the “${MATCH_BUTTON}” button in the upper right-hand corner to take the 5-question quiz in just a couple of minutes.`,
        hub,
      ),
    }),
    divider(),
    slice("side_by_side", "image", {
      ...section({
        heading: one("Menopause: The Real Cost of Trial-and-Error Fixes"),
        background: "White",
        space_above: "Large",
        space_below: "Medium",
      }),
      text: one(
        "Many women hesitate to explore menopause care because they worry about the cost—and honestly, many don’t realize insurance may cover part of the costs. What often gets overlooked is what unaddressed symptoms can cost you day to day in time, energy, and convenience.",
      ),
      quote: [],
      button: [],
      image: image(IMAGES.coffee),
      image_link: { link_type: "Any" },
      caption: [],
      caption_on_photo: false,
      side: "Media right",
      media_position: "Center",
    }),
    slice("icon_cards", "default", {
      ...section({
        background: "White",
        space_above: "None",
        space_below: "Medium",
      }),
      cards: COSTS.map(([heading, icon, text]) => ({
        icon,
        heading: one(heading),
        text: one(text),
        navy: heading === "Over-the-Counter Supplements",
      })),
    }),
    slice("text", "default", {
      ...section({
        background: "White",
        space_above: "None",
        space_below: "Large",
      }),
      link: { link_type: "Any" },
      text: one(
        `Open a new tab and go to ${HUB}, then click the ${MATCH_BUTTON} button in the upper right-hand corner to take the quiz and see how your answers line up with different providers.`,
        { ...hub, note: true },
      ),
      layout: "On the right",
    }),
    divider(),
    slice("text", "default", {
      ...section({
        heading: one(
          "Why Waiting on Menopause Care Can Cost More Than You Think",
        ),
        background: "Cream",
        space_above: "Large",
        space_below: "Medium",
      }),
      link: { link_type: "Any" },
      text: [
        p(
          "If you’re on the fence about looking into menopause care right now, I get it—I was right there too.",
        ),
        p(
          "Like plenty of women in their 50s, I’m used to handling a lot. With 30 years in commercial banking and corporate sales, plus life as a wife, mom, and grandmother, my default is to push through. When my sleep suffered, I tried extra cooling gear. When my routine felt harder, I reached for another coffee and kept going. Like so many women, I held off because I wasn’t sure what care cost, how insurance worked, or who to trust.",
        ),
      ],
      layout: "On the right",
    }),
    slice("ribbon", "default", {
      ...section({
        background: "Cream",
        space_above: "None",
        space_below: "Large",
      }),
      layout: "On the right",
      title: one("The Turning Point"),
      content: one(
        "Once I felt like myself again, I saw how much time and money I’d already spent on piecemeal fixes—and once I discovered professional online care, I realized how simple and surprisingly affordable menopause care could actually be. What remained frustrating, though, was how hard it was to compare online care pricing clearly. When the first option didn’t help as much as I wanted, I continued the search until I found the best fit for me. That’s why, as an independent patient reviewer, I went through 9 different online providers firsthand (yes, I really did that so you don’t have to!) and tracked consultation fees, membership rules, insurance questions, lab steps, and typical monthly out-of-pocket costs.",
      ),
      box_background: "Navy",
      button: [],
    }),
    slice("icon_cards", "default", {
      ...section({
        heading: one("Today vs. Five Years From Now"),
        intro: one(
          "Looking back, getting clear information earlier would have saved me a lot of guesswork.",
        ),
        background: "Cream",
        space_above: "None",
        space_below: "Large",
      }),
      cards: [
        {
          icon: "Sun",
          heading: one("How you feel today"),
          text: one(
            "Waking up more rested, walking into meetings with a clearer head, wearing clothes that feel comfortable, and having steadier energy for your evenings and family.",
          ),
          navy: false,
        },
        {
          icon: "Calendar",
          heading: one("Looking ahead"),
          text: one(
            "Perimenopause and menopause are a major life transition, not a quick one-year detour. Having reliable information now helps you plan for your energy and well-being over the years ahead.",
          ),
          navy: false,
        },
      ],
    }),
    emailForm({
      heading: one(
        "You Don’t Have to Guess (Or Sign Up With 9 Portals Like I Did)",
      ),
      text: [
        p(
          "If cost questions or confusing options have kept you on pause, start with clear side-by-side facts. I put what I gathered from testing those 9 providers into a free Price Comparison Chart so you can see the numbers upfront. I also have a YouTube channel, Hormone Therapy Hub, as well.",
        ),
        p(
          `Open a new tab and type ${HUB} into your browser to read my reviews, check available offers and savings details, and take the quick quiz on my home page to match your symptoms, budget, and care preferences with a fitting option—or drop your email below and I’ll send that Price Comparison Chart straight to your inbox.`,
          { ...hub, note: true },
        ),
      ],
      background: "Pink",
      space_above: "Large",
      space_below: "Large",
    }),
  ];
}

async function libraryAssets(writeToken: string) {
  const byName = new Map<string, Asset>();
  let cursor: string | undefined;
  do {
    const url = new URL("https://asset-api.prismic.io/assets");
    url.searchParams.set("pageSize", "100");
    if (cursor) url.searchParams.set("cursor", cursor);
    const response = await fetch(url, {
      headers: {
        repository: REPOSITORY,
        authorization: `Bearer ${writeToken}`,
      },
    });
    if (!response.ok)
      throw new Error(`Prismic Asset API failed with HTTP ${response.status}`);
    const page = (await response.json()) as {
      items?: Asset[];
      cursor?: string;
    };
    for (const asset of page.items ?? []) byName.set(asset.filename, asset);
    cursor = page.items?.length ? page.cursor : undefined;
  } while (cursor);
  return byName;
}

const env = loadEnv(readFileSync(".env.local", "utf8"));
const writeToken = env.PRISMIC_WRITE_TOKEN;
if (!writeToken) {
  throw new Error(
    "Set PRISMIC_WRITE_TOKEN in .env.local. Prismic → Settings → API & Security → Write APIs.",
  );
}

for (const local of Object.values(IMAGES)) {
  if (!existsSync(local.path)) throw new Error(`Missing photo ${local.path}`);
}

const client = createClient(REPOSITORY, {
  ...(env.PRISMIC_ACCESS_TOKEN
    ? { accessToken: env.PRISMIC_ACCESS_TOKEN }
    : {}),
});
const repository = await client.getRepository();
const lang =
  repository.languages.find((language) => language.is_master)?.id ?? "en-us";
const published = await client
  .getSingle<MicroSiteDocument>("micro_site")
  .catch(() => null);
const library = await libraryAssets(writeToken);

const preview = slices((local) =>
  library.has(local.filename)
    ? `library ${local.filename}`
    : `upload ${local.path}`,
);
for (const item of preview) {
  const primary = item.primary as { heading?: { text: string }[] };
  const heading = primary.heading?.[0]?.text ?? "";
  console.log(`${item.slice_type} / ${item.variation}  ${heading}`);
}
for (const local of Object.values(IMAGES)) {
  console.log(
    library.has(local.filename)
      ? `photo ${local.filename}: already in the media library`
      : `photo ${local.filename}: will upload`,
  );
}

const state = existsSync(STATE_FILE)
  ? (JSON.parse(readFileSync(STATE_FILE, "utf8")) as { prismicId?: string })
  : {};
const existingId = published?.id ?? state.prismicId;
console.log(
  existingId
    ? `will update ${existingId}`
    : "will create the Micro Site document",
);

function libraryImage(local: LocalImage) {
  const existing = library.get(local.filename);
  if (!existing) return null;
  return {
    id: existing.id,
    url: existing.url,
    dimensions: { width: existing.width ?? 0, height: existing.height ?? 0 },
    edit: { x: 0, y: 0, zoom: 1, background: "transparent" },
    alt: local.alt,
    copyright: null,
  };
}

if (!args.write) {
  const report = "migration/reports/micro-site.json";
  mkdirSync("migration/reports", { recursive: true });
  writeFileSync(
    report,
    `${JSON.stringify(
      slices((local) => libraryImage(local) ?? {}),
      null,
      2,
    )}\n`,
  );
  console.log(`dry run. Nothing was sent. Slices: ${report}`);
  process.exit(0);
}

const migration = createMigration();
const assets = new Map<string, PrismicMigrationAsset>();

function imageField(local: LocalImage) {
  const existing = libraryImage(local);
  if (existing) return existing;
  let asset = assets.get(local.filename);
  if (!asset) {
    const file = new File([readFileSync(local.path)], local.filename, {
      type: "image/jpeg",
    });
    asset = migration.createAsset(file, local.filename, { alt: local.alt });
    assets.set(local.filename, asset);
  }
  return asset;
}

const data = {
  slices: slices(imageField),
  meta_title: "Find My Menopause Match",
  meta_description: "Where, how, and what it will cost to treat your symptoms.",
  meta_image: {},
  indexing: true,
} as unknown as MicroSiteDocument["data"];

const document = existingId
  ? migration.updateDocument(
      {
        id: existingId,
        type: "micro_site",
        lang: published?.lang ?? lang,
        data,
      } as ExistingPrismicDocument<MicroSiteDocument>,
      "Menopause Price Check",
    )
  : migration.createDocument(
      { type: "micro_site", lang, data },
      "Menopause Price Check",
    );

const writeClient = createWriteClient(REPOSITORY, { writeToken });
await writeClient.migrate(migration);
const id = document.document.id;
if (!id) throw new Error("Prismic did not return an id for Micro Site");
mkdirSync("migration/state", { recursive: true });
writeFileSync(STATE_FILE, `${JSON.stringify({ prismicId: id }, null, 2)}\n`);
console.log(`Sent ${id}. The release is not published.`);
