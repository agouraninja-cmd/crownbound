// MARTIA'S SMOKE SCENARIO `words-help` — the city's WORDS in the running game (the WORDS builder's file, 2026-12-15):
// How to Play's section on the city (src/ui/rules.js, its city section fetched from src/ui/rulesCity.js on first
// drawing) and the test world's `help` (src/proving/console.js, the rows of src/proving/commands.js and the city's).
// The runner, scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is the HOW-TO. This file
// imports nothing from it; it imports the game's own data (gear.js's grades and the config) so that
// what it looks for is what the game says.
//
//   words-help   1) the true world: Esc opens the settings, How to Play is unfolded; the city's section is fetched
//                   (its placeholder gone), titled "The City of <city>", and it holds the Map's city view in a line,
//                   the rule that coins never buy virtue, the duel's step back / roll / swing (never "block"), and the
//                   grades table: one row a grade, in gear.js's order, each naming every metal of its grade. A
//                   picture of the section: $WORDS_SHOTS/words-help-rules.png (default scripts/bench, under the
//                   folder the runner is started from).
//                   The review's words (RULINGS R43, group WORDS) are there: the lively waiter cheerful and funny,
//                   the ring (a ladder win while the city's purse lasts, friendly bouts cost no coins but wear the gear,
//                   what the ring allows), the wear (every swing that lands dulls the blade, parried or not; a rat's
//                   bite dents nothing). Every fold of the settings open, at 1280×720 and 390×844, no .kv row's value
//                   runs into its key (8 px between them on a shared line, or the value under the key). The Tome
//                   counts a streak of one as "1 day".
//                2) the test world (&test=1): `help` heads every group ONCE, and lists the `martia` row under
//                   Martia; `martia load` builds the city, and `help` then lists the city's own commands (strip,
//                   smith, dine, club, contest, race) under that same heading; the notes of `tp` and `go` name
//                   `martia go`. A picture of the command line: $WORDS_SHOTS/words-help-console.png.
// Quiet (no &martia=live); nothing is stepped: nothing here is a number of time.

import { mkdirSync } from 'node:fs';
import { CONFIG } from '../../src/state/config.js';
import { GRADES, MATERIALS } from '../../src/state/gear.js';

const SHOTS = process.env.WORDS_SHOTS || 'scripts/bench';
const say = (s) => JSON.stringify(s);
const CITY = CONFIG.realm.city;
const DISTRICTS = ['strip', 'smith', 'dine', 'club', 'contest', 'race'];

// the grades as gear.js has them: [grade, [its metals' names]]
const gradeList = GRADES.map((g) => [g, MATERIALS.filter((m) => m.grade === g).map((m) => m.name)]);

// a line put to the test world's command line and entered → every line of the log, as { text, head }
function typed(line) {
  const input = document.querySelector('#proving-console input');
  input.value = line;
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  return [...document.querySelectorAll('#proving-console .pc-log > div')].map((d) => ({ text: d.textContent, head: d.className === 'pc-head', echo: d.className === 'pc-echo' }));
}

// every .kv row of the open settings (The Keys, How to Play): where key and value share a line, the room between the
// key's text and the value's (a Range over each, the closest pair of boxes on one line); a row whose value lies wholly
// under its key is "stacked" (RULINGS R43, review 5-1 and 5-2: no row runs into its key)
function kvRows() {
  const boxes = (el) => {
    const r = document.createRange();
    r.selectNodeContents(el);
    return [...r.getClientRects()].filter((q) => q.width > 0.5);
  };
  const out = [];
  for (const kv of document.querySelectorAll('#settings-body .kv')) {
    const [k, v] = kv.children;
    const kb = k ? boxes(k) : [];
    const vb = v ? boxes(v) : [];
    if (!kb.length || !vb.length) continue;
    let gap = null;
    for (const a of kb) for (const b of vb) if (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4) gap = Math.min(gap ?? Infinity, b.left - a.right);
    const stacked = gap === null && Math.min(...vb.map((q) => q.top)) >= Math.max(...kb.map((q) => q.bottom)) - 2;
    out.push({ key: k.textContent.trim().slice(0, 40), gap: gap === null ? null : Math.round(gap * 10) / 10, stacked });
  }
  return out;
}

// the last help's listing (from its echo on): heads in order, and each head's rows' first words
function listing(log) {
  const from = log.map((l) => l.echo && l.text === '/ help').lastIndexOf(true);
  const heads = [];
  const rows = {};
  let head = null;
  for (const l of log.slice(from + 1)) {
    if (l.head) {
      head = l.text;
      heads.push(head);
      rows[head] ??= [];
    } else if (head) rows[head].push(l.text);
  }
  return { from, heads, rows };
}

export const scenarios = {
  'words-help': async (t) => {
    mkdirSync(SHOTS, { recursive: true });
    await t.page.setViewport({ width: 1280, height: 900 });

    // ---------- 1) How to Play, in the true world ----------
    await t.load('');
    if (!t.want(await t.until(() => !!window.__game?.openPanel), 'the game never published __game')) return;
    await t.g(() => {
      window.__game.openPanel('settings');
      return true;
    });
    const shown = await t.until(() => window.__game.openPanelId() === 'settings', null, 10000);
    if (!t.want(shown, 'the settings never opened')) return;
    await t.g(() => {
      const fold = document.querySelector('#settings-body details[data-fold="rules"]');
      if (fold && !fold.open) fold.querySelector('summary').click();
      return true;
    });
    const fetched = await t.until(() => {
      const s = document.querySelector('#settings-body [data-rules-city]');
      return !!s && s.dataset.rulesCity !== 'waiting' && !!s.querySelector('[data-rules-grades]');
    }, null, 15000);
    if (!t.want(fetched, 'How to Play’s section on the city was never fetched (it still waits, or is missing)')) return;
    const rules = await t.g(() => {
      const s = document.querySelector('#settings-body [data-rules-city]');
      const text = s.textContent.replace(/\s+/g, ' ');
      return {
        sections: document.querySelectorAll('#settings-body [data-rules-city]').length,
        waiting: document.querySelectorAll('#settings-body [data-rules-city="waiting"]').length,
        title: s.querySelector('h2')?.textContent ?? '',
        text,
        grades: [...s.querySelectorAll('[data-rules-grades] .kv')].map((kv) => [kv.children[0]?.textContent ?? '', kv.children[1]?.textContent ?? '']),
        inRules: !!s.closest('[data-rules]'),
        open: !!s.closest('details[data-fold="rules"]')?.open,
      };
    });
    t.want(rules.sections === 1 && rules.waiting === 0 && rules.inRules && rules.open, `one city section, fetched, inside How to Play: ${say({ sections: rules.sections, waiting: rules.waiting, inRules: rules.inRules, open: rules.open })}`);
    t.want(rules.title === `The City of ${CITY}`, `the section is titled with the city's name: ${say(rules.title)}`);
    t.want(rules.text.includes(`Open the Map (M) inside ${CITY} and it shows the city’s plan`), `the Map's city view is named in a line: ${say(rules.text.slice(0, 400))}`);
    t.want(rules.text.includes('Coins buy comfort, speed and swagger, never virtue.'), 'the rule that coins never buy virtue is said');
    t.want(/step back/.test(rules.text) && /roll clear \(double-tap a direction\)/.test(rules.text) && /swing/.test(rules.text), 'the duel’s step back, roll (double tap) and swing are named');
    t.want(!/\bblock/i.test(rules.text), 'the city’s section never says “block”');
    t.want(rules.grades.length === gradeList.length, `one row a grade: ${say(rules.grades.map((g) => g[0]))}`);
    gradeList.forEach(([grade, metals], i) => {
      const row = rules.grades[i] ?? ['', ''];
      t.want(row[0].toLowerCase() === grade, `row ${i + 1} is the ${grade} grade: ${say(row[0])}`);
      for (const metal of metals) t.want(row[1].includes(metal), `the ${grade} row names ${metal}: ${say(row[1])}`);
    });
    // the picture: the window made tall enough for the whole section to lie within the panel's scroll (a picture of
    // an element taller than its scrolling box comes out cut and black), then the window as it was
    const tall = await t.g(() => Math.ceil(document.querySelector('#settings-body [data-rules-city]').getBoundingClientRect().height));
    await t.page.setViewport({ width: 1280, height: Math.min(4000, tall + 900) });
    await t.wait(300);
    const section = await t.page.$('#settings-body [data-rules-city]');
    if (section) {
      await section.scrollIntoView();
      await t.wait(300);
      await section.screenshot({ path: `${SHOTS}/words-help-rules.png` });
    }
    await t.page.setViewport({ width: 1280, height: 900 });

    // the review's words (RULINGS R43, group WORDS), as the player reads them: the lively waiter, the ring, the wear
    for (const [what, line] of [
      ['the lively houses’ waiter is cheerful and funny (owner-12)', 'There a cheerful, funny waiter jokes'],
      ['a ladder win pays while the city’s purse lasts (economy-3)', 'as much again while the city’s purse for the day lasts'],
      ['a friendly bout costs no coins but wears the gear (gap2-2)', 'cost no coins, as many as you like, but they wear your gear like real fights'],
      ['what the ring allows (gap1-1)', 'The ring allows steel and spells only: no engines, snares, fire pots or groves, and no flying off, vanishing, changing shape, false selves, or taking over his mind or body.'],
      ['every swing that lands dulls the blade, parried or not (gap2-4)', 'every swing of it that lands on a rat, a foe or a knight in the ring dulls it a little, parried or not'],
      ['a rat’s bite dents no armor (gap2-4)', 'a rat’s bite does not dent it'],
    ]) t.want(rules.text.includes(line), `How to Play says ${what}: “${line}”`);
    t.want(!/nobody is hurt|are free, as many as you like|quick, funny waiter|every blow it takes/.test(rules.text), 'How to Play no longer says “nobody is hurt”, “are free”, “quick, funny waiter” or “every blow it takes”');

    // no .kv row runs into its key (RULINGS R43, review 5-1 and 5-2): every fold of the settings open, at a laptop's
    // 1280×720 and a phone's 390×844, each row's value keeps 8 px from its key on a shared line, or lies under it
    await t.g(() => {
      for (const d of document.querySelectorAll('#settings-body details')) d.open = true;
      return true;
    });
    for (const [w, h] of [[1280, 720], [390, 844]]) {
      await t.page.setViewport({ width: w, height: h });
      await t.wait(500);
      const kv = await t.g(kvRows);
      const close = kv.filter((r) => !r.stacked && !(r.gap >= 8));
      t.want(kv.length >= 50 && !close.length, `at ${w}×${h}, every one of ${kv.length} .kv rows keeps its value 8 px from its key or under it: ${say(close)}`);
    }
    await t.page.setViewport({ width: 1280, height: 900 });
    await t.page.keyboard.press('Escape');
    await t.until(() => window.__game.openPanelId() !== 'settings', null, 5000);

    // the Tome's Chronicle counts one day as "1 day" (RULINGS R43, review 6-4)
    for (const [current, best, words] of [[1, 3, '1 day (best 3)'], [2, 3, '2 days (best 3)']]) {
      await t.g(([c, b]) => {
        const st = window.__game.getState();
        st.streak.current = c;
        st.streak.best = b;
        window.__game.openPanel('tome');
        return true;
      }, [current, best]);
      await t.until(() => window.__game.openPanelId() === 'tome', null, 8000);
      await t.until(() => [...document.querySelectorAll('.kv')].some((k) => k.firstElementChild?.textContent.trim() === 'Streak'), null, 8000);
      const streak = await t.g(() => [...document.querySelectorAll('.kv')].find((k) => k.firstElementChild?.textContent.trim() === 'Streak')?.lastElementChild.textContent ?? '');
      t.want(streak === words, `a streak of ${current} reads “${words}” in the Tome: ${say(streak)}`);
      await t.page.keyboard.press('Escape');
      await t.until(() => window.__game.openPanelId() !== 'tome', null, 5000);
    }

    // ---------- 2) the test world's help ----------
    await t.load('test=1');
    if (!t.want(await t.until(() => !!window.__game?.martia && !!document.getElementById('proving-console'), null, 30000), 'the test world never showed its command line')) return;
    const before = listing(await t.g(typed, 'help'));
    t.want(before.from >= 0, 'help was echoed');
    const twice = before.heads.filter((h, i) => before.heads.indexOf(h) !== i);
    t.want(!twice.length, `help heads every group once: ${say(before.heads)}`);
    t.want(before.heads.includes(CITY) || before.heads.includes('Martia'), `help has the city's heading: ${say(before.heads)}`);
    const cityRows = (l) => l.rows[CITY] ?? l.rows.Martia ?? [];
    t.want(cityRows(before).some((r) => r.startsWith('martia ')), `the martia row is listed under the city: ${say(cityRows(before))}`);
    const tp = (before.rows['The village'] ?? []).find((r) => r.startsWith('tp ')) ?? '';
    const go = (before.rows['The roads & Highstrand'] ?? []).find((r) => r.startsWith('go ')) ?? '';
    t.want(/martia go/.test(tp) && /smith go/.test(tp) && /race go/.test(tp), `tp's note names the city's own words: ${say(tp)}`);
    t.want(/martia go/.test(go) && /martia load/.test(go), `go's note names martia go and martia load: ${say(go)}`);

    const loaded = await t.g(async (line) => {
      const input = document.querySelector('#proving-console input');
      input.value = line;
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      return Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 90000))]);
    }, 'martia load');
    if (!t.want(loaded, 'martia load never built the city (__game.martia.ready did not settle in 90 s)')) return;
    const after = listing(await t.g(typed, 'help'));
    const twice2 = after.heads.filter((h, i) => after.heads.indexOf(h) !== i);
    t.want(!twice2.length, `with the city built, help still heads every group once: ${say(after.heads)}`);
    const rows = cityRows(after);
    for (const word of ['martia', ...DISTRICTS]) t.want(rows.some((r) => r.startsWith(`${word} `)), `help lists “${word}” under the city: ${say(rows.map((r) => r.split(' ')[0]))}`);
    // the picture: the command line opened (/) over what was typed, scrolled to the city's heading
    await t.page.keyboard.press('/');
    t.want(await t.until(() => !document.getElementById('proving-console').classList.contains('hidden'), null, 5000), '/ did not open the command line');
    await t.g(() => {
      const log = document.querySelector('#proving-console .pc-log');
      const head = [...log.querySelectorAll('.pc-head')].filter((h) => h.textContent === 'Martia').at(-1);
      if (head) log.scrollTop = head.offsetTop - log.offsetTop;
      return true;
    });
    await t.wait(300);
    await t.page.screenshot({ path: `${SHOTS}/words-help-console.png` });
  },
};
