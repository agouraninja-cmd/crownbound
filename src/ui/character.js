import * as THREE from 'three';
import './character.css';
import { CONFIG, rankProgress, MASTER_ORDER, masterWho, masterOfPath } from '../state/config.js';
import { getState, onChange, heroName, heroLooks, totalLevels, totalXp, STAT_NAMES, staminaCap, wieldedWeapon, weaponHungUp, getTraining, titlePath, canChooseMentor, virtueLevelOf, pathPower, armorShare, outfitShare, ownsHorse, horseName, healthShare, focusInHand, artToBuild, artsKnown, keysOf, setKey, stoneShown, taskState, militiaRaised, militiaStrength, knownFolk, coronationOwed, isCrowned } from '../state/state.js';
import { handDamage, hasGear, gearRows, materialById, wornGear } from '../state/gear.js';
import { PATHS, PATH_ORDER, FOCI, FOCUS_ORDER, ARTS, an, artById, artsOf, artStatus, armorTier, rankStep, levelsOf, nextOf, teachable, inWords } from '../state/paths.js';
import { homeOf, benchOf } from '../ascent/mentorTalk.js';
import { buildPlayerMesh, applyLooks, setWeaponMetal } from '../player/playerMesh.js';
import { REAL_HERO } from '../player/heroLook.js';
import { hideClassic, wearRealBody } from '../player/realHero.js';
import { buildArmor } from '../player/armor.js';

// The Character page (v5; The Four Masters; The Five Virtues, 2026-12-14): the second tab of the Esc
// panel, beside Settings. His figure, turning, in the outfit of his title and rank — a small scene and
// renderer of its own, alive only while the tab is open — and beside it what he is: name, rank, his title
// and whose squire he is, his health (a Meric's is the most), what his outfit turns aside and how hard he
// strikes, the five virtues and all the XP he has ever earned (what the dragic's arts weigh a mind
// against), the six keys and what is on them, every art of the five paths and how it stands, and the
// Ascension's work. Before he has a mentor: the five masters of the Brackenwood and where each one trains.
// One thing is set here, and only one: which arts he carries on the keys 1–6 (a click calls setKey;
// the page draws itself again when the training changes). Nothing is bought here and nothing pays XP
// (the Tome renames him; each master teaches him his own kind; his journal is where a virtue grows).
// Every number on it is read where the game reads it: config.js, paths.js, the save, and the same
// reckoning arts.js does.
// The smith's work (src/state/gear.js; GEAR-rules wrote these parts): the hand's damage is the one the swing deals
// (gear.js handDamage — with no gear the weapon's own number, so the page is as it was), and only a man who OWNS
// some of the smith's work is shown rows of it: each piece worn, what it does, and what is put by.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (k) => `${Math.round(k * 100)}%`;
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// a damage as it is shown: a whole number as it is, any other to one decimal (a weapon worked by the smith)
const one = (n) => (Number.isInteger(n) ? String(n) : String(Number(n.toFixed(1))));
const TIERS = ['Squire', 'Knight', 'Lord'];
// "A", "A and B", "A, B and C" — or, with `or`, "A, B or C"
const listOf = (names, and = 'and') => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names.at(-1)}`);
// each path's arts as the page speaks of them, together and one alone (rules.js uses the same words): the
// swordsman's cuts, the wizard's spells (sorcery among them since The Five Virtues), the artificer's devices,
// the dragic's dark magic, the meric's healing and growing
const KIND = { sword: 'cuts', wizard: 'spells', artificer: 'devices', dragic: 'dark magic', meric: 'healing and growing' };
const KIND_ONE = { sword: 'cut', wizard: 'spell', artificer: 'device', dragic: 'dark art', meric: 'meric’s art' };
// …and counted, from the table: "six cuts", "twelve spells", "eleven arts of dark magic"
const KIND_COUNTED = { dragic: 'arts of dark magic', meric: 'arts of healing and growing' };
const counted = (id) => `${inWords(artsOf(id).length)} ${KIND_COUNTED[id] ?? KIND[id]}`;
// a count as the game says one elsewhere: "12,345"
const count = (n) => Math.round(n).toLocaleString('en-US');
// the arts that weigh a mind against his own (a piece of theirs has `under`: the share of HIS whole XP a
// creature's must be below — paths.js; arts.js `weaker`), and the arts that last until their own key ends them
const mindArts = () => ARTS.filter((a) => a.does.some((d) => typeof d.under === 'number'));
const lastingArts = (id) => artsOf(id).filter((a) => a.cast.again);
// a state's words end without a stop, unless they hold a sentence of their own (Master Gervase's bench
// before the showing: "…where Master Gervase works. Ask him to show you the way")
const sentence = (s) => (/\.\s/.test(s) ? `${s}.` : s);

// a day as the Tome writes a deed's: "7 Dec ’26" (training.since is an ISO time, or a bare day)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dayOf(when) {
  if (typeof when !== 'string') return '';
  const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(when);
  const d = ymd ? new Date(+ymd[1], +ymd[2] - 1, +ymd[3]) : new Date(when); // (a bare day is his own local day)
  return Number.isFinite(d.getTime()) ? `${d.getDate()} ${MONTHS[d.getMonth()]} ’${String(d.getFullYear()).slice(2)}` : '';
}

// what main.js knows that the save does not: his health now ({ hp, maxHp })
let liveView = () => null;
export function setCharacterView(fn) {
  liveView = fn;
}

// ---------- the figure ----------
let stage = null; // { renderer, scene, camera, rig, armor, materials, raf, turn, drag, canvas }
let page = null; // the element the page is drawn in, while the tab is open (null once it is shut)
let noFigure = false; // no drawing surface could be had for the figure on this opening
const bound = new WeakSet(); // the elements whose clicks are already listened to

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
  // the realistic hero (a test): the figure built in code hidden before the armour takes note of its meshes
  if (REAL_HERO) hideClassic(rig);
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
  const s = { renderer, scene, camera, rig, armor, ground, fit: 1, own, copy, materials: [...own.values()], raf: 0, turn: 0.5, drag: null, last: performance.now(), canvas };
  // ...and the real body put on once it has loaded, in materials of the stage's own
  if (REAL_HERO) {
    wearRealBody(rig)
      .then((real) => {
        if (stage !== s) {
          for (const m of real.meshes) { m.geometry.dispose(); m.material.dispose(); }
          return;
        }
        for (const m of real.meshes) {
          const shared = m.material;
          m.material = copy(shared);
          shared.dispose();
        }
        s.materials = [...own.values()];
      })
      .catch(() => {});
  }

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

// the figure dressed as the save says: the weapon in his fist, his TITLE's outfit for his rank (none
// before he has a mentor), his crown
function dressStage() {
  if (!stage) return;
  const s = getState();
  // his height and age, as he is in the world (His Height and Age): his size, his head, his hair and beard, the
  // years' bend in his back (the animator's stoop: the chest forward, the head brought up)
  const look = applyLooks(stage.rig, heroLooks());
  // (his hair is built afresh with the game's shared materials: put the stage's own copies on it, as on the rest)
  stage.rig.hairdo.traverse((o) => {
    if (o.material) o.material = Array.isArray(o.material) ? o.material.map(stage.copy) : stage.copy(o.material);
  });
  stage.materials = [...stage.own.values()];
  stage.rig.chest.rotation.x = look.stoop;
  stage.rig.head.rotation.x = -0.85 * look.stoop;
  // the eye framed to him: a tall man (and his hat) kept in the picture, a small one smaller in it but never lost
  stage.fit = Math.max(0.62, look.scale);
  stage.ground.scale.setScalar(Math.max(0.5, look.scale));
  const tier = wieldedWeapon().tier ?? 0;
  stage.rig.weaponTiers.forEach((w, i) => (w.group.visible = i === tier));
  const item = focusInHand();
  stage.rig.slot.visible = !weaponHungUp() && !item;
  stage.rig.back.visible = false;
  stage.armor.set({ path: titlePath(), tier: armorTier(s.rank), crowned: isCrowned() });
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
  const k = stage.fit ?? 1;
  stage.camera.position.set(0, 1.12 * k, 5.1 * k);
  stage.camera.lookAt(0, 0.92 * k, 0);
  stage.renderer.render(stage.scene, stage.camera);
  stage.raf = requestAnimationFrame(frame);
}

// what is drawn of him just now, for the smoke suite: null while the tab is shut
export const characterStage = () => (stage ? { triangles: stage.renderer.info.render.triangles, worn: stage.armor.worn(), hand: stage.armor.hand(), weapon: stage.rig.slot.visible } : null);

// the tab shut (settings.js calls this on every redraw of the panel and as it closes): the figure's
// drawing surface is given back, and a change to his training no longer redraws the page
export function disposeCharacter() {
  // (a button of the page left holding the focus — paint() gives it back after a key set — would still take a Space
  // or an Enter pressed in the world once the panel is hidden: it is let go as the page shuts)
  const held = page?.ownerDocument?.activeElement;
  if (held && page.contains?.(held)) held.blur?.();
  page = null;
  noFigure = false;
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

// ---------- who he is ----------

// why his title is his: the virtue it follows — or, over a tie at the top, that a tie keeps the title
// he holds (state.js settleTitle: it changes only when another virtue PASSES it)
function strongest(title, stats) {
  const mine = PATHS[title].virtue;
  const lv = stats[mine].level;
  const keys = Object.keys(STAT_NAMES);
  if (keys.some((k) => stats[k].level > lv)) return ''; // (never so: a load puts the title right)
  const level = keys.filter((k) => k !== mine && stats[k].level === lv);
  if (!level.length) return `${STAT_NAMES[mine]} is your strongest virtue, at level ${lv}: your title and your outfit follow it.`;
  return `${listOf([mine, ...level].map((k) => STAT_NAMES[k]))} stand level, at ${lv}: a tie keeps the title you hold.`;
}

// his title under his rank, and whose squire he is — none of it before he has a mentor
function titleLines(t, s) {
  if (!t) return '';
  const since = dayOf(t.since);
  const why = strongest(t.title, s.stats);
  return `<div class="ch-title" data-ch-title>${PATHS[t.title].name}</div>
        <div class="ch-mentor" data-ch-mentor>squire of ${masterWho(t.mentor)}${since ? ` since ${since}` : ''}</div>
        ${why ? `<p class="ch-line">${esc(why)}</p>` : ''}`;
}

// ---------- what he is worth in a fight ----------

const row = ([k, v], hook = '', cls = '') => `<div class="ch-row${cls ? ` ${cls}` : ''}"${hook ? ` ${hook}` : ''}><span>${k}</span><b>${esc(v)}</b></div>`;
const trim = (n) => String(Number(n.toFixed(2)));

function vitals() {
  const s = getState();
  const t = getTraining();
  const live = liveView() ?? {};
  const w = wieldedWeapon();
  const item = focusInHand();
  // (with a spellcaster in hand, F — or a click — casts the Spark through it: arts.js attack())
  const spark = ARTS.find((a) => a.path === 'wizard' && a.slot === 'basic');
  // (the hand's damage is the one the swing deals: gear.js handDamage — with no gear, the weapon's own number)
  const hand = item ? `${FOCI[item].name} — F casts the ${spark.name} through it` : weaponHungUp() ? 'Nothing (your weapon is on the rack)' : `${cap(w.name ?? 'your stick')} — damage ${one(handDamage(s, w))}`;
  // (his health is his title's too — CONFIG.paths.health, state.js healthShare: a Meric's alone is more than a man's own)
  const more = t ? healthShare() - 1 : 0;
  const hardy = more > 0 ? ` — ${an(PATHS[t.title].name)} has ${pct(more)} more than any other title` : '';
  let out = [
    // (in whole points: a title's share of a man's own health need not come out even)
    ['Health', live.maxHp ? `${Math.ceil(live.hp)} of ${Math.ceil(live.maxHp)}${hardy}` : '—'],
    ['Stamina today', `${Math.floor(s.stamina.current)} of ${staminaCap()}`],
    ['In hand', hand],
  ]
    .map((r, i) => row(r, i === 0 ? 'data-health' : ''))
    .join('');
  // the smith's work he owns (none: no rows), after the rest
  const gear = gearLines(s).map((r) => row(r)).join('');
  if (!t) return out + gear; // (no mentor: no outfit, and his swing is the weapon in his hand alone — the row above)
  // (the outfit's own share: the smith's armor has its own row below)
  out += row(['Outfit', `the ${PATHS[t.title].name}’s, as ${an(TIERS[armorTier(s.rank)])} wears it — turns aside ${pct(outfitShare())} of every blow`], 'data-outfit');
  out += row(['Your blow', blowWords(s.rank, w)], 'data-blow');
  const known = new Set(artsKnown().map((a) => a.path));
  if (known.size) {
    out += row(['Arts strike', 'each kind with its own virtue'], 'data-strike');
    for (const id of PATH_ORDER) if (known.has(id)) out += row([cap(KIND[id]), strikeWords(id, s.rank, w, item)], `data-strike="${id}"`, 'ch-sub');
  }
  return out + gear;
}

// How hard he strikes, every part of it shown — the rule itself is src/combat/arts.js (damageOf, cast,
// swing), and each figure here is read from the same places it reads them:
//   his plain swing (F, or a click) is the weapon's damage plus his rank's training, raised by
//   Athleticism (a trained man's: he has a mentor), and every cut is a measure of that blow;
//   a spell, a device, a dark art or a meric's is its own number raised by ITS OWN virtue and by his
//   rank — and a spell's by what he casts it through: the spellcaster in his hand (FOCI), or his bare
//   hand, at any rank (CONFIG.paths.hands: softer, and ready again sooner).
function blowWords(rank, weapon) {
  if (weaponHungUp()) return 'None with empty hands';
  const base = handDamage(getState(), weapon); // (the weapon's own damage, as the smith's work on it leaves it)
  const edge = CONFIG.paths.edge[rank] ?? 0;
  const grown = pathPower('sword');
  return `${trim((base + edge) * grown)} — the weapon’s ${one(base)}${edge ? ` + ${edge} for ${an(rank)}’s training` : ''}, ×${grown.toFixed(2)} for ${STAT_NAMES[PATHS.sword.virtue]} ${virtueLevelOf('sword')}`;
}
function strikeWords(id, rank, weapon, item) {
  const grown = pathPower(id);
  const virtue = `${STAT_NAMES[PATHS[id].virtue]} ${virtueLevelOf(id)} ×${grown.toFixed(2)}`;
  if (id === 'sword') return weaponHungUp() ? 'None with empty hands: a cut needs a weapon' : `each a measure of your blow — ${virtue}`;
  const byRank = CONFIG.paths.rankPower[rank] ?? 1;
  let through = 1;
  let how = '';
  if (id === 'wizard') {
    if (item) {
      through = FOCI[item].power;
      how = `, the ${FOCI[item].name.toLowerCase()} ×${through}`;
    } else {
      // (no spellcaster in hand: every spell is thrown from his bare hand, whatever his rank)
      const hands = CONFIG.paths.hands;
      through = hands.power;
      how = `, a bare hand ×${through} (ready again in ${pct(hands.cooldown)} of the time)`;
    }
  }
  return `×${(grown * byRank * through).toFixed(2)} — ${virtue}, ${an(rank)} ×${byRank}${how}`;
}

// The smith's work, for a man who owns some (none: no rows at all, and the page is as it was). Each piece WORN:
// a blade's metal, its edge and the damage it gives (beside a plain one's); armor's metal, its repair, and the
// share of a blow turned with it and without it (the outfit's alone); barding, said plainly to be for show. Then
// what is put by. Every number is gear.js's own (gearRows).
const GEAR_LABEL = { sword: 'Your sword', mace: 'Your mace', armor: 'Your armor', barding: 'Your horse’s armor' };
const GEAR_NOUN = { sword: 'sword', mace: 'mace', armor: 'armor', barding: 'horse armor' };
function gearLines(s) {
  if (!hasGear(s)) return [];
  const named = (r) => `${cap(r.name)} (${r.grade}${r.won ? ', won' : ''})`;
  const rows = [];
  const kept = [];
  for (const r of gearRows(s)) {
    if (r.virtual) continue; // (his old blade, unworked: the In hand row says it)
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

// The virtues, each with the kind of art it grows — and, under them, ALL the XP he has ever earned
// (state.js totalXp: what the levels he holds cost, and what he has toward the next of each). That one
// number is what a mind is weighed against: the dragic's arts that take or fell one (their own rows say
// by what share).
function virtues() {
  const s = getState();
  const mine = PATHS[titlePath()]?.virtue;
  const names = Object.entries(STAT_NAMES);
  const rows = names
    .map(([key, name]) => {
      const st = s.stats[key];
      const need = CONFIG.xpPerLevel * st.level;
      const feeds = PATH_ORDER.find((id) => PATHS[id].virtue === key);
      return `<div class="ch-virtue v-${key}${key === mine ? ' mine' : ''}" data-virtue="${key}">
          <span class="ch-v-name">${name}${feeds ? ` <small>${KIND[feeds]}</small>` : ''}${key === mine ? ' <i>your title</i>' : ''}</span>
          <span class="ch-v-level">level ${st.level}</span>
          <span class="ch-v-bar"><i style="width:${Math.min(100, Math.round((st.xp / need) * 100))}%"></i></span>
          <span class="ch-v-xp">${st.xp} / ${need} XP</span>
        </div>`;
    })
    .join('');
  const weigh = mindArts();
  return `${rows}
      <div class="ch-row ch-xp" data-ch-xp><span>All your XP</span><b>${count(totalXp())} — every point you have ever earned, in all ${inWords(names.length)} virtues</b></div>
      ${weigh.length ? `<p class="muted" data-ch-minds>${esc(`${listOf(weigh.map((a) => a.name))} weigh a creature’s XP against this number (${listOf([...new Set(weigh.map((a) => `the ${PATHS[a.path].name}’s`))])} arts, below).`)}</p>` : ''}`;
}

// ---------- the keys 1–6 ----------
// Six boxes, each with the art on it (or "empty") and a × that empties it; and for every art he has
// learned (never the F-arts), the keys to put it on. An art already on another key changes places with
// the one there (setKey). Every button here calls setKey and nothing else: the page draws itself again
// when the training changes (the listener at the foot of this file).
function keysSection(t) {
  const keys = keysOf();
  // (an id he does not know — a stale save — is no art: arts.js treats that key as empty, and so does this)
  const onKey = keys.map((id) => (typeof id === 'string' && t.learned[id] ? artById(id) : null));
  const boxes = onKey
    .map((art, i) => {
      const k = i + 1;
      const what = art ? `Take ${art.name} off key ${k}` : keys[i] === null ? `Key ${k} is empty` : `Clear key ${k}`;
      return `<div class="ch-keybox${art ? '' : ' empty'}" data-key-slot="${k}" data-art="${art ? art.id : ''}">
          <span class="ch-k">${k}</span>
          <span class="ch-k-name">${art ? esc(art.name) : 'empty'}</span>
          <button class="ch-k-clear" data-clear="${k}" title="${esc(what)}" aria-label="${esc(what)}"${keys[i] === null ? ' disabled' : ''}>×</button>
        </div>`;
    })
    .join('');
  const known = artsKnown();
  const puts = known
    .map((a) => {
      const on = onKey.indexOf(a) + 1;
      const buttons = keys
        .map((_, i) => `<button data-put="${a.id}:${i + 1}" title="Put ${esc(a.name)} on key ${i + 1}"${on === i + 1 ? ' class="on" disabled' : ''}>${i + 1}</button>`)
        .join('');
      return `<div class="ch-put" data-put-art="${a.id}">
          <span class="ch-put-name">${esc(a.name)} <small>${KIND_ONE[a.path]}</small></span>
          <span class="ch-put-on">${on ? `on key ${on}` : 'on no key'}</span>
          <span class="ch-put-keys">${buttons}</span>
        </div>`;
    })
    .join('');
  const teacher = masterWho(t.mentor);
  return `<div class="sheet-section" data-ch-keys>
      <h2>The Keys <span class="sub">the ${inWords(keys.length)} arts you carry</span></h2>
      <div class="ch-keys">${boxes}</div>
      ${
        known.length
          ? `<p class="muted">Put any art you have learned on a key. An art already on another key changes places with the one there.</p>
      ${puts}`
          : `<p class="muted">Nothing learned yet. ${
              artToBuild() ? `Once built, the ${artById(artToBuild()).name} goes on the first empty key.` : `${teacher} teaches you your first art, and it goes on the first empty key.`
            }</p>`
      }
    </div>`;
}

// ---------- every art of the five paths ----------
// Grouped by path, each with how it stands for him, in plain words. Each path's arts come in their
// order, each once ITS OWN virtue reaches its level, each taught by its own kind's master (One Kind Each:
// paths.js teachable / upcoming; state.js learnArt).
function artWords(a, f) {
  const V = STAT_NAMES[PATHS[a.path].virtue];
  const by = masterWho(masterOfPath(a.path)); // (the one master who teaches it)
  // the F-arts: never taught, never on a key — they come with another
  if (a.slot === 'basic') {
    return artStatus(a, f.levels[PATHS[a.path].virtue], f.learned) === 'learned'
      ? ['learned', 'Yours: F, with a spellcaster in hand', 'F']
      : ['locked', `Comes with your first ${KIND_ONE[a.path]}`, 'F'];
  }
  if (a.slot === 'air') {
    return artStatus(a, f.levels[PATHS[a.path].virtue], f.learned) === 'learned' ? ['learned', 'Yours: F, in the air', 'F'] : ['locked', `Comes with the ${artById(a.with).name}`, 'F'];
  }
  if (f.learned[a.id]) {
    const key = f.onKey.indexOf(a.id) + 1;
    return ['learned', key ? `Learned · on key ${key}` : 'Learned · on no key', key ? String(key) : ''];
  }
  if (!f.mentor) return ['mentor', `${by} teaches this to a squire, from ${V} ${a.level}`, ''];
  if (f.building === a.id) return ['build', sentence(`Taught — build it at ${f.bench}`), ''];
  if (f.ready.has(a.id)) return ['ready', `${by} can teach you this now`, ''];
  const reached = f.levels[PATHS[a.path].virtue] >= a.level;
  if (reached && nextOf(a.path, f.learned) === a && f.building) return ['held', `First build the ${artById(f.building).name}; then ${by} can teach you this`, ''];
  // (its path's arts come in their order: one whose virtue is reached waits on the art before it)
  const before = artsOf(a.path)[artsOf(a.path).indexOf(a) - 1];
  if (reached && before) return ['after', `After ${before.name}`, ''];
  return ['locked', `At ${V} ${a.level}`, ''];
}

// a word for each kind, under its arts: how they are used, and (a device) where it is built
function kindNote(id, f) {
  if (id === 'sword') {
    const air = ARTS.find((a) => a.path === 'sword' && a.slot === 'air');
    return `Every cut is a measure of your blow, and needs a weapon in hand: with a spellcaster in hand, a cut borrows your weapon for the stroke. In the air, once you know the ${artById(air.with).name}, F is the ${air.name}.`;
  }
  if (id === 'wizard') {
    // (arts.js cast(): a spell goes through the spellcaster in his hand, as that spellcaster casts it — or, with
    // none in hand, from his bare hand: any spell, at any rank, softer and ready again sooner)
    const spark = ARTS.find((a) => a.path === 'wizard' && a.slot === 'basic');
    const hands = CONFIG.paths.hands;
    const casters = listOf(FOCUS_ORDER.map((k) => `the ${FOCI[k].name.toLowerCase()} (×${FOCI[k].power})`), 'or');
    return `Every spell can be cast two ways: through the spellcaster in your hand — ${casters}; X changes which, once you know a spell — or from a bare hand, at any rank (×${hands.power}, and ready again in ${pct(hands.cooldown)} of the time). With a spellcaster in hand, F casts the ${spark.name}.`;
  }
  // (the bench last: Master Gervase's, before the showing, ends in a sentence of its own)
  const gervase = masterWho(masterOfPath('artificer'));
  if (id === 'artificer') return f.mentor ? `${gervase} teaches each device, and it is yours once built — at ${f.bench}.` : `${gervase} teaches each device, and it is yours once built at your mentor’s bench.`;
  // the dragic's and the meric's: nothing in the hand — and what lasts is ended by its own key (`cast.again`)
  const lasting = lastingArts(id).map((a) => a.name);
  const ends = !lasting.length ? '' : lasting.length === 1 ? ` ${lasting[0]} lasts a while, and its own key ends it sooner.` : ` ${listOf(lasting)} last a while, and the same key ends each sooner.`;
  const weigh = mindArts().filter((a) => a.path === id);
  const minds = weigh.length ? ` Where an art speaks of your XP, it means all of it, every virtue together: ${count(totalXp())}.` : '';
  return `None of these needs anything in your hand.${ends}${minds}`;
}

function artsSection(t) {
  const s = getState();
  const learned = t?.learned ?? {};
  const levels = levelsOf(s.stats);
  const mentor = t?.mentor ?? null;
  const building = mentor ? artToBuild() : null;
  const f = {
    mentor,
    learned,
    levels,
    building,
    // his mentor's bench, as the narrator names it — Master Gervase's workshop only to a squire shown the stone
    bench: mentor ? benchOf(mentor, stoneShown()) : '',
    ready: new Set(mentor ? teachable(levels, learned, building).map((a) => a.id) : []),
    onKey: keysOf().map((id) => (typeof id === 'string' && learned[id] ? id : null)),
  };
  const groups = PATH_ORDER.map((id) => {
    const P = PATHS[id];
    const V = STAT_NAMES[P.virtue];
    const arts = [...artsOf(id), ...ARTS.filter((a) => a.path === id && typeof a.slot !== 'number')];
    const rows = arts
      .map((a) => {
        const [state, word, key] = artWords(a, f);
        return `<div class="ch-art" data-art="${a.id}" data-state="${state}">
          <span class="ch-key">${key}</span>
          <span class="ch-art-name">${esc(a.name)}</span>
          <span class="ch-art-state">${esc(word)}</span>
          <span class="ch-art-tell">${esc(a.tell)}</span>
        </div>`;
      })
      .join('');
    return `<div class="ch-artgroup" data-ch-path="${id}">
        <h3>The ${P.name}’s arts <span class="sub">${counted(id)}, by ${V}, taught by ${masterWho(masterOfPath(id))} — yours is ${levels[P.virtue]}</span></h3>
        ${rows}
        <p class="muted">${esc(kindNote(id, f))}</p>
      </div>`;
  }).join('');
  return `<div class="sheet-section" data-ch-arts>
      <h2>The Arts <span class="sub">all ${inWords(PATH_ORDER.length)} kinds, each from its own master and by its own virtue</span></h2>
      ${groups}
    </div>`;
}

// ---------- before a mentor: the five masters ----------
// the levels a kind's arts come at, told by its ends (the kinds no longer share one set of levels: the wizard's
// twelve and the dragic's eleven come closer together than the others' six): a kind's first art and its last
function levelSpan() {
  const firsts = [...new Set(PATH_ORDER.map((id) => artsOf(id)[0].level))];
  const lasts = [...new Set(PATH_ORDER.map((id) => artsOf(id).at(-1).level))];
  if (firsts.length === 1 && lasts.length === 1) return `a kind’s first art at level ${firsts[0]}, its last at level ${lasts[0]}`;
  return `the first of them at level ${Math.min(...firsts)}, the last at level ${Math.max(...lasts)}`;
}
function mastersSection() {
  const s = getState();
  const can = canChooseMentor(); // (a Squire or more with no mentor — a King with none, too)
  const howMany = inWords(MASTER_ORDER.length); // ("five", since The Five Virtues: read, never typed)
  const squireAt = CONFIG.ranks.find((r) => r.title === CONFIG.paths.minRank).totalLevels;
  const toGo = Math.max(1, squireAt - totalLevels());
  const list = MASTER_ORDER.map((id) => {
    const P = PATHS[CONFIG.masters[id].path];
    return `<div class="ch-master v-${P.virtue}" data-master="${id}"><b>${masterWho(id)}</b> <span>${an(P.name)}, of ${STAT_NAMES[P.virtue]}</span><p>${esc(cap(homeOf(id)))}.</p></div>`;
  }).join('');
  return `<div class="sheet-section" data-ch-masters>
      <h2>The ${cap(howMany)} Masters <span class="sub">${can ? 'yours to choose' : `at the rank of ${CONFIG.paths.minRank}`}</span></h2>
      <p class="muted">${
        can
          ? `You are ${an(s.rank)} with no mentor yet. Choose one of the ${howMany} masters of the Brackenwood — once, and for good: talk with the one you want beside you.`
          : `When you are ${an(CONFIG.paths.minRank)} — ${toGo} more virtue level${toGo === 1 ? '' : 's'} — you choose one of the ${howMany} masters of the Brackenwood as your mentor, once and for good. Until then they will talk with you, but take no squire.`
      }</p>
      ${list}
      <p class="muted">Each teaches only their own kind of art — ${PATH_ORDER.map((id) => `${masterWho(masterOfPath(id))} ${KIND[id]}`).join(', ')} — and will teach it to any squire, theirs or another master’s, so you can still learn all ${inWords(PATH_ORDER.length)} kinds. Your mentor gives you work and, one day, your crown. Each art comes once its own virtue reaches its level (${levelSpan()}), and every level of that virtue past the first makes it strike ${pct(CONFIG.paths.powerPerLevel)} harder. Your title — ${listOf(PATH_ORDER.map((id) => PATHS[id].name), 'or')} — and your outfit follow your strongest virtue, and change when another passes it.</p>
    </div>`;
}

// ---------- the Ascension ----------
function ascension() {
  const s = getState();
  if (rankStep(s.rank) < 1 && !s.arc) return '';
  const mentor = getTraining()?.mentor ?? null;
  const who = mentor ? masterWho(mentor) : '';
  const WORK = { wolves: 'The wolves in the Brackenwood', boar: 'The great boar by the east road', bandits: `The bandits’ camp short of ${CONFIG.realm.city}` };
  const AFTER = { wolves: 'the wolves', boar: 'the boar', bandits: 'the bandits' };
  // (his mentor gives the work one piece at a time, in this order: a later piece his rank already allows waits on the one before it)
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
                ? mentor
                  ? `${who} has it to give`
                  : 'Your mentor’s to give — choose a mentor first'
                : `After ${AFTER[ids[i - 1]]}`
              : `Work for ${an(CONFIG.arc[id].rank)}`;
      return `<div class="ch-row" data-task="${id}" data-state="${st}"><span>${name}</span><b>${word}</b></div>`;
    })
    .join('');
  const militia = militiaRaised()
    ? `Raised — ${militiaStrength()} will stand with you`
    : rankStep(s.rank) >= rankStep(CONFIG.arc.militia.rank)
      ? knownFolk() >= CONFIG.arc.militia.friends
        ? mentor
          ? `${who} can raise it for you`
          : 'Your mentor can raise it — choose a mentor first'
        : `${knownFolk()} of ${CONFIG.arc.militia.friends} neighbors know you by name`
      : `Will muster for ${an(CONFIG.arc.militia.rank)} the village knows`;
  const crown = isCrowned()
    ? 'Crowned'
    : coronationOwed()
      ? mentor
        ? `Earned — ${who} waits to crown you`
        : 'Earned — choose a mentor first: your mentor will crown you'
      : `At the rank of King (${CONFIG.ranks.at(-1).totalLevels} virtue levels)`;
  return `<div class="sheet-section" data-ch-arc>
      <h2>The Ascension <span class="sub">${mentor ? `${who}’s work` : 'your mentor’s work'}</span></h2>
      ${rows}
      <div class="ch-row" data-militia><span>The ${CONFIG.realm.village} militia</span><b>${militia}</b></div>
      <div class="ch-row" data-crown><span>The Coronation</span><b>${crown}</b></div>
      <p class="muted">This work pays coins and a line in your deeds — never XP. Virtue is earned only by real deeds, logged in your journal.</p>
    </div>`;
}

// ---------- the page ----------

function pageHtml() {
  const s = getState();
  const t = getTraining();
  const name = heroName();
  const prog = rankProgress(s.stats);
  return `
    <div class="ch-top">
      <div class="ch-figure"><canvas data-ch-canvas width="300" height="420"></canvas><span class="muted">drag to turn</span></div>
      <div class="ch-who">
        <div class="ch-name" data-ch-name>${name ? esc(name) : 'No name yet'}</div>
        <div class="ch-rank" data-ch-rank>${isCrowned() ? 'King, crowned' : s.rank}</div>
        ${titleLines(t, s)}
        ${
          prog.next
            ? `<div class="ch-road"><span class="ch-v-bar"><i style="width:${Math.round(prog.frac * 100)}%"></i></span><span class="muted">${prog.need} virtue level${prog.need === 1 ? '' : 's'} to ${prog.next} · ${prog.total} of ${prog.to}</span></div>`
            : ''
        }
        <div class="ch-vitals" data-ch-vitals>${vitals()}</div>
      </div>
    </div>
    <div class="sheet-section" data-ch-virtues>
      <h2>The ${cap(inWords(Object.keys(STAT_NAMES).length))} Virtues <span class="sub">earned by real deeds</span></h2>
      ${virtues()}
    </div>
    ${t ? keysSection(t) : mastersSection()}
    ${artsSection(t)}
    ${ascension()}`;
}

// the page drawn (again) from the save — the figure's canvas carried across, so its renderer lives on. A key set
// from the keyboard keeps his place: the button he pressed is drawn afresh and the focus goes back to it — or, as
// it is now disabled (his art is on that key; the key emptied), to the next button on from it.
function paint() {
  if (!page) return;
  // (only a focus the keys put there — its ring shown, :focus-visible, as talk.js tells a tabbed-to button from a
  // clicked one: after a click the focus is left where the browser leaves it)
  const active = page.ownerDocument?.activeElement;
  const had = page.contains?.(active) && active.matches?.(':focus-visible') ? active : null;
  const mark = had?.dataset?.put ? `[data-put="${had.dataset.put}"]` : had?.dataset?.clear ? `[data-clear="${had.dataset.clear}"]` : null;
  page.innerHTML = pageHtml();
  if (stage) page.querySelector?.('[data-ch-canvas]')?.replaceWith?.(stage.canvas);
  else if (noFigure) page.querySelector?.('.ch-figure')?.classList.add('none');
  const again = mark ? page.querySelector(mark) : null;
  if (!again) return;
  const buttons = [...page.querySelectorAll('button')];
  const at = buttons.indexOf(again);
  const on = buttons.slice(at).find((b) => !b.disabled) ?? buttons.slice(0, at).reverse().find((b) => !b.disabled);
  on?.focus({ preventScroll: true });
}

// a click on the page: a key set or emptied (setKey) — and nothing else. setKey tells 'training', and
// the page draws itself again from that (below).
function onPageClick(e) {
  const put = e.target?.closest?.('[data-put]');
  if (put) {
    const [id, k] = put.dataset.put.split(':');
    setKey(Number(k), id);
    return;
  }
  const clear = e.target?.closest?.('[data-clear]');
  if (clear) setKey(Number(clear.dataset.clear), null);
}

export function renderCharacter(el) {
  disposeCharacter();
  page = el;
  paint();
  if (!bound.has(el)) {
    bound.add(el);
    el.addEventListener?.('click', onPageClick); // (the benches' stand-in elements listen to nothing)
  }
  try {
    stage = buildStage(el.querySelector?.('[data-ch-canvas]'));
    dressStage();
    frame();
  } catch {
    // (no second drawing surface to be had on this device: the page is still his stats)
    stage = null;
    noFigure = true;
    el.querySelector?.('.ch-figure')?.classList.add('none');
  }
}

// While the tab is open, a change to his training (a key set here, or anything else that tells it) or
// to his title draws the page again and dresses the figure afresh.
onChange((reason) => {
  if (!page || (reason !== 'training' && reason !== 'title' && reason !== 'looks')) return;
  paint();
  dressStage();
});
