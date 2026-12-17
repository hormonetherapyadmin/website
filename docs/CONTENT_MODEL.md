# Prismic Content Model

## Purpose

Model reusable facts separately from Peggy's editorial prose, preserve
legacy public URLs, and keep authoring simple enough for Peggy to manage
after handoff.

## Singleton Documents

### Site Settings

Suggested fields:

-   Site name
-   Default SEO title/description
-   Default social image
-   Site notice/disclaimer
-   Social links
-   Global affiliate disclosure reference/text
-   Footer configuration/reference

### Navigation

Singleton, `customtypes/navigation`. No public URL. Peggy adds and
removes header items and footer columns here. The header and footer
read the published document. Until that document is published, the
design mockup menu is the fallback. A published menu is used as she
wrote it, including when a column or item is removed.

The header is **Menu items**. Each item is a label plus either a link
(Blog) or **Menu links** (HRT 101, Symptoms, Providers). Leave the item
link blank when it opens a menu. About Peggy stays in the footer About
column. The page is still linked, and the header stays on the
learn-and-compare path.

Each menu link has a label, a link, an optional clinic, an optional
column heading, and an optional icon image. Leave the label blank to
use the clinic name. A clinic also supplies its logo, in the clinic's
own colors. The icon is any image she uploads. The header colors it
raspberry, so a transparent background is what reads as an icon. Links
stay in the order she adds them. A new column starts when the column
heading changes. A blank heading stays in the column already open, so
only the first link of a column needs the heading. The first column
can have a heading too, such as "Compare & choose", with "My reviews"
on the first clinic link.

The footer is **Footer columns**. Each column has a heading and links.
A clinic on a footer link supplies the name when the label is blank.
The footer does not show icons or logos.

This singleton nests one group (the links inside an item or a column).
Prismic allows one level of nesting. Slices still do not nest groups.
See `docs/SLICE_MODEL.md`.

The wordmark is the color lockup, `/logos/HTH_Logo_color.svg`, on the
left. The menu is centered, and the right side is a search icon plus one
button. Search links to `/search` and is not a Navigation field. The
footer repeats that lockup on the marigold panel and uses the white
lockup, `/logos/HTH_Logo_white.svg`, on the dark panels. The black
lockup, `/logos/HTH_Logo_Black.svg`, is the same mark for a light
background when the color file is the wrong choice. The ribbon by
itself is `/logos/HTH_mark.png`. The browser icon places that ribbon
on a white rounded square. The Apple home-screen icon uses the same
ribbon on white, and the phone rounds the tile.

The button is three fields at the top of **Main menu**: **Header button
label**, **Header button icon**, and **Header button link**. Leave the
label or the link blank and the button is hidden. The icon is optional.
It is any image on a transparent background, shown in the button color.
The header button label is **Find My HRT Match** and it links to
`/provider-quiz`, the clinic quiz. The code fallback and
`scripts/import-navigation.mts` use that label. The published
Navigation document is what the hub shows, so set **Header button
label** there and publish it. Until that publish, the live button
keeps the label already on the document. That label, icon, and link are
these three fields. The quiz page heading is the Heading field on the Clinic quiz Intro
tab. A blank field keeps `QUIZ_TITLE` in `src/lib/site.ts`, currently
"Match me an online provider". That heading is the page title and the
name on `/sitemap`.
The first link in the HRT 101 menu is Provider quiz, a web address for
`/provider-quiz`. The quiz is an app route, so that menu link is not
a page document. `/find-your-clinic` redirects there. The footer HRT 101
column keeps the guide links and does not repeat the quiz.
`scripts/import-navigation.mts`
updates that document and does not publish it. If the document is
missing, the design menu is the fallback, and that fallback button
points at `/provider-quiz`. Trusted providers stays in the Providers
menu. Men's HRT, Sleep, and Hair loss stay off the menu. How I review is the Page `/how-i-review`, linked in the
footer and on Peggy's author card. It stays out of the header menu.
Affiliate disclosure stays off the menu. Icons are left empty. Test kits links to
`/trackers-and-testing`. Weight & HRT links to `/weight-gain`.

`/search` is an app route, not a Prismic document. It lists published
Pages and Posts that are still set to Index. Pages come first, then
blog posts, as cards. The list filters as you type. A shared search is
`?q=` on that same address, and `/search` is always noindex (see
`docs/SEO_AEO_GEO.md`). A match looks at the title, the subtitle or
meta description, the post category, and the opening of the page or
story (the first 2,000 characters). The Homepage is included. A clinic
is left out because a clinic has no public page.

`/sitemap` is an app route, not a Prismic document. It lists those same
pages and posts, with Home first. `/sitemap.xml` lists the Homepage,
the Pages, the Posts, and `/sitemap`. `/search` stays out of both.

The conceptual list in `docs/PROJECT_PLAN.md` (Treatments, Reviews,
Compare, and the rest) is the product direction, not the menu. The
published Navigation document is the menu.

Site Settings still lists footer configuration as a future field. The
footer link columns live here, not on Site Settings. The Homepage
footer fields (copyright, cookies, social) are not what this footer
renders.

### Promotion

Singleton, `customtypes/promotion`. No public URL. The strip sits above
the header on every page that uses the site frame. It shows only when
**Active?** is on and both the promo text and the link are filled. A
new document starts with Active off. A blank button label hides the
button. The strip is still the link.

The text is one line. Bold and italic are available. The whole strip
is the link, including the button, so the text field does not allow a
link of its own. The button is the label only.

The bar is navy, the panel color, with white text. The button is a
darker navy with light pink text, the panel accent. Hover darkens the
button only. An affiliate address opens in a new tab with the
affiliate rel and `data-placement="promotion"`. The link is not a
Brand, so the click has no provider. Any other link follows the link
field, including "Open in a new tab."

Site Settings still lists a site notice as a suggested field. That
field has no custom type. This strip is not that notice.

### Clinic quiz

Singleton, `customtypes/quiz`. No public URL. The page is the app route
`/provider-quiz`. `/find-your-clinic` redirects there. The editor has
two tabs. Intro is first. Questions is second.

Intro is the opening screen: Heading, Opening message, and Name and
email note. A blank field keeps the wording shipped with the site.
The heading is also the page title and the name on `/sitemap`. Until
that field is filled, the heading is `QUIZ_TITLE` in `src/lib/site.ts`,
currently "Match me an online provider". The Start button stays in
the app.

Questions is the five questions, in the order the quiz asks them.
Monthly budget, the note under that question, lab testing,
testosterone, clinician visit, and weight loss and longevity. A blank
field keeps that line's built-in wording. The answer choices and the
points stay in code. She cannot add, remove, or reorder questions
here. The older insurance, carrier, formulation, and peptide fields
are not part of this quiz.

After the fifth question, an optional email screen offers coupon and
price updates. Leaving it blank, or choosing skip, still shows the
results. A skip also shows the same signup again under the result
cards. A filled address posts to `/api/newsletter`, which adds a
pending EmailOctopus contact when the server has the list and key.
The button is not a live signup until that setup is finished. See
`docs/PROJECT_PLAN.md`, "Email capture."

When the results show, the browser stores the five answers in a
first-party cookie, `hth_quiz_results`, for one year. The cookie has
no name and no email. A later visit to `/provider-quiz` opens on
those results, and it does not play the fireworks again. Retake quiz
deletes the cookie and returns to the opening screen.

### Homepage

The homepage is one single page type. `/` renders its slices. Its
slices, the shared Section fields, and the rich text rules are
specified in `docs/SLICE_MODEL.md`.

### Micro Site

Single page type, `customtypes/micro_site`. One document. It is the
page at `https://menopausepricecheck.com/`, served by a second Vercel
project from this repo when `NEXT_PUBLIC_SITE` is `price-check`. The
hub does not route it. `prismic.config.json` has no path for it, so
hub links do not resolve to a hub URL.

The slice zone allows every slice the Page type allows. SEO fields
are meta title, meta description, social image, and Indexing. Indexing
defaults to on. The deploy is still noindex unless `ALLOW_INDEXING=true`.

The slices are the same ones the hub uses, and every new slice works
on both sites.

Micro Site has no preview. Edit the document and publish it; the
change is live on the next visit. "Preview the page" on this document
opens the hub, not the microsite. On menopausepricecheck.com,
`?edit=1` shows the Edit button, which opens the document in the Page
Builder.

Until that document is published with at least one slice, `/` renders
the approved ads outline in code. A published slice zone replaces that
outline. The footer disclosure stays. `HormoneTherapyHub.com` in the
outline is bold text, not a link. The same rule applies when the slice
zone is used: do not link that domain.

`scripts/import-micro-site.mts` sends that slice version of the outline
as the Micro Site document. It never publishes, and a rerun replaces
the document's slices, so after Peggy edits in Prismic, do not rerun it.
The outline maps onto slices this way. Quiz preview, Icon cards, and
the Side by side Email form variation were added for it. The rest
reuse existing slices.

| Outline section | Slice |
| --- | --- |
| Hero | Hero, Home |
| Free comparison chart, and the closing band | Side by side, Email form |
| How do I know | Side by side, Image |
| The five questions and how to take the quiz | Quiz preview |
| The real cost, heading and photo | Side by side, Image |
| The six cost cards, and Today vs. five years | Icon cards |
| How to take the quiz, under the cost cards | Text, one paragraph with the Note label |
| Why waiting costs more, and The Turning Point | Text, then Ribbon with a Navy box |
| The squiggle between sections | Divider, Squiggly |

The outline's white bands are Background White. The outline hero's gradient
and smaller title are not on the Home hero. The topic icons in the
chart band are a plain list in the Email form Content.

The chart form posts to `/api/newsletter` with source `price-check`,
on the same EmailOctopus list as the quiz. The address is not an
analytics property. The signup is not a finished public form until
`/privacy-policy` exists and the confirmation email includes
`/hrt-price-comparison-chart`. There is no PDF.

### Blog

The blog index is one single page type at `/blog`. It has no slices.
The title, dek, topic links, and the telehealth reasons at the bottom
of the live page are fields. The post grid is every Post, newest
first. Field ids are in `docs/SLICE_MODEL.md`.

### Providers Landing

-   Hero
-   Intro
-   Featured provider references
-   Comparison intro
-   Editorial content/slices
-   SEO fields

### Editorial Standards / How We Review

This is the Page `/how-i-review`, not a separate singleton. The
singleton was never given a custom type. The page explains firsthand
use, what she paid, provider-reported information, affiliate
relationships, updates, and that she is not a medical professional.
The footer and her author card link to it.

### Affiliate Disclosure

Canonical disclosure content that can be linked/reused.

## Repeatable Documents

### Author

Custom type, `customtypes/author`. One person, one document.

Fields:

-   UID
-   Name
-   Name title — a short line under the name, on the byline and the
    author card
-   About
-   Profile
-   Author link — a web address for a guest author. On that author's
    posts it is the "Read my story" link and opens in a new tab.
    Leave it empty on Peggy B.

Peggy B. is the author document. A post with an empty Author field
uses her. Choose another author only when the post is not hers.
On her posts the byline goes to the about page, and the author card
links to "Read my whole story" (`/about`) and "How I review"
(`/how-i-review`). On a guest post
the byline jumps to the author card at the bottom of the post, and
that card links to "Read my story."

Do not create credential fields that imply medical expertise unless
actually applicable.

### Provider

One brand, one document. In Prismic the type is labeled Brand. Its API
id stays `provider`, so code, slices, and story tokens keep that name.
A brand is a clinic or a product she reviews, such as a test kit. Kind
says which. She updates a price, a coupon, or a logo here, and every
slice that shows that fact updates with it. A slice stores a content
relationship to the brand. The slice decides which fields it fills
in. It does not keep its own copy of the price.

The brand is a custom type, `customtypes/provider`. Peggy fills it
in tabs. A tab is a group of fields. The model is in that file.

Tabs:

-   Profile — name, kind, logo, short description, top choice label
-   Links — affiliate link, page, review post, comparison posts, review video
-   Price — the price and whether it is per month or one time, the three price-box lines, and the coupon code
-   Care — labs, HSA, states, specialties, how it works
-   Words — her short quote
-   Product — the product image

A clinic has no public page and no SEO tab. A clinic page is a Page.
Slices on that page point at the clinic. The five links sit on the
Links tab. Affiliate is the link to the clinic's own site. In the
editor that field is labeled Affiliate. Its id stays `visit`. The
button words come from the link when she fills them, and otherwise say
"Visit" plus the clinic name. Affiliate only accepts a web address.
Review video is the YouTube
link for her review. Slices say "Watch my review", and the video plays
in a modal on the page. Page is a link to
the site page about this clinic, and it stays blank until that page
exists. The sidebar name uses Page. My review is a link to the post
where she reviews this brand. My comparison is a repeatable link to
the posts where she compares this brand with another, one link per
post. They are blog posts, the same as My review. Brand promo says "My review" for
that post, "Products & pricing" for Page, and "Watch my review" for the
video. Each comparison button says its link's display text, such as
"Musely vs Winona cream", or "My comparison" when that is blank. Links written in Brand promo's Overwrite group sit on a second
row under those buttons. The product image is on the Product tab. A slice that shows
the jar or bottle reads it from the clinic. Brand promo uses that
photo unless a photo is placed on the slice, and the photo links to
the brand's affiliate link.

Field ids are in `docs/SLICE_MODEL.md`. The long review stays on the
Provider review. A story inserts a clinic with a token such as
`{{provider:inner-balance:offer}}`, which reads the Profile and Price
tabs. A story inserts Peggy’s tip with `{{tip}}` and the words after
it. The portrait and the title are fixed. The same box is the Ribbon
Tip variation on a page.

The clinic quiz at `/provider-quiz` reads each result from a Brand
by UID. The tie-break order, which is also the order a missing card
is skipped in, is `joi`, `musely`, `effecty`, `ivim`,
`inner-balance`, `winona`, `alloy`, `hello-wisp`, `hone-health`,
`thrive-hrt`, `menorx`, `midi`. That order is the 28 Nov 2026 quiz
guide. It is not the homepage comparison chart. A result shows the
brand’s name, logo, price, page, review, and affiliate link, plus
“Why you matched” lines computed from the answers. The coupon is the
brand’s code. Winona has no code, so the quiz shows a badge that the
discount is applied by the link. A brand with no published document
is left off the results, and the next published brand fills that
place. The opening screen and the question wording are the Clinic
quiz singleton. Answer choices and scores stay in code. Finished
answers stay in the `hth_quiz_results` cookie so a return visit opens
on the results. Retake quiz clears that cookie.

### Provider Review

Fields:

-   Title
-   UID
-   URL section (see Public Path Strategy)
-   Provider reference
-   Author reference
-   Published date
-   Updated date
-   Summary/verdict
-   Review sections/slices
-   Pros/cons if editorially specific
-   Related comparisons
-   Related articles
-   SEO title
-   SEO description
-   Social image
-   Canonical override only when required
-   Indexability control with safe default

### Post

One Wix blog post becomes one Post. The page type is
`customtypes/post`. It has no slice zone. The story is one rich
text field. Field ids, the Wix mapping, and the pieces the mockup
adds are in `docs/SLICE_MODEL.md`.

Fields:

-   Title
-   UID
-   Subtitle (`sub_title`, the line under the title and the card; the Wix excerpt)
-   Personal note
-   Story
-   Tables (repeatable; item 1 fills the `{{table}}` line in the story, item 2 `{{table2}}`, and so on)
-   Image
-   Caption
-   Author
-   Published
-   Category (a select on the post, not a Category document)
-   Sources
-   SEO title, SEO description, and social image (the page type's SEO tab)
-   Canonical override only when required
-   Indexability control with safe default

The card reads Title, Image, Subtitle, Published, Category, and the
minutes to read. On a card, the subtitle is limited to three lines.
Bold, italic, a link, and superscript in the subtitle show on the post.
A card uses the words only.
Clinics in the sidebar come from provider tokens in
the story. A paragraph that is only `{{photos}}` places the next two
photos side by side. A paragraph that is only `{{photo-text}}` places
the next photo at a third of the width with the paragraph under it
beside it. Minutes to read, Keep reading, and the document
tags are derived. Published is the original publish date. There is no updated
date. Migration writes the Wix excerpt into Subtitle.

### Comparison

Fields:

-   Title
-   UID
-   URL section (see Public Path Strategy)
-   Author
-   Provider references
-   Editorial verdict/summary
-   Comparison configuration
-   Body slices
-   Related content
-   Dates
-   SEO fields

Factual comparison cells should be sourced from Provider documents where
practical.

### Treatment

-   Name
-   UID
-   Description
-   Related articles
-   Related providers
-   SEO fields/public path if it has an indexable landing page

### Topic

-   Name
-   UID
-   Description
-   Related content
-   SEO fields/public path if indexable

### Category

The post's Category field is a select:

-   Telehealth brand reviews
-   Formulations & dosages
-   My experience & results
-   Testing, labs & tracking
-   Cost, insurance & access

These are Peggy's five Wix blog categories, with the wording tightened
for the kicker and the blog tabs. Her Wix labels stay as she wrote
them. When the category import runs, it maps them like this:

| Wix label | Category |
| --- | --- |
| Telehealth BHRT Brand Reviews | Telehealth brand reviews |
| Formulations & Dosages | Formulations & dosages |
| My Experience & Results | My experience & results |
| Testing, Labs & Tracking | Testing, labs & tracking |
| Cost, Insurance & Access | Cost, insurance & access |

`scripts/set-post-categories.mts` copies a Wix category onto each
post that is already in Prismic. It writes Category and leaves the
story and the other fields as they are. A dry run changes nothing.
`--write --publish` sends the field and publishes the migration
release. Do not create Category documents for these labels, and do
not give them public pages, until an indexing decision says the blog
filter should be a real URL.

Use a Category document only where it provides a meaningful editorial
taxonomy of its own. Avoid duplicating Topic semantics.

### Callout

A reusable box inserted in the flow of a post. Callout has no public
page, so it is a custom type. A post points at it with a content
relationship. It cannot be embedded inside a rich text field.

Fields are specified in `docs/SLICE_MODEL.md`.

### Page

General site pages that are not articles, reviews, or comparisons,
such as Privacy Policy, Terms, Contact, Medical Disclosures, and
one-off Wix pages found in the inventory.

-   UID
-   Body slices (every shared slice)
-   SEO title. The Hero heading is the page heading. Leave the SEO
    title empty to use that heading. A page with no Hero shows the SEO
    title as the heading.
-   SEO description
-   Social image
-   Indexability control with safe default

The page type is `customtypes/page`. Every Page is `/<uid>`, the same
way every Post is `/post/<uid>`. It has no URL section field. The UID
is the Wix slug, unchanged, such as `formuations` or `inner-balance`.
A page whose Wix address is only `copy-of-` plus the real address uses
that real address as the UID. The Wix address redirects to it.
`/weight-gain` is that case. Fields and rendering are in
`docs/SLICE_MODEL.md`.

### Redirect

One singleton, custom type `redirect`. It has no public URL. Every
redirect is a row in the repeatable group **Redirects**.

-   From --- key text, must start with `/`. Help text: "The old
    address, for example /old-page. Goes live after the site rebuilds,
    usually within a few minutes."
-   To --- link field. Prefer linking to a document so the redirect
    follows that document if its URL changes. External URLs are
    allowed.
-   Type --- select, `301 permanent` (default) or `302 temporary`.
-   Reason --- required key text, so every redirect stays explained.

Wix blog archives (`/blog/tags/…`, `/blog/categories/…`, and
`/blog/page/N`) and the three Wix sitemap files are not rows on
this document. The app redirects them. See `docs/MIGRATION_RUNBOOK.md`.

The build fails if a From path is also a live page, duplicates
another From path, or forms a chain or loop.

## Symptoms

The "Symptoms" navigation group is served by Topic documents. There is
no separate Symptom type.

## Slice Library

Keep this intentionally small.

The homepage slices, the shared Section fields, and the shared rich text
component are specified in `docs/SLICE_MODEL.md`. Copy those Section fields
and those rich text presets onto later slices. Link is not one of them.
A later slice gets a link field only when its design needs one.

The post and the blog index do not use slices. A post pulls a
clinic's offer or facts into the story with a provider token. The
trusted-providers jump band is the Boxes slice. Each clinic card
under that band is its own Brand promo slice. Review slices are not
specified yet. Candidates:

-   Rich Text
-   Image + Text
-   Key Takeaways
-   Quick Answer
-   Peggy's Take
-   Personal Experience
-   Pros / Cons
-   Provider Card / Featured Provider
-   Provider Grid
-   Provider Comparison
-   Comparison Table
-   Pricing Breakdown
-   Treatment Options
-   FAQ (the FAQ slice)
-   Quote
-   Editorial Callout
-   Affiliate CTA
-   Offer Callout
-   Email signup (EmailOctopus. The quiz posts to `/api/newsletter`.
    The trusted-providers slice is not specified yet. See
    `docs/PROJECT_PLAN.md` section 24, "Email capture")
-   Related Articles
-   Sources / References
-   Video / Embed
-   Timeline / Steps

Trim overlapping candidates before building them (for example Provider
Card / Provider Grid / Provider Comparison / Comparison Table, and
Affiliate CTA / Offer Callout). The homepage clinic comparison is the
comparison slice. The trusted-providers clinic card is the Brand promo
slice. The trusted-providers close band is the Ribbon slice. Rich
Text is the Text slice: writing on its own, for pages that are mostly
words. The Wix clinic pages' fact block is the Clinic facts slice,
which reads the Brand. A photo on that slice sits between the facts
and How it works. The post offer box sits between How it works and
the specialties. Pros / Cons is the Pros and cons slice. FAQ is
the FAQ slice: questions that open and close, each one closed unless
Start opened is on. A row of buttons with no box is the Buttons slice.
A close band that has a sentence stays the Ribbon. Ribbon’s Tip
variation is that box with Peggy’s portrait and the title “Peggy’s
tip”. A post
inserts a clinic offer with a provider token, and Peggy’s tip with
`{{tip}}`. It does not insert a Callout.

Before adding a new slice, ask whether an existing slice can represent
the editorial intent cleanly. Avoid variants that differ only
cosmetically.

## Public Path Strategy

A document's Prismic type and UID do not automatically define its public
URL.

Use an explicit route/path resolver that can preserve historical Wix
paths.

Rule:

-   UID is the Wix slug, unchanged (typos included).
-   A Post is always `/post/<uid>`. It has no URL section field.
-   A Page is always `/<uid>`. It has no URL section field.
-   A Clinic has no public URL. A clinic page is a Page, and the slices
    on that page point at the clinic.
-   Every other routable editorial type (Provider Review, Comparison,
    and Treatment/Topic when they have a public page)
    has a required **URL section** select field:
    -   "Blog post (/post/…)" → `/post/<uid>` (default)
    -   "Site page (/…)" → `/<uid>`
-   The public path is always section + UID, except for a Post and
    a Page, whose section is fixed. There is no free-text path field.
-   A route the app already defines (`/post`, `/api`, `/mockup`,
    `/search`, `/sitemap`, `/slice-simulator`) wins over a Page with
    that UID, so that Page never shows and search and the sitemap leave
    it out. The list is
    `APP_ROUTE_UIDS` in `src/lib/site.ts`. `/blog` is not on it until
    the blog index route exists; until then a Page with UID `blog` is
    `/blog`, and it is listed like any other Page.
-   Prismic only guarantees UID uniqueness within one type, so the
    build fails if two documents of any type resolve to the same path.

Migration populates UID, and URL section where that field exists, from
the URL manifest.

## Freshness

The comparison chart has a Prices checked date. That is the day the
prices in that chart were confirmed. A clinic does not store its own
checked date.

Do not automatically update the chart date when unrelated editorial
fields change.

## Relationships

Preferred graph:

-   Review -\> Provider
-   Comparison -\> Providers
-   Clinics in the sidebar come from provider tokens in the story, in the order each clinic is first named. The name links to the clinic's Page field. A blank Page leaves the name as text.
-   Clinic -\> Page. The clinic stores which site page is about it. Slices on that page still point back at the clinic for its facts.
-   Keep reading is the newest posts in the same category, then the newest posts in any category. It is not a field.
-   Callout -\> Provider
-   Homepage slices -\> Provider, Post, Provider Review, and Comparison
-   All editorial documents -\> Author
-   A story token looks up a Provider by its UID. That lookup is not a
    content relationship.
-   Landing pages -\> curated document references as needed

Avoid circular authoring dependencies that make migration or editing
fragile. The clinic's Page field and the slices on that page are the
one accepted pair: the clinic names its page, and the page names the
clinic.
