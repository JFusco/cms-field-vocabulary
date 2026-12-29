---
aliases: [npm release, semantic release, trusted publishing, repository workflows]
---
# Release operations

The repository publishes the public unscoped `cms-field-vocabulary` package through the same governed release shape used by the reference UI vocabulary packages.

## Current state

- Node 26.15.1 is pinned in `.nvmrc` and every workflow, and pnpm in `package.json`; the lockfile and pnpm build allowlist are committed.
- Offline hooks run commitlint, staged linting, catalog validation, generated-output checks, wiki lifecycle work, full verification, and packed-consumer tests.
- GitHub workflows cover commit and PR-body linting, quality, release, wiki integrity/sync, issue-state sync, and vendor-document freshness.
- Privileged release-workflow actions are pinned to reviewed full SHAs on their existing release lines. Other official JavaScript actions run on their native Node 24 majors (`checkout@v7`, `setup-node@v7`, `cache@v6`, `upload-artifact@v7`, and `github-script@v9`); no runtime-forcing compatibility flag remains.
- Semantic Release on `main` derives versions from Conventional Commits, updates the changelog and package metadata, publishes npm provenance, tags `v${version}`, and creates the GitHub Release.
- npm trusts the `JFusco/cms-field-vocabulary` `release.yml` workflow through OIDC; publication requires no repository release secret.
- After a published release, `release.yml` sends a `package-released` dispatch to the shared Renovate runner as the Pin Courier GitHub App, using the `RENOVATE_APP_CLIENT_ID` and `RENOVATE_APP_PRIVATE_KEY` secrets ([issue #126](https://github.com/JFusco/cms-field-vocabulary/issues/126)). It first waits, for up to about ten minutes, until the npm registry serves the new version ([issue #128](https://github.com/JFusco/cms-field-vocabulary/issues/128)) and its tarball ([issue #130](https://github.com/JFusco/cms-field-vocabulary/issues/130)).
- Repository dependency maintenance opts into `JFusco/renovate-config:maintenance` through `renovate.json` ([issue #131](https://github.com/JFusco/cms-field-vocabulary/issues/131)). Pin Courier covers npm and GitHub Actions on Mondays in America/New_York, grouping minor/patch updates separately for each manager while keeping majors separate and Renovate automerge disabled. The full-day window accommodates the central runner's six-hour cadence. Dependabot YAML now exists to stamp `[skip release]` security-maintenance metadata, with weekly schedules and a zero routine-version PR limit. Hosted security-update settings are controlled separately.
- Pin Courier's PR-body and commit-metadata exemption requires the installed App login and numeric ID, Bot type, a same-repository `renovate/` branch, and the `main` target. Quality, package and wiki checks still run. The Office separately verifies bot commits and requires the configured pickup lane before adopting an update PR.
- Dependabot is the alert-driven security producer, with detection and security updates enabled during the gated rollout. Renovate vulnerability and OSV production are disabled in the shared preset.
- Packed ESM and CommonJS fixtures exercise the actual tarball and the closed consumer CLI contract before publication.

## Decisions

- 2026-12-28 — Run development, Quality and Release on Node 26 LTS while the published `engines.node` floor stays `>=24.14.0` ([issue #387](https://github.com/JFusco/cms-field-vocabulary/issues/387)). The queued semantic-release majors require Node `>=26.13`, but they are development dependencies and do not narrow consumer support, so Quality repeats the packed-consumer check on the floor. Quality and Release install with strict engines because pnpm otherwise only warns, which let the changelog v8 update pass on an unsupported runtime. Node 25 and later do not bundle Corepack, so workflows install a pinned version. `tests/changelog-plugin.test.mjs` runs the configured changelog plugin through semantic-release in a disposable repository and stops before any commit, tag or publication.

- 2026-12-09 — Before squash-merging a pull request that changes shipped package content, inspect the final squash subject and body for an inherited `[skip release]` marker and confirm its absence in the landed commit ([issue #267](https://github.com/JFusco/cms-field-vocabulary/issues/267), [journal](../journal/2026-12-09-inspect-squash-message-release-marker.md)).

- 2026-11-18 — A release begins when a qualifying pull request merges, by the Office under the delivery flow or by the user; agent delivery through the Office no longer stops before merge ([issue #177](https://github.com/JFusco/cms-field-vocabulary/issues/177), [journal](../journal/2026-11-18-office-merges-board-delivered-prs.md)).

- 2026-11-08 — Align current security-producer guidance with the activated Dependabot settings and disabled Renovate security production ([issue #151](https://github.com/JFusco/cms-field-vocabulary/issues/151), [journal](../journal/2026-11-08-align-security-producer-guidance.md)).

- 2026-11-08 — Suppress marked commits in the analyzer and notes, retain substantive release controls, and report notification delivery separately from publication ([journal](../journal/2026-11-08-release-maintenance-policy.md)).

- 2026-09-28 — Exclude standard Git merge subjects before release-note classification and bind PR-body regression coverage to the checked-in canonical template ([issue #84](https://github.com/JFusco/cms-field-vocabulary/issues/84)).
- 2026-09-28 — Standardized issue-first delivery, standalone Commitlint, deterministic PR-body validation, and the `BOT_TOKEN` secret name while stopping agent delivery before merge ([issue #75](https://github.com/JFusco/cms-field-vocabulary/issues/75)).
- The first stable release is `1.0.0`.
- npm publication uses trusted publishing/OIDC only.
- Official actions should be upgraded to a release that natively declares the repository's pinned Node runtime rather than forced onto it with a compatibility environment flag.
- Release automation never runs untrusted pull-request code with publication credentials.
- Conventional Commit type and scope validation remains strict, while subjects may use up to 100 characters beneath the existing 120-character header cap so generated grouped dependency updates can pass the same gate as maintainer commits.
- Wiki reconciliation manages its review pull requests through GitHub's REST pull-request endpoints so the repository-scoped `BOT_TOKEN` does not require unrelated organization-read access.
- Wiki maintenance runs weekly with batch recovery, and portable wiki checks install no application dependencies. Repository-wide frontmatter validation rejects duplicate fields and malformed bracket lists before automation rewrites authored history.
- The explicit `[skip release]` commit marker is reserved for verified non-package follow-ups, including the post-publication wiki evidence commit, so that recording `1.0.0` does not trigger `1.0.1`.
- Automated wiki reconciliation includes `[skip release]` in both its branch commit and review pull-request title, covering merge, rebase, and squash strategies without suppressing releases for the substantive source pull request.
- Catalog freshness remains independent and read-only as described in [official-source freshness](./official-source-freshness.md).
- Draft and wiki-only changes keep stable checks through lightweight validation; ready code changes and `main` code updates retain the complete verifier.
- The Pin Courier metadata exemption refuses draft pull requests, re-evaluates on `ready_for_review`, and its test pins each lint step's exact condition and the guard ordering ([issue #135](https://github.com/JFusco/cms-field-vocabulary/issues/135), [journal](../journal/2026-11-05-refuse-draft-pin-courier.md)).
- The published `engines.node` range stays `>=24.14.0`, matching the documented consumer floor; a test in the ordinary Quality gate fails any dependency or maintenance pull request that narrows it ([issue #165](https://github.com/JFusco/cms-field-vocabulary/issues/165), [journal](../journal/2026-11-11-pin-node-engine-consumer-range.md)).

## Notification recovery

After confirmed publication, the workflow reports package/version, published
revision, registry readiness (`ready`, `timeout`, or `error`), and notification
accepted/failed. Best-effort notification continues after registry delay or error.
Optional JSON metadata records publisher, package, version, revision and
release_url. Token/dispatch failure is partial delivery; publication is preserved.
Reconcile npm, the release revision, tag and GitHub Release before any publisher
rerun. With authorized dispatch credentials, replay notification only:

```sh
gh api --method POST repos/JFusco/renovate-config/dispatches -f event_type=package-released
```

That command invokes only the runner, never semantic-release. Scheduled scans
remain fallback. Maintenance markers filter analyzer/notes input; they do not
exempt commits from the existing breaking-body preflight policy.
