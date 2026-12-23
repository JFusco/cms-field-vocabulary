# Graph Report - cms-field-vocabulary  (2026-12-23)

## Corpus Check
- 60 files · ~32,202 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 618 nodes · 1463 edges · 23 communities
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `58a55ada`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- index.ts
- on-merge-sync.cjs
- check-context-budget.mjs
- ref_node_fs
- catalog.mjs
- viewer.js
- routing.cjs
- validate.mjs
- archive-plan.cjs
- archive-plan.cjs
- reconcile-merges.cjs
- retired-links.cjs
- source-review.mjs
- check-context-budget.mjs
- serve-graph.cjs
- validate_pr_body.cjs
- build-catalog.mjs
- readJson
- wiki-graph.cjs
- refresh-issue-state.cjs
- validate_pr_body.cjs
- plans.cjs
- common.cjs

## God Nodes (most connected - your core abstractions)
1. `reconcile()` - 23 edges
2. `repoRoot()` - 22 edges
3. `collect()` - 20 edges
4. `git()` - 17 edges
5. `slash()` - 16 edges
6. `discover()` - 15 edges
7. `walk()` - 14 edges
8. `validateArchiveInput()` - 13 edges
9. `classify()` - 13 edges
10. `inferPlanDate()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `verifyBase()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → scripts/graphify/map-files.cjs
- `refreshNeeded()` --indirect_call--> `isMapInput()`  [INFERRED]
  scripts/graphify/refresh.cjs → scripts/graphify/map-files.cjs
- `isRefreshPR()` --calls--> `mapOnly()`  [EXTRACTED]
  scripts/graphify/refresh-pr.cjs → scripts/graphify/map-files.cjs
- `enrichExisting()` --calls--> `json()`  [EXTRACTED]
  scripts/source-review.mjs → scripts/lib/catalog.mjs
- `observeSource()` --calls--> `sha256()`  [EXTRACTED]
  scripts/source-scan.mjs → scripts/lib/catalog.mjs

## Import Cycles
- 2-file cycle: `src/catalog.ts -> src/data.ts -> src/catalog.ts`

## Communities (23 total, 0 thin omitted)

### Community 0 - "index.ts"
Cohesion: 0.05
Nodes (83): catalog, compactOperation(), fields, findFieldFact(), getCanonicalField(), getCanonicalProfile(), getFieldFact(), getProfile() (+75 more)

### Community 1 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 2 - "check-context-budget.mjs"
Cohesion: 0.18
Nodes (10): budget, budgetPath, configuredNames, errors, estimateTokens(), fixtureNames, fixtures, observed (+2 more)

### Community 3 - "ref_node_fs"
Cohesion: 0.05
Nodes (42): fs, fs, main(), waitForRegistry(), commit, source, admit(), checkRange() (+34 more)

### Community 4 - "catalog.mjs"
Cohesion: 0.07
Nodes (30): git(), readReleaseCommits(), { spawnSync }, validateReleaseCommit(), validateReleaseCommits(), changedPaths(), { execFileSync }, files (+22 more)

### Community 5 - "viewer.js"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 6 - "routing.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 7 - "validate.mjs"
Cohesion: 0.24
Nodes (16): canonicalSuffix(), claimText(), compileCatalog(), compileSourceProfile(), defaultRendering(), escapeCell(), escapeText(), EVIDENCE_BACKED_CLAIMS (+8 more)

### Community 8 - "archive-plan.cjs"
Cohesion: 0.17
Nodes (21): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+13 more)

### Community 9 - "archive-plan.cjs"
Cohesion: 0.08
Nodes (22): buildEvidenceLocatorIndex(), uniqueMap(), validateProfileEvidence(), agentProfiles, ajv, authorities, enumerationRoles, fieldIds (+14 more)

### Community 10 - "reconcile-merges.cjs"
Cohesion: 0.15
Nodes (27): canonicalize(), json(), allOccurrences(), argument(), bounded(), classifyObservation(), compileDiscoveryPattern(), decodeHtml() (+19 more)

### Community 11 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 12 - "source-review.mjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 13 - "check-context-budget.mjs"
Cohesion: 0.13
Nodes (26): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+18 more)

### Community 14 - "serve-graph.cjs"
Cohesion: 0.18
Nodes (12): all, allowManual, applicability(), byId, enrichExisting(), existing, lock, lockEntry() (+4 more)

### Community 15 - "validate_pr_body.cjs"
Cohesion: 0.25
Nodes (9): filterReleaseCommits(), analyzeCommits(), classify(), clean(), compareText(), generateNotes(), GROUPS, plural() (+1 more)

### Community 16 - "build-catalog.mjs"
Cohesion: 0.18
Nodes (10): catalogJson, catalogManifest, check, expected, extra, files, managed, existingGeneratedFiles() (+2 more)

### Community 17 - "readJson"
Cohesion: 0.48
Nodes (5): readJson(), argument(), main(), renderScanSummary(), shortList()

### Community 18 - "wiki-graph.cjs"
Cohesion: 0.19
Nodes (21): fs, main(), path, ensureInside(), hasSymlinkComponent(), remoteSlug(), slash(), frontmatterProblems() (+13 more)

### Community 19 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 20 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 21 - "plans.cjs"
Cohesion: 0.19
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 22 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `referencesRetiredConnections()` connect `wiki-graph.cjs` to `retired-links.cjs`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0547022932884494 - nodes in this community are weakly interconnected._
- **Why does `repoRoot()` connect `common.cjs` to `on-merge-sync.cjs`, `routing.cjs`, `archive-plan.cjs`, `source-review.mjs`, `check-context-budget.mjs`, `wiki-graph.cjs`, `refresh-issue-state.cjs`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `ref_node_fs` be split into smaller, more focused modules?**
  _Cohesion score 0.05261261261261261 - nodes in this community are weakly interconnected._
- **Should `catalog.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07399577167019028 - nodes in this community are weakly interconnected._
- **Should `viewer.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10588235294117647 - nodes in this community are weakly interconnected._
- **Should `routing.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._