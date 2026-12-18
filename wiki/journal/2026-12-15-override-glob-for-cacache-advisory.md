---
date: 2026-12-15
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/336'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/336']
---
# Override glob for the cacache advisory

## Why

Dependabot alert 29 (GHSA-c6wh-w8c3-cv3g, medium) flags `glob` 13.0.7: an
absolute `ignore` pattern is silently bypassed when the `root` or `cwd` path
contains braces. The affected range is `<=14.0.5`; 14.0.6 is the first fixed
version. `glob` arrives only through the `sigstore@4.1.1` devDependency, via
`make-fetch-happen@15.0.6` and `cacache@20.0.4`, which requires `glob@^13.0.0`.
Dependabot found no installable fixed version, so it opened no pull request.

Upgrading the parent would mean `sigstore` 5, whose dependency chain reaches
`cacache` 21 (`glob@^14.0.3`). `sigstore` 5 requires Node `^24.15.0`, which is
above the repository's `>=24.14.0` engine and the pinned Node 24.14.0 runtime.
An override is the smaller change.

## What changed

- `pnpm-workspace.yaml` overrides `glob` to `^14.0.6`, staying on the major
  that `cacache` 21 itself accepts.
- `pnpm-lock.yaml` resolves `glob` 14.0.9, `path-scurry` 3.0.3 and the existing
  `minimatch` 11.0.10. No `glob` at or below 14.0.5 remains.

## Verification

`cacache` calls only the named `glob` export from CommonJS, which glob 14 still
provides. `pnpm why glob` reports only 14.0.9. `pnpm run verify:ci`,
`pnpm run release:preflight`, `pnpm run test:packed` and
`npm pack --dry-run --ignore-scripts` pass.

## Removal

Remove the override once the `sigstore` devDependency resolves `cacache` 21 or
later, or any parent that accepts `glob` 14.0.6 or later.
