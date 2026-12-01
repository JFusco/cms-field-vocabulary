---
status: "implemented"
executed: true
evidence: ["tests/release-policy.test.mjs"]
source_tool: "codex"
source: "JFusco/cms-field-vocabulary#229"
topics: ["maintainer-workflow"]
digest: "097cdb70964af350dc1533869332f42ffac69a4ca39978a8e57535b6809bb0d3"
---

# Track the release dispatch test executables

Move the three inert notification command doubles into the test tree with their existing bytes and executable mode. Set the fixture package to CommonJS and use its directory for the child command lookup. Keep receipt files, the publication sentinel and HOME in the private temporary directory. Verify both dispatch outcomes, the release-note headings from a canonical checkout and the published package inventory.
