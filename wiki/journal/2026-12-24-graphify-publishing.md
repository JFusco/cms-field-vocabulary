---
topics: [maintainer-workflow]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/366'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/366']
---

# Keep shared Graphify publishing in GitHub

Background rebuilds can leave generated files dirty after Git returns.
The checked refresh workflow already publishes the shared map and HTML.
Preserve validation hooks and the graph merge driver. Use an isolated
checkout for previews and verify source directly when the map lags edits.

Run `node --test tests/graphify-policy.test.mjs` to check local hook files and setup
guidance. The [maintenance guide](../topics/maintainer-workflow.md) links to setup.
[Delivery issue](https://github.com/JFusco/cms-field-vocabulary/issues/366)
