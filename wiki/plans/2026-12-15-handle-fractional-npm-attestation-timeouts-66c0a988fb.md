---
status: "implemented"
executed: true
evidence: ["scripts/release/wait-for-attestation.cjs"]
source_tool: "codex"
source: "JFusco/cms-field-vocabulary/issues/330"
topics: ["maintainer-workflow"]
digest: "66c0a988fb8fd0f158ae4f125c649d13387d34d0811793830d1f21869f865dc2"
---

# Handle fractional npm attestation timeouts

1. Reproduce a request whose whole-millisecond timeout expires just before a fractional deadline.
2. Stop a deadline-limited request without repeating the outer verification pass. Preserve the pending attestation evidence.
3. Verify that ordinary timeouts still propagate and run the hosted and local release gates.
