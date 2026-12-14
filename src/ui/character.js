import * as THREE from 'three';
import './character.css';
import { CONFIG, rankProgress } from '../state/config.js';
import { getState, heroName, STAT_NAMES, staminaCap, wieldedWeapon, weaponHungUp, getPath, pathId, pathLevel, pathPower, armorShare, outfitShare, ownsHorse, horseName, focusInHand, artToBuild, taskState, militiaRaised, militiaStrength, knownFolk, coronationOwed, isCrowned } from '../state/state.js';
import { handDamage, hasGear, gearRows, materialById, wornGear } from '../state/gear.js';
import { PATHS, PATH_ORDER, FOCI, artById, artsOf, artStatus, armorTier, rankStep } from '../state/paths.js';
import { buildPlayerMesh, setWeaponMetal } from '../player/playerMesh.js';
import { buildArmor } from '../player/armor.js';

// The Character page (v5): the second tab of the Esc panel, beside Settings.
// His figure, turning, in the outfit of his path and rank — a small scene and
// renderer of its own, alive only while the tab is open — and beside it what he
// is: name, rank, path, the four virtues, what his outfit and his arts are
// worth, each art and how it stands, and the Ascension's work.
// Read-only: nothing here is bought, set or changed (the Tome renames him; Sir
// Warin teaches him; the Quest Board is where a virtue grows).
// The smith's work (src/state/gear.js; GEAR-rules wrote these parts): the hand's damage is the one the swing deals
// (gear.js handDamage — with no gear the weapon's own number, so the page is as it was), and only a man who OWNS
// some of the smith's work is shown rows of it: each piece worn, what it does, and what is put by.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (k) => `${Math.round(k * 100)}%`;
// a damage as it is shown: a whole number as it is, any other to one decimal (a weapon worked by the smith)
const one = (n) => (Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1))));
const TIERS = ['Squire', 'Knight', 'Lord'];

// what main.js knows that the save does not: his health now ({ hp, maxHp })
let liveView = () => null;
export function setCharacterView(fn) {
  liveView = fn;
}

// ---------- the figure ----------
let stage = null; // { renderer, scene, camera, rig, armor, materials, raf, turn, drag }

function buildStage(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xdfe8f2, 0x9a8460, 1.5));
  const key = new THREE.DirectionalLight(0xffe6b8, 2.6);
  key.position.set(2.2, 3.6, 3.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd0ff, 0.9);
  rim.position.set(-2.5, 2.2, -3);
  scene.add(rim);
  // the ground he stands on: a round of trodden earth
  const ground = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), new THREE.MeshLambertMaterial({ color: 0x8a744f }));
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const rig = buildPlayerMesh();
  // at his ease: arms a little out from his sides, the weapon hand a touch forward
  rig.arms[0].upper.rotation.set(0.06, 0, -0.1);
  rig.arms[1].upper.rotation.set(-0.12, 0, 0.1);
  rig.arms[0].fore.rotation.x = -0.22;
  rig.arms[1].fore.rotation.x = -0.3;
  scene.add(rig.group);
  const armor = buildArmor(rig);
  // Everything on this stage wears materials of its OWN — copies of the ones the whole game shares
  // (meshUtils' BAKED and its mat() cache). three hangs a 'dispose' listener on each material a
  // renderer draws and takes it off only when that MATERIAL is disposed; left on the shared ones,
  // each opening of the tab would leave its dead renderer held by them for good. The copies are
  // disposed with the stage (disposeCharacter), and the shared ones never meet this renderer.
  const own = new Map();
  const copy = (m) => own.get(m) ?? own.set(m, m.clone()).get(m);
  scene.traverse((o) => {
    if (o.material) o.material = Array.isArray(o.material) ? o.material.map(copy) : copy(o.material);
  });

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  const s = { renderer, scene, camera, rig, armor, materials: [...own.values()], raf: 0, turn: 0.5, drag: null, last: performance.now(), canvas };

  const size = () => {
    const w = canvas.clientWidth || 300;
    const h = canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  size();
  s.size = size;

  // a hand on him turns him; let go, and he turns slowly by himself again
  canvas.addEventListener('pointerdown', (e) => {
    s.drag = { x: e.clientX, turn: s.turn };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (s.drag) s.turn = s.drag.turn + (e.clientX - s.drag.x) * 0.012;
  });
  const drop = () => (s.drag = null);
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
  return s;
}

// the figure dressed as the save says: the weapon in his fist, his path's outfit for his rank, his crown
function dressStage() {
  if (!stage) return;
  const s = getState();
  const tier = wieldedWeapon().tier ?? 0;
  stage.rig.weaponTiers.forEach((w, i) => (w.group.visible = i === tier));
  const item = focusInHand();
  stage.rig.slot.visible = !weaponHungUp() && !item;
  stage.rig.back.visible = false;
  stage.armor.set({ path: pathId(), tier: armorTier(s.rank), crowned: isCrowned() });
  // what he wears of the smith's work, as the game's own figure wears it (GEAR-looks)
  const worn = wornGear(s);
  stage.armor.setMetal(worn.armor);
  setWeaponMetal(stage.rig, 'sword', worn.sword);
  setWeaponMetal(stage.rig, 'mace', worn.mace);
  stage.armor.setHand(item);
}

function frame() {
  if (!stage) return;
  const now = performance.now();
  const dt = Math.min(0.1, (now - stage.last) / 1000);
  stage.last = now;
  if (!stage.drag) stage.turn += dt * 0.5;
  stage.rig.group.rotation.y = stage.turn;
  // he breathes
  const breath = Math.sin(now / 900) * 0.006;
  stage.rig.chest.position.y += (breath - (stage.breath ?? 0));
  stage.breath = breath;
  stage.camera.position.set(0, 1.12, 5.1);
  stage.camera.lookAt(0, 0.92, 0);
  stage.renderer.render(stage.scene, stage.camera);
  stage.raf = requestAnimationFrame(frame);
}

// what is drawn of him just now, for the smoke suite: null while the tab is shut
export const characterStage = () => (stage ? { triangles: stage.renderer.info.render.triangles, worn: stage.armor.worn(), hand: stage.armor.hand(), weapon: stage.rig.slot.visible } : null);

export function disposeCharacter() {
  if (!stage) return;
  cancelAnimationFrame(stage.raf);
  stage.scene.traverse((o) => {
    if (o.isMesh || o.isSkinnedMesh) o.geometry?.dispose();
  });
  for (const m of stage.materials) m.dispose(); // (the stage's own copies: see buildStage)
  stage.renderer.dispose();
  stage.renderer.forceContextLoss();
  stage = null;
}

// ---------- the page ----------

function vitals() {
  const s = getState();
  const live = liveView() ?? {};
  const id = pathId();
  const w = wieldedWeapon();
  const item = focusInHand();
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const hand = item ? FOCI[item].name : weaponHungUp() ? 'Nothing (your weapon is on the rack)' : `${cap(w.name ?? 'your stick')} — damage ${one(handDamage(s, w))}`;
  const rows = [
    ['Health', live.maxHp ? `${Math.ceil(live.hp)} of ${live.maxHp}` : '—'],
    ['Stamina today', `${Math.floor(s.stamina.current)} of ${staminaCap()}`],
    ['In hand', hand],
  ];
  if (id) {
    rows.push(['Outfit', `the ${PATHS[id].name}’s, as a ${TIERS[armorTier(s.rank)]} wears it — turns aside ${pct(outfitShare())} of every blow`]); // (the outfit's own: the smith's armor has its own row below)
    rows.push(striking(id, s.rank, w, item));
  }
  rows.push(...gearLines(s));
  return rows.map(([k, v]) => `<div class="ch-row"><span>${k}</span><b>${esc(v)}</b></div>`).join('');
}

// How hard he strikes, every part of it shown — the rule itself is src/combat/arts.js (damageOf, cast,
// swing), and each figure here is read from the same places it reads them:
//   a swordsman's blow is the weapon's damage plus his rank's training, raised by his virtue (his
//   plain swing is exactly that, and each sword art is a measure of it);
//   a spell or a device is its own number raised by his virtue, by his rank and — a wizard's — by what
//   he casts through.
const trim = (n) => String(Number(n.toFixed(2)));
function striking(id, rank, weapon, item) {
  const virtue = `${STAT_NAMES[PATHS[id].virtue]} ${pathLevel()}`;
  const grown = pathPower();
  if (id === 'sword') {
    if (weaponHungUp()) return ['Your blow', 'None with empty hands: a sword art needs a weapon'];
    const base = handDamage(getState(), weapon); // (the weapon's own damage, as the smith's work on it leaves it)
    const edge = CONFIG.paths.edge[rank] ?? 0;
    return ['Your blow', `${trim((base + edge) * grown)} — the weapon’s ${one(base)}${edge ? ` + ${edge} for a ${rank}’s training` : ''}, ×${grown.toFixed(2)} for ${virtue}`];
  }
  const byRank = CONFIG.paths.rankPower[rank] ?? 1;
  let through = 1;
  let how = '';
  if (id === 'wizard') {
    if (item) {
      through = FOCI[item].power;
      how = `, the ${FOCI[item].name.toLowerCase()} ×${through}`;
    } else if (rankStep(rank) >= rankStep(CONFIG.paths.handsFrom)) {
      through = CONFIG.paths.handsPower;
      how = `, bare hands ×${through}`;
    } else {
      return ['Arts strike', 'Not without a spellcaster in hand (X takes one up)'];
    }
  }
  return ['Arts strike', `×${(grown * byRank * through).toFixed(2)} — ${virtue} ×${grown.toFixed(2)}, a ${rank} ×${byRank}${how}`];
}

// The smith's work, for a man who owns some (none: no rows at all, and the page is as it was). Each piece WORN:
// a blade's metal, its edge and the damage it gives (beside a plain one's); armor's metal, its repair, and the
// share of a blow turned with it and without it (the outfit's alone); barding, said plainly to be for show. Then
// what is put by. Every number is gear.js's own (gearRows).
const GEAR_LABEL = { sword: 'Your sword', mace: 'Your mace', armor: 'Your armor', barding: 'Your horse’s armor' };
const GEAR_NOUN = { sword: 'sword', mace: 'mace', armor: 'armor', barding: 'horse armor' };
function gearLines(s) {
  if (!hasGear(s)) return [];
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const named = (r) => `${cap(r.name)} (${r.grade}${r.won ? ', won' : ''})`;
  const rows = [];
  const kept = [];
  for (const r of gearRows(s)) {
    if (r.virtual) continue; // (the peddler's form, unworked: the In hand row says it)
    if (!r.worn) {
      kept.push(`${r.name} ${GEAR_NOUN[r.slot]}`);
      continue;
    }
    if (r.slot === 'sword' || r.slot === 'mace') {
      const edge = materialById(r.mat).holds ? `${pct(r.sharp)} sharp` : 'it never dulls';
      rows.push([GEAR_LABEL[r.slot], `${named(r)}, ${edge} — damage ${one(r.damage)} a blow (a plain ${r.slot}: ${one(r.plain)})`]);
    } else if (r.slot === 'armor') {
      rows.push([GEAR_LABEL.armor, `${named(r)}, ${pct(r.cond)} sound — with it you turn aside ${pct(armorShare())} of every blow; without it, ${pct(outfitShare())}`]);
    } else {
      rows.push([GEAR_LABEL.barding, ownsHorse() ? `${named(r)} on ${horseName() ?? 'your horse'} — for show today: nothing can hurt her yet` : `${named(r)} — for show, once you have a horse of your own`]);
    }
  }
  if (kept.length) rows.push(['Put by', kept.join(', ')]);
  return rows;
}

function virtues() {
  const s = getState();
  const mine = PATHS[pathId()]?.virtue;
  return Object.entries(STAT_NAMES)
    .map(([key, name]) => {
      const st = s.stats[key];
      const need = CONFIG.xpPerLevel * st.level;
      return `<div class="ch-virtue v-${key}${key === mine ? ' mine' : ''}" data-virtue="${key}">
          <span class="ch-v-name">${name}${key === mine ? ' <i>your path</i>' : ''}</span>
          <span class="ch-v-level">level ${st.level}</span>
          <span class="ch-v-bar"><i style="width:${Math.min(100, Math.round((st.xp / need) * 100))}%"></i></span>
          <span class="ch-v-xp">${st.xp} / ${need} XP</span>
        </div>`;
    })
    .join('');
}

function arts() {
  const path = getPath();
  if (!path) return '';
  const P = PATHS[path.id];
  const V = STAT_NAMES[P.virtue];
  const level = pathLevel();
  const rows = artsOf(path.id)
    .map((a) => {
      const st = artStatus(a, level, path.learned);
      // (an artificer's device, taught and waiting at the bench, is still 'ready' in the save's terms)
      const word =
        st === 'learned'
          ? 'Learned'
          : st === 'ready'
            ? artToBuild() === a.id
              ? 'Taught — to be built at the workbench in the training yard'
              : artToBuild()
                ? `First build the ${artById(artToBuild()).name}; then Sir ${CONFIG.knight.name} can teach you this`
                : `Sir ${CONFIG.knight.name} can teach you this now`
            : `Taught at ${V} level ${a.level}`;
      return `<div class="ch-art" data-art="${a.id}" data-state="${st}">
          <span class="ch-key">${a.slot}</span>
          <span class="ch-art-name">${esc(a.name)}</span>
          <span class="ch-art-state">${word}</span>
          <span class="ch-art-tell">${esc(a.tell)}</span>
        </div>`;
    })
    .join('');
  const extra =
    path.id === 'wizard'
      ? `<p class="muted">F (or a click) casts a Spark through the wand, book or staff in your hand; X changes which. ${
          rankStep(getState().rank) >= rankStep(CONFIG.paths.handsFrom)
            ? `At your rank the lesser spells can also be cast bare-handed, at ${pct(CONFIG.paths.handsPower)} power.`
            : `From the rank of ${CONFIG.paths.handsFrom} the lesser spells can be cast bare-handed.`
        }</p>`
      : path.id === 'sword'
        ? '<p class="muted">Your plain swing (F, or a click) is your path’s own blow and grows with it; each art here is measured from that blow. In the air, once you know the Rising Cut, F is the Falling Cut.</p>'
        : path.id === 'artificer'
          ? `<p class="muted">Each device is taught by Sir ${CONFIG.knight.name} and then built at the workbench in his yard.</p>`
          : '<p class="muted">You cast with your off hand: your weapon stays in the other.</p>';
  return `<div class="sheet-section" data-ch-arts>
      <h2>The Arts of the ${P.name} <span class="sub">keys 1–6</span></h2>
      ${rows}
      ${extra}
    </div>`;
}

function noPath() {
  const s = getState();
  const can = rankStep(s.rank) >= rankStep(CONFIG.paths.minRank);
  const list = PATH_ORDER.map((id) => {
    const P = PATHS[id];
    return `<div class="ch-path v-${P.virtue}"><b>The ${P.name}</b> <span>${STAT_NAMES[P.virtue]} — yours is level ${s.stats[P.virtue].level}</span><p>${esc(P.line)}</p></div>`;
  }).join('');
  return `<div class="sheet-section" data-ch-nopath>
      <h2>The Four Paths <span class="sub">${can ? 'yours to choose' : `at the rank of ${CONFIG.paths.minRank}`}</span></h2>
      <p class="muted">${
        can
          ? `You are a ${s.rank}: Sir ${CONFIG.knight.name}, in the training yard north-west of the green, will have you choose one — once, and for good.`
          : `When you are a ${CONFIG.paths.minRank}, Sir ${CONFIG.knight.name} (in the training yard north-west of the green) will have you choose one — once, and for good.`
      } Each grows out of one virtue: he teaches its arts as that virtue rises, and every level of it makes them strike harder.</p>
      ${list}
    </div>`;
}

function ascension() {
  const s = getState();
  if (rankStep(s.rank) < 1 && !s.arc) return '';
  const WORK = { wolves: 'The wolves in the Brackenwood', boar: 'The great boar by the east road', bandits: `The bandits’ camp short of ${CONFIG.realm.city}` };
  const AFTER = { wolves: 'the wolves', boar: 'the boar', bandits: 'the bandits' };
  // (he gives the work one piece at a time, in this order: a later piece his rank already allows waits on the one before it)
  const ids = Object.keys(WORK);
  const next = ids.find((id) => taskState(id) !== 'done');
  const rows = Object.entries(WORK)
    .map(([id, name], i) => {
      const st = taskState(id);
      const how = s.arc?.[id]?.how;
      const word =
        st === 'done'
          ? `Done — by ${how === 'wits' ? 'wits' : 'arms'}`
          : st === 'taken'
            ? 'In hand: follow the mark along the east road'
            : st === 'open'
              ? id === next
                ? `Sir ${CONFIG.knight.name} has it to give`
                : `After ${AFTER[ids[i - 1]]}`
              : `Work for a ${CONFIG.arc[id].rank}`;
      return `<div class="ch-row" data-task="${id}" data-state="${st}"><span>${name}</span><b>${word}</b></div>`;
    })
    .join('');
  const militia = militiaRaised()
    ? `Raised — ${militiaStrength()} will stand with you`
    : rankStep(s.rank) >= rankStep(CONFIG.arc.militia.rank)
      ? knownFolk() >= CONFIG.arc.militia.friends
        ? `Sir ${CONFIG.knight.name} can raise it for you`
        : `${knownFolk()} of ${CONFIG.arc.militia.friends} neighbors know you by name`
      : `Will muster for a ${CONFIG.arc.militia.rank} the village knows`;
  const crown = isCrowned() ? 'Crowned' : coronationOwed() ? `Earned — Sir ${CONFIG.knight.name} waits to crown you` : `At the rank of King (${CONFIG.ranks.at(-1).totalLevels} virtue levels)`;
  return `<div class="sheet-section" data-ch-arc>
      <h2>The Ascension <span class="sub">Sir ${CONFIG.knight.name}’s work</span></h2>
      ${rows}
      <div class="ch-row" data-militia><span>The ${CONFIG.realm.village} militia</span><b>${militia}</b></div>
      <div class="ch-row" data-crown><span>The Coronation</span><b>${crown}</b></div>
      <p class="muted">This work pays coins and a line in your deeds — never XP. Virtue is earned only by real deeds, logged at the Quest Board.</p>
    </div>`;
}

export function renderCharacter(el) {
  disposeCharacter();
  const s = getState();
  const id = pathId();
  const name = heroName();
  const prog = rankProgress(s.stats);
  el.innerHTML = `
    <div class="ch-top">
      <div class="ch-figure"><canvas data-ch-canvas width="300" height="420"></canvas><span class="muted">drag to turn</span></div>
      <div class="ch-who">
        <div class="ch-name" data-ch-name>${name ? esc(name) : 'No name yet'}</div>
        <div class="ch-rank" data-ch-rank>${isCrowned() ? 'King, crowned' : s.rank}${id ? ` · ${PATHS[id].name}` : ''}</div>
        ${id ? `<p class="ch-line">${esc(PATHS[id].line)}</p>` : ''}
        ${
          prog.next
            ? `<div class="ch-road"><span class="ch-v-bar"><i style="width:${Math.round(prog.frac * 100)}%"></i></span><span class="muted">${prog.need} virtue level${prog.need === 1 ? '' : 's'} to ${prog.next} · ${prog.total} of ${prog.to}</span></div>`
            : ''
        }
        <div class="ch-vitals" data-ch-vitals>${vitals()}</div>
      </div>
    </div>
    <div class="sheet-section" data-ch-virtues>
      <h2>The Four Virtues <span class="sub">earned by real deeds</span></h2>
      ${virtues()}
    </div>
    ${id ? arts() : noPath()}
    ${ascension()}`;
  try {
    stage = buildStage(el.querySelector('[data-ch-canvas]'));
    dressStage();
    frame();
  } catch {
    // (no second drawing surface to be had on this device: the page is still his stats)
    stage = null;
    el.querySelector('.ch-figure')?.classList.add('none');
  }
}
