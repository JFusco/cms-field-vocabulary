---
topics: [maintainer-workflow]
plans: [2027-01-01-trace-field-decisions-to-native-evidence-9102a02ddc.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/411'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/411']
---

# Trace field decisions to native evidence

[Issue #411](https://github.com/JFusco/cms-field-vocabulary/issues/411) identifies the change.

The [root guide](../../AGENTS.md) maps compilation, resolution and projection. The [source guide](../../sources/AGENTS.md) covers authored vendor claims and lock review. A scan cannot approve its own evidence. Keep cohesive operations together and separate independently changing behavior.

## Verification

Exercise `tests/instructions.test.mjs`, `tests/evidence-contract.test.mjs` and `tests/resolver-contract.test.mjs`. Compare the package with its base and run the packed consumer.

See the [maintained decision](../topics/maintainer-workflow.md) and [executed plan](../plans/2027-01-01-trace-field-decisions-to-native-evidence-9102a02ddc.md).
