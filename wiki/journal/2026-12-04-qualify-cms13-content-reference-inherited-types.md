---
topics: [official-source-freshness]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/246'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/246']
---
# Qualify CMS 13 Content Reference inherited-type checks

[Issue #246](https://github.com/JFusco/cms-field-vocabulary/issues/246) qualifies the `Content Reference` editor claim of the `optimizely-paas.cms13-admin` profile (product Optimizely CMS 13, admin authoring surface) with the EPiServer.CMS.Core 13.7.1 inherited allowed-type fix.

On 2026-12-04, [Release notes - CMS 13](https://docs.optimizely.com/cms-13/release-notes) listed under "CMS Core—EPiServer.CMS.Core" > "December 1—13.7.1" > Bug fixes the item CMS-58664: content pickers, saving, and drag and drop no longer reject content whose type inherits from a concrete allowed content type (for example, a page type inheriting from an allowed `ArticlePage`). The same item says content of an inherited type referenced by a restricted property fails validation the next time it is saved. The [Content property](https://docs.optimizely.com/cms-13/docs/content-property) guide lists Allowed Content Types and Restricted Content Types under "Configure Content property" alongside the Content Reference type. The release note uses generic content-property wording, so applying it to this admin label relies on that mapping; no live CMS behavior test was performed.

The locators `CMS Core > December 1—13.7.1 > Bug fixes > CMS-58664`, `Configure Content property > Allowed Content Types` and `Configure Content property > Restricted Content Types` are registered for these citations. Only the `Content Reference` `editorBehavior` value and its citations change. The text states the rule from 13.7.1 onward. It keeps the typed Reference Type filtering, global contracts and the restriction outcome, and does not describe the fix as unrestricted subtype acceptance. The Graph `deliveryShape`, element availability, native label, value shape, rendering operation, field count, the `optimizely-paas.cms13-model` profile and all other profiles are unchanged. The other 13.7.1 bug fixes are not Content Reference type-check claims and are not imported.

`sources.lock.json` is unchanged. The live release-index fingerprint `5fb454471f7e65df5a555d55722e1dc4a47e20277f073b7c59008e39798f299b` that includes the December 1 entry remains a proposal; any refresh is separate reviewed work coordinated across both CMS 13 findings.
