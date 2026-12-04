// The classroom runtime, walked end to end in the GAME (RUNTIME §2): a real
// v2 lesson — the sound fixture class, scripts/fixtures/lessons/sample101.js,
// a Spanish class put on the shelf by the bench's own dev server — taught in
// the Lantern Room at Highstrand, with no voice, no microphone and no AI:
//   sit · stand up and walk the room while the professor talks (the talk goes
//   on) · sit back down · the test world's jump to the lab · the lab at its
//   station (its waymark, E "go to …", the steps as buttons, a reading asked) ·
//   a translation typed wrong then right · a sentence heard (shown: no voice) ·
//   a phrase and a phrase said aloud (no microphone: "I said it aloud") · a
//   problem worked wrong, then right · walking out of the room (the lesson
//   paused, its place kept) · back, picked up where it was left · the final
//   test, taken seated, the movement keys dead, N and Q closed, passed —
//   recorded, and the class finished.
//
//   npx vite --config scripts/bench/classroom.vite.config.mjs --port 5232 --strictPort
//   node scripts/bench/classroom.mjs          (SMOKE_BROWSER picks the browser; BENCH_PORT the port)
// Prints ok / FAIL for each check and exits 1 on any failure. Pictures:
// scripts/bench/classroom-<name>.png.
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { LESSONS, EXAM } from '../fixtures/lessons/sample101.js';
import { ROOM } from '../fixtures/lessons/index.js';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5232;
const URL = `http://localhost:${port}/?smoke=1&hour=13&flaxwife=in&clerkwife=in&thatcher=in&village=in&intro=0&lock=0`;

let failures = 0;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failures++;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// every question the lessons and the test ask, and the right reply's words
const RIGHT = new Map();
const learn = (q) => q?.ask && q.replies && RIGHT.set(q.ask, q.replies[q.right]);
for (const l of LESSONS)
  for (const s of l.steps) {
    learn(s.check);
    learn(s.listen);
    for (const st of s.lab?.steps ?? []) learn(st);
  }
for (const q of EXAM) learn(q);

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1280,800'],
  defaultViewport: { width: 1280, height: 800 },
});
const errors = [];
try {
  const page = await browser.newPage();
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.evaluateOnNewDocument(() => {
    // no AI, no voice, no microphone: every step must still be finished
    localStorage.setItem('crownbound_ai', 'off');
    for (const k of ['SpeechRecognition', 'webkitSpeechRecognition']) {
      try {
        Object.defineProperty(window, k, { value: undefined, configurable: true });
      } catch {
        // (not there to take away)
      }
    }
    if (window.speechSynthesis) window.speechSynthesis.getVoices = () => [];
    const seen = (window.__seen = { toasts: [] });
    new MutationObserver((ms) => {
      for (const m of ms) if (m.target.id === 'toasts') for (const n of m.addedNodes) seen.toasts.push(n.textContent);
    }).observe(document, { subtree: true, childList: true });
  });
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
  // (a dev server's first load may find dependencies to optimize, and reload the page: a second load is settled)
  await until(() => !!window.__game?.school, null, 120000);
  await wait(4000);
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  check(await until(() => !!window.__game?.school, null, 120000), 'the game came up');

  // the fixture class put in the Lantern Room's catalogue, as a language class with its stations
  await g(async (room) => {
    const cat = await import('/src/school/catalogue.js');
    cat.CLASSES.push({ id: 'sample101', code: 'SPAN 101', title: 'Spanish for the Bench', level: 'basic', room: 'tambunan', needs: ['cs101'], learn: [], campus: cat.ROOMS.tambunan.campus, blurb: 'A fixture.', world: '', lessons: 4 });
    Object.assign(cat.ROOMS.tambunan, { lang: room.lang, stations: room.stations });
  }, ROOM);
  await g(() => window.__game.school.goAtOnce('campus'));
  check(await until(() => window.__game.places.place() === 'campus' && !!window.__game.places.away()?.classrooms?.tambunan, null, 180000), 'at Highstrand, the classroom built');
  await wait(1500);

  const shown = () => g(() => window.__game.folk.talkShown());
  const talking = () => g(() => window.__game.folk.talking());
  const body = () => g(() => ({ x: window.__game.player.pos.x, z: window.__game.player.pos.z, mode: window.__game.player.mode }));
  const prompt = () => g(() => window.__game.places.nearest()?.label ?? null);
  const said = [];
  // the speech box driven: `pick(s)` → a reply's index, 'enter', 'stop' (the caller takes over), or a function to run
  const drive = async (pick, max = 3000) => {
    let last = null; // the line in hand, and what `pick` made of it (asked once a line)
    let k = null;
    for (let i = 0; i < max; i++) {
      if (!(await talking())) return 'over';
      const s = await shown();
      if (!s) {
        await wait(200);
        continue;
      }
      if (s.text !== last) {
        last = s.text;
        said.push(s.text);
        k = await pick(s);
      }
      if (k === 'stop') return 'stop';
      if (!s.written) {
        // a plain line is hurried: the first press finishes its writing (the box's own rule)
        if (k === 'enter' && !s.replies && !s.asking && !s.until) {
          await page.keyboard.press('Enter');
          await wait(450);
        } else await wait(200);
        continue;
      }
      if (k === 'wait') {
        await wait(300);
        continue;
      }
      if (typeof k === 'number') await page.keyboard.press(String(k + 1));
      else if (s.asking && typeof k === 'string' && k !== 'enter') {
        await until(() => document.activeElement?.matches?.('[data-talk-input]'), null, 5000); // (the box takes the quill a moment late)
        await page.keyboard.type(k);
        await page.keyboard.press('Enter');
      } else await page.keyboard.press('Enter');
      // (the next line, or the same line again for a question asked twice)
      const t0 = Date.now();
      while (Date.now() - t0 < 8000) {
        const n = await shown();
        if (!n || n.text !== s.text || !n.written || !(await talking())) break;
        await wait(150);
      }
      if ((await shown())?.text === s.text) last = null; // (asked again: picked again)
      await wait(150);
    }
    return 'max';
  };
  // the usual choices: the right answer to anything asked, skip notes, no questions, no homework
  const usual = (s) => {
    const r = s.replies ?? [];
    if (!r.length) return s.until ? 'wait' : 'enter';
    if (RIGHT.has(s.text)) return r.indexOf(RIGHT.get(s.text));
    const at = (re) => r.findIndex((x) => re.test(x));
    for (const re of [/^SPAN 101/, /^Take it anyway/, /^Skip it for now/, /No questions/, /^Not now/, /^No, thank you/, /^I said it aloud/]) if (at(re) >= 0) return at(re);
    if (r.length === 1) return 0; // a lab's step: its one button
    return 0;
  };

  // ---------- 1. sit, and the class begins ----------
  const seat = await g(() => window.__game.places.away().classrooms.tambunan.seats[1]);
  await g((s) => window.__game.player.respawn(s.x - 0.4, s.z, s.y + 0.3), seat);
  await wait(800);
  check(/desk/.test((await prompt()) ?? ''), `a desk offered (${await prompt()})`);
  await page.keyboard.press('KeyE');
  check(await until(() => window.__game.school.inClass(), null, 20000), 'seated, the class began');
  // the class menu: SPAN 101 with its progress word; its need suggested, not required
  let menu = null;
  await drive((s) => {
    if (s.replies?.some((x) => /^SPAN 101/.test(x))) menu = s.replies;
    if (s.replies?.some((x) => /^Lesson 1:/.test(x))) return 'stop';
    return usual(s);
  });
  check(menu?.some((x) => /SPAN 101 .*\(0 of 4 · test not yet taken( · needs CS 101)?\)/.test(x)), `the class menu says how far he is (${menu?.find((x) => /SPAN/.test(x))})`);
  check(said.some((t) => /builds on CS 101/.test(t)), 'its need suggested ("builds on CS 101"), with "Take it anyway"');
  await page.keyboard.press('1'); // Lesson 1

  // ---------- 2. free to move during a say ----------
  await drive((s) => (/^Welcome to Spanish/.test(s.text) ? 'stop' : usual(s)));
  const before = await body();
  const lineBefore = (await shown())?.text;
  // (S: back from the desk — W would walk him into it)
  await page.keyboard.down('KeyS');
  await wait(2200);
  await page.keyboard.up('KeyS');
  await wait(600);
  const after = await body();
  check(before.mode === 'desk' && after.mode === 'normal', `a movement key stood him up from the desk (${before.mode} → ${after.mode})`);
  check(Math.hypot(after.x - before.x, after.z - before.z) > 0.4, `and he walked (${Math.hypot(after.x - before.x, after.z - before.z).toFixed(2)})`);
  check((await talking()) && (await shown())?.text === lineBefore, 'the lesson went on, the same line still before him');
  check(await g(() => window.__game.school.classRoaming()), 'roaming: the keys his (session.js classRoaming)');
  await page.screenshot({ path: 'scripts/bench/classroom-roam.png' });
  // sit back down at the desk
  await g((s) => window.__game.player.respawn(s.x - 0.4, s.z, s.y + 0.3), seat);
  await wait(900);
  check((await prompt()) === 'sit back down', `"sit back down" offered at a desk of the room (${await prompt()})`);
  await page.keyboard.press('KeyE');
  check(await until(() => window.__game.player.mode === 'desk', null, 8000), 'E sat him back down');
  check((await talking()) && (await shown())?.text === lineBefore, 'and the class is where it was');

  // ---------- 3. the test world's jump to the lab; the lab at its station ----------
  const jumped = await g(() => window.__game.school.jumpToLab());
  check(/On to the lab/.test(jumped ?? ''), `school lab: ${jumped}`);
  check(await until(() => window.__game.school.classLab()?.waiting === true, null, 15000), 'the lab waits for him at a station');
  const labLine = await shown();
  check(/listening booth/.test(labLine?.text ?? '') && labLine?.until, 'the lab’s intro stands until he comes (with "Show me from here")');
  await wait(800);
  const wm = await g(() => ({ hidden: document.getElementById('waymark').classList.contains('hidden'), text: document.getElementById('waymark').textContent }));
  check(!wm.hidden && /demonstration table|listening booth/i.test(wm.text), `the waymark hangs over the station (${wm.text})`);
  check(/^go to /.test((await prompt()) ?? ''), `E offers "${await prompt()}"`);
  await page.screenshot({ path: 'scripts/bench/classroom-lab-waymark.png' });
  await page.keyboard.press('KeyE');
  check(await until(() => window.__game.school.classLab()?.waiting === false, null, 40000), 'E walked him to the station, and the lab began');
  const at = await g(() => {
    const st = window.__game.school.classLab()?.station;
    const p = window.__game.player.pos;
    return st ? Math.hypot(p.x - st.x, p.z - st.z) : 99;
  });
  check(at < 1.4, `he stands at the station (${at.toFixed(2)} off)`);
  let narrated = false;
  let buttons = 0;
  await drive((s) => {
    if (s.narrate) narrated = true;
    if (s.replies?.length === 1 && /Put on the headphones|Play the/.test(s.replies[0])) buttons++;
    if (/^Write in Spanish: Good morning/.test(s.text)) return 'stop';
    return usual(s);
  });
  check(buttons === 3, `the lab's three steps were buttons (${buttons})`);
  check(narrated, 'what he sees is told as a narrator tells it');
  check(await g(() => window.__game.school.classLab() === null), 'the lab over, the waymark gone');
  await page.screenshot({ path: 'scripts/bench/classroom-lab.png' });

  // ---------- 4. translate (right), listen (no voice: shown), translate (wrong, then right) ----------
  check(await g(() => !window.__game.school.classRoaming()), 'typing an answer: the keys are the class’s');
  await until(() => document.activeElement?.matches?.('[data-talk-input]'), null, 5000);
  await page.keyboard.type('buenos dias');
  await page.keyboard.press('Enter');
  await wait(1200);
  let listenShown = null;
  let wrongHint = false;
  await drive(async (s) => {
    if (s.text === 'What did she ask?') listenShown ??= await g(() => document.querySelector('#sc-phrase .sc-phrase-text')?.textContent ?? null);
    if (/^Write in Spanish: Thank you/.test(s.text) && s.asking) return wrongHint ? 'gracias' : ((wrongHint = true), 'grasias');
    if (/^Write the three greetings/.test(s.text)) return 'stop';
    return usual(s);
  });
  check(said.some((t) => /^(Right|Exactly right|Yes — well done|That’s it|Good)\. “buenos días”/.test(t)), 'a translation typed without its accent was right');
  check(listenShown === '¿Cómo estás?', `no voice: the sentence to hear is shown instead (${listenShown})`);
  check(said.some((t) => /^Not quite\. A hint: gra/.test(t)), `a wrong translation answered with its hint, then tried again (${said.filter((t) => /Thank you|Not quite|gracias/.test(t)).join(' / ')})`);
  // the rest of lesson 1, and on to lesson 2
  await drive((s) => {
    if (s.replies?.some((x) => /^Start it now/.test(x))) return s.replies.findIndex((x) => /^Start it now/.test(x));
    if (/^Here it is\. Read it aloud/.test(s.text)) return 'stop';
    return usual(s);
  });
  check(await g(() => !!window.__game.getState().school?.done?.['sample101-1']), 'lesson 1 heard');

  // ---------- 5. lesson 2: a phrase (no voice), said aloud (no mic), a problem wrong then right ----------
  const phrase = await g(() => document.querySelector('#sc-phrase .sc-phrase-text')?.textContent ?? null);
  check(phrase === 'uno, dos, tres', `the phrase card shows the words (${phrase})`);
  await page.screenshot({ path: 'scripts/bench/classroom-phrase.png' });
  let spoke = null;
  await drive((s) => {
    if (/^Your turn/.test(s.text)) spoke = s.replies;
    if (/^A problem: “Bread and milk”/.test(s.text)) return 'stop';
    return usual(s);
  });
  check(spoke?.length === 1 && spoke[0] === 'I said it aloud', `no microphone, no voice: "I said it aloud" alone (${JSON.stringify(spoke)})`);
  check(await until(() => !!document.querySelector('#sc-solve input'), null, 8000), 'the problem’s sheet is open');
  check(await g(() => window.__game.player.isEnabled() === false), 'working a problem: he does not walk');
  await wait(600);
  await page.focus('#sc-solve input');
  await page.keyboard.type('8');
  await page.keyboard.press('Enter');
  await wait(500);
  const wrong = await g(() => document.querySelector('#sc-solve [data-said]').textContent);
  check(/Not quite/.test(wrong), `8 is wrong (${wrong})`);
  await page.click('#sc-solve [data-hint]');
  check((await g(() => document.querySelectorAll('#sc-solve [data-hints] li').length)) === 1, 'one hint at a time');
  await g(() => {
    const i = document.querySelector('#sc-solve [data-answer]');
    i.value = '';
    i.focus();
  });
  await page.keyboard.type('7 dollars');
  await page.keyboard.press('Enter');
  await wait(500);
  const right = await g(() => document.querySelector('#sc-solve [data-said]').textContent);
  check(/^Right/.test(right), `“7 dollars” is right (${right})`);
  await page.screenshot({ path: 'scripts/bench/classroom-solve.png' });
  await page.keyboard.press('Enter');
  check(await until(() => !document.querySelector('#sc-solve'), null, 8000), 'back to the lesson');

  // ---------- 6. out of the room: the lesson paused, its place kept ----------
  await drive((s) => (/^Now the question you will use/.test(s.text) ? 'stop' : usual(s)));
  const room = await g(() => {
    const c = window.__game.places.away().classrooms.tambunan;
    return { box: c.box, y: c.y };
  });
  const door = { x: room.box.minX + 2.6, z: room.box.maxZ + 1.4 };
  await g(([d, y]) => {
    window.__game.player.leaveDesk?.();
    window.__game.player.respawn(d.x, d.z, y + 0.3);
  }, [door, room.y]);
  check(await until(() => !window.__game.school.inClass(), null, 10000), 'walked out of the room: the lesson paused');
  const kept = await g(() => window.__game.getState().school?.resume);
  check(kept?.lesson === 'sample101-2' && kept.step > 5, `his place kept (${JSON.stringify(kept)})`);
  await wait(500);
  check(await g(() => (window.__seen.toasts ?? []).some((t) => /^You walked out of the \w+ Room\. Your place in “Numbers One to Ten” is kept/.test(t))), 'told so: "You walked out of the … Room. Your place … is kept"');

  // ---------- 7. back, picked up where it was left; lesson 2 to its end ----------
  await g((s) => window.__game.player.respawn(s.x - 0.4, s.z, s.y + 0.3), seat);
  await wait(900);
  await page.keyboard.press('KeyE');
  check(await until(() => window.__game.school.inClass(), null, 20000), 'seated again, the class began');
  let resumed = false;
  await drive((s) => {
    if (s.replies?.some((x) => /\(continue\)/.test(x))) return s.replies.findIndex((x) => /\(continue\)/.test(x));
    if (/^Welcome back\. We were in the middle of “Numbers One to Ten”/.test(s.text)) {
      resumed = true;
      return 'stop';
    }
    return usual(s);
  });
  // (lesson 1 was heard through to its end above; the rest of lesson 2 is left with Esc — his place kept again)
  await page.keyboard.press('Escape');
  check(await until(() => !window.__game.school.inClass(), null, 15000), 'Esc left the lesson');
  check(resumed, 'picked up in the middle of lesson 2');

  // ---------- 8. the final test, seated ----------
  await g(() => {
    const s = window.__game.getState();
    s.school.done['sample101-2'] = s.school.done['sample101-3'] = s.school.done['sample101-4'] = '2026-12-03'; // (the rest: heard)
    s.school.resume = null;
  });
  await wait(400);
  await page.keyboard.press('KeyE'); // (still at his desk: "another lesson")
  check(await until(() => window.__game.school.inClass(), null, 20000), 'another lesson: the class began');
  let testMenu = null;
  await drive((s) => {
    if (s.replies?.some((x) => /^SPAN 101/.test(x))) return s.replies.findIndex((x) => /^SPAN 101/.test(x));
    if (s.replies?.some((x) => /final test/i.test(x))) {
      testMenu = s.replies;
      return s.replies.findIndex((x) => /^Take the final test/.test(x));
    }
    if (s.replies?.includes('Begin the test')) return 0;
    if (/^Eyes on your own paper/.test(s.text)) return 'stop';
    return usual(s);
  });
  check(testMenu?.[0] === 'Take the final test', `every lesson heard: the menu offers the test (${testMenu?.[0]})`);
  check(await g(() => window.__game.school.testing()), 'the test is under way');
  const sat = await body();
  await page.keyboard.down('KeyW');
  await wait(1200);
  await page.keyboard.up('KeyW');
  const still = await body();
  check(still.mode === 'desk' && Math.hypot(still.x - sat.x, still.z - sat.z) < 0.05, 'W does not move him through a test');
  await page.keyboard.press('KeyN');
  await page.keyboard.press('KeyQ');
  await wait(600);
  check(await g(() => !document.querySelector('.sc-overlay') && !document.getElementById('sc-ask')), 'N and Q open nothing through a test');
  let questions = 0;
  await drive((s) => {
    if (RIGHT.has(s.text) && EXAM.some((q) => q.ask === s.text)) questions++;
    if (s.text === 'Which class today?') return s.replies.findIndex((x) => /^Nothing today/.test(x)); // (back at the class menu: up he gets)
    return usual(s);
  });
  check(questions === 10, `ten questions asked — the whole pool of a class at its first unit — each once (${questions})`);
  // (aside is not in talkShown: count from what was said instead)
  const tests = await g(() => window.__game.getState().school?.tests?.sample101);
  check(tests?.passed && tests.best === 8 && tests.of === 8 && tests.tries === 1, `the test recorded: ${JSON.stringify(tests)}`);
  check(said.some((t) => /^10 of 10 — passed\./.test(t)), 'told: "10 of 10 — passed."');
  const prog = await g(async () => {
    const { classProgress, finishedClass } = await import('/src/school/progress.js');
    const b = window.__game.getState().school;
    return { word: classProgress(b, 'sample101').word, finished: finishedClass(b, 'sample101') };
  });
  check(prog.finished && prog.word === 'finished ✓', `the class finished (${prog.word})`);
  await page.screenshot({ path: 'scripts/bench/classroom-test.png' });
} finally {
  const real = errors.filter((e) => !/favicon|Failed to load resource/.test(e));
  check(real.length === 0, `no console errors${real.length ? `: ${real.slice(0, 5).join(' | ')}` : ''}`);
  await browser.close();
}
console.log(failures ? `${failures} FAILED` : 'the classroom, end to end: all good');
process.exit(failures ? 1 : 0);
