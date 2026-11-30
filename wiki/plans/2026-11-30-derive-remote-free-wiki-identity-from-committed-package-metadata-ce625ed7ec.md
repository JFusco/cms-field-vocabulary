---
status: "implemented"
executed: true
evidence: ["scripts/wiki/lib/wiki-graph.cjs", "tests/wiki-graph-identity.test.mjs"]
source_tool: "codex"
source: "https://github.com/JFusco/cms-field-vocabulary/issues/222"
topics: ["maintainer-workflow"]
digest: "ce625ed7ecc91570249eceb87d6f59e84471741838a272575bc34a1996707246"
---

# Derive remote-free wiki identity from committed package metadata

Keep existing origin-based behavior when a remote is configured. In the graph collector only, read the committed root package repository URL for a clone without remotes. Compare both generated files across checkout types, verify reference handling, and run the CMS gates.
