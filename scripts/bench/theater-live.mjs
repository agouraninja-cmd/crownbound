// The Great Theater in the REAL game (not its own bench page): on the Commons a show is started, he takes a seat,
// and what is said on the stage is written up under the scene (main.js stepStage); the playbill is read; out of
// the house the strip is gone. Serve a build first, then:
//   npx vite preview --outDir <a build> --port 5281 --strictPort
//   BENCH_PORT=5281 node scripts/bench/theater-live.mjs [out.png]
import puppeteer from 'puppeteer-core';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
const port = process.env.BENCH_PORT || 5281;
// (no &hour=: a held hour holds the theater's clock too, and a show begun by hand would never move on)
const URL = `http://localhost:${port}/?smoke=1&flaxwife=in&clerkwife=in&thatcher=in&village=in&intro=0&lock=0`;
const shot = process.argv[2] || 'scripts/bench/theater-live.png';
let failed = 0;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failed++;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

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
  await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  const g = (fn, arg) => page.evaluate(fn, arg);
  const until = async (test, arg, ms = 60000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      if (await g(test, arg).catch(() => false)) return true;
      await wait(250);
    }
    return false;
  };
  check(await until(() => !!window.__game?.places, null, 120000), 'the game came up');
  await g(() => window.__game.places.enter('commons'));
  check(await until(() => window.__game.places.peak() === 'commons' && !!window.__game.places.away()?.theater?.shows, null, 240000), 'on the Commons, the theater built');
  const strip = () => g(() => {
    const el = document.getElementById('stage-caption');
    return { there: !!el, shown: !!el && !el.classList.contains('hidden'), text: el?.textContent ?? '' };
  });
  check(!(await strip()).shown, 'at the gate nothing of the stage is written up');

  // the playbill by the door
  const bill = await g(() => {
    const A = window.__game.places.away();
    const s = A.spots.find((q) => q.kind === 'playbill');
    if (!s) return null;
    window.__game.player.pos.set(s.x, s.y ?? window.__game.player.pos.y, s.z);
    return { x: s.x, z: s.z };
  });
  check(!!bill, 'the playbill stands by the door');
  check(await until(() => window.__game.places.nearest()?.kind === 'playbill', null, 15000), 'E is offered at the playbill');
  await page.keyboard.press('KeyE');
  await wait(1200);
  const card = await g(() => document.querySelector('.room-card, #room-card, .school-card')?.textContent ?? document.body.innerText.match(/The Playbill[\s\S]{0,400}/)?.[0] ?? '');
  check(/Playbill/.test(card) && /free|Next|On now/i.test(card), `the playbill read: ${card.replace(/\s+/g, ' ').slice(0, 160)}`);
  await page.keyboard.press('Escape');
  await wait(600);

  // a show begun by hand, a seat in the house
  check(await g(() => window.__game.places.away().theater.shows.start('miller')), 'the play begins');
  const seat = await g(() => {
    const A = window.__game.places.away();
    const seats = A.spots.filter((q) => q.kind === 'sit');
    const s = seats[Math.floor(seats.length / 2)];
    if (!s) return null;
    window.__game.player.pos.set(s.x, s.y ?? window.__game.player.pos.y, s.z);
    return { n: seats.length, id: s.id };
  });
  check(!!seat && seat.n > 50, `seats in the house: ${seat?.n}`);
  check(await until(() => window.__game.places.nearest()?.kind === 'sit', null, 15000), 'E is offered at a seat');
  await page.keyboard.press('KeyE');
  check(await until(() => window.__game.places.seatedAt()?.kind === 'sit', null, 15000), 'he sits');
  check(await until(() => window.__game.places.away().theater.shows.mode() === 'show', null, 15000), 'the stage is in a show');
  const said = new Set();
  let shown = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 75000 && said.size < 4) {
    const s = await strip();
    if (s.shown && s.text) {
      shown++;
      said.add(s.text);
    }
    await wait(700);
  }
  check(said.size >= 2, `the stage's words written up as they change (${said.size}): ${[...said].slice(0, 3).join(' / ').slice(0, 220)}`);
  const cap = await g(() => window.__game.places.away().theater.shows.caption());
  check(cap === null || typeof cap.text === 'string', 'the theater says what he can hear');
  await page.screenshot({ path: shot });
  console.log(`shot: ${shot}`);

  // up and out: the strip stays in the theater
  await page.keyboard.down('KeyW');
  await wait(700);
  await page.keyboard.up('KeyW');
  check(await until(() => !window.__game.places.seatedAt(), null, 8000), 'a movement key stands him up');
  await g(() => {
    const A = window.__game.places.away();
    const p = A.arrivals?.gate ?? A.spawn;
    window.__game.player.pos.set(p.x, p.y, p.z);
  });
  check(await until(() => document.getElementById('stage-caption')?.classList.contains('hidden'), null, 15000), 'out at the gate the strip is gone');
  check(await g(() => window.__game.places.away().theater.shows.stop()), 'the show stopped');
  check(errors.length === 0, `no console errors${errors.length ? `: ${errors.slice(0, 3).join(' | ')}` : ''}`);
} finally {
  await browser.close();
}
console.log(failed ? `${failed} FAILED` : 'the theater, live: all good');
process.exit(failed ? 1 : 0);
