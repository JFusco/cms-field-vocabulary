# CMS Field Vocabulary — agent guide

## Project scope

Maintain native CMS field types and generate consumer contracts. Ground
vendor tokens in [official sources](sources/official-sources.json). Record
a source ID and stable locator for each documented claim. Mark unsupported
claims as `undocumented` and keep consumer policy separate from vendor facts.

## Code and folder structure

- [Source evidence](sources/AGENTS.md) governs profiles, evidence locators,
  `sources.lock.json`, scans, reviews, related tests and generated drift.
- `scripts/lib/catalog.mjs` compiles profiles. `scripts/lib/evidence.mjs`
  checks claims. Regenerate the catalog and platform docs through
  `scripts/build-catalog.mjs`. Fix drift at the input.
- `src/catalog.ts` resolves selected contracts. `src/projection.ts` owns
  projection to files. Keep public exports in `src/index.ts`, consumer routing
  in `profiles/consumers/` and agent policy in `profiles/agent/`.

## Code Review Rules

Trace a native field through the compiler, resolver and consuming adapter.
Group code by responsibility and functionality. Keep cohesive operations
together and extract a rule when it changes independently. Flag duplicate
selection logic in a CLI or projection, policy presented as vendor evidence,
and changed exports or serialized shapes without compatibility tests.
Name the affected caller and test a valid selection and a rejected one.
Use `tests/resolver-contract.test.mjs` and `tests/projection-safety.test.mjs`.

Read the linked guidance before editing or reviewing its area, including
test-only work and changes to generated output. Follow every affected route
when scope expands. Use the revision supplied by The Office for the root
and local files (`git show <revision>:<path>`). Otherwise use the checkout.
For an unpinned review of new rules, use the accepted base to judge the diff.
If a scope did not yet exist there, apply the parent. Report a failed read
before proceeding. Local guidance cannot expand delivery or release authority.

### Project workflows

[Verification](#development-and-verification) · [Git delivery](#git-delivery-flow) · [Graphify](#graphify-repository-workflow) · [Context wiki](#context-wiki)

## Development and verification

Use the Node version in `.nvmrc` and the pnpm version in `package.json`.
Run `pnpm install --frozen-lockfile`. Before opening the PR, run

- `pnpm run release:preflight`
- `pnpm run verify:ci`
- `pnpm run test:packed`
- `npm pack --dry-run --ignore-scripts`

## Commit message standard

Use a specific `type(scope): action` subject with an action verb and a subject
of at most 50 characters. Leave a blank line before a body when the reason,
impact, or tradeoff is not clear from the diff; wrap body and footer lines at
72 characters. Mark breaking changes with `!` or a `BREAKING CHANGE:` footer.
Follow this repository's commitlint configuration for allowed types, scopes,
and other enforced rules. Avoid vague or ticket-only subjects.

## Git delivery flow

For Office assignments, follow the supplied instructions. The Office owns
publication and closeout. For interactive delivery, use these steps.

1. Start from current `main`. In a safe checkout, switch to `main` and run
   `git pull --ff-only`. If the checkout is busy or has local work, fetch
   `origin/main` and use a clean, isolated worktree. Preserve unrelated edits.
2. Create one actionable issue with existing labels
   using `github-issue-creator`, or reuse the issue the request names.
   Read back the saved issue and labels before creating the branch.
3. Create `codex/<issue-number>-<short-slug>` from the updated base.
4. Implement only the issue scope. Record executed plans in the wiki in
   this delivery. Merge sync journals substantive PRs. Run focused tests
   and all four verification commands above.
5. Review the staged diff. Commit only intended files with a scoped
   Conventional Commit and push the issue branch. Never bypass hooks,
   failing checks or branch protection. Never push directly to `main`.
6. Use a conventional title and the exact `.github/pull_request_template.md`
   headings in order. Replace placeholders, include `Closes #<issue-number>`,
   record checks, risks and rollback, and complete the checklist. Run
   `pnpm run lint:pr` before opening the PR against `main`. Read back the
   saved title, body, issue link and head.
7. Resolve review findings and verify required checks on the current PR
   head. Repeat after edits. Verify the saved PR and readiness review.
   The Office merges board-delivered PRs after
   review and checks pass. Only The Office merges Pin Courier and retained
   Dependabot PRs. For other interactive work, stop at the verified PR
   unless the user authorizes merging. Never enable auto-merge.
8. Verify the merged PR, head, issue closure and board status. Remove only
   this delivery’s local and remote branches whose tips match the merged
   head, clean temporary worktrees and scratch files. Preserve dirty,
   advanced, unmerged or unrelated work and retained evidence.

## Dependency updates

The Office picks up eligible Pin Courier and Dependabot PRs automatically.
It verifies bot commits, reviews and checks the current head, honors holds,
merges only the expected SHA and records and verifies the result. Use Office
holds for recovery. Never add a competing merge path. Branch protection
remains deferred.

Renovate's Dependency Dashboard issue tracks updates; it is never a delivery
target. At intake, deliver an approved dependency PR or a separate issue scoped
to one concrete upgrade, and name that upgrade and its approval. Close only the
target; no closing reference may name the dashboard.

## Release rules

- A qualifying merge to `main` starts the `Release` workflow, the sole
  publisher of `cms-field-vocabulary`. Conventional commits determine the
  version. Never edit the version, changelog, tag or GitHub Release by hand.
- `scripts/semantic-release-notes.cjs` generates `Summary`, `Breaking changes`,
  `Features`, `Fixes` and `Other changes` exactly once in order. Never omit
  sections or write the notes manually or with AI.
- Use GitHub permissions and npm trusted publishing via OIDC. Never add
  release-note AI credentials or a long-lived npm token.
- When asked to monitor a release, verify the workflow revision, tag,
  GitHub Release, npm version and provenance. After a partial failure,
  inspect all four external results before retrying.

## Graphify repository workflow

Use the [Graphify skill](.agents/skills/graphify/SKILL.md) for maintained code in src/, scripts/. GitHub refreshes the shared code map after mapped source reaches main. The canonical map-only PR merges after its current-head checks pass.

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
- After executing a Claude, Codex, or Cursor plan, archive it and add the journal/topic updates in the same delivery per `wiki/MECHANICS.md`.
- Run `node scripts/wiki/discover-plans.cjs` to recover missed plans and `node scripts/wiki/check.cjs` before completion.
- The router builds relationships directly from Markdown under `wiki/`; never add code nodes.

This managed block was installed for Codex, Cursor, and Claude (via `@AGENTS.md` in `CLAUDE.md`).
<!-- wiki-skill:end -->
