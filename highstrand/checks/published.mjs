// Check what an existing launcher can actually download, including updates
// to files that keep the same URL. A stale CDN response is never a pass.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import { checksum, site } from '../desktop/play.mjs';

const manifest = await readFile('dist/desktop-release.json');
const { files, source } = JSON.parse(manifest);
assert.ok(source && source === process.env.RELEASE_COMMIT, 'Missing or incorrect release commit');
const previous = JSON.parse(await readFile(process.argv[2])).files;
async function check(path, hash) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(site + path, { redirect: 'error', signal: AbortSignal.timeout(45000) });
      assert.equal(response.status, 200, path);
      assert.equal(checksum(Buffer.from(await response.arrayBuffer())), hash, path);
      return;
    } catch (error) {
      if (attempt === 5) throw error;
      await wait(5000);
    }
  }
}

await check('desktop-release.json?check=' + Date.now(), checksum(manifest));
const changed = Object.keys(files).filter(name =>
  name === 'index.html' || name === 'assets/start.js' || previous[name] !== files[name]);
const count = changed.length;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (changed.length) {
    const name = changed.pop();
    await check(name + '?release=' + files[name], files[name]);
  }
}));
console.log('Verified live desktop manifest and', count, 'startup and changed files for', source);
