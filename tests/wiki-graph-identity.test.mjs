import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const collector = fileURLToPath(new URL('../scripts/wiki/lib/wiki-graph.cjs', import.meta.url));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'cms-wiki-identity-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const env = { PATH: process.env.PATH, HOME: root, GIT_CONFIG_NOSYSTEM: '1' };
  const git = (...args) => execFileSync('git', args, { cwd: root, env, stdio: 'pipe' });
  git('init', '--quiet');
  git('config', 'user.name', 'Fixture');
  git('config', 'user.email', 'fixture@example.invalid');
  mkdirSync(join(root, 'wiki'));
  writeFileSync(join(root, 'wiki/INDEX.md'), '# Wiki\n\nIssue #7 and https://github.com/other/project/pull/3\n');
  const manifest = join(root, 'package.json');
  function commitManifest(contents) {
    writeFileSync(manifest, contents);
    git('add', 'package.json');
    git('commit', '--quiet', '-m', 'fixture manifest');
  }
  // Git hooks export the calling checkout's Git environment. Run the collector
  // with the same isolated environment as the fixture's own Git commands.
  const build = (options = {}) => JSON.parse(execFileSync(process.execPath, [
    '-e',
    'process.stdout.write(JSON.stringify(require(process.argv[1]).collect(process.argv[2], JSON.parse(process.argv[3]))))',
    collector, root, JSON.stringify(options),
  ], { cwd: fileURLToPath(new URL('../scripts/wiki/', import.meta.url)), env, encoding: 'utf8', stdio: 'pipe' }));
  function urls() {
    const graph = build();
    assert.equal(existsSync(join(root, 'scripts/wiki/graph/data/graph.json')), false);
    return graph.nodes[0].githubRefs.map(ref => ref.url).sort();
  }
  return { root, git, manifest, commitManifest, build, urls };
}

const upstream = 'https://github.com/JFusco/cms-field-vocabulary.git';
const publishedManifest = JSON.stringify({ repository: { type: 'git', url: 'git+' + upstream } });
const explicit = 'https://github.com/other/project/pull/3';

test('remote-free relationship model matches the canonical checkout from the committed identity', t => {
  const { git, manifest, commitManifest, build, urls } = fixture(t);
  commitManifest(publishedManifest);
  git('remote', 'add', 'origin', upstream);
  assert.deepEqual(urls(), ['https://github.com/jfusco/cms-field-vocabulary/issues/7', explicit]);
  const expected = build();
  git('remote', 'remove', 'origin');
  writeFileSync(manifest, '{}');
  assert.deepEqual(build(), expected);
  assert.equal(git('remote').length, 0);
});

test('configured checkout identity takes precedence over package metadata', t => {
  const { git, commitManifest, urls } = fixture(t);
  commitManifest(publishedManifest);
  git('remote', 'add', 'origin', 'https://github.com/fork/cms.git');
  assert.deepEqual(urls(), ['https://github.com/fork/cms/issues/7', explicit]);
  git('remote', 'set-url', 'origin', 'https://example.invalid/fork/cms.git');
  assert.deepEqual(urls(), [explicit]);
});

test('an outer Git environment does not leak into the fixture collector', t => {
  // Simulate a hook that exports the calling checkout's Git directory.
  const outer = fixture(t);
  outer.commitManifest('{}');
  outer.git('remote', 'add', 'origin', 'https://github.com/outer/checkout.git');
  const outerRoot = outer.git('rev-parse', '--show-toplevel').toString().trim();
  const saved = { GIT_DIR: process.env.GIT_DIR, GIT_WORK_TREE: process.env.GIT_WORK_TREE };
  t.after(() => {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  process.env.GIT_DIR = join(outerRoot, '.git');
  process.env.GIT_WORK_TREE = outerRoot;
  const { commitManifest, urls } = fixture(t);
  commitManifest(publishedManifest);
  assert.deepEqual(urls(), ['https://github.com/jfusco/cms-field-vocabulary/issues/7', explicit]);
});

test('absent or invalid committed metadata preserves only explicit references', t => {
  const { commitManifest, urls } = fixture(t);
  assert.deepEqual(urls(), [explicit]);
  for (const value of ['{', '{}', '{"repository":{"url":"https://example.invalid/org/repo"}}']) {
    commitManifest(value);
    assert.deepEqual(urls(), [explicit]);
  }
});

const strict = { rejectRetiredConnectionsLinks: true };
const retiredLinkError = /dangling link: wiki\/topics\/a\.md -> wiki\/connections\.md/;

test('strict collection rejects retired summary links except in historical plan archives', t => {
  const { root, build } = fixture(t);
  mkdirSync(join(root, 'wiki/topics'));
  const topic = join(root, 'wiki/topics/a.md');
  const link = '[x](../connections.md)\n';
  writeFileSync(topic, link);
  assert.doesNotThrow(() => build());
  assert.throws(() => build(strict), retiredLinkError);

  rmSync(topic);
  mkdirSync(join(root, 'wiki/plans'));
  writeFileSync(join(root, 'wiki/plans/p.md'), link);
  assert.doesNotThrow(() => build(strict));
});

test('strict collection detects list-relative reference definitions and ignores indented code', t => {
  const { root, build } = fixture(t);
  mkdirSync(join(root, 'wiki/topics'));
  const topic = join(root, 'wiki/topics/a.md');
  writeFileSync(topic, '10. [Summary][ref]\n\n    [ref]: ../connections.md\n');
  assert.throws(() => build(strict), retiredLinkError);

  writeFileSync(topic, '    [ref]: ../connections.md\n');
  assert.doesNotThrow(() => build(strict));
  writeFileSync(topic, '10. Example\n\n        [ref]: ../connections.md\n');
  assert.doesNotThrow(() => build(strict));
});

test('strict collection distinguishes inline code comment delimiters from actual comments', t => {
  const { root, build } = fixture(t);
  mkdirSync(join(root, 'wiki/topics'));
  const topic = join(root, 'wiki/topics/a.md');
  writeFileSync(topic, '`<!--` [Summary](../connections.md) `-->`\n');
  assert.throws(() => build(strict), retiredLinkError);

  writeFileSync(topic, '<!-- [Summary](../connections.md) -->\n');
  assert.doesNotThrow(() => build(strict));
  writeFileSync(topic, '<!--\n\n[Summary](../connections.md) ` --> `example`\n');
  assert.doesNotThrow(() => build(strict));
  writeFileSync(topic, '`[Summary](../connections.md)`\n');
  assert.doesNotThrow(() => build(strict));
});
