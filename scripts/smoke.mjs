// Headless render check: builds are not proof a WebGL app runs.
// Serves the built dist, loads it in headless Edge/Chrome, fails on console errors,
// and saves scripts/smoke.png for eyeballing the scene.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { ASCENT_SCENARIOS, runAscent } from './smoke-ascent.mjs';
// the game's own names and words, where a check reads what the player is told (both load in plain node)
import { CONFIG, MASTER_ORDER, masterWho } from '../src/state/config.js';
import { inWords } from '../src/state/paths.js';
import { VOICE as BASILIA } from '../src/ascent/voices/basilia.js';

const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];
// SMOKE_BROWSER=<path> picks the browser by hand — headless Edge can quit at
// once (exit code 0) on a machine where Edge is already open
const executablePath = process.env.SMOKE_BROWSER || BROWSERS.find(existsSync);
if (!executablePath) {
  console.error('No Edge/Chrome found for smoke test');
  process.exit(2);
}

// SMOKE_PORT=<n> serves on another port — two sessions sharing this folder
// must not both bind 5199, or one tests the other's build
const PORT = Number(process.env.SMOKE_PORT) || 5199;
// how many masters the Brackenwood holds, in words as the game says it ("five"): read, never typed
const MASTERS = inWords(MASTER_ORDER.length);
const MASTERS_HEAD = `The ${MASTERS.charAt(0).toUpperCase()}${MASTERS.slice(1)} Masters`;
// Every load holds the sky at one in the afternoon (main.js ?hour=), so the
// screenshots look the same whatever hour the suite is run — and skips the
// opening a blank save would otherwise begin with (?intro=0). Only the `intro`
// scenario loads without the second.
// …and keeps the woman of the flax garth indoors (?flaxwife=in), so nobody is
// on her bench to call out to a man a scenario walks past: she would follow
// the clock otherwise. The `neighbour` scenario brings her out itself. The
// farmer likewise (?farmer=in): only the `farmer` scenario has him out.
const NOON = '&hour=13&flaxwife=in&clerkwife=in&weaver=in&chandler=in&farmer=in&village=in'; // (the folk all kept indoors — the householders too: nobody greets a man the suite walks past, stands in his way or takes his E)
const DAY = `${NOON}&intro=0`;
// SMOKE_WAIT=load waits for the page's load event instead of a quiet network.
// Where the software renderer keeps the page busy without a pause (a cloud
// container at ~3fps), the browser never declares the network idle at all.
const WAIT = process.env.SMOKE_WAIT || 'networkidle2';
const WINDOWS = process.platform === 'win32';
// SMOKE_OUT=<dir> serves that build instead of dist (`npx vite build --outDir <dir>`): an agent sharing the
// folder can test its own build while another builds into dist
const OUT = process.env.SMOKE_OUT ? ['--outDir', process.env.SMOKE_OUT] : [];
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...OUT], {
  shell: true,
  stdio: 'ignore',
  detached: !WINDOWS, // (elsewhere: its own process group, so the whole of it can be stopped)
});
const killServer = () => {
  if (WINDOWS) return spawn('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch {
    // already gone
  }
};

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://localhost:${PORT}/`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error('vite preview never came up');
}

const errors = [];
try {
  await waitForServer();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--no-sandbox',
      '--window-size=1280,800',
    ],
    defaultViewport: { width: 1280, height: 800 },
  });
  const page = await browser.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  // What came and went on the screen, recorded the moment it did. A toast
  // lives 4.2 s and a caption 7 s by the wall clock, and in the software
  // renderer one heavy frame (a first draw, a screenshot) can freeze the page
  // longer than that: a check that looks afterwards finds nothing. So the page
  // keeps a log from its first instant (every load starts a fresh one):
  // window.__seen = { toasts: [text…], captions: [text…], waking: [text…], dreamNot }.
  await page.evaluateOnNewDocument(() => {
    const seen = (window.__seen = { toasts: [], captions: [], waking: [], dreamNot: false });
    const watch = () =>
      new MutationObserver((ms) => {
        for (const m of ms) {
          const t = m.target;
          if (m.type === 'childList') {
            if (t.id === 'toasts') for (const n of m.addedNodes) seen.toasts.push(n.textContent);
            // (each caption by the text node it put in: two set in one task — a fight stepped by hand inside the
            // page — are both kept, where the box's text when the observer runs is only the last)
            else if (t.id === 'caption') for (const n of m.addedNodes) if (n.textContent) seen.captions.push(n.textContent);
          } else if (t.classList) {
            if (t.classList.contains('intro-dream') && t.classList.contains('not')) seen.dreamNot = true;
            if (t.matches?.('.intro-caption p.on') && !seen.waking.includes(t.textContent)) seen.waking.push(t.textContent);
          }
        }
      }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    watch(); // (the document itself is there from the first instant, before any element)
  });
  // The game's AI goes to its own server (src/ai/line.js; server.js). No page of
  // the suite ever reaches it: the AI is switched off on every page (the device
  // switch the game reads, `crownbound_ai`), and a call made all the same is
  // refused here, as a server with no key would. The scenarios that try the AI
  // (sage, chronicle, voices, lock) switch it back on and answer for the server.
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('crownbound_ai', 'off');
    const realFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      if (String(input?.url ?? input).includes('/api/ai/'))
        return Promise.resolve(new Response(JSON.stringify({ type: 'error', error: { type: 'api_error', message: 'no AI in the smoke suite' } }), { status: 503, headers: { 'content-type': 'application/json' } }));
      return realFetch(input, init);
    };
  });
  // the whole log of toasts (or captions) since the page was loaded, as one string
  const seenToasts = () => page.evaluate(() => (window.__seen?.toasts ?? []).join(' | '));
  const seenCaptions = () => page.evaluate(() => (window.__seen?.captions ?? []).join(' | '));

  // What the E-prompt says once it says anything (up to 4s). A fixed wait can
  // fall between two frames where the software renderer manages ~3fps.
  // A hidden prompt keeps its last words, so the step that moved the player
  // must be drawn first (two frames), or the old prompt is read as the new.
  const promptOffered = async () => {
    const el = () => document.getElementById('interact-prompt').textContent;
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.waitForFunction(() => {
      const p = document.getElementById('interact-prompt');
      return !p.classList.contains('hidden') && p.textContent.length > 0;
    }, { timeout: 4000 }).catch(() => {});
    return page.evaluate(el);
  };

  // The Quest Board's calendar (The Calendar, 2026-12-02): a daily deed is set
  // at an hour, its virtue named (the AI is off on every page unless the scenario
  // switches it on), and is marked done from its open box.
  // Words are put in the boxes whole, not typed (at ~3 frames a second a typed
  // deed takes a minute and more); the boxes' typing is tried in `quests`.
  const fill = (sel, text) =>
    page.$eval(sel, (el, v) => {
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, text);
  // (The quarter is pressed in the page, not clicked at a point: a deed already
  // set may stand over that hour on the day's column, as on Google's.) `mins`:
  // how long it is set for (the form offers an hour; 5 XP each quarter hour).
  const setDeed = async (text, { hour = 9, mins = null, virtues = ['ath'], where = '' } = {}) => {
    await page.$eval(`[data-cal-add="${hour}"]`, (el) => el.click());
    await fill('[data-cal-text]', text);
    if (where) await fill('[data-cal-where]', where);
    if (mins) await page.select('[data-cal-len]', String(mins));
    for (const k of virtues) await page.click(`[data-cal-pick="${k}"]`);
    await page.click('[data-cal-set]');
  };
  const completeDeed = async (i, virtues = []) => {
    await page.click(`[data-deed="${i}"]`);
    for (const k of virtues) await page.click(`[data-deed-detail="${i}"] [data-deed-virtue="${k}"]`);
    await page.click(`[data-deed-detail="${i}"] [data-complete]`);
  };

  // optional scenario hook, e.g. node scripts/smoke.mjs aerial
  const scenario = process.argv[2] || '';

  const dstr = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  if (scenario === 'fire') {
    // a 35-day streak, daily already done today: roaring blaze + full 480 stamina
    const hot = {
      saveVersion: 1,
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      lastQuestDate: dstr(0),
      rank: 'Peasant',
      stats: {
        str: { level: 1, xp: 0 },
        agi: { level: 1, xp: 0 },
        wis: { level: 1, xp: 0 },
        inf: { level: 1, xp: 0 },
      },
      coins: 0,
      treasury: { current: 0, goal: 10000 },
      streak: { current: 35, best: 35 },
      quests: {
        daily: { text: 'today deed', completed: true, date: dstr(0) },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        epic: { text: '', progressPct: 0, deadline: '2027-06-08T05:00:00' },
      },
      history: [],
      daysPlayed: 36,
      stamina: { current: 480, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
    };
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
    }, hot);
  }

  if (scenario === 'rollover') {
    const stale = {
      saveVersion: 2,
      createdAt: new Date(Date.now() - 3 * 864e5).toISOString(),
      lastPlayedAt: new Date(Date.now() - 2 * 864e5).toISOString(),
      lastQuestDate: dstr(-2),
      rank: 'Peasant',
      stats: {
        str: { level: 2, xp: 10 },
        agi: { level: 1, xp: 0 },
        wis: { level: 1, xp: 0 },
        inf: { level: 1, xp: 0 },
      },
      coins: 42,
      treasury: { current: 500, goal: 10000 },
      streak: { current: 5, best: 9 },
      quests: {
        daily: { text: 'old deed', completed: true, date: dstr(-2) },
        weekly: { text: 'old bounty', completed: true, weekStart: '2020-01-06' },
        monthly: { text: 'old campaign', completed: true, monthStart: '2020-01-01' },
        epic: { text: 'Become Crowned', progressPct: 10, deadline: '2027-06-08T05:00:00' },
      },
      history: [{ date: dstr(-2), questText: 'old deed', statTrained: 'str', type: 'daily' }],
      daysPlayed: 3,
      stamina: { current: 480, date: dstr(-2) },
      counters: { date: dstr(-2), dummyHits: 25, ratsKilled: 3 },
    };
    // inject once; sessionStorage flag stops re-injection on reload
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
    }, stale);
  }

  if (scenario === 'crown') {
    // a Lord one daily quest from the throne: 70 total levels once migrated
    // (24 + Intelligence's fresh 1 + 22 + 22 + Mindfulness's fresh 1), str 20 XP
    // short of its next level (v5 save — the migration must also delete the
    // old epic deadline)
    const eve = {
      saveVersion: 5,
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      lastQuestDate: dstr(-1),
      rank: 'Lord',
      stats: {
        str: { level: 24, xp: 2380 },
        agi: { level: 15, xp: 40 }, // dropped by v11: Intelligence begins at level 1
        wis: { level: 22, xp: 0 },
        inf: { level: 22, xp: 0 },
      },
      coins: 5000,
      treasury: { current: 0, goal: 10000 },
      streak: { current: 300, best: 300 },
      quests: {
        daily: { text: '', completed: false, date: dstr(0) },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: 'Become Crowned', progressPct: 95, deadline: '2027-06-08T05:00:00' },
      },
      history: [],
      daysPlayed: 340,
      stamina: { current: 240, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned: ['cudgel', 'quarterstaff'] }, // pre-chest: the best weapon was always in hand
    };
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
    }, eve);
  }

  if (scenario === 'reckoning') {
    // a v6 save with the old flat treasury — migration must grow the
    // name/pledge/log/rolls/conquered fields; 800 of 1000 so one month's saving conquers
    const ledger = {
      saveVersion: 6,
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      lastQuestDate: null,
      rank: 'Peasant',
      stats: {
        str: { level: 1, xp: 0 },
        agi: { level: 1, xp: 0 },
        wis: { level: 1, xp: 0 },
        inf: { level: 1, xp: 0 },
      },
      coins: 0,
      treasury: { current: 800, goal: 1000 },
      streak: { current: 0, best: 0 },
      quests: {
        daily: { text: '', completed: false, date: dstr(0) },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: '', progressPct: 0 },
      },
      history: [],
      daysPlayed: 1,
      stamina: { current: 240, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned: [] },
      coronationAt: null,
    };
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
    }, ledger);
  }

  if (scenario === 'farm') {
    // a v10 save from before there was a field: the migration must lay the
    // strip out fallow; 30 coins in the purse for the wages to add to
    const landless = {
      saveVersion: 10,
      createdAt: new Date().toISOString(),
      lastPlayedAt: new Date().toISOString(),
      lastQuestDate: null,
      rank: 'Peasant',
      stats: {
        ath: { level: 1, xp: 0 },
        int: { level: 1, xp: 0 },
        wis: { level: 1, xp: 0 },
        inf: { level: 1, xp: 0 },
      },
      coins: 30,
      treasury: { name: '', current: 0, goal: 10000, pledge: 0, rolls: [], conquered: [] },
      streak: { current: 0, best: 0 },
      quests: {
        daily: { text: '', completed: false, date: dstr(0) },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: '', progressPct: 0 },
      },
      history: [],
      chronicle: [],
      daysPlayed: 1,
      stamina: { current: 240, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned: [] },
      chest: { wielded: 'stick', loaves: 0 },
      coronationAt: null,
    };
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
    }, landless);
  }

  if (scenario === 'sage') {
    // switch the AI on and stub the game's server at the fetch layer: the
    // verdict comes from the quest text, so the wiring is tested end-to-end
    // without network or tokens ('tennis' → ath; 'garble' → nonsense)
    await page.evaluateOnNewDocument(() => {
      localStorage.removeItem('crownbound_ai'); // the AI on, and answered here for its server
      const realFetch = window.fetch.bind(window);
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.includes('/api/ai/v1/messages')) return realFetch(input, init);
        const bodyText = init?.body ?? (typeof input !== 'string' ? await input.clone().text() : '');
        const req = JSON.parse(bodyText);
        window.__sageCalls = (window.__sageCalls ?? 0) + 1;
        window.__sageReq = req;
        window.__sageUrl = url;
        window.__sageKeySent = new Headers(init?.headers ?? {}).get('x-api-key');
        const deed = String(req.messages?.[0]?.content ?? '');
        let verdict = 'wis';
        if (deed.includes('tennis')) verdict = 'ath';
        if (deed.includes('client')) verdict = 'ath inf';
        if (deed.includes('garble')) verdict = 'the moon knows no virtue';
        // the server resting, its day's budget spent: a 429, as server/aiproxy.js answers
        if (deed.includes('resting'))
          return new Response(JSON.stringify({ type: 'error', error: { type: 'rate_limit_error', message: 'resting' } }), { status: 429, headers: { 'content-type': 'application/json', 'x-should-retry': 'false' } });
        // what a judgment truly costs is read from the usage: 200 + 4 tokens is
        // (200 × $0.10 + 4 × $0.50) a million = 0.0022¢; a "costly" one comes back at 600
        const usage = { input_tokens: deed.includes('costly') ? 600 : 200, output_tokens: 4 };
        return new Response(
          JSON.stringify({
            id: 'msg_smoke',
            type: 'message',
            role: 'assistant',
            model: req.model,
            // a thinking block may stand before the text: the verdict is the first TEXT block
            content: [{ type: 'thinking', thinking: '', signature: 'smoke' }, { type: 'text', text: verdict }],
            stop_reason: 'end_turn',
            stop_sequence: null,
            usage,
          }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      };
    });
  }

  if (scenario === 'chronicle') {
    // a v7 save begun three weeks back: deeds in the first and last finished
    // weeks, nothing in the middle one. The Anthropic API is stubbed at the
    // fetch layer and FAILS on the first load, so the scenario covers the
    // failure law, one-written-entry-per-load, and the free silent week.
    const old = {
      saveVersion: 7,
      createdAt: new Date(Date.now() - 21 * 86400000).toISOString(),
      lastPlayedAt: new Date().toISOString(),
      lastQuestDate: null,
      rank: 'Peasant',
      stats: {
        str: { level: 1, xp: 0 },
        agi: { level: 1, xp: 0 },
        wis: { level: 1, xp: 0 },
        inf: { level: 1, xp: 0 },
      },
      coins: 0,
      treasury: { name: '', current: 0, goal: 0, pledge: 0, rolls: [], conquered: [] },
      streak: { current: 0, best: 0 },
      quests: {
        daily: { text: '', completed: false, date: dstr(0) },
        weekly: { text: '', completed: false, weekStart: '2020-01-06' },
        monthly: { text: '', completed: false, monthStart: '2020-01-01' },
        epic: { text: '', progressPct: 0 },
      },
      history: [
        { date: dstr(-21), questText: 'Lifted at the yard', statTrained: 'str', type: 'daily' },
        { date: dstr(-7), questText: 'Played tennis', statTrained: 'agi', type: 'daily' },
      ],
      daysPlayed: 3,
      stamina: { current: 240, date: dstr(0) },
      counters: { date: dstr(0), dummyHits: 0, ratsKilled: 0 },
      sleep: { retiredAt: null, lastRewardDate: null, wellRestedDate: null, log: [] },
      shop: { owned: [] },
      coronationAt: null,
    };
    await page.evaluateOnNewDocument((save) => {
      if (!sessionStorage.getItem('smoke-injected')) {
        sessionStorage.setItem('smoke-injected', '1');
        localStorage.setItem('crownbound_save', JSON.stringify(save));
      }
      localStorage.removeItem('crownbound_ai'); // the AI on, and answered here for its server
      const load = Number(sessionStorage.getItem('smoke-loads') || 0) + 1;
      sessionStorage.setItem('smoke-loads', String(load));
      const realFetch = window.fetch.bind(window);
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.includes('/api/ai/v1/messages')) return realFetch(input, init);
        sessionStorage.setItem('smoke-calls', String(Number(sessionStorage.getItem('smoke-calls') || 0) + 1));
        const headers = { 'content-type': 'application/json' };
        if (load === 1) {
          return new Response(
            JSON.stringify({ type: 'error', error: { type: 'api_error', message: 'smoke' } }),
            { status: 500, headers }
          );
        }
        const bodyText = init?.body ?? (typeof input !== 'string' ? await input.clone().text() : '');
        const req = JSON.parse(bodyText);
        sessionStorage.setItem('smoke-charge', String(req.system ?? ''));
        const ledger = String(req.messages?.[0]?.content ?? '');
        const prose = ledger.includes('tennis') ? 'He strove at the ball court.' : 'He laboured in the yard.';
        return new Response(
          JSON.stringify({
            id: 'msg_smoke',
            type: 'message',
            role: 'assistant',
            model: req.model,
            content: [{ type: 'text', text: prose }],
            stop_reason: 'end_turn',
            stop_sequence: null,
            usage: { input_tokens: 1, output_tokens: 1 },
          }),
          { status: 200, headers }
        );
      };
    }, old);
  }

  if (scenario === 'neural') {
    // Exercise the real model, including playback without any installed voices.
    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(window, 'speechSynthesis', { value: null, configurable: true });
      window.__clips = [];
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        const b = this.buffer;
        if (b?.duration > 0.25) {
          let energy = 0;
          for (const x of b.getChannelData(0)) energy += x * x;
          const clip = { seconds: b.duration, rate: b.sampleRate, rms: Math.sqrt(energy / b.length), ended: false };
          window.__clips.push(clip);
          this.addEventListener('ended', () => { clip.ended = true; });
        }
        return start.apply(this, args);
      };
    });
  }
  if (scenario === 'speech') {
    // the folk's voices (src/ui/speech.js): the browser's speaker stood in by one that says nothing and keeps a
    // record — each line's words, its voice, pitch, rate and volume — and says each line in `window.__speakMs` (400)
    // ms; its voices a natural British and Irish set, a child among them, and a desktop man
    await page.evaluateOnNewDocument(() => {
      const voice = (name, lang) => ({ name, lang, localService: false, default: false, voiceURI: name });
      const voices = [
        voice('Microsoft Sonia Online (Natural) - English (United Kingdom)', 'en-GB'),
        voice('Microsoft Libby Online (Natural) - English (United Kingdom)', 'en-GB'),
        voice('Microsoft Emily Online (Natural) - English (Ireland)', 'en-IE'),
        voice('Microsoft Ryan Online (Natural) - English (United Kingdom)', 'en-GB'),
        voice('Microsoft Thomas Online (Natural) - English (United Kingdom)', 'en-GB'),
        voice('Microsoft Connor Online (Natural) - English (Ireland)', 'en-IE'),
        voice('Microsoft Maisie Online (Natural) - English (United Kingdom)', 'en-GB'),
        voice('Microsoft David - English (United States)', 'en-US'),
        voice('Microsoft Hedda - German (Germany)', 'de-DE'),
      ];
      window.__said = [];
      window.__cancels = 0;
      window.__speakMs = 400;
      let now = null;
      const fake = {
        speaking: false,
        pending: false,
        getVoices: () => voices,
        addEventListener() {},
        removeEventListener() {},
        speak(u) {
          window.__said.push({ text: u.text, voice: u.voice?.name ?? null, pitch: u.pitch, rate: u.rate, volume: u.volume, at: performance.now() });
          now = u;
          fake.speaking = true;
          u.__timer = setTimeout(() => {
            if (now !== u) return;
            now = null;
            fake.speaking = false;
            u.onend?.({});
          }, window.__speakMs);
        },
        cancel() {
          window.__cancels++;
          const u = now;
          now = null;
          fake.speaking = false;
          if (u) {
            clearTimeout(u.__timer);
            u.onerror?.({ error: 'interrupted' });
          }
        },
      };
      Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
      window.SpeechSynthesisUtterance = class {
        constructor(text) {
          this.text = text;
          this.voice = null;
          this.lang = '';
          this.pitch = 1;
          this.rate = 1;
          this.volume = 1;
        }
      };
    });
  }

  if (scenario === 'voices') {
    // the neighbours' free talk (src/ai/voices.js): the AI switched on and the
    // game's server stubbed at the fetch layer, as the sage scenario does —
    // what he says picks the answer: 'fail' (the server errs), 'resting' (the
    // server's day's budget spent), 'slow' (three seconds' thought), else a reply written with the
    // faults a model may make (an action in asterisks, her name in front, quotes)
    await page.evaluateOnNewDocument(() => {
      localStorage.removeItem('crownbound_ai'); // the AI on, and answered here for its server
      const realFetch = window.fetch.bind(window);
      window.__voiceReqs = [];
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.includes('/api/ai/v1/messages')) return realFetch(input, init);
        const req = JSON.parse(init?.body ?? (typeof input !== 'string' ? await input.clone().text() : '{}'));
        const headers = { 'content-type': 'application/json' };
        const sort = String(req.system ?? '').startsWith('Sort a real-world task');
        if (!sort) window.__voiceReqs.push(req);
        const said = String(req.messages?.at(-1)?.content ?? '');
        if (said.includes('fail')) return new Response(JSON.stringify({ type: 'error', error: { type: 'api_error', message: 'smoke' } }), { status: 500, headers });
        if (said.includes('resting')) return new Response(JSON.stringify({ type: 'error', error: { type: 'rate_limit_error', message: 'resting' } }), { status: 429, headers: { ...headers, 'x-should-retry': 'false' } });
        if (said.includes('slow')) await new Promise((r) => setTimeout(r, 3000));
        const who = (String(req.system).match(/^You are (\w+)/) ?? [])[1] ?? 'Someone';
        const text = sort
          ? 'wis'
          : `${who}: *smiles* "A test, you say? Study tonight and sleep early. Then come and tell me how it went — I want to hear every bit of it, mind you, the good parts and the hard ones too!"`;
        return new Response(
          JSON.stringify({ id: 'msg_smoke', type: 'message', role: 'assistant', model: req.model, content: [{ type: 'text', text }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 1200, output_tokens: 40 } }),
          { status: 200, headers }
        );
      };
    });
  }

  if (scenario === 'lock') {
    // a deed's time (2026-12-03): the AI on and the game's server stubbed at the
    // fetch layer (the motivator's line, or a one-word verdict),
    // and the device's notifications stubbed and allowed, to be read back
    await page.evaluateOnNewDocument(() => {
      localStorage.removeItem('crownbound_ai'); // the AI on, and answered here for its server
      window.__notes = [];
      window.Notification = class {
        static permission = 'granted';
        static requestPermission() {
          return Promise.resolve('granted');
        }
        constructor(title, opts) {
          window.__notes.push({ title, body: opts?.body ?? '', tag: opts?.tag ?? '' });
        }
        close() {}
      };
      const realFetch = window.fetch.bind(window);
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.includes('/api/ai/v1/messages')) return realFetch(input, init);
        const req = JSON.parse(init?.body ?? (typeof input !== 'string' ? await input.clone().text() : '{}'));
        (window.__lockReqs ??= []).push(req);
        const text = /Reply with only the keys/.test(req.system ?? '') ? 'ath' : '"Lace up now — the first mile is the only hard one."';
        return new Response(
          JSON.stringify({ id: 'msg_smoke', type: 'message', role: 'assistant', model: req.model, content: [{ type: 'text', text }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 150, output_tokens: 20 } }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      };
    });
  }

  if (scenario === 'tutors') {
    // the Quiet Rooms' tutors ask the AI (src/ai/tutor.js): switched on, and answered here for the game's
    // server — every body it is sent kept (window.__aiBodies), to be put to the server's own refuseBody
    await page.evaluateOnNewDocument(() => {
      localStorage.removeItem('crownbound_ai'); // the AI on, and answered here for its server
      window.__aiBodies = [];
      const realFetch = window.fetch.bind(window);
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input.url;
        if (!url.includes('/api/ai/v1/messages')) return realFetch(input, init);
        const req = JSON.parse(init?.body ?? (typeof input !== 'string' ? await input.clone().text() : '{}'));
        window.__aiBodies.push(req);
        const text = 'A historian asks of every source who made it, when, and why. Then she checks it against another one.';
        return new Response(
          JSON.stringify({ id: 'msg_smoke', type: 'message', role: 'assistant', model: req.model, content: [{ type: 'text', text }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 900, output_tokens: 60 } }),
          { status: 200, headers: { 'content-type': 'application/json' } }
        );
      };
    });
  }

  await page.goto(`http://localhost:${PORT}/?smoke=${scenario}${scenario === 'intro' ? NOON : DAY}${scenario === 'lock' ? '&lock=1' : ''}${scenario === 'speech' ? '&voices=1' : scenario === 'neural' ? '&voices=neural' : ''}`, {
    waitUntil: WAIT,
    timeout: 40000,
  });
  await new Promise((r) => setTimeout(r, 2500));

  if (scenario === 'rollover') {
    const s1 = await page.evaluate(() => {
      const st = window.__game.getState();
      return {
        dailyText: (st.quests.daily.deeds[0]?.text ?? ''),
        dailyDone: st.quests.daily.deeds.some((d) => d.completed),
        weeklyText: st.quests.weekly.text,
        monthlyText: st.quests.monthly.text,
        monthlyDone: st.quests.monthly.completed,
        streak: st.streak.current,
        best: st.streak.best,
        stamina: st.stamina.current,
        dummyHits: st.counters.dummyHits,
        daysPlayed: st.daysPlayed,
        coins: st.coins,
        athLevel: st.stats.ath.level,
        epicText: st.quests.epic.text,
        gutter: window.__game.campfire.getGutter(),
      };
    });
    console.log('after rollover:', JSON.stringify(s1));
    if (s1.gutter >= 1) errors.push('rollover: campfire not guttering on the new day');
    if (s1.dailyText !== '') errors.push('rollover: daily quest not reset');
    if (s1.dailyDone) errors.push('rollover: daily still completed');
    if (s1.weeklyText !== '') errors.push('rollover: weekly not reset');
    if (s1.monthlyText !== '' || s1.monthlyDone) errors.push('rollover: monthly not reset');
    if (s1.streak !== 0) errors.push(`rollover: streak ${s1.streak} != 0 (fire should die)`);
    if (s1.best !== 9) errors.push(`rollover: best streak ${s1.best} != 9`);
    if (s1.stamina !== 480) errors.push(`rollover: stamina ${s1.stamina} != 480`);
    if (s1.dummyHits !== 0) errors.push('rollover: day counters not reset');
    if (s1.daysPlayed !== 4) errors.push(`rollover: daysPlayed ${s1.daysPlayed} != 4`);
    if (s1.coins !== 42) errors.push('rollover: coins not preserved');
    if (s1.athLevel !== 2) errors.push('rollover: stat levels not preserved');
    if (s1.epicText !== 'Become Crowned') errors.push('rollover: epic quest not preserved');

    // round trip: post a quest, reload, expect it back
    await page.evaluate(() => window.__game.openPanel('board'));
    await setDeed('Morning run', { hour: 7, where: 'the park' });
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const s2 = await page.evaluate(() => {
      const st = window.__game.getState();
      const d = st.quests.daily.deeds[0] ?? {};
      return { text: d.text ?? '', hour: d.hour, where: d.where, virtues: d.virtues, done: st.quests.daily.deeds.some((d) => d.completed), coins: st.coins };
    });
    console.log('after reload:', JSON.stringify(s2));
    if (s2.text !== 'Morning run') errors.push(`roundtrip: daily text "${s2.text}"`);
    if (s2.hour !== 7 || s2.where !== 'the park' || s2.virtues?.join() !== 'ath') errors.push(`roundtrip: its hour, place and virtue ${JSON.stringify(s2)}`);
    if (s2.done) errors.push('roundtrip: daily wrongly completed');
    if (s2.coins !== 42) errors.push('roundtrip: coins lost');
  }

  if (scenario === 'fire') {
    await page.evaluate(() => window.__game.orbitCam.setView(Math.PI * 0.98, 0.12, 5));
    const drain = await page.evaluate(() => {
      const g = window.__game;
      const spends = [];
      for (let i = 0; i < 6; i++) spends.push(g.spendStamina(5)); // 480 -> 450
      const mid = g.getState().stamina.current;
      const big = g.spendStamina(449); // -> 1 (nought would send him home to bed)
      const empty = g.spendStamina(5); // must refuse
      return { spends, mid, big, empty, end: g.getState().stamina.current };
    });
    console.log('stamina drain:', JSON.stringify(drain));
    const tended = await page.evaluate(() => window.__game.campfire.getGutter());
    if (tended !== 1) errors.push(`fire: blaze guttering (${tended}) though daily is done`);
    if (drain.spends.some((v) => !v)) errors.push('fire: early spends refused');
    if (drain.mid !== 450) errors.push(`fire: mid stamina ${drain.mid} != 450`);
    if (!drain.big) errors.push('fire: spend-to-one refused');
    if (drain.empty) errors.push('fire: spend of 5 allowed at 1 stamina');
    if (drain.end !== 1) errors.push(`fire: end stamina ${drain.end} != 1`);
  } else if (scenario === 'aerial') {
    await page.evaluate(() => window.__game?.orbitCam?.setView(2.4, 1.1, 14));
  } else if (scenario === 'front') {
    await page.evaluate(() => window.__game?.orbitCam?.setView(-2.6, 0.25, 7));
  } else if (scenario === 'quests') {
    const gutterBefore = await page.evaluate(() => window.__game.campfire.getGutter());
    await page.evaluate(() => window.__game.openPanel('board'));
    // the calendar: today's hours, the days ahead, the colours' key; no sage here,
    // so a deed cannot be set until its virtue is named
    const cal0 = await page.evaluate(() => ({
      hours: document.querySelectorAll('[data-cal-hours] [data-cal-line]').length,
      days: [...document.querySelectorAll('[data-cal-day]')].map((b) => b.textContent.trim()),
      legend: document.querySelector('.cal-legend')?.textContent ?? '',
    }));
    console.log('the calendar:', JSON.stringify(cal0));
    if (cal0.hours !== 24) errors.push(`calendar: ${cal0.hours} hours shown, not 24`);
    if (cal0.days.length !== 7 || !cal0.days[0].startsWith('Today') || !cal0.days[1].startsWith('Tomorrow')) errors.push(`calendar: the days ${JSON.stringify(cal0.days)}`);
    for (const v of ['Athleticism', 'Intelligence', 'Wisdom', 'Influence']) if (!cal0.legend.includes(v)) errors.push(`calendar: the key lacks ${v}`);
    await page.click('[data-cal-add="7"]');
    await page.type('[data-cal-text]', 'Bench press session');
    await page.type('[data-cal-where]', 'the gym');
    const unnamed = await page.evaluate(() => ({ set: document.querySelector('[data-cal-set]')?.disabled, ask: document.querySelector('.cal-ask')?.textContent ?? '' }));
    if (unnamed.set !== true || !unnamed.ask.includes('can’t be reached')) errors.push(`calendar: a deed could be set with no virtue named and the sage away (${JSON.stringify(unnamed)})`);
    await page.click('[data-cal-pick="ath"]');
    await page.click('[data-cal-set]');
    // set at its hour, the place under it in the same box, the box Athleticism red
    const box = (i) =>
      page.evaluate((i) => {
        const b = document.querySelector(`[data-deed="${i}"]`);
        if (!b) return null;
        return {
          hour: b.closest('[data-cal-hour]')?.dataset.calHour ?? null,
          tray: !!b.closest('[data-cal-tray]'),
          text: b.querySelector('.cal-deed-text')?.textContent ?? '',
          where: b.querySelector('.cal-deed-where')?.textContent.trim() ?? '',
          whereIcon: !!b.querySelector('.cal-deed-where svg.place-icon'),
          tag: b.querySelector('.cal-deed-tag')?.textContent ?? '',
          cls: b.className,
          bg: getComputedStyle(b).backgroundColor,
          band: getComputedStyle(b).borderRightColor,
        };
      }, i);
    let b0 = await box(0);
    console.log('the first deed:', JSON.stringify(b0));
    if (b0?.hour !== '7' || b0.tray) errors.push(`calendar: the deed is not at 7 AM (${JSON.stringify(b0)})`);
    if (b0?.text !== 'Bench press session' || b0.where !== 'the gym' || !b0.whereIcon) errors.push(`calendar: the deed's words and place in its box ${JSON.stringify(b0)}`);
    if (b0?.bg !== 'rgb(184, 56, 42)' || !b0.tag.includes('Athleticism')) errors.push(`calendar: an Athleticism deed is not red (${b0?.bg}, "${b0?.tag}")`);
    const set0 = await page.evaluate(() => window.__game.getState().quests.daily.deeds[0]);
    if (set0.hour !== 7 || set0.where !== 'the gym' || set0.plan !== 'at 7 AM, at the gym' || set0.virtues?.join() !== 'ath' || set0.completed)
      errors.push(`calendar: the deed kept ${JSON.stringify(set0)}`);
    // renamed: a click on the open deed's title opens a box; Enter keeps the new words (its time, place and
    // virtue kept); an empty name is refused; Cancel keeps the old
    await page.click('[data-deed="0"]');
    await page.click('[data-deed-rename]');
    await page.evaluate(() => { const i = document.querySelector('[data-deed-rename-input]'); i.value = ''; });
    await page.click('[data-deed-rename-save]');
    const emptyKept = await page.evaluate(() => window.__game.getState().quests.daily.deeds[0].text);
    if (emptyKept !== 'Bench press session') errors.push(`rename: an empty name was kept ("${emptyKept}")`);
    await page.evaluate(() => { const i = document.querySelector('[data-deed-rename-input]'); i.value = ''; });
    await page.type('[data-deed-rename-input]', 'Bench and squats');
    await page.keyboard.press('Enter');
    const renamed = await page.evaluate(() => ({ q: window.__game.getState().quests.daily.deeds[0], box: !!document.querySelector('[data-deed-rename-input]'), title: document.querySelector('[data-deed-rename]')?.textContent, open: !!window.__game.openPanelId() }));
    if (renamed.q.text !== 'Bench and squats' || renamed.q.hour !== 7 || renamed.q.where !== 'the gym' || renamed.q.virtues?.join() !== 'ath' || renamed.box || renamed.title !== 'Bench and squats' || !renamed.open)
      errors.push(`rename: ${JSON.stringify(renamed)}`);
    await page.click('[data-deed-rename]');
    await page.type('[data-deed-rename-input]', ' extra');
    await page.click('[data-deed-rename-cancel]');
    const cancelled = await page.evaluate(() => window.__game.getState().quests.daily.deeds[0].text);
    if (cancelled !== 'Bench and squats') errors.push(`rename: Cancel changed the name ("${cancelled}")`);
    await page.click('[data-cal-close]');
    await completeDeed(0);
    const s = await page.evaluate(() => {
      const st = window.__game.getState();
      return {
        coins: st.coins,
        athXp: st.stats.ath.xp,
        streak: st.streak.current,
        done: st.quests.daily.deeds.some((d) => d.completed),
        stamina: st.stamina.current,
        history: st.history.length,
        planned: st.history.at(-1)?.planned,
        gutter: window.__game.campfire.getGutter(),
      };
    });
    console.log('quest state:', JSON.stringify(s), `gutterBefore=${gutterBefore}`);
    if (gutterBefore >= 1) errors.push('fire-warn: campfire not guttering before the daily');
    if (s.gutter !== 1) errors.push(`fire-warn: campfire still guttering (${s.gutter}) after the daily`);
    if (s.coins !== 10) errors.push(`quests: coins ${s.coins} != 10`);
    if (s.athXp !== 20) errors.push(`quests: athXp ${s.athXp} != 20 (an hour's deed: 5 XP a quarter)`);
    if (s.streak !== 1) errors.push(`quests: streak ${s.streak} != 1`);
    if (!s.done) errors.push('quests: daily not completed');
    if (s.stamina !== 960) errors.push(`quests: stamina ${s.stamina} != 960`);
    if (s.history !== 1 || s.planned !== true) errors.push(`quests: history ${s.history} != 1, or the deed set at an hour not marked planned`);
    b0 = await box(0);
    if (!b0 || !b0.tag.includes('Done') || !b0.cls.includes('done')) errors.push(`calendar: the done deed's box ${JSON.stringify(b0)}`);

    // weekly bounty taken down: posted in error, struck, nothing paid, the box back
    await page.type('.quest-block[data-kind="weekly"] [data-input]', 'A bounty posted in error');
    await page.click('.quest-block[data-kind="weekly"] [data-post]');
    await page.click('.quest-block[data-kind="weekly"] [data-strike]');
    const struck = await page.evaluate(() => ({
      text: window.__game.getState().quests.weekly.text,
      coins: window.__game.getState().coins,
      box: !!document.querySelector('.quest-block[data-kind="weekly"] [data-input]'),
    }));
    console.log('weekly struck:', JSON.stringify(struck));
    if (struck.text !== '') errors.push(`weekly take-down: text left "${struck.text}"`);
    if (struck.coins !== 10) errors.push(`weekly take-down: coins ${struck.coins} != 10`);
    if (!struck.box) errors.push('weekly take-down: no box to post another');

    // weekly bounty: post, complete, train Wisdom (+200 XP -> level 2 with 100 spare;
    // level 1 costs 100, so 100 remains toward level 3)
    await page.type('.quest-block[data-kind="weekly"] [data-input]', 'Ship the Felmark proposal');
    await page.click('.quest-block[data-kind="weekly"] [data-post]');
    await page.click('.quest-block[data-kind="weekly"] [data-complete]');
    await page.click('[data-pick="wis"]');
    await page.click('[data-pick-done]');
    const w = await page.evaluate(() => {
      const st = window.__game.getState();
      return {
        coins: st.coins,
        wis: st.stats.wis,
        done: st.quests.weekly.completed,
        history: st.history.length,
        rank: st.rank,
      };
    });
    console.log('weekly state:', JSON.stringify(w));
    if (w.coins !== 60) errors.push(`weekly: coins ${w.coins} != 60`);
    if (w.wis.level !== 2 || w.wis.xp !== 100)
      errors.push(`weekly: wis L${w.wis.level}/${w.wis.xp} != L2/100`);
    if (!w.done) errors.push('weekly: not completed');
    if (w.history !== 2) errors.push(`weekly: history ${w.history} != 2`);

    // monthly campaign taken down: posted in error, struck, nothing paid, the box back
    await page.type('.quest-block[data-kind="monthly"] [data-input]', 'A campaign posted in error');
    await page.click('.quest-block[data-kind="monthly"] [data-post]');
    await page.click('.quest-block[data-kind="monthly"] [data-strike]');
    const struckM = await page.evaluate(() => ({
      text: window.__game.getState().quests.monthly.text,
      coins: window.__game.getState().coins,
      box: !!document.querySelector('.quest-block[data-kind="monthly"] [data-input]'),
    }));
    console.log('monthly struck:', JSON.stringify(struckM));
    if (struckM.text !== '') errors.push(`monthly take-down: text left "${struckM.text}"`);
    if (struckM.coins !== 60) errors.push(`monthly take-down: coins ${struckM.coins} != 60`);
    if (!struckM.box) errors.push('monthly take-down: no box to post another');

    // monthly campaign: post, complete, train Influence (+300 XP -> level 3 with 0 spare)
    await page.type('.quest-block[data-kind="monthly"] [data-input]', 'Land the first paying client');
    await page.click('.quest-block[data-kind="monthly"] [data-post]');
    await page.click('.quest-block[data-kind="monthly"] [data-complete]');
    await page.click('[data-pick="inf"]');
    await page.click('[data-pick-done]');
    const m = await page.evaluate(() => {
      const st = window.__game.getState();
      return {
        coins: st.coins,
        inf: st.stats.inf,
        done: st.quests.monthly.completed,
        history: st.history.length,
        type: st.history[st.history.length - 1].type,
      };
    });
    console.log('monthly state:', JSON.stringify(m));
    if (m.coins !== 210) errors.push(`monthly: coins ${m.coins} != 210`);
    if (m.inf.level !== 3 || m.inf.xp !== 0)
      errors.push(`monthly: inf L${m.inf.level}/${m.inf.xp} != L3/0`);
    if (!m.done) errors.push('monthly: not completed');
    if (m.history !== 3) errors.push(`monthly: history ${m.history} != 3`);
    if (m.type !== 'monthly') errors.push(`monthly: history type ${m.type} != monthly`);

    // a second deed the same day, an hour and a half of two virtues: 30 XP (5 a
    // quarter hour) shared 15 + 15, the coins paid in full, and the day — streak,
    // stamina — not claimed twice
    const board = () =>
      page.evaluate(() => {
        const st = window.__game.getState();
        const daily = document.querySelector('.quest-block[data-kind="daily"]');
        return {
          deeds: st.quests.daily.deeds,
          coins: st.coins,
          ath: st.stats.ath.xp,
          inf: st.stats.inf.xp,
          wis: st.stats.wis.xp,
          streak: st.streak.current,
          stamina: st.stamina.current,
          last: st.history.at(-1),
          history: st.history.length,
          add: daily.querySelectorAll('[data-cal-add]').length,
          claim: daily.querySelector('[data-deed-detail] [data-complete]')?.disabled,
          share: daily.querySelector('[data-deed-detail] [data-pick-share]')?.textContent,
          text: daily.textContent,
        };
      });
    await page.evaluate(() => window.__game.spendStamina(30)); // 960 -> 930
    await setDeed('Tennis with a client', { hour: 16, mins: 90, virtues: ['ath', 'inf'], where: 'the courts' });
    const b1 = await box(1);
    console.log('two virtues:', JSON.stringify(b1));
    if (b1?.bg !== 'rgb(184, 56, 42)' || b1.band !== 'rgb(107, 58, 140)' || !b1.tag.includes('Athleticism · Influence'))
      errors.push(`calendar: a deed of two virtues is not red with a purple band (${b1?.bg} / ${b1?.band}, "${b1?.tag}")`);
    await page.click('[data-deed="1"]');
    let d = await board();
    console.log('two virtues shown:', JSON.stringify({ claim: d.claim, share: d.share }));
    if (d.claim !== false || d.share !== 'Athleticism +15 · Influence +15') errors.push(`deeds: the share shown is "${d.share}"`);
    await page.click('[data-deed-detail="1"] [data-complete]');
    d = await board();
    console.log('second deed:', JSON.stringify({ ...d, text: undefined }));
    if (d.ath !== 35 || d.inf !== 15) errors.push(`deeds: the XP was not shared 15 + 15 (ath ${d.ath}, inf ${d.inf})`);
    if (d.coins !== 220) errors.push(`deeds: coins ${d.coins} != 220`);
    if (d.streak !== 1) errors.push(`deeds: the second deed moved the streak to ${d.streak}`);
    if (d.stamina !== 930) errors.push(`deeds: the second deed refilled stamina (${d.stamina})`);
    if (d.last.statTrained !== 'ath' || d.last.virtues?.join() !== 'ath,inf' || d.last.type !== 'daily')
      errors.push(`deeds: the history deed ${JSON.stringify(d.last)}`);
    if (d.deeds.length !== 2 || !d.deeds[1].completed || d.deeds[1].virtues?.join() !== 'ath,inf')
      errors.push(`deeds: today's list ${JSON.stringify(d.deeds)}`);
    if (!d.text.includes('Done · Athleticism · Influence')) errors.push('deeds: the done deed does not name its virtues');

    // a virtue unticked leaves nothing to claim; the deed moved to another hour; then taken down
    await setDeed('A slip of the quill', { hour: 11, virtues: ['wis'] });
    const wisBg = (await box(2))?.bg;
    if (wisBg !== 'rgb(224, 176, 33)') errors.push(`calendar: a Wisdom deed is not yellow (${wisBg})`);
    await page.click('[data-deed="2"]');
    await page.click('[data-deed-detail="2"] [data-deed-virtue="wis"]');
    d = await board();
    if (d.claim !== true || d.deeds[2].virtues) errors.push('deeds: a virtue unticked still left the reward to claim');
    await page.click('[data-deed-detail="2"] [data-deed-virtue="int"]');
    const intBg = (await box(2))?.bg;
    if (intBg !== 'rgb(47, 85, 151)') errors.push(`calendar: an Intelligence deed is not blue (${intBg})`);
    await page.select('[data-deed-detail="2"] [data-move-start]', '780');
    await page.select('[data-deed-detail="2"] [data-move-len]', '45');
    await page.click('[data-deed-detail="2"] [data-move-save]');
    const moved = await box(2);
    d = await board();
    if (moved?.hour !== '13' || d.deeds[2].hour !== 13 || d.deeds[2].at !== 780 || d.deeds[2].mins !== 45 || d.deeds[2].plan !== 'at 1 PM')
      errors.push(`calendar: the deed not moved to 1 PM for 45 minutes (${JSON.stringify(moved)}, ${JSON.stringify(d.deeds[2])})`);
    // as on Google's calendar: the box dragged down an hour, then its foot a quarter hour
    await page.evaluate(() => document.querySelector('[data-deed="2"]').scrollIntoView({ block: 'center' }));
    const drag = async (sel, dy, fromFoot = false) => {
      const r = await (await page.$(sel)).boundingBox();
      const y = fromFoot ? r.y + r.height - 2 : r.y + 6;
      await page.mouse.move(r.x + r.width / 2, y);
      await page.mouse.down();
      await page.mouse.move(r.x + r.width / 2, y + dy / 2, { steps: 3 });
      await page.mouse.move(r.x + r.width / 2, y + dy, { steps: 3 });
      await page.mouse.up();
      await new Promise((r) => setTimeout(r, 150));
    };
    await drag('[data-deed="2"]', 56);
    await drag('[data-deed="2"]', 14, true);
    d = await board();
    const dragged = { at: d.deeds[2].at, mins: d.deeds[2].mins, plan: d.deeds[2].plan, open: !!(await page.$('[data-deed-detail]')) };
    console.log('dragged:', JSON.stringify(dragged));
    if (dragged.at !== 840 || dragged.mins !== 60 || dragged.plan !== 'at 2 PM' || dragged.open)
      errors.push(`calendar: dragging moved it to ${dragged.at} for ${dragged.mins} min (${dragged.plan}), not 2 PM for an hour${dragged.open ? ' — and a drag opened its box' : ''}`);
    await page.keyboard.press('Escape'); // closing the board forgets the open box
    await new Promise((r) => setTimeout(r, 200));
    await page.evaluate(() => window.__game.openPanel('board'));
    const shut = await page.evaluate(() => !!document.querySelector('[data-deed-detail]'));
    if (shut) errors.push('calendar: a deed still open after the board was closed');
    await page.click('[data-deed="2"]');
    await page.click('[data-deed-detail="2"] [data-strike]');
    d = await board();
    if (d.deeds.length !== 2 || d.history !== 4 || d.text.includes('A slip of the quill')) errors.push(`deeds: the deed was not taken down (${JSON.stringify(d.deeds)})`);

    // three virtues share an hour's 20 XP 7 + 7 + 6 (and the purple of Influence).
    // Wisdom already holds 100 spare from the weekly bounty, so it stands at 107.
    // The day already holds 5½ hours (60 + 90 + three hours). Nine more hours and
    // one of 90 minutes fill it to 16. A further deed will not fit. The extras
    // are then taken down so the rest of the scenario still has these five.
    for (const [i, text] of ['Read a chapter', 'Call home', 'Plan the week'].entries()) await setDeed(text, { hour: 18 + i, virtues: [['wis'], ['inf'], ['int', 'wis', 'inf']][i] });
    d = await board();
    if (d.deeds.length !== 5) errors.push(`deeds: expected 5 before filling the day, had ${d.deeds.length}`);
    const infBg = (await box(3))?.bg;
    if (infBg !== 'rgb(107, 58, 140)') errors.push(`calendar: an Influence deed is not purple (${infBg})`);
    for (const hour of [8, 9, 10, 11, 12, 13, 14, 15, 17]) await setDeed(`Extra ${hour}`, { hour });
    await setDeed('Extra ninety', { hour: 21, mins: 90 });
    d = await board();
    const hoursBox = await page.evaluate(() => {
      const el = document.querySelector('[data-cal-hours]');
      const s = getComputedStyle(el);
      const load = window.__game.getState().quests.daily.deeds.reduce((n, q) => n + (Number.isInteger(q.mins) ? q.mins : 60), 0);
      return { scroll: el.scrollHeight > el.clientHeight + 1, overflow: s.overflowY, load, left: document.querySelector('[data-day-left]')?.textContent ?? '' };
    });
    if (d.deeds.length !== 15 || hoursBox.load !== 960 || !hoursBox.left.includes('full (16 hours)'))
      errors.push(`deeds: 16 hours not exactly full (${d.deeds.length} deeds, ${hoursBox.load} min, "${hoursBox.left}")`);
    if (!hoursBox.scroll || hoursBox.overflow !== 'auto') errors.push(`deeds: the day's column does not scroll (${JSON.stringify(hoursBox)})`);
    await page.$eval('[data-cal-add="22"]', (el) => el.click());
    const blocked = await page.evaluate(() => ({
      disabled: document.querySelector('[data-cal-set]')?.disabled ?? null,
      msg: document.querySelector('[data-day-full]')?.textContent ?? '',
    }));
    if (blocked.disabled !== true || !blocked.msg.includes('full (16 hours)'))
      errors.push(`deeds: a deed past 16 hours was still offered (${JSON.stringify(blocked)})`);
    await page.click('[data-cal-cancel]');
    for (let i = 0; i < 10; i++) {
      await page.click('[data-deed="5"]');
      await page.click('[data-deed-detail="5"] [data-strike]');
    }
    d = await board();
    if (d.deeds.length !== 5 || d.deeds.some((q) => String(q.text).startsWith('Extra'))) errors.push(`deeds: extras not taken down (${d.deeds.length})`);
    await completeDeed(4);
    d = await board();
    console.log('three virtues:', JSON.stringify({ wis: d.wis, inf: d.inf, coins: d.coins, last: d.last }));
    if (d.wis !== 107 || d.inf !== 21 || d.coins !== 230) errors.push(`deeds: three virtues did not share 7 + 7 + 6 (wis ${d.wis} != 107, inf ${d.inf}, coins ${d.coins})`);
    await page.evaluate(() => document.querySelector('[data-cal-hours] [data-cal-line="16"]')?.scrollIntoView({ block: 'start' }));
    await page.screenshot({ path: 'scripts/smoke-quests.png' });

    // a deed set for tomorrow: kept ahead, not to be marked done today
    const tomorrow = dstr(1);
    await page.click(`[data-cal-day="${tomorrow}"]`);
    await setDeed('Long run before class', { hour: 6, virtues: ['ath'], where: 'the river path' });
    const ahead = await page.evaluate((t) => ({
      ahead: window.__game.getState().quests.ahead?.[t],
      today: window.__game.getState().quests.daily.deeds.length,
      complete: !!document.querySelector('[data-deed-detail] [data-complete]'),
      count: document.querySelector(`[data-cal-day="${t}"] .cal-count`)?.textContent,
    }), tomorrow);
    await page.click('[data-deed="0"]');
    const aheadOpen = await page.evaluate(() => ({ complete: !!document.querySelector('[data-deed-detail] [data-complete]'), says: document.querySelector('[data-deed-detail]')?.textContent ?? '' }));
    console.log('tomorrow:', JSON.stringify({ ...ahead, aheadOpen }));
    if (ahead.ahead?.length !== 1 || ahead.ahead[0].hour !== 6 || ahead.ahead[0].where !== 'the river path' || ahead.today !== 5 || ahead.count !== '1')
      errors.push(`calendar: tomorrow's deed ${JSON.stringify(ahead)}`);
    if (aheadOpen.complete || !aheadOpen.says.includes('Marked done on its day')) errors.push('calendar: tomorrow’s deed could be marked done today');

    // the week ahead (2026-12-07): set the open deed on two more days, see the week, move one to another day
    await page.click(`[data-deed-also-day="${dstr(2)}"]`);
    await page.click(`[data-deed-also-day="${dstr(3)}"]`);
    await page.click('[data-deed-repeat]');
    const copied = await page.evaluate((a, b) => {
      const ah = window.__game.getState().quests.ahead ?? {};
      return { a: ah[a]?.map((q) => [q.text, q.at, q.mins, q.where, q.virtues?.join()]), b: ah[b]?.length };
    }, dstr(2), dstr(3));
    console.log('repeated:', JSON.stringify(copied));
    if (JSON.stringify(copied.a) !== JSON.stringify([['Long run before class', 360, 60, 'the river path', 'ath']]) || copied.b !== 1)
      errors.push(`week: a deed set on more days ${JSON.stringify(copied)}`);
    await page.click('[data-cal-view="week"]');
    const week = await page.evaluate(() => ({
      cols: document.querySelectorAll('[data-wk-col]').length,
      deeds: document.querySelectorAll('[data-wk-deed]').length,
      red: document.querySelectorAll('[data-wk-deed].v-ath').length,
    }));
    console.log('week:', JSON.stringify(week));
    if (week.cols !== 7 || week.deeds !== 8) errors.push(`week: the grid ${JSON.stringify(week)}`);
    await page.screenshot({ path: 'scripts/smoke-week.png' });
    await page.click(`[data-wk-day="${dstr(3)}"][data-wk-deed="0"]`);
    await page.select('[data-move-day]', dstr(4));
    await page.waitForFunction((d) => document.querySelector('[data-cal]')?.dataset.cal === d, { timeout: 15000 }, dstr(4)).catch(() => {});
    const movedDay = await page.evaluate((a, b) => {
      const ah = window.__game.getState().quests.ahead ?? {};
      return { from: ah[a]?.length ?? 0, to: ah[b]?.[0]?.at, shown: document.querySelector('[data-cal]')?.dataset.cal, open: !!document.querySelector('[data-deed-detail]') };
    }, dstr(3), dstr(4));
    console.log("moved:", JSON.stringify(movedDay));
    if (movedDay.from !== 0 || movedDay.to !== 360 || movedDay.shown !== dstr(4) || !movedDay.open) errors.push(`week: a deed moved to another day ${JSON.stringify(movedDay)}`);
    await page.click(`[data-cal-day="${dstr(0)}"]`);

    // tomorrow the list is bare again but for the deed set ahead, and yesterday's deed keeps the streak
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      const ymd = (n) => {
        const d = new Date();
        d.setDate(d.getDate() + n);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      };
      s.quests.daily.date = s.lastQuestDate = s.stamina.date = s.counters.date = ymd(-1);
      s.quests.ahead = { [ymd(0)]: s.quests.ahead[ymd(1)] }; // the deed set for "tomorrow" is today's now
      localStorage.setItem('crownbound_save', JSON.stringify(s));
    });
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const morrow = await page.evaluate(() => {
      const st = window.__game.getState();
      return { deeds: st.quests.daily.deeds, ahead: st.quests.ahead ?? null, streak: st.streak.current, stamina: st.stamina.current, undone: (st.quests.unfinished ?? []).map((u) => `${u.text}:${u.virtues?.join('+')}`) };
    });
    console.log('the morrow:', JSON.stringify(morrow));
    if (morrow.undone.join() !== 'Read a chapter:wis,Call home:inf') errors.push(`deeds: the deeds left undone on the morrow ${JSON.stringify(morrow.undone)}`);
    if (morrow.deeds.length !== 1 || morrow.deeds[0].text !== 'Long run before class' || morrow.deeds[0].hour !== 6 || morrow.ahead !== null || morrow.streak !== 1 || morrow.stamina !== 480)
      errors.push(`deeds: the morrow ${JSON.stringify(morrow)}`);
  } else if (scenario === 'undone') {
    // a blank save is made by the load; then yesterday is written into it by hand
    const ymdAgo = (n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    const rewind = (deeds, extra = {}, top = {}) =>
      page.evaluate(
        (ymd, deeds, extra, top) => {
          const s = JSON.parse(localStorage.getItem('crownbound_save'));
          s.quests.daily = { date: ymd, deeds };
          Object.assign(s.quests, extra);
          Object.assign(s, top);
          s.stamina.date = s.counters.date = ymd;
          localStorage.setItem('crownbound_save', JSON.stringify(s));
        },
        ymdAgo(1),
        deeds,
        extra,
        top
      );
    const look = () =>
      page.evaluate(() => {
        const st = window.__game.getState();
        const block = document.querySelector('.quest-block[data-kind="undone"]');
        return {
          unfinished: st.quests.unfinished ?? [],
          today: st.quests.daily.deeds,
          misses: st.misses ?? [],
          coins: st.coins,
          xp: Object.values(st.stats).reduce((a, v) => a + v.xp + v.level * 1000, 0),
          streak: st.streak.current,
          block: !!block,
          rows: block ? block.querySelectorAll('[data-undone]').length : 0,
          nudges: block ? [...block.querySelectorAll('[data-undone]')].map((r) => !!r.querySelector('.undone-nudge')) : [],
          pattern: document.querySelector('[data-undone-pattern]')?.textContent ?? '',
          toasts: window.__toastLog ?? '',
          first: document.querySelector('#journal-panel .quest-block')?.dataset.kind,
        };
      });
    // every toast the page raises, kept (they leave the screen on their own)
    await page.evaluateOnNewDocument(() => {
      window.__toastLog = '';
      const watch = () => {
        const box = document.getElementById('toasts');
        if (!box) return requestAnimationFrame(watch);
        new MutationObserver((ms) => {
          for (const m of ms) for (const n of m.addedNodes) window.__toastLog += n.textContent + ' | ';
        }).observe(box, { childList: true });
      };
      watch();
    });
    const before = await look();
    if (before.block) errors.push('undone: a fresh save shows a Left Undone block');
    // the Tome's Pattern on a fresh save: nothing to read yet, said plainly
    const tomePattern = () =>
      page.evaluate(() => {
        const box = document.querySelector('#tome-panel [data-pattern]');
        const t = (sel) => box?.querySelector(sel)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
        return { shown: !!box, text: box?.textContent.replace(/\s+/g, ' ').trim() ?? '', done: t('[data-pattern-done]'), plans: t('[data-pattern-plans]'), trained: t('[data-pattern-trained]'), why: t('[data-pattern-why]') };
      });
    await page.evaluate(() => window.__game.openPanel('tome'));
    await new Promise((r) => setTimeout(r, 200));
    let tp = await tomePattern();
    if (!tp.shown || !tp.text.includes('No deeds yet')) errors.push(`pattern: a fresh Tome ${JSON.stringify(tp)}`);
    await page.keyboard.press('Escape');

    await rewind([
      { text: 'Run two miles', completed: false },
      { text: 'Read chapter three', completed: true, virtues: ['wis'] },
      { text: 'Write the business plan', completed: false, missed: 1 },
    ]);
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2500));
    let u = await look();
    console.log('waiting:', JSON.stringify({ unfinished: u.unfinished, toasts: u.toasts.slice(0, 200) }));
    if (u.unfinished.length !== 2) errors.push(`undone: ${u.unfinished.length} deeds waiting, not 2`);
    if (u.unfinished[0]?.text !== 'Run two miles' || u.unfinished[0]?.days !== 1) errors.push(`undone: the first waiting ${JSON.stringify(u.unfinished[0])}`);
    if (u.unfinished[1]?.days !== 2) errors.push(`undone: a carried deed's days ${u.unfinished[1]?.days} != 2`);
    if (u.today.length !== 0) errors.push('undone: today’s list is not bare');
    if (!u.toasts.includes('2 deeds left undone yesterday')) errors.push('undone: no word at load of the deeds waiting');

    await page.evaluate(() => window.__game.openPanel('board'));
    await new Promise((r) => setTimeout(r, 200));
    u = await look();
    if (!u.block || u.rows !== 2 || u.first !== 'undone') errors.push(`undone: the board's block (shown ${u.block}, rows ${u.rows}, first ${u.first})`);
    if (u.nudges.join() !== 'false,true') errors.push(`undone: the nudge to make it smaller (${u.nudges.join()})`);
    await page.screenshot({ path: 'scripts/smoke-undone.png' });

    // carry the first, saying it was forgotten
    const base = { coins: u.coins, xp: u.xp, streak: u.streak };
    await page.click('[data-undone="0"] [data-reason="forgot"]');
    await page.click('[data-undone="0"] [data-carry]');
    u = await look();
    if (u.today.length !== 1 || u.today[0].text !== 'Run two miles' || u.today[0].missed !== 1) errors.push(`undone: carried ${JSON.stringify(u.today)}`);
    if (u.unfinished.length !== 1 || u.rows !== 1) errors.push('undone: the carried deed still waits');
    if (u.misses.at(-1)?.fate !== 'carry' || u.misses.at(-1)?.reason !== 'forgot') errors.push(`undone: the miss kept ${JSON.stringify(u.misses.at(-1))}`);

    // carried, it comes without an hour: its box opens on the calendar and asks for one outright
    const detail = () =>
      page.evaluate(() => {
        const d = document.querySelector('[data-deed-detail]');
        const i = d ? Number(d.dataset.deedDetail) : null;
        const box = i === null ? null : document.querySelector(`[data-deed="${i}"]`);
        return { i, note: d?.querySelector('.cal-note')?.textContent ?? '', tray: !!box?.closest('[data-cal-tray]') };
      });
    const boxOf = (i) =>
      page.evaluate((i) => {
        const b = document.querySelector(`[data-deed="${i}"]`);
        return { hour: b?.closest('[data-cal-hour]')?.dataset.calHour ?? null, tray: !!b?.closest('[data-cal-tray]'), where: b?.querySelector('.cal-deed-where')?.textContent.trim() ?? '' };
      }, i);
    let dt = await detail();
    if (dt.i !== 0 || !dt.note.includes('slipped once') || !dt.tray) errors.push(`hour: the carried deed was not asked its hour (${JSON.stringify(dt)})`);
    await page.select('[data-deed-detail="0"] [data-move-start]', '900');
    await fill('[data-deed-detail="0"] [data-move-where]', '  the   library ');
    await page.click('[data-deed-detail="0"] [data-move-save]');
    u = await look();
    let bx = await boxOf(0);
    if (u.today[0].hour !== 15 || u.today[0].where !== 'the library' || u.today[0].plan !== 'at 3 PM, at the library') errors.push(`hour: kept as ${JSON.stringify(u.today[0])}`);
    if (bx.hour !== '15' || bx.where !== 'the library' || (await detail()).i !== null) errors.push(`hour: not shown at 3 PM with its place (${JSON.stringify(bx)})`);

    // make the second smaller: unchanged words are refused, smaller ones posted afresh
    await page.click('[data-undone="0"] [data-reason="big"]');
    await page.click('[data-undone="0"] [data-shrink]');
    await page.click('[data-undone="0"] [data-shrink-post]');
    u = await look();
    if (u.today.length !== 1 || u.unfinished.length !== 1) errors.push('undone: a blank "smaller" deed was posted');
    await page.type('[data-undone="0"] [data-shrink-input]', 'Write the business plan'); // the same words
    await page.click('[data-undone="0"] [data-shrink-post]');
    u = await look();
    if (u.today.length !== 1 || u.unfinished.length !== 1) errors.push('undone: an unchanged "smaller" deed was posted');
    await page.$eval('[data-undone="0"] [data-shrink-input]', (el) => { el.value = ''; el.dispatchEvent(new Event('input')); });
    await page.type('[data-undone="0"] [data-shrink-input]', 'Write the plan’s first paragraph');
    await page.keyboard.press('Enter');
    u = await look();
    console.log('settled:', JSON.stringify({ today: u.today, misses: u.misses, pattern: u.pattern }));
    if (u.today.length !== 2 || u.today[1].text !== 'Write the plan’s first paragraph' || u.today[1].missed) errors.push(`undone: the smaller deed ${JSON.stringify(u.today[1])}`);
    if (u.block || u.unfinished.length) errors.push('undone: the block stays with nothing waiting');
    if (u.misses.at(-1)?.fate !== 'shrink' || u.misses.at(-1)?.into !== 'Write the plan’s first paragraph' || u.misses.at(-1)?.reason !== 'big')
      errors.push(`undone: the shrink kept ${JSON.stringify(u.misses.at(-1))}`);
    // made smaller, it is asked too; its box shut, it waits in the tray without an hour
    dt = await detail();
    if (dt.i !== 1 || !dt.tray || !dt.note.includes('slipped once')) errors.push(`hour: the smaller deed was not asked its hour (${JSON.stringify(dt)})`);
    await page.click('[data-deed="1"]');
    u = await look();
    bx = await boxOf(1);
    if ((await detail()).i !== null || !bx.tray || 'hour' in u.today[1] || 'plan' in u.today[1]) errors.push(`hour: shut unasked (${JSON.stringify(bx)}, ${JSON.stringify(u.today[1])})`);

    // the quick places: his own (learned from the place set above) first, then the
    // defaults, "the library" and "at the library" once; a chip fills the place, tapped
    // again empties it; set at 7 PM, the deed has its place's ink mark and a calendar link
    const placesOf = () =>
      page.evaluate(() => {
        const of = [...document.querySelectorAll('[data-cal-place]')].map((b) => ({ w: b.dataset.calPlace, on: b.classList.contains('chosen'), icon: !!b.querySelector('svg.place-icon') }));
        return { chips: of, value: document.querySelector('[data-cal-where]')?.value ?? null };
      });
    await page.click('[data-cal-add="19"]');
    let pl = await placesOf();
    const wheres = pl.chips.map((c) => c.w);
    if (wheres.join('|') !== 'the library|at home|at the gym|at the courts') errors.push(`places: the row ${JSON.stringify(wheres)}`);
    if (!pl.chips.every((c) => c.icon)) errors.push('places: a place wants its ink mark');
    await page.click('[data-cal-place="at the gym"]');
    pl = await placesOf();
    if (pl.value !== 'at the gym' || !pl.chips.find((c) => c.w === 'at the gym')?.on) errors.push(`places: a tap made "${pl.value}"`);
    await page.click('[data-cal-place="at the gym"]'); // again: out
    pl = await placesOf();
    if (pl.value !== '') errors.push(`places: tapped again left "${pl.value}"`);
    await page.click('[data-cal-place="the library"]');
    await fill('[data-cal-text]', 'Stretch for ten minutes');
    await page.click('[data-cal-pick="ath"]');
    await page.screenshot({ path: 'scripts/smoke-plan-chips.png' });
    await page.click('[data-cal-set]');
    u = await look();
    if (u.today[2]?.hour !== 19 || u.today[2]?.where !== 'the library' || u.today[2]?.plan !== 'at 7 PM, at the library') errors.push(`places: set as ${JSON.stringify(u.today[2])}`);
    await page.click('[data-deed="2"]');
    const shownPlan = await page.evaluate(() => {
      const b = document.querySelector('[data-deed="2"]');
      const a = document.querySelector('[data-deed-detail="2"] a[data-deed-calendar]');
      return { icon: !!b?.querySelector('.cal-deed-where svg.place-icon'), href: a?.href ?? '', target: a?.target, rel: a?.rel ?? '' };
    });
    const cal = shownPlan.href ? new URL(shownPlan.href) : null;
    const today8 = ymdAgo(0).replace(/-/g, '');
    if (!shownPlan.icon) errors.push('places: the deed shown has no ink mark for its place');
    if (!cal || cal.origin + cal.pathname !== 'https://calendar.google.com/calendar/render' || cal.searchParams.get('action') !== 'TEMPLATE'
        || cal.searchParams.get('text') !== 'Stretch for ten minutes' || cal.searchParams.get('location') !== 'the library'
        || cal.searchParams.get('dates') !== `${today8}T190000/${today8}T200000` || shownPlan.target !== '_blank' || !shownPlan.rel.includes('noopener'))
      errors.push(`places: the calendar link ${JSON.stringify(shownPlan)}`);
    const learned = await page.evaluate(() => window.__game.getState().planChips);
    if (learned?.where?.[0] !== 'the library' || learned.where.length !== 1) errors.push(`places: learned ${JSON.stringify(learned)}`);
    await page.click('[data-deed-detail="2"] [data-strike]'); // and taken down again, as the rest of the scenario expects
    await page.screenshot({ path: 'scripts/smoke-plan.png' });
    // Mabel notices a deed carried back (nothing left waiting now), and holds him to its hour and place
    const noticed1 = await page.evaluate(() => window.__game.folk.notice());
    if (!noticed1?.includes('“Run two miles” is back') || !noticed1.includes('at 3 PM, at the library')) errors.push(`mabel: a carried deed with a plan — "${noticed1}"`);
    if (u.coins !== base.coins || u.xp !== base.xp || u.streak !== base.streak) errors.push('undone: settling paid or cost something');

    // a carried deed undone again is counted again; the same words are not listed twice;
    // with today's board full, carrying is refused and letting go still works
    await page.keyboard.press('Escape');
    await rewind(
      [
        { text: 'Run two miles', completed: false, missed: 1, plan: 'after class, at the library' },
        { text: 'Call the bank', completed: false },
        { text: 'Call the bank', completed: false },
      ],
      { unfinished: [{ text: 'Stretch', from: ymdAgo(3), days: 1 }] },
      { name: 'Wat', folk: { flaxwife: { met: ymdAgo(5) } } }
    );
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2500));
    u = await look();
    // Mabel, a friend, notices the deed left waiting — after her greeting, once a day
    const talkLine = async (has) => {
      const ok = await page.waitForFunction((w) => { const t = window.__game.folk.talkShown(); return !!t && !t.call && t.written && t.text.includes(w); }, { timeout: 12000 }, has).then(() => true, () => false);
      await new Promise((r) => setTimeout(r, 420));
      return ok ? page.evaluate(() => window.__game.folk.talkShown()) : null;
    };
    await page.evaluate(() => window.__game.flaxwife.pin('out', { atOnce: true }));
    await new Promise((r) => setTimeout(r, 1000));
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    const hello = await talkLine('Wat');
    if (!hello || hello.replies?.length) errors.push(`mabel: her greeting before the noticing ${JSON.stringify(hello)}`);
    await page.keyboard.press('Enter');
    const seen = await talkLine('Stretch');
    console.log('mabel notices:', JSON.stringify(seen));
    if (!seen || !seen.text.includes('was left undone') || seen.replies?.length !== 4) errors.push(`mabel: the noticing line ${JSON.stringify(seen)}`);
    await page.keyboard.press('Digit4'); // goodbye
    await new Promise((r) => setTimeout(r, 1200));
    const noticedSaved = await page.evaluate(() => window.__game.getState().folk.flaxwife.noticed);
    if (noticedSaved !== ymdAgo(0)) errors.push(`mabel: the noticing not kept for the day (${noticedSaved})`);
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    const hello2 = await talkLine('Wat');
    if (!hello2 || hello2.replies?.length !== 4 || hello2.text.includes('Stretch')) errors.push(`mabel: noticed twice in a day ${JSON.stringify(hello2)}`);
    await page.keyboard.press('Digit4');
    await new Promise((r) => setTimeout(r, 1200));
    if (u.unfinished.map((x) => `${x.text}:${x.days}`).join() !== 'Stretch:1,Run two miles:2,Call the bank:1') errors.push(`undone: the second morning ${JSON.stringify(u.unfinished)}`);
    if (u.unfinished[1]?.plan !== 'after class, at the library') errors.push(`plan: not kept with the deed left undone ${JSON.stringify(u.unfinished[1])}`);
    await page.evaluate(() => window.__game.openPanel('board'));
    const hadPlan = await page.evaluate(() => document.querySelector('[data-undone="1"] .undone-plan')?.textContent ?? '');
    if (!hadPlan.includes('after class, at the library')) errors.push(`plan: the undone row does not show the plan it had ("${hadPlan}")`);
    for (const [i, text] of 'ABCDEFGHIJ'.split('').entries()) await setDeed(text, { hour: 8 + i });
    u = await look();
    const carryOff = await page.evaluate(() => document.querySelector('[data-undone="0"] [data-carry]')?.disabled);
    const fullCopy = await page.evaluate(() => document.querySelector('#journal-panel')?.textContent ?? '');
    const undoneScroll = await page.evaluate(() => {
      const el = document.querySelector('.undone-list');
      return el ? getComputedStyle(el).overflowY : '';
    });
    if (u.today.length !== 10) errors.push(`undone: ten deeds were not taken (${u.today.length})`);
    if (carryOff) errors.push('undone: carry refused though a day has no cap');
    if (/board is full|holds \d+ deeds a day/i.test(fullCopy)) errors.push('undone: the board still speaks of a daily cap');
    if (undoneScroll !== 'auto') errors.push(`undone: the waiting list does not scroll (${undoneScroll})`);
    for (let i = 0; i < 5; i++) {
      await page.click('[data-deed="5"]');
      await page.click('[data-deed-detail="5"] [data-strike]');
    }
    if ((await look()).today.length !== 5) errors.push('undone: the extras were not taken down');
    if (!u.pattern.includes('too big ×1') || !u.pattern.includes('forgot ×1')) errors.push(`undone: the pattern line "${u.pattern}"`);
    for (let i = 0; i < 3; i++) await page.click('[data-undone="0"] [data-let]');
    u = await look();
    if (u.unfinished.length || u.block || u.today.length !== 5) errors.push(`undone: letting go (${u.unfinished.length} left, today ${u.today.length})`);
    if (u.misses.filter((m) => m.fate === 'let').length !== 3) errors.push('undone: the let-go deeds not kept');

    // the Tome's Pattern: one deed done, set at an hour (kept on its history deed), five left undone
    await completeDeed(0);
    const lastDeed = await page.evaluate(() => window.__game.getState().history.at(-1));
    if (!lastDeed.planned) errors.push(`pattern: a planned deed done kept no mark of its plan ${JSON.stringify(lastDeed)}`);
    await page.keyboard.press('Escape');
    await page.evaluate(() => window.__game.openPanel('tome'));
    await new Promise((r) => setTimeout(r, 200));
    tp = await tomePattern();
    console.log('pattern:', JSON.stringify(tp));
    if (!tp.done.includes('1 of 6') || !tp.done.includes('17%')) errors.push(`pattern: done line "${tp.done}"`);
    // planned: the deed done + the let-go deed that had a plan; unplanned: the other four undone
    if (!/Set at an hour\s*1 of 2 done/.test(tp.plans) || !/Without an hour\s*0 of 4 done/.test(tp.plans)) errors.push(`pattern: plans line "${tp.plans}"`);
    if (!tp.trained.includes('Athleticism 1') || !tp.text.includes('Untouched these 30 days: Intelligence, Wisdom, Influence')) errors.push(`pattern: trained "${tp.trained}"`);
    if (!tp.why.includes('too big ×1') || !tp.why.includes('forgot ×1') || !tp.why.includes('Try this:')) errors.push(`pattern: why "${tp.why}"`);
    await page.evaluate(() => document.querySelector('#tome-panel [data-pattern]').scrollIntoView({ block: 'center' }));
    await page.screenshot({ path: 'scripts/smoke-pattern.png' });
    // Mabel is glad of a slipped deed done at last; and has nothing to say when nothing slipped
    const lastNotices = await page.evaluate(() => {
      const d = window.__game.getState().quests.daily.deeds;
      const none = window.__game.folk.notice();
      const was = { ...d[1] };
      Object.assign(d[1], { completed: true, missed: 2 });
      const glad = window.__game.folk.notice();
      Object.assign(d[1], { completed: false, missed: 2 });
      const stuck = window.__game.folk.notice();
      d[1] = was;
      return { none, glad, stuck };
    });
    console.log('mabel:', JSON.stringify(lastNotices));
    if (lastNotices.none !== null) errors.push(`mabel: noticed something with nothing slipped — "${lastNotices.none}"`);
    if (!lastNotices.glad?.includes('done at last')) errors.push(`mabel: a slipped deed done — "${lastNotices.glad}"`);
    if (!lastNotices.stuck?.includes('again?') || !lastNotices.stuck.includes('small enough')) errors.push(`mabel: a deed two days undone — "${lastNotices.stuck}"`);
  } else if (scenario === 'tome') {
    // the Scribe: export a copy, doctor it, restore it, expect it back after reload
    const trip = await page.evaluate(() => {
      const g = window.__game;
      const bad = g.importSave('{"coins":7}'); // no saveVersion/stats/quests
      const copy = JSON.parse(g.exportSave());
      copy.coins = 777;
      copy.history = [
        { date: '2026-06-10', questText: 'Bench press session', statTrained: 'ath', type: 'daily' },
        { date: '2026-06-11', questText: 'Ship the proposal', statTrained: 'wis', type: 'weekly' },
        { date: '2026-06-12', questText: 'Become Crowned', statTrained: null, type: 'epic', progressPct: 40 },
      ];
      return { bad, ok: g.importSave(JSON.stringify(copy)) };
    });
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const coins = await page.evaluate(() => window.__game.getState().coins);
    console.log(`scribe round-trip: badRefused=${!trip.bad} ok=${trip.ok} coins=${coins}`);
    if (trip.bad) errors.push('scribe: importSave accepted an invalid scroll');
    if (!trip.ok) errors.push('scribe: importSave refused a valid copy');
    if (coins !== 777) errors.push(`scribe: coins ${coins} != 777 after restore`);
    await page.evaluate(() => window.__game.openPanel('tome'));
    const deeds = await page.evaluate(() => ({
      count: document.querySelectorAll('.deed').length,
      firstTag: document.querySelector('.deed .deed-tag')?.textContent ?? '',
      lastTag: [...document.querySelectorAll('.deed .deed-tag')].pop()?.textContent ?? '',
    }));
    console.log(`chronicle: ${deeds.count} deeds, newest tagged "${deeds.firstTag}"`);
    if (deeds.count !== 3) errors.push(`chronicle: ${deeds.count} deed rows != 3`);
    if (!deeds.lastTag.includes('Athleticism')) errors.push(`chronicle: oldest deed tagged "${deeds.lastTag}", no virtue named`);
    if (!deeds.firstTag.includes('40%')) errors.push('chronicle: newest deed not first');

    // his look: a save that never chose one is 5′7″ and 25, as he always was; the Tome's sliders change him at once
    const look0 = await page.evaluate(() => ({
      h: document.querySelector('[data-tome-looks] [data-looks-height]')?.value, a: document.querySelector('[data-tome-looks] [data-looks-age]')?.value,
      scale: window.__game.player.bodyScale, saved: window.__game.getState().looks ?? null,
    }));
    console.log('his look:', JSON.stringify(look0));
    if (look0.h !== '67' || look0.a !== '25' || look0.scale !== 1 || look0.saved !== null) errors.push(`looks: an older save's look is ${JSON.stringify(look0)}`);
    const look1 = await page.evaluate(() => {
      for (const [k, v] of [['height', 24], ['age', 15]]) {
        const el = document.querySelector(`[data-tome-looks] [data-looks-${k}]`);
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const g = window.__game;
      return { saved: g.getState().looks, scale: g.player.bodyScale, mesh: g.player.mesh.group.scale.x, shown: document.querySelector('[data-tome-looks] [data-looks-height-val]').textContent, words: document.querySelector('[data-tome-looks] [data-looks-words]').textContent };
    });
    console.log('set in the Tome:', JSON.stringify(look1));
    if (look1.saved?.height !== 24 || look1.saved?.age !== 15 || Math.abs(look1.mesh - 24 / 67) > 1e-6 || look1.shown !== '2′0″' || !look1.words.includes('tiny lad')) errors.push(`looks: the Tome did not make him small and young: ${JSON.stringify(look1)}`);
    // a tiny man walks: his legs step quick, nothing breaks
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    await page.keyboard.press('Escape'); // the Tome shut
    await wait(600);
    if (await page.evaluate(() => window.__game.openPanelId())) errors.push('looks: Esc did not shut the Tome');
    const from = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    await page.keyboard.down('KeyW');
    await wait(1500);
    await page.keyboard.up('KeyW');
    const walked = await page.evaluate((f) => {
      const p = window.__game.player;
      const legs = p.mesh.legs.flatMap((l) => [l.thigh.rotation.x, l.shin.rotation.x, l.foot.rotation.x]);
      return { moved: Math.hypot(p.pos.x - f.x, p.pos.z - f.z), sane: legs.every(Number.isFinite) };
    }, from);
    console.log('the small man walks:', JSON.stringify(walked));
    if (!walked.sane) errors.push('looks: a small man\'s legs went to NaN');
    // ...and the look is kept across a reload
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const kept = await page.evaluate(() => ({ saved: window.__game.getState().looks, scale: window.__game.player.bodyScale }));
    if (kept.saved?.height !== 24 || Math.abs(kept.scale - 24 / 67) > 1e-6) errors.push(`looks: not kept across a reload (${JSON.stringify(kept)})`);
  } else if (scenario === 'combat') {
    // 1) dummy: teleport beside it, two swings -> wobble and a damage number, and no XP on any virtue
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = g.dummy.x + 1.1;
      g.player.pos.z = g.dummy.z;
      g.player.faceToward(g.dummy.x, g.dummy.z);
    });
    let dmgShown = null;
    for (let i = 0; i < 2; i++) {
      if (i === 0) {
        // The blow's damage number thrown up over the dummy (the stick: 1). It
        // hangs in the air under a second — at a slow frame rate, one frame —
        // so it is not waited for from outside: a watch set BEFORE the swing
        // measures it the moment it is placed (its screen spot against the
        // dummy's head, projected the same way), and holds the page's clock
        // there so that the slow, software screenshot still finds it in the air.
        await page.evaluate(() => {
          const g = window.__game;
          window.__dmgSeen = null;
          const layer = document.getElementById('damage-numbers');
          const watch = new MutationObserver(() => {
            const el = layer.querySelector('.dmg');
            if (!el || !el.style.transform || el.style.visibility === 'hidden') return;
            watch.disconnect();
            const r = el.getBoundingClientRect();
            const v = g.camera.position.clone().set(g.dummy.x, 0, g.dummy.z);
            v.y = g.player.pos.y + 2.0; // about the dummy's crown (ground there ~ his feet)
            v.project(g.camera);
            window.__dmgSeen = {
              shown: g.damageShown(),
              at: [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)],
              head: [Math.round((v.x * 0.5 + 0.5) * innerWidth), Math.round((-v.y * 0.5 + 0.5) * innerHeight)],
              size: Math.round(r.height),
            };
            window.__realNow = performance.now.bind(performance);
            const t = window.__realNow();
            performance.now = () => t;
          });
          watch.observe(layer, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        });
      }
      await page.evaluate(() => window.__game.player.attack());
      if (i === 0) {
        const placed = await page
          .waitForFunction(() => window.__dmgSeen, { timeout: 8000, polling: 100 })
          .then((h) => h.jsonValue())
          .catch(() => null);
        await page.screenshot({ path: 'scripts/smoke-damage.png' });
        await page.evaluate(() => {
          if (window.__realNow) performance.now = window.__realNow; // the clock let go
        });
        console.log('dummy damage number:', JSON.stringify(placed));
        dmgShown = placed?.shown ?? [];
        if (placed) {
          const off = Math.hypot(placed.at[0] - placed.head[0], placed.at[1] - placed.head[1]);
          if (off > 160) errors.push(`combat: damage number ${Math.round(off)}px from the dummy's head`);
          if (placed.size < 20) errors.push(`combat: damage number only ${placed.size}px tall`);
        }
      }
      await new Promise((r) => setTimeout(r, 600));
    }
    if (!dmgShown.length || dmgShown[0] !== 1) errors.push(`combat: no damage number of 1 over the dummy (${JSON.stringify(dmgShown)})`);
    const afterDummy = await page.evaluate(() => {
      const st = window.__game.getState();
      const xp = Object.fromEntries(Object.entries(st.stats).map(([k, v]) => [k, v.xp]));
      return {
        xp,
        hits: st.counters.dummyHits,
        stamina: st.stamina.current,
        staminaWant: window.__game.CONFIG.stamina.baseCap - 2 * window.__game.CONFIG.stamina.attackCost, // two swings off a fresh pool
        wobble: Math.abs(window.__game.dummy ? 1 : 0),
        toast: document.getElementById('toasts')?.textContent ?? '',
        pays: 'dummy' in window.__game.CONFIG,
      };
    });
    console.log('dummy:', JSON.stringify(afterDummy));
    if (Object.values(afterDummy.xp).some((n) => n !== 0)) errors.push(`combat: dummy granted XP ${JSON.stringify(afterDummy.xp)}`);
    if (/Athleticism rises|taught you all it can/i.test(afterDummy.toast)) errors.push(`combat: dummy still toasts XP ("${afterDummy.toast}")`);
    if (afterDummy.pays) errors.push('combat: CONFIG.dummy is still set');
    if (afterDummy.hits !== 2) errors.push(`combat: dummyHits ${afterDummy.hits} != 2`);
    if (afterDummy.stamina !== afterDummy.staminaWant) errors.push(`combat: stamina ${afterDummy.stamina} != ${afterDummy.staminaWant}`);

    // 2) rats: walk into the granary yard, get bitten, then slay one
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 10;
      g.player.pos.z = 9.5;
    });
    await new Promise((r) => setTimeout(r, 3000)); // let them aggro and bite
    const bitten = await page.evaluate(() => window.__game.player.hp);
    console.log('hp after rat ambush:', bitten);
    if (bitten >= 20) errors.push(`combat: rats never bit (hp ${bitten})`);

    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => {
        const g = window.__game;
        const rat = g.rats.list.find((r) => r.alive);
        if (rat) {
          g.player.pos.x = rat.x + 0.9;
          g.player.pos.z = rat.z;
          g.player.faceToward(rat.x, rat.z);
          g.player.attack();
        }
      });
      await new Promise((r) => setTimeout(r, 550));
    }
    const afterRats = await page.evaluate(() => {
      const g = window.__game;
      const st = g.getState();
      return {
        killed: st.counters.ratsKilled,
        coins: st.coins,
        aliveRats: g.rats.list.filter((r) => r.alive).length,
      };
    });
    console.log('rats:', JSON.stringify(afterRats));
    if (afterRats.killed < 1) errors.push('combat: no rat slain');
    if (afterRats.coins < 2) errors.push(`combat: no bounty paid (coins ${afterRats.coins})`);
    if (afterRats.aliveRats !== 3 - afterRats.killed)
      errors.push(`combat: alive ${afterRats.aliveRats} + killed ${afterRats.killed} != 3`);

    // 3) the miller acknowledges the day's tally (wording varies with kills).
    // He walks his rounds now, so stand next to wherever he actually is.
    await page.evaluate(() => {
      const g = window.__game;
      const at = g.miller.at();
      g.player.pos.x = at.x - 0.8;
      g.player.pos.z = at.z - 0.6;
    });
    await new Promise((r) => setTimeout(r, 400));
    const millerPrompt = await page.evaluate(
      () => document.getElementById('interact-prompt').textContent
    );
    console.log('miller prompt:', JSON.stringify(millerPrompt));
    if (!millerPrompt.includes('miller'))
      errors.push(`combat: prompt "${millerPrompt}" does not offer the miller`);
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 300));
    const greeting = await page.evaluate(() => document.getElementById('toasts').textContent);
    console.log('miller greeting:', JSON.stringify(greeting));
    if (!/grain breathes easier|quiet at last/.test(greeting))
      errors.push('combat: the miller did not acknowledge the tally');
    await page.evaluate(() => window.__game.orbitCam.setView(-0.8, 0.28, 4));
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: 'scripts/smoke-miller.png' });

    // 4) overlapping hit-flashes must not stick — two bites inside the 90ms
    // window once turned the player permanently red (the second flash saved
    // the red material as the "original")
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -5; // out of the rats' leash so nothing re-flashes
      g.player.pos.z = 4;
      g.player.takeDamage(1, -4, 4);
      setTimeout(() => g.player.takeDamage(1, -6, 4), 40);
    });
    // The second bite and the flash's end are two timers, each of which waits
    // out a frame on a slow renderer (~400ms a frame in a cloud container), so
    // a fixed 600ms could read him still red. Wait for the red to go — up to
    // 5s; a flash that has truly stuck never goes.
    const countRed = () => {
      let red = 0;
      window.__game.player.mesh.group.traverse((o) => {
        if (o.isMesh && o.material.color && o.material.color.getHex() === 0xff5039) red++;
      });
      return red;
    };
    await new Promise((r) => setTimeout(r, 600));
    await page.waitForFunction(`(${countRed})() === 0`, { timeout: 5000, polling: 100 }).catch(() => {});
    const redBits = await page.evaluate(countRed);
    console.log('red meshes after overlapping hits:', redBits);
    if (redBits > 0) errors.push(`combat: player stuck red (${redBits} meshes) after overlapping hits`);

    // 5) death: take a mortal blow, wake at the hovel with full hp
    await page.evaluate(() => window.__game.player.takeDamage(99, 11, 11));
    await new Promise((r) => setTimeout(r, 1800));
    const wake = await page.evaluate(() => ({
      hp: window.__game.player.hp,
      x: window.__game.player.pos.x,
      z: window.__game.player.pos.z,
    }));
    console.log('after death:', JSON.stringify(wake));
    if (wake.hp !== 20) errors.push(`death: hp ${wake.hp} != 20 after respawn`);
    if (Math.hypot(wake.x + 9.3, wake.z - 1.4) > 1.2)
      errors.push(`death: respawned at ${wake.x.toFixed(1)},${wake.z.toFixed(1)} not at the cot`);
  } else if (scenario === 'walk') {
    const before = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    await page.keyboard.down('KeyW');
    await new Promise((r) => setTimeout(r, 2000));
    await page.keyboard.up('KeyW');
    const after = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    const moved = Math.hypot(after.x - before.x, after.z - before.z);
    console.log(`walk check: moved ${moved.toFixed(2)} units`);
    if (moved < 2) errors.push(`walk: player barely moved (${moved.toFixed(2)} units)`);
  } else if (scenario === 'keys') {
    // No mouse: a laptop plays on the keys alone. The arrows turn and tilt the
    // eye, − and = draw it back and near, F swings, and the first key stops
    // the showcase orbit. Each check presses its keys and steps the camera
    // (and, walking, the player) by hand at the loop's 50ms slice inside ONE
    // evaluate — a held key timed in real milliseconds is at the mercy of the
    // software renderer, whose stalled frames deliver the key-up late.
    await page.evaluate(() => {
      const g = window.__game;
      const send = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true, cancelable: true }));
      window.__keys = {
        down: (code) => send('keydown', code),
        up: (code) => send('keyup', code),
        run(seconds, walk) {
          for (let t = 0; t < seconds - 1e-9; t += 0.05) {
            if (walk) g.player.update(0.05, g.orbitCam.getYaw(), g.colliders);
            g.orbitCam.update(0.05, g.player.pos);
          }
          return g.orbitCam.getView();
        },
        // held for `seconds`, then let go and given 0.6s to ease to a dead stop
        hold(code, seconds) {
          this.down(code);
          this.run(seconds);
          this.up(code);
          return this.run(0.6);
        },
      };
    });
    const v0 = await page.evaluate(() => window.__game.orbitCam.getView());
    if (v0.taken) errors.push('keys: the showcase orbit was already stopped at load');

    // F swings — before any walking, so no stride's toll muddies the stamina
    const swing = await page.evaluate(() => {
      const g = window.__game;
      const before = g.getState().stamina.current;
      window.__keys.down('KeyF');
      const r = { mode: g.player.mode, spent: before - g.getState().stamina.current };
      window.__keys.up('KeyF');
      return r;
    });
    console.log('F:', JSON.stringify(swing));
    if (swing.mode !== 'attack') errors.push(`keys: F gave mode ${swing.mode}, not a swing`);
    if (swing.spent !== 5) errors.push(`keys: F spent ${swing.spent} stamina, not the swing's 5`);
    await new Promise((r) => setTimeout(r, 600)); // the swing ends

    const look = await page.evaluate(() => {
      const k = window.__keys;
      const g = window.__game;
      g.orbitCam.setView(1, 0.38, 6);
      const r = { a: g.orbitCam.getView() };
      // ← turns the view left (yaw grows, as the mouse moved left does) and stops on letting go
      r.left = k.hold('ArrowLeft', 1.0);
      r.still = k.run(0.6);
      r.right = k.hold('ArrowRight', 0.5);
      // a tap nudges: one slice down, then let go
      k.down('ArrowLeft');
      k.run(0.05);
      k.up('ArrowLeft');
      r.tap = k.run(0.6);
      // ...even let go before any step has seen it (a quick tap between slow frames)
      k.down('ArrowLeft');
      k.up('ArrowLeft');
      r.blink = k.run(0.6);
      // − known by its character alone (no key code — another layout, a synthetic key)
      const char = (type) => window.dispatchEvent(new KeyboardEvent(type, { key: '-', bubbles: true, cancelable: true }));
      char('keydown');
      k.run(0.3);
      char('keyup');
      r.byChar = k.run(0.6);
      g.orbitCam.setView(r.byChar.yaw, 0.38, 6);
      // ↑ looks up (the eye drops), ↓ looks down, both held in bounds
      r.up = k.hold('ArrowUp', 1.5);
      r.down = k.hold('ArrowDown', 2.5);
      // − draws the eye back to its farthest, = near to its nearest
      r.far = k.hold('Minus', 1.2);
      r.near = k.hold('Equal', 1.5);
      return r;
    });
    const turned = look.left.yaw - look.a.yaw;
    const tapped = look.tap.yaw - look.right.yaw;
    console.log(
      `← 1s turned ${turned.toFixed(3)} rad, then ${(look.still.yaw - look.left.yaw).toFixed(4)}; → 0.5s ${(look.right.yaw - look.still.yaw).toFixed(3)};`,
      `a tap ${tapped.toFixed(3)}, a blink ${(look.blink.yaw - look.tap.yaw).toFixed(3)}, − by character ${look.byChar.dist.toFixed(2)}; pitch ↑ ${look.up.pitch.toFixed(2)} ↓ ${look.down.pitch.toFixed(2)}; zoom − ${look.far.dist} = ${look.near.dist}`
    );
    if (!look.left.taken) errors.push('keys: an arrow did not stop the showcase orbit');
    if (Math.abs(turned - 2.2) > 0.1) errors.push(`keys: ← held 1s turned ${turned.toFixed(2)} rad (want 2.2 at the Steady feel)`);
    if (look.still.yaw !== look.left.yaw) errors.push('keys: the view kept turning after ← was let go');
    if (!(look.right.yaw < look.still.yaw - 0.9)) errors.push('keys: → held 0.5s did not turn the view back ~1.1 rad');
    if (!(tapped > 0.01 && tapped < 0.2)) errors.push(`keys: a tap of ← turned ${tapped.toFixed(3)} rad, not a small nudge`);
    const blinked = look.blink.yaw - look.tap.yaw;
    if (!(blinked > 0.01 && blinked < 0.2)) errors.push(`keys: a tap let go before any frame turned ${blinked.toFixed(3)} rad, not a small nudge`);
    if (!(look.byChar.dist > 7)) errors.push(`keys: a − with no key code left the eye at ${look.byChar.dist.toFixed(2)}, not drawn back`);
    if (Math.abs(look.up.pitch - -0.08) > 1e-6) errors.push(`keys: ↑ held left pitch at ${look.up.pitch.toFixed(2)}, not its floor -0.08`);
    if (Math.abs(look.down.pitch - 1.2) > 1e-6) errors.push(`keys: ↓ held left pitch at ${look.down.pitch.toFixed(2)}, not its ceiling 1.2`);
    if (look.far.dist !== 10) errors.push(`keys: − held left the eye at ${look.far.dist.toFixed(2)}, not 10`);
    if (look.near.dist !== 3) errors.push(`keys: = held left the eye at ${look.near.dist.toFixed(2)}, not 3`);

    // a touchpad's glide is many small wheel turns: it zooms by how far, not
    // a full step per turn; its pinch (a wheel with Ctrl) zooms the eye, not the page
    const wheel = await page.evaluate(() => {
      const g = window.__game;
      g.orbitCam.setView(g.orbitCam.getView().yaw, 0.38, 6);
      const canvas = g.renderer.domElement;
      for (let i = 0; i < 10; i++) canvas.dispatchEvent(new WheelEvent('wheel', { deltaY: 4, bubbles: true, cancelable: true }));
      const glide = g.orbitCam.getView().dist;
      const notch = new WheelEvent('wheel', { deltaY: 100, bubbles: true, cancelable: true });
      canvas.dispatchEvent(notch);
      const afterNotch = g.orbitCam.getView().dist;
      const pinch = new WheelEvent('wheel', { deltaY: -20, ctrlKey: true, bubbles: true, cancelable: true });
      canvas.dispatchEvent(pinch);
      return { glide, afterNotch, pinched: g.orbitCam.getView().dist, pagePrevented: pinch.defaultPrevented, notchPrevented: notch.defaultPrevented };
    });
    console.log('wheel:', JSON.stringify(wheel));
    if (Math.abs(wheel.glide - 6.28) > 0.01) errors.push(`keys: ten small wheel turns zoomed to ${wheel.glide.toFixed(2)} (want 6.28)`);
    if (Math.abs(wheel.afterNotch - wheel.glide - 0.7) > 0.01) errors.push('keys: a mouse notch no longer zooms one 0.7 step');
    if (!(wheel.pinched < wheel.afterNotch - 0.3)) errors.push('keys: a pinch did not draw the eye near');
    if (!wheel.pagePrevented) errors.push('keys: a pinch was left to zoom the page');
    if (wheel.notchPrevented) errors.push('keys: a plain wheel turn was swallowed');

    // W with → held walks a curve: the walk follows the turning eye. From the
    // spawn, looking -z (away from the fire), a straight start, then → as well
    const curve = await page.evaluate(() => {
      const g = window.__game;
      const k = window.__keys;
      g.player.respawn(-5, 4);
      g.orbitCam.setView(0, 0.38, 6);
      const where = () => ({ f: g.player.facing, x: g.player.pos.x, z: g.player.pos.z });
      k.down('KeyW');
      k.run(0.5, true);
      const from = where();
      k.down('ArrowRight');
      k.run(0.9, true);
      k.up('ArrowRight');
      const to = where();
      k.up('KeyW');
      k.run(0.6, true);
      return { from, to };
    });
    let swung = (curve.to.f - curve.from.f) % (Math.PI * 2);
    if (swung > Math.PI) swung -= Math.PI * 2;
    if (swung < -Math.PI) swung += Math.PI * 2;
    const walked = Math.hypot(curve.to.x - curve.from.x, curve.to.z - curve.from.z);
    console.log(`W + →: walked ${walked.toFixed(2)}, facing turned ${swung.toFixed(2)} rad`);
    if (walked < 2) errors.push(`keys: W + → walked only ${walked.toFixed(2)}`);
    if (swung > -1.2 || swung < -2.4) errors.push(`keys: W + → turned him ${swung.toFixed(2)} rad — the walk did not follow the eye round to the right`);

    // a panel opened mid-turn stops the eye dead, and under it the arrows are the panel's
    const panel = await page.evaluate(() => {
      const g = window.__game;
      const k = window.__keys;
      k.down('ArrowLeft');
      k.run(0.3);
      g.openPanel('settings');
      const opened = g.orbitCam.getView().yaw;
      k.run(0.6); // held on under the parchment
      k.up('ArrowLeft');
      k.down('ArrowLeft'); // pressed afresh under it
      const after = k.run(0.6).yaw;
      k.up('ArrowLeft');
      return { opened, after };
    });
    if (panel.after !== panel.opened) errors.push(`keys: the view turned ${(panel.after - panel.opened).toFixed(3)} rad under an open panel`);
    const keyList = await page.evaluate(() => document.getElementById('settings-body').textContent);
    if (!/left click or F/.test(keyList) || !/arrows turn the camera/.test(keyList)) errors.push('keys: the settings do not list F and the arrows');
    await page.keyboard.press('Escape');
  } else if (scenario === 'body') {
    // The Living Body: weight, knees and feet. Each check drives player.update
    // by hand at a fixed step inside one evaluate, so its numbers don't hang on
    // the software renderer's frame rate. Checks pause 350ms apart: two presses
    // of a movement key within 250ms are read as a dodge-roll.
    const pause = () => new Promise((r) => setTimeout(r, 350));
    await page.evaluate(() => {
      const g = window.__game;
      const p = g.player;
      const DT = 1 / 60;
      window.__body = {
        key: (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code })),
        // yaw 0 heads toward -z; (-2, -9) opens onto clear meadow that way
        run: (seconds, yaw = 0) => {
          for (let i = 0; i < Math.round(seconds / DT); i++) p.update(DT, yaw, g.colliders);
        },
        speed: () => Math.hypot(p.vel.x, p.vel.y),
        stand: (x, z) => {
          p.respawn(x, z);
          p.update(DT, 0, g.colliders);
        },
        knee: () => p.mesh.legs[0].shin.rotation.x,
      };
    });

    // 1) weight: speed is gathered and shed, not handed over
    const weight = await page.evaluate(() => {
      const b = window.__body;
      b.stand(-2, -9);
      b.key('KeyW', true);
      b.key('ShiftLeft', true);
      b.run(0.1);
      const early = b.speed();
      b.run(1.0);
      const top = b.speed();
      b.key('KeyW', false);
      b.key('ShiftLeft', false);
      b.run(0.1);
      const sliding = b.speed();
      b.run(0.4);
      return { early, top, sliding, stopped: b.speed() };
    });
    console.log('weight:', JSON.stringify(weight));
    if (!(weight.early > 1 && weight.early < 4)) errors.push(`body: 0.1s into a sprint he does ${weight.early.toFixed(2)}, expected a wind-up`);
    if (weight.top < 6) errors.push(`body: sprint topped out at ${weight.top.toFixed(2)}`);
    if (!(weight.sliding > 1.5 && weight.sliding < weight.top)) errors.push(`body: 0.1s after letting go he does ${weight.sliding.toFixed(2)}, expected a slide`);
    if (weight.stopped > 0.05) errors.push(`body: still sliding (${weight.stopped.toFixed(2)}) half a second after letting go`);
    await pause();

    // 1b) the legs' toll: walking wears on the stamina pool, a sprint the more
    const toll = await page.evaluate(() => {
      const b = window.__body;
      const g = window.__game;
      const p = g.player;
      const st = () => g.getState().stamina;
      const ST = g.CONFIG.stamina;
      b.stand(-2, -9);
      p.fatigue = 0;
      st().current = 100;
      b.run(1.0); // standing costs nothing
      const idle = st().current;
      b.key('KeyW', true);
      b.run(8);
      const walked = idle - st().current;
      b.key('ShiftLeft', true);
      p.fatigue = 0;
      const before = st().current;
      b.run(4);
      const sprinted = before - st().current;
      b.key('ShiftLeft', false);
      b.key('KeyW', false);
      b.run(0.6);
      st().current = 240;
      return { idle, walked, sprinted, end: st().current, walkDrain: ST.walkDrain, sprintDrain: ST.sprintDrain };
    });
    console.log('toll:', JSON.stringify(toll));
    if (toll.idle !== 100) errors.push(`body: standing still drained stamina (${toll.idle})`);
    if (Math.abs(toll.walked - toll.walkDrain * 8) > 1) errors.push(`body: 8s of walking drained ${toll.walked}, expected ~${toll.walkDrain * 8}`);
    if (Math.abs(toll.sprinted - toll.sprintDrain * 4) > 1) errors.push(`body: 4s of sprinting drained ${toll.sprinted}, expected ~${toll.sprintDrain * 4}`);
    await pause();

    // 2) knees: nearly straight standing, folded in a crouch — with the sole still planted
    const knees = await page.evaluate(() => {
      const b = window.__body;
      const p = window.__game.player;
      b.stand(-2, -9);
      b.run(0.5);
      const standing = b.knee();
      b.key('KeyC', true);
      b.run(0.6);
      const crouched = b.knee();
      const ankle = p.mesh.legs[0].foot.getWorldPosition(p.pos.clone()).y - p.pos.y;
      b.key('KeyC', false);
      b.run(0.5);
      return { standing, crouched, ankle };
    });
    console.log('knees:', JSON.stringify(knees));
    if (knees.standing > 0.6) errors.push(`body: standing knee bent ${knees.standing.toFixed(2)} rad`);
    if (knees.crouched < 1.2) errors.push(`body: crouched knee only bent ${knees.crouched.toFixed(2)} rad`);
    if (Math.abs(knees.ankle - 0.035) > 0.05) errors.push(`body: crouching lifted the foot (ankle at ${knees.ankle.toFixed(3)})`);

    // 3) the leap: the knees load, the arc is the old arc, the landing folds the knees
    const leap = await page.evaluate(() => {
      const b = window.__body;
      const g = window.__game;
      const p = g.player;
      b.stand(-2, -9);
      b.run(0.3);
      const y0 = p.pos.y;
      b.key('Space', true);
      let t = 0;
      let left = -1;
      let peak = 0;
      while (t < 2) {
        p.update(1 / 60, 0, g.colliders);
        t += 1 / 60;
        if (p.airborne) {
          if (left < 0) left = t;
          peak = Math.max(peak, p.pos.y - y0);
        } else if (left >= 0) break;
      }
      b.key('Space', false);
      b.run(0.07);
      const landing = b.knee();
      b.run(0.8);
      return { left, peak, air: t - left, landing, after: b.knee() };
    });
    console.log('leap:', JSON.stringify(leap));
    if (!(leap.left > 0.05 && leap.left < 0.2)) errors.push(`body: the leap left the ground after ${leap.left.toFixed(3)}s, expected a short wind-up`);
    if (!(leap.peak > 0.7 && leap.peak < 0.95)) errors.push(`body: leap peaked at ${leap.peak.toFixed(2)}, expected ~0.8`);
    if (leap.landing < leap.after + 0.3) errors.push(`body: landing did not fold the knees (${leap.landing.toFixed(2)} vs ${leap.after.toFixed(2)} at rest)`);
    await pause();

    // 4) a wall takes the speed: run at the hovel's shut door and stand against it
    const wall = await page.evaluate(() => {
      const b = window.__body;
      const p = window.__game.player;
      b.stand(-5.5, 1.48);
      b.key('KeyW', true);
      b.run(1.0, Math.PI / 2); // yaw π/2 heads toward -x
      const out = { speed: b.speed(), x: p.pos.x };
      b.key('KeyW', false);
      return out;
    });
    console.log('wall:', JSON.stringify(wall));
    if (wall.speed > 0.6) errors.push(`body: still doing ${wall.speed.toFixed(2)} against a wall`);
    if (Math.abs(wall.x + 6.95) > 0.06) errors.push(`body: the wall left him at x ${wall.x.toFixed(2)}`);
    await pause();

    // 5) the roll: same reach as ever, safe throughout, and he ends upright
    const roll = await page.evaluate(() => {
      const b = window.__body;
      const g = window.__game;
      const p = g.player;
      b.stand(-2, -9);
      b.run(0.2);
      const z0 = p.pos.z;
      for (const down of [true, false, true, false]) b.key('KeyW', down); // the double-tap
      p.update(1 / 60, 0, g.colliders);
      const out = { mode: p.mode, safe: p.invulnerable };
      let t = 0;
      while (p.mode === 'roll' && t < 2) {
        p.update(1 / 60, 0, g.colliders);
        t += 1 / 60;
      }
      out.reach = Math.abs(p.pos.z - z0);
      b.run(0.8);
      out.tilt = Math.abs(Math.sin(p.mesh.roller.rotation.x / 2)); // 0 when upright, whole turns ignored
      out.safeAfter = p.invulnerable;
      return out;
    });
    console.log('roll:', JSON.stringify(roll));
    if (roll.mode !== 'roll' || !roll.safe) errors.push(`body: double-tap gave mode ${roll.mode}, invulnerable ${roll.safe}`);
    if (!(roll.reach > 3.6 && roll.reach < 4.6)) errors.push(`body: roll carried ${roll.reach.toFixed(2)}, expected ~4.05`);
    if (roll.tilt > 0.15) errors.push(`body: he did not come back upright out of the roll (${roll.tilt.toFixed(2)})`);
    if (roll.safeAfter) errors.push('body: still invulnerable after the roll');
    await pause();

    // 6) feet: at a run, the ground must not slide away under a planted foot.
    // The ball of each foot is followed; "planted" is within a hair of the
    // ground's plane under him (0.055 is the sole below the ankle, 0.11 the
    // ball ahead of it — RIG.ball in playerMesh.js).
    const feet = await page.evaluate(() => {
      const b = window.__body;
      const g = window.__game;
      const p = g.player;
      b.stand(-2, -9);
      b.key('KeyW', true);
      b.run(0.8);
      const ballOf = (i) => {
        const f = p.mesh.legs[i].foot;
        f.updateWorldMatrix(true, false);
        return p.pos.clone().set(0, -0.055, 0.11).applyMatrix4(f.matrixWorld);
      };
      const lifted = (at) => at.y - (p.pos.y + p.slope.x * (at.x - p.pos.x) + p.slope.z * (at.z - p.pos.z));
      let slid = 0;
      let covered = 0;
      const was = [ballOf(0), ballOf(1)];
      const wasLifted = was.map(lifted);
      for (let i = 0; i < 240; i++) {
        const px = p.pos.x;
        const pz = p.pos.z;
        p.update(1 / 240, 0, g.colliders);
        const moved = Math.hypot(p.pos.x - px, p.pos.z - pz);
        for (let f = 0; f < 2; f++) {
          const now = ballOf(f);
          const up = lifted(now);
          if (up < 0.012 && wasLifted[f] < 0.012) {
            slid += Math.hypot(now.x - was[f].x, now.z - was[f].z);
            covered += moved;
          }
          was[f] = now;
          wasLifted[f] = up;
        }
      }
      b.key('KeyW', false);
      // and nothing in the rig has gone to NaN after all of the above
      let sound = true;
      p.mesh.group.traverse((o) => {
        if (![o.rotation.x, o.rotation.y, o.rotation.z, o.position.x, o.position.y, o.position.z].every(Number.isFinite)) sound = false;
      });
      return { skate: slid / Math.max(covered, 1e-6), covered, sound };
    });
    console.log('feet:', JSON.stringify(feet));
    if (feet.covered < 0.5) errors.push('body: no foot was ever planted during the run');
    if (feet.skate > 0.25) errors.push(`body: planted feet skate ${(feet.skate * 100).toFixed(0)}% of the ground covered`);
    if (!feet.sound) errors.push('body: a joint went non-finite');

    // 7) feet are heard: a run reports each footfall, standing reports none, a leap reports one landing
    const heard = await page.evaluate(() => {
      const b = window.__body;
      const p = window.__game.player;
      const stepWas = p.onFootstep;
      const landWas = p.onLand;
      const steps = [];
      const lands = [];
      p.onFootstep = (w) => steps.push(w);
      p.onLand = (v) => lands.push(v);
      b.stand(-2, -9);
      b.run(1.0);
      const standing = steps.length;
      b.key('KeyA', true);
      b.run(0.5);
      steps.length = 0;
      b.run(2.0);
      const running = steps.length;
      const weights = [Math.min(...steps), Math.max(...steps)];
      b.key('KeyA', false);
      b.run(0.6);
      steps.length = 0;
      b.key('Space', true);
      b.run(1.0);
      b.key('Space', false);
      p.onFootstep = stepWas;
      p.onLand = landWas;
      return { standing, running, weights, inAir: steps.length, lands };
    });
    console.log('heard:', JSON.stringify(heard));
    if (heard.standing !== 0) errors.push(`body: ${heard.standing} footfalls while standing still`);
    if (!(heard.running >= 6 && heard.running <= 10)) errors.push(`body: ${heard.running} footfalls in 2s of running, expected ~8`);
    if (!(heard.weights[0] > 0 && heard.weights[1] <= 1)) errors.push(`body: footfall weights ${heard.weights} out of range`);
    if (heard.lands.length !== 1 || !(heard.lands[0] > 3)) errors.push(`body: landings heard ${JSON.stringify(heard.lands)}, expected one hard one`);
    await pause();

    // 8) the swings chain: chop, backhand, sweep, round again — and a pause starts over.
    // Each one still counts its hit (the dummy is out of reach here, so stamina tells).
    const chain = await page.evaluate(() => {
      const b = window.__body;
      const g = window.__game;
      const p = g.player;
      b.stand(-2, -9);
      const before = g.getState().stamina.current;
      const kinds = [];
      for (let i = 0; i < 4; i++) {
        p.attack();
        kinds.push(p.swing);
        b.run(0.45);
      }
      b.run(1.2); // the chain goes cold
      p.attack();
      kinds.push(p.swing);
      b.run(0.6);
      return { kinds, spent: before - g.getState().stamina.current, mode: p.mode };
    });
    console.log('chain:', JSON.stringify(chain));
    if (chain.kinds.join() !== '0,1,2,0,0') errors.push(`body: swings ran ${chain.kinds.join()}, expected 0,1,2,0 then 0 after a pause`);
    if (chain.spent !== 25) errors.push(`body: five swings spent ${chain.spent} stamina, expected 25`);
    if (chain.mode !== 'normal') errors.push(`body: left in mode ${chain.mode} after the swings`);

    // mid-stride, side-on, for eyeballing
    await page.evaluate(() => {
      window.__body.stand(-2, -9);
      window.__game.orbitCam.setView(Math.PI / 2, 0.12, 3.4);
    });
    await pause();
    await page.keyboard.down('KeyW');
    await new Promise((r) => setTimeout(r, 900));
    await page.screenshot({ path: 'scripts/smoke-body.png' });
    await page.keyboard.up('KeyW');
  } else if (scenario === 'hearth') {
    // By the fire: stood still near it for sitDelay he sits to warm himself;
    // any key, a click or a bite gets him up. Stepped by hand at a fixed rate,
    // like `body`, so the numbers don't hang on the renderer's frame rate.
    await page.evaluate(() => {
      const g = window.__game;
      const p = g.player;
      const DT = 1 / 60;
      const fire = { x: -4.6, z: 6.2 }; // LAYOUT.campfire
      window.__hearth = {
        key: (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code })),
        run: (seconds) => {
          for (let i = 0; i < Math.round(seconds / DT); i++) p.update(DT, 0, g.colliders);
        },
        stand: (x, z) => {
          p.respawn(x, z);
          p.update(DT, 0, g.colliders);
        },
        fireDist: () => Math.hypot(p.pos.x - fire.x, p.pos.z - fire.z),
        // how far he faces from the fire, radians
        offFire: () => {
          let d = Math.abs(Math.atan2(fire.x - p.pos.x, fire.z - p.pos.z) - p.facing) % (Math.PI * 2);
          return d > Math.PI ? Math.PI * 2 - d : d;
        },
        speed: () => Math.hypot(p.vel.x, p.vel.y),
      };
    });
    const pause = () => new Promise((r) => setTimeout(r, 350));

    // 1) stood still near the fire: nothing at first, sat after the delay
    const sat = await page.evaluate(() => {
      const h = window.__hearth;
      const p = window.__game.player;
      h.stand(-3.0, 6.9); // ~1.75 from the fire's middle, his back half to it
      h.run(1.5);
      const early = p.mode;
      h.run(0.7);
      const after = p.mode;
      h.run(1.2);
      return {
        early, after, sit01: p.sit01,
        waist: p.mesh.roller.position.y,
        knee: p.mesh.legs[0].shin.rotation.x,
        offFire: h.offFire(), dist: h.fireDist(),
        stick: p.mesh.weapon.parent === p.mesh.slot, // still in the fist?
        laid: (() => {
          // laid down: shown, on the ground at his side, lying flat
          const w = p.mesh.weapon;
          const at = w.getWorldPosition(new w.position.constructor());
          const up = new w.position.constructor(0, 1, 0).transformDirection(w.matrixWorld);
          return {
            shown: w.visible && w.parent.visible,
            off: Math.hypot(at.x - p.pos.x, at.z - p.pos.z),
            height: at.y - p.pos.y, // the ground by the fire is near level
            tilt: Math.abs(up.y),
          };
        })(),
      };
    });
    console.log('sat:', JSON.stringify(sat));
    if (sat.early !== 'normal') errors.push(`hearth: sat down after only 1.5s (${sat.early})`);
    if (sat.after !== 'sit') errors.push(`hearth: still ${sat.after} after 2.2s by the fire`);
    if (sat.sit01 < 0.99) errors.push(`hearth: only ${sat.sit01.toFixed(2)} of the way down`);
    if (sat.waist > 0.3) errors.push(`hearth: waist ${sat.waist.toFixed(2)} high — not sat on the ground`);
    if (sat.knee < 1.4) errors.push(`hearth: knee bent ${sat.knee.toFixed(2)}, expected knees drawn up`);
    if (sat.offFire > 0.15) errors.push(`hearth: facing ${sat.offFire.toFixed(2)} rad off the fire`);
    if (sat.stick) errors.push('hearth: still holding the stick while sat');
    if (!sat.laid.shown) errors.push('hearth: the stick vanished instead of being laid down');
    if (sat.laid.off > 0.8) errors.push(`hearth: stick laid ${sat.laid.off.toFixed(2)} away, not beside him`);
    if (sat.laid.height < -0.1 || sat.laid.height > 0.2) errors.push(`hearth: stick ${sat.laid.height.toFixed(2)} above the ground`);
    if (sat.laid.tilt > 0.1) errors.push(`hearth: stick not lying flat (tilt ${sat.laid.tilt.toFixed(2)})`);

    // 2) eyeball him sat there, side-on, the fire in shot
    await page.evaluate(() => window.__game.orbitCam.setView(-0.5, 0.18, 3.6));
    await new Promise((r) => setTimeout(r, 1500));
    await page.screenshot({ path: 'scripts/smoke-hearth.png' });

    // 3) W gets him up — slowly at first, then he walks on
    const rose = await page.evaluate(() => {
      const h = window.__hearth;
      const p = window.__game.player;
      h.key('KeyW', true);
      h.run(0.1);
      const mode = p.mode;
      const rising = h.speed();
      h.run(0.6);
      const walking = h.speed();
      h.key('KeyW', false);
      h.run(0.5);
      return { mode, rising, walking, sit01: p.sit01, stick: p.mesh.weapon.visible && p.mesh.weapon.parent === p.mesh.slot };
    });
    console.log('rose:', JSON.stringify(rose));
    if (rose.mode !== 'normal') errors.push(`hearth: W left him ${rose.mode}`);
    if (rose.rising > 1) errors.push(`hearth: ${rose.rising.toFixed(2)} pace while still getting up`);
    if (rose.walking < 3) errors.push(`hearth: only ${rose.walking.toFixed(2)} pace once up`);
    if (rose.sit01 !== 0) errors.push(`hearth: sit01 ${rose.sit01} once up and walking`);
    if (!rose.stick) errors.push('hearth: stick not back in hand');
    await pause();

    // 4) the spawn (2.2 away) is not near enough; too close he shuffles back;
    // a click and a bite both get him up, the click without a swing
    const rest = await page.evaluate(() => {
      const h = window.__hearth;
      const g = window.__game;
      const p = g.player;
      h.stand(-5, 4);
      h.run(3);
      const atSpawn = p.mode;
      h.stand(-4.6, 7.3); // 1.1 out, at the ring's edge
      h.run(3.2);
      const closeMode = p.mode;
      const closeDist = h.fireDist();
      const stamina = g.getState().stamina.current;
      p.attack();
      const clicked = p.mode;
      const spent = stamina - g.getState().stamina.current;
      h.run(3.2);
      const again = p.mode;
      p.takeDamage(1, p.pos.x + 1, p.pos.z);
      return { atSpawn, closeMode, closeDist, clicked, spent, again, bitten: p.mode };
    });
    console.log('rest:', JSON.stringify(rest));
    if (rest.atSpawn !== 'normal') errors.push(`hearth: sat down at the spawn (${rest.atSpawn})`);
    if (rest.closeMode !== 'sit') errors.push(`hearth: did not sit at the ring's edge (${rest.closeMode})`);
    if (rest.closeDist < 1.4) errors.push(`hearth: sat ${rest.closeDist.toFixed(2)} from the flames, expected a shuffle back`);
    if (rest.clicked !== 'normal' || rest.spent !== 0) errors.push(`hearth: click left him ${rest.clicked}, spent ${rest.spent}`);
    if (rest.again !== 'sit') errors.push('hearth: did not sit again after standing');
    if (rest.bitten !== 'normal') errors.push(`hearth: a bite left him ${rest.bitten}`);
  } else if (scenario === 'house') {
    // 1) closed door bars the gap: stand in the doorway, get pushed back out
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -7.33; // doorway gap (door collider spans x -7.42..-7.3)
      g.player.pos.z = 1.48;
    });
    await new Promise((r) => setTimeout(r, 300));
    const barred = await page.evaluate(() => window.__game.player.pos.x);
    console.log(`closed door: pushed to x=${barred.toFixed(2)}`);
    if (barred < -6.96) errors.push(`house: closed door let the player stand in the gap (x ${barred.toFixed(2)})`);

    // 2) open it with the real interact key, then stand in the gap freely
    await page.keyboard.press('KeyE'); // pushed-out spot is still within door radius
    await new Promise((r) => setTimeout(r, 200));
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -7.33;
      g.player.pos.z = 1.48;
    });
    await new Promise((r) => setTimeout(r, 300));
    const open = await page.evaluate(() => ({ x: window.__game.player.pos.x, open: window.__game.door.isOpen }));
    console.log(`open door: ${JSON.stringify(open)}`);
    if (!open.open) errors.push('house: E near the door did not open it');
    if (Math.abs(open.x + 7.33) > 0.05) errors.push(`house: open doorway still pushed the player (x ${open.x.toFixed(2)})`);

    // 2b) the peg rack by the door holds every weapon not in hand: E opens
    //     it; with the cudgel and quarterstaff owned, all three are listed;
    //     "Hang up" empties the hands (no swing, no stamina) and puts the stick
    //     on its pegs beside the others, saved; "Take up" puts one in hand
    await page.evaluate(() => {
      const g = window.__game;
      g.getState().shop.owned.push('cudgel', 'quarterstaff'); // so the rack has all three to hold
      g.player.pos.x = -7.95; // local (1.05, 0.3): the floor before the rack
      g.player.pos.z = 2.3;
    });
    await page.waitForFunction(() => document.getElementById('interact-prompt').textContent.includes('weapon rack'), { timeout: 4000 }).catch(() => {});
    const rackPrompt = await page.evaluate(() => document.getElementById('interact-prompt').textContent);
    console.log(`rack prompt: ${rackPrompt}`);
    if (!rackPrompt.includes('the weapon rack')) errors.push(`house: the rack was not offered ("${rackPrompt}")`);
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 300));
    const rackPanel = await page.evaluate(() => ({
      open: !document.getElementById('rack-panel').classList.contains('hidden'),
      rows: document.querySelectorAll('#rack-body .deed').length,
      takeUp: document.querySelectorAll('#rack-body [data-wield]').length,
    }));
    console.log(`rack panel: ${JSON.stringify(rackPanel)}`);
    if (!rackPanel.open || rackPanel.rows !== 3 || rackPanel.takeUp !== 2) errors.push(`house: the rack panel -> ${JSON.stringify(rackPanel)}`);
    await page.click('#rack-body [data-hang]');
    await new Promise((r) => setTimeout(r, 200));
    const allUp = await page.evaluate(() => document.querySelectorAll('#rack-body [data-wield]').length);
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));
    const before = await page.evaluate(() => window.__game.getState().stamina.current);
    await page.keyboard.press('KeyF');
    await new Promise((r) => setTimeout(r, 300));
    const hung = await page.evaluate(() => {
      const g = window.__game;
      const saved = JSON.parse(localStorage.getItem('crownbound_save'));
      return { unarmed: g.player.unarmed, saved: !!saved.chest.hungUp, mode: g.player.mode, stamina: g.getState().stamina.current };
    });
    console.log(`hung up: ${JSON.stringify({ allUp, ...hung })}`);
    if (allUp !== 3) errors.push(`house: with all hung up, ${allUp} of 3 offered to take up`);
    if (!hung.unarmed || !hung.saved) errors.push(`house: "Hang up" did not empty his hands (${JSON.stringify(hung)})`);
    if (hung.mode === 'attack' || hung.stamina !== before) errors.push(`house: empty hands still swung (${JSON.stringify(hung)})`);
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -8.4; // stood off to the side, so the rack is in view past him
      g.player.pos.z = 1.75;
      g.player.facing = 0.6;
      g.orbitCam.setView(Math.PI + 0.75, 0.25, 3);
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: 'scripts/smoke-rack.png' });
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -7.95;
      g.player.pos.z = 2.3;
    });
    await page.waitForFunction(() => document.getElementById('interact-prompt').textContent.includes('weapon rack'), { timeout: 4000 }).catch(() => {});
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 300));
    await page.click('#rack-body [data-wield="cudgel"]');
    await new Promise((r) => setTimeout(r, 200));
    const down = await page.evaluate(() => ({
      unarmed: window.__game.player.unarmed,
      saved: !!JSON.parse(localStorage.getItem('crownbound_save')).chest.hungUp,
      wielded: window.__game.getState().chest.wielded,
      damage: window.__game.player.attackDamage,
    }));
    console.log(`taken down: ${JSON.stringify(down)}`);
    if (down.unarmed || down.saved || down.wielded !== 'cudgel' || down.damage !== 2) errors.push(`house: "Take up" the cudgel -> ${JSON.stringify(down)}`);
    await page.click('#rack-body [data-wield="stick"]'); // the stick back in hand for what follows
    await new Promise((r) => setTimeout(r, 200));
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));


    //    middle can't be reached, so this once never offered sleep at all);
    //    tuck-in animation plays, wounds mend, the night is marked, you stand
    //    up by the cot
    await page.evaluate(() => {
      const g = window.__game;
      g.player.takeDamage(9, 0, 0);
      g.player.pos.x = -9.2; // local (-0.2, -0.4): the open floor at the cot's corner
      g.player.pos.z = 1.6;
    });
    let cotPrompt = '';
    for (let i = 0; i < 30 && !cotPrompt.includes('straw cot'); i++) {
      await new Promise((r) => setTimeout(r, 100));
      cotPrompt = await page.evaluate(() => document.getElementById('interact-prompt').textContent);
    }
    console.log('cot prompt:', JSON.stringify(cotPrompt));
    if (!cotPrompt.includes('straw cot')) errors.push(`house: cot prompt "${cotPrompt}"`);
    await page.keyboard.press('KeyE');
    // mid-nap: poll until he lies flat — the eased pose runs on frame dt, which
    // lags wall-clock under the software renderer, so a fixed delay is flaky
    let nap = { mode: '?', lying: 0 };
    for (let i = 0; i < 22 && nap.lying > -1.4; i++) {
      await new Promise((r) => setTimeout(r, 100));
      nap = await page.evaluate(() => ({
        mode: window.__game.player.mode,
        lying: window.__game.player.mesh.roller.rotation.x,
      }));
      if (nap.mode !== 'sleep') break; // respawned without ever lying down
    }
    await page.screenshot({ path: 'scripts/smoke-sleep.png' });
    console.log('mid-nap:', JSON.stringify(nap));
    if (nap.mode !== 'sleep') errors.push(`house: mid-nap mode ${nap.mode} != sleep`);
    if (nap.lying > -1.4) errors.push(`house: never lay down (roller.x ${nap.lying.toFixed(2)})`);
    await new Promise((r) => setTimeout(r, 2300));
    const slept = await page.evaluate(() => ({
      hp: window.__game.player.hp,
      sleep: window.__game.getState().sleep,
      x: window.__game.player.pos.x,
      z: window.__game.player.pos.z,
    }));
    console.log('after sleep:', JSON.stringify(slept));
    if (slept.hp !== 20) errors.push(`house: sleep left hp at ${slept.hp}`);
    // since the journal (2026-12-12) the cot marks no real bedtime: it heals, and nothing more
    if (slept.sleep.retiredAt !== undefined || slept.sleep.log.length) errors.push(`house: the cot marked a night (${JSON.stringify(slept.sleep)})`);
    if ((await seenToasts()).includes('bedtime')) errors.push('house: the cot still speaks of a bedtime noted');
    if (Math.hypot(slept.x + 9.3, slept.z - 1.4) > 1.0)
      errors.push(`house: woke at ${slept.x.toFixed(1)},${slept.z.toFixed(1)} not by the cot`);

    // 4) the sleep ledger on the wall opens the journal's Sleep page, and an older save's
    //    nights (the cot's, from before the journal) are read there beside a planned one;
    //    the old bookkeeping (a marked bedtime, the Well-Rested day) is dropped at the load
    const imported = await page.evaluate(() => {
      const g = window.__game;
      const copy = JSON.parse(g.exportSave());
      const day = (n, h) => new Date(Date.now() - n * 86400e3).toISOString().slice(0, 10) + `T${h}:00:00.000Z`;
      copy.sleep = {
        retiredAt: new Date(Date.now() - 8 * 3600e3).toISOString(),
        lastRewardDate: '2026-01-01',
        wellRestedDate: '2026-01-01',
        log: [{ bed: day(3, '04'), wake: day(3, '12'), verdict: 'dawn' }],
      };
      return g.importSave(JSON.stringify(copy));
    });
    if (!imported) errors.push('house: ledger save import refused');
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const vetted = await page.evaluate(() => window.__game.getState().sleep);
    console.log('vetted sleep:', JSON.stringify(vetted));
    if ('retiredAt' in vetted || 'lastRewardDate' in vetted || 'wellRestedDate' in vetted) errors.push('house: the old bedtime bookkeeping was kept');
    if (vetted.log.length !== 1) errors.push(`house: the old night was not kept (${vetted.log.length})`);
    const ledgerSpot = 'openPanel(ledger)';
    await page.evaluate(() => window.__game.openPanel('ledger')); // what E at the board on the wall calls
    await page.waitForFunction(() => window.__game.openJournalPage() === 'sleep', { timeout: 6000 }).catch(() => {});
    const ledgerRows = await page.evaluate(() => ({
      page: window.__game.openJournalPage(),
      rows: document.querySelectorAll('#journal-body [data-sleep-nights] .deed').length,
      text: document.querySelector('#journal-body [data-sleep-nights]')?.textContent ?? '',
      plan: !!document.querySelector('#journal-body [data-sleep-plan]'),
    }));
    console.log('ledger:', ledgerSpot, JSON.stringify(ledgerRows));
    if (ledgerRows.page !== 'sleep') errors.push(`house: the ledger (${ledgerSpot}) opened ${ledgerRows.page}, not the journal's Sleep page`);
    if (ledgerRows.rows !== 1 || !ledgerRows.text.includes('well rested')) errors.push(`house: the old night not shown on the Sleep page (${ledgerRows.rows})`);
    if (!ledgerRows.plan) errors.push('house: the Sleep page offers no plan to write');
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    // 6b) the chest by the cot: stand at its open corner, E lifts the lid and
    //     opens the Chest panel; Esc closes both (the market scenario
    //     covers what the chest holds)
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -9.2; // local (-0.2, -0.95): the chest's corner, against the -z wall
      g.player.pos.z = 1.05;
      g.orbitCam.setView(0, 0.6, 2); // looking past him at the chest
    });
    // poll: the software renderer can stall past a fixed wait on a fresh view
    let chestPrompt = '';
    for (let i = 0; i < 30 && !chestPrompt.includes('open the chest'); i++) {
      await new Promise((r) => setTimeout(r, 100));
      chestPrompt = await page.evaluate(() => document.getElementById('interact-prompt').textContent);
    }
    console.log('chest prompt:', JSON.stringify(chestPrompt));
    if (!chestPrompt.includes('open the chest')) errors.push(`house: chest prompt "${chestPrompt}"`);
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 400));
    const lidUp = await page.evaluate(() => ({
      lid: window.__game.chest.isOpen,
      panel: !document.getElementById('chest-panel').classList.contains('hidden'),
    }));
    if (!lidUp.lid || !lidUp.panel) errors.push(`house: E at the chest -> ${JSON.stringify(lidUp)}`);
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 200));
    if (await page.evaluate(() => window.__game.chest.isOpen)) errors.push('house: closing the panel left the lid up');

    // 7) interior screenshot: indoors camera should pull in under the rafters
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -8.6;
      g.player.pos.z = 1.1;
      g.orbitCam.setView(2.4, 0.3, 6); // far view; the indoor clamp must pull it in
    });
  } else if (scenario === 'exchequer') {
    // walk up to the counter: the prompt offers the table, E opens the
    // Treasury, Set writes state; screenshot frames the booth and clerk
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 4.8; // on the path side of the counter
      g.player.pos.z = 3.1;
    });
    const prompt = await promptOffered();
    console.log('prompt:', JSON.stringify(prompt));
    if (!prompt.includes('Exchequer')) errors.push(`exchequer: prompt "${prompt}" does not offer the table`);
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 300));
    const bank = await page.evaluate(() => {
      const opened = !document.getElementById('treasury-panel').classList.contains('hidden');
      const q = (sel) => document.querySelector(`#treasury-body ${sel}`);
      // an untouched ledger asks three questions, one at a time
      const asked = !!q('[data-w-goal]') && !q('[data-w-current]') && !q('[data-log-open]');
      let pace = '';
      if (asked) {
        // no buttons to pick from: what he saves for is typed, and is required
        const typed = !document.querySelector('#treasury-body [data-chip]') && q('[data-w-name]').type === 'text';
        q('[data-w-goal]').value = '20000';
        q('[data-w-next]').click(); // no name: refused, still on the first question
        const unnamed = !!q('[data-w-goal]');
        q('[data-w-goal]').value = '';
        q('[data-w-name]').value = 'The War Chest';
        q('[data-w-next]').click(); // no sum yet: refused, still on the first question
        const held = unnamed && !!q('[data-w-goal]');
        q('[data-w-name]').value = 'The War Chest';
        q('[data-w-goal]').value = '20000';
        q('[data-w-next]').click();
        q('[data-w-current]').value = '2500';
        q('[data-w-next]').click();
        q('[data-w-pledge]').value = '300';
        q('[data-w-pledge]').dispatchEvent(new Event('input'));
        pace = q('[data-w-pace]').textContent;
        q('[data-w-next]').click();
        const sealed = { ...window.__game.getState().treasury };
        // the ledger: the coffer, the figure, the track — and money put into savings today
        const shown = { coffer: !!q('.tr-coffer svg'), amount: q('.tr-amount')?.textContent, track: !!q('.tr-track') };
        q('[data-log-open="save"]').click();
        q('[data-log-amount]').value = '500';
        q('[data-log-note]').value = 'to the hoard';
        q('[data-log-set]').click();
        const d = new Date();
        const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const t = window.__game.getState().treasury;
        const laid = {
          current: t.current, month: window.__game.monthTally(month).saved, amount: q('.tr-amount')?.textContent,
          meter: q('.tr-month')?.textContent ?? '', todayRows: document.querySelectorAll('#treasury-body .tr-day .tr-entry').length,
        };
        // a recount is a correction: it moves the savings, not the month's saving
        q('[data-count-open]').click();
        q('[data-count-amount]').value = '3100';
        q('[data-count-set]').click();
        const t2 = window.__game.getState().treasury;
        return {
          opened, asked, typed, held, pace, sealed, shown,
          laidCurrent: laid.current, laid: laid.month, amountAfter: laid.amount,
          monthMeter: laid.meter.replace(/\s+/g, ' ').trim(), todayRows: laid.todayRows,
          recounted: t2.current, laidAfterRecount: window.__game.monthTally(month).saved,
        };
      }
      return { opened, asked };
    });
    console.log('exchequer:', JSON.stringify(bank));
    if (!bank.opened) errors.push('exchequer: E at the counter did not open the Treasury');
    if (!bank.asked) errors.push('exchequer: an untouched ledger did not open on its first question');
    else {
      if (!bank.typed) errors.push('exchequer: the goal is not typed into a text box (or preset buttons remain)');
      if (!bank.held) errors.push('exchequer: a goal with no name or no sum was let past the first question');
      if (!bank.pace.includes('59 months')) errors.push(`exchequer: pace "${bank.pace}" does not reckon 17,500 at 300 a month`);
      const s0 = bank.sealed;
      if (s0.current !== 2500 || s0.goal !== 20000 || s0.pledge !== 300 || s0.name !== 'The War Chest')
        errors.push(`exchequer: ledger sealed as ${s0.name}/${s0.current}/${s0.goal}/${s0.pledge} != The War Chest/2500/20000/300`);
      if (!bank.shown.coffer || !bank.shown.track || bank.shown.amount !== '2,500')
        errors.push(`exchequer: the ledger does not show coffer, track and 2,500 (${JSON.stringify(bank.shown)})`);
      if (bank.laidCurrent !== 3000 || bank.laid !== 500 || bank.amountAfter !== '3,000')
        errors.push(`exchequer: 500 laid in -> savings ${bank.laidCurrent}, month ${bank.laid}, shown ${bank.amountAfter}`);
      if (!bank.monthMeter.includes('kept')) errors.push(`exchequer: 500 laid against 300 pledged, yet the month reads "${bank.monthMeter}"`);
      if (bank.todayRows !== 1) errors.push(`exchequer: today's day book shows ${bank.todayRows} entries, not the one made`);
      if (bank.recounted !== 3100 || bank.laidAfterRecount !== 500)
        errors.push(`exchequer: recount -> savings ${bank.recounted}, month ${bank.laidAfterRecount} != 3100, 500`);
    }
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));
    // step back so the screenshot frames the whole booth and its clerk
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 5.9;
      g.player.pos.z = 1.3;
      g.orbitCam.setView(-0.4, 0.25, 3.5);
    });
  } else if (scenario === 'settings') {
    // Settings (Esc), where the Village Charter's post stood till 2026-12-02:
    // the post gone (no prompt, nothing solid, off the layout); Esc with nothing
    // open opens the settings (headless Chrome grants no pointer lock, so this
    // is the keydown path — the lock-loss path, camera.js setOnLockLost, is not
    // tried here); what is in them, How to Play's rules drawn live from config;
    // a fold kept open across a redraw; Esc and "Return to the game" shut them;
    // Esc with another panel open shuts only that; the Tome no longer carries them.
    // Since the journal (2026-12-12) there is no Quest Board in the settings or the
    // village: J opens the journal where he stands (deeds post, complete and come
    // down there, as on the board), Esc and J shut it, and E where the post stood
    // offers nothing and opens the journal.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`settings: ${what}`);
    };
    const which = () => page.evaluate(() => window.__game.openPanelId());
    const frames = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

    // 1) no post where it stood
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 1.2;
      g.player.pos.z = 1.4;
    });
    await frames();
    await wait(600);
    const where = await page.evaluate(() => {
      const g = window.__game;
      const p = document.getElementById('interact-prompt');
      return {
        prompt: p.classList.contains('hidden') ? '' : p.textContent,
        solid: g.colliders.some((c) => Math.hypot(c.x - 1.2, c.z - 0.4) < 0.05),
        layout: 'charter' in g.layout.LAYOUT,
      };
    });
    console.log('where the post stood:', JSON.stringify(where));
    want(!where.prompt, `something is offered where the post stood: "${where.prompt}"`);
    want(!where.solid && !where.layout, `the post is still solid or on the layout ${JSON.stringify(where)}`);

    // 2) Esc with nothing open: the settings, the keys let go
    await page.keyboard.press('Escape');
    want(await page.waitForFunction(() => window.__game.openPanelId() === 'settings', { timeout: 15000, polling: 200 }).then(() => true, () => false), `Esc opened "${await which()}", not the settings`);
    const st = await page.evaluate(() => {
      const g = window.__game;
      const C = g.CONFIG;
      const body = document.getElementById('settings-body');
      const text = body.textContent;
      const rules = body.querySelector('[data-rules]')?.textContent ?? '';
      return {
        shown: !document.getElementById('settings-panel').classList.contains('hidden'),
        title: document.querySelector('#settings-panel h1').textContent,
        enabled: g.player.isEnabled(),
        feels: body.querySelectorAll('[data-feel]').length,
        resume: !!body.querySelector('[data-resume]'),
        board: !body.querySelector('[data-board]') && !/Quest Board/.test(text),
        // How to Play sends him to the Journal tab, and no key of its own is named for it
        anywhere: /You keep a journal: press Esc and open the Journal tab/.test(rules) && !/\bJ\b/.test(text) && !/with nothing near/.test(text),
        noSage: !body.querySelector('[data-sage-line], [data-sage-cost], [data-sage-key], [data-sage-set], [data-sage-clear], input[type="password"]'),
        scribe: !!body.querySelector('[data-export]') && !!body.querySelector('[data-import-pick]'),
        world: body.querySelector('[data-world]')?.dataset.world,
        folds: [...body.querySelectorAll('details[data-fold]')].map((d) => `${d.dataset.fold}:${d.open}`).join(),
        keys: /left click or F/.test(text) && /these settings/.test(text),
        sections: body.querySelectorAll('[data-rules] .sheet-section').length,
        daily: rules.includes(`+${C.rewards.daily.xpPer15} XP for every 15 minutes`),
        caps: rules.includes(`${C.stamina.baseCap}`) && rules.includes(`${C.stamina.questCap}`),
        king: rules.includes(`${C.ranks[C.ranks.length - 1].totalLevels}`),
        market: !/peddler/i.test(rules) && rules.includes('Your Things'),
        charter: /Charter/.test(text),
        dummy: rules.includes('pays no XP') && !/Athleticism XP/.test(rules) && !('dummy' in C),
        // The Five Masters: the two tabs (Settings shown), How to Play's masters (each named as CONFIG names them),
        // the keys 1 to 6 set on the Character page — and the workshop under the glade never named
        tabs: [...body.querySelectorAll('[data-tab]')].map((b) => `${b.dataset.tab}:${b.textContent}${b.classList.contains('chosen') ? '*' : ''}`).join(),
        mastersHead: body.querySelector('[data-rules] [data-rules-paths] h2')?.textContent,
        masters: [...body.querySelectorAll('[data-rules] [data-rules-paths] [data-rules-master]')].map((r) => {
          const m = C.masters[r.dataset.rulesMaster];
          return `${r.dataset.rulesMaster}:${!!m && r.textContent.includes(`${m.honor} ${m.name}`)}`;
        }).join(),
        keysPage: [...body.querySelectorAll('[data-fold="keys"] .kv')].some((r) => /^1 to 6/.test(r.textContent) && r.textContent.includes('Character page (Esc)')),
        workshop: /workshop/i.test(rules),
      };
    });
    console.log('settings:', JSON.stringify(st));
    want(st.tabs === 'settings:Settings*,character:Character,journal:Journal', `the tabs stand ${st.tabs}`);
    want(st.mastersHead === MASTERS_HEAD, `How to Play's masters are headed "${st.mastersHead}"`);
    want(st.masters === MASTER_ORDER.map((id) => `${id}:true`).join(), `How to Play's masters' rows: ${st.masters}`);
    want(st.keysPage, 'the keys row for 1 to 6 does not send him to the Character page');
    want(!st.workshop, 'How to Play names the workshop (it is shown only to Master Gervase’s squire)');
    want(st.shown && st.title === 'Settings' && !st.enabled, `the panel ${JSON.stringify({ shown: st.shown, title: st.title, enabled: st.enabled })}`);
    want(st.feels === 3 && st.resume && st.board && st.anywhere && st.noSage && st.scribe && st.world === 'test', `what is in it ${JSON.stringify(st)}`);
    want(st.folds === 'keys:false,rules:false', `the folds stand ${st.folds}`);
    want(st.keys, 'the keys are not listed (or Esc is not named)');
    want(st.sections >= 8, `How to Play has only ${st.sections} sections`);
    want(st.daily && st.caps && st.king, 'the rules are not drawn from config');
    want(st.market, 'How to Play still speaks of the peddler, or has no Your Things section');
    want(!st.charter, 'the settings still speak of the Charter');
    want(st.dummy, 'How to Play still says the dummy pays Athleticism XP, or no longer says it pays no XP');

    // 3) How to Play unfolds, and stays unfolded across a redraw (a feel chosen)
    await page.click('#settings-body [data-fold="rules"] summary');
    const before = await page.evaluate(() => document.querySelector('#settings-body [data-feel].chosen')?.dataset.feel);
    const other = await page.evaluate((was) => [...document.querySelectorAll('#settings-body [data-feel]')].find((b) => b.dataset.feel !== was).dataset.feel, before);
    await page.click(`#settings-body [data-feel="${other}"]`);
    await wait(200);
    const kept = await page.evaluate(() => ({
      open: document.querySelector('#settings-body [data-fold="rules"]').open,
      chosen: document.querySelector('#settings-body [data-feel].chosen')?.dataset.feel,
    }));
    want(kept.open && kept.chosen === other, `a feel chosen: ${JSON.stringify(kept)}`);
    await page.click(`#settings-body [data-feel="${before}"]`); // put back as it was
    await wait(200);
    await page.evaluate(() => (document.getElementById('settings-panel').scrollTop = 0));
    await page.screenshot({ path: 'scripts/smoke-settings.png' });

    // 3b) the Character tab beside Settings: a click shows his page, the panel takes its name, the game still paused
    await page.click('#settings-body [data-tab="character"]');
    want(await page.waitForFunction(() => !!document.querySelector('#settings-body [data-character] [data-ch-name]'), { timeout: 15000, polling: 300 }).then(() => true, () => false), 'the Character tab did not draw his page');
    const sheet = await page.evaluate(() => {
      const g = window.__game;
      const body = document.getElementById('settings-body');
      return {
        title: document.querySelector('#settings-panel h1').textContent,
        chosen: body.querySelector('[data-tab].chosen')?.dataset.tab,
        name: body.querySelector('[data-ch-name]')?.textContent === (g.folk.heroName() || 'No name yet'),
        rank: body.querySelector('[data-ch-rank]')?.textContent.includes(g.getState().rank),
        // a blank save has no mentor: the five masters are shown, each where he trains
        masters: body.querySelectorAll('[data-ch-masters] [data-master]').length,
        settingsGone: !body.querySelector('[data-feel], [data-fold]'),
        resume: !!body.querySelector('[data-resume]'),
        enabled: g.player.isEnabled(),
      };
    });
    console.log('character tab:', JSON.stringify(sheet));
    want(sheet.title === 'Character' && sheet.chosen === 'character', `the Character tab shows "${sheet.title}" (${sheet.chosen} chosen)`);
    want(sheet.name && sheet.rank && sheet.masters === MASTER_ORDER.length && sheet.settingsGone && sheet.resume && !sheet.enabled, `the Character page ${JSON.stringify(sheet)}`);

    // 4) Esc shuts them and hands back the keys; opened again, they open on Settings with the folds shut
    await page.keyboard.press('Escape');
    await wait(300);
    want((await which()) === null && (await page.evaluate(() => window.__game.player.isEnabled())), `Esc left "${await which()}" open`);
    await page.keyboard.press('Escape');
    await wait(300);
    want((await which()) === 'settings', 'a second Esc did not open them again');
    const reopened = await page.evaluate(() => ({ chosen: document.querySelector('#settings-body [data-tab].chosen')?.dataset.tab, title: document.querySelector('#settings-panel h1').textContent }));
    want(reopened.chosen === 'settings' && reopened.title === 'Settings', `opened afresh on the "${reopened.chosen}" tab ("${reopened.title}"), not Settings`);
    want(!(await page.evaluate(() => document.querySelector('#settings-body [data-fold="rules"]')?.open ?? true)), 'How to Play was still unfolded on opening afresh');

    // 5) "Return to the game" shuts them
    await page.click('#settings-body [data-resume]');
    await wait(300);
    want((await which()) === null && (await page.evaluate(() => window.__game.player.isEnabled())), `"Return to the game" left "${await which()}"`);

    // 5b) the Journal tab of the Esc panel: the journal, where he stands, on its Deeds page — the board
    // as it was (deeds post, complete and come down with the same pay and the same save)
    const stood = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => window.__game.openPanelId() === 'settings', { timeout: 6000 }).catch(() => {});
    await page.click('#settings-body [data-tab="journal"]');
    await page.waitForFunction(() => window.__game.openPanelId() === 'journal', { timeout: 6000 }).catch(() => {});
    const fromJ = await page.evaluate(() => {
      const g = window.__game;
      const body = document.getElementById('journal-body');
      return {
        which: g.openPanelId(),
        page: g.openJournalPage(),
        shown: !document.getElementById('journal-panel').classList.contains('hidden'),
        settingsHidden: document.getElementById('settings-panel').classList.contains('hidden'),
        title: document.querySelector('#journal-panel h1').textContent,
        top: [...document.querySelectorAll('#journal-top [data-tab]')].map((t) => `${t.dataset.tab}:${t.textContent}${t.classList.contains('chosen') ? '*' : ''}`).join(),
        resume: !!document.querySelector('#journal-top [data-resume]'),
        still: document.getElementById('journal-panel').classList.contains('tab-switch'),
        full: document.getElementById('journal-panel').getBoundingClientRect().width >= window.innerWidth - 2,
        tabs: [...document.querySelectorAll('#journal-tabs [data-journal-page]')].map((t) => `${t.dataset.journalPage}:${t.textContent}${t.classList.contains('chosen') ? '*' : ''}`).join(),
        hint: document.querySelector('#journal-panel .panel-hint').textContent,
        weekly: body.textContent.includes('Weekly Bounty'),
        monthly: body.textContent.includes('Monthly Campaign'),
        calendar: !!body.querySelector('[data-cal]'),
        enabled: g.player.isEnabled(),
        x: g.player.pos.x,
        z: g.player.pos.z,
      };
    });
    console.log('the journal by its tab:', JSON.stringify(fromJ));
    want(fromJ.which === 'journal' && fromJ.page === 'deeds' && fromJ.shown && fromJ.settingsHidden && !fromJ.enabled, `the Journal tab opened ${JSON.stringify(fromJ)}`);
    want(fromJ.title === 'Journal' && fromJ.top === 'settings:Settings,character:Character,journal:Journal*' && fromJ.resume, `the journal's row of tabs ${JSON.stringify(fromJ)}`);
    want(fromJ.still && fromJ.full, `the journal is not drawn in the settings' place (still ${fromJ.still}, full ${fromJ.full})`);
    want(fromJ.tabs === 'deeds:Deeds*,diary:Daily Journal,sleep:Sleep,vow:The Vow', `the journal's tabs stand ${fromJ.tabs}`);
    want(fromJ.weekly && fromJ.monthly && fromJ.calendar, 'the journal\'s Deeds page is not the full board');
    want(/Esc to return to the game/.test(fromJ.hint), `the journal's hint "${fromJ.hint}"`);
    want(Math.hypot(fromJ.x - stood.x, fromJ.z - stood.z) < 0.05, 'opening the journal moved him');
    await page.screenshot({ path: 'scripts/smoke-settings-board.png' });

    await setDeed('Settings lift', { hour: 8, where: 'the gym' });
    await completeDeed(0);
    await fill('#journal-body [data-kind="weekly"] [data-input]', 'Stack the wood');
    await page.click('#journal-body [data-kind="weekly"] [data-post]');
    await page.click('#journal-body [data-kind="weekly"] [data-strike]');
    const weeklyDown = await page.evaluate(() => window.__game.getState().quests.weekly.text);
    want(weeklyDown === '', `taking the bounty down left "${weeklyDown}"`);
    await fill('#journal-body [data-kind="weekly"] [data-input]', 'Stack the wood');
    await page.click('#journal-body [data-kind="weekly"] [data-post]');
    await page.click('#journal-body [data-kind="weekly"] [data-complete]');
    await page.click('#journal-body [data-kind="weekly"] [data-pick="int"]');
    await page.click('#journal-body [data-kind="weekly"] [data-pick-done]');
    await fill('#journal-body [data-kind="monthly"] [data-input]', 'A long campaign');
    await page.click('#journal-body [data-kind="monthly"] [data-post]');
    await page.click('#journal-body [data-kind="monthly"] [data-strike]');
    await setDeed('A spare deed', { hour: 10 });
    await page.click('[data-deed="1"]');
    await page.click('[data-deed-detail="1"] [data-strike]');
    const paid = await page.evaluate(() => {
      const g = window.__game;
      const s = g.getState();
      const C = g.CONFIG;
      const saved = JSON.parse(localStorage.getItem('crownbound_save'));
      const deeds = s.quests.daily.deeds;
      return {
        text: deeds[0]?.text,
        done: deeds[0]?.completed,
        where: deeds[0]?.where,
        spare: deeds.some((d) => d.text === 'A spare deed'),
        xp: s.stats.ath.xp,
        int: s.stats.int.xp,
        intLevel: s.stats.int.level,
        coins: s.coins,
        weekly: s.quests.weekly.text,
        weeklyDone: s.quests.weekly.completed,
        monthly: s.quests.monthly.text,
        wantDaily: C.rewards.daily.xpPer15 * ((deeds[0]?.mins ?? C.rewards.daily.minutes) / C.quests.quarter),
        // a weekly's XP can cross a level: the next level costs xpPerLevel × the level it leaves
        wantInt: (() => {
          let level = 1;
          let left = C.rewards.weekly.xp;
          while (left >= C.xpPerLevel * level) {
            left -= C.xpPerLevel * level;
            level += 1;
          }
          return { level, xp: left };
        })(),
        wantCoins: C.rewards.daily.coins + C.rewards.weekly.coins,
        savedDone: saved.quests.daily.deeds[0]?.completed === true,
        savedWeekly: saved.quests.weekly.text,
        savedCoins: saved.coins,
      };
    });
    console.log('paid from settings:', JSON.stringify(paid));
    want(paid.done && paid.text === 'Settings lift' && paid.where === 'the gym', `the daily ${JSON.stringify(paid)}`);
    want(!paid.spare, 'taking a deed down from settings left it up');
    want(
      paid.xp === paid.wantDaily && paid.intLevel === paid.wantInt.level && paid.int === paid.wantInt.xp && paid.coins === paid.wantCoins,
      `the pay ${JSON.stringify(paid)}`
    );
    want(paid.weekly === 'Stack the wood' && paid.weeklyDone && paid.monthly === '', `weekly/monthly ${JSON.stringify(paid)}`);
    want(paid.savedDone && paid.savedWeekly === 'Stack the wood' && paid.savedCoins === paid.wantCoins, 'the save was not written');
    const told = await seenToasts();
    want(/Athleticism XP/.test(told) && /Intelligence XP/.test(told), `no reward toasts (${told})`);

    // its Settings and Character tabs go back to the settings' own; Journal comes back to it
    await page.click('#journal-top [data-tab="character"]');
    await wait(300);
    const backTo = await page.evaluate(() => ({ which: window.__game.openPanelId(), chosen: document.querySelector('#settings-body [data-tab].chosen')?.dataset.tab, journalHidden: document.getElementById('journal-panel').classList.contains('hidden') }));
    want(backTo.which === 'settings' && backTo.chosen === 'character' && backTo.journalHidden, `the Character tab from the journal ${JSON.stringify(backTo)}`);
    await page.click('#settings-body [data-tab="journal"]');
    await wait(300);
    want((await which()) === 'journal' && (await page.evaluate(() => window.__game.openJournalPage())) === 'deeds', `back to the Journal tab: "${await which()}"`);
    // Esc shuts it, and the keys are his; J is no key of its own any more
    await page.keyboard.press('Escape');
    await wait(400);
    want((await which()) === null && (await page.evaluate(() => window.__game.player.isEnabled())), `Esc over the journal left "${await which()}"`);
    await page.keyboard.press('KeyJ');
    await wait(400);
    want((await which()) === null, `J opened "${await which()}"`);
    // "Return to the game" on the journal's row
    await page.keyboard.press('Escape');
    await wait(300);
    await page.click('#settings-body [data-tab="journal"]');
    await wait(300);
    await page.click('#journal-top [data-resume]');
    await wait(300);
    want((await which()) === null, `"Return to the game" on the journal left "${await which()}"`);

    // 5c) the Quest Board's post is gone: nothing where it stood, off the layout,
    // and E there (nothing near) opens nothing — the journal is the Esc panel's
    await page.evaluate(() => window.__game.player.respawn(4, -0.5));
    await frames();
    await wait(600);
    const atPost = await page.evaluate(() => {
      const g = window.__game;
      const p = document.getElementById('interact-prompt');
      return {
        prompt: p.classList.contains('hidden') ? '' : p.textContent,
        solid: g.colliders.some((c) => Math.hypot(c.x - 4, c.z + 2) < 0.05),
        layout: 'questBoard' in g.layout.LAYOUT,
      };
    });
    console.log('where the board stood:', JSON.stringify(atPost));
    want(!atPost.prompt && !atPost.solid && !atPost.layout, `the Quest Board's post is still there ${JSON.stringify(atPost)}`);
    await page.keyboard.press('KeyE');
    await wait(400);
    want((await which()) === null, `E with nothing near opened "${await which()}"`);

    // 6) Esc with another panel open shuts only that one
    await page.evaluate(() => window.__game.openPanel('board'));
    await page.keyboard.press('Escape');
    await wait(400);
    want((await which()) === null, `Esc over the board left "${await which()}" open`);

    // 7) the Tome is his character only
    await page.evaluate(() => window.__game.openPanel('tome'));
    const tome = await page.evaluate(() => {
      const b = document.getElementById('tome-body');
      return { moved: !!b.querySelector('[data-feel], [data-export], [data-world], [data-sage-key], [data-sage-clear]'), told: b.textContent.includes('in the settings') };
    });
    want(!tome.moved && tome.told, `the Tome ${JSON.stringify(tome)}`);
    await page.keyboard.press('Escape');
    await wait(300);
  } else if (scenario === 'sky') {
    // the sky keeps the hour: the pinned clock, the sun's road east → south →
    // west, the looks of noon, dusk and night, the seasons, the moon's phase,
    // summer time, and the beam that never lies flat
    const at = (y, mo, d, h, mi = 0) =>
      page.evaluate(
        ([y, mo, d, h, mi]) => {
          const g = window.__game;
          g.sky.setClock(new Date(y, mo, d, h, mi));
          const s = g.sky.state;
          const key = g.scene.children.find((o) => o.isDirectionalLight);
          const fog = g.scene.fog.color;
          const east = g.compass(1, 0, 0);
          const south = g.compass(0, -1, 0);
          return {
            hour: s.hour,
            sunAlt: s.sunAlt,
            moonAlt: s.moonAlt,
            moonLit: s.moonLit,
            night: s.night,
            moonlit: s.moonlit,
            starShow: s.starShow,
            stars: g.scene.getObjectByName('stars').visible,
            keyPower: key.intensity,
            beamUp: s.beamUp, // how steeply the key light falls: the sine of its height
            fog: (fog.r + fog.g + fog.b) / 3,
            sunEast: s.sun.dot(east),
            sunSouth: s.sun.dot(south),
          };
        },
        [y, mo, d, h, mi]
      );
    const shot = async (name, body) => {
      // look toward the sun (or the moon), from the open path south of the green
      await page.evaluate((body) => {
        const g = window.__game;
        g.player.pos.x = -2.9;
        g.player.pos.z = -14;
        const b = g.sky.state[body];
        g.orbitCam.setView(Math.atan2(-b.x, -b.z) + 0.5, -0.08, 9);
      }, body);
      await new Promise((r) => setTimeout(r, 2500));
      await page.screenshot({ path: `scripts/smoke-sky-${name}.png` });
    };

    // the page was opened with ?hour=13: the sky stands at one o'clock
    const pinnedHour = await page.evaluate(() => ({ hour: window.__game.sky.state.hour, want: 13 }));
    console.log('pinned:', JSON.stringify(pinnedHour));
    if (Math.abs(pinnedHour.hour - pinnedHour.want) > 0.02) errors.push(`sky: ?hour=13 shows hour ${pinnedHour.hour}, want ${pinnedHour.want}`);

    // an autumn day (no summer time anywhere in the north): morning, noon, evening, midnight
    const morning = await at(2026, 10, 16, 9);
    const noon = await at(2026, 10, 16, 12);
    await shot('noon', 'sun');
    const evening = await at(2026, 10, 16, 15);
    const sunset = await at(2026, 10, 16, 17, 55);
    await shot('sunset', 'sun');
    const dusk = await at(2026, 10, 16, 18, 35);
    const midnight = await at(2026, 10, 17, 0, 30);
    console.log('morning:', JSON.stringify(morning));
    console.log('noon:', JSON.stringify(noon));
    console.log('evening:', JSON.stringify(evening));
    console.log('sunset:', JSON.stringify(sunset));
    console.log('dusk:', JSON.stringify(dusk));
    console.log('midnight:', JSON.stringify(midnight));
    if (!(morning.sunEast > 0.3)) errors.push(`sky: the morning sun is not in the east (${morning.sunEast})`);
    if (!(evening.sunEast < -0.3)) errors.push(`sky: the evening sun is not in the west (${evening.sunEast})`);
    if (!(noon.sunSouth > 0.5 && Math.abs(noon.sunEast) < 0.05)) errors.push('sky: the noon sun is not due south');
    if (!(noon.sunAlt > 20 && noon.sunAlt > morning.sunAlt && noon.sunAlt > evening.sunAlt)) errors.push('sky: the sun is not highest at noon');
    if (noon.keyPower < 2.5 || noon.night !== 0 || noon.stars) errors.push(`sky: noon is not full day (key ${noon.keyPower}, night ${noon.night}, stars ${noon.stars})`);
    if (noon.fog < 0.5) errors.push(`sky: the noon haze is dark (${noon.fog})`);
    if (Math.abs(sunset.sunAlt) > 3) errors.push(`sky: 17:55 is not sunset (sun at ${sunset.sunAlt})`);
    if (!(sunset.keyPower > 0.5 && sunset.keyPower < noon.keyPower)) errors.push(`sky: the setting sun's light (${sunset.keyPower}) is not weaker than noon's`);
    if (sunset.beamUp < Math.sin((17.5 * Math.PI) / 180)) errors.push(`sky: the beam lies flat at sunset (${sunset.beamUp})`);
    if (dusk.keyPower > 0.3) errors.push(`sky: the key light still burns at dusk (${dusk.keyPower})`);
    if (!(midnight.sunAlt < -14 && midnight.night === 1 && midnight.moonlit)) errors.push('sky: midnight is not night');
    if (!(midnight.stars && midnight.starShow === 1)) errors.push('sky: no stars at midnight');
    if (!(midnight.keyPower > 0.4 && midnight.keyPower < 1.5)) errors.push(`sky: night's light is ${midnight.keyPower}`);
    if (midnight.fog > 0.2) errors.push(`sky: the night haze is bright (${midnight.fog})`);
    if (midnight.beamUp < Math.sin((17.5 * Math.PI) / 180)) errors.push('sky: the beam lies flat at night');

    // the seasons: a high sun in June, a low one in December — but the sun is
    // up at 17:45 and down at 18:15 by the clock in both, summer time or not
    const june = await at(2026, 5, 21, 12);
    const juneEve = await at(2026, 5, 21, 17, 45);
    const juneDark = await at(2026, 5, 21, 18, 15);
    const december = await at(2026, 11, 21, 12);
    const decemberEve = await at(2026, 11, 21, 17, 45);
    const decemberDark = await at(2026, 11, 21, 18, 15);
    const decemberDawn = await at(2026, 11, 21, 6, 15);
    console.log('seasons:', JSON.stringify({ june: june.sunAlt, juneEve: juneEve.sunAlt, juneDark: juneDark.sunAlt, december: december.sunAlt, decemberEve: decemberEve.sunAlt, decemberDark: decemberDark.sunAlt, decemberDawn: decemberDawn.sunAlt }));
    if (!(june.sunAlt > december.sunAlt + 40)) errors.push('sky: midsummer noon is no higher than midwinter noon');
    if (!(juneEve.sunAlt > 0 && decemberEve.sunAlt > 0)) errors.push('sky: the sun is down before six in the evening');
    if (!(juneDark.sunAlt < 0 && decemberDark.sunAlt < 0)) errors.push('sky: the sun is still up after six in the evening');
    if (!(decemberDawn.sunAlt > 0)) errors.push('sky: the sun is not up by a quarter past six in the morning');

    // the moon: full and high at a winter midnight, dark when new
    const full = await at(2026, 10, 24, 23, 30);
    await shot('night', 'moon');
    const newMoon = await page.evaluate(() => window.__game.skyAt(new Date(Date.UTC(2024, 0, 11, 12)), 45).moonLit);
    console.log('moon:', JSON.stringify({ fullLit: full.moonLit, fullAlt: full.moonAlt, fullKey: full.keyPower, moonless: midnight.keyPower, newLit: newMoon }));
    if (!(full.moonLit > 0.95 && full.moonAlt > 30)) errors.push(`sky: the full moon of 24 Nov 2026 is not full and high (${full.moonLit}, ${full.moonAlt})`);
    if (!(full.keyPower > midnight.keyPower)) errors.push('sky: a full moon lights the night no better than none');
    if (newMoon > 0.05) errors.push(`sky: the new moon of 11 Jan 2024 is lit (${newMoon})`);

    // summer time: the sky keeps the wall clock's hour, so six is sunset in July too
    await page.emulateTimezone('America/New_York');
    const clocks = await page.evaluate(() => {
      const g = window.__game;
      const C = g.CONFIG.sky;
      return {
        july: g.clockHour(new Date(2026, 6, 1, 13, 0)),
        january: g.clockHour(new Date(2026, 0, 15, 13, 0)),
        julySet: g.skyAt(new Date(2026, 6, 1, 18, 0), C.latitude, C.sunrise, C.sunset).sunAlt,
      };
    });
    await page.emulateTimezone(null);
    console.log('summer time:', JSON.stringify(clocks));
    if (clocks.july !== 13 || clocks.january !== 13) errors.push(`sky: the clock misread (${JSON.stringify(clocks)})`);
    if (Math.abs(clocks.julySet) > 0.5) errors.push(`sky: six in the evening in a New York July is not sunset (${clocks.julySet})`);

    // leave the dusk up for the last screenshot
    await at(2026, 10, 16, 18, 15);
    await shot('dusk', 'sun');
  } else if (scenario === 'map') {
    // the Map of the Kingdom: M unrolls it, the realm and the village plan
    // both draw, hovering reads a place aloud, the plan's arrow stands where
    // the player does with north up (the strip to the north-east), M rolls it up
    const mapState = () =>
      page.evaluate(() => {
        const C = window.__game.CONFIG;
        const body = document.getElementById('map-body');
        const you = body.querySelector('.m-you');
        return {
          opened: !document.getElementById('map-panel').classList.contains('hidden'),
          which: window.__game.openPanelId(),
          realm: !!body.querySelector('svg.m-realm'),
          plan: !!body.querySelector('svg.m-plan'),
          kingdom: body.textContent.includes(C.realm.kingdom),
          village: body.textContent.includes(C.realm.village),
          lake: body.textContent.includes(C.realm.lake),
          home: !!body.querySelector('.m-place[data-place="home"] .m-home-ring'),
          places: body.querySelectorAll('.m-place').length,
          view: body.querySelector('.map-views button.on')?.dataset.view,
          you: you ? { x: Number(you.dataset.px), y: Number(you.dataset.py) } : null,
          enabled: window.__game.player.isEnabled(),
        };
      });
    await page.keyboard.press('KeyM');
    await new Promise((r) => setTimeout(r, 400));
    const m1 = await mapState();
    console.log('map opened:', JSON.stringify(m1));
    if (!m1.opened || m1.which !== 'map') errors.push('map: M did not open the map');
    if (!m1.realm || !m1.plan) errors.push('map: realm or village plan missing');
    if (!m1.kingdom || !m1.village) errors.push('map: the kingdom or village is not named');
    if (!m1.lake) errors.push('map: the lake is not named');
    if (!m1.home) errors.push('map: the home village is not ringed');
    if (m1.places < 8) errors.push(`map: only ${m1.places} places on the realm`);
    if (m1.view !== 'green') errors.push(`map: plan opened on "${m1.view}" though he stands on the green`);
    if (!m1.you) errors.push('map: no arrow for the player');
    if (m1.enabled) errors.push('map: player still free to move under the map');
    const hover = await page.evaluate(() => {
      const el = document.querySelector('#map-body [data-place="kingsholt"]');
      el.dispatchEvent(new MouseEvent('mouseenter'));
      const on = document.getElementById('map-caption').textContent;
      el.dispatchEvent(new MouseEvent('mouseleave'));
      return { on, off: document.getElementById('map-caption').textContent };
    });
    console.log('hover:', JSON.stringify(hover));
    if (!hover.on.includes('Kingsholt')) errors.push('map: hovering Kingsholt reads nothing of it');
    if (hover.off.includes('Kingsholt')) errors.push('map: the caption kept Kingsholt after the hover');
    const dummyCap = await page.evaluate(() => {
      const el = document.querySelector('#map-body [data-place="dummy"]');
      if (!el) return '';
      el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      return document.getElementById('map-caption').textContent;
    });
    if (!dummyCap.includes('pays nothing') || /Athleticism|XP/i.test(dummyCap)) errors.push(`map: the dummy’s caption still speaks of XP ("${dummyCap}")`);
    await page.screenshot({ path: 'scripts/smoke-map.png' });

    await page.click('#map-body [data-view="bounds"]');
    await new Promise((r) => setTimeout(r, 200));
    const m2 = await mapState();
    if (m2.view !== 'bounds') errors.push('map: The Bounds button did not change the plan');
    // The Four Masters (five since The Five Virtues): The Bounds holds the clearing and the wood about it, to ~150
    // from the middle (the clearing's ring, 78 across its radius, is drawn at 78 × 200 / that), and the five masters'
    // places in it — each drawn inside the frame, each with its note; four named beside them, Master Gervase's
    // clearing unnamed, and nothing on the map telling of what lies under it (masters.node.mjs's SECRET words)
    const SECRET = /workshop|gallery|great bench|underground|beneath|cellar|under (?:his|the|my) glade|knock|\bforge\b|way in\b|get in\b|the stone\b(?! house)/i;
    const bounds = await page.evaluate(() => {
      const plan = document.querySelector('#map-body svg.m-plan');
      const caption = document.getElementById('map-caption');
      const ring = [...plan.querySelectorAll('circle[data-place="bounds"]')].map((c) => Number(c.getAttribute('r')));
      const sites = {};
      for (const id of ['yard', 'stone-house', 'hall', 'glade', 'grove']) {
        const el = plan.querySelector(`.m-site[data-place="${id}"]`);
        if (!el) continue;
        const b = el.getBBox();
        el.dispatchEvent(new MouseEvent('mouseenter'));
        const note = caption.textContent;
        el.dispatchEvent(new MouseEvent('mouseleave'));
        const label = [...plan.querySelectorAll(`text[data-place="${id}"]`)].map((t) => t.textContent).join(' | ');
        sites[id] = { inFrame: b.width > 0 && b.x >= 0 && b.y >= 0 && b.x + b.width <= 400 && b.y + b.height <= 400, note, label };
      }
      const who = Object.fromEntries(Object.entries(window.__game.CONFIG.masters).map(([id, m]) => [id, `${m.honor} ${m.name}`]));
      return { ring, sites, who, text: document.getElementById('map-body').textContent };
    });
    console.log('the bounds:', JSON.stringify({ ...bounds, text: undefined }));
    const reach = bounds.ring.length ? (78 * 200) / bounds.ring[0] : NaN;
    if (!(Math.abs(reach - 150) < 3)) errors.push(`map: The Bounds reaches ${reach.toFixed(1)} from the middle, not ~150`);
    const own = { yard: ['warin', 'yard'], 'stone-house': ['idonea', 'house'], hall: ['basilia', 'hall'], grove: ['oswin', 'grove'] };
    // (a place for every master, and no master's place left off the map)
    if (Object.keys(bounds.who).length !== Object.keys(own).length + 1) errors.push(`map: ${Object.keys(bounds.who).length} masters, and ${Object.keys(own).length + 1} places looked for on The Bounds`);
    for (const id of ['yard', 'stone-house', 'hall', 'glade', 'grove']) {
      const site = bounds.sites[id];
      if (!site) {
        errors.push(`map: no "${id}" drawn on The Bounds`);
        continue;
      }
      if (!site.inFrame) errors.push(`map: "${id}" is not drawn inside The Bounds' frame`);
      if (!site.note) errors.push(`map: hovering "${id}" reads nothing of it`);
      if (own[id]) {
        const [master, what] = own[id];
        if (site.label !== `${bounds.who[master]}’s ${what}`) errors.push(`map: "${id}" is named "${site.label}", not "${bounds.who[master]}’s ${what}"`);
        if (!site.note.includes(bounds.who[master])) errors.push(`map: the note on "${id}" does not name ${bounds.who[master]} ("${site.note}")`);
      }
    }
    if (bounds.sites.glade) {
      if (bounds.sites.glade.label) errors.push(`map: Master Gervase's clearing is named "${bounds.sites.glade.label}"`);
      if (SECRET.test(bounds.sites.glade.note)) errors.push(`map: the glade's note tells of what lies under it ("${bounds.sites.glade.note}")`);
    }
    if (SECRET.test(bounds.text)) errors.push(`map: the map's words tell of the workshop ("${bounds.text.match(SECRET)[0]}")`);
    await page.screenshot({ path: 'scripts/smoke-map-bounds.png' });

    await page.keyboard.press('KeyM');
    await new Promise((r) => setTimeout(r, 300));
    const m3 = await mapState();
    if (m3.which !== null || m3.opened) errors.push('map: M did not roll the map up');
    if (!m3.enabled) errors.push('map: player not freed when the map closed');

    // out by the strip: the arrow must move up (north) and right (east) of where it was
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 21;
      g.player.pos.z = 25;
    });
    await new Promise((r) => setTimeout(r, 300));
    await page.keyboard.press('KeyM');
    await new Promise((r) => setTimeout(r, 400));
    const m4 = await mapState();
    console.log('by the strip:', JSON.stringify({ view: m4.view, was: m2.you, now: m4.you }));
    if (m4.view !== 'bounds') errors.push('map: the chosen plan view was not kept for the session');
    if (!(m4.you && m2.you && m4.you.y < m2.you.y - 20 && m4.you.x > m2.you.x)) {
      errors.push('map: walking to the north-east strip did not move the arrow north-east');
    }
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));
    if ((await mapState()).opened) errors.push('map: Esc did not close the map');

    // M does nothing under another panel; the settings list the key
    await page.evaluate(() => window.__game.openPanel('settings'));
    await page.keyboard.press('KeyM');
    await new Promise((r) => setTimeout(r, 300));
    const under = await page.evaluate(() => ({
      which: window.__game.openPanelId(),
      listed: document.getElementById('settings-body').textContent.includes(window.__game.CONFIG.realm.village),
    }));
    if (under.which !== 'settings') errors.push(`map: M under the settings opened "${under.which}"`);
    if (!under.listed) errors.push('map: the settings do not list the map key');
    await page.keyboard.press('Escape');

    // a fresh sitting (the plan view is chosen once a sitting) begun at a master's place, Lady Basilia's court:
    // M opens on The Bounds, his arrow inside its frame, not held to its edge
    await page.reload({ waitUntil: WAIT });
    const back = await page.waitForFunction(() => window.__game?.player?.isEnabled() && window.__game.ascent?.places, { timeout: 40000, polling: 300 }).then(() => true, () => false);
    if (!back) errors.push('map: the game did not come back after a reload');
    else {
      await page.evaluate(() => {
        const g = window.__game;
        const at = g.ascent.places().basilia;
        g.player.respawn(at.x, at.z, at.y + 0.5);
      });
      await page.keyboard.press('KeyM');
      const opened = await page.waitForFunction(() => window.__game.openPanelId() === 'map', { timeout: 15000, polling: 300 }).then(() => true, () => false);
      const m5 = await mapState();
      const region = await page.evaluate(() => { const p = window.__game.player.pos; return window.__game.realm.regionAt(p.x, p.z); });
      console.log('at Lady Basilia’s:', JSON.stringify({ opened, region, view: m5.view, you: m5.you }));
      if (!opened || m5.view !== 'bounds') errors.push(`map: opened at Lady Basilia's court, the plan shows "${m5.view}", not The Bounds`);
      if (region !== 'wood') errors.push(`map: Lady Basilia's court is the "${region}" region, not the wood`);
      if (!(m5.you && m5.you.x > 10 && m5.you.x < 390 && m5.you.y > 10 && m5.you.y < 390)) errors.push(`map: at Lady Basilia's court his arrow is not inside The Bounds' frame (${JSON.stringify(m5.you)})`);
      await page.keyboard.press('Escape');
    }
  } else if (scenario === 'reckoning') {
    // month keys computed the same way dates.js does, offset in months
    const mk = (offset) => {
      const d = new Date();
      const m = new Date(d.getFullYear(), d.getMonth() + offset, 1);
      return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, '0')}`;
    };

    // 1) the v6 → v7 migration grew the new fields
    const migrated = await page.evaluate(() => {
      const t = window.__game.getState().treasury;
      return {
        version: window.__game.getState().saveVersion,
        latest: window.__game.CONFIG.saveVersion,
        name: t.name,
        pledge: t.pledge,
        rolls: Array.isArray(t.rolls) && t.rolls.length === 0 && Array.isArray(t.log),
        conquered: Array.isArray(t.conquered) && t.conquered.length === 0,
      };
    });
    console.log('migrated:', JSON.stringify(migrated));
    if (migrated.version !== migrated.latest)
      errors.push(`reckoning: saveVersion ${migrated.version} != current ${migrated.latest}`);
    if (migrated.name !== '' || migrated.pledge !== 0 || !migrated.rolls || !migrated.conquered)
      errors.push('reckoning: migration did not grow the v7 treasury fields');

    // 2) the pure verdict rules, judged against fixed figures
    const verdicts = await page.evaluate(() => {
      const j = window.__game.judgeReckoning;
      return {
        fat: j({ earned: 100, spent: 80, saved: 30 }, 20),
        underPledge: j({ earned: 100, spent: 80, saved: 10 }, 20),
        noPledge: j({ earned: 100, spent: 80, saved: 30 }, 0),
        bled: j({ earned: 100, spent: 120, saved: 0 }, 0),
        // no income or spending given: judged on the savings alone
        quickFat: j({ saved: 30, counted: 500, before: 600 }, 20),
        quickHeld: j({ saved: 10, counted: 600, before: 600 }, 20),
        quickBled: j({ saved: 0, counted: 500, before: 600 }, 20),
        quickFirst: j({ saved: 0, counted: 500, before: null }, 20),
      };
    });
    console.log('verdicts:', JSON.stringify(verdicts));
    if (verdicts.fat !== 'fat') errors.push(`reckoning: pledge met -> ${verdicts.fat}`);
    if (verdicts.underPledge !== 'held') errors.push(`reckoning: under pledge -> ${verdicts.underPledge}`);
    if (verdicts.noPledge !== 'held') errors.push(`reckoning: no pledge -> ${verdicts.noPledge}`);
    if (verdicts.bled !== 'bled') errors.push(`reckoning: overspent -> ${verdicts.bled}`);
    if (verdicts.quickFat !== 'fat' || verdicts.quickHeld !== 'held' || verdicts.quickBled !== 'bled' || verdicts.quickFirst !== 'held')
      errors.push(`reckoning: verdicts on savings alone ${JSON.stringify(verdicts)}`);

    const nothingClosed = await page.evaluate(() => window.__game.getState().treasury.rolls.length === 0);
    if (!nothingClosed) errors.push('reckoning: a ledger with no entries closed a month on load');

    // 3) a day's money through the panel: pledge 200, then in / out / into savings;
    //    a mistaken entry is struck out
    await page.evaluate(() => window.__game.openPanel('treasury'));
    const book = await page.evaluate(() => {
      const q = (sel) => document.querySelector(`#treasury-body ${sel}`);
      q('[data-t-pledge]').value = '200';
      q('[data-t-set]').click(); // rerenders the panel
      const enter = (kind, amount, note = '') => {
        q(`[data-log-open="${kind}"]`).click();
        q('[data-log-amount]').value = amount;
        q('[data-log-note]').value = note;
        q('[data-log-set]').click();
      };
      // a blank amount is refused
      q('[data-log-open="in"]').click();
      q('[data-log-set]').click();
      const blankRefused = window.__game.getState().treasury.log.length === 0;
      q('[data-form-close]').click();
      enter('in', '5000', 'wages');
      enter('out', '3800', 'rent and bread');
      enter('out', '50', 'a mistake');
      enter('save', '300');
      const before = window.__game.getState().treasury.log.length;
      const rows = document.querySelectorAll('#treasury-body .tr-day .tr-entry');
      rows[2].querySelector('[data-unlog]').click(); // strike out the 50
      const t = window.__game.getState().treasury;
      const d = new Date();
      const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      return {
        blankRefused, before, after: t.log.length, current: t.current,
        tally: window.__game.monthTally(month),
        sums: q('[data-sums]').textContent.replace(/\s+/g, ' ').trim(),
        note: q('.tr-day .tr-entry .deed-text')?.textContent,
      };
    });
    console.log('book:', JSON.stringify(book));
    if (!book.blankRefused) errors.push('reckoning: a blank amount was entered');
    if (book.before !== 4 || book.after !== 3) errors.push(`reckoning: day book ${book.before} -> ${book.after} entries, expected 4 -> 3 after striking one`);
    if (book.current !== 1100) errors.push(`reckoning: 300 into savings on 800 -> ${book.current}`);
    if (book.tally.earned !== 5000 || book.tally.spent !== 3800 || book.tally.saved !== 300)
      errors.push(`reckoning: month tally ${JSON.stringify(book.tally)}`);
    if (!book.sums.includes('5,000') || !book.sums.includes('3,800') || !book.sums.includes('1,200'))
      errors.push(`reckoning: the month so far reads "${book.sums}"`);
    if (book.note !== 'wages') errors.push(`reckoning: the entry's note reads "${book.note}"`);

    // 4) the month closes itself (on a pinned clock, the 5th of next month):
    //    1100 tops the 1000 summit — the conquest must fire
    const closed = await page.evaluate(() => {
      const g = window.__game;
      const d = new Date();
      const next = new Date(d.getFullYear(), d.getMonth() + 1, 5);
      const res = g.closeMonths(next);
      const again = g.closeMonths(next);
      const st = g.getState();
      const t = st.treasury;
      g.openPanel('treasury');
      return {
        closed: res.length, again: again.length,
        roll: t.rolls[0], logLeft: t.log.length, current: t.current, goal: t.goal,
        conquered: t.conquered.length, conqueredGoal: t.conquered[0]?.goal,
        histType: st.history[st.history.length - 1]?.type,
        histStat: st.history[st.history.length - 1]?.statTrained,
        intLevel: st.stats.int.level, intXp: st.stats.int.xp, coins: st.coins,
        summitForm: !!document.querySelector('#treasury-body [data-s-name]'),
      };
    });
    console.log('closed:', JSON.stringify(closed));
    if (closed.closed !== 1 || closed.again !== 0) errors.push(`reckoning: closed ${closed.closed} months, then ${closed.again} more`);
    const r0 = closed.roll ?? {};
    if (r0.verdict !== 'fat' || r0.earned !== 5000 || r0.spent !== 3800 || r0.saved !== 300 || r0.counted !== 1100)
      errors.push(`reckoning: the closed month reads ${JSON.stringify(r0)}`);
    if (closed.logLeft !== 0) errors.push(`reckoning: ${closed.logLeft} entries left in the day book after its month closed`);
    if (closed.current !== 1100) errors.push(`reckoning: savings ${closed.current} != 1100 after the close`);
    if (closed.goal !== 0) errors.push(`reckoning: goal ${closed.goal} != 0 after conquest`);
    if (closed.conquered !== 1 || closed.conqueredGoal !== 1000) errors.push('reckoning: the 1000 summit was not conquered');
    if (closed.histType !== 'treasury') errors.push(`reckoning: history type ${closed.histType} != treasury`);
    if (!closed.summitForm) errors.push('reckoning: no next-summit form after conquest');
    // a goal won pays 300 Intelligence XP (level 1 → 3 exactly) and never a coin
    if (closed.intLevel !== 3 || closed.intXp !== 0)
      errors.push(`reckoning: Intelligence at level ${closed.intLevel} / ${closed.intXp} XP, expected 3 / 0 after a goal won`);
    if (closed.histStat !== 'int') errors.push('reckoning: the goal won is not recorded as an Intelligence deed');
    if (closed.coins !== 0) errors.push(`reckoning: a goal won paid ${closed.coins} coins — the purses must not mix`);

    const raised = await page.evaluate(() => {
      const q = (sel) => document.querySelector(`#treasury-body ${sel}`);
      q('[data-s-name]').value = 'The War Chest';
      q('[data-s-goal]').value = '5000';
      q('[data-s-set]').click();
      const t = window.__game.getState().treasury;
      return { name: t.name, goal: t.goal };
    });
    if (raised.name !== 'The War Chest' || raised.goal !== 5000)
      errors.push(`reckoning: summit "${raised.name}"/${raised.goal} != "The War Chest"/5000`);
    await page.keyboard.press('Escape');

    // 5) a v12 save (coin laid in, by month) whose last roll is four months back:
    //    the load migrates `laid` into the day book and closes the three months
    //    owed by itself — two empty ones unreckoned, the laid-in one judged
    const seeded = await page.evaluate(([old, owed]) => {
      const g = window.__game;
      const copy = JSON.parse(g.exportSave());
      copy.saveVersion = 12;
      copy.treasury.rolls = [{ month: old, earned: 1000, spent: 900, saved: 100, counted: 100, verdict: 'held' }];
      copy.treasury.laid = { [owed]: 120 };
      copy.treasury.current = 1220;
      delete copy.treasury.log;
      return g.importSave(JSON.stringify(copy));
    }, [mk(-4), mk(-1)]);
    if (!seeded) errors.push('reckoning: seed save import refused');
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const gap = await page.evaluate(() => {
      const st = window.__game.getState();
      return { version: st.saveVersion, laid: 'laid' in st.treasury, log: st.treasury.log.length, rolls: st.treasury.rolls };
    });
    console.log('gap:', JSON.stringify(gap));
    const gv = gap.rolls.map((r) => r.verdict);
    if (gap.version !== CONFIG.saveVersion || gap.laid) errors.push(`reckoning: v12 save migrated to ${gap.version}, not ${CONFIG.saveVersion}; laid kept: ${gap.laid}`);
    if (gv.length !== 4 || gv[1] !== 'unreckoned' || gv[2] !== 'unreckoned' || gv[3] !== 'held')
      errors.push(`reckoning: the months owed closed as ${JSON.stringify(gv)}`);
    if (gap.rolls[3]?.saved !== 120 || gap.rolls[3]?.counted !== 1220 || 'earned' in (gap.rolls[3] ?? {}))
      errors.push(`reckoning: the laid-in month closed as ${JSON.stringify(gap.rolls[3])}`);
    if (gap.log !== 0) errors.push(`reckoning: ${gap.log} day-book entries left after the close`);

    // 5b) on a pinned clock: savings put in, a recount down, and an entry in the
    //     month after — each month's closing savings counted apart; no income or
    //     spending entered, so judged on the savings alone
    const quick = await page.evaluate(() => {
      const g = window.__game;
      const d = new Date();
      const at = (months) => new Date(d.getFullYear(), d.getMonth() + months, 5);
      const refused = g.layIn(0);
      g.logMoney('save', 150);
      g.recount(1000); // the account truly shows less
      g.logMoney('save', 50, '', at(1));
      const res = g.closeMonths(at(2));
      const t = g.getState().treasury;
      return { refused, rolls: res.map((r) => r.roll), current: t.current, logLeft: t.log.length };
    });
    console.log('quick:', JSON.stringify(quick));
    if (quick.refused !== null) errors.push('reckoning: nothing put into savings was accepted');
    const [m0, m1] = quick.rolls;
    if (quick.rolls.length !== 2 || m0?.saved !== 150 || m0?.counted !== 1000 || m0?.verdict !== 'bled')
      errors.push(`reckoning: savings fell 1220 -> 1000, closed as ${JSON.stringify(m0)}`);
    if (m1?.saved !== 50 || m1?.counted !== 1050 || m1?.verdict !== 'held')
      errors.push(`reckoning: the month after closed as ${JSON.stringify(m1)}`);
    if (quick.current !== 1050 || quick.logLeft !== 0)
      errors.push(`reckoning: after the two months, savings ${quick.current} / ${quick.logLeft} entries left`);

    // 6) the panel shows the rolls; screenshot for eyeballing
    await page.evaluate(() => window.__game.openPanel('treasury'));
    const panel = await page.evaluate(() => ({
      rows: document.querySelectorAll('#treasury-body .deed').length,
      conqueredHeader: document.querySelector('#treasury-body').textContent.includes('Goals won'),
      chart: document.querySelectorAll('#treasury-body .tr-chart .tr-bar').length,
      seals: document.querySelectorAll('#treasury-body .tr-seal').length,
    }));
    console.log('panel:', JSON.stringify(panel));
    if (panel.rows < 5) errors.push(`reckoning: panel shows ${panel.rows} rows, expected rolls + conquest`);
    if (!panel.conqueredHeader) errors.push('reckoning: conquered summit not shown');
    if (panel.chart < 4) errors.push(`reckoning: the climb draws ${panel.chart} bars, expected the four counted months`);
    if (panel.seals < 6) errors.push(`reckoning: ${panel.seals} seals drawn, expected one a month`);
    // unfold the months past for the picture
    await page.evaluate(() => {
      document.querySelector('#treasury-body [data-fold="rolls"]').open = true;
      document.querySelector('#treasury-panel').scrollTop = 1e4;
    });
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: 'scripts/smoke-reckoning.png' });
    await page.keyboard.press('Escape');
  } else if (scenario === 'alive') {
    // the villagers breathe, watch, nod, and fidget
    await page.goto(`http://localhost:${PORT}/?smoke=alive${DAY}`, { waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));

    // 1) breathing is visible: the clerk's sway lean actually moves
    // sampled across ~2s: a 0.8s window that lands on the crest of a breath
    // sees under 0.008 of travel and fails a villager who is breathing fine
    const sways = [];
    for (let i = 0; i < 6; i++) {
      sways.push(await page.evaluate(() => window.__game.exchequer.swayX()));
      await new Promise((r) => setTimeout(r, 400));
    }
    const spread = Math.max(...sways) - Math.min(...sways);
    console.log('sway samples:', JSON.stringify(sways.map((v) => v.toFixed(3))));
    if (spread < 0.008) errors.push(`alive: clerk barely breathes (spread ${spread.toFixed(4)})`);

    // helper: teleport near a villager and poll until he notices
    const approach = async (x, z, who) => {
      await page.evaluate(({ x, z }) => {
        window.__game.player.pos.x = x;
        window.__game.player.pos.z = z;
      }, { x, z });
      for (let i = 0; i < 30; i++) {
        const greeted = await page.evaluate((w) => {
          const g = window.__game;
          const npc = g[w];
          return npc ? npc.greetedYet() : null;
        }, who);
        if (greeted) return true;
        await new Promise((r) => setTimeout(r, 150));
      }
      return false;
    };

    // 2) the clerk notices you: head turns, greet fires once, a word appears.
    // Stand off to his side — at the counter you are dead ahead and the
    // correct turn is nearly zero.
    if (!(await approach(5.5, 5.0, 'exchequer'))) errors.push('alive: clerk never greeted');
    await new Promise((r) => setTimeout(r, 900)); // let the head-turn ease in
    const clerk = await page.evaluate(() => ({
      headYaw: window.__game.exchequer.headYaw(),
      toast: document.getElementById('toasts').textContent,
    }));
    console.log('clerk:', JSON.stringify({ headYaw: clerk.headYaw.toFixed(3), toast: clerk.toast }));
    if (Math.abs(clerk.headYaw) < 0.25) errors.push(`alive: clerk head never turned (${clerk.headYaw.toFixed(3)})`);
    if (!clerk.toast.includes('clerk')) errors.push(`alive: no clerk greeting toast ("${clerk.toast}")`);
    // hold the pose for the screenshot — camera off to the side so the
    // player doesn't hide the clerk
    await page.evaluate(() => window.__game.orbitCam.setView(-1.35, 0.22, 3.6));
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({ path: 'scripts/smoke-alive.png' });

    // 3) the miller notices you too
    if (!(await approach(7.6, 8.6, 'miller'))) errors.push('alive: miller never greeted');

    // 4) walk away: the clerk's head drifts back to his work
    await page.evaluate(() => {
      window.__game.player.pos.x = -5;
      window.__game.player.pos.z = 4;
    });
    await new Promise((r) => setTimeout(r, 3000));
    const rested = await page.evaluate(() => window.__game.exchequer.headYaw());
    console.log('head at rest:', rested.toFixed(3));
    if (Math.abs(rested) > 0.1) errors.push(`alive: clerk head stuck turned (${rested.toFixed(3)})`);

    // 5) fidgets happen on their own
    let fidgets = 0;
    for (let i = 0; i < 40 && fidgets < 1; i++) {
      fidgets = await page.evaluate(() => window.__game.exchequer.gesturesPlayed());
      await new Promise((r) => setTimeout(r, 350));
    }
    console.log('clerk fidgets:', fidgets);
    if (fidgets < 1) errors.push('alive: the clerk never fidgeted');

    // 6) left alone, the miller walks his rounds — and his E-prompt follows
    const start = await page.evaluate(() => window.__game.miller.at());
    let moved = 0;
    for (let i = 0; i < 100 && moved < 0.8; i++) {
      await new Promise((r) => setTimeout(r, 400));
      moved = await page.evaluate(
        (s) => {
          const at = window.__game.miller.at();
          return Math.hypot(at.x - s.x, at.z - s.z);
        },
        start
      );
    }
    console.log('miller moved:', moved.toFixed(2));
    if (moved < 0.8) errors.push('alive: the miller never walked his rounds');
    // stood on the far side of him from his post: out of the post's reach, within his own
    const far = await page.evaluate(() => {
      const g = window.__game;
      const at = g.miller.at();
      const post = g.layout.LAYOUT.miller;
      const d = Math.hypot(at.x - post.x, at.z - post.z);
      g.player.pos.x = at.x + ((at.x - post.x) / d) * 1.4;
      g.player.pos.z = at.z + ((at.z - post.z) / d) * 1.4;
      return Math.hypot(g.player.pos.x - post.x, g.player.pos.z - post.z);
    });
    const followPrompt = await promptOffered();
    console.log('follow prompt:', JSON.stringify(followPrompt), 'from his post:', far.toFixed(2));
    if (!followPrompt.includes('miller'))
      errors.push(`alive: prompt "${followPrompt}" did not follow the walking miller`);
  } else if (scenario === 'sage') {
    const calls = () => page.evaluate(() => window.__sageCalls ?? 0);
    const deedNow = (i) => page.evaluate((i) => {
      const st = window.__game.getState();
      const b = document.querySelector(`[data-deed="${i}"]`);
      return { deed: st.quests.daily.deeds[i], tag: b?.querySelector('.cal-deed-tag')?.textContent ?? '', bg: b ? getComputedStyle(b).backgroundColor : '', toast: document.getElementById('toasts').textContent };
    }, i);
    const named = async (i) => {
      let d = null;
      for (let k = 0; k < 25 && !d?.deed?.virtues; k++) {
        await new Promise((r) => setTimeout(r, 200));
        d = await deedNow(i);
      }
      return d;
    };
    // 1) a deed set on the calendar with no virtue named: the sage names it (its colour)
    await page.evaluate(() => window.__game.openPanel('board'));
    await page.click('[data-cal-add="10"]');
    await fill('[data-cal-text]', 'Play tennis for an hour');
    const offered = await page.evaluate(() => ({ set: document.querySelector('[data-cal-set]')?.disabled, ask: document.querySelector('.cal-ask')?.textContent ?? '' }));
    if (offered.set !== false || !offered.ask.includes('The sage will name')) errors.push(`sage: the form did not leave the virtue to him (${JSON.stringify(offered)})`);
    await page.click('[data-cal-set]');
    let one = await named(0);
    const req = await page.evaluate(() => window.__sageReq);
    console.log('sage names a deed:', JSON.stringify({ virtues: one?.deed?.virtues, tag: one?.tag, bg: one?.bg, model: req?.model, max_tokens: req?.max_tokens, thinking: req?.thinking }));
    if (one?.deed?.virtues?.join() !== 'ath' || one.bg !== 'rgb(184, 56, 42)' || !one.tag.includes('Athleticism')) errors.push(`sage: the deed not named Athleticism and coloured red (${JSON.stringify(one)})`);
    if (req?.model !== 'claude-haiku-5-5' || req.max_tokens !== 8 || req.thinking?.type !== 'disabled' || !/Reply with only the keys/.test(req.system ?? ''))
      errors.push(`sage: the request ${JSON.stringify({ model: req?.model, max_tokens: req?.max_tokens, thinking: req?.thinking })}`);
    if (!one?.toast.includes('The sage names it Athleticism')) errors.push(`sage: no word of his verdict ("${one?.toast}")`);
    // asked of the game's own server, which holds the key: the browser sends none of its own
    const asked = await page.evaluate(() => ({ url: window.__sageUrl, key: window.__sageKeySent, server: window.__game.CONFIG.ai.server }));
    console.log('sage asked:', JSON.stringify(asked));
    if (asked.url !== `${asked.server}/api/ai/v1/messages` || asked.key !== 'crownbound') errors.push(`sage: not asked through the game's server (${JSON.stringify(asked)})`);
    // done with the virtue he named: no picker, no second judgment
    const before = await calls();
    await completeDeed(0);
    const daily = await page.evaluate(() => ({ done: window.__game.getState().quests.daily.deeds[0].completed, athXp: window.__game.getState().stats.ath.xp, picker: !!document.querySelector('[data-pick]') }));
    console.log('sage daily:', JSON.stringify(daily));
    if (!daily.done || daily.athXp !== 20 || daily.picker) errors.push(`sage: the deed not done as Athleticism (${JSON.stringify(daily)})`);
    if ((await calls()) !== before) errors.push('sage: asked again at completion');

    // 1b) a deed of two virtues: he names both, and the XP is shared between them
    await setDeed('A hard set with a client', { hour: 11, virtues: [] });
    const two0 = await named(1);
    if (two0?.deed?.virtues?.join() !== 'ath,inf' || !two0.tag.includes('Athleticism · Influence')) errors.push(`sage: two virtues not named (${JSON.stringify(two0)})`);
    await completeDeed(1);
    const two = await page.evaluate(() => ({ ath: window.__game.getState().stats.ath.xp, inf: window.__game.getState().stats.inf.xp, virtues: window.__game.getState().history.at(-1).virtues }));
    console.log('sage, two virtues:', JSON.stringify(two));
    if (two.ath !== 30 || two.inf !== 10 || two.virtues?.join() !== 'ath,inf') errors.push(`sage: two virtues not shared 10 + 10 (${JSON.stringify(two)})`);

    // 1c) a virtue named by hand: the sage is not asked at all
    const handBefore = await calls();
    await setDeed('Read for half an hour', { hour: 12, virtues: ['wis'] });
    await new Promise((r) => setTimeout(r, 600));
    if ((await calls()) !== handBefore) errors.push('sage: asked though the virtue was named by hand');
    await page.click('[data-deed="2"]'); // taken down: the day holds five
    await page.click('[data-deed-detail="2"] [data-strike]');

    // 1d) the last judgment's true cost is tracked independently of Settings
    const cost = await page.evaluate(() => JSON.parse(localStorage.getItem('crownbound_sage_cost')));
    if (cost?.cents.toFixed(4) !== '0.0022' || cost.inTok !== 200 || cost.outTok !== 4) errors.push(`sage: unexpected cost ${JSON.stringify(cost)}`);
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 200));

    // 1e) the owner's limit: a judgment that came back dear (600 tokens = 0.0062¢) raises the
    // next estimate past 0.005¢, and he is not asked again — the player names it instead
    await page.evaluate(() => window.__game.openPanel('board'));
    await setDeed('A costly deed', { hour: 13, virtues: [] });
    const costly = await named(2);
    if (costly?.deed?.virtues?.join() !== 'wis') errors.push(`sage: the costly deed not named (${JSON.stringify(costly?.deed)})`);
    const dearBefore = await calls();
    await page.click('[data-cal-add="14"]');
    await fill('[data-cal-text]', 'Swim twenty lengths');
    const dear = await page.evaluate(() => ({ set: document.querySelector('[data-cal-set]')?.disabled, ask: document.querySelector('.cal-ask')?.textContent ?? '' }));
    console.log('too dear:', JSON.stringify(dear));
    if (dear.set !== true || !dear.ask.includes('would cost more than 0.005¢')) errors.push(`sage: a judgment over the limit was offered (${JSON.stringify(dear)})`);
    await page.click('[data-cal-pick="ath"]');
    await page.click('[data-cal-set]');
    await new Promise((r) => setTimeout(r, 600));
    if ((await calls()) !== dearBefore) errors.push('sage: asked though a judgment would cost more than the limit');
    const est = await page.evaluate(() => window.__game.sageEstimate('Swim twenty lengths'));
    if (!(est >= 0.005)) errors.push(`sage: the estimate after a dear judgment ${est}`);
    await page.evaluate(() => localStorage.removeItem('crownbound_sage_cost')); // back under the limit
    const cheap = await page.evaluate(() => window.__game.sageEstimate('Swim twenty lengths'));
    console.log('the estimate:', JSON.stringify({ afterDear: est, fresh: cheap }));
    if (!(cheap > 0 && cheap < 0.005)) errors.push(`sage: a fresh estimate ${cheap} is not under the limit`);

    // 2) an off-list answer at a bounty's completion falls back to the manual picker
    await page.type('.quest-block[data-kind="weekly"] [data-input]', 'A deed of pure garble');
    await page.click('.quest-block[data-kind="weekly"] [data-post]');
    await page.click('.quest-block[data-kind="weekly"] [data-complete]');
    let fallback = null;
    for (let i = 0; i < 20 && !fallback?.picker; i++) {
      await new Promise((r) => setTimeout(r, 200));
      fallback = await page.evaluate(() => ({
        picker: !!document.querySelector('[data-pick]'),
        toast: document.getElementById('toasts').textContent,
      }));
    }
    console.log('sage fallback:', JSON.stringify(fallback));
    if (!fallback.picker) errors.push('sage: no picker after a nonsense verdict');
    await page.click('[data-pick="ath"]');
    await page.click('[data-pick-done]');
    const weeklyDone = await page.evaluate(() => window.__game.getState().quests.weekly.completed);
    if (!weeklyDone) errors.push('sage: manual fallback did not complete the weekly');
    // a garbled answer for a deed on the calendar leaves it for the player to name
    await setDeed('Another garble', { hour: 15, virtues: [] });
    await new Promise((r) => setTimeout(r, 1500));
    const silent = await deedNow(4);
    if (silent.deed?.virtues || !silent.tag.includes('no virtue named')) errors.push(`sage: a garbled verdict coloured the deed (${JSON.stringify(silent)})`);
    await page.screenshot({ path: 'scripts/smoke-sage.png' });
    await page.click('[data-deed="4"]'); // taken down: the day holds five, and one more is tried below
    await page.click('[data-deed-detail="4"] [data-strike]');

    // 3) the server resting (its day's budget spent: a 429): the deed is left for the player,
    // the sage is not asked again this sitting, and the next deed must be named by hand
    await setDeed('A resting deed', { hour: 16, virtues: [] });
    await new Promise((r) => setTimeout(r, 1500));
    const rested = await deedNow(4);
    if (rested.deed?.virtues || !rested.tag.includes('no virtue named')) errors.push(`sage: the resting server's deed was coloured (${JSON.stringify(rested)})`);
    await page.click('[data-deed="4"]'); // taken down: the day holds five
    await page.click('[data-deed-detail="4"] [data-strike]');
    const restBefore = await calls();
    await page.click('[data-cal-add="17"]');
    await fill('[data-cal-text]', 'March a mile in the rain');
    const manual = await page.evaluate(() => ({ set: document.querySelector('[data-cal-set]')?.disabled, ask: document.querySelector('.cal-ask')?.textContent ?? '' }));
    console.log('the sage resting:', JSON.stringify(manual));
    if (manual.set !== true || !manual.ask.includes('can’t be reached')) errors.push(`sage: while the server rests the deed could be set unnamed (${JSON.stringify(manual)})`);
    if ((await calls()) !== restBefore) errors.push('sage: asked again while the server rests');

    // 4) the settings ask for no key: nothing to type, nothing to dismiss
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 200));
    await page.evaluate(() => window.__game.openPanel('settings'));
    const tome = await page.evaluate(() => ({
      input: !!document.querySelector('[data-sage-key], input[type="password"]'),
      stored: localStorage.getItem('crownbound_sage_key'),
    }));
    console.log('the settings, keyless:', JSON.stringify(tome));
    if (tome.input || tome.stored !== null) errors.push(`sage: the settings still ask for a key (${JSON.stringify(tome)})`);
  } else if (scenario === 'chronicle') {
    const read = () =>
      page.evaluate(() => {
        const st = window.__game.getState();
        return {
          version: st.saveVersion,
          latest: window.__game.CONFIG.saveVersion,
          texts: st.chronicle.map((e) => e.text),
          weeks: st.chronicle.map((e) => e.week),
          trained: st.history.map((h) => h.statTrained).filter(Boolean),
          calls: Number(sessionStorage.getItem('smoke-calls') || 0),
        };
      });
    const reload = async () => {
      await page.reload({ waitUntil: WAIT });
      await new Promise((r) => setTimeout(r, 2000));
    };

    // 1) migration lands on the current version; a failed call writes nothing
    const first = await read();
    console.log('chronicle load 1 (API fails):', JSON.stringify(first));
    if (first.version !== first.latest) errors.push(`chronicle: saveVersion ${first.version} != current ${first.latest}`);
    if (first.trained.some((v) => v === 'str' || v === 'agi') || !first.trained.includes('ath'))
      errors.push(`chronicle: old deeds not re-read as athletic (${first.trained.join()})`);
    if (first.calls !== 1) errors.push(`chronicle: ${first.calls} API calls on a failing load != 1`);
    if (first.texts.length !== 0) errors.push('chronicle: an entry was written despite the failure');

    // 2) the next load is the retry: exactly one written entry, the oldest week
    await reload();
    const second = await read();
    console.log('chronicle load 2:', JSON.stringify(second));
    if (second.texts.length !== 1 || !second.texts[0].includes('yard'))
      errors.push(`chronicle: load 2 wrote ${JSON.stringify(second.texts)}, wanted the oldest week only`);
    if (second.calls !== 2) errors.push(`chronicle: ${second.calls} API calls by load 2 != 2`);
    const charge = await page.evaluate(() => ({
      text: sessionStorage.getItem('smoke-charge') || '',
      village: window.__game.CONFIG.realm.village,
    }));
    if (!charge.text.includes(`Name the village, ${charge.village}`))
      errors.push('chronicle: the chronicler is not told to name the village');

    // 3) then the silent week for free and the last week in prose, in order
    await reload();
    const third = await read();
    console.log('chronicle load 3:', JSON.stringify(third));
    if (third.texts.length !== 3) errors.push(`chronicle: ${third.texts.length} entries after load 3 != 3`);
    else {
      if (!third.texts[1].includes('blank')) errors.push('chronicle: the empty week was not left blank');
      if (!third.texts[2].includes('ball court')) errors.push('chronicle: the last week is not the tennis entry');
      if ([...third.weeks].sort().join() !== third.weeks.join()) errors.push('chronicle: entries out of week order');
    }
    if (third.calls !== 3) errors.push(`chronicle: ${third.calls} API calls by load 3 != 3 (silent week must be free)`);

    // 4) nothing more is owed: a further load neither calls nor writes
    await reload();
    const fourth = await read();
    if (fourth.texts.length !== 3 || fourth.calls !== 3)
      errors.push(`chronicle: a caught-up load still wrote or called (${fourth.texts.length} entries, ${fourth.calls} calls)`);

    // 5) the Tome shows the journal, newest week first
    await page.evaluate(() => window.__game.openPanel('tome'));
    const shown = await page.evaluate(() =>
      [...document.querySelectorAll('.journal-entry .journal-prose')].map((p) => p.textContent)
    );
    console.log('chronicle in the Tome:', JSON.stringify(shown));
    if (shown.length !== 3) errors.push(`chronicle: Tome shows ${shown.length} journal entries != 3`);
    else if (!shown[0].includes('ball court')) errors.push('chronicle: Tome journal is not newest-first');
    await page.screenshot({ path: 'scripts/smoke-chronicle.png' });
  } else if (scenario === 'market') {
    // The peddler's cart is gone (2026-12-12): nothing stands on her old pitch
    // and nothing sells there. What a man owns still works at home: seed a
    // save that owns the rug and the cudgel with a full larder, then check the
    // rug in the hovel, the cudgel in hand, the rack and the chest.
    await page.goto(`http://localhost:${PORT}/?smoke=market${DAY}`, { waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const cap = await page.evaluate(() => window.__game.CONFIG.chest.larderCap);
    await page.evaluate((cap) => {
      const g = window.__game;
      const copy = JSON.parse(g.exportSave());
      copy.coins = 2000;
      copy.shop = { owned: ['rug', 'cudgel'] };
      copy.chest = { ...(copy.chest ?? {}), wielded: 'cudgel', loaves: cap };
      return g.importSave(JSON.stringify(copy));
    }, cap);
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));

    // 1) no cart, no shop, nothing offered on the old pitch
    const gone = await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = 1.5; // where her stall stood
      g.player.pos.z = 9.0;
      return {
        cart: 'cart' in g,
        shopPanel: !!document.getElementById('shop-panel'),
        layout: 'cart' in g.layout.LAYOUT,
      };
    });
    await new Promise((r) => setTimeout(r, 600));
    const pitchPrompt = await page.evaluate(() => {
      const el = document.getElementById('interact-prompt');
      return el.classList.contains('hidden') ? '' : el.textContent;
    });
    console.log('gone:', JSON.stringify({ ...gone, pitchPrompt }));
    if (gone.cart) errors.push('market: the game still has a cart');
    if (gone.shopPanel) errors.push('market: the shop panel is still in the page');
    if (gone.layout) errors.push('market: the layout still has the cart\'s pitch');
    if (/peddler|cart|shop/i.test(pitchPrompt)) errors.push(`market: the old pitch still offers "${pitchPrompt}"`);

    // 2) what he owns still shows and works
    const owned = await page.evaluate(() => ({
      rug: window.__game.homeUpgrades.rug.visible,
      damage: window.__game.player.attackDamage,
      coins: window.__game.getState().coins,
    }));
    console.log('owned:', JSON.stringify(owned));
    if (!owned.rug) errors.push('market: the rug he owns is not shown in the hovel');
    if (owned.damage !== 2) errors.push(`market: attackDamage ${owned.damage} != 2 with the cudgel`);
    if (owned.coins !== 2000) errors.push(`market: coins ${owned.coins} changed`);


    // 6b) home: at the rack by the door the stick and the cudgel trade places
    //     in hand (each pictured, each with its read-more, without the cart's
    //     talk of buying); then the chest: E lifts the lid, the panel holds
    //     the larder, and a loaf mends the wounded
    await page.evaluate(() => {
      const g = window.__game;
      g.door.isOpen || g.door.toggle(); // the rack is reached from inside
      g.player.pos.x = -7.95; // inside the hovel, before the rack
      g.player.pos.z = 2.3;
    });
    await page.waitForFunction(() => document.getElementById('interact-prompt').textContent.includes('weapon rack'), { timeout: 4000 }).catch(() => {});
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 400));
    const rackOpen = await page.evaluate(() => ({
      panel: !document.getElementById('rack-panel').classList.contains('hidden'),
      hand: document.getElementById('rack-body').textContent.includes('oak cudgel'),
      pictures: [...document.querySelectorAll('#rack-body .ware-pic svg')].filter(
        (svg) => svg.querySelectorAll('path, rect, circle, ellipse').length >= 5
      ).length,
    }));
    console.log('rack:', JSON.stringify(rackOpen));
    if (!rackOpen.panel) errors.push('market: E at the rack did not open its panel');
    if (rackOpen.pictures !== 2) errors.push(`market: rack shows ${rackOpen.pictures} pictures, not 2 (stick, cudgel)`);
    await page.click('#rack-body .ware-pic[data-more="cudgel"]');
    await new Promise((r) => setTimeout(r, 150));
    const rackLore = await page.evaluate(() => document.querySelector('#rack-body .ware-more')?.textContent ?? '');
    if (!rackLore.includes('How to use it')) errors.push('market: the rack\'s cudgel did not unfold its read-more');
    if (rackLore.includes('Once bought')) errors.push('market: the rack\'s read-more still talks of buying');
    await page.click('#rack-body .ware-more-link[data-more="cudgel"]');
    await new Promise((r) => setTimeout(r, 150));
    await page.click('[data-wield="stick"]');
    await new Promise((r) => setTimeout(r, 150));
    const stickDamage = await page.evaluate(() => window.__game.player.attackDamage);
    await page.click('[data-wield="cudgel"]');
    await new Promise((r) => setTimeout(r, 150));
    const swapped = await page.evaluate(() => ({
      damage: window.__game.player.attackDamage,
      wielded: window.__game.getState().chest.wielded,
    }));
    console.log('swap:', JSON.stringify({ stickDamage, ...swapped }));
    if (stickDamage !== 1) errors.push(`market: stick in hand but attackDamage ${stickDamage} != 1`);
    if (swapped.damage !== 2 || swapped.wielded !== 'cudgel') errors.push(`market: cudgel back in hand -> ${JSON.stringify(swapped)}`);
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -9.2; // inside the hovel, at the chest's corner against the -z wall
      g.player.pos.z = 1.05;
      g.player.takeDamage(6, 0, 0);
    });
    await page.waitForFunction(() => document.getElementById('interact-prompt').textContent.includes('open the chest'), { timeout: 4000 }).catch(() => {});
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 400));
    const chestOpen = await page.evaluate(() => ({
      panel: !document.getElementById('chest-panel').classList.contains('hidden'),
      lid: window.__game.chest.isOpen,
      // the larder's loaf, with its picture
      pictures: [...document.querySelectorAll('#chest-body .ware-pic svg')].filter(
        (svg) => svg.querySelectorAll('path, rect, circle, ellipse').length >= 5
      ).length,
    }));
    console.log('chest:', JSON.stringify(chestOpen));
    if (!chestOpen.panel || !chestOpen.lid) errors.push('market: E at the chest did not open lid + panel');
    if (chestOpen.pictures !== 1) errors.push(`market: chest shows ${chestOpen.pictures} pictures, not 1 (the loaf)`);
    await page.click('[data-eat]');
    await new Promise((r) => setTimeout(r, 150));
    const fed = await page.evaluate(() => ({
      hp: window.__game.player.hp,
      loaves: window.__game.getState().chest.loaves,
      haleNow: document.querySelector('[data-eat]').disabled,
    }));
    console.log('loaf:', JSON.stringify(fed));
    if (fed.hp !== 20) errors.push(`market: loaf left hp at ${fed.hp}`);
    if (fed.loaves !== cap - 1) errors.push(`market: larder ${fed.loaves} != ${cap - 1} after eating`);
    if (!fed.haleNow) errors.push('market: eating still offered at full health');
    await page.screenshot({ path: 'scripts/smoke-chest.png' });
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));
    if (await page.evaluate(() => window.__game.chest.isOpen)) errors.push('market: closing the chest panel left the lid up');
  } else if (scenario === 'farm') {
    // The miller's strip. A v10 save gains a fallow field; E at a ridge works
    // it (tool in hand, the ridge redrawn, no pay yet); the last ridge
    // finishes the job and pays the wage once; one job a day; the save
    // carries it across a reload. Then the rest of the crop on a pinned clock
    // — sow, weed, reap — to the harvest and back to stubble.
    const read = () =>
      page.evaluate(() => {
        const g = window.__game;
        const st = g.getState();
        const prompt = document.getElementById('interact-prompt');
        return {
          version: st.saveVersion,
          latest: g.CONFIG.saveVersion,
          farm: st.farm,
          coins: st.coins,
          looks: g.field.looks(),
          job: g.farmJob(),
          mode: g.player.mode,
          stick: g.player.mesh.weapon.visible,
          hoe: g.player.mesh.tools.hoe.visible,
          prompt: prompt.classList.contains('hidden') ? '' : prompt.textContent,
          promptRow: g.field.spot.row,
          toasts: document.getElementById('toasts').textContent,
        };
      });
    // stand beside a ridge's middle, a step off its crest
    const standAt = (row) =>
      page.evaluate((r) => {
        const g = window.__game;
        const p = g.field.nearestOnRow(r, g.field.at.x, g.field.at.z);
        g.player.pos.x = p.x + 0.35;
        g.player.pos.z = p.z + 0.3;
      }, row);
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 100 }, arg).then(() => true, () => false);
    const rows = await page.evaluate(() => window.__game.CONFIG.farm.rows);
    const all = (looks, name) => looks.length === rows && looks.every((l) => l === name);
    const wage = await page.evaluate(() => window.__game.CONFIG.farm.wage);
    const harvestPay = await page.evaluate(() => window.__game.CONFIG.farm.harvestPay);

    // 1) the migration: current version, a fallow strip, stubble drawn
    const fallow = await read();
    console.log('migrated:', JSON.stringify({ version: fallow.version, farm: fallow.farm, looks: fallow.looks, job: fallow.job }));
    if (fallow.version !== fallow.latest) errors.push(`farm: saveVersion ${fallow.version} != current ${fallow.latest}`);
    if (fallow.farm?.stage !== 0 || fallow.farm?.done?.length !== 0 || fallow.farm?.workedOn !== null)
      errors.push(`farm: migrated field ${JSON.stringify(fallow.farm)} is not fallow`);
    if (!all(fallow.looks, 'stubble')) errors.push(`farm: fallow strip drawn as ${fallow.looks}`);
    if (fallow.job !== 'till') errors.push(`farm: first job ${fallow.job} != till`);

    // 2) at a ridge the prompt offers the day's job; E sends him to the head
    // of the ridge and he takes up the hoe there
    await standAt(2);
    if (!(await until(() => document.getElementById('interact-prompt').textContent.includes('till this ridge'))))
      errors.push(`farm: prompt "${(await read()).prompt}" does not offer the tilling`);
    await page.keyboard.press('KeyE');
    const walking = await page.evaluate(() => ({ route: !!window.__game.player.route, mode: window.__game.player.mode }));
    if (!walking.route && walking.mode !== 'work') errors.push('farm: E at the ridge sent him nowhere');
    // Looked at every frame: a frame at work with the prompt gone (it goes with
    // the next frame, not the keypress) is the snapshot.
    const midWork = await page
      .waitForFunction(
        () => {
          const g = window.__game;
          const prompt = document.getElementById('interact-prompt');
          if (g.player.mode !== 'work') return false;
          window.__farmSeen = { mode: 'work', hoe: g.player.mesh.tools.hoe.visible, stick: g.player.mesh.weapon.visible, prompt: prompt.classList.contains('hidden') ? '' : prompt.textContent };
          return window.__farmSeen.prompt === '' && window.__farmSeen;
        },
        { polling: 'raf', timeout: 15000 }
      )
      .then((h) => h.jsonValue(), () => null);
    // never caught mid-work with the prompt gone: report the last work frame seen, if any
    const working = midWork ?? (await page.evaluate(() => window.__farmSeen ?? null));
    console.log('working:', JSON.stringify(working));
    if (!working) errors.push('farm: E at the ridge did not start the work');
    else {
      if (!working.hoe || working.stick) errors.push(`farm: tilling with hoe ${working.hoe} / stick ${working.stick} — the hoe should be in hand`);
      if (working.prompt) errors.push(`farm: prompt "${working.prompt}" still showing while he works`);
    }

    // 2b) the ridge changes only as far as the hoe has gone: partway along,
    // a stretch is furrow from the end he began at and the rest still stubble
    if (!(await until(() => (window.__game.getState().farm.part[2]?.k ?? 0) >= 0.3, undefined, 20000)))
      errors.push(`farm: no stretch of ridge 2 worked (${JSON.stringify((await read()).farm)})`);
    const partway = await page.evaluate(() => {
      const g = window.__game;
      const p = g.getState().farm.part[2];
      const HL = g.field.halfLength;
      const at = (u) => { const w = g.field.ridgePoint(2, u); return g.field.riseAt(w.x, w.z); };
      const doneU = p.end * (HL - 1); // a step in from the end he began at
      const leftU = -p.end * (HL - 1); // ...and a step in from the other
      return { part: p, parts: g.farmRowParts(), done: g.getState().farm.done, crownWorked: at(doneU), crownLeft: at(leftU), mode: g.player.mode,
        // he stands on the earth, not in it
        feet: g.player.pos.y, ground: g.player.groundAt(g.player.pos.x, g.player.pos.z), rise: g.field.riseAt(g.player.pos.x, g.player.pos.z) };
    });
    console.log('partway:', JSON.stringify(partway));
    if (partway.done.length) errors.push(`farm: ridge done ${partway.done} partway along it`);
    if (partway.parts[2]?.look !== 'furrow') errors.push(`farm: the worked stretch wears ${partway.parts[2]?.look}, not furrow`);
    if (!(partway.crownWorked > 0.2 && partway.crownLeft < 0.12))
      errors.push(`farm: the crown stands ${partway.crownWorked} where worked and ${partway.crownLeft} where not — the whole ridge changed at once`);
    if (Math.abs(partway.feet - partway.ground) > 0.02 || !(partway.rise > 0.03))
      errors.push(`farm: his feet at ${partway.feet} and the earth at ${partway.ground} (rise ${partway.rise}) — he is not walking on it`);

    // 2c) a movement key calls him off; what is worked stays worked, and is saved
    await page.keyboard.down('KeyS');
    await new Promise((r) => setTimeout(r, 450));
    await page.keyboard.up('KeyS');
    await new Promise((r) => setTimeout(r, 900));
    const left = await page.evaluate(() => ({
      mode: window.__game.player.mode,
      stick: window.__game.player.mesh.weapon.visible,
      part: window.__game.getState().farm.part[2],
      saved: JSON.parse(localStorage.getItem('crownbound_save')).farm.part[2],
    }));
    console.log('called off:', JSON.stringify(left));
    if (left.mode !== 'normal' || !left.stick) errors.push(`farm: a movement key left him at ${left.mode} (stick ${left.stick})`);
    if (!left.part || left.part.k < partway.part.k) errors.push(`farm: the stretch worked was lost on leaving the ridge (${JSON.stringify(left.part)})`);
    if (!left.saved || left.saved.k !== left.part?.k) errors.push(`farm: the stretch worked was not saved (${JSON.stringify(left.saved)})`);

    // 2d) E again takes up where he left off, from the same end
    await standAt(2);
    await until(() => {
      const g = window.__game;
      const s = g.field.spot;
      return s.row === 2 && Math.hypot(g.player.pos.x - s.x, g.player.pos.z - s.z) < s.radius; // aimed from here, not last frame
    }, undefined, 5000);
    await page.keyboard.press('KeyE');
    // where he stands the first frame he is back at work (read in that frame: they are slow here)
    const resumed = await page
      .waitForFunction(
        () => {
          const g = window.__game;
          if (g.player.mode !== 'work') return false;
          const HL = g.field.halfLength;
          const u = g.field.toField(g.player.pos.x, g.player.pos.z).u;
          return { k: (HL - g.getState().farm.part[2].end * u) / (HL * 2) };
        },
        { polling: 'raf', timeout: 15000 }
      )
      .then((h) => h.jsonValue(), () => null);
    console.log('resumed:', JSON.stringify(resumed));
    if (!resumed) errors.push('farm: E did not take him back to the ridge');
    else if (Math.abs(resumed.k - left.part.k) > 0.12) errors.push(`farm: resumed at ${resumed.k.toFixed(2)} of the ridge, not where he left off (${left.part.k})`);

    // 3) the ridge is done: redrawn as a furrow, the stick back, no pay yet,
    // and the prompt has moved on to a ridge that still wants the hoe
    if (!(await until(() => window.__game.getState().farm.done.length === 1, undefined, 30000))) errors.push('farm: the ridge was never finished');
    await new Promise((r) => setTimeout(r, 300));
    const one = await read();
    console.log('one ridge:', JSON.stringify({ farm: one.farm, looks: one.looks, coins: one.coins, prompt: one.prompt, promptRow: one.promptRow }));
    if (one.farm.done[0] !== 2) errors.push(`farm: worked ridge ${one.farm.done[0]} != 2, the one he stood at`);
    if (Object.keys(one.farm.part).length) errors.push(`farm: a finished ridge still counted as begun (${JSON.stringify(one.farm.part)})`);
    if (one.looks[2] !== 'furrow' || one.looks.filter((l) => l === 'stubble').length !== rows - 1)
      errors.push(`farm: after one ridge the strip is drawn ${one.looks}`);
    if (one.mode !== 'normal' || !one.stick || one.hoe) errors.push(`farm: after the ridge mode ${one.mode}, stick ${one.stick}, hoe ${one.hoe}`);
    if (one.coins !== 30) errors.push(`farm: paid ${one.coins - 30}c before the job was done`);
    if (!one.prompt.includes('till this ridge') || one.promptRow === 2)
      errors.push(`farm: prompt "${one.prompt}" on ridge ${one.promptRow} — should offer a ridge still untilled`);

    // the tilled ridge stands up off the ground: on its crown he is higher than in the furrow beside it
    const heights = await page.evaluate(() => {
      const g = window.__game;
      const at = (side) => {
        const w = g.field.ridgePoint(2, 0, side);
        return g.player.groundAt(w.x, w.z);
      };
      return { crown: at(0), furrow: at(g.field.ridgeHalf) };
    });
    if (!(heights.crown - heights.furrow > 0.15)) errors.push(`farm: the tilled crown ${heights.crown} is not above its furrow ${heights.furrow} underfoot`);

    // 4) the other ridges (worked briskly — the pace is a tuning number): the
    // last one finishes the job and the miller pays, once
    const pace = await page.evaluate(() => window.__game.CONFIG.farm.workPace);
    await page.evaluate(() => { window.__game.CONFIG.farm.workPace = 9; });
    for (const row of Array.from({ length: rows }, (_, r) => r).filter((r) => r !== 2)) {
      await standAt(row);
      // the spot aimed at this ridge FROM HERE: its row alone can be last frame's, aimed from where he stood
      // (an E with nothing in reach is lost — for an afternoon it opened the journal, and stalled every ridge after)
      await until((r) => {
        const g = window.__game;
        const s = g.field.spot;
        return s.row === r && Math.hypot(g.player.pos.x - s.x, g.player.pos.z - s.z) < s.radius;
      }, row, 5000);
      await page.keyboard.press('KeyE');
      const worked = await until((r) => {
        const f = window.__game.getState().farm;
        return f.done.includes(r) || f.stage === 1;
      }, row, 30000);
      if (!worked) {
        const why = await page.evaluate(() => { const g = window.__game; const p = document.getElementById('interact-prompt'); return { panel: g.openPanelId(), mode: g.player.mode, enabled: g.player.isEnabled(), spot: g.field.spot.row, prompt: p.classList.contains('hidden') ? '' : p.textContent, x: +g.player.pos.x.toFixed(2), z: +g.player.pos.z.toFixed(2) }; });
        errors.push(`farm: ridge ${row} was never finished (${JSON.stringify(why)})`);
      }
    }
    await page.evaluate((p) => { window.__game.CONFIG.farm.workPace = p; }, pace);
    await new Promise((r) => setTimeout(r, 300));
    const tilled = await read();
    console.log('tilled:', JSON.stringify({ farm: tilled.farm, looks: tilled.looks, coins: tilled.coins, job: tilled.job, prompt: tilled.prompt, toasts: tilled.toasts }));
    if (tilled.farm.stage !== 1 || tilled.farm.done.length !== 0 || tilled.farm.workedOn !== dstr(0))
      errors.push(`farm: after tilling the field is ${JSON.stringify(tilled.farm)}`);
    if (tilled.coins !== 30 + wage) errors.push(`farm: coins ${tilled.coins} != ${30 + wage} after the day's wage`);
    if (!all(tilled.looks, 'furrow')) errors.push(`farm: tilled strip drawn as ${tilled.looks}`);
    if (!tilled.toasts.includes('The field is tilled')) errors.push(`farm: no wage toast ("${tilled.toasts}")`);

    // 5) one job a day: nothing more to do, E only looks the strip over
    if (tilled.job !== null) errors.push(`farm: a second job (${tilled.job}) offered the same day`);
    if (!(await until(() => document.getElementById('interact-prompt').textContent.includes('look over the field'), undefined, 5000)))
      errors.push(`farm: prompt "${(await read()).prompt}" after the day's job`);
    await page.keyboard.press('KeyE');
    await new Promise((r) => setTimeout(r, 500));
    const idle = await page.evaluate(() => ({
      mode: window.__game.player.mode,
      refused: window.__game.workFarmRow(0),
      toasts: document.getElementById('toasts').textContent,
      coins: window.__game.getState().coins,
    }));
    console.log('same day:', JSON.stringify(idle));
    if (idle.mode === 'work' || idle.refused !== null || idle.coins !== 30 + wage) errors.push('farm: more work was had the same day');
    if (!idle.toasts.includes('tomorrow')) errors.push(`farm: no word on what the strip waits for ("${idle.toasts}")`);

    // 6) the save carries the field across a reload
    await page.reload({ waitUntil: WAIT });
    await new Promise((r) => setTimeout(r, 2000));
    const kept = await read();
    console.log('after reload:', JSON.stringify({ farm: kept.farm, looks: kept.looks, coins: kept.coins, job: kept.job }));
    if (kept.farm.stage !== 1 || !all(kept.looks, 'furrow') || kept.coins !== 30 + wage || kept.job !== null)
      errors.push(`farm: the field did not survive a reload: ${JSON.stringify(kept.farm)} drawn ${kept.looks}`);

    // 7) the rest of the crop, a day at a time on a pinned clock
    const crop = await page.evaluate((n) => {
      const g = window.__game;
      const day = (offset) => {
        const d = new Date();
        d.setDate(d.getDate() + offset);
        return d;
      };
      const workAll = (d) => {
        const results = [];
        for (let r = 0; r < n; r++) results.push(g.workFarmRow(r, d));
        return results;
      };
      const out = {};
      // day 1: sowing
      out.sowJob = g.farmJob(day(1));
      out.beforeSow = g.farmRowLooks(day(1));
      out.firstSown = g.workFarmRow(3, day(1));
      out.twice = g.workFarmRow(3, day(1)); // the same ridge again
      out.partSown = g.farmRowLooks(day(1));
      // a stretch of ridge 5 sown from its +u end: begun, not done, and not
      // to be begun again from the other end
      out.stretch = g.workFarmStretch(5, 1, 0.4, day(1));
      out.shorter = g.workFarmStretch(5, 1, 0.2, day(1)); // no ground lost
      out.otherEnd = g.workFarmStretch(5, -1, 0.5, day(1));
      out.parts = g.farmRowParts(day(1));
      out.stretchLooks = g.farmRowLooks(day(1));
      out.sowing = workAll(day(1)); // ridge 3 refuses, the rest finish it
      out.partsAfter = g.farmRowParts(day(1));
      out.partLeft = g.getState().farm.part;
      out.sown = g.farmRowLooks(day(1));
      out.sameDay = g.farmJob(day(1));
      out.coinsSown = g.getState().coins;
      // a night later the shoots are up, weeds among them — and wait as long as he likes
      out.weedy = g.farmRowLooks(day(2));
      out.muchLater = g.farmRowLooks(day(12));
      out.tendJob = g.farmJob(day(2));
      workAll(day(2));
      out.tended = g.farmRowLooks(day(2));
      // day 3: the wheat stands ripe; reaping
      out.ripe = g.farmRowLooks(day(3));
      out.reapJob = g.farmJob(day(3));
      out.firstCut = g.workFarmRow(0, day(3));
      out.partCut = g.farmRowLooks(day(3));
      const before = g.getState().history.length;
      out.reaping = workAll(day(3));
      out.stooks = g.farmRowLooks(day(3));
      out.harvestDeeds = g.getState().history.slice(before).map((h) => h.type);
      out.coinsEnd = g.getState().coins;
      out.farmEnd = g.getState().farm;
      // day 4: the sheaves are gone, the strip wants the hoe again
      out.stubble = g.farmRowLooks(day(4));
      out.nextJob = g.farmJob(day(4));
      return out;
    }, rows);
    console.log('crop:', JSON.stringify(crop));
    if (crop.sowJob !== 'sow' || !all(crop.beforeSow, 'furrow')) errors.push(`farm: day 1 offers ${crop.sowJob} on ${crop.beforeSow}`);
    if (crop.firstSown?.job !== 'sow' || crop.firstSown?.done || crop.firstSown?.coins !== 0)
      errors.push(`farm: first sown ridge returned ${JSON.stringify(crop.firstSown)}`);
    if (crop.twice !== null) errors.push('farm: the same ridge was sown twice');
    if (crop.partSown[3] !== 'sown' || crop.partSown.filter((l) => l === 'furrow').length !== rows - 1)
      errors.push(`farm: half-sown strip drawn ${crop.partSown}`);
    if (crop.stretch?.done !== false || crop.shorter?.done !== false || crop.otherEnd !== null)
      errors.push(`farm: stretches of ridge 5 returned ${JSON.stringify([crop.stretch, crop.shorter, crop.otherEnd])}`);
    if (JSON.stringify(crop.parts) !== JSON.stringify({ 5: { end: 1, k: 0.4, look: 'sown' } }))
      errors.push(`farm: ridge 5 half sown is ${JSON.stringify(crop.parts)}`);
    if (crop.stretchLooks[5] !== 'furrow') errors.push(`farm: a ridge half sown counted as sown (${crop.stretchLooks[5]})`);
    if (Object.keys(crop.partsAfter).length || Object.keys(crop.partLeft).length)
      errors.push(`farm: begun ridges ${JSON.stringify(crop.partLeft)} outlived the finished job`);
    const last = crop.sowing.at(-1);
    if (!last?.done || last.coins !== wage) errors.push(`farm: the last sown ridge returned ${JSON.stringify(last)}`);
    if (!all(crop.sown, 'sown') || crop.sameDay !== null) errors.push(`farm: sown strip drawn ${crop.sown}, job ${crop.sameDay}`);
    if (crop.coinsSown !== 30 + wage * 2) errors.push(`farm: coins ${crop.coinsSown} != ${30 + wage * 2} after sowing`);
    if (!all(crop.weedy, 'weedy') || !all(crop.muchLater, 'weedy')) errors.push(`farm: the night after sowing ${crop.weedy}; twelve days on ${crop.muchLater}`);
    if (crop.tendJob !== 'tend' || !all(crop.tended, 'tended')) errors.push(`farm: weeding ${crop.tendJob} left ${crop.tended}`);
    if (!all(crop.ripe, 'ripe') || crop.reapJob !== 'reap') errors.push(`farm: day 3 ${crop.reapJob} on ${crop.ripe}`);
    if (crop.partCut[0] !== 'stook' || crop.partCut.filter((l) => l === 'ripe').length !== rows - 1)
      errors.push(`farm: half-reaped strip drawn ${crop.partCut}`);
    if (crop.reaping.at(-1)?.coins !== harvestPay) errors.push(`farm: harvest paid ${crop.reaping.at(-1)?.coins} != ${harvestPay}`);
    if (crop.harvestDeeds.join() !== 'harvest') errors.push(`farm: harvest wrote history [${crop.harvestDeeds}] != one harvest deed`);
    if (crop.coinsEnd !== 30 + wage * 3 + harvestPay) errors.push(`farm: coins ${crop.coinsEnd} != ${30 + wage * 3 + harvestPay} after the whole crop`);
    if (crop.farmEnd.stage !== 0 || crop.farmEnd.done.length !== 0) errors.push(`farm: after the harvest the field is ${JSON.stringify(crop.farmEnd)}`);
    if (!all(crop.stooks, 'stook') || !all(crop.stubble, 'stubble') || crop.nextJob !== 'till')
      errors.push(`farm: harvest day ${crop.stooks}; the day after ${crop.stubble}, job ${crop.nextJob}`);
    const xp = await page.evaluate(() => Object.values(window.__game.getState().stats).map((s) => `${s.level}:${s.xp}`).join());
    // (every virtue there is — five since The Five Virtues — still at level 1 with nothing toward the next)
    if (!/^1:0(,1:0)*$/.test(xp)) errors.push(`farm: field work trained a virtue (${xp})`);

    // 8) How to Play (the settings) knows the strip and its pay
    await page.evaluate(() => window.__game.openPanel('settings'));
    const rulesKnow = await page.evaluate(() => {
      const C = window.__game.CONFIG;
      const text = document.getElementById('settings-body').textContent;
      return text.includes('The Wheat Field') && text.includes(`${C.farm.wage} coins`) && text.includes(`${C.farm.harvestPay} coins`);
    });
    if (!rulesKnow) errors.push('farm: How to Play is silent on the strip or its pay');
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    // for the eye: a strip part brought in, the sickle mid-cut on a ridge half
    // reaped, seen from the gate side
    await page.evaluate(() => {
      const g = window.__game;
      const HL = g.field.halfLength;
      g.field.draw(g.field.looks().map((_, r) => (r < 3 ? 'stook' : 'ripe')), { 3: { end: -1, k: 0.45, look: 'stook' } });
      const u = -HL + 0.45 * HL * 2 + 0.6; // just short of the standing wheat
      const from = g.field.ridgePoint(3, u, -0.5);
      const to = g.field.ridgePoint(3, HL - 0.6, -0.5);
      const ahead = g.field.ridgePoint(3, u + 0.6, 0);
      g.player.pos.x = from.x;
      g.player.pos.z = from.z;
      g.orbitCam.setView(-2.75, 0.36, 6.5);
      g.CONFIG.farm.strokeTime = 4; // hold the pose for the camera
      g.CONFIG.farm.workPace = 0.01; // ...and the man
      g.player.startWork('reap', from, to, Math.atan2(ahead.x - from.x, ahead.z - from.z));
    });
    await new Promise((r) => setTimeout(r, 2600));
    await page.screenshot({ path: 'scripts/smoke-farm.png' });
  } else if (scenario === 'plough') {
    // The plough by the field gate, on a blank save (a tilling day). E at its
    // handles takes them; it goes where he goes, turning like a cart, and
    // stops at a fence; E at a ridge ploughs it; C sets it down. Every step of
    // the player is taken by hand (the loop's own are stopped), so the numbers
    // do not hang on the frame rate; the prompts are the loop's and are waited for.
    await page.evaluate(() => {
      const g = window.__game;
      const p = g.player;
      const DT = 1 / 60;
      const real = p.update;
      p.update = () => {};
      const pl = g.field.plough;
      const inField = () => g.field.toField(p.pos.x, p.pos.z);
      window.__pl = {
        key: (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code })),
        run: (seconds, yaw = p.facing + Math.PI) => {
          for (let i = 0; i < Math.round(seconds / DT); i++) real(DT, yaw, g.colliders);
        },
        // step until `done()` or `max` seconds; how long it took, or -1. `each` is called every step.
        until: (done, max = 30, each = null) => {
          for (let i = 0; i < max / DT; i++) {
            if (done()) return i * DT;
            real(DT, p.facing + Math.PI, g.colliders);
            if (each) each();
          }
          return done() ? max : -1;
        },
        // set him down (plough and all, if it is in his hands) at a spot on the strip
        put: (u, v, facing) => {
          const w = g.field.ridgePoint(0, u, v - g.field.toField(g.field.ridgePoint(0, 0).x, g.field.ridgePoint(0, 0).z).v);
          p.pos.x = w.x;
          p.pos.z = w.z;
          p.vel.set(0, 0);
          if (facing !== undefined) p.facing = facing;
          real(DT, 0, g.colliders);
        },
        // how far his fists are from the handles' ends
        fists: () => {
          p.mesh.group.updateMatrixWorld(true);
          return [0, 1].map((i) => {
            const fist = p.mesh.arms[i].fore.localToWorld(p.mesh.arms[i].fore.position.clone().set(0, -0.27, 0));
            return fist.distanceTo(pl.hands[i]);
          });
        },
        // the front of the wheels, on the strip
        nose: () => g.field.toField(p.pos.x + Math.sin(p.facing) * pl.nose, p.pos.z + Math.cos(p.facing) * pl.nose),
        read: () => {
          const f = inField();
          const prompt = document.getElementById('interact-prompt');
          const st = g.getState();
          return {
            mode: p.mode, haul: !!p.haul, held: pl.held, working: pl.working, u: f.u, v: f.v, facing: p.facing,
            stick: p.mesh.weapon.visible, hoe: p.mesh.tools.hoe.visible, airborne: p.airborne,
            backing: p.work?.backing ?? null, route: !!p.route,
            parked: g.colliders.filter((c) => c.x > 1e5).length,
            prompt: prompt.classList.contains('hidden') ? '' : prompt.textContent,
            farm: JSON.parse(JSON.stringify(st.farm)), coins: st.coins, stamina: st.stamina.current, job: g.farmJob(),
            toasts: document.getElementById('toasts').textContent,
          };
        },
      };
    });
    const read = () => page.evaluate(() => window.__pl.read());
    // (two frames first: a hidden or stale prompt keeps its last words, and he has just been set down elsewhere)
    const promptSays = async (text, ms = 6000) =>
      (await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))) ??
      page.waitForFunction((t) => { const el = document.getElementById('interact-prompt'); return !el.classList.contains('hidden') && el.textContent.includes(t); }, { timeout: ms, polling: 100 }, text).then(() => true, () => false);
    const pause = () => new Promise((r) => setTimeout(r, 350));
    const F = await page.evaluate(() => {
      const g = window.__game;
      const L = g.layout.LAYOUT.field;
      return { HL: g.field.halfLength, HW: (g.field.rows * L.spacing) / 2, margin: L.margin, spacing: L.spacing, rows: g.field.rows, along: Math.PI / 2 + L.rotY, C: g.CONFIG.farm, walk: g.CONFIG.player.walkSpeed, reach: g.field.plough.reach, nose: g.field.plough.nose };
    });
    const rowV = (row) => (row - (F.rows - 1) / 2) * F.spacing;

    // 1) laid by outside the gate: solid, and its handles offer themselves
    const laid = await page.evaluate(() => {
      const g = window.__game;
      const pl = g.field.plough;
      const st = { ...pl.stand };
      const body = { x: st.x + Math.sin(st.facing) * 1.9, z: st.z + Math.cos(st.facing) * 1.9 }; // the middle of it
      g.player.respawn(body.x, body.z);
      window.__pl.run(0.1);
      const pushed = Math.hypot(g.player.pos.x - body.x, g.player.pos.z - body.z);
      g.player.respawn(st.x - 0.7, st.z - 0.5);
      window.__pl.run(0.1);
      const f = g.field.toField(st.x, st.z);
      return { held: pl.held, pushed, u: f.u, v: f.v, shown: pl.group.visible && !!pl.group.parent };
    });
    console.log('laid by:', JSON.stringify(laid));
    if (laid.held || !laid.shown) errors.push(`plough: laid by, it is held ${laid.held} / shown ${laid.shown}`);
    if (!(laid.pushed > 0.3)) errors.push(`plough: a man set inside it was moved ${laid.pushed.toFixed(2)} — it is not solid`);
    if (!(Math.abs(laid.v) > F.HW + F.margin)) errors.push(`plough: it lies at v ${laid.v.toFixed(2)}, inside the fence`);
    if (!(await promptSays('take the plough'))) errors.push(`plough: prompt "${(await read()).prompt}" does not offer the handles`);

    // 2) E: he steps behind the handles, turns the way it points and takes them
    await page.keyboard.press('KeyE');
    const took = await page.evaluate(() => {
      const g = window.__game;
      const t = window.__pl.until(() => !!g.player.haul, 6);
      window.__pl.run(0.8); // the hands find the handles
      return { t, fists: window.__pl.fists(), ...window.__pl.read() };
    });
    console.log('taken:', JSON.stringify({ t: took.t, fists: took.fists, haul: took.haul, stick: took.stick, parked: took.parked, facing: took.facing }));
    if (!took.haul || !took.held) errors.push(`plough: E at the handles did not take them (walked ${took.t}s)`);
    if (took.stick) errors.push('plough: the stick is still in his fist with both hands on the plough');
    if (took.parked !== 3) errors.push(`plough: ${took.parked} of its colliders put away while it is carried, expected 3`);
    if (Math.abs(took.facing - F.along) > 0.06) errors.push(`plough: he took it facing ${took.facing.toFixed(2)}, it points ${F.along.toFixed(2)}`);
    if (took.fists.some((d) => !(d < 0.09))) errors.push(`plough: his fists are ${took.fists.map((d) => d.toFixed(2))} from the handles`);
    if (!(await promptSays('leave the plough'))) errors.push(`plough: prompt "${(await read()).prompt}" outside the fence, expected leave the plough`);
    if (!took.toasts.includes('The plough is in your hands')) errors.push('plough: its keys were not told');

    // 3) both hands are on it: no swing, no leap, no roll — and no stamina spent on them
    const handsFull = await page.evaluate(() => {
      const g = window.__game;
      const T = window.__pl;
      const before = g.getState().stamina.current;
      T.key('KeyF', true);
      T.key('KeyF', false);
      T.run(0.1);
      const swung = g.player.mode;
      T.key('Space', true);
      T.run(0.3);
      T.key('Space', false);
      return { swung, airborne: g.player.airborne, spent: before - g.getState().stamina.current, haul: !!g.player.haul };
    });
    if (handsFull.swung !== 'normal' || handsFull.airborne || handsFull.spent !== 0 || !handsFull.haul)
      errors.push(`plough: with the plough in hand ${JSON.stringify(handsFull)}, expected no swing, no leap, nothing spent`);
    await pause();

    // 4) it goes where he goes: slower than a walk, it comes round no faster
    // than it will, S draws it back, and its wheels turn
    const wheeled = await page.evaluate(() => {
      const g = window.__game;
      const p = g.player;
      const T = window.__pl;
      const pl = g.field.plough;
      const wheel = () => pl.group.children.find((c) => c.isGroup).rotation.x;
      const at0 = { x: p.pos.x, z: p.pos.z, w: wheel() };
      const f0 = p.facing;
      T.key('KeyW', true);
      T.run(1.0, f0 + Math.PI); // straight on
      const went = Math.hypot(p.pos.x - at0.x, p.pos.z - at0.z);
      const stood = Math.hypot(pl.stand.x - p.pos.x, pl.stand.z - p.pos.z);
      const rolled = Math.abs(wheel() - at0.w);
      T.run(0.5, f0 + Math.PI - Math.PI / 2); // steered a quarter turn aside
      const turned = Math.abs(p.facing - f0);
      T.key('KeyW', false);
      T.run(0.5);
      const f1 = p.facing;
      const at1 = { x: p.pos.x, z: p.pos.z };
      T.key('KeyS', true);
      T.run(1.0, f1 + Math.PI); // S: back the way he came
      T.key('KeyS', false);
      T.run(0.5);
      const back = (p.pos.x - at1.x) * Math.sin(f1) + (p.pos.z - at1.z) * Math.cos(f1);
      return { went, stood, rolled, turned, back, swung: Math.abs(p.facing - f1), fists: T.fists() };
    });
    console.log('wheeled:', JSON.stringify(wheeled));
    const haulSpeed = F.walk * F.C.haulPace;
    if (!(wheeled.went > haulSpeed * 0.75 && wheeled.went < haulSpeed * 1.02)) errors.push(`plough: a second's walk took it ${wheeled.went.toFixed(2)}, expected about ${haulSpeed.toFixed(2)}`);
    if (wheeled.stood > 0.01) errors.push(`plough: it stands ${wheeled.stood.toFixed(2)} from the man who holds it`);
    if (!(wheeled.rolled > 3)) errors.push(`plough: its wheels turned ${wheeled.rolled.toFixed(2)} rad over ${wheeled.went.toFixed(2)} of ground`);
    if (!(wheeled.turned > 0.6 && wheeled.turned <= F.C.haulTurn * 0.5 + 0.02)) errors.push(`plough: half a second's turn brought it round ${wheeled.turned.toFixed(2)} rad, expected under ${(F.C.haulTurn * 0.5).toFixed(2)}`);
    if (!(wheeled.back < -0.8) || wheeled.swung > 0.1) errors.push(`plough: S moved him ${wheeled.back.toFixed(2)} along his facing and swung him ${wheeled.swung.toFixed(2)} rad — expected drawn straight back`);
    if (wheeled.fists.some((d) => !(d < 0.09))) errors.push(`plough: after wheeling, his fists are ${wheeled.fists.map((d) => d.toFixed(2))} from the handles`);
    await pause();

    // 5) a fence stops it: walked at the far fence down a ridge, the wheels come up against the rails
    const fenced = await page.evaluate((F) => {
      const g = window.__game;
      const T = window.__pl;
      T.put(F.HL - 6, 0.7, F.along);
      T.key('KeyW', true);
      T.run(4, F.along + Math.PI);
      T.key('KeyW', false);
      T.run(0.4);
      return { u: g.field.toField(g.player.pos.x, g.player.pos.z).u, nose: T.nose().u };
    }, F);
    console.log('at the fence:', JSON.stringify(fenced));
    if (!(fenced.nose < F.HL + F.margin + 0.05 && fenced.nose > F.HL + F.margin - 0.7)) errors.push(`plough: walked at the fence its wheels stand at u ${fenced.nose.toFixed(2)} (the fence is at ${(F.HL + F.margin).toFixed(2)})`);
    await pause();

    // 6) E at a ridge ploughs it: out into the open to bring it round, drawn
    // back to the head, then down the crown with the share in the earth
    await page.evaluate((F) => window.__pl.put(1, 0.2, F.along + 1.2), F); // mid-field, askew, between ridges 4 and 5
    if (!(await promptSays('plough this ridge'))) errors.push(`plough: prompt "${(await read()).prompt}" in the field does not offer the ploughing`);
    const row = await page.evaluate(() => window.__game.field.spot.row);
    await page.keyboard.press('KeyE');
    const begun = await page.evaluate((F) => {
      const g = window.__game;
      const p = g.player;
      const T = window.__pl;
      let reach = 0; // how far the wheels got toward any fence, on the way
      const watch = () => {
        const n = T.nose();
        reach = Math.max(reach, Math.abs(n.u) - F.HL, Math.abs(n.v) - F.HW);
      };
      const walked = T.until(() => p.mode === 'work', 20, watch);
      const backingAt = T.read();
      const backed = T.until(() => p.mode === 'work' && !p.work.backing, 10, watch);
      const head = T.read();
      T.run(2.5);
      watch();
      const mid = T.read();
      const share = { x: p.pos.x + Math.sin(p.facing) * g.field.plough.reach, z: p.pos.z + Math.cos(p.facing) * g.field.plough.reach };
      const dir = { x: Math.sin(p.facing), z: Math.cos(p.facing) };
      return {
        walked, backed, backingAt, head, mid, reach,
        behind: g.field.riseAt(share.x - dir.x * 1.5, share.z - dir.z * 1.5), // the crown turned up behind the share
        ahead: g.field.riseAt(share.x + dir.x * 1.5, share.z + dir.z * 1.5), // ...and the stubble still flat ahead
        fists: T.fists(),
      };
    }, F);
    const end = begun.head.u >= 0 ? 1 : -1;
    console.log('ploughing:', JSON.stringify({ row, walked: begun.walked, backed: begun.backed, headU: begun.head.u, headV: begun.head.v, facing: begun.head.facing, midU: begun.mid.u, part: begun.mid.farm.part, working: begun.mid.working, behind: begun.behind, ahead: begun.ahead, reach: begun.reach, fists: begun.fists }));
    if (begun.walked < 0) errors.push(`plough: E at the ridge never set him to work (${JSON.stringify(begun.backingAt)})`);
    if (begun.backingAt.backing !== true) errors.push('plough: he did not draw the plough back to the head of the ridge first');
    if (begun.backed < 0) errors.push('plough: the plough was never drawn back to the head');
    if (Math.abs(begun.head.v - rowV(row)) > 0.1) errors.push(`plough: he begins at v ${begun.head.v.toFixed(2)}, the crown of ridge ${row} is at ${rowV(row).toFixed(2)}`);
    if (Math.abs(Math.abs(begun.head.u) - (F.HL + 0.6)) > 0.1) errors.push(`plough: he begins at u ${begun.head.u.toFixed(2)}, expected the headland (${(F.HL + 0.6).toFixed(2)})`);
    if (begun.head.hoe || begun.mid.hoe || begun.mid.stick) errors.push('plough: a hoe or the stick is in his fist at the plough');
    if (!begun.mid.working) errors.push('plough: the share is not in the earth');
    const part = begun.mid.farm.part[row];
    if (!part || part.end !== end || !(part.k > 0.3 && part.k < 0.7)) errors.push(`plough: 2.5s down the ridge its part is ${JSON.stringify(part)}`);
    if (!(begun.behind > begun.ahead + 0.08)) errors.push(`plough: the earth stands ${begun.behind.toFixed(2)} behind the share and ${begun.ahead.toFixed(2)} ahead — expected a crown turned up behind`);
    if (begun.mid.coins !== 0 || begun.mid.farm.done.length) errors.push('plough: paid or counted before the ridge was done');
    if (begun.reach > F.margin) errors.push(`plough: its wheels went ${begun.reach.toFixed(2)} out from the ploughland — through the fence (${F.margin})`);
    if (begun.fists.some((d) => !(d < 0.09))) errors.push(`plough: at work his fists are ${begun.fists.map((d) => d.toFixed(2))} from the handles`);
    await page.evaluate(() => { const p = window.__game.player; window.__game.orbitCam.setView(p.facing + Math.PI - 1.1, 0.42, 4.6); });
    await new Promise((r) => setTimeout(r, 1800));
    await page.screenshot({ path: 'scripts/smoke-plough.png' });

    // 7) a movement key calls him off with the plough still in his hands and
    // the stretch kept; E takes it straight on, to the end; the ridge is done
    const off = await page.evaluate(() => {
      const T = window.__pl;
      T.key('KeyW', true);
      T.run(0.1);
      T.key('KeyW', false);
      T.run(0.4);
      return T.read();
    });
    if (off.mode !== 'normal' || !off.haul || !(off.farm.part[row]?.k >= part?.k)) errors.push(`plough: called off, he is ${off.mode}, hauling ${off.haul}, part ${JSON.stringify(off.farm.part[row])}`);
    if (!(await promptSays('plough this ridge'))) errors.push(`plough: called off, the prompt is "${(await read()).prompt}"`);
    await pause();
    await page.keyboard.press('KeyE');
    const done = await page.evaluate(() => {
      const g = window.__game;
      const T = window.__pl;
      const straight = g.player.mode === 'work'; // already on its line: no walk round
      const t = T.until(() => g.player.mode === 'normal' && !g.player.route, 20);
      return { straight, t, nose: T.nose(), ...T.read() };
    });
    console.log('ridge done:', JSON.stringify({ straight: done.straight, t: done.t, done: done.farm.done, noseU: done.nose.u, haul: done.haul }));
    if (!done.straight) errors.push('plough: E on the ridge he was called off did not take it straight on');
    if (!done.farm.done.includes(row) || done.farm.part[row]) errors.push(`plough: the ridge is not done: ${JSON.stringify(done.farm)}`);
    if (!done.haul) errors.push('plough: the plough left his hands at the ridge’s end');
    if (Math.abs(done.nose.u) > F.HL + F.margin) errors.push(`plough: at the ridge’s end its wheels stand at u ${done.nose.u.toFixed(2)}, through the fence`);

    // 8) the outermost ridge, hard by the side fence: brought round a little
    // inward of it, and the wheels never through a rail — and quicker than the hoe
    await page.evaluate((F) => window.__pl.put(F.HL - 5, -F.HW + 0.9, F.along - Math.PI / 2), F); // by ridge 0, the plough pointing in across the strip
    await page.evaluate(() => new Promise((r) => setTimeout(r, 700)));
    if (!(await promptSays('plough this ridge'))) errors.push('plough: no prompt by the outermost ridge');
    const edgeRow = await page.evaluate(() => window.__game.field.spot.row);
    await page.keyboard.press('KeyE');
    const edge = await page.evaluate((F) => {
      const g = window.__game;
      const p = g.player;
      const T = window.__pl;
      let reach = 0;
      const watch = () => {
        const n = T.nose();
        reach = Math.max(reach, Math.abs(n.u) - F.HL, Math.abs(n.v) - F.HW);
      };
      const walked = T.until(() => p.mode === 'work' && !p.work.backing, 25, watch);
      const furrow = T.until(() => p.mode === 'normal', 20, watch);
      return { walked, furrow, reach, ...T.read() };
    }, F);
    console.log('outermost ridge:', JSON.stringify({ edgeRow, walked: edge.walked, furrow: edge.furrow, reach: edge.reach, done: edge.farm.done }));
    if (edgeRow !== 0) errors.push(`plough: the prompt by the side fence is on ridge ${edgeRow}, expected 0`);
    if (!edge.farm.done.includes(0)) errors.push('plough: the outermost ridge was not ploughed');
    if (edge.reach > F.margin) errors.push(`plough: on the outermost ridge its wheels went ${edge.reach.toFixed(2)} out from the ploughland — through the fence (${F.margin})`);
    const hoeTime = (F.HL * 2) / F.C.workPace;
    if (!(edge.furrow > 3 && edge.furrow < hoeTime * 0.7)) errors.push(`plough: a ridge took ${edge.furrow.toFixed(1)}s behind the plough; the hoe takes ${hoeTime.toFixed(1)}s`);

    // 9) C sets it down among ridges that want it: solid again where it
    // stands, the stick back in his fist, its handles offered over the ridge
    // underfoot — and a step away the hoe still has its ridge
    await pause();
    await page.keyboard.press('KeyC');
    const down = await page.evaluate(() => {
      const g = window.__game;
      window.__pl.run(0.3);
      const pl = g.field.plough;
      const near = g.colliders.filter((c) => c.r && Math.hypot(c.x - pl.stand.x, c.z - pl.stand.z) < 3.2 && Math.hypot(c.x - pl.stand.x, c.z - pl.stand.z) > 0.5).length;
      return { near, standOff: Math.hypot(pl.stand.x - g.player.pos.x, pl.stand.z - g.player.pos.z), ...window.__pl.read() };
    });
    if (down.haul || down.held || down.parked !== 0 || !down.stick) errors.push(`plough: C did not set it down: ${JSON.stringify({ haul: down.haul, held: down.held, parked: down.parked, stick: down.stick })}`);
    if (down.near < 3) errors.push(`plough: set down, ${down.near} colliders stand along it, expected its 3`);
    if (!(await promptSays('take the plough'))) errors.push(`plough: at the handles of a plough left on the strip the prompt is "${(await read()).prompt}"`);
    await page.evaluate((F) => { const g = window.__game; g.player.respawn(g.field.ridgePoint(7, 2, 0.4).x, g.field.ridgePoint(7, 2, 0.4).z); }, F);
    if (!(await promptSays('till this ridge'))) errors.push(`plough: away from the plough the prompt is "${(await read()).prompt}", expected the hoe's`);

    // 10) the last ridge ploughed finishes the job: the wage once, and then
    // E with the plough in hand only sets it down
    await page.evaluate(() => {
      const g = window.__game;
      for (let r = 0; r < g.field.rows; r++) if (r !== 7 && !g.getState().farm.done.includes(r)) g.workFarmRow(r);
      const st = g.field.plough.stand;
      g.player.respawn(st.x, st.z);
      g.player.facing = st.facing;
      g.player.takeHaul(g.field.plough);
      window.__pl.put(-2, 3.4, st.facing);
    });
    if (!(await promptSays('plough this ridge'))) errors.push('plough: no prompt at the last ridge');
    await page.keyboard.press('KeyE');
    const paid = await page.evaluate(() => {
      const g = window.__game;
      const t = window.__pl.until(() => g.getState().farm.stage === 1, 40);
      window.__pl.run(0.3);
      return { t, ...window.__pl.read() };
    });
    console.log('the job done:', JSON.stringify({ t: paid.t, coins: paid.coins, farm: paid.farm, job: paid.job, haul: paid.haul }));
    if (paid.coins !== F.C.wage) errors.push(`plough: the job finished behind the plough paid ${paid.coins}, expected the wage ${F.C.wage}`);
    if (paid.job !== null || paid.farm.stage !== 1) errors.push(`plough: after the last ridge the job is ${paid.job}, stage ${paid.farm.stage}`);
    if (!paid.toasts.includes('The field is tilled')) errors.push('plough: no word of the wage');
    if (!(await promptSays('leave the plough'))) errors.push(`plough: with the job done the prompt is "${(await read()).prompt}"`);
    await page.keyboard.press('KeyE');
    await page.evaluate(() => window.__pl.run(0.2));
    const left = await read();
    if (left.haul || !left.stick) errors.push('plough: E with no ridge wanting it did not set the plough down');

    // 11) How to Play (the settings) tells of it
    const told = await page.evaluate(() => {
      window.__game.openPanel('settings');
      const text = document.getElementById('settings-body').textContent;
      return /plough left outside the gate/.test(text) && /C sets the plough down/.test(text);
    });
    if (!told) errors.push('plough: How to Play does not tell of the plough');
    // (the settings do not shut on an Esc within 300 ms of their opening — panels.js, the browser's own Esc handed
    // on — and a quiet machine gets from openPanel to the key sooner than that: left open, the realm waits under
    // them and step 12 never runs. So the key is pressed as a hand would, and the panel seen to be shut.)
    await new Promise((r) => setTimeout(r, 350));
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 100));
    if (await page.evaluate(() => window.__game.openPanelId())) errors.push('plough: Esc did not shut the settings');

    // 12) spent with the plough in his hands: he lets go of it and walks home
    const spentWith = await page.evaluate(async () => {
      const g = window.__game;
      const st = g.field.plough.stand;
      g.player.respawn(st.x, st.z);
      g.player.facing = st.facing;
      g.player.takeHaul(g.field.plough);
      const had = !!g.player.haul;
      g.drainStamina(9999);
      await new Promise((r) => setTimeout(r, 1500)); // the loop notices on its own frame
      return { had, haul: !!g.player.haul, held: g.field.plough.held, ...g.spent() };
    });
    console.log('spent at the plough:', JSON.stringify(spentWith));
    if (!spentWith.had || spentWith.haul || spentWith.held) errors.push(`plough: spent, the plough is still in his hands (${JSON.stringify(spentWith)})`);
    if (!spentWith.homeward && !spentWith.resting) errors.push('plough: spent with the plough in hand, he did not turn for home');
  } else if (scenario === 'crown') {
    // the migration must have stripped the old scheduled deadline
    const migrated = await page.evaluate(() => {
      const st = window.__game.getState();
      // migration must land on the CURRENT version, whatever it is by now
      return { version: st.saveVersion, latest: window.__game.CONFIG.saveVersion, hasDeadline: 'deadline' in st.quests.epic, at: st.coronationAt, chest: st.chest, damage: window.__game.player.attackDamage, stats: st.stats, rank: st.rank };
    });
    console.log('migrated:', JSON.stringify(migrated));
    if (migrated.version !== migrated.latest)
      errors.push(`crown: saveVersion ${migrated.version} != current ${migrated.latest}`);
    if (migrated.hasDeadline) errors.push('crown: epic deadline survived the migration');
    if (migrated.at !== null) errors.push('crown: coronationAt set before the crowning');
    if (migrated.chest?.wielded !== 'quarterstaff' || migrated.chest?.loaves !== 0)
      errors.push(`crown: migrated chest ${JSON.stringify(migrated.chest)} != quarterstaff in hand, empty larder`);
    if (migrated.damage !== 3) errors.push(`crown: migrated attackDamage ${migrated.damage} != 3 (the staff)`);
    // v9→v10: Strength's seat is Athleticism's, Agility's is Intelligence's; v14→v15: Mindfulness beside them
    if (Object.keys(migrated.stats).join() !== 'ath,int,wis,inf,mnd')
      errors.push(`crown: migrated virtues ${Object.keys(migrated.stats).join()} != ath,int,wis,inf,mnd`);
    // v10→v11: Agility's old levels are dropped — Intelligence begins at level 1
    if (migrated.stats.ath?.level !== 24 || migrated.stats.int?.level !== 1 || migrated.stats.int?.xp !== 0)
      errors.push(`crown: migrated ath L${migrated.stats.ath?.level} / int L${migrated.stats.int?.level} +${migrated.stats.int?.xp}xp != L24 / L1 +0xp`);
    // v14→v15: Mindfulness begins at level 1, and the ranks stand one level higher: he is still a Lord, one level short
    if (migrated.stats.mnd?.level !== 1 || migrated.stats.mnd?.xp !== 0) errors.push(`crown: migrated Mindfulness L${migrated.stats.mnd?.level} +${migrated.stats.mnd?.xp}xp != L1 +0xp`);
    if (migrated.rank !== 'Lord') errors.push(`crown: migrated rank ${migrated.rank} != Lord (70 levels)`);
    const kingAt = CONFIG.ranks[CONFIG.ranks.length - 1].totalLevels;
    const held = Object.values(migrated.stats).reduce((n, v) => n + v.level, 0);
    if (held !== kingAt - 1) errors.push(`crown: the migrated Lord holds ${held} levels, not one short of the King's ${kingAt}`);

    // complete the last daily: ath 24 -> 25, total levels 71 -> the Coronation
    await page.evaluate(() => window.__game.openPanel('board'));
    await setDeed('The final deed');
    await completeDeed(0);
    await new Promise((r) => setTimeout(r, 400));
    const crowned = await page.evaluate(() => {
      const st = window.__game.getState();
      return {
        rank: st.rank,
        at: st.coronationAt,
        histType: st.history.at(-1).type,
        hudRank: document.getElementById('hud-rank').textContent,
        // (the crown is EARNED here and set on his head by his mentor, where the mentor trains: the Board says so)
        board: document.getElementById('journal-body').textContent,
        toasts: document.getElementById('toasts').textContent,
      };
    });
    console.log('crowned:', JSON.stringify({ ...crowned, board: undefined }));
    if (crowned.rank !== 'King') errors.push(`crown: rank ${crowned.rank} != King`);
    if (!crowned.at) errors.push('crown: coronationAt not recorded');
    if (crowned.histType !== 'coronation') errors.push(`crown: history type ${crowned.histType} != coronation`);
    if (crowned.hudRank !== 'King') errors.push(`crown: HUD rank "${crowned.hudRank}"`);
    // this Lord never chose a mentor (a v5 save without a path has none): the Board tells him to choose one
    const noMentor = `The crown is earned. Choose a mentor among the ${MASTERS} masters of the Brackenwood: your mentor will set it on your head.`;
    if (!crowned.board.includes(noMentor)) errors.push(`crown: the Board, with no mentor, does not say "${noMentor}"`);
    if (!crowned.toasts.includes('CORONATION')) errors.push('crown: no coronation toast rang out');
    // a King may still choose one; then the crown's word names his mentor and the place where she waits
    // (her name as CONFIG gives it, her place in her own words: src/ascent/voices/basilia.js)
    const named = `The crown is earned. ${masterWho('basilia')} waits ${BASILIA.waitsAt} to set it on your head.`;
    const chosen = await page.evaluate(() => {
      const g = window.__game;
      const ok = g.ascent.rules.chooseMentor('basilia');
      g.openPanel('board');
      const board = document.getElementById('journal-body').textContent;
      g.openPanel('tome');
      return { ok, board, tome: document.getElementById('tome-body').textContent };
    });
    if (!chosen.ok) errors.push('crown: a King could not choose a mentor');
    if (!chosen.board.includes(named)) errors.push(`crown: the Board does not say "${named}"`);
    if (!chosen.tome.includes(named)) errors.push(`crown: the Tome does not say "${named}"`);
    if (chosen.board.includes(noMentor)) errors.push('crown: the Board still tells a squire to choose a mentor');

    // once and only once: another quest must not crown him again
    const again = await page.evaluate(() => {
      const before = window.__game.getState().coronationAt;
      window.__game.openPanel('board');
      return before;
    });
    await page.type('.quest-block[data-kind="weekly"] [data-input]', 'One more labor');
    await page.click('.quest-block[data-kind="weekly"] [data-post]');
    await page.click('.quest-block[data-kind="weekly"] [data-complete]');
    await page.click('.quest-block[data-kind="weekly"] [data-pick="wis"]');
    await page.click('[data-pick-done]');
    await new Promise((r) => setTimeout(r, 300));
    const still = await page.evaluate(() => ({
      at: window.__game.getState().coronationAt,
      histType: window.__game.getState().history.at(-1).type,
    }));
    console.log('after weekly:', JSON.stringify(still));
    if (still.at !== again) errors.push('crown: coronationAt changed on a later quest');
    if (still.histType !== 'weekly') errors.push(`crown: second coronation appended (${still.histType})`);
  }
  if (scenario === 'spent') {
    // Spent for the day: at nought stamina he walks himself home, lies down on
    // his cot, and the rest card says play resumes tomorrow.
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, arg).then(() => true, () => false);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const restCard = () => page.evaluate(() => {
      const c = document.getElementById('rest-card');
      return { shown: !c.classList.contains('hidden'), text: c.textContent };
    });

    // 1) out in the miller's strip, inside its fence: the last of the pool goes
    const set = await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(27, 33);
      g.drainStamina(g.getState().stamina.current);
      return { flag: g.getState().stamina.spent, stamina: g.getState().stamina.current };
    });
    await wait(800);
    const going = await page.evaluate(() => ({ ...window.__game.spent(), enabled: window.__game.player.isEnabled(), route: !!window.__game.player.route }));
    console.log('spent:', JSON.stringify(set), JSON.stringify(going));
    if (!set.flag || set.stamina !== 0) errors.push(`spent: pool at ${set.stamina}, spent flag ${set.flag}`);
    if (!going.homeward || !going.route) errors.push('spent: he did not set off for home');
    if (going.enabled) errors.push('spent: the keys still steer him on the way home');

    // 2) he walks home — out through the field gate — and lies down abed
    const home = await until(() => window.__game.spent().resting, null, 90000);
    const abed = await page.evaluate(() => {
      const g = window.__game;
      const p = g.player;
      return { ...g.spent(), mode: p.mode, lie: p.lie01, enabled: p.isEnabled(), door: g.door.isOpen, x: p.pos.x, z: p.pos.z };
    });
    const card = await restCard();
    console.log('abed:', JSON.stringify(abed), JSON.stringify(card.text.slice(0, 120)));
    if (!home) errors.push('spent: never reached his cot');
    if (abed.last !== 'walked') errors.push(`spent: the walk home was ${abed.last}, not walked`);
    if (abed.mode !== 'sleep' || abed.lie < 0.9) errors.push(`spent: not lying on the cot (mode ${abed.mode}, lie ${abed.lie})`);
    if (abed.enabled) errors.push('spent: he can be steered abed');
    if (!abed.door) errors.push('spent: he walked through a shut door');
    if (!card.shown) errors.push('spent: no rest card');
    if (!card.text.includes('tomorrow')) errors.push('spent: the card does not say play resumes tomorrow');
    if (!card.text.includes('your strength returns at once')) errors.push('spent: the card forgets the deed still owed');
    await page.screenshot({ path: 'scripts/smoke-spent.png' });

    // 3) the keys have no say abed
    const before = abed;
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyW' })));
    await wait(1000);
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyW' })));
    const still = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, mode: window.__game.player.mode }));
    if (Math.hypot(still.x - before.x, still.z - before.z) > 0.05 || still.mode !== 'sleep') errors.push('spent: W moved him out of bed');

    // 4) the journal from bed: the deed counts, refills the pool, and gets him up
    await page.click('[data-rest="journal"]');
    await setDeed('Evening lift', { hour: 20 });
    await completeDeed(0);
    await page.keyboard.press('Escape');
    await wait(600);
    const deed = await page.evaluate(() => {
      const g = window.__game;
      const st = g.getState();
      return { done: st.quests.daily.deeds.some((d) => d.completed), streak: st.streak.current, xp: st.stats.ath.xp, stamina: st.stamina.current, flag: !!st.stamina.spent, ...g.spent(), mode: g.player.mode, enabled: g.player.isEnabled(), abedClass: document.body.classList.contains('abed') };
    });
    const card2 = await restCard();
    console.log('deed from bed:', JSON.stringify(deed));
    if (!deed.done || deed.streak !== 1 || deed.xp !== 20) errors.push('spent: the daily from bed did not count');
    if (deed.stamina !== 960 || deed.flag) errors.push(`spent: the daily from bed did not refill the pool (${deed.stamina}, spent ${deed.flag})`);
    if (deed.resting || deed.mode !== 'normal' || !deed.enabled) errors.push(`spent: the daily from bed did not get him up (${JSON.stringify(deed)})`);
    if (card2.shown || deed.abedClass) errors.push('spent: the rest card stayed up after he rose');

    // 4b) spent again, the daily already done: home from inside the hovel, and abed for good
    await page.evaluate(() => window.__game.drainStamina(window.__game.getState().stamina.current));
    const again = await until(() => window.__game.spent().resting, null, 30000);
    const card2b = await restCard();
    if (!again || !card2b.shown) errors.push('spent: a second emptying did not put him back to bed');
    if (card2b.text.includes('your strength returns at once')) errors.push('spent: the card offers a refill with the daily already done');

    // 5) the card marks no bedtime any more (2026-12-12, the journal): no "Retire for
    //    the night", and the night is not written down
    const marks = await page.evaluate(() => ({ retire: !!document.querySelector('[data-rest="retire"]'), log: window.__game.getState().sleep.log.length, retiredAt: window.__game.getState().sleep.retiredAt }));
    if (marks.retire || marks.log || marks.retiredAt !== undefined) errors.push(`spent: the rest card still marks a bedtime (${JSON.stringify(marks)})`);

    // 6) opened again the same day: found abed at once
    await page.reload({ waitUntil: WAIT });
    await until(() => window.__game && window.__game.spent);
    await wait(1500);
    const reload = await page.evaluate(() => ({ ...window.__game.spent(), mode: window.__game.player.mode, enabled: window.__game.player.isEnabled() }));
    const card3 = await restCard();
    console.log('after reload:', JSON.stringify(reload));
    if (!reload.resting || reload.mode !== 'sleep' || reload.enabled || !card3.shown) errors.push('spent: a reload got him out of bed');

    // 7) a new day: up and about, strength back
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      s.stamina.date = '2000-01-01';
      localStorage.setItem('crownbound_save', JSON.stringify(s));
    });
    await page.reload({ waitUntil: WAIT });
    await until(() => window.__game && window.__game.spent);
    await wait(1000);
    const morning = await page.evaluate(() => ({ ...window.__game.spent(), enabled: window.__game.player.isEnabled(), stamina: window.__game.getState().stamina }));
    const card4 = await restCard();
    console.log('next day:', JSON.stringify(morning));
    if (morning.resting || !morning.enabled || card4.shown) errors.push('spent: still abed on a new day');
    if (morning.stamina.spent || morning.stamina.current !== 960) errors.push(`spent: the new day's pool is ${JSON.stringify(morning.stamina)}`);

    // 8) E hurries the walk home
    await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(4, -0.5); // by the Quest Board
      g.drainStamina(g.getState().stamina.current);
    });
    await wait(700);
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' })));
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyE' })));
    const hurried = await until(() => window.__game.spent().resting, null, 10000);
    const h = await page.evaluate(() => ({ ...window.__game.spent(), mode: window.__game.player.mode }));
    console.log('hurried:', JSON.stringify(h));
    if (!hurried || h.last !== 'hurried' || h.mode !== 'sleep') errors.push(`spent: E did not hurry him home (${JSON.stringify(h)})`);

    // 9) midnight with the game open (turnTheDay, from the deed clock's own check): the new day refills the
    // pool, and he is up with his keys from whatever stage of going to bed he had reached. The save's marks of
    // the day are set back to yesterday on the live state — what the turn finds after a real midnight.
    const midnight = () =>
      page.evaluate(() => {
        const g = window.__game;
        const st = g.getState();
        const d = new Date();
        d.setDate(d.getDate() - 1);
        const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        st.counters.date = st.stamina.date = st.quests.daily.date = ymd;
        g.lock.check(); // (the interval's check: the day is turned here)
      });
    const upNow = () =>
      page.evaluate(() => {
        const g = window.__game;
        const p = g.player;
        const st = g.getState().stamina;
        return { ...g.spent(), mode: p.mode, enabled: p.isEnabled(), inv: p.invulnerable, route: !!p.route, stamina: st.current, flag: !!st.spent, card: !document.getElementById('rest-card').classList.contains('hidden'), abedClass: document.body.classList.contains('abed') };
      });
    // between the cases: should the last have put him to bed after all, a midnight abed gets him up (step 9a's
    // own path), so that each case begins with him on his feet
    const upFirst = async () => {
      await until(() => !window.__game.spent().homeward && !window.__game.spent().pending && !window.__game.player.route, null, 30000);
      await wait(2200); // (past a tuck-in's or a fade's last moments)
      if ((await page.evaluate(() => window.__game.spent().resting))) {
        await midnight();
        await wait(1200);
      }
    };
    const onHisFeet = (u) => !u.resting && !u.homeward && !u.pending && u.mode === 'normal' && u.enabled && !u.inv && !u.flag && u.stamina > 0 && !u.card && !u.abedClass;

    // 9a) abed under the rest card (step 8 left him there)
    await midnight();
    await wait(1200);
    const m0 = await upNow();
    console.log('midnight, abed:', JSON.stringify(m0));
    if (!onHisFeet(m0)) errors.push(`spent: a new day left him abed (${JSON.stringify(m0)})`);

    // 9b) on the walk home: the walk is called off where he stands
    await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(4, -0.5); // by the Quest Board
      g.drainStamina(g.getState().stamina.current);
    });
    const walking = await until(() => window.__game.spent().homeward && !!window.__game.player.route, null, 10000);
    await midnight();
    // (the old way: he walked on to his cot and was put to bed with a full pool)
    await until(() => window.__game.spent().resting || (window.__game.player.isEnabled() && !window.__game.spent().homeward), null, 30000);
    const m1 = await upNow();
    await wait(3000);
    const m1b = await upNow();
    console.log('midnight, walking home:', JSON.stringify(m1), JSON.stringify(m1b));
    if (!walking) errors.push('spent: he never set off home before midnight');
    if (!onHisFeet(m1) || !onHisFeet(m1b)) errors.push(`spent: a new day on the walk home left him going to bed (${JSON.stringify(m1)} → ${JSON.stringify(m1b)})`);
    if (!(await seenToasts()).includes('A new day')) errors.push('spent: no word of the new day');

    // 9c) about to be sent home (spent under a panel; the walk waits for it to shut)
    await upFirst();
    await page.evaluate(() => window.__game.openPanel('tome'));
    await page.evaluate(() => window.__game.drainStamina(window.__game.getState().stamina.current));
    const pending = await page.evaluate(() => window.__game.spent().pending);
    await midnight();
    await page.keyboard.press('Escape');
    await wait(3000);
    const m2 = await upNow();
    console.log('midnight, about to go home:', JSON.stringify({ pending }), JSON.stringify(m2));
    if (!pending) errors.push('spent: emptied under a panel, he was not waiting to go home');
    if (!onHisFeet(m2)) errors.push(`spent: a new day did not call off the walk home he was waiting for (${JSON.stringify(m2)})`);

    // 9d) in the fade of a hurried walk home
    await upFirst();
    await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(4, -0.5); // by the Quest Board again: a walk long enough to hurry
      g.drainStamina(g.getState().stamina.current);
    });
    await until(() => window.__game.spent().homeward, null, 10000);
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' })));
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyE' })));
    await midnight();
    await wait(2500);
    const m3 = await upNow();
    const fade = await page.evaluate(() => document.getElementById('fade')?.classList.contains('show') ?? false);
    console.log('midnight, hurried:', JSON.stringify(m3), 'fade', fade);
    if (!onHisFeet(m3) || fade) errors.push(`spent: a new day in the hurry's fade still put him to bed (${JSON.stringify(m3)}, fade ${fade})`);

    // 9e) and a man truly spent on the new day is still sent home to bed
    await upFirst();
    await page.evaluate(() => window.__game.drainStamina(window.__game.getState().stamina.current));
    const stillSpent = await until(() => window.__game.spent().resting, null, 30000);
    if (!stillSpent) errors.push('spent: emptied on the new day, he was not put to bed');
  }

  if (scenario === 'intro') {
    // The opening: a blank save begins on the title, the dream, the waking and
    // the oath; then the cold fire's waymark leads to the door and the board.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 20000) => page.waitForFunction(fn, { timeout: ms, polling: 100 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`intro: ${what}`);
    };
    // Its own loads wait for the load event, not for the network to fall quiet:
    // a page that opens on the opening is seldom quiet enough, and one of its
    // dozen loads would time out now and then. booted() waits for the game.
    const OPEN = 'load';
    const BASE = `http://localhost:${PORT}/?smoke=intro${NOON}`;
    const booted = async () => {
      await until(() => window.__game);
      await wait(1500);
    };
    const load = async (extra = '') => {
      await page.goto(BASE + extra, { waitUntil: OPEN, timeout: 40000 });
      await booted();
    };
    // what the opening and the game around it are doing
    const look = () =>
      page.evaluate(() => {
        const g = window.__game;
        const p = g.player;
        const s = g.getState();
        const wm = document.getElementById('waymark');
        const cap = document.getElementById('caption');
        return {
          beat: g.intro.beat(),
          shown: !document.getElementById('intro').classList.contains('hidden'),
          hudHidden: document.body.classList.contains('opening'),
          owed: s.introOwed === true,
          enabled: p.isEnabled(),
          mode: p.mode,
          lie: p.lie01,
          x: p.pos.x,
          z: p.pos.z,
          panel: g.openPanelId(),
          waymark: g.intro.waymark(),
          mark: wm.classList.contains('hidden') ? '' : wm.textContent,
          edge: wm.dataset.edge,
          caption: cap.classList.contains('hidden') ? '' : cap.textContent,
          toasts: document.getElementById('toasts').textContent,
          epic: s.quests.epic.text,
          daily: (s.quests.daily.deeds[0]?.text ?? ''),
          dailyDone: s.quests.daily.deeds.some((d) => d.completed),
          coins: s.coins,
          fireCold: g.intro.fireCold(),
          url: location.href,
        };
      });
    const inHovel = (v) => v.x > -10.6 && v.x < -7.4 && v.z > 0.6 && v.z < 3.4;

    // 1) a blank save: the title, him abed in his hovel, nothing else on
    let v = await look();
    console.log('title:', JSON.stringify(v));
    want(v.beat === 'title' && v.shown && v.hudHidden, `a blank save did not open on the title (${v.beat})`);
    want(v.owed, 'a blank save does not owe the opening');
    want(!v.enabled && v.mode === 'sleep' && v.lie > 0.9 && inHovel(v), `he is not abed in his hovel (${v.mode}, lie ${v.lie})`);
    want(v.toasts === '' && v.mark === '', 'toasts or a waymark showed under the title');
    const title = await page.evaluate(() => document.querySelector('.intro-title')?.textContent ?? '');
    want(title.includes('Crownbound') && title.includes('Enter'), `the title reads "${title}"`);
    // the game's own keys do nothing under it
    await page.keyboard.press('KeyE');
    await page.keyboard.press('KeyM');
    await page.keyboard.down('KeyW');
    await wait(600);
    await page.keyboard.up('KeyW');
    const still = await look();
    want(still.panel === null && still.mode === 'sleep' && still.beat === 'title', `a game key reached the game under the title (${JSON.stringify({ panel: still.panel, mode: still.mode })})`);

    // 2) left unfinished, it is owed again on the next load
    await page.reload({ waitUntil: OPEN });
    await booted();
    v = await look();
    want(v.beat === 'title' && v.owed, 'an unfinished opening was not played again on the next load');

    // A page's FIRST screenshot is slow in the software renderer (~18 s on the
    // owner's machine, the page frozen meanwhile); taken in the dream it froze
    // the opening's own clock past the snatching and the waking. So the first
    // one is spent here, under the title, where nothing is timed.
    await page.screenshot({ path: 'scripts/smoke.png' });

    // 3) Enter begins: the dream — a crown, and the line
    await page.keyboard.press('Enter');
    v = await look();
    want(v.beat === 'dream', `Enter did not begin the dream (${v.beat})`);
    const dream = await page.evaluate(() => ({ crown: !!document.querySelector('.dream-crown svg path'), line: document.querySelector('.dream-line')?.textContent }));
    want(dream.crown && dream.line === 'You are King.', `the dream shows ${JSON.stringify(dream)}`);
    await wait(4300);
    await page.screenshot({ path: 'scripts/smoke-intro-dream.png' });
    // ...snatched away, and "Not yet."
    const snatched = await until(() => window.__seen.dreamNot, null, 15000); // (recorded as it happened: a screenshot can freeze the page past it)
    want(snatched, 'the dream was never snatched away');

    // 4) the waking: the dark lifts on him abed; the village is named, the hour kept
    await until(() => window.__seen.waking.length >= 2, null, 20000);
    const lines = await page.evaluate(() => window.__seen.waking.slice(0, 2));
    console.log('waking:', JSON.stringify(lines));
    want(lines[0] === 'Another day in Brackenley.' && lines[1] === 'Nothing changes unless you do.', `the waking's lines read ${JSON.stringify(lines)}`);
    await wait(1400);
    await page.screenshot({ path: 'scripts/smoke-intro-waking.png' });

    // 5) he gets up by himself, and is asked who he is: his height and age, the figure changing as they are set
    const selfAsked = await until(() => window.__game.intro.beat() === 'self', null, 20000);
    want(selfAsked, 'who you are was never asked');
    await wait(700);
    const self0 = await page.evaluate(() => ({
      text: document.querySelector('.intro-self')?.textContent ?? '',
      h: document.querySelector('[data-looks-height]')?.value, a: document.querySelector('[data-looks-age]')?.value,
      scale: window.__game.player.bodyScale, saved: window.__game.getState().looks ?? null,
    }));
    console.log('who you are:', JSON.stringify({ ...self0, text: self0.text.slice(0, 90) }));
    want(self0.text.includes('Who Are You?') && self0.h === '67' && self0.a === '25' && self0.scale === 1 && self0.saved === null, `the creator opened wrong: ${JSON.stringify(self0)}`);
    const self1 = await page.evaluate(() => {
      for (const [k, v] of [['height', 80], ['age', 70]]) {
        const el = document.querySelector(`[data-looks-${k}]`);
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const g = window.__game;
      return { saved: g.getState().looks, scale: g.player.bodyScale, look: g.player.look(), shown: document.querySelector('[data-looks-height-val]').textContent, words: document.querySelector('[data-looks-words]').textContent, keys: g.player.isEnabled() };
    });
    console.log('set:', JSON.stringify({ ...self1, look: undefined, stoop: self1.look.stoop, beard: self1.look.beard }));
    want(self1.saved?.height === 80 && self1.saved?.age === 70 && Math.abs(self1.scale - 80 / 67) < 1e-6, `the sliders did not change him: ${JSON.stringify(self1.saved)}, scale ${self1.scale}`);
    want(self1.shown === '6′8″' && self1.words.includes('towering old man') && self1.look.beard === 2 && self1.look.stoop > 0 && !self1.keys, `he does not look it: ${self1.shown}, "${self1.words}"`);
    await page.screenshot({ path: 'scripts/smoke-intro-self.png' });
    await page.click('[data-self-done]');

    // ...and the oath is laid before him
    const sworn = await until(() => window.__game.intro.beat() === 'oath', null, 20000);
    v = await look();
    console.log('oath:', JSON.stringify({ beat: v.beat, mode: v.mode, lie: v.lie, x: v.x, z: v.z, enabled: v.enabled }));
    want(sworn, 'the oath never came');
    want(v.mode === 'normal' && v.lie === 0 && !v.enabled && inHovel(v), `he is not on his feet by the cot (${v.mode}, lie ${v.lie})`);
    const wake = await page.evaluate(() => window.__game.wakeSpot);
    want(Math.hypot(v.x - wake.x, v.z - wake.z) < 0.1, `he rose to (${v.x.toFixed(2)}, ${v.z.toFixed(2)}), not the wake spot`);
    await wait(700); // the quill is put in his hand
    const oath1 = await page.evaluate(() => ({ step: document.querySelector('.intro-oath').dataset.oath, text: document.querySelector('.intro-oath').textContent, focused: document.activeElement?.matches('[data-oath-input]') }));
    want(oath1.step === 'epic' && oath1.text.includes('What great work will you do this year?') && oath1.text.includes(`${CONFIG.ranks[CONFIG.ranks.length - 1].totalLevels} levels of virtue`), `the first question reads "${oath1.text.slice(0, 160)}"`);
    want(oath1.focused, 'the oath did not put the quill in his hand');
    await page.screenshot({ path: 'scripts/smoke-intro-oath.png' });
    // nothing written: the question stands
    await page.keyboard.press('Enter');
    want((await page.evaluate(() => document.querySelector('.intro-oath').dataset.oath)) === 'epic' && (await look()).epic === '', 'an empty oath was sworn');
    // typing in it moves no one and opens nothing
    await page.type('[data-oath-input]', 'Earn the degree, mew');
    await page.keyboard.press('Enter');
    v = await look();
    want(v.epic === 'Earn the degree, mew' && v.panel === null, `the great work was not inscribed ("${v.epic}", panel ${v.panel})`);
    await wait(600);
    const oath2 = await page.evaluate(() => ({ step: document.querySelector('.intro-oath').dataset.oath, text: document.querySelector('.intro-oath').textContent }));
    want(oath2.step === 'daily' && oath2.text.includes('what will you do today?') && oath2.text.includes('+5 XP for every 15 minutes it takes, +10 coins'), `the second question reads "${oath2.text.slice(0, 200)}"`);
    await page.type('[data-oath-input]', 'Lift for forty minutes');
    await page.click('[data-oath-swear]');

    // 6) the keys are his: the opening is over and owed no more, the keys told, the way out shown
    await wait(1200);
    v = await look();
    console.log('handed over:', JSON.stringify(v));
    want(v.beat === null && !v.shown && !v.hudHidden, 'the opening did not end with the oath');
    want(v.daily === 'Lift for forty minutes' && !v.dailyDone, `today's deed was not posted ("${v.daily}")`);
    want(!v.owed, 'the opening is still owed after it was played');
    want(v.enabled && v.mode === 'normal', 'the keys were not handed over');
    want(v.toasts.includes('WASD walk') && !v.toasts.includes('humble clearing'), `the first words were "${v.toasts}"`);
    want(v.waymark === 'door' && v.fireCold, `the waymark is on ${v.waymark}`);
    // his door is the first E, though the cot is nearer
    const first = await promptOffered();
    want(first.includes('open the door'), `the first prompt offers "${first}"`);
    want((await look()).mark === '', 'the waymark hangs over the door while its own prompt is there');
    await page.screenshot({ path: 'scripts/smoke-intro-door.png' });
    await page.keyboard.press('KeyE');
    await wait(600);
    want(await page.evaluate(() => window.__game.door.isOpen), 'E did not open his door');

    // 7) out under the sky: the line is said, sending him to his journal (since the
    // journal, 2026-12-12, there is no board for the waymark to move to: it is put away)
    await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(-6.3, 1.6);
      g.orbitCam.setView(-2.2, 0.3, 7);
    });
    await until(() => window.__game.intro.waymark() === null, null, 6000);
    await until(() => window.__seen.captions.some((c) => c.includes('The fire is cold')), null, 8000);
    v = await look();
    v.caption = await seenCaptions();
    console.log('outside:', JSON.stringify({ waymark: v.waymark, mark: v.mark, caption: v.caption }));
    want(v.waymark === null && v.mark === '', `outside, the waymark still hangs on ${v.waymark} ("${v.mark}")`);
    want(v.caption.includes('The fire is cold. Only a finished deed will light it') && v.caption.includes('press Esc, open your Journal'), `the line said was "${v.caption}"`);
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-intro-fire.png' });

    // 8) the journal, opened by Esc and its Journal tab: the oath's words are on its Deeds page
    await page.keyboard.press('Escape');
    await until(() => window.__game.openPanelId() === 'settings', null, 6000);
    await page.click('#settings-body [data-tab="journal"]');
    await until(() => window.__game.openPanelId() === 'journal', null, 6000);
    await wait(500);
    v = await look();
    const board = await page.evaluate(() => document.getElementById('journal-body').textContent);
    want(v.panel === 'journal' && (await page.evaluate(() => window.__game.openJournalPage())) === 'deeds', `the Journal tab opened "${v.panel}", not the journal's deeds`);
    want(board.includes('Lift for forty minutes') && board.includes('Earn the degree, mew'), 'the journal does not hold what was sworn');

    // 9) the first deed lights the fire (the oath's deed has no hour: it waits in the
    // calendar's tray, and is named and done from there)
    const tray = await page.evaluate(() => !!document.querySelector('[data-cal-tray] [data-deed="0"]'));
    want(tray, 'the oath’s deed is not waiting in the calendar’s tray');
    await completeDeed(0, ['ath']);
    await until(() => document.getElementById('toasts').textContent.includes('The fire catches'), null, 5000);
    v = await look();
    const lit = await page.evaluate(() => ({ gutter: window.__game.campfire.getGutter(), streak: window.__game.getState().streak.current }));
    console.log('first deed:', JSON.stringify(lit), JSON.stringify(v.toasts));
    want(v.dailyDone && lit.streak === 1 && lit.gutter === 1, `the first deed did not light the fire (${JSON.stringify(lit)})`);
    want(v.toasts.includes('The fire catches') && !v.fireCold, `no word that the fire caught ("${v.toasts}")`);

    // 10) the next load: no opening, no waymark — an ordinary morning by the fire
    await load();
    v = await look();
    want(v.beat === null && !v.shown && v.enabled && !inHovel(v) && v.waymark === null && !v.toasts.includes('WASD'), `the load after is not an ordinary one (${JSON.stringify({ beat: v.beat, waymark: v.waymark, toasts: v.toasts })})`);

    // 11) ?intro=1 plays it again over that save, once; Esc skips it and nothing is lost
    await load('&intro=1');
    v = await look();
    want(v.beat === 'title' && !v.url.includes('intro='), `?intro=1 did not play the opening once (${v.beat}, ${v.url})`);
    await page.keyboard.press('Escape');
    await wait(900);
    v = await look();
    console.log('skipped:', JSON.stringify({ beat: v.beat, enabled: v.enabled, mode: v.mode, epic: v.epic, waymark: v.waymark }));
    want(v.beat === null && !v.shown && v.enabled && v.mode === 'normal' && inHovel(v), 'Esc did not skip the opening onto his feet by the cot');
    want(v.epic === 'Earn the degree, mew' && v.dailyDone && v.waymark === null, 'the opening played again changed the save, or brought the waymark back');
    // ...and played through again, the oath shows what is already sworn and posted
    await load('&intro=1');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter'); // title → dream → waking → who you are → the oath, hurried
    await wait(800);
    await page.keyboard.press('Enter');
    await wait(800);
    v = await look();
    const again = await page.evaluate(() => ({ epic: document.querySelector('[data-oath-input]')?.value, mode: window.__game.player.mode }));
    want(v.beat === 'oath' && again.epic === 'Earn the degree, mew' && again.mode === 'normal', `hurried to the oath: ${v.beat}, "${again.epic}", ${again.mode}`);
    await page.click('[data-oath-later]');
    await wait(500);
    const posted = await page.evaluate(() => document.querySelector('.intro-oath').textContent);
    want(posted.includes('Lift for forty minutes') && posted.includes('already'), `the second question does not show today's deed ("${posted.slice(0, 200)}")`);
    await page.click('[data-oath-later]');
    await wait(600);
    v = await look();
    want(v.beat === null && v.enabled && v.epic === 'Earn the degree, mew' && v.daily === 'Lift for forty minutes', 'leaving both questions for later changed something');

    // 12) a newcomer back again with no deed yet: no opening, but the fire is still cold
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      s.history = [];
      s.streak = { current: 0, best: 0 };
      s.quests.daily.deeds.forEach((d) => (d.completed = false));
      s.lastQuestDate = null;
      localStorage.setItem('crownbound_save', JSON.stringify(s));
    });
    await load();
    await until(() => window.__seen.captions.length > 0, null, 15000);
    v = await look();
    v.caption = await seenCaptions();
    console.log('back again:', JSON.stringify({ beat: v.beat, waymark: v.waymark, caption: v.caption, enabled: v.enabled }));
    want(v.beat === null && v.enabled && !inHovel(v), 'a returning newcomer was shown the opening again');
    want(v.waymark === null && v.caption.includes('The fire is cold') && /journal/i.test(v.caption), `a returning newcomer is not shown the way (${v.waymark}, "${v.caption}")`);

    // 13) skipped at the title on a blank save: on his feet, owed no more, the door shown
    await page.evaluate(() => localStorage.clear());
    await load();
    want((await look()).beat === 'title', 'a blank save did not open on the title the second time');
    await page.click('[data-intro-skip]');
    await wait(900);
    v = await look();
    want(v.beat === null && v.enabled && inHovel(v) && !v.owed && v.waymark === 'door' && v.toasts.includes('WASD walk'), `skipped at the title: ${JSON.stringify({ beat: v.beat, enabled: v.enabled, owed: v.owed, waymark: v.waymark })}`);
    want(v.epic === '' && v.daily === '', 'a skipped opening wrote a quest');

    // 14) ?intro=0 (every other scenario): a blank save as it ever was — by the fire, both greetings, no waymark
    await page.evaluate(() => localStorage.clear());
    await load('&intro=0');
    await until(() => window.__seen.toasts.length >= 2, null, 15000);
    v = await look();
    v.toasts = await seenToasts();
    console.log('intro=0:', JSON.stringify({ beat: v.beat, owed: v.owed, waymark: v.waymark, toasts: v.toasts.slice(0, 60) }));
    want(v.beat === null && !v.shown && v.enabled && !inHovel(v) && !v.owed, '?intro=0 still played the opening, or left it owed');
    want(v.waymark === null && v.caption === '' && v.toasts.includes('humble clearing') && v.toasts.includes('WASD walk'), `?intro=0 is not the old first load (${v.waymark}, "${v.toasts}")`);

    // 15) the test world owes no opening; its `intro` command plays it once
    await load('&test=1');
    v = await look();
    want(v.beat === null && v.enabled && !v.owed, 'a blank test world opened on the opening');
    await page.keyboard.press('/');
    await Promise.all([
      page.waitForNavigation({ waitUntil: OPEN, timeout: 40000 }),
      page.evaluate(() => {
        const input = document.querySelector('#proving-console input');
        input.value = 'intro';
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      }),
    ]);
    await booted();
    v = await look();
    want(v.beat === 'title' && v.url.includes('test=1') && !v.url.includes('intro='), `the intro command: ${v.beat}, ${v.url}`);
    await page.keyboard.press('/'); // no command line over the opening
    want(await page.evaluate(() => document.getElementById('proving-console').classList.contains('hidden')), 'the command line opened over the opening');
    await page.keyboard.press('Escape');
    await wait(700);
    want((await look()).beat === null, 'Esc did not skip the opening in the test world');

    // 16) `newgame` starts the test world over from nothing, opening and all
    await page.evaluate(() => {
      const raw = localStorage.getItem('crownbound_test_save');
      const s = JSON.parse(raw);
      s.coins = 777;
      localStorage.setItem('crownbound_test_save', JSON.stringify(s));
    });
    await load('&test=1');
    await page.keyboard.press('/');
    await Promise.all([
      page.waitForNavigation({ waitUntil: OPEN, timeout: 40000 }),
      page.evaluate(() => {
        const input = document.querySelector('#proving-console input');
        input.value = 'newgame';
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      }),
    ]);
    await booted();
    v = await look();
    const coins = await page.evaluate(() => JSON.parse(localStorage.getItem('crownbound_test_save') || '{}').coins);
    want(v.beat === 'title' && v.url.includes('test=1') && !v.url.includes('intro='), `the newgame command: ${v.beat}, ${v.url}`);
    want(coins !== 777, `newgame kept the old test save (coins ${coins})`);
    await page.keyboard.press('Escape');
    await wait(700);
    await page.evaluate(() => window.__game.orbitCam.setView(Math.PI * 0.75, 0.2, 5));
  }

  if (scenario === 'proving') {
    // The Proving Ground: a test world on its own save, with a command line.
    // The one thing that matters most: the true save is never written there.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, arg).then(() => true, () => false);
    const booted = async () => {
      await until(() => window.__game && document.getElementById('proving-console'));
      await wait(1200);
    };
    const consoleOpen = () => page.evaluate(() => !document.getElementById('proving-console').classList.contains('hidden'));
    // a line put to the command line and entered; returns the last line it showed
    const cmd = (line) =>
      page.evaluate((text) => {
        const input = document.querySelector('#proving-console input');
        input.value = text;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const last = document.querySelector('#proving-console .pc-log').lastElementChild;
        return { text: last.textContent, bad: last.className === 'pc-bad' };
      }, line);
    // ...and one that reloads the page
    const cmdReload = async (line) => {
      await Promise.all([page.waitForNavigation({ waitUntil: WAIT, timeout: 40000 }), cmd(line).catch(() => {})]);
      await booted();
    };
    const st = () => page.evaluate(() => window.__game.getState());
    const want = (ok, what) => {
      if (!ok) errors.push(`proving: ${what}`);
    };

    // 1) the true world: no banner, no command line, `/` opens nothing
    await page.keyboard.press('/');
    const plain = await page.evaluate(() => ({
      box: !!document.getElementById('proving-console'),
      banner: !!document.getElementById('proving-banner'),
    }));
    want(!plain.box && !plain.banner, 'the true world has a command line or a banner');

    // 2) the settings' door leads to the test world, keeping the rest of the address
    await page.evaluate(() => window.__game.openPanel('settings'));
    await Promise.all([page.waitForNavigation({ waitUntil: WAIT, timeout: 40000 }), page.click('[data-world="test"]')]);
    await booted();
    const url = page.url();
    want(url.includes('test=1') && url.includes('smoke=proving') && url.includes('hour=13'), `the settings' door led to ${url}`);

    // mark the true save, so it is known again at the end: from here on it must not change by a letter
    const TRUE = await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      s.coins = 77;
      s.stats.wis.level = 3;
      const text = JSON.stringify(s);
      localStorage.setItem('crownbound_save', text);
      return text;
    });
    const first = await page.evaluate(() => ({
      title: document.title,
      coins: window.__game.getState().coins,
      slot: !!localStorage.getItem('crownbound_test_save'),
    }));
    console.log('test world:', JSON.stringify(first));
    want(first.title.includes('Proving Ground'), 'the tab does not name the test world');
    want(first.coins === 0 && first.slot, `the test world did not begin on a save of its own (${JSON.stringify(first)})`);

    // 3) `/` opens the line; what is typed there is letters, not steps
    const before = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    await page.keyboard.press('/');
    await page.keyboard.type('wwe');
    await wait(900);
    const typed = await page.evaluate(() => {
      const p = window.__game.player;
      const input = document.querySelector('#proving-console input');
      return { x: p.pos.x, z: p.pos.z, enabled: p.isEnabled(), value: input.value, focused: document.activeElement === input, panel: window.__game.openPanelId() };
    });
    console.log('typed:', JSON.stringify(typed));
    want(await consoleOpen(), '/ did not open the command line');
    want(typed.value === 'wwe' && typed.focused, `the line holds "${typed.value}", not what was typed`);
    want(Math.hypot(typed.x - before.x, typed.z - before.z) < 0.05 && !typed.enabled && !typed.panel, 'typing in the command line moved him or opened a panel');
    // the real keys: backspace it away, type a command, Enter
    for (let i = 0; i < 3; i++) await page.keyboard.press('Backspace');
    await page.evaluate(() => { window.__game.player.hp = 5; });
    await page.keyboard.type('heal');
    await page.keyboard.press('Enter');
    want((await page.evaluate(() => window.__game.player.hp)) === 20, 'heal, typed and entered, did not heal');

    // 4) stamina
    await cmd('stamina 10');
    want((await st()).stamina.current === 10, 'stamina 10 did not set the pool');
    await cmd('stamina full');
    want((await st()).stamina.current === 480, 'stamina full did not fill the pool');
    await cmd('stamina 3');
    await cmd('reset stamina');
    want((await st()).stamina.current === 480, 'reset stamina did not fill the pool');

    // 4b) pace: a percentage of a man's walk and sprint, this sitting only
    const pace0 = await cmd('speed');
    want(!pace0.bad && pace0.text.includes('100%') && pace0.text.includes('4.2') && pace0.text.includes('6.9'), `speed: ${pace0.text}`);
    const fast = await cmd('speed 150');
    let scale = await page.evaluate(() => window.__game.player.paceScale);
    want(!fast.bad && scale === 1.5 && fast.text.includes('150%') && fast.text.includes('6.3') && fast.text.includes('10.4'), `speed 150: ${fast.text} (${scale})`);
    const half = await cmd('speed 50%');
    scale = await page.evaluate(() => window.__game.player.paceScale);
    want(!half.bad && scale === 0.5 && half.text.includes('50%'), `speed 50%: ${half.text} (${scale})`);
    const spaced = await cmd('speed 150 %');
    want(!spaced.bad && (await page.evaluate(() => window.__game.player.paceScale)) === 1.5, `speed 150 %: ${spaced.text}`);
    for (const badLine of ['0', '-20', 'fast', '%']) {
      const refused = await cmd(`speed ${badLine}`);
      want(refused.bad && refused.text.includes('above zero'), `speed ${badLine} answered "${refused.text}"`);
    }
    want((await page.evaluate(() => window.__game.player.paceScale)) === 1.5, 'a refused pace changed his speed');
    const capped = await cmd('speed 9000');
    scale = await page.evaluate(() => window.__game.player.paceScale);
    want(!capped.bad && scale === 4 && capped.text.includes('400%') && capped.text.includes('as fast as this allows'), `speed 9000: ${capped.text} (${scale})`);
    await cmd('speed 100');
    want((await page.evaluate(() => window.__game.player.paceScale)) === 1, 'speed 100 did not restore normal');
    const moved = await page.evaluate(() => {
      const p = window.__game.player;
      const was = p.isEnabled();
      const x0 = p.pos.x;
      const y0 = p.pos.y;
      const z0 = p.pos.z;
      const fatigue = p.fatigue;
      const stam = window.__game.getState().stamina.current;
      // W is pressed once. A second press inside the dodge window is a roll,
      // which spends stamina and is not the walk this is measuring.
      p.setEnabled(true);
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ShiftLeft' }));
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ShiftRight' }));
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyC' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyW' }));
      const sample = (s, sprint) => {
        p.paceScale = s;
        p.mode = 'normal';
        p.sitK = p.sit01 = p.stillFor = p.crouch01 = p.jumpIn = 0;
        p.crouching = false;
        p.airborne = false;
        p.route = null;
        p.vel.set(0, 0);
        p.fatigue = 0;
        p.pos.set(x0, y0, z0);
        if (sprint) window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ShiftLeft' }));
        else window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ShiftLeft' }));
        for (let i = 0; i < 12; i++) {
          p.pos.set(x0, y0, z0);
          p.update(0.05, 0, []);
        }
        const speed = Math.hypot(p.vel.x, p.vel.y);
        p.vel.set(0, 0);
        p.pos.set(x0, y0, z0);
        p.fatigue = 0;
        return speed;
      };
      const walk = sample(1, false);
      const quicker = sample(1.5, false);
      const sprint = sample(1.5, true);
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyW' }));
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ShiftLeft' }));
      p.paceScale = 1;
      p.fatigue = fatigue;
      p.mode = 'normal';
      p.pos.set(x0, y0, z0);
      p.vel.set(0, 0);
      p.setEnabled(was);
      return { walk, quicker, sprint, stam, stamAfter: window.__game.getState().stamina.current, scale: p.paceScale };
    });
    console.log('pace:', JSON.stringify(moved));
    want(moved.stam === moved.stamAfter && moved.scale === 1, `the pace trial changed the save or left the scale: ${JSON.stringify(moved)}`);
    want(moved.walk > 2 && Math.abs(moved.quicker / moved.walk - 1.5) < 0.02 && Math.abs(moved.sprint / moved.quicker - 1.65) < 0.02, `pace did not scale the walk and the sprint: ${JSON.stringify(moved)}`);
    const savedPace = await page.evaluate(() => (localStorage.getItem('crownbound_test_save') || '') + (localStorage.getItem('crownbound_save') || ''));
    want(!savedPace.includes('paceScale'), 'pace leaked into a save');

    // 5) rank and virtues — "level me up to sage" is answered, not obeyed
    const squire = await cmd('rank squire');
    let s = await st();
    const hudRank = await page.evaluate(() => document.getElementById('hud-rank').textContent);
    console.log('rank squire:', JSON.stringify(squire), s.rank, JSON.stringify(s.stats));
    // (the rank's own levels — CONFIG.ranks — shared out over the virtues as evenly as they go: 13 over five is 3·3·3·2·2)
    const squireAt = CONFIG.ranks.find((r) => r.title === 'Squire').totalLevels;
    const shared = Object.values(s.stats).map((v) => v.level);
    const even = shared.reduce((a, b) => a + b, 0) === squireAt && Math.max(...shared) - Math.min(...shared) <= 1 && shared.every((l, i) => i === 0 || l <= shared[i - 1]);
    want(s.rank === 'Squire' && even && Object.values(s.stats).every((v) => v.xp === 0) && hudRank === 'Squire', `rank squire gave ${s.rank} / HUD ${hudRank} / levels ${shared.join()} of ${squireAt}`);
    const sage = await cmd('rank sage');
    want(sage.bad && sage.text.includes('not a rank') && sage.text.includes('King') && (await st()).rank === 'Squire', `rank sage answered "${sage.text}"`);
    await cmd('level wis 10');
    await cmd('xp ath 250');
    s = await st();
    want(s.stats.wis.level === 10 && s.stats.ath.level === 3 && s.stats.ath.xp === 250 && s.rank === 'Squire', `level/xp gave ${JSON.stringify(s.stats)} ${s.rank}`);
    await cmd('rank king');
    s = await st();
    const bells = await page.evaluate(() => document.getElementById('toasts').textContent);
    want(s.rank === 'King' && !!s.coronationAt && bells.includes('CORONATION'), `rank king: ${s.rank}, crowned ${s.coronationAt}`);
    await cmd('rank peasant');
    s = await st();
    want(s.rank === 'Peasant' && s.coronationAt === null && Object.values(s.stats).every((v) => v.level === 1), `rank peasant left ${s.rank}, crowned ${s.coronationAt}`);

    // 6) the purse and the fire
    await cmd('coins 500');
    await cmd('coins +25');
    want((await st()).coins === 525, 'coins 500, +25 did not make 525');
    await cmd('coins -1000');
    want((await st()).coins === 0, 'coins -1000 went below nought');
    await cmd('streak 8');
    want((await st()).streak.current === 8 && (await page.evaluate(() => document.getElementById('streak-count').textContent)) === '8', 'streak 8 did not set the streak');

    // 7) quests, by the game's own rule
    const daily = await cmd('daily wis');
    s = await st();
    console.log('daily:', JSON.stringify(daily));
    want(s.quests.daily.deeds.some((d) => d.completed) && s.stats.wis.xp === 20 && s.streak.current === 9 && s.stamina.current === 960, `daily wis: ${JSON.stringify({ q: s.quests.daily, wis: s.stats.wis, streak: s.streak, st: s.stamina })}`);
    // a second deed the same day: two virtues share the XP, and the day is not claimed twice
    await cmd('daily ath inf');
    s = await st();
    want(s.quests.daily.deeds.length === 2 && s.stats.ath.xp === 10 && s.stats.inf.xp === 10 && s.streak.current === 9, `daily ath inf: ${JSON.stringify({ q: s.quests.daily, ath: s.stats.ath, inf: s.stats.inf, streak: s.streak })}`);
    for (let i = 0; i < 8; i++) await cmd('daily');
    s = await st();
    want(s.quests.daily.deeds.length === 10 && s.quests.daily.deeds.every((d) => d.completed), `the tenth daily deed was not taken (${s.quests.daily.deeds.length})`);
    const eleventh = await cmd('daily');
    s = await st();
    want(!eleventh.bad && s.quests.daily.deeds.length === 11 && s.quests.daily.deeds.every((d) => d.completed), `an eleventh daily deed was not taken (${eleventh.text}, ${s.quests.daily.deeds.length})`);
    await cmd('reset daily');
    s = await st();
    want(s.quests.daily.deeds.length === 0 && s.stamina.current === 480, 'reset daily did not clear the board');

    // 8) wares
    await cmd('give cudgel');
    let gear = await page.evaluate(() => ({ owned: window.__game.getState().shop.owned, wielded: window.__game.getState().chest.wielded, dmg: window.__game.player.attackDamage }));
    want(gear.owned.includes('cudgel') && gear.wielded === 'cudgel' && gear.dmg === 2, `give cudgel: ${JSON.stringify(gear)}`);
    await cmd('take cudgel');
    gear = await page.evaluate(() => ({ owned: window.__game.getState().shop.owned, wielded: window.__game.getState().chest.wielded, dmg: window.__game.player.attackDamage }));
    want(!gear.owned.includes('cudgel') && gear.wielded === 'stick' && gear.dmg === 1, `take cudgel: ${JSON.stringify(gear)}`);
    want((await cmd('give crown')).bad, 'a ware that does not exist was given');

    // 9) the strip
    await cmd('farm finish');
    s = await st();
    want(s.farm.stage === 1 && s.coins === 114, `farm finish: stage ${s.farm.stage}, coins ${s.coins}`); // 110 from the eleven daily deeds + the wage
    want((await cmd('farm finish')).bad, 'a second job in one day was not refused');
    await cmd('farm grow');
    want((await page.evaluate(() => window.__game.farmJob())) === 'sow', 'farm grow did not bring the next job');
    await cmd('farm reap');
    want((await st()).farm.stage === 3, 'farm reap did not set the job');

    // 10) tp sets him down where E offers the thing
    await cmd('tp tome');
    want((await cmd('tp board')).bad, 'tp board was not refused (the board is gone: the journal took its place)');
    want((await cmd('tp moon')).bad, 'tp to nowhere was not refused');
    await page.keyboard.press('Escape');
    want(!(await consoleOpen()), 'Esc did not close the command line');
    const offered = await promptOffered();
    want(offered.includes('Tome') && (await page.evaluate(() => window.__game.player.isEnabled())), `tp tome: prompt "${offered}"`);

    // 11) spent, then stamina handed back: stopped on the road home...
    await page.keyboard.press('/');
    await cmd('stamina 0');
    want(await until(() => window.__game.spent().homeward), 'stamina 0 did not send him home');
    await cmd('stamina full');
    let up = await page.evaluate(() => ({ ...window.__game.spent(), flag: !!window.__game.getState().stamina.spent, route: !!window.__game.player.route }));
    want(!up.homeward && !up.resting && !up.pending && !up.flag && !up.route, `stamina full on the road home: ${JSON.stringify(up)}`);
    // ...and got up from his bed, the rest card gone
    await cmd('stamina 0');
    await until(() => window.__game.spent().homeward);
    await page.keyboard.press('Escape');
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' }))); // hurry home
    want(await until(() => window.__game.spent().resting), 'he never reached his bed');
    await page.keyboard.press('/'); // the line opens abed
    want(await consoleOpen(), 'the command line did not open abed');
    want((await cmd('tp tome')).bad, 'tp moved a man abed');
    await cmd('stamina full');
    await page.keyboard.press('Escape');
    up = await page.evaluate(() => ({
      ...window.__game.spent(),
      mode: window.__game.player.mode,
      enabled: window.__game.player.isEnabled(),
      abed: document.body.classList.contains('abed'),
      card: !document.getElementById('rest-card').classList.contains('hidden'),
    }));
    console.log('roused:', JSON.stringify(up));
    want(!up.resting && up.mode === 'normal' && up.enabled && !up.abed && !up.card, `stamina full abed: ${JSON.stringify(up)}`);

    // 12) commands of his own
    await page.keyboard.press('/');
    const made = await cmd('make fresh = stamina 100; coins 1000');
    await cmd('fresh');
    s = await st();
    want(!made.bad && s.stamina.current === 100 && s.coins === 1000, `make fresh / fresh: ${made.text} → ${s.stamina.current}, ${s.coins}`);
    await cmd('make boost = level $1 20');
    await cmd('boost wis');
    want((await st()).stats.wis.level === 20, 'an own command did not pass its word on');
    want((await cmd('make rank = heal')).bad && (await cmd('make help = heal')).bad, 'an own command took a built-in name');
    await cmd('forget boost');
    want((await cmd('boost wis')).bad, 'a forgotten command still ran');
    await cmd('coins 5; coins 6');
    want((await st()).coins === 6, 'two commands on one line did not both run');
    want((await cmd('abracadabra')).bad, 'an unknown command was not refused');
    want((await cmd('constructor')).bad, 'a word every object answers to was taken for an own command');
    await cmd('help');
    await page.screenshot({ path: 'scripts/smoke-proving.png' });
    const helped = await page.evaluate(() => document.querySelector('#proving-console .pc-log').textContent);
    want(helped.includes('stamina full') && helped.includes('speed [<percent>]') && helped.includes('fresh  stamina 100; coins 1000') && helped.includes('make <name>'), 'help does not list the commands');
    // P opens the line with the whole list already shown, read from its top
    await page.keyboard.press('Escape');
    await page.evaluate(() => { document.querySelector('#proving-console .pc-log').textContent = ''; });
    await page.keyboard.press('p');
    const listed = await page.evaluate(() => ({
      open: !document.getElementById('proving-console').classList.contains('hidden'),
      log: document.querySelector('#proving-console .pc-log').textContent,
      typed: document.querySelector('#proving-console input').value,
    }));
    want(listed.open && listed.log.includes('stamina full') && listed.log.includes('speed [<percent>]') && listed.log.includes('make <name>') && listed.typed === '', `P does not list the commands: ${JSON.stringify({ ...listed, log: listed.log.slice(0, 80) })}`);

    // 13) the clock: the hour, then a night
    await cmd('time 21:30');
    const hour = await page.evaluate(() => ({ h: new Date().getHours(), m: new Date().getMinutes() }));
    want(hour.h === 21 && hour.m === 30, `time 21:30: ${JSON.stringify(hour)}`);
    await cmd('rank peasant');
    await cmd('streak 4');
    await cmd('daily');
    await cmdReload('nextday');
    s = await st();
    const night = await page.evaluate(() => ({ h: new Date().getHours(), log: document.querySelector('#proving-console .pc-log').textContent }));
    console.log('next day:', JSON.stringify({ date: s.counters.date, days: s.daysPlayed, streak: s.streak, daily: s.quests.daily, stamina: s.stamina, h: night.h }));
    want(s.counters.date === dstr(1), `nextday: the game's day is ${s.counters.date}, not ${dstr(1)}`);
    want(!s.quests.daily.deeds.some((d) => d.completed) && s.streak.current === 5 && s.stamina.current === 480, 'nextday: no new day (daily, streak or stamina)');
    want(night.h === 21 && night.log.includes('A night passes'), 'nextday: the hour moved, or nothing was said');
    await cmd('fresh');
    want((await st()).coins === 1000, 'an own command did not outlast a reload');
    // two nights with no deed, waking at seven: the fire dies
    await cmdReload('nextday 2 7:00');
    s = await st();
    const dawn = await page.evaluate(() => new Date().getHours());
    want(s.counters.date === dstr(3) && dawn === 7 && s.streak.current === 0, `nextday 2 7:00: ${s.counters.date}, ${dawn} o'clock, streak ${s.streak.current}`);
    await cmdReload('time real');
    want((await st()).counters.date === dstr(0), 'time real did not return to today');

    // 14) the peddler is gone: `market` is no command now
    await cmd('market on');
    want(!(await page.evaluate(() => 'cart' in window.__game)) && page.url().includes('test=1'), 'a cart is still in the test world');

    // 15) a copy of the true save — which stays as it was
    await cmdReload('copy');
    s = await st();
    want(s.coins === 77 && s.stats.wis.level === 3, `copy: coins ${s.coins}, wis ${s.stats.wis.level}`);
    await cmd('coins 9');

    // 16) the world begun again; his own commands are kept
    await cmdReload('reset world');
    s = await st();
    want(s.coins === 0 && s.rank === 'Peasant' && s.history.length === 0, 'reset world did not begin again');
    await cmd('fresh');
    want((await st()).coins === 1000, 'reset world lost his own commands');

    // his height and age: in feet and inches or inches alone, held to 2–7 ft and 13–99
    const tall = await cmd("height 6'2");
    want(!tall.bad && (await st()).looks?.height === 74 && tall.text.includes('6′2″'), `height 6'2 answered ${JSON.stringify(tall)}`);
    want(!(await cmd('height 30')).bad && (await st()).looks?.height === 30, '"height 30" (inches) was not taken');
    want((await cmd('height 9ft')).bad && (await cmd('height 1')).bad && (await st()).looks?.height === 30, 'a height past 2–7 feet was taken');
    const old = await cmd('age 80');
    want(!old.bad && (await st()).looks?.age === 80 && old.text.includes('great age'), `age 80 answered ${JSON.stringify(old)}`);
    want((await cmd('age 5')).bad && (await cmd('age old')).bad && (await st()).looks?.age === 80, 'an age past 13–99 was taken');
    want(Math.abs((await page.evaluate(() => window.__game.player.bodyScale)) - 30 / 67) < 1e-6, 'the height command did not change him');

    // the Quiet Rooms' commands (The Tutors and the Quiet Rooms, 2026-12-13): a lesson's homework given, done
    // (through the game's own record) and cleared; the tutors met and forgotten; a study room's board wiped;
    // a lesson that is none, and a room that is none, refused — and nothing of it pays
    const paidQ = async () => {
      const s = await st();
      return JSON.stringify({ stats: s.stats, coins: s.coins, stamina: s.stamina.current, streak: s.streak, daily: s.quests.daily.deeds, history: s.history.length });
    };
    const paidQBefore = await paidQ();
    await cmd('homework clear');
    want((await cmd('homework')).text === 'Waiting: none. Done: none.', 'homework: not empty at the start');
    const hwSet = await cmd('homework set hist101-2');
    want(!hwSet.bad && typeof (await st()).school?.homework?.['hist101-2']?.set === 'string', `homework set: ${JSON.stringify(hwSet)}`);
    want(/given already/.test((await cmd('homework set hist101-2')).text), 'homework set twice did not say so');
    const hwDone = await cmd('homework done hist101-2');
    const hwRec = (await st()).school.homework['hist101-2'];
    want(!hwDone.bad && !!hwRec.done && hwRec.best === 5 && hwRec.of === 5, `homework done: ${JSON.stringify({ hwDone, hwRec })}`);
    want((await cmd('homework')).text === 'Waiting: none. Done: hist101-2 5/5.', 'homework does not list the set done');
    want((await cmd('homework set hist101-99')).bad && (await cmd('homework set nonsense')).bad && (await cmd('homework done')).bad && (await cmd('homework sing')).bad, 'homework took a lesson that is none');
    want(!(await cmd('homework clear')).bad && !(await st()).school?.homework, 'homework clear left a set');
    await page.evaluate(() => {
      const s = window.__game.getState();
      s.school ??= {};
      s.school.met = { ...(s.school.met ?? {}), 'tutor:ines': '2026-12-13' };
    });
    const tutorsSaid = await cmd('tutor');
    want(/Ines Duarte \(math…\) met/.test(tutorsSaid.text) && /Theo Lindqvist \(writing…\) not met/.test(tutorsSaid.text) && /of 40/.test(tutorsSaid.text), `tutor: ${tutorsSaid.text}`);
    want(/\(1\)/.test((await cmd('tutor forget')).text) && !(await st()).school.met['tutor:ines'], 'tutor forget did not forget Ines');
    want((await cmd('tutor sing')).bad, 'tutor took a word it does not know');
    await page.evaluate(() => {
      const s = window.__game.getState();
      s.library ??= {};
      s.library.boards = { 'study:0': { items: [{ t: 'ink', c: '#1c2b4a', w: 6, points: [10, 10, 200, 200] }] } };
    });
    want((await cmd('board clear 1')).text === 'Study Room I: wiped clean.' && !(await st()).library.boards['study:0'], 'board clear 1 did not wipe Study Room I');
    want((await cmd('board clear')).text === 'Study Room I and Study Room II: already clean.', 'board clear did not say both were clean');
    want((await cmd('board clear 3')).bad && (await cmd('board wipe')).bad, 'board took a room that is none');
    want((await paidQ()) === paidQBefore, 'the Quiet Rooms’ commands paid something');

    // 17) through all of it the true save has not changed by a letter
    const after = await page.evaluate(() => localStorage.getItem('crownbound_save'));
    want(after === TRUE, 'THE TRUE SAVE CHANGED in the test world');

    // 18) and back: the true world, on the true save
    await Promise.all([page.waitForNavigation({ waitUntil: WAIT, timeout: 40000 }), cmd('leave').catch(() => {})]);
    await until(() => window.__game);
    const home = await page.evaluate(() => ({ coins: window.__game.getState().coins, banner: !!document.getElementById('proving-banner'), url: location.href }));
    console.log('back:', JSON.stringify(home));
    want(home.coins === 77 && !home.banner && !home.url.includes('test=') && !home.url.includes('market='), `leave: ${JSON.stringify(home)}`);
  } else if (scenario === 'village') {
    // The neighbours' houses: 26 stand where the layout says, each one solid;
    // none on another, on anything that was here before, on the road, the
    // strip or its track; a man can stand on every doorstep and walk home from
    // it; the windows light after dark and the hearths smoke; the whole
    // village is a handful of draw calls; and the map shows each house with
    // a line of its own.
    const v = await page.evaluate(() => {
      const g = window.__game;
      const { LAYOUT: L, pathX, fieldGap, trackGap, doorstep } = g.layout;
      const p = g.player;
      const problems = [];
      const world = (h, u, w) => {
        const c = Math.cos(h.rotY);
        const s = Math.sin(h.rotY);
        return [h.x + u * c + w * s, h.z - u * s + w * c];
      };
      // how far outside a house's walls a spot lies (0 within them)
      const gap = (h, x, z) => {
        const c = Math.cos(h.rotY);
        const s = Math.sin(h.rotY);
        const dx = x - h.x;
        const dz = z - h.z;
        return Math.hypot(Math.max(Math.abs(dx * c - dz * s) - h.length / 2, 0), Math.max(Math.abs(dx * s + dz * c) - h.width / 2, 0));
      };
      const edge = (h) => {
        const pts = [];
        for (let t = -1; t <= 1.001; t += 0.125) {
          pts.push(world(h, (t * h.length) / 2, h.width / 2), world(h, (t * h.length) / 2, -h.width / 2), world(h, h.length / 2, (t * h.width) / 2), world(h, -h.length / 2, (t * h.width) / 2));
        }
        return pts;
      };
      const settle = (x, z, colliders = g.colliders) => {
        p.respawn(x, z);
        for (let i = 0; i < 4; i++) p.update(1 / 60, 0, colliders);
        return { x: p.pos.x, z: p.pos.z };
      };

      // 1) solid: each house has its own turned rect among the colliders, and a man set just
      //    inside each wall, or in the middle, is put out of doors by it (by it alone: what
      //    stands against a wall in the yard would only push him back at it)
      for (const h of L.houses) {
        // (its collider is its walls and a little more: it stops him under the eaves, where the thatch hangs to his chest)
        const walls = g.colliders.find((c) => c.cos !== undefined && Math.abs(c.x - h.x) < 0.01 && Math.abs(c.z - h.z) < 0.01 && c.halfX - h.length / 2 > -0.01 && c.halfX - h.length / 2 < 0.4 && c.halfZ - h.width / 2 > -0.01 && c.halfZ - h.width / 2 < 0.4);
        if (!walls) {
          problems.push(`${h.id}: its walls stop no one (no collider of its size on its plot)`);
          continue;
        }
        for (const [u, w] of [[0, h.width / 2 - 0.25], [0, -h.width / 2 + 0.25], [h.length / 2 - 0.25, 0], [-h.length / 2 + 0.25, 0], [0, 0]]) {
          const at = settle(...world(h, u, w), [walls]);
          if (gap(h, at.x, at.z) < 0.3) problems.push(`${h.id}: a man set inside it at (${u.toFixed(1)}, ${w.toFixed(1)}) was left inside`);
        }
      }

      // 2) each on ground of its own
      const things = [
        ['thy hovel', L.hovel, 2.3], ['the granary', L.granary, 2.6], ['the Exchequer', L.exchequer, 1.9],
        ['the Tome', L.tome, 0.6], ['the campfire', L.campfire, 0.7], ['the dummy', L.dummy, 0.5],
        ['the old cart pitch', { x: 3.2, z: 8.5 }, 2.6], ['the spawn', L.playerSpawn, 0.5],
      ];
      for (const h of L.houses) {
        for (const [name, at, r] of things) {
          const d = gap(h, at.x, at.z) - r;
          if (d < 2.5) problems.push(`${h.id} stands ${d.toFixed(1)} from ${name}`);
        }
        for (const t of g.mapMarks.trees) if (gap(h, t.x, t.z) < 0.45 * t.s + 0.6) problems.push(`${h.id} stands on the tree at (${t.x.toFixed(1)}, ${t.z.toFixed(1)})`);
        for (const r of g.mapMarks.rocks) if (gap(h, r.x, r.z) < r.s * 0.85 + 0.5) problems.push(`${h.id} stands on the boulder at (${r.x.toFixed(1)}, ${r.z.toFixed(1)})`);
        const pts = edge(h);
        if (pts.some(([x, z]) => Math.abs(x - pathX(z)) < 4)) problems.push(`${h.id} stands in the road`);
        if (pts.some(([x, z]) => fieldGap(x, z) < 3.3)) problems.push(`${h.id} stands against the strip's fence`);
        if (pts.some(([x, z]) => trackGap(x, z) < 2)) problems.push(`${h.id} stands on the cart track`);
        if (pts.some(([x, z]) => Math.hypot(x, z) > 74)) problems.push(`${h.id} stands at the world's edge`);
        if (pts.some(([x, z]) => Math.hypot(x - L.granary.x, z - L.granary.z) < 6.5)) problems.push(`${h.id} stands where the rats run`);
        for (const o of L.houses) {
          if (o.id <= h.id) continue;
          const d = Math.min(...pts.map(([x, z]) => gap(o, x, z)), ...edge(o).map(([x, z]) => gap(h, x, z)));
          if (d < 2.2) problems.push(`${h.id} and ${o.id} stand only ${d.toFixed(1)} apart`);
        }
      }

      // 3) every doorstep can be stood on, and there is a way home from it
      const home = { x: g.door.x + 1.3, z: g.door.z };
      let longest = { id: '', ratio: 0 };
      for (const h of L.houses) {
        const d = doorstep(h, 0.9);
        const at = settle(d.x, d.z);
        const shoved = Math.hypot(at.x - d.x, at.z - d.z);
        if (shoved > 0.25) problems.push(`${h.id}: its doorstep is blocked (a man set on it is shoved ${shoved.toFixed(2)})`);
        const route = g.planPath(g.colliders, d, home);
        if (!route) {
          problems.push(`${h.id}: no way home from its door`);
          continue;
        }
        let len = 0;
        let from = d;
        for (const q of route) {
          len += Math.hypot(q.x - from.x, q.z - from.z);
          from = q;
        }
        const straight = Math.hypot(d.x - home.x, d.z - home.z);
        if (len / straight > longest.ratio) longest = { id: h.id, ratio: len / straight };
        if (len > straight * 1.5 + 8) problems.push(`${h.id}: the way home from its door is ${len.toFixed(0)} long for ${straight.toFixed(0)} as the crow flies`);
      }
      // ...and from the strip, and from places a spent man is often found
      for (const [name, x, z] of [['the strip', 27, 33], ['the green by the fire', 4, -0.5], ['the far lane', -36, 2], ['the east road', 4, 44], ['the hill', 36, -8]]) {
        if (!g.planPath(g.colliders, { x, z }, home)) problems.push(`no way home from ${name}`);
      }
      p.respawn(L.playerSpawn.x, L.playerSpawn.z);

      // 4) after dark the windows are lit from within; the hearths smoke
      const win = g.scene.getObjectByName('village-windows');
      const col = win.geometry.attributes.color;
      const brightest = () => {
        let m = 0;
        for (let i = 0; i < col.count; i++) m = Math.max(m, col.getX(i));
        return m;
      };
      const noon = new Date(2026, 5, 21, 13, 0);
      g.sky.setClock(noon);
      const day = brightest();
      g.sky.setClock(new Date(2026, 5, 21, 23, 30));
      const night = brightest();
      g.sky.setClock(noon);

      // 5) the cost: a couple of meshes a row, however much stands in the yards
      let meshes = 0;
      let triangles = 0;
      g.scene.getObjectByName('village').traverse((o) => {
        if (!o.isMesh) return;
        meshes++;
        triangles += o.geometry.attributes.position.count / 3;
      });

      return {
        count: L.houses.length, stood: g.village.houses.length, ids: new Set(L.houses.map((h) => h.id)).size,
        colliders: g.colliders.length, smokes: g.village.smokes.length, windows: col.count / 6, day, night, meshes, triangles: Math.round(triangles), longest, problems,
      };
    });
    console.log('village:', JSON.stringify({ ...v, problems: v.problems.length }));
    for (const problem of v.problems) errors.push(`village: ${problem}`);
    if (v.count !== 26 || v.stood !== 26 || v.ids !== 26) errors.push(`village: ${v.count} plots, ${v.stood} houses stood, ${v.ids} names — wanted 26 of each`);
    if (v.smokes < 12) errors.push(`village: only ${v.smokes} hearths smoke`);
    if (v.windows < 30) errors.push(`village: only ${v.windows} doorways and windows`);
    if (!(v.day < 0.25)) errors.push(`village: the windows glow by day (${v.day.toFixed(2)})`);
    if (!(v.night > 0.6)) errors.push(`village: the windows stay dark at night (${v.night.toFixed(2)})`);
    if (v.meshes > 14) errors.push(`village: ${v.meshes} meshes — the rows are not being baked`); // two a row at most, the windows, the embers
    if (v.triangles > 26 * 6000) errors.push(`village: ${v.triangles} triangles for 26 houses`);

    // the map: The Village shows all 24, each with a line of its own
    await page.evaluate(() => window.__game.openPanel('map'));
    await new Promise((r) => setTimeout(r, 400));
    await page.click('#map-body [data-view="village"]');
    await new Promise((r) => setTimeout(r, 300));
    const onMap = await page.evaluate(() => {
      const caption = document.getElementById('map-caption');
      const lines = [];
      for (const el of document.querySelectorAll('#map-body .m-site[data-place^="house-"]')) {
        el.dispatchEvent(new MouseEvent('mouseenter'));
        lines.push({ id: el.dataset.place.slice(6), note: caption.textContent });
        el.dispatchEvent(new MouseEvent('mouseleave'));
      }
      return { view: document.querySelector('.map-views button.on')?.dataset.view, lines, idle: caption.textContent };
    });
    console.log('on the map:', onMap.lines.length, 'houses;', JSON.stringify(onMap.lines.slice(0, 2)));
    if (onMap.view !== 'village') errors.push('village: The Village button did not change the plan');
    if (onMap.lines.length !== 26) errors.push(`village: the map shows ${onMap.lines.length} houses`);
    if (new Set(onMap.lines.map((l) => l.note)).size !== onMap.lines.length) errors.push('village: two houses read the same line on the map');
    for (const l of onMap.lines) {
      if (l.note === onMap.idle || !/^The .+ — ./.test(l.note)) errors.push(`village: ${l.id} reads "${l.note}" on the map`);
      if (l.note.length > 150) errors.push(`village: ${l.id}'s line is ${l.note.length} characters`);
      if (/\d\d|centur|england|english/i.test(l.note)) errors.push(`village: ${l.id}'s line names a year, a century or a country`);
    }
    await page.screenshot({ path: 'scripts/smoke-village-map.png' });
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    // pictures: the green, the lanes, the village from the strip, and by night
    const look = async (file, x, z, yaw, pitch, dist, hour = 13) => {
      await page.evaluate(
        (x, z, yaw, pitch, dist, hour) => {
          const g = window.__game;
          g.sky.setClock(new Date(2026, 5, 21, Math.floor(hour), (hour % 1) * 60));
          g.player.respawn(x, z);
          g.orbitCam.setView(yaw, pitch, dist);
        },
        x, z, yaw, pitch, dist, hour
      );
      await new Promise((r) => setTimeout(r, 1500));
      await page.screenshot({ path: `scripts/smoke-village-${file}.png` });
    };
    await look('green-north', 2.5, 2, -Math.PI / 2 - 0.3, 0.16, 6); // from the green, up to the knoll (nearer in: the hovel's roof is behind him)
    await look('green-south', -2, 0, Math.PI / 2 + 0.2, 0.2, 10); // ...and south, past the hovel
    await look('oak-lane', -13, 5.4, Math.PI / 2, 0.2, 8); // down the oak lane
    await look('birch-lane', -11, -13.6, Math.PI / 2 - 0.1, 0.2, 8); // down the birch lane
    await look('east', -7, 15, Math.PI + 0.2, 0.22, 9); // the east lane
    await look('from-strip', 20, 24, Math.PI / 4, 0.3, 12); // the village from the field gate
    await look('hill', 32, -8, -Math.PI / 2, 0.2, 9); // up to the two houses on the hill
    await look('air', -6, 4, 0.6, 1.0, 14); // from above
    await look('dusk', 2.5, 2, -Math.PI / 2 - 0.3, 0.16, 6, 18.6);
    await look('night', -12, 5.4, Math.PI / 2 - 0.5, 0.2, 9, 22);
    await page.evaluate(() => window.__game.sky.setClock(new Date(2026, 5, 21, 13, 0)));
  } else if (scenario === 'neighbour') {
    // The woman of the flax garth, the first of the folk: her day by the clock;
    // within, a knock brings her to her door; out on her bench she sews, calls
    // to a stranger (his keys still his), and the talk that follows asks his
    // name; after it she is a friend to visit; she walks between bench and
    // door in plain sight; the Tome and the HUD carry the name.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 12000) => page.waitForFunction(fn, { timeout: ms, polling: 100 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`neighbour: ${what}`);
    };
    const see = () =>
      page.evaluate(() => {
        const g = window.__game;
        const h = g.flaxwife.state();
        const tag = document.getElementById('interact-prompt');
        const box = document.getElementById('talk');
        const s = g.getState();
        return {
          where: h.where, stance: h.stance, held: h.held, settled: h.settled, shown: h.shown, seat: h.seat, solid: h.solid, engaged: h.engaged, stitch: h.stitch,
          leaf: Math.abs(g.village.doors.flaxwife.pivot.rotation.y), // her door as it is DRAWN (the hinge itself), radians open
          spot: g.flaxwife.spot.kind, visiting: g.folk.visiting(), talk: g.folk.talkShown(), callLeft: g.folk.callLeft(), hailed: g.folk.hailed(),
          // …and the box itself, as he sees it
          box: {
            shown: !box.classList.contains('hidden'), form: box.dataset.talk ?? null, who: box.querySelector('[data-talk-who]')?.textContent ?? '',
            line: box.querySelector('[data-talk-line]')?.textContent ?? '', replies: [...box.querySelectorAll('[data-reply]')].map((b) => b.textContent),
            called: document.body.classList.contains('called'), talking: document.body.classList.contains('talking'),
          },
          enabled: g.player.isEnabled(), prompt: tag.classList.contains('hidden') ? '' : tag.textContent, panel: g.openPanelId(),
          name: s.name, folk: s.folk, deed: s.history.at(-1) ?? null, deeds: s.history.length,
          purse: JSON.stringify([s.coins, s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp])]), stamina: s.stamina.current, // what a talk must never pay
          hud: document.getElementById('hud-name').classList.contains('hidden') ? '' : document.getElementById('hud-name').textContent,
          toasts: [...document.querySelectorAll('.toast')].map((t) => t.textContent), zoom: g.orbitCam.getView().dist,
          far: Math.hypot(g.player.pos.x - h.x, g.player.pos.z - h.z),
        };
      });
    // stand him `out` paces straight before her bench (or her door), `aside` along her wall, the eye behind him
    const stand = (out, aside = 0, door = false) =>
      page.evaluate(
        (out, aside, door) => {
          const g = window.__game;
          const P = g.flaxwife.places;
          const f = P.door.facing;
          const from = door ? P.door : P.SEAT;
          g.player.respawn(from.x + Math.sin(f) * out + Math.cos(f) * aside, from.z + Math.cos(f) * out - Math.sin(f) * aside);
          g.player.faceToward(from.x, from.z);
          g.orbitCam.setView(f, 0.24, 6);
        },
        out, aside, door
      );
    // a line of a talk written out and ready for its answer (the box is deaf a moment after)
    const line = async (has = '', ms = 9000) => {
      const ok = await until((w) => {
        const t = window.__game.folk.talkShown();
        return !!t && !t.call && t.written && t.text.includes(w);
      }, has, ms);
      await wait(420);
      return ok ? (await see()).talk : null;
    };
    const HER = await page.evaluate(() => window.__game.CONFIG.folk.flaxwife.name);

    // 1) her day by the clock: a pure answer for any minute
    const day = await page.evaluate(() => {
      const out = window.__game.folk.flaxwifeOut;
      const at = (h, m = 0, stranger = false, d = 10) => out(new Date(2026, 5, d, h, m), stranger);
      const slots = (from, to, d) => {
        const all = [];
        for (let h = from; h < to; h += 1 / 3) all.push(at(Math.floor(h), Math.round((h % 1) * 60), false, d));
        return all;
      };
      const days = [10, 11, 12, 13].map((d) => slots(8, 18, d)).flat();
      const evenings = [10, 11, 12, 13, 14, 15].map((d) => slots(18, 22, d)).flat();
      return {
        early: at(5, 30), late: at(23), dinner: at(12, 20), same: at(15, 5) === at(15, 5) && at(15, 5) === at(15, 19),
        strangerNoon: at(12, 20, true), strangerDusk: at(19, 40, true), strangerEarly: at(5, 30, true), strangerLate: at(23, 0, true),
        dayOut: days.filter(Boolean).length / days.length, eveOut: evenings.filter(Boolean).length / evenings.length,
      };
    });
    console.log('her day:', JSON.stringify(day));
    want(!day.early && !day.late && !day.dinner, `she is out before she is up, after she is abed or at her dinner (${JSON.stringify(day)})`);
    want(day.same, 'the same slot of the same day gave two answers');
    want(day.strangerNoon && day.strangerDusk && !day.strangerEarly && !day.strangerLate, 'to a stranger she is not out all her waking day (or is out of her bed)');
    want(day.dayOut > 0.45 && day.dayOut < 0.95, `by day she is out ${Math.round(day.dayOut * 100)}% of the time`);
    want(day.eveOut > 0.1 && day.eveOut < day.dayOut, `after sunset she is out ${Math.round(day.eveOut * 100)}% of the time`);

    // 2) kept within (the suite's every load): nobody out of doors, her door shut — and a knock is offered
    const within = await see();
    console.log('within:', JSON.stringify({ where: within.where, shown: within.shown, leaf: within.leaf, solid: within.solid, name: within.name, hud: within.hud }));
    want(within.where === 'within' && !within.shown && within.leaf === 0 && !within.solid, 'pinned in, she is not within with her door shut');
    want(within.name === undefined && within.folk === undefined && within.hud === '', 'a new save has a name or a friend already');
    await stand(0.9, 0, true);
    want(await until(() => !document.getElementById('interact-prompt').classList.contains('hidden')), 'no prompt at her door');
    const atDoor = await see();
    want(atDoor.prompt.includes('knock at the door') && !atDoor.prompt.includes(HER), `her door offers "${atDoor.prompt}" to a stranger`);

    // 3) the knock: the keys let go, she comes to her door, and — a stranger — is spoken to as one
    await page.keyboard.press('KeyE');
    await wait(500);
    const knocked = await see();
    want(knocked.visiting && !knocked.enabled && knocked.prompt === '', `after the knock the keys are still his (${JSON.stringify({ visiting: knocked.visiting, enabled: knocked.enabled })})`);
    want(await until(() => window.__game.flaxwife.state().where === 'door' && window.__game.flaxwife.state().settled), 'she never came to her door');
    const opened = await line('new neighbor');
    const atSill = await see();
    console.log('at her door:', JSON.stringify({ leaf: atSill.leaf, shown: atSill.shown, far: +atSill.far.toFixed(2), talk: opened }));
    want(atSill.shown && atSill.leaf > 1.3, 'her door did not open on her');
    want(opened && opened.who === 'A neighbor' && opened.text.startsWith('Yes?') && opened.replies?.length === 1, `her first words at the door: ${JSON.stringify(opened)}`);
    want(atSill.box.shown && atSill.box.form === 'ready' && atSill.box.who === 'A neighbor' && atSill.box.line === opened?.text && atSill.box.talking, `the speech box does not show her line (${JSON.stringify(atSill.box)})`);
    want(atSill.box.replies.length === 1 && atSill.box.replies[0].startsWith('You') && atSill.box.replies[0].includes('afar'), `his reply is not on the box under his own tag (${JSON.stringify(atSill.box.replies)})`);
    want(atSill.far > 0.9 && atSill.far < 2.6, `he stands ${atSill.far.toFixed(2)} from her at the door`);
    await page.screenshot({ path: 'scripts/smoke-neighbour-door.png' });
    // Esc before he has named himself: nothing is kept, the keys come back, the door shuts on her
    await page.keyboard.press('Escape');
    await wait(900);
    const fled = await see();
    want(!fled.visiting && fled.enabled && fled.talk === null, `Esc did not end the talk (${JSON.stringify({ visiting: fled.visiting, enabled: fled.enabled })})`);
    want(fled.name === undefined && fled.folk === undefined && fled.deeds === 0, 'a talk left before the name kept something');
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'within' && h.settled && !h.shown && window.__game.village.doors.flaxwife.pivot.rotation.y === 0; }), 'she did not go back in and shut her door');

    // 4) out on her bench (set there at once): seated, sewing, her door ajar, and solid
    await stand(9);
    await page.evaluate(() => window.__game.flaxwife.pin('out', { atOnce: true }));
    await wait(700);
    const sat = await see();
    await wait(900);
    const sewing = await see();
    console.log('on her bench:', JSON.stringify({ where: sat.where, seat: sat.seat, leaf: +sat.leaf.toFixed(2), solid: sat.solid, stitch: [+sat.stitch.toFixed(2), +sewing.stitch.toFixed(2)] }));
    want(sat.where === 'bench' && sat.shown && sat.seat > 0.98 && sat.leaf > 0.3 && sat.leaf < 1 && sat.solid, `pinned out, she is not seated at her bench with her door ajar (${JSON.stringify({ where: sat.where, seat: sat.seat, leaf: sat.leaf, solid: sat.solid })})`);
    want(sat.stitch !== sewing.stitch, 'her needle does not move');
    // seated, her feet are on the ground (her hips swing back about her knees: sitting never moves her feet)
    const soles = await page.evaluate(() => {
      const g = window.__game;
      return g.flaxwife.rig.feet.map((foot) => {
        foot.updateWorldMatrix(true, false);
        const at = g.camera.position.clone().setFromMatrixPosition(foot.matrixWorld);
        return +(at.y - 0.0275 - g.player.groundAt(at.x, at.z)).toFixed(3); // (the shoe's sole is 0.0275 under its middle)
      });
    });
    want(soles.every((off) => Math.abs(off) < 0.03), `seated, her soles are ${soles.join(' and ')} off the ground`);
    const shoved = await page.evaluate(() => {
      const g = window.__game;
      const P = g.flaxwife.places;
      g.player.respawn(P.SEAT.x + Math.sin(P.door.facing) * 0.55, P.SEAT.z + Math.cos(P.door.facing) * 0.55);
      for (let i = 0; i < 6; i++) g.player.update(1 / 60, 0, g.colliders);
      const h = g.flaxwife.state();
      const far = Math.hypot(g.player.pos.x - h.x, g.player.pos.z - h.z);
      g.player.respawn(P.SEAT.x + Math.sin(P.door.facing) * 9, P.SEAT.z + Math.cos(P.door.facing) * 9); // (off again before the world takes a step: so near, she would speak to him)
      return far;
    });
    want(shoved > 0.45, `a man set on her knees is left ${shoved.toFixed(2)} from her`); // (from where her knees are: her hips, and what stops him, are behind them)
    await stand(7, 1.5);
    await page.evaluate(() => window.__game.orbitCam.setView(window.__game.flaxwife.places.door.facing + 0.35, 0.2, 4.5));
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-neighbour-bench.png' });

    // 5) a stranger comes near: she calls to him, and his keys are still his
    const calls = () => until(() => window.__game.folk.talkShown()?.call === true, null, 6000);
    const farOff = await see();
    const purse = farOff.purse;
    want(farOff.talk === null && farOff.prompt === '', `at nine paces she has already spoken (${JSON.stringify(farOff.talk)})`);
    await stand(4);
    want(await calls(), 'she did not call to a stranger at four paces');
    await wait(600);
    const called = await see();
    console.log('her call:', JSON.stringify({ talk: called.talk, enabled: called.enabled, visiting: called.visiting, prompt: called.prompt }));
    want(called.talk?.who === 'A neighbor' && called.talk.text.startsWith('Well now') && called.enabled && !called.visiting, 'her call took his keys, or said the wrong thing');
    want(called.box.shown && called.box.form === 'call' && called.box.who === 'A neighbor' && called.box.called && !called.box.replies.length, `her call is not on the screen as a call (${JSON.stringify(called.box)})`);
    want(called.prompt.includes('answer her'), `while her call stands the prompt reads "${called.prompt}"`);
    await page.screenshot({ path: 'scripts/smoke-neighbour-call.png' });
    // a panel opened over it takes her call back (it is counted by the world's clock, which a panel stops)…
    await page.keyboard.press('KeyM');
    await wait(500);
    const covered = await see();
    want(covered.panel === 'map' && covered.talk === null && covered.callLeft === 0 && !covered.box.shown, `her call was left standing over the map (${JSON.stringify({ panel: covered.panel, talk: covered.talk })})`);
    await page.keyboard.press('Escape');
    await wait(1500);
    // …and she does not call again while he stands about
    want((await see()).talk === null, 'she called a second time to a man who had not gone off');
    // he goes off and comes by again: she calls again — and a call he only stands and hears out lapses of itself
    await stand(9);
    want(await until(() => !window.__game.folk.hailed(), null, 4000), 'gone off, he is still counted as spoken to');
    await stand(4);
    want(await calls(), 'coming by a second time, he was not called to again');
    const stoodOut = await until(() => window.__game.folk.talkShown() === null, null, 30000); // (nine seconds of the world's time: longer by the wall on a slow machine)
    const lapsed = await see();
    want(stoodOut && lapsed.callLeft === 0 && !lapsed.box.shown && !lapsed.box.called && !lapsed.prompt.includes('answer her'), `a call heard out was left standing (${JSON.stringify({ talk: lapsed.talk, callLeft: lapsed.callLeft, box: lapsed.box, prompt: lapsed.prompt })})`);
    // walked off with her call standing, it lapses at once
    await stand(9);
    await until(() => !window.__game.folk.hailed(), null, 4000);
    await stand(4);
    want(await calls(), 'coming by a third time, he was not called to');
    await stand(9);
    want(await until(() => window.__game.folk.talkShown() === null, null, 4000), 'her call did not lapse when he walked off');
    // He comes back and walks right up to her: the talk begins of itself, no key pressed — the owner's own
    // sentence ("her introduction is based on if the player approaches her").
    await until(() => !window.__game.folk.hailed(), null, 4000);
    await stand(4);
    want(await calls(), 'coming by a fourth time, he was not called to');
    await stand(2, 0.2);
    const walkedUp = await line('new neighbor');
    const begun = await see();
    want(walkedUp && begun.visiting && !begun.enabled && begun.box.form === 'ready', `walking up to her did not begin the talk (${JSON.stringify({ line: walkedUp?.text, visiting: begun.visiting })})`);
    // he turns away before he has named himself: nothing kept — and while he stays about she neither calls nor draws him in again
    await page.keyboard.press('Escape');
    await wait(2400);
    const turned = await see();
    want(!turned.visiting && turned.enabled && turned.talk === null && turned.name === undefined && turned.folk === undefined, `after he left her introduction she spoke again of herself, or something was kept (${JSON.stringify({ visiting: turned.visiting, talk: turned.talk, name: turned.name })})`);
    // …but E at her is offered, and begins the same talk
    await stand(2, 0.2);
    want(await until(() => document.getElementById('interact-prompt').textContent.includes('greet your neighbor'), null, 4000), `no way to greet her (${(await see()).prompt})`);
    const zoomWas = (await see()).zoom;
    await page.keyboard.press('KeyE');
    const hello = await line('new neighbor');
    const talking = await see();
    console.log('the talk:', JSON.stringify({ talk: hello, far: +talking.far.toFixed(2), zoom: talking.zoom, enabled: talking.enabled }));
    want(hello && hello.who === 'A neighbor' && hello.text.startsWith('Well now') && hello.replies?.length === 1 && hello.replies[0].includes('afar'), `the introduction's first line: ${JSON.stringify(hello)}`);
    want(talking.visiting && !talking.enabled && talking.engaged, 'the talk did not take the keys, or she does not attend');
    want(talking.far > 1.1 && talking.far < 2.5, `he stands ${talking.far.toFixed(2)} from her to talk`);
    want(talking.zoom < zoomWas, 'the eye did not draw in for the talk');
    await wait(900);
    await page.screenshot({ path: 'scripts/smoke-neighbour-talk.png' });

    // 6) his answer, her name, and his own: an empty name refused, a name given kept
    await page.keyboard.press('KeyE');
    const asks = await line('what is yours');
    want(asks && asks.who === HER && asks.asking && asks.text.includes(HER), `she did not give her name and ask his (${JSON.stringify(asks)})`);
    await page.waitForSelector('[data-talk-input]', { timeout: 4000 }).catch(() => {});
    await wait(450); // the quill is put in his hand a moment late
    await page.keyboard.press('Enter');
    await wait(300);
    const blank = await see();
    const hint = await page.evaluate(() => document.querySelector('[data-talk-hint]').textContent);
    want(blank.talk?.asking && blank.name === undefined && /name/i.test(hint), `an empty name was taken, or refused without a word ("${hint}")`);
    await page.screenshot({ path: 'scripts/smoke-neighbour-name.png' });
    await page.type('[data-talk-input]', 'wat');
    await page.keyboard.press('Enter');
    const glad = await line('Good to meet you');
    const met = await see();
    console.log('met:', JSON.stringify({ name: met.name, folk: met.folk, deed: met.deed, hud: met.hud, talk: glad?.text }));
    want(met.name === 'Wat', `his name was kept as ${JSON.stringify(met.name)}`);
    want(met.folk?.flaxwife?.met === dstr(0), `she is not met today (${JSON.stringify(met.folk)})`);
    want(met.deed?.type === 'meeting' && met.deed.questText.includes(HER) && met.deed.statTrained === null, `the meeting is not in the deed list (${JSON.stringify(met.deed)})`);
    want(glad && glad.text.includes('Wat') && glad.replies?.length === 1, `she does not use his name (${JSON.stringify(glad)})`);
    want(met.hud === 'Wat', `the HUD names him "${met.hud}"`);
    want(met.purse === purse && met.stamina <= farOff.stamina, `the meeting paid something: ${purse} → ${met.purse} (stamina ${farOff.stamina} → ${met.stamina})`);

    // 7) his goodbye — said with E, which must not begin another talk in the same press
    await page.keyboard.press('KeyE');
    await until(() => !window.__game.folk.visiting() && window.__game.player.isEnabled(), null, 6000); // (the keys come back a beat after the box shuts)
    const parted = await see();
    want(!parted.visiting && parted.enabled, 'the keys did not come back after the goodbye');
    want(parted.talk === null || parted.talk.call, `the E that said goodbye began another talk (${JSON.stringify(parted.talk)})`);
    await wait(1900);
    const after = await see();
    console.log('after:', JSON.stringify({ talk: after.talk, toasts: after.toasts, prompt: after.prompt, zoom: after.zoom }));
    want(after.talk === null || after.talk.call, 'a talk began by itself after the goodbye');
    want(after.toasts.some((t) => t.includes('known in') && t.includes('Wat')) && after.toasts.some((t) => t.includes('friend') && t.includes(HER)), `the meeting was not told (${JSON.stringify(after.toasts)})`);
    want(after.zoom === zoomWas, `the eye was not put back (${after.zoom} for ${zoomWas})`);
    want(await page.evaluate(() => window.__game.flaxwife.state().sewing), 'she did not take up her needle again');

    // 8) a friend's visit: her greeting by name, what she is making, a word of advice, goodbye
    want(await until((n) => document.getElementById('interact-prompt').textContent.includes(`talk with ${n}`), HER, 15000), `a friend's prompt reads "${(await see()).prompt}"`);
    await page.keyboard.press('KeyE');
    const greeting = await line('Wat');
    want(greeting && greeting.who === HER && greeting.replies?.length === 4, `a friend's greeting: ${JSON.stringify(greeting)}`);
    await page.screenshot({ path: 'scripts/smoke-neighbour-visit.png' });
    await page.keyboard.press('Digit2');
    const advice = await line('');
    want(advice && advice.text !== greeting?.text && advice.replies?.length === 3, `her advice: ${JSON.stringify(advice)}`);
    await page.keyboard.press('Digit1');
    let making = await line('');
    const told = [making?.text];
    for (let i = 0; i < 6 && making && !making.replies; i++) {
      await page.keyboard.press('KeyE');
      await wait(250);
      making = await line('');
      told.push(making?.text);
    }
    want(/hem/i.test(told[0] ?? '') && told.some((t) => /flax/i.test(t ?? '')) && told.some((t) => /madder|woad/i.test(t ?? '')) && making?.replies?.length === 2, `what she is making: ${JSON.stringify({ told, last: making })}`);
    // her story: a widow, keeping the garth by free bench
    await page.keyboard.press('Digit1');
    let story = await line('');
    const heard = [story?.text];
    for (let i = 0; i < 12 && story && !story.replies; i++) {
      await page.keyboard.press('KeyE');
      await wait(250);
      story = await line('');
      heard.push(story?.text);
    }
    want(/husband/i.test(heard[0] ?? '') && heard.some((t) => /free bench/i.test(t ?? '')) && heard.some((t) => /heriot/i.test(t ?? '')) && story?.replies?.length === 1, `her story: ${JSON.stringify({ heard, last: story })}`);
    await page.keyboard.press('Enter');
    await wait(800);
    const left = await see();
    want(!left.visiting && left.enabled && (left.talk === null || left.talk.call), 'the visit did not end at his goodbye');
    want(left.deeds === met.deeds, 'a visit wrote a deed');

    // 9) she goes in, and comes out, in plain sight — and stops on her way for a man who comes up to her
    await stand(10);
    await page.evaluate(() => window.__game.flaxwife.pin('in'));
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.shown && h.seat < 0.5 && !h.settled; }, null, 6000), 'told to go in, she did not get up');
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'within' && h.settled && !h.shown && window.__game.village.doors.flaxwife.pivot.rotation.y === 0 && !h.solid; }, null, 15000), 'she did not walk in and shut her door');
    await page.evaluate(() => window.__game.flaxwife.pin('out'));
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.shown && !h.settled && Math.abs(window.__game.village.doors.flaxwife.pivot.rotation.y) > 1.3; }, null, 6000), 'told to come out, her door did not open on her');
    await page.evaluate(() => window.__game.flaxwife.pin(null)); // …left to herself for the rest of the walk, she will stop for him
    want(await until(() => { const h = window.__game.flaxwife.state(); const P = window.__game.flaxwife.places; return Math.hypot(h.x - P.DOORSTEP.x, h.z - P.DOORSTEP.z) < 0.25 || h.settled; }, null, 8000), 'she did not come out of her door');
    await page.evaluate(() => {
      const g = window.__game;
      const h = g.flaxwife.state();
      const f = g.flaxwife.places.door.facing;
      g.player.respawn(h.x + Math.sin(f) * 2.2, h.z + Math.cos(f) * 2.2);
    });
    const stopped = await until(() => window.__game.flaxwife.state().held, null, 4000);
    const onHerWay = await see();
    console.log('on her way:', JSON.stringify({ held: onHerWay.held, stance: onHerWay.stance, spot: onHerWay.spot, prompt: onHerWay.prompt }));
    want(stopped && onHerWay.stance === 'afoot' && onHerWay.spot === 'talk', 'she walked on past a man who came up to her');
    await page.screenshot({ path: 'scripts/smoke-neighbour-afoot.png' });
    await stand(10);
    await page.evaluate(() => window.__game.flaxwife.pin('out'));
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'bench' && h.settled && h.seat > 0.98 && h.sewing; }, null, 15000), 'she did not reach her bench and sit to her work');

    // 10) the Tome: his name at its head, his to rewrite; his friend named
    await page.evaluate(() => window.__game.openPanel('tome'));
    await wait(400);
    const tome = await page.evaluate(() => ({ name: document.querySelector('#tome-body [data-hero-name]')?.textContent, text: document.getElementById('tome-body').textContent }));
    want(tome.name === 'Wat' && tome.text.includes('Friends') && tome.text.includes(HER), `the Tome reads ${JSON.stringify(tome.name)} (friends: ${tome.text.includes('Friends')})`);
    // a name with markup in it is only ever text, in the Tome and over his rank
    await page.click('#tome-body [data-name-edit]');
    await page.waitForSelector('#tome-body [data-name-input]', { timeout: 3000 }).catch(() => {});
    await page.evaluate(() => (document.querySelector('#tome-body [data-name-input]').value = ''));
    await page.type('#tome-body [data-name-input]', '<b>wat</b>&amp;');
    await page.keyboard.press('Enter');
    await wait(300);
    const marked = await page.evaluate(() => ({
      tome: document.querySelector('#tome-body [data-hero-name]')?.textContent, tomeKids: document.querySelector('#tome-body [data-hero-name]')?.children.length,
      hud: document.getElementById('hud-name').textContent, hudKids: document.getElementById('hud-name').children.length, saved: window.__game.getState().name,
    }));
    want(marked.saved === '<b>wat</b>&amp;' && marked.tome === marked.saved && marked.hud === marked.saved && marked.tomeKids === 0 && marked.hudKids === 0, `a name with markup in it was not kept as plain text (${JSON.stringify(marked)})`);
    await page.click('#tome-body [data-name-edit]');
    await page.waitForSelector('#tome-body [data-name-input]', { timeout: 3000 }).catch(() => {});
    await page.evaluate(() => (document.querySelector('#tome-body [data-name-input]').value = ''));
    await page.type('#tome-body [data-name-input]', 'walter of the green');
    await page.keyboard.press('Enter');
    await wait(300);
    const renamed = await see();
    want(renamed.name === 'Walter of the green' && renamed.hud === renamed.name, `renamed in the Tome, he is ${JSON.stringify(renamed.name)} (HUD "${renamed.hud}")`);
    want(await page.evaluate(() => window.__game.openPanelId()) === 'tome', 'Enter in the name box shut the Tome');
    await page.keyboard.press('Escape');
    await wait(300);

    // 11) another sitting: she knows him — no call, a knock by her name, and a greeting, not an introduction
    // (a reload's first frames are slow in the software renderer — the village and its shaders built afresh
    // — so nothing here is timed until the game is up and she is settled within; then the waits are generous)
    await page.reload({ waitUntil: WAIT });
    await until(() => !!window.__game, null, 30000);
    await wait(2500);
    await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'within' && h.settled; }, null, 15000);
    const again = await see();
    want(again.name === 'Walter of the green' && again.folk?.flaxwife?.met && again.hud === again.name && again.where === 'within', `a reload forgot him or her (${JSON.stringify({ name: again.name, folk: again.folk, where: again.where })})`);
    await stand(0.9, 0, true);
    const knockOffered = await until((n) => document.getElementById('interact-prompt').textContent.includes(`knock at ${n}`), HER, 15000);
    want(knockOffered, `a friend's door offers "${(await see()).prompt}"`);
    if (knockOffered) await page.keyboard.press('KeyE');
    const welcome = await line('Walter', 20000);
    want(welcome && welcome.who === HER && welcome.replies?.length === 4, `at her door a friend is met with ${JSON.stringify(welcome)}`);
    await page.keyboard.press('Digit4');
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'within' && h.settled && !h.shown && h.leaf === 0; }, null, 9000), 'after a friend left her door she did not shut it');
    want((await see()).enabled, 'the keys did not come back at her door');

    // 12) left to the clock: to a stranger she is out at midday, and abed at night
    for (const [hour, where] of [[13, 'bench'], [23, 'within']]) {
      await page.evaluate(() => localStorage.clear());
      await page.goto(`http://localhost:${PORT}/?smoke=neighbour&hour=${hour}&village=in&weaver=in&chandler=in&intro=0`, { waitUntil: WAIT, timeout: 40000 });
      await wait(2200);
      const byClock = await see();
      want(byClock.where === where && byClock.shown === (where === 'bench'), `at ${hour} o'clock a stranger finds her ${byClock.where}`);
    }

    // 13) the Proving Ground: its commands move her, forget her, and name him
    await page.goto(`http://localhost:${PORT}/?smoke=neighbour&test=1${DAY}`, { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && document.getElementById('proving-console'));
    await wait(1500);
    const TRUE = await page.evaluate(() => localStorage.getItem('crownbound_save'));
    const cmd = async (text) => {
      if (await page.evaluate(() => document.getElementById('proving-console').classList.contains('hidden'))) {
        await page.keyboard.press('/');
        await wait(250);
      }
      return page.evaluate((text) => {
        const input = document.querySelector('#proving-console input');
        input.value = text;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const last = document.querySelector('#proving-console .pc-log').lastElementChild;
        return { text: last.textContent, bad: last.className === 'pc-bad' };
      }, text);
    };
    const named = await cmd('name edric the bold');
    want(!named.bad && (await see()).name === 'Edric the bold', `"name" answered ${JSON.stringify(named)}`);
    want((await cmd('neighbor forget')).bad, '"neighbor forget" forgot a woman never met');
    await cmd('neighbor out');
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'bench' && h.settled; }, null, 30000), '"neighbor out" did not bring her to her bench');
    want(!(await cmd('tp neighbor')).bad && !(await cmd('tp neighbour')).bad, '"tp neighbor" was refused (in one spelling or the other)');
    await cmd('neighbour in'); // (the other spelling is taken too)
    want(await until(() => { const h = window.__game.flaxwife.state(); return h.where === 'within' && h.settled; }, null, 15000), '"neighbour in" did not send her in');
    want((await cmd('neighbor sideways')).bad, 'a word that is no order was taken');
    want(!(await cmd('name none')).bad && (await see()).name === undefined, '"name none" left him a name');
    want((await page.evaluate(() => localStorage.getItem('crownbound_save'))) === TRUE, 'the test world wrote the true save');
    await page.keyboard.press('Escape');
  } else if (scenario === 'miller') {
    // The miller's introduction: said once, the first time he is ever come near.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, ms = 10000, ...args) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, ...args).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`miller: ${what}`);
    };
    const load = async (query) => {
      await page.goto(`http://localhost:${PORT}/?smoke=miller&village=in&weaver=in&chandler=in${query}`, { waitUntil: WAIT, timeout: 40000 });
      await until(() => !!window.__game, 30000);
      await page.evaluate(() => {
        window.__toastLog = [];
        new MutationObserver((ms) => {
          for (const m of ms) for (const n of m.addedNodes) window.__toastLog.push(n.textContent);
        }).observe(document.getElementById('toasts'), { childList: true });
      });
      await wait(1500);
      // the rats are put out of the yard: this is about the miller, and a bite would move the player
      await page.evaluate(() => {
        for (const r of window.__game.rats.list) {
          r.alive = false;
          r.group.visible = false;
        }
      });
    };
    const panel = () => page.evaluate(() => window.__game.openPanelId());
    const toasts = () => page.evaluate(() => (window.__toastLog || []).join(' | '));
    // a toast told since the page loaded (or since the log was last cleared), matching `src`
    const told = (src, ms = 20000) => until((src) => (window.__toastLog || []).some((t) => new RegExp(src).test(t)), ms, src);
    const met = (key = 'crownbound_save') => page.evaluate((k) => JSON.parse(localStorage.getItem(k)).met?.miller === true, key);
    // stood d paces off the miller, wherever his rounds have him
    const standBy = (d) =>
      page.evaluate((d) => {
        const g = window.__game;
        const at = g.miller.at();
        g.player.pos.x = at.x - d * 0.8;
        g.player.pos.z = at.z - d * 0.6;
      }, d);
    const talkUp = () => until(() => window.__game.folk.talkShown()?.who === 'The miller', 20000);
    const keysBack = () => until(() => !window.__game.folk.talking() && !window.__game.folk.visiting() && window.__game.player.isEnabled(), 15000);
    // the talk heard to its end: each line pressed on, the first reply chosen each time (or the second, `alt`)
    const hearHimOut = async (alt = false) => {
      const said = [];
      for (let i = 0; i < 80; i++) {
        const shown = await page.evaluate(() => window.__game.folk.talkShown());
        if (!shown) {
          if (!(await page.evaluate(() => window.__game.folk.talking()))) break;
          await wait(200);
          continue;
        }
        if (!shown.written) {
          await wait(250);
          continue;
        }
        if (said[said.length - 1] !== shown.text) said.push(shown.text);
        await wait(380); // (a fresh line is deaf for 300 ms)
        if (shown.replies?.length > 1) await page.keyboard.press(alt ? '2' : '1');
        else await page.keyboard.press('Enter');
        await until((t) => window.__game.folk.talkShown()?.text !== t, 3000, shown.text);
      }
      return said;
    };

    // 1) ?intro=0, the old first load every other scenario stands on: no introduction, his wave as it was
    await load(DAY);
    await standBy(2.5);
    want(await until(() => window.__game.miller.greetedYet(), 20000), 'with ?intro=0 he never noticed the player');
    want(await told('floury hand'), `with ?intro=0 his wave was not told ("${await toasts()}")`);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'with ?intro=0 he began to talk');
    want(!(await met()), 'with ?intro=0 the save says they have met');

    // 2) a true load: nothing at the spawn, nothing from six paces, the talk on coming near
    await load(NOON);
    want(!(await page.evaluate(() => window.__game.intro.playing())), 'the opening is playing over a save that owes none');
    await wait(1000);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'a talk was begun at the spawn');
    await standBy(6);
    await wait(1500);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'the introduction came from six paces off');
    await standBy(3.6);
    want(await talkUp(), 'coming near him brought no introduction');
    const first = await page.evaluate(() => {
      const g = window.__game;
      const at = g.miller.at();
      return {
        panel: g.openPanelId(),
        keys: g.player.isEnabled(),
        far: Math.hypot(g.player.pos.x - at.x, g.player.pos.z - at.z),
        turned: Math.cos(g.player.facing - Math.atan2(at.x - g.player.pos.x, at.z - g.player.pos.z)),
      };
    });
    console.log('the talk begins:', JSON.stringify(first));
    want(first.panel === null, `a panel opened for his introduction (${first.panel})`);
    want(!first.keys, 'the keys were still the player’s while he talked');
    want(first.far > 1.5 && first.far < 2.6, `he was not stood a guest's distance off (${first.far.toFixed(2)})`);
    want(first.turned > 0.9, `he did not turn to the miller (${first.turned.toFixed(2)})`);
    want(await met(), 'the meeting was not saved as the talk began');
    want(!(await toasts()).includes('floury hand'), 'his passing wave was told over his introduction');
    await wait(1500);
    await page.screenshot({ path: 'scripts/smoke-miller.png' });

    // 3) heard out: the village, every number from config, the honest-coin rule; the keys come back
    const said = (await hearHimOut()).join(' ');
    console.log('he said:', said.slice(0, 220), '…');
    const C = await page.evaluate(() => window.__game.CONFIG);
    want(said.includes(C.realm.village), 'he never named the village');
    want(said.includes(`${C.rewards.ratCoins} coins a tail`), 'he never named the bounty');
    want(said.includes(`${C.farm.wage} coins`) && said.includes(String(C.farm.harvestPay)), 'he never named the wage and the harvest pay');
    want(said.includes('better man'), 'he never said his coin is only coin');
    want(await keysBack(), 'the keys did not come back after the talk');
    want(await told('tally of tails'), `no word after of the tally and the map ("${await toasts()}")`);
    await wait(1500);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'the introduction was said a second time');
    // E beside him is what it was: the day's tally
    await standBy(1.3);
    const tagOffered = await until(() => {
      const p = document.getElementById('interact-prompt');
      return !p.classList.contains('hidden') && p.textContent.includes('miller');
    }, 15000);
    want(tagOffered, `no prompt for the miller ("${await promptOffered()}")`);
    await page.evaluate(() => (window.__toastLog = []));
    if (tagOffered) await page.keyboard.press('e');
    want(await until(() => (window.__toastLog || []).some((t) => !t.includes('tally of tails') && /tail|Rats in my grain|quiet at last/.test(t)), 15000), `E gave no tally ("${await toasts()}")`);
    want((await panel()) === null && !(await page.evaluate(() => window.__game.folk.talking())), 'E beside him opened a panel or a talk');

    // 4) the next load: they have met, so only the wave
    await load(NOON);
    await standBy(2.5);
    want(await told('floury hand'), `met already, yet no wave ("${await toasts()}")`);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'the introduction was said again on the next load');

    // 5) a save from before the introduction (no `met`) is introduced once too — and the
    //    talk waits its turn: under a panel nothing happens till that one is shut
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      delete s.met;
      sessionStorage.setItem('smoke-older', JSON.stringify(s));
    });
    await page.evaluateOnNewDocument(() => {
      const older = sessionStorage.getItem('smoke-older');
      if (older) {
        sessionStorage.removeItem('smoke-older');
        localStorage.setItem('crownbound_save', older);
      }
    });
    await load(NOON);
    want(!(await met()), 'the older save was not put in place');
    await page.evaluate(() => window.__game.openPanel('settings'));
    await standBy(2.5);
    await wait(1500);
    want((await panel()) === 'settings' && !(await page.evaluate(() => window.__game.folk.talking())), `the introduction did not wait for the settings to be shut (${await panel()})`);
    await page.keyboard.press('Escape');
    want(await talkUp(), 'an older save was not introduced once the settings were shut');
    await wait(500);
    await page.keyboard.press('Escape'); // left part-way: the meeting still stands
    want(await keysBack(), 'Esc did not end his talk and hand back the keys');
    want(await met(), 'the older save does not remember the meeting');

    // 6) the test world meets him on its own save, and `reset miller` makes him a stranger again
    await load(`${NOON}&test=1`);
    await standBy(2.5);
    want(await talkUp(), 'the test world brought no introduction');
    want(await met('crownbound_test_save'), 'the test world’s meeting was not saved to the test save');
    await wait(400);
    await page.keyboard.press('Escape');
    await keysBack();
    await standBy(8);
    await wait(600);
    const said6 = await page.evaluate(() => {
      const input = document.querySelector('#proving-console input');
      input.value = 'reset miller';
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      const last = document.querySelector('#proving-console .pc-log').lastElementChild;
      return { text: last.textContent, bad: last.className === 'pc-bad' };
    });
    console.log('reset miller:', JSON.stringify(said6));
    want(!said6.bad && !(await met('crownbound_test_save')), `"reset miller" did not forget the meeting (${said6.text})`);
    await wait(800);
    want(!(await page.evaluate(() => window.__game.folk.talking())), 'forgotten from eight paces off, the talk came at once');
    await standBy(2.5);
    want(await talkUp(), 'after "reset miller" he did not introduce himself again');
    await wait(400);
    await page.keyboard.press('Escape');
  } else if (scenario === 'shed') {
    // The miller's night: abed in his shed behind the granary from his bedtime
    // till he is up (src/scene/millerday.js) — the walk there, the door, the
    // walk back out, and what E at his shed says while he sleeps.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, ms = 10000, arg) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`shed: ${what}`);
    };
    const load = async (query) => {
      await page.goto(`http://localhost:${PORT}/?smoke=shed&flaxwife=in&village=in&weaver=in&chandler=in&intro=0${query}`, { waitUntil: WAIT, timeout: 40000 });
      await until(() => !!window.__game);
      await wait(1500);
      // the rats are put out of the yard, and the player well away from it: nobody keeps the miller company
      await page.evaluate(() => {
        const g = window.__game;
        for (const r of g.rats.list) {
          r.alive = false;
          if (r.group) r.group.visible = false;
        }
        g.player.pos.x = -5;
        g.player.pos.z = 4;
      });
    };
    const night = () =>
      page.evaluate(() => {
        const g = window.__game;
        const S = g.layout.LAYOUT.millerShed;
        const at = g.miller.at();
        // how far inside his shed's walls he stands (in its own frame), + outside
        const dx = at.x - S.x;
        const dz = at.z - S.z;
        const u = Math.abs(dx * Math.cos(S.rotY) - dz * Math.sin(S.rotY)) - S.halfX;
        const v = Math.abs(dx * Math.sin(S.rotY) + dz * Math.cos(S.rotY)) - S.halfZ;
        return { ...g.miller.night.state(), inside: u < 0 && v < 0 };
      });

    // 1) his hours, by the clock alone
    await load('&hour=13');
    const hrs = await page.evaluate(() => {
      const g = window.__game;
      const at = (h, m) => {
        const d = new Date();
        d.setHours(h, m, 0, 0);
        return g.millerAbed(d);
      };
      return [at(5, 59), at(6, 0), at(20, 59), at(21, 0), at(0, 30)];
    });
    console.log('miller abed at 5:59, 6:00, 20:59, 21:00, 0:30:', JSON.stringify(hrs));
    want(JSON.stringify(hrs) === JSON.stringify([true, false, false, true, true]), `his hours are wrong (${JSON.stringify(hrs)})`);

    // 2) by day he is out on his rounds, and his shed stands solid with its door shut
    let st = await night();
    console.log('one in the afternoon:', JSON.stringify(st));
    want(st.where === 'out' && !st.hidden && !st.inside, 'by day he is not out on his rounds');
    want(st.leaf === 0, 'by day his shed door stands open');
    want(await page.evaluate(() => {
      const S = window.__game.layout.LAYOUT.millerShed;
      return window.__game.colliders.some((c) => c.cos !== undefined && Math.abs(c.x - S.x) < 0.01 && Math.abs(c.z - S.z) < 0.01);
    }), 'his shed has no collider');

    // 3) bedtime: he walks to his shed, the door swings open, he goes in, it shuts, and he is gone
    await page.evaluate(() => {
      window.__smokeLeaf = 0;
      const g = window.__game;
      g.miller.night.pin('in');
      const watch = () => {
        window.__smokeLeaf = Math.max(window.__smokeLeaf, g.miller.night.state().leaf);
        if (g.miller.night.state().where !== 'abed') requestAnimationFrame(watch);
      };
      watch();
    });
    want(await until(() => window.__game.miller.night.state().where !== 'out', 10000), 'bedtime came and he did not set off'); // (a slow frame can be seconds long)
    want(await until(() => window.__game.miller.night.state().where === 'abed', 90000), 'he never got to bed');
    st = await night();
    const opened = await page.evaluate(() => window.__smokeLeaf);
    console.log('abed:', JSON.stringify(st), 'door opened to', opened.toFixed(2));
    want(opened > 1.6, `his door never opened to let him in (${opened.toFixed(2)})`);
    want(st.hidden && st.inside && st.leaf === 0, `abed, yet not shut in out of sight (${JSON.stringify(st)})`);

    // 4) E at his shed while he sleeps: the shed is offered, and he is heard, not seen
    await page.evaluate(() => {
      const g = window.__game;
      const S = g.layout.LAYOUT.millerShed;
      // a pace before his door (its own +x)
      g.player.pos.x = S.x + (S.halfX + 0.7) * Math.cos(S.rotY);
      g.player.pos.z = S.z - (S.halfX + 0.7) * Math.sin(S.rotY);
    });
    const tag = await promptOffered();
    console.log('prompt at his shed:', JSON.stringify(tag));
    want(tag.includes('shed'), `no prompt for his shed ("${tag}")`);
    await page.keyboard.press('e');
    want(await until(() => document.getElementById('toasts').textContent.includes('asleep until morning')), 'E at his shed did not find him asleep');
    want(!(await page.evaluate(() => window.__game.miller.greetedYet())), 'he noticed the player through a shut door');

    // 5) morning: the door opens, he comes out, shuts it behind him and goes back to his rounds
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -5;
      g.player.pos.z = 4;
      g.miller.night.pin('out');
    });
    want(await until(() => window.__game.miller.night.state().where === 'out', 60000), 'morning came and he never got up');
    await until(() => window.__game.miller.night.state().leaf === 0, 8000);
    st = await night();
    console.log('up again:', JSON.stringify(st));
    want(!st.hidden && !st.inside && st.leaf === 0, `up, yet not out with his door shut (${JSON.stringify(st)})`);
    // (he works a while at the corner he came back to — 4 to 10 s, as on any round — before walking on)
    const before = await page.evaluate(() => window.__game.miller.at());
    want(await until((b) => { const a = window.__game.miller.at(); return Math.hypot(a.x - b.x, a.z - b.z) > 0.5; }, 20000, before), 'back out, he does not walk his rounds');

    // 6) a load in the night finds him already abed — no walk to bed on every load
    await load('&hour=23');
    st = await night();
    console.log('a load at eleven at night:', JSON.stringify(st));
    want(st.where === 'abed' && st.hidden && st.inside && st.leaf === 0, `a load at night did not find him abed (${JSON.stringify(st)})`);
    // ...and ?miller=out keeps him out at any hour
    await load('&hour=23&miller=out');
    st = await night();
    want(st.where === 'out' && !st.hidden, `?miller=out did not keep him out at night (${JSON.stringify(st)})`);
    await page.screenshot({ path: 'scripts/smoke-shed.png' });
  }

  if (scenario === 'clerk') {
    // The clerk's day: at his counter by day, home in the wayside house by
    // night. His clock is pinned through clerk.setClock (running on from the
    // moment given) and his feet quickened (clerk.hurry) — the walk is ~30s.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`clerk: ${what}`);
    };
    const pin = (h, m) =>
      page.evaluate(({ h, m }) => {
        const d = new Date();
        d.setHours(h, m, 0, 0);
        const t0 = performance.now();
        window.__game.clerk.setClock(() => new Date(d.getTime() + performance.now() - t0));
      }, { h, m });
    const st = () => page.evaluate(() => {
      const g = window.__game;
      const c = g.clerk;
      return { ...c.state(), glow: g.village.glowOf('wayside'), body: [c.collider.x, c.collider.z], toasts: window.__toastLog || [] };
    });
    const until = (fn, arg, ms = 30000) => page.waitForFunction(fn, { timeout: ms, polling: 'raf' }, arg).then(() => true, () => false);
    await page.evaluate(() => {
      window.__toastLog = [];
      new MutationObserver((ms) => {
        for (const m of ms) for (const n of m.addedNodes) window.__toastLog.push(n.textContent);
      }).observe(document.getElementById('toasts'), { childList: true });
    });

    // 0) the pure day
    const day = await page.evaluate(() => {
      const { clerkDay, clerkAbed, CONFIG } = window.__game;
      const K = CONFIG.clerk;
      return { noon: clerkDay(13), early: clerkDay(K.comes - 0.1), late: clerkDay(K.leaves + 0.01), abed: clerkAbed(K.abed + 0.5), up: clerkAbed(K.rises + 0.1), midnight: clerkAbed(0) };
    });
    console.log('his day:', JSON.stringify(day));
    want(day.noon === 'booth' && day.early === 'home' && day.late === 'home', `clerkDay wrong ${JSON.stringify(day)}`);
    want(day.abed && day.midnight && !day.up, `clerkAbed wrong ${JSON.stringify(day)}`);

    // 1) his road: clear of every fixed collider, inside the world, from his counter to inside his door
    const road = await page.evaluate(() => {
      const g = window.__game;
      const pts = g.clerk.road();
      const moving = new Set([g.clerk.collider]);
      const fixed = g.colliders.filter((c) => !moving.has(c) && c.x !== undefined && c.r !== undefined && c.r < 1.3); // circles (the booth's own, and the houses' rects, are entered on purpose at the ends)
      let worst = Infinity;
      let where = null;
      let length = 0;
      // the outdoor stretch only: from a pace out of the booth's side (index 3) to the doorstep (the third from last)
      for (let i = 3; i < pts.length - 3; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.1);
        length += Math.hypot(b.x - a.x, b.z - a.z);
        for (let k = 0; k <= n; k++) {
          const x = a.x + ((b.x - a.x) * k) / n;
          const z = a.z + ((b.z - a.z) * k) / n;
          for (const c of fixed) {
            const d = Math.hypot(x - c.x, z - c.z) - c.r;
            if (d < worst) { worst = d; where = { x: +x.toFixed(2), z: +z.toFixed(2), c: [c.x, c.z, c.r] }; }
          }
        }
      }
      return JSON.stringify({ n: pts.length, worst, where, length });
    }).then(JSON.parse);
    console.log('his road:', JSON.stringify(road));
    want(road.n >= 8 && road.length > 15, `no real road home (${road.n} points, ${road.length.toFixed(1)} long)`);
    want(road.worst > 0.25, `his road passes ${road.worst.toFixed(2)} from a collider at ${JSON.stringify(road.where)}`);

    // 2) one in the afternoon: at his counter, his door ajar, his windows as built
    let s = await st();
    console.log('13:00:', JSON.stringify(s));
    want(s.where === 'booth' && s.shown && !s.walking, `not at his counter at 13:00 ${JSON.stringify(s)}`);
    const atBooth = { x: s.x, z: s.z };
    want(s.glow === 1, 'his windows dimmed by day');

    // 3) dusk: the ledger open, he waits; shut, he goes
    await page.evaluate(() => window.__game.openPanel('treasury'));
    await pin(18, 30);
    await wait(1500);
    s = await st();
    want(s.where === 'booth' && !s.walking && s.holding, `he left with the ledger open ${JSON.stringify(s)}`);
    // the player beside the booth to see him go (and hear of it)
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = g.clerk.places.GATE[2].x + 2.2;
      g.player.pos.z = g.clerk.places.GATE[2].z - 1.5;
    });
    await page.keyboard.press('Escape');
    await until(() => window.__game.clerk.walking());
    s = await st();
    console.log('setting off:', JSON.stringify(s));
    want(s.walking && s.where === 'home', `he did not set off home at dusk ${JSON.stringify(s)}`);
    await page.evaluate(() => window.__game.clerk.hurry(6));
    // out of the booth and on his road: solid, moving, away from the counter
    await until(() => { const c = window.__game.clerk; return Math.hypot(c.collider.x - c.state().x, c.collider.z - c.state().z) < 0.01; }, null, 15000);
    s = await st();
    console.log('on his road:', JSON.stringify(s));
    want(Math.hypot(s.x - atBooth.x, s.z - atBooth.z) > 2, `he never left the booth ${JSON.stringify(s)}`);
    want(Math.hypot(s.body[0] - s.x, s.body[1] - s.z) < 0.01, 'his collider does not follow him on his road');
    // a look at him on his road: the player stood off to his side (not in his way), the eye beyond, over his shoulder
    await page.evaluate(() => {
      const g = window.__game;
      const c = g.clerk.state();
      g.clerk.hurry(0.0001);
      const fx = Math.sin(c.facing);
      const fz = Math.cos(c.facing);
      g.player.pos.x = c.x + fz * 3.2 + fx * 2.2;
      g.player.pos.z = c.z - fx * 3.2 + fz * 2.2;
      g.orbitCam.setView(Math.atan2(g.player.pos.x - c.x, g.player.pos.z - c.z), 0.5, 3);
    });
    await wait(1500);
    await page.screenshot({ path: 'scripts/smoke-clerk-road.png' });
    await page.evaluate(() => window.__game.clerk.hurry(6));
    // his door opens for him, and shuts behind him
    const passes = s.passes;
    const opened = await until((n) => window.__game.clerk.state().passes > n, passes, 40000);
    want(opened, 'his door never opened for him');
    const home = await until(() => { const c = window.__game.clerk.state(); return c.where === 'home' && !c.walking; }, null, 30000);
    s = await st();
    console.log('home:', JSON.stringify(s));
    want(home && !s.shown && s.leaf < 0.05, `not in at his door, it shut ${JSON.stringify(s)}`);
    want(s.body[0] > 1000, 'his collider left standing when he went in');
    want(!s.abed && s.glow === 1, `abed already at half past six ${JSON.stringify(s)}`);

    // 4) late: abed, his windows dark — and told to a player by his house
    await page.evaluate(() => {
      const g = window.__game;
      const d = g.clerk.places.DOORSTEP;
      g.player.pos.x = d.x + 3;
      g.player.pos.z = d.z + 3;
    });
    await pin(await page.evaluate(() => Math.floor(window.__game.CONFIG.clerk.abed)), 30);
    const abed = await until(() => window.__game.clerk.abed(), null, 10000);
    s = await st();
    console.log('abed:', JSON.stringify(s));
    want(abed && s.glow === 1, `abed, yet his windows are dark while his wife sits up ${JSON.stringify(s)}`);
    want(s.toasts.some((t) => t.includes('The clerk has gone to bed')), `no word of him going to bed (${JSON.stringify(s.toasts)})`);
    // his wife goes to her bed later (CONFIG.folk.clerkwife.sleeps): then the house goes dark, and that is told
    await page.evaluate(() => {
      const g = window.__game;
      g.clerkwife.setClock(() => { const d = new Date(); d.setHours(g.CONFIG.folk.clerkwife.sleeps, 30, 0, 0); return d; });
    });
    want(await until(() => window.__game.village.glowOf('wayside') < 0.2, null, 8000), 'his wife asleep too, yet the house still shows a light');
    s = await st();
    want(s.toasts.some((t) => t.includes('last light')), `no word of the house going dark (${JSON.stringify(s.toasts)})`);
    want(s.toasts.some((t) => t.includes('home for the night')), `no word of him leaving (${JSON.stringify(s.toasts)})`);
    await page.evaluate(() => { const g = window.__game; g.sky.setClock((() => { const d = new Date(); d.setHours(22, 0, 0, 0); return d; })()); });
    await wait(1500);
    await page.evaluate(() => {
      // before his door, the eye behind the player looking at it: his windows dark, the neighbours' lit
      const g = window.__game;
      const d = g.clerk.places.door;
      g.player.pos.x = d.x + Math.sin(d.facing) * 5.5 + Math.cos(d.facing) * 1.2;
      g.player.pos.z = d.z + Math.cos(d.facing) * 5.5 - Math.sin(d.facing) * 1.2;
      g.orbitCam.setView(d.facing, 0.3, 5.5);
    });
    await wait(800);
    await page.screenshot({ path: 'scripts/smoke-clerk-night.png' });

    // 5) morning: up, out of his door, down to his counter
    await pin(6, 45);
    await until(() => !window.__game.clerk.abed(), null, 10000);
    s = await st();
    want(!s.abed && s.glow === 1 && s.where === 'home' && !s.shown, `not up and indoors at a quarter to seven ${JSON.stringify(s)}`);
    await pin(7, 0);
    const out = await until(() => window.__game.clerk.state().shown, null, 10000);
    want(out, 'he never came out in the morning');
    const back = await until(() => { const c = window.__game.clerk.state(); return c.where === 'booth' && !c.walking; }, null, 60000);
    s = await st();
    console.log('back at work:', JSON.stringify(s));
    want(back && Math.hypot(s.x - atBooth.x, s.z - atBooth.z) < 0.05, `not back at his counter ${JSON.stringify(s)}`);
    want(s.leaf > 0.3 && s.leaf < 1, `his door not left ajar behind him (${s.leaf.toFixed(2)})`);

    // 6) a load at night finds him home and abed, with no word said of it
    await page.goto(`http://localhost:${PORT}/?smoke=clerk&hour=23&flaxwife=in&village=in&weaver=in&chandler=in&intro=0`, { waitUntil: WAIT });
    await wait(2500);
    s = await st();
    console.log('loaded at 23:00:', JSON.stringify(s));
    want(s.where === 'home' && !s.shown && s.abed && s.glow < 0.2 && !s.walking, `a night load did not find him abed ${JSON.stringify(s)}`);
    want(!(await page.evaluate(() => document.getElementById('toasts').textContent)).includes('clerk'), 'a word of the clerk on a night load');
    // …and the Treasury still opens at his counter, he gone
    await page.evaluate(() => {
      const g = window.__game;
      const t = g.layout.LAYOUT.exchequer;
      g.player.pos.x = t.x + 2.0 * Math.cos(t.rotY);
      g.player.pos.z = t.z - 2.0 * Math.sin(t.rotY);
    });
    await wait(900);
    await page.keyboard.press('KeyE');
    await wait(900);
    want((await page.evaluate(() => window.__game.openPanelId())) === 'treasury', 'the Treasury would not open at night');
    await page.keyboard.press('Escape');
  }

  if (scenario === 'clerkwife') {
    // The clerk's wife, Agnes: her day by the clock; on her bench shelling
    // peas; a stranger nodded to (not called); E begins the introduction, which
    // never asks his name — he tells it her (only Mabel asks); then her tally — what he tells her lands in
    // the Treasury's day book, and pays nothing; a friend's visit counts what
    // is cut today; a knock brings her to the door the clerk shares; the test
    // world's `wife` commands, the true save untouched.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 12000) => page.waitForFunction(fn, { timeout: ms, polling: 100 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`clerkwife: ${what}`);
    };
    const see = () =>
      page.evaluate(() => {
        const g = window.__game;
        const h = g.clerkwife.state();
        const tag = document.getElementById('interact-prompt');
        const s = g.getState();
        return {
          where: h.where, settled: h.settled, shown: h.shown, seat: h.seat, solid: h.solid, engaged: h.engaged, shelling: h.sewing, y: h.y, x: h.x, z: h.z,
          leaf: h.leaf, drawn: Math.abs(g.village.doors.wayside.pivot.rotation.y / g.village.doors.wayside.swing), clerkLeaf: g.clerk.state().leaf,
          spot: g.clerkwife.spot.kind, visiting: g.folk.visiting(), talk: g.folk.talkShown(),
          enabled: g.player.isEnabled(), prompt: tag.classList.contains('hidden') ? '' : tag.textContent, panel: g.openPanelId(),
          name: s.name, folk: s.folk, deed: s.history.at(-1) ?? null, log: s.treasury.log, current: s.treasury.current,
          purse: JSON.stringify([s.coins, s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp])]),
          toasts: window.__toastLog || [], far: Math.hypot(g.player.pos.x - h.x, g.player.pos.z - h.z),
        };
      });
    const watchToasts = () =>
      page.evaluate(() => {
        window.__toastLog = [];
        new MutationObserver((ms) => {
          for (const m of ms) for (const n of m.addedNodes) window.__toastLog.push(n.textContent);
        }).observe(document.getElementById('toasts'), { childList: true });
      });
    // stand him `out` paces straight before her bench (or her door), `aside` along her wall
    const stand = (out, aside = 0, door = false) =>
      page.evaluate(
        (out, aside, door) => {
          const g = window.__game;
          const P = g.clerkwife.places;
          const f = P.door.facing;
          const from = door ? P.door : P.SEAT;
          g.player.respawn(from.x + Math.sin(f) * out + Math.cos(f) * aside, from.z + Math.cos(f) * out - Math.sin(f) * aside);
          g.player.faceToward(from.x, from.z);
          g.orbitCam.setView(f, 0.24, 6);
        },
        out, aside, door
      );
    const line = async (has = '', ms = 9000) => {
      const ok = await until((w) => {
        const t = window.__game.folk.talkShown();
        return !!t && !t.call && t.written && t.text.includes(w);
      }, has, ms);
      await wait(420);
      return ok ? (await see()).talk : null;
    };
    const answer = async (text) => {
      await page.waitForSelector('[data-talk-input]', { timeout: 4000 }).catch(() => {});
      await wait(450); // the quill is put in his hand a moment late
      if (text) await page.type('[data-talk-input]', text);
      await page.keyboard.press('Enter');
    };
    const HER = await page.evaluate(() => window.__game.CONFIG.folk.clerkwife.name);
    const HUSBAND = await page.evaluate(() => window.__game.CONFIG.folk.clerkwife.husband);

    // 1) her day by the clock
    const day = await page.evaluate(() => {
      const { clerkwifeOut, flaxwifeOut } = window.__game.folk;
      const at = (h, m = 0, stranger = false, d = 10) => clerkwifeOut(new Date(2026, 5, d, h, m), stranger);
      let same = 0;
      let outs = 0;
      let n = 0;
      for (let d = 1; d <= 20; d++) {
        for (let h = 7; h < 17; h += 0.5) {
          const t = new Date(2026, 5, d, Math.floor(h), (h % 1) * 60);
          const a = clerkwifeOut(t);
          if (a === flaxwifeOut(t)) same++;
          if (a) outs++;
          n++;
        }
      }
      return { dawn: at(5), night: at(21), dinner: at(12, 15), strangerNoon: at(13, 0, true), strangerNight: at(21, 0, true), share: outs / n, same: same / n };
    });
    console.log('her day:', JSON.stringify(day));
    want(!day.dawn && !day.night && !day.dinner && !day.strangerNight, `she is out when she should be within ${JSON.stringify(day)}`);
    want(day.strangerNoon, 'a stranger does not find her out at noon');
    want(day.share > 0.4 && day.share < 0.85, `out ${(day.share * 100).toFixed(0)}% of a friend's day`);
    want(day.same < 0.85, `her slots follow Mabel's (${(day.same * 100).toFixed(0)}% alike)`);

    // 2) kept within by the suite's own address (as every other scenario has her); then out on her bench
    let s = await see();
    want(s.where === 'within' && !s.shown && !s.solid, `?clerkwife=in did not keep her within ${JSON.stringify({ where: s.where, shown: s.shown })}`);
    await page.goto(`http://localhost:${PORT}/?smoke=clerkwife&hour=13&flaxwife=in&clerkwife=out&village=in&weaver=in&chandler=in&intro=0`, { waitUntil: WAIT, timeout: 40000 });
    await until(() => !!window.__game, null, 30000);
    await wait(2500);
    await until(() => { const h = window.__game.clerkwife.state(); return h.where === 'bench' && h.settled; }, null, 15000);
    await watchToasts();
    s = await see();
    console.log('on her bench:', JSON.stringify({ where: s.where, seat: s.seat, shelling: s.shelling, solid: s.solid, leaf: s.leaf, drawn: s.drawn, clerk: s.clerkLeaf }));
    want(s.where === 'bench' && s.shown && s.seat > 0.95 && s.shelling && s.solid, `she is not seated at her peas ${JSON.stringify(s)}`);
    want(s.drawn >= s.leaf - 0.01 && s.drawn >= s.clerkLeaf - 0.01 && Math.abs(s.drawn - Math.max(s.leaf, s.clerkLeaf)) < 0.02, `the shared door stands at ${s.drawn.toFixed(2)}, not the more open of hers (${s.leaf}) and his (${s.clerkLeaf})`);
    // her pod: in her hand for part of each round
    const pods = await page.evaluate(async () => {
      const rig = window.__game.clerkwife.rig;
      let seen = 0;
      for (let i = 0; i < 40; i++) {
        if (rig.pod.visible) seen++;
        await new Promise((r) => setTimeout(r, 120));
      }
      return { seen, thread: rig.thread.some((t) => t.visible) };
    });
    want(pods.seen > 0 && !pods.thread, `no pod in her hand as she shells, or a thread showing ${JSON.stringify(pods)}`);

    // 3) a stranger who comes near is nodded to, not called; E is offered
    const purse = s.purse;
    await stand(4.5, 0.3); // (far enough off to be nodded to, not near enough for E)
    await wait(1500);
    await stand(2.2, 0.3);
    want(await until(() => document.getElementById('interact-prompt').textContent.includes('greet the clerk'), null, 15000), `no way to greet her (${(await see()).prompt})`);
    s = await see();
    want(s.toasts.some((t) => t.includes('shelling peas')), `no nod for a stranger (${JSON.stringify(s.toasts)})`);
    want(s.enabled && !s.visiting && s.talk === null, 'she called to him, or took his keys, of herself');
    await page.screenshot({ path: 'scripts/smoke-clerkwife-bench.png' });

    // 4) the introduction: her first words, her name and her husband's — and HE tells her his name (as given
    //    to Mabel: set here), she never asks it
    await page.evaluate(() => (window.__game.getState().name = 'Wat'));
    await page.keyboard.press('KeyE');
    const hello = await line('hovel', 20000);
    want(hello && hello.who === 'A woman' && hello.replies?.length === 1, `her first words ${JSON.stringify(hello)}`);
    s = await see();
    want(s.visiting && !s.enabled && s.engaged && s.far > 1.1 && s.far < 2.6, `the talk is not staged (${JSON.stringify({ visiting: s.visiting, far: s.far })})`);
    await wait(900);
    await page.screenshot({ path: 'scripts/smoke-clerkwife-talk.png' });
    await page.keyboard.press('KeyE');
    const names = await line(HUSBAND);
    want(names && names.who === HER && !names.asking && names.replies?.length === 1 && names.replies[0].includes('My name is Wat'), `she did not name herself and her husband, leaving him to tell his name (${JSON.stringify(names)})`);
    await page.keyboard.press('KeyE');
    want(await line('Good to meet you, Wat'), 'she did not take the name he told her');
    want(!(await see()).talk?.asking, 'she asked for his name');
    await page.keyboard.press('KeyE');
    await line('big ledger');
    s = await see();
    want(s.name === 'Wat' && s.folk?.clerkwife?.met && s.deed?.type === 'meeting' && s.deed.questText.includes(HER), `not met and named ${JSON.stringify({ name: s.name, folk: s.folk, deed: s.deed })}`);
    await page.keyboard.press('KeyE');
    want((await line('little one'))?.replies?.length === 1, 'she did not tell of her tally');
    await page.keyboard.press('KeyE');
    await line('Tuesday');
    await page.keyboard.press('KeyE');
    want((await line('evening'))?.replies?.length === 1, 'she did not ask him to come of an evening');
    await page.keyboard.press('KeyE');
    const menu = await line('Anything to tell me');
    console.log('her menu:', JSON.stringify(menu?.replies));
    want(menu && menu.replies?.length === 5 && menu.replies[0].includes('came in') && menu.replies[1].includes('went out') && menu.replies[2].includes('put some aside'), `her menu ${JSON.stringify(menu?.replies)}`);

    // 5) coin went out: an empty sum and a wordless one refused; a sum taken, the note left empty
    await page.keyboard.press('Digit2');
    await line('How much');
    await answer('');
    await wait(300);
    const hint = await page.evaluate(() => document.querySelector('[data-talk-hint]').textContent);
    want(/how much/i.test(hint) && (await see()).log.length === 0, `an empty sum was taken, or refused without a word ("${hint}")`);
    await page.evaluate(() => (document.querySelector('[data-talk-input]').value = ''));
    await answer('lots');
    await wait(300);
    want((await see()).log.length === 0 && (await see()).talk?.asking, 'a sum with no figures in it was taken');
    await page.evaluate(() => (document.querySelector('[data-talk-input]').value = ''));
    await answer('$1,200');
    await line('what for');
    await answer('');
    const cut1 = await line('Cut:');
    s = await see();
    console.log('cut:', JSON.stringify({ line: cut1?.text, log: s.log }));
    want(s.log.length === 1 && s.log[0].kind === 'out' && s.log[0].amount === 1200 && !s.log[0].note, `the notch was not cut as told ${JSON.stringify(s.log)}`);
    want(cut1 && cut1.text.includes('1,200 out'), `she did not read it back (${cut1?.text})`);
    // 6) put some by, and coin came in — each with a word
    await page.keyboard.press('KeyE');
    const again = await line('Anything else');
    want(again && /so far/.test(again.text), `the month's sums were not told (${again?.text})`);
    await page.keyboard.press('Digit3');
    await line('put aside');
    const before = (await see()).current;
    await answer('40');
    await line('what for');
    await answer('the hoard');
    await line('Cut:');
    await page.keyboard.press('KeyE');
    await line('Anything else');
    await page.keyboard.press('Digit1');
    await line('How much');
    await answer('100');
    await line('what for');
    await answer('wages');
    await line('Cut:');
    s = await see();
    want(s.log.length === 3 && s.log[1].kind === 'save' && s.log[1].note === 'the hoard' && s.log[2].kind === 'in' && s.log[2].note === 'wages', `the day book holds ${JSON.stringify(s.log)}`);
    want(s.current === before + 40, `putting by did not grow the savings (${before} → ${s.current})`);
    want(s.purse === purse, `her tally paid something: ${purse} → ${s.purse}`);
    // 7) what her husband does with it, once; then goodbye
    await page.keyboard.press('KeyE');
    await line('Anything else');
    await page.keyboard.press('Digit4');
    await line('day book');
    await page.keyboard.press('KeyE');
    await line('closes it himself');
    await page.keyboard.press('KeyE');
    await line('struck out');
    await page.keyboard.press('KeyE');
    const after = await line('pays nothing');
    want(after && after.replies?.length === 4 && !after.replies.some((r) => r.includes('do with it')), `the question was offered again (${JSON.stringify(after?.replies)})`);
    await page.keyboard.press(`Digit${after?.replies?.length ?? 4}`);
    await wait(2600);
    s = await see();
    want(!s.visiting && s.enabled, 'the keys did not come back after goodbye');
    want(s.toasts.some((t) => t.includes(HER) && t.includes('tally')), `the friendship was not told (${JSON.stringify(s.toasts)})`);
    // the Treasury's own day book shows what she cut
    const sums = await page.evaluate(() => {
      window.__game.openPanel('treasury');
      const t = document.querySelector('[data-sums]')?.textContent ?? '';
      return t;
    });
    await page.keyboard.press('Escape');
    want(sums.includes('100') && sums.includes('1,200') && sums.includes('40'), `the Treasury's sums do not show her notches ("${sums}")`);

    // 8) a friend's visit: she counts today's notches
    await wait(600);
    await stand(2.2, 0.2);
    const tellOffered = await until((n) => document.getElementById('interact-prompt').textContent.includes(`tell ${n}`), HER, 15000);
    want(tellOffered, `a friend's prompt reads "${(await see()).prompt}"`);
    if (tellOffered) await page.keyboard.press('KeyE');
    const greet = await line('notches today', 20000);
    want(greet && greet.text.startsWith('Good') && greet.text.includes('Three notches today already'), `her greeting does not count today's notches (${greet?.text})`);
    await page.keyboard.press('Escape');
    await wait(900);
    want((await see()).log.length === 3, 'leaving a visit cut something');

    // 9) within: a knock brings her to the door, a rushlight after dark is not asked here; Esc, and she goes back in
    await page.evaluate(() => window.__game.clerkwife.pin('in'));
    await stand(9, 0);
    want(await until(() => { const h = window.__game.clerkwife.state(); return h.where === 'within' && h.settled; }, null, 30000), 'told in, she did not go in');
    await stand(1.1, 0, true);
    const knockOffered = await until((n) => document.getElementById('interact-prompt').textContent.includes(`knock at ${n}`), HER, 15000);
    want(knockOffered, `no knock offered at her door (${(await see()).prompt})`);
    if (knockOffered) await page.keyboard.press('KeyE');
    const door = await line('Come for the tally', 20000);
    s = await see();
    want(door && s.where === 'door' && s.shown && s.leaf > 1, `the knock did not bring her to her door (${JSON.stringify({ where: s.where, leaf: s.leaf, talk: door })})`);
    await page.screenshot({ path: 'scripts/smoke-clerkwife-door.png' });
    await page.keyboard.press('Escape');
    want(await until(() => { const h = window.__game.clerkwife.state(); return h.where === 'within' && h.settled && !h.shown; }, null, 20000), 'she did not go back in after the knock');

    // 9b) asleep: from her bedtime till she is up no knock brings her — his raps, and word that the house is asleep
    const sleeps = await page.evaluate(() => {
      const g = window.__game;
      const at = (h, m) => { const d = new Date(); d.setHours(h, m, 0, 0); return g.folk.clerkwifeAsleep(d); };
      const S = g.CONFIG.folk.clerkwife.sleeps;
      return [at(S - 1, 0), at(S, 0), at(2, 0), at(6, 0), at(7, 0)];
    });
    want(JSON.stringify(sleeps) === '[false,true,true,true,false]', `her sleeping hours are wrong (${JSON.stringify(sleeps)})`);
    await page.evaluate(() => {
      const g = window.__game;
      g.clerkwife.setClock(() => { const d = new Date(); d.setHours(23, 0, 0, 0); return d; });
      window.__toastLog = [];
    });
    await stand(9, 0);
    await wait(600);
    await stand(1.1, 0, true);
    want(await until((n) => document.getElementById('interact-prompt').textContent.includes(`knock at ${n}`), HER, 15000), `no knock offered at her door while she sleeps (${(await see()).prompt})`);
    await page.keyboard.press('KeyE');
    want(await until(() => document.getElementById('toasts').textContent.includes('asleep'), null, 15000), 'a knock while she sleeps said nothing');
    await wait(1500);
    s = await see();
    want(s.where === 'within' && s.leaf < 0.05 && !s.shown, `asleep, yet the knock brought her (${JSON.stringify({ where: s.where, leaf: s.leaf })})`);
    want(!(await page.evaluate(() => window.__game.folk.talkShown())), 'a talk began with a woman asleep');
    await page.evaluate(() => window.__game.clerkwife.setClock(() => new Date(new Date().setHours(13, 0, 0, 0))));

    // 10) the Proving Ground: wife out / in / forget, tp wife — and the true save untouched
    await page.goto(`http://localhost:${PORT}/?smoke=clerkwife&test=1${DAY}`, { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && document.getElementById('proving-console'), null, 30000);
    await wait(1500);
    const TRUE = await page.evaluate(() => localStorage.getItem('crownbound_save'));
    const cmd = async (text) => {
      if (await page.evaluate(() => document.getElementById('proving-console').classList.contains('hidden'))) {
        await page.keyboard.press('/');
        await wait(250);
      }
      return page.evaluate((text) => {
        const input = document.querySelector('#proving-console input');
        input.value = text;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const last = document.querySelector('#proving-console .pc-log').lastElementChild;
        return { text: last.textContent, bad: last.className === 'pc-bad' };
      }, text);
    };
    want((await cmd('wife forget')).bad, '"wife forget" forgot a woman never met');
    await cmd('wife out');
    want(await until(() => { const h = window.__game.clerkwife.state(); return h.where === 'bench' && h.settled; }, null, 30000), '"wife out" did not bring her to her bench');
    want(!(await cmd('tp wife')).bad, '"tp wife" was refused');
    await page.evaluate(() => {
      const st = window.__game.getState();
      st.folk = { flaxwife: { met: '2026-11-01' }, clerkwife: { met: '2026-11-02' } };
      st.history.push({ date: '2026-11-01', questText: 'Met Mabel, the neighbor at the flax garth', statTrained: null, type: 'meeting' }, { date: '2026-11-02', questText: 'Met Agnes, the clerk’s wife', statTrained: null, type: 'meeting' });
    });
    want(!(await cmd('agnes forget')).bad, '"agnes forget" was refused');
    const kept = await page.evaluate(() => {
      const st = window.__game.getState();
      return { folk: st.folk, meetings: st.history.filter((h) => h.type === 'meeting').map((h) => h.questText) };
    });
    want(kept.folk?.flaxwife && !kept.folk.clerkwife && kept.meetings.length === 1 && kept.meetings[0].includes('Mabel'), `forgetting her forgot Mabel too, or kept her ${JSON.stringify(kept)}`);
    await cmd('wife in');
    want(await until(() => { const h = window.__game.clerkwife.state(); return h.where === 'within' && h.settled; }, null, 15000), '"wife in" did not send her in');
    want((await cmd('wife sideways')).bad, 'a word that is no order was taken');
    want((await page.evaluate(() => localStorage.getItem('crownbound_save'))) === TRUE, 'the test world wrote the true save');
    await page.keyboard.press('Escape');
  }

  if (scenario === 'farmer') {
    // Roger the farmer and his hand (The Farmer's Hand): his day by the clock; out at
    // the wheat field's fence by day; the field barred to a stranger; E at him —
    // the introduction, the work offered and taken, the first lesson; at the
    // ridge, THE CALL (what the field needs today), answered right — the work
    // goes on and he is paid, or the field is rightly left and he is paid for
    // that; a rule broken — put right, and warned once; the same rule broken
    // again — turned off the field; asked back too soon, and after the days are
    // served; his bench of an evening; a knock at night. Nothing of it pays XP.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`farmer: ${what}`);
    };
    const until = (fn, arg, ms = 20000) => page.waitForFunction(fn, { timeout: ms, polling: 'raf' }, arg).then(() => true, () => false);
    const st = () =>
      page.evaluate(() => {
        const g = window.__game;
        const s = g.getState();
        const box = document.getElementById('talk');
        const tag = document.getElementById('interact-prompt');
        return {
          ...g.farmer.state(),
          spot: g.farmer.spot.kind, visiting: g.folk.visiting(), enabled: g.player.isEnabled(), mode: g.player.mode,
          prompt: tag.classList.contains('hidden') ? '' : tag.textContent,
          box: { shown: !box.classList.contains('hidden'), who: box.querySelector('[data-talk-who]')?.textContent ?? '', line: box.querySelector('[data-talk-line]')?.textContent ?? '' },
          drawnLeaf: Math.abs(g.village.doors.farmer.pivot.rotation.y),
          name: s.name, met: !!s.folk?.farmer?.met, deeds: s.history.map((h) => `${h.type}:${h.questText}`),
          farm: JSON.parse(JSON.stringify(s.farm)), standing: g.farm.standing(), job: g.farmJob(), coins: s.coins,
          purse: JSON.stringify([s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp]), s.rank]),
          far: Math.hypot(g.player.pos.x - g.farmer.at().x, g.player.pos.z - g.farmer.at().z),
        };
      });
    // stand him `off` from Roger, toward the village, turned to him, the eye behind
    const beside = (off = 1.9) =>
      page.evaluate((off) => {
        const g = window.__game;
        const at = g.farmer.at();
        const d = g.farmer.places.door;
        // (on the side away from the field's fence: back toward his own door)
        const dx = d.x - at.x;
        const dz = d.z - at.z;
        const len = Math.hypot(dx, dz) || 1;
        g.player.respawn(at.x + (dx / len) * off, at.z + (dz / len) * off);
        g.player.faceToward(at.x, at.z);
        g.orbitCam.setView(Math.atan2(at.x - g.player.pos.x, at.z - g.player.pos.z) + Math.PI + 0.3, 0.2, 6);
      }, off);
    // …or at a ridge of the field (row), a pace along it from its village-ward end
    const atRidge = (row = 4) =>
      page.evaluate((row) => {
        const g = window.__game;
        const p = g.field.ridgePoint(row, g.field.halfLength - 2.5, 0.5);
        g.player.respawn(p.x, p.z);
        g.orbitCam.setView(0.6, 0.35, 7);
      }, row);
    // a line of the talk written out and ready for its answer
    const line = async (has = '', ms = 20000) => {
      const ok = await until((w) => {
        const t = window.__game.folk.talkShown();
        return !!t && !t.call && t.written && t.text.includes(w);
      }, has, ms);
      await wait(420);
      return ok ? page.evaluate(() => window.__game.folk.talkShown()) : null;
    };
    const reply = (n) => page.keyboard.press(`Digit${n}`);
    const on = () => page.keyboard.press('Enter');
    const ended = () => until(() => !window.__game.folk.visiting(), null, 8000);
    const toasts = () => page.evaluate(() => (window.__toastLog || []).join(' | '));
    const logToasts = () =>
      page.evaluate(() => {
        window.__toastLog = [];
        new MutationObserver((ms) => {
          for (const m of ms) for (const n of m.addedNodes) window.__toastLog.push(n.textContent);
        }).observe(document.getElementById('toasts'), { childList: true });
      });
    const address = (q) => `http://localhost:${PORT}/?smoke=farmer&flaxwife=in&clerkwife=in&weaver=in&chandler=in&village=in&intro=0&farm=1${q}`;

    // 0) his day by the clock (pure), and what the config says of the work
    const day = await page.evaluate(() => {
      const { farmerWants } = window.__game.folk;
      const at = (h, m = 0) => { const d = new Date(); d.setHours(h, m, 0, 0); return d; };
      return [farmerWants(at(5, 29)), farmerWants(at(5, 30)), farmerWants(at(12, 15)), farmerWants(at(18, 59)), farmerWants(at(19)), farmerWants(at(21, 59)), farmerWants(at(22)), farmerWants(at(3))];
    });
    console.log('his day:', JSON.stringify(day));
    want(JSON.stringify(day) === JSON.stringify(['within', 'work', 'rest', 'work', 'rest', 'rest', 'within', 'within']), `farmerWants wrong ${JSON.stringify(day)}`);
    const C = await page.evaluate(() => ({ farm: window.__game.CONFIG.farm, name: window.__game.CONFIG.folk.farmer.name }));
    const ROGER = C.name;

    // 1) a blank save, ten in the morning: out at the fence of his wheat, leaning on it
    await page.goto(address('&farmer=out&hour=10'), { waitUntil: WAIT });
    await wait(2500);
    await logToasts();
    await page.evaluate(() => window.__game.farmer.pin('out', { at: 0, atOnce: true }));
    await wait(1500);
    let s = await st();
    const fence = await page.evaluate(() => {
      const g = window.__game;
      const at = g.farmer.at();
      const f = g.field.toField(at.x, at.z);
      let meshes = 0;
      g.farmer.rig.group.traverse((o) => { if (o.isMesh && o.visible) meshes++; });
      let skins = 0;
      g.farmer.rig.group.traverse((o) => { if (o.isSkinnedMesh && o.visible) skins++; });
      return { out: Math.abs(f.v) - (g.field.rows * g.layout.LAYOUT.field.spacing) / 2 - g.layout.LAYOUT.field.margin, meshes, skins, skinned: !!g.farmer.rig.group.getObjectByProperty('isSkinnedMesh', true), houses: g.layout.LAYOUT.houses.some((h) => h.id === 'farmer') && !g.layout.LAYOUT.houses.some((h) => h.id === 'thatcher') };
    });
    console.log('at his fence:', JSON.stringify({ where: s.where, station: s.station, doing: s.doing, shown: s.shown, solid: s.solid, leaf: s.drawnLeaf.toFixed(2), ...fence }));
    want(s.where === 'work' && s.station === 0 && s.shown && s.solid && s.settled, `not at his fence ${JSON.stringify({ where: s.where, station: s.station, shown: s.shown })}`);
    want(s.doing === 'lean', `at the fence he is at ${s.doing}`);
    want(fence.out > 0.3 && fence.out < 1.6, `he stands ${fence.out.toFixed(2)} outside the field's fence`);
    want(fence.skinned && fence.skins === 1, `he is ${fence.skins} skinned meshes (${fence.meshes} meshes with what he holds)`);
    want(fence.houses, 'the farmhouse is not on the layout in the thatcher’s place');
    want(s.drawnLeaf > 0.3, `his door is shut while he is out (${s.drawnLeaf})`);
    want(s.standing === 'stranger' && !s.met, 'a blank save is his hand, or knows him');
    await page.evaluate(() => {
      const g = window.__game;
      const d = g.farmer.places.door;
      g.player.respawn(d.x + Math.sin(d.facing) * 5 - Math.cos(d.facing) * 4, d.z + Math.cos(d.facing) * 5 + Math.sin(d.facing) * 4);
      g.orbitCam.setView(d.facing + Math.PI + 0.9, 0.3, 9);
    });
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-farmer-house.png' });

    // 2) a stranger at a ridge: the field is not his to work
    await atRidge(4);
    await wait(700);
    s = await st();
    want(s.prompt.includes('look over the field'), `a stranger's prompt at a ridge: "${s.prompt}"`);
    await page.keyboard.press('KeyE');
    await wait(900);
    s = await st();
    let said = await toasts();
    console.log('a stranger at the ridge:', JSON.stringify({ mode: s.mode, said: said.slice(-110) }));
    want(said.includes(`${ROGER} the farmer’s wheat`) && said.includes('Ask him for work'), `a stranger was not sent to him ("${said}")`);
    want(s.mode === 'normal' && !Object.keys(s.farm.part).length && !s.farm.done.length && !s.box.shown, 'a stranger worked the field, or was asked the call');

    // 3) E at him: the introduction, the work offered and taken, the first lesson
    await page.evaluate(() => (window.__game.getState().name = 'Wat'));
    await beside();
    await wait(700);
    s = await st();
    const before = s.purse;
    const coins0 = s.coins;
    want(s.prompt.includes('greet the farmer'), `a stranger's prompt at him: "${s.prompt}"`);
    await page.keyboard.press('KeyE');
    let t = await line('hovel');
    s = await st();
    want(!!t && s.engaged && !s.enabled, `no introduction ${JSON.stringify({ t, engaged: s.engaged })}`);
    want(s.far > 0.9 && s.far < 2.6, `not a guest's distance off (${s.far.toFixed(2)})`);
    await wait(1200);
    const faces = await page.evaluate(() => {
      const g = window.__game;
      const f = g.farmer.state();
      const toHim = Math.atan2(g.player.pos.x - f.x, g.player.pos.z - f.z);
      return Math.abs(Math.atan2(Math.sin(toHim - f.facing), Math.cos(toHim - f.facing)));
    });
    want(faces < 0.4, `he does not face the man he talks to (${faces.toFixed(2)} rad off)`);
    await page.screenshot({ path: 'scripts/smoke-farmer-talk.png' });
    await reply(1);
    t = await line(ROGER);
    want(t?.who === ROGER, `he never gave his name (${t?.who})`);
    const told = await page.evaluate(() => document.querySelector('[data-reply="0"]')?.textContent ?? '');
    want(told.includes('I’m Wat'), `the man did not tell his name: "${told}"`);
    await reply(1);
    t = await line('Wat.');
    await on();
    t = await line('doesn’t care what you meant');
    s = await st();
    want(s.met && s.deeds.some((d) => d.startsWith('meeting:') && d.includes(ROGER) && d.includes('farmer')), `not met ${JSON.stringify(s.deeds)}`);
    await on();
    t = await line('pair of hands');
    want(t?.replies?.length === 2, `the work was not offered ${JSON.stringify(t?.replies)}`);
    await reply(1);
    t = await line('hear the terms');
    await on();
    t = await line(`when the wheat comes in`);
    await on();
    t = await line('thinking is yours');
    await on();
    t = await line('same mistake twice');
    s = await st();
    want(s.standing === 'stranger', 'he was his hand before he said yes');
    await reply(1);
    t = await line('my hand');
    s = await st();
    want(s.standing === 'hand' && !!s.farm.hired && s.deeds.some((d) => d.startsWith('farm:Taken on')), `not taken on ${JSON.stringify({ standing: s.standing, deeds: s.deeds })}`);
    await on();
    t = await line('wants ploughing');
    want(!!t, 'no lesson before his first job');
    await on();
    t = await line('never work wet ground');
    await on();
    t = await line('potter’s clay');
    await on();
    t = await line('hearthstone');
    s = await st();
    want(!s.farm.taught?.wet, 'the rule was his before the lesson was heard');
    await on();
    t = await line('feel the ground first');
    s = await st();
    want(!!s.farm.taught?.wet && Object.keys(s.farm.taught).length === 1, `the first rule not taught ${JSON.stringify(s.farm.taught)}`);
    await on();
    t = await line('That’s the rule');
    await reply(1);
    await ended();
    await wait(1800);
    s = await st();
    said = await toasts();
    console.log('taken on and taught:', JSON.stringify({ standing: s.standing, taught: s.farm.taught, said: said.slice(-120) }));
    want(s.purse === before && s.coins === coins0, 'the talk paid something');
    want(said.includes('a friend in') && said.includes(ROGER), `the friendship not told ("${said}")`);
    await beside();
    await wait(600);
    s = await st();
    want(s.prompt.includes(`ask ${ROGER} about the day’s work`), `a hand's prompt at him: "${s.prompt}"`);

    // 4) at the ridge: the call. The right answer — and the work goes on, or the field is rightly left.
    // (he knows the ploughing's other rules too, from here on: only today's — wet — is asked, being fresh)
    await page.evaluate(() => {
      const f = window.__game.getState().farm;
      f.taught = { ...f.taught, across: '2026-01-01', deep: '2026-01-01' };
    });
    const theCall = () =>
      page.evaluate(() => {
        const c = window.__game.farm.call();
        return c ? { rule: c.rule.id, kase: c.kase.id, signs: c.kase.signs, right: c.kase.options.findIndex((o) => o.ok), bad: c.kase.options.findIndex((o) => o.bad), rest: c.kase.options.some((o) => o.ok && o.rest), n: c.kase.options.length, says: c.kase.right[0] } : null;
      });
    // E at the ridge, and the signs read through to the one that carries his choices
    const toTheChoice = async (call) => {
      await page.keyboard.press('KeyE');
      for (const sign of call.signs.slice(0, -1)) {
        await line(sign.slice(0, 30));
        await on();
      }
      return line(call.signs.at(-1).slice(0, 30));
    };
    // turn the crop's count until the day's case is one that fits (the dice are the date's and the crop's)
    const caseWhere = (want) =>
      page.evaluate((want) => {
        const g = window.__game;
        const f = g.getState().farm;
        for (let crops = 0; crops < 300; crops++) {
          f.crops = crops;
          const c = g.farm.call();
          if (!c) continue;
          const rest = c.kase.options.some((o) => o.ok && o.rest);
          const bad = c.kase.options.some((o) => o.bad);
          if ((want === 'work' && !rest) || (want === 'rest' && rest) || (want === 'bad-work' && bad && !rest) || (want === 'bad' && bad)) return true;
        }
        return false;
      }, want);
    // a new day on the stubble, for the next call (the suite's own doing: the day does not turn in a sitting)
    const stubble = () =>
      page.evaluate(() => {
        const f = window.__game.getState().farm;
        Object.assign(f, { stage: 0, done: [], part: {}, workedOn: null });
        delete f.call;
        delete f.rested;
      });
    want(await caseWhere('rest'), 'no day on which the wet ground must be left');
    let call = await theCall();
    await atRidge(4);
    await wait(700);
    s = await st();
    want(s.prompt.includes('look at what the field needs today'), `the call's prompt: "${s.prompt}"`);
    t = await toTheChoice(call);
    console.log('the call:', JSON.stringify({ rule: call.rule, kase: call.kase, who: t?.who, replies: t?.replies?.length }));
    want(!!t && t.replies?.length === call.n && !t.who, `the call was not put to him ${JSON.stringify(t)}`);
    await page.screenshot({ path: 'scripts/smoke-farmer-call.png' });
    await reply(call.right + 1);
    t = await line(call.says.slice(0, 24), 8000);
    want(t?.who === ROGER, `no word from Roger on a field rightly left (${t?.who})`);
    await on();
    t = await line('wage all the same');
    s = await st();
    want(!!t && t.who === ROGER, `no word from Roger on a field rightly left (${JSON.stringify(t)})`);
    want(s.coins === coins0 + C.farm.wage && s.job === null && s.farm.rested === true && s.farm.call?.result === 'right', `a field rightly left: ${JSON.stringify({ coins: s.coins - coins0, job: s.job, call: s.farm.call })}`);
    await on();
    await ended();
    await wait(600);
    s = await st();
    want(s.mode === 'normal' && !s.farm.done.length, 'he worked a field he had rightly left');
    await atRidge(4);
    await wait(700);
    await page.keyboard.press('KeyE');
    await wait(900);
    said = await toasts();
    want(said.includes('left the field alone today'), `no word that the field was left ("${said.slice(-140)}")`);

    // …the next day the ground is fit: the right call, and the work begins at the ridge he stood by
    await stubble();
    want(await caseWhere('work'), 'no day on which the ground is fit');
    call = await theCall();
    await atRidge(4);
    await wait(700);
    t = await toTheChoice(call);
    await reply(call.right + 1);
    t = await line(call.says.slice(0, 24), 8000);
    want(t?.who === ROGER, `no word from Roger on a good call (${t?.who})`);
    await on();
    const working = await until(() => window.__game.player.mode === 'work', null, 15000);
    s = await st();
    console.log('after a good call:', JSON.stringify({ working, mode: s.mode, call: s.farm.call }));
    want(working, 'a good call did not set him to work');
    want(s.farm.call?.result === 'right' && s.coins === coins0 + C.farm.wage, 'a call to work paid, or was not kept');
    // the rest of the ridges by the rule itself; the last one pays, and Roger is the one who pays
    await page.keyboard.press('KeyW'); // (called off the ridge)
    await wait(500);
    const paid = await page.evaluate(() => {
      const g = window.__game;
      let last = null;
      for (let row = 0; row < g.CONFIG.farm.rows; row++) last = g.workFarmRow(row) ?? last;
      return last;
    });
    want(paid?.done && paid.coins === C.farm.wage && paid.terms === 'wage', `the day's tilling paid ${JSON.stringify(paid)}`);

    // 5) a rule broken: put right, and warned — once
    // (the rule fresh in his head is now the second of the ploughing's — along the ridge, never
    // across — which can be broken on any day: the wet ground's working day has no wrong answer)
    await stubble();
    await page.evaluate(() => {
      const f = window.__game.getState().farm;
      f.taught = { wet: '2026-01-01', across: f.taught.wet, deep: '2026-01-01' };
    });
    want(await caseWhere('bad-work'), 'no working day on which the rule can be broken');
    call = await theCall();
    await atRidge(5);
    await wait(700);
    t = await toTheChoice(call);
    await reply(call.bad + 1);
    t = await line('No, no.', 10000);
    want(t?.who === ROGER, 'Roger did not stop him');
    s = await st();
    want(s.standing === 'hand' && !!s.farm.warned?.across && !s.farm.warned?.wet && s.farm.call?.result === 'warned', `not warned ${JSON.stringify({ standing: s.standing, warned: s.farm.warned, call: s.farm.call })}`);
    await on();
    t = await line('open them again');
    await on();
    t = await line('one warning');
    want(!!t && t.text.includes('filling the furrows'), `the warning does not name the mistake: "${t?.text}"`);
    await page.screenshot({ path: 'scripts/smoke-farmer-warned.png' });
    await on();
    t = await line('the right way', 8000);
    await on();
    await ended();
    const set = await until(() => window.__game.player.mode === 'work', null, 15000);
    want(set, 'warned and put right, he was not set to work');
    await page.keyboard.press('KeyW');
    await wait(500);

    // 6) the same rule broken again: turned off the field
    await stubble();
    want(await caseWhere('bad'), 'no day on which the rule can be broken again');
    call = await theCall();
    await atRidge(5);
    await wait(700);
    t = await toTheChoice(call);
    await reply(call.bad + 1);
    t = await line('No, no.', 10000);
    s = await st();
    want(s.standing === 'fired' && s.farm.fired?.rule === 'across' && s.job === null, `not turned off ${JSON.stringify({ standing: s.standing, fired: s.farm.fired })}`);
    await on();
    await line('open them again');
    await on();
    t = await line('I warned you about filling the furrows');
    want(!!t, 'he was not told why he is turned off');
    await on();
    t = await line('off my field');
    await on();
    await ended();
    await wait(600);
    await atRidge(5);
    await wait(700);
    s = await st();
    want(s.prompt.includes('look over the field') && s.mode === 'normal', `turned off, the ridge offers "${s.prompt}"`);
    await page.keyboard.press('KeyE');
    await wait(900);
    said = await toasts();
    want(said.includes('turned you off his field'), `turned off, the field says "${said.slice(-140)}"`);
    s = await st();
    want(s.deeds.some((d) => d.startsWith('farm:Turned off')), 'the firing is not in the history');
    want(s.purse === before, 'the field paid XP, a rank or a streak');

    // 7) he asks for his place back: too soon — and then, the days served, taken back with his warnings standing
    await beside();
    await wait(600);
    await page.keyboard.press('KeyE');
    t = await line('no work for you');
    want(t?.replies?.[0] === 'Will you take me back?', `a man turned off is offered ${JSON.stringify(t?.replies)}`);
    await reply(1);
    t = await line('Not yet');
    want(t?.text.includes(`${C.farm.firedDays} days`), `the days left: "${t?.text}"`);
    await page.keyboard.press('Escape');
    await ended();
    await page.evaluate(() => (window.__game.getState().farm.fired.on = '2020-01-01'));
    await wait(1200);
    await beside();
    await wait(600);
    await page.keyboard.press('KeyE');
    t = await line('no work for you');
    await reply(1);
    t = await line('done your work and my own');
    s = await st();
    want(s.standing === 'hand' && !s.farm.fired && !!s.farm.warned?.across, `not taken back with his warning standing ${JSON.stringify({ standing: s.standing, warned: s.farm.warned })}`);
    await page.keyboard.press('Escape');
    await ended();
    s = await st();
    want(s.deeds.some((d) => d.startsWith('farm:Taken back')), 'the taking back is not in the history');

    // 8) evening: the bench by his door, whittling
    await page.evaluate(() => window.__game.farmer.pin('out', { at: 'rest' }));
    const sat = await until(() => { const f = window.__game.farmer.state(); return f.where === 'rest' && f.settled && f.seat > 0.98; }, null, 60000);
    s = await st();
    console.log('on his bench:', JSON.stringify({ sat, where: s.where, seat: s.seat, doing: s.doing }));
    want(sat && s.doing === 'whittle', `not on his bench whittling ${JSON.stringify({ where: s.where, seat: s.seat, doing: s.doing })}`);
    await page.evaluate(() => {
      // (out before his bench, the eye further out still: the trees stand at the house's end)
      const g = window.__game;
      const at = g.farmer.at();
      const d = g.farmer.places.door;
      g.player.respawn(at.x + Math.sin(d.facing) * 2.1, at.z + Math.cos(d.facing) * 2.1);
      g.player.faceToward(at.x, at.z);
      g.orbitCam.setView(d.facing + 0.4, 0.2, 4.6);
    });
    await wait(900);
    await page.screenshot({ path: 'scripts/smoke-farmer-bench.png' });

    // 9) night: within, and a knock brings him to his door
    // (the man stood between him and his door for the picture: out of his way first)
    await atRidge(4);
    await wait(400);
    await page.evaluate(() => window.__game.farmer.pin('in'));
    const within = await until(() => { const f = window.__game.farmer.state(); return f.where === 'within' && f.settled && !f.shown && f.leaf === 0; }, null, 60000);
    want(within, 'he did not go in and shut his door');
    await page.evaluate(() => {
      const g = window.__game;
      const p = g.farmer.doorFront(1.2);
      g.player.respawn(p.x, p.z);
      g.player.faceToward(g.farmer.places.door.x, g.farmer.places.door.z);
    });
    await wait(700);
    s = await st();
    want(s.prompt.includes(`knock at ${ROGER}’s door`), `the prompt at his shut door: "${s.prompt}"`);
    await page.keyboard.press('KeyE');
    t = await line('door', 25000);
    s = await st();
    console.log('at his door:', JSON.stringify({ stance: s.stance, shown: s.shown, leaf: s.leaf, line: t?.text }));
    want(!!t && s.stance === 'door' && s.shown && s.leaf > 1, `he did not come to the knock ${JSON.stringify({ stance: s.stance, shown: s.shown, leaf: s.leaf })}`);
    want(t?.replies?.includes('What’s the work today?'), `a hand's menu at the door ${JSON.stringify(t?.replies)}`);
    await page.keyboard.press('Escape');
    await ended();
    const shut = await until(() => { const f = window.__game.farmer.state(); return f.where === 'within' && f.settled && !f.shown && f.leaf === 0; }, null, 20000);
    want(shut, 'he did not go back in and shut his door');

    // 10) How to Play and the Map know the field as his
    const sheets = await page.evaluate(() => {
      const g = window.__game;
      g.openPanel('settings');
      const rules = document.querySelector('#settings-panel')?.textContent ?? '';
      g.openPanel('map');
      const map = document.querySelector('#map-panel, .panel:not(.hidden)')?.textContent ?? '';
      return { rules: rules.includes('The Wheat Field') && rules.includes('turned off his field') && !rules.includes('Miller’s Strip'), map: map.includes('the wheat field') && !map.includes('miller’s strip') };
    });
    want(sheets.rules, 'How to Play does not tell of the wheat field and its master');
    want(sheets.map, 'the Map still calls the field the miller’s');
  }

  if (scenario === 'households') {
    // The householders: the folk of the other twenty-one houses (src/folk/
    // householder.js). Who they are and what they say, checked whole; their
    // day by the clock (pure); kept indoors by the suite's own address; out at
    // their work at one in the afternoon — each drawn as one mesh, solid, at
    // the chore of their station, every spot of theirs free ground with a way
    // to it; a stranger's meeting and a neighbour's visit (the answer reads his
    // day); a nod told of, but not twice in a breath; the walk between two
    // stations, and a word on the way; the evening's ease and the night; a
    // knock answered through the door; the Proving Ground's commands. A talk
    // pays nothing.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`households: ${what}`);
    };
    const until = (fn, arg, ms = 20000) => page.waitForFunction(fn, { timeout: ms, polling: 'raf' }, arg).then(() => true, () => false);
    const address = (query) => `http://localhost:${PORT}/?smoke=households&flaxwife=in&clerkwife=in&weaver=in&chandler=in&farmer=in&intro=0${query}`;
    const watchToasts = () =>
      page.evaluate(() => {
        window.__toastLog = [];
        new MutationObserver((ms) => {
          for (const m of ms) for (const n of m.addedNodes) window.__toastLog.push(n.textContent);
        }).observe(document.getElementById('toasts'), { childList: true });
      });
    const toastsSeen = () => page.evaluate(() => window.__toastLog.join(' | '));
    const everyone = () => page.evaluate(() => window.__game.householders.map((h) => ({ id: h.spec.id, spot: h.spot.kind, drawn: Math.abs(window.__game.village.doors[h.spec.id].pivot.rotation.y), ...h.state() })));
    const one = (id) => page.evaluate((id) => {
      const g = window.__game;
      const h = g.householders.find((x) => x.spec.id === id);
      const s = g.getState();
      return {
        ...h.state(), spot: h.spot.kind, visiting: g.folk.visiting(), enabled: g.player.isEnabled(),
        toHim: Math.cos(h.state().facing - Math.atan2(g.player.pos.x - h.at().x, g.player.pos.z - h.at().z)),
        far: Math.hypot(g.player.pos.x - h.at().x, g.player.pos.z - h.at().z),
        met: s.folk?.[id]?.met ?? null, deeds: s.history.length, deed: s.history.at(-1) ?? null,
        purse: JSON.stringify([s.coins, s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp])]), stamina: s.stamina.current,
      };
    }, id);
    // stand him a couple of paces from one of them, on the freest ground about, turned to them, the eye behind him
    const standBy = (id, paces = 1.9) =>
      page.evaluate(({ id, paces }) => {
        const g = window.__game;
        const h = g.householders.find((x) => x.spec.id === id);
        const p = h.at();
        let best = null;
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          const q = { x: p.x + Math.sin(a) * paces, z: p.z + Math.cos(a) * paces };
          const gap = h.yard.gapAt(q.x, q.z);
          if (!best || gap > best.gap) best = { ...q, gap, a };
        }
        g.player.respawn(best.x, best.z);
        g.player.faceToward(p.x, p.z);
        g.orbitCam.setView(best.a + 0.5, 0.22, 5);
        return best.gap;
      }, { id, paces });
    // a line of the talk written out and ready for its answer
    const line = async (has = '') => {
      const ok = await until((w) => {
        const t = window.__game.folk.talkShown();
        return !!t && !t.call && t.written && t.text.includes(w);
      }, has, 20000);
      await wait(420);
      return ok ? page.evaluate(() => window.__game.folk.talkShown()) : null;
    };
    const reply = (n) => page.keyboard.press(`Digit${n}`);
    const talkOver = () => until(() => !window.__game.folk.visiting() && window.__game.player.isEnabled(), null, 15000);

    // 0) who they are, what they say, and their day by the clock — all of it, on the page the suite opens (the
    //    villagers kept in)
    const pure = await page.evaluate(() => {
      const g = window.__game;
      const { HOUSEHOLDS, householderDay, WORDS, ANSWERS, facts } = g.households;
      const bad = [];
      const houses = g.layout.LAYOUT.houses.map((h) => h.id);
      const elders = ['flaxwife', 'wayside', 'farmer', 'weaver', 'chandler'] // (the folk's houses, and the two young women's);
      const ids = HOUSEHOLDS.map((h) => h.id);
      if (houses.filter((id) => !elders.includes(id)).sort().join() !== [...ids].sort().join()) bad.push('the householders are not the houses that stood empty');
      if (new Set(HOUSEHOLDS.map((h) => h.name)).size !== ids.length) bad.push('two of them share a name');
      const taken = [g.CONFIG.folk.flaxwife.name, g.CONFIG.folk.clerkwife.name, g.CONFIG.folk.clerkwife.husband, g.CONFIG.folk.farmer.name];
      for (const h of HOUSEHOLDS) if (taken.includes(h.name)) bad.push(`${h.id} has an elder's name`);
      const at = (h, m = 0, sec = 0) => new Date(2026, 5, 10, h, m, sec);
      const NAME = 'Bartholomew Longname'; // twenty letters: as long as a name may be
      let lines = 0;
      // the ways a day can stand, for their answers: every branch of every one of them is said at least once
      const LONG = 'Write the whole of the business plan for the company and send it to everyone at once';
      const everyone = ['flaxwife', 'clerkwife', 'farmer', ...ids];
      const ways = [];
      // (and how he stands with the farmer: a stranger to the field, his hand, or turned off it)
      for (const hand of ['stranger', 'hand', 'fired']) for (const quest of [{ text: '', done: false }, { text: LONG, done: false }, { text: LONG, done: true }]) {
        for (const done of [0, 1, 5]) {
          for (const job of [null, 'till', 'sow', 'tend', 'reap']) {
            for (const night of [false, true]) {
              for (const moonLit of [0.02, 0.5, 0.97]) {
                ways.push({
                  weekly: quest, monthly: quest, epic: { text: quest.text, pct: quest.done ? 100 : done * 17 },
                  deedsDone: done,
                  waiting: done === 0 ? [] : done === 1 ? [{ text: LONG, plan: 'after the last class of the day, at the library' }] : [{ text: LONG, plan: '' }],
                  leftOver: done === 5 ? 2 : 0,
                  stats: done === 0 ? { ath: 1, int: 1, wis: 1, inf: 1 } : { ath: 12.4, int: 1.2, wis: 7, inf: 3.3 },
                  met: done === 0 ? 1 : 23, unmet: done === 5 ? [] : done === 1 ? ['potter'] : everyone.filter((id) => id !== 'wellhouse'), day: ways.length,
                  days: done === 0 ? 1 : 364, rats: done === 0 ? 0 : done === 1 ? 1 : 3,
                  job, ridges: done === 0 ? 0 : 7, rows: 10, hand,
                  coins: done * 400, cudgel: 300, saved: done * 10, loaves: done === 0 ? 0 : done === 1 ? 1 : 6,
                  dummy: done > 0, wounded: done === 1 && night, hour: night ? 22 : 13, night, moonLit, waxing: job !== 'sow',
                  slept: job === 'till' ? 'dawn' : job === 'sow' ? 'late' : null, cart: job === 'till' ? 'open' : job === 'sow' ? 'early' : 'gone', sleepHours: 7,
                });
              }
            }
          }
        }
      }
      for (const spec of HOUSEHOLDS) {
        const H = spec.hours;
        const door = g.village.doors[spec.id];
        if (!door?.hold) bad.push(`${spec.id} has no live door`);
        // the day
        if (householderDay(spec, at(3)).place !== 'within') bad.push(`${spec.id} is up at three in the night`);
        if (householderDay(spec, at(23, 45)).place !== 'within') bad.push(`${spec.id} is up at a quarter to midnight`);
        if (householderDay(spec, at(10)).place !== 'work') bad.push(`${spec.id} is not at work at ten`);
        const eve = H.rest + 0.1;
        if (eve < H.abed && householderDay(spec, at(0, 0, eve * 3600)).place !== 'rest') bad.push(`${spec.id} is not at ease after ${H.rest}`);
        const once = JSON.stringify(householderDay(spec, at(10, 30)));
        householderDay(spec, new Date(2026, 5, 11, 10, 30)); // (another day's round worked out in between)
        if (JSON.stringify(householderDay(spec, at(10, 30))) !== once) bad.push(`${spec.id}: two answers for one moment`);
        let last = -1;
        const been = new Set();
        for (let sec = H.up * 3600 + 1; sec < H.rest * 3600; sec += spec.slot) {
          const day = householderDay(spec, at(0, 0, sec));
          if (day.place !== 'work') {
            last = -1;
            continue;
          }
          if (day.station === last && spec.stations.length > 1) bad.push(`${spec.id} at station ${last} two slots running`);
          last = day.station;
          been.add(day.station);
        }
        if (been.size !== spec.stations.length) bad.push(`${spec.id} goes to ${been.size} of ${spec.stations.length} stations in a day`);
        // the words
        const W = WORDS[spec.id];
        if (!W) {
          bad.push(`${spec.id} has no words`);
          continue;
        }
        if (W.work.length !== spec.stations.length) bad.push(`${spec.id}: ${W.work.length} work lines for ${spec.stations.length} stations`);
        if (!W.self[0].startsWith(`${spec.name}.`)) bad.push(`${spec.id} does not give the name ${spec.name}`);
        // …their answer to their own question on this save as it stands, and over every way a day can stand
        const answers = new Set([].concat(ANSWERS[spec.id](facts(spec, { hour: 13 }))));
        for (const f of ways) for (const a of [].concat(ANSWERS[spec.id](f))) answers.add(a);
        const said = [W.first, W.reply, ...W.self, ...W.hello, ...W.work, W.ease, W.ask, ...W.news, W.bye, W.abed, `Go and see ${W.place}.`, ...answers];
        for (const raw of said) {
          if (typeof raw !== 'string' || !raw) {
            bad.push(`${spec.id}: a line that is no line (${raw})`);
            continue;
          }
          const text = raw.replaceAll('{you}', NAME).replaceAll('{You}', NAME);
          lines++;
          if (text.length > 118) bad.push(`${spec.id}: a line of ${text.length} letters — ${text}`);
          if (/neighbour|colour|\bgrey\b|\d{3,}|[{}]|'|undefined|NaN/.test(text)) bad.push(`${spec.id}: not the game's spelling, a year, or a hole, in — ${text}`);
        }
      }
      return { bad, lines, n: HOUSEHOLDS.length, ways: ways.length };
    });
    console.log('the householders:', pure.n, '·', pure.lines, 'lines read, their answers over', pure.ways, 'ways a day can stand');
    want(pure.n === 21, `${pure.n} householders`);
    for (const b of pure.bad) want(false, b);
    let all = await everyone();
    want(all.length === 21 && all.every((h) => h.where === 'within' && !h.shown && !h.solid && h.leaf === 0 && h.drawn < 0.01 && h.spot === 'knock'), `kept in by the suite's address, some are not within behind a shut door: ${all.filter((h) => h.shown || h.leaf > 0).map((h) => h.id)}`);
    // what one frame costs, from one place and one way of looking (the villagers kept in, for now)
    const cost = async () => {
      await page.evaluate(() => {
        const g = window.__game;
        g.player.respawn(-9, -5);
        g.orbitCam.setView(0.75, 0.42, 13);
      });
      await wait(1500);
      return page.evaluate(() => ({ calls: window.__game.renderer.info.render.calls, triangles: window.__game.renderer.info.render.triangles }));
    };
    const bare = await cost();

    // 1) left to the clock at one in the afternoon: every one of them out at their work
    await page.goto(address('&hour=13'), { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && window.__smoke);
    await wait(2500);
    await watchToasts();
    all = await everyone();
    console.log('at one:', all.map((h) => `${h.id}:${h.station}:${h.doing}`).join(' '));
    want(all.every((h) => h.where === 'work' && h.shown && h.settled), `not all at work: ${all.filter((h) => h.where !== 'work' || !h.shown).map((h) => `${h.id}:${h.where}`)}`);
    want(all.every((h) => h.solid && h.spot === 'talk'), `not all solid and to be spoken to: ${all.filter((h) => !h.solid || h.spot !== 'talk').map((h) => h.id)}`);
    want(all.every((h) => h.leaf > 0.3 && Math.abs(h.drawn - h.leaf) < 0.02), `doors not left ajar: ${all.filter((h) => !(h.leaf > 0.3)).map((h) => h.id)}`);
    const atChore = await until(() => window.__game.householders.every((h) => { const s = h.state(); return s.doing === h.spec.stations[s.station].chore && s.into > 0.9; }), null, 15000);
    want(atChore, `not all at the chore of their station: ${(await everyone()).filter((h) => !(h.into > 0.9)).map((h) => `${h.id}:${h.doing}`)}`);
    // …and every station of every one of them, a round at a time (which stations today's clock sends them to is a
    // chance of the day: this is the same on any date)
    const most = await page.evaluate(() => Math.max(...window.__game.householders.map((h) => h.spec.stations.length)));
    for (let k = 0; k < most; k++) {
      await page.evaluate((k) => {
        for (const h of window.__game.householders) if (k < h.spec.stations.length) h.pin('out', { atOnce: true, at: k });
      }, k);
      const taken = await until((k) => window.__game.householders.every((h) => { const st = h.state(); return k >= h.spec.stations.length || (st.station === k && st.shown && st.solid && st.doing === h.spec.stations[k].chore && st.into > 0.9); }), k, 15000);
      want(taken, `at station ${k} some are not at its chore: ${(await everyone()).filter((h) => h.station === k && !(h.into > 0.9)).map((h) => `${h.id}:${h.doing}`)}`);
    }
    await page.evaluate(() => {
      for (const h of window.__game.householders) h.pin(null, { atOnce: true });
    });
    const built = await page.evaluate(() => {
      const g = window.__game;
      const out = { skins: [], loose: [], tight: [], lost: [] };
      for (const h of g.householders) {
        let skins = 0;
        let meshes = 0;
        h.rig.group.traverse((o) => {
          if (!o.isMesh) return;
          for (let p = o; p && p !== h.rig.group.parent; p = p.parent) if (!p.visible) return;
          meshes++;
          if (o.isSkinnedMesh) skins++;
        });
        if (skins !== 1) out.skins.push(`${h.spec.id}:${skins}`);
        if (meshes > 5) out.loose.push(`${h.spec.id}:${meshes}`);
        // every spot of theirs: ground a man may stand on, and a way to it from the door that is no long way round
        const P = h.places;
        const spots = [...P.stations.map((s, i) => ({ name: `${h.spec.id} station ${i}`, chore: s.chore, x: s.x, z: s.z })), ...(P.rest ? [{ name: `${h.spec.id} ease`, chore: P.rest.chore, seat: P.rest.seat, x: P.rest.x, z: P.rest.z }] : [])];
        for (const s of spots) {
          const snug = s.seat !== undefined || s.chore === 'churn'; // (sat on a bench against the wall, stood hard by her churn)
          if (h.yard.gapAt(s.x, s.z) < (snug ? -0.2 : 0.2)) out.tight.push(`${s.name} (${h.yard.gapAt(s.x, s.z).toFixed(2)})`);
          const way = h.yard.path(P.DOOR_OUT, s);
          const straight = Math.hypot(s.x - P.DOOR_OUT.x, s.z - P.DOOR_OUT.z);
          if (!way || h.yard.length(P.DOOR_OUT, way) > Math.max(0.5, straight) * 3.2) out.lost.push(s.name);
          // …and from each of their other spots (round the house is a way; round the whole yard for a board three paces off is not)
          for (const t of spots) {
            if (t === s) continue;
            const between = h.yard.path(t, s);
            const direct = Math.hypot(s.x - t.x, s.z - t.z);
            if (!between || h.yard.length(t, between) > direct * 3.2 + 4) out.lost.push(`${t.name} → ${s.name}`);
          }
        }
      }
      return out;
    });
    want(!built.skins.length, `not drawn as one skinned mesh: ${built.skins}`);
    want(!built.loose.length, `too many loose pieces drawn: ${built.loose}`);
    want(!built.tight.length, `spots hard against something: ${built.tight}`);
    want(!built.lost.length, `spots with no way to them (or only a long way round): ${built.lost}`);
    const peopled = await cost();
    console.log('a frame, the village kept in:', JSON.stringify(bare), '· out at work:', JSON.stringify(peopled));
    want(peopled.calls - bare.calls < 45 && peopled.triangles - bare.triangles < 40000, `the villagers cost ${peopled.calls - bare.calls} draw calls and ${peopled.triangles - bare.triangles} triangles in one view of the green`);
    await page.screenshot({ path: 'scripts/smoke-households-green.png' });

    // 2) a stranger's meeting: the wright, hewing his beam
    await page.evaluate(() => window.__game.householders.find((h) => h.spec.id === 'wright').pin('out', { atOnce: true, at: 0 }));
    const W = await page.evaluate(() => window.__game.households.WORDS.wright);
    await standBy('wright');
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-households-work.png' });
    let tag = await promptOffered();
    want(tag.includes('greet the wright'), `a stranger's prompt reads "${tag}"`);
    want((await toastsSeen()) === '', `a stranger was told of: "${await toastsSeen()}"`);
    const before = await one('wright');
    await page.keyboard.press('KeyE');
    let l = await line();
    let s = await one('wright');
    want(l?.who === 'The wright' && l.text === W.first, `his first words: ${JSON.stringify(l)}`);
    want(s.visiting && !s.enabled, 'the talk did not take the keys');
    want(s.toHim > 0.8, `he did not turn from his work to the man (${s.toHim.toFixed(2)})`);
    want(s.far > 1.1 && s.far < 2.4, `they stand ${s.far.toFixed(2)} apart`);
    want(s.met === null, 'met before he had named himself');
    await reply(1);
    l = await line('Adam.');
    s = await one('wright');
    want(l?.who === 'Adam', `he did not give his name: ${JSON.stringify(l)}`);
    want(!!s.met && s.deed?.type === 'meeting' && s.deed.questText === 'Met Adam, the wright' && s.deed.statTrained === null, `the meeting was not kept: ${JSON.stringify(s.deed)}`);
    await page.keyboard.press('KeyE');
    l = await line('answer');
    want(l?.replies?.length === 1 && l.replies[0].includes('Good to meet you, Adam'), `the meeting's last line: ${JSON.stringify(l)}`);
    await page.screenshot({ path: 'scripts/smoke-households-talk.png' });
    await reply(1);
    want(await talkOver(), 'the keys did not come back after the meeting');
    await until(() => window.__toastLog.some((t) => t.includes('You are known to Adam')), null, 6000);
    want((await toastsSeen()).includes('You are known to Adam, the wright.'), `the meeting was not told: "${await toastsSeen()}"`);
    s = await one('wright');
    want(s.purse === before.purse && s.stamina <= before.stamina, `a meeting paid something: ${before.purse} → ${s.purse}`);
    tag = await promptOffered();
    want(tag.includes('talk with Adam'), `a neighbour's prompt reads "${tag}"`);
    want(await until(() => { const h = window.__game.householders.find((x) => x.spec.id === 'wright').state(); return h.doing === 'hew' && h.into > 0.9; }, null, 12000), 'he did not go back to his beam');

    // 3) a neighbour's visit: what he is about, the question that is his alone (it reads the day's deed and its
    //    when & where), the village's news — and no deed written of it
    await page.evaluate(() => {
      const g = window.__game;
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      g.getState().quests.daily = { date: today, deeds: [{ text: 'Read ten pages', completed: false, plan: 'after supper, by the fire' }] };
    });
    await page.keyboard.press('KeyE');
    l = await line();
    want(l?.who === 'Adam' && l.text === W.hello[0].replace('{You}', 'Neighbor'), `his greeting: ${JSON.stringify(l)}`);
    want(l?.replies?.length === 4 && l.replies[0] === 'What are you up to?' && l.replies[1] === W.ask && l.replies[3] === 'Goodbye, Adam.', `a visit's replies: ${JSON.stringify(l?.replies)}`);
    await reply(1);
    l = await line();
    want(l?.text === W.work[0] && l.replies?.length === 3, `what he is about: ${JSON.stringify(l)}`);
    await reply(1);
    l = await line('Read ten pages');
    want(!!l && l.text.includes('after supper, by the fire'), `his answer does not read the deed and its plan: ${JSON.stringify(l)}`);
    await page.keyboard.press('KeyE');
    l = await line('scribed');
    want(l?.replies?.length === 2, `after his answer: ${JSON.stringify(l)}`);
    await reply(1);
    l = await line();
    want(W.news.includes(l?.text) && l.replies?.length === 1, `the news: ${JSON.stringify(l)}`);
    await reply(1);
    want(await talkOver(), 'the keys did not come back after the visit');
    s = await one('wright');
    want(s.deeds === before.deeds + 1 && s.purse === before.purse, `a visit wrote a deed or paid (${before.deeds} → ${s.deeds} deeds)`);

    // 4) a neighbour who knows him looks up as he comes by — told once, not at every pass
    const nods = () => page.evaluate(() => window.__toastLog.filter((t) => /^Adam (looks up|lifts a hand|wishes you|nods)/.test(t)).length);
    const comeBy = async () => {
      await page.evaluate(() => window.__game.player.respawn(-5, 4)); // (the spawn: far enough off that he is looked up at afresh…
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))))); // …once the world has taken a step with him there)
      await wait(300);
      await standBy('wright', 3.2);
      await wait(1500);
    };
    await comeBy();
    want(await until(() => window.__toastLog.some((t) => /^Adam (looks up|lifts a hand|wishes you|nods)/.test(t)), null, 6000), `his nod was not told: "${await toastsSeen()}"`);
    await wait(3000); // (past the toasts' own refusal to say one line twice in a breath: it is the villagers' rule that is tried)
    await comeBy();
    want((await nods()) === 1, `his nod was told ${await nods()} times in a breath`);

    // 5) to another station: the way is walked, round what stands in the yard, and he takes up the work there;
    //    spoken to on a way, he stops for it
    await page.evaluate(() => {
      const g = window.__game;
      const h = g.householders.find((x) => x.spec.id === 'wright');
      g.player.respawn(-5, 4); // (out of his way)
      window.__walk = { least: Infinity, afoot: false, solid: true };
      const watch = () => {
        const st = h.state();
        if (st.afoot) {
          window.__walk.afoot = true;
          window.__walk.least = Math.min(window.__walk.least, h.yard.gapAt(st.x, st.z));
          window.__walk.solid = window.__walk.solid && st.solid;
        }
        if (!window.__walk.done) requestAnimationFrame(watch);
      };
      watch();
      h.pin('out', { at: 1 });
    });
    want(await until(() => { const h = window.__game.householders.find((x) => x.spec.id === 'wright').state(); return h.station === 1 && h.settled && h.doing === 'hammer' && h.into > 0.9; }, null, 40000), `he did not walk to his wheel and take up the mallet: ${JSON.stringify(await one('wright'))}`);
    const walk = await page.evaluate(() => ((window.__walk.done = true), window.__walk));
    console.log('his walk:', JSON.stringify(walk));
    want(walk.afoot && walk.least > 0.15 && walk.solid, `the walk across his yard: ${JSON.stringify(walk)}`);
    await page.evaluate(() => window.__game.householders.find((x) => x.spec.id === 'wright').pin('out', { at: 0 }));
    want(await until(() => window.__game.householders.find((x) => x.spec.id === 'wright').state().afoot, null, 10000), 'he did not set out again');
    await page.evaluate(() => {
      const g = window.__game;
      const h = g.householders.find((x) => x.spec.id === 'wright');
      const st = h.state();
      // beside his way, not in it
      const side = { x: st.x + Math.cos(st.facing) * 1.5, z: st.z - Math.sin(st.facing) * 1.5 };
      const other = { x: st.x - Math.cos(st.facing) * 1.5, z: st.z + Math.sin(st.facing) * 1.5 };
      const to = h.yard.gapAt(side.x, side.z) > h.yard.gapAt(other.x, other.z) ? side : other;
      g.player.respawn(to.x, to.z);
      g.folk.visitFolk('wright', 'talk');
    });
    l = await line('between one job and the next');
    s = await one('wright');
    want(!!l, `spoken to on his way: ${JSON.stringify(await page.evaluate(() => window.__game.folk.talkShown()))}`);
    want(s.stance === 'afoot' && s.toHim > 0.8, `on his way he did not stop and turn (${s.stance}, ${s.toHim.toFixed(2)})`);
    await page.keyboard.press('Escape');
    want(await talkOver(), 'the keys did not come back after a talk left');
    want(await until(() => { const h = window.__game.householders.find((x) => x.spec.id === 'wright').state(); return h.station === 0 && h.settled && h.doing === 'hew'; }, null, 40000), 'he did not go on to his beam after the talk');

    // at his ease in the middle of the day (as four of them are, over their nooning) his greeting is the day's, not the evening's
    await page.evaluate(() => window.__game.householders.find((x) => x.spec.id === 'wright').pin('out', { atOnce: true, at: 'rest' }));
    await standBy('wright');
    await wait(1200);
    await page.keyboard.press('KeyE');
    l = await line();
    want(l?.text === W.hello[0].replace('{You}', 'Neighbor'), `at his ease at midday he greets with: ${JSON.stringify(l?.text)}`);
    await reply(1);
    l = await line();
    want(l?.text === W.ease, `at his ease, what he is about: ${JSON.stringify(l?.text)}`);
    await page.keyboard.press('Escape');
    want(await talkOver(), 'the keys did not come back after the midday talk');

    // 6) the evening: at their ease by the door — and those who have a seat, sat on it
    await page.goto(address('&hour=19.75'), { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && window.__smoke);
    await wait(2500);
    const evening = await page.evaluate(() => {
      const g = window.__game;
      const d = new Date();
      d.setHours(19, 45, 0, 0);
      return g.householders.map((h) => ({ ...h.state(), id: h.spec.id, ought: g.households.householderDay(h.spec, d).place, bench: h.spec.rest?.seat !== undefined }));
    });
    console.log('at a quarter to eight:', evening.map((h) => `${h.id}:${h.where}`).join(' '));
    want(evening.every((h) => h.where === h.ought), `not where the hour would have them: ${evening.filter((h) => h.where !== h.ought).map((h) => `${h.id}:${h.where}≠${h.ought}`)}`);
    const easy = evening.filter((h) => h.where === 'rest');
    want(easy.length >= 10 && easy.every((h) => h.shown && h.bench === h.seated), `at their ease, those with a bench are not the ones sat down: ${easy.filter((h) => h.bench !== h.seated).map((h) => h.id)}`);
    want(evening.filter((h) => h.where === 'within').every((h) => !h.shown && h.leaf === 0), 'one abed is still seen, or their door open');
    await standBy('reeve', 2.6);
    await wait(1500);
    await page.screenshot({ path: 'scripts/smoke-households-evening.png' });
    // …and of an evening, a neighbour's greeting is the evening's
    await standBy('wright');
    await wait(1200);
    await page.keyboard.press('KeyE');
    l = await line();
    want(l?.text === W.hello[1].replace('{you}', 'neighbor'), `of an evening he greets with: ${JSON.stringify(l?.text)}`);
    await page.keyboard.press('Escape');
    await until(() => !window.__game.folk.visiting() && window.__game.player.isEnabled(), null, 15000);

    // 7) the night: all within behind shut doors (but the collier, who watches his clamp late); a knock is answered
    //    through the door — by trade from a stranger, by name from a neighbour
    await page.goto(address('&hour=23'), { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && window.__smoke);
    await wait(2500);
    await watchToasts();
    all = await everyone();
    want(all.filter((h) => h.id !== 'collier').every((h) => h.where === 'within' && !h.shown && !h.solid && h.leaf === 0 && h.spot === 'knock'), `at night some are not within: ${all.filter((h) => h.shown).map((h) => h.id)}`);
    want(all.find((h) => h.id === 'collier').where === 'rest', 'the collier is not at his clamp at eleven');
    const knock = async (id) => {
      await page.evaluate((id) => {
        const g = window.__game;
        const h = g.householders.find((x) => x.spec.id === id);
        const p = h.doorFront(1.3);
        g.player.respawn(p.x, p.z);
        g.player.faceToward(h.places.door.x, h.places.door.z);
        g.orbitCam.setView(h.places.door.facing + 0.4, 0.25, 5);
      }, id);
      const offered = await promptOffered();
      await page.keyboard.press('KeyE');
      await wait(500);
      const mid = await one(id);
      await until(() => !window.__game.folk.visiting() && window.__game.player.isEnabled(), null, 15000);
      await wait(400);
      return { offered, mid, after: await one(id), box: await page.evaluate(() => window.__game.folk.talkShown()) };
    };
    let k = await knock('dairy');
    const abed = await page.evaluate(() => window.__game.households.WORDS.dairy.abed);
    want(k.offered.includes('knock at the door'), `a stranger's door reads "${k.offered}"`);
    want(k.mid.visiting && !k.mid.enabled, 'the knock did not take the keys');
    want((await toastsSeen()).includes(`The dairymaid calls through the door: “${abed}”`), `her answer through the door: "${await toastsSeen()}"`);
    want(k.after.enabled && !k.after.shown && k.after.leaf === 0 && k.box === null, 'after the knock: she came out, or a talk began, or the keys were kept');
    k = await knock('wright');
    want(k.offered.includes('knock at Adam’s door'), `a neighbour's door reads "${k.offered}"`);
    want((await toastsSeen()).includes('Adam calls through the door'), `his answer through the door: "${await toastsSeen()}"`);

    // 8) the Proving Ground: its commands keep them out or in, stand him at any door, forget a meeting — and the
    //    true save is not written
    await page.goto(`http://localhost:${PORT}/?smoke=households&test=1${DAY}`, { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && document.getElementById('proving-console'));
    await wait(1500);
    const TRUE = await page.evaluate(() => localStorage.getItem('crownbound_save'));
    const cmd = async (text) => {
      if (await page.evaluate(() => document.getElementById('proving-console').classList.contains('hidden'))) {
        await page.keyboard.press('/');
        await wait(250);
      }
      return page.evaluate((text) => {
        const input = document.querySelector('#proving-console input');
        input.value = text;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const last = document.querySelector('#proving-console .pc-log').lastElementChild;
        return { text: last.textContent, bad: last.className === 'pc-bad' };
      }, text);
    };
    want((await everyone()).every((h) => h.where === 'within'), 'the test world did not keep them in');
    want(!(await cmd('villagers out')).bad, '"villagers out" was refused');
    want(await until(() => window.__game.householders.every((h) => { const st = h.state(); return st.where === 'work' && st.shown && st.settled; }), null, 60000), `"villagers out" did not bring them all out to their work: ${(await everyone()).filter((h) => !h.settled || h.where !== 'work').map((h) => h.id)}`);
    want(!(await cmd('tp potter')).bad && (await cmd('tp nowhere')).bad, '"tp potter" was refused, or "tp nowhere" taken');
    const atPotter = await page.evaluate(() => { const g = window.__game; const d = g.village.doors.potter; return Math.hypot(g.player.pos.x - d.x, g.player.pos.z - d.z); });
    want(atPotter > 3 && atPotter < 6, `"tp potter" stood him ${atPotter.toFixed(1)} from the potter's door`);
    want(!(await cmd('villagers in margery')).bad, '"villagers in margery" was refused');
    want(await until(() => { const h = window.__game.householders.find((x) => x.spec.id === 'dairy').state(); return h.where === 'within' && h.settled && !h.shown && h.leaf === 0; }, null, 60000), '"villagers in margery" did not send the dairymaid in');
    want((await everyone()).filter((h) => h.id !== 'dairy').every((h) => h.shown), '"villagers in margery" sent others in too');
    want(!(await cmd('villagers rest reeve')).bad, '"villagers rest reeve" was refused');
    want(await until(() => { const h = window.__game.householders.find((x) => x.spec.id === 'reeve').state(); return h.where === 'rest' && h.settled && h.seated; }, null, 60000), '"villagers rest reeve" did not sit the reeve on his bench');
    want((await cmd('villagers forget')).bad, '"villagers forget" forgot folk never met');
    want((await cmd('villagers sideways')).bad && (await cmd('villagers in nobody')).bad, 'a word that is no order, or a house that is none, was taken');
    await page.evaluate(() => {
      const g = window.__game;
      g.getState().folk = { potter: { met: '2026-01-01' } };
      g.getState().history.push({ date: '2026-01-01', questText: 'Met Osbert, the potter', statTrained: null, type: 'meeting' });
    });
    want(!(await cmd('villagers forget potter')).bad, '"villagers forget potter" was refused');
    const forgot = await page.evaluate(() => ({ folk: window.__game.getState().folk ?? null, deed: window.__game.getState().history.some((h) => h.type === 'meeting') }));
    want(forgot.folk === null && !forgot.deed, `"villagers forget potter" left ${JSON.stringify(forgot)}`);
    want(!(await cmd('villagers free')).bad, '"villagers free" was refused');
    want((await page.evaluate(() => localStorage.getItem('crownbound_save'))) === TRUE, 'the test world wrote the true save');
    await page.keyboard.press('Escape');
  } else if (scenario === 'voices') {
    // v2's last piece: the folk talk freely. A friend's visit offers "Talk
    // about something else…" while the game's server is in; what he types
    // is answered in character from a charge that knows his day and what he
    // said before; the answer is tidied into the box's lines and remembered;
    // every failure falls back to written words; it pays nothing; the day's
    // replies are counted and capped; the server resting, no free talk.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`voices: ${what}`);
    };
    const line = async (has = '', ms = 20000) => {
      const ok = await page.waitForFunction((w) => { const t = window.__game.folk.talkShown(); return !!t && !t.call && t.written && t.text.includes(w); }, { timeout: ms, polling: 100 }, has).then(() => true, () => false);
      await wait(420);
      return ok ? page.evaluate(() => window.__game.folk.talkShown()) : null;
    };
    const say = async (text) => {
      await page.waitForSelector('[data-talk-input]', { timeout: 8000 }).catch(() => {});
      await wait(450); // the quill is put in his hand a moment late
      await page.$eval('[data-talk-input]', (el, v) => (el.value = v), text);
      await page.keyboard.press('Enter');
    };
    const ended = () => page.waitForFunction(() => !window.__game.folk.visiting(), { timeout: 15000 }).then(() => true, () => false);
    const reqs = () => page.evaluate(() => window.__voiceReqs);
    const purse = () => page.evaluate(() => { const s = window.__game.getState(); return JSON.stringify([s.coins, s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp])]); });
    const ymd = await page.evaluate(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });

    // a save where all three are friends, a name given, and a deed on today's board with its hour and place
    await page.evaluate((ymd) => {
      const s = JSON.parse(localStorage.getItem('crownbound_save'));
      s.name = 'Wat';
      s.folk = { flaxwife: { met: ymd, noticed: ymd }, clerkwife: { met: ymd, noticed: ymd }, farmer: { met: ymd } };
      s.quests.daily = { date: ymd, deeds: [{ text: 'Study for the econ test', completed: false, virtues: ['wis'], plan: 'after class, at the library' }] };
      localStorage.setItem('crownbound_save', JSON.stringify(s));
    }, ymd);
    await page.reload({ waitUntil: WAIT });
    await page.waitForFunction(() => !!window.__game, { timeout: 30000 });
    await wait(2500);
    const before = await purse();

    // 1) Mabel's menu offers free talk
    await page.evaluate(() => window.__game.flaxwife.pin('out', { atOnce: true }));
    await wait(1000);
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    const menu = await line('Wat');
    console.log('her menu:', JSON.stringify(menu?.replies));
    want(menu?.replies?.length === 5 && menu.replies[3] === 'Talk about something else…', `her menu ${JSON.stringify(menu?.replies)}`);

    // 2) the talk opens on a question with a box; what he says is answered from a charge that knows his day
    await page.keyboard.press('Digit4');
    const opens = await line('on your mind');
    want(opens?.asking, `the free talk did not open on a question ${JSON.stringify(opens)}`);
    await say('I have a test tomorrow');
    const first = await line('A test, you say?');
    console.log('her reply:', JSON.stringify(first));
    want(first && !/[*"“”]/.test(first.text) && !first.text.startsWith('Mabel') && first.text.length <= 118 && first.who === 'Mabel', `her reply was not tidied for the box ${JSON.stringify(first)}`);
    let r = (await reqs()).at(-1);
    const sys = String(r?.system ?? '');
    want(sys.startsWith('You are Mabel') && sys.includes('Wat') && sys.includes('Study for the econ test') && sys.includes('after class, at the library') && sys.includes('Brackenley'), 'the charge does not know who she is, his name or his day');
    want(/plain, modern/.test(sys) && !sys.includes('988'), 'the charge lacks its rules (plain speech) or still names the help line');
    want(r?.model === (await page.evaluate(() => window.__game.CONFIG.voices.model)) && r?.thinking?.type === 'disabled' && r?.max_tokens <= 200, `the request ${JSON.stringify({ model: r?.model, thinking: r?.thinking, max: r?.max_tokens })}`);
    want(r?.messages?.length === 1 && r.messages[0].content === 'I have a test tomorrow', 'what he said was not sent as said');
    await page.keyboard.press('Enter');
    const last = await line('tell me how it went');
    want(last?.asking, 'her last line does not carry the box for his next word');
    let st = await page.evaluate(() => window.__game.getState().folk.flaxwife);
    want(st.talk?.length === 1 && st.talk[0].you === 'I have a test tomorrow' && st.talk[0].them.includes('Study tonight') && st.talk[0].date === ymd, `the talk was not remembered ${JSON.stringify(st.talk)}`);
    await page.screenshot({ path: 'scripts/smoke-voices.png' });

    // 3) a second word: this talk's history sent along, and the remembered talk in her charge
    await say('Thanks, Mabel');
    await line('A test, you say?');
    r = (await reqs()).at(-1);
    want(r?.messages?.length === 3 && r.messages[1].role === 'assistant' && String(r.system).includes('he said "I have a test tomorrow"'), 'the talk so far was not carried into the next reply');
    await page.keyboard.press('Enter');
    await line('tell me how it went');

    // 4) the server errs: her written words carry on, and she is back at her questions
    await say('please fail now');
    const lost = await line('lost my thread');
    want(lost?.replies?.length === 5, `a failed reply did not fall back to her questions ${JSON.stringify(lost)}`);
    want((await page.evaluate(() => window.__game.getState().folk.flaxwife.talk.length)) === 2, 'a failed reply was remembered');

    // 5) an empty word ends the free talk; the menu again; goodbye
    await page.keyboard.press('Digit4');
    await line('on your mind');
    await say('');
    const back = await line('Anything else I can do');
    want(back?.replies?.length === 5, `an empty word did not take him back to her questions ${JSON.stringify(back)}`);

    // 6) Esc while she is thinking: the talk ends cleanly, and her late answer is neither said nor kept
    await page.keyboard.press('Digit4');
    await line('on your mind');
    await say('slow down a little');
    const thinking = await page.waitForFunction(() => window.__game.folk.talkShown()?.waiting, { timeout: 8000 }).then(() => true, () => false);
    want(thinking, 'no sign of her thinking while the reply was on its way');
    await page.keyboard.press('Escape');
    want(await ended(), 'Esc while she was thinking did not end the talk');
    await wait(4000);
    want((await page.evaluate(() => window.__game.getState().folk.flaxwife.talk.length)) === 2 && !(await page.evaluate(() => window.__game.folk.talking())), 'her late answer was kept, or opened the box again');
    want((await purse()) === before, 'talking paid or cost something');

    // 7) the day's replies counted on the device
    const spent = await page.evaluate(() => window.__game.voices.spentToday());
    console.log('spent today:', JSON.stringify(spent));
    want(spent.replies === 3 && spent.cents > 0, `the day's replies ${JSON.stringify(spent)}`);

    // 8) Agnes and Roger talk too, each as themself
    await page.evaluate(() => window.__game.clerkwife.pin('out', { atOnce: true }));
    await wait(1200);
    await page.evaluate(() => { window.__game.folk.visitFolk('clerkwife'); });
    const hers = await line('Wat');
    console.log('Agnes’s menu:', JSON.stringify(hers?.replies));
    want(hers?.replies?.length === 6 && hers.replies.includes('Talk about something else…'), `Agnes's menu ${JSON.stringify(hers?.replies)}`);
    await page.screenshot({ path: 'scripts/smoke-voices-agnes.png' });
    await page.keyboard.press('Digit5');
    await line('on your mind');
    await say('How is Walter?');
    await line('A test, you say?');
    want(String((await reqs()).at(-1)?.system).startsWith('You are Agnes') && String((await reqs()).at(-1)?.system).includes('notch nothing'), 'Agnes was not charged as herself');
    await page.keyboard.press('Escape');
    await ended();
    await page.evaluate(() => window.__game.farmer.pin('out', { at: 'rest', atOnce: true }));
    await wait(1500);
    const roger = await page.evaluate(() => window.__game.voices.charge('farmer', { at: 'rest', now: { hour: 19 } }));
    want(roger.startsWith('You are Roger') && /wheat field/.test(roger) && roger.includes('never plough wet ground') && roger.includes('never ask a man his name'), 'Roger is not charged as himself');
    await page.evaluate(() => { window.__game.folk.visitFarmer(); });
    const his = await line('Wat');
    want(his?.replies?.includes('Talk about something else…'), `Roger's menu ${JSON.stringify(his?.replies)}`);
    await page.keyboard.press('Escape');
    await ended();

    // 9) the day's replies spent: free talk is not offered
    await page.evaluate((n) => localStorage.setItem('crownbound_voices_spend', JSON.stringify({ date: window.__game.voices.spentToday().date, replies: n, cents: 1 })), await page.evaluate(() => window.__game.CONFIG.voices.perDay));
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    const capped = await line('Wat');
    want(capped?.replies?.length === 4 && !capped.replies.includes('Talk about something else…'), `offered past the day's limit ${JSON.stringify(capped?.replies)}`);
    await page.keyboard.press('Escape');
    await ended();
    await page.evaluate(() => localStorage.removeItem('crownbound_voices_spend'));

    // 10) the server resting (its day's budget spent: a 429): her written words, no word
    // about any key, and free talk not offered again while it rests
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    await line('Wat');
    await page.keyboard.press('Digit4');
    await line('on your mind');
    await say('resting');
    await line('lost my thread');
    await page.keyboard.press('Escape');
    await ended();
    want(!(await seenToasts()).includes('key'), 'a word about a key was told');
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    const resting = await line('Wat');
    want(resting?.replies?.length === 4 && !resting.replies.includes('Talk about something else…'), `offered while the server rests ${JSON.stringify(resting?.replies)}`);
    await page.keyboard.press('Escape');
    await ended();
  } else if (scenario === 'neural') {
    const cast = await page.evaluate(() => {
      const { voiceOf } = window.__game.speech;
      return ['Mabel', 'A neighbor', 'Roger', 'The farmer', 'Sir Warin', 'Isabel', 'Beatrice',
        'Hob', 'stage:hob', 'Counselor Maren', 'Maren'].map(n => voiceOf(n)?.name);
    });
    console.log('neural voices:', cast);
    if (cast[0] !== cast[1] || cast[2] !== cast[3] || cast[9] !== cast[10] ||
        new Set(cast).size !== 8 || cast.some(v => !v?.startsWith('VCTK'))) errors.push('neural: alias or cast collision');
    await page.keyboard.press('Shift');
    await page.evaluate(() => {
      window.__game.speech.runTalk(async t => {
        await t.say('A neighbor', 'Good morning, neighbor. The flax is coming up well.');
        await t.say('Professor Wren', 'How dare you! I miss my little sister.');
        window.__readBoth = true;
      });
    });
    await page.waitForFunction(() => window.__readBoth || window.__game.folk.talkShown()?.how === 'failed', { timeout: 75000 });
    const result = await page.evaluate(() => ({ ok: !!window.__readBoth, clips: window.__clips, shown: window.__game.folk.talkShown() }));
    console.log('neural playback:', result);
    if (!result.ok || result.clips.length < 3 || result.clips.some(c => !(c.rms > 0.01 && c.rms < 0.2)) ||
        !result.clips.some(c => c.rate === 22050)) errors.push('neural: no audible local synthesis');
    const [angry, sad] = result.clips.filter(c => c.rate === 22050).slice(-2);
    if (!(angry?.rms > sad?.rms * 1.3)) errors.push('neural: the angry phrase should be more forceful than the sad one');
    await page.evaluate(() => {
      window.__clips.length = 0;
      window.__game.speech.runTalk(async t => {
        await t.say('Roger', 'This must stop the instant you skip. This part must never play.');
        window.__skipped = true;
      });
    });
    await page.waitForFunction(() => window.__game.folk.talkShown()?.voiced);
    await new Promise(r => setTimeout(r, 400)); // allow the talk box’s 300 ms key guard to expire
    await page.keyboard.press('e');
    await page.waitForFunction(() => window.__skipped, { timeout: 5000 });
    const before = await page.evaluate(() => window.__clips.length);
    await new Promise(r => setTimeout(r, 2500));
    const after = await page.evaluate(() => window.__clips);
    if (after.length !== before || after.some(c => !c.ended)) errors.push('neural: skipped line started late or kept playing');
  } else if (scenario === 'speech') {
    // Every line said in the speech box is spoken aloud in its speaker's own voice, the box its subtitles (the
    // browser's speaker stood in: the stub above). A line is shown whole at once and moves the talk on by itself
    // once said; E cuts it short; a reply waits for him and cuts the voice; the narrator is not spoken; a sheet of
    // his (talk-held) holds the talk; a hail taken up by the talk is not said twice; each speaker keeps a voice of
    // their sex and age; the real folk speak; the Voices setting turns it off (the box as it was) and on again.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const want = (ok, what) => {
      if (!ok) errors.push(`speech: ${what}`);
    };
    const said = () => page.evaluate(() => window.__said);
    const shown = () => page.evaluate(() => window.__game.folk.talkShown());
    const clear = () => page.evaluate(() => { window.__said = []; window.__cancels = 0; });
    const run = (lines) =>
      page.evaluate((lines) => {
        window.__talkDone = null;
        window.__game.speech
          .runTalk(async (t) => {
            const out = [];
            for (const l of lines) out.push(await t.say(l.who, l.text, l.opts ?? {}));
            return out;
          })
          .then((ok) => (window.__talkDone = { ok }));
      }, lines);
    const done = (ms = 15000) => page.waitForFunction(() => !!window.__talkDone, { timeout: ms, polling: 50 }).then(() => true, () => false);
    const onLine = (has, ms = 8000) => page.waitForFunction((w) => window.__game.folk.talkShown()?.text?.includes(w), { timeout: ms, polling: 30 }, has).then(() => true, () => false);

    want(await page.evaluate(() => window.__game.speech.usable()), 'voices are not usable with &voices=1');

    // 1) three plain lines, three speakers: each spoken whole at once, in a voice of their own, and the talk runs
    //    to its end by itself
    await clear();
    await run([
      { who: 'Mabel', text: 'Good morning, neighbor. The flax is coming up well — see?' },
      { who: 'Roger', text: 'Ground’s fit today. Mind the furrows.' },
      { who: 'The potter', text: 'Clay digs gray and fires red. Every time.' },
    ]);
    want(await onLine('Good morning'), 'the first line never came');
    const first = await shown();
    want(first?.voiced && first.written, `the first line is not spoken and shown whole ${JSON.stringify(first)}`);
    want(await done(), 'the talk did not run to its end by itself');
    let s = await said();
    console.log('spoken:', JSON.stringify(s.map((x) => [x.voice, +x.pitch.toFixed(2), +x.rate.toFixed(2), x.text])));
    want(s.length === 3, `${s.length} lines spoken, not 3`);
    want(s[0]?.text === 'Good morning, neighbor. The flax is coming up well, see?', `the words were not tidied for the voice: ${s[0]?.text}`);
    const woman = /Sonia|Libby|Emily/;
    const man = /Ryan|Thomas|Connor/;
    want(woman.test(s[0]?.voice ?? ''), `Mabel's voice is not a woman's: ${s[0]?.voice}`);
    want(man.test(s[1]?.voice ?? '') && man.test(s[2]?.voice ?? ''), `the men's voices: ${s[1]?.voice}, ${s[2]?.voice}`);
    want(s[1]?.pitch < 0.95 && s[1]?.rate < 0.98, `Roger is not an old man's voice (${s[1]?.pitch}, ${s[1]?.rate})`);
    want(s.every((x) => Math.abs(x.volume - 0.9) < 1e-6), 'the volume is not the setting’s');
    want(s[1].at - s[0].at >= 400 + 500, `the second line came before the first was said and a beat had passed (${Math.round(s[1].at - s[0].at)} ms)`);
    // the same speaker, the same voice, on every line and every load
    const again = await page.evaluate(() => ['Mabel', 'Roger', 'Sir Warin', 'Dame Idonea', 'Isabel', 'Counselor Maren', 'Professor Marsh', 'The miller'].map((w) => window.__game.speech.voiceOf(w)?.name ?? null));
    console.log('voices:', JSON.stringify(again));
    want(again[0] === s[0].voice && again[1] === s[1].voice, 'a speaker’s voice changed between asks');
    want(man.test(again[2]) && woman.test(again[3]) && woman.test(again[4]) && woman.test(again[5]) && woman.test(again[6]) && man.test(again[7]), `the cast's voices ${JSON.stringify(again)}`);

    // 2) E cuts a line short and moves on; a reply waits once said, and choosing one is the answer
    await clear();
    await page.evaluate(() => (window.__speakMs = 3000));
    await run([
      { who: 'Mabel', text: 'This one is long, and you will not wait for me to finish it.' },
      { who: 'Mabel', text: 'Well?', opts: { replies: ['Yes.', 'No.'] } },
    ]);
    await onLine('This one is long');
    await wait(450);
    await page.evaluate(() => (window.__speakMs = 300)); // (the next line said quickly)
    await page.keyboard.press('Enter');
    want(await onLine('Well?', 3000), 'E did not move a spoken line on');
    want((await page.evaluate(() => window.__cancels)) >= 1, 'the voice was not cut short');
    await wait(1800);
    const asked = await shown();
    want(asked?.text === 'Well?' && asked.spoken && asked.replies?.length === 2, `a line with replies did not wait for him ${JSON.stringify(asked)}`);
    await page.keyboard.press('Digit2');
    want(await done(4000), 'the reply did not end the talk');
    want(JSON.stringify(await page.evaluate(() => window.__talkDone)) === '{"ok":true}', 'the talk did not end well');

    // 3) the narrator is not spoken and waits for him; a sheet of his holds a spoken line
    await clear();
    await run([
      { who: '', text: 'He looks at the sky.', opts: { narrate: true } },
      { who: 'Mabel', text: 'Rain by evening.' },
      { who: 'Mabel', text: 'Mark my words.' },
    ]);
    await onLine('He looks at the sky');
    // The narrator is written out one frame at a time. Wait for the last frame
    // before timing the key guard, even when software rendering is slow.
    await page.waitForFunction(() => window.__game.folk.talkShown()?.written);
    await wait(1600);
    want((await shown())?.text === 'He looks at the sky.' && (await said()).length === 0, 'the narrator was spoken, or did not wait');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => {
      if (window.__game.folk.talkShown()?.text !== 'Rain by evening.') return false;
      document.body.classList.add('talk-held');
      return true;
    }, { polling: 30, timeout: 8000 });
    await wait(2000);
    want((await shown())?.text === 'Rain by evening.', 'a spoken line moved on under a sheet of his');
    await page.evaluate(() => document.body.classList.remove('talk-held'));
    want(await onLine('Mark my words', 3000), 'the held line did not move on once the sheet was gone');
    want(await done(), 'the talk did not end');

    // 4) a hail taken up by the talk is said once, not twice
    await clear();
    await page.evaluate(() => window.__game.speech.callOut('Mabel', 'Are you my new neighbor?', { seconds: 0 }));
    await wait(150);
    await run([{ who: 'Mabel', text: 'Are you my new neighbor?', opts: { replies: ['I am.'] } }]);
    await onLine('new neighbor');
    await wait(900);
    s = await said();
    want(s.length === 1, `the hail was said ${s.length} times`);
    await page.keyboard.press('Enter');
    await done(4000);

    // 5) the real folk: Mabel's visit, spoken in her voice
    await page.evaluate(() => {
      const st = JSON.parse(localStorage.getItem('crownbound_save'));
      const d = new Date();
      const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      st.name = 'Wat';
      st.folk = { flaxwife: { met: ymd, noticed: ymd } };
      localStorage.setItem('crownbound_save', JSON.stringify(st));
    });
    await page.reload({ waitUntil: WAIT });
    await page.waitForFunction(() => !!window.__game, { timeout: 30000 });
    await wait(2500);
    await clear();
    await page.evaluate(() => window.__game.flaxwife.pin('out', { atOnce: true }));
    await wait(1000);
    await page.evaluate(() => { window.__game.folk.visitHer(); });
    want(await page.waitForFunction(() => window.__game.folk.talkShown()?.text?.includes('Wat'), { timeout: 20000 }).then(() => true, () => false), 'Mabel’s greeting never came');
    await wait(900);
    s = await said();
    const greet = await shown();
    console.log('mabel said:', JSON.stringify(s.map((x) => [x.voice, x.text])));
    want(s.length >= 1 && woman.test(s.at(-1).voice) && greet?.voiced && s.at(-1).text.includes('Wat'), `Mabel’s greeting was not spoken in her voice ${JSON.stringify(s)}`);
    await page.keyboard.press(`Digit${greet?.replies?.length ?? 4}`); // goodbye
    await page.waitForFunction(() => !window.__game.folk.visiting(), { timeout: 15000 }).catch(() => {});
    await wait(1200);

    // 6) the Voices setting: in the settings, and off → the box as it was (written out, nothing spoken)
    await page.evaluate(() => window.__game.openPanel('settings'));
    await page.waitForFunction(() => window.__game.openPanelId() === 'settings', { timeout: 8000 }).catch(() => {});
    want(!!(await page.$('[data-voices-section]')), 'the settings have no Voices section');
    const kinds = await page.$eval('[data-voice-kinds]', (el) => el.textContent).catch(() => '');
    console.log('voices line:', kinds);
    want(/3 women’s voices and 3 men’s voices/.test(kinds), `the settings do not say what the browser has: ${kinds}`);
    await page.click('[data-voices="off"]');
    want((await page.evaluate(() => localStorage.getItem('crownbound_voices'))) === 'off', 'Subtitles only was not kept');
    want(!(await page.$('[data-voice-volume]')), 'the volume still shows with the voices off');
    await page.screenshot({ path: 'scripts/smoke-speech-settings.png' });
    await wait(350);
    await page.keyboard.press('Escape');
    await wait(500);
    await clear();
    await run([{ who: 'Mabel', text: 'Now you read me, the old way.' }]);
    await onLine('the old way');
    await page.waitForFunction(() => window.__game.folk.talkShown()?.written);
    const quiet = await shown();
    want(!quiet?.voiced && (await said()).length === 0, `a line was spoken with the voices off ${JSON.stringify(quiet)}`);
    await wait(1500);
    want((await shown())?.text === 'Now you read me, the old way.', 'with the voices off a line moved on by itself');
    await page.keyboard.press('Enter');
    await done(4000);
    await page.evaluate(() => localStorage.setItem('crownbound_voices', 'on'));
    await clear();
    await run([{ who: 'Mabel', text: 'And now you hear me again.' }]);
    await done();
    want((await said()).length === 1, 'turned back on, the voice did not speak');
    // …and the settings with them on: the volume, the sample and "Move on by itself"
    await page.evaluate(() => window.__game.openPanel('settings'));
    await page.waitForSelector('[data-voice-volume]', { timeout: 8000 }).catch(() => {});
    want(!!(await page.$('[data-voice-volume]')) && !!(await page.$('[data-voice-sample]')) && !!(await page.$('[data-voice-auto="on"].chosen')), 'the settings with the voices on lack the volume, the sample or the choice to move on');
    await page.$eval('[data-voices-section]', (el) => el.scrollIntoView({ block: 'center' }));
    await page.screenshot({ path: 'scripts/smoke-speech-on.png' });
    await clear();
    await page.click('[data-voice-sample]');
    await page.waitForFunction(() => window.__said.length >= 4, { timeout: 15000 }).catch(() => {});
    s = await said();
    console.log('the sample:', JSON.stringify(s.map((x) => x.voice)));
    want(s.length === 4 && woman.test(s[0].voice) && man.test(s[1].voice) && man.test(s[2].voice) && woman.test(s[3].voice), `Hear the village did not give four voices in turn ${JSON.stringify(s.map((x) => x.voice))}`);
    await clear();
    await page.click('[data-voice-emotions]');
    await page.waitForFunction(() => window.__said.length >= 4, { timeout: 15000 });
    s = await said();
    want(s.length === 4 && new Set(s.map(x => x.voice)).size === 1 && new Set(s.map(x => x.pitch)).size === 4 &&
      s[1].rate > s[3].rate && s[2].pitch > s[3].pitch, 'Mabel should keep her voice but change delivery across four moods');
    await page.evaluate(() => window.__game.closePanel());
  } else if (scenario === 'journal') {
    // The journal (2026-12-12): the Quest Board's post and the settings' button are
    // gone; the journal is the Esc panel's third tab, Journal (J and E open nothing of
    // it, since the same evening); four pages — Deeds (the board as it was), Daily Journal, Sleep, The Vow — and the ledger on the wall
    // and the candle open its Sleep and Vow pages. On the Sleep page a plan is written
    // (in bed by, up by); once a night's planned waking has passed, the next time the
    // game is open the journal opens itself there and asks whether it was kept — in
    // bed on time? up on time? (for a no, roughly when) — or "I don't remember". It is
    // asked once, written into the sleep log, and pays nothing: no XP, coins, stamina,
    // streak or history. The cot marks no night (the house scenario checks that).
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`journal: ${what}`);
    };
    const which = () => page.evaluate(() => window.__game.openPanelId());
    const pageOf = () => page.evaluate(() => window.__game.openJournalPage());
    const ledger = () =>
      page.evaluate(() => {
        const s = window.__game.getState();
        return { coins: s.coins, xp: Object.values(s.stats).map((v) => `${v.level}:${v.xp}`).join(), history: s.history.length, streak: s.streak.current, stamina: s.stamina.current };
      });

    // 1) no post, no button: Esc and the Journal tab open the journal on its Deeds page, where he stands
    await page.evaluate(() => window.__game.player.respawn(4, -0.5)); // where the Quest Board stood
    await wait(800);
    const bare = await page.evaluate(() => ({
      layout: 'questBoard' in window.__game.layout.LAYOUT,
      prompt: document.getElementById('interact-prompt').classList.contains('hidden') ? '' : document.getElementById('interact-prompt').textContent,
      sleep: window.__game.getState().sleep,
    }));
    want(!bare.layout && !bare.prompt, `the Quest Board's post still stands (${JSON.stringify(bare)})`);
    want(!bare.sleep.plan && !bare.sleep.retiredAt && bare.sleep.log.length === 0, `a blank save's sleep ${JSON.stringify(bare.sleep)}`);
    await page.keyboard.press('Escape');
    await until(() => window.__game.openPanelId() === 'settings');
    await page.click('#settings-body [data-tab="journal"]');
    want(await until(() => window.__game.openPanelId() === 'journal'), `the Journal tab opened "${await which()}", not the journal`);
    const first = await page.evaluate(() => ({
      title: document.querySelector('#journal-panel h1').textContent,
      tabs: [...document.querySelectorAll('#journal-tabs [data-journal-page]')].map((t) => `${t.dataset.journalPage}${t.classList.contains('chosen') ? '*' : ''}`).join(),
      calendar: !!document.querySelector('#journal-body [data-cal]'),
      weekly: document.getElementById('journal-body').textContent.includes('Weekly Bounty'),
      enabled: window.__game.player.isEnabled(),
    }));
    console.log('the journal:', JSON.stringify(first));
    want(first.title === 'Journal' && first.tabs === 'deeds*,diary,sleep,vow', `the journal opened as ${JSON.stringify(first)}`);
    want(first.calendar && first.weekly && !first.enabled, 'the Deeds page is not the board (or the keys were left his)');
    await setDeed('Journal run', { hour: 7, where: 'the park' });
    want((await page.evaluate(() => window.__game.getState().quests.daily.deeds[0]?.text)) === 'Journal run', 'a deed set in the journal was not kept');

    // 2) the Sleep page with no plan: the form, filled with the config's times
    await page.click('#journal-tabs [data-journal-page="sleep"]');
    await wait(300);
    const form = await page.evaluate(() => ({
      page: window.__game.openJournalPage(),
      ask: !!document.querySelector('#journal-body [data-sleep-ask]'),
      bed: document.querySelector('#journal-body [data-sleep-bed-input]')?.value,
      wake: document.querySelector('#journal-body [data-sleep-wake-input]')?.value,
      hours: document.querySelector('#journal-body [data-sleep-hours]')?.textContent,
      none: /No nights written yet/.test(document.querySelector('#journal-body [data-sleep-nights]')?.textContent ?? ''),
      xp: /earns no XP/.test(document.getElementById('journal-body').textContent),
      C: window.__game.CONFIG.sleep,
    }));
    console.log('the Sleep page:', JSON.stringify(form));
    want(form.page === 'sleep' && !form.ask && form.none, `the Sleep page with no plan ${JSON.stringify(form)}`);
    want(form.bed === form.C.bed && form.wake === form.C.wake && /8 hours of sleep/.test(form.hours), `the plan's form ${JSON.stringify(form)}`);
    want(form.xp, 'the Sleep page does not say it earns no XP');
    // the plan written: 22:30 → 06:30, nothing paid, and no question tonight about last night
    const before = await ledger();
    await fill('#journal-body [data-sleep-bed-input]', '22:30');
    await fill('#journal-body [data-sleep-wake-input]', '06:30');
    await page.click('#journal-body [data-sleep-set]');
    await wait(300);
    const planned = await page.evaluate(() => ({ plan: window.__game.getState().sleep.plan, asks: window.__game.sleep.asks(), text: document.querySelector('#journal-body [data-sleep-plan]')?.textContent ?? '' }));
    console.log('the plan:', JSON.stringify(planned));
    want(planned.plan?.bed === '22:30' && planned.plan?.wake === '06:30' && !!planned.plan?.set, `the plan was not written ${JSON.stringify(planned.plan)}`);
    want(!planned.asks, 'a plan written today asked about a night before it');
    want(/10:30 PM/.test(planned.text) && /6:30 AM/.test(planned.text) && /Change it/.test(planned.text), `the plan reads "${planned.text}"`);
    want(JSON.stringify(await ledger()) === JSON.stringify(before), 'writing a sleep plan paid or took something');

    // 3) The Vow page, then Esc shuts the journal and the Journal tab opens it again on Deeds
    await page.click('#journal-tabs [data-journal-page="vow"]');
    await wait(300);
    want((await pageOf()) === 'vow' && (await page.evaluate(() => !!document.querySelector('#journal-body [data-vow-setup]'))), 'The Vow page does not offer a vow to swear');
    await page.keyboard.press('Escape');
    await wait(400);
    want((await which()) === null && (await page.evaluate(() => window.__game.player.isEnabled())), `Esc over the journal left "${await which()}"`);
    await page.keyboard.press('Escape');
    await until(() => window.__game.openPanelId() === 'settings');
    await page.click('#settings-body [data-tab="journal"]');
    await until(() => window.__game.openPanelId() === 'journal');
    want((await pageOf()) === 'deeds', `the Journal tab opened the journal on "${await pageOf()}", not Deeds`);
    await page.keyboard.press('Escape');
    await wait(400);
    want((await which()) === null, `Esc over the journal left "${await which()}"`);
    // J and E with nothing near open nothing; the ledger and the candle open their pages
    await page.keyboard.press('KeyJ');
    await wait(500);
    want((await which()) === null, `J opened "${await which()}"`);
    await page.keyboard.press('KeyE');
    await wait(500);
    want((await which()) === null, `E with nothing near opened "${await which()}"`);
    await page.evaluate(() => window.__game.openPanel('ledger'));
    want((await which()) === 'journal' && (await pageOf()) === 'sleep', `the ledger opened "${await which()}/${await pageOf()}"`);
    await page.keyboard.press('Escape');
    await wait(300);
    await page.evaluate(() => window.__game.openPanel('vow'));
    want((await which()) === 'journal' && (await pageOf()) === 'vow', `the candle opened "${await which()}/${await pageOf()}"`);
    await page.keyboard.press('Escape');
    await wait(300);

    // 4) the plan as if written three days ago: the next load, the journal opens itself
    //    on the Sleep page and asks about the last night whose waking has passed
    await page.evaluate(() => {
      const g = window.__game;
      const copy = JSON.parse(g.exportSave());
      copy.sleep.plan.set = new Date(Date.now() - 3 * 864e5).toISOString();
      g.importSave(JSON.stringify(copy));
    });
    await page.reload({ waitUntil: WAIT });
    await until(() => window.__game && window.__game.sleep, null, 20000);
    const opened = await until(() => window.__game.openPanelId() === 'journal' && window.__game.openJournalPage() === 'sleep' && !!document.querySelector('#journal-body [data-sleep-ask]'), null, 20000);
    const q = await page.evaluate(() => ({
      asks: window.__game.sleep.asks(),
      night: document.querySelector('#journal-body [data-sleep-ask]')?.dataset.sleepAsk,
      text: document.querySelector('#journal-body [data-sleep-ask]')?.textContent.replace(/\s+/g, ' ') ?? '',
      save: document.querySelector('#journal-body [data-sleep-save]')?.disabled,
    }));
    console.log('the question:', JSON.stringify(q));
    want(opened, 'the journal did not open itself on the Sleep page to ask about the night');
    want(q.asks && q.night === q.asks.night && /In bed by 10:30 PM\?/.test(q.text) && /Up by 6:30 AM\?/.test(q.text), `the question reads "${q.text}"`);
    want(q.save === true, 'Save was offered before both questions were answered');
    await page.screenshot({ path: 'scripts/smoke-journal-sleep.png' });

    // 5) in bed on time, up late (about 7:15): written as half kept, and nothing paid
    const before2 = await ledger();
    await page.click('#journal-body [data-sleep-bed="yes"]');
    await page.click('#journal-body [data-sleep-wake="no"]');
    await wait(200);
    want(await page.evaluate(() => !!document.querySelector('#journal-body [data-sleep-wake-at]') && !document.querySelector('#journal-body [data-sleep-bed-at]')), 'a "no" did not ask roughly when (or a "yes" did)');
    await fill('#journal-body [data-sleep-wake-at]', '07:15');
    await page.click('#journal-body [data-sleep-save]');
    await wait(400);
    const told = await page.evaluate(() => {
      const s = window.__game.getState().sleep;
      const n = s.log[s.log.length - 1];
      return {
        n,
        asked: s.asked,
        wakeAt: n?.wake ? [new Date(n.wake).getHours(), new Date(n.wake).getMinutes()].join(':') : null,
        bedAt: n?.bed ? [new Date(n.bed).getHours(), new Date(n.bed).getMinutes()].join(':') : null,
        asks: window.__game.sleep.asks(),
        ask: !!document.querySelector('#journal-body [data-sleep-ask]'),
        kept: document.querySelector('#journal-body [data-sleep-kept]')?.textContent,
        row: document.querySelector('#journal-body [data-sleep-nights] .deed')?.textContent.replace(/\s+/g, ' ') ?? '',
      };
    });
    console.log('answered:', JSON.stringify(told));
    want(told.n?.night === q.night && told.n.bedOk === true && told.n.wakeOk === false && told.n.verdict === 'partly', `the night written ${JSON.stringify(told.n)}`);
    want(told.bedAt === '22:30' && told.wakeAt === '7:15', `the night's times ${told.bedAt} → ${told.wakeAt}`);
    want(told.asked === q.night && !told.asks && !told.ask, 'the night was asked again after it was answered');
    want(told.kept === '0 of 1 night' && /half kept/.test(told.row) && /up 7:15/.test(told.row), `the nights read "${told.kept}" / "${told.row}"`);
    want(JSON.stringify(await ledger()) === JSON.stringify(before2), 'answering about a night paid or took something');
    want(/half the plan kept/.test(await seenToasts()), 'answering was not told');
    // shut, then the next look and a reload: not asked again
    await page.keyboard.press('Escape');
    await wait(3500);
    want((await which()) === null, `the journal opened itself again (${await which()}/${await pageOf()})`);
    await page.reload({ waitUntil: WAIT });
    await until(() => window.__game && window.__game.sleep, null, 20000);
    await wait(5000);
    want((await which()) === null, 'a reload asked about the same night again');

    // 6) "I don't remember": the night passed over, nothing written
    await page.evaluate(() => {
      const g = window.__game;
      const copy = JSON.parse(g.exportSave());
      copy.sleep.log = [];
      delete copy.sleep.asked;
      g.importSave(JSON.stringify(copy));
    });
    await page.reload({ waitUntil: WAIT });
    await until(() => window.__game && window.__game.sleep, null, 20000);
    want(await until(() => !!document.querySelector('#journal-body [data-sleep-pass]'), null, 20000), 'the question was not asked afresh');
    await page.click('#journal-body [data-sleep-pass]');
    await wait(300);
    const passed = await page.evaluate(() => ({ s: window.__game.getState().sleep, asks: window.__game.sleep.asks(), ask: !!document.querySelector('#journal-body [data-sleep-ask]') }));
    want(passed.s.log.length === 0 && !!passed.s.asked && !passed.asks && !passed.ask, `"I don't remember" ${JSON.stringify(passed)}`);

    // 7) the plan changed (23:00 → 07:00) and taken away
    await page.click('#journal-body [data-sleep-edit]');
    await wait(200);
    await fill('#journal-body [data-sleep-bed-input]', '23:00');
    await fill('#journal-body [data-sleep-wake-input]', '07:00');
    await page.click('#journal-body [data-sleep-set]');
    await wait(300);
    const changed = await page.evaluate(() => window.__game.getState().sleep.plan);
    want(changed?.bed === '23:00' && changed?.wake === '07:00', `the plan was not changed ${JSON.stringify(changed)}`);
    await page.click('#journal-body [data-sleep-clear]');
    await wait(300);
    want(!(await page.evaluate(() => window.__game.getState().sleep.plan)) && (await page.evaluate(() => !!document.querySelector('#journal-body [data-sleep-set]'))), 'the plan was not taken away');

    // 8) a night logged by hand, with no plan (2026-12-16, the owner: "make sure I can log my sleep in the sleep
    // tab"): last night 11:45 PM to 7:30 AM; then the night before it, judged against a plan written since, and
    // last night written again (replaced, not doubled); the log kept in the order of its nights; nothing paid
    const statsBefore = await page.evaluate(() => JSON.stringify(window.__game.getState().stats));
    want(await until(() => !!document.querySelector('#journal-body [data-sleep-log-save]'), null, 8000), 'no "Log a night" on the Sleep page');
    const logNight = async (back, bed, wake) => {
      await page.evaluate((b) => {
        const sel = document.querySelector('#journal-body [data-sleep-log-night]');
        sel.selectedIndex = b - 1;
        sel.dispatchEvent(new Event('change'));
      }, back);
      await fill('#journal-body [data-sleep-log-bed]', bed);
      await fill('#journal-body [data-sleep-log-wake]', wake);
      await page.click('#journal-body [data-sleep-log-save]');
      await wait(300);
    };
    await logNight(1, '23:45', '07:30');
    const hand = await page.evaluate(() => ({ log: window.__game.getState().sleep.log, row: document.querySelector('#journal-body [data-sleep-nights]')?.textContent ?? '' }));
    want(hand.log.length === 1 && hand.log[0].verdict === 'logged' && !hand.log[0].plan && /7h 45m/.test(hand.row) && /logged/.test(hand.row), `the night logged with no plan ${JSON.stringify(hand)}`);
    await page.click('#journal-body [data-sleep-set]');
    await wait(300);
    await logNight(2, '22:15', '06:15');
    await logNight(1, '00:30', '06:00');
    const twice = await page.evaluate(() => ({ log: window.__game.getState().sleep.log.map((n) => [n.night, n.verdict]), kept: document.querySelector('#journal-body [data-sleep-kept]')?.textContent ?? '' }));
    want(twice.log.length === 2 && twice.log[0][1] === 'kept' && twice.log[1][1] === 'partly' && twice.log[0][0] < twice.log[1][0] && /1 of 2/.test(twice.kept), `two nights logged against the plan ${JSON.stringify(twice)}`);
    want((await page.evaluate(() => JSON.stringify(window.__game.getState().stats))) === statsBefore, 'logging a night paid something');
    await page.keyboard.press('Escape');
    await wait(300);
    // nothing of the sleep tool in the history, ever
    want(!(await page.evaluate(() => window.__game.getState().history.some((h) => h.type === 'sleep'))), 'a night was written into the history');
  } else if (scenario === 'vow') {
    // The Vow (the candle on the hovel's shelf): offered at the candle, sworn
    // (no words refused; days already kept counted), the days marked, a slip
    // looked at the next morning, the candle lit (what came before, where,
    // what instead), burned down by the clock and given in to, an if-then plan,
    // the pattern, sleep and coin side by side, Agnes asking after the coin —
    // and nothing paid or taken, nothing in the history, nothing in a copy
    // unless asked, a copy restored without it leaving it be; How to Play, and
    // the test world's `vow` command with the true save unchanged.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 200 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`vow: ${what}`);
    };
    const ymd = (n) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    const today = ymd(0);
    const yesterday = ymd(-1);
    const vow = () => page.evaluate(() => JSON.parse(JSON.stringify(window.__game.getState().vow ?? null)));
    const purse = () =>
      page.evaluate(() => {
        const s = window.__game.getState();
        return { coins: s.coins, xp: Object.values(s.stats).map((v) => `${v.level}/${v.xp}`).join(), streak: s.streak.current, history: s.history.length };
      });
    const shown = (sel) => page.evaluate((sel) => !!document.querySelector(sel), sel);
    const text = (sel) => page.evaluate((sel) => document.querySelector(sel)?.textContent.replace(/\s+/g, ' ').trim() ?? '', sel);
    const click = async (sel) => {
      await page.click(sel);
      await wait(200);
    };
    const type = async (sel, words) => {
      await page.click(sel);
      await page.keyboard.down('Control');
      await page.keyboard.press('KeyA'); // (what is in the box already goes: a number box has no triple-click select)
      await page.keyboard.up('Control');
      await page.type(sel, words);
    };
    const candle = () =>
      page.evaluate(() => {
        const hud = document.getElementById('hud-candle');
        return { flame: window.__game.vow.candle.flame.visible, hud: hud.classList.contains('hidden') ? '' : hud.textContent };
      });
    const before = await purse();

    // 1) the candle on the shelf, unlit, and offered from the floor before it
    want(!(await candle()).flame, 'the candle is lit on a blank save');
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -8.5; // local (0.5, -0.85): the floor before the pot shelf's end
      g.player.pos.z = 1.15;
    });
    const offered = await promptOffered();
    want(offered.includes('the vow candle'), `the candle was not offered ("${offered}")`);
    await page.keyboard.press('KeyE');
    await wait(500);
    want(await shown('#journal-panel:not(.hidden) [data-vow-setup]'), 'E at the candle did not open the vow, to be sworn');
    want((await text('[data-vow-caution]')).includes('doctor'), 'no word of caution about drink or pills');

    // 2) sworn: no words refused; then words, three days already kept, a cost
    await click('[data-vow-swear]');
    want((await vow()) === null, 'a vow with no words was sworn');
    await type('[data-vow-text]', 'the old habit');
    await type('[data-vow-back]', '3');
    await type('[data-vow-cost]', '8');
    await click('[data-vow-swear]');
    let v = await vow();
    want(v && v.text === 'the old habit' && v.limit === 0 && v.begun === ymd(-3) && v.cost === 8 && [-3, -2, -1].every((n) => v.days[ymd(n)] === 0), `the vow sworn ${JSON.stringify(v)}`);
    want((await text('[data-vow-total]')).startsWith('3 days kept in all'), `the count reads "${await text('[data-vow-total]')}"`);
    want((await text('[data-vow-words]')).includes('the old habit'), 'the panel does not say its words');

    // 2b) a click on its words renames it: an empty name refused, the days kept unchanged
    await click('[data-vow-words]');
    want(!!(await page.$('[data-vow-rename-input]')), 'a click on the vow offers no rename');
    await page.$eval('[data-vow-rename-input]', (el) => { el.value = ''; el.dispatchEvent(new Event('input')); });
    await click('[data-vow-rename-save]');
    want((await vow()).text === 'the old habit', 'an empty name renamed the vow');
    await page.$eval('[data-vow-rename-input]', (el) => { el.value = 'late-night scrolling'; el.dispatchEvent(new Event('input')); });
    await click('[data-vow-rename-save]');
    v = await vow();
    want(v.text === 'late-night scrolling' && v.begun === ymd(-3) && [-3, -2, -1].every((n) => v.days[ymd(n)] === 0), `the vow renamed ${JSON.stringify(v)}`);
    want((await text('[data-vow-words]')).includes('late-night scrolling') && !(await page.$('[data-vow-rename-input]')), 'the new name is not shown');
    await click('[data-vow-words]');
    await click('[data-vow-rename-cancel]');
    want((await vow()).text === 'late-night scrolling', 'Cancel changed the name');
    await page.evaluate(() => window.__game.editVow?.({ text: 'the old habit' }));
    if ((await vow()).text !== 'the old habit') {
      await click('[data-vow-words]');
      await page.$eval('[data-vow-rename-input]', (el) => { el.value = 'the old habit'; el.dispatchEvent(new Event('input')); });
      await click('[data-vow-rename-save]');
    }
    want((await vow()).text === 'the old habit', 'the vow could not be renamed back');

    // 3) the last seven days: three before it began, three kept, today in hand
    const seals = await page.evaluate(() => [...document.querySelectorAll('[data-vow-day]')].map((b) => ({ d: b.dataset.vowDay, off: b.disabled, cls: b.className })));
    want(seals.length === 7 && seals.filter((x) => x.off).length === 3 && seals.filter((x) => x.cls.includes(' kept')).length === 3, `the seven days ${JSON.stringify(seals)}`);
    want(seals.at(-1)?.d === today && seals.at(-1)?.cls.includes('picked'), 'today is not the day in hand');
    await click('[data-vow-kept]');
    want((await vow()).days[today] === 0, 'today was not marked kept');

    // 4) yesterday slipped: nothing taken, the kept days still kept, and looked at
    await click(`[data-vow-day="${yesterday}"]`);
    await click('[data-vow-slipped]');
    v = await vow();
    want(v.days[yesterday] === 1 && v.slips.length === 1 && v.slips[0].date === yesterday && !v.slips[0].seen, `yesterday's slip ${JSON.stringify(v.slips)}`);
    want((await text('[data-vow-total]')).startsWith('3 days kept'), `a slip took a kept day back ("${await text('[data-vow-total]')}")`);
    want((await seenToasts()).includes('Nothing is taken'), 'no word that nothing is taken');
    want(await shown('[data-slip]'), 'yesterday’s slip is not there to be looked at');
    want((await text('.vow-stands')).includes('3 days you have kept still count'), `the slip's words "${await text('.vow-stands')}"`);
    await click('[data-slip-tag="tired"]');
    want((await text('[data-slip-hint]')).includes('tiredness'), 'no thing to try for tiredness');
    await page.screenshot({ path: 'scripts/smoke-vow-slip.png' });
    await click('[data-slip-done]');
    v = await vow();
    want(v.slips[0].seen && v.slips[0].before?.join() === 'tired' && !(await shown('[data-slip]')), `the slip looked at ${JSON.stringify(v.slips)}`);

    // 5) the pull: the candle lit, on the shelf and under the streak; what came before it, where, what instead
    await click('[data-light]');
    await page.evaluate(() => window.__game.vow.step());
    v = await vow();
    let c = await candle();
    want(v.candle && v.urges.length === 1 && c.flame && c.hud.includes('10 min') && (await shown('[data-candle]')), `the candle lit ${JSON.stringify({ candle: v.candle, c })}`);
    await click('[data-urge-tag="bored"]');
    await click('[data-urge-where]');
    await click('[data-urge-instead]');
    v = await vow();
    const u = v.urges[0];
    want(u.before?.join() === 'bored' && u.where && u.instead && v.instead[0] === u.instead, `what was said of the pull ${JSON.stringify(u)}`);
    want((await text('[data-candle]')).includes('Breathe in'), 'no breath to keep while it burns');
    await page.screenshot({ path: 'scripts/smoke-vow-candle.png' });
    // …and on the shelf, burning (the panel shut: the candle burns on)
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      const g = window.__game;
      g.player.pos.x = -9.05; // a step along the shelf from it, so his head does not hide it
      g.player.facing = Math.PI; // turned to the -z wall and its shelf
      g.orbitCam.setView(0.35, 0.05, 1.5);
    });
    await wait(1500);
    want((await vow()).candle, 'shutting the panel put the candle out');
    await page.screenshot({ path: 'scripts/smoke-vow-shelf.png' });
    await page.evaluate(() => window.__game.openPanel('vow'));
    await wait(300);

    // 6) burned down by the clock: out, it passed, the word said, the shelf and the HUD dark, the panel turned
    await page.evaluate(() => {
      const g = window.__game;
      g.getState().vow.candle.lit = new Date(Date.now() - 11 * 60000).toISOString();
      g.vow.step();
    });
    v = await vow();
    c = await candle();
    want(!v.candle && v.urges[0].outcome === 'passed' && !c.flame && c.hud === '', `the candle burned down ${JSON.stringify({ candle: v.candle, outcome: v.urges[0].outcome, c })}`);
    want((await seenToasts()).includes('burned down'), 'no word when the candle burned down');
    want(await until(() => document.querySelector('[data-last-candle]')?.textContent.includes('passed'), null, 6000), 'the panel did not turn to the candle gone out');

    // 7) lit again, and given in to: a use today, so today a slip (looked at tomorrow, not now)
    await click('[data-light]');
    await click('[data-candle-gave]');
    v = await vow();
    want(v.urges[1]?.outcome === 'gave' && v.days[today] === 1 && v.slips.some((s) => s.date === today) && !(await shown('[data-slip]')), `given in ${JSON.stringify({ urges: v.urges, today: v.days[today], slips: v.slips })}`);

    // 8) an if-then plan: none refused, then one tapped together
    await page.click('[data-fold="plans"] summary');
    await wait(250);
    await click('[data-vplan-save]');
    want((await vow()).plans.length === 0, 'an empty plan was made');
    await click('[data-vplan-chip="when"]');
    await click('[data-vplan-chip="where"]');
    await click('[data-vplan-chip="then"]');
    await click('[data-vplan-save]');
    v = await vow();
    want(v.plans.length === 1 && v.plans[0].when && v.plans[0].where && v.plans[0].then && (await text('[data-vow-plan="0"]')).startsWith('If '), `the plan ${JSON.stringify(v.plans)}`);
    want(await shown('[data-fold="plans"][open]'), 'the plans fold shut itself on a fresh page');

    // 9) the pattern, once there is enough to read
    await page.evaluate(() => {
      const vw = window.__game.getState().vow;
      for (const [h, m] of [[23, 0], [23, 30], [1, 0]]) {
        const d = new Date();
        d.setHours(h, m, 0, 0);
        vw.urges.push({ at: d.toISOString(), before: ['tired'], where: 'in my room', outcome: 'passed' });
      }
    });
    await page.evaluate(() => window.__game.openPanel('vow'));
    await page.click('[data-fold="pattern"] summary');
    await wait(250);
    const pat = await text('[data-vow-pattern]');
    want(pat.includes('late at night') && pat.includes('when tired') && pat.includes('Candles lit'), `the pattern reads "${pat}"`);

    // 10) sleep and coin, side by side: two nights after kept days (8 h), two after the slip (5 h); two clean days at 8
    await page.evaluate((d) => {
      const s = window.__game.getState();
      const at = (day, h) => {
        const [y, m, dd] = day.split('-').map(Number);
        return new Date(y, m - 1, dd, h, 0).toISOString();
      };
      s.sleep.log.push(
        { bed: at(d.m3, 23), wake: at(d.m2, 7), verdict: 'dawn' },
        { bed: at(d.m2, 22), wake: at(d.m1, 6), verdict: 'dawn' },
        { bed: at(d.m1, 23), wake: at(d.t, 4), verdict: 'late' },
        { bed: at(d.t, 1), wake: at(d.t, 6), verdict: 'late' }
      );
    }, { m3: ymd(-3), m2: ymd(-2), m1: yesterday, t: today });
    await page.evaluate(() => window.__game.openPanel('vow'));
    await page.click('[data-fold="side"] summary');
    await wait(250);
    const side = await text('[data-fold="side"]');
    want(side.includes('8 h a night · 2 nights') && side.includes('5 h a night · 2 nights') && side.includes('3 h more'), `sleep side by side: "${side}"`);
    want((await text('[data-vow-coin]')).startsWith('16 · 2 clean days at 8'), `the coin it kept: "${await text('[data-vow-coin]')}"`);
    await page.screenshot({ path: 'scripts/smoke-vow.png' });
    const tr0 = await page.evaluate(() => window.__game.getState().treasury.current);
    await click('[data-vow-putby]');
    const tr = await page.evaluate(() => {
      const t = window.__game.getState().treasury;
      return { current: t.current, last: t.log.at(-1) };
    });
    v = await vow();
    want(tr.current === tr0 + 16 && tr.last?.kind === 'save' && tr.last.amount === 16 && tr.last.note === 'kept by the vow' && v.putBy === 16 && !(await shown('[data-vow-putby]')), `put by ${JSON.stringify({ tr, putBy: v.putBy })}`);

    // 11) Agnes asks after the rest, once a day — "your vow", never its words
    await page.evaluate((y) => window.__game.vow.markVowDay(y, 0), yesterday); // yesterday kept after all: one clean day more
    const agnes = await page.evaluate(async (today) => {
      const g = window.__game;
      g.getState().folk = { ...(g.getState().folk ?? {}), clerkwife: { met: today } };
      const said = [];
      const sayer = (plan) => async (who, line, opts = {}) => {
        said.push(line);
        const a = plan.shift();
        if (opts.replies) return a === 'bye' ? opts.replies.length - 1 : a;
        if (opts.ask) return opts.ask.clean ? opts.ask.clean(a) : a;
        return undefined;
      };
      await g.vow.agnesVisit({ say: sayer([0, 'bye']), pause: async () => {} }, { at: 'bench', now: { hour: 19 } });
      const first = [...said];
      said.length = 0;
      await g.vow.agnesVisit({ say: sayer(['bye']), pause: async () => {} }, { at: 'bench', now: { hour: 19 } });
      return { first, second: [...said], last: g.getState().treasury.log.at(-1), putBy: g.getState().vow.putBy };
    }, today);
    console.log('agnes:', JSON.stringify(agnes));
    want(agnes.first[0]?.includes('Your vow kept 8') && agnes.first[1]?.includes('Cut: 8 put aside') && agnes.last?.amount === 8 && agnes.putBy === 24, `Agnes and the coin ${JSON.stringify(agnes)}`);
    want(!agnes.second[0]?.includes('vow') && !JSON.stringify(agnes).includes('old habit'), `Agnes asked twice in a day, or said its words ${JSON.stringify(agnes.second)}`);

    // 12) cut down instead: rewritten to no more than 3 a week — its days kept, the stepper
    await page.evaluate(() => window.__game.openPanel('vow'));
    await page.click('[data-fold="self"] summary');
    await wait(250);
    want((await text('[data-vow-privacy]')).includes('never sent to the Sage'), 'no word of where the vow goes and does not');
    await click('[data-vow-rewrite]');
    await click('[data-vow-kind="limit"]');
    await type('[data-vow-limit]', '3');
    await click('[data-vow-swear]');
    v = await vow();
    want(v.limit === 3 && v.text === 'the old habit' && v.days[ymd(-3)] === 0 && !v.slips.some((s) => s.date === today), `rewritten ${JSON.stringify({ limit: v.limit, days: v.days, slips: v.slips })}`);
    await click(`[data-vow-day="${today}"]`);
    want((await text('[data-vow-edit]')).includes('of 3 this week'), `the week's count "${await text('[data-vow-edit]')}"`);
    await click('[data-vow-more]');
    want((await vow()).days[today] === 2, 'the stepper did not add one');
    const rule = await page.evaluate(() => {
      const R = window.__game.vow.read;
      const cut = { limit: 3, begun: '2026-11-30', days: { '2026-11-30': 2, '2026-12-01': 1, '2026-12-02': 1, '2026-12-03': 0 } }; // a Monday on
      const none = { limit: 0, begun: '2026-11-30', days: { '2026-11-30': 0, '2026-12-01': 1 } };
      return [...['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'].map((d) => R.dayVerdict(cut, d)), ...['2026-11-30', '2026-12-01'].map((d) => R.dayVerdict(none, d))].join();
    });
    want(rule === 'kept,kept,slip,kept,unmarked,kept,slip', `the rule of a day: ${rule}`);

    // 13) nothing paid or taken; nothing in the history; left out of a copy unless asked
    const after = await purse();
    want(after.coins === before.coins && after.xp === before.xp && after.streak === before.streak && after.history === before.history, `something was paid or written ${JSON.stringify({ before, after })}`);
    const priv = await page.evaluate(() => {
      const g = window.__game;
      return { history: JSON.stringify(g.getState().history).includes('old habit'), plain: g.exportSave().includes('"vow"'), asked: g.exportSave({ vow: true }).includes('old habit') };
    });
    want(!priv.history && !priv.plain && priv.asked, `the vow in the history or a copy ${JSON.stringify(priv)}`);
    await page.evaluate(() => window.__game.openPanel('settings'));
    await wait(300);
    want(await shown('[data-export-vow]'), 'the Scribe does not offer to put the vow in the copy');
    want((await text('#settings-body')).includes('light the candle'), 'How to Play does not tell of the vow');
    await page.keyboard.press('Escape');
    const copy = await page.evaluate(() => window.__game.exportSave());
    await page.evaluate((text) => window.__game.importSave(text), copy);
    await page.reload({ waitUntil: WAIT, timeout: 40000 });
    await until(() => !!window.__game, null, 30000);
    await wait(2000);
    v = await vow();
    want(v && v.text === 'the old habit' && v.plans.length === 1 && v.limit === 3, `a copy restored without the vow lost it ${JSON.stringify(v)}`);

    // 14) the test world: its own vow, by command; the true save untouched
    const TRUE = await page.evaluate(() => localStorage.getItem('crownbound_save'));
    await page.goto(`http://localhost:${PORT}/?smoke=vow&test=1${DAY}`, { waitUntil: WAIT, timeout: 40000 });
    await until(() => window.__game && document.getElementById('proving-console'), null, 30000);
    await wait(1500);
    const cmd = async (line) => {
      if (await page.evaluate(() => document.getElementById('proving-console').classList.contains('hidden'))) {
        await page.keyboard.press('/');
        await wait(250);
      }
      return page.evaluate((line) => {
        const input = document.querySelector('#proving-console input');
        input.value = line;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const last = document.querySelector('#proving-console .pc-log').lastElementChild;
        return { text: last.textContent, bad: last.className === 'pc-bad' };
      }, line);
    };
    want((await cmd('vow')).bad, '"vow" with none sworn was not refused');
    want(!(await cmd('vow swear the thing')).bad, '"vow swear" was refused');
    want(!(await cmd('vow kept 5')).bad && !(await cmd('vow slip')).bad, '"vow kept" or "vow slip" was refused');
    const told = await cmd('vow');
    want(told.text.includes('4 days kept') && told.text.includes('1 slip'), `"vow" answered "${told.text}"`);
    want(!(await cmd('tp candle')).bad, '"tp candle" was refused');
    want(!(await cmd('vow forget')).bad && (await vow()) === null, '"vow forget" left a vow');
    want((await page.evaluate(() => localStorage.getItem('crownbound_save'))) === TRUE, 'the test world wrote the true save');
    await page.keyboard.press('Escape');
  }

  if (scenario === 'bonds') {
    // Bonds & Bloodline (v4): the weaver's and the chandler's daughters at their doors — Isabel standing at her
    // spindle, Beatrice seated at her rushes; nothing of what may come of it told in How to Play. Meeting Isabel
    // (she never asks his name: he tells it); a kind word laughed off too soon, and landing once he has come by on
    // enough days; the walk refused before his day's work, taken once days are kept (the scene darkened under the
    // box); the question put and answered; another girl's kindness refused; the wedding told over black, and she
    // at home; her evening question about tomorrow, its deed on tomorrow's board, and how today's went; a knock at
    // her father's door; the child told of, born in the night, named, in the cradle, on its feet, at his heels;
    // abed at night; nothing paid; every line of theirs fits the box.
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const until = (fn, arg, ms = 15000) => page.waitForFunction(fn, { timeout: ms, polling: 100 }, arg).then(() => true, () => false);
    const want = (ok, what) => {
      if (!ok) errors.push(`bonds: ${what}`);
    };
    const open = async (q) => {
      await page.goto(`http://localhost:${PORT}/?smoke=bonds&flaxwife=in&clerkwife=in&farmer=in&village=in&intro=0${q}`, { waitUntil: WAIT, timeout: 40000 });
      await until(() => !!window.__game, null, 30000);
      await wait(2500);
    };
    const talk = () => page.evaluate(() => window.__game.folk.talkShown());
    const line = async (has = '', ms = 20000) => {
      const ok = await until((w) => {
        const t = window.__game.folk.talkShown();
        return !!t && !t.call && t.written && t.text.includes(w);
      }, has, ms);
      await wait(420);
      return ok ? talk() : null;
    };
    // press on (E) through the talk until a line with `has` is written (or give up)
    const onTo = async (has, presses = 8) => {
      for (let i = 0; i < presses; i++) {
        const t = await talk();
        if (t?.written && t.text.includes(has)) {
          await wait(450); // (a line is deaf to keys for 300 ms after it is written)
          return t;
        }
        if (t?.written && !t.asking) await page.keyboard.press('KeyE');
        await wait(900);
      }
      return line(has, 6000);
    };
    const choose = async (re) => {
      const t = await talk();
      const i = t?.replies?.findIndex((r) => new RegExp(re).test(r)) ?? -1;
      if (i < 0) return false;
      await page.keyboard.press(`Digit${i + 1}`);
      await wait(500);
      return true;
    };
    const answer = async (text) => {
      await page.waitForSelector('[data-talk-input]', { timeout: 6000 }).catch(() => {});
      await wait(450);
      if (text) await page.type('[data-talk-input]', text);
      await page.keyboard.press('Enter');
    };
    const ended = () => until(() => !window.__game.folk.visiting() && window.__game.player.isEnabled(), null, 15000);
    const purse = () => page.evaluate(() => {
      const s = window.__game.getState();
      return JSON.stringify([s.coins, s.streak.current, Object.values(s.stats).map((v) => [v.level, v.xp])]);
    });
    const state = (fn, arg) => page.evaluate(fn, arg);
    // days back from today, as the save writes them
    const back = (n) => state((n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }, n);
    // days kept, written into the history as done dailies (no XP: only the record the gates read)
    const keep = (days) => state((days) => {
      const g = window.__game;
      const s = g.getState();
      for (const d of days) if (!s.history.some((h) => h.type === 'daily' && h.date === d)) s.history.push({ date: d, questText: 'A deed', statTrained: 'ath', type: 'daily' });
      g.bonds.save();
    }, days);
    const court = (patch) => state((patch) => {
      const g = window.__game;
      const s = g.getState();
      s.folk.weaver.court = { ...s.folk.weaver.court, ...patch };
      g.bonds.save();
      return s.folk.weaver.court;
    }, patch);
    const before = (who, out = 2.0) => state(([who, out]) => {
      const g = window.__game;
      const P = g.bonds[who].places;
      const f = P.seat.facing;
      g.player.respawn(P.SEAT.x + Math.sin(f) * out, P.SEAT.z + Math.cos(f) * out);
      g.player.faceToward(P.SEAT.x, P.SEAT.z);
      g.orbitCam.setView(f + 0.4, 0.2, 4.5);
    }, [who, out]);
    const prompt = (has) => until((w) => {
      const tag = document.getElementById('interact-prompt');
      return !tag.classList.contains('hidden') && tag.textContent.includes(w);
    }, has, 15000);
    const visitIsabel = async (label) => {
      await before('isabel');
      want(await prompt(label), `E does not offer "${label}" before Isabel`);
      await page.keyboard.press('KeyE');
    };

    // 1) both at their doors
    await open('&hour=13&weaver=out&chandler=out');
    const startPurse = await purse();
    const at = await state(() => {
      const g = window.__game;
      return { i: g.bonds.isabel.state(), b: g.bonds.beatrice.state(), craft: g.bonds.beatrice.rig.craft, houses: g.village.houses.length };
    });
    console.log('at their doors:', JSON.stringify({ isabel: [at.i.where, at.i.stands, at.i.chore, at.i.seat], beatrice: [at.b.where, at.b.seat, at.craft], houses: at.houses }));
    want(at.i.where === 'bench' && at.i.shown && at.i.stands && at.i.chore === 'spin' && at.i.seat < 0.05 && at.i.solid, `Isabel is not standing at her door spinning ${JSON.stringify(at.i)}`);
    want(at.b.where === 'bench' && at.b.shown && at.b.seat > 0.95 && at.b.sewing && at.craft === 'rush' && at.b.solid, `Beatrice is not sitting at her rushes ${JSON.stringify(at.b)}`);
    // nothing of it told: How to Play (every fold, open or shut) says nothing of courting
    const rules = await state(() => {
      window.__game.openPanel('settings');
      return document.getElementById('settings-panel').textContent;
    });
    await state(() => window.__game.closePanel());
    want(rules.length > 2000, `the settings were not read (${rules.length} letters)`);
    want(!/marr|wedding|courting|courtship|sweetheart|romanc|bride|pursue|flirt/i.test(rules), 'How to Play tells of courting or marriage');
    const lines = await state(() => ['weaver', 'chandler'].flatMap((id) => window.__game.bonds.lines(id)));
    const long = lines.filter((l) => l.length > 118 || /colour|neighbour|\bgrey\b|undefined|NaN/.test(l));
    want(!long.length, `lines too long or misspelled: ${long.join(' | ')}`);
    await before('isabel', 2.4);
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-bonds-isabel.png' });

    // 2) meeting Isabel: she never asks his name — he tells it
    await state(() => (window.__game.getState().name = 'Wat'));
    await visitIsabel('greet the weaver');
    const first = await line('hovel by the fire');
    want(first?.who === 'A young woman' && first.replies?.length === 1, `her first words ${JSON.stringify(first)}`);
    await page.keyboard.press('KeyE');
    const named = await line('I’m Isabel');
    want(named && !named.asking && named.replies?.[0]?.includes('I’m Wat'), `he does not tell her his name, or she asks it ${JSON.stringify(named)}`);
    const menu1 = await onTo('watch me spin', 10);
    console.log('her menu:', JSON.stringify(menu1?.replies));
    const KIND = await state(() => window.__game.bonds.words.MAIDENS.weaver.kind);
    const EARLY = await state(() => window.__game.bonds.words.MAIDENS.weaver.early);
    // (the kind word is the day's own of her five, and one of them speaks of his walk: it is not the asking)
    want(menu1 && menu1.replies.length === 4 && menu1.replies.some((r) => KIND.includes(r)) && !menu1.replies.some((r) => !KIND.includes(r) && /walk|ask you/i.test(r)), `her first menu ${JSON.stringify(menu1?.replies)}`);
    let c = await state(() => window.__game.bonds.courtOf('weaver'));
    want(c.visits === 1 && c.stage === 'friend' && (await state(() => window.__game.folk.folkMet('weaver'))), `not met, or the day not counted ${JSON.stringify(c)}`);
    // 3) a kind word too soon: laughed off
    await choose(KIND.map((k) => k.replace(/[.?]/g, '\\$&')).join('|'));
    const early = await until((E) => { const t = window.__game.folk.talkShown(); return !!t?.written && E.includes(t.text); }, EARLY, 15000);
    c = await state(() => window.__game.bonds.courtOf('weaver'));
    want(early && c.stage === 'friend', `a kind word on the first day was not laughed off ${JSON.stringify(c)}`);
    await wait(600);
    await choose('Goodbye');
    await ended();

    // 4) three days of talk, and it lands
    await court({ visits: 3, last: await back(1) });
    await wait(1200);
    await visitIsabel('talk with Isabel');
    await line('Wat');
    await choose(KIND.map((k) => k.replace(/[.?]/g, '\\$&')).join('|'));
    const took = await line('Did you, now');
    c = await state(() => window.__game.bonds.courtOf('weaver'));
    want(took && c.stage === 'fond' && c.visits === 4, `the kind word did not land after three days ${JSON.stringify(c)}`);
    const menu2 = await onTo('keep coming this way', 4);
    want(menu2?.replies?.includes('Walk with me a while?'), `no walk offered once she is fond ${JSON.stringify(menu2?.replies)}`);
    // 5) the walk, before his day's work: not yet
    await choose('Walk with me');
    want(await line('done what you set out to do'), 'the walk was not put off till his day’s work is done');
    want((await state(() => window.__game.bonds.courtOf('weaver'))).stage === 'fond', 'she walked out before he had kept any days');
    await choose('Goodbye');
    await ended();
    // 6) days kept since: she walks out with him, the scene dark under the box
    await court({ fondOn: await back(5), sinceFond: 2 });
    await keep([await back(1), await back(2), await back(3)]);
    await wait(1200);
    await visitIsabel('talk with Isabel');
    await line('');
    await choose('Walk with me');
    await line('Father! I’m going out');
    await page.keyboard.press('KeyE');
    const dark = await until(() => window.__game.bonds.sheet().veil, null, 10000);
    want(dark, 'the scene did not darken for the walk');
    const asked = await line('what does a man do all day');
    want(asked, 'she did not ask about his day on the walk');
    await wait(500);
    await page.screenshot({ path: 'scripts/smoke-bonds-walk.png' });
    await onTo('Walk me back', 8);
    await page.keyboard.press('KeyE');
    want(await until(() => !window.__game.bonds.sheet().veil, null, 10000), 'the dark did not lift after the walk');
    await line('Same time tomorrow');
    c = await state(() => window.__game.bonds.courtOf('weaver'));
    want(c.stage === 'walking' && c.walks === 1, `the walk was not counted ${JSON.stringify(c)}`);
    want((await seenToasts()).includes('doesn’t quite manage to stop smiling'), 'no word as they came back');
    await choose('Goodbye');
    await ended();

    // 7) the question: after enough walks and days kept
    await court({ walks: 3, walkingOn: await back(10), lastWalk: await back(1) });
    await keep(await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map((n) => back(n))));
    await wait(1200);
    await visitIsabel('talk with Isabel');
    await line('');
    want(await choose('something I want to ask'), 'no question to ask after three walks');
    const go = await line('Go on, then');
    want(go?.replies?.[0] === 'Will you marry me, Isabel?', `the question ${JSON.stringify(go?.replies)}`);
    await page.keyboard.press('KeyE');
    want(await line('of course, yes'), 'she did not say yes');
    c = await state(() => window.__game.bonds.courtOf('weaver'));
    want(c.stage === 'betrothed' && c.weddingOn === (await back(-3)), `not promised, the wedding not in three days ${JSON.stringify(c)}`);
    await onTo('Three days, Wat', 4);
    await choose('Goodbye');
    await ended();
    // another girl's kindness, with a sweetheart: she will have none of it
    const other = await state(() => {
      const g = window.__game;
      g.getState().folk.chandler = { met: g.bonds.tomorrowStr() };
      return g.bonds.courtKindWord('chandler');
    });
    want(other === 'other', `Beatrice took a kind word from a promised man (${other})`);

    // 8) the wedding day: told over black, and she comes home with him
    await court({ weddingOn: await back(0) });
    await wait(1200);
    await visitIsabel('talk with Isabel');
    const day = await line('It’s today');
    want(day?.replies?.[0] === 'I’m ready.', `no wedding-day question ${JSON.stringify(day)}`);
    await page.keyboard.press('Digit1');
    want(await until(() => window.__game.bonds.sheet().wedding, null, 10000), 'the wedding was not told over black');
    await wait(4000);
    await page.screenshot({ path: 'scripts/smoke-bonds-wedding.png' });
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Enter');
      await wait(700);
    }
    want(await until(() => !window.__game.bonds.sheet().wedding, null, 20000), 'the wedding sheet did not lift');
    await ended();
    await wait(1500);
    const home = await state(() => {
      const g = window.__game;
      const s = g.getState();
      const h = g.layout.LAYOUT.hovel;
      return { fam: s.family, deed: s.history.find((x) => x.type === 'wedding'), wife: g.bonds.wife.state(), isabel: g.bonds.isabel.state(), far: Math.hypot(g.player.pos.x - h.x, g.player.pos.z - h.z) };
    });
    console.log('married:', JSON.stringify({ fam: home.fam, wife: [home.wife.who, home.wife.where, home.wife.shown], far: home.far.toFixed(1) }));
    want(home.fam?.wife === 'weaver' && home.deed?.questText.includes('Isabel'), `not married ${JSON.stringify(home.fam)}`);
    want(home.wife.who === 'weaver' && home.wife.where === 'bench' && home.wife.shown && home.wife.things, `she is not at home on her bench ${JSON.stringify(home.wife)}`);
    want(home.isabel.where === 'within' && !home.isabel.shown && home.isabel.pin === 'in', 'she is still at her father’s door');
    want(home.far < 5, `he is not set down at home (${home.far})`);
    want((await seenToasts()).includes('You are married'), 'no word of the marriage');
    await page.screenshot({ path: 'scripts/smoke-bonds-home.png' });

    // 9) his wife by day: talk, and "tomorrow" waits for the evening
    await state(() => void window.__game.bonds.visit('wife')); // (not awaited in the page: the talk ends by keys)
    want(await line('spun half a fleece'), 'his wife does not greet him at her bench');
    await onTo('Anything else', 3);
    await choose('plan tomorrow');
    want(await line('Tonight, when today’s done'), 'she planned tomorrow before the evening');
    await choose('see you later');
    await ended();
    // a knock at her father's door: he answers it
    await state(() => {
      const g = window.__game;
      const d = g.bonds.isabel.doorFront(1.0);
      g.player.respawn(d.x, d.z);
    });
    want(await prompt('knock'), 'her father’s door offers no knock');
    await page.keyboard.press('KeyE');
    await wait(1500);
    want((await seenToasts()).includes('She lives at your house now'), 'her father did not answer through the door');

    // 10) of an evening, by the hearth: what tomorrow holds, set on tomorrow's board
    await open('&hour=18&weaver=out&chandler=out');
    let w = await state(() => window.__game.bonds.wife.state());
    want(w.where === 'hearth' && w.shown, `she is not by the hearth of an evening ${JSON.stringify(w)}`);
    await state(() => {
      const g = window.__game;
      g.player.respawn(g.wakeSpot.x + 0.9, g.wakeSpot.z + 0.4);
      g.bonds.visit('wife');
    });
    await line('Come in out of the dark');
    await page.keyboard.press('KeyE');
    await line('What does tomorrow hold');
    await answer('Go to the gym');
    await line('Anything else');
    await answer('');
    const read = await line('Tomorrow, then');
    const set = await state(() => window.__game.bonds.wifeDeeds(window.__game.bonds.tomorrowStr()));
    want(read && set.length === 1 && set[0].text === 'Go to the gym' && set[0].wife, `tomorrow's deed was not set on the board ${JSON.stringify(set)}`);
    await onTo('Anything else', 3);
    await choose('see you later');
    await ended();
    // …and how today's went, the next day
    await state(() => {
      const g = window.__game;
      const s = g.getState();
      s.quests.daily.deeds.push({ text: 'Read a chapter', completed: true, wife: true });
      delete s.family.asked.today; // (tomorrow was asked already this evening)
      g.bonds.save();
      g.bonds.visit('wife');
    });
    await line('');
    want(await onTo('you’d read a chapter — and you did', 4), 'she did not ask how today’s deed went');
    await onTo('Anything else', 6);
    await choose('see you later');
    await ended();

    // 11) the child: told of, after days kept since the wedding
    await state(() => {
      const g = window.__game;
      const s = g.getState();
      const d = new Date();
      d.setDate(d.getDate() - 20);
      s.family.wedOn = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      g.bonds.save();
    });
    await keep(await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((n) => back(n))));
    await state(() => void window.__game.bonds.visit('wife')); // (not awaited in the page: the talk ends by keys)
    want(await line('Sit down a moment'), 'she did not have news');
    await page.keyboard.press('KeyE');
    want(await line('three of us'), 'she did not tell of the child');
    want(!!(await state(() => window.__game.getState().family.expectingOn)), 'the news was not kept');
    await onTo('Anything else', 4);
    await choose('see you later');
    await ended();
    // born in the night: told as he wakes, then named
    await state(() => {
      const g = window.__game;
      const s = g.getState();
      const d = new Date();
      d.setDate(d.getDate() - 11);
      s.family.expectingOn = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      g.bonds.save();
    });
    await open('&hour=13&weaver=out&chandler=out');
    let kid = await state(() => ({ c: window.__game.getState().family.child, things: window.__game.bonds.wife.things.cradle.visible, babe: window.__game.bonds.wife.things.cradle.userData.babe.visible, st: window.__game.bonds.kid.state() }));
    want((await seenToasts()).includes('gave birth to a'), 'no word of the birth');
    want(kid.c && !kid.c.name && kid.things && kid.babe && kid.st.stage === 'babe', `no babe in the cradle ${JSON.stringify(kid)}`);
    await state(() => void window.__game.bonds.visit('wife')); // (not awaited in the page: the talk ends by keys)
    await line('needs a name');
    await answer('alys');
    want(await line('Alys'), 'she did not take the name');
    want((await state(() => window.__game.getState().family.child.name)) === 'Alys', 'the child was not named');
    await onTo('Anything else', 4);
    await choose('see you later');
    await ended();
    // on its feet, at her side
    await state(() => {
      const g = window.__game;
      const s = g.getState();
      const d = new Date();
      d.setDate(d.getDate() - 30);
      s.family.child.born = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      g.bonds.save();
    });
    await open('&hour=13&weaver=out&chandler=out');
    await wait(1500);
    kid = await state(() => {
      const g = window.__game;
      const k = g.bonds.kid.state();
      const w = g.bonds.wife.at();
      return { ...k, near: Math.hypot(k.x - w.x, k.z - w.z) };
    });
    want(kid.stage === 'toddler' && kid.shown && kid.near < 2.5, `no toddler at her side ${JSON.stringify(kid)}`);
    // a child at his heels, near home
    await state(() => {
      const g = window.__game;
      const s = g.getState();
      const d = new Date();
      d.setDate(d.getDate() - 70);
      s.family.child.born = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      g.bonds.save();
    });
    await open('&hour=13&weaver=out&chandler=out');
    await state(() => {
      const g = window.__game;
      const h = g.layout.LAYOUT.hovel;
      g.player.respawn(h.x + 7, h.z + 4);
      g.orbitCam.setView(2.2, 0.25, 7);
    });
    await wait(5000);
    kid = await state(() => {
      const g = window.__game;
      const k = g.bonds.kid.state();
      return { ...k, far: Math.hypot(k.x - g.player.pos.x, k.z - g.player.pos.z) };
    });
    want(kid.stage === 'child' && kid.shown && kid.far < 3.5, `the child does not follow him ${JSON.stringify(kid)}`);
    await page.screenshot({ path: 'scripts/smoke-bonds-child.png' });
    // 12) at night: she is asleep on her side of the cot, the child too
    await open('&hour=23&weaver=out&chandler=out');
    w = await state(() => ({ w: window.__game.bonds.wife.state(), k: window.__game.bonds.kid.state() }));
    want(w.w.where === 'abed' && w.w.sleeper && !w.w.shown && !w.k.shown, `not abed at night ${JSON.stringify(w)}`);

    // nothing of it paid
    want((await purse()) === startPurse, `love paid or took something ${startPurse} → ${await purse()}`);
  }

  if (scenario === 'lock') {
    // A deed's time (2026-12-03): a deed set for now locks the game — the board
    // shut, the keys dead, a sheet with the deed and a line the AI wrote for it —
    // with a reminder in the game and on the device; its time over, the sheet
    // lifts; at Highstrand it never comes down; "Mark it done" lifts it and pays
    // by the length; a deed minutes off is a reminder only; a deed with no virtue
    // asks for one before it can be marked done.
    const want = (ok, what) => {
      if (!ok) errors.push(`lock: ${what}`);
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const nowMin = () => page.evaluate(() => {
      const n = new Date();
      return n.getHours() * 60 + n.getMinutes();
    });
    const sheet = () =>
      page.evaluate(() => {
        const el = document.getElementById('deed-lock');
        return {
          shown: !el.classList.contains('hidden'),
          text: el.innerText,
          line: el.querySelector('[data-lock-line]')?.textContent ?? '',
          ai: !!el.querySelector('.lock-line.ai'),
          done: el.querySelector('[data-lock="done"]')?.disabled ?? null,
          school: !!el.querySelector('[data-lock="school"]'),
          lock: window.__game.lock.state()?.deed.text ?? null,
          enabled: window.__game.player.isEnabled(),
          panel: window.__game.openPanelId(),
        };
      });
    const purse = () => page.evaluate(() => {
      const s = window.__game.getState();
      return { ath: s.stats.ath.xp, wis: s.stats.wis.xp, coins: s.coins, stamina: s.stamina.current, streak: s.streak.current };
    });
    const check = () => page.evaluate(() => window.__game.lock.check());

    // 1) a deed set on the board for the quarter hour now, half an hour long
    const m = await nowMin();
    const at = Math.min(24 * 60 - 30, Math.floor(m / 15) * 15);
    await page.evaluate(() => window.__game.openPanel('board'));
    await page.$eval(`[data-cal-add="${Math.floor(at / 60)}"]`, (el) => el.click());
    await page.select('[data-cal-start]', String(at));
    await page.select('[data-cal-len]', '30');
    await fill('[data-cal-text]', 'Run two miles');
    await fill('[data-cal-where]', 'the park');
    await page.click('[data-cal-pick="ath"]');
    await page.click('[data-cal-set]');
    const set = await page.evaluate(() => window.__game.getState().quests.daily.deeds[0]);
    want(set?.at === at && set.mins === 30 && set.where === 'the park', `the deed was set ${JSON.stringify(set)}`);

    // 2) its time: the lock comes down over the board, the keys dead
    await check();
    await wait(300);
    let sh = await sheet();
    console.log('locked:', JSON.stringify({ ...sh, text: sh.text.slice(0, 160) }));
    want(sh.shown && sh.lock === 'Run two miles', 'no lock in the deed’s time');
    want(sh.panel === null, 'the board stayed open under the lock');
    want(!sh.enabled, 'the keys were still his under the lock');
    want(sh.text.includes('Run two miles') && sh.text.includes('the park') && sh.text.includes('The game opens again at'), `the sheet reads "${sh.text.slice(0, 200)}"`);
    want(sh.school && sh.done === false, 'the sheet offers no way out (done, or the university)');
    // the line: written for the deed by Haiku 5.5, no thinking, and kept on the deed
    await page.waitForFunction(() => document.querySelector('.lock-line.ai'), { timeout: 15000 }).catch(() => {});
    sh = await sheet();
    const req = await page.evaluate(() => (window.__lockReqs ?? []).find((r) => /motivating line/.test(r.system ?? '')));
    want(sh.ai && sh.line.startsWith('Lace up now') && !sh.line.includes('"'), `the line on the sheet "${sh.line}" (ai ${sh.ai})`);
    want(req?.model === 'claude-haiku-5-5' && req.thinking?.type === 'disabled' && /Run two miles/.test(req.messages?.[0]?.content) && /the park/.test(req.messages?.[0]?.content), `the motivator's request ${JSON.stringify(req ? { model: req.model, thinking: req.thinking, content: req.messages?.[0]?.content } : null)}`);
    want((await page.evaluate(() => window.__game.getState().quests.daily.deeds[0].quote ?? '')).startsWith('Lace up now'), 'the line was not kept on the deed');
    // the reminder: in the game and on the device
    const notes = await page.evaluate(() => window.__notes);
    want(notes.some((n) => n.title.includes('Run two miles')), `no notification on the device (${JSON.stringify(notes)})`);
    want((await seenToasts()).includes('It’s time for “Run two miles”'), 'no reminder in the game as its time came');
    // nothing moves under it: W walks no one, M opens no map
    const p0 = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
    await page.keyboard.down('KeyW');
    await wait(900);
    await page.keyboard.up('KeyW');
    await page.keyboard.press('KeyM');
    await wait(300);
    const p1 = await page.evaluate(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, panel: window.__game.openPanelId() }));
    want(Math.hypot(p1.x - p0.x, p1.z - p0.z) < 0.05, 'he walked under the lock');
    want(p1.panel === null, 'the map opened under the lock');
    await page.screenshot({ path: 'scripts/smoke-lock.png' });

    // Journal access doesn't grant movement, expose the other tabs, or dismiss the deed.
    await page.click('[data-lock="journal"]');
    sh = await sheet();
    want(!sh.shown && sh.panel === 'journal' && !sh.enabled && sh.lock === 'Run two miles', 'journal did not keep the lock');
    await page.click('[data-deed="0"]');
    want(await page.evaluate(() => {
      const detail = document.querySelector('[data-deed-detail]');
      const otherTabs = document.querySelectorAll('#journal-top [data-tab]:not([data-tab="journal"]), #menu-bar [data-tab]:not([data-tab="journal"])');
      return detail?.querySelector('[data-move-start]').disabled && detail.querySelector('[data-strike]').disabled
        && otherTabs.length && [...otherTabs].every(tab => tab.disabled && !tab.getClientRects().length);
    }), 'the active deed could be moved or removed, or other game tabs were available');
    await page.click('[data-journal-page="sleep"]');
    await page.keyboard.press('Escape');
    sh = await sheet();
    want(sh.shown && !sh.panel && !sh.enabled, 'Escape did not return to the deed');
    await page.click('[data-lock="journal"]');
    await page.click('#journal-top [data-resume], #menu-bar [data-resume]');
    sh = await sheet();
    want(sh.shown && !sh.panel && !sh.enabled, 'Back to task resumed play');

    // 3) its time over, not done: the sheet lifts, with a word
    await page.evaluate((at) => {
      const q = window.__game.getState().quests.daily.deeds[0];
      if (at >= 30) {
        q.at = at - 30; // ended a quarter hour before it had begun
        q.mins = 15;
      } else q.at = at + 60; // (just after midnight: not begun yet)
    }, at);
    await check();
    await wait(300);
    sh = await sheet();
    want(!sh.shown && sh.lock === null && sh.enabled, `the sheet did not lift when its time was over ${JSON.stringify({ ...sh, text: undefined })}`);
    if (at >= 30) want((await seenToasts()).includes('is over'), 'no word that its time was over');

    // 4) in its time again — and off to Highstrand: the road lifts it, and there it never comes down
    await page.evaluate((at) => {
      const q = window.__game.getState().quests.daily.deeds[0];
      q.at = at;
      q.mins = 30;
    }, at);
    await check();
    await wait(300);
    want((await sheet()).shown, 'the lock did not come down again in its time');
    await page.click('[data-lock="school"]');
    await wait(400);
    sh = await sheet();
    want(!sh.shown && (await page.evaluate(() => window.__game.places.travelling())), 'the road to Highstrand did not lift the sheet');
    try {
      await page.waitForFunction(() => window.__game.places.place() === 'campus' && !window.__game.places.travelling(), { timeout: 120000, polling: 500 });
    } catch {
      want(false, `the road did not reach Highstrand (at ${await page.evaluate(() => window.__game.places.place())})`);
    }
    await check();
    await wait(300);
    sh = await sheet();
    want(!sh.shown && sh.enabled, 'the lock came down at Highstrand University');
    // home again: it comes down once he is back
    await page.evaluate(() => window.__game.places.travelTo('village', 'walk'));
    try {
      await page.waitForFunction(() => window.__game.places.place() === 'village' && !window.__game.places.travelling(), { timeout: 120000, polling: 500 });
    } catch {
      want(false, 'the road home did not arrive');
    }
    await check();
    await wait(300);
    sh = await sheet();
    want(sh.shown && sh.lock === 'Run two miles' && sh.ai, 'no lock (or not its kept line) back home in its time');

    // 5) Mark it done: lifted, paid by its length (half an hour: 10 XP), the day claimed
    const before = await purse();
    await page.click('[data-lock="done"]');
    await wait(500);
    sh = await sheet();
    const after = await purse();
    console.log('done from the lock:', JSON.stringify({ before, after }));
    want(!sh.shown && sh.enabled, 'the sheet did not lift once it was marked done');
    want(after.ath - before.ath === 10 && after.coins - before.coins === 10, `half an hour paid ${after.ath - before.ath} XP and ${after.coins - before.coins} coins, not 10 and 10`);
    want(after.stamina === 960 && after.streak === 1, `the day not claimed (stamina ${after.stamina}, streak ${after.streak})`);

    // 6) a deed minutes off: a reminder, in the game and on the device — no lock
    const m2 = await nowMin();
    if (m2 <= 24 * 60 - 20) {
      await page.evaluate((n) => {
        window.__game.getState().quests.daily.deeds.push({ text: 'Call the bank', completed: false, at: n + 6, mins: 15, hour: Math.floor((n + 6) / 60), where: '', plan: '' });
      }, m2);
      await check();
      await wait(300);
      sh = await sheet();
      const soon = await page.evaluate(() => window.__notes.at(-1));
      want(!sh.shown, 'a deed six minutes off locked the game');
      want((await seenToasts()).includes('“Call the bank”. Get ready to go.') && soon?.title.startsWith('In ') && soon.title.includes('Call the bank'), `no reminder ahead of its time (${JSON.stringify(soon)})`);
      // 7) its time come, set with no virtue: the sheet asks which first
      await page.evaluate((n) => {
        const q = window.__game.getState().quests.daily.deeds.find((d) => d.text === 'Call the bank');
        q.at = Math.floor(n / 15) * 15;
        q.hour = Math.floor(n / 60);
      }, m2);
      await check();
      await wait(300);
      sh = await sheet();
      want(sh.shown && sh.lock === 'Call the bank' && sh.done === true && sh.text.includes('Which virtue did it train?'), `a deed with no virtue: ${JSON.stringify({ ...sh, text: sh.text.slice(0, 120) })}`);
      await page.click('[data-lock-pick="wis"]');
      sh = await sheet();
      want(sh.done === false, 'a virtue picked did not free "Mark it done"');
      const b2 = await purse();
      await page.click('[data-lock="done"]');
      await wait(500);
      const a2 = await purse();
      want(!(await sheet()).shown && a2.wis - b2.wis === 5, `a quarter hour of Wisdom paid ${a2.wis - b2.wis} XP, not 5`);
    }
    console.log(`lock check: locked at ${at}, line kept, lifted when over, none at Highstrand, done paid 10, a reminder ahead, a virtue asked`);
  }

  if (scenario === 'edge') {
    // The edges of the one world (2026-12-03): Brackenley, the east road and
    // Martia are walked; two edges are roads to Highstrand (the village's
    // north edge, and the road north out of Martia's Foregate past its signpost);
    // every other edge holds, with a word of where the roads are.
    const want = (ok, what) => {
      if (!ok) errors.push(`edge: ${what}`);
    };
    const roadAt = (x, z) =>
      page.evaluate(([x, z]) => {
        const g = window.__game;
        g.player.pos.x = x;
        g.player.pos.z = z;
        return g.places.edgeRoad();
      }, [x, z]);
    const N = 0.45; // layout.js NORTH
    want((await roadAt(76 * Math.cos(N), 76 * Math.sin(N))) === 'campus', 'north out of the village is not the road to Highstrand');
    want((await roadAt(0, -76)) === null, 'the west edge of the village is a road (it is the wood)');
    want((await roadAt(-76 * Math.cos(N), -76 * Math.sin(N))) === null, 'the south edge of the village is a road (it is the wood)');
    const sign = await page.evaluate(() => window.__game.realm.northRoad); // beyond the city's North Gate (the Foregate's old northRoad mark is now gateRoad: RULINGS R6)
    want((await roadAt(sign.x, sign.z)) === 'campus', 'the road north out of Martia is not the road to Highstrand');
    const verge = await page.evaluate(() => { const R = window.__game.realm; const p = R.ROAD.at(R.ROAD.length * 0.5); return { x: p.x - p.dz * 19.5, z: p.z + p.dx * 19.5 }; });
    want((await roadAt(verge.x, verge.z)) === null, 'the verge of the east road is a road');
    // the walkable land itself: the clearing, the whole of the road, the town — and not beyond them
    const land = await page.evaluate(() => {
      const R = window.__game.realm;
      let off = 0;
      for (let d = 0; d <= R.ROAD.length; d += 4) {
        const p = R.ROAD.at(d);
        if (R.walkGap(p.x, p.z) > -10) off++; // the road's middle is well inside the land, all the way
      }
      return { off, beyond: R.walkGap(-60, 200), town: R.walkGap(R.FOREGATE.spawn.x, R.FOREGATE.spawn.z) };
    });
    want(land.off === 0, `${land.off} stretches of the east road are near or past the land's edge`);
    want(land.beyond > 30, `the wood off the road is walkable (gap ${land.beyond})`);
    want(land.town < -5, `the Foregate's street is not walkable (gap ${land.town})`);
    // walked into the west edge: held there, a word said, no road taken
    await page.evaluate(() => {
      const g = window.__game;
      g.player.respawn(0.5, -74);
      g.player.faceToward(0.5, -90);
      g.orbitCam.setView(g.player.facing + Math.PI, 0.3, 6);
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.keyboard.down('KeyW');
    await new Promise((r) => setTimeout(r, 4000));
    await page.keyboard.up('KeyW');
    const held = await page.evaluate(() => ({ r: Math.hypot(window.__game.player.pos.x, window.__game.player.pos.z), travelling: window.__game.places.travelling(), place: window.__game.places.place(), toasts: (window.__seen?.toasts ?? []).join(' | '), city: window.__game.CONFIG.realm.city }));
    want(held.r < 78.5 && held.r > 76, `the west edge did not hold him at the clearing's rim (r ${held.r.toFixed(2)})`);
    want(!held.travelling && held.place === 'village', 'walking into the west wood set him on a road');
    // (the city's name as the game itself has it — CONFIG.realm.city — so that a change of the name there is one line)
    want(held.toasts.includes(`Thick woods. The east road to ${held.city}`), 'no word of where the roads are at the west edge');
    // The Four Masters: a path into the wood to a master's place is walkable, and is the 'wood' region; walked
    // off its side he is held at its edge, with the wood's own word (and no road taken). The path is read from
    // LAYOUT (Lady Basilia's), and he steps off it square to its line, halfway along.
    const lane = await page.evaluate(() => {
      const g = window.__game;
      const m = g.layout.LAYOUT.masters.basilia;
      const [[ax, az], [bx, bz]] = m.path;
      const len = Math.hypot(bx - ax, bz - az);
      const mid = { x: (ax + bx) / 2, z: (az + bz) / 2 };
      const side = { x: (bz - az) / len, z: -(bx - ax) / len }; // square to the path
      g.player.respawn(mid.x, mid.z);
      g.player.faceToward(mid.x + side.x * 10, mid.z + side.z * 10);
      g.orbitCam.setView(g.player.facing + Math.PI, 0.3, 6);
      return { a: { x: ax, z: az }, d: { x: (bx - ax) / len, z: (bz - az) / len }, len, half: m.half, region: g.realm.regionAt(mid.x, mid.z), road: g.places.edgeRoad() };
    });
    want(lane.region === 'wood', `the middle of Lady Basilia's path is the "${lane.region}" region, not the wood`);
    want(lane.road === null, `the middle of Lady Basilia's path is a road (${lane.road})`);
    // (the words come at most once in 25 s, and the west edge said its own just now: wait them out, held there)
    const woodWords = 'The wood is too thick to go on. The path leads back to the village.';
    await page.keyboard.down('KeyW');
    const heard = await page
      .waitForFunction((w) => (window.__seen?.toasts ?? []).includes(w), { timeout: 45000, polling: 300 }, woodWords)
      .then(() => true, () => false);
    await page.keyboard.up('KeyW');
    const off = await page.evaluate((L) => {
      const g = window.__game;
      const p = g.player.pos;
      const t = Math.min(L.len, Math.max(0, (p.x - L.a.x) * L.d.x + (p.z - L.a.z) * L.d.z));
      return { gap: Math.hypot(p.x - L.a.x - t * L.d.x, p.z - L.a.z - t * L.d.z) - L.half, region: g.realm.regionAt(p.x, p.z), travelling: g.places.travelling(), place: g.places.place() };
    }, lane);
    want(heard, `walked off Lady Basilia's path, no "${woodWords}"`);
    want(off.gap > -0.6 && off.gap < 0.3, `he was not held at the path's edge (${off.gap.toFixed(2)} from it)`);
    want(off.region === 'wood' && !off.travelling && off.place === 'village', `off the path's side he went somewhere (${JSON.stringify(off)})`);
    console.log(`edge check: north → campus, west/south/verge → none, the Foregate's north road → campus, held at r ${held.r.toFixed(2)}; a master's path: held ${off.gap.toFixed(2)} off its edge, the wood's word said`);
  }

  if (scenario === 'ride') {
    // His horse, and the road to Martia walked and ridden (2026-12-03):
    // the horse given (as if bought), tied by the hovel; E at her mounts him;
    // the east road galloped all the way to Martia; stamina paid as for
    // walking; a wall takes her pace; E gets him down beside her, and she is
    // solid again; the walk back to her and up again; the save says Martia.
    const want = (ok, what) => {
      if (!ok) errors.push(`ride: ${what}`);
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const g = (fn, arg) => page.evaluate(fn, arg);
    const until = async (test, arg, ms = 60000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        if (await g(test, arg)) return true;
        await wait(250);
      }
      return false;
    };
    const RC = await g(() => ({ gallop: window.__game.CONFIG.travel.ride.gallop, toll: window.__game.CONFIG.stamina.walkDrain / window.__game.CONFIG.player.walkSpeed }));
    // a horse, as if bought: she stands by the hovel
    await g(() => {
      const G = window.__game;
      G.getState().horse = { bought: '2026-12-03', name: 'Bess' };
      G.horse.changed();
      G.horse.stand(G.horse.home);
    });
    const tied = await g(() => { const s = window.__game.horse.steed(); const h = window.__game.horse.home; return { d: Math.hypot(s.x - h.x, s.z - h.z), solid: s.colliders.every((c) => c.x < 1e5) }; });
    want(tied.d < 0.01 && tied.solid, `she is not tied, solid, by the hovel (${JSON.stringify(tied)})`);
    // E beside her: "ride Bess"
    await g(() => {
      const G = window.__game;
      const s = G.horse.steed();
      G.player.respawn(s.x + Math.cos(s.facing) * 1.3, s.z - Math.sin(s.facing) * 1.3);
      G.player.faceToward(s.x, s.z);
    });
    await wait(400);
    const offer = await promptOffered();
    want(/ride Bess/.test(offer), `the prompt beside her says "${offer}"`);
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 15000), 'E beside her did not put him in the saddle');
    const seat = await g(() => { const G = window.__game; const s = G.horse.steed(); return { y: G.player.pos.y - s.y, parked: s.colliders.every((c) => c.x > 1e5), prompt: G.places.nearest()?.id }; });
    want(seat.y > 0.5 && seat.y < 0.95, `he does not sit at the saddle's height (${seat.y.toFixed(2)} above her hooves)`);
    want(seat.parked, 'her colliders were not parked while ridden');
    want(seat.prompt === 'dismount', `E in the saddle offers "${seat.prompt}", not getting down`);
    await page.screenshot({ path: 'scripts/smoke-ride-mounted.png' });
    // no swing from the saddle, and nothing bites
    const st0 = await g(() => window.__game.getState().stamina.current);
    await page.keyboard.press('KeyF');
    await wait(500);
    want((await g(() => window.__game.player.mode)) === 'ride' && (await g(() => window.__game.getState().stamina.current)) === st0, 'a swing was thrown from the saddle');
    // on to the east road, and gallop it to Martia: the eye kept looking down the road ahead (W rides where he looks)
    await g(() => {
      const G = window.__game;
      const s = G.horse.steed();
      const p = G.realm.ROAD.at(30);
      s.x = p.x;
      s.z = p.z;
      s.facing = Math.atan2(p.dx, p.dz);
    });
    const from = await g(() => { const s = window.__game.horse.steed(); return { x: s.x, z: s.z, st: window.__game.getState().stamina.current, fat: window.__game.player.fatigue }; });
    await page.keyboard.down('KeyW');
    await page.keyboard.down('ShiftLeft');
    let top = 0;
    let travelled = 0;
    let last = { x: from.x, z: from.z };
    const lifts = [];
    const stances = new Set();
    const t0 = Date.now();
    while (Date.now() - t0 < 120000) {
      const now = await g(() => {
        const G = window.__game;
        const R = G.realm;
        const s = G.horse.steed();
        // the nearest point of the road, and the road a little ahead of it: look that way
        let best = 0;
        let bd = Infinity;
        for (let d = 0; d <= R.ROAD.length; d += 2) {
          const p = R.ROAD.at(d);
          const e = Math.hypot(p.x - s.x, p.z - s.z);
          if (e < bd) {
            bd = e;
            best = d;
          }
        }
        const a = R.ROAD.at(Math.min(best + 14, R.ROAD.length));
        const yaw = Math.atan2(a.x - s.x, a.z - s.z) + Math.PI;
        G.orbitCam.setView(yaw, 0.25, 6);
        return { x: s.x, z: s.z, speed: s.speed, region: G.places.region(), off: bd, mode: G.player.mode, lift: s.body.saddle?.lift ?? 0, stance: JSON.stringify(s.body.stance ?? null) };
      });
      top = Math.max(top, now.speed);
      if (now.speed > 4) {
        lifts.push(now.lift);
        stances.add(now.stance);
      }
      travelled += Math.hypot(now.x - last.x, now.z - last.z);
      last = now;
      if (now.region === 'martia') break;
      await wait(300);
    }
    await page.keyboard.up('ShiftLeft');
    await page.keyboard.up('KeyW');
    const there = await g(() => { const G = window.__game; return { region: G.places.region(), where: G.school.whereAmI(), st: G.getState().stamina.current, fat: G.player.fatigue, mode: G.player.mode }; });
    console.log(`ride: galloped ${travelled.toFixed(0)} paces in ${((Date.now() - t0) / 1000).toFixed(0)} s (top speed ${top.toFixed(1)}), stamina ${from.st} → ${there.st}`);
    want(there.region === 'martia', `the east road, galloped, never reached Martia (${JSON.stringify(last)})`);
    want(top > RC.gallop * 0.85, `she never reached a gallop (top ${top.toFixed(1)})`);
    // her gait: hooves down and up in turn, the saddle rising and falling under him
    const liftSpan = lifts.length ? Math.max(...lifts) - Math.min(...lifts) : 0;
    want(stances.size >= 3 && liftSpan > 0.01, `her legs did not go (${stances.size} stances, the saddle moved ${liftSpan.toFixed(3)})`);
    // the toll: a walker's, a pace at a time
    const toll = travelled * RC.toll;
    const paid = from.st - there.st + (there.fat - from.fat);
    want(Math.abs(paid - toll) < 1.5 + toll * 0.08, `the ride cost ${paid.toFixed(1)} stamina, not a walker's toll of ${toll.toFixed(1)}`);
    await wait(1600);
    want((await g(() => window.__game.school.whereAmI())) === 'martia', 'the save does not say Martia');
    await g(() => { const G = window.__game; G.orbitCam.setView(G.player.facing + 1.9, 0.2, 6); });
    await wait(900);
    await page.screenshot({ path: 'scripts/smoke-ride-martia.png' });
    // reined in and down: E, beside her on the ground, she solid again, "ride Bess" offered
    await wait(2500); // (she comes to a stand)
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.player.mode === 'normal', null, 15000), 'E did not get him down');
    const down = await g(() => { const G = window.__game; const s = G.horse.steed(); const p = G.player.pos; return { d: Math.hypot(p.x - s.x, p.z - s.z), onGround: Math.abs(p.y - G.player.groundAt(p.x, p.z)) < 0.05, solid: s.colliders.every((c) => c.x < 1e5) }; });
    want(down.d > 0.6 && down.d < 1.6 && down.onGround && down.solid, `not down beside her on the ground, she solid (${JSON.stringify(down)})`);
    await wait(600);
    want(/ride Bess/.test(await promptOffered()), 'beside her afoot, she is not offered to ride');
    // up again, and into a wall: the dealer's stable takes her pace
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.player.mode === 'ride' && window.__game.player.ride01 > 0.99, null, 15000), 'not up again');
    const wall = await g(() => {
      const G = window.__game;
      const s = G.horse.steed();
      const w = G.realm.foregate.marks.stable; // its front, the stalls' open side
      // a few paces off its back wall, facing it
      const bx = w.x - Math.sin(w.facing) * 6.5;
      const bz = w.z - Math.cos(w.facing) * 6.5;
      s.x = bx;
      s.z = bz;
      s.facing = w.facing;
      G.orbitCam.setView(w.facing + Math.PI, 0.25, 6);
      return { x: bx, z: bz };
    });
    await page.keyboard.down('KeyW');
    await wait(3500);
    const stopped = await g(() => { const s = window.__game.horse.steed(); return { speed: s.speed, x: s.x, z: s.z }; });
    await page.keyboard.up('KeyW');
    want(stopped.speed < 2 && Math.hypot(stopped.x - wall.x, stopped.z - wall.z) < 6.5, `the stable's wall did not stop her (${JSON.stringify(stopped)})`);
    await page.keyboard.press('KeyE');
    await until(() => window.__game.player.mode === 'normal', null, 15000);
    console.log(`ride check: mounted at the hovel, galloped to Martia (top ${top.toFixed(1)}), toll ${paid.toFixed(1)} of ${toll.toFixed(1)}, down beside her, a wall stopped her`);
  }

  if (scenario === 'university') {
    // Highstrand University and the roads to it (2026-12-02): the map's roads,
    // a journey on foot to Martia, the dealer's horse, the ride north,
    // the counselor's three ways in, a whole lesson heard at a desk (the
    // board, a check answered, the slate opened, a question asked with the AI away,
    // the homework onto the board, the lesson logged as a deed of Wisdom), the
    // stair and the gallery, the bridge over the path, the notebook's export,
    // a reload at the university, and the ride home.
    const want = (ok, what) => {
      if (!ok) errors.push(`university: ${what}`);
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const g = (fn, arg) => page.evaluate(fn, arg);
    const place = () => g(() => window.__game.places.place());
    const until = async (test, arg, ms = 60000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        if (await g(test, arg)) return true;
        await wait(300);
      }
      return false;
    };
    // a talk pressed through: replies chosen by `pick(shown)` (0-based), lines moved on with Enter;
    // returns every line said, in order
    const talkThrough = async (pick = () => 0, max = 400, typed = 'Bay') => {
      const said = [];
      for (let i = 0; i < max; i++) {
        const shown = await g(() => window.__game.folk.talkShown());
        const live = await g(() => window.__game.folk.talking());
        if (!live) return said;
        if (!shown) {
          // between lines: a question box he opened is answered and closed (the AI away: the gentle line)
          if (await g(() => !!document.getElementById('sc-ask'))) await askOnce();
          await wait(200);
          continue;
        }
        if (!shown.written) {
          await wait(200); // (never Enter to hurry it: an Enter as it finishes would choose the first reply)
          continue;
        }
        if (said.at(-1)?.text !== shown.text) said.push({ who: shown.who, text: shown.text, replies: shown.replies });
        if (shown.asking) {
          await page.keyboard.type(typed);
          await page.keyboard.press('Enter');
        } else if (shown.replies) {
          const k = pick(shown);
          if (k === null) return said; // the caller takes over here
          await page.keyboard.press(String(k + 1));
        } else {
          await page.keyboard.press('Enter');
        }
        await wait(380);
      }
      return said;
    };

    // the question box in class: a question typed and sent, the professor's answer (the AI is away in the suite: the gentle line), closed
    let asked = null;
    const askOnce = async () => {
      if (!asked) {
        await page.type('#sc-ask input', 'What is a statement?');
        await page.keyboard.press('Enter');
        await until(() => !document.querySelector('#sc-ask .sc-a.thinking') && !!document.querySelector('#sc-ask .sc-a'), null, 20000);
        asked = await g(() => document.querySelector('#sc-ask .sc-a')?.textContent ?? '');
        await page.screenshot({ path: 'scripts/smoke-uni-ask.png' });
      }
      await page.click('#sc-ask [data-close]');
      await wait(300);
    };

    // a purse for the horse
    await g(() => {
      window.__game.getState().coins = 400;
    });

    // the road begun from INSIDE the hovel, the camera boxed in its room: the room
    // must not follow him out (it once threw on every frame there and froze the game)
    await g(() => window.__game.player.respawn(window.__game.wakeSpot.x, window.__game.wakeSpot.z));
    await wait(1600);
    const boxedIn = await g(() => window.__game.orbitCam.indoors());
    want(boxedIn > 0.5, `the camera never went indoors in the hovel (${boxedIn.toFixed(2)}), so the road from inside was not tried`);

    // the map's roads: one place to go from home (Highstrand: Martia is down the east road, walked), riding refused without a horse
    await page.keyboard.press('KeyM');
    await wait(500);
    const roads = await g(() => ({
      rows: document.querySelectorAll('#map-body .map-road').length,
      ride: [...document.querySelectorAll('#map-body [data-how="ride"]')].every((b) => b.disabled),
      uni: !!document.querySelector('#map-body [data-place="highstrand"]'),
      here: document.querySelector('#map-body .m-here')?.textContent,
    }));
    console.log('roads:', JSON.stringify(roads));
    want(roads.rows === 1, `the map offers ${roads.rows} roads from home, not 1`);
    want(!(await g(() => !!document.querySelector('#map-body [data-go="martia"]'))), 'the map still offers a journey to Martia (it is walked now)');
    want(roads.ride, 'riding is offered without a horse');
    want(roads.uni, 'Highstrand is not on the map');
    want(roads.here === 'you are here', 'no "you are here" on the map');
    await page.keyboard.press('KeyM');
    await wait(300);
    // Martia is out along the east road in the same world (the walk itself is the `ride` scenario's)
    await g(() => {
      const s = window.__game.realm.FOREGATE.spawn;
      window.__game.player.respawn(s.x, s.z);
    });
    want(await until(() => window.__game.places.region() === 'martia' && window.__game.school.whereAmI() === 'martia', null, 15000), 'Martia is not known as such (region / the save)');
    // (the eye eases out of a room at 6 a second: give it the frames to, at ~3 a second in software)
    await until(() => window.__game.orbitCam.indoors() < 0.01, null, 5000);
    const atMartia = await g(() => ({ y: window.__game.player.pos.y, enabled: window.__game.player.isEnabled(), where: window.__game.school.whereAmI(), indoors: window.__game.orbitCam.indoors() }));
    console.log('at Martia:', JSON.stringify(atMartia));
    want(atMartia.enabled, 'the keys were not handed back at Martia');
    want(atMartia.where === 'martia', 'the save does not say Martia');
    want(atMartia.indoors < 0.01, `the hovel's room followed him to Martia (camera indoors ${atMartia.indoors})`);
    await page.screenshot({ path: 'scripts/smoke-martia.png' });

    // the dealer: met, the horse bought and named
    await g(() => {
      const d = window.__game.realm.dealer;
      const p = window.__game.player;
      p.respawn(d.x + Math.sin(d.facing) * 1.4, d.z + Math.cos(d.facing) * 1.4);
    });
    await wait(400);
    const offered = await promptOffered();
    want(/horse dealer/i.test(offered), `the dealer's prompt said "${offered}"`);
    await page.keyboard.press('KeyE');
    await wait(900);
    const dealt = await talkThrough(() => 0);
    console.log('the dealer said:', dealt.map((l) => l.text).join(' / '));
    const horse = await g(() => ({ owns: window.__game.school.ownsHorse(), name: window.__game.getState().horse?.name, coins: window.__game.getState().coins }));
    want(horse.owns && horse.name === 'Bay' && horse.coins === 400 - 150, `the horse was not bought and named as asked (${JSON.stringify(horse)})`);
    const led = await g(() => { const s = window.__game.horse.steed(); const r = window.__game.horse.rail(); return s && Math.hypot(s.x - r.x, s.z - r.z); });
    want(led !== null && led < 0.5, `the bought mare was not led out to the rail (${led})`);

    // the ride north
    await g(() => window.__game.places.travelTo('campus', 'ride'));
    want(await until(() => window.__game.places.place() === 'campus' && !window.__game.places.travelling(), null, 120000), 'never arrived at the university');
    await wait(1500);
    const gate = await g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, toasts: (window.__seen?.toasts ?? []).join(' | '), called: document.body.classList.contains('called') }));
    console.log('at the gate:', JSON.stringify(gate));
    want(Math.hypot(gate.x - 0, gate.z - 52.2) < 1.5, 'not set down inside the gate');
    await page.screenshot({ path: 'scripts/smoke-uni-gate.png' });

    // the counselor: the owner's three ways in — a major in mind, then Computer Science
    await g(() => {
      const c = window.__game.places.away().counselor;
      window.__game.player.respawn(c.x - 1.2, c.z + 1.2, 0.5);
    });
    await wait(400);
    want(/counselor/i.test(await promptOffered()), 'no prompt to talk with the counselor');
    await page.keyboard.press('KeyE');
    await wait(900);
    // (the ten peaks, 2026-12-03: a major in mind → which campus teaches it — Coppercrown, the Tech Campus,
    // perhaps a page on — → Computer Science → make it my major)
    const counselPick = (s) => {
      for (const re of [/major in mind/, /^Coppercrown/, /^Computer Science$/, /^Make (Computer Science|it) my major/]) {
        const i = s.replies.findIndex((r) => re.test(r));
        if (i >= 0) return i;
      }
      const more = s.replies.findIndex((r) => /^More…/.test(r));
      return more >= 0 ? more : s.replies.length - 1;
    };
    const counsel = await talkThrough(counselPick);
    console.log('the counselor said:', counsel.map((l) => l.text).join(' / '));
    want(counsel.some((l) => /Congratulations/.test(l.text)), 'the counselor did not congratulate him');
    want(counsel.some((l) => l.replies?.length === 3 && /major in mind/.test(l.replies[0]) && /pick/.test(l.replies[1]) && /general education/.test(l.replies[2])), 'the three ways in were not offered');
    const enrolled = await g(() => ({ school: window.__game.getState().school, waymark: window.__game.places.waymark() }));
    want(enrolled.school?.major === 'cs', `not enrolled in Computer Science (${JSON.stringify(enrolled.school)})`);
    want(enrolled.waymark === 'hall', 'no waymark to the hall');
    // (2026-12-03) Software Engineering is offered as an open major, and every major is told of general education
    want(counsel.some((l) => l.replies?.some((r) => r === 'Software Engineering')), 'Software Engineering was not offered as an open major');
    want(counsel.some((l) => /general education: ENG 101 and 102, downstairs in the Scriptorium/.test(l.text)), 'the counselor did not say where general education is');
    // (2026-12-07) the counselor shows him where a class is: "Where do I find…?" → a particular class → "eng 101" typed → told and marked
    await wait(600);
    await g(() => {
      const c = window.__game.places.away().counselor;
      window.__game.player.respawn(c.x - 1.2, c.z + 1.2, 0.5);
    });
    await wait(400);
    await promptOffered();
    await page.keyboard.press('KeyE');
    await wait(900);
    const findPick = (s) => {
      if (/^Anything else/.test(s.text)) return s.replies.length - 1; // told once: goodbye
      for (const re of [/^Where do I find/, /^A particular class$/]) {
        const i = s.replies.findIndex((r) => re.test(r));
        if (i >= 0) return i;
      }
      return s.replies.length - 1;
    };
    const found = await talkThrough(findPick, 400, 'eng 101');
    console.log('asked where a class is:', found.map((l) => l.text).join(' / '));
    want(found.some((l) => /ENG 101, .*in the Scriptorium/.test(l.text)), 'the counselor did not say where ENG 101 meets');
    const toEng = await g(() => ({ waymark: window.__game.places.waymark(), hallWay: window.__game.places.hallWay() }));
    want(toEng.waymark === 'hall' && toEng.hallWay?.hall === 'en' && toEng.hallWay?.campus === 'commons', `no waymark to ENG 101's hall (${JSON.stringify(toEng)})`);
    // (2026-12-12) …and on into its very room: the mark is a way on foot (school/roomway.js), not the hall's front door,
    // and goes out only once he is in the room
    want(toEng.hallWay?.cls === 'eng101' && !!toEng.hallWay?.room, `the mark does not name ENG 101's room (${JSON.stringify(toEng.hallWay)})`);
    // (far off, at the gate, the mark hangs at the hall's door: the way on foot is worked out about the hall — so he is
    // stood at the Scriptorium's door, and the mark asked once a frame or two has drawn it)
    const was = await g(() => {
      const P = window.__game.places;
      const d = P.away().halls?.[P.hallWay().hall]?.door;
      const at = { ...window.__game.player.pos };
      if (d) window.__game.player.respawn(d.x, d.z, (d.y ?? 0) + 0.5);
      return at;
    });
    await wait(1200);
    await g(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const toRoom = await g(() => {
      const P = window.__game.places;
      const m = P.roomMark();
      const room = P.away().classrooms[P.hallWay().room];
      return { paces: m?.paces ?? null, label: document.getElementById('waymark')?.textContent ?? '', room: room && { box: room.box, y: room.y } };
    });
    toRoom.was = was;
    console.log('the way to ENG 101:', JSON.stringify({ paces: toRoom.paces, label: toRoom.label }));
    want(toRoom.paces > 5, `no way on foot to ENG 101's room (${toRoom.paces})`);
    want(!toRoom.label || /ENG 101/.test(toRoom.label), `the waymark does not name ENG 101 (${toRoom.label})`);
    if (toRoom.room) {
      await g((r) => {
        const b = r.box;
        window.__game.player.respawn((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2, (r.y ?? b.minY ?? 0) + 0.3);
      }, toRoom.room);
      want(await until(() => window.__game.places.waymark() === null, null, 10000), 'stood in ENG 101\'s room, the mark is still up');
      want(await until(() => window.__seen?.toasts?.some?.((t) => /ENG 101, .* meets here/.test(t)) ?? true, null, 6000), 'nothing said on finding ENG 101\'s room');
      await g((p) => window.__game.player.respawn(p.x, p.z, p.y + 0.3), toRoom.was);
      await wait(600);
    }
    // the course catalogue (the ten peaks, 2026-12-03: a row of peaks, then a peak's halls or its degrees):
    // the Degrees open on his major's peak, Coppercrown — Computer Science his, Software Engineering's thirteen —;
    // Coppercrown's hall teaches both; the Commons' Scriptorium carries general education's tag on ENG 101 and 102
    await g(() => { window.__game.school.openCatalogue({ hall: 'degrees' }); });
    await page.waitForSelector('.sc-degree', { timeout: 15000 }).catch(() => {});
    const degrees = await g(() => ({
      peaks: document.querySelectorAll('.sc-peaks [data-peak]').length,
      on: document.querySelector('.sc-peaks .on')?.dataset.peak ?? null,
      peakTab: document.querySelector('.sc-tabs [data-degrees].on')?.dataset.degrees ?? null,
      heads: [...document.querySelectorAll('.sc-degree .sc-dept')].map((h) => h.textContent.trim()),
      mine: [...document.querySelectorAll('.sc-degree.mine .sc-dept')].map((h) => h.textContent).join(' | '),
      seChips: [...document.querySelectorAll('.sc-degree')].find((d) => /^Software Engineering/.test(d.querySelector('.sc-dept')?.textContent ?? ''))?.querySelectorAll('.sc-chip').length ?? 0,
    }));
    console.log('the Degrees:', JSON.stringify(degrees));
    want(degrees.peaks === 11 && degrees.on === 'degrees' && degrees.peakTab === 'tech', `the catalogue's peaks and the Degrees (${JSON.stringify(degrees)})`);
    want(['Computer Science', 'Software Engineering'].every((n) => degrees.heads.some((h) => h.startsWith(n))), `Coppercrown's degrees listed (${degrees.heads.join(' | ')})`);
    want(/Computer Science/.test(degrees.mine), `his major is not marked (${degrees.mine})`);
    want(degrees.seChips === 13, `Software Engineering's thirteen classes (${degrees.seChips})`);
    await page.screenshot({ path: 'scripts/smoke-uni-degrees.png' });
    await page.click('.sc-peaks [data-peak="tech"]');
    await wait(300);
    const csTab = await g(() => ({ tabs: [...document.querySelectorAll('.sc-tabs [data-hall]')].map((b) => b.textContent), depts: [...document.querySelectorAll('.sc-dept')].map((h) => h.textContent), se: [...document.querySelectorAll('.sc-code-tag')].filter((t) => /^SE /.test(t.textContent)).length }));
    want(csTab.tabs.includes('Computer Science & Software Engineering') && csTab.depts.join('|').includes('Computer Science|Software Engineering') && csTab.se === 6, `Coppercrown's CS hall: its two subjects and six SE classes (${JSON.stringify(csTab)})`);
    await page.click('.sc-peaks [data-peak="commons"]');
    await wait(300);
    await page.click('.sc-tabs [data-hall="en"]');
    await wait(300);
    const geTags = await g(() => [...document.querySelectorAll('.sc-class')].filter((c) => c.querySelector('.sc-gened')).map((c) => c.querySelector('.sc-code-tag').textContent));
    want(geTags.join(',') === 'ENG 101,ENG 102', `general education tagged in the Scriptorium's tab (${geTags.join(',')})`);
    await page.click('.sc-overlay [data-close]');
    await wait(300);
    want(await g(() => !document.querySelector('.sc-overlay')), 'the catalogue did not close');

    // up the grand stair to the gallery, into the Ivy Room upstairs, and over the bridge
    const walk = async (pts, ms = 40000) => {
      await g((p) => new Promise((done) => window.__game.player.walkRoute(p, done)), pts).catch(() => {});
      return g(() => ({ x: window.__game.player.pos.x, y: window.__game.player.pos.y, z: window.__game.player.pos.z }));
    };
    await g(() => window.__game.player.respawn(29.5, -1, 0.5));
    const top = await walk([{ x: 31, z: -1 }, { x: 37.4, z: -1 }, { x: 40.6, z: -1 }]);
    console.log('up the stair:', JSON.stringify(top));
    want(Math.abs(top.y - 4.3) < 0.15 && top.x > 39.5, `not up on the gallery (${JSON.stringify(top)})`);
    const ivy = await walk([{ x: 40.6, z: -4.5 }, { x: 40.6, z: -9 }, { x: 36, z: -10.5 }]);
    want(Math.abs(ivy.y - 4.3) < 0.15 && ivy.z < -7, `not in the Ivy Room upstairs (${JSON.stringify(ivy)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-upstairs.png' });
    await g(() => window.__game.player.respawn(40, 10, 5));
    const bridge = await walk([{ x: 40, z: 13 }, { x: 40, z: 20 }]);
    console.log('on the bridge:', JSON.stringify(bridge));
    want(Math.abs(bridge.y - 4.3) < 0.15 && bridge.z > 18, `not up on the bridge (${JSON.stringify(bridge)})`);
    await g(() => window.__game.player.respawn(30, 20.5, 0));
    const under = await walk([{ x: 46, z: 20.5 }]);
    want(Math.abs(under.y) < 0.15 && under.x > 44, `the path under the bridge was not walked at ground level (${JSON.stringify(under)})`);

    // a lesson: CS 101's first, heard through at a desk in the Lantern Room — on Coppercrown, the Tech Campus,
    // since the ten peaks (2026-12-03: the Commons' old CS hall is the Hall of Mathematics now)
    await g(() => {
      window.__game.places.enter('tech');
    });
    want(await until(() => window.__game.places.peak() === 'tech' && !window.__game.places.travelling(), null, 150000), 'never on Coppercrown for CS 101');
    const lesson = await g(() => window.__game.places.away().classrooms.wren.seats[1]);
    await g((s) => window.__game.player.respawn(s.x - 0.4, s.z, (s.y ?? 0) + 0.5), lesson);
    await wait(500);
    want(/desk/.test(await promptOffered()), 'no desk offered in the Lantern Room');
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.school.inClass(), null, 8000), 'the class never began');
    const seated = await g(() => ({ mode: window.__game.player.mode, desk01: window.__game.player.desk01 }));
    want(seated.mode === 'desk', `not seated at the desk (${seated.mode})`);
    let checks = 0;
    let slate = false;
    const heard = await talkThrough((s) => {
      const r = s.replies;
      if (r.some((x) => /^CS 101/.test(x))) return r.findIndex((x) => /^CS 101/.test(x));
      if (r.some((x) => /^Lesson 1:/.test(x))) return r.findIndex((x) => /^Lesson 1:/.test(x));
      if (r.some((x) => /Open my slate/.test(x))) return slate ? r.findIndex((x) => /Skip/.test(x)) : null;
      if (r.some((x) => /I have a question/.test(x))) return asked === null ? 0 : r.findIndex((x) => /go on/.test(x));
      if (r.some((x) => /notebook/i.test(x))) return r.findIndex((x) => /Skip/.test(x));
      if (r.some((x) => /Explain it/.test(x))) return 1;
      if (r.some((x) => /All right, I’ll try/.test(x))) return 1;
      if (r.some((x) => /journal for tomorrow/.test(x))) return 0;
      if (r.some((x) => /log this lesson/i.test(x))) return 0;
      if (r.some((x) => /Start it now/.test(x))) return 1;
      checks++;
      return 0;
    }, 900);
    // the slate: it opens full screen over the class, runs, and lets him go back
    if (await g(() => window.__game.folk.talking())) {
      await wait(450); // (a line is deaf for 300 ms once it is written: a key pressed sooner is lost — talk.js)
      await page.keyboard.press(String((await g(() => window.__game.folk.talkShown())).replies.findIndex((x) => /Open my slate/.test(x)) + 1));
      want(await until(() => !!document.querySelector('.slate-root'), null, 20000), 'the slate never opened');
      await wait(800);
      await page.screenshot({ path: 'scripts/smoke-uni-slate.png' });
      // a question asked from the slate, with the AI away: the gentle line
      slate = true;
      // left without passing: Back to class, and yes to its question (the code is kept)
      await page.click('.slate-root [data-act="leave"]');
      await wait(800);
      await page.click('[data-dlg="yes"]');
      want(await until(() => !document.querySelector('.slate-root'), null, 15000), 'the slate would not let him back to class');
      heard.push(...(await talkThrough((s) => {
        const r = s.replies;
        if (r.some((x) => /Open my slate/.test(x))) return r.findIndex((x) => /Skip/.test(x));
        if (r.some((x) => /I have a question/.test(x))) return r.findIndex((x) => /go on/.test(x));
        if (r.some((x) => /notebook/i.test(x))) return r.findIndex((x) => /Skip/.test(x));
        if (r.some((x) => /Explain it/.test(x))) return 1;
        if (r.some((x) => /All right, I’ll try/.test(x))) return 1;
        if (r.some((x) => /journal for tomorrow/.test(x))) return 0;
        if (r.some((x) => /log this lesson/i.test(x))) return 0;
        if (r.some((x) => /Start it now/.test(x))) return 1;
        checks++;
        return 0;
      }, 800)));
    }
    console.log(`the lesson: ${heard.length} lines, ${checks} checks answered; first "${heard[0]?.text}"; asked → "${asked}"`);
    want(asked && /can’t reach you just now/.test(asked) && !/key/i.test(asked), `the question with the AI away was answered "${asked}"`);
    want(heard.some((l) => /Professor Wren/.test(l.who)), 'Professor Wren never spoke');
    want(checks >= 2, `only ${checks} quick questions were met`);
    const after = await g(() => {
      const s = window.__game.getState();
      const today = s.quests.daily.deeds ?? [];
      return { done: Object.keys(s.school?.done ?? {}), deeds: today.map((d) => d.text + (d.completed ? ' ✓' : '')), ahead: Object.values(s.quests.ahead ?? {}).flat().map((d) => d.text), wis: s.stats.wis, inClass: window.__game.school.inClass() };
    });
    console.log('after the lesson:', JSON.stringify(after));
    want(after.done.includes('cs101-1'), 'lesson cs101-1 was not marked heard');
    want(after.deeds.some((d) => /Studied CS 101/.test(d) && d.endsWith('✓')), 'the lesson was not logged as a deed done');
    want(after.ahead.length >= 1, 'the homework did not go onto tomorrow’s board');
    want(!after.inClass, 'still in class after the lesson');
    await page.screenshot({ path: 'scripts/smoke-uni-class.png' });

    // the notebook: the board copied in, and the whole of it downloadable as Markdown
    const md = await g(() => window.__game.school.notebookMarkdown());
    if (md) want(/# .*notebook/i.test(md) && /## Words/.test(md) && /## Homework/.test(md), 'the notebook Markdown lacks its parts');

    // back to the Commons for the rest
    await g(() => {
      window.__game.places.enter('commons');
    });
    want(await until(() => window.__game.places.peak() === 'commons' && !window.__game.places.travelling(), null, 150000), 'never back on the Commons');

    // ---- the campus built into the mountain (2026-12-02): a place of peace, its views, its water, its library ----
    const toPlace = async (name, dy = 0.2) => {
      await g(([n, dy]) => {
        const p = window.__game.places.away().places[n];
        window.__game.player.respawn(p.x, p.z, p.y + dy);
        if (p.facing !== undefined) window.__game.player.faceToward(p.x + Math.sin(p.facing), p.z + Math.cos(p.facing));
      }, [name, dy]);
      await wait(500);
    };
    const toSpot = async (id, dy = 0.2) => {
      await g(([id, dy]) => {
        const s = window.__game.places.away().spots.find((t) => t.id === id);
        window.__game.player.respawn(s.x, s.z, s.y + dy);
      }, [id, dy]);
      await wait(500);
    };
    const body = () => g(() => {
      const p = window.__game.player;
      return { x: +p.pos.x.toFixed(2), y: +p.pos.y.toFixed(2), z: +p.pos.z.toFixed(2), mode: p.mode, swimming: !!p.swimming, wading: !!p.wading, under: !!p.under, diving: !!p.diving, airborne: !!p.airborne };
    });
    // face a point and put the eye behind him, so W walks (or swims) straight at it
    const headTo = (x, z) => g(([x, z]) => {
      const p = window.__game.player;
      p.faceToward(x, z);
      window.__game.orbitCam.setView(Math.atan2(x - p.pos.x, z - p.pos.z) + Math.PI, 0.3, 5);
    }, [x, z]);
    // hold a key, watching his body every few frames; stops early once `done(body)` holds
    const holdWatching = async (key, ms, done = () => false) => {
      const seen = [];
      await page.keyboard.down(key);
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        const b = await body();
        seen.push(b);
        if (done(b)) break;
        await wait(150);
      }
      await page.keyboard.up(key);
      return seen;
    };
    const escUntilGone = async (sel) => {
      for (let i = 0; i < 4 && (await g((s) => !!document.querySelector(s), sel)); i++) {
        await page.keyboard.press('Escape');
        await wait(600);
      }
      return !(await g((s) => !!document.querySelector(s), sel));
    };
    // count the place's splashes (main.js calls away.splash for each)
    await g(() => {
      const a = window.__game.places.away();
      a.__splashes = [];
      const s = a.splash;
      a.splash = (x, y, z, size) => (a.__splashes.push(+size.toFixed(2)), s(x, y, z, size));
    });

    // a place of peace: no stamina spent walking, running or swinging, and no swing at all
    await toPlace('lawn');
    const before = await g(() => ({ st: window.__game.getState().stamina.current, peaceful: !!window.__game.player.peaceful }));
    await headTo(0, 30);
    await page.keyboard.down('ShiftLeft');
    await holdWatching('KeyW', 2500);
    await page.keyboard.up('ShiftLeft');
    await page.keyboard.press('KeyF');
    await wait(900);
    const peace = await g(() => ({ st: window.__game.getState().stamina.current, attacking: window.__game.player.mode === 'attack' }));
    console.log('a place of peace:', JSON.stringify({ before, peace }));
    want(before.peaceful, 'not peaceful at the university');
    want(peace.st === before.st, `stamina spent at Highstrand (${before.st} → ${peace.st})`);
    want(!peace.attacking && /No fighting at Highstrand/.test(await seenToasts()), 'a swing was not refused with the peace line');

    // a view: E at the east platform's look-out turns him to the sea and names it
    await toSpot('view:east');
    want(/look out/.test(await promptOffered()), 'no look-out offered at the east platform');
    await page.keyboard.press('KeyE');
    await wait(2200);
    want(/Whale’s Road/.test(await seenCaptions()), 'the look-out did not name the view');
    await page.screenshot({ path: 'scripts/smoke-uni-view.png' });

    // the pond: in from the beach — wading, then swimming; C ducks him under and lets him up
    await toPlace('beach');
    await headTo(-20, -32);
    const wadeIn = await holdWatching('KeyW', 12000, (b) => b.swimming);
    let waded = wadeIn.some((b) => b.wading);
    const swam = wadeIn.some((b) => b.swimming);
    if (!waded && swam) {
      // (2026-12-03: the Commons grown heavier, a frame in the software renderer can carry him across the
      // shallows between two looks: so he is stood where the water is knee-deep on that same line instead)
      const shallow = await g(() => {
        const A = window.__game.places.away();
        const b = A.places.beach;
        for (let k = 0; k <= 1; k += 0.01) {
          const x = b.x + (-20 - b.x) * k;
          const z = b.z + (-32 - b.z) * k;
          const surf = A.waterAt(x, z);
          const d = surf === null || surf === undefined ? 0 : surf - A.groundAt(x, z, surf + 2);
          if (d > 0.5 && d < 0.8) return { x, z, y: A.groundAt(x, z, surf + 2) };
        }
        return null;
      });
      if (shallow) {
        await g((p) => window.__game.player.respawn(p.x, p.z, p.y + 0.3), shallow);
        await wait(900);
        waded = await g(() => window.__game.player.wading);
      }
      if (waded) {
        await headTo(-20, -32);
        await holdWatching('KeyW', 12000, (b) => b.swimming);
      }
    }
    console.log('into the pond:', JSON.stringify(wadeIn.at(-1)), 'waded', waded, 'swam', swam);
    want(waded && swam, `did not wade and then swim from the beach (${JSON.stringify(wadeIn.at(-1))})`);
    await holdWatching('KeyW', 1500);
    await page.screenshot({ path: 'scripts/smoke-uni-swim.png' });
    const ducked = await holdWatching('KeyC', 2500, (b) => b.under);
    want(ducked.some((b) => b.under), 'C did not take him under');
    want(await until(() => !window.__game.player.under, null, 15000), 'he never came back up');
    want(await g(() => window.__game.player.swimming), 'not swimming after coming up');

    // the Waterfall Trail (the owner: "a secluded area that you have to hike to get to in a dirt path"):
    // from the trailhead behind the CS hall, along the trail's whole line, down into the glade
    await toPlace('trailhead');
    const trail = await g(() => window.__game.places.away().trail);
    want(Array.isArray(trail) && trail.length > 60, `no trail to walk (${trail?.length})`);
    const hiked = await walk(trail.slice(1));
    const end = trail.at(-1);
    console.log('the hike:', JSON.stringify(hiked), 'points', trail.length);
    want(Math.hypot(hiked.x - end.x, hiked.z - end.z) < 2.5 && Math.abs(hiked.y) < 0.6, `the trail did not bring him to the glade (${JSON.stringify(hiked)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-glade.png' });

    // off the top of the falls (no diving boards): head first into the deep water
    await toPlace('falls-top');
    const lip = await body();
    want(Math.abs(lip.y - 13.8) < 0.4, `not at the top of the falls (${JSON.stringify(lip)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-fallstop.png' });
    const splashesBefore = await g(() => window.__game.places.away().__splashes.length);
    await headTo(-19.5, -38);
    const fall = await holdWatching('KeyW', 9000, (b) => b.swimming);
    const dived = fall.some((b) => b.diving);
    const inPond = await until(() => window.__game.player.swimming, null, 15000);
    const splash = await g(() => window.__game.places.away().__splashes.slice(-3));
    console.log('the jump:', JSON.stringify({ dived, splash, end: fall.at(-1) }));
    want(dived, 'he did not go in head first off the top of the falls');
    want(inPond, 'he was not swimming after the jump');
    want(splash.length && (await g(() => window.__game.places.away().__splashes.length)) > splashesBefore && Math.max(...splash) >= 0.6, `no big splash from the top of the falls (${JSON.stringify(splash)})`);

    // through the falls: along the ledge at the cliff's foot, into the grotto, in at the water gate
    await toPlace('ledge');
    // (the grotto's pool fills its front, x −22.8..−16, z −46.4..−44: the ledge goes round it, west and behind)
    const grotto = await walk([{ x: -24.5, z: -43.6 }, { x: -23.4, z: -45.2 }, { x: -23.4, z: -47.3 }, { x: -20, z: -47.3 }]);
    console.log('through the falls:', JSON.stringify(grotto));
    want(Math.abs(grotto.y - 0.05) < 0.2 && grotto.z < -46.5, `not on the grotto's ledge behind the falls (${JSON.stringify(grotto)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-grotto.png' });
    const inGate = await walk([{ x: -20, z: -47.6 }, { x: -20, z: -50.8 }]);
    want(Math.abs(inGate.y - 0.6) < 0.15 && inGate.z < -50, `not in the library by the water gate (${JSON.stringify(inGate)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-library.png' });

    // the dry door, to the right of the falls
    await toPlace('door');
    const dry = await walk([{ x: -11, z: -46 }, { x: -11, z: -50.5 }]);
    console.log('in at the dry door:', JSON.stringify(dry));
    want(Math.abs(dry.y - 0.6) < 0.15 && dry.z < -50, `not in the library by the dry door (${JSON.stringify(dry)})`);

    // the library: a hall's shelves (the Commons' library keeps its own halls' books — CS is Coppercrown's now)
    await toSpot('shelf:en:0');
    want(/shel(f|ves)/.test(await promptOffered()), 'no shelf offered');
    await page.keyboard.press('KeyE');
    want(await until(() => /ENG 101/.test(document.querySelector('.lib-overlay')?.textContent ?? ''), null, 15000), 'the English shelves did not open on their books');
    await page.screenshot({ path: 'scripts/smoke-uni-book.png' });
    want(await escUntilGone('.lib-overlay'), 'the book would not close');
    // a carrel on the gallery: he sits and studies (the cards of the lesson he heard)
    await toSpot('carrel:0');
    want(/study/.test(await promptOffered()), 'no carrel offered on the gallery');
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.player.mode === 'desk' && !!document.querySelector('.lib-overlay'), null, 15000), 'he did not sit down to study');
    await page.screenshot({ path: 'scripts/smoke-uni-study.png' });
    want(await escUntilGone('.lib-overlay'), 'the study would not close');
    await holdWatching('KeyW', 1200);
    // a computer: the workbench opens full screen
    await toSpot('computer:0');
    want(/computer/.test(await promptOffered()), 'no computer offered');
    await page.keyboard.press('KeyE');
    want(await until(() => !!document.querySelector('.wb-root'), null, 15000), 'the computer did not open');
    await page.screenshot({ path: 'scripts/smoke-uni-computer.png' });
    want(await escUntilGone('.wb-root'), 'the computer would not let him go');
    await holdWatching('KeyW', 1200);
    // a page printed: kept in his papers at once, its sheet out in the printer's tray, collected
    await g(() => window.__game.places.library.printPaper({ kind: 'page', title: 'A plan for the week', body: 'Study CS 101 every evening after tennis.' }, 0));
    want(await until(() => window.__game.places.away().library.printers[0].waiting() >= 1, null, 20000), 'no sheet came out of the printer');
    await toSpot('printer:0');
    want(/collect your paper/.test(await promptOffered()), 'the printer did not offer the paper');
    await page.keyboard.press('KeyE');
    want(await until(() => /A plan for the week/.test(document.querySelector('.lib-overlay')?.textContent ?? ''), null, 15000), 'the paper was not shown');
    const kept = await g(() => (window.__game.getState().papers ?? []).map((p) => p.title));
    want(kept.includes('A plan for the week'), `the paper is not in his papers (${JSON.stringify(kept)})`);
    want(await g(() => window.__game.places.away().library.printers[0].waiting() === 0), 'the sheet is still in the tray');
    await page.screenshot({ path: 'scripts/smoke-uni-paper.png' });
    want(await escUntilGone('.lib-overlay'), 'the papers would not close');
    // the librarian: met, named
    await toSpot('librarian');
    want(/librarian/.test(await promptOffered()), 'no librarian offered');
    await page.keyboard.press('KeyE');
    await wait(900);
    const lib = await talkThrough((shown) => {
      const i = shown.replies.findIndex((r) => /look around|goodbye/i.test(r));
      return i >= 0 ? i : shown.replies.length - 1;
    });
    console.log('the librarian said:', lib.map((l) => l.text).join(' / ').slice(0, 300));
    want(lib.some((l) => /Aldous Penn/.test(l.text)), 'the librarian did not give his name');
    want(await g(() => !!window.__game.getState().school?.met?.librarian), 'the librarian was not met');

    // ---- English (2026-12-02): the Scriptorium, a class in the Quill Room, the writing desk ----
    await toPlace('scriptorium');
    const before_door = await body();
    want(Math.abs(before_door.y - 3.0) < 0.3, `not before the Scriptorium's door (${JSON.stringify(before_door)})`);
    const inHall = await walk([{ x: -28.5, z: -1 }]);
    want(Math.abs(inHall.y - 3.3) < 0.2 && inHall.x < -27, `not in at the Scriptorium's door (${JSON.stringify(inHall)})`);
    await page.screenshot({ path: 'scripts/smoke-uni-scriptorium.png' });
    await toSpot('desk:marsh:0');
    want(/desk/.test(await promptOffered()), 'no desk offered in the Quill Room');
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.school.inClass(), null, 15000), 'the English class never began');
    want(await until(() => /Marsh/.test(window.__game.folk.talkShown()?.who ?? ''), null, 30000), 'Professor Marsh never spoke');
    await page.screenshot({ path: 'scripts/smoke-uni-quill.png' });
    for (let i = 0; i < 4 && (await g(() => window.__game.school.inClass())); i++) {
      await page.keyboard.press('Escape');
      await wait(900);
      if (await g(() => !!document.querySelector('[data-dlg="yes"]'))) await page.click('[data-dlg="yes"]');
      await wait(600);
    }
    want(!(await g(() => window.__game.school.inClass())), 'could not leave the English class');
    await holdWatching('KeyW', 1200);
    // the writing desk on ENG 101's first writing exercise: the model answer ticks every check
    const ex = await g(() => window.__game.school.lesson('eng101-1')?.steps.find((st) => st.code?.kind === 'write')?.code ?? null);
    want(!!ex, 'ENG 101 lesson 1 has no writing exercise');
    if (ex) {
      await g((x) => { window.__wrote = null; window.__game.school.openSlate(x, {}).then((r) => (window.__wrote = r)); }, ex);
      want(await until(() => !!document.querySelector('.wr-root textarea'), null, 20000), 'the writing desk never opened');
      await g((t) => {
        const ta = document.querySelector('.wr-root textarea');
        ta.value = t;
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      }, ex.solution);
      want(await until(() => !!document.querySelector('.wr-score.all'), null, 10000), 'the model answer did not tick every check');
      await page.screenshot({ path: 'scripts/smoke-uni-writer.png' });
      await page.click('.wr-root [data-act="done"]');
      want(await until(() => !document.querySelector('.wr-root') && window.__wrote, null, 15000), 'the writing desk would not close');
      want(await g(() => window.__wrote?.passed === true), `the writing was not judged passed (${JSON.stringify(await g(() => window.__wrote))})`);
    }

    // a reload at the university begins him there
    await page.reload({ waitUntil: WAIT });
    want(await until(() => window.__game?.places?.place() === 'campus' && !window.__game.places.travelling(), null, 60000), 'a reload did not begin him at the university');

    // and the ride home
    await g(() => window.__game.places.travelTo('village', 'ride'));
    want(await until(() => window.__game.places.place() === 'village' && !window.__game.places.travelling(), null, 120000), 'never got home');
    const home = await g(() => ({ z: window.__game.player.pos.z, where: window.__game.school.whereAmI() }));
    want(home.where === 'village' && home.z > 60, `not home at the east road (${JSON.stringify(home)})`);
  }

  if (scenario === 'tutors') {
    // The Tutors and the Quiet Rooms (2026-12-13), in the real built game: a save at the Commons with three
    // lessons of HIST 101 heard and two of their sets of homework waiting; the wing's door opened by E (and
    // never shut on a man in its sweep); a tutor offered only in the tutors' own room; Theo met and talked
    // with, and his sheet — a question, "say that another way", a practice test (school.tests untouched,
    // school.practice written), the plan, a homework set done — with the AI stubbed and every body it was sent
    // put to the server's own refuseBody, and the keys not his from E until the sheet is shut; a study room's
    // door, its whiteboard drawn on (synthetic pointer events) and typed on (real keys), the save written and
    // the board on the wall no longer blank; the table's desk; a reload that keeps the board; and NOTHING
    // PAID through all of it (no XP, coins, stamina, streak, daily deed or history line).
    const want = (ok, what) => {
      if (!ok) errors.push(`tutors: ${what}`);
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const g = (fn, arg) => page.evaluate(fn, arg);
    const until = async (test, arg, ms = 60000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        if (await g(test, arg)) return true;
        await wait(300);
      }
      return false;
    };
    const F = 0.6; // the library's floor, and the Quiet Rooms'
    const stand = async (x, z) => {
      await g(([x, z, y]) => window.__game.player.respawn(x, z, y), [x, z, F + 0.2]);
      await wait(500);
    };
    const toSpot = async (id) => {
      const s = await g((id) => {
        const s = window.__game.places.away().spots.find((t) => t.id === id);
        if (s) window.__game.player.respawn(s.x, s.z, (s.y ?? 0) + 0.2);
        return s ? { x: s.x, z: s.z } : null;
      }, id);
      await wait(500);
      return s;
    };
    const roomHere = () => g(() => { const p = window.__game.player.pos; return window.__game.places.away().rooms?.(p.x, p.y, p.z)?.id ?? null; });
    const headTo = (x, z) => g(([x, z]) => {
      const p = window.__game.player;
      p.faceToward(x, z);
      window.__game.orbitCam.setView(Math.atan2(x - p.pos.x, z - p.pos.z) + Math.PI, 0.25, 4.5);
    }, [x, z]);
    // W held until `done(position)` (or ms run out): where he got to
    const walkUntil = async (ms, done) => {
      await page.keyboard.down('KeyW');
      const t0 = Date.now();
      let at = null;
      while (Date.now() - t0 < ms) {
        at = await g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
        if (done(at)) break;
        await wait(120);
      }
      await page.keyboard.up('KeyW');
      await wait(300);
      return at;
    };
    const escUntilGone = async (sel) => {
      for (let i = 0; i < 4 && (await g((s) => !!document.querySelector(s), sel)); i++) {
        await page.keyboard.press('Escape');
        await wait(700);
      }
      return !(await g((s) => !!document.querySelector(s), sel));
    };
    // a click inside the page (as the benches do): at ~3 frames a second a pointer's own click can land on a
    // button the sheet has just drawn over
    const tap = (sel) => g((s) => { const b = document.querySelector(s); if (b && !b.disabled) b.click(); return !!b && !b.disabled; }, sel);
    // a talk pressed through (the university scenario's way): replies chosen by `pick(shown)`, lines moved on with Enter
    const talkThrough = async (pick, max = 300) => {
      const said = [];
      for (let i = 0; i < max; i++) {
        const shown = await g(() => window.__game.folk.talkShown());
        if (!(await g(() => window.__game.folk.talking()))) return said;
        if (!shown || !shown.written) {
          await wait(200); // (never Enter to hurry it: an Enter as it finishes would choose the first reply)
          continue;
        }
        if (said.at(-1)?.text !== shown.text) said.push({ who: shown.who, text: shown.text, replies: shown.replies });
        if (shown.replies) await page.keyboard.press(String(pick(shown) + 1));
        else await page.keyboard.press('Enter');
        await wait(380);
      }
      return said;
    };
    // the board's ink: the canvas's pixels darker than the board's white, every 97th looked at (read only: the
    // board's own blank() PAINTS it clean — whiteboard3d.js — and is never called here)
    const inkOn = () => g(() => {
      const b = window.__game.places.library.studyRooms()[0]?.board;
      if (!b?.canvas) return null;
      const d = b.canvas.getContext('2d').getImageData(0, 0, b.canvas.width, b.canvas.height).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4 * 97) if (d[i] + d[i + 1] + d[i + 2] < 600) n++;
      return { ink: n, version: b.texture.version };
    });

    // ---- a save at the Commons: enrolled, three lessons of HIST 101 heard, two of their sets waiting ----
    await g(() => {
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const set = { set: today, best: 0, of: 0, tries: 0 };
      window.__game.getState().school = {
        enrolled: today,
        major: 'english',
        track: 'major',
        done: { 'hist101-1': today, 'hist101-2': today, 'hist101-3': today },
        homework: { 'hist101-2': { ...set }, 'hist101-3': { ...set } },
      };
      window.__game.bonds.save();
      window.__game.places.enter('commons');
    });
    want(await until(() => window.__game.places.peak() === 'commons' && !window.__game.places.travelling(), null, 150000), 'never set down on the Commons');
    await wait(1500);
    // what could pay, as it stands now: it must stand so at the end — and the school's own records with it (a test
    // passed, a lesson heard, his place in a class: none of them is the Quiet Rooms' to write)
    const paid = () => g(() => {
      const s = window.__game.getState();
      return JSON.stringify({ stats: s.stats, coins: s.coins, stamina: s.stamina.current, streak: s.streak, daily: s.quests.daily.deeds, history: s.history.length, rank: s.rank, tests: s.school?.tests ?? null, done: s.school?.done ?? null, resume: s.school?.resume ?? null });
    });
    const paidBefore = await paid();

    // ---- the places of the wing ("at" in the test world reads these), each in its own camera room ----
    const placed = await g(() => {
      const A = window.__game.places.away();
      const out = {};
      for (const n of ['library', 'quiet', 'study-1', 'study-2', 'tutors']) {
        const p = A.places[n];
        out[n] = p ? A.rooms?.(p.x, p.y + 0.1, p.z)?.id ?? 'no room' : 'missing';
      }
      return out;
    });
    console.log('the wing’s places:', JSON.stringify(placed));
    want(placed.library === 'library' && placed.quiet === 'quiet' && placed['study-1'] === 'study:0' && placed['study-2'] === 'study:1' && placed.tutors === 'tutors', `the wing's places do not stand in their rooms (${JSON.stringify(placed)})`);
    const wing = await g(() => ({
      tutors: window.__game.places.library.tutors().map((t) => t.id),
      doors: window.__game.places.library.doors().map((d) => d.id),
      rooms: window.__game.places.library.studyRooms().map((r) => r.id),
    }));
    want(wing.tutors.join() === 'ines,theo,hana' && wing.doors.length === 3 && wing.rooms.join() === 'study:0,study:1', `the wing (${JSON.stringify(wing)})`);

    // ---- the wing's door, from the hall: E opens it; E stood in its sweep is refused, and it stays open ----
    const quietDoor = () => g(() => window.__game.places.library.doors().find((d) => d.id === 'quiet-door')?.swing.isOpen() ?? null);
    await stand(-7.6, -62.2);
    want((await roomHere()) === 'library', `not in the library's hall before the wing's door (${await roomHere()})`);
    want(/open the door/.test(await promptOffered()), `the wing's door was not offered ("${await promptOffered()}")`);
    want((await quietDoor()) === false, 'the wing’s door was not shut at the start');
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.places.library.doors().find((d) => d.id === 'quiet-door').swing.isOpen(), null, 10000), 'E did not open the wing’s door');
    await wait(1800); // (its leaf swung back)
    await headTo(-3, -62.2);
    await page.screenshot({ path: 'scripts/smoke-tutors-door.png' });
    await stand(-5.4, -62.2);
    want((await roomHere()) === 'quiet', `not in the passage, in the door's sweep (${await roomHere()})`);
    want(/shut the door/.test(await promptOffered()), `the open door did not offer to shut ("${await promptOffered()}")`);
    await page.keyboard.press('KeyE');
    want(await until(() => /Step clear of the door first/.test((window.__seen?.toasts ?? []).join(' | ')), null, 6000), 'E in the door’s sweep was not refused in its words');
    await wait(1500);
    want((await quietDoor()) === true, 'the wing’s door shut on a man standing in its sweep');
    // the passage, east: the study rooms' doors on the left, the tutors' archway on the right
    await stand(-4.6, -62.2);
    await headTo(5, -62.2);
    await wait(900);
    await page.screenshot({ path: 'scripts/smoke-tutors-wing.png' });
    // through the archway into the tutors' room, the eye behind him as he walks: the room's box holds the eye
    // close behind his head, so it rises over him and looks on past him — the tutors are in view, his head not in
    // front of them (2026-12-14, the owner: "fix number 5")
    await stand(-0.4, -60.7);
    await g(() => {
      const p = window.__game.player;
      const T = window.__game.places.library.tutors().find((t) => t.id === 'theo');
      p.faceToward(T.x, T.z);
      window.__game.orbitCam.setView(Math.atan2(T.x - p.pos.x, T.z - p.pos.z) + Math.PI, 0.3, 5);
    });
    await wait(1800);
    const archView = await g(() => {
      const G = window.__game;
      const cam = G.camera;
      const p = G.player.pos;
      const head = p.y + 1.5;
      const ndc = (x, y, z) => {
        const v = cam.position.clone().set(x, y, z).project(cam);
        return { x: v.x, y: v.y, z: v.z };
      };
      const T = G.places.library.tutors().find((t) => t.id === 'theo');
      const t = ndc(T.x, head, T.z);
      const me = ndc(p.x, head, p.z);
      return { room: G.places.away()?.rooms?.(p.x, p.y, p.z)?.id ?? null, eyeOver: cam.position.y - head, back: Math.hypot(cam.position.x - p.x, cam.position.z - p.z), theo: t, me, apart: Math.hypot(t.x - me.x, t.y - me.y) };
    });
    console.log('the archway view:', JSON.stringify(archView));
    want(archView.room === 'tutors', `not in the tutors' room at the archway (${archView.room})`);
    want(Math.abs(archView.theo.x) < 0.95 && Math.abs(archView.theo.y) < 0.95 && archView.theo.z < 1, 'walking into the tutors’ room, Theo is out of view');
    want(archView.eyeOver > 0.5 && archView.apart > 0.3, `walking into the tutors’ room, the eye sits behind his head and his head hides Theo (${JSON.stringify(archView)})`);
    await page.screenshot({ path: 'scripts/smoke-tutors-archway.png' });

    // ---- a tutor is offered only in the tutors' own room: not from the passage, in the archway's mouth ----
    await stand(-0.4, -61.13);
    const archway = await g(() => { const p = window.__game.player.pos; return { room: window.__game.places.away().rooms(p.x, p.y, p.z)?.id ?? null, z: +p.z.toFixed(2), nearest: window.__game.places.nearest()?.id ?? null }; });
    await stand(-0.4, -60.5);
    const inRoom = await g(() => { const p = window.__game.player.pos; return { room: window.__game.places.away().rooms(p.x, p.y, p.z)?.id ?? null, nearest: window.__game.places.nearest()?.id ?? null }; });
    console.log('the tutor offered:', JSON.stringify({ archway, inRoom }));
    want(archway.room === 'quiet' && archway.nearest !== 'tutor:theo', `a tutor was offered from the passage, through the archway (${JSON.stringify(archway)})`);
    want(inRoom.room === 'tutors' && inRoom.nearest === 'tutor:theo', `Theo was not offered in the tutors' room (${JSON.stringify(inRoom)})`);
    want(/talk with a tutor/.test(await promptOffered()), `the tutor's prompt before they have met ("${await promptOffered()}")`);

    // ---- Theo: E, the talk (met; a lesson of HIST 101), then his sheet ----
    // (every time the keys are handed back is logged: from E until the sheet is shut, never — tutorHeld)
    await g(() => {
      const p = window.__game.player;
      const real = p.setEnabled.bind(p);
      window.__keysBack = [];
      p.setEnabled = (on) => {
        if (on) window.__keysBack.push({ held: window.__game.places.library.tutorHeld(), sheet: !!document.querySelector('[data-tutor]'), talking: !!window.__game.folk.talking(), t: Math.round(performance.now()) });
        return real(on);
      };
      // Theo's lips and eyes are main.js's to move: stepScholars hands him `speak` and a gaze each frame. What he is
      // handed is counted at his own update, so a talk that says who speaks but steps nobody is caught (review: the
      // tutors' stepping taken out of stepScholars passed when this read only who was speaking)
      window.__theo = { steps: 0, speak: 0, gaze: 0 };
      const theo = window.__game.places.library.tutors().find((t) => t.id === 'theo').scholar;
      const step = theo.update;
      theo.update = (dt, o) => {
        window.__theo.steps++;
        if (o?.speak) window.__theo.speak++;
        if (o?.gaze) window.__theo.gaze++;
        return step.call(theo, dt, o);
      };
    });
    await page.keyboard.press('KeyE');
    await wait(900);
    let chose = false;
    const talked = await talkThrough((s) => {
      const lesson = s.replies.indexOf('A lesson');
      if (lesson >= 0 && !chose) return (chose = true), lesson;
      const hist = s.replies.findIndex((r) => /^HIST 101\b/.test(r));
      if (hist >= 0) return hist;
      const more = s.replies.findIndex((r) => /^More…/.test(r));
      return more >= 0 ? more : s.replies.length - 1;
    });
    console.log('Theo said:', talked.map((l) => `${l.who}: ${l.text}`).join(' / ').slice(0, 900));
    want(talked.some((l) => /Theo Lindqvist/.test(l.text)) && talked.some((l) => l.replies?.includes('Where can I work in private?')), 'Theo did not introduce himself and ask what to work on');
    want(talked.some((l) => /HIST 101, lesson \d/.test(l.text)), 'the talk did not settle on a lesson of HIST 101');
    want(talked.every((l) => l.text.length <= 118 && (l.replies ?? []).every((r) => r.length <= 60)), 'a line or a reply too long for the box');
    want(await g(() => !!window.__game.getState().school?.met?.['tutor:theo']), 'Theo was not met');
    want(await until(() => !!document.querySelector('[data-tutor]') && !document.querySelector('[data-tutor]').hidden, null, 20000), 'Theo’s sheet never opened after the talk');
    const sheet = await g(() => ({
      id: document.querySelector('[data-tutor]')?.dataset.tutorId,
      tab: document.querySelector('[data-tutor-tab].on')?.dataset.tutorTab,
      cls: document.querySelector('[data-tutor-class]')?.value,
      lesson: document.querySelector('[data-tutor-lesson]')?.value,
      enabled: window.__game.player.isEnabled(),
      held: window.__game.places.library.tutorHeld(),
      theo: window.__theo,
    }));
    console.log('Theo’s sheet:', JSON.stringify(sheet));
    want(sheet.id === 'theo' && sheet.tab === 'lesson' && sheet.cls === 'hist101' && /^hist101-\d$/.test(sheet.lesson ?? ''), `the sheet did not open on the lesson chosen (${JSON.stringify(sheet)})`);
    want(!sheet.enabled && sheet.held, 'the keys were his under the tutor’s sheet');
    want(sheet.theo.speak > 0, `Theo’s lips never moved in the talk (${JSON.stringify(sheet.theo)})`);
    want(sheet.theo.gaze > 0, `Theo never looked up at him across his table (${JSON.stringify(sheet.theo)})`);

    // a question asked (the AI, stubbed), and a part of the lesson said another way
    const STUB = /who made it, when, and why/;
    await g(() => {
      const q = document.querySelector('[data-tutor-q]');
      q.value = 'Why does a historian care who wrote a source?';
      q.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await tap('[data-tutor-send]');
    want(await until((re) => new RegExp(re).test(document.querySelector('.tut-log .sc-a:not(.thinking)')?.textContent ?? ''), STUB.source, 20000), 'the question was not answered (the AI stubbed)');
    const part = await g(() => document.querySelector('[data-again]')?.dataset.again ?? null);
    want(!!part, 'no part of the lesson to say another way');
    if (part) {
      await tap(`[data-again="${part}"]`);
      want(await until(([p, re]) => { const o = document.querySelector(`[data-again-out="${p}"]`); return !!o && !o.hidden && !o.classList.contains('thinking') && new RegExp(re).test(o.textContent); }, [part, STUB.source], 20000), '“Say that another way” was not answered');
    }

    // the test tab: a practice test, laid over the sheet; the real test's record untouched
    const testsBefore = await g(() => JSON.stringify(window.__game.getState().school.tests ?? null));
    await tap('[data-tutor-tab="test"]');
    await wait(400);
    want(await tap('[data-act="practice"]'), 'no practice test offered on the test tab');
    want(await until(() => !!document.querySelector('[data-practice="hist101"]'), null, 15000), 'the practice test did not open');
    want(await g(() => document.querySelector('[data-tutor]').hidden && document.querySelector('[data-tutor]').dataset.handed === 'practice:hist101'), 'the tutor’s sheet was not put out of sight under the practice test');
    await tap('[data-practice="hist101"] [data-act="begin"]');
    await wait(300);
    let asked = 0;
    while (asked < 30 && (await g(() => !!document.querySelector('[data-practice="hist101"] [data-pick]') && !document.querySelector('[data-practice="hist101"] [data-hw-score]')))) {
      await tap(`[data-practice="hist101"] [data-pick="${asked % 2}"]`);
      await tap('[data-practice="hist101"] [data-act="next"]');
      await wait(120);
      asked++;
    }
    const practiced = await g(() => ({ score: document.querySelector('[data-practice="hist101"] [data-hw-score]')?.textContent.trim() ?? '', explain: document.querySelectorAll('[data-practice="hist101"] [data-act="explain"]').length }));
    console.log('the practice test:', JSON.stringify({ asked, ...practiced }));
    want(asked === 12 && /^\d+ of 12 right/.test(practiced.score), `the practice test was not twelve questions handed in (${asked}, "${practiced.score}")`);
    // a question missed, asked about (the tutor's helper: the AI)
    if (practiced.explain) {
      await tap('[data-practice="hist101"] [data-act="explain"]');
      want(await until((re) => new RegExp(re).test(document.querySelector('[data-practice="hist101"] [data-help]:not([hidden])')?.textContent ?? ''), STUB.source, 20000), 'Theo was not asked about a question missed');
    }
    await tap('[data-practice="hist101"] [data-act="close"]');
    want(await until(() => !document.querySelector('[data-practice]') && !document.querySelector('[data-tutor]').hidden, null, 10000), 'the tutor’s sheet did not come back after the practice test');
    want(await until((re) => new RegExp(re).test(document.querySelector('[data-tutor-plan]')?.textContent ?? ''), STUB.source, 20000), 'no plan after the practice test');
    const afterPractice = await g(() => ({ tests: JSON.stringify(window.__game.getState().school.tests ?? null), practice: window.__game.getState().school.practice?.hist101 ?? null, said: document.querySelector('[data-tutor-said]')?.textContent ?? '' }));
    console.log('after the practice test:', JSON.stringify(afterPractice));
    want(afterPractice.tests === testsBefore, `the practice test touched the real test's record (${testsBefore} → ${afterPractice.tests})`);
    want(afterPractice.practice?.tries === 1 && afterPractice.practice.of === 12, `the practice test was not kept (${JSON.stringify(afterPractice.practice)})`);
    want(/Practice test: \d+ of 12/.test(afterPractice.said), `the sheet did not say how the practice went ("${afterPractice.said}")`);

    // the homework tab: lesson 2's set, laid over the sheet, answered through (a hint asked of Theo on the first)
    await tap('[data-tutor-tab="homework"]');
    await wait(400);
    want(await tap('[data-tutor-hw="hist101-2"]'), 'lesson 2’s set was not offered on the homework tab');
    want(await until(() => !!document.querySelector('[data-hw="hist101-2"]'), null, 15000), 'lesson 2’s set did not open');
    await tap('[data-hw="hist101-2"] [data-act="begin"]');
    await wait(300);
    const kinds = [];
    for (let i = 0; i < 12 && (await g(() => !!document.querySelector('[data-hw="hist101-2"] [data-hw-item]'))); i++) {
      const kind = await g(() => document.querySelector('[data-hw="hist101-2"] [data-hw-item]').dataset.kind);
      kinds.push(kind);
      if (i === 0) {
        await tap('[data-hw="hist101-2"] [data-act="ask"]');
        want(await until((re) => new RegExp(re).test(document.querySelector('[data-hw="hist101-2"] [data-help]')?.textContent ?? ''), STUB.source, 20000), 'Theo’s hint did not come in the set');
      }
      if (await g(() => !!document.querySelector('[data-hw="hist101-2"] [data-pick]'))) await tap('[data-hw="hist101-2"] [data-pick="0"]');
      else await tap('[data-hw="hist101-2"] [data-act="show"]'); // (a typed one: shown, and counted missed)
      await tap('[data-hw="hist101-2"] [data-act="next"]');
      await wait(150);
    }
    const hwDone = await g(() => ({ score: document.querySelector('[data-hw="hist101-2"] [data-hw-score]')?.textContent.trim() ?? '', h: window.__game.getState().school.homework?.['hist101-2'] ?? null }));
    console.log('lesson 2’s set:', JSON.stringify({ kinds, ...hwDone }));
    want(kinds.length === 5 && /^\d of 5 right/.test(hwDone.score), `the set was not five questions answered (${kinds.join()}, "${hwDone.score}")`);
    want(!!hwDone.h?.done && hwDone.h.tries === 1 && hwDone.h.of === 5, `the set was not kept as done (${JSON.stringify(hwDone.h)})`);
    await tap('[data-hw="hist101-2"] [data-act="close"]');
    want(await until(() => !document.querySelector('[data-hw]') && !document.querySelector('[data-tutor]').hidden, null, 10000), 'the tutor’s sheet did not come back after the set');
    const stillHeld = await g(() => ({ enabled: window.__game.player.isEnabled(), held: window.__game.places.library.tutorHeld() }));
    want(!stillHeld.enabled && stillHeld.held, `the keys were handed back while the tutor's sheet was up (${JSON.stringify(stillHeld)})`);

    // shut: the keys come back — and were never handed back from E until now
    await tap('[data-tutor] [data-act="close"]');
    want(await until(() => !document.querySelector('[data-tutor]') && window.__game.player.isEnabled(), null, 10000), 'the keys did not come back when the tutor’s sheet was shut');
    const keysBack = await g(() => window.__keysBack);
    console.log('the keys handed back:', JSON.stringify(keysBack));
    want(keysBack.length >= 1 && keysBack.every((k) => !k.held && !k.sheet && !k.talking), `the keys were handed back between E at the tutor and the sheet shut (${JSON.stringify(keysBack)})`);
    want(await g(() => !window.__game.places.library.tutorHeld() && window.__game.places.library.tutorSpeaking() === null), 'the tutor still holds the keys, or still speaks');
    want(/talk with Theo/.test(await promptOffered()), `the tutor's prompt once they have met ("${await promptOffered()}")`);
    // the room, from its south-east corner by the archway: Theo at the middle table, Ines beyond him at the west one
    await stand(1.7, -60.6);
    await g(() => {
      const p = window.__game.player;
      const T = window.__game.places.library.tutors().find((t) => t.id === 'theo');
      p.faceToward(T.x, T.z);
      window.__game.orbitCam.setView(Math.atan2(T.x - p.pos.x, T.z - p.pos.z) + Math.PI, 0.18, 3.4);
    });
    await wait(1200);
    await page.screenshot({ path: 'scripts/smoke-tutors-room.png' });

    // ---- Study Room I: its door from the passage, in through it ----
    const studyDoor = () => g(() => window.__game.places.library.doors().find((d) => d.id === 'study-door:0')?.swing.isOpen() ?? null);
    await stand(-1.35, -62.5);
    want(/open the door/.test(await promptOffered()), `Study Room I's door was not offered ("${await promptOffered()}")`);
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.places.library.doors().find((d) => d.id === 'study-door:0').swing.isOpen(), null, 10000), 'E did not open Study Room I’s door');
    await wait(1800);
    await headTo(-1.35, -65.2);
    const walkedIn = await walkUntil(6000, (p) => p.z < -64.2);
    console.log('into Study Room I:', JSON.stringify(walkedIn), await roomHere());
    want((await roomHere()) === 'study:0', `did not walk in through Study Room I's door (${JSON.stringify(walkedIn)})`);
    want((await studyDoor()) === true, 'Study Room I’s door is not open');

    // ---- its whiteboard: a clean board; drawn on, typed on; kept; on the wall when he leaves it ----
    await toSpot('whiteboard:0');
    want((await roomHere()) === 'study:0', `the whiteboard's spot is not in Study Room I (${await roomHere()})`);
    want(/board/.test(await promptOffered()), `the whiteboard was not offered ("${await promptOffered()}")`);
    const clean = await inkOn();
    want(clean?.ink === 0, `the board was not clean at the start (${JSON.stringify(clean)})`);
    await page.keyboard.press('KeyE');
    want(await until(() => !!document.querySelector('.wbd-root[data-wbd="study:0"]'), null, 15000), 'the whiteboard did not open full screen');
    want(await g(() => document.querySelector('.wbd-board canvas') === window.__game.places.library.studyRooms()[0].board.canvas), 'the editor is not drawing on the board’s own canvas');
    want(await g(() => !window.__game.player.isEnabled()), 'the keys were his under the whiteboard');
    await wait(600);
    // two strokes of the marker: a box, and an arrow out of it (board units: 2048 × 1024)
    await g(() => {
      const cv = document.querySelector('.wbd-board canvas');
      const r = cv.getBoundingClientRect();
      const at = (bx, by) => ({ clientX: r.left + (bx / 2048) * r.width, clientY: r.top + (by / 1024) * r.height });
      const fire = (type, p, buttons) => cv.dispatchEvent(new PointerEvent(type, { ...p, pointerId: 7, pointerType: 'mouse', isPrimary: true, button: 0, buttons, bubbles: true, cancelable: true }));
      const stroke = (pts) => {
        fire('pointerdown', at(...pts[0]), 1);
        for (const p of pts.slice(1)) fire('pointermove', at(...p), 1);
        fire('pointerup', at(...pts.at(-1)), 0);
      };
      stroke([[260, 240], [860, 240], [860, 560], [260, 560], [260, 240]]);
      stroke([[900, 400], [1300, 400], [1230, 340], [1300, 400], [1230, 460]]);
    });
    await wait(400);
    // words: the text tool, a click on the board, typed with the keys, Esc to set them
    await tap('.wbd-root [data-tool="text"]');
    await g(() => {
      const cv = document.querySelector('.wbd-board canvas');
      const r = cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + (300 / 2048) * r.width, clientY: r.top + (720 / 1024) * r.height, pointerId: 8, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, bubbles: true, cancelable: true }));
    });
    want(await until(() => document.activeElement?.classList?.contains('wbd-type'), null, 6000), 'the words’ box did not open where the board was clicked');
    await page.keyboard.type('Causes of the war: trade, faith, a crown');
    await page.keyboard.press('Escape');
    await wait(1200); // (kept a moment after each change)
    const kept = await g(() => window.__game.getState().library?.boards?.['study:0'] ?? null);
    const kinds2 = (kept?.items ?? []).map((it) => it.t);
    // (two strokes of one colour and width are kept as one item, '.' between them: boardmodel.js compact)
    const strokes = (kept?.items ?? []).filter((it) => it.t === 'ink').reduce((n, it) => n + String(it.p).split('.').length, 0);
    console.log('the board kept:', JSON.stringify({ items: kinds2, strokes, text: kept?.items?.find((it) => it.t === 'text')?.text }));
    want(strokes === 2 && kept.items.some((it) => it.t === 'text' && it.text === 'Causes of the war: trade, faith, a crown'), `the board's strokes and words were not kept (${JSON.stringify({ kinds2, strokes })})`);
    await page.screenshot({ path: 'scripts/smoke-tutors-editor.png' });
    want(await escUntilGone('.wbd-root'), 'Esc did not leave the whiteboard');
    want(await until(() => window.__game.player.isEnabled(), null, 6000), 'the keys did not come back after the whiteboard');
    const inked = await inkOn();
    const saved = await g(() => JSON.parse(localStorage.getItem('crownbound_save'))?.library?.boards?.['study:0']?.items?.length ?? 0);
    console.log('the board on the wall:', JSON.stringify({ clean, inked, saved }));
    want(inked && inked.ink > clean.ink + 40, `the board on the wall is still blank (${JSON.stringify({ clean, inked })})`);
    want(inked && inked.version > clean.version, `the board's texture was not told it changed (${clean?.version} → ${inked?.version})`);
    want(saved === kinds2.length && saved >= 2, `the save does not hold the board (${saved} items)`);
    want(await g(() => !document.querySelector('.wbd-board canvas') && !window.__game.places.library.studyRooms()[0].board.canvas.isConnected), 'the board’s canvas was not given back by the editor');

    // ---- the room's table: he sits, the desk's chooser (homework, practice, study, the notebook) ----
    await toSpot('study-seat:0');
    want(/homework|study|sit/.test(await promptOffered()), `the study room's table was not offered ("${await promptOffered()}")`);
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.player.mode === 'desk' && !!document.querySelector('[data-desk="study"]'), null, 15000), 'he did not sit at the study room’s table to the desk');
    const desk = await g(() => ({ seated: window.__game.places.seatedAt()?.kind ?? null, waiting: document.querySelectorAll('[data-desk-act="homework"]').length, acts: [...document.querySelectorAll('[data-desk-act]')].map((b) => b.dataset.deskAct) }));
    console.log('the desk:', JSON.stringify(desk));
    want(desk.seated === 'study' && desk.waiting === 1 && ['homework', 'practice', 'study', 'notebook'].every((a) => desk.acts.includes(a)), `the study room's desk (${JSON.stringify(desk)})`);
    want(await escUntilGone('[data-desk]'), 'the desk would not close');
    want(/homework and study/.test(await promptOffered()), `seated, E again does not offer the desk ("${await promptOffered()}")`);
    await wait(900);
    // read from the chair, the board is not covered by the E prompt (it stands over his shoulders, not on the board)
    const seatView = await g(() => {
      const G = window.__game;
      const b = G.places.library.studyRooms()[0].board;
      const proj = (x, y, z) => {
        const v = new G.camera.position.constructor(x, y, z).project(G.camera);
        return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];
      };
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => proj(b.x + (sx * b.width) / 2, b.y + (sy * b.height) / 2, b.z));
      const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
      const board = { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
      const r = document.getElementById('interact-prompt').getBoundingClientRect();
      return { board, prompt: { left: r.left, right: r.right, top: r.top, bottom: r.bottom } };
    });
    const onBoard = (a, b) => !(a.bottom <= b.top || a.top >= b.bottom || a.right <= b.left || a.left >= b.right);
    console.log('from the chair:', JSON.stringify(seatView));
    want(seatView.board.bottom - seatView.board.top > 150 && !onBoard(seatView.prompt, seatView.board), `seated at the table, the E prompt stands on the whiteboard (${JSON.stringify(seatView)})`);
    await page.screenshot({ path: 'scripts/smoke-tutors-board.png' });
    await walkUntil(1200, () => false);
    want(await g(() => window.__game.player.mode !== 'desk' && window.__game.places.seatedAt() === null), 'W did not stand him up from the table');

    // ---- the AI's bodies: each passes the server's own refuseBody (taken before the reload clears them) ----
    const bodies = await g(() => window.__aiBodies);
    const { refuseBody, modelRules } = await import('../server/aiproxy.js');
    const refused = bodies.map((b) => refuseBody(b, modelRules())).filter(Boolean);
    const theirs = bodies.filter((b) => /Theo Lindqvist/.test(typeof b.system === 'string' ? b.system : JSON.stringify(b.system ?? '')));
    console.log('the AI was asked:', JSON.stringify({ requests: bodies.length, theo: theirs.length, models: [...new Set(bodies.map((b) => `${b.model}/${b.max_tokens}`))], refused }));
    // (a question, another way, the plan, a hint in the set — and a missed question asked about, if one was missed)
    want(theirs.length >= 4 + (practiced.explain ? 1 : 0), `fewer of Theo's requests than were asked of him (${theirs.length})`);
    want(refused.length === 0, `the server would refuse a body the game sent (${refused.join(' | ')})`);

    // ---- a reload: begun on the Commons, the board still painted from the save ----
    await page.reload({ waitUntil: WAIT });
    want(await until(() => window.__game?.places?.peak?.() === 'commons' && !window.__game.places.travelling(), null, 90000), 'a reload did not begin him on the Commons');
    let reInk = null;
    for (let t0 = Date.now(); Date.now() - t0 < 30000 && !(reInk?.ink > 40); await wait(500)) reInk = await inkOn();
    console.log('the board after a reload:', JSON.stringify(reInk));
    want(reInk && reInk.ink > clean.ink + 40, `after a reload the board shows less than he wrote (${JSON.stringify(reInk)})`);

    // ---- the AI away (switched off on this device, as the game reads it): Theo answers from his own notes and asks nothing ----
    const askedBefore = await g(() => {
      localStorage.setItem('crownbound_ai', 'off');
      window.__game.school.openTutor({ tutorId: 'theo', classId: 'hist101', mode: 'lesson' }); // (not waited for: it settles when the sheet shuts)
      return window.__aiBodies.length;
    });
    want(await until(() => !!document.querySelector('[data-tutor-q]'), null, 20000), 'Theo’s sheet did not open after the reload');
    await g(() => {
      const q = document.querySelector('[data-tutor-q]');
      q.value = 'Why does a historian care who wrote a source?';
      q.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('[data-tutor-send]').click();
    });
    let away = null;
    for (let t0 = Date.now(); Date.now() - t0 < 10000 && !/notes/.test(away?.a ?? ''); await wait(400))
      away = await g(() => ({ a: [...document.querySelectorAll('[data-tutor-log] .sc-a')].pop()?.textContent ?? '', asked: window.__aiBodies.length }));
    console.log('the AI away:', JSON.stringify(away).slice(0, 300));
    want(away && away.asked === askedBefore && /notes/.test(away.a) && away.a.length > 80, `with the AI away, Theo did not answer from his notes, or asked it all the same (${JSON.stringify(away)})`);
    await tap('[data-tutor] [data-act="close"]');
    want(await until(() => !document.querySelector('[data-tutor]'), null, 10000), 'Theo’s sheet did not shut after the AI-away question');

    // ---- and through all of it, nothing paid ----
    const paidAfter = await paid();
    want(paidAfter === paidBefore, `SOMETHING PAID in the Quiet Rooms:\n  before ${paidBefore}\n  after  ${paidAfter}`);
  }

  if (scenario === 'peaks') {
    // The ten peaks of Highstrand (RUNTIME §3): set down on Coppercrown (the Tech Campus) at its
    // dock, the map of the peaks (M), the blimp's chooser opened and left, the fare refused when
    // short, a ride by blimp to Manytongues (the fare taken, no history), the advisor's welcome,
    // the bridge east to a peak told not to build (it fails, he stays, the gate held), a flight that cannot land (the
    // fare given back), the bridge west
    // walked to the Commons, back to Coppercrown, a desk there and a final test begun seated (W does
    // not move him), and a reload that begins him on the peak he left.
    const want = (ok, what) => {
      if (!ok) errors.push(`peaks: ${what}`);
    };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const g = (fn, arg) => page.evaluate(fn, arg);
    const until = async (test, arg, ms = 60000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < ms) {
        if (await g(test, arg)) return true;
        await wait(300);
      }
      return false;
    };
    const settled = (id, ms = 120000) => until((id) => window.__game.places.peak() === id && !window.__game.places.travelling(), id, ms);
    const coins = () => g(() => window.__game.getState().coins);
    const t0 = Date.now();

    // Coppercrown, at once (the test world's way): set down at its dock
    await g(() => {
      window.__game.getState().coins = 25;
    });
    await g(() => {
      window.__game.places.enter('tech');
    });
    want(await settled('tech'), 'never set down on Coppercrown');
    const atTech = await g(() => {
      const a = window.__game.places.away();
      const d = a.arrivals.dock;
      const p = window.__game.player.pos;
      return { peak: a.peak, off: Math.hypot(p.x - d.x, p.z - d.z), travel: window.__game.getState().travel, edge: window.__game.places.edgeRoad(), roads: window.__game.places.roads(), peaceful: window.__game.player.peaceful };
    });
    console.log('on Coppercrown:', JSON.stringify({ ...atTech, roads: { ...atTech.roads, destinations: atTech.roads.destinations.length } }));
    want(atTech.peak === 'tech' && atTech.off < 1, `not set down at Coppercrown's dock (${JSON.stringify(atTech)})`);
    want(atTech.travel?.at === 'campus' && atTech.travel?.peak === 'tech', `the save does not say Coppercrown (${JSON.stringify(atTech.travel)})`);
    want(atTech.edge === null, `an edge of Coppercrown is a road (${atTech.edge})`);
    want(atTech.roads.destinations.length === 0 && /leaves from the Commons/.test(atTech.roads.note) && /10 coins/.test(atTech.roads.note), `the roads off Coppercrown: ${JSON.stringify(atTech.roads)}`);
    want(atTech.peaceful, 'a peak is not a place of peace');
    want(/Coppercrown — the Tech Campus/.test(await seenToasts()), 'no word naming Coppercrown on arrival');

    // the map of the peaks (M), Coppercrown marked, the roads row's word
    await page.keyboard.press('KeyM');
    await wait(600);
    const sheet = await g(() => ({
      svg: !!document.querySelector('#map-body #pk-map'),
      here: document.querySelector('#map-body .pk-peak.here')?.dataset.peak ?? null,
      peaks: document.querySelectorAll('#map-body .pk-peak').length,
      hint: [...document.querySelectorAll('#map-body .map-road-hint')].map((p) => p.textContent).join(' '),
    }));
    console.log('the map:', JSON.stringify(sheet));
    want(sheet.svg && sheet.here === 'tech' && sheet.peaks === 10, `the map of the peaks is not as it should be (${JSON.stringify(sheet)})`);
    want(/Commons/.test(sheet.hint), `the map's roads row says nothing of the Commons (${sheet.hint})`);
    await page.keyboard.press('KeyM');
    await wait(400);

    // the blimp: E at its boarding spot opens the chooser; Esc leaves it, nothing taken
    const stand = async (kind) =>
      g((kind) => {
        const s = window.__game.places.away().spots.find((s) => s.kind === kind || s.id === kind);
        if (!s) return false;
        window.__game.player.respawn(s.x, s.z, (s.y ?? 0) + 0.5);
        return true;
      }, kind);
    want(await stand('blimp'), 'Coppercrown has no blimp spot');
    await wait(500);
    const boardWords = await promptOffered();
    want(/board the blimp/i.test(boardWords) && /10 coins/.test(boardWords), `the blimp's prompt said "${boardWords}"`);
    await page.keyboard.press('KeyE');
    want(await until(() => !!document.getElementById('peaks-chooser'), null, 8000), 'E at the blimp opened no chooser');
    const chooser = await g(() => ({ fare: document.querySelector('#peaks-chooser .pk-fare')?.textContent, peaks: document.querySelectorAll('#peaks-chooser .pk-peak').length }));
    want(/10 coins a ride/.test(chooser.fare ?? '') && chooser.peaks === 10, `the chooser: ${JSON.stringify(chooser)}`);
    await page.keyboard.press('Escape');
    want(await until(() => !document.getElementById('peaks-chooser') && window.__game.player.isEnabled(), null, 5000), 'Esc did not shut the chooser and give back the keys');
    want((await coins()) === 25 && (await g(() => window.__game.places.peak())) === 'tech', 'leaving the chooser took coins or moved him');

    // short of the fare: refused, nothing taken, he stays
    await g(() => {
      window.__game.getState().coins = 4;
    });
    await g(() => {
      window.__game.places.blimp('languages');
    });
    await wait(600);
    want((await coins()) === 4 && (await g(() => window.__game.places.peak())) === 'tech', 'the blimp flew (or took coins) with the purse short');
    want(/The blimp is 10 coins a ride\. You have 4\. The bridges are free/.test(await seenToasts()), 'no word when the purse is short');

    // the ride: the chooser, 2 (Manytongues, the second round the ring), Enter
    await g(() => {
      window.__game.getState().coins = 25;
    });
    const histBefore = await g(() => window.__game.getState().history.length);
    await page.keyboard.press('KeyE');
    want(await until(() => !!document.getElementById('peaks-chooser'), null, 8000), 'the chooser did not open the second time');
    await page.keyboard.press('Digit2');
    await wait(200);
    const picked = await g(() => document.querySelector('#peaks-chooser .pk-to')?.textContent);
    want(/Manytongues/.test(picked ?? ''), `2 did not pick Manytongues (${picked})`);
    await page.keyboard.press('Enter');
    want(await until(() => !!document.getElementById('peaks-flight'), null, 10000), 'no flight shown');
    // in mid-air the fare is paid and saved, and so is where he is bound: a reload now sets him down there
    const aloft = await g(() => {
      const saved = ['crownbound_test_save', 'crownbound_save'].map((k) => JSON.parse(localStorage.getItem(k) ?? 'null')).find((s) => s?.travel?.at === 'campus') ?? {};
      return { coins: saved.coins, live: window.__game.getState().coins, travel: saved.travel };
    });
    want(aloft.travel?.peak === 'languages' && aloft.coins === aloft.live, `in mid-air the save does not hold the fare paid and the peak he is bound for (${JSON.stringify(aloft)})`);
    await page.screenshot({ path: 'scripts/smoke-peaks-flight.png' });
    want(await settled('languages', 150000), 'the blimp never landed on Manytongues');
    const landed = await g(() => {
      const a = window.__game.places.away();
      const d = a.arrivals.dock;
      const p = window.__game.player.pos;
      return { off: Math.hypot(p.x - d.x, p.z - d.z), coins: window.__game.getState().coins, hist: window.__game.getState().history.length, built: window.__game.places.builtPeaks(), flight: !!document.getElementById('peaks-flight'), enabled: window.__game.player.isEnabled() };
    });
    console.log('landed on Manytongues:', JSON.stringify(landed));
    want(landed.off < 1, `not set down at Manytongues' dock (${landed.off})`);
    want(landed.coins === 15, `the fare was not 10 coins (${landed.coins} left of 25)`);
    want(landed.hist === histBefore, 'the blimp ride was written into the history');
    want(landed.built.includes('tech') && landed.built.includes('languages'), `both peaks are not kept built (${landed.built})`);
    want(!landed.flight && landed.enabled, 'the flight card stayed, or the keys were not given back');
    await page.screenshot({ path: 'scripts/smoke-peaks-dock.png' });

    // the advisor: she calls from the dock the first time; E at her begins her talk
    await until(() => window.__game.folk.talkShown()?.who != null, null, 6000);
    const call = await g(() => window.__game.folk.talkShown());
    want(/Amara/.test(call?.who ?? '') && /Manytongues/.test(call?.text ?? ''), `no welcome from Manytongues' counselor (${JSON.stringify(call)})`);
    await g(() => {
      const a = window.__game.places.away().places.advisor;
      window.__game.player.respawn(a.x, a.z, a.y + 0.5);
      window.__game.player.faceToward(a.x + Math.sin(a.facing), a.z + Math.cos(a.facing));
    });
    await wait(500);
    const advWords = await promptOffered();
    want(/talk with the counselor/.test(advWords), `the advisor's prompt said "${advWords}"`);
    await page.keyboard.press('KeyE');
    want(await until(() => window.__game.folk.talking() && !!window.__game.folk.talkShown()?.written, null, 10000), 'E at the advisor began no talk');
    const first = await g(() => window.__game.folk.talkShown());
    console.log('the advisor:', JSON.stringify({ who: first?.who, text: first?.text }));
    want(/Amara/.test(first?.who ?? ''), `the talk was not the advisor's (${first?.who})`);
    await g(() => window.__game.folk.leaveTalk());
    want(await until(() => !window.__game.folk.talking() && window.__game.player.isEnabled(), null, 8000), 'the advisor\'s talk did not end');
    want(await g(() => !!window.__game.getState().school?.met?.['advisor:languages']), 'meeting the advisor was not kept (school.met[advisor:languages])');

    // the bridge east, to Gavelrock — a peak that will not build (a test): the crossing fails, he stays, the gate held
    const walkTo = async (to, ms = 15000) => {
      // stood on the bridge's deck five paces short of its gate (its own arrival), turned to the gate,
      // the eye behind him, W held till the crossing begins (or the time runs out)
      const ok = await g((to) => {
        const A = window.__game.places.away();
        const b = A.bridges.find((b) => b.to === to);
        const a = A.arrivals[`bridge:${to}`];
        if (!b || !a) return false;
        const P = window.__game.player;
        P.respawn(a.x, a.z, a.y + 0.5);
        P.faceToward(b.gate.x, b.gate.z);
        window.__game.orbitCam.setView(P.facing + Math.PI, 0.3, 4.6);
        return true;
      }, to);
      if (!ok) return false;
      await wait(400);
      await page.keyboard.down('KeyW');
      const went = await until(() => window.__game.places.travelling(), null, ms);
      await page.keyboard.up('KeyW');
      return went;
    };
    // (the far peak is told not to build: its failure is logged — expected here, so taken back off the list)
    const errorsBefore = errors.length;
    await g(() => window.__game.places.failNext('law'));
    const crossedLaw = await walkTo('law');
    want(crossedLaw, 'walking to the gate of the bridge to Gavelrock began no crossing');
    await until(() => !window.__game.places.travelling(), null, 60000);
    for (let i = errors.length - 1; i >= errorsBefore; i--) if (/\[peaks\]|law/.test(errors[i])) errors.splice(i, 1);
    const stayed = await g(() => ({ peak: window.__game.places.peak(), held: window.__game.places.gatesHeld(), enabled: window.__game.player.isEnabled() }));
    console.log('the bridge to Gavelrock:', JSON.stringify(stayed));
    want(stayed.peak === 'languages' && stayed.enabled, `a failed crossing did not leave him on Manytongues with the keys (${JSON.stringify(stayed)})`);
    want(stayed.held.includes('law'), 'the gate he failed at is not held (he would be crossed again at once)');
    want(/closed for now/.test(await seenToasts()), 'no word when the far end of the bridge failed');
    await wait(1500);
    want((await g(() => window.__game.places.peak())) === 'languages' && !(await g(() => window.__game.places.travelling())), 'standing on at the held gate crossed him again');

    // the blimp to a peak that will not build: the fare given back, and he stays
    const errorsBefore2 = errors.length;
    await g(() => window.__game.places.failNext('health'));
    await g(() => {
      window.__game.places.blimp('health');
    });
    await until(() => !window.__game.places.travelling() && !document.getElementById('peaks-flight'), null, 60000);
    await wait(600);
    for (let i = errors.length - 1; i >= errorsBefore2; i--) if (/\[peaks\]|health/.test(errors[i])) errors.splice(i, 1);
    const refunded = await g(() => ({ peak: window.__game.places.peak(), coins: window.__game.getState().coins, enabled: window.__game.player.isEnabled() }));
    console.log('the blimp that could not land:', JSON.stringify(refunded));
    want(refunded.peak === 'languages' && refunded.coins === 15 && refunded.enabled, `a failed flight did not give back the fare and leave him on Manytongues (${JSON.stringify(refunded)})`);
    want(/coins are given back/.test(await seenToasts()), 'no word that the fare was given back');

    // the bridge west, walked, to the Commons
    const crossedHome = await walkTo('commons');
    want(crossedHome, 'walking to the gate of the bridge to the Commons began no crossing');
    want(await until(() => !!document.getElementById('peaks-crossing'), null, 8000), 'no crossing card');
    const card = await g(() => document.getElementById('peaks-crossing')?.textContent ?? '');
    want(/You cross the long bridge to Highstrand Commons — the Gen Ed & Liberal Arts Campus\./.test(card), `the crossing card said "${card}"`);
    want(await settled('commons', 180000), 'the bridge never set him down on the Commons');
    // the road down: from the Commons' own edge (on the summit's round, by its gate) — never off the end of
    // a deck over the drop (the bridge he came in by, the sky dock's gangway)
    const onCommons = await g(() => {
      const P = window.__game.places;
      const a = P.away();
      const at = (x, z, y) => {
        window.__game.player.respawn(x, z, y + 0.5);
        return P.edgeRoad();
      };
      const onBridge = P.edgeRoad();
      const gate = a.arrivals.gate;
      const edge = at(gate.x, gate.z, gate.y ?? 0);
      // the sky dock's deck: its edge nearest the boarding spot (the gangway's gap in the rail)
      const r = a.bound.rects.find((k) => a.dock.x >= k.minX && a.dock.x <= k.maxX && a.dock.z >= k.minZ && a.dock.z <= k.maxZ);
      const gx = Math.min(r.maxX, Math.max(r.minX, a.dock.x));
      const ends = [[gx, r.minZ], [gx, r.maxZ], [r.minX, a.dock.z], [r.maxX, a.dock.z]].sort((p, q) => Math.hypot(p[0] - a.dock.x, p[1] - a.dock.z) - Math.hypot(q[0] - a.dock.x, q[1] - a.dock.z))[0];
      const gangway = at(ends[0], ends[1], a.dock.y ?? 0);
      window.__game.player.respawn(gate.x, gate.z, (gate.y ?? 0) + 0.5);
      return { built: P.builtPeaks(), onBridge, edge, gangway, roads: P.roads().destinations.map((d) => d.id) };
    });
    console.log('on the Commons:', JSON.stringify(onCommons));
    want(onCommons.edge === 'village' && onCommons.roads.join() === 'village,martia', `the road down does not leave from the Commons (${JSON.stringify(onCommons)})`);
    want(onCommons.onBridge === null && onCommons.gangway === null, `the end of a deck over the drop is the road home (${JSON.stringify(onCommons)})`);

    // back to Coppercrown, a desk in the Lantern Room, and CS 101's final test begun seated
    console.log(`peaks: back to Coppercrown at ${Math.round((Date.now() - t0) / 1000)} s`);
    await g(() => {
      window.__game.places.enter('tech');
    });
    want(await settled('tech'), 'never back on Coppercrown');
    const desk = await g(() => {
      const a = window.__game.places.away();
      const s = a.spots.find((s) => s.kind === 'desk' && s.room === 'wren');
      if (!s) return null;
      window.__game.player.respawn(s.x, s.z, (s.y ?? 0) + 0.5);
      return { room: s.room };
    });
    want(!!desk, 'no desk of the Lantern Room (wren) on Coppercrown');
    if (desk) {
      await wait(500);
      const deskWords = await promptOffered();
      want(/sit|desk|class/i.test(deskWords), `the desk's prompt said "${deskWords}"`);
      await page.keyboard.press('KeyE');
      want(await until(() => window.__game.player.mode === 'desk' && window.__game.places.seatedRoom() === 'wren', null, 10000), 'E at the desk did not seat him');
      // the lesson the desk began is left (Esc), and the test asked for from the chair
      await until(() => window.__game.folk.talking(), null, 10000);
      await g(() => window.__game.folk.leaveTalk());
      await until(() => !window.__game.school.inClass(), null, 10000);
      await g(() => {
        window.__game.school.runClass('wren', { test: 'cs101' }); // (not awaited: it resolves when the class ends)
      });
      let begun = false;
      for (let i = 0; i < 40 && !begun; i++) {
        const shown = await g(() => window.__game.folk.talkShown());
        if (shown?.written && shown.replies?.some((r) => /Begin the test/.test(r))) {
          await page.keyboard.press('Digit1');
          begun = true;
        } else if (shown?.written && !shown.replies) await page.keyboard.press('Enter');
        await wait(400);
      }
      want(begun, 'CS 101’s final test never offered to begin');
      want(await until(() => window.__game.school.testing(), null, 10000), 'the test did not begin');
      const before = await g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z }));
      await page.keyboard.down('KeyW');
      await wait(1200);
      await page.keyboard.up('KeyW');
      const after = await g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, mode: window.__game.player.mode }));
      want(Math.hypot(after.x - before.x, after.z - before.z) < 0.05 && after.mode === 'desk', `W moved him in the test (${JSON.stringify({ before, after })})`);
      await g(() => window.__game.folk.leaveTalk());
      await until(() => !window.__game.school.inClass(), null, 10000);
    }

    // a reload begins him on the peak he left, at its dock
    await page.reload({ waitUntil: 'load' });
    await wait(2000);
    want(await until(() => window.__game?.places?.peak() === 'tech' && !window.__game.places.travelling(), null, 150000), 'a reload did not begin him on Coppercrown');
    const reloaded = await g(() => {
      const d = window.__game.places.away().arrivals.dock;
      const p = window.__game.player.pos;
      return Math.hypot(p.x - d.x, p.z - d.z);
    });
    want(reloaded < 1, `the reload did not set him down at Coppercrown's dock (${reloaded})`);
    console.log(`peaks: ${Math.round((Date.now() - t0) / 1000)} s`);
  }

  // The Four Paths, the Character tab, Sir Warin's work and the Coronation (v5):
  // `paths`, `character`, `ascension`, `coronation` — scripts/smoke-ascent.mjs
  if (ASCENT_SCENARIOS.includes(scenario)) await runAscent(scenario, { page, errors, PORT, DAY, WAIT, promptOffered, setDeed, completeDeed });

  await new Promise((r) => setTimeout(r, 1500));

  const info = await page.evaluate(() => window.__smoke || null);
  console.log('render info:', JSON.stringify(info));

  await page.screenshot({ path: 'scripts/smoke.png' });
  await browser.close();
} catch (e) {
  errors.push(`harness: ${e.message}`);
} finally {
  killServer();
}

if (errors.length) {
  console.error('SMOKE FAIL');
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log('SMOKE OK — screenshot at scripts/smoke.png');
