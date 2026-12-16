// The tutors' checks for the library bench (scripts/bench/libui.mjs gathers them): each scene's checks
// on the report its page leaves (scripts/bench/libui.tutor.js), and the keys scene driven by real keys.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const leaked = (page) => page.evaluate(() => window.__gameKeys.filter((k) => k.startsWith('keydown')).length);

export const TUTOR_CHECKS = {
  'tutor-lesson': (r) => [
    ['the tutor and the class at the head', /Ines Duarte/.test(r.kicker ?? '') && /^CS 101 · /.test(r.title ?? '')],
    ['the Lesson tab, on the lesson asked for', r.tabOn === 'lesson' && r.lessonSel === 'cs101-2'],
    ['his classes in her field to choose from', r.classes?.[0] === 'cs102' || r.classes?.includes('cs101')],
    ['the lesson gone over: goals, boards, words, recap', r.parts?.[0] === 'goals' && r.parts.includes('recap') && r.parts.includes('words') && r.boards >= 2],
    ['the AI away is said plainly', /lesson’s own words/.test(r.away || '')],
    ['“say that another way” from the lesson’s own words', /own notes/.test(r.again ?? '') && /(In one line|Step by step|The word to know|A question on it):/.test(r.again ?? '')],
    ['…and it goes into his notebook’s questions', r.kept === 1],
    ['the quiz: a pick shows the right one and its why', r.quizFirst?.why && r.quizFirst?.marked],
    ['…to its end, with a score', /^\d of \d right\.$/.test(r.quizScore ?? '') && r.quizN >= 3],
    ['nothing recorded as the test, nothing paid', r.tests === '{}' && r.coins === 0],
  ],
  'tutor-test': (r) => [
    ['the Test tab with his record', r.tabOn === 'test' && /^3 of \d+$/.test(r.record?.heard ?? '') && /not taken yet/.test(r.record?.test ?? '') && r.record?.practice === 'none yet'],
    ['a weak lesson marked to go over', r.weakRows >= 1],
    ['the practice test handed on to openPractice', r.practiceEnabled && r.handed === 'practice:cs101' && /left before the end/.test(r.said ?? '')],
    ['…“up to” twelve questions (with few lessons heard it is shorter)', /A practice test is up to 12 questions/.test(r.note ?? '')],
    ['a class whose lessons heard give too few questions: no practice test offered, and why', /^1 of/.test(r.few?.heard ?? '') && r.few.enabled === false && /Hear a few more lessons/.test(r.few.wait)],
    ['the plan, from his record (the AI away)', /own notes/.test(r.plan ?? '') && /Go over|hear the rest|practice/i.test(r.plan ?? '')],
    ['school.tests untouched, no practice written by the tutor, nothing paid', r.tests === '{}' && r.practiceSaved === 'null' && r.paid === 0],
  ],
  'tutor-homework': (r) => [
    ['the Homework tab: the set waiting, the set done', r.tabOn === 'homework' && r.waiting?.join() === 'cs101-2' && r.done?.join() === 'cs101-1'],
    ['the deed on his journal today, matched by its words', r.journal?.join() === 'cs101-2'],
    ['every heard lesson’s real-life homework', ['cs101-1', 'cs101-2', 'cs101-3'].every((id) => r.real?.includes(id))],
    ['a set handed on to openHomework', r.handed === 'homework:cs101-2'],
    ['the real-life homework a step at a time', r.steps?.length === 2 && /^\S/.test(r.steps[0] ?? '')],
    ['“I’m stuck” from the notes: the next step', /own notes/.test(r.helped ?? '') && /Step 3 of/.test(r.helped ?? '') && r.stepsAfter === 3],
    ['a set done before, tried again and left: “your best still stands”, not “it waits”', /Nothing was kept of that try\. Your best still stands\./.test(r.leftDone ?? '') && !/waits for you/.test(r.leftDone ?? '')],
  ],
  'tutor-ask': (r) => [
    ['the AI away: a written answer from the lesson', /own notes/.test(r.away ?? '') && /lesson says|heart of it/.test(r.away ?? '') && r.awayReqs === 0],
    ['the AI stubbed: its answer and its cost', /labeled box/.test(r.ai ?? '') && /¢|cent/.test(r.cost ?? '')],
    ['one request, to the game’s server', r.reqs === 1 && /\/api\/ai\/v1\/messages/.test(r.url ?? '')],
    ['Sonnet, low effort, the fallback, no thinking field', r.body?.model === 'claude-sonnet-5-5' && r.body.effort === 'low' && r.body.fallbacks === 'default' && !r.body.thinking && r.body.max_tokens === 3000],
    ['the charge: the tutor, the lesson’s own words, no help line, no slang, never “an AI”', r.system?.charge && r.system.lessonWords && !r.system.line988 && r.system.noSlang && r.system.notAi],
    ['every body passes the server’s refuseBody', r.refused?.length === 0],
    ['both answers kept in his notebook, the device’s count', r.kept === 2 && r.spend?.replies === 1],
  ],
  'tutor-keys': () => [],
  'tutor-voice': (r) => [['the fake recognizer makes the browser one that can hear (the mic is there)', r.mic === true]],
  'tutor-homework-start': (r) => [['opened on a set waiting (as the talk said “let’s start”): the set opened at once', r.tabOn === 'homework' && r.handed === 'homework:cs101-2']],
  'tutor-handoff': (r) => [
    ['a practice test handed on', r.handed === 'practice:cs101'],
    ['the sheet out of sight while it is laid over, and back after', r.hiddenWhileHanded === true && r.shownAfter === true],
  ],
};

// put in before a scene's page loads (libui.mjs: page.evaluateOnNewDocument)
export const TUTOR_BEFORE = {
  // a speech recognizer that hears "what is a variable" a moment after it starts, and ends a moment after it is stopped
  'tutor-voice': () => {
    class FakeRecognition {
      start() {
        window.__recStarts = (window.__recStarts ?? 0) + 1;
        this.timer = setTimeout(() => {
          const result = Object.assign([{ transcript: 'what is a variable' }], { isFinal: true });
          this.onresult?.({ resultIndex: 0, results: [result] });
        }, 60);
      }
      stop() {
        setTimeout(() => this.onend?.(), 40);
      }
      abort() {
        this.stop();
      }
    }
    window.SpeechRecognition = FakeRecognition;
    window.webkitSpeechRecognition = FakeRecognition;
  },
};

export const TUTOR_DRIVES = {
  async 'tutor-lesson'(page) {
    const names = await page.evaluate(() => window.__uiNames());
    return [[`school/ui.js exports the tutors (${names.length} names)`, ['openTutor', 'talkWithTutor', 'tutorTalk', 'tutorLines', 'TUTORS'].every((n) => names.includes(n))]];
  },
  async 'tutor-voice'(page) {
    const kb = page.keyboard;
    const out = [];
    await page.evaluate(() => (window.__gameKeys = []));
    // V held on the sheet (not in a text box): heard, let go, asked and answered
    await page.focus('.tut-sheet');
    await kb.down('KeyV');
    await sleep(400);
    out.push(['V held listens', await page.evaluate(() => (window.__recStarts ?? 0) === 1 && /what is a variable|Listening/.test(document.querySelector('[data-tutor-heard]').textContent))]);
    await kb.up('KeyV');
    await page.waitForFunction(() => (window.__aiReqs ?? []).length === 1 && document.querySelectorAll('.tut-log .sc-a:not(.thinking)').length === 1, { timeout: 6000 }).catch(() => {});
    out.push(['…let go, the words heard are asked and answered', await page.evaluate(() => window.__aiReqs.length === 1 && /His question: what is a variable/.test(window.__aiReqs[0].body.messages.at(-1).content) && /named box/.test(document.querySelector('.tut-log .sc-a')?.textContent ?? ''))]);
    // V held again, and the sheet shut before it is let go: nothing asked after
    const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('crownbound_save'))?.school?.asked?.length ?? 0);
    await page.focus('.tut-sheet');
    await kb.down('KeyV');
    await sleep(300);
    await kb.press('Escape');
    await sleep(900);
    await kb.up('KeyV');
    await sleep(600);
    out.push(['shut while V is held: the sheet goes, and the words heard are never asked', await page.evaluate(() => window.__bench.closed && !document.querySelector('[data-tutor]') && window.__aiReqs.length === 1)]);
    out.push(['…nor kept in his notebook', (await page.evaluate(() => JSON.parse(localStorage.getItem('crownbound_save'))?.school?.asked?.length ?? 0)) === kept]);
    out.push(['…and SCHOOL.sheet and talk-held let go', await page.evaluate(async () => !(await import('/src/school/session.js')).SCHOOL.sheet && !document.body.classList.contains('talk-held'))]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
  async 'tutor-keys'(page) {
    const kb = page.keyboard;
    const out = [];
    await page.evaluate(() => (window.__gameKeys = []));
    // the quiz from the keys: begun by its button, answered with 1, moved on with Enter
    await page.click('[data-act="quiz"]');
    await sleep(80);
    await page.focus('.tut-sheet');
    await kb.press('Digit1');
    await sleep(80);
    out.push(['1 answers a quiz question', await page.evaluate(() => !!document.querySelector('[data-quiz-pick].right'))]);
    await kb.press('Enter');
    await sleep(80);
    out.push(['Enter moves on', await page.evaluate(() => /question 2 of/.test(document.querySelector('[data-tutor-quiz] .lib-box-head')?.textContent ?? ''))]);
    // the question box: a V tapped in the empty box is the letter v; then the rest typed
    await page.focus('[data-tutor-q]');
    await kb.down('KeyV');
    await sleep(40);
    await kb.up('KeyV');
    await sleep(60);
    await kb.type('ariables, again?');
    out.push(['a V tapped in the empty box is typed', await page.evaluate(() => document.querySelector('[data-tutor-q]').value === 'variables, again?')]);
    // V held in the empty box talks (where the browser can hear): the box listens
    const hears = await page.evaluate(() => !!document.querySelector('[data-tutor-mic]'));
    if (hears) {
      await page.evaluate(() => (document.querySelector('[data-tutor-q]').value = ''));
      await kb.down('KeyV');
      await sleep(400);
      out.push(['V held in the empty box listens', await page.evaluate(() => /Listening|microphone|speech|hear/.test(document.querySelector('[data-tutor-heard]').textContent))]);
      await kb.up('KeyV');
      await sleep(200);
      out.push(['…and nothing is typed', await page.evaluate(() => document.querySelector('[data-tutor-q]').value === '')]);
    }
    // an input method's Enter (Japanese, Chinese, Korean) accepts a word: it does not send the question
    out.push(['an input method’s Enter does not ask', await page.evaluate(() => {
      const q = document.querySelector('[data-tutor-q]');
      q.value = 'へんすう';
      q.focus();
      const before = document.querySelectorAll('.tut-log .sc-q').length;
      q.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 229, isComposing: true, bubbles: true, cancelable: true }));
      return document.querySelectorAll('.tut-log .sc-q').length === before && q.value === 'へんすう';
    })]);
    await page.evaluate(() => (document.querySelector('[data-tutor-q]').value = 'variables'));
    await page.focus('[data-tutor-q]');
    await kb.press('Escape');
    await sleep(80);
    out.push(['Esc in the box steps out of it, not away', await page.evaluate(() => !!document.querySelector('[data-tutor]') && document.activeElement?.classList.contains('tut-sheet'))]);
    await kb.press('KeyW');
    await kb.press('Escape');
    await sleep(150);
    out.push(['Esc again closes the sheet', await page.evaluate(() => window.__bench.closed && !document.querySelector('[data-tutor]'))]);
    // (the one flag every school screen raises, and the speech box's hold: both let go once nothing of the school is up)
    out.push(['…and lets go of SCHOOL.sheet and talk-held', await page.evaluate(async () => !(await import('/src/school/session.js')).SCHOOL.sheet && !document.body.classList.contains('talk-held'))]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
};
