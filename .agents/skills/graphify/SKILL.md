---
name: graphify
description: Trace relationships in the maintained CMS field vocabulary code map.
---

# CMS field vocabulary code map

Use Graphify 0.9.105 from the repository root. The mapped directories are src/, scripts/.
Open `graphify-out/graph.html` to browse the map or use `graphify query`,
`graphify explain` and `graphify path`. Verify exact behavior in source.

Install dependencies using the repository instructions, then run
`graphify hook install` and check `graphify hook status` from the primary checkout.
Native hooks refresh local previews and skip linked worktrees. Keep the existing
repository hooks active. Keep query memories, caches and the manifest local.

In a disposable Office editor clone, set `GRAPHIFY_SKIP_HOOK=1` for that
clone's checkout and commit operations. The CMS post-checkout and post-commit
hooks then skip the local map preview. Keep Husky enabled so staged-file,
vocabulary, catalog, wiki and commit-message checks run as authored. The
candidate's normal pre-push checks still apply. Verify the two preview hooks
at the clone's pinned revision before using the opt-out, since both guards
exit the hook script. Use it only when the exit skips Graphify alone.

GitHub checks freshness after merges to main. The Graphify refresh workflow
publishes only the six shared map artifacts through a checked pull request.
The Office opens the committed `graphify-out/graph.html` from the configured
upstream branch.

For a local code-only rebuild, run:

```sh
PYTHONHASHSEED=0 GRAPHIFY_MAX_WORKERS=1 graphify extract . --code-only --force
PYTHONHASHSEED=0 graphify update .
```
