---
status: "implemented"
executed: true
evidence: ["sources/profiles/optimizely-paas.cms13-model.json, tests/optimizely-paas-cms13.test.mjs and JFusco/cms-field-vocabulary#358"]
source_tool: "repository"
source: "GH-358 delivery plan"
topics: ["official-source-freshness", "catalog-authority"]
digest: "947459950c4429985f4c99b9664b64734e629dcc195377e2634016ff31dcb614"
---

# Document CMS 13 model editor fixes

1. Confirm the EPiServer.CMS.Core December 15—13.8.0 bug fixes CMS-57538, CMS-57716, CMS-58090, CMS-58371 and CMS-58597 in the CMS 13 release notes, and the built-in property types "Common property types", "Select predefined values" and "Work with other content" mappings.
2. Register one release-notes locator per fix and the "Select predefined values" builtins locator, retaining the reviewed source lock.
3. Qualify the CMS 13 model editorBehavior claims for XhtmlString (CMS-57716, CMS-58371), ContentArea (CMS-58597), ContentReference (CMS-58090) and String/Int selection-factory choices with [ReloadOnChange] (CMS-57538), keeping each default editor and existing native token.
4. Regenerate the catalog and platform page, compare fields by canonical ID and add focused mapping and exclusion tests.
5. Record the journal and topic updates and run the wiki and delivery checks.
