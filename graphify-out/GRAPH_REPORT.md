# Graph Report - cms-field-vocabulary  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 565 nodes · 1351 edges · 19 communities (18 shown, 1 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 143 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `550f7154`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.ts
- common.cjs
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- catalog.mjs
- viewer.js
- routing.cjs
- validate.mjs
- source-scan.mjs
- archive-plan.cjs
- reconcile-merges.cjs
- check-release-commit.selftest.cjs
- source-review.mjs
- check-context-budget.mjs
- serve-graph.cjs
- validate_pr_body.cjs
- semantic-release-notes.cjs
- verify-packed-consumer.mjs
- readJson

## God Nodes (most connected - your core abstractions)
1. `repoRoot()` - 26 edges
2. `reconcile()` - 23 edges
3. `collect()` - 19 edges
4. `slash()` - 18 edges
5. `git()` - 17 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `validateArchiveInput()` - 13 edges
9. `ensureInside()` - 13 edges
10. `classify()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `inferPlanDate()`  [EXTRACTED]
  scripts/wiki/apply-plan-audit.cjs → scripts/wiki/lib/dates.cjs
- `archive()` --calls--> `atomicWrite()`  [EXTRACTED]
  scripts/wiki/archive-plan.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `inferPlanDate()`  [EXTRACTED]
  scripts/wiki/archive-plan.cjs → scripts/wiki/lib/dates.cjs
- `main()` --calls--> `atomicWrite()`  [EXTRACTED]
  scripts/wiki/build-graph.cjs → scripts/wiki/lib/common.cjs
- `main()` --calls--> `scalar()`  [EXTRACTED]
  scripts/wiki/check.cjs → scripts/wiki/lib/frontmatter.cjs

## Import Cycles
- 2-file cycle: `src/catalog.ts -> src/data.ts -> src/catalog.ts`

## Communities (19 total, 1 thin omitted)

### Community 0 - "index.ts"
Cohesion: 0.05
Nodes (83): catalog, compactOperation(), fields, findFieldFact(), getCanonicalField(), getCanonicalProfile(), getFieldFact(), getProfile() (+75 more)

### Community 1 - "common.cjs"
Cohesion: 0.05
Nodes (81): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+73 more)

### Community 2 - "on-merge-sync.cjs"
Cohesion: 0.07
Nodes (28): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+20 more)

### Community 3 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 4 - "catalog.mjs"
Cohesion: 0.12
Nodes (36): atomicWrite(), scalar(), splitFrontmatter(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery() (+28 more)

### Community 5 - "viewer.js"
Cohesion: 0.12
Nodes (25): catalogJson, catalogManifest, check, expected, extra, files, managed, canonicalSuffix() (+17 more)

### Community 6 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 7 - "validate.mjs"
Cohesion: 0.08
Nodes (22): buildEvidenceLocatorIndex(), uniqueMap(), validateProfileEvidence(), agentProfiles, ajv, authorities, enumerationRoles, fieldIds (+14 more)

### Community 8 - "source-scan.mjs"
Cohesion: 0.15
Nodes (25): allOccurrences(), argument(), bounded(), classifyObservation(), compileDiscoveryPattern(), decodeHtml(), discoverObservedTokens(), discoveryRegion() (+17 more)

### Community 9 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (21): findCanonicalId(), firstCanonicalId(), jsonFilesBelow(), { packageManager }, PROFILES, root, remoteSlug(), collectPulls() (+13 more)

### Community 10 - "reconcile-merges.cjs"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 11 - "check-release-commit.selftest.cjs"
Cohesion: 0.16
Nodes (14): canonicalize(), json(), all, allowManual, applicability(), byId, enrichExisting(), existing (+6 more)

### Community 12 - "source-review.mjs"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 13 - "check-context-budget.mjs"
Cohesion: 0.18
Nodes (10): budget, budgetPath, configuredNames, errors, estimateTokens(), fixtureNames, fixtures, observed (+2 more)

### Community 14 - "serve-graph.cjs"
Cohesion: 0.22
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 15 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 16 - "semantic-release-notes.cjs"
Cohesion: 0.48
Nodes (5): readJson(), argument(), main(), renderScanSummary(), shortList()

### Community 17 - "verify-packed-consumer.mjs"
Cohesion: 0.47
Nodes (5): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `common.cjs` to `audit-plan-candidates.cjs`, `catalog.mjs`, `routing.cjs`, `archive-plan.cjs`, `serve-graph.cjs`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0547022932884494 - nodes in this community are weakly interconnected._
- **Why does `git()` connect `audit-plan-candidates.cjs` to `common.cjs`, `archive-plan.cjs`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05399719495091164 - nodes in this community are weakly interconnected._
- **Should `on-merge-sync.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06845513413506013 - nodes in this community are weakly interconnected._
- **Should `audit-plan-candidates.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._
- **Should `catalog.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12435897435897436 - nodes in this community are weakly interconnected._