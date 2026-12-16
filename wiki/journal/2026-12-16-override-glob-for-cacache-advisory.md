---
date: 2026-12-16
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/338'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/338']
---
# Cover the glob braceExpandMax advisory

## Why

Dependabot alert 27 (GHSA-qxr8-q827-836c, medium) flags `glob` 13.0.7:
`ignore` patterns skip the `braceExpandMax` limit that `pattern` gets. The
affected range is `>=13.0.5 <=14.0.5` and the fix ships in 14.0.6. `glob`
arrives only through `cacache@20.0.4`, under `make-fetch-happen@15.0.6`, which
the `sigstore@4.1.1` dev dependency pulls in. Every `cacache` 20 release and
`cacache` 21.0.0 require `glob` `^13.0.0`, and every `sigstore` 4 release keeps
`make-fetch-happen` 15 and `cacache` 20. Only a `sigstore` major upgrade would
move the parent, so Dependabot found no installable fix.

## What changed

- `pnpm-workspace.yaml` overrides `glob` to `^14.0.6`. The caret keeps later
  14.x fixes and stops a lockfile refresh from taking an untested major.
- `pnpm-lock.yaml` resolves `glob` 14.0.9, which brings `path-scurry` 3.0.3 and
  reuses `minimatch` 11.0.10. No `glob` in the affected range remains.

## Integration with main

The same `glob` `^14.0.6` override and lockfile resolution reached `main`
first for alert 29 (GHSA-c6wh-w8c3-cv3g). See
[Override glob for the cacache advisory](2026-12-15-override-glob-for-cacache-advisory.md).
After merging `main`, this change keeps that override and its lockfile and
adds GHSA-qxr8-q827-836c to the override comment, so one entry covers both
alerts.

## Verification

`cacache` calls only the top-level `glob(pattern, options)` promise API from
`lib/util/glob.js`, in `verify` and `rm.all`, without `ignore`. None of the
glob 14 breaking changes touch that API. A smoke test of `cacache.verify` and
`cacache.rm.all` against glob 14.0.9 passed. `pnpm why glob` reports only
14.0.9. `pnpm run verify:ci`, `pnpm run release:preflight`,
`pnpm run test:packed` and `npm pack --dry-run --ignore-scripts` pass.

## Removal

Remove the override once every `cacache` in `pnpm-lock.yaml` requires `glob`
14.0.6 or later, for example after a `sigstore` upgrade brings a `cacache`
release that depends on `glob` `^14.0.3` with 14.0.6 or later resolved.
