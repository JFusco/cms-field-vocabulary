import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { devNull, tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SEED = '## Summary\n\nExisting 1.0.0 entry.\n';
const SUBJECT = 'feat(api): add fixture endpoint';

/** Release one commit in a throwaway repository whose only remote is a local bare clone. */
function runRelease(t, message) {
  const temp = mkdtempSync(join(tmpdir(), 'changelog-plugin-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  // No inherited variables: tokens, CI markers and Git hook state must not reach the run.
  const env = { PATH: process.env.PATH, HOME: temp, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: devNull,
    GIT_AUTHOR_NAME: 'Fixture', GIT_AUTHOR_EMAIL: 'fixture@example.invalid',
    GIT_COMMITTER_NAME: 'Fixture', GIT_COMMITTER_EMAIL: 'fixture@example.invalid' };
  const cwd = join(temp, 'work');
  const remote = join(temp, 'remote.git');
  const remoteUrl = pathToFileURL(remote).href;
  const git = (dir, ...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: 'pipe' }).trim();
  mkdirSync(cwd);
  git(temp, 'init', '--bare', '--initial-branch=main', remote);
  git(cwd, 'init', '-b', 'main');
  writeFileSync(join(cwd, 'CHANGELOG.md'), SEED);
  git(cwd, 'add', 'CHANGELOG.md');
  git(cwd, 'commit', '-m', 'chore(repo): initialize');
  git(cwd, 'tag', 'v1.0.0');
  git(cwd, 'remote', 'add', 'origin', remoteUrl);
  git(cwd, 'commit', '--allow-empty', '-m', message);
  git(cwd, 'push', '--tags', '-u', 'origin', 'main');
  // The configured plugin names resolve from the working directory, as they do in a release.
  for (const entry of ['node_modules', 'scripts']) symlinkSync(join(ROOT, entry), join(cwd, entry));
  const head = git(cwd, 'rev-parse', 'HEAD');
  const output = join(temp, 'result.json');
  execFileSync(process.execPath, [join(ROOT, 'scripts/tests/fixtures/changelog-run.cjs'), cwd, remoteUrl, output],
    { env, stdio: 'pipe' });

  for (const dir of [cwd, remote]) {
    assert.equal(git(dir, 'tag'), 'v1.0.0', 'the run must not create a tag');
    assert.equal(git(dir, 'rev-parse', 'main'), head, 'the run must not create a commit');
  }
  const { version } = JSON.parse(readFileSync(join(ROOT, 'node_modules/@semantic-release/changelog/package.json'), 'utf8'));
  t.diagnostic(`@semantic-release/changelog ${version} on Node ${process.versions.node}`);
  return { ...JSON.parse(readFileSync(output, 'utf8')), changelog: readFileSync(join(cwd, 'CHANGELOG.md'), 'utf8') };
}

test('the configured changelog plugin prepends the generated entry', t => {
  const { released, notes, plugins, changelog } = runRelease(t, SUBJECT);
  assert.equal(plugins.at(-1), '@semantic-release/changelog');
  assert.equal(released, null, 'an eligible commit must reach the stop after the changelog plugin');
  assert.match(notes, /add fixture endpoint/);
  assert.equal(changelog, `${notes.trim()}\n\n${SEED}`);
});

test('an ineligible commit leaves the changelog unchanged', t => {
  const { released, notes, changelog } = runRelease(t, `${SUBJECT} [skip release]`);
  assert.equal(released, false);
  assert.equal(notes, null);
  assert.equal(changelog, SEED);
});
