---
date: 2026-12-15
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/337'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/337']
---
# Override sigstore's minimatch parents

## Why

Dependabot alert 28 (GHSA-c859-jr93-m5j4, medium) flags `minimatch` 10.2.6:
`minimatch.escape()` output can match more or less than the literal input. The
affected range is `>=7.4.0 <=11.0.7`; 11.0.8 fixes it, and no 10.x release
does. The dev dependency `sigstore` 4.1.1 reaches 10.2.6 by two paths:

- `@tufjs/models` 4.1.0 (exactly pinned by `tuf-js` 4.1.0) requires
  `minimatch` `^10`.
- `cacache` 20.0.4 requires `glob` `^13.0.0`, and `glob` 13.0.7 requires
  `minimatch` `^10.2.2`.

`sigstore` 5, `@tufjs/models` 5 and `cacache` 21 require Node `^24.15.0`, but
`package.json` and every workflow use Node 24.14.0, so upgrading the parents is
not available.

## What changed

`pnpm-workspace.yaml` adds two scoped overrides instead of a global
`minimatch` pin:

- `cacache@20>glob: ^14.0.8`. `glob` 14 requires `minimatch` `^11.0.8`. A
  global `minimatch` override would leave `glob` 13 on `minimatch` 11, which
  replaced the `RegExp` entries in `Minimatch#set` that `glob` 13 tests with
  `instanceof RegExp`. `cacache` calls only the `glob()` function, which
  `glob` 14 keeps.
- `@tufjs/models@4>minimatch: ^11.0.8`. `@tufjs/models` calls only
  `minimatch(target, pattern)` for delegated-role path matching, which
  `minimatch` 11 keeps.

Ranges rather than exact versions let later patch fixes resolve, unlike the
exact pin in
[Remove the minimatch override](./2026-12-05-remove-minimatch-override.md).
`pnpm-lock.yaml` replaces `glob` 13.0.7 with 14.0.9 and `path-scurry` 2.0.2
with 3.0.3, and drops `minimatch` 10.2.6. All `minimatch` users resolve 11.0.10.

Remove both overrides once the locked `sigstore` tree requires `glob` and
`minimatch` versions at or above 11.0.8 — in practice, when the repository can
move to `sigstore` 5 on a Node version its engines accept.

## Verification

`pnpm why minimatch` reports only 11.0.10. A smoke run of `cacache` `put`,
`verify` and `rm.all` on `glob` 14, and of `@tufjs/models` delegated-path
matching on `minimatch` 11, behaves as before. `pnpm run verify:ci`,
`pnpm run release:preflight`, `pnpm run test:packed` and
`npm pack --dry-run --ignore-scripts` pass.
