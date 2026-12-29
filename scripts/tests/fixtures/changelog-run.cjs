'use strict';
const fs = require('node:fs');
const { Writable } = require('node:stream');
const { plugins } = require('../../../.releaserc.cjs');

const CHANGELOG = '@semantic-release/changelog';
const nameOf = plugin => (Array.isArray(plugin) ? plugin[0] : plugin);

/**
 * Run the configured plugins up to and including the changelog, then stop.
 * semantic-release tags after `prepare`, so throwing there keeps the npm, git
 * and GitHub plugins, the tag and the publication out of reach.
 */
async function main() {
  const { default: semanticRelease } = await import('semantic-release');
  const [cwd, repositoryUrl, output] = process.argv.slice(2);
  const end = plugins.findIndex(plugin => nameOf(plugin) === CHANGELOG);
  if (end < 0) throw new Error(`${CHANGELOG} is not configured`);
  const stopped = new Error('Fixture stops before tagging');
  let notes = null;
  const stop = { prepare: (_, context) => { notes = context.nextRelease.notes; throw stopped; } };
  const sink = new Writable({ write(_chunk, _encoding, done) { done(); } });
  let released;
  try {
    released = Boolean(await semanticRelease(
      { branches: ['main'], repositoryUrl, ci: false, plugins: [...plugins.slice(0, end + 1), stop] },
      { cwd, env: process.env, stdout: sink, stderr: sink },
    ));
  } catch (error) {
    if (error !== stopped) throw error;
    released = null;
  }
  fs.writeFileSync(output, JSON.stringify({ released, notes, plugins: plugins.slice(0, end + 1).map(nameOf) }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
