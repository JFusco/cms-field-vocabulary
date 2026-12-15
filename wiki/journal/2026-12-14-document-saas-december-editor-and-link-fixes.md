---
topics: [official-source-freshness]
plans: [2026-12-14-brief-plan-295-saas-december-9-editor-list-indexing-and-link-fragment-cl-ad604344ca.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/295'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/295']
---
# Document SaaS December editor and link fixes

[Issue #295](https://github.com/JFusco/cms-field-vocabulary/issues/295) adds three December 9 qualifications to four claims of the `optimizely-saas.cms-api-v1` profile (product Optimizely CMS SaaS, version CMS SaaS API v1, management surface).

On 2026-12-14, [Release notes - CMS SaaS](https://docs.optimizely.com/cms-saas/release-notes) returned HTTP 200. Under the `december-9` heading (CMS version 2026.11.19.1714):

- "Edit plain text in a multi-line text field" says that setting Editor to Text area on String and Long string text properties gives editors a multi-line text field.
- Bug fix CMS-53303 makes the Indexing Type setting (renamed from Property Indexing Type) available for list properties in Settings > Content Types.
- Bug fix CMS-58884 says the CMS REST API v1 no longer drops URL fragments from internal `cms://content/CONTENT_KEY` links in URL and rich-text properties on create or update. A merge patch that changes a different property also no longer removes a stored fragment.

The release note links to the SaaS [Text property](https://docs.optimizely.com/cms-saas/docs/text-property) page (Updated 09 Dec 2026). That page shows the Min Length, Max Length and Regular Expression settings only for Long string and String. [Content types](https://docs.optimizely.com/cms-saas/docs/content-types-saas) limits `minLength` and `pattern` to `string`, defines `array` as a list of values, and lists `indexingType` as a property field. On that basis, String and Long string map to `string`, list properties map to `array`, and URL and rich-text properties map to `url` and `richText`. This mapping is an inference that the release note does not state. The Text property page is research evidence, not a registered source.

The locators `December 9 > Edit plain text in a multi-line text field`, `December 9 > Bug fixes > CMS-53303` and `December 9 > Bug fixes > CMS-58884` are now registered for `optimizely-saas.release-notes-index`. Only these claims change: `string.editorBehavior`, `array.editorBehavior`, `url.storageShape` and `richText.storageShape`. `link` is not named by the fix and keeps its claims.

The ticket asks for the fragment qualification in the generated platform documentation as well as the catalog. Platform pages had no column for `storageShape`, so the generator now renders a Storage shape column between Editor behavior and Rendering implication on every platform page. `tests/platform-docs.test.mjs` now treats `storageShape` as a rendered claim; only `deliveryShape` stays catalog-only. The focused SaaS test checks the generated `string`, `array`, `url` and `richText` rows, and that `link` stays unqualified. The catalog JSON is unchanged; only the generated pages gain the column.

No CMS 13 Text Type tokens or editor serialization are imported. The other claims stay unchanged: the 14 native tokens, the value shapes, the rendering operations, the SDK 2/3/3.1 profiles and consumer routing. `sources.lock.json` keeps reviewed fragment `913b3fd6f0da1956e4b97ebec1434decb10b57744dbf8bda89e0091a62ed02b1`, and observation `78c78b36b4d435f664a91cbccef457816dacba9dfbda5b1dbcde66f230d402dd` remains a proposal for maintainer acceptance.
