---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/cms-field-vocabulary/issues/296; sources/profiles/sitecore-ai.authoring.current.json; tests/sitecore-ai-date-timezone.test.mjs"]
source_tool: "repository"
source: "/Users/joe.fusco/Projects/the-office/.local/projects/cms-field-vocabulary/ticket-work/bebf91d5-3571-4bad-91b0-06aff70ee7b1/.office-scratch/brief-plan-sitecoreai-date-timezone.md"
topics: ["official-source-freshness"]
digest: "90a3edd14022f517fb5c2cb3bcfc21d447ef19df6675290029385daf63b24515"
---

# Brief plan — qualify SitecoreAI Date and Datetime timezone behavior

## Context
Issue JFusco/cms-field-vocabulary#296. On origin/main 8de3fef7b5df874f52238c88c6b1a48f9801d5e8 the SitecoreAI authoring profile described Date and Datetime only as date or date-time inputs and left storageShape unspecified. The official simple field types page (`sitecore-ai.simple-field-types`, section "Date and Datetime", re-read 2026-12-14) states that values are stored in UTC and displayed in the server timezone, consistent with Content Editor, and that Page builder tooltips and an expandable Details accordion show the local, server and UTC times and indicate when the server timezone differs from UTC.

## Changes
- `sources/evidence-locators.json`: register `sitecore-ai.simple-field-types` → `Simple field types > Date and Datetime`.
- `sources/profiles/sitecore-ai.authoring.current.json`, Date and Datetime only: append the server-timezone display and Page builder tooltip/Details accordion behavior to editorBehavior (keeping the field-types citation and adding the new locator), and set storageShape to "Stored in UTC." with the new locator.
- Regenerate the catalog, profile projection and platform page; add `tests/sitecore-ai-date-timezone.test.mjs`.

## Boundaries
No serialized date format, no introduction date or version, no change to Sitecore XP 10.4, Headless 22 or Content SDK 2 profiles, no source-lock refresh (reviewed fragment 56caef3a… retained; proposed observation 5fb01367… not accepted). Release impact: nonbreaking minor enrichment.

## Checks
Catalog comparison by canonical field ID; `pnpm run release:preflight`, `pnpm run verify:ci`, `pnpm run test:packed`, `npm pack --dry-run --ignore-scripts`; wiki discover-plans, build-graph and check; `pnpm run lint:pr`.
