---
date: 2026-12-10
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/277'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/277']
---
# Keep both sides when regenerating wiki outputs

## Why

[Issue #277](https://github.com/JFusco/cms-field-vocabulary/issues/277) turns
a team lesson into repository guidance. An accepted base update had conflicts
in the generated wiki graph and connection summary. It was repaired by
regenerating both outputs while keeping the documentation Git had merged
automatically. Full verification, release preflight and package checks then
passed on the resulting commit.

The rule from
[Regenerate conflicted wiki outputs](./2026-11-23-regenerate-conflicted-wiki-outputs.md)
already said to regenerate instead of hand-merging. It had three gaps. It
applied only when the generated files were the sole conflict. It said to
resolve Markdown conflicts without saying that both sides' intended changes
must stay. It also required only the wiki check, not the delivery checks on the
integrated commit.

## What changed

The single conflict rule in [Wiki mechanics](../MECHANICS.md) now applies to
any base integration that conflicts in `scripts/wiki/graph/data/graph.json` or
`wiki/connections.md`. It forbids hand-merging either output or taking one
side of it. Both sides' intended Markdown changes must stay, whether Git
merged them or a person combined a conflict. The outputs are regenerated with
`node scripts/wiki/build-graph.cjs` and checked with
`node scripts/wiki/check.cjs`. The diff comparison now also confirms that the
base's Markdown changes remain. The integrated commit is accepted only after
wiki integrity and its applicable delivery checks pass on that exact commit.
[Maintainer workflow](../topics/maintainer-workflow.md) keeps a short summary
that points to the procedure.

This is documentation, not a new test or harness check. `check.cjs` already
runs `build-graph.cjs --check` and parses the graph, so stale, conflicted or
hand-merged outputs already fail. What it cannot tell is whether a person kept
both sides' intended Markdown when combining a conflict. That needs a human to
compare the diffs. `AGENTS.md` is unchanged: its context-wiki block already
routes to `build-graph.cjs` and `check.cjs`, and this is a repair procedure
rather than a navigation convention.

## Verification

`node scripts/wiki/build-graph.cjs`, `node scripts/wiki/check.cjs`,
`pnpm run verify:ci`, `pnpm run release:preflight`, `pnpm run test:packed` and
`npm pack --dry-run --ignore-scripts` pass. No source, catalog or package
output changed.
