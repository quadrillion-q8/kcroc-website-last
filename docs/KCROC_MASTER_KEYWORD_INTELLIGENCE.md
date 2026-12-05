# KCROC Master Keyword Intelligence Registry 1.0
Date: 2026-11-29. Kuwait commercial repair only. This is planning and reporting infrastructure, not an instruction to automatically rewrite or index pages.

## Source evidence
GSC Web, Kuwait, 31 Oct–27 Nov 2026: 657 distinct query rows, 114 page rows; property 243 clicks / 8,734 impressions / 2.78% CTR / position 6.27. Query row sums 44 clicks / 3,167 impressions; page row sums 45 / 4,050. Do not reconcile dimensions by inventing missing values.
Owner-supplied six-month GBP report: 278 rows, 277 distinct strings, 259 suppressed rows (<15), 1,405 disclosed searches. Exact date endpoints not supplied. 60 distinct exact overlaps; 874 distinct strings across both sources. Duplicate GBP فني كمبيوتر occurs with 627 and <15; preserve both records without adding or guessing. GBP searches are not GSC impressions, leads or conversions. Do not add unlike metrics or compare periods as if equal.

## Governance
- Current [Phase 8.2 ownership and December 3 approved experiment](../app/frontend/SEO_KEYWORD_OWNERSHIP.md) are authoritative: `/ar/computer-repair-kuwait` is the designated national Arabic repair and technician-intent owner (فني كمبيوتر، تصليح كمبيوتر، صيانة كمبيوتر); `/ar` is the Arabic branded homepage and laboratory/trust overview. Hawalli owns geographic intent; `/` owns national EN repair; `/computer-repair-kuwait` is the EN repair-service hub. `/ar/near-me` handles proximity/pickup intent, not in-home service. Preserve existing URLs and indexed alternates; the experiment is not proof of cannibalization or ranking improvement. The November sections below are dated historical baselines, not current instructions to reverse the December 3 decision.
- [Machine-readable registry](../app/frontend/scripts/kcroc-master-keywords.json) stores proposed target routes and curated exact aliases, not verified Google-selected query landing pages. Alias proposals require route/canonical/hreflang verification against built sitemap and query+page GSC evidence before editing titles, H1s or links. No duplicate commercial page creation.
- [Existing exclusion policy](KCROC_GSC_QUERY_FILTER_POLICY.md) applies in both languages. Keep unknown/mixed intents for human review, not as targets. Explicitly exclude data recovery, virus removal, GPU/12VHPWR repair, mobile/tablet, console, standalone monitor, printer, network/router, CCTV, enterprise IT/AMC, cloud migration, retail/used device sales, PC assembly, at-home repair and 24-hour claims. Pickup/delivery is not in-home repair. Manufacturer search phrases can indicate independent repair demand; no authorized warranty/service claims.
- Generic thermal paste can mean retail or information; 59 GBP searches support investigating, not asserting 59 repair leads. Generic PC/store searches, competitor names and address strings are not commercial repair targets. Ambiguous screen, disk, parts/model, location and authorisation intent requires manual review. Do not create a Qurain page from a suppressed query; check existing routes and real service coverage first.
- Preserve Signature Service design, bilingual parity, approved copy, canonical URLs, hreflang, pricing, truthful hours, and image uniqueness. Do not use query lists as keyword stuffing. Maintain core-update stabilization rules in Phase 8.2; no broad commercial rewrite during rollout.
- Repository is public. Commit only curated non-personal keyword aliases and high-level baseline evidence; NEVER commit raw exports, generated private reports, personal/address search strings or competitor navigation details.

## Repeatable private registry
From repository root, extract Queries.csv from the GSC ZIP outside the checkout. Save the owner GBP report as CSV outside checkout (same header: rank,keyword,searches). Run:
```sh
node app/frontend/scripts/build-master-keyword-registry.mjs --test
node app/frontend/scripts/build-master-keyword-registry.mjs /private/Queries.csv /private/GBP.csv /private/kcroc-keywords-2026-11-29.json
```
Use real local paths. The generator preserves every original source row, exact strings, duplicates, suppression labels and individual metrics. It defaults unmapped queries to review, applies both language exclusion patterns conservatively (not page-language segmentation), and assigns a candidate route only for explicit aliases. The resulting 874-record private snapshot remains outside Git. For subsequent exports record exact windows independently; do not overwrite earlier snapshots. Manual review is mandatory for all candidate routes before site edits; unknown/ambiguous entries are not claimed to be fully classified.

## Prioritized action queue
| Priority | Evidence | Next action |
|---|---|---|
| P0 | فني كمبيوتر: GBP 627 disclosed, GSC 1,010 impressions / 2 clicks / pos 4.17 | Fetch exact query × landing page by Kuwait for finalized equal windows; inspect /ar, Arabic Hawalli, EN home and Arabic hub. Preserve ownership pending evidence. |
| P0 | تصليح كمبيوتر: GBP 67, GSC 114 / 0 / pos 15.43 | Examine hub rank and snippet; compare competitors only after stabilization. |
| P0 | تصليح كمبيوتر حولي: GBP 91, GSC 52 / 0 / pos 2.94 | Examine Hawalli snippets and lab/pickup proof; no other physical lab claims. |
| P0 | EN homepage 1,387 impressions / 16 clicks; Arabic Hawalli 949 / 5 | Inspect query/page/device overlap and SERP intent; no unsupported CTR promises. |
| P1 | laptop repair Kuwait, Arabic laptop repair, thermal maintenance | Confirm service-specific intent, ensure commercial internal links and validate twins. |
| P1 | Brand, desktop, Windows, battery, screen, MacBook and location demand | Improve existing routes after verification; leave parts/retail and mixed intent in review. |
| Ongoing | Google core update and post-release metrics | Use finalized weekly Kuwait slices, same-query position/CTR, conversion actions where available. |

This change does not alter production pages, titles, schema, robots, sitemap, analytics or GBP settings. No Google ranking outcome is guaranteed.

## Phase 3 / 4 query-page evidence and consolidation correction (2026-11-29)

Final GSC Web, Kuwait, October 31–November 26 (not the same end date as the uploaded export). Query-page rows can overlap; their impressions are not property totals.

| Query | Intended owner | Owner impressions / clicks / position | Other observed pages |
|---|---|---|---|
| فني كمبيوتر | /ar | 3 / 0 / 17.0 | /: 574 / 0 / 2.3; Arabic Hawalli: 487 / 2 / 8.1 |
| تصليح كمبيوتر | /ar/computer-repair-kuwait | 8 / 0 / 43.4 | Arabic Hawalli: 35 / 0 / 9.7; Arabic Kuwait City: 28 / 0 / 6.0 |
| تصليح كمبيوتر حولي | /ar/computer-repair-hawalli | 39 / 0 / 2.8 | /: 10 / 0 / 2.4 |
| تصليح لابتوب | /ar/laptop-repair-kuwait | 3 / 0 / 6.3 | Arabic Salmiya: 9 / 0 / 6.0 |
| computer repair kuwait | / | 19 / 1 / 21.9 | EN repair hub: 5 / 0 / 12.4 |
| laptop repair kuwait | /laptop-repair-kuwait | 4 / 0 / 50.0 | /: 23 / 0 / 16.9 |

Eight inspected key canonical URLs were indexed and Google-selected canonicals matched declared canonicals on Nov 29. Historical English Jabriya inspection had a last crawl Aug 31; Arabic Jabriya was unknown. Do not equate old index data or a stale checked-in generated SEO projection with active routing. The source location inventory validator explicitly excludes retired Jabriya; the locale mapping and permanent Vercel redirects establish the following consolidation:

- Jabriya → Surra (EN /location/surra; AR /ar/computer-repair-surra).
- Rawda → Adailiya (EN /location/adailiya; AR /ar/computer-repair-adailiya).
- Salwa → Salmiya (EN /location/salmiya; AR /ar/computer-repair-salmiya).

Arabic Surra and Adailiya copy already explicitly covers Jabriya and Rawda, and Arabic Salmiya copy covers Salwa. Do not resurrect these three retired standalone locations, change redirects, or create Arabic-only duplicates. Map their search variants to the existing bilingual hubs. The registry now validates all owner routes against the reciprocal locale map and exact Vercel redirect sources during prebuild; the existing graph and SSG parity tests remain authoritative for actual route existence and canonicals.

Next: after core-update stabilization and finalized comparable data, review owner/other-page CTR, rank and search intent by query and device. Preserve current Phase 8.2 titles and routing. Where links already exist, do not add keyword-stuffed duplicates. No production copy changes in this PR. Sources: connected OpenSEO Search Console performance and URL Inspection, GitHub source locale map, location inventory validator, Vercel redirect config and Arabic content.

## Phase 4B: measure contextual authority before editing (2026-11-29)

The existing prerendered link audit counted all main-content links including breadcrumb navigation. Report version 2 separates explicitly marked navigation from non-navigation body links, preserves the required main-link gates, and emits per-owner source routes and unique anchor text for six priority canonical pages. Counts are distinct source URLs, not link equity or proof of ranking causality. Body links may include CTAs or other repeated components; manual interpretation is required. Unmarked breadcrumbs cannot reliably be detected and may be counted as body links. Compare version 2 only with other version 2 reports; the previous contextual-edge counts were all main edges. The report remains build-generated, not committed.

The reviewed Arabic homepage, national repair hub and Hawalli already have distinct national technician, national repair and local repair H1/title intent. Preserve them and existing canonical/locale policy. Google's November 2026 core update completed Nov 24 at 06:03 Pacific (official dashboard: https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc). Wait at least a full week and obtain finalized comparable post-update data before broad SEO copy changes. Do not add artificial anchors or remove valid breadcrumbs to raise a metric. No public page content changed in this step.

## Contextual authority enhancement 1.0 — verified baseline and staged rollout (2026-11-29)

Production certification artifact for run 46286314962, commit 83db053, was downloaded and the full internal-link-audit.json inspected. 224 sitemap pages, 3,937 unique main edges, 3,574 non-navigation body edges, 479 navigation edges, 18 required main edges passed; three non-sitemap placements. Counts overlap across navigation/body categories. Arabic homepage /ar has three body sources: / (descriptive Arabic language link), /ar/author/imran (الرئيسية), /blog/ar/laptop-buying-guide-kuwait-2026 (الرئيسية). Another 85 sources are navigation-only. The Arabic repair hub has 12 body sources, Arabic Hawalli 62, Arabic laptop repair 63, English home 11, English laptop repair 74. Structural counts are not measured PageRank or ranking causality.

Three exact outdated hrefs were identified in the full report and their replacements verified in the built sitemap: Arabic SSD/RAM page → /blog/why-is-my-laptop-so-slow; blog index → /laptop-repair-kuwait; Windows 26H2 news → /guides/bitlocker-recovery-key-after-bios-update. The first two are corrected at their link sources; the third is handled by an exact legacy source URL normalization in the technical-source renderer so it receives the existing canonical guide label. Preserve all redirects, existing public routes, metadata and visual layouts.

Post-stabilization proposal: review a finalized full seven-day window after the waiting period (not before Dec 1), against Nov 3–9. Start with a small cohort of Arabic service-area directory, near-me, Hawalli and national repair hub pages for useful body links to /ar (national technician/brand/service overview), and troubleshooting directory plus selected pickup-area pages for useful links to /ar/computer-repair-kuwait (national repair service selection). Use existing prose and descriptive varied anchors, not a replicated link block or fixed quota. Check the existing 12 source pages for the hub to avoid redundant placements. Do not change existing approved H1/title, remove navigation, or retarget location-specific links. Evaluate each proposed source's actual rendered text and existing anchor report before applying changes. First measure rendered source counts and crawlability; later compare finalized same-query position/CTR and conversion signals. No guarantee of rankings. Do not merge broad content rewrites solely on this baseline.

## Contextual authority pilot 1 — draft, release gated (2026-11-29)

Latest certified baseline: run 46289036736, commit f8948f6; 224 sitemap pages, 3,940 main edges, 3,577 non-navigation body edges and zero non-sitemap placements. Full artifact confirms /ar has three body sources and /ar/computer-repair-kuwait has twelve; none of the seven selected source/destination pairs is already a non-navigation body edge. Prepare a small review-only pilot: near-me, Hawalli and Arabic location directory link to /ar; Arabic problems directory, Surra, Adailiya and Rumaithiya link to the national repair hub. Use natural contextual copy within existing paragraphs, do not create new visual sections or alter SEO titles, prices, schema, canonicals, redirects, booking or service scope. Preserve English and Arabic route parity; Arabic-only link targeting is intentional, not a change in offered services. Expected if successfully rendered: /ar 3→6 and repair hub 12→16 distinct body source pages. Build asserts the seven intended non-navigation body edges. No ranking result guaranteed.

Keep this PR staged until the existing stabilization gate is satisfied (a full week after core-update completion and a finalized comparable seven-day window), then review actual search data and preview before release. No credential integrations or external service dependencies introduced.

## December 6, 2026 — keyword ownership consistency and measurement gate

The approved December 3 national repair/technician experiment is already represented in the machine-readable registry and the live national hub. Keep the branded Arabic homepage, local Hawalli page, proximity page and laptop-specific page distinct. Do not rewrite their titles/H1s or redirect/noindex them simply because several pages appear for the same query. The November 29 observations above predate the experiment; do not relabel their historical intended owner.

For the next comparison, use Search Console Web results filtered to Kuwait, with finalized equal-length windows. For each exact query (فني كمبيوتر, تصليح كمبيوتر, صيانة كمبيوتر, تصليح لابتوب, صيانة لاب توب, فني كمبيوتر حولي, محل تصليح كمبيوتر, تصليح كمبيوتر الكويت), obtain both property-level metrics and the query-filtered Pages table, including clicks, impressions, CTR, average position and device breakdown where available. Record date ranges and verify recrawl of the changed national pages; exclude partial recent data. Compare the intended owner with other observed URLs and with the same query in the earlier window. Multiple result URLs can share a search impression; do not treat page sums as property totals. Investigate sustained owner displacement, position deterioration or poor CTR with meaningful volume; classify low-volume cases as inconclusive. Inspect snippets and commercial relevance before proposing a targeted change. Preserve the December 3 test until there is sufficient evidence to evaluate it. No raw Search Console exports or private reports in Git.
