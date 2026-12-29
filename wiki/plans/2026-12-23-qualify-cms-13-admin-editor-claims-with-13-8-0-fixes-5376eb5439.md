---
status: "implemented"
executed: true
evidence: ["sources/profiles/optimizely-paas.cms13-admin.json", "tests/optimizely-paas-cms13.test.mjs"]
source_tool: "repository"
source: "/Users/joe.fusco/Projects/the-office/.local/projects/cms-field-vocabulary/ticket-work/d831952a-de83-47cb-9abe-d1a565f4b480/.office-scratch/qualify-cms13-admin-editor-fixes-13-8-0.md"
topics: ["official-source-freshness"]
digest: "5376eb543927e157cba23b1a9dac2531afa0cd3315cae27a58137d771ac6ec0f"
---

# Qualify CMS 13 admin editor claims with 13.8.0 fixes

Issue #357 asks to add the EPiServer.CMS.Core 13.8.0 (December 15) editor bug fixes to the CMS 13 admin profile.

1. Read the official CMS 13 release notes under "CMS Core—EPiServer.CMS.Core" > "December 15—13.8.0" > Bug fixes and capture CMS-57538, CMS-57716, CMS-58090, CMS-58371 and CMS-58597.
2. Map each fix to an admin label through the registered Choice, Text and Content property guides: Drop-down list (CMS-57538), XHTML string (>255) (CMS-57716, CMS-58371), Content Reference (CMS-58090) and Content Area (CMS-58597).
3. Append 13.8.0 qualifications to those four `editorBehavior` claims, keep the 13.7.0 and 13.7.1 text and citations, register the five release locators and leave native labels, shapes, routing and every other field unchanged.
4. Extend the CMS 13 tests for the new citations and exclusions, regenerate the catalog and platform docs and compare the catalog by canonical field ID.
5. Leave `sources.lock.json` at the reviewed fingerprint and run the release, CI, packed-consumer, pack and wiki checks.
