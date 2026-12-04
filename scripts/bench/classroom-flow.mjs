// The classroom's ways in and out, in the GAME (RUNTIME §2.1, §2.5): what
// classroom.mjs does not walk — the edges of a class's state.
//   · M in class opens nothing (a panel over the lesson would leave the speech
//     box's keys alive under it, and its Esc would walk him out of the lesson)
//   · the final test put to him ("Ready?"): he is held in his chair already —
//     W does not stand him up — and "Not yet" lets him go again
//   · "Sit me down" for a test asked standing: a movement key that takes the
//     walk back ends it at once (no seat), and the class goes on
//   · Esc on that walk leaves the class at once, and opens no settings
//   · every question answered, then Esc on the last answer's words: the test
//     is recorded as taken (passed), once — not as one walked out of
// The fixture class (scripts/fixtures/lessons/sample101.js) in the Lantern
// Room, as classroom.mjs has it; no voice, no microphone, no AI.
//
//   npx vite --config scripts/bench/classroom.vite.config.mjs --port 5233 --strictPort
//   BENCH_PORT=5233 node scripts/bench/classroom-flow.mjs
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { EXAM } from '../fixtures/lessons/sample101.js';
import { ROOM } from '../fixtures/lessons/index.js';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5233;
const URL = `http://localhost:${port}/?smoke=1&hour=13&flaxwife=in&clerkwife=in&thatcher=in&village=in&intro=0&lock=0`;

let failures = 0;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failures++;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const RIGHT = new Map(EXAM.map((q) => [q.ask, q.replies[q.right]]));

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1280,800'],
  defaultViewport: { width: 1280, height: 800 },
});
const errors = [];
try {
  const page = await browser.newPage();
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('crownbound_ai', 'off');
    for (const k of ['SpeechRecognition', 'webkitSpeechRecognition']) {
      try {
        Object.defineProperty(window, k, { value: undefined, configurable: true });
      } catch {
        // (not there)
      }
    }
    if (window.speechSynthesis) window.speechSynthesis.getVoices = () => [];
  });
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  const g = (fn, arg) => page.evaluate(fn, arg);
  const until = async (test, arg, ms = 60000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await g(test, arg).catch(() => false)) return true;
      await wait(200);
    }
    return false;
  };
  await until(() => !!window.__game?.school, null, 120000);
  await wait(4000);
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  check(await until(() => !!window.__game?.school, null, 120000), 'the game came up');
  await g(async (room) => {
    const cat = await import('/src/school/catalogue.js');
    cat.CLASSES.push({ id: 'sample101', code: 'SPAN 101', title: 'Spanish for the Bench', level: 'basic', room: 'tambunan', needs: [], learn: [], campus: cat.ROOMS.tambunan.campus, blurb: 'A fixture.', world: '', lessons: 4 });
    Object.assign(cat.ROOMS.tambunan, { lang: room.lang, stations: room.stations });
  }, ROOM);
  await g(() => window.__game.school.goAtOnce('campus'));
  check(await until(() => window.__game.places.place() === 'campus' && !!window.__game.places.away()?.classrooms?.tambunan, null, 180000), 'at Highstrand, the classroom built');
  await wait(1500);
  // every lesson heard: the menu offers the test
  await g(() => {
    const s = window.__game.getState();
    s.school ??= { enrolled: '2026-12-03', major: null, track: null };
    s.school.done ??= {};
    for (let i = 1; i <= 4; i++) s.school.done[`sample101-${i}`] = '2026-12-03';
    delete s.school.resume;
  });

  const shown = () => g(() => window.__game.folk.talkShown());
  const inClass = () => g(() => window.__game.school.inClass());
  const body = () => g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, mode: window.__game.player.mode }));
  // the next line that matches, pressing Enter on plain lines and answering menus by `pick` (→ index | 'stop')
  const drive = async (pick, ms = 90000) => {
    const t0 = Date.now();
    let last = null;
    while (Date.now() - t0 < ms) {
      if (!(await inClass())) return 'over';
      const s = await shown();
      if (!s || !s.written) {
        await wait(200);
        continue;
      }
      const k = pick(s);
      if (k === 'stop') return s;
      if (s.text === last && k === 'enter') {
        await wait(200);
        continue;
      }
      if (typeof k === 'number') await page.keyboard.press(String(k + 1));
      else if (k === 'enter' && !s.until) await page.keyboard.press('Enter');
      else if (k === 'wait') {
        await wait(250);
        continue;
      }
      last = s.text;
      await wait(500);
    }
    return 'max';
  };
  // on through the menus toward `goal` (a line): SPAN 101, its test, "Take it anyway"; a menu not foreseen stops it
  const toward = (goal) => (s) => {
    if (goal(s)) return 'stop';
    const r = s.replies ?? [];
    if (!r.length) return 'enter';
    const at = (re) => r.findIndex((x) => re.test(x));
    for (const re of [/^SPAN 101/, /^Take the final test|^Test passed/, /^Take it anyway/]) if (at(re) >= 0) return at(re);
    console.log(`  (a menu not foreseen: “${s.text}” — ${r.join(' | ')})`);
    return 'stop';
  };
  const leave = async () => {
    await page.keyboard.press('Escape');
    return until(() => !window.__game.school.inClass(), null, 8000);
  };
  const seat = await g(() => window.__game.places.away().classrooms.tambunan.seats[1]);
  const sitDown = async () => {
    await g((s) => {
      window.__game.player.leaveDesk?.();
      window.__game.player.respawn(s.x - 0.4, s.z, s.y + 0.3);
    }, seat);
    await wait(900);
    await page.keyboard.press('KeyE');
    return until(() => window.__game.school.inClass(), null, 20000);
  };
  const panelOpen = () => g(() => !document.getElementById('panel-overlay').classList.contains('hidden'));

  // ---------- 1. M in class ----------
  check(await sitDown(), 'seated, the class began');
  await drive((s) => (s.replies?.some((x) => /^SPAN 101/.test(x)) ? 'stop' : 'enter'));
  await page.keyboard.press('KeyM');
  await wait(800);
  check(!(await panelOpen()), 'M opens no map over the lesson');
  check(await inClass(), 'and the class goes on');

  // ---------- 2. "Ready?": held in his chair already ----------
  const ready = await drive(toward((s) => s.replies?.includes('Begin the test')));
  check(ready?.replies?.includes('Begin the test'), `the test put to him (${ready?.text?.slice(0, 40)})`);
  check(await g(() => !window.__game.school.classRoaming()), 'at "Ready?" the keys are the class’s');
  const b0 = await body();
  await page.keyboard.down('KeyW');
  await wait(1200);
  await page.keyboard.up('KeyW');
  const b1 = await body();
  check(b0.mode === 'desk' && b1.mode === 'desk' && Math.hypot(b1.x - b0.x, b1.z - b0.z) < 0.05, `W does not stand him up at "Ready?" (${b0.mode} → ${b1.mode})`);
  await page.keyboard.press('2'); // Not yet
  check(await until(() => window.__game.school.classRoaming(), null, 10000), '"Not yet": the keys his again');
  check(await until(() => !window.__game.school.testing(), null, 5000), 'and no test under way');

  // ---------- 3. asked standing: "Sit me down", the walk taken back ----------
  check(await leave(), 'Esc: out of the class');
  await wait(1200);
  check(await sitDown(), 'seated again, the class began');
  const lessons = await drive(toward((s) => s.replies?.[0] === 'Take the final test'));
  check(lessons?.replies?.[0] === 'Take the final test', 'at the class’s lessons, the test first');
  await page.keyboard.down('KeyS');
  await wait(1500);
  await page.keyboard.up('KeyS');
  check((await body()).mode === 'normal', 'stood up');
  // stood well away from every desk, so the walk back lasts long enough to be taken back (beside his own desk he
  // is sat down again before a key can be pressed: the game is right, and this bench raced it)
  const apart = await g((room) => {
    const G = window.__game;
    const c = G.places.away().classrooms[room];
    const p = G.player.pos;
    let best = null;
    for (let x = c.box.minX + 0.8; x <= c.box.maxX - 0.8; x += 0.4) {
      for (let z = c.box.minZ + 0.8; z <= c.box.maxZ - 0.8; z += 0.4) {
        if (G.places.away().colliders.some((k) => (k.r !== undefined ? Math.hypot(k.x - x, k.z - z) < k.r + 0.5 : k.minX !== undefined && x > k.minX - 0.5 && x < k.maxX + 0.5 && z > k.minZ - 0.5 && z < k.maxZ + 0.5 && (k.y0 === undefined || (k.y0 < p.y + 1.6 && k.y1 > p.y + 0.1))))) continue;
        const d = Math.min(...c.seats.map((q) => Math.hypot(q.x - x, q.z - z)));
        if (!best || d > best.d) best = { x, z, d };
      }
    }
    if (best) p.set(best.x, p.y, best.z);
    return best?.d ?? 0;
  }, 'tambunan');
  check(apart > 2, `stood ${apart.toFixed(1)} from the nearest desk`);
  await page.keyboard.press('1'); // Take the final test
  const take = await drive(toward((s) => /^Take a seat first/.test(s.text)));
  check(/^Take a seat first/.test(take?.text ?? ''), 'asked to take a seat first');
  await page.keyboard.press('1'); // Sit me down
  check(await until(() => /^This way/.test(window.__game.folk.talkShown()?.text ?? ''), null, 8000), 'walked to a desk, a line in hand');
  await page.keyboard.down('KeyA');
  await wait(500);
  await page.keyboard.up('KeyA');
  const t0 = Date.now();
  check(await until(() => /^Sit down at any desk/.test(window.__game.folk.talkShown()?.text ?? ''), null, 6000), `the walk taken back: the class goes on at once (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  check(await g(() => !window.__game.school.testing() && window.__game.school.inClass() && window.__game.player.mode !== 'desk'), 'no test, still in class, not sat down');

  // ---------- 4. Esc on that walk ----------
  const take2 = await drive(toward((s) => /^Take a seat first/.test(s.text)));
  check(/^Take a seat first/.test(take2?.text ?? ''), 'asked again to take a seat');
  await page.keyboard.press('1');
  check(await until(() => /^This way/.test(window.__game.folk.talkShown()?.text ?? ''), null, 8000), 'walked to a desk again');
  await page.keyboard.press('Escape');
  check(await until(() => !window.__game.school.inClass(), null, 3000), 'Esc on the walk: out of the class at once');
  await wait(400);
  check(!(await panelOpen()), 'and the same Esc opened no settings');

  // ---------- 5. every question answered, then Esc ----------
  await wait(1500);
  check(await sitDown(), 'seated again, the class began');
  const ready2 = await drive(toward((s) => s.replies?.includes('Begin the test')));
  check(ready2?.replies?.includes('Begin the test'), 'the test put to him again');
  await page.keyboard.press('1'); // Begin the test
  let asked = 0;
  const last = await drive((s) => {
    if (RIGHT.has(s.text)) {
      asked++;
      return s.replies.indexOf(RIGHT.get(s.text));
    }
    if (asked === 8 && /^Right\./.test(s.text)) return 'stop';
    return 'enter';
  }, 240000);
  check(asked === 8 && /^Right\./.test(last?.text ?? ''), `eight answered, on the last one's words (${asked})`);
  await page.keyboard.press('Escape');
  check(await until(() => !window.__game.school.inClass(), null, 5000), 'Esc left the class');
  const t = await g(() => window.__game.getState().school?.tests?.sample101);
  check(t?.passed && t.tries === 1 && t.best === 8, `recorded as taken and passed, once: ${JSON.stringify(t)}`);
  check(await g(() => !window.__game.school.testing() && window.__game.player.isEnabled()), 'nothing left pinned: no test, his keys');
} finally {
  const real = errors.filter((e) => !/favicon|Failed to load resource/.test(e));
  check(real.length === 0, `no console errors${real.length ? `: ${real.slice(0, 5).join(' | ')}` : ''}`);
  await browser.close();
}
console.log(failures ? `${failures} FAILED` : 'the classroom’s ways in and out: all good');
process.exit(failures ? 1 : 0);
