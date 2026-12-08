import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const generator = fileURLToPath(new URL('../scripts/wiki/build-graph.cjs', import.meta.url));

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
  // Git hooks export the calling checkout's Git environment. Run the generator
  // with the same isolated environment as the fixture's own Git commands.
  const build = (...args) => execFileSync(process.execPath, [generator, ...args], { cwd: root, env });
  function urls() {
    build();
    const graph = JSON.parse(readFileSync(join(root, 'scripts/wiki/graph/data/graph.json'), 'utf8'));
    return graph.nodes[0].githubRefs.map(ref => ref.url).sort();
  }
  return { git, manifest, commitManifest, build, urls };
}

const upstream = 'https://github.com/JFusco/cms-field-vocabulary.git';
const publishedManifest = JSON.stringify({ repository: { type: 'git', url: 'git+' + upstream } });
const explicit = 'https://github.com/other/project/pull/3';

test('remote-free graph and connections match the canonical checkout from the committed identity', t => {
  const { git, manifest, commitManifest, build, urls } = fixture(t);
  commitManifest(publishedManifest);
  git('remote', 'add', 'origin', upstream);
  assert.deepEqual(urls(), ['https://github.com/jfusco/cms-field-vocabulary/issues/7', explicit]);
  git('remote', 'remove', 'origin');
  writeFileSync(manifest, '{}');
  build('--check');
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

test('an outer Git environment does not leak into the fixture generator', t => {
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
