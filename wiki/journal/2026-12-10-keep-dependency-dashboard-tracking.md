---
date: 2026-12-10
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/265'
issues:
  [
    'https://github.com/jfusco/cms-field-vocabulary/issues/265',
    'https://github.com/jfusco/cms-field-vocabulary/issues/150',
  ]
---
# Keep the Dependency Dashboard as a tracking issue

## Why

[Issue #265](https://github.com/JFusco/cms-field-vocabulary/issues/265) turns
a team lesson into repository guidance. The Renovate
[Dependency Dashboard](https://github.com/JFusco/cms-field-vocabulary/issues/150)
was picked up as an implementation ticket. It lists several pending-approval
major upgrades but selects none of them, so the job reached implementation
without a concrete upgrade and stopped for a major-version decision. Checking
the work-item type at intake would have exposed the missing scope earlier and
kept the existing approval boundary.

## What changed

The `Dependency merge ownership` section of `AGENTS.md` now states that the
dashboard is a tracking issue and never a delivery target. Dependency work is
delivered from an approved dependency pull request or a separate issue scoped
to one concrete upgrade. That target names the upgrade and its approval, and
no closing reference names the dashboard, so merging the upgrade leaves the
dashboard open. [Maintainer workflow](../topics/maintainer-workflow.md) keeps a
short summary that points to the rule.

This is documentation, not a test or harness check. Selecting a board card
happens in the Office harness before any repository code runs, and no
repository test can see which issue a delivery picked. The rule sits beside the
existing Pin Courier and Dependabot merge-ownership convention in `AGENTS.md`,
which was the only dependency-intake guidance; no other instruction file
covered the dashboard, so nothing needed consolidating. `AGENTS.md` grows from
100 to 105 lines, within the 200-line review guideline.

## Verification

`node scripts/wiki/build-graph.cjs`, `node scripts/wiki/check.cjs`,
`pnpm run verify:ci`, `pnpm run release:preflight`, `pnpm run test:packed` and
`npm pack --dry-run --ignore-scripts` pass. No source, catalog or package
output changed.
