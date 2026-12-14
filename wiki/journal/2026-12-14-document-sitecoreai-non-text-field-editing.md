---
date: 2026-12-14
topics: [official-source-freshness, catalog-authority]
plans: [2026-12-14-document-sitecoreai-non-text-field-editing-7f4de124a3.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/297'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/297']
---

# Document SitecoreAI non-text field editing

The SitecoreAI Page builder release article dated December 10, 2026 lists this resolved issue: "Single-Line and Multi-Line Text fields rendered as non-text elements, such as SVG icons, now display their stored values correctly in the right-hand editing panel and update the rendered output when edited." The passage names both fields directly. The changelog feed links that field phrase to the simple field types page anchor `#single-line-and-multi-line-text`, so the change applies to exactly those two fields. [Release article](https://doc.sitecore.com/changelog/sitecoreai/10122026/page-builder-improvements-and-resolved-issues) · [SitecoreAI changelog feed](https://doc.sitecore.com/changelog/sitecoreai/rss.xml)

The `editorBehavior` claims for `Single-Line Text` and `Multi-Line Text` in the authoring profile keep their existing input description. They add the Page builder qualification from the December 10, 2026 release and cite both the existing field-types source and the new `sitecore-ai.page-builder-text-non-text-rendering` editor source at `Resolved issues > Single-Line and Multi-Line Text fields rendered as non-text elements`. The qualification covers only editor behavior. It does not classify either field as an HTML or SVG type. Value, storage and delivery shapes stay undocumented, the fields have no rendering operations, and the Content SDK 2 profile is unchanged.

A comparison by canonical ID found the same 296 fields before and after the change. The only differences are the two `editorBehavior` claims and the authoring profile's source list. The generated authoring platform page shows the qualification and both citations in each row. The `sitecore-ai.changelog-index` observation (fragment `0d0d161898eac40b77dd9ee6f36152d3258542eefc3e238a4b36b9508b9d29bb`) is retained. No other feed entry is accepted by this change.

The proposed observation for independent review is listed below. The fingerprint hashes the extracted resolved-issues list fragment.

| Source ID | Inspected locator | Proposed observation fingerprint |
| --- | --- | --- |
| `sitecore-ai.page-builder-text-non-text-rendering` | Resolved issues, Single-Line and Multi-Line Text fields rendered as non-text elements | `a55042241d08f6d8523e50823c87fdbfd24e24ae409e630b24b39aa92aae7249` |
