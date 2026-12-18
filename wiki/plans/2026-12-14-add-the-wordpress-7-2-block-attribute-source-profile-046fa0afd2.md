---
status: "implemented"
executed: true
evidence: ["sources/profiles/wordpress.core72-block-attribute-source.json and JFusco/cms-field-vocabulary#301"]
source_tool: "repository"
source: "WordPress 7.2 block-attribute source delivery"
topics: ["official-source-freshness", "catalog-authority"]
digest: "046fa0afd2f74713a3adc57e8acde90bab8e92c42d6a26d778ac2353f1be72c6"
---

# Add the WordPress 7.2 block-attribute source profile

1. Confirm WordPress 7.2 on the official release index and pin the Core 7.2.0 tag manifest that records the bundled Gutenberg revision 616b106.
2. Register the pinned Gutenberg 616b106 block-attributes guide as an exhaustive source for the five documented `source` values, with independent token discovery limited to the value-source list.
3. Add `wordpress.core72-block-attribute-source` with the same field facts as 7.1, recording omitted `source` as comment-delimiter storage and `meta` as deprecated, without promoting internal parser cases.
4. Review only the two new sources and the release index whose applicability changed; keep every 7.1 lock entry and consumer routing unchanged.
5. Regenerate the catalog and platform pages, extend the catalog contract tests and run the repository release gates.
