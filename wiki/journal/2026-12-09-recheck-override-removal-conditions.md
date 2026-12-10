---
date: 2026-12-09
topics: [maintainer-workflow]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/270'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/270']
---
# Recheck override removal conditions

## Why

[Issue #270](https://github.com/JFusco/cms-field-vocabulary/issues/270) turns
a team lesson from
[Remove the minimatch override](./2026-12-05-remove-minimatch-override.md) into
repository guidance. The workspace override kept a vulnerable `minimatch`
version after both locked parents already accepted the newer major. Its
recorded removal condition from
[Override minimatch for the eslint advisory](./2026-11-19-override-minimatch-for-eslint-advisory.md)
pointed to a smaller repair: remove the override instead of adding another pin
or upgrading unrelated parents.

## What changed

The dependency-overrides section of
[Maintainer workflow](../topics/maintainer-workflow.md) now covers alerts on a
package that an override controls. Before choosing a fix, compare the override's
recorded removal condition with every parent that requires the package in
`pnpm-lock.yaml`. Remove the override when all of those parents accept a fixed
version. Accept the fix only when `pnpm why <package>` shows no affected
version, the lockfile diff holds only the intended dependency changes, and the
required checks pass.

The guidance is documentation, not a test or harness check. The workspace has no
overrides now, and judging whether a removal condition is met means reading
each locked parent's semver range against an advisory's affected range. No
repository script can derive that reliably. The rule lives once, in the topic
that already owns override history. `AGENTS.md` is unchanged because the rule is
a maintenance procedure rather than a navigation convention.

## Verification

`node scripts/wiki/build-graph.cjs`, `node scripts/wiki/check.cjs` and
`pnpm run verify:ci` pass. No source, catalog, lockfile or package output
changed.
