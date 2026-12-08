---
date: 2026-12-08
topics: [catalog-authority]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/269'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/269']
---

# Assert catalog claims in generated platform rows

## Why

When the Multiroot Treelist root-filtering claim was added, the platform page had no `Editor behavior` column. Documented editor claims were in the catalog but not on the page. `catalog:check` still passed, because the committed pages matched the renderer and the renderer left the claim out. See [Document SitecoreAI Multiroot Treelist root filtering](./2026-12-04-document-multiroot-treelist-roots.md). The only regression assertion covered that one field.

## What changed

- Added test enforcement, because the gap is a mechanical renderer property and a test catches it on every profile change. `tests/platform-docs.test.mjs` parses each committed `docs/platforms/<profile>.md` table and compares every row with the compiled catalog. Each `What it holds`, `Typical use` and `Editor behavior` cell must equal the claim's full text, including any version qualification, or `Undocumented`. Each row must have exactly the header's cell count, so a `|` in a cell must be escaped. Every claim's evidence must appear in the `Evidence` cell.
- The test fails when a compiled claim kind has no column and is not listed as catalog-only. Today only `storageShape` and `deliveryShape` are catalog-only, so a new claim kind needs an explicit decision. A fixture profile covers pipes and newlines in the token, claim and evidence locator.
- `CONTRIBUTING.md` explains that catalog parity does not show that a page exposes a claim. It names the test and asks authors to check a new claim's version-qualified text in the generated row. `AGENTS.md` is unchanged.

## Verification

Two mutations were each run alone, followed by a rebuild of the docs. One rendered every `Editor behavior` cell as `Undocumented`. The other removed pipe escaping. Both passed `catalog:check` and failed the new test. `pnpm run verify:ci` passes.
