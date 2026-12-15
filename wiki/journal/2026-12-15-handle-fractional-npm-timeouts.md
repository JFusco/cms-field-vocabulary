---
topics: [maintainer-workflow]
plans: [2026-12-15-handle-fractional-npm-attestation-timeouts-66c0a988fb.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/330'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/330']
---
# Handle fractional npm attestation timeouts

## Why

In an isolated release fixture, a deadline-limited request ended half a millisecond before its deadline. The outer loop slept another five seconds and fetched again.

## What changed

Node accepts whole milliseconds for the request timeout. A shortened fetch can time out with less than one millisecond left on the verification clock. Treat that response as a terminal wait, keep the pending attestation evidence and avoid a fresh verification pass. Ordinary request timeouts continue through the original error path.

## Files

- [Bounded reader](../../scripts/release/wait-for-attestation.cjs)
- [Fake clock tests](../../scripts/release/attestation-contract.mjs)
- [Release procedure](../topics/maintainer-workflow.md)
- [Plan](../plans/2026-12-15-handle-fractional-npm-attestation-timeouts-66c0a988fb.md)

## Follow-ups

Confirm the next normal release and Pin Courier delivery independently.
