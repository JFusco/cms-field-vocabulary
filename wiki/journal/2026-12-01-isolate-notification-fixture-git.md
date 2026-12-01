---
topics: [maintainer-workflow]
plans: [2026-12-01-isolate-git-configuration-in-the-release-notification-fixture-25dee81341.md]
issue: 'https://github.com/jfusco/cms-field-vocabulary/issues/233'
issues: ['https://github.com/jfusco/cms-field-vocabulary/issues/233']
---

# Isolate Git configuration for notification replay

The release notification test constructs the child process environment. In an isolated macOS checkout, its real Git revision lookup stopped when Git tried to open the host system configuration. The test now disables system configuration, points global configuration at the null device, and requires both dispatch receipts to carry the checkout HEAD.

[CMS issue 233](https://github.com/JFusco/cms-field-vocabulary/issues/233)
