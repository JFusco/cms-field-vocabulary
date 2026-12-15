import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog, profileMarkdown } from '../scripts/lib/catalog.mjs';
import { ROOT, readJson } from './helpers.mjs';

const SOURCE_ID = 'sitecore-ai.multiroot-treelist-root-filtering';
const LOCATOR = 'Resolved issues > Multiroot Treelist root nodes';
const BEHAVIOR = 'From SitecoreAI base image 1.13.3, pipe-separated (|) query or path sources show only the matching items as root nodes in Content Editor instead of the whole content tree.';

async function compiledProfiles() {
  const { profiles } = await compileCatalog();
  return new Map(profiles.map((profile) => [profile.id, profile]));
}

function field(profile, nativeToken) {
  const result = profile.fields.find((candidate) => candidate.nativeToken === nativeToken);
  assert.ok(result, `${profile.id}: ${nativeToken}`);
  return result;
}

function citesSource(candidate) {
  return Object.values(candidate.claims).some((claim) => claim.evidence.some(({ sourceId }) => sourceId === SOURCE_ID));
}

test('Multiroot Treelist records the base image 1.13.3 root-filtering editor behavior', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  const multiroot = field(authoring, 'Multiroot Treelist');
  assert.equal(multiroot.canonicalId, 'sitecore-ai.authoring.current.MultirootTreelist');
  assert.equal(multiroot.origin, 'native');
  assert.deepEqual(multiroot.claims.editorBehavior, {
    evidence: [{ locator: LOCATOR, sourceId: SOURCE_ID }],
    status: 'documented',
    value: BEHAVIOR,
  });
  assert.equal(multiroot.claims.nativeType.value, 'Multiroot Treelist');
  for (const claim of ['valueShape', 'typicalUse', 'storageShape', 'deliveryShape']) {
    assert.equal(multiroot.claims[claim].status, 'undocumented', claim);
    assert.deepEqual(multiroot.claims[claim].evidence, [], claim);
  }
  assert.deepEqual(multiroot.renderingOperations, []);
  assert.equal(authoring.fields.length, 38);
});

test('the 1.13.3 qualification and release citation stay off neighboring and SDK fields', async () => {
  const profiles = await compiledProfiles();
  const authoring = profiles.get('sitecore-ai.authoring.current');
  for (const token of ['Treelist', 'TreelistEx', 'Droptree', 'Multilist', 'Multilist with search', 'Droplist']) {
    const candidate = field(authoring, token);
    assert.equal(citesSource(candidate), false, token);
    assert.doesNotMatch(String(candidate.claims.editorBehavior.value ?? ''), /1\.13\.3|root nodes/, token);
  }
  for (const candidate of authoring.fields) {
    if (candidate.nativeToken === 'Multiroot Treelist') continue;
    assert.equal(citesSource(candidate), false, candidate.nativeToken);
  }
  for (const [id, profile] of profiles) {
    if (id === 'sitecore-ai.authoring.current') continue;
    for (const candidate of profile.fields) assert.equal(citesSource(candidate), false, `${id}: ${candidate.nativeToken}`);
  }
  const sdkMultiroot = field(profiles.get('sitecore-ai.content-sdk2'), 'Multiroot Treelist');
  assert.equal(sdkMultiroot.claims.editorBehavior.status, 'undocumented');
  assert.equal(sdkMultiroot.claims.valueShape.status, 'undocumented');
});

test('the release source is registered only for the authoring profile with its exact locator', async () => {
  const { sources } = await readJson('sources/official-sources.json');
  const source = sources.find(({ id }) => id === SOURCE_ID);
  assert.ok(source);
  assert.equal(source.url, 'https://doc.sitecore.com/changelog/sitecoreai/02122026/sitecoreai-base-image-release-1.13.3');
  assert.deepEqual(source.profiles, ['sitecore-ai.authoring.current']);
  assert.equal(source.role, 'editor');
  assert.equal(source.locator, LOCATOR);
  assert.ok(source.extract.tokens.includes('Multiroot Treelist'));
  const locators = await readJson('sources/evidence-locators.json');
  const entry = locators.sources.find(({ sourceId }) => sourceId === SOURCE_ID);
  assert.deepEqual(entry?.locators, [{ locator: LOCATOR }]);
});

test('platform documentation renders editor behavior with escaped table cells', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  const markdown = profileMarkdown(authoring);
  const generated = await readFile(path.join(ROOT, 'docs/platforms/sitecore-ai.authoring.current.md'), 'utf8');
  assert.equal(generated, markdown);
  const lines = markdown.split('\n');
  const header = '| Native type | What it holds | Typical use | Editor behavior | Storage shape | Rendering implication | Authority | Evidence |';
  assert.ok(lines.includes(header));
  const row = lines.find((line) => line.startsWith('| `Multiroot Treelist` |'));
  assert.ok(row);
  const cells = row.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim());
  assert.equal(cells.length, 8);
  assert.equal(cells[3], BEHAVIOR.replace('|', '\\|'));
  assert.ok(cells[7].includes(`${SOURCE_ID} — ${LOCATOR}`));
  const treelist = lines.find((line) => line.startsWith('| `Treelist` |'));
  assert.ok(treelist);
  assert.doesNotMatch(treelist, /1\.13\.3|multiroot-treelist-root-filtering/);
});
