# KCROC Kuwait keyword ownership — Phase 8.2

Baseline: GSC Kuwait web results, Oct 21–Nov 17, 2026. Property impressions 8,229, clicks 238, CTR 2.89%; Arabic query فني كمبيوتر 862 impressions and 2 clicks. Page/query dimensions do not sum to property totals.

## Primary routing (current; December 3 approved experiment supersedes older November instructions)
- / — national English computer repair and brand trust.
- /computer-repair-kuwait — repair-service selection, PC/laptop/MacBook repair hub.
- /ar — Arabic branded KCROC homepage and business trust.
- /ar/computer-repair-kuwait — national Arabic repair and technician intent: تصليح كمبيوتر، صيانة كمبيوتر، فني كمبيوتر.
- /ar/computer-repair-hawalli — local Hawalli intent, walk-in lab and pickup.
- /ar/near-me — proximity/pickup intent (never imply on-site repair).
- /laptop-repair-kuwait and /ar/laptop-repair-kuwait — laptop repair intent.
- Screen and battery canonical service pages retain their distinct intents and qualified labor-only prices.
- Brand pages: independent repair, no authorization claims. Location pages: Hawalli is the only physical lab.

Use natural anchors in the user's language; do not redirect/noindex healthy alternate pages purely because a query appears for multiple URLs. Track exact query-page pairs and CTR with equal date windows after recrawl. No ranking or conversion promises. Keep all canonical URLs, reciprocal hreflang, prices, UI and strict image uniqueness unchanged.

The GSC-indexed malformed /& path declared / as canonical but Google selected /&. Add an exact permanent redirect to /; confirm production HTTP behavior separately. Do not create a sitemap entry. No broad catch-all redirects.

## November 2026 core-update stabilization (2026-11-24)

Google announced a global, all-language core update on November 10: https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc . Follow https://developers.google.com/search/docs/appearance/core-updates : confirm completion, allow at least one full week afterward, then compare a finalized seven-day window with a pre-rollout week (November 3–9). Search Console dates are Pacific Time. Do not treat an estimated completion date as an announcement.

### Recovery baseline (GSC, Web, November 6–12 vs November 15–21, 2026)

| Metric | Before | After |
|---|---:|---:|
| Worldwide property impressions (country totals) | 13,571 | 11,013 |
| Worldwide clicks | 149 | 150 |
| Kuwait impressions | 2,147 | 1,903 |
| Kuwait clicks | 58 | 48 |
| Kuwait position | 6.1 | 6.3 |
| Arabic Hawalli page, Kuwait impressions | 272 | 159 |
| Arabic Hawalli page, Kuwait position | 8.8 | 8.8 |
| English homepage, Kuwait impressions | 345 | 339 |
| English homepage, Kuwait position | 5.0 | 4.1 |

Non-Kuwait markets account for 2,314 of the 2,558 net lost impressions (90.5%). Global visibility is not a substitute for Kuwait repair demand. Do not infer revenue loss without conversion measurements. Query/page rows can overlap and omit anonymized queries; do not sum them into property totals.

The exact Arabic query فني كمبيوتر moved from 288 to 215 Kuwait property impressions while position improved from 4.3 to 3.7. Its English homepage query-page impressions remained 159 to 158, Arabic Hawalli 164 to 74, Arabic national hub 11 to 21. Multiple ranking URLs alone do not prove harmful cannibalization. Preserve the primary routing above, including the existing /ar technician-intent owner and /ar/computer-repair-kuwait repair-intent owner; do not retarget them solely to chase this short window.

Google URL Inspection on November 24 found all ten tested key URLs indexed, crawl allowed and Google-selected canonicals matching declared canonicals. The historical malformed /& record still selects /& and was last crawled August 18, before the existing exact redirect. Keep the existing redirect and verify a production 301/308 plus eventual Google recrawl separately. Do not add another redirect.

### Change-control policy during rollout

- Preserve current approved commercial titles, H1s, canonical routes, reciprocal hreflang, pricing, conversion controls, visual design and service exclusions. Do not undo recent approved improvements simply because daily impressions fluctuate.
- Allow independently verified technical fixes, accessibility, broken assets or links, factual corrections and truthful service descriptions. Use narrowly scoped PRs, existing build/SSG checks and production verification; avoid unrelated page rewrites.
- Audit the affected informational guides individually after stabilization, retaining established URLs and verifying technical facts against primary sources. Do not migrate them as an emergency response.
- Monitor finalized daily Kuwait clicks/impressions/CTR/position and rolling seven-day averages; compare exact query-page pairs for the two Arabic national pages, Hawalli twins and laptop repair twins. Track the English homepage separately.
- As diagnostic triggers (not Google thresholds): investigate a sustained 20%+ seven-day Kuwait click/impression decline, a material same-query position loss with adequate impressions, any failed URL inspection, or a verified conversion regression. Small samples require caution. Do not auto-edit content based on a trigger.
- Following official completion plus one full week, review against November 3–9, separately segment Kuwait commercial pages and international editorial URLs, check Google-selected canonicals and record recommended corrective changes before implementation. No ranking or recovery guarantee.

Sources: GSC via the KCROC OpenSEO project, finalized Web data for the stated windows; URL Inspection (November 24); GitHub PRs #268, #271, #273, #286 and #329. The rollout overlaps the decline but does not prove its cause.

The November 24 baseline and freeze above are retained for historical context. The December 3 experiment below supersedes its Arabic technician/homepage ownership wording only; the current Primary routing section and the master registry describe the intended owners.

## December 3, 2026 — approved Arabic commercial recovery experiment

This owner-approved change supersedes the November stabilization freeze only for the Arabic homepage and national hub. Kuwait web data (Aug 30–Nov 30): national hub 337 impressions, 0 clicks, average position 12.2; last 28 days 75 impressions, 0 clicks, position 17.0. Exact technician query: English homepage 1,274 impressions at 2.3, Hawalli Arabic 652 at 7.5, national Arabic hub 131 at 12.4, Arabic homepage 14 at 11.3. Multiple URLs do not prove harmful cannibalization; consolidation is a monitored experiment, not a ranking guarantee. Preserve English and Hawalli titles and location/proximity ownership; no redirects or noindex. Compare Kuwait-only finalized query/page data after recrawl, with equal windows and conversion evidence. Roll back the title/owner changes if sustained performance worsens.

## December 3, 2026 — Kuwait City local commercial refinement

Keep /location/kuwait-city and /ar/computer-repair-kuwait-city as distinct geographic owners for Kuwait City repair and collection, including Sharq, Qibla, Mirqab, Dasman, Safat and Bneid Al-Gar. Proposed aliases are hypotheses, not verified demand. Kuwait GSC finalized Web baseline Aug 30–Nov 30: EN 142 impressions, 0 clicks, position 30.0; mobile 62 impressions, position 5.7; desktop 80 impressions, position 48.8. Latest 28 days: 34 impressions, 0 clicks, position 21.1. AR twin: 46 impressions, 0 clicks, position 5.7 (three months). Do not retarget generic national or near-me owners. Preserve the single Hawalli physical workshop and geographic pickup service area. Compare finalized Kuwait query/page/device metrics after recrawl; do not infer harmful cannibalization solely from shared queries. No ranking or CTR guarantee.
