---
topics: [catalog-authority, official-source-freshness]
plans: [2026-12-14-brief-plan-add-wordpress-7-2-metadata-profile-f352340e00.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/298'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/298']
---
# Add WordPress 7.2 metadata profile

WordPress 7.2 is the latest stable Core release. The `7.2.0` tag in `WordPress/wordpress-develop` resolves to commit `790d8bafc313b3d151e7bb8f0e87749a56c2038e`. At that commit, `package.json` reports `7.2.0`, and the `register_meta()` docblock lists the same six `args.type` values as 7.1: `string`, `boolean`, `integer`, `number`, `array` and `object`.

The listing on the release index alone does not establish the profile. The stable `wordpress-7.2.zip` matches its published checksum, and its `version.php` sets `$wp_version = '7.2'`. Its `meta.php` is byte-identical to the pinned commit's file. The source tree's own `version.php` reads `7.2-src`, which is the normal development form.

The new `wordpress.core72-meta` profile pins its field evidence to that commit. The pinned `meta.php` docblock is the one new source reviewed into the lock. The Core 7.2.0 Gutenberg revision manifest and the 7.2 release page were already reviewed on `main` with identical fingerprints, so they only gained 7.2 meta applicability. The shared rolling handbook, release archive and version-check sources only gained 7.2 applicability, and their reviewed observations are retained unchanged. The 7.1 profiles, their source locks and every consumer route still point to 7.1.
