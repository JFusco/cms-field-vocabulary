## Commit message standard

Use a specific `type(scope): action` subject with an action verb and a subject
of at most 50 characters. Leave a blank line before a body when the reason,
impact, or tradeoff is not clear from the diff; wrap body and footer lines at
72 characters. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer.
Follow this repository's commitlint configuration for allowed types, scopes,
and other enforced rules. Avoid vague or ticket-only subjects.

## Graphify repository workflow

Use the [Graphify skill](.agents/skills/graphify/SKILL.md) for maintained code in src/, scripts/. GitHub refreshes the shared code map after mapped source reaches main. The canonical map-only PR merges after its current-head checks pass.

## Git delivery flow

For repository changes that include delivery, complete this sequence:

1. Confirm the worktree is safe to switch, then switch to `main` and run
   `git pull --ff-only` so the branch point is the current remote main.
2. Create one actionable GitHub issue with the repository's canonical labels
   using the `github-issue-creator` workflow, and read the saved issue back
   before creating downstream artifacts.
3. Create `codex/<issue-number>-<short-slug>` from that updated `main`.
4. Implement only the issue scope, record an executed plan in the wiki in the
   same delivery (merge sync journals every substantive merged PR), and run
   `pnpm run verify:ci`.
5. Commit with a valid conventional message, then push the issue branch with
   ordinary Git commands.
6. Open a pull request with a conventional title and the canonical
   `.github/pull_request_template.md` body. Keep its level-two headings exactly
   once and in order; replace every placeholder with meaningful content,
   include `Closes #<issue-number>`, record verification and risk/rollback,
   and complete every required checkbox. Run `pnpm run lint:pr` before opening
   the PR and read the saved PR back afterward.
7. The Office harness merges every board-delivered PR once its applicable
   checks pass, its readiness review passes and the saved PR and head are
   verified (Joe, 2026-11-18). Outside the Office, delivery stops at the
   verified PR unless the user authorizes merging; never enable auto-merge.
   Never merge failed content or bypass branch protections. A merged
   qualifying PR starts the release described below.
8. Once a PR merges, by the Office, an agent or Joe, clean up what the
   delivery created: delete the remote branch if GitHub kept it, the local
   branch and any worktree used for it, and remove scratch or temporary files
   the delivery left outside the repository. Delete only when the PR merged
   and the branch tip is the merged head; ask before removing a worktree with
   uncommitted changes. Never delete an unmerged branch.


## Release cycle

This repository publishes the public `cms-field-vocabulary` npm package. A
release begins when a qualifying PR merges to `main`, by the Office under the
delivery flow above or by the user. Nothing in that flow tags, versions, or
publishes by hand.

- `scripts/semantic-release-notes.cjs` generates release notes from conventional
  commits with `Summary`, `Breaking changes`, `Features`, `Fixes`, and
  `Other changes` exactly once and in that order. Never hand-author, AI-generate,
  or conditionally omit this structure.
- Conventional commits determine the semantic version. Do not edit the package
  version, changelog, release tag, or GitHub Release manually.
- Before opening the PR, run `pnpm run release:preflight`,
  `pnpm run verify:ci`, `pnpm run test:packed`, and
  `npm pack --dry-run --ignore-scripts`.
- After a merge, the `Release` workflow is the only publisher.
  It uses GitHub permissions and npm trusted publishing through OIDC; do not add
  release-note AI credentials or a long-lived npm token.
- When asked to monitor a release, verify the workflow revision, Git tag, GitHub
  Release, npm version, and provenance. If a run fails after an external side
  effect, inspect all four surfaces before retrying.

<!-- wiki-skill:start -->
## Context wiki

Use `wiki/` as this repository's durable record of executed plans, decisions, and substantive change history. Never bulk-load `wiki/`.

- For an exact current-code, file, symbol, or command question, inspect the named source or use targeted source `rg`; do not load history.
- For a direct single-topic history or rationale question, start at `wiki/INDEX.md` when it exists and open only the page it routes to.
- Only for a cross-page why, wiring, ownership, or impact question, run `node scripts/wiki/navigate.cjs --intent why --query "<terms>"` before opening wiki pages. Use `wiring` for ownership/dependencies and `impact` for change scope.
- Query with exact slugs, identifiers, symbols, or repository-qualified GitHub references. Never use a bare issue or PR number such as `#123`.
- When both endpoints are known, use exact `--from` and `--to` node IDs.
- Trust the router's deterministic weighted shortest route, which accounts for relationship cost, hubs, and page bytes. Open only its itinerary; never add candidates, neighbors, or adjacent pages.
- Read itinerary pages sequentially, never speculatively in parallel, and stop as soon as the answer is grounded.
- If resolution is ambiguous, rerun with one returned exact ID; never open every candidate.
- Never use `grep`, `find`, or recursive `rg` as initial wiki discovery. After a router miss, run at most one root-scoped exact search: `rg -n --fixed-strings "<exact term>" wiki/`. If it fails, inspect one known source path or ask one focused question; never widen the search.
- Never read generated graph JSON directly.
- After executing a Claude, Codex, or Cursor plan, archive it and add the journal/topic updates in the same delivery per `wiki/MECHANICS.md`.
- Run `node scripts/wiki/discover-plans.cjs` to recover missed plans, `node scripts/wiki/build-graph.cjs` after wiki edits, and `node scripts/wiki/check.cjs` before completion.
- The Sigma.js graph indexes only Markdown under `wiki/`; never add code nodes.

This managed block was installed for Codex, Cursor, and Claude (via `@AGENTS.md` in `CLAUDE.md`).
<!-- wiki-skill:end -->

## Dependency merge ownership

The Office is the sole dependency-merge owner for Pin Courier and retained
Dependabot PRs. Joe or a maintainer places a Dependabot PR card in Ready for the
existing board pickup path; do not add Dependabot to automatic adoption. Office
retains verified bot-commit qualification, current-head review/checks, holds,
expected-SHA merging, durable effects and read-back. Use Office holds during
recovery; never add another automatic merge path. Branch protection is deferred.

Renovate's Dependency Dashboard issue tracks updates; it is never a delivery
target. At intake, deliver an approved dependency PR or a separate issue scoped
to one concrete upgrade, and name that upgrade and its approval. Close only the
target; no closing reference may name the dashboard.
