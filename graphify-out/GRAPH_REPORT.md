# Graph Report - cms-field-vocabulary  (2026-12-15)

## Corpus Check
- 60 files · ~33,157 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 640 nodes · 1522 edges · 21 communities (20 shown, 1 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 166 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eb4fe777`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.ts
- common.cjs
- check-context-budget.mjs
- contract-v1.mjs
- catalog.mjs
- viewer.js
- routing.cjs
- validate.mjs
- common.cjs
- archive-plan.cjs
- reconcile-merges.cjs
- check-release-commit.selftest.cjs
- source-review.mjs
- check-context-budget.mjs
- serve-graph.cjs
- validate_pr_body.cjs
- semantic-release-notes.cjs
- ref_node_fs
- readJson
- ref_node_path
- validate_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `repoRoot()` - 26 edges
2. `reconcile()` - 23 edges
3. `git()` - 19 edges
4. `collect()` - 19 edges
5. `slash()` - 18 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `validateArchiveInput()` - 13 edges
9. `classify()` - 13 edges
10. `ensureInside()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `extractEvidenceFragment()` --calls--> `json()`  [EXTRACTED]
  scripts/source-scan.mjs → scripts/lib/catalog.mjs
- `main()` --calls--> `json()`  [EXTRACTED]
  scripts/source-scan.mjs → scripts/lib/catalog.mjs

## Import Cycles
- 2-file cycle: `src/catalog.ts -> src/data.ts -> src/catalog.ts`

## Communities (21 total, 1 thin omitted)

### Community 0 - "index.ts"
Cohesion: 0.05
Nodes (83): catalog, compactOperation(), fields, findFieldFact(), getCanonicalField(), getCanonicalProfile(), getFieldFact(), getProfile() (+75 more)

### Community 1 - "common.cjs"
Cohesion: 0.09
Nodes (48): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+40 more)

### Community 2 - "check-context-budget.mjs"
Cohesion: 0.18
Nodes (10): budget, budgetPath, configuredNames, errors, estimateTokens(), fixtureNames, fixtures, observed (+2 more)

### Community 3 - "contract-v1.mjs"
Cohesion: 0.08
Nodes (34): commit, source, admit(), checkRange(), confirm(), descendant(), fs, { join } (+26 more)

### Community 4 - "catalog.mjs"
Cohesion: 0.07
Nodes (30): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits(), changedPaths(), { execFileSync }, files (+22 more)

### Community 5 - "viewer.js"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 6 - "routing.cjs"
Cohesion: 0.10
Nodes (41): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+33 more)

### Community 7 - "validate.mjs"
Cohesion: 0.22
Nodes (16): canonicalSuffix(), claimText(), compileCatalog(), compileSourceProfile(), defaultRendering(), escapeCell(), EVIDENCE_BACKED_CLAIMS, evidenceText() (+8 more)

### Community 8 - "common.cjs"
Cohesion: 0.06
Nodes (76): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+68 more)

### Community 9 - "archive-plan.cjs"
Cohesion: 0.08
Nodes (22): buildEvidenceLocatorIndex(), uniqueMap(), validateProfileEvidence(), agentProfiles, ajv, authorities, enumerationRoles, fieldIds (+14 more)

### Community 10 - "reconcile-merges.cjs"
Cohesion: 0.15
Nodes (25): allOccurrences(), argument(), bounded(), classifyObservation(), compileDiscoveryPattern(), decodeHtml(), discoverObservedTokens(), discoveryRegion() (+17 more)

### Community 11 - "check-release-commit.selftest.cjs"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 12 - "source-review.mjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 13 - "check-context-budget.mjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 14 - "serve-graph.cjs"
Cohesion: 0.16
Nodes (14): canonicalize(), json(), all, allowManual, applicability(), byId, enrichExisting(), existing (+6 more)

### Community 15 - "validate_pr_body.cjs"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 16 - "semantic-release-notes.cjs"
Cohesion: 0.22
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 17 - "ref_node_fs"
Cohesion: 0.17
Nodes (8): fs, fs, main(), waitForRegistry(), argument(), main(), renderScanSummary(), shortList()

### Community 19 - "ref_node_path"
Cohesion: 0.17
Nodes (10): catalogJson, catalogManifest, check, expected, extra, files, managed, existingGeneratedFiles() (+2 more)

### Community 20 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `repoRoot()` connect `common.cjs` to `semantic-release-notes.cjs`, `common.cjs`, `source-review.mjs`, `routing.cjs`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0547022932884494 - nodes in this community are weakly interconnected._
- **Why does `analyzeCommits()` connect `validate_pr_body.cjs` to `contract-v1.mjs`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `common.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09084556254367575 - nodes in this community are weakly interconnected._
- **Should `contract-v1.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07619738751814223 - nodes in this community are weakly interconnected._
- **Should `catalog.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07171717171717172 - nodes in this community are weakly interconnected._
- **Should `viewer.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._