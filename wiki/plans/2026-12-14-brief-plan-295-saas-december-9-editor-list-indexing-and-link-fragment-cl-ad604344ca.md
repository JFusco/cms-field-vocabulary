---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/cms-field-vocabulary/issues/295; sources/profiles/optimizely-saas.cms-api-v1.json; tests/optimizely-saas-api.test.mjs"]
source_tool: "repository"
source: "/Users/joe.fusco/Projects/the-office/.local/projects/cms-field-vocabulary/ticket-work/a990bc1b-b53b-446d-95e2-5679058ffc67/.office-scratch/brief-plan-295.md"
topics: ["official-source-freshness"]
digest: "ad604344cad86868284b8b07cb4e53e72b7edced45ced5512e8258644c1a3791"
---

# Brief plan — #295 SaaS December 9 editor, list indexing and link-fragment claims

## Context
Base 8de3fef7b5df874f52238c88c6b1a48f9801d5e8 (origin JFusco/cms-field-vocabulary). The CMS SaaS release notes `december-9` entry (CMS version 2026.11.19.1714), re-read 2026-12-14, documents three facts that affect `optimizely-saas.cms-api-v1`:
1. "Edit plain text in a multi-line text field": Editor can be set to Text area on String and Long string text properties, giving a multi-line plain text field.
2. Bug fix CMS-53303: the Indexing Type setting (renamed from Property Indexing Type) is now available for list properties in Settings > Content Types (number, text, date and other lists).
3. Bug fix CMS-58884: the CMS REST API v1 no longer drops URL fragments such as #section from internal cms://content/CONTENT_KEY links in URL and rich-text properties on create/update, and a merge patch changing another property no longer removes a stored fragment.

Field mapping (applicability inference, stated for review): String and Long string are Text Types whose Min Length, Max Length and Regular Expression settings correspond to the content-types `minLength`/`maxLength`/`pattern` validation fields that apply only to `string`, so they map to `string`; XHTML string is the rich-text type and is not named. "List" properties map to `array` ("A list of values"), and `indexingType` is a content-types property field. "URL and rich-text properties" map to `url` and `richText`; `link` is not named.

## Changes
- `sources/evidence-locators.json`: register `December 9 > Edit plain text in a multi-line text field`, `December 9 > Bug fixes > CMS-53303` and `December 9 > Bug fixes > CMS-58884` under `optimizely-saas.release-notes-index`.
- `sources/profiles/optimizely-saas.cms-api-v1.json` (text and claimEvidence only): `string.editorBehavior` + Text area; `array.editorBehavior` + Indexing Type for list properties (with Properties > Validation fields); `url.storageShape` and `richText.storageShape` + fragment preservation (url also cites Properties > Data types).
- Regenerate catalog, manifest, profile catalog and platform docs; extend `tests/optimizely-saas-api.test.mjs`.
- Keep the 14 tokens, value shapes, operations, SDK 2/3/3.1 profiles, routing, `sources.lock.json` and `sources/official-sources.json` unchanged. No CMS 13 Text Type tokens or editor serialization are imported.

## Checks
Canonical field-ID catalog comparison; `pnpm run release:preflight`, `pnpm run verify:ci`, `pnpm run test:packed`, `npm pack --dry-run --ignore-scripts`; wiki discover/build/check; `pnpm run lint:pr` on the proposed body.
