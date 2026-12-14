// The chapwoman's wares, pictured and explained. Two things live here, both
// shown in the shop and again in the Chest (its weapons and its larder):
//
// - Pictures, drawn in ink and wash like the Map — one small SVG per item in
//   CONFIG.shop.items, plus the trusty stick. No image files: each picture is
//   a string of SVG built here. The washes are the colours the same things
//   wear in the 3D world (structures.js, playerMesh.js, player.js
//   setWeaponTier), so what the panel shows is what turns up in the hand or
//   the hovel. Every picture is drawn on a 64×64 sheet, with no ids or
//   gradients inside — the shop shows a dozen at once and SVG ids are shared
//   across the whole page.
// - The "read more" for each ware: what it is, how to use it, and what it
//   does for the player. Like the Village Charter, every number in it is read
//   from config.js when it is shown, so re-tuning can never leave it stale;
//   only the prose is fixed.
//   The peddler's sword and mace are soft steel, the smith's plainest metal (src/state/gear.js), and their
//   read-mores say so. A weapon's damage is the one the swing deals (gear.js handDamage, as main.js
//   applyPurchases sets it) in the CHEST's read-more (a blade worked by the smith shows what it deals there); the
//   cart's read-more gives the cart's own numbers, soft steel. With no gear both are the weapon's own number, so
//   these pages read as they did, byte for byte. In the CHEST a blade of another metal (the smith's work or a
//   won piece) names that metal in its first lines too (RULINGS R32).

import { CONFIG } from '../state/config.js';
import { getState } from '../state/state.js';
import { handDamage, wornRow, materialById } from '../state/gear.js';

const INK = '#2b2014';
const WOOD_DARK = '#4f3a25'; // kit.js WOOD_DARK

// the ink line every outline is drawn with
const line = (w = 1.4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// a soft ink shadow for things that stand on the ground
const shadow = (cx, cy, rx, ry = 3) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${INK}" opacity="0.16"/>`;
// short parallel strokes of shading, like the hatching on the Map's hills
function hatch(x, y, n, dx, dy, len, angle = 0, opacity = 0.45) {
  const a = (angle * Math.PI) / 180;
  const ex = Math.cos(a) * len;
  const ey = Math.sin(a) * len;
  let d = '';
  for (let i = 0; i < n; i++) {
    const sx = x + dx * i;
    const sy = y + dy * i;
    d += `M${sx.toFixed(1)} ${sy.toFixed(1)}l${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="0.8" stroke-linecap="round" opacity="${opacity}"/>`;
}

const PICTURES = {
  // the trusty stick (not sold — it is the hand's first weapon, kept on the rack
  // when another is taken up): a crooked branch, a twig stub, a rag round the grip
  stick: () => `
    ${shadow(32, 57, 21)}
    <g transform="rotate(40 32 32)">
      <path d="M30.2 60 L33.8 60 L34.6 44 Q33.6 36 35 28 Q36.4 18 34.4 6 L30.6 6 Q31.6 18 30.4 27 Q29 36 29.6 44 Z"
        fill="#7a5a35" ${line()}/>
      <path d="M34.3 21 Q38 17.5 40.5 12.5" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M34.3 21 Q38 17.5 40.5 12.5" stroke="#7a5a35" stroke-width="2" stroke-linecap="round"/>
      <path d="M31.4 10 Q32.4 20 31.2 28 Q30.4 36 31 42" fill="none" stroke="#a07c50" stroke-width="1.2" stroke-linecap="round"/>
      <ellipse cx="32.6" cy="33" rx="1.4" ry="1" fill="#4f3a25" ${line(0.7)}/>
      <path d="M33.4 14 l0 5 M30.8 47 l0 6" stroke="${INK}" stroke-width="0.6" opacity="0.45"/>
      <ellipse cx="32.5" cy="6" rx="2" ry="0.9" fill="#a07c50" ${line(0.9)}/>
      <path d="M29.4 49 L34.6 50.2 L34.4 56.2 L29.6 55 Z" fill="#5a4a3a" ${line(1)}/>
      <path d="M29.5 52 L34.5 53.2" stroke="#8a7660" stroke-width="0.8"/>
      <path d="M34.4 50.5 q2.6 0.8 3.6 3.4" fill="none" stroke="#5a4a3a" stroke-width="1.4" stroke-linecap="round"/>
    </g>`,

  // an oaken cudgel: dark oak, a knotted head, a leather-bound grip
  cudgel: () => `
    ${shadow(32, 57, 21)}
    <g transform="rotate(38 32 32)">
      <path d="M29.6 60 L34.4 60 L35.6 42 Q39.5 31 40.5 20 Q41.5 8 32 6.5 Q22.5 8 23.5 20 Q24.5 31 28.4 42 Z"
        fill="#5a4028" ${line()}/>
      <path d="M30.6 44 Q28 30 27.5 18 Q27.6 11 31 9" fill="none" stroke="#86643f" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="36.5" cy="20" rx="2.2" ry="1.5" fill="#3d2b1a" ${line(0.9)}/>
      <ellipse cx="29" cy="27" rx="1.8" ry="1.3" fill="#3d2b1a" ${line(0.9)}/>
      <ellipse cx="34" cy="12.5" rx="1.5" ry="1.1" fill="#3d2b1a" ${line(0.8)}/>
      <path d="M33 22 q1 6 0.4 12 M30.5 32 q0.6 4 0.3 8" fill="none" stroke="${INK}" stroke-width="0.7" opacity="0.5"/>
      <rect x="29.2" y="47" width="5.6" height="10" rx="1" fill="#3a2a1c" ${line(1.1)}/>
      <path d="M29.2 49.5 L34.8 50.5 M29.2 52.5 L34.8 53.5 M29.2 55.5 L34.8 56.5" stroke="#a07a4c" stroke-width="0.8"/>
      <ellipse cx="32" cy="60" rx="3.4" ry="1.8" fill="#5a4028" ${line(1.1)}/>
    </g>`,

  // a quarterstaff: six feet of pale ash, iron-shod at both ends, a leather grip
  quarterstaff: () => `
    ${shadow(32, 58, 24)}
    <g transform="rotate(42 32 32)">
      <rect x="29.4" y="1" width="5.2" height="62" rx="2.6" fill="#9a7a48" ${line()}/>
      <path d="M31 5 L31 59" stroke="#c4a571" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M33.3 11 l0 9 M33.3 40 l0 12" stroke="${INK}" stroke-width="0.6" opacity="0.45"/>
      <rect x="29" y="1" width="6" height="5" rx="1.5" fill="#8b9097" ${line(1.1)}/>
      <rect x="29" y="58" width="6" height="5" rx="1.5" fill="#8b9097" ${line(1.1)}/>
      <rect x="29.1" y="26" width="5.8" height="12" rx="0.8" fill="#4a3220" ${line(1.1)}/>
      <path d="M29.1 29 L34.9 30 M29.1 32 L34.9 33 M29.1 35 L34.9 36" stroke="#a07a4c" stroke-width="0.8"/>
    </g>`,

  // an arming sword: a wheel pommel, a leather grip, a straight cross, a
  // double-edged blade with a fuller, coming to a point
  sword: () => `
    ${shadow(32, 58, 22)}
    <g transform="rotate(40 32 32)">
      <path d="M29.4 44 L29.4 9 L32 2 L34.6 9 L34.6 44 Z" fill="#a9b0b8" ${line()}/>
      <path d="M32 9 L32 41" stroke="#6d747c" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M30.6 12 L30.6 40" stroke="#e8ecef" stroke-width="0.8" opacity="0.8"/>
      <rect x="22" y="43.5" width="20" height="3.6" rx="1.2" fill="#8b9097" ${line(1.1)}/>
      <rect x="29.6" y="47" width="4.8" height="9.5" rx="1" fill="#3a2416" ${line(1)}/>
      <path d="M29.6 50 L34.4 50.8 M29.6 53.2 L34.4 54" stroke="#7a5a3a" stroke-width="0.8"/>
      <circle cx="32" cy="59" r="3.2" fill="#8b9097" ${line(1.1)}/>
      <circle cx="32" cy="59" r="1.1" fill="#5d636a"/>
    </g>`,

  // a flanged mace: an iron head of flanges round a core, a brass collar, an
  // ash haft bound at the hand, a brass knob at its foot
  mace: () => `
    ${shadow(32, 58, 21)}
    <g transform="rotate(38 32 32)">
      <rect x="30" y="20" width="4" height="36" rx="1.6" fill="#5a4028" ${line()}/>
      <path d="M31.2 24 L31.2 52" stroke="#86643f" stroke-width="1" stroke-linecap="round"/>
      <rect x="29.2" y="44" width="5.6" height="10" rx="1" fill="#6b3a26" ${line(1)}/>
      <path d="M29.2 47 L34.8 47.8 M29.2 50.2 L34.8 51" stroke="#a07a4c" stroke-width="0.8"/>
      <circle cx="32" cy="57.6" r="2.6" fill="#b08d3c" ${line(1)}/>
      <rect x="28.6" y="18" width="6.8" height="3.4" rx="1" fill="#b08d3c" ${line(1)}/>
      <path d="M32 4 L38.5 7 L38.5 16 L32 18.5 L25.5 16 L25.5 7 Z" fill="#8b9097" ${line()}/>
      <path d="M32 4 L32 18.5 M28.5 5.6 L28.5 17.2 M35.5 5.6 L35.5 17.2" stroke="${INK}" stroke-width="0.8" opacity="0.6"/>
      <path d="M25.5 7 L21.5 9 L21.5 14 L25.5 16 M38.5 7 L42.5 9 L42.5 14 L38.5 16" fill="#8b9097" ${line(1)}/>
      <circle cx="32" cy="3" r="2" fill="#8b9097" ${line(0.9)}/>
    </g>`,

  // a feather bolster in striped ticking, laid on a folded blue coverlet
  bolster: () => `
    ${shadow(32, 52, 26, 2.5)}
    <path d="M8 40 L56 40 L58 50 L6 50 Z" fill="#4a6688" ${line()}/>
    <path d="M8 40 L56 40 L56.6 43 L7.4 43 Z" fill="#d8cfb4" ${line(0.9)}/>
    ${hatch(12, 45, 10, 4.4, 0, 3, 90, 0.25)}
    <rect x="9" y="22" width="46" height="18" rx="9" fill="#e6dcc0" ${line()}/>
    <path d="M18 22.4 L18 39.6 M26 22 L26 40 M38 22 L38 40 M46 22.4 L46 39.6" stroke="#5b6f8c" stroke-width="2"/>
    <ellipse cx="13" cy="31" rx="3" ry="8.6" fill="#d6caa8" ${line(0.9)}/>
    <path d="M22 26 Q32 24 42 26" fill="none" stroke="#fff8e6" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>`,

  // a pair of hens, one pecking, one with her head up
  hens: () => {
    const hen = (x, y, color, peck) => `
      <path d="M${x - 11} ${y} Q${x - 13} ${y - 13} ${x - 6} ${y - 14} Q${x} ${y - 12} ${x + 4} ${y - 8}
        L${x + 9} ${y - 4} Q${x + 8} ${y + 3} ${x} ${y + 3} Q${x - 9} ${y + 3} ${x - 11} ${y} Z" fill="${color}" ${line(1.2)}/>
      <path d="M${x - 9} ${y - 3} Q${x - 3} ${y - 8} ${x + 3} ${y - 3}" fill="none" stroke="${INK}" stroke-width="0.8" opacity="0.5"/>
      ${
        peck
          ? `<circle cx="${x + 11}" cy="${y + 1}" r="3.4" fill="${color}" ${line(1)}/>
             <path d="M${x + 14} ${y + 3} l2.4 2.4 l-3 0.4 Z" fill="#d9a83a" ${line(0.6)}/>
             <path d="M${x + 9} ${y - 2} q1 -2 3 -1.6" fill="#b8322a" ${line(0.6)}/>`
          : `<circle cx="${x + 8}" cy="${y - 13}" r="3.4" fill="${color}" ${line(1)}/>
             <path d="M${x + 11} ${y - 13.6} l3 0.8 l-3 1.2 Z" fill="#d9a83a" ${line(0.6)}/>
             <path d="M${x + 5.6} ${y - 16} q1.6 -3 4 -1.4" fill="#b8322a" ${line(0.6)}/>
             <path d="M${x + 6} ${y - 10} L${x + 6} ${y - 6}" stroke="${color}" stroke-width="4"/>`
      }
      <path d="M${x - 1} ${y + 3} l-1 6 M${x + 3} ${y + 3} l1 6" stroke="#d9a83a" stroke-width="1.2" stroke-linecap="round"/>`;
    return `${shadow(32, 54, 26)}${hen(20, 44, '#9a6436', true)}${hen(42, 46, '#7a4a26', false)}`;
  },

  // a painted cloth: linen on a rod, a madder border, trees, a hart and a huntsman
  cloth: () => `
    ${shadow(32, 58, 22, 2.5)}
    <path d="M6 8 L58 8" stroke="${WOOD_DARK}" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="9" y="9" width="46" height="44" fill="#d9c79c" ${line()}/>
    <rect x="11.5" y="11.5" width="41" height="39" fill="none" stroke="#8a3a2a" stroke-width="2.6"/>
    <path d="M13 43 L51 43 L51 49 L13 49 Z" fill="#6f7a3e" opacity="0.9"/>
    <path d="M18 43 L18 32 M46 43 L46 30" stroke="#4f3a25" stroke-width="1.6"/>
    <path d="M18 22 L23 30 L18 35 L13 30 Z M46 19 L52 27 L46 33 L40 27 Z" fill="#3f5a2e" ${line(0.8)}/>
    <path d="M28 38 L39 38 L39 42 L28 42 Z" fill="#8a5a32"/>
    <path d="M38 38 L41 33 L43 33.5 L41 38" fill="#8a5a32"/>
    <path d="M41.5 33 l-1 -3 M42.5 33 l2 -3" stroke="#4f3a25" stroke-width="0.8"/>
    <path d="M29 42 l0 3 M31 42 l0 3 M36 42 l0 3 M38 42 l0 3" stroke="#6e4426" stroke-width="0.9"/>
    <path d="M23 36 L26 36 L26 43 L23 43 Z" fill="#4a6688"/>
    <circle cx="24.5" cy="34.4" r="1.4" fill="#d9a877"/>
    <path d="M27.4 33 Q29.4 38 27.4 43" fill="none" stroke="#4f3a25" stroke-width="0.8"/>
    <circle cx="32" cy="19" r="2.6" fill="#c9a25a"/>
    <path d="M9 53 l2 3 M17 53 l1 3 M25 53 l2 3 M33 53 l1 3 M41 53 l2 3 M49 53 l1 3" stroke="#b8a77a" stroke-width="0.9"/>`,

  // a wool rug, dyed madder red, laid on the floor: dark bands, a gold lozenge, fringed ends
  rug: () => `
    ${shadow(32, 49, 26, 2.5)}
    <path d="M14 19 L50 19 L57 47 L7 47 Z" fill="#8a3a2a" ${line()}/>
    <path d="M14 19 L50 19 L51.2 24 L12.8 24 Z" fill="#6e2c20" ${line(1)}/>
    <path d="M8.2 42 L55.8 42 L57 47 L7 47 Z" fill="#6e2c20" ${line(1)}/>
    <path d="M32 26.5 L44 33 L32 39.5 L20 33 Z" fill="#c9a25a" ${line(1.1)}/>
    <path d="M32 30 L37.5 33 L32 36 L26.5 33 Z" fill="#8a3a2a" ${line(0.8)}/>
    <path d="M16 26.5 L48 26.5 M14.4 39.5 L49.6 39.5" stroke="#c9a25a" stroke-width="0.9" opacity="0.8"/>
    <path d="M13.6 21 l-3 0 M12.9 24 l-3 0.2 M12.2 27 l-3 0.3 M11.5 30 l-3.2 0.3 M10.7 33 l-3.2 0.4 M10 36 l-3.3 0.4 M9.2 39 l-3.4 0.5 M8.5 42 l-3.4 0.5 M7.7 45 l-3.5 0.5"
      stroke="#b88a6a" stroke-width="1" stroke-linecap="round"/>
    <path d="M50.4 21 l3 0 M51.1 24 l3 0.2 M51.8 27 l3 0.3 M52.5 30 l3.2 0.3 M53.3 33 l3.2 0.4 M54 36 l3.3 0.4 M54.8 39 l3.4 0.5 M55.5 42 l3.4 0.5 M56.3 45 l3.5 0.5"
      stroke="#b88a6a" stroke-width="1" stroke-linecap="round"/>
    ${hatch(40, 43, 5, 3, 0, 3, 0, 0.3)}`,

  // door paint: a planked door half-painted oxblood, the pot and brush before it
  door: () => `
    ${shadow(34, 57, 26)}
    <path d="M6 56 L6 20 Q6 7 18.5 7 Q31 7 31 20 L31 56 Z" fill="#8a6a42" ${line()}/>
    <path d="M6 56 L6 31 Q14 29 18 33 Q23 37 31 33 L31 56 Z" fill="#7a2a20"/>
    <path d="M6 31 Q14 29 18 33 Q23 37 31 33" fill="none" stroke="${INK}" stroke-width="0.8" opacity="0.6"/>
    <path d="M12.3 8.5 L12.3 56 M18.5 7 L18.5 56 M24.7 8.5 L24.7 56" stroke="${INK}" stroke-width="0.8" opacity="0.55"/>
    <path d="M6 16 L31 16 M6 46 L31 46" stroke="#3a3a3f" stroke-width="2.2"/>
    <circle cx="27" cy="38" r="1.6" fill="none" stroke="#3a3a3f" stroke-width="1.2"/>
    <path d="M6 56 L6 20 Q6 7 18.5 7 Q31 7 31 20 L31 56 Z" fill="none" ${line()}/>
    <path d="M42 34 L56 13" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M42 34 L56 13" stroke="#8a6a42" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M44.2 30.7 L46.2 27.7" stroke="#d8c28e" stroke-width="2.6"/>
    <path d="M27 38 Q25.5 50 31 55.5 L50 55.5 Q55.5 50 54 38 Z" fill="#a8693c" ${line()}/>
    <path d="M27.5 46 Q40.5 49 53.5 46" fill="none" stroke="${INK}" stroke-width="0.8" opacity="0.55"/>
    ${hatch(47, 41, 4, 1.3, 3.2, 3.6, 100, 0.4)}
    <ellipse cx="40.5" cy="38" rx="13.5" ry="3.8" fill="#7a2a20" ${line()}/>
    <path d="M28.5 39.6 Q28.2 43.5 29.1 46.5 Q30.2 47.4 30.7 45.6 Q30.8 43 31.8 40.8" fill="#7a2a20" ${line(0.8)}/>
    <ellipse cx="36" cy="37.3" rx="3.6" ry="1" fill="#b0503e" opacity="0.7"/>`,

  // a glass pane: real glass in an oak frame, a cross mullion, the light catching it
  window: () => `
    ${shadow(32, 57, 19, 2.5)}
    <rect x="14" y="9" width="36" height="44" rx="1.5" fill="${WOOD_DARK}" ${line()}/>
    <rect x="18.5" y="13.5" width="27" height="35" fill="#aec6cf" ${line(1)}/>
    <path d="M20 47 L44 47 L44 34 Z" fill="#8fb0bc" opacity="0.6"/>
    <path d="M22 26 L28 17 M22 31 L31 18" stroke="#f4f8f6" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
    <path d="M36 44 L42 36" stroke="#f4f8f6" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>
    <rect x="30.4" y="13.5" width="3.2" height="35" fill="#5f4730" ${line(0.9)}/>
    <rect x="18.5" y="29.4" width="27" height="3.2" fill="#5f4730" ${line(0.9)}/>
    <path d="M12 53 L52 53 L50 57 L14 57 Z" fill="#6a5034" ${line(1.1)}/>
    ${hatch(15.5, 12, 6, 0, 7, 1.6, 0, 0.35)}`,

  // a garden plot: dug earth in rows, cabbages, seedlings, a string line on its pegs
  garden: () => `
    ${shadow(32, 53, 27, 2.5)}
    <path d="M14 26 L50 26 L58 51 L6 51 Z" fill="#4a3624" ${line()}/>
    <path d="M12.3 32 L51.7 32 M10.4 38 L53.6 38 M8.4 44.5 L55.6 44.5" stroke="#2f2216" stroke-width="2.2"/>
    <path d="M12.3 31 L51.7 31 M10.4 37 L53.6 37 M8.4 43.5 L55.6 43.5" stroke="#6b5038" stroke-width="0.9"/>
    <path d="M10 15 L10 33 M54 15 L54 33" stroke="#7a5a35" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M10 15 L10 33 M54 15 L54 33" fill="none" ${line(0.6)} opacity="0.6"/>
    <path d="M10 17 Q32 21 54 17" fill="none" stroke="#e6dcc0" stroke-width="0.9"/>
    ${[[18, 42.5, 5.2], [32, 42.5, 5.4], [46, 42.5, 5.2], [24, 35.8, 4.4], [40, 35.8, 4.4]]
      .map(
        ([x, y, r]) => `
      <circle cx="${x}" cy="${y}" r="${r}" fill="#6f7a3e" ${line(1)}/>
      <circle cx="${x + 0.4}" cy="${y - 0.8}" r="${r * 0.5}" fill="#8a9a52" ${line(0.7)}/>
      <path d="M${x - r * 0.75} ${y - r * 0.2} q${r * 0.4} ${r * 0.5} ${r * 0.75} ${r * 0.6} M${x + r * 0.75} ${y - r * 0.1} q${-r * 0.35} ${r * 0.5} ${-r * 0.7} ${r * 0.65}"
        fill="none" stroke="${INK}" stroke-width="0.6" opacity="0.55"/>`
      )
      .join('')}
    ${[[17, 29.4], [32, 29.4], [47, 29.4]]
      .map(
        ([x, y]) => `<path d="M${x} ${y + 0.6} L${x} ${y - 3.5} M${x} ${y - 1.6} q-2.2 -0.6 -2.6 -2.8 M${x} ${y - 2.2} q2.2 -0.6 2.6 -2.8"
        fill="none" stroke="#557f3d" stroke-width="1.3" stroke-linecap="round"/>`
      )
      .join('')}`,

  // a hearty loaf: a round of brown crust, scored and dusted with flour
  loaf: () => `
    ${shadow(32, 50, 24, 3.2)}
    <path d="M9 43 Q8 22 32 21 Q56 22 55 43 Q55 49 32 49.5 Q9 49 9 43 Z" fill="#a9763e" ${line()}/>
    <path d="M12.5 42 Q32 47 51.5 42" fill="none" stroke="${INK}" stroke-width="0.8" opacity="0.4"/>
    <path d="M15 33 Q18 25 30 23.5" fill="none" stroke="#d6a868" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
    ${[[19, 36, 27, 27], [28, 37, 36, 26.5], [37, 37.5, 45, 28]]
      .map(
        ([x1, y1, x2, y2]) => `
      <path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 1.5} ${(y1 + y2) / 2 + 1.5} ${x2} ${y2}" fill="none" stroke="#e8c58e" stroke-width="3" stroke-linecap="round"/>
      <path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 1.5} ${(y1 + y2) / 2 + 1.5} ${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="0.8" stroke-linecap="round" opacity="0.7"/>`
      )
      .join('')}
    ${hatch(45, 39, 4, 1.8, -1.4, 4, 115, 0.4)}
    ${[[22, 29], [33, 27.5], [41, 30], [26, 39.5], [47, 35], [16.5, 38]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.8" fill="#f6ead0" opacity="0.9"/>`)
      .join('')}`,

  // a mounted rat: stuffed and staring from a wooden shield, hung on a nail
  trophy: () => `
    <path d="M32 3.5 L21 12.5 M32 3.5 L43 12.5" stroke="${INK}" stroke-width="0.9" opacity="0.8"/>
    <circle cx="32" cy="3.5" r="1.6" fill="#8b9097" ${line(0.8)}/>
    <path d="M13 12 L51 12 L51 33 Q51 50 32 58 Q13 50 13 33 Z" fill="#6b4e30" ${line()}/>
    <path d="M16.5 15.5 L47.5 15.5 L47.5 33 Q47.5 47 32 54 Q16.5 47 16.5 33 Z" fill="none" stroke="#3d2b1a" stroke-width="1" opacity="0.8"/>
    ${hatch(40, 41, 5, 1.6, 1.8, 5, 125, 0.35)}
    <path d="M42 35 Q50 38 47 45 Q44.5 50 39 47" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M42 35 Q50 38 47 45 Q44.5 50 39 47" fill="none" stroke="#b08a8a" stroke-width="1.5" stroke-linecap="round"/>
    <ellipse cx="34" cy="31" rx="10.5" ry="7" fill="#6e665e" ${line()}/>
    <path d="M27 25.5 Q20 27.5 14.5 31.5 Q20 36 27 36.5 Z" fill="#7a726a" ${line()}/>
    <circle cx="15" cy="31.6" r="1.2" fill="#b08a8a" ${line(0.6)}/>
    <circle cx="25.5" cy="25" r="3.4" fill="#b08a8a" ${line(1)}/>
    <circle cx="20.5" cy="30" r="1.5" fill="${INK}"/>
    <circle cx="20.1" cy="29.5" r="0.5" fill="#f4ecd8"/>
    <path d="M16 33 l-4 1.5 M16.3 32.4 l-4.4 -0.4 M16.5 33.6 l-3.4 2.8" stroke="${INK}" stroke-width="0.5" opacity="0.8"/>
    <path d="M37 26 q3 1 6 4 M33 27 q2.5 1 4.5 3.5" fill="none" stroke="${INK}" stroke-width="0.6" opacity="0.45"/>
    <path d="M27 37 l-1 3 M38 37.5 l1 2.8" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`,

  // a candle lantern: an iron frame, horn panes glowing amber, a candle burning within
  lantern: () => `
    <circle cx="32" cy="37" r="24" fill="#ffc866" opacity="0.13"/>
    <circle cx="32" cy="37" r="16" fill="#ffc866" opacity="0.16"/>
    ${shadow(32, 57, 15, 2.5)}
    <circle cx="32" cy="7.5" r="3.2" fill="none" ${line(1.5)}/>
    <path d="M19.5 22 L32 11 L44.5 22 Z" fill="#3a3a3f" ${line()}/>
    <circle cx="28" cy="18" r="0.8" fill="#ffd27a"/><circle cx="32" cy="16" r="0.8" fill="#ffd27a"/><circle cx="36" cy="18" r="0.8" fill="#ffd27a"/>
    <rect x="21.5" y="22" width="21" height="26" fill="#e9c67c" opacity="0.92" ${line(1)}/>
    <ellipse cx="32" cy="34" rx="7" ry="9" fill="#fff0c4" opacity="0.55"/>
    <rect x="29.3" y="37" width="5.4" height="10" fill="#efe6cc" ${line(0.9)}/>
    <path d="M32 26.5 Q35.2 31.5 32 36 Q28.8 31.5 32 26.5 Z" fill="#ffb347" ${line(0.7)}/>
    <path d="M32 30.5 Q33.3 33 32 35 Q30.7 33 32 30.5 Z" fill="#fff3c0"/>
    <path d="M21.5 22 L21.5 48 M42.5 22 L42.5 48 M32 22 L32 26 M32 47 L32 48" stroke="#3a3a3f" stroke-width="2.4"/>
    <path d="M21.5 22 L21.5 48 M42.5 22 L42.5 48" fill="none" ${line(0.6)}/>
    <path d="M21.5 35 L42.5 35" stroke="#3a3a3f" stroke-width="1.2" opacity="0.6"/>
    <rect x="19.5" y="48" width="25" height="5" rx="1" fill="#3a3a3f" ${line()}/>`,
};

// The picture of one ware as an SVG string ('' for an id with no picture yet,
// so a new item in config.js still sells, picture or no).
export function warePicture(id, label = '') {
  const draw = PICTURES[id];
  if (!draw) return '';
  const name = label.replace(/"/g, '&quot;');
  return `<svg class="ware-svg" viewBox="0 0 64 64" role="img" aria-label="${name}">${draw()}</svg>`;
}

// ---------- read more: what each ware is, how it is used, what it gives ----------

// the comforts' law, said once: home goods and trinkets are for looking at
const COMFORT_ONLY =
  'Comfort, not virtue: like everything at the cart it earns no XP, no streak and no stamina. ' +
  'What it gives is a home that looks lived in, and the purchase is recorded among your deeds in the Tome.';

// a weapon's numbers, as the swing actually uses them (main.js applyPurchases): in the chest, his own (the smith's
// work on it counted, the damage to one decimal when that leaves it no whole number); at the cart, the cart's
function weaponFacts(w, inChest = false) {
  const P = CONFIG.player;
  const dealt = inChest ? handDamage(getState(), w) : (w.damage ?? P.attackDamage);
  const damage = Number.isInteger(dealt) ? dealt : Number(dealt.toFixed(1));
  const reach = P.attackRange + (w.reach ?? 0);
  const blows = Math.ceil(CONFIG.rats.hp / dealt);
  return { damage, reach: Math.round(reach * 100) / 100, blows };
}

function ratLine(blows) {
  return blows === 1
    ? `A granary rat (${CONFIG.rats.hp} HP) falls in a single blow`
    : `A granary rat (${CONFIG.rats.hp} HP) falls in ${blows} blows`;
}

// how to carry a weapon again once another is in hand
const RACK_SWAP =
  'When you carry another weapon, this one hangs on the rack by your door: go into your hovel, stand ' +
  'at the rack, press E, and choose &#8220;Take up&#8221;.';

// how a weapon reaches the hand — said at the cart, needless at home (rack or chest)
const BOUGHT = (inChest) => (inChest ? '' : 'Once bought, it goes straight to your hand. ');

const SWING =
  'Swing with the left mouse button or the F key (or a plain click where the mouse cannot be captured). ' +
  'Swings in quick succession chain chop, backhand and sweep.';

// a weapon sold only from a rank up: who may buy it, then how it is carried
function gatedUse(item, inChest) {
  const rank = CONFIG.ranks.find((r) => r.title === item.minRank);
  const gate =
    rank && !inChest
      ? `The peddler sells it only to a ${rank.title} or higher: ${rank.totalLevels} virtue levels in all, won by real deeds at the Quest Board. `
      : '';
  return `${gate}${BOUGHT(inChest)}${SWING} ${RACK_SWAP}`;
}

const LORE = {
  stick: {
    about:
      'A crooked length of hazel with a rag wrapped around the grip. Every villager starts with one.',
    use: () => `It is your first weapon, and you can never lose it. ${SWING} ${RACK_SWAP}`,
    boon: () => {
      const f = weaponFacts(CONFIG.chest.stick);
      return `${f.damage} damage a blow, at a reach of ${f.reach}. ${ratLine(f.blows)}. It costs nothing and asks nothing.`;
    },
  },

  cudgel: {
    about:
      'A club of seasoned oak, knotted at the head and bound in leather at the grip. ' +
      'Heavier than a stick, and it lands like it.',
    use: (item, inChest) => `${BOUGHT(inChest)}${SWING} ${RACK_SWAP}`,
    boon: (item) => {
      const f = weaponFacts(item);
      const stick = weaponFacts(CONFIG.chest.stick);
      return (
        `${f.damage} damage a blow (the stick does ${stick.damage}). ${ratLine(f.blows)} instead of ` +
        `${stick.blows}, so fewer bites are taken and the bounty (+${CONFIG.rewards.ratCoins} coins a ` +
        `tail) comes quicker. A swing still costs ${CONFIG.stamina.attackCost} stamina, and the dummy ` +
        'counts Athleticism by blows, not by weight, so its XP is the same with any weapon.'
      );
    },
  },

  quarterstaff: {
    about:
      'Six feet of pale ash, capped with iron at both ends and wrapped for the hands in the middle. ' +
      'A weapon for someone who has trained for it.',
    use: (item, inChest) => gatedUse(item, inChest),
    boon: (item) => {
      const f = weaponFacts(item);
      const stick = weaponFacts(CONFIG.chest.stick);
      return (
        `${f.damage} damage a blow and a longer reach (${f.reach}, the stick's is ${stick.reach}), ` +
        `so you can strike from a little farther away. ${ratLine(f.blows)}. A swing still costs ` +
        `${CONFIG.stamina.attackCost} stamina.`
      );
    },
  },

  sword: {
    about:
      'A straight, double-edged blade of soft steel with a plain guard and a wheel pommel: the sword a knight wears. A smith ' +
      'in the city forged it, and the peddler carries it here wrapped in sacking.',
    // in the chest, a blade of his own metal (the smith's work, or a won piece) says so (RULINGS R32)
    worked: (metal, won) =>
      `A straight, double-edged blade of ${metal} with a plain guard and a wheel pommel: the sword a knight wears. ` +
      (won ? 'You won it, and no shop sells its like.' : 'The smith in Martia worked it for you.'),
    use: (item, inChest) => gatedUse(item, inChest),
    boon: (item, inChest) => {
      const f = weaponFacts(item, inChest);
      const stick = weaponFacts(CONFIG.chest.stick);
      return (
        `${f.damage} damage a blow and a long reach (${f.reach}, the stick's is ${stick.reach}). ` +
        `${ratLine(f.blows)}. A swing still costs ${CONFIG.stamina.attackCost} stamina, and the dummy's ` +
        'Athleticism is the same with any weapon: the sword is the mark of what you have become, not the way there.'
      );
    },
  },

  mace: {
    about:
      'A soft steel head of six flanges on an ash haft, with a brass collar and knob. A lord carries one as a sign ' +
      'of his authority as much as a weapon.',
    worked: (metal, won) =>
      `${/^[aeiou]/.test(metal) ? 'An' : 'A'} ${metal} head of six flanges on an ash haft, with a brass collar and knob. ` +
      `A lord carries one as a sign of his authority as much as a weapon. ${won ? 'You won it.' : 'The smith in Martia worked it for you.'}`,
    use: (item, inChest) => gatedUse(item, inChest),
    boon: (item, inChest) => {
      const f = weaponFacts(item, inChest);
      return (
        `${f.damage} damage a blow, the heaviest at the cart, at a reach of ${f.reach}. ${ratLine(f.blows)}. ` +
        `A swing still costs ${CONFIG.stamina.attackCost} stamina. Like every weapon, it adds nothing to a virtue.`
      );
    },
  },

  bolster: {
    about: 'A long bolster stuffed with goose down, in striped linen ticking, and a coverlet of woad-blue wool.',
    use: () => 'As soon as you buy it, it is made up on the cot in your hovel: the bolster at the head, the coverlet over the blanket.',
    boon: () =>
      'Comfort, not virtue: it gives no more rest than the straw did. Sleep still heals you, and the Well-Rested ' +
      'bonus still comes only from a real night&#8217;s sleep. ' + COMFORT_ONLY.replace('Comfort, not virtue: like', 'Like'),
  },

  hens: {
    about: 'Two brown hens, bought live from the peddler&#8217;s basket. They scratch, they peck, they keep their own counsel.',
    use: () =>
      'As soon as you buy them, they are let loose by the garden side of your hovel, where they peck about all day. ' +
      'They lay no eggs worth counting and need no feeding: they are there to make the place look lived in.',
    boon: () => COMFORT_ONLY,
  },

  cloth: {
    about:
      'Linen painted in tempera with a hunt in the greenwood: trees, a hart, a huntsman with his bow, and a red border. ' +
      'Painted cloths were how ordinary folk hung pictures on their walls.',
    use: () => 'As soon as you buy it, it hangs on the wall over the foot of your cot, on a rod of its own.',
    boon: () => COMFORT_ONLY,
  },

  rug: {
    about: 'Wool dyed deep red with madder root, with dark bands at both ends and a gold diamond in the middle.',
    use: () =>
      'Nothing to do but buy it: it is laid right away on the floor of your hovel, between the cot and the hearth. Step inside to see it.',
    boon: () => COMFORT_ONLY,
  },

  door: {
    about: 'A pot of oxblood paint and a good brush, for a door that has only ever been bare boards.',
    use: () => 'As soon as you buy it, the paint goes on: your hovel&#8217;s door turns oxblood red.',
    boon: () => COMFORT_ONLY,
  },

  window: {
    about:
      'A real pane of glass in an oak frame, split into four by wooden bars, carried from the city without a crack. ' +
      'Glass is a luxury few peasants ever own.',
    use: () => 'As soon as you buy it, it is fitted into the little window beside your hovel&#8217;s door.',
    boon: () => COMFORT_ONLY,
  },

  garden: {
    about: 'Seed, string and a spade&#8217;s worth of work: a little kitchen plot of cabbages and seedlings.',
    use: () =>
      'As soon as you buy it, it is dug along the side wall of your hovel. It is there to look at: you don&#8217;t ' +
      'work it like the miller&#8217;s strip, and it grows no crop. (For a wage, work the miller&#8217;s strip.)',
    boon: () => COMFORT_ONLY,
  },

  loaf: {
    about: 'A round loaf of brown bread from the peddler&#8217;s basket, scored and dusted with flour. Bread keeps.',
    use: () =>
      `Each loaf goes into the larder of the chest by your cot, which holds ${CONFIG.chest.larderCap}; ` +
      'the peddler won&#8217;t sell bread to a full larder. When you are hurt, go into your hovel, ' +
      'stand at the chest, press E to open it, and choose &#8220;Eat a loaf&#8221;.',
    boon: () =>
      `A loaf heals every wound at once, back to the full ${CONFIG.player.maxHp} HP. It restores health ` +
      'and nothing else (no XP, no stamina), and it can&#8217;t be eaten while you are unhurt. Unlike everything ' +
      'else at the cart, loaves can be bought again and again.',
  },

  trophy: {
    about: 'A granary rat, stuffed and mounted on a wooden shield. It stares.',
    use: () => 'As soon as you buy it, it hangs on the wall of your hovel, above the pot shelf.',
    boon: () => COMFORT_ONLY,
  },

  lantern: {
    about: 'A candle burning in an iron lantern with panes of thin horn, hung from a bracket.',
    use: () => 'As soon as you buy it, it hangs beside your hovel&#8217;s door, lit and glowing warm.',
    boon: () => COMFORT_ONLY,
  },
};

// does this ware have a "read more"? (a new item in config.js simply has none yet)
export const hasWareLore = (id) => id in LORE;

// The "read more" for one ware (a shop item, or the chest's stick): a larger
// picture, what it is, how to use it, what it does for the player. In the
// chest the ware is already owned, so what only matters at the cart is left out.
export function wareLore(item, inChest = false) {
  const lore = LORE[item.id];
  if (!lore) return '';
  // (in the chest, a sword or mace with a row of his own — its metal — is that metal's: gear.js wornRow)
  const row = inChest && lore.worked ? wornRow(getState(), item.id) : null;
  const metal = row ? materialById(row.mat) : null;
  const about = metal && row.mat !== 'soft-steel' ? lore.worked(metal.name, !!row.won) : lore.about;
  return `
    <div class="ware-more">
      <span class="ware-big">${warePicture(item.id, item.name)}</span>
      <div class="ware-more-text">
        <p class="ware-about">${about}</p>
        <h3>How to use it</h3>
        <p>${lore.use(item, inChest)}</p>
        <h3>What it does for you</h3>
        <p>${lore.boon(item, inChest)}</p>
      </div>
    </div>`;
}
