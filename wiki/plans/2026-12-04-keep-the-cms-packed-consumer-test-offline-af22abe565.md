---
status: "implemented"
executed: true
evidence: ["scripts/verify-packed-consumer.mjs and JFusco/cms-field-vocabulary#250"]
source_tool: "repository"
source: "CMS offline release repair"
topics: ["maintainer-workflow"]
digest: "af22abe5655cf47e43f730b71e6fe3f9a5450ae3a62d277e99d17d921b55454b"
---

# Keep the CMS packed consumer test offline

1. Reuse the root manifest and preinstalled Corepack version for fixture installation.
2. Add the offline packed check to PR Quality and provision the manifest pin in workflows.
3. Verify local packaging and the merged Release workflow.
