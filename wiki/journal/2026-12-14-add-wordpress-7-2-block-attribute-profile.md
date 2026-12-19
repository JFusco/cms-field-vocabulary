---
topics: [catalog-authority, official-source-freshness]
plans: [2026-12-14-add-the-wordpress-7-2-block-attribute-type-profile-c6d84efba7.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/300'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/300']
---
# Add WordPress 7.2 block attribute profile

The WordPress 7.2 release is published in the official release archive. Tag `7.2.0` of `WordPress/wordpress-develop` resolves to commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e`. Its `package.json` reports version `7.2.0` and pins `gutenberg.sha` `616b106293ce00eda335743991c001e58e8f3db3`. At that revision, the bundled block-attributes guide lists `null`, `boolean`, `object`, `array`, `string`, `integer` and `number (same as integer)` under Type validation.

The new `wordpress.core72-block-attributes` profile cites two new immutable sources: `wordpress.core-7.2.0-gutenberg-manifest` and `wordpress.block-attributes-gutenberg-616b106`. `number` keeps its own canonical identity and the integer-equivalent qualification. Only these two sources were reviewed into the lock. The rolling handbook, release archive and version-check API gained profile applicability, but their observation fingerprints were not refreshed. No pending release-index observation was accepted, and the moving 7.2 maintenance branch is not used.

The 7.1 meta, REST schema, block attribute type and block attribute source profiles, their locks, and all consumer routes are unchanged. A canonical-ID comparison of the regenerated catalog shows seven added field IDs and no changed or removed ones.
