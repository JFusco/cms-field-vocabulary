---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/cms-field-vocabulary/issues/298; sources/profiles/wordpress.core72-meta.json; tests/catalog-contract.test.mjs"]
source_tool: "repository"
source: "/Users/joe.fusco/Projects/the-office/.local/projects/cms-field-vocabulary/ticket-work/2d00c0b5-39d4-4665-b8a1-8ef09309d360/.office-scratch/brief-plan-add-wordpress-7-2-metadata-profile.md"
topics: ["catalog-authority", "official-source-freshness"]
digest: "f352340e00910a93e5f2cc348681ed73f2b536b4d7586b340c351a38d5e85979"
---

# Brief plan: add WordPress 7.2 metadata profile

## Context
Issue https://github.com/JFusco/cms-field-vocabulary/issues/298 asks for a separate pinned `wordpress.core72-meta` profile for the six `register_meta` `args.type` values. The existing `wordpress.core71-meta` profile, its 7.1 source locks and every consumer route stay unchanged. Base: origin/main 8de3fef7b5df874f52238c88c6b1a48f9801d5e8.

## Evidence (read 2026-12-14)
- Tag `refs/tags/7.2.0` in WordPress/wordpress-develop resolves to commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e`.
- `src/wp-includes/meta.php` at that commit, `register_meta()` docblock > args > type: "Valid values are 'string', 'boolean', 'integer', 'number', 'array', and 'object'."
- `package.json` at that commit reports version `7.2.0` and `gutenberg.sha` `616b106293ce00eda335743991c001e58e8f3db3`. `src/wp-includes/version.php` there reads `7.2-src`, the source-tree form.
- The stable archive `wordpress-7.2.zip` matches its published SHA-1. Its `wp-includes/version.php` sets `$wp_version = '7.2'`, and its `wp-includes/meta.php` is byte-identical to the pinned commit's file (SHA-256 c6d454af…ffae62).
- The release archive and the version-check API list 7.2, and the WordPress 7.2 documentation page exists. The release-index observation is not accepted or used to rewrite the 7.1 profiles.

## Edits
1. Add `sources/profiles/wordpress.core72-meta.json`, with the same six tokens and claims as 7.1 and evidence pinned to `wordpress.register-meta-core-7.2.0`.
2. Register `wordpress.register-meta-core-7.2.0` (exhaustive, pinned commit, the same discovery region as 7.1), `wordpress.core-7.2.0-gutenberg-manifest` and `wordpress.version-72`, along with their evidence locators.
3. Extend the applicability of the shared `wordpress.register-meta`, `wordpress.core-release-index` and `wordpress.version-check-api` sources only. Their reviewed fingerprints are retained.
4. Run `pnpm sources:review` for the three new source IDs only, then `pnpm run catalog:build`.
5. Add the 7.2 profile to the README table and the contract tests, add a 7.2 pin test, and leave the 7.1 and routing assertions unchanged.
6. Wiki: add a journal entry, update the topics, archive this plan and rebuild the graph.

## Checks
`pnpm run release:preflight`, `pnpm run verify:ci`, `pnpm run test:packed`, `npm pack --dry-run --ignore-scripts`, wiki discover-plans, build-graph and check, and `pnpm run lint:pr`.
