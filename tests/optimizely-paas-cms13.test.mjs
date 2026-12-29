import assert from 'node:assert/strict';
import test from 'node:test';
import { compileCatalog } from '../scripts/lib/catalog.mjs';

async function profile() {
  const compiled = await compileCatalog();
  const result = compiled.profiles.find((candidate) => candidate.id === 'optimizely-paas.cms13-model');
  assert.ok(result);
  return result;
}

function field(candidateProfile, nativeToken) {
  const result = candidateProfile.fields.find((candidate) => candidate.nativeToken === nativeToken);
  assert.ok(result, nativeToken);
  return result;
}

test('CMS 13 model vocabulary excludes obsolete and editor-only tokens', async () => {
  const candidate = await profile();
  assert.deepEqual(candidate.fields.map(({ nativeToken }) => nativeToken), [
    'Blob',
    'Boolean',
    'ContentArea',
    'ContentReference',
    'ContentReference<T>',
    'ContentReferenceList',
    'DateTime',
    'Double',
    'Int',
    'LinkItem',
    'LinkItemCollection',
    'PageType',
    'String',
    'Url',
    'XhtmlString',
  ]);
  for (const excluded of ['PageReference', 'SelectOne', 'SelectMany', 'AutoSuggestion']) {
    assert.equal(candidate.fields.some(({ nativeToken }) => nativeToken === excluded), false, excluded);
  }
});

test('CMS 13 rendering implications preserve value shapes and official constraints', async () => {
  const candidate = await profile();
  const richText = field(candidate, 'XhtmlString');
  assert.equal(richText.claims.valueShape.value.kind, 'rich-text');
  assert.ok(richText.renderingOperations[0].prohibitionCodes.includes('coerce-rich-text-to-plain-string'));
  assert.equal(richText.renderingOperations[0].nullHandling, 'preserve');

  assert.deepEqual(field(candidate, 'String').renderingOperations[0].constraintKeys, ['StringLength']);
  for (const token of ['Int', 'DateTime', 'Double']) {
    assert.deepEqual(field(candidate, token).renderingOperations[0].constraintKeys, ['Range']);
  }
  for (const token of ['ContentArea', 'ContentReference', 'ContentReference<T>', 'ContentReferenceList']) {
    assert.deepEqual(field(candidate, token).renderingOperations[0].constraintKeys, ['AllowedTypes']);
  }
  assert.equal(field(candidate, 'Url').claims.valueShape.value.kind, 'object');
  assert.ok(field(candidate, 'LinkItem').renderingOperations[0].prohibitionCodes.includes('flatten-link-object'));
});

test('CMS 13 model claims do not absorb storage or delivery surfaces', async () => {
  const candidate = await profile();
  for (const candidateField of candidate.fields) {
    assert.equal(candidateField.claims.storageShape.status, 'undocumented');
    assert.equal(candidateField.claims.deliveryShape.status, 'undocumented');
  }
});

test('CMS 13 model XhtmlString editor claim is qualified to CMS Core 13.7.0', async () => {
  const xhtml = field(await profile(), 'XhtmlString');
  const editor = xhtml.claims.editorBehavior;
  assert.equal(editor.status, 'documented');
  assert.match(editor.value, /^TinyMCE HTML editor\. /);
  assert.match(editor.value, /From EPiServer\.CMS\.Core 13\.7\.0, image and video buttons insert media from CMS or Optimizely DAM/);
  assert.match(editor.value, /dragged or pasted images upload to CMS before insertion/);
  assert.deepEqual(editor.evidence, [
    { sourceId: 'optimizely-paas.cms13-builtins', locator: 'Common property types' },
    {
      sourceId: 'optimizely-paas.cms13-release-notes-index',
      locator: 'CMS Core > November 18—13.7.0 > Enhancements',
    },
    {
      sourceId: 'optimizely-paas.cms13-release-notes-index',
      locator: 'CMS Core > December 15—13.8.0 > Bug fixes > CMS-57716',
    },
    {
      sourceId: 'optimizely-paas.cms13-release-notes-index',
      locator: 'CMS Core > December 15—13.8.0 > Bug fixes > CMS-58371',
    },
  ]);
  assert.deepEqual(xhtml.claims.valueShape.value, { kind: 'rich-text', nullable: true });
  assert.equal(xhtml.claims.storageShape.status, 'undocumented');
  assert.equal(xhtml.claims.deliveryShape.status, 'undocumented');
  assert.deepEqual(
    xhtml.renderingOperations.map(({ operation, nullHandling, prohibitionCodes }) => ({
      operation,
      nullHandling,
      prohibitionCodes,
    })),
    [{ operation: 'pass-through', nullHandling: 'preserve', prohibitionCodes: ['coerce-rich-text-to-plain-string'] }],
  );
});

const release1380 = (bug) => ({
  sourceId: 'optimizely-paas.cms13-release-notes-index',
  locator: `CMS Core > December 15—13.8.0 > Bug fixes > ${bug}`,
});

test('CMS 13 admin XHTML editor claim is qualified to CMS Core 13.7.0', async () => {
  const compiled = await compileCatalog();
  const admin = compiled.profiles.find((candidate) => candidate.id === 'optimizely-paas.cms13-admin');
  assert.ok(admin);
  const xhtml = field(admin, 'XHTML string (>255)');
  const editor = xhtml.claims.editorBehavior;
  assert.equal(editor.status, 'documented');
  assert.match(editor.value, /From EPiServer\.CMS\.Core 13\.7\.0, image and video buttons insert media from CMS or Optimizely DAM/);
  assert.match(editor.value, /dragged or pasted images upload to CMS before insertion/);
  assert.deepEqual(editor.evidence, [
    { sourceId: 'optimizely-paas.cms13-text-property', locator: 'Text Type > XHTML string (>255)' },
    {
      sourceId: 'optimizely-paas.cms13-release-notes-index',
      locator: 'CMS Core > November 18—13.7.0 > Enhancements',
    },
    release1380('CMS-57716'),
    release1380('CMS-58371'),
  ]);
  assert.deepEqual(xhtml.claims.valueShape.value, { kind: 'rich-text', nullable: true });
  assert.equal(xhtml.claims.storageShape.status, 'undocumented');
  assert.equal(xhtml.claims.deliveryShape.status, 'undocumented');
});

test('CMS 13 admin Content Reference inherited-type checks are qualified to CMS Core 13.7.1', async () => {
  const compiled = await compileCatalog();
  const admin = compiled.profiles.find((candidate) => candidate.id === 'optimizely-paas.cms13-admin');
  assert.ok(admin);
  const release = {
    sourceId: 'optimizely-paas.cms13-release-notes-index',
    locator: 'CMS Core > December 1—13.7.1 > Bug fixes > CMS-58664',
  };
  const reference = field(admin, 'Content Reference');
  const editor = reference.claims.editorBehavior;
  assert.equal(editor.status, 'documented');
  assert.match(editor.value, /^Content selector\. A typed Reference Type limits the picker to matching content types; a global contract also offers connected types that implement that contract\. /);
  assert.match(
    editor.value,
    /From EPiServer\.CMS\.Core 13\.7\.1, content picker, save and drag-and-drop checks recognize content whose type inherits from a concrete allowed content type/,
  );
  assert.match(editor.value, /Restricted Content Types still apply/);
  assert.match(editor.value, /inherited type that a restricted property disallows fails validation on its next save/);
  assert.match(editor.value, /Content Reference is the only Content Type option available for elements\.$/);
  assert.deepEqual(editor.evidence, [
    { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Select global contracts for typed content reference properties' },
    { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Content Type > Note following Content Reference' },
    { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Configure Content property > Allowed Content Types' },
    { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Configure Content property > Restricted Content Types' },
    release,
    release1380('CMS-58090'),
  ]);
  assert.deepEqual(reference.claims.valueShape.value, { kind: 'reference', nullable: true });
  assert.equal(
    reference.claims.deliveryShape.value,
    'Optimizely Graph returns the full typed object for a specific Reference Type, but only contentLink when Reference Type is Any with allowed content types.',
  );
  assert.equal(reference.claims.storageShape.status, 'undocumented');

  for (const token of ['Content Area', 'Content Area Item', 'Block']) {
    const excluded = field(admin, token);
    assert.doesNotMatch(excluded.claims.editorBehavior.value, /13\.7\.1|inherits/, token);
    for (const claim of Object.values(excluded.claims)) {
      assert.equal(
        (claim.evidence ?? []).some(({ locator }) => locator === release.locator),
        false,
        token,
      );
    }
  }
});

const INHERITED_TYPE_RELEASE = {
  sourceId: 'optimizely-paas.cms13-release-notes-index',
  locator: 'CMS Core > December 1—13.7.1 > Bug fixes > CMS-58664',
};
const BUILTINS_TABLE = {
  sourceId: 'optimizely-paas.cms13-builtins',
  locator: 'Common property types; Work with other content; ContentReference<T> property type',
};
const ALLOWED_TYPES_ATTRIBUTE = { sourceId: 'optimizely-paas.cms13-property-attributes', locator: 'Available attributes' };
const GENERIC_REFERENCE = { sourceId: 'optimizely-paas.cms13-builtins', locator: 'ContentReference<T> property type' };

test('CMS 13 model AllowedTypes editor claims are qualified to CMS Core 13.7.1', async () => {
  const candidate = await profile();
  const expected = {
    ContentArea: ['Content area editor.', ALLOWED_TYPES_ATTRIBUTE],
    ContentReference: ['Content picker; UI hints can constrain the selectable media kind.', ALLOWED_TYPES_ATTRIBUTE],
    'ContentReference<T>': [
      'Content picker constrained by the generic content type and optional AllowedTypes attribute.',
      GENERIC_REFERENCE,
    ],
    ContentReferenceList: ['Content picker with drag-and-drop support.', ALLOWED_TYPES_ATTRIBUTE],
  };
  for (const [token, [prefix, mapping]] of Object.entries(expected)) {
    const candidateField = field(candidate, token);
    const editor = candidateField.claims.editorBehavior;
    assert.equal(editor.status, 'documented', token);
    assert.ok(editor.value.startsWith(`${prefix} From EPiServer.CMS.Core 13.7.1, `), token);
    assert.match(
      editor.value,
      /content pickers, saving and drag and drop accept content whose type inherits from a concrete allowed content type/,
      token,
    );
    assert.match(
      editor.value,
      /if a restricted property references content of an inherited type, that content fails validation the next time it is saved\.(?: From EPiServer\.CMS\.Core 13\.8\.0, |$)/,
      token,
    );
    assert.deepEqual(editor.evidence.slice(0, 3), [BUILTINS_TABLE, mapping, INHERITED_TYPE_RELEASE], token);
    assert.deepEqual(candidateField.renderingOperations[0].constraintKeys, ['AllowedTypes'], token);
    assert.equal(candidateField.claims.storageShape.status, 'undocumented', token);
    assert.equal(candidateField.claims.deliveryShape.status, 'undocumented', token);
  }
});

test('CMS 13 model inherited-type qualification excludes fields without AllowedTypes', async () => {
  const candidate = await profile();
  const qualified = new Set(['ContentArea', 'ContentReference', 'ContentReference<T>', 'ContentReferenceList']);
  for (const candidateField of candidate.fields) {
    if (qualified.has(candidateField.nativeToken)) continue;
    for (const [claimName, claim] of Object.entries(candidateField.claims)) {
      const label = `${candidateField.nativeToken}.${claimName}`;
      if (typeof claim.value === 'string') assert.doesNotMatch(claim.value, /13\.7\.1|inherits from a concrete allowed/, label);
      assert.equal(
        claim.evidence.some(({ locator }) => locator === INHERITED_TYPE_RELEASE.locator),
        false,
        label,
      );
    }
  }
  for (const token of ['LinkItem', 'LinkItemCollection', 'Url']) {
    assert.equal(
      field(candidate, token).renderingOperations.some(({ constraintKeys }) => constraintKeys?.includes('AllowedTypes')),
      false,
      token,
    );
  }
});

test('CMS 13 admin editor claims are qualified to CMS Core 13.8.0 fixes', async () => {
  const compiled = await compileCatalog();
  const admin = compiled.profiles.find((candidate) => candidate.id === 'optimizely-paas.cms13-admin');
  assert.ok(admin);
  const expected = {
    'Drop-down list': {
      mapping: { sourceId: 'optimizely-paas.cms13-choice-property', locator: 'Choice Type > Drop-down list' },
      bugs: ['CMS-57538'],
      patterns: [
        /^Single-select drop-down\. From EPiServer\.CMS\.Core 13\.8\.0, /,
        /drop-down list whose choices depend on another property refreshes its choices after that property changes/,
      ],
    },
    'XHTML string (>255)': {
      mapping: { sourceId: 'optimizely-paas.cms13-text-property', locator: 'Text Type > XHTML string (>255)' },
      bugs: ['CMS-57716', 'CMS-58371'],
      patterns: [
        /From EPiServer\.CMS\.Core 13\.7\.0, image and video buttons/,
        /From EPiServer\.CMS\.Core 13\.8\.0, TinyMCE settings configured with TinyMceConfiguration\.For<T>\(\) apply to a block used as an element/,
        /application-specific images in rich text display correctly when content is edited or previewed\.$/,
      ],
    },
    'Content Reference': {
      mapping: { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Content Type > Note following Content Reference' },
      bugs: ['CMS-58090'],
      patterns: [
        /From EPiServer\.CMS\.Core 13\.7\.1, content picker/,
        /From EPiServer\.CMS\.Core 13\.8\.0, selecting Edit on a content reference opens the referenced content for editing in Content Manager/,
        /Content Reference is the only Content Type option available for elements\.$/,
      ],
    },
    'Content Area': {
      mapping: { sourceId: 'optimizely-paas.cms13-content-property', locator: 'Content Type > Content Area' },
      bugs: ['CMS-58597'],
      patterns: [
        /^Content area editor\. From EPiServer\.CMS\.Core 13\.8\.0, /,
        /selecting an asset in a Visual Builder picker, such as Optimizely DAM, no longer removes recent saved changes/,
        /Not available for elements; Content Reference is the only Content Type option available for elements\.$/,
      ],
    },
  };
  for (const [token, { mapping, bugs, patterns }] of Object.entries(expected)) {
    const { editorBehavior: editor, nativeType } = field(admin, token).claims;
    if (token === 'Content Reference') {
      assert.ok(nativeType.evidence.some((entry) =>
        entry.sourceId === mapping.sourceId && entry.locator === 'Content Type > Content Reference'), token);
    }
    assert.equal(editor.status, 'documented', token);
    for (const pattern of patterns) assert.match(editor.value, pattern, token);
    assert.ok(
      editor.evidence.some((entry) => entry.sourceId === mapping.sourceId && entry.locator === mapping.locator),
      token,
    );
    const cited = editor.evidence.filter(({ locator }) => locator.includes('13.8.0'));
    assert.deepEqual(cited, bugs.map(release1380), token);
  }

  for (const excluded of admin.fields.filter(({ nativeToken }) => !(nativeToken in expected))) {
    for (const [name, claim] of Object.entries(excluded.claims)) {
      if (typeof claim.value === 'string') {
        assert.doesNotMatch(claim.value, /13\.8\.0/, `${excluded.nativeToken} ${name}`);
      }
      assert.equal(
        (claim.evidence ?? []).some(({ locator }) => locator.includes('13.8.0')),
        false,
        `${excluded.nativeToken} ${name}`,
      );
    }
  }
});

const SELECT_PREDEFINED_VALUES = { sourceId: 'optimizely-paas.cms13-builtins', locator: 'Select predefined values' };
const WORK_WITH_OTHER_CONTENT = { sourceId: 'optimizely-paas.cms13-builtins', locator: 'Work with other content' };

test('CMS 13 model editor claims are qualified to CMS Core 13.8.0 fixes', async () => {
  const candidate = await profile();
  const expected = {
    String: {
      prefix: 'One-row input by default; UIHint.Textarea selects a text area. ',
      patterns: [
        /From EPiServer\.CMS\.Core 13\.8\.0, when a String property lists choices from a selection factory that depends on a \[ReloadOnChange\] property, Visual Builder refreshes the drop-down choices/,
        /metadata\.FindOwnerContent\(\) in the selection factory returns the new value\.$/,
      ],
      evidence: [BUILTINS_TABLE, SELECT_PREDEFINED_VALUES, release1380('CMS-57538')],
    },
    Int: {
      prefix: 'Number slider. ',
      patterns: [
        /From EPiServer\.CMS\.Core 13\.8\.0, when an Int property lists choices from a selection factory that depends on a \[ReloadOnChange\] property, Visual Builder refreshes the drop-down choices/,
        /metadata\.FindOwnerContent\(\) in the selection factory returns the new value\.$/,
      ],
      evidence: [BUILTINS_TABLE, SELECT_PREDEFINED_VALUES, release1380('CMS-57538')],
    },
    XhtmlString: {
      prefix: 'TinyMCE HTML editor. ',
      patterns: [
        /From EPiServer\.CMS\.Core 13\.8\.0, TinyMCE settings configured with TinyMceConfiguration\.For<T>\(\) also apply to a block used as an element in a Visual Builder section/,
        /application-specific images in rich text no longer appear broken when content is edited or previewed\.$/,
      ],
    },
    ContentArea: {
      prefix: 'Content area editor. ',
      patterns: [
        /From EPiServer\.CMS\.Core 13\.8\.0, selecting an asset in a picker, such as Optimizely DAM, no longer removes recent changes from the Visual Builder edit form, such as a block just added to a content area\.$/,
      ],
      evidence: [BUILTINS_TABLE, ALLOWED_TYPES_ATTRIBUTE, INHERITED_TYPE_RELEASE, WORK_WITH_OTHER_CONTENT, release1380('CMS-58597')],
    },
    ContentReference: {
      prefix: 'Content picker; UI hints can constrain the selectable media kind. ',
      patterns: [
        /From EPiServer\.CMS\.Core 13\.8\.0, selecting Edit on a content reference in Content Manager opens the referenced content for editing instead of closing the edit screen\.$/,
      ],
      evidence: [BUILTINS_TABLE, ALLOWED_TYPES_ATTRIBUTE, INHERITED_TYPE_RELEASE, WORK_WITH_OTHER_CONTENT, release1380('CMS-58090')],
    },
  };
  for (const [token, { prefix, patterns, evidence }] of Object.entries(expected)) {
    const candidateField = field(candidate, token);
    const editor = candidateField.claims.editorBehavior;
    assert.equal(editor.status, 'documented', token);
    assert.ok(editor.value.startsWith(prefix), token);
    for (const pattern of patterns) assert.match(editor.value, pattern, token);
    if (evidence) assert.deepEqual(editor.evidence, evidence, token);
    assert.equal(candidateField.claims.storageShape.status, 'undocumented', token);
    assert.equal(candidateField.claims.deliveryShape.status, 'undocumented', token);
  }
  assert.deepEqual(field(candidate, 'String').renderingOperations[0].constraintKeys, ['StringLength']);
  assert.deepEqual(field(candidate, 'Int').renderingOperations[0].constraintKeys, ['Range']);
});

test('CMS 13 model 13.8.0 qualifications stay on their mapped fields', async () => {
  const candidate = await profile();
  const mapped = {
    'CMS-57538': ['Int', 'String'],
    'CMS-57716': ['XhtmlString'],
    'CMS-58090': ['ContentReference'],
    'CMS-58371': ['XhtmlString'],
    'CMS-58597': ['ContentArea'],
  };
  for (const [issue, tokens] of Object.entries(mapped)) {
    const citing = [];
    for (const candidateField of candidate.fields) {
      for (const [claimName, claim] of Object.entries(candidateField.claims)) {
        if (claim.evidence.some(({ locator }) => locator === release1380(issue).locator)) {
          assert.equal(claimName, 'editorBehavior', `${candidateField.nativeToken}.${claimName}`);
          citing.push(candidateField.nativeToken);
        }
      }
    }
    assert.deepEqual(citing.sort(), tokens, issue);
  }
  const qualified = new Set(['ContentArea', 'ContentReference', 'Int', 'String', 'XhtmlString']);
  for (const candidateField of candidate.fields) {
    if (qualified.has(candidateField.nativeToken)) continue;
    for (const [claimName, claim] of Object.entries(candidateField.claims)) {
      if (typeof claim.value === 'string') {
        assert.doesNotMatch(claim.value, /13\.8\.0/, `${candidateField.nativeToken}.${claimName}`);
      }
    }
  }
  for (const helper of ['SelectOne', 'SelectMany', 'AutoSuggestion', 'ReloadOnChange', 'TinyMceConfiguration']) {
    assert.equal(candidate.fields.some(({ nativeToken }) => nativeToken.includes(helper)), false, helper);
  }
});
