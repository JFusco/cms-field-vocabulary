# Maintainer workflow

## Commit messages

Use a specific scoped Conventional Commit subject with an action verb and a
subject of at most 50 characters. Add a body when the reason, impact, or tradeoff
is not clear from the diff. Wrap body and footer lines at 72 characters and use
`!` or `BREAKING CHANGE:` for a breaking change. The repository's commitlint
configuration remains the enforcement source; history is not rewritten.

The subject limit changed from 100 to 50 characters to match the other seven
repositories. Conventional Commit release semantics are unchanged.

Dependabot pull requests (`dependabot/` head refs) skip the PR body, title, and
commit-message lint steps, because Dependabot writes those itself and grouped
update subjects exceed the limit. See
[Exempt Dependabot pull requests from commitlint](../journal/2026-11-02-exempt-dependabot-prs-from-commitlint.md).

## Delivery and merging

The Office harness merges every board-delivered pull request once its applicable
checks pass, its readiness review passes and the saved pull request and head are
verified. Delivery outside the Office stops at the verified pull request unless
the user authorizes merging. After a merge the delivery cleans up its remote
branch, local branch, worktree and any scratch files it left outside the
repository. See
[State the Office's merge authority and cleanup](../journal/2026-11-18-office-merges-board-delivered-prs.md).

## Generated wiki conflicts

A base-update conflict in the generated wiki graph and connection summary is
repaired by keeping both sides' intended Markdown changes, regenerating both
outputs from the merged Markdown, and comparing the result with the
pre-repair candidate. Wiki integrity and the applicable delivery checks must
pass on the integrated commit. [Wiki mechanics](../MECHANICS.md) holds the
procedure. See
[Regenerate conflicted wiki outputs](../journal/2026-11-23-regenerate-conflicted-wiki-outputs.md)
and
[Keep both sides when regenerating wiki outputs](../journal/2026-12-10-keep-both-sides-regenerating-wiki-outputs.md).

## Dependency overrides

pnpm 11 and later read overrides from `pnpm-workspace.yaml`. The workspace
overrides `glob` to `^14.0.6` because `sigstore` 4.1.1 still reaches
`cacache` 20, which requires the vulnerable `glob` 13, and `sigstore` 5 needs
Node `^24.15.0`. The override covers both GHSA-c6wh-w8c3-cv3g and
GHSA-qxr8-q827-836c. See
[Override glob for the cacache advisory](../journal/2026-12-15-override-glob-for-cacache-advisory.md)
and
[Cover the glob braceExpandMax advisory](../journal/2026-12-16-override-glob-for-cacache-advisory.md).
It also scopes two overrides to the `sigstore` 4 tree: `cacache@20>glob` moves
to `glob` 14 and `@tufjs/models@4>minimatch` moves to `minimatch` 11, so no
`minimatch` in the GHSA-c859-jr93-m5j4 range remains. Scoping avoids running
`glob` 13 on `minimatch` 11. See
[Override sigstore's minimatch parents](../journal/2026-12-15-override-sigstore-minimatch-parents.md).
A `minimatch` override once forced version 11 while
eslint 10.14.0 required the vulnerable version 10. See
[Override minimatch for the eslint advisory](../journal/2026-11-19-override-minimatch-for-eslint-advisory.md).
eslint 10.15.0 and `@eslint/config-array` 0.23.6 require `^11.0.5`, so the
override was removed and `minimatch` resolves 11.0.10. See
[Remove the minimatch override](../journal/2026-12-05-remove-minimatch-override.md).

Each override's journal entry records the condition for removing it. When a
dependency alert involves a package an override already controls, check that
condition before choosing a fix. Compare it with every parent that requires the
package in `pnpm-lock.yaml`. If all of them now accept a fixed version, remove
the override rather than adding a pin or upgrading unrelated parents. Accept the
fix when `pnpm why <package>` shows no affected version, the lockfile diff holds
only the intended dependency changes, and the release checks in `AGENTS.md`
pass. See
[Recheck override removal conditions](../journal/2026-12-09-recheck-override-removal-conditions.md).

## Dependency Dashboard intake

Renovate's Dependency Dashboard issue is a tracking issue, not a delivery
target. Dependency work starts from an approved dependency pull request or a
separate issue scoped to one concrete upgrade. The target names that upgrade
and its approval, and its closing reference never names the dashboard.
`AGENTS.md` holds the rule. See
[Keep the Dependency Dashboard as a tracking issue](../journal/2026-12-10-keep-dependency-dashboard-tracking.md).

## Code map

The code map covers maintained source and scripts. Keep the manifest, caches,
machine paths and query memory local. Leave `graphify-out/memory/` empty.

The context wiki is the authority for rationale and change history, and its
graph indexes Markdown only. Graphify's code map does not add wiki graph nodes
or install agent tool hooks.

Tracked by [cms-field-vocabulary issue 86](https://github.com/JFusco/cms-field-vocabulary/issues/86).

Graphify 0.9.105 maps maintained code. GitHub checks for changed inputs after merges and publishes updated artifacts through a map-only pull request after Quality, Commit message lint and Wiki integrity pass on the generated head. [Graphify delivery](../journal/2026-11-29-project-code-graph.md)

The map refresh verifies the recorded source revision after rebuilding. [Freshness check](../journal/2026-11-29-verified-graphify-source.md)

In a remote-free clone, the wiki graph uses the committed CMS package repository URL for shorthand GitHub references. [Repository identity decision](../journal/2026-11-30-remote-free-wiki-identity.md) Wiki generator regressions run the generator with the fixture's isolated Git environment, and a test with an outer `GIT_DIR` enforces it. [Fixture Git isolation](../journal/2026-12-08-enforce-wiki-fixture-git-isolation.md)

## Out-of-scope profile checks

When a change leaves another profile untouched, check that with the diff against the current base. Permanent negative assertions are reserved for documented vocabulary constraints, so a claim later accepted on main is not rejected. See
[Check out-of-scope profiles against the base diff](../journal/2026-11-30-scope-out-of-scope-profile-checks.md).

When a release note qualifies only some fields in a profile, focused tests pair the qualified claims and their mappings with same-profile exclusions, and the evidence contract test rejects a qualification or release citation that is not paired. [Partial release-note qualifications](../journal/2026-12-08-pair-partial-release-qualification-checks.md)

Run the full release-policy file from a checkout named `cms-field-vocabulary` to exercise the five release-note headings. The replay case uses tracked executables and keeps its receipts in a private temporary home. [Release dispatch fixtures](../journal/2026-12-01-release-dispatch-fixtures.md)

The notification child uses a private home and explicit Git configuration so it can read the local revision under isolation. [Notification fixture Git settings](../journal/2026-12-01-isolate-notification-fixture-git.md)

Development and CI use the Corepack pin in package.json for pnpm 12.26.0. [Toolchain upgrade](../journal/2026-12-03-pnpm-12.md)

PR Quality and Release both verify the packaged fixture offline with the repository Corepack pin. [Offline packed consumer](../journal/2026-12-03-offline-packed-consumer.md)

## Coordinating npm publication

The [release workflow](../../.github/workflows/release.yml) uses trusted publishing for `cms-field-vocabulary` from main. Its `npm-main-writers` queue also covers wiki and Graphify merges. The queue is bounded, so check canceled runs and confirm that a later successful run covers each eligible commit. Push and manual publication both require the current main revision.

Read the `npm-release-v1` record in the job log. For a missing record, partial publication or uncovered revision, the maintainer checks the run and rereads main, the version tag, GitHub Release, npm metadata, tarball and provenance within 15 minutes. Confirm the tag and npm commit agree and that the signed run covers the intended changes. Leave publication paused if evidence conflicts. Do not force a push, move a tag or request a speculative version. If publication succeeded and the Renovate dispatch failed, verify delivery before recovering only the missed notification.

To roll back, pause automatic merges, let in-flight operations settle and reconcile their effects before reverting the coordination change. Keep published releases intact. See the [implementation record](../journal/2026-12-14-coordinate-npm-releases.md).

When main advances before publication, a stale job may return `waiting` only after identifying one pending Release for the new commit and rereading its identity. The job relinquishes its queue slot immediately. Follow the recorded run within 15 minutes and verify the package or analyzer decision. A cancellation or missing successor reopens the original release obligation. See the [queue handoff record](../journal/2026-12-14-verify-queued-release.md).

npm can expose a package before its signed attestation reaches every registry reader. During post-publication verification, an HTTP 404 for that exact attestation now triggers bounded reads. Checks pause for 5, 10 and 20 seconds and then at most 30 seconds until the ten-minute deadline. Other errors keep their existing handling. A timeout records the observed commit, version and missing URL. Verify the original signature and digest before any notification recovery. Never republish to recover a missing proof. See the [implementation record](../journal/2026-12-14-wait-for-npm-provenance.md).

Node accepts whole milliseconds for the request timeout. A shortened fetch can time out with less than one millisecond left on the verification clock. Treat that response as a terminal wait, keep the pending attestation evidence and avoid a fresh verification pass. Ordinary request timeouts continue through the original error path. See the [implementation record](../journal/2026-12-15-handle-fractional-npm-timeouts.md).

- 2026-12-21 — Use repository access for discovery, spread the scheduled sweeps and verify the outcome of a failed merge without repeating it. [Journal](../journal/2026-12-21-wiki-merge-recovery.md)

## Shared code map

GitHub publishes the six shared Graphify files through a checked pull request.
Keep local previews isolated so ordinary Git operations leave the map clean.
See the [Graphify skill](../../.agents/skills/graphify/SKILL.md) and the
[publishing decision](../journal/2026-12-24-graphify-publishing.md).

## Trace field decisions to native evidence

The [root guide](../../AGENTS.md) maps compilation, resolution and projection. The [source guide](../../sources/AGENTS.md) covers authored vendor claims and lock review. A scan cannot approve its own evidence. Keep cohesive operations together and separate independently changing behavior.

[Decision and verification](../journal/2027-01-01-instruction-boundaries.md)
