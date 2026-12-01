---
status: "implemented"
executed: true
evidence: ["tests/release-policy.test.mjs"]
source_tool: "codex"
source: "JFusco/cms-field-vocabulary#233"
topics: ["maintainer-workflow"]
digest: "25dee81341c0fbe146ab85876cd34115d276991e40e5aca3bbf6f871046a9202"
---

# Isolate Git configuration in the release notification fixture

Set explicit system and global Git configuration inputs for the fixture child. Compare the recorded revision with the real checkout HEAD in both dispatch cases. Keep the real notification CLI, tracked command doubles and private temporary receipts. Verify the canonical release-policy suite and package contents.
