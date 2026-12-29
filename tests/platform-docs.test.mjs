import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { compileCatalog, profileMarkdown } from '../scripts/lib/catalog.mjs';
import { ROOT } from './helpers.mjs';

// Claims that generated platform pages must expose, keyed by column header.
const RENDERED_CLAIMS = {
  'What it holds': 'valueShape',
  'Typical use': 'typicalUse',
  'Editor behavior': 'editorBehavior',
  'Storage shape': 'storageShape',
};
// The native token column renders nativeType. These claims stay catalog-only;
// their evidence still appears in the Evidence column. A new claim kind must be
// rendered or added here deliberately.
const TOKEN_CLAIM = 'nativeType';
const CATALOG_ONLY_CLAIMS = new Set(['deliveryShape']);

function splitRow(line) {
  assert.ok(line.startsWith('| ') && line.endsWith(' |'), line);
  return line.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim());
}

function unescapeCell(cell) {
  return cell.replaceAll('\\|', '|').replaceAll('&lt;', '<').replaceAll('&amp;', '&');
}

function expectedText(claim) {
  if (claim.status === 'undocumented') return 'Undocumented';
  const text = typeof claim.value === 'string' ? claim.value : JSON.stringify(claim.value);
  return text.replaceAll('\n', ' ');
}

function parseTable(markdown) {
  const lines = markdown.split('\n');
  const headerIndex = lines.findIndex((line) => line.startsWith('| Native type |'));
  assert.notEqual(headerIndex, -1, 'platform table header');
  const header = splitRow(lines[headerIndex]);
  const rows = [];
  for (const line of lines.slice(headerIndex + 2)) {
    if (!line.startsWith('|')) break;
    rows.push(splitRow(line));
  }
  return { header, rows };
}

async function generatedPages() {
  const { profiles } = await compileCatalog();
  return Promise.all(profiles.map(async (profile) => ({
    profile,
    markdown: await readFile(path.join(ROOT, 'docs/platforms', `${profile.id}.md`), 'utf8'),
  })));
}

test('every compiled claim kind is rendered or explicitly catalog-only', async () => {
  const rendered = new Set([TOKEN_CLAIM, ...Object.values(RENDERED_CLAIMS)]);
  for (const { profile } of await generatedPages()) {
    for (const field of profile.fields) {
      for (const claimName of Object.keys(field.claims)) {
        assert.ok(
          rendered.has(claimName) || CATALOG_ONLY_CLAIMS.has(claimName),
          `${profile.id}: ${field.nativeToken} claim ${claimName} has no platform column or catalog-only decision`,
        );
      }
    }
  }
});

test('generated platform rows expose each rendered claim with its full qualified text', async () => {
  for (const { profile, markdown } of await generatedPages()) {
    assert.equal(markdown, profileMarkdown(profile), `${profile.id}: generated page is stale`);
    const { header, rows } = parseTable(markdown);
    assert.equal(rows.length, profile.fields.length, `${profile.id}: one row per field`);
    const evidenceColumn = header.indexOf('Evidence');
    assert.notEqual(evidenceColumn, -1, `${profile.id}: Evidence column`);
    for (const [index, field] of profile.fields.entries()) {
      const cells = rows[index];
      const label = `${profile.id}: ${field.nativeToken}`;
      assert.equal(cells.length, header.length, `${label}: unescaped table delimiter`);
      assert.equal(unescapeCell(cells[0]), `\`${field.nativeToken}\``, label);
      for (const [column, claimName] of Object.entries(RENDERED_CLAIMS)) {
        const columnIndex = header.indexOf(column);
        assert.notEqual(columnIndex, -1, `${profile.id}: ${column} column`);
        assert.equal(unescapeCell(cells[columnIndex]), expectedText(field.claims[claimName]), `${label}: ${column}`);
      }
      const evidence = cells[evidenceColumn].split('<br>').map(unescapeCell);
      for (const [claimName, claim] of Object.entries(field.claims)) {
        for (const { sourceId, locator } of claim.evidence) {
          assert.ok(evidence.includes(`${sourceId} — ${locator}`), `${label}: ${claimName} evidence ${sourceId}`);
        }
      }
    }
  }
});

test('platform rows escape table delimiters in claim text and keep version qualifications', () => {
  const evidence = [{ sourceId: 'fixture.release', locator: 'Release notes > 2.1.0 | fixes' }];
  const claim = (value) => ({ status: 'documented', value, evidence });
  const profile = {
    id: 'fixture.profile',
    product: 'Fixture CMS',
    surface: 'authoring',
    transport: 'ui',
    version: { label: '2.x' },
    extensibility: 'closed-at-profile',
    fields: [{
      nativeToken: 'Pick|List',
      claims: {
        nativeType: claim('Pick|List'),
        valueShape: claim({ kind: 'string' }),
        typicalUse: { status: 'undocumented', value: null, evidence: [] },
        editorBehavior: claim('From Fixture CMS 2.1.0, pipe-separated (a|b)\nsources filter root nodes.'),
        storageShape: claim('Stored as a|b'),
        deliveryShape: { status: 'undocumented', value: null, evidence: [] },
      },
      renderingOperations: [],
    }],
  };
  const { header, rows } = parseTable(profileMarkdown(profile));
  assert.equal(rows.length, 1);
  const [cells] = rows;
  assert.equal(cells.length, header.length);
  assert.equal(cells[0], '`Pick\\|List`');
  assert.equal(cells[header.indexOf('What it holds')], '{"kind":"string"}');
  assert.equal(cells[header.indexOf('Typical use')], 'Undocumented');
  assert.equal(
    cells[header.indexOf('Editor behavior')],
    'From Fixture CMS 2.1.0, pipe-separated (a\\|b) sources filter root nodes.',
  );
  assert.equal(cells[header.indexOf('Storage shape')], 'Stored as a\\|b');
  assert.equal(cells[header.indexOf('Evidence')], 'fixture.release — Release notes > 2.1.0 \\| fixes');
});

test('platform rows escape raw HTML in prose so generic signatures render literally', () => {
  const evidence = [{ sourceId: 'fixture.builtins', locator: 'Types > ContentReference<T> property type' }];
  const claim = (value) => ({ status: 'documented', value, evidence });
  const profile = {
    id: 'fixture.profile',
    product: 'Fixture CMS',
    surface: 'authoring',
    transport: 'ui',
    version: { label: '2.x' },
    extensibility: 'closed-at-profile',
    fields: [{
      nativeToken: 'List<T>',
      claims: {
        nativeType: claim('List<T>'),
        valueShape: claim({ kind: 'string' }),
        typicalUse: { status: 'undocumented', value: null, evidence: [] },
        editorBehavior: claim('Settings configured with TinyMceConfiguration.For<T>() & defaults apply.'),
        storageShape: { status: 'undocumented', value: null, evidence: [] },
        deliveryShape: { status: 'undocumented', value: null, evidence: [] },
      },
      renderingOperations: [],
    }],
  };
  const { header, rows } = parseTable(profileMarkdown(profile));
  const [cells] = rows;
  assert.equal(cells[0], '`List<T>`');
  assert.equal(
    cells[header.indexOf('Editor behavior')],
    'Settings configured with TinyMceConfiguration.For&lt;T>() &amp; defaults apply.',
  );
  assert.equal(cells[header.indexOf('Evidence')], 'fixture.builtins — Types > ContentReference&lt;T> property type');
});

test('platform rows keep generic type arguments visible instead of emitting raw HTML', () => {
  const evidence = [{ sourceId: 'fixture.release', locator: 'Release notes > ContentReference<T> & fixes' }];
  const claim = (value) => ({ status: 'documented', value, evidence });
  const profile = {
    id: 'fixture.generic',
    product: 'Fixture CMS',
    surface: 'authoring',
    transport: 'ui',
    version: { label: '2.x' },
    extensibility: 'closed-at-profile',
    fields: [{
      nativeToken: 'ContentReference<T>',
      claims: {
        nativeType: claim('ContentReference<T>'),
        valueShape: claim({ kind: 'reference' }),
        typicalUse: { status: 'undocumented', value: null, evidence: [] },
        editorBehavior: claim('Settings from TinyMceConfiguration.For<T>() apply to A & B.'),
        storageShape: { status: 'undocumented', value: null, evidence: [] },
        deliveryShape: { status: 'undocumented', value: null, evidence: [] },
      },
      renderingOperations: [],
    }],
  };
  const { header, rows } = parseTable(profileMarkdown(profile));
  const [cells] = rows;
  assert.equal(cells[0], '`ContentReference<T>`');
  assert.equal(
    cells[header.indexOf('Editor behavior')],
    'Settings from TinyMceConfiguration.For&lt;T>() apply to A &amp; B.',
  );
  assert.equal(cells[header.indexOf('Evidence')], 'fixture.release — Release notes > ContentReference&lt;T> &amp; fixes');
  assert.doesNotMatch(cells.slice(1).join(' '), /<(?!br>)/);
});
