---
date: 2026-11-30
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/218'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/218']
---
# Check out-of-scope profiles against the base diff

## Why

The branch that qualified the CMS 13 admin XHTML editor claim (cms-field-vocabulary PR 196) originally asserted that the CMS 13 model `XhtmlString` editor claim did not mention `13.7.0`. Cms-field-vocabulary PR 198 then legitimately added that qualification to the model profile on main, so the stale assertion failed after a base update. Removing it while keeping both focused claim tests fixed the integration failure. Independent review and validation then passed.

## What changed

- `CONTRIBUTING.md` now says to check that a change leaves other profiles untouched using the diff against the current base, not a permanent negative assertion. Negative assertions stay for documented vocabulary constraints such as excluded or obsolete tokens, case-sensitive spellings and separate surfaces. Focused tests for the changed profile still enforce its evidence, version qualifications and value shape.
- The rule is documentation, not a new test or harness check. No mechanical check can tell a documented constraint from a claim that was only missing when a branch was created, and the existing negative assertions in `tests/catalog-contract.test.mjs` and `tests/optimizely-paas-cms13.test.mjs` encode documented constraints. The stale assertion had already been removed from PR 196, so no test file changes here.

## Verification

Documentation only. `node scripts/wiki/build-graph.cjs`, `node scripts/wiki/check.cjs`, `pnpm run verify:ci`, `pnpm run test:packed` and `npm pack --dry-run --ignore-scripts` pass.
