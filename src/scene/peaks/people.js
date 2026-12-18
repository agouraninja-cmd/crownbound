import * as THREE from 'three';
import { mesh, bake, makeRng, tone } from '../meshUtils.js';
import { buildWoman, createWomanAnimator, FIGURE } from '../../folk/figure.js';
import { buildMan, createManAnimator, MAN } from '../../folk/man.js';
import { createChores, choreIs } from '../../folk/chores.js';
import { skinFigure } from '../../folk/skin.js';

// The people of the peaks: every professor, counselor, assistant, student,
// patient, player and passer-by on the nine mountain campuses. They are the
// village's own two figures (folk/figure.js, folk/man.js) — nothing new is
// modelled here — dressed for what they do and told apart by a seed: a person's
// `id` is hashed (personSeed) and everything about them comes from that number,
// so the same id is the same person on every load and no two ids need look
// alike. Each is ONE skinned mesh (folk/skin.js); a chore adds only the tool it
// shows and hides.
//
//   ROLES                                    the nine roles a person may have
//   personSeed(id)                           → a 32-bit number, the same for the same id
//   lookFor(id, { woman, role, colors })     → { woman, look, wear, size, stoop, age }   (pure: no figure is built)
//   createPerson({ parent, x, y, z, facing, id, woman, role, colors, look, wear, seat, chore,
//                  size, stoop, lie })       → person
//
//   person = { group, id, role, woman, x, y, z, facing, size, seated, lying, hidden, hit,
//              turnTo(x, z), turnBack(), nod(), setHidden(bool), update(dt, { gaze, speak, far }) }
//
// The seam (spec/KIT-SEAM.md) is kept as written. Added to it, each nothing unless asked for:
//   lookFor's `size`, `stoop`, `age`   how tall (0.93…1.07 of the figure), how bent, 'young' | 'mid' | 'old'
//   createPerson's `size`, `stoop`     the same, overridden
//   createPerson's `lie`               a bed's height: lying on his back on it (a patient) — see below
//   update's `far`                     true: the joints are turned only every fourth call (a figure far off)
//   person.hit                         the sound of a chore's blow landed this update ('tap', 'chop', 'hoe'), or null
//
// WHERE A PERSON IS PUT
//   standing   (x, y, z) is where the feet stand; `facing` as Object3D.rotation.y (0 looks along +z).
//   seat: h    (x, z) is the MIDDLE OF THE SEAT, y the floor the chair stands on, h the seat's top above that
//              floor, `facing` the way the sitter looks. (The figures sit by swinging their hips back over feet
//              that stay put, so the group is stood `seatBack` before the seat — done here: give the seat.)
//              What reads as seated: a woman 0.20–0.31 (her feet flat; 0.24 suits her best), a man 0.20–0.46
//              (0.29–0.37 best: his legs are out before him). A higher seat is still sat ON — the figure is
//              lifted and the feet hang, as short legs do from a tall stool. The stone kit's desk chair is 0.29.
//   lie: h     (x, z) is the middle of the bed, y the floor, h the mattress's top above it, `facing` the way
//              from the head to the feet. On the back, hands folded, breathing. (props.js bed({ sleeper: true })
//              has a blanket raised to lie under.)
// A seated or lying person does not turn their body (turnTo is then only a look); a standing one turns on
// the spot, stepping round, as the scholars of campus/scholars.js do.
//
// CHORES (folk/chores.js): `chore` is worked on a loop; turnTo() or `speak` takes the hands off it (somebody
// is talking to them) and turnBack() gives it back. 'whittle' and 'plait' are done sitting (give a seat);
// every other chore standing. Useful indoors: 'tally' (a notched stick: counting), 'stir', 'pour', 'knead',
// 'wipe', 'tend' (hands at a bench), 'reach' (a high shelf), 'setdown', 'sweep', 'hammer', 'tinker', 'weave',
// 'oversee' (hands on hips), 'lean' (on a staff), 'basket' / 'pail' (a thing carried).

export const ROLES = ['professor', 'advisor', 'assistant', 'student', 'patient', 'performer', 'worker', 'athlete', 'visitor'];

// ---------- chance ----------

// FNV-1a over the id's letters, then stirred, so that 'desk:1' and 'desk:2' part ways at once
export function personSeed(id) {
  const s = String(id);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  h = Math.imul(h, 0x297a2d39);
  h ^= h >>> 15;
  return h >>> 0;
}

const pick = (rng, list) => list[Math.floor(rng() * list.length)];
// one of [[value, weight], …]
function weighted(rng, table) {
  let total = 0;
  for (const [, w] of table) total += w;
  let r = rng() * total;
  for (const [value, w] of table) if ((r -= w) < 0) return value;
  return table[table.length - 1][0];
}

// ---------- colour ----------

const rgb = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
function mixHex(a, b, k) {
  const A = rgb(a);
  const B = rgb(b);
  const c = (i) => Math.round(A[i] + (B[i] - A[i]) * k);
  return (c(0) << 16) | (c(1) << 8) | c(2);
}
function hsl(hex) {
  const [r, g, b] = rgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}
// A trim that would be lost on its cloth: the same hue at the same depth (a crimson hood on an ember gown)
function lostOn(trim, cloth) {
  const A = hsl(trim);
  const B = hsl(cloth);
  if (Math.abs(A.l - B.l) > 0.16) return false;
  if (A.s < 0.2 && B.s < 0.2) return true;
  if (A.s < 0.2 || B.s < 0.2) return false;
  return Math.abs(((A.h - B.h + 540) % 360) - 180) < 24;
}
const pale = (hex) => mixHex(hex, 0xf2ead8, 0.7); // a colour washed nearly to linen
const deep = (hex) => (hsl(hex).l < 0.26 ? hex : tone(hex, 0.8)); // …and one a shade deeper, for a whole gown of it

// The commons' own (campus/scholars.js): what a person wears when no college is named
const COMMONS = { primary: 0x2f7f7a, accent: 0xd7a83f };

// Skin, pale to deep; hair by its family. A deeper skin goes with dark hair, mostly; fair hair with the paler.
const SKINS = [0xf0cba8, 0xe8c09a, 0xe0b48c, 0xd6a582, 0xc99670, 0xb9825a, 0xa8734f, 0x8f6042, 0x7a4e32, 0x633d27, 0x4f2f1e];
const HAIR = {
  dark: [0x15100c, 0x1f1610, 0x2e1c12, 0x3a2a1c],
  mid: [0x4a3a2a, 0x5a4632, 0x6a4a2a, 0x7a4a26],
  fair: [0x8a3a1e, 0xa5582a, 0xb8925a, 0xcfae6a, 0xdcc48a], // auburn and copper to flaxen
  grey: [0x8d8475, 0xa59d90, 0xb2aa9c, 0xc4beb2, 0xdcd6c8],
};
const HAIR_BY_SKIN = [
  [['dark', 20], ['mid', 35], ['fair', 45]], // the three palest
  [['dark', 45], ['mid', 40], ['fair', 15]],
  [['dark', 90], ['mid', 10]], // the deepest
];
// who is young, in their middle years, old: [young below, mid below]
const AGES = { professor: [0.15, 0.65], advisor: [0.1, 0.65], assistant: [0.55, 0.9], student: [0.9, 1], patient: [0.3, 0.65], performer: [0.5, 0.9], worker: [0.3, 0.8], athlete: [0.85, 1], visitor: [0.35, 0.75] };

// Cloth. A scholar's gown is deep and quiet, so that the college's hood is what is seen on it.
const GOWNS = [0x2b4a66, 0x3a4258, 0x2f4a3e, 0x5a2f4a, 0x6a2a32, 0x7a3322, 0x1f2a46, 0x3e5a38, 0x4a3a2e, 0x44403c, 0x5a4a2a, 0x2e3f4a];
const MUTED = [0x7d7058, 0x6b6f5a, 0x5f6b78, 0x8a6a4a, 0x7a5a52, 0x6a5a70, 0x9a8a5a, 0x566a5c, 0x8a7a6a, 0x70584a]; // plain cloth, once dyed
const WORK = [0x7d7058, 0x8a7a5a, 0x6f6452, 0x5c5a50, 0x7a6048, 0x66705a, 0x8c8066]; // undyed, or as good as
const SHIFTS = [0xe9e2cf, 0xdcd5c0, 0xcfd8d2, 0xe4dcd0]; // a patient's linen
const BRIGHTS = [[0xb23a48, 0xe0b23a], [0x2f6fb0, 0xe8c24a], [0x3a9a6a, 0xf0e6d2], [0x7a3f9a, 0xe0b23a], [0xd96a2a, 0x2a3f6a], [0x2f8f8a, 0xf0e6d2], [0xd9a22a, 0xa8323e]]; // motley: [cloth, trim], paired by hand
const HOODS = [0x8a4f32, 0x5a6a3a, 0x4a5560, 0x9a7a3a, 0x6a3a3a, 0x3f5a5a]; // a working hood: russet, moss, slate, ochre
const SMOCKS = [0xf0e8d4, 0xece4cf, 0xe6dcc0];
const LINENS = [0xd8cfae, 0xe2d9bc, 0xcfc6a6];
const BELTS = [0x5a3a24, 0x3a2a1e, 0x2a1f18, 0x6b3a26];
const HOSE = [0x5b4b3a, 0x4a4a52, 0x3e3a34, 0x6a5a48];
const SHOES = [0x3b2f25, 0x2a221c, 0x4a3a2a];
const LEATHER = 0x7a5434;
const CANVAS = 0xb8a67a;

// ---------- the look ----------

// a man's head and chin, by what he does and how old he is
const MAN_HEADS = {
  professor: [['cap', 50], ['bare', 40], ['coif', 10]],
  advisor: [['cap', 60], ['bare', 40]],
  assistant: [['bare', 45], ['cap', 25], ['coif', 30]],
  student: [['bare', 70], ['cap', 20], ['hood', 10]],
  patient: [['bare', 80], ['coif', 20]],
  performer: [['hat', 30], ['cap', 35], ['bare', 25], ['hood', 10]],
  worker: [['coif', 25], ['hat', 25], ['bare', 25], ['hood', 15], ['cap', 10]],
  athlete: [['bare', 85], ['cap', 15]],
  visitor: [['hood', 30], ['hat', 25], ['cap', 20], ['bare', 25]],
};
const CHINS = { young: [['none', 55], ['short', 45]], mid: [['none', 25], ['short', 65], ['long', 10]], old: [['none', 10], ['short', 50], ['long', 40]] };
const WOMAN_HEADS = {
  professor: [['kerchief', 50], ['veil', 30], ['hood', 20]],
  advisor: [['kerchief', 55], ['veil', 45]],
  assistant: [['kerchief', 80], ['veil', 10], ['hood', 10]],
  student: [['kerchief', 90], ['hood', 10]],
  patient: [['kerchief', 60], ['veil', 40]],
  performer: [['kerchief', 50], ['veil', 30], ['hood', 20]],
  worker: [['kerchief', 75], ['hood', 25]],
  athlete: [['kerchief', 100]],
  visitor: [['hood', 40], ['veil', 30], ['kerchief', 30]],
};
const PLAITED = { young: 0.8, mid: 0.55, old: 0.15 };

// What each role wears. c: { woman, rng, colors, age, skin } → the fields of WOMAN_LOOK or MAN_LOOK that are
// the clothes (the body — skin, hair, beard — is laid over them by lookFor).
const DRESS = {
  // A scholar's gown, deep and plain, and on it the college: his hood thrown back over his shoulders (and his
  // cap, which is felt of the same colour); her kerchief or veil, and the tie of her plait in the other colour.
  professor(c, advisor = false) {
    const { woman, rng, colors } = c;
    const first = advisor || rng() < 0.6;
    let hood = advisor ? colors.accent : first ? colors.primary : colors.accent;
    // the counselor wears the college itself: a whole gown of its first colour
    const gown = advisor ? deep(colors.primary) : pick(rng, GOWNS.filter((g) => !lostOn(hood, g)));
    if (lostOn(hood, gown)) hood = pale(hood);
    const other = hood === colors.primary ? colors.accent : colors.primary;
    if (woman) {
      const headdress = weighted(rng, WOMAN_HEADS[advisor ? 'advisor' : 'professor']);
      return { gown, smock: pick(rng, SMOCKS), linen: headdress === 'veil' ? pale(hood) : hood, hood, headdress, tie: other, apron: false, purse: rng() < 0.4, sleeves: 'long', belt: pick(rng, BELTS) };
    }
    return { tunic: gown, hood, head: weighted(rng, MAN_HEADS[advisor ? 'advisor' : 'professor']), cape: true, apron: null, sleeves: 'long', belt: pick(rng, BELTS), hose: pick(rng, HOSE), coif: 0xe6dcc4 };
  },
  advisor: (c) => DRESS.professor(c, true),
  // A plain working smock or an apron; of the college, only a touch (his cap, the tie of her plait).
  assistant({ woman, rng, colors }) {
    if (woman) {
      const ownLinen = rng() < 0.3;
      return { gown: pick(rng, MUTED), smock: pick(rng, SMOCKS), linen: ownLinen ? pale(colors.accent) : pick(rng, LINENS), headdress: weighted(rng, WOMAN_HEADS.assistant), hood: pick(rng, HOODS), tie: colors.primary, apron: rng() < 0.8, purse: rng() < 0.3, sleeves: rng() < 0.5 ? 'rolled' : 'long', belt: pick(rng, BELTS) };
    }
    const apron = weighted(rng, [[LINENS[0], 40], [LEATHER, 30], [null, 30]]);
    // (no apron: the smock itself, pale and loose)
    return { tunic: apron === null ? pick(rng, [0xcfc4a4, 0xd8cfb4, 0xbfb79c]) : pick(rng, WORK), hood: colors.primary, head: weighted(rng, MAN_HEADS.assistant), cape: false, apron, sleeves: rng() < 0.6 ? 'rolled' : 'long', belt: pick(rng, BELTS), hose: pick(rng, HOSE) };
  },
  // Plain muted clothes, young faces.
  student({ woman, rng, colors }) {
    const cloth = pick(rng, MUTED);
    if (woman) {
      return { gown: cloth, smock: pick(rng, SMOCKS), linen: rng() < 0.25 ? pale(colors.accent) : pick(rng, LINENS), headdress: weighted(rng, WOMAN_HEADS.student), hood: pick(rng, HOODS), tie: colors.primary, apron: false, purse: rng() < 0.35, sleeves: 'long', belt: pick(rng, BELTS) };
    }
    const head = weighted(rng, MAN_HEADS.student);
    const cape = head === 'hood' || rng() < 0.15;
    // (a cap is the college's; a hood is his own)
    return { tunic: cloth, hood: head === 'cap' ? colors.primary : pick(rng, HOODS.filter((h) => !lostOn(h, cloth))), head, cape, apron: null, sleeves: 'long', belt: pick(rng, BELTS), hose: pick(rng, HOSE) };
  },
  // A linen shift and bare feet.
  patient({ woman, rng, skin }) {
    const shift = pick(rng, SHIFTS);
    const tie = tone(shift, 0.82); // a cloth tie for a girdle, not a leather one
    if (woman) return { gown: shift, smock: shift, linen: tone(shift, 0.97), headdress: weighted(rng, WOMAN_HEADS.patient), tie, apron: false, purse: false, sleeves: 'long', belt: tie, shoe: skin, hose: skin };
    return { tunic: shift, hood: shift, coif: tone(shift, 0.97), head: weighted(rng, MAN_HEADS.patient), cape: false, apron: null, sleeves: 'long', belt: tie, leather: tie, shoe: skin, hose: skin };
  },
  // Motley for the stage: a bright cloth and its trim, paired by hand (or the college's own two).
  performer({ woman, rng, colors }) {
    const [cloth, trim] = rng() < 0.35 ? [colors.primary, colors.accent] : pick(rng, BRIGHTS);
    if (woman) return { gown: cloth, smock: pick(rng, SMOCKS), linen: trim, hood: trim, headdress: weighted(rng, WOMAN_HEADS.performer), tie: trim, apron: false, purse: false, sleeves: 'long', belt: tone(trim, 0.8) };
    return { tunic: cloth, hood: trim, head: weighted(rng, MAN_HEADS.performer), cape: rng() < 0.6, apron: null, sleeves: 'long', belt: tone(trim, 0.8), hose: rng() < 0.5 ? tone(trim, 0.9) : 0x2a2a3a, straw: trim };
  },
  // Rolled sleeves, an apron as like as not, knee pads on some.
  worker({ woman, rng }) {
    const cloth = pick(rng, WORK);
    if (woman) return { gown: cloth, smock: pick(rng, SMOCKS), linen: pick(rng, LINENS), headdress: weighted(rng, WOMAN_HEADS.worker), hood: pick(rng, HOODS), apron: rng() < 0.7, purse: rng() < 0.25, sleeves: 'rolled', belt: pick(rng, BELTS) };
    const head = weighted(rng, MAN_HEADS.worker);
    return { tunic: cloth, hood: pick(rng, HOODS), head, cape: head === 'hood' || rng() < 0.2, apron: rng() < 0.45 ? LEATHER : null, pads: rng() < 0.35, palm: rng() < 0.2, sleeves: 'rolled', belt: pick(rng, BELTS), hose: pick(rng, HOSE) };
  },
  // The college's colours for a kit: bare arms, a pale hose, the second colour at the belt.
  athlete({ woman, rng, colors }) {
    if (woman) return { gown: colors.primary, smock: pick(rng, SMOCKS), linen: colors.accent, headdress: 'kerchief', tie: colors.accent, apron: false, purse: false, sleeves: 'rolled', belt: colors.accent, shoe: 0x4a3a2a };
    return { tunic: colors.primary, hood: colors.accent, head: weighted(rng, MAN_HEADS.athlete), cape: false, apron: null, sleeves: 'rolled', belt: colors.accent, hose: 0xd8d0b8, shoe: 0x4a3a2a };
  },
  // Come up the mountain for the day: a traveller's hood or hat over plain cloth.
  visitor({ woman, rng }) {
    const cloth = pick(rng, [...MUTED, ...GOWNS.slice(0, 4)]);
    const hood = pick(rng, HOODS.filter((h) => !lostOn(h, cloth)));
    if (woman) return { gown: cloth, smock: pick(rng, SMOCKS), linen: pick(rng, LINENS), hood, headdress: weighted(rng, WOMAN_HEADS.visitor), apron: rng() < 0.2, purse: rng() < 0.7, sleeves: 'long', belt: pick(rng, BELTS) };
    const head = weighted(rng, MAN_HEADS.visitor);
    return { tunic: cloth, hood, head, cape: head === 'hood' || rng() < 0.6, apron: null, sleeves: 'long', belt: pick(rng, BELTS), hose: pick(rng, HOSE) };
  },
};

// the small things worn, by role: [what, how likely]
const WEARS = {
  professor: [['spectacles', 0.3], ['book', 0.2], ['quill', 0.15], ['chain', 0.08], ['keys', 0.05]],
  advisor: [['chain', 1], ['spectacles', 0.25]],
  assistant: [['keys', 0.15], ['spectacles', 0.12], ['quill', 0.1]],
  student: [['book', 0.25], ['spectacles', 0.1], ['quill', 0.08]],
  patient: [],
  performer: [['chain', 0.1]],
  worker: [['keys', 0.1]],
  athlete: [],
  visitor: [['book', 0.1], ['spectacles', 0.08]],
};
export const WEARABLES = ['spectacles', 'chain', 'quill', 'book', 'keys'];

// Who the person of this id is: which figure, what it wears, how tall it stands. Pure — and the body's draws
// (sex, age, skin, hair, height) come before the clothes', from a stream of their own, so the same id keeps its
// face whatever role it is dressed for.
export function lookFor(id, { woman = null, role = 'professor', colors = null } = {}) {
  const seed = personSeed(id);
  const body = makeRng(seed);
  const rng = makeRng(seed ^ 0x9e3779b9);
  const kind = DRESS[role] ? role : 'visitor';
  const cloth = { ...COMMONS, ...colors };

  const coin = body();
  const isWoman = woman ?? coin < 0.5;
  const ageRoll = body();
  const age = ageRoll < AGES[kind][0] ? 'young' : ageRoll < AGES[kind][1] ? 'mid' : 'old';
  const skinAt = Math.floor(body() * SKINS.length);
  const skin = SKINS[skinAt];
  const family = weighted(body, HAIR_BY_SKIN[skinAt < 3 ? 0 : skinAt < 6 ? 1 : 2]);
  let hair = pick(body, HAIR[family]);
  const grey = pick(body, HAIR.grey);
  const greying = body();
  if (age === 'old') hair = grey;
  else if (age === 'mid' && greying < 0.25) hair = mixHex(hair, grey, 0.45);
  const tall = body();
  const bent = body();
  const size = Math.round((0.95 + tall * 0.12 - (age === 'old' ? 0.02 : 0)) * 1000) / 1000;
  const stoop = age === 'old' && bent < 0.5 ? Math.round((0.05 + bent * 0.16) * 100) / 100 : 0;

  const look = DRESS[kind]({ woman: isWoman, rng, colors: cloth, age, skin });
  look.skin = skin;
  look.hair = hair;
  look.lips = mixHex(skin, 0x8a3f38, 0.5);
  if (isWoman) {
    look.plait = (look.headdress ?? 'kerchief') === 'kerchief' && rng() < PLAITED[age];
  } else {
    look.chin = weighted(rng, CHINS[age]);
    // a beard greys before the head does
    look.beard = age === 'old' ? grey : age === 'mid' && rng() < 0.35 ? mixHex(hair, 0x8d8475, 0.5) : hair;
    look.brow = tone(hair, hsl(hair).l > 0.5 ? 0.72 : 0.85);
    look.pads ??= false;
    look.palm ??= false;
  }

  // the small things: each by its own chance, two at the most, and none where it could not sit
  const wear = [];
  for (const [what, chance] of WEARS[kind]) {
    const roll = rng();
    if (roll >= chance || wear.length >= 2) continue;
    if (what === 'quill' && !quillSits(isWoman, look)) continue;
    wear.push(what);
  }
  return { woman: isWoman, look, wear, size, stoop, age };
}
// a quill goes behind an ear: not under a veil, a hood or a hat's brim
const quillSits = (woman, look) => (woman ? (look.headdress ?? 'kerchief') === 'kerchief' : look.head !== 'hood' && look.head !== 'hat');

// ---------- the small things worn ----------
// Each is built in the frame of the joint it rides (figure.js and man.js say where those are), folded to one
// mesh in the figure's own cloth before the figure is skinned — so the skin takes it in with the rest.

const GOLD = 0xc9a14a;

// spectacles: two round rims before the eyes, a bridge, and the sides back to the ears (the head's frame)
function spectacles(g, { woman }) {
  const y = woman ? 0.157 : 0.163; // the eye line
  const z = woman ? 0.156 : 0.158;
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.TorusGeometry(0.031, 0.006, 3, 10), GOLD, { x: s * 0.057, y, z, shadow: false }));
    g.add(mesh(new THREE.BoxGeometry(0.006, 0.006, 0.17), GOLD, { x: s * 0.118, y: y + 0.005, z: z - 0.08, ry: -s * 0.39, shadow: false }));
  }
  g.add(mesh(new THREE.BoxGeometry(0.032, 0.006, 0.006), GOLD, { y: y + 0.007, z: z + 0.002, shadow: false }));
}

// a quill tucked behind the right ear, its feather rising behind the head (the head's frame; -x is their right)
function quill(g) {
  g.add(mesh(new THREE.BoxGeometry(0.01, 0.01, 0.3), 0xe8e0cc, { x: -0.166, y: 0.2, z: -0.02, rx: 0.95, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.006, 0.055, 0.19), 0xf6f1e4, { x: -0.168, y: 0.262, z: -0.065, rx: 0.95, shadow: false }));
}

// a little book in the left hand (the forearm's frame: the hand is a forearm's length down it)
function book(g, { woman, seed }) {
  const y = -(woman ? FIGURE.forearm : MAN.forearm) - 0.01;
  const cover = [0x2f5a3a, 0x6a2a32, 0x2b4a66, 0x5a3a6a, 0x7a5a2a][seed % 5];
  g.add(mesh(new THREE.BoxGeometry(0.035, 0.15, 0.115), cover, { y, z: 0.045, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.03, 0.14, 0.105), 0xf1e8d2, { x: 0.004, y, z: 0.05, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.037, 0.018, 0.117), GOLD, { y: y + 0.05, z: 0.045, shadow: false }));
}

// a ring of keys on the belt (the hips' frame): at his right hip; at her left, where no purse hangs
function keys(g, { woman }) {
  const x = woman ? 0.125 : -0.12;
  const z = woman ? 0.088 : 0.1;
  const brass = 0xb08a3a;
  g.add(mesh(new THREE.TorusGeometry(0.032, 0.006, 3, 10), brass, { x, y: 0.06, z, ry: woman ? -0.5 : 0.5, shadow: false }));
  for (let i = 0; i < 3; i++) {
    const a = -0.35 + i * 0.35;
    const metal = i === 1 ? 0x8a8580 : brass;
    g.add(mesh(new THREE.BoxGeometry(0.01, 0.075, 0.006), metal, { x: x + Math.sin(a) * 0.03, y: 0.0, z: z + 0.012, rz: a * 0.6, shadow: false }));
    g.add(mesh(new THREE.BoxGeometry(0.022, 0.012, 0.006), metal, { x: x + 0.005 + Math.sin(a) * 0.04, y: -0.035, z: z + 0.012, shadow: false }));
  }
}

// The breast of each figure as a stack of flattened cones (the chest's frame: man.js, figure.js), so that a
// chain can be laid ON it: [y0, y1, radius at y0, radius at y1, how flat front to back].
function breast(woman, look) {
  if (woman) {
    const cones = [[0, 0.33, 0.14, 0.166, 0.72], [0.3275, 0.4025, 0.192, 0.1, 0.78]];
    if (look.headdress === 'hood') cones.push([0.2945, 0.4095, 0.225, 0.105, 0.8]); // her hood's cape
    return cones;
  }
  const caped = look.cape || look.head === 'hood';
  return [[0, 0.32, 0.15, 0.17, 0.72], caped ? [0.28, 0.4, 0.235, 0.11, 0.8] : [0.31, 0.4, 0.2, 0.1, 0.78]];
}
// how far forward the breast stands at (x, y) — and what overhangs that spot from above (a cape's rim)
function breastAt(cones, x, y) {
  let z = 0;
  for (const [y0, y1, r0, r1, flat] of cones) {
    if (y > y1) continue;
    const at = Math.max(y, y0); // below a cone, its rim still stands out over the spot
    const r = r0 + ((at - y0) / (y1 - y0)) * (r1 - r0);
    const here = flat * Math.sqrt(Math.max(0, r * r - x * x));
    z = Math.max(z, y >= y0 ? here : here - (y0 - y) * 0.55); // a chain hung from a rim falls back in toward the body
  }
  return z;
}
// a chain of office: gold links over the shoulders and down the breast to a round medal (the chest's frame)
function chain(g, { woman, look, colors }) {
  const cones = breast(woman, look);
  const top = 0.385;
  const foot = woman ? 0.2 : 0.19;
  const links = 13;
  for (let i = 0; i < links; i++) {
    const u = -1 + (2 * i) / (links - 1);
    const t = Math.sign(u) * Math.pow(Math.abs(u), 0.75); // (closer set toward the shoulders, where the chain runs steep)
    const x = 0.118 * t;
    const y = foot + (top - foot) * Math.pow(Math.abs(t), 1.5);
    const slope = (top - foot) * 1.5 * Math.pow(Math.abs(t), 0.5) * Math.sign(t); // dy / dt
    g.add(mesh(new THREE.BoxGeometry(0.038, 0.02, 0.012), 0xd7a83f, { x, y, z: breastAt(cones, x, y) + 0.008, rz: Math.atan2(slope, 0.118), shadow: false }));
  }
  const z = breastAt(cones, 0, foot - 0.02) + 0.012;
  g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 10), 0xd7a83f, { y: foot - 0.022, z, rx: Math.PI / 2, shadow: false }));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 8), colors.primary, { y: foot - 0.022, z: z + 0.006, rx: Math.PI / 2, shadow: false })); // the college's colour, enamelled at its heart
}

// which joint each thing rides
const WORN = {
  spectacles: [(rig) => rig.head, spectacles],
  quill: [(rig) => rig.head, quill],
  chain: [(rig) => rig.chest, chain],
  keys: [(rig) => rig.body, keys],
  book: [(rig) => rig.arms[1].fore, book],
};
function putOn(rig, what, about) {
  const [jointOf, build] = WORN[what];
  const g = new THREE.Group();
  build(g, about);
  bake(g);
  g.traverse((o) => {
    if (o.isMesh) o.material = rig.cloth;
  });
  jointOf(rig).add(g);
}

// ---------- a person ----------

const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm };
const MAN_D = { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm };
// The seats each figure folds to with its feet on the floor, in its own lengths (figure.js: her thighs slope
// the more the higher it stands, and no further; man.js: his hips may not stand higher seated than standing).
const SEATS = { woman: [0.2, 0.31], man: [0.2, 0.46] };
const SOLE = 0.04; // a seat lower than they fold to: they are let down by no more than their soles
const BACK = 0.15; // lying: how far the back of the head and shoulders stand behind the figure's own middle line
const PILLOW = 0.05; // …and how far the body is tipped, head up (rad), to lie on one
const TURN = 2.2; // radians a second, turning on the spot
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// One material for every person's skin on a peak: a hundred figures, one program and one set of uniforms.
// (No unskinned mesh may share it: skin.js says why.)
const PEOPLE = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
PEOPLE.name = 'people';

// What the figures carry for the three folk of the village and no one here needs: the sewing in her lap, her
// rushlight, his leggett and his yealm. Hidden, they were never drawn — but every one is walked each frame
// when the scene's matrices are brought up to date, and a peak has people by the dozen (it leaves a person
// some sixteen nodes, where the figures come with half as many again).
function unburden(rig, woman) {
  const spare = woman ? [rig.lapCloth, rig.lapFall, rig.bundle, rig.pod, rig.rush, ...rig.thread] : [rig.leggett, rig.handful, rig.rod, rig.hook, rig.shouldered];
  for (const o of spare) o.parent?.remove(o);
}

// Every man of man.js wears a knife at his belt. A patient in his shift does not, nor a runner on the track:
// the sheath is taken out of the hips' baked mesh by its colour (nothing else on him is that brown).
const SHEATH = new THREE.Color(0x3a2a1c);
const UNARMED = new Set(['patient', 'athlete']);
function disarm(rig) {
  for (const o of rig.body.children) {
    if (!o.isMesh || !o.geometry.attributes.color) continue;
    const pos = o.geometry.attributes.position;
    const col = o.geometry.attributes.color;
    const keep = [];
    for (let i = 0; i < pos.count; i += 3) {
      const sheath = Math.abs(col.getX(i) - SHEATH.r) < 1e-5 && Math.abs(col.getY(i) - SHEATH.g) < 1e-5 && Math.abs(col.getZ(i) - SHEATH.b) < 1e-5;
      if (!sheath) keep.push(i, i + 1, i + 2);
    }
    if (keep.length === pos.count) continue;
    const geo = new THREE.BufferGeometry();
    for (const name of Object.keys(o.geometry.attributes)) {
      const from = o.geometry.attributes[name];
      const to = new Float32Array(keep.length * from.itemSize);
      keep.forEach((v, n) => {
        for (let k = 0; k < from.itemSize; k++) to[n * from.itemSize + k] = from.array[v * from.itemSize + k];
      });
      geo.setAttribute(name, new THREE.BufferAttribute(to, from.itemSize));
    }
    o.geometry.dispose();
    o.geometry = geo;
  }
}

export function createPerson({ parent, x = 0, y = 0, z = 0, facing = 0, id, woman = null, role = 'professor', colors = null, look = null, wear = null, seat = null, chore = null, size = null, stoop = null, lie = null }) {
  const who = lookFor(id, { woman, role, colors });
  const seed = personSeed(id);
  const isWoman = who.woman;
  const L = { ...who.look, ...look, seed, age: who.age, unarmed: UNARMED.has(role) };
  const rig = isWoman ? buildWoman(L) : buildMan(L);
  unburden(rig, isWoman);
  if (!isWoman && UNARMED.has(role)) disarm(rig);
  // (a book in the hand of someone at a chore would be in the way of the tool)
  const worn = (wear ?? who.wear.filter((w) => !(w === 'book' && chore))).filter((w) => WORN[w]);
  for (const what of worn) putOn(rig, what, { woman: isWoman, look: L, colors: { ...COMMONS, ...colors }, seed });

  const scale = size ?? who.size;
  const lying = lie !== null && lie !== false;
  const seated = !lying && seat !== null && seat !== false;
  const work = choreIs(chore) ? chore : null;
  const chores = work ? createChores(rig, isWoman ? WOMAN_D : MAN_D) : null; // only those with work to do carry the layer
  rig.group.name = `person:${id}`;
  rig.group.scale.setScalar(scale);

  // the seat, in the figure's own lengths — and how far the whole figure is lifted to sit one too high for it
  const [low, high] = SEATS[isWoman ? 'woman' : 'man'];
  const own = seated ? seat / scale : 0;
  const fit = clamp(own, low, high);
  const lift = seated ? Math.max(-SOLE, (own - fit) * scale) : 0;
  const animOpts = { seed: (seed % 9001) + 17, stoop: stoop ?? who.stoop, chores };
  if (seated) animOpts.seatHeight = fit;
  const anim = isWoman ? createWomanAnimator(rig, animOpts) : createManAnimator(rig, animOpts);

  rig.group.updateMatrixWorld(true);
  skinFigure(rig.group, rig.cloth, { wear: PEOPLE });

  // where the group stands: on its feet; before its seat; or laid down, its feet at the bed's foot
  const sin = Math.sin(facing);
  const cos = Math.cos(facing);
  if (lying) {
    const half = ((isWoman ? FIGURE.height : MAN.height) * scale) / 2;
    rig.group.position.set(x + sin * half, y + lie + BACK * scale, z + cos * half);
    rig.group.rotation.set(-Math.PI / 2 + PILLOW, facing, 0, 'YXZ');
  } else {
    const back = seated ? anim.seatBack * scale : 0;
    rig.group.position.set(x + sin * back, y + lift, z + cos * back);
    rig.group.rotation.y = facing;
  }
  parent?.add(rig.group);
  const intent = { seat: seated ? 1 : 0, chore: work, gaze: null, speak: false };
  anim.reset({ seat: intent.seat, chore: work });

  const still = seated || lying; // they do not turn their body: only look
  let want = facing; // where they are turning to
  let attending = false; // somebody is talking to them: the work waits
  let hidden = false;
  let lag = 0; // time owed to joints not turned (a figure far off)
  let tick = 0;

  const person = {
    group: rig.group,
    id,
    role,
    woman: isWoman,
    x,
    y,
    z,
    facing,
    size: scale,
    seated,
    lying,
    hit: null,
    get hidden() {
      return hidden;
    },
    // turn (eased) to face a point, the work left; turnBack() to the way they were set, and to the work
    turnTo(px, pz) {
      attending = true;
      if (!still) want = Math.atan2(px - x, pz - z);
    },
    turnBack() {
      attending = false;
      want = facing;
    },
    nod: () => anim.nod(),
    // out of sight and out of mind: not drawn, and update() does nothing
    setHidden(hide) {
      hidden = !!hide;
      rig.group.visible = !hidden;
      lag = 0;
    },
    update(dt, { gaze = null, speak = false, far = false } = {}) {
      if (hidden) return;
      // far off, the joints are turned one call in four (with the time of all four)
      if (far) {
        lag += dt;
        if (++tick % 4) return;
      }
      if (lag) {
        dt = far ? lag : dt + lag;
        lag = 0;
      }
      if (!still) {
        // on the spot, a little at a time: the animator steps the feet round
        const d = wrap(want - rig.group.rotation.y);
        if (d) rig.group.rotation.y += Math.sign(d) * Math.min(Math.abs(d), dt * TURN);
      }
      intent.gaze = gaze;
      intent.speak = speak;
      intent.chore = attending || speak ? null : work;
      anim.update(dt, intent);
      if (chores) {
        person.hit = chores.hit;
        chores.hit = null;
      }
    },
  };
  return person;
}
