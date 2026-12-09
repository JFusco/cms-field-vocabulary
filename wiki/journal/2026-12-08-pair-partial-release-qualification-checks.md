---
topics: [maintainer-workflow, official-source-freshness]
plans: []
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/268'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/268']
---
# Pair partial release-note qualifications with exclusions

[Issue #268](https://github.com/JFusco/cms-field-vocabulary/issues/268) promotes a team lesson from the CMS 13 inherited-type qualifications ([model record](./2026-12-04-qualify-cms13-model-inherited-allowed-types.md), [admin record](./2026-12-04-qualify-cms13-content-reference-inherited-types.md)) into repository guidance and a regression.

`tests/optimizely-paas-cms13.test.mjs` already pairs the qualified fields and their `claimEvidence` with exclusion assertions for nearby field types. That per-profile pattern cannot be derived from catalog data, because only the official mapping says which fields are excluded, so `CONTRIBUTING.md` now documents it next to the rule against cross-profile negative assertions and explains why same-profile exclusions are a different case.

The parts that are derivable are enforced catalog-wide in `tests/evidence-contract.test.mjs`. A claim that cites a `release-index` source must also cite a non-release field mapping and contain any version named in the release locator. A `From <package> <version>` qualification must cite a release locator for that version. Mutation cases show the guard rejects a copied qualification, an uncited release citation, a release-only citation and a dropped qualification. No catalog claim, profile or generated output changed. AGENTS.md is unchanged because the guidance is a contribution rule, not a navigation convention.
