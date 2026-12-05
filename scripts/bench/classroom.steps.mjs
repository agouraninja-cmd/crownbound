// The new kinds of step on a bare page, with the keys alone (scripts/bench/classroom.steps.html):
// a phrase heard again and a sentence heard again from the keys (a voice faked), a sentence shown
// with no voice, a test's question that no stray Enter answers, a problem's sheet that keeps its
// keys when the focus is knocked off it (a mixed number typed), and a microphone that will not start.
//   npx vite --port 5233 --strictPort      (the repo's own config)
//   node scripts/bench/classroom.steps.mjs  (SMOKE_BROWSER picks the browser; BENCH_PORT the port)
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5233;
let failures = 0;
const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failures++;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-gpu'] });

async function open(params = '') {
  const page = await browser.newPage();
  page.on('pageerror', (e) => check(false, `page error: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && console.log('  console:', m.text()));
  await page.setViewport({ width: 900, height: 700 });
  await page.goto(`http://localhost:${port}/scripts/bench/classroom.steps.html?${params}`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.benchReady === true, { timeout: 60000 });
  const shown = () => page.evaluate(() => window.bench.talkShown());
  // the line in hand, written out and past the box's settling moment
  const line = async (test = () => true, ms = 8000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const s = await shown();
      if (s?.written && test(s)) {
        await wait(400);
        return s;
      }
      await wait(100);
    }
    return await shown();
  };
  return { page, shown, line };
}

// ---------- a phrase, with a voice: heard again from the keys ----------
{
  const { page, line } = await open('voice=es');
  await page.evaluate(() => window.bench.run('phrase', { text: '¿Cómo estás?', say: 'KOH-moh ehs-TAHS', means: 'How are you?' }));
  let s = await line((s) => !!s.replies);
  check(JSON.stringify(s?.replies) === JSON.stringify(['Go on', 'Hear it again']), `the phrase offers "Hear it again" to the keys (${JSON.stringify(s?.replies)})`);
  check((await page.evaluate(() => window.spoken.length)) === 1, 'the phrase is spoken once as it comes up');
  check(await page.evaluate(() => document.querySelector('#sc-phrase .sc-phrase-text')?.getAttribute('dir') === 'auto'), 'the phrase is set dir="auto" (right to left where it is written so)');
  // the card's own button, tabbed to: Enter presses IT, and does not move the talk on
  await page.evaluate(() => document.activeElement?.blur?.());
  for (let i = 0; i < 12 && !(await page.evaluate(() => document.activeElement?.matches?.('#sc-phrase [data-again]'))); i++) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await wait(400);
  check((await page.evaluate(() => window.spoken.length)) === 2 && (await page.evaluate(() => window.result)) === null && !!(await page.evaluate(() => window.bench.phraseShown())), 'a button tabbed to (the card’s "Hear it again"): Enter presses it, the talk stays');
  await page.evaluate(() => document.activeElement?.blur?.());
  await page.keyboard.press('2');
  s = await line((s) => /Once more/.test(s.text));
  check((await page.evaluate(() => window.spoken)).filter((t) => t === '¿Cómo estás?').length === 3, '2 — heard again');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 8000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 'done' && !(await page.evaluate(() => window.bench.phraseShown())), 'Enter goes on, the card taken down');
  await page.close();
}

// ---------- a sentence heard, with a voice: again from the keys, wrong, then right ----------
{
  const { page, line } = await open('voice=es');
  const x = { text: '¿Dónde está el baño?', ask: 'What did she ask?', replies: ['Where is the bathroom?', 'What time is it?', 'How much is it?'], right: 0, why: 'Dónde is where.' };
  await page.evaluate((x) => window.bench.run('listen', x), x);
  let s = await line((s) => s.text === x.ask);
  check(s?.replies?.length === 4 && s.replies[3] === 'Hear it again', `"Hear it again" among the replies (${JSON.stringify(s?.replies)})`);
  check((await page.evaluate(() => document.querySelector('#sc-phrase .sc-phrase-text')?.textContent)) === 'Listen…', 'heard, not shown');
  await page.keyboard.press('4');
  await wait(800);
  check((await page.evaluate(() => window.spoken.length)) === 2, '4 — said again');
  s = await line((s) => s.text === x.ask);
  await page.keyboard.press('2');
  s = await line((s) => /Not quite/.test(s.text));
  check(/Not quite/.test(s?.text ?? ''), `a wrong reply: "${s?.text}"`);
  await page.keyboard.press('Enter');
  s = await line((s) => s.text === x.ask);
  await page.keyboard.press('1');
  s = await line((s) => /Dónde is where/.test(s.text));
  check((await page.evaluate(() => document.querySelector('#sc-phrase .sc-phrase-text')?.textContent)) === x.text, 'right: the sentence shown at last');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 8000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 'done', 'the listening step finished');
  await page.close();
}

// ---------- no voice: the sentence shown, no "Hear it again" ----------
{
  const { page, line } = await open('');
  const x = { text: 'Buenas noches', ask: 'What did she say?', replies: ['Good night', 'Good morning'], right: 0, why: '' };
  await page.evaluate((x) => window.bench.run('listen', x), x);
  const s = await line((s) => s.text === x.ask);
  check(s?.replies?.length === 2, 'no voice: only the replies');
  check((await page.evaluate(() => document.querySelector('#sc-phrase .sc-phrase-text')?.textContent)) === 'Buenas noches', 'no voice: the sentence shown');
  await page.keyboard.press('1');
  await line((s) => s.text !== x.ask);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 8000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 'done', 'finished with no voice');
  await page.close();
}

// ---------- a test's question: no reply chosen till he picks one ----------
{
  const { page, line } = await open('');
  await page.evaluate(() => window.bench.deliberate(['Alpha', 'Beta', 'Gamma']));
  await line((s) => !!s.replies);
  check((await page.evaluate(() => document.querySelectorAll('#talk [data-reply].on').length)) === 0, 'none highlighted at first');
  await page.keyboard.press('Enter');
  await page.keyboard.press('KeyE');
  await wait(400);
  check((await page.evaluate(() => window.result)) === null, 'Enter and E alone answer nothing');
  check(/Choose one/.test(await page.evaluate(() => document.querySelector('#talk .talk-hint').textContent)), 'the hint says to choose');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 4000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 2, `↑ from none is the last; Enter takes it (${await page.evaluate(() => window.result)})`);
  await page.close();
}

// ---------- a problem's sheet: the focus knocked off it, the keys still reach it ----------
{
  const { page, line } = await open('');
  const solve = { title: 'Flour', prompt: 'A recipe wants `3/4` cup, doubled. How much?', answer: 1.5, unit: 'cups', hints: ['Double three quarters.', 'It is one and a half.'], solution: '3/4 × 2 = 1 1/2.' };
  await page.evaluate((x) => window.bench.run('solve', x), solve);
  await page.waitForFunction(() => document.activeElement?.matches?.('#sc-solve [data-answer]'), { timeout: 8000 }).catch(() => {});
  check(await page.evaluate(() => document.activeElement?.matches?.('#sc-solve [data-answer]')), 'the answer box takes the focus');
  // a box opened over it lets go of the speech box's keys as it shuts: the sheet takes them back
  await page.evaluate(() => document.body.classList.remove('talk-held'));
  await wait(50);
  check(await page.evaluate(() => document.body.classList.contains('talk-held')), 'the speech box stays off the keys while the sheet is up');
  await page.mouse.click(30, 650); // the scene: the focus off the sheet
  check(!(await page.evaluate(() => document.activeElement?.closest?.('#sc-solve'))), '(the focus knocked off the sheet)');
  await page.keyboard.type('1 1/2');
  check((await page.evaluate(() => document.querySelector('#sc-solve [data-answer]').value)) === '1 1/2', `typed with the focus off it, it lands in the box (${await page.evaluate(() => document.querySelector('#sc-solve [data-answer]').value)})`);
  await page.keyboard.press('Enter');
  await wait(200);
  check(/Right/.test(await page.evaluate(() => document.querySelector('#sc-solve [data-said]').textContent)), 'a mixed number is right: 1 1/2 for 1.5');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => !document.getElementById('sc-solve'), { timeout: 4000 }).catch(() => {});
  check(!(await page.evaluate(() => !!document.getElementById('sc-solve'))), 'Enter on "Back to the lesson" shuts it');
  await line((s) => !s.until);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 8000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 'done', 'the problem step finished');
  // again: Esc with the focus off the sheet goes back to the lesson (not out of it)
  await page.evaluate((x) => window.bench.run('solve', x), solve);
  await page.waitForFunction(() => document.activeElement?.matches?.('#sc-solve [data-answer]'), { timeout: 8000 }).catch(() => {});
  await page.mouse.click(30, 650);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.getElementById('sc-solve'), { timeout: 4000 }).catch(() => {});
  check(!(await page.evaluate(() => !!document.getElementById('sc-solve'))), 'Esc with the focus off it shuts the sheet');
  const s = await line((s) => /leave it there/.test(s.text));
  check(/leave it there/.test(s?.text ?? '') && (await page.evaluate(() => window.result)) === null, 'and the lesson goes on');
  await page.close();
}

// ---------- a microphone that will not start: the step still finished ----------
{
  const { page, line } = await open('mic=throw');
  await page.evaluate(() => window.bench.run('speak', { text: 'Buenos días', say: 'BWEH-nohs DEE-ahs', means: 'Good morning' }));
  let s = await line((s) => !!s.replies);
  check(s?.replies?.[0]?.startsWith('Say it now'), `a microphone offered (${JSON.stringify(s?.replies)})`);
  await page.keyboard.press('1');
  s = await line((s) => /microphone isn’t working/.test(s.text));
  check(/microphone isn’t working/.test(s?.text ?? ''), `the trouble said (${s?.text})`);
  const heard = await page.evaluate(() => document.querySelector('#sc-phrase [data-heard]')?.textContent);
  check(heard === 'Speech didn’t start. Try again.', `the card says why, with no "type it" (${heard})`);
  await page.keyboard.press('2');
  await line((s) => !s.replies);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.result !== null, { timeout: 8000 }).catch(() => {});
  check((await page.evaluate(() => window.result)) === 'done', `finished with "I said it aloud" (${await page.evaluate(() => window.result)})`);
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} FAILED` : '\nthe steps, by the keys alone: all good');
process.exit(failures ? 1 : 0);
