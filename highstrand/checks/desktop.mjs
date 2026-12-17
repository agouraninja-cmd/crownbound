import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checksum, selectRelease } from '../desktop/play.mjs';

const bundle = await selectRelease('dist', undefined, true);
const { files, source } = JSON.parse(await readFile('dist/desktop-release.json'));
assert.equal(source, process.env.RELEASE_COMMIT);
const expected = new Set([...Object.keys(files), '.nojekyll', 'desktop-release.json',
  'play.mjs', 'Play Crownbound.cmd', 'Play Highstrand.cmd']);
async function checkContents(dir = '') {
  for (const file of await readdir(join('dist', dir), { withFileTypes: true })) {
    const name = dir + file.name;
    if (file.isDirectory() && !file.name.startsWith('.')) await checkContents(name + '/');
    else assert.ok(file.isFile() && expected.delete(name), 'Unexpected release entry: ' + name);
  }
}
await checkContents();
assert.equal(expected.size, 0, 'Missing release files: ' + [...expected].join(', '));
assert.equal(bundle.size, Object.keys(files).length);
for (const [path, file] of bundle) {
  const data = await readFile(file);
  assert.equal(checksum(data), files[path.slice(1)], path);
  // A missing dynamic CSS preload rejects the entire campus import. These
  // references are strings in Vite's dependency tables, not ES imports.
  if (path.endsWith('.js')) {
    for (const [, ref] of data.toString().matchAll(/["'](\.\/[\w-]+\.css)["']/g)) {
      const url = new URL(ref, 'http://localhost' + path);
      assert.ok(bundle.has(url.pathname), path + ' needs ' + ref);
    }
  }
}
for (const command of ['Crownbound', 'Highstrand']) {
  const cmd = await readFile('dist/Play ' + command + '.cmd', 'utf8');
  assert.equal(cmd.includes('--campus'), command === 'Highstrand');
}
assert.deepEqual(await readFile('dist/play.mjs'), await readFile('highstrand/desktop/play.mjs'));

const root = await mkdtemp(join(tmpdir(), 'crownbound-test-'));
try {
  const manifest = js => JSON.stringify({ format: 1, files: {
    'index.html': checksum('home'), 'assets/start.js': checksum(js),
  } });
  await writeFile(join(root, 'desktop-release.json'), manifest('old'));
  const paths = [];
  const update = async path => {
    paths.push(path.split('?')[0]);
    return Buffer.from(path.startsWith('desktop-release.json?') ? manifest('new') : 'new');
  };
  const readStart = async map => readFile(map.get('/assets/start.js'), 'utf8');
  assert.equal(await readStart(await selectRelease(root, update)), 'new');
  assert.deepEqual(paths, ['desktop-release.json', 'assets/start.js']);
  paths.length = 0;
  await selectRelease(root, update);
  assert.deepEqual(paths, ['desktop-release.json']);
  const broken = async path => Buffer.from(path.startsWith('desktop-release.json?') ? manifest('next') : 'bad bytes');
  assert.equal(await readStart(await selectRelease(root, broken)), 'new');
  assert.equal(await readStart(await selectRelease(root, undefined, true)), 'new');
} finally {
  await rm(root, { recursive: true, force: true });
}
console.log('PASS desktop bundle, changed files, cache reuse, interrupted update and offline startup');
