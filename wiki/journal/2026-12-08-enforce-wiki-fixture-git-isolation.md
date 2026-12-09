---
topics: [maintainer-workflow]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/266'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/266']
---

# Enforce Git isolation for the wiki generator fixture

Git hooks can export the calling checkout's Git directory, so a working directory alone does not isolate a subprocess. The [remote-free identity fixture](./2026-11-30-remote-free-wiki-identity.md) already runs the wiki generator with the same isolated environment as its own Git commands.

A regression now sets an outer `GIT_DIR` and `GIT_WORK_TREE` that point to another repository with a conflicting origin. It requires generated references to use the fixture repository's committed identity. If the generator inherits the test process environment, the regression fails. New wiki generator regressions that create a temporary repository should use the same fixture.

A regression test fits better than more prose because it enforces the rule wherever the fixture is reused. [CMS issue 266](https://github.com/JFusco/cms-field-vocabulary/issues/266) · [Original fixture isolation](https://github.com/JFusco/cms-field-vocabulary/pull/223)
