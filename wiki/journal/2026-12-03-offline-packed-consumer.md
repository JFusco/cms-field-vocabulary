---
topics: [maintainer-workflow]
plans: [2026-12-04-keep-the-cms-packed-consumer-test-offline-af22abe565.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/250'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/250']
---
# Verify the packed consumer offline with the pinned pnpm

pnpm 12 treats a temporary consumer's packageManager declaration as a dependency it must resolve. On a cold runner, the Release check failed while looking for that package-manager metadata offline. The fixture invokes the already provisioned Corepack pin explicitly and keeps both Corepack and the package install offline. PR Quality now runs the same packed consumer gate. The affected workflows provision the package.json pin via Corepack. [Failed release run](https://github.com/JFusco/cms-field-vocabulary/actions/runs/47245586513)
