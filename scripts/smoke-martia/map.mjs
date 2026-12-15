// MARTIA'S SMOKE SCENARIO `map-city` — the Map's plan of the city (src/ui/map.js, its fifth view), in the running
// game (the MAP builder's file, 2026-12-15). The runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder;
// its head comment is the HOW-TO. This file imports nothing from it; it imports the districts' own words (pure data:
// the smith's names, the dining houses) so that what it looks for is what the game says.
//
//   map-city   the city built (the respawn at the Foregate, as city.mjs begins), he stands on the Strip within the
//              walls; M opens the Map: the city's view is the one chosen, titled with the city's name, every named
//              place of the plan on it (the plan, src/ui/mapCity.js, fetched on its first drawing), "you" on it;
//              three places hovered (the smithy, the Merry Ladle, the racecourse) read their whole notes off the
//              caption; no two names lie on one another (the browser's own boxes); a picture at 1280×720; then the
//              window made a phone's,
//              390×844, a place CLICKED there (a tap is a click: the note is set on 'click' as on hover), and a
//              picture of the plan at that size. Pictures: $MAP_SHOTS/map-city-1280.png, map-city-1280-plan.png,
//              map-city-390.png, map-city-390-plan.png (default scripts/bench, under the folder the runner is
//              started from).
// Quiet (no &martia=live); the hour does not matter to a map. Nothing is stepped: nothing here is a number of time.

import { mkdirSync } from 'node:fs';
import { DATA as SMITH } from '../../src/martia/data/smith.js';
import { HOUSES } from '../../src/martia/data/dining.js';

const SHOTS = process.env.MAP_SHOTS || 'scripts/bench';
const say = (s) => JSON.stringify(s);

// the map's state, read in the page
function mapState() {
  const G = window.__game;
  const body = document.getElementById('map-body');
  const svg = body?.querySelector('svg.m-city');
  const you = svg?.querySelector('.m-you');
  // the names' own boxes, in the page's pixels, and the worst overlap of any two (the smaller of the two spans)
  const boxes = [...(svg?.querySelectorAll('text') ?? [])].filter((t) => t.textContent !== 'N').map((t) => {
    const r = t.getBoundingClientRect();
    return { text: t.textContent, x0: r.left, x1: r.right, y0: r.top, y1: r.bottom };
  });
  let worst = { by: 0 };
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [p, q] = [boxes[i], boxes[j]];
    const by = Math.min(Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));
    if (by > worst.by) worst = { by: Math.round(by * 10) / 10, a: p.text, b: q.text };
  }
  const plan = svg?.getBoundingClientRect();
  return {
    opened: !document.getElementById('map-panel').classList.contains('hidden'),
    which: G.openPanelId(),
    view: body?.querySelector('.map-views button.on')?.dataset.view ?? null,
    title: body?.querySelector('.map-side h2')?.textContent ?? '',
    city: G.CONFIG.realm.city,
    sites: [...(svg?.querySelectorAll('.m-site[data-place^="city-"]') ?? [])].map((g) => g.dataset.place),
    names: boxes.length,
    you: you ? { x: Number(you.dataset.px), y: Number(you.dataset.py) } : null,
    worst,
    width: plan ? Math.round(plan.width) : 0,
    caption: document.getElementById('map-caption')?.textContent ?? '',
  };
}

export const scenarios = {
  'map-city': async (t) => {
    mkdirSync(SHOTS, { recursive: true });
    await t.page.setViewport({ width: 1280, height: 720 });
    await t.seed(t.save({}));
    await t.load('');
    if (!t.want(await t.until(() => !!window.__game?.martia && !!window.__game?.realm), 'the game never published __game')) return;
    await t.g(() => {
      const G = window.__game;
      const sp = G.realm.FOREGATE.spawn;
      G.player.respawn(sp.x, sp.z);
      G.player.setEnabled(true);
      return true;
    });
    const ready = await t.g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 90000))]));
    if (!t.want(ready, 'the city was never built (__game.martia.ready did not settle in 90 s)')) return;

    // on the Strip, a little south of the smithy's door, within the walls
    const stood = await t.g(() => {
      const G = window.__game;
      const w = G.realm.toWorld(0, -96);
      G.player.respawn(w.x, w.z);
      G.player.setEnabled(true);
      return { at: G.realm.regionAt(w.x, w.z) };
    });
    t.want(stood.at === 'martia', `he stands in Martia: ${say(stood)}`);

    await t.page.keyboard.press('KeyM');
    const open = await t.until(() => !document.getElementById('map-panel')?.classList.contains('hidden'), null, 5000);
    if (!t.want(open, 'M did not open the Map')) return;
    t.want(await t.until(() => !!document.querySelector('#map-body svg.m-city'), null, 10000), 'the city’s plan was never drawn (src/ui/mapCity.js not fetched?)');
    const m1 = await t.g(mapState);
    t.want(m1.which === 'map', `the Map is the panel open: ${say(m1.which)}`);
    t.want(m1.view === 'city', `within the walls the Map opens on the city's view: ${say(m1.view)}`);
    t.want(m1.title === m1.city, `the plan is titled with the city's name: ${say(m1.title)}`);
    t.want(m1.sites.length === 16 && new Set(m1.sites).size === 16, `every named place of the plan once: ${say(m1.sites)}`);
    t.want(!!m1.you && m1.you.x > 10 && m1.you.x < 390, `"you" is on the city's plan: ${say(m1.you)}`);
    t.want(m1.worst.by <= 3, `no two names lie on one another (by more than 3 px): ${say(m1.worst)}`);

    // three places read their whole notes (the districts' data comes on the first drawing)
    // (a roof is hovered where it is drawn; the racecourse by its name, its turf's middle lying near other names)
    const hoverRead = async (id, what = '.m-site') => {
      await t.page.hover(`${what}[data-place="city-${id}"]`);
      await t.until(() => {
        const c = document.getElementById('map-caption')?.textContent ?? '';
        return c.includes(' — ') && c.length > 30;
      }, null, 8000);
      return t.g(() => document.getElementById('map-caption').textContent);
    };
    const smithy = await hoverRead('smithy');
    t.want(smithy.startsWith('The Smithy — ') && smithy.includes(SMITH.names.smith) && smithy.includes(SMITH.names.apprentice), `the smithy's note names its smith and apprentice: ${say(smithy)}`);
    const ladle = await hoverRead('r1');
    t.want(ladle.startsWith(`${HOUSES.r1.name} — `) && /lively/.test(ladle), `the Merry Ladle's note: ${say(ladle)}`);
    const course = await hoverRead('racecourse', 'text');
    t.want(course.startsWith('The Racecourse — ') && /coins/.test(course), `the racecourse's note: ${say(course)}`);
    for (const note of [smithy, ladle, course]) t.want(note.length <= 118, `a note of ${note.length} letters: ${say(note)}`);

    await t.page.mouse.move(5, 5);
    await t.wait(300);
    await t.page.screenshot({ path: `${SHOTS}/map-city-1280.png` });
    const side = await t.page.$('#map-body .map-side');
    if (side) await side.screenshot({ path: `${SHOTS}/map-city-1280-plan.png` });

    // a phone's window: the same plan, a place clicked (a tap's click) reads its note
    await t.page.setViewport({ width: 390, height: 844 });
    await t.wait(500);
    const m2 = await t.g(mapState);
    t.want(m2.view === 'city' && m2.width >= 240, `at 390 wide the city's plan is still drawn, ${m2.width}px across: ${say({ view: m2.view, width: m2.width })}`);
    t.want(m2.worst.by <= 3, `no two names lie on one another at 390 wide: ${say(m2.worst)}`);
    await t.page.click('.m-site[data-place="city-gateSquare"]');
    const gate = await t.g(() => document.getElementById('map-caption').textContent);
    t.want(gate.startsWith('Gate Square — ') && /Quest Board/.test(gate), `a click on Gate Square reads its note: ${say(gate)}`);
    await t.page.screenshot({ path: `${SHOTS}/map-city-390.png` });
    const side2 = await t.page.$('#map-body .map-side');
    if (side2) await side2.screenshot({ path: `${SHOTS}/map-city-390-plan.png` });

    await t.page.keyboard.press('Escape');
    await t.page.setViewport({ width: 1280, height: 720 });
  },
};
