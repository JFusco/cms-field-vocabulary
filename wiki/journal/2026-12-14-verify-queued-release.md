---
topics: [maintainer-workflow]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/320'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/320']
---
# Verify the queued release before yielding

The automated map merge reached main ahead of [the first release](https://github.com/JFusco/cms-field-vocabulary/actions/runs/49460632430). The guard correctly withheld publication and reported a failure. A verified pending Release can instead take ownership.

When main advances before publication, a stale job may return `waiting` only after identifying one pending Release for the new commit and rereading its identity. The job relinquishes its queue slot immediately. Follow the recorded run within 15 minutes and verify the package or analyzer decision. A cancellation or missing successor reopens the original release obligation.

The [maintainer procedure](../topics/maintainer-workflow.md) distinguishes pending work from publication. Tests exercise missing and conflicting runs, changed attempts and wrong source branches.
