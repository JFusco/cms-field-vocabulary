---
topics: [maintainer-workflow]
plans: [2026-11-29-record-the-verified-graphify-source-revision-167e57d57b.md]
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/203']
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/203'
---

# Record the verified Graphify revision

When mapped inputs change without changing graph topology, Graphify can retain its previous source stamp. After a successful incremental update, the refresh checks that stamp. It runs native code-only extraction and clustering if the stamp still refers to the older commit. The next freshness check can then skip a map-only merge.

[Delivery issue](https://github.com/JFusco/cms-field-vocabulary/issues/203)
