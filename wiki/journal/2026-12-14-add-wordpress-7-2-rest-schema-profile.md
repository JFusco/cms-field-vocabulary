---
topics: [catalog-authority, official-source-freshness]
plans: [2026-12-14-add-the-wordpress-7-2-rest-schema-profile-f1ded4ded5.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/299'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/299']
---
# Add WordPress 7.2 REST schema profile

The [WordPress release archive](https://wordpress.org/download/releases/) lists 7.2, released December 8, 2026, as the latest release. Tag `7.2.0` in `wordpress-develop` resolves to commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e`, and that commit's `package.json` reports version `7.2.0`. In `src/wp-includes/rest-api.php`, `rest_validate_value_from_schema()` allows the same seven schema types as Core 7.1: `array`, `object`, `string`, `number`, `integer`, `boolean` and `null`.

The new `wordpress.core72-rest-schema` profile pins that file, the package manifest and the WordPress 7.2 version page as new reviewed sources. All of its field claims cite the Core 7.2.0 source. The Core 7.1 locks, the 7.1 REST, meta and block attribute profiles, and every consumer route stay unchanged. REST schema types also stay separate from metadata registration and block attributes.

The rolling REST handbook and both release-index sources now also list the 7.2 profile. Only that applicability metadata changed. Their reviewed fingerprints and identities were kept, so the release-index observation is still unaccepted pending maintainer review.
