import { copyFile, readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { checksum } from './play.mjs';

const out = 'dist';
const files = {};
async function collect(folder = '') {
  for (const entry of await readdir(join(out, folder), { withFileTypes: true })) {
    const name = folder + entry.name;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.')) await collect(name + '/');
    } else if (!['.nojekyll','desktop-release.json','play.mjs','Play Crownbound.cmd','Play Highstrand.cmd'].includes(name)) {
      files[name] = checksum(await readFile(join(out, name)));
    }
  }
}
await collect();
await copyFile(new URL('./play.mjs', import.meta.url), join(out, 'play.mjs'));
for (const game of ['Crownbound', 'Highstrand']) {
  const lines = ['@echo off', 'cd /d "%~dp0"', 'node play.mjs --open' + (game === 'Highstrand' ? ' --campus' : ''), 'if errorlevel 1 pause', ''];
  await writeFile(join(out, 'Play ' + game + '.cmd'), lines.join('\r\n'));
}
await writeFile(join(out, '.nojekyll'), '');
await writeFile(join(out, 'desktop-release.json'), JSON.stringify({ format: 1, source: process.env.RELEASE_COMMIT, files }) + '\n');
console.log('Packaged ' + Object.keys(files).length + ' game files for web and desktop.');
