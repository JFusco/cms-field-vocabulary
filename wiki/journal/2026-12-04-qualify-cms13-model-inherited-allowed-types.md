---
topics: [official-source-freshness]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/247'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/247']
---
# Qualify CMS 13 model AllowedTypes inherited-type checks

[Issue #247](https://github.com/JFusco/cms-field-vocabulary/issues/247) qualifies the `editorBehavior` claims of the `optimizely-paas.cms13-model` profile (Optimizely CMS 13, .NET model surface) for the four properties governed by `AllowedTypes`, using the EPiServer.CMS.Core 13.7.1 bug fix CMS-58664.

On 2026-12-04, [Release notes - CMS 13](https://docs.optimizely.com/cms-13/release-notes) returned HTTP 200. Under "CMS Core—EPiServer.CMS.Core" > "December 1—13.7.1" (heading `december-11371`) > Bug fixes, CMS-58664 says content pickers, saving and drag and drop no longer reject content whose type inherits from a concrete allowed content type, and that content of an inherited type referenced by a restricted property fails validation the next time it is saved. The release note does not name property types. Applicability comes from two official mappings: the [property attributes](https://docs.optimizely.com/cms-13/docs/property-attributes) "Available attributes" list says `AllowedTypes` only works with `ContentArea`, `ContentReference` and `ContentReferenceList`, and the [built-in property types](https://docs.optimizely.com/cms-13/docs/built-in-property-types) "ContentReference<T> property type" section shows `ContentReference<T>` with an optional `[AllowedTypes]` attribute. Both registered `docs.developers.optimizely.com` URLs returned HTTP 301 to these allowed `docs.optimizely.com` pages.

The locator `CMS Core > December 1—13.7.1 > Bug fixes > CMS-58664` is now registered for `optimizely-paas.cms13-release-notes-index`. Each affected `editorBehavior` keeps its earlier sentence and adds the 13.7.1 qualification, including the next-save validation of restricted inherited references. Its evidence adds the exact mapping (`Available attributes` for the three attribute-listed types, `ContentReference<T> property type` for the generic reference) and the release locator. `LinkItem` and `LinkItemCollection` are excluded because the built-in table says they do not support `AllowedTypesAttribute`; `Url` is excluded because the attributes list does not include it. Tests check both the qualified claims and these exclusions.

All 15 native tokens, value shapes, rendering operations (including their `AllowedTypes` constraint keys), storage and delivery claims, other profiles and consumer routing are unchanged. A comparison by canonical field ID shows only the four `editorBehavior` claims changed. The admin-profile counterpart is tracked separately in [issue #246](https://github.com/JFusco/cms-field-vocabulary/issues/246); if it registers the same locator, whichever change merges second must reconcile the shared registry entry and regenerate shared outputs.

`sources.lock.json` is unchanged. The live observation `5fb454471f7e65df5a555d55722e1dc4a47e20277f073b7c59008e39798f299b` remains a proposal, not accepted evidence.
