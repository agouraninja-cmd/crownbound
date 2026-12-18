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

// Highstrand edits existing filenames, including modules with old Vite hashes.
// Use the bytes we actually ship for each URL. Keep the paths unchanged for
// existing Windows launchers, which route by pathname and verify the manifest.
const imports = {}, scenery = {};
const overlay = new Set([...await readdir('highstrand/src'), ...await readdir('highstrand/assets')]);
const versioned = name => {
  if (!files[name]) throw Error('Missing browser asset ' + name);
  return './' + name + '?v=' + files[name].slice(0, 16);
};
for (const [name, hash] of Object.entries(files)) {
  // The campus preloader resolves stylesheet URLs through the import map too.
  // Their original Vite names stay fixed even when the CSS changes.
  if (/^assets\/.*\.css$/.test(name)) imports['./' + name] = versioned(name);
  if (/^assets\/.*\.js$/.test(name) && (
    !/-[\w-]{8}\.js$/.test(name) || overlay.has(name.slice('assets/'.length))
  )) imports['./' + name] = versioned(name);
  if (/^(bracken|highstrand|hero|folk)\/.*\.(bin|json|webp|png|jpg)$/.test(name))
    scenery['./' + name] = hash.slice(0, 16);
}
const revision = process.env.RELEASE_COMMIT || checksum(JSON.stringify(files));
if (!/^[a-f0-9]{7,64}$/.test(revision)) throw Error('Invalid release revision');
// Vite owns Brackenley, the east road and Martia. Keep its content-hashed
// entry and CSS behind the same login and update check as the mountain.
const vite = await readFile(join(out, 'index.html'), 'utf8');
const entry = vite.match(/<script type="module"[^>]+src="\.\/([^"]+)"/)[1];
const style = vite.match(/<link rel="stylesheet"[^>]+href="\.\/(assets\/index-[^"]+\.css)"/)[1];
if (!files[entry] || !files[style]) throw Error('Missing village build');
function packagePage(source) {
  return source
    .replace('<meta name="lowlands" />', `<meta name="lowlands" data-entry="./${entry}" data-style="./${style}" />`)
    .replace(/(src|href)="\.\/([^"]+\.(?:js|css))"/g, (_, attr, name) => attr + '="' + versioned(name) + '"')
    .replace('<script type="importmap"></script>', '<script type="importmap">' + JSON.stringify({ imports }) + '</script>')
    .replace('id="scene-assets"></script>', 'id="scene-assets">' + JSON.stringify(scenery) + '</script>')
    .replace('id="game-build"></span>', 'id="game-build">' + revision.slice(0, 7) + '</span>');
}
for (const page of ['index.html', 'journal.html']) {
  const html = packagePage(await readFile('highstrand/' + page, 'utf8'));
  await writeFile(join(out, page), html);
  files[page] = checksum(html);
}
await copyFile(new URL('./play.mjs', import.meta.url), join(out, 'play.mjs'));
for (const game of ['Crownbound', 'Highstrand']) {
  const lines = ['@echo off', 'cd /d "%~dp0"', 'node play.mjs --open' + (game === 'Highstrand' ? ' --campus' : ''), 'if errorlevel 1 pause', ''];
  await writeFile(join(out, 'Play ' + game + '.cmd'), lines.join('\r\n'));
}
await writeFile(join(out, '.nojekyll'), '');
await writeFile(join(out, 'desktop-release.json'), JSON.stringify({ format: 1, source: process.env.RELEASE_COMMIT, files }) + '\n');
console.log('Packaged ' + Object.keys(files).length + ' game files for web and desktop.');
