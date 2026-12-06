---
date: 2026-12-05
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/261'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/261']
---
# Remove the minimatch override

## Why

Dependabot alert 26 (GHSA-3924-r96c-gp9w, low) flags `minimatch` 11.0.9: a
`__proto__` key bypasses cache-key weighting in the shared matcher cache. The
affected range is `>=11.0.6 <=11.0.9`; 11.0.10 fixes it. The
`pnpm-workspace.yaml` override pinned `minimatch` to exactly 11.0.9, so
Dependabot could not raise it.

## What changed

- The override existed only because eslint required `minimatch` 10. The locked
  `eslint@10.15.0` and `@eslint/config-array@0.23.6` both require `^11.0.5`,
  which meets the removal condition in
  [Override minimatch for the eslint advisory](./2026-11-19-override-minimatch-for-eslint-advisory.md).
  `pnpm-workspace.yaml` no longer overrides `minimatch`.
- `pnpm-lock.yaml` drops the `overrides` block and resolves `minimatch` 11.0.10.
  No other package changes.

## Verification

`pnpm why minimatch` reports only 11.0.10, through eslint and
`@eslint/config-array`. `pnpm run lint`, `pnpm run verify:ci`,
`pnpm run release:preflight`, `pnpm run test:packed` and
`npm pack --dry-run --ignore-scripts` pass.
