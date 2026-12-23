---
topics: [official-source-freshness, catalog-authority]
plans: [2026-12-22-document-cms-13-model-editor-fixes-947459950c.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/358'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/358']
---
# Document CMS 13 model editor fixes from 13.8.0

[Issue #358](https://github.com/JFusco/cms-field-vocabulary/issues/358) qualifies five `editorBehavior` claims of the `optimizely-paas.cms13-model` profile (Optimizely CMS 13, .NET model surface) with EPiServer.CMS.Core 13.8.0 bug fixes.

On 2026-12-22, [Release notes - CMS 13](https://docs.optimizely.com/cms-13/release-notes) returned HTTP 200. Under "CMS Core—EPiServer.CMS.Core" > "December 15—13.8.0" (heading `december-151380`) > Bug fixes:

- CMS-57538: Visual Builder drop-down lists now refresh their choices after the property they depend on changes, as the All Properties view already did; `metadata.FindOwnerContent()` in a selection factory returns the new value after a `[ReloadOnChange]` property changes.
- CMS-57716: TinyMCE settings configured with `TinyMceConfiguration.For<T>()` now apply to a block used as an element in a Visual Builder section instead of the default toolbar.
- CMS-58090: Content Manager no longer closes the edit screen when you select Edit on a content reference; the referenced content opens for editing.
- CMS-58371: application-specific images in rich text no longer appear broken when content is edited or previewed.
- CMS-58597: selecting an asset in a picker, such as Optimizely DAM, no longer removes recent changes from the Visual Builder edit form, such as a block just added to a content area.

The release notes do not name model property types; applicability comes from the [built-in property types](https://docs.optimizely.com/cms-13/docs/built-in-property-types) page (the registered `docs.developers.optimizely.com` URL returned HTTP 301 to it). "Common property types" maps HTML to `XHtmlString` with a TinyMCE HTML editor, so CMS-57716 and CMS-58371 apply to `XhtmlString`. "Work with other content" names `ContentArea` and `ContentReference`, so CMS-58597 applies to `ContentArea` and the content-reference part of CMS-58090 to `ContentReference`. "Select predefined values" maps drop-down and checkbox-list choices to String/Int with `SelectOne`, `SelectMany` or `AutoSuggestion`, so CMS-57538 applies to `String` and `Int` only when they list choices from a selection factory that depends on a `[ReloadOnChange]` property. Their default editors (one-row input or text area; number slider) are unchanged. `ContentReference<T>` and `ContentReferenceList` are not qualified with CMS-58090, because the release note names only Edit on a content reference and the issue scopes it to `ContentReference`.

The five locators `CMS Core > December 15—13.8.0 > Bug fixes > <issue>` are registered for `optimizely-paas.cms13-release-notes-index`, and `Select predefined values` is registered for `optimizely-paas.cms13-builtins`. Each affected claim keeps its earlier text and adds the 13.8.0 qualification; its evidence adds the builtins mapping where it was not already cited, plus the release locator. `SelectOne`, `SelectMany`, `AutoSuggestion`, `ReloadOnChange` and `TinyMceConfiguration` remain prose, not native tokens. Tests check the qualified claims, exact evidence and that each fix is cited only on its mapped fields.

All 15 native tokens, value shapes, rendering operations, storage and delivery claims, other profiles (including `optimizely-paas.cms13-admin` and CMS 12) and consumer routing are unchanged. A comparison by canonical field ID shows that only these five `editorBehavior` claims changed, across 321 fields in 22 profiles.

`sources.lock.json` is unchanged. The reviewed fingerprint `d4addda65fad9cc531e6901bff59f441aa471f1b0aaa0be4640b5a9042e1b406` and model-source locks are kept; observation `70a6233f9f388a5ea44311570c7d5ff0cdd07d9e4a2b021406fd629b3ecceacf` remains unaccepted.

Review found that the generated platform page dropped `<T>` from `TinyMceConfiguration.For<T>()`, because GitHub-flavored Markdown parses `<T>` in a table cell as a raw HTML tag. `profileMarkdown` in `scripts/lib/catalog.mjs` now escapes `&` and `<` in prose cells (claims, rendering operations, authorities and evidence) and adds its own `<br>` separators afterward; the native-token code span is unchanged. Regeneration also restores the 16 pre-existing `ContentReference<T> property type` evidence locators on the CMS 13 model page and changes one `<=` in the CMS 13 admin page to `&lt;=`, which renders the same. Catalog data is unchanged.
