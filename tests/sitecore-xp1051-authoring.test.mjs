import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog, profileMarkdown } from '../scripts/lib/catalog.mjs';
import { ROOT, readJson } from './helpers.mjs';

const PROFILE_ID = 'sitecore-on-prem.xp1051-authoring';
const GUIDE_ID = 'sitecore-xp105.simple-field-types';
const RELEASE_ID = 'sitecore-xp1051.release-notes';
const GUIDE_LOCATOR = 'Simple and List field type sections';
const RELEASE_LOCATOR = 'Sitecore Experience Platform 10.5.1 rev. 014917 (2026-12-23) > Resolved issues';
const release = (issue) => ({ sourceId: RELEASE_ID, locator: `${RELEASE_LOCATOR} > Content Editor > ${issue}` });

const QUALIFIED = {
  'Rich Text': {
    value: 'Show Editor opens the Rich Text Editor. From Sitecore XP 10.5.1, XHTML validation accepts valid WAI-ARIA attributes without reporting validation errors, and the Strip Span Elements option in the Format Stripper removes <span> elements immediately after content is pasted from Microsoft Word with Paste from Word.',
    evidence: [
      { sourceId: GUIDE_ID, locator: 'The Rich Text field type' },
      release('PDXP-30095'),
      release('PDXP-27275'),
    ],
  },
  'Multilist with Search': {
    value: 'Shows search results as selectable items. From Sitecore XP 10.5.1, results are in the language being edited, without unrelated items when content exists in several languages.',
    evidence: [
      { sourceId: GUIDE_ID, locator: 'The List field types > The Multilist with Search field type' },
      release('PDXP-31039'),
    ],
  },
};

async function authoringProfile() {
  const { profiles } = await compileCatalog();
  const profile = profiles.find(({ id }) => id === PROFILE_ID);
  assert.ok(profile);
  return profile;
}

test('XP 10.5.1 authoring is a pinned open profile with its own two sources', async () => {
  const profile = await authoringProfile();
  assert.deepEqual(profile.version, { mode: 'pinned', label: 'XP 10.5.1' });
  assert.equal(profile.surface, 'authoring');
  assert.equal(profile.extensibility, 'open');
  assert.deepEqual(profile.sourceIds, [GUIDE_ID, RELEASE_ID]);

  const { sources } = await readJson('sources/official-sources.json');
  const guide = sources.find(({ id }) => id === GUIDE_ID);
  assert.equal(guide.url, 'https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/the-simple-field-types.html');
  assert.deepEqual(guide.version, { mode: 'pinned-version', value: 'XP 10.5' });
  assert.deepEqual([...guide.extract.tokens].sort(), profile.fields.map(({ nativeToken }) => nativeToken).sort());
  const notes = sources.find(({ id }) => id === RELEASE_ID);
  assert.equal(notes.url, 'https://developers.sitecore.com/downloads/Sitecore_Experience_Platform/105/Sitecore_Experience_Platform_105_Update1/Release_Notes');
  assert.deepEqual(notes.version, { mode: 'pinned-version', value: 'XP 10.5.1' });
  assert.equal(notes.locator, RELEASE_LOCATOR);
  for (const source of [guide, notes]) assert.deepEqual(source.profiles, [PROFILE_ID], source.id);
});

test('XP 10.5.1 editor fixes pair each release row with its field heading', async () => {
  const profile = await authoringProfile();
  for (const [nativeToken, expected] of Object.entries(QUALIFIED)) {
    const field = profile.fields.find((candidate) => candidate.nativeToken === nativeToken);
    assert.deepEqual(field.claims.editorBehavior, { status: 'documented', ...expected }, nativeToken);
  }
});

test('XP 10.5.1 release evidence stays off every field the notes do not name', async () => {
  const profile = await authoringProfile();
  for (const field of profile.fields) {
    assert.deepEqual(
      field.claims.nativeType.evidence,
      [{ sourceId: GUIDE_ID, locator: GUIDE_LOCATOR }],
      field.nativeToken,
    );
    for (const claim of ['valueShape', 'typicalUse', 'storageShape', 'deliveryShape']) {
      assert.equal(field.claims[claim].status, 'undocumented', `${field.nativeToken}.${claim}`);
    }
    assert.deepEqual(field.renderingOperations, [], field.nativeToken);
    if (field.nativeToken in QUALIFIED) continue;
    assert.equal(field.claims.editorBehavior.status, 'undocumented', field.nativeToken);
  }
});

test('the Insert Sitecore Link fix is noted without a field claim', async () => {
  const profile = await authoringProfile();
  assert.ok(profile.notes.some((note) => note.includes('PDXP-875') && note.includes('without naming a native field type')));
  assert.doesNotMatch(JSON.stringify(profile.fields), /PDXP-875|Insert Sitecore Link/);
});

test('the XP 10.5.1 platform page shows both qualified editor claims and their evidence', async () => {
  const profile = await authoringProfile();
  const page = await readFile(path.join(ROOT, 'docs/platforms', `${PROFILE_ID}.md`), 'utf8');
  assert.equal(page, profileMarkdown(profile));
  assert.match(page, /^- Version: XP 10\.5\.1$/m);
  for (const [nativeToken, { value, evidence }] of Object.entries(QUALIFIED)) {
    const row = page.split('\n').find((line) => line.startsWith(`| \`${nativeToken}\` |`));
    const cells = row.slice(1, -1).split('|').map((cell) => cell.trim());
    assert.equal(cells[3], value.replaceAll('<', '&lt;'), nativeToken);
    for (const { sourceId, locator } of evidence) assert.ok(cells[7].includes(`${sourceId} — ${locator}`), locator);
  }
});
