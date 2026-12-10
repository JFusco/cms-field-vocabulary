---
topics: [release-operations]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/267'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/267']
---
# Inspect squash messages for inherited release markers

[Issue #267](https://github.com/JFusco/cms-field-vocabulary/issues/267) adds a team lesson from [PR #192](https://github.com/JFusco/cms-field-vocabulary/pull/192) to the release runbook. One of that pull request's source commits, `d3ae220f`, had `[skip release]` in its subject. The repository's squash setting (`squash_merge_commit_message: COMMIT_MESSAGES`) copies every source commit message into the default squash body, and `scripts/release-commits.cjs` drops any commit whose complete message contains the marker. A default squash would have kept the marker even after the pull-request title and description were corrected, and the shipped documentation change would not have been released. The landed commit `0ff7ef17` did not include the marker.

`OPERATING.md` now has a rule next to the existing marker policy. Before approving a squash merge that changes shipped package content, inspect the final squash subject and body for the marker. After merging, read back the landed commit message to confirm the marker is absent.

The rule is documented, not tested or enforced by a repository check. The squash message is written when the merge happens, outside this repository: by the Office merge path or by GitHub. No repository check can see that message before the merge, and after the merge the release has already been decided. Branch-commit markers can be legitimate: wiki reconciliation and dependency maintenance use them on purpose. A preflight rule that rejected them would block valid work. `tests/release-policy.test.mjs` already shows that a marker in a squash body suppresses the release ("marker in body" and "squash maintenance"). AGENTS.md does not change because the rule is part of the release runbook, not a navigation convention.
