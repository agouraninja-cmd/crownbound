import * as THREE from 'three';
import { smoothstep, fbm2 } from './meshUtils.js';
import { grassTint } from './grass.js';

// Martia's land, on the city's own MAP (x east, z south, so north is -z),
// about the map's own middle. Today that is the FOREGATE's ground — the horse
// dealer's yard and the old houses before the city's south gate: where things
// stand there, the lie of the land and its colour. (Until 2026-12-07 this
// was hollinLand.js: the Foregate is what stood here as the market town of
// Hollin Cross, kept where it was when the town became the city of Martia.)
// realm.js says where the map lies in the world (MARTIA) and turns it;
// foregate.js builds the Foregate on it; terrain.js draws its ground as part
// of the one land that runs from Brackenley to here. (Pure — no scene, no
// DOM — so the land can be asked about it before anything is built, and so
// realm.js, which the node benches load, can import it.)

// The road: in from Brackenley at the south between the Foregate's last houses,
// through the market place and the yard, and away north to wind up into the hills.
export const roadX = (z) => 1.1 * Math.sin(z * 0.075 + 0.6) + 7 * smoothstep(-z, 14, 75) - 3 * smoothstep(-z, 70, 150);

// where everything stands, on the map
export const STABLE = { x: -12.6, z: -4.4, rotY: Math.PI / 2, length: 8.8, depth: 3.6, eave: 2.2 }; // its front, the stalls' open side, looks east into the yard
export const PADDOCK = { x0: 5.2, x1: 17.6, z0: -17.4, z1: -3.6, gate: -7.4, gateW: 2.2 }; // the gate is on its west side, toward the yard
export const DEALER = { x: 3.95, z: -5.55, face: -0.62 }; // by the paddock gate, watching the road in
export const BOOTH = { x: 3.4, z: -1.3 };
export const TROUGH = { x: -8.3, z: -1.7 };
export const RAIL = { x: -6.7, z: 3.5 }; // the tie rail, with the mounting block at its south end
export const FOUNTAIN = { x: -3.3, z: 10.6 }; // the fountain in the market place (where the market cross stood until 2026-12-07)
export const HOLLY = { x: -7.4, z: 12.7 };
export const SIGN = { x: roadX(-20.5) + 2.0, z: -20.5 };
export const SPAWN = { x: roadX(23.6), z: 23.6 }; // on the Foregate's street, south of the yard, where the old road set him down

// The walkable ground: a gentle fall from the houses north across the yard, and a long slow swell.
export function hMap(x, z) {
  return z * 0.024 + (fbm2(x * 0.045 + 7.3, z * 0.045 - 2.1, 2) - 0.5) * 0.9 + Math.sin(x * 0.6) * Math.cos(z * 0.55) * 0.02;
}

export const inPaddock = (x, z, pad = 0) => x > PADDOCK.x0 - pad && x < PADDOCK.x1 + pad && z > PADDOCK.z0 - pad && z < PADDOCK.z1 + pad;

// ---------- the city itself (FROZEN 2026-12-07 by the wiring commit: every builder reads these) ----------
// The city of Martia stands north of the Foregate, on this same map: a rect of ground inside one wall, the
// east road coming in at the South Gate and going out at the North Gate toward Highstrand. Only numbers and
// pure sums here — nothing is built, drawn or made solid by this file (src/scene/martia/ does that).
export const CITY = { x0: -140, x1: 140, z0: -310, z1: -24 }; // the ground inside the walls (280 × 286)
export const GATES = { south: { x: 0, z: -24, width: 7 }, north: { x: 0, z: -310, width: 7 } }; // open arches in the wall, by their middles
export const NORTH_ROAD = { x: 2, z: -314 }; // just beyond the North Gate: the signpost, and where the road to Highstrand is taken
export const WALL = { thick: 2.4, height: 7 }; // the wall's middle runs on the CITY line: half its thickness lies either side

// How far a spot of the map is from the CITY line, signed: negative inside the walls, 0 on the line, positive
// outside (there, the plain distance to the nearest point of the rect).
export function cityGapMap(mx, mz) {
  const dx = Math.max(CITY.x0 - mx, mx - CITY.x1);
  const dz = Math.max(CITY.z0 - mz, mz - CITY.z1);
  if (dx <= 0 && dz <= 0) return Math.max(dx, dz);
  return Math.hypot(Math.max(dx, 0), Math.max(dz, 0));
}

// The wall as rects of the map, square to it: [{ x, z, halfX, halfZ }] — the south and the north wall each in
// two lengths with its gate's opening left between them, the west and the east wall whole between those two
// (so no corner is covered twice). Six rects.
export function wallRectsMap() {
  const t = WALL.thick / 2;
  const out = [];
  for (const g of [GATES.south, GATES.north]) {
    const a = CITY.x0 - t; // from the wall's outer face at the west corner…
    const b = g.x - g.width / 2; // …to the gate's west jamb
    const c = g.x + g.width / 2;
    const d = CITY.x1 + t;
    out.push({ x: (a + b) / 2, z: g.z, halfX: (b - a) / 2, halfZ: t }, { x: (c + d) / 2, z: g.z, halfX: (d - c) / 2, halfZ: t });
  }
  const z0 = CITY.z0 + t;
  const z1 = CITY.z1 - t;
  for (const x of [CITY.x0, CITY.x1]) out.push({ x, z: (z0 + z1) / 2, halfX: t, halfZ: (z1 - z0) / 2 });
  return out;
}

// How bare the ground is, 0 grass … 1 trodden earth: the road, the yard, the market place, the street.
export function dirtAt(x, z) {
  const fray = (fbm2(x * 0.5 + 9.1, z * 0.5 + 4.3, 2) - 0.5) * 0.9;
  const d = Math.hypot(x, z);
  const off = Math.abs(x - roadX(z));
  let a = (1 - smoothstep(off + fray, 1.2, 2.5)) * (1 - smoothstep(d, 90, 150));
  // the yard, between the stable and the paddock
  const yard = Math.hypot((x + 2.8) / 8.8, (z + 4.4) / 8.2) + fray * 0.09;
  a = Math.max(a, 1 - smoothstep(yard, 0.8, 1.02));
  // the market place about the fountain
  const market = Math.hypot((x + 1.2) / 9.5, (z - 13.2) / 6.6) + fray * 0.09;
  a = Math.max(a, 1 - smoothstep(market, 0.78, 1.0));
  // the street between the Foregate's houses
  if (z > 13) a = Math.max(a, (1 - smoothstep(off + fray, 2.8, 4.4)) * smoothstep(z, 13, 17) * (1 - smoothstep(z, 44, 62)));
  // worn before the paddock's gate, and round the hay rack within
  a = Math.max(a, 0.85 * (1 - smoothstep(Math.hypot(x - PADDOCK.x0, z - PADDOCK.gate) + fray * 0.6, 1.0, 2.6)));
  a = Math.max(a, 0.7 * (1 - smoothstep(Math.hypot(x - 13.2, z + 14.8) + fray * 0.6, 0.8, 2.0)));
  return Math.min(1, a);
}

const DIRT = new THREE.Color(0x8a7052);
const DIRT_DARK = new THREE.Color(0x6a553d);
const DUST = new THREE.Color(0xa58e6a);
const MUD = new THREE.Color(0x56452f);
const GRAZED = new THREE.Color(0x6f9a42);
const _dirt = new THREE.Color();

// the ground's colour about the yard and the Foregate's street (the forest
// floor and the far hills round about are the land's, terrain.js)
export function foregateColour(x, z, out) {
  grassTint(x, z, out);
  if (inPaddock(x, z)) out.lerp(GRAZED, 0.4);
  const dirt = dirtAt(x, z);
  if (dirt > 0) {
    const grit = fbm2(x * 0.7, z * 0.7 + 50, 2);
    const c = _dirt.copy(DIRT).lerp(DIRT_DARK, grit * 0.8).lerp(DUST, (1 - smoothstep(Math.abs(x - roadX(z)), 0.2, 1.4)) * 0.5);
    out.lerp(c, dirt);
  }
  // mud where the horses drink and stand at the rail
  const mud = Math.max(1 - smoothstep(Math.hypot(x - TROUGH.x, z - TROUGH.z), 1.0, 2.2), 1 - smoothstep(Math.hypot(x - RAIL.x - 1.4, z - RAIL.z), 0.8, 2.0));
  if (mud > 0) out.lerp(MUD, mud * 0.6);
  return out;
}
