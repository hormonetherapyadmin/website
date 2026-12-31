# Hormone Therapy Hub --- Project Plan

## 1. Mission

Rebuild Hormone Therapy Hub from Wix as a modern, high-performance
Next.js + Prismic site deployed on Vercel while protecting the organic
visibility, answer-engine visibility, affiliate revenue, URLs, content,
and human voice that already make the site valuable.

This is a platform migration and experience redesign, not a content
reset. The public site is live on Vercel at
`www.hormonetherapyhub.com`. Wix is the former host and the migration
source.

Primary principle:

> Preserve what already works. Improve its structure, usability,
> presentation, maintainability, performance, and conversion experience.

## 2. Business Context

Hormone Therapy Hub is an affiliate-supported editorial site. Peggy
earns revenue through provider CTAs and affiliate relationships
distributed throughout editorial, review, and comparison content.

Initial provider partners:

-   Oestra
-   Winona
-   Alloy
-   Musely
-   MyMenoRx
-   Joi + Blokes
-   Effecty

The site already makes meaningful money. SEO/AEO equity and existing
public URLs must be treated as production assets.

Primary conversion outcomes:

1.  Affiliate outbound click
2.  Affiliate offer/code usage where applicable
3.  Secondary engagement with provider comparisons and related content
4.  Email signup, an owned audience. Planned with EmailOctopus (see
    section 24, "Email capture")

## 3. Positioning

Hormone Therapy Hub should feel like a trusted, independent, human-led
editorial and comparison resource.

It should not present as:

-   A medical clinic
-   A provider
-   A generic faceless affiliate site
-   A corporate health encyclopedia

Peggy's personal experience is the differentiator.

Recommended positioning concept:

> Real experiences, honest reviews, and practical guidance from a woman
> navigating hormone therapy herself.

Final marketing copy remains subject to owner/brand approval.

## 4. Editorial Boundary

Peggy is not a doctor or medical professional. Her work is
anecdotal/personal.

The redesign should make the distinction between these content classes
clear:

-   Peggy's firsthand experience/opinion
-   Provider/company-reported facts
-   General factual/educational material
-   External sources/references

Never manufacture medical authority.

Useful reusable editorial components include:

-   Peggy's Take
-   My Experience
-   What Surprised Me
-   What I Paid
-   What I'd Ask Your Doctor
-   Key Takeaways
-   Quick Answer
-   Sources / References
-   Affiliate disclosure

## 5. User Journey

Design around:

`Learn -> Explore -> Compare -> Choose`

### Learn

Search/AEO visitors arrive on informational content and receive a fast
answer, useful depth, Peggy's experience where relevant, sources, and
sensible next steps.

### Explore

Users discover treatments, topics, symptoms, and relevant providers
without being pushed immediately into a hard sell.

### Compare

Users can compare providers using structured, current facts and Peggy's
experience.

### Choose

Users reach a confident affiliate CTA with clear disclosure and context.

## 6. Proposed Information Architecture

Conceptual primary navigation:

-   HRT 101
-   Symptoms
-   Treatments
-   Providers
-   Reviews
-   Compare
-   Weight & HRT
-   About

This navigation does not imply new URL folders for existing content.

### Provider discovery

The Providers destination should support:

-   All providers
-   Provider cards
-   Peggy's summary/take
-   Pricing summary
-   Treatments
-   Lab requirements
-   Insurance/HSA/FSA where relevant
-   Availability
-   Review link
-   Affiliate CTA

Potential filters, only where data quality supports them:

-   Treatment
-   State availability
-   Labs/no labs
-   Insurance
-   HSA/FSA
-   Price range
-   Weight management
-   Telehealth characteristics

Avoid indexable filter permutations by default.

### Comparisons

Support curated comparisons based on genuine user value, not
mass-generated SEO pages.

Examples may include provider-vs-provider and "best for" editorial
comparisons, but each indexable comparison must contain substantive
unique editorial value.

## 7. Homepage Architecture

The approved slices and fields are in `docs/SLICE_MODEL.md`. The
mockup at `src/app/mockup/homepage` is the layout source.

Earlier proposed sequence:

1.  Hero with human/editorial positioning
2.  Primary actions: compare providers / start with HRT basics
3.  Trust strip: experience/testing/independence facts
4.  Peggy introduction and why the site exists
5.  "Where should I start?" pathways
6.  Provider discovery/comparison module
7.  Popular/important editorial guides
8.  "What I've actually tried" / firsthand experience section
9.  Weight + HRT pathway if strategically important
10. Peggy story/trust section
11. Latest or curated content
12. Disclosure/editorial-methodology trust links

Do not over-optimize the homepage for affiliate clicks at the expense of
trust.

## 8. Page Templates

### Article

The field list to build is in `docs/SLICE_MODEL.md`. The post is one
page type with no slices. Quick answer, key takeaways, FAQ, and
pros/cons are headings in the story when a post actually has them.

Recommended structure:

-   Breadcrumbs
-   H1
-   Dek/summary
-   Author
-   Published/updated dates
-   Relevant trust/context
-   Quick Answer when useful
-   Key Takeaways when useful
-   Main editorial content
-   Peggy's Experience/Take components
-   Contextual provider/affiliate components
-   Tables/callouts/media
-   FAQ only when genuinely useful
-   Sources/references
-   Related providers/comparisons/articles
-   Author block
-   Appropriate disclosure

Preserve existing high-performing content and intent during migration.

### Provider

Provider is a structured entity, not merely an article.

Core fields should include identity, the affiliate visit link, the
review video, the product image, a short description, her quote, one
coupon code, one monthly price, formulation, labs, insurance, HSA/FSA,
state availability, how to get started. The visit link is the only
outbound link to the clinic. The review video is a YouTube link, not a
second link to the clinic. A clinic on the site is one Peggy has tried.
A clinic page is a Page.

### Provider Review

A review references a Provider and contains Peggy's editorial
experience.

Possible sections:

-   Summary/verdict
-   Who it may suit
-   What Peggy used/tested
-   Signup
-   Consultation
-   Pricing experience
-   Labs
-   Treatment/order
-   Shipping
-   Support
-   Cancellation where tested
-   What Peggy liked
-   What Peggy didn't
-   Pros/cons
-   Provider facts
-   CTA
-   Disclosure
-   Sources
-   Related comparisons

Do not claim firsthand testing where it did not occur.

### Comparison

Use canonical Provider data for factual cells and editorial fields for
Peggy's comparison commentary.

Comparison tables must be semantic/crawlable and usable on small
screens.

### About / Peggy

Build strong human credibility around:

-   Peggy's story
-   Why she created HTH
-   Timeline/experience
-   What she has personally tried
-   How she evaluates providers
-   Clear non-medical boundary
-   Editorial/affiliate transparency

## 9. Prismic Content Model

See `docs/CONTENT_MODEL.md`.

The central architectural rule is separation of entity facts from
editorial prose.

Provider facts should not be copied manually into every
review/comparison.

Offers should be independently manageable where useful so a
code/destination can be updated centrally.

## 10. Design System

Figtree is the body font and Besley is the heading font. Both are
self-hosted through `next/font`. The working palette is Navy & raspberry
from the homepage mockup. The content measure is 88rem, with the mockup
gutter. Those values live in `src/app/globals.css`.

Engineering should establish semantic tokens such as:

-   background
-   surface
-   text
-   muted text (same color as text; secondary copy is not grey)
-   border
-   accent
-   CTA
-   success/warning only when semantically needed
-   spacing scale
-   radius scale
-   container widths
-   typography roles

Do not bake temporary brand colors into component logic.

Visual goals:

-   Modern
-   Beautiful
-   Warm
-   Editorial
-   Human
-   Trustworthy
-   Readable
-   Premium but approachable
-   Conversion-aware without feeling salesy

Reference sites are inspiration, not templates to copy.

## 11. Technical Architecture

Recommended baseline:

-   Current stable Next.js App Router
-   TypeScript strict mode
-   Prismic SDK/integration
-   Vercel for Next.js hosting
-   Server Components by default
-   Route handlers/server actions only where justified
-   Centralized metadata helpers
-   Centralized route resolution
-   Centralized affiliate CTA component/event handling
-   CMS preview support
-   Environment validation
-   Error/not-found boundaries
-   Image optimization strategy
-   Sitemap/robots generation

Select supporting packages conservatively. Every production dependency
should solve a real problem.

## 12. Route Resolution

Do not derive public paths solely from Prismic custom type.

Maintain a route resolver capable of preserving historical paths.

A Prismic Review document may resolve to `/alloy-review-page`, not
`/reviews/alloy`.

Legacy URL preservation takes priority over prettier architecture.

## 13. SEO / AEO / GEO

Goals:

-   Preserve existing rankings/traffic first
-   Improve semantic structure
-   Improve machine extractability
-   Improve content relationships/internal linking
-   Improve performance
-   Improve trust/entity clarity
-   Improve answer-first usefulness without flattening Peggy's voice

Implement:

-   Canonicals
-   Metadata
-   Open Graph/social metadata
-   Breadcrumbs
-   XML sitemap
-   robots rules
-   Article/BlogPosting structured data where valid
-   Breadcrumb structured data where valid
-   Organization/WebSite/Person/entity data only where factual and
    appropriate
-   Semantic tables/lists/headings
-   Author pages/context
-   Published/updated dates
-   Sources where content uses them
-   Related-content graph
-   Descriptive internal anchors

Do not:

-   Stuff keywords
-   Create schema unsupported by visible content
-   Create fake medical-review signals
-   Mass-produce thin comparison/location pages
-   Hide SEO text
-   make filter permutations indexable accidentally

## 14. Affiliate System

Build a consistent affiliate component system.

Possible placements:

-   Inline text CTA
-   Provider card CTA
-   Review hero CTA
-   Pricing CTA
-   Sticky mobile CTA only if UX testing supports it
-   Comparison CTA
-   Offer/coupon callout

Each CTA should be able to carry analytics context without authors
manually constructing event data.

Potential event properties:

-   provider
-   offer
-   page/content ID
-   content type
-   placement
-   CTA label
-   destination category

Do not place secrets or sensitive identifiers in analytics.

## 15. Analytics

During discovery:

1.  Determine whether existing GA4 exists.
2.  Preserve existing property/measurement continuity if possible.
3.  Obtain Search Console access.
4.  Establish pre-migration baseline.
5.  Document key landing pages and search queries.
6.  Establish affiliate click tracking baseline if available.

Before launch, verify analytics on production and prevent duplicate
initialization/events.

## 16. Migration Strategy

Use a staged ETL-style process:

`Wix -> raw export -> normalized JSON -> validated mapping -> Prismic import`

### Stage A: Inventory

Build a crawl/content inventory containing:

-   URL
-   status
-   canonical
-   title
-   description
-   H1
-   headings
-   content type guess
-   internal links
-   outbound/affiliate links
-   images
-   structured data
-   published/updated date where available
-   indexability
-   GA/Search Console metrics when available
-   migration disposition

### Stage B: Wix extraction

Export through supported Wix APIs where possible.

Store raw snapshots without editing them.

### Stage C: Normalization

Transform Wix records into a repository-owned intermediate schema.

Normalize:

-   rich text
-   links
-   media
-   author
-   dates
-   SEO metadata
-   provider references
-   categories/topics
-   affiliate links
-   embeds
-   unsupported blocks/manual-review flags

### Stage D: Prismic import

Map normalized records to Prismic documents using the Migration API.

Maintain stable source IDs and source-\>Prismic mappings.

### Stage E: Validation

Compare source and destination for:

-   URL
-   title/H1
-   substantive content
-   images
-   internal links
-   affiliate links
-   metadata
-   dates
-   authorship
-   indexability
-   provider facts
-   structured content

### Stage F: Manual editorial QA

Review important revenue/traffic pages by hand.

Prioritize pages using Search Console, analytics, backlinks, and
affiliate value.

## 17. URL Migration Manifest

Create a version-controlled manifest for every known public URL.

Suggested fields:

-   source_url
-   source_path
-   content_type
-   disposition
-   destination_path
-   canonical_path
-   reason
-   traffic_priority
-   revenue_priority
-   validation_status
-   notes

Default disposition is `KEEP`.

CI or a validation script should fail when a known source URL has no
disposition.

## 18. Domain / DNS / Hosting

The public site is this Next.js app on Vercel. Wix is the former host.
The domain stays registered at Wix, and DNS stays on Wix nameservers.
Do not move domain registration to the host. Mail for
`PeggyB@hormonetherapyhub.com` delivers through Google Workspace. See
`docs/WIX_DOMAIN.md`.

Keep these concepts separate:

-   Registrar
-   DNS provider
-   Vercel hosting

Hosting is Vercel (2026-10-26). Registrar and DNS stay at Wix unless a
later decision moves them. Do not assume either moves to Vercel.

### Cutover outline

DNS cutover is complete. This is the procedure that was used:

-   Confirm domain ownership/registrar
-   Capture complete DNS records
-   Reduce TTL ahead of cutover where appropriate
-   Verify the Vercel production domain
-   Verify HTTPS
-   Verify redirects/canonicals
-   Verify analytics
-   Freeze Wix publishing for final sync
-   Run final migration/sync
-   Change DNS
-   Crawl production
-   Check 404/5xx
-   Check Search Console
-   Submit/confirm sitemap
-   Monitor rankings/traffic/revenue
-   Keep rollback information available

## 19. Environments

Recommended:

-   Local development
-   Vercel Preview deployments
-   Production

Preview/staging must not become accidentally indexable.

Use separate environment variables and avoid production migration
credentials in client code.

## 20. Testing Strategy

### Unit/logic

Prioritize:

-   URL resolution
-   migration transforms
-   provider normalization
-   affiliate event payload construction
-   metadata helpers
-   redirect manifest validation

### Integration

Test:

-   Prismic document -\> route -\> render
-   Provider relationship rendering
-   Review/comparison data
-   404 behavior
-   preview behavior
-   sitemap/canonical consistency

### E2E / smoke

High-value flows:

-   Homepage -\> provider
-   Article -\> contextual provider CTA
-   Provider -\> review
-   Comparison -\> affiliate CTA
-   Navigation/mega menu
-   Mobile navigation
-   Legacy URL loads
-   Redirect target
-   not-found

### Migration regression set

Maintain a fixture list of highest-value current URLs and assert:

-   expected status
-   expected canonical
-   title presence
-   primary content presence
-   affiliate destination presence where expected

## 21. Accessibility

Target WCAG 2.2 AA.

Include accessibility in component acceptance criteria rather than
deferring it to launch.

## 22. Delivery Phases

### Phase 0 --- Repository foundation

-   Scaffold Next.js/TypeScript
-   Establish lint/typecheck/build
-   Hosting baseline (Netlify, replaced by Vercel on 2026-10-26; see section 24)
-   Environment handling
-   Docs
-   AGENTS.md
-   CI baseline
-   Initial design tokens

Exit: deployable shell with green verification.

### Phase 1 --- Discovery and preservation baseline

Mostly requires Wix/analytics access. The public crawl does not and
can start as soon as Phase 0 is done; it is the best record of the
site before anything changes.

-   Full crawl
-   Wix API investigation
-   GA4/Search Console baseline
-   Affiliate inventory
-   DNS/domain inventory
-   URL manifest
-   Content-type inventory
-   High-value page list

Exit: no meaningful public URL/content class is unknown.

### Phase 2 --- Prismic architecture

-   Define custom types
-   Define slices
-   Route resolver
-   Preview
-   Seed/sample content
-   Authoring labels/help text

Exit: Peggy's future editing workflow is coherent and core templates can
be populated without hard-coded content.

### Phase 3 --- Core frontend/design system

-   Header/mega menu
-   Footer
-   Layout/container/type primitives
-   Article template
-   Provider template
-   Review template
-   Comparison template
-   Homepage
-   About/editorial standards
-   Responsive/accessibility behavior

Exit: primary content experiences work with representative CMS content.

### Phase 4 --- Comparison/provider system

-   Provider directory
-   Filters where justified
-   Provider cards
-   Comparison tables
-   Offer/CTA system
-   Affiliate event model

Exit: Learn -\> Explore -\> Compare -\> Choose journey is functional.

### Phase 5 --- Migration tooling

-   Wix extractor
-   Raw snapshot
-   Normalizer
-   Importer
-   media/link handling
-   mapping state
-   dry-run/validation reports
-   fixture tests

Exit: migration can be rerun predictably and failures are visible.

### Phase 6 --- Full content migration and packaging

-   Import all content
-   Preserve existing copy
-   Apply new layout/slices where mapped
-   Resolve manual-review cases
-   Validate links/media/affiliate data
-   Editorial QA

Exit: all source content has a documented destination/disposition.

### Phase 7 --- SEO/AEO/GEO hardening

-   Metadata/canonicals
-   schema
-   sitemap/robots
-   breadcrumbs
-   internal linking
-   author/entity context
-   answer-first modules where useful
-   performance

Exit: technical search checklist passes and source-vs-destination parity
is documented.

### Phase 8 --- Analytics/revenue verification

-   GA4 continuity/new setup
-   affiliate event verification
-   Search Console
-   key conversion journeys
-   baseline dashboards/reports if desired

Exit: revenue-critical events and search monitoring are observable.

### Phase 9 --- Prelaunch deep branch review

Explicitly request a deep branch review.

Review the complete implementation against `main`, the project plan, URL
manifest, migration requirements, SEO requirements, and affiliate
behavior.

Resolve verified findings before launch.

### Phase 10 --- Cutover

Follow `docs/MIGRATION_RUNBOOK.md`.

Exit: production serves intended site/domain with verified URLs,
canonicals, analytics, affiliate destinations, sitemap, HTTPS, and no
material crawl failures.

### Phase 11 --- Postlaunch stabilization

Monitor:

-   404/5xx
-   Search Console coverage
-   sitemap
-   canonical selection
-   top landing pages
-   organic clicks/impressions
-   Core Web Vitals
-   affiliate clicks/revenue
-   unexpected traffic drops

Avoid broad content experiments during the immediate stabilization
period unless needed to fix a regression.

### Phase 12 --- Growth

Only after stability:

-   New content clusters
-   Curated comparison expansion
-   Internal-link improvements
-   content refresh workflow
-   provider data freshness workflow
-   conversion testing
-   email list growth beyond the signup in section 24

## 23. Definition of Done

The project is complete when:

-   Existing content has a documented migration outcome.
-   Existing valuable URLs are preserved or explicitly redirected.
-   Core pages render from Prismic.
-   Peggy can manage content without developer intervention for normal
    editorial tasks.
-   Affiliate links/codes work and are trackable.
-   Analytics/Search Console continuity is established where access
    permits.
-   SEO metadata/canonicals/sitemap/robots are verified.
-   Provider facts are structured and reusable.
-   The site is responsive, accessible, performant, and visually
    production-ready.
-   Domain/DNS cutover is complete.
-   Postlaunch crawl has no unexplained material errors.
-   Documentation reflects production reality.

## 24. Approved Technical Decisions

Approved by the project owner on 2026-10-05. Speed, SEO, and AEO are
the top priorities, and nothing may degrade the existing site's
established search and revenue equity.

### Observed facts about the Wix site (2026-10-05)

Snapshot of the former Wix site, kept as the migration baseline. The
public site is now this app. See Hosting below.

-   Canonical host is `https://www.hormonetherapyhub.com`. The apex
    domain 301-redirects to `www`.
-   URLs have no trailing slash.
-   Two URL shapes: about 26 site pages at the root (for example
    `/alloy-review-page`, `/formuations`, `/copy-of-weight-gain`) and
    about 150 blog posts under `/post/<slug>`. Plus Wix system URLs:
    `/blog`, `/blog-feed.xml`, `/sitemap.xml`,
    `/pages-sitemap.xml`, `/blog-posts-sitemap.xml`,
    `/blog-categories-sitemap.xml`.
-   Reviews exist in both shapes (`/alloy-review-page` and
    `/post/mymenopauserx-review`), so a document's type cannot decide
    its URL.
-   Affiliate links go through affiliate networks (for example
    `alloy.sjv.io`, `musely.pxf.io`), open in a new tab, and use
    `rel="nofollow noreferrer"` (some add `noopener`).
-   Blog posts emit `BlogPosting`, `Person`, `Organization`, and
    `ImageObject` structured data.
-   No GA measurement ID appears in the static HTML. Wix injects it
    through Marketing Integrations. Google Tag is connected. The GA4
    measurement ID is `G-VK8P9CJBX2`. Meta Pixel, Google Tag Manager,
    TikTok Pixel, Facebook Catalog, and Google Merchant Feed are not
    connected. Wix's own Analytics reports are also in use.
-   `/my-addresses` (a Wix members page) is in the pages sitemap and
    needs an explicit disposition.

These are a snapshot. The Phase 1 crawl is the authoritative
inventory.

### Hosting

Owner decision, 2026-10-26: host on Vercel. Netlify is no longer the
host.

Owner decision, 2026-10-27: the Vercel project is `website-v3hp` on
the `hormone-therapy-hub` team. Its address is
`https://website-v3hp.vercel.app/`. Merges to `main` publish there.
A second project on the same team, `website`
(`https://website-dun-eight-12.vercel.app/`), is also connected to
this repository. It is not the host. Disconnect it so a push does
not deploy twice, and do not attach the domain or production
environment variables to it.

DNS cutover is complete. `https://www.hormonetherapyhub.com` is this
Next.js app on Vercel, confirmed 2026-11-12. The apex domain
308-redirects to `www`. `website-v3hp.vercel.app` is the same
project. Wix does not serve the public site. DNS stays on Wix
nameservers; see `docs/WIX_DOMAIN.md`.

`ALLOW_INDEXING=true` is set in the Vercel Production environment.
The live `robots.txt` allows all crawlers and names the sitemap, and
production responses do not send `X-Robots-Tag: noindex`. Leave
`ALLOW_INDEXING` unset for Preview, Development, local, and the
duplicate `website` project.

Netlify production deploys stopped on 2026-10-09. Merges to `main`
after that were skipped before the build started, while deploy
previews kept building. The published Netlify site stayed the
2026-10-09 deployment of `01bb0ad`, the placeholder shell with no
`/[uid]` pages. Netlify's build credits blocked those production
deploys, and the hobby plan does not cover the builds this project
needs. `hormonetherapyhub.netlify.app` is the old host.
Vercel Production on `website-v3hp` is serving `main`, so disconnect
the Netlify site, including its deploy previews. This site earns
affiliate revenue, so the Vercel team needs a plan that allows
commercial use.

`PRISMIC_ACCESS_TOKEN` and `PRISMIC_WEBHOOK_SECRET` belong in
`website-v3hp`. `ALLOW_INDEXING=true` is Production only, and it is
already set there.

### Toolchain

-   Node 24 LTS, pinned in `.nvmrc` and `package.json` `engines`. The
    Vercel project uses that same major version.
-   pnpm, pinned through the `packageManager` field.
-   Latest stable Next.js App Router, React, TypeScript strict mode.
-   Prismic with Slice Machine (`@prismicio/client`,
    `@prismicio/next`, `@prismicio/react`), added in Phase 2 once the
    Prismic repository exists.
-   Tailwind CSS v4. Brand values are CSS variables exposed through
    `@theme`; components use only semantic token names (for example
    `bg-surface`, `text-accent`), never raw palette classes.
-   ESLint (Next.js config) and Prettier.
-   A pre-commit hook (`.githooks/pre-commit`, enabled by the
    `prepare` script on `pnpm install`) formats staged files with
    Prettier until `prettier --check` passes, so the CI format check
    does not fail on push. One write is not enough for
    `prismicio-types.d.ts`: Prettier 3.9 keeps moving the generated
    intersection comments, and an intermediate result can already
    pass `prettier --check`. The formatter repeats until a write
    leaves the file unchanged. The Prismic CLI rewrites that file
    on model changes. `pnpm format` and the Cursor `afterFileEdit`
    hook (`.cursor/hooks.json`) use the same loop. When a staged
    file also has unstaged edits,
    the hook formats and stages it only if those edits are formatting.
    Any other unstaged edit still stops the commit, so it is not
    included by accident.
-   Vitest for logic; Playwright with axe for smoke, legacy-URL, and
    accessibility checks.
-   Vercel for hosting. GitHub merges to `main` publish Production.
    Other branches get Preview deployments. There is no `netlify.toml`
    and no `vercel.json`; the app is a standard Next.js build.
-   GitHub Actions CI: format check, lint, typecheck, unit tests,
    build, and Playwright smoke tests. Lighthouse budgets on Preview
    deployments wait until the Vercel project is connected. CI does not
    have the Prismic token, so a Lighthouse run there would score the
    empty site.
-   Environment variables are read through `src/lib/env.ts` without
    a validation library.

### Rendering and content updates

-   Every page is pre-rendered at build time.
-   Prismic fetches are cached and tagged `prismic`.
-   On publish, a Prismic webhook calls `POST /api/revalidate`, which
    checks the shared secret, expires the `prismic` tag, and
    revalidates the root layout plus `/sitemap.xml` and
    `/blog-feed.xml`. Edits are live on the next request, without a
    rebuild. Tag expiry alone left `/sitemap.xml` on the last
    Production build.
-   New documents render on first request and are then cached.
-   Posts are pre-rendered through `generateStaticParams`. A Page
    (`/<uid>`) still renders per request, because the Posts grid reads
    `?page=` and `?category=`.
-   Public pages use `SiteShell` (`src/components/site-shell.tsx`), in
    the working palette. Only `/mockup` routes use `MockupShell`, which
    reads `?palette=` and `?serif=` for the brand designer. Reading the
    address makes a page render per request.
-   Local development does not cache Prismic responses. The webhook
    does not reach localhost, and a cached miss would keep a just
    published document off the page.
-   Preview uses Prismic preview with Next.js draft mode.
    "Preview the page" opens `/api/preview`, which starts draft mode
    and redirects to the document (`npx prismic preview add`). Page
    Builder thumbnails are separate: they load `/slice-simulator`. The
    repository simulator URL is the site origin
    (`npx prismic preview set-simulator`). The toolbar script
    (`prismic.js` and the preview shell) renders only while draft mode
    is on. A public page does not load it. The shell sets third-party
    cookies, including Hotjar cookies from Prismic, which Lighthouse
    Best Practices flags. `/api/preview` turns draft mode on before the
    redirect, so update and exit still have the toolbar. `?edit=1` does
    not use it. The public site is live, so the Production preview is
    `https://www.hormonetherapyhub.com/api/preview` and the simulator
    is `https://www.hormonetherapyhub.com`. The Development localhost
    preview can stay for local editing, and it only works while this
    machine's dev server is running. On 2026-11-12 the Prismic
    Previews screen still listed only that Development preview.
    Commands are in `docs/MIGRATION_RUNBOOK.md`.
-   `?edit=1` on a public page shows an Edit button for that browser
    tab, then the address drops `edit` so the bar shows the normal
    URL. It opens the Homepage, Page, Post, or clinic quiz document
    for the current address in the Page Builder. `?edit=0` hides it
    and drops the flag the same way.
    Pages the app owns, such as search, do not get a button. The site
    cannot see a Prismic login. The Page Builder asks her to sign in.
    The flag is not part of the canonical URL.

### URLs

-   Keep the `www` host, no trailing slash (`trailingSlash: false`),
    and lowercase Wix slugs exactly as they are, typos included.
-   Each editorial document's UID is its Wix slug. A Post is always
    `/post/<uid>` and has no URL section field. A Page (a site page
    such as `/inner-balance`) is always `/<uid>` and has no URL
    section field either. Every other routable
    editorial type has a required "URL section" field that chooses
    between "Blog post (/post/…)" and "Site page (/…)". The public
    path is the section plus the UID. New content of those types
    defaults to blog post.
-   The build fails if two documents resolve to the same path, or if a
    known legacy URL from the URL manifest has no disposition.
-   `/blog-feed.xml` is an RSS feed at the same path. It lists the 20
    newest published Posts still set to Index, from Prismic, not a
    saved copy of the old Wix feed. A publish refreshes it with the
    rest of the Prismic cache. Each item links to `/post/<uid>` and
    uses the subtitle, or the meta description, as the summary. The
    story is not copied into the feed.

### Redirects

-   Redirects are one Prismic singleton. A repeatable group holds
    each row (From, To link, 301/302, required Reason). See
    `docs/CONTENT_MODEL.md`.
-   `next.config.ts` `redirects()` reads that document at build time.
    Vercel serves the redirects Next.js returns. There is no
    `_redirects` file. The quiz also redirects `/find-your-clinic` to
    `/provider-quiz` from the app, on the same deploy as the move. A
    CMS row with that same From path is left out. Wix blog archives
    (`/blog/tags/…`, `/blog/categories/…`, and `/blog/page/N`) and the
    three Wix sitemap files redirect from the app the same way. The
    list is `tagRedirectRules` in `src/lib/tag-redirects.ts`. A CMS
    row with the same From path wins.
-   `redirectRules` in `src/lib/site-redirects.ts` drops a row with no
    destination and a row that points at itself. It does not reject
    chains, duplicate From paths, or a From path that is also a live
    page. A failed production build leaves the previous Production
    deployment live.
-   `POST /api/revalidate` expires the Prismic cache and revalidates
    cached pages. It does not start a deployment. A Redirect document
    change is live after the next Production deployment.

### Indexing control

-   The site is `noindex` everywhere by default: an
    `X-Robots-Tag: noindex, nofollow` header on every response and a
    disallow-all `robots.txt`.
-   Indexing is enabled only when `ALLOW_INDEXING=true`. It is set in
    the Production environment of `website-v3hp`. Leave it unset for
    Preview, Development, local, and the duplicate `website` project.
    See `docs/MIGRATION_RUNBOOK.md`.
-   When indexing is enabled, `robots.txt` allows all user agents,
    including AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot,
    PerplexityBot, Google-Extended). Vercel Firewall and bot protection
    must not block them.
-   `/search` stays `noindex` even when indexing is enabled. A query
    is `?q=` on that address and is not its own page. The canonical
    is `/search`.
-   `/sitemap.xml` lists the published Homepage, published Pages and
    Posts still set to Index, plus the HTML sitemap at `/sitemap`. It
    omits `/search`. When indexing is on, `robots.txt` names that file.
-   `/sitemap` is the HTML sitemap. It is an app route, not a Prismic
    document. It is indexable when indexing is on, and it also links
    Home.
-   `/llms.txt` is a static Markdown file for AI agents. It describes
    the site and links the main public pages. It is not an agent API.
    See `docs/SEO_AEO_GEO.md`.

### Speed

-   Server Components by default. Client code is limited to the
    mobile menu, the search page (it filters the server-sent catalog
    as you type, and does not fetch again), one shared delegated click
    listener for CTA tracking, the offer copy-code button, and the
    YouTube video modal (`src/components/video-link.tsx`).
-   A YouTube link that a component plays in place opens the shared
    video modal. The page HTML keeps the plain YouTube link, so a
    modified click or a browser without JavaScript opens YouTube in a
    new tab. The player is `youtube-nocookie.com` and loads only after
    the click, so YouTube gets no request on page load.
-   Images through Prismic's image CDN (`PrismicImage` in
    `src/components/prismic-image.tsx`, which renders `PrismicNextImage`)
    with explicit dimensions. The request is anonymous CORS, so a
    browser signed in to Prismic does not send `prismic-auth`,
    `SESSION`, `did`, or Hotjar cookies with the picture. The CDN does
    not set those cookies. SVG files are the exception: `next/image`
    would otherwise request `*.cdn.prismic.io` directly.
    `dangerouslyAllowSVG` serves them from this site. Next's default
    image policy still applies (`script-src 'none'; frame-src 'none';
    sandbox`). A nav icon used as a CSS mask is loaded through
    `/_next/image` for the same reason (`src/lib/prismic-media.ts`).
    `next/image` allows `images.prismic.io`, `*.cdn.prismic.io`, and
    `images.unsplash.com` (`next.config.ts`). An unlisted host throws
    while the page renders.
-   Figtree (body) and Besley (headings) are the site fonts. They are
    self-hosted through `next/font`.
-   Post cards, the related-posts row, and the build-time list of post
    URLs ask Prismic only for the fields they show. The story is
    fetched separately to count minutes to read. In production that
    count is cached under the `prismic` tag, so a publish refreshes it
    with the rest of the content. Search still loads the story, because
    that is what it searches. Local development still refetches.
-   No UI component library and no client-side data fetching.
    Third-party scripts on a public page are GA and Vercel Speed
    Insights. The Prismic toolbar is draft-mode only, as described
    under Rendering and content updates. An EmailOctopus embed would
    be another; see Email capture.

### Affiliate links

-   Designed CTAs (visit buttons, offer boxes, coupon codes) read their
    destination from Provider and Offer documents.
-   Affiliate links written in post text are kept exactly as Peggy wrote
    them, including tracking parameters. Posts are her main affiliate
    channel. They do not update when a Provider's destination changes;
    a changed affiliate link needs a find-and-replace across posts.
-   Keep current link behavior (new tab, `nofollow`, `noreferrer`,
    `noopener`) and add `sponsored`. In post text and captions, a link
    is affiliate when `src/lib/affiliate-link.ts` matches it: an
    affiliate network host, a partner's referral path (MyMenoRx
    `/hormonetherapyhub`), an `affid` parameter, an Amazon `tag` or
    `campaignId`, or Peggy's referral code (`bronson` or `peggy`) in
    the path or query. Wix marked these inconsistently, so its per-link
    `rel` is not copied.
-   No `/go/<provider>` redirect links.
-   Show the affiliate disclosure next to the first CTA on a page, not
    only in the footer.
-   Sticky mobile CTA only on review pages and only after measurement.

### Analytics

-   Reuse Peggy's existing GA4 property, measurement ID
    `G-VK8P9CJBX2`, found in Wix Marketing Integrations under Google
    Tag.
-   Load through `@next/third-parties` `GoogleAnalytics`, once in the
    root layout. The component renders only when `VERCEL_ENV` is
    `production`, so Preview deployments and local development do not
    send hits. The other web stream, `G-BH971N6ZDY`, is not loaded.
-   Menopause Price Check is a second Vercel project from this repo,
    `NEXT_PUBLIC_SITE=price-check`, domain `menopausepricecheck.com`.
    It stays in this GA4 property. Add a web stream for that domain.
    Put that stream’s measurement ID in `PRICE_CHECK_GA_MEASUREMENT_ID`
    on the price-check project only. The microsite does not load
    `G-VK8P9CJBX2`. The chart form sends `newsletter_signup` with
    `source` `price-check` and `result`. The address is not a property.
    Owner decision, 2026-12-16.
-   The price-check project has no Prismic preview; `/api/preview` and
    `/api/exit-preview` are 404 there. Publishing is the update. Set
    `PRISMIC_WEBHOOK_SECRET` on that project and add a second Prismic
    webhook to `https://menopausepricecheck.com/api/revalidate` with
    the same secret, on publish and unpublish. Without it the microsite
    keeps its cached Prismic content after a publish. Owner decision,
    2026-12-17.
-   Vercel Speed Insights (`@vercel/speed-insights` 2.1.0,
    `<SpeedInsights />` in the root layout) reports Core Web Vitals.
    It sends on Vercel deployments, including Preview. Local
    development loads the debug script and does not report. Owner
    decision, 2026-11-07.
-   One affiliate event, `affiliate_click`, with properties
    `provider`, `offer`, `placement`, `page_type`, `page_path`, and
    `link_domain`, marked as a GA4 key event. CTA components fill
    these automatically.
-   The clinic quiz at `/provider-quiz` sends `quiz_start` when
    someone starts, `quiz_answer` (`question_id`, `answer_id`, `step`)
    for each choice, and `quiz_complete` (`top_provider`, `providers`)
    when results show. The optional email screen sends
    `quiz_newsletter` (`choice` of `submit` or `skip`, and
    `has_email` of `yes` or `no`). A skip shows that signup again
    under the result cards, and a send from there records
    `quiz_newsletter` the same way. It never sends the address. Values
    are ids, not the wording of the answer, with the question or
    result place on the end: `budget_1`, `guided_1`. The best match
    is `joi_1`, and `providers` lists the places, such as
    `joi_1,musely_2,effecty_3`. A result visit sends
    `affiliate_click` with `placement` `quiz_result` and `page_type`
    `quiz`. The insurance note’s MyMenopauseRx link uses placement
    `quiz_insurance`. The opening screen and the question wording are
    the Clinic quiz singleton, on the Intro and Questions tabs. A
    blank field keeps the built-in wording. Answer choices and
    weights stay in code. Each result is a published Brand
    (`provider`) looked up by UID. There are five questions and
    twelve brands. Ties break in the order in `src/lib/quiz.ts`.
    Finished answers are stored in the `hth_quiz_results` cookie for
    one year, with no name and no email. A return visit opens on the
    results. Retake quiz deletes the cookie.
-   Search Console verification before launch.

### Email capture

Owner direction, 2026-10-12: the site collects email, through
EmailOctopus, from a signup slice. The slice is not specified or built
yet. Specify it in `docs/SLICE_MODEL.md` before building it.

The clinic quiz now has the optional email screen from the 28 Nov 2026
quiz guide. Skip, or a blank address, still reaches the results. A
filled address is posted to `/api/newsletter`. That route calls
EmailOctopus. It does not put the address in analytics. The route is
in the app. The owner set the key and list id locally and on Vercel.
Local values were checked against the API on 2026-11-30: the list is
named Audience, and double opt-in is off. The confirmation email and
the privacy policy page are still missing. Do not treat that button
as a working signup until those two are done.

What the Wix site did (crawl of the pages sitemap, 2026-10-12):

-   `/copy-of-trusted-providers` has a signup form: "Subscribe to
    receive our FREE Online HRT Price Comparison Chart!"
-   Every page loads a Wix lightbox titled "Conversion Popup". Its
    contents have not been checked. It is not rebuilt by default.

Setup, in order. Checked 2026-11-30.

1.  Create one EmailOctopus list for quiz signups. The
    trusted-providers form uses the same list later. The list id is a
    UUID. Copy it into `EMAIL_OCTOPUS_LIST_ID`. Done. The connected
    list is named Audience. Its id is not written in this repo.
2.  Create an API key at
    `https://emailoctopus.com/developer/api-keys` (Add key). That page
    is not in the main dashboard menus. A key labelled legacy, from
    before API v2, does not authenticate here. Put the new key in
    `EMAIL_OCTOPUS_API_KEY` on the server only: Vercel Production,
    Vercel Preview, and local `.env.local`. Put the list id in
    `EMAIL_OCTOPUS_LIST_ID`. Neither name starts with `NEXT_PUBLIC_`.
    Do not commit them. The owner set both on 2026-11-30. Local values
    authenticated against API v2. Vercel was not read from here.
3.  Use double opt-in. The screen promises recurring promo and price
    mail, so a new contact stays pending until they confirm. API v2
    takes `status: "pending"` (lowercase) on
    `POST https://api.emailoctopus.com/lists/{list_id}/contacts`. The
    older 1.6 API used `PENDING` in the JSON body with the key. v2
    sends the key as `Authorization: Bearer {key}`. Turn on the
    list’s confirmation email before the route goes live: open the
    list, Consent & customisation, Double opt-in email, and enable
    it. The list create and update API only accept a name, so this
    toggle cannot be set from the route. Checked 2026-11-30: Audience
    has double opt-in off.
4.  The server route is `POST /api/newsletter`, not the EmailOctopus
    embed script. The quiz button posts
    `{ email, source: "provider-quiz" }`. The price-check chart form
    posts `{ email, source: "price-check" }`. The route calls the contact
    API above, tags the contact `provider-quiz`, and sends
    `status: "pending"`. A created pending contact, and a 409 (already
    on the list), still show the results. Any other failure still
    shows the results and does not say the person was added. Only a
    pending create asks them to confirm by email. Choosing skip keeps
    that choice for the session and shows the same signup under the
    result cards. Sending from there uses this route again. A failed
    send leaves the form in place and does not say the person was
    added. The route does not
    send a campaign.
5.  The quiz screen has a consent line under the email field, with a
    link to `/privacy-policy`. That page does not exist. Wix returned
    404, and the live site still does. The link 404s until a Page is
    published at that address. Do not treat the signup as public until
    that page exists.
6.  The free HRT provider comparison guide is the existing public page
    `/hrt-price-comparison-chart`
    (`https://www.hormonetherapyhub.com/hrt-price-comparison-chart`).
    There is no separate PDF. The Wix form called this the free online
    HRT price comparison chart. Put that URL in the list’s
    confirmation email. The contact API cannot attach it. Until that
    email includes the link, the promise on the quiz screen is
    unfulfilled.
7.  GA4 records `quiz_newsletter` with `choice` (`submit` or `skip`)
    and `has_email` (`yes` or `no`). The address is not an analytics
    property. Leave it that way.
8.  Import the existing Wix subscribers into the same list as a
    separate step. Not done. The local Wix key can read the blog. A
    contacts query without an account id returns 403. `WIX_ACCOUNT_ID`
    in `.env.local` does not own this site
    (`METASITE_AND_ACCOUNT_MISMATCH`), so email-subscription and
    form-submission counts could not be read. Confirm the export in
    the Wix dashboard before importing. Contacts is everyone. Email
    marketing is people who opted into mail. Form submissions are rows
    from a form. Import marketing subscribers who consented, not every
    contact and not raw form rows, unless a form row is itself the
    consent. EmailOctopus does not send the confirmation email to
    contacts added by a dashboard import. Do not email that imported
    list from the quiz route.
9.  The trusted-providers page still has no signup. That remains a
    slice, specified in `docs/SLICE_MODEL.md` before it is built. It
    should post to `/api/newsletter`. Add its source to the allowlist
    in `src/lib/newsletter.ts` when that slice is built. The route
    currently accepts only `provider-quiz`.

### Open questions for the owner

-   Who has Search Console access?

Domain registration is answered in `docs/WIX_DOMAIN.md`: the domain
stays registered at Wix, and DNS stays on Wix nameservers.

-   `/sleep`, `/hair-loss`, and `/men-s-hrt` stay at those addresses
    and are archived: indexing off, out of the menu (2026-10-26).
    `/sleep` had no body copy on Wix.
