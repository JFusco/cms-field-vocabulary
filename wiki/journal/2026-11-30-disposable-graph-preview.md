---
topics: [maintainer-workflow]
plans: [2026-11-30-document-graphify-previews-in-disposable-clones-dfa1806124.md]
issue: 'https://github.com/JFusco/cms-field-vocabulary/issues/220'
---

# Skip the local Graphify preview in disposable editor clones

The Office project picker reads CMS’s committed graph from the configured upstream branch. The editor can hand back its validated commit before a shared map is rebuilt. CMS already limits its post-checkout and post-commit hooks to the native preview. The [Graphify guide](../../.agents/skills/graphify/SKILL.md) records when the editor can use their opt-out and keep all other hook actions active.

The hosted publisher rebuilt the graph and merged five allowed map files after its checks passed. [CMS map PR #206](https://github.com/JFusco/cms-field-vocabulary/pull/206) · [Publisher run](https://github.com/JFusco/cms-field-vocabulary/actions/runs/46347680169)
