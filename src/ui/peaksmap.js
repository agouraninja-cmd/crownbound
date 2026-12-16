// A north-up wayfinding diagram shared by M and the consoles. Distances
// are compressed so the waterfall and the five-minute trail both fit.
import { CAMPUSES, majorsOfCampus } from '../school/catalogue.js';
import { LANDMARKS, COURTS } from '../scene/campus/plan.js';

const INK = '#2b2014';
const WAX = '#8a2418';
const PAPER = '#ead9b0';
const f1 = (n) => Math.round(n * 10) / 10;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// a peak's name and what it is
export const peakName = (id) => CAMPUSES[id]?.name ?? id;
export const peakPlain = (id) => CAMPUSES[id]?.plain ?? '';
export const peakFull = (id) => `${peakName(id)} — ${peakPlain(id)}`;

// what is taught there: its about, and its majors (the peak's own)
export function peakNote(id) {
  const c = CAMPUSES[id];
  if (!c) return LANDMARKS.find(s => s.id === id)?.hint ?? '';
  const majors = majorsOfCampus(id, { cross: false }).map((m) => m.name);
  const list = majors.length > 8 ? `${majors.slice(0, 8).join(', ')} and ${majors.length - 8} more` : majors.join(', ');
  return `${c.name} — ${c.plain}. ${c.about}${list ? ` Majors: ${list}.` : ''}`;
}

// ---------- the emblems: one small mark a college, about ±9 across ----------

function gear() {
  const pts = [];
  for (let k = 0; k < 16; k++) {
    const r = k % 2 ? 5.6 : 8;
    const a0 = (k * Math.PI) / 8 - 0.18;
    const a1 = (k * Math.PI) / 8 + 0.18;
    pts.push([Math.cos(a0) * r, Math.sin(a0) * r], [Math.cos(a1) * r, Math.sin(a1) * r]);
  }
  return `<path d="M${pts.map((p) => `${f1(p[0])},${f1(p[1])}`).join('L')}Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><circle r="2.6" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
}

const EMBLEMS = {
  // an open book
  commons: `<path d="M-8,-4Q-4,-7 0,-4Q4,-7 8,-4V5Q4,2 0,5Q-4,2 -8,5Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M0,-4V5M-5.5,-2.5L-2.2,-2M-5.5,0L-2.2,0.5M2.2,-2L5.5,-2.5M2.2,0.5L5.5,0" stroke="${INK}" stroke-width="0.8" fill="none"/>`,
  // a speech bubble, and its words
  languages: `<path d="M-8,-6H8V3H-1L-5,7.5L-4,3H-8Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.2"/><path d="M-5,-3H5M-5,0H2" stroke="${INK}" stroke-width="0.9"/>`,
  // the scales
  law: `<path d="M0,-7V6M-5,6.5H5M-7,-4H7" stroke="${INK}" stroke-width="1.3" fill="none"/><path d="M-7,-4L-9.5,1.5H-4.5ZM7,-4L4.5,1.5H9.5Z" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`,
  // a coin
  business: `<circle r="7.5" fill="#d9b25a" stroke="${INK}" stroke-width="1.2"/><circle r="4.8" fill="none" stroke="${INK}" stroke-width="0.8"/><path d="M0,-3V3" stroke="${INK}" stroke-width="1.1"/>`,
  // an arch and its keystone
  construction: `<path d="M-8,6V-1A8,8 0 0 1 8,-1V6H4.2V0.5A4.2,4.2 0 0 0 -4.2,0.5V6Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.1"/><path d="M-2.2,-9H2.2L1.5,-4.6H-1.5Z" fill="${WAX}" stroke="${INK}" stroke-width="0.8"/>`,
  // a gear
  engineering: gear(),
  // a chip and its pins
  tech: `<rect x="-5" y="-5" width="10" height="10" fill="#b8693a" stroke="${INK}" stroke-width="1.2"/><path d="M-3,-5V-8M0,-5V-8M3,-5V-8M-3,5V8M0,5V8M3,5V8M-5,-3H-8M-5,0H-8M-5,3H-8M5,-3H8M5,0H8M5,3H8" stroke="${INK}" stroke-width="0.9"/>`,
  // a green leaf (never a red cross)
  health: `<path d="M0,8C-8,3 -7,-5 0,-8.5C7,-5 8,3 0,8Z" fill="#7fa266" stroke="${INK}" stroke-width="1.1"/><path d="M0,8V-6M0,1L-3,-2M0,4L3,1" stroke="${INK}" stroke-width="0.8" fill="none"/>`,
  // a laurel wreath
  sports: `<path d="M-2,7A8,8 0 0 1 -6,-6M2,7A8,8 0 0 0 6,-6" stroke="${INK}" stroke-width="1.1" fill="none"/>${[-1, 1]
    .map((s) => [[7.2, -3], [7.4, 1], [5.6, 4.6], [3, 7]].map(([x, y]) => `<ellipse cx="${s * x}" cy="${y}" rx="1.4" ry="2.4" transform="rotate(${s * 35} ${s * x} ${y})" fill="#8ca35c" stroke="${INK}" stroke-width="0.6"/>`).join(''))
    .join('')}`,
  // a sheaf of wheat
  farming: `<path d="M0,8V-8M-4,8L0,1L4,8" stroke="${INK}" stroke-width="1" fill="none"/>${[-6.5, -3.5, -0.5]
    .map((y) => `<ellipse cx="-1.8" cy="${y}" rx="1.3" ry="2.4" transform="rotate(-25 -1.8 ${y})" fill="#d1aa52" stroke="${INK}" stroke-width="0.6"/><ellipse cx="1.8" cy="${y}" rx="1.3" ry="2.4" transform="rotate(25 1.8 ${y})" fill="#d1aa52" stroke="${INK}" stroke-width="0.6"/>`)
    .join('')}`,
};


const mapPosition = {
  summit: [488, 55], lake: [442, 154], commons: [488, 260], gate: [495, 372],
  center: [302, 393], residence: [392, 491], row: [605, 491],
  law: [103, 145], health: [273, 166], sports: [268, 273], farming: [98, 257],
  languages: [749, 135], tech: [673, 244], engineering: [857, 244],
  business: [683, 351], construction: [861, 351],
};
const defaults = [...LANDMARKS, ...COURTS.map(c => ({ ...c, name: peakName(c.id), hint: peakPlain(c.id) }))];
const label = {
  summit: 'Crown Trail', commons: 'General studies', center: 'Orientation & bouts', gate: 'Counselor Maren',
  row: 'Student societies', lake: 'Library & café', residence: 'Student housing',
  languages: 'Languages', tech: 'Technology', farming: 'Agriculture', construction: 'Real estate & building',
  sports: 'Sport', law: 'Law', health: 'Health', business: 'Business', engineering: 'Engineering',
};

export function peaksSvg(here, { stations = defaults, buttons = false, home = null } = {}) {
  const color = '#16665b';
  const nodes = stations.map(({ id, name }) => {
    const [x,y] = mapPosition[id];
    const active = id === here;
    const title = id === 'commons' ? 'Great Lawn' : name;
    const ink = active ? WAX : color;
    return `<g transform="translate(${x} ${y})" class="pk-node${active ? ' here' : ''}" data-peak="${id}"
      role="${buttons ? 'button' : 'img'}" tabindex="${buttons && active ? -1 : 0}" aria-label="${esc(title)} · ${label[id]}${active ? ', current stop' : ''}">
      <rect class="wash" x="-81" y="-38" width="162" height="86" rx="10"/>
      <g transform="translate(0 -14)">
      <circle r="17" fill="#faecca" stroke="${ink}" stroke-width="${active ? 4 : 2}"/>
      ${EMBLEMS[id] ?? '<path d="M0 -10L7 0 0 10 -7 0Z" fill="' + ink + '"/>'}
      </g>
      <text y="22" fill="${ink}" font-size="18" font-weight="bold">${esc(title)}</text>
      <text y="40" fill="#5e4330" font-size="15">${label[id]}</text>
      ${home === id ? '<text x="43" y="-10" fill="#763b1f" font-size="15" font-weight="bold">Home</text>' : ''}
    </g>`;
  }).join('');
  const island = 'M33 209 Q10 90 130 88 T365 85 Q495 -75 572 48 T798 71 Q960 80 949 270 T753 422 Q668 438 648 517 Q475 586 335 528 L193 430 Q193 360 109 340 T33 209Z';
  const contours = Array.from({length: 10}, (_,i) =>
    `<path transform="translate(490 245) scale(${1 - i * .045}) translate(-490 -245)" d="${island}" stroke="#907443" stroke-opacity=".25" fill="${i === 0 ? '#ddce98' : 'none'}"/>`).join('');
  const lines = 'M103 145L273 166 268 273 98 257 103 145 M268 273L488 260 673 244 857 244 861 351 683 351 673 244 749 135 857 244 M488 260L495 372 302 393 M495 372L605 491 392 491 M488 260L442 154';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 970 548" class="pk-svg" aria-label="Highstrand campus">
    ${contours}
    <path d="M450 199Q373 193 392 151Q368 121 415 115Q478 99 492 140Q522 171 450 199" fill="#9dcac0" stroke="#4f9080"/>
    <path d="M442 154C564 117 390 151 480 111S386 100 488 55" fill="none" stroke="#806436" stroke-dasharray="5 5" stroke-width="3"/>
    <path d="${lines}" stroke="#b38d52" stroke-width="9" fill="none" stroke-linejoin="round"/>
    <path d="${lines}" stroke="#f9ecc6" stroke-width="6" fill="none" stroke-linejoin="round"/>
    <g transform="translate(62 457)" fill="#855432"><text y="-28" font-size="17">N</text>
      <path d="M0 -20L7 -6 25 0 7 5 0 21 -7 5 -25 0 -7 -6Z"/><path d="M0 -16V14L5 1Z" fill="#ffecbf"/></g>
    ${nodes}</svg>`;
}

// Enter/Space on a stop and an ordinary click share one route. The menu
// returns an ID, never a target position. The caller rechecks both consoles.
export function chooseConsole(here, stations, home) {
  const dlg = document.createElement('dialog');
  dlg.className = 'highstrand-menu transit-map';
  const source = stations.find(s => s.id === here);
  if (!source) return Promise.resolve(null);
  dlg.innerHTML = `<small>Highstrand University · Teleport console</small>
    <h2>Travel from ${esc(source.name)}</h2>
    <div class="transit-sheet">${peaksSvg(here, { stations, buttons: true, home })}</div>
    <p aria-live="polite">Choose a green stop. Your current console is marked in red.</p>
    <button class="highstrand-close">Stay here</button>`;
  document.body.append(dlg);
  return new Promise(resolve => {
    const done = id => {
      dlg.close();
      dlg.remove();
      resolve(id);
    };
    const nodes = [...dlg.querySelectorAll('[data-peak]:not(.here)')];
    for (const node of nodes) {
      const id = node.dataset.peak;
      const hover = () => {
        const s = stations.find(p => p.id === id);
        dlg.querySelector('p').textContent = s.name + '  ·  ' + s.hint;
      };
      node.onfocus = node.onmouseenter = hover;
      node.onclick = () => done(id);
    }
    dlg.onkeydown = e => {
      e.stopPropagation();
      const i = nodes.indexOf(e.target);
      if (i >= 0 && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        done(e.target.dataset.peak);
      } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const delta = ['ArrowLeft','ArrowUp'].includes(e.key) ? -1 : 1;
        nodes[(i + nodes.length + delta) % nodes.length]?.focus();
      }
    };
    dlg.oncancel = e => { e.preventDefault(); done(null); };
    dlg.querySelector('button').onclick = () => done(null);
    dlg.showModal();
    dlg.querySelector('.here')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
}
