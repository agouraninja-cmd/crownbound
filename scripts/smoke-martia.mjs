// MARTIA'S SMOKE RUNNER — the city's scenarios in a real (headless) browser, one at a time. A runner of its own
// (scripts/smoke.mjs and scripts/smoke-ascent.mjs are not Martia's to edit). It holds NO scenario: it loads every
// scripts/smoke-martia/*.mjs, in the order of the files' names (the lead's ruling R7). The LEAD's file.
//
//   node scripts/smoke-martia.mjs --list          every scenario, as `name  (its file)` — no browser
//   node scripts/smoke-martia.mjs smith dining    those scenarios, in the order asked
//   node scripts/smoke-martia.mjs                 all of them: the files by name, each file's in its own order
// The last line is `SMOKE OK (Martia: <names>)` (exit 0) or `SMOKE FAIL (Martia): N problems` and the list (exit 1).
// REFUSED, exit 2, BEFORE any browser or server is started: a name no file gives (the names are listed); a name
// two files give; a file that exports no `scenarios` (or an empty one, or one that will not load); a file that
// imports this runner; a scenario that is no function; a name that could never be asked for (it begins with `-`
// or holds a space); a flag other than --list. Each refusal names the file.
//
// ============================== HOW TO WRITE A SCENARIO (district builders: read this) ==============================
//
// THE SHAPE OF A FILE — scripts/smoke-martia/<district>.mjs, one owner's, importing NOTHING from this runner:
//
//     export const scenarios = {
//       smith: async (t) => {
//         await t.seed(t.save({ rank: 'Knight', coins: 400 }));          // BEFORE the load (see THE SAVE below)
//         await t.load('martia=fixture');
//         t.want(await t.until(() => !!window.__game?.martia), 'the game never published __game.martia');
//         await t.g(() => window.__game.martia.ready.then(() => true));  // the glue alive: nothing before this
//         const got = await t.g(() => { /* set, step by hand, read — all in this ONE evaluate */ return { … }; });
//         t.want(got.price === 120, `the blade costs ${got.price}, not 120`);
//       },
//     };
//
// A file may hold several scenarios; a name is one word and no other file's. scripts/smoke-martia/fixture.mjs is
// the worked example. Only the folder's own *.mjs are loaded: a helper two of your scenarios share lives in your
// own file. A scenario FAILS by t.want(false, …), by throwing, by any console.error on the page or any page error.
//
// WHAT `t` HOLDS (all of it; made anew, with a new page on an EMPTY save, for each scenario):
//   t.page              the puppeteer page itself (page.keyboard.press('KeyE'), page.screenshot({ path }), page.reload())
//   t.g(fn, arg)        page.evaluate: runs fn IN THE PAGE with the one argument, awaits what it returns (JSON only)
//   t.want(ok, what)    the assertion: a false `ok` is written down under the scenario's name; → the ok, as a boolean
//   t.until(test, arg, ms = 30000)   asks the page `test(arg)` every 200 ms until it is truthy → true, or false in time
//   t.wait(ms)          real time let pass (drawn frames, a fade). Never a way to measure anything: see the rules
//   t.load(query = '')  opens the game at ?smoke=1&<query> with the day's own flags (one in the afternoon, the
//                       village's folk indoors, no opening), and waits for the page: 'martia=fixture', 'martia=live', '…&test=1'
//   t.save(over = {})   → a WHOLE save (saveVersion 14) to seed: { rank = 'Peasant', levels (four, they must add up
//                       to that rank: left out, the rank's least), coins = 0, name = 'Wat', owned = [], wielded = 'stick',
//                       …any other field of the save as it is stored: path, arc, met, folk, martia: { <district>: { … } } }
//   t.seed(save, key = 'crownbound_save')   that save is in place when the NEXT page opens, before any of the game's
//                       code runs — once: a later reload keeps what the game itself saved. Await it, then t.load.
//                       (Under &test=1 the game reads the test world's own slot: key 'crownbound_test_save'.)
//   t.prompt()          → the words of the E-prompt once it shows any (two frames drawn first), or '' after 4 s
//   t.toasts()          → every toast since the page opened, joined by ' | ' (window.__seen.toasts)
//   t.captions()        → every caption since the page opened, joined by ' | ' (window.__seen.captions)
//
// THE RULES
//   1. Await `window.__game.martia.ready` before anything of the city is touched: the city comes in its own lazy
//      chunk, and the glue (ctx, the districts) is alive only once that promise settles. It never rejects, so
//      race it against a timer where a missing city must FAIL rather than hang (fixture.mjs does). Hand back
//      `true` from the evaluate, never the promise's own value: that is the glue, t.g returns JSON only, and the
//      browser spends a second and more finding out that the whole scene is none.
//   2. Wherever a NUMBER is checked (a distance, a time, a count, a price after a wait), STEP BY HAND INSIDE ONE
//      evaluate: set him down, then loop `G.player.update(1 / 60, 0, G.colliders)` and `G.martia.update(dt)` as
//      many times as the thing needs, and return what you read — all in the one t.g call. `G.martia.update(dt)`
//      steps the WHOLE city: the glue's timers (`ctx.later`, `ctx.fade` advance nowhere else) and every district's
//      `update`, which calls its own `step`. So NEVER also call `G.martia.<district>.step(dt)` for the same tick
//      (its clock would run twice); step a district alone only for clockwork of its own that waits on no timer. The headless browser here draws ~3 frames a second and a frame longer than 0.5 s loses time, so
//      real seconds prove nothing; between two t.g calls the world runs on by itself.
//   3. Pin the clock wherever the hour or the day matters: `window.__game.martia.setClock(new Date(2026, 5, 3, 21, 0))`
//      inside the evaluate (ctx.clock() then stands still; `setClock(null)` lets it run). Never read the real hour.
//   4. Read toasts and captions from `window.__seen` (t.toasts(), t.captions()): they are kept from the page's first
//      instant, so one that came and went between two looks is still there. Never look for a toast in the DOM.
//   5. QUIET is the default: under ?smoke= the city has no crowd, no call-outs and no event by the clock
//      (ctx.quiet === true), so what you count is yours alone. `&martia=live` is for the ONE scenario that wants the
//      city live; no other may pass it.
//   6. THE SAVE is seeded BEFORE the load, never after: `await t.seed(t.save({ … }))`, then `await t.load(…)`. A
//      save written into a page that is already running is overwritten by that page's next save. To look at what
//      the game then stored: `t.g(() => JSON.parse(localStorage.getItem('crownbound_save')))`. A scenario that
//      seeds nothing begins as a newcomer (a Peasant, no coins), on a page of its own.
//   7. One scenario, one thing; a few seconds of real time; say in each t.want's words what was found
//      (`…: ${JSON.stringify(got)}`), for the line is all the reader of a failed run will see. Leave the page as
//      you found the rules: no console.error, no listener left on window that the next evaluate would trip on.
//
// THE SETTINGS (read from the environment, as scripts/smoke.mjs reads them)
//   SMOKE_BROWSER   the browser's path (else Edge or Chrome where Windows keeps them)
//   SMOKE_PORT      the preview server's port (default 5198 — not smoke.mjs's 5199); give every agent its own
//   SMOKE_WAIT      what a load waits for: networkidle2 (the default) | load
//   SMOKE_OUT       the build's folder, if not ./dist (handed to `vite preview --outDir`)
// It serves the build with `vite preview`, opens ONE browser, and stops both when it ends.
//
// THE RECIPE ON A SHARED BUILD BOX (several agents, a few CPUs) — ONE heavy job at a time (e.g. under flock):
//     npx vite build --outDir /abs/my-dist --emptyOutDir                        # from the repo, about half a minute
//     W=/abs/my-run; mkdir -p $W/scripts/bench; ln -sfn <repo>/node_modules $W/node_modules
//     cd $W && SMOKE_BROWSER=/opt/pw-browsers/chromium SMOKE_WAIT=load SMOKE_PORT=5271 SMOKE_OUT=/abs/my-dist \
//       node <repo>/scripts/smoke-martia.mjs fixture
// (SMOKE_WAIT=load because networkidle2 never settles at three frames a second; the private folder W keeps the
// screenshots — written under ./scripts of where you stand — out of the repo and out of another agent's way.)
// On the owner's own machine: `npx vite build && node scripts/smoke-martia.mjs`.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// (the sky held at one in the afternoon, the village's folk indoors, no opening: smoke.mjs's own DAY)
const DAY = '&hour=13&flaxwife=in&clerkwife=in&farmer=in&village=in&intro=0';

// ---------- the scenarios: every *.mjs of scripts/smoke-martia/ ----------

const ROOT = new URL('../', import.meta.url); // the repo
const FOLDER = new URL('./smoke-martia/', import.meta.url);

// what is wrong with the scenario files themselves: said, and the run refused (exit 2) before any browser
class Refused extends Error {}

// a folder given as a URL, as a file: address or as a plain path → its URL, ending in a slash
const folderUrl = (folder) => {
  const url = folder instanceof URL ? new URL(folder.href) : /^file:/i.test(String(folder)) ? new URL(String(folder)) : pathToFileURL(String(folder));
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url;
};

// does a scenario file import this runner? (Read from its text, comment lines left out, BEFORE it is loaded: a
// file that imports the runner is refused by name rather than left to load it a second time.)
const importsRunner = (fileUrl) => {
  let text = '';
  try {
    text = readFileSync(fileUrl, 'utf8');
  } catch {
    return false; // (unreadable: the load below says so)
  }
  const code = text.split('\n').filter((line) => !line.trim().startsWith('//')).join('\n');
  return /(?:\bfrom|\bimport)\s*\(?\s*['"`][^'"`\n]*smoke-martia\.mjs['"`]/.test(code);
};

// → a Map, in running order: name → { run: async (t) => …, file: 'scripts/smoke-martia/<file>.mjs' }.
// `folder` is the folder of scenario files, given as a URL, a file: address or a path (left out: this runner's
// own scripts/smoke-martia/).
// Throws Refused, the file named, for anything that could not be run as it stands.
export async function loadScenarios(folder = FOLDER) {
  folder = folderUrl(folder);
  const whereOf = (file) => relative(fileURLToPath(ROOT), fileURLToPath(new URL(file, folder))).replaceAll('\\', '/');
  let files;
  try {
    files = readdirSync(folder).filter((f) => f.endsWith('.mjs')).sort(); // (by code unit: the same order on every machine)
  } catch {
    throw new Refused(`the folder ${whereOf('')} could not be read`);
  }
  if (!files.length) throw new Refused(`the folder ${whereOf('')} holds no scenario file (*.mjs)`);
  const table = new Map();
  for (const file of files) {
    const where = whereOf(file);
    // (the rule of the head: a scenario file imports NOTHING from this runner — `t` is all it needs)
    if (importsRunner(new URL(file, folder))) throw new Refused(`${where} imports the runner (scripts/smoke-martia.mjs): a scenario file imports nothing from it — all it needs is the \`t\` it is handed`);
    let given;
    try {
      given = (await import(new URL(file, folder).href)).scenarios;
    } catch (e) {
      throw new Refused(`${where} could not be loaded (${e.message})`);
    }
    const isTable = given !== null && typeof given === 'object' && !Array.isArray(given);
    if (!isTable || !Object.keys(given).length) throw new Refused(`${where} exports no \`scenarios\` (wanted: export const scenarios = { '<name>': async (t) => { … } })`);
    for (const [name, run] of Object.entries(given)) {
      if (typeof run !== 'function') throw new Refused(`${where}: its scenario “${name}” is no function`);
      if (name.startsWith('-') || /\s/.test(name)) throw new Refused(`${where}: its scenario “${name}” could never be asked for by name (one word, not beginning with -)`);
      if (table.has(name)) throw new Refused(`the scenario “${name}” is given twice: by ${table.get(name).file} and by ${where}`);
      table.set(name, { run, file: where });
    }
  }
  return table;
}

// ---------- a whole save to seed (t.save) ----------

// A rank is what the four levels add up to (state.js's rankForTotalLevels over CONFIG.ranks): a save whose rank
// and levels disagree is put right by the game the first time a level is gained, and reads wrong until then.
const RANK_FROM = { Peasant: 4, Squire: 12, Knight: 25, Lord: 45, King: 70 };
const RANK_TO = { Peasant: 11, Squire: 24, Knight: 44, Lord: 69, King: 999 };
const LEAST = { Peasant: [1, 1, 1, 1], Squire: [3, 3, 3, 3], Knight: [7, 6, 6, 6], Lord: [12, 11, 11, 11], King: [18, 18, 17, 17] };
const dayStr = (offset, now = new Date()) => {
  const d = new Date(now);
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// The save a scenario begins from, whole: state.js's defaultState with a played day behind it (no greeting, no
// opening owed), in the manner of scripts/smoke-ascent.mjs's own `seed`. levels: [Athleticism, Intelligence,
// Wisdom, Influence]. Whatever else is given goes in as it is stored (path, arc, met, folk, martia …).
export function wholeSave({ rank = 'Peasant', levels = LEAST[rank], coins = 0, name = 'Wat', owned = [], wielded = 'stick', ...more } = {}) {
  if (!(rank in RANK_FROM)) throw new Error(`no such rank: ${rank}`);
  const total = Array.isArray(levels) && levels.length === 4 ? levels.reduce((a, b) => a + b, 0) : NaN;
  if (!(total >= RANK_FROM[rank] && total <= RANK_TO[rank])) throw new Error(`a ${rank} has four levels adding up to ${RANK_FROM[rank]}–${RANK_TO[rank]}: ${JSON.stringify(levels)} given`);
  const iso = new Date().toISOString();
  const [ath, int, wis, inf] = levels.map((level) => ({ level, xp: 0 }));
  return {
    saveVersion: 14,
    createdAt: iso,
    lastPlayedAt: iso,
    lastQuestDate: dayStr(-1),
    rank,
    stats: { ath, int, wis, inf },
    coins,
    treasury: { name: '', current: 0, goal: 10000, pledge: 0, log: [], rolls: [], conquered: [] },
    streak: { current: 1, best: 3 },
    quests: {
      daily: { date: dayStr(0), deeds: [] },
      weekly: { text: '', completed: false, weekStart: '2020-01-06' },
      monthly: { text: '', completed: false, monthStart: '2020-01-01' },
      epic: { text: '', progressPct: 0 },
    },
    history: [{ date: dayStr(-1), questText: 'Lifted', statTrained: 'ath', type: 'daily' }],
    chronicle: [],
    daysPlayed: 30,
    stamina: { current: 480, date: dayStr(0) },
    counters: { date: dayStr(0), dummyHits: 0, ratsKilled: 0 },
    sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
    shop: { owned },
    chest: { wielded, loaves: 0 },
    farm: { stage: 0, done: [], workedOn: null, part: {} },
    coronationAt: null,
    thatch: { begun: dayStr(-30) },
    name,
    ...more,
  };
}

// ---------- the runner ----------

async function main(argv) {
  let table;
  try {
    table = await loadScenarios();
  } catch (e) {
    if (!(e instanceof Refused)) throw e;
    console.error(`Martia’s smoke scenarios are refused: ${e.message}.`);
    return 2;
  }
  const known = [...table.keys()];
  const flags = argv.filter((a) => a.startsWith('--'));
  const odd = flags.filter((a) => a !== '--list');
  if (odd.length) {
    console.error(`No such flag: ${odd.join(', ')}. (--list names the scenarios; a scenario is asked for by its name.)`);
    return 2;
  }
  if (flags.includes('--list')) {
    for (const [name, { file }] of table) console.log(`${name}  (${file})`);
    return 0;
  }
  const asked = argv.filter((a) => !a.startsWith('--'));
  const unknown = asked.filter((name) => !table.has(name));
  if (unknown.length) {
    console.error(`No such scenario: ${unknown.join(', ')}. Martia’s scenarios are: ${known.join(', ')}.`);
    return 2;
  }
  const names = asked.length ? asked : known;

  const BROWSERS = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];
  const executablePath = process.env.SMOKE_BROWSER || BROWSERS.find(existsSync);
  if (!executablePath) {
    console.error('No Edge/Chrome found for the smoke test (set SMOKE_BROWSER)');
    return 2;
  }
  const { default: puppeteer } = await import('puppeteer-core');
  const PORT = Number(process.env.SMOKE_PORT) || 5198;
  const WAIT = process.env.SMOKE_WAIT || 'networkidle2';
  const WINDOWS = process.platform === 'win32';
  const OUT = process.env.SMOKE_OUT ? ['--outDir', process.env.SMOKE_OUT] : [];
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...OUT], { shell: true, stdio: 'ignore', detached: !WINDOWS });
  const killServer = () => {
    if (WINDOWS) return spawn('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    try {
      process.kill(-server.pid, 'SIGTERM');
    } catch {
      // already gone
    }
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const errors = [];
  let browser = null;
  try {
    let up = false;
    for (let i = 0; i < 60 && !up; i++) {
      try {
        up = (await fetch(`http://localhost:${PORT}/`)).ok;
      } catch {
        // not yet
      }
      if (!up) await wait(350);
    }
    if (!up) throw new Error('vite preview never came up');
    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1280,800'],
      defaultViewport: { width: 1280, height: 800 },
    });
    for (const name of names) {
      // a page of its own, on a blank save, for each scenario
      const context = await browser.createBrowserContext();
      const page = await context.newPage();
      const before = errors.length;
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`${name}: console: ${msg.text()}`);
      });
      page.on('pageerror', (err) => errors.push(`${name}: pageerror: ${err.message}`));
      // what came and went on the screen, kept from the page's first instant (smoke.mjs's window.__seen)
      await page.evaluateOnNewDocument(() => {
        const seen = (window.__seen = { toasts: [], captions: [] });
        new MutationObserver((ms) => {
          for (const m of ms) {
            const el = m.target;
            if (el.id === 'toasts') for (const n of m.addedNodes) seen.toasts.push(n.textContent);
            else if (el.id === 'caption' && el.textContent) seen.captions.push(el.textContent);
          }
        }).observe(document, { subtree: true, childList: true });
        localStorage.setItem('crownbound_ai', 'off'); // (no page of the suite reaches the AI)
        // The packaged game asks on every new page, including save reloads.
        sessionStorage.setItem('crownbound:action', 'guest');
        localStorage.setItem('crownbound_voices', 'off');
      });
      const g = (fn, arg) => page.evaluate(fn, arg);
      let seeds = 0;
      const t = {
        page,
        g,
        wait,
        want(ok, what) {
          if (!ok) errors.push(`${name}: ${what}`);
          return !!ok;
        },
        async until(test, arg, ms = 30000) {
          const t0 = Date.now();
          while (Date.now() - t0 < ms) {
            if (await g(test, arg)) return true;
            await wait(200);
          }
          return false;
        },
        // ?smoke=1 and the day's own flags, then whatever the scenario adds ('martia=fixture', 'martia=live&test=1' …)
        load: (query = '') => page.goto(`http://localhost:${PORT}/?smoke=1${query ? `&${query}` : ''}${DAY}`, { waitUntil: WAIT, timeout: 120000 }),
        save: wholeSave,
        // The save is put in place by the NEW page, before any of the game's own code runs (smoke-ascent.mjs's
        // way: nothing a page being left may still save can undo it) — and by the first page only: the mark is
        // kept in the tab's own sessionStorage, so a reload keeps what the game itself has saved since.
        async seed(save, key = 'crownbound_save') {
          await page.evaluateOnNewDocument(
            (mark, slot, text) => {
              if (sessionStorage.getItem(mark)) return;
              sessionStorage.setItem(mark, '1');
              localStorage.setItem(slot, text);
            },
            `smoke-seeded-${++seeds}`,
            key,
            JSON.stringify(save),
          );
        },
        // what the E-prompt says once it says anything (two frames drawn first: a hidden prompt keeps its last words)
        async prompt() {
          await g(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
          for (let i = 0; i < 20; i++) {
            const said = await g(() => {
              const el = document.getElementById('interact-prompt');
              return el.classList.contains('hidden') ? '' : el.textContent;
            });
            if (said) return said;
            await wait(200);
          }
          return '';
        },
        toasts: () => g(() => (window.__seen?.toasts ?? []).join(' | ')),
        captions: () => g(() => (window.__seen?.captions ?? []).join(' | ')),
      };
      try {
        await table.get(name).run(t);
      } catch (e) {
        errors.push(`${name}: the scenario itself failed: ${e.message}`);
      }
      console.log(`${errors.length === before ? 'ok  ' : 'FAIL'}  ${name}`);
      await context.close();
    }
  } catch (e) {
    errors.push(`the runner: ${e.message}`);
  } finally {
    await browser?.close().catch(() => {});
    killServer();
  }
  if (errors.length) {
    console.error(`SMOKE FAIL (Martia): ${errors.length} problem${errors.length === 1 ? '' : 's'}\n  · ${errors.join('\n  · ')}`);
    return 1;
  }
  console.log(`SMOKE OK (Martia: ${names.join(', ')})`); // (smoke.mjs's own two words: one thing to look for in every run)
  return 0;
}

// run only when this file is the one asked for (a bench may import loadScenarios and wholeSave). NOT awaited at
// the top of the module: a module that waits there never finishes loading for whatever imports it in turn (a
// scenario file that imported the runner hung the whole run, with node's exit 13 and no word of why).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2)).then((code) => process.exit(code));
