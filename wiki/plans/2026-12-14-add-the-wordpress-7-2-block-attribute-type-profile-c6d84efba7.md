---
status: "implemented"
executed: true
evidence: ["sources/profiles/wordpress.core72-block-attributes.json and JFusco/cms-field-vocabulary#300"]
source_tool: "repository"
source: "Office implementation plan"
topics: ["catalog-authority", "official-source-freshness"]
digest: "c6d84efba7eab3d1826ca82ea9f7579fb7c0df02ef179beaa0c0df400035f4a1"
---

# Add the WordPress 7.2 block attribute type profile

1. Confirm the released Core 7.2.0 tag commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e` and its `package.json` `gutenberg.sha` `616b106293ce00eda335743991c001e58e8f3db3`.
2. Register the immutable Core 7.2.0 manifest and the bundled Gutenberg block-attributes guide, with the guide's attribute-type list as an exhaustive discovery region.
3. Add `wordpress.core72-block-attributes` with the seven documented type tokens, keeping `number` as a separate native identity with the documented integer-equivalent qualification.
4. Review only the two new sources into the lock; the rolling handbook and release indexes gain profile applicability without accepting a new observation.
5. Regenerate the catalog and documentation, add focused tests, and confirm that the 7.1 profiles, attribute sources and consumer routing are unchanged.
