# Native field evidence

Follow the [root agreement](../AGENTS.md) for delivery, runtime and verification.

- Start in `profiles/` with the exact product, interface and version. A field
  documented for one SDK is evidence only for that SDK. For example, trace
  `optimizely-saas.sdk-2.link` to the SDK 2 profile before selecting its
  renderer. Keep consumer-specific mappings outside vendor claims.
- Match each documented claim to a source ID in `official-sources.json` and
  a reviewed locator in `evidence-locators.json`. Check the exact token,
  supported behavior and limits. Mark unsupported claims `undocumented`.
- A scanner observation is a review input. Inspect the original source and
  affected claims before accepting a change to `../sources.lock.json`.
  Use the existing source review process. Never accept drift just to make a
  check pass. Rebuild from authored inputs with `pnpm run catalog:build`.
- From the root, run `pnpm run catalog:check` and `pnpm run types:build`, then
  `node --test tests/evidence-contract.test.mjs tests/resolver-contract.test.mjs tests/source-scan.test.mjs`.
  Include an unknown locator or a field from the wrong profile.
