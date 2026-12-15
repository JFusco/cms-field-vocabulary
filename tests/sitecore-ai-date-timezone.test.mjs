import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog, profileMarkdown } from '../scripts/lib/catalog.mjs';
import { ROOT, readJson } from './helpers.mjs';

const SOURCE_ID = 'sitecore-ai.simple-field-types';
const LOCATOR = 'Simple field types > Date and Datetime';
const FIELD_TYPES = { locator: 'Data template field types and linked category pages', sourceId: 'sitecore-ai.field-types' };
const TIMEZONE = ' Values are displayed in the server timezone, consistent with Content Editor; Page builder tooltips and an expandable Details accordion show the local, server, and UTC times and indicate when the server timezone differs from UTC.';
const EXPECTED = { Date: 'Date input.', Datetime: 'Date-time input.' };

async function compiledProfiles() {
  const { profiles } = await compileCatalog();
  return new Map(profiles.map((profile) => [profile.id, profile]));
}

function field(profile, nativeToken) {
  const result = profile.fields.find((candidate) => candidate.nativeToken === nativeToken);
  assert.ok(result, `${profile.id}: ${nativeToken}`);
  return result;
}

function citesLocator(candidate) {
  return Object.values(candidate.claims).some((claim) => claim.evidence.some(({ locator }) => locator === LOCATOR));
}

test('SitecoreAI Date and Datetime record UTC storage and server-timezone display', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  for (const [token, input] of Object.entries(EXPECTED)) {
    const candidate = field(authoring, token);
    assert.equal(candidate.canonicalId, `sitecore-ai.authoring.current.${token}`);
    assert.deepEqual(candidate.claims.editorBehavior, {
      evidence: [FIELD_TYPES, { locator: LOCATOR, sourceId: SOURCE_ID }],
      status: 'documented',
      value: `${input}${TIMEZONE}`,
    });
    assert.deepEqual(candidate.claims.storageShape, {
      evidence: [{ locator: LOCATOR, sourceId: SOURCE_ID }],
      status: 'documented',
      value: 'Stored in UTC.',
    });
    for (const claim of ['valueShape', 'deliveryShape']) {
      assert.equal(candidate.claims[claim].status, 'undocumented', `${token}: ${claim}`);
    }
    assert.deepEqual(candidate.renderingOperations, []);
  }
  assert.equal(authoring.fields.length, 38);
});

test('the timezone locator stays off other fields and the XP and SDK profiles', async () => {
  const profiles = await compiledProfiles();
  for (const [id, profile] of profiles) {
    for (const candidate of profile.fields) {
      if (id === 'sitecore-ai.authoring.current' && candidate.nativeToken in EXPECTED) continue;
      assert.equal(citesLocator(candidate), false, `${id}: ${candidate.nativeToken}`);
      if (id !== 'sitecore-ai.authoring.current') {
        assert.doesNotMatch(String(candidate.claims.editorBehavior.value ?? ''), /server timezone|Details accordion/, `${id}: ${candidate.nativeToken}`);
      }
    }
  }
  for (const id of ['sitecore-on-prem.xp104-authoring', 'sitecore-ai.content-sdk2']) {
    for (const token of ['Date', 'Datetime']) {
      const candidate = profiles.get(id).fields.find((entry) => entry.nativeToken === token);
      if (!candidate) continue;
      assert.doesNotMatch(String(candidate.claims.storageShape.value ?? ''), /UTC/, `${id}: ${token}`);
    }
  }
});

test('the Date and Datetime locator is registered for the simple field types source', async () => {
  const locators = await readJson('sources/evidence-locators.json');
  const entry = locators.sources.find(({ sourceId }) => sourceId === SOURCE_ID);
  assert.ok(entry?.locators.some(({ locator }) => locator === LOCATOR));
});

test('platform documentation renders the qualified Date and Datetime rows', async () => {
  const authoring = (await compiledProfiles()).get('sitecore-ai.authoring.current');
  const markdown = profileMarkdown(authoring);
  const generated = await readFile(path.join(ROOT, 'docs/platforms/sitecore-ai.authoring.current.md'), 'utf8');
  assert.equal(generated, markdown);
  for (const [token, input] of Object.entries(EXPECTED)) {
    const row = markdown.split('\n').find((line) => line.startsWith(`| \`${token}\` |`));
    assert.ok(row, token);
    assert.ok(row.includes(`${input}${TIMEZONE}`), token);
    assert.ok(row.includes(`${SOURCE_ID} — ${LOCATOR}`), token);
  }
});
