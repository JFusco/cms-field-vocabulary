---
aliases: [canonical catalog, field vocabulary, official CMS fields, source profiles]
---
# Catalog authority

The catalog is an official-source-backed record of CMS field identities and semantics. Human-authored JSON under `sources/profiles/` is authoritative; catalog JSON, TypeScript bundles, schemas, manifests, and platform tables are generated or validated views.

## Current state

- Twenty-three profiles keep represented management, storage, authoring, REST, SDK, product-version, and delivery surfaces distinct across seven platform families; an unmodeled surface remains undocumented instead of being folded into another profile.
- Each native type has a stable profile-scoped canonical ID and preserves the exact spelling and case of a designated official source.
- Documented claims carry official evidence. Unknown value shapes and uses remain explicitly undocumented rather than inferred.
- Extensible platforms are labeled open; a documented built-in list is never represented as a closed instance inventory when custom field types are supported.
- Generated platform tables remain maintainer documentation. Consumers receive structured selected contracts rather than copied vocabulary prose. The tables render documented editor-behavior claims in their own column ([record](../journal/2026-12-04-document-multiroot-treelist-roots.md)).

## Decisions

- Official identity and value-shape claims cannot be replaced by consumer policy.
- Editor labels, storage tokens, SDK values, and delivery mappings remain separate profiles even when they look similar.
- WordPress Core is split into meta, REST schema, block attribute type, and block attribute source surfaces; plugin vocabularies are extensions.
- WordPress Core 7.2 has its own pinned REST schema profile. It has the same seven `rest_validate_value_from_schema()` types as 7.1 and cites Core 7.2.0 evidence. The 7.1 REST, meta and block attribute profiles and the consumer routes are unchanged.
- WordPress Core 7.2 block attribute types have their own pinned profile tied through the Core 7.2.0 manifest to its bundled Gutenberg revision ([record](../journal/2026-12-14-add-wordpress-7-2-block-attribute-profile.md)); the 7.1 profiles and consumer routing are unchanged.
- WordPress Core 7.2 `register_meta` types have their own pinned `wordpress.core72-meta` profile with the same six native tokens. The Core 7.1 profiles, their source locks and every consumer route remain on 7.1.
- Sitecore XP 10.5.1 authoring has its own pinned `sitecore-on-prem.xp1051-authoring` profile for the 21 simple and list field types in the XP 10.5 guide. The Link, Developer and System field pages are not reviewed for it, and XP 10.4 claims are not carried forward. The XP 10.4 and Headless Services 22 profiles and every consumer route are unchanged.
- Optimizely CMS 13 admin labels and .NET model types are separate profiles, and Sitecore authoring tokens are isolated from Content SDK and Headless Services delivery contracts.
- Optimizely CMS SDK 3.0.0 has its own pinned profile. Its default rich-text payload and required content-relationship constraints differ from the retained SDK 2.2.0 profile; consumer routes remain on 2.2.0 until a separate migration decision.
- Optimizely CMS SDK 3.1.0 has its own pinned profile. Media `contentReference` values resolve `item` in the page request, and `content` properties reject `contentType`; the SDK 3.0.0 profile keeps its original contract and routing.
- The SitecoreAI authoring profile includes the list-field labels `Multilist with search`, `Grouped droplink`, `Grouped droplist`, and `Name value list` from the official authoring table. Their casing and profile IDs remain separate from Content SDK labels.
- A vendor release note about editor behavior qualifies only the authoring `editorBehavior` claim of the fields it names. The December 10, 2026 Page builder fix for Single-Line Text and Multi-Line Text rendered as non-text elements leaves their type, storage, delivery and Content SDK rendering contracts unchanged ([record](../journal/2026-12-14-document-sitecoreai-non-text-field-editing.md)).
- Rendering behavior is governed by [structured rendering operations](./structured-rendering-operations.md), and source evidence is maintained through [official-source freshness](./official-source-freshness.md).
