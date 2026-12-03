---
topics: [maintainer-workflow]
plans: [2026-11-30-derive-remote-free-wiki-identity-from-committed-package-metadata-ce625ed7ec.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/222'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/222']
---

# Resolve local wiki references in a remote-free clone

The Office editor carries a CMS commit in a private clone without Git remotes. Local issue and PR references previously lost their repository there, so the authored freshness check rejected the same wiki content that passed in a maintainer checkout.

The graph collector now reads the GitHub repository URL from the root package manifest at HEAD when there are no remotes. A configured checkout keeps its existing origin behavior, including forks. If the committed manifest supplies no usable identity, explicit GitHub links still resolve. This identity is used only to build the local wiki graph.

On the original CMS base, the corrected collector matched the tracked wiki graph and connections byte for byte in a checkout without remotes. [CMS issue 222](https://github.com/JFusco/cms-field-vocabulary/issues/222) · [Harness fixture evidence](https://github.com/JFusco/the-office/pull/772#issuecomment-7289993343)
