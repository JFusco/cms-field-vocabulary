import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog } from '../scripts/lib/catalog.mjs';
import { ROOT, loadRuntime } from './helpers.mjs';

const PROFILE_ID = 'optimizely-saas.cms-api-v1';
const DATA_TYPES = { sourceId: 'optimizely-saas.content-types', locator: 'Properties > Data types' };
const VALIDATION_FIELDS = { sourceId: 'optimizely-saas.content-types', locator: 'Properties > Validation fields' };
const PROPERTY_TYPES = { sourceId: 'optimizely-saas.content-types', locator: 'Property types' };
const RELEASE_NOTES = 'optimizely-saas.release-notes-index';
const RICH_TEXT_MEDIA = 'November 10 > Insert images and video from CMS or Optimizely DAM in rich text';
const RICH_TEXT_CONFIGURATIONS = 'November 18 > Create your own rich-text editor configurations';
const FORMAT = { sourceId: 'optimizely-saas.content-types', locator: 'Properties > format' };
const NESTING_LIMITS = { sourceId: 'optimizely-saas.content-types', locator: 'Nesting limits' };
const STRING_FIX = { sourceId: RELEASE_NOTES, locator: 'November 18 > Bug fixes' };
const TEXT_AREA = { sourceId: RELEASE_NOTES, locator: 'December 9 > Edit plain text in a multi-line text field' };
const LIST_INDEXING_FIX = { sourceId: RELEASE_NOTES, locator: 'December 9 > Bug fixes > CMS-53303' };
const LINK_FRAGMENT_FIX = { sourceId: RELEASE_NOTES, locator: 'December 9 > Bug fixes > CMS-58884' };
const LINK_FRAGMENT_RULE = /CMS REST API v1 keeps a URL fragment, such as #section, on an internal cms:\/\/content\/CONTENT_KEY link when content is created or updated, and a merge patch that changes a different property no longer removes a stored fragment\.$/;
const SAVE_RULE = /whole item is checked on every save.*unrelated edit.*400 Bad Request with the path of the field/;

async function profile(id = PROFILE_ID) {
  const compiled = await compileCatalog();
  const result = compiled.profiles.find((candidate) => candidate.id === id);
  assert.ok(result);
  return result;
}

function field(candidateProfile, nativeToken) {
  const result = candidateProfile.fields.find((candidate) => candidate.nativeToken === nativeToken);
  assert.ok(result, nativeToken);
  return result;
}

test('CMS SaaS API URL values are documented strings with a direct operation', async () => {
  const url = field(await profile(), 'url');
  assert.deepEqual(url.claims.valueShape, {
    status: 'documented',
    value: { kind: 'string', nullable: true },
    evidence: [DATA_TYPES],
  });
  assert.deepEqual(url.renderingOperations.map(({ operation, authority, prohibitionCodes }) => ({
    operation,
    authority,
    prohibitionCodes,
  })), [{ operation: 'direct', authority: 'contract-derived', prohibitionCodes: [] }]);
});

test('CMS SaaS API Content documents composition without asserting a wire shape', async () => {
  const content = field(await profile(), 'content');
  for (const claim of ['valueShape', 'storageShape', 'deliveryShape']) {
    assert.deepEqual(content.claims[claim], { status: 'undocumented', value: null, evidence: [] }, claim);
  }
  assert.deepEqual(content.renderingOperations, []);
  assert.deepEqual(content.claims.typicalUse, {
    status: 'documented',
    value: 'Composition of another content item, inline or referenced.',
    evidence: [DATA_TYPES],
  });
  assert.match(content.claims.editorBehavior.value, /restrictedTypes takes priority over allowedTypes/);
  assert.deepEqual(content.claims.editorBehavior.evidence, [VALIDATION_FIELDS, DATA_TYPES, NESTING_LIMITS]);
});

test('CMS SaaS API resolver selection reflects the corrected URL and Content contracts', async () => {
  const { resolveFieldContracts } = await loadRuntime();
  const selected = resolveFieldContracts({
    profileId: PROFILE_ID,
    fieldIds: [`${PROFILE_ID}.url`, `${PROFILE_ID}.content`],
    agentProfile: 'react-nextjs',
  });
  const byToken = new Map(selected.contracts.map((contract) => [contract.nativeToken, contract]));
  assert.equal(byToken.get('content').valueShape, null);
  assert.deepEqual(byToken.get('content').operations, []);
  assert.deepEqual(byToken.get('url').valueShape, { kind: 'string', nullable: true });
  assert.deepEqual(byToken.get('url').operations.map(({ operation }) => operation), ['direct']);
});

test('CMS SaaS API rich text documents media and editor configurations without a delivery shape', async () => {
  const apiProfile = await profile();
  assert.equal(apiProfile.fields.length, 14);
  const richText = field(apiProfile, 'richText');
  assert.deepEqual(richText.claims.valueShape, {
    status: 'documented',
    value: { kind: 'rich-text', nullable: true },
    evidence: [PROPERTY_TYPES],
  });
  assert.match(richText.claims.editorBehavior.value, /pick an Optimizely DAM asset when DAM is configured/);
  assert.match(richText.claims.editorBehavior.value, /named TinyMCE configurations/);
  assert.match(richText.claims.editorBehavior.value, /Minimal, Standard and Expanded configurations cannot be edited or deleted/);
  assert.match(richText.claims.editorBehavior.value, /configuration in use cannot be deleted/);
  assert.deepEqual(richText.claims.editorBehavior.evidence, [
    PROPERTY_TYPES,
    { sourceId: RELEASE_NOTES, locator: RICH_TEXT_MEDIA },
    { sourceId: RELEASE_NOTES, locator: RICH_TEXT_CONFIGURATIONS },
  ]);
  assert.match(richText.claims.storageShape.value, /cms:\/\/content reference in an img src or a video source src/);
  assert.deepEqual(richText.claims.storageShape.evidence, [
    PROPERTY_TYPES,
    { sourceId: RELEASE_NOTES, locator: `${RICH_TEXT_MEDIA} > DAM assets in rich text` },
    { sourceId: RELEASE_NOTES, locator: `${RICH_TEXT_MEDIA} > Optimizely Graph and the Content Management API` },
    LINK_FRAGMENT_FIX,
  ]);
  assert.deepEqual(richText.claims.deliveryShape, { status: 'undocumented', value: null, evidence: [] });

  for (const sdkProfileId of ['optimizely-saas.sdk-2', 'optimizely-saas.sdk-3', 'optimizely-saas.sdk-3-1']) {
    const sdkRichText = field(await profile(sdkProfileId), 'richText');
    const citedSources = Object.values(sdkRichText.claims).flatMap((claim) => claim.evidence.map(({ sourceId }) => sourceId));
    assert.ok(!citedSources.includes(RELEASE_NOTES), sdkProfileId);
  }
});

test('CMS SaaS API composition documents a Visual Builder layout without asserting a wire shape', async () => {
  const candidateProfile = await profile();
  const composition = field(candidateProfile, 'composition');
  assert.equal(composition.canonicalId, `${PROFILE_ID}.composition`);
  for (const claim of ['valueShape', 'storageShape', 'deliveryShape']) {
    assert.deepEqual(composition.claims[claim], { status: 'undocumented', value: null, evidence: [] }, claim);
  }
  assert.deepEqual(composition.renderingOperations, []);
  assert.deepEqual(composition.claims.typicalUse, {
    status: 'documented',
    value: 'Visual Builder layout with the content it contains, supported only on content types with the _experience base type and not as an array item.',
    evidence: [DATA_TYPES],
  });
  assert.match(composition.claims.editorBehavior.value, /^format names the layout type to use\./);
  assert.match(composition.claims.editorBehavior.value, /restrictedTypes takes priority over allowedTypes/);
  assert.deepEqual(composition.claims.editorBehavior.evidence, [FORMAT, VALIDATION_FIELDS, DATA_TYPES, NESTING_LIMITS]);
  // The built-in content-type composition setting also covers section types; the property does not.
  assert.doesNotMatch(JSON.stringify(composition.claims), /section/i);
  assert.notDeepEqual(composition.claims, field(candidateProfile, 'content').claims);
  assert.notDeepEqual(composition.claims, field(candidateProfile, 'component').claims);
});

test('CMS SaaS API resolver selects composition with no value shape or operations', async () => {
  const { resolveFieldContracts } = await loadRuntime();
  const selected = resolveFieldContracts({
    profileId: PROFILE_ID,
    fieldIds: [`${PROFILE_ID}.composition`],
    agentProfile: 'react-nextjs',
  });
  assert.deepEqual(selected.contracts.map(({ nativeToken }) => nativeToken), ['composition']);
  assert.equal(selected.contracts[0].valueShape, null);
  assert.deepEqual(selected.contracts[0].operations, []);
});

test('CMS SaaS API string editor documents length and pattern constraints and the minimum-length fix', async () => {
  const string = field(await profile(), 'string');
  assert.match(string.claims.editorBehavior.value, /^Text editor refined by format and constraints: minLength and maxLength bound the character length, and pattern requires a regular-expression match\./);
  assert.match(string.claims.editorBehavior.value, /minimum but no maximum length accepts text of any length instead of being capped at 255 characters/);
  assert.match(string.claims.editorBehavior.value, /Min Length field/);
  assert.match(string.claims.editorBehavior.value, /keeps a minimum length set through the REST API/);
  assert.deepEqual(string.claims.editorBehavior.evidence, [PROPERTY_TYPES, VALIDATION_FIELDS, STRING_FIX, TEXT_AREA]);
  assert.deepEqual(string.claims.valueShape, { status: 'documented', value: { kind: 'string', nullable: true }, evidence: [PROPERTY_TYPES] });
  assert.deepEqual(string.claims.storageShape, { status: 'documented', value: 'String.', evidence: [PROPERTY_TYPES] });
  assert.deepEqual(string.claims.deliveryShape, { status: 'undocumented', value: null, evidence: [] });
});

test('CMS SaaS API nesting limits are cited per field without changing shapes or the request-body limit', async () => {
  const apiProfile = await profile();
  assert.equal(apiProfile.fields.length, 14);
  const expected = {
    json: { pattern: /Values can be nested at most eight levels deep\./, evidence: [PROPERTY_TYPES, DATA_TYPES, NESTING_LIMITS] },
    content: { pattern: /Nested blocks are limited to eight levels.*shared block or shared section counts as one level/, evidence: [VALIDATION_FIELDS, DATA_TYPES, NESTING_LIMITS] },
    component: { pattern: /^Component selection requiring contentType\. Nested blocks are limited to eight levels/, evidence: [PROPERTY_TYPES, NESTING_LIMITS] },
    array: { pattern: /Arrays of components count toward the eight-level limit on nested blocks/, evidence: [PROPERTY_TYPES, NESTING_LIMITS, VALIDATION_FIELDS, LIST_INDEXING_FIX] },
    composition: { pattern: /can be nested at most four levels deep/, evidence: [FORMAT, VALIDATION_FIELDS, DATA_TYPES, NESTING_LIMITS] },
  };
  for (const [nativeToken, { pattern, evidence }] of Object.entries(expected)) {
    const candidate = field(apiProfile, nativeToken);
    assert.match(candidate.claims.editorBehavior.value, pattern, nativeToken);
    assert.match(candidate.claims.editorBehavior.value, SAVE_RULE, nativeToken);
    assert.doesNotMatch(candidate.claims.editorBehavior.value, /\b64\b/, nativeToken);
    assert.deepEqual(candidate.claims.editorBehavior.evidence, evidence, nativeToken);
  }
  assert.deepEqual(field(apiProfile, 'json').claims.storageShape, { status: 'documented', value: 'JSON value.', evidence: [PROPERTY_TYPES] });
  assert.deepEqual(field(apiProfile, 'array').claims.valueShape, {
    status: 'documented',
    value: { kind: 'array', nullable: true, itemKind: 'property-defined' },
    evidence: [PROPERTY_TYPES],
  });
  assert.deepEqual(field(apiProfile, 'component').claims.storageShape, { status: 'documented', value: 'Embedded component value.', evidence: [PROPERTY_TYPES] });
  for (const nativeToken of ['json', 'array', 'component']) {
    assert.deepEqual(field(apiProfile, nativeToken).claims.deliveryShape, { status: 'undocumented', value: null, evidence: [] }, nativeToken);
  }
  for (const sdkProfileId of ['optimizely-saas.sdk-2', 'optimizely-saas.sdk-3', 'optimizely-saas.sdk-3-1']) {
    const cited = (await profile(sdkProfileId)).fields.flatMap((candidate) => Object.values(candidate.claims).flatMap((claim) => claim.evidence));
    assert.ok(!cited.some(({ locator }) => locator === NESTING_LIMITS.locator || locator === STRING_FIX.locator), sdkProfileId);
  }
});

test('CMS SaaS API December 9 qualifications cite exact release-note locators without changing shapes or tokens', async () => {
  const apiProfile = await profile();
  assert.deepEqual(apiProfile.fields.map(({ nativeToken }) => nativeToken).sort(), [
    'array', 'boolean', 'component', 'composition', 'content', 'contentReference', 'dateTime',
    'float', 'integer', 'json', 'link', 'richText', 'string', 'url',
  ]);

  const string = field(apiProfile, 'string');
  assert.match(string.claims.editorBehavior.value, /Since the December 9 release, setting Editor to Text area in the User Interface settings of a String or Long string text property gives editors a multi-line plain text field instead of a single line\.$/);
  assert.deepEqual(string.claims.editorBehavior.evidence, [PROPERTY_TYPES, VALIDATION_FIELDS, STRING_FIX, TEXT_AREA]);
  assert.deepEqual(string.claims.storageShape, { status: 'documented', value: 'String.', evidence: [PROPERTY_TYPES] });

  const array = field(apiProfile, 'array');
  assert.match(array.claims.editorBehavior.value, /Since the December 9 release, Settings > Content Types shows the Indexing Type setting, renamed from Property Indexing Type, for list properties such as number, text and date lists\.$/);
  assert.deepEqual(array.claims.editorBehavior.evidence, [PROPERTY_TYPES, NESTING_LIMITS, VALIDATION_FIELDS, LIST_INDEXING_FIX]);
  assert.deepEqual(array.claims.storageShape, { status: 'documented', value: 'Array.', evidence: [PROPERTY_TYPES] });

  const url = field(apiProfile, 'url');
  assert.match(url.claims.storageShape.value, /^URL value\. /);
  assert.match(url.claims.storageShape.value, LINK_FRAGMENT_RULE);
  assert.deepEqual(url.claims.storageShape.evidence, [PROPERTY_TYPES, DATA_TYPES, LINK_FRAGMENT_FIX]);
  assert.deepEqual(url.claims.editorBehavior, { status: 'documented', value: 'URL selector/input.', evidence: [PROPERTY_TYPES] });

  const richText = field(apiProfile, 'richText');
  assert.match(richText.claims.storageShape.value, LINK_FRAGMENT_RULE);
  assert.equal(richText.claims.editorBehavior.evidence.some(({ locator }) => locator.startsWith('December 9')), false);

  const december = new Set([TEXT_AREA.locator, LIST_INDEXING_FIX.locator, LINK_FRAGMENT_FIX.locator]);
  const citing = apiProfile.fields
    .flatMap((candidate) => Object.entries(candidate.claims)
      .filter(([, claim]) => claim.evidence.some(({ locator }) => december.has(locator)))
      .map(([claimName]) => `${candidate.nativeToken}.${claimName}`))
    .sort();
  assert.deepEqual(citing, ['array.editorBehavior', 'richText.storageShape', 'string.editorBehavior', 'url.storageShape']);
  // The link data type is not named by the fragment fix and keeps its original claims.
  assert.deepEqual(field(apiProfile, 'link').claims.storageShape, { status: 'documented', value: 'Link value.', evidence: [PROPERTY_TYPES] });

  for (const sdkProfileId of ['optimizely-saas.sdk-2', 'optimizely-saas.sdk-3', 'optimizely-saas.sdk-3-1']) {
    const cited = (await profile(sdkProfileId)).fields.flatMap((candidate) => Object.values(candidate.claims).flatMap((claim) => claim.evidence));
    assert.ok(!cited.some(({ locator }) => december.has(locator)), sdkProfileId);
  }
});

test('CMS SaaS API platform page shows the December 9 qualifications in their generated rows', async () => {
  const markdown = await readFile(path.join(ROOT, 'docs/platforms', `${PROFILE_ID}.md`), 'utf8');
  const lines = markdown.split('\n');
  const header = lines.find((line) => line.startsWith('| Native type |')).slice(1, -1).split('|').map((cell) => cell.trim());
  const cellsFor = (nativeToken) => {
    const row = lines.find((line) => line.startsWith(`| \`${nativeToken}\` |`));
    assert.ok(row, nativeToken);
    const cells = row.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim());
    assert.equal(cells.length, header.length, nativeToken);
    return (column) => cells[header.indexOf(column)].replaceAll('\\|', '|');
  };
  const citation = ({ sourceId, locator }) => `${sourceId} — ${locator}`;

  const string = cellsFor('string');
  assert.match(string('Editor behavior'), /Since the December 9 release, setting Editor to Text area in the User Interface settings of a String or Long string text property gives editors a multi-line plain text field instead of a single line\.$/);
  assert.ok(string('Evidence').split('<br>').includes(citation(TEXT_AREA)));

  const array = cellsFor('array');
  assert.match(array('Editor behavior'), /Since the December 9 release, Settings > Content Types shows the Indexing Type setting, renamed from Property Indexing Type, for list properties such as number, text and date lists\.$/);
  assert.ok(array('Evidence').split('<br>').includes(citation(LIST_INDEXING_FIX)));

  for (const nativeToken of ['url', 'richText']) {
    const cell = cellsFor(nativeToken);
    assert.match(cell('Storage shape'), /Since the December 9 release, the CMS REST API v1 keeps a URL fragment/, nativeToken);
    assert.match(cell('Storage shape'), LINK_FRAGMENT_RULE, nativeToken);
    assert.ok(cell('Evidence').split('<br>').includes(citation(LINK_FRAGMENT_FIX)), nativeToken);
  }
  const link = cellsFor('link');
  assert.equal(link('Storage shape'), 'Link value.');
  assert.ok(!link('Evidence').includes('December 9'));
});
