import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checksum, selectRelease } from '../desktop/play.mjs';

const bundle = await selectRelease('dist', undefined, true);
const { files, source } = JSON.parse(await readFile('dist/desktop-release.json'));
assert.equal(source, process.env.RELEASE_COMMIT);
// Reopening a cached installation must request the same modules and scans
// as a new install. Check the generated URLs, including the Vite overlay.
const html = await readFile('dist/index.html', 'utf8');
const { imports } = JSON.parse(html.match(/<script type="importmap">(.+?)<\/script>/)[1]);
const scans = JSON.parse(html.match(/id="scene-assets">(.+?)<\/script>/)[1]);
if (source) assert.ok(html.includes('id="game-build">' + source.slice(0, 7) + '</span>'));
for (const name of [...await readdir('highstrand/src'), ...await readdir('highstrand/assets'), 'bracken.js', 'wardrobe.js', 'character.js', 'shared-three.js', 'lighting.js', 'heroMotion.js', 'livestock.js']) {
  if (!name.endsWith('.js')) continue;
  const key = './assets/' + name;
  assert.equal(imports[key], key + '?v=' + files['assets/' + name].slice(0, 16));
}
for (const [, name, suffix] of html.matchAll(/(?:src|href)="\.\/([^"?]+\.(?:js|css))(\?[^"]*)?"/g))
  assert.equal(suffix, '?v=' + files[name].slice(0, 16), name);
for (const [name, hash] of Object.entries(files)) {
  if (/^(bracken|highstrand|hero|folk)\//.test(name) && !name.endsWith('.txt'))
    assert.equal(scans['./' + name], hash.slice(0, 16), name);
}
// Both entry points must be present in the ZIP, along with the voice worker
// used by the university. The village bundle loads Martia on approach.
const [, village, css] = html.match(/name="lowlands" data-entry="\.\/([^"]+)" data-style="\.\/([^"]+)"/);
assert.ok(files[village] && files[css]);
assert.match(await readFile('dist/' + village, 'utf8'), /martia/);
const voices = await readFile('dist/assets/character-voices.js', 'utf8');
assert.ok(files['assets/' + voices.match(/voice\.worker-[\w-]+\.js/)[0]]);
// All six courses should be reachable from Highstrand in the shipped game.
const campusEntry = await readFile('dist/assets/index-DcG1RE13.js', 'utf8');
for (const id of ['rel101', 'rel201', 'rel202', 'rel203', 'rel301', 'rel302']) {
  const chunk = Object.keys(files).find(name => name.startsWith('assets/' + id + '-') && name.endsWith('.js'));
  assert.ok(chunk && campusEntry.includes('./' + chunk.slice('assets/'.length)), 'Missing course ' + id);
  const { LESSONS, EXAM } = await import('../../dist/' + chunk);
  assert.equal(LESSONS.length, 16, id);
  assert.ok(EXAM.length > 0, 'Missing final exam for ' + id);
}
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
      const name = url.pathname.slice(1);
      assert.equal(imports['./' + name], './' + name + '?v=' + files[name].slice(0, 16), ref);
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

  // The manifest already matches, but a missing ZIP texture would otherwise
  // leave the village on its simple fallback even after a successful update.
  const damaged = JSON.parse(manifest('old'));
  damaged.files['bracken/sprays.webp'] = checksum('foliage');
  await writeFile(join(root, 'desktop-release.json'), JSON.stringify(damaged));
  const repair = async path => {
    if (path.startsWith('desktop-release.json?')) return Buffer.from(JSON.stringify(damaged));
    assert.equal(path, 'bracken/sprays.webp?release=' + checksum('foliage'));
    return Buffer.from('foliage');
  };
  const repaired = await selectRelease(root, repair);
  assert.equal(await readFile(repaired.get('/bracken/sprays.webp'), 'utf8'), 'foliage');
  const offline = await selectRelease(root, undefined, true);
  assert.equal(offline.get('/bracken/sprays.webp'), repaired.get('/bracken/sprays.webp'));
} finally {
  await rm(root, { recursive: true, force: true });
}
console.log('PASS desktop bundle, changed files, cache reuse, missing graphics repair, interrupted update and offline startup');

const journal = await readFile('dist/journal.html', 'utf8');
const journalManifest = JSON.parse(await readFile('dist/journal.json'));
assert.equal(journalManifest.start_url, './journal.html');
assert.equal(journalManifest.display, 'standalone');
assert.match(journal, /data-journal-app/);
assert.doesNotMatch(journal, /rel="modulepreload"/);
for (const { src } of journalManifest.icons) assert.ok(files[src.slice(2)]);
for (const [, name, suffix] of journal.matchAll(/(?:src|href)="\.\/([^"?]+\.(?:js|css))(\?[^"]*)?"/g))
  assert.equal(suffix, '?v=' + files[name].slice(0, 16), name);
const core = await readFile('dist/assets/journalCore.js', 'utf8');
assert.doesNotMatch(core, /from\s*["']\.\.?\//, 'Journal has an unresolved external module');
assert.ok(Buffer.byteLength(core) < 1_000_000, 'Journal should not bundle the game or course library');
console.log('PASS standalone Journal manifest, versioned assets and independent bundle');
