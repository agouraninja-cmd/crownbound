import { CONFIG } from '../state/config.js';
import { realmSvg, ROAD_EAST, ROAD_NORTH } from './map.js';
import { sfx } from './audio.js';

// A journey between the places he can be: Brackenley, Martia and
// Highstrand University (main.js moves him from one scene to the next). It is
// told on the Map of the Kingdom itself — the sheet laid out over the screen,
// a red mark travelling the road, the country named as it is passed — for as
// long as the road takes (CONFIG.travel.seconds): a horse is the fastest way.
//
//   journey(from, to, how) → Promise   resolved as he arrives (the fade is main.js's)
//   routeFor(from, to)                  the stages of the road between two places
//   secondsFor(from, to, how)

// each stage of the road: its line on the map, and what is passed on it
// (the stages' keys are the places' ids, joined: 'martia' was 'hollin' until 2026-12-07 — CONFIG.travel.seconds has the same keys)
const CITY = CONFIG.realm.city;
const STAGES = {
  'village-martia': {
    line: ROAD_EAST,
    words: {
      walk: ['You take the east road out of the clearing, under the oaks of the Brackenwood.', 'The trees thin. Fields, a mill, carts going the same way.', `${CITY}: gray stone walls, towers over the rooftops, and the noise of the Strip.`],
      ride: ['You ride out along the east road through the Brackenwood.', 'Fields and a mill go by at a canter.', `${CITY}: its gray walls, and its crowded streets.`],
    },
  },
  'martia-campus': {
    line: ROAD_NORTH,
    words: {
      walk: ['Out past the signpost, onto the road north.', 'Lake Laney opens up on your right, wide and blue. You keep to its west shore.', 'Fellgate’s smoke rises to the west; the miners nod as you pass.', 'The road climbs. Bare fells, wind, sheep, and the switchbacks.', 'Your legs burn on the last climb. Then: sandstone walls against the sky.', 'The gate of Highstrand University.'],
      ride: [`North out of ${CITY}, the horse eager on the open road.`, 'Along the west shore of Lake Laney, the water flashing beside you.', 'Up into the Grimfells by the switchbacks.', 'Sandstone towers on the summit: Highstrand University.'],
    },
  },
};

const key = (a, b) => `${a}-${b}`;
function stage(a, b) {
  const s = STAGES[key(a, b)] ?? STAGES[key(b, a)];
  if (!s) return null;
  const forward = !!STAGES[key(a, b)];
  return { line: forward ? s.line : [...s.line].reverse(), words: s.words, id: forward ? key(a, b) : key(b, a), back: !forward };
}

// the roads join at Martia: home to the university passes through it
export function routeFor(from, to) {
  if (from === to) return [];
  if (stage(from, to)) return [stage(from, to)];
  return [stage(from, 'martia'), stage('martia', to)];
}

export function secondsFor(from, to, how) {
  return routeFor(from, to).reduce((t, s) => t + CONFIG.travel.seconds[s.id][how], 0);
}

let root = null;

export function journey(from, to, how) {
  const route = routeFor(from, to);
  if (!route.length) return Promise.resolve();
  root ??= document.createElement('div');
  root.id = 'journey';
  document.body.appendChild(root);
  root.innerHTML = `
    <div class="jn-card">
      <div class="jn-map">${realmSvg()}</div>
      <p class="jn-words" aria-live="polite"></p>
      <p class="jn-how">${how === 'ride' ? 'Riding' : 'On foot'} — ${routeFor(from, to).length > 1 ? `by way of ${CITY}` : 'the road'}</p>
    </div>`;
  const svg = root.querySelector('svg');
  const words = root.querySelector('.jn-words');
  // the whole road, as one line on the sheet, and the mark that travels it
  const pts = route.flatMap((s, i) => (i ? s.line.slice(1) : s.line));
  const ns = 'http://www.w3.org/2000/svg';
  const path = document.createElementNS(ns, 'polyline');
  path.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
  path.setAttribute('class', 'jn-road');
  svg.appendChild(path);
  const mark = document.createElementNS(ns, 'g');
  mark.innerHTML = `<circle r="7" class="jn-mark"/><circle r="12" class="jn-halo"/>`;
  svg.appendChild(mark);
  // close in on the road: the sheet's view framed round it
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 70;
  const vx = Math.min(...xs) - pad;
  const vy = Math.min(...ys) - pad;
  const vw = Math.max(...xs) - Math.min(...xs) + pad * 2;
  const vh = Math.max(...ys) - Math.min(...ys) + pad * 2;
  const w = Math.max(vw, vh * 1.4);
  const h = w / 1.4;
  svg.setAttribute('viewBox', `${vx - (w - vw) / 2} ${vy - (h - vh) / 2} ${w} ${h}`);

  // lengths along the road, to move the mark at an even pace
  const seg = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(l);
    total += l;
  }
  const at = (k) => {
    let d = k * total;
    for (let i = 0; i < seg.length; i++) {
      if (d <= seg[i]) {
        const t = d / seg[i];
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
      }
      d -= seg[i];
    }
    return pts.at(-1);
  };
  // the words of each stage, spread over its share of the time
  const seconds = secondsFor(from, to, how);
  const lines = [];
  let t0 = 0;
  for (const s of route) {
    const span = CONFIG.travel.seconds[s.id][how];
    const list = s.back ? [...s.words[how]].reverse().map((w, i, all) => (i === all.length - 1 ? backWord(s.id, w) : w)) : s.words[how];
    list.forEach((w, i) => lines.push({ at: t0 + (span * i) / list.length, w }));
    t0 += span;
  }
  sfx.page();
  return new Promise((resolve) => {
    const start = performance.now();
    let shown = -1;
    let hoof = 0;
    const step = () => {
      const t = (performance.now() - start) / 1000;
      const k = Math.min(1, t / seconds);
      const [x, y] = at(k);
      mark.setAttribute('transform', `translate(${x} ${y})`);
      const idx = lines.reduce((n, l, i) => (l.at <= t ? i : n), 0);
      if (idx !== shown) {
        shown = idx;
        words.textContent = lines[idx].w;
        words.classList.remove('jn-in');
        void words.offsetWidth;
        words.classList.add('jn-in');
      }
      // the road underfoot: a step's sound now and then (quicker on horseback)
      if (t > hoof) {
        hoof = t + (how === 'ride' ? 0.32 : 0.55);
        sfx.step(how === 'ride' ? 0.9 : 0.5);
      }
      if (k < 1) requestAnimationFrame(step);
      else
        setTimeout(() => {
          root.remove();
          resolve();
        }, 600);
    };
    requestAnimationFrame(step);
  });
}

// going home the other way, the last line of a stage is where it ends
function backWord(id, w) {
  if (id === 'village-martia') return 'Home again: the clearing, the green, the smoke of Brackenley’s hearths.';
  if (id === 'martia-campus') return `Down out of the fells, and into ${CITY}.`;
  return w;
}
