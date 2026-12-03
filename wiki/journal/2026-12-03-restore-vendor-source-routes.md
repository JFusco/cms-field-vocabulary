---
date: 2026-12-03
topics: [official-source-freshness]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/241'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/241']
---

# Restore SitecoreAI and Optimizely CMS 12 source routes

Sitecore moved its changelog to its documentation host. The two SitecoreAI registrations now fetch the feed and the Droplist article directly from that host. Optimizely’s CMS 12 landing page now describes product support. The annual CMS 12 release page contains all 52 previously locked headings and three additions, covering integration retry behavior, browser telemetry, and DXP troubleshooting. The manifest records the previous and replacement URLs for all three sources. [Sitecore’s migration notice](https://doc.sitecore.com/changelog/sitecoreai/09112026/sitecore-changelog-is-moving-to-the-documentation-site) · [Optimizely’s 2026 release notes](https://docs.optimizely.com/cms-12/release-notes/2026-optimizely-cms-12-release-notes)

The four November 9–12 feed observations led to official articles on the changelog migration, content item version endpoints, search document indexing, and discoverability recommendations. The December 3 entry describes mapping external API records to a search index. The 1.10.13 article still describes case-insensitive selected-value comparison for Droplist. The existing profile already records that behavior. [SitecoreAI changelog feed](https://doc.sitecore.com/changelog/sitecoreai/rss.xml) · [Droplist fix](https://doc.sitecore.com/changelog/sitecoreai/29092026/sitecoreai-base-image-release-1.10.13)

The fresh observations proposed for independent review are listed below. Each fingerprint hashes the extracted fragment at the registered locator.

| Source ID | Inspected locator | Proposed observation fingerprint |
| --- | --- | --- |
| `sitecore-ai.changelog-index` | RSS links, comprising the channel and ten articles | `0d0d161898eac40b77dd9ee6f36152d3258542eefc3e238a4b36b9508b9d29bb` |
| `sitecore-ai.droplist-case-insensitive` | Resolved issues, Droplist selected value comparison | `3dd8d2fb78219a09f90a3a31735daa2a014842ad2150316cb1d4dc8d3be63f5a` |
| `optimizely-paas.release-notes-index` | CMS 12 dated release-note entry headings | `16448c71652dd1456b86b965445ba775c799020b51465402b2d61a7a2e9d83c1` |
