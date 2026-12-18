// The Vite build supplies the course modules, speech worker, WASM and public
// assets. Overlay the editable Highstrand world and use the repository's live
// Character sheet with this world's state, renderer, skinned mesh and animator.
import { build, transform } from 'esbuild';
import { cp, readFile, writeFile, readdir, access } from 'node:fs/promises';
import { resolve, basename } from 'node:path';

const out = 'dist/assets/';
// The hosted modules preload CSS by its original Vite filename. Vite still
// emits these stylesheets but the hashes change when their contents change.
// Retain the old URLs for the bundled modules and existing browser caches.
const styles = await readdir(out);
for (const original of ['computer-BeEWj8hX.css', 'school-C4an8M_2.css', 'writer-Bz0-AQO7.css']) {
  if (styles.includes(original)) continue;
  const prefix = original.split('-')[0] + '-';
  const matches = styles.filter(name => name.startsWith(prefix) && name.endsWith('.css'));
  if (matches.length !== 1) throw Error('Expected one generated stylesheet for ' + original);
  await cp(out + matches[0], out + original);
}
await cp('highstrand/assets', out, { recursive: true });
// Only loaded when a student chooses a PDF. Keep text extraction local even
// in the portable build, which cannot depend on a remote PDF worker.
await build({
  entryPoints: ['unpdf/pdfjs'], outfile: out + 'practicePdf.js',
  bundle: true, format: 'esm', target: 'es2022', minify: true,
});
const pdf = 'node_modules/unpdf/';
const notices = ['LICENSE', ...((await readdir(pdf + 'dist/licenses')).map(name => 'dist/licenses/' + name))];
await writeFile(out + 'practicePdf-licenses.txt', (await Promise.all(notices.map(async name =>
  name + '\n' + await readFile(pdf + name, 'utf8')))).join('\n\n'));
// The campus voice module retains the worker name from its original build.
const workers = styles.filter(name => /^voice\.worker-[\w-]+\.js$/.test(name));
if (workers.length !== 1) throw Error('Expected one voice worker');
const voices = await readFile('highstrand/assets/character-voices.js', 'utf8');
await writeFile(out + 'character-voices.js', voices.replace('voice.worker-COZapWq4.js', workers[0]));
await cp('src/state/position.js', out + 'position.js');
for (const file of ['walking.js', 'walkClip.js', 'heroControls.js', 'heroMotion.js']) await cp('src/player/' + file, out + file);
await cp('highstrand/shared-three.js', out + 'shared-three.js');
// Keep one day/night cycle and renderer across the pass. Link against the
// mountain's Three instance so lights, fog uniforms and the grade stay shared.
await build({
  stdin: {
    contents: `export { createSky } from './sky.js';
      export { renderLandscape } from './landscape.js';
      export { daylight, clockHour, compass, skyAt } from './daylight.js';`,
    resolveDir: resolve('src/scene'),
  },
  bundle: true, format: 'esm', target: 'es2022', minify: true,
  outfile: out + 'lighting.js',
  plugins: [{
    name: 'campus-lighting',
    setup(plugin) {
      plugin.onResolve({ filter: /^three$/ }, () => ({ path: './shared-three.js', external: true }));
    },
  }],
});
// The release and the Vite game share one Blender library and the same shaders.
for (const name of ['bracken.js', 'livestock.js', 'wardrobe.js']) {
  const source = await readFile((name === 'wardrobe.js' ? 'src/folk/' : 'src/scene/') + name, 'utf8');
  await writeFile(out + name, source.replace("from 'three'", "from './shared-three.js'"));
}
await cp('src/ui/brackenwood.svg', out + 'brackenwood.svg');
await cp('src/journal', out, { recursive: true });
await cp('src/ui/deedJournal.js', out + 'deedJournal.js');
await cp('src/ui/character.css', out + 'character.css');

// Bundle the four Journal pages independently of the renderer, world and
// game settings. The account adapter stays external so both use one session.
await build({
  entryPoints: ['highstrand/journalCore.js'], outfile: out + 'journalCore.js',
  bundle: true, format: 'esm', target: 'es2022', minify: true, charset: 'utf8',
  plugins: [{
    name: 'journal-only',
    setup(plugin) {
      plugin.onResolve({ filter: /^\.\/(settings|looks|map|treasury|wares)\.js$/ }, args =>
        args.importer.endsWith('/ui/panels.js') ? { path: args.path, external: true, sideEffects: false } : undefined);
      plugin.onResolve({ filter: /\/school\/(progress|catalogue)\.js$/ }, args =>
        ({ path: args.path, external: true, sideEffects: false }));
      // Journals use manual virtue selection. No personal text goes to the Sage.
      plugin.onLoad({ filter: /ai\/sage\.js$/ }, () => ({
        contents: 'export const sageEnabled = () => false, sageWillJudge = () => false, judgeDeed = async () => ({});',
      }));
    }
  }]
});

const engine = {
  'playerMesh.js': ['buildPlayerMesh', 'applyLooks', 'setWeaponMetal'],
  'playerAnim.js': ['createPlayerAnimator'], 'heroLook.js': ['REAL_HERO'],
  'realHero.js': ['hideClassic', 'wearRealBody'], 'armor.js': ['buildArmor'],
  'arts.js': ['createArts'], 'artFx.js': ['createArtFx'], 'foeMesh.js': ['buildFoe']
};
const sheet = await build({
  entryPoints: ['src/ui/character.js'], format: 'iife', globalName: 'sheet',
  bundle: true, write: false, target: 'es2022', minify: true, charset: 'utf8',
  loader: { '.css': 'empty' },
  plugins: [{
    name: 'highstrand-runtime',
    setup(plugin) {
      plugin.onLoad({ filter: /BufferGeometryUtils\.js$/ }, () => ({ contents: 'export const { mergeGeometries } = world;' }));
      plugin.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'shared' }));
      plugin.onLoad({ filter: /.*/, namespace: 'shared' }, async () => {
        const bindings = await import('./assets/three-CJIW60EQ.js');
        const code = await readFile('highstrand/shared-three.js', 'utf8');
        const names = [...code.matchAll(/([\w$]+) as (\w+)/g)].map(([, key, name]) => {
          if (!(key in bindings)) throw Error('Missing Three.js export ' + key);
          return name;
        });
        return { contents: 'export const {' + names.join(',') + '} = sharedThree;' };
      });
      plugin.onLoad({ filter: /[\\/]src[\\/](state|combat|player)[\\/].*\.js$/ }, async ({ path }) => {
        const file = basename(path);
        if (file === 'state.js') {
          const game = await readFile('highstrand/src/index-DcG1RE13.js', 'utf8');
          const state = game.split('const qpe = Object.freeze(')[1].split('Symbol.toStringTag')[0];
          const fields = [...state.matchAll(/^      (\w+):/gm)].map(m => m[1]);
          return { contents: 'export const {' + fields.join(',') + '} = world.state;' };
        }
        if (engine[file]) return { contents: 'export const {' + engine[file].join(',') + '} = world;' };
      });
    }
  }]
});
if (sheet.warnings.length) throw Error('Character sheet has unresolved imports');
await writeFile(out + 'character.js',
  'import * as sharedThree from "./shared-three.js";\nexport function createSheet(world) {\n' +
  sheet.outputFiles[0].text + '\nreturn sheet;\n}\n');

for (const name of await readdir('highstrand/src')) {
  if (!name.endsWith('.js')) continue;
  const input = await readFile('highstrand/src/' + name, 'utf8');
  const { code } = await transform(input, { format: 'esm', charset: 'utf8',
    minifyWhitespace: true, sourcefile: name, target: 'es2022' });
  await writeFile(out + name, code);
}
for (const file of [...await readdir('highstrand/src'), 'character.js','lighting.js','heroMotion.js','shared-three.js','bracken.js','livestock.js','wardrobe.js']) {
  if (!file.endsWith('.js')) continue;
  const code = await readFile(out + file, 'utf8');
  for (const [, ref] of code.matchAll(/(?:from\s*|import\s*\(?\s*)["']\.\/([^"']+\.js)["']/g))
    await access(resolve(out, ref));
}
console.log('Highstrand and the Proving Ground are ready.');

// Desktop ZIPs come from the same branch as Pages. Finish after every browser asset.
await import('./desktop/package.mjs');
