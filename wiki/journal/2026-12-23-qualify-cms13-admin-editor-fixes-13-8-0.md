---
topics: [official-source-freshness]
plans: [2026-12-23-qualify-cms-13-admin-editor-claims-with-13-8-0-fixes-5376eb5439.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/357'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/357']
---
# Qualify CMS 13 admin editor claims with 13.8.0 fixes

[Issue #357](https://github.com/JFusco/cms-field-vocabulary/issues/357) qualifies four editor claims of the `optimizely-paas.cms13-admin` profile (product Optimizely CMS 13, admin authoring surface) with EPiServer.CMS.Core 13.8.0 bug fixes.

On 2026-12-23, [Release notes - CMS 13](https://docs.optimizely.com/cms-13/release-notes) listed these items under "CMS Core—EPiServer.CMS.Core" > "December 15—13.8.0" > Bug fixes:

- CMS-57538: Visual Builder drop-down lists refresh their choices after the property they depend on changes, as the All Properties view already did. The [Choice property](https://docs.developers.optimizely.com/content-management-system/v13.0.0-CMS/docs/choice-property) guide's `Drop-down list` Choice Type maps this to the `Drop-down list` label. `Select List (multiple selection)` is not named and is unchanged.
- CMS-57716 and CMS-58371: TinyMCE settings from `TinyMceConfiguration.For<T>()` apply to a block used as an element in a Visual Builder section, and application-specific images in rich text display during editing and preview. The [Text property](https://docs.developers.optimizely.com/content-management-system/v13.0.0-CMS/docs/text-property) guide's `XHTML string (>255)` Text Type, with its TinyMCE Toolbar options, maps both to that label.
- CMS-58090: selecting Edit on a content reference opens the referenced content in Content Manager instead of closing the edit screen. This maps to the [Content property](https://docs.developers.optimizely.com/content-management-system/v13.0.0-CMS/docs/content-property) guide's `Content Reference` type. The shared-block outline case is not a field claim.
- CMS-58597: selecting an asset in a Visual Builder picker, such as Optimizely DAM, no longer removes recent saved changes from the edit form. The release note's example is a block just added to a content area, so only the `Content Area` label is qualified. `Content Area Item` is unchanged.

Only those four `editorBehavior` values and citations change, and each value qualifies the fix from 13.8.0 onward. The release notes describe Visual Builder and Content Manager behavior generally, so applying them to individual admin labels depends on the field mappings above. No live CMS behavior test was performed. The five locators `CMS Core > December 15—13.8.0 > Bug fixes > <bug ID>` are registered. The 13.7.0 XHTML media and 13.7.1 Content Reference qualifications, native labels, value, storage and delivery shapes, rendering operations, routing, field count, the `optimizely-paas.cms13-model` profile and all other profiles are unchanged.

`sources.lock.json` keeps the reviewed fingerprint `d4addda65fad9cc531e6901bff59f441aa471f1b0aaa0be4640b5a9042e1b406`. Observation `70a6233f9f388a5ea44311570c7d5ff0cdd07d9e4a2b021406fd629b3ecceacf` is not accepted, and any refresh needs separate observation-specific acceptance.

Review found that the generated platform row emitted a raw `TinyMceConfiguration.For<T>()`. Markdown parses `<T>` as inline HTML and hides it. `profileMarkdown` in `scripts/lib/catalog.mjs` now HTML-escapes `&` and `<` in claim, rendering, authority and evidence cell text. Generated `<br>` joiners and the native-token code span stay literal. The regenerated `optimizely-paas.cms13-admin` page shows the full API name. The `optimizely-paas.cms13-model` page also now shows 16 existing `ContentReference<T>` evidence locators that were previously hidden. Catalog data is unchanged, and `tests/platform-docs.test.mjs` decodes the escaped cells and covers a generic-type fixture.
