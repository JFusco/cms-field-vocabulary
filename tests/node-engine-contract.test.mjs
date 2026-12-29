import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

// The documented consumer floor. Raising it is a breaking change for
// consumers; change it here, in package.json and in both documents together.
const SUPPORTED_NODE_FLOOR = "24.14.0";
const read = file => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const workflows = readdirSync(new URL("../.github/workflows/", import.meta.url))
  .filter(file => file.endsWith(".yml"))
  .map(file => [file, read(`.github/workflows/${file}`)]);
const nodePins = source => [...source.matchAll(/node-version: *["']?([^"'\s]+)/g)].map(m => m[1]);

test("published engines.node keeps the documented consumer range", () => {
  const { engines } = JSON.parse(read("package.json"));
  assert.equal(engines?.node, `>=${SUPPORTED_NODE_FLOOR}`,
    "engines.node changed; dependency updates must not narrow the supported Node.js range");
});

test("README and CONTRIBUTING document the same Node.js floor", () => {
  for (const file of ["README.md", "CONTRIBUTING.md"]) {
    const floors = [...read(file).matchAll(/Node\.js (\d+\.\d+\.\d+) or newer/g)].map(m => m[1]);
    assert.deepEqual(floors, [SUPPORTED_NODE_FLOOR], `${file} must state Node.js ${SUPPORTED_NODE_FLOOR} or newer exactly once`);
  }
});

test("every workflow runs the .nvmrc runtime and only Quality adds the consumer floor", () => {
  const runtime = read(".nvmrc").trim();
  assert.match(runtime, /^\d+\.\d+\.\d+$/);
  for (const [file, source] of workflows) {
    const pins = nodePins(source);
    assert.equal(pins.length, source.match(/uses: actions\/setup-node@/g)?.length ?? 0, `${file} must pin each Node setup`);
    const expected = file === "quality.yml" ? [runtime, SUPPORTED_NODE_FLOOR] : pins.map(() => runtime);
    assert.deepEqual(pins, expected, `${file} must match .nvmrc`);
  }
  const quality = read(".github/workflows/quality.yml");
  const floorSteps = quality.slice(quality.lastIndexOf("uses: actions/setup-node@"));
  assert.match(floorSteps, /run: node scripts\/verify-packed-consumer\.mjs/);
});

test("Quality and Release reject dependencies that do not support the runtime", () => {
  for (const file of ["quality.yml", "release.yml"]) {
    const installs = read(`.github/workflows/${file}`).match(/pnpm install .*/g);
    assert.deepEqual(installs, ["pnpm install --frozen-lockfile --config.engine-strict=true"], file);
  }
});

test("Corepack is installed at one pinned version before use", () => {
  // Node.js 25 and later no longer bundle Corepack.
  const sources = [...workflows, ["CONTRIBUTING.md", read("CONTRIBUTING.md")]].filter(([, source]) => source.includes("corepack enable"));
  assert.ok(sources.length > 1);
  const versions = sources.map(([file, source]) => {
    const install = source.match(/npm install --global corepack@(\d+\.\d+\.\d+)(?: && |\n)corepack enable/);
    assert.ok(install, `${file} must install a pinned Corepack before enabling it`);
    return install[1];
  });
  assert.equal(new Set(versions).size, 1, `Corepack pins differ: ${versions}`);
});
