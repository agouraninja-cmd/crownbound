// THE SKY-ORDER RULE, FOR EVERY SCENE THAT BUILDS ITS OWN SKY (a dev tool, not the game; RULINGS R47 item 2,
// group FINAL; the rule itself is WEIGHT's, R43).
//
// sky.js paints the dome and the five heavens (the sun's halo and disc, the moon's, the stars) LAST of the solid
// things: in three's transparent list, the dome first of it (renderOrder −10) and the heavens next (−9),
// depth-tested, writing no depth, set at the far plane in their vertex shaders — so they land only where nothing
// else stands, and the dome's colour is no longer worked out (and graded) under every pixel the land then covers.
// That keeps the picture only while (a) everything drawn before them writes depth and colour, unblended, and (b)
// nothing of the late list sorts before them. martia-look.node.mjs holds the WORLD's scene to it (its section "THE
// SKY WHERE NOTHING ELSE STANDS"); this bench holds every OTHER scene that makes its own sky with createSky — the
// campus (the Commons, with its theater when theater.js is there), the fixture peak and every written peak of the
// university — to the same rule, as three's own render lists would hold them (WebGLRenderList, filled as
// projectObject fills it, a Group's renderOrder its children's groupOrder, then sorted), the hero's figure added to
// each scene as main.js adds him to whichever place he is in. For each scene it wants:
//   · one dome (a Mesh at renderOrder −10) and five heavens (Sprites and Points at −9);
//   · three's transparent list to start with the dome, then the five heavens; none of the six in the opaque list;
//   · each of the six depth-tested and writing no depth; the dome unblended (NoBlending), the heavens adding;
//   · each one's vertex shader, with three's chunks laid in and its onBeforeCompile run, setting
//     gl_Position.z = gl_Position.w after the last write of gl_Position, under a program key of its own;
//   · every opaque draw depth-tested, depth-writing, colour-writing and unblended (one that wrote no depth would be
//     painted over by the late dome; one that added or wrote no colour would show the cleared screen where it
//     showed the sky);
//   · no Group anywhere in the scene with a renderOrder below 0 (its transparent children would sort before the late
//     dome and be painted over by it).
// Every object is walked, shown or hidden (a thing hidden now may be shown later). It FAILS on the sky as it was
// before R43 (35022c2's src/scene/sky.js: the dome and the heavens drawn FIRST, opaque, with no depth test).
//
// Run: node scripts/bench/sky-order.node.mjs [campus] [fixture] [<peak id> …]   (none named: all of them)
// Exit 0 when all good, 1 on any fault. It runs in npm run ascent-check.
import './ascent-dom.mjs';
import { existsSync } from 'node:fs';

const THREE = await import('three');
const { WebGLRenderList } = await import('three/src/renderers/webgl/WebGLRenderLists.js');
const { buildCampus } = await import('../../src/scene/campus/campus.js');
const { PEAK_IDS, PEAKS } = await import('../../src/scene/peaks/index.js');
const { buildFixture } = await import('./peaks-fixture.js');
const { buildPlayerMesh } = await import('../../src/player/playerMesh.js');

const T0 = performance.now();
const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return ok;
};
const say = (s) => console.log(s);
const nameOf = (o) => o.name || o.type;

// what is drawn before the late sky hides it as the early sky was hidden
const hidesTheSky = (m) => m.depthTest && m.depthWrite && m.colorWrite !== false && (m.blending === THREE.NormalBlending || m.blending === THREE.NoBlending);

// a sky item's vertex shader as three compiles it: its chunks laid in, its onBeforeCompile run
function vertexShaderOf(o) {
  const lib = o.isSprite ? THREE.ShaderLib.sprite : o.isPoints ? THREE.ShaderLib.points : THREE.ShaderLib.basic;
  const sh = { vertexShader: lib.vertexShader, fragmentShader: lib.fragmentShader, uniforms: {} };
  o.material.onBeforeCompile?.(sh, null);
  const lay = (src, n = 0) => (n > 4 ? src : lay(src.replace(/#include <(\w+)>/g, (_, k) => THREE.ShaderChunk[k] ?? ''), n + 1));
  return lay(sh.vertexShader);
}

function prove(id, scene) {
  const hero = buildPlayerMesh().group; // (main.js adds him to whichever place he is in)
  scene.add(hero);
  const dome = [];
  const heavens = [];
  const lowGroups = [];
  scene.traverse((o) => {
    if (o.renderOrder === -10 && o.isMesh) dome.push(o);
    else if (o.renderOrder === -9 && (o.isSprite || o.isPoints)) heavens.push(o);
    if (o.isGroup && o.renderOrder < 0) lowGroups.push(o);
  });
  want(dome.length === 1 && heavens.length === 5, `${id}: the sky has ${dome.length} domes and ${heavens.length} heavens (1 and 5 wanted: the dome; the sun's halo and disc, the moon's, the stars)`);
  want(lowGroups.length === 0, `${id}: ${lowGroups.length} Groups take a renderOrder below 0 (${lowGroups.slice(0, 4).map((g) => `${nameOf(g)} ${g.renderOrder}`).join(', ')}): their transparent things would sort before the late dome`);

  // three's own lists, filled as its projectObject fills them, and sorted
  const list = new WebGLRenderList();
  list.init();
  const walk = (o, groupOrder) => {
    if (o.isGroup) groupOrder = o.renderOrder;
    if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && o.material && o.geometry) for (const m of [].concat(o.material)) list.push(o, o.geometry, m, groupOrder, 0, null);
    for (const c of o.children) walk(c, groupOrder);
  };
  walk(scene, 0);
  list.sort();

  const sky = [...dome, ...heavens];
  const late = list.transparent.map((it) => it.object);
  const first = late.slice(0, sky.length);
  const skyOpaque = list.opaque.filter((it) => sky.includes(it.object));
  want(
    dome.length === 1 && late[0] === dome[0] && heavens.every((h) => first.includes(h)) && skyOpaque.length === 0,
    `${id}: the sky is not painted after every opaque thing (three's late list starts ${first.map(nameOf).join(', ') || 'with nothing'}; ${skyOpaque.length} of the sky's six in the opaque list)`
  );
  for (const o of sky) {
    const m = o.material;
    want(m.depthTest === true && m.depthWrite === false, `${id}: ${nameOf(o)} of the sky: depthTest ${m.depthTest}, depthWrite ${m.depthWrite} (on, off wanted)`);
    want(o === dome[0] ? m.blending === THREE.NoBlending : m.blending === THREE.AdditiveBlending, `${id}: ${nameOf(o)} of the sky blends ${m.blending} (${o === dome[0] ? 'NoBlending' : 'AdditiveBlending'} wanted)`);
    const vs = vertexShaderOf(o);
    const far = vs.lastIndexOf('gl_Position.z = gl_Position.w;');
    want(far > 0 && far > vs.lastIndexOf('gl_Position =') && vs.indexOf('gl_Position', far + 30) === -1, `${id}: ${nameOf(o)} of the sky is not set at the far plane in its vertex shader`);
    want(m.customProgramCacheKey() !== m.constructor.prototype.customProgramCacheKey.call(new m.constructor()), `${id}: ${nameOf(o)} of the sky would share a program with a plain ${m.type}`);
  }
  const unsure = list.opaque.filter((it) => !hidesTheSky(it.material));
  want(
    unsure.length === 0,
    `${id}: ${unsure.length} opaque draws would not hide the late sky as they hid the early one (${unsure
      .slice(0, 4)
      .map((it) => `${nameOf(it.object)} (${it.material.type}): depthTest ${it.material.depthTest}, depthWrite ${it.material.depthWrite}, colorWrite ${it.material.colorWrite}, blending ${it.material.blending}`)
      .join('; ')})`
  );
  scene.remove(hero);
  say(`${id}: ${list.opaque.length} opaque draws before the sky (${list.opaque.length - unsure.length} of them writing depth, unblended), ${list.transparent.length} late; the late list starts ${first.map(nameOf).join(', ')}`);
}

const clock = () => new Date(2026, 5, 1, 13);
const asked = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const written = PEAK_IDS.filter((p) => existsSync(new URL(`../../src/scene/peaks/${p}.js`, import.meta.url)));
const which = asked.length ? asked : ['campus', 'fixture', ...written];
for (const id of which) {
  if (id === 'campus') {
    const theater = await import('../../src/scene/campus/theater.js').then((m) => m.buildTheater ?? null, () => null);
    prove('the campus', buildCampus({ clock, theater }).scene);
  } else if (id === 'fixture') {
    prove('the fixture peak', buildFixture({ clock }).place.scene);
  } else if (written.includes(id)) {
    prove(`the ${id} peak`, (await PEAKS[id]()).buildPeak({ clock }).scene);
  } else {
    want(false, `no scene "${id}" (campus, fixture, or a written peak: ${written.join(', ')})`);
  }
}

const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  say(`${faults.length} FAULTS of ${checks} checks (${secs} s):`);
  for (const f of faults.slice(0, 60)) say(`  x ${f}`);
  process.exit(1);
}
say(`all good: ${checks} checks over ${which.length} scenes (${written.length} of the ${PEAK_IDS.length} peaks written) in ${secs} s`);
process.exit(0);
