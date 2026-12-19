import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog, profileMarkdown } from '../scripts/lib/catalog.mjs';
import { ROOT, readJson } from './helpers.mjs';

const SOURCE_ID = 'sitecore-ai.page-builder-text-non-text-rendering';
const LOCATOR = 'Resolved issues > Single-Line and Multi-Line Text fields rendered as non-text elements';
const URL = 'https://doc.sitecore.com/changelog/sitecoreai/10122026/page-builder-improvements-and-resolved-issues';
const QUALIFICATION = 'From the December 10, 2026 Page builder release, when the field is rendered as a non-text element such as an SVG icon, the Page builder right-hand editing panel displays its stored value and editing it updates the rendered output.';
const BASE_EVIDENCE = { locator: 'Data template field types and linked category pages', sourceId: 'sitecore-ai.field-types' };
const TEXT_FIELDS = [
  { nativeToken: 'Single-Line Text', canonicalId: 'sitecore-ai.authoring.current.SingleLineText', input: 'Single-line text input.' },
  { nativeToken: 'Multi-Line Text', canonicalId: 'sitecore-ai.authoring.current.MultiLineText', input: 'Multi-line text input.' },
];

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
  return Object.values(candidate.claims).some((claim) => claim.evidence.some(({ sourceId }) => sourceId === SOURCE_ID))
    || candidate.renderingOperations.some((operation) => (operation.evidence || []).some(({ sourceId }) => sourceId === SOURCE_ID));
}

test('Single-Line Text and Multi-Line Text record the December 10 Page builder editing qualification', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  for (const { nativeToken, canonicalId, input } of TEXT_FIELDS) {
    const text = field(authoring, nativeToken);
    assert.equal(text.canonicalId, canonicalId);
    assert.equal(text.origin, 'native');
    assert.deepEqual(text.claims.editorBehavior, {
      evidence: [BASE_EVIDENCE, { locator: LOCATOR, sourceId: SOURCE_ID }],
      status: 'documented',
      value: `${input} ${QUALIFICATION}`,
    });
    assert.equal(text.claims.nativeType.value, nativeToken);
    for (const claim of ['valueShape', 'storageShape', 'deliveryShape']) {
      assert.equal(text.claims[claim].status, 'undocumented', `${nativeToken}: ${claim}`);
      assert.deepEqual(text.claims[claim].evidence, [], `${nativeToken}: ${claim}`);
    }
    for (const claim of ['nativeType', 'typicalUse']) {
      assert.equal(text.claims[claim].evidence.some(({ sourceId }) => sourceId === SOURCE_ID), false, `${nativeToken}: ${claim}`);
    }
    assert.deepEqual(text.renderingOperations, []);
  }
  assert.equal(authoring.fields.length, 38);
});

test('the Page builder qualification stays off other authoring fields and every other profile', async () => {
  const profiles = await compiledProfiles();
  const authoring = profiles.get('sitecore-ai.authoring.current');
  const qualified = new Set(TEXT_FIELDS.map(({ nativeToken }) => nativeToken));
  for (const candidate of authoring.fields) {
    if (qualified.has(candidate.nativeToken)) continue;
    assert.equal(citesSource(candidate), false, candidate.nativeToken);
    assert.doesNotMatch(String(candidate.claims.editorBehavior.value ?? ''), /December 10, 2026|non-text element/, candidate.nativeToken);
  }
  for (const [id, profile] of profiles) {
    if (id === 'sitecore-ai.authoring.current') continue;
    for (const candidate of profile.fields) assert.equal(citesSource(candidate), false, `${id}: ${candidate.nativeToken}`);
  }
  const sdk = profiles.get('sitecore-ai.content-sdk2');
  for (const candidate of sdk.fields) {
    assert.doesNotMatch(String(candidate.claims.editorBehavior.value ?? ''), /non-text element|right-hand editing panel/, candidate.nativeToken);
  }
});

test('the release article is registered only for the authoring profile with its exact locator', async () => {
  const { sources } = await readJson('sources/official-sources.json');
  const source = sources.find(({ id }) => id === SOURCE_ID);
  assert.ok(source);
  assert.equal(source.url, URL);
  assert.deepEqual(source.profiles, ['sitecore-ai.authoring.current']);
  assert.equal(source.role, 'editor');
  assert.equal(source.locator, LOCATOR);
  assert.ok(source.extract.tokens.includes('Single-Line and Multi-Line Text fields'));
  const locators = await readJson('sources/evidence-locators.json');
  const entry = locators.sources.find(({ sourceId }) => sourceId === SOURCE_ID);
  assert.deepEqual(entry?.locators, [{ locator: LOCATOR }]);
  const index = locators.sources.find(({ sourceId }) => sourceId === 'sitecore-ai.changelog-index');
  assert.deepEqual(index?.locators, [{ locator: 'RSS item links' }]);
});

test('platform documentation renders the qualification and evidence for both text fields', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  const markdown = profileMarkdown(authoring);
  const generated = await readFile(path.join(ROOT, 'docs/platforms/sitecore-ai.authoring.current.md'), 'utf8');
  assert.equal(generated, markdown);
  const lines = markdown.split('\n');
  for (const { nativeToken, input } of TEXT_FIELDS) {
    const row = lines.find((line) => line.startsWith(`| \`${nativeToken}\` |`));
    assert.ok(row, nativeToken);
    const cells = row.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim());
    assert.equal(cells.length, 8);
    assert.equal(cells[3], `${input} ${QUALIFICATION}`);
    assert.ok(cells[7].includes(`${SOURCE_ID} — ${LOCATOR}`), nativeToken);
  }
  const richText = lines.find((line) => line.startsWith('| `Rich Text` |'));
  assert.ok(richText);
  assert.doesNotMatch(richText, /page-builder-text-non-text-rendering|non-text element/);
});
