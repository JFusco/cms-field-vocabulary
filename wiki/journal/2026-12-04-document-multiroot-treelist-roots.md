---
date: 2026-12-04
topics: [official-source-freshness, catalog-authority]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/245'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/245']
---

# Document SitecoreAI Multiroot Treelist root filtering

The SitecoreAI base image 1.13.3 release article (December 2, 2026) lists a resolved issue for Multiroot Treelist: a field with pipe-separated (`|`) query or path sources now shows only the matching items as root nodes in Content Editor, not the whole content tree. The authoring profile previously listed `Multiroot Treelist` as a token only. It is now a structured record with an `editorBehavior` claim limited to base image 1.13.3 onward. The claim cites the new `sitecore-ai.multiroot-treelist-root-filtering` editor source at `Resolved issues > Multiroot Treelist root nodes`. [Release article](https://doc.sitecore.com/changelog/sitecoreai/02122026/sitecoreai-base-image-release-1.13.3) · [SitecoreAI changelog feed](https://doc.sitecore.com/changelog/sitecoreai/rss.xml)

The native token, canonical ID, 38-field count, and undocumented value, storage, and delivery shapes are unchanged. The release source also appears in the field's `nativeType` evidence, as the Droplist release source does. The Content SDK 2 profile, consumer routing, and all other profiles are unchanged. The feed lists the article with a trailing encoded newline (`%0a`). The registration uses the URL without it, and both forms served the same passage on 2026-12-04. The existing `sitecore-ai.changelog-index` observation from the December 3 route review already includes this item, so it was not refreshed.

Generated platform pages now include an `Editor behavior` column that renders each field's `editorBehavior` claim with escaped table cells. Before this change, documented editor claims such as Droplist case-insensitive matching appeared in the catalog but not on the platform page. The column changes every platform page's layout but no catalog fact.

The proposed observation for independent review is listed below. The fingerprint hashes the extracted resolved-issues list fragment.

| Source ID | Inspected locator | Proposed observation fingerprint |
| --- | --- | --- |
| `sitecore-ai.multiroot-treelist-root-filtering` | Resolved issues, Multiroot Treelist root nodes | `747d13ad7989496df5e9b06fa1944a33f1273a4cfaf8cde345743ee8a45a2577` |
