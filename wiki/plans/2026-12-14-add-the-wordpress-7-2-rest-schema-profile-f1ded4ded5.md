---
status: "implemented"
executed: true
evidence: ["sources/profiles/wordpress.core72-rest-schema.json and JFusco/cms-field-vocabulary#299"]
source_tool: "repository"
source: "WordPress 7.2 REST schema profile delivery"
topics: ["catalog-authority", "official-source-freshness"]
digest: "f1ded4ded520e0db0656882a39a8631500a595fabaf0608885cc5c975d7103ce"
---

# Add the WordPress 7.2 REST schema profile

1. Confirm that tag `7.2.0` resolves to `wordpress-develop` commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e`, that its `package.json` reports `7.2.0`, and that `rest_validate_value_from_schema()` allows the same seven types.
2. Register immutable 7.2.0 REST, package-manifest and version-page sources without replacing any 7.1 lock. Add the new profile to the rolling REST handbook and the release-index sources as applicability metadata only.
3. Add `wordpress.core72-rest-schema` with the seven REST schema tokens and Core 7.2.0 evidence. Keep the meta, block attribute and 7.1 REST profiles and consumer routes unchanged.
4. Regenerate the catalog and documentation, then compare canonical field IDs against the baseline.
5. Run release preflight, CI verification, the packed-consumer test, the dry-run pack and the wiki and PR-body checks.
