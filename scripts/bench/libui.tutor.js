// The tutors' scenes of the library bench (scripts/bench/libui.js gathers them):
//   libui.html?scene=tutor-lesson     a tutor's sheet on a lesson: its parts, "say that another way" (the AI
//                                     away: the lesson's own words), "Quiz me" answered to the end
//   ?scene=tutor-test                 the Test tab: his record, a practice test handed on (and left at its
//                                     intro), the plan, school.tests untouched; a class with too few
//                                     questions heard offers no practice test
//   ?scene=tutor-homework             the Homework tab: a set waiting handed on, the journal's deed,
//                                     the real-life homework a step at a time, "I’m stuck" from the notes
//   ?scene=tutor-ask                  the question panel: the AI away (the written answer), then the AI
//                                     stubbed at the fetch layer (its answer and cost; every body checked
//                                     against the server's own refuseBody)
//   ?scene=tutor-keys                 opened for libui.mjs to drive with real keys
//   ?scene=tutor-voice                V held with a fake speech recognizer (libui.tutor.checks.mjs puts it in
//                                     before the page loads) and the AI stubbed: a question said is asked and
//                                     answered; the sheet shut while V is held asks nothing after it
//   ?scene=tutor-handoff              the sheet put out of sight while a practice test is laid over it
//   ?scene=tutor-homework-start       opened as the talk hands on a set waiting: the set opened at once
// Nothing here can reach a real server: the AI is switched off on the device (crownbound_ai = 'off')
// unless a scene stubs window.fetch for /api/ai/ itself, and the stub answers everything it is asked.
import { openTutor } from '../../src/school/tutorSheet.js';
import { getState, save, postDaily, school } from '../../src/state/state.js';
import { loadAll, lessonById } from '../../src/school/lessons/index.js';
import { todayStr } from '../../src/state/dates.js';

export function tutorScenes({ report, tick, $, $$ }) {
  const aiOff = () => localStorage.setItem('crownbound_ai', 'off');
  const until = async (fn, ms = 4000) => {
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
      if (fn()) return true;
      await tick(40);
    }
    return false;
  };
  // the AI, stubbed: every /api/ai/ call recorded and answered as Anthropic would (a thinking block first)
  const stubAi = (text = 'Think of a variable as a labeled box. Try it: let rent = 1450; then change it with rent = 1500.') => {
    localStorage.removeItem('crownbound_ai');
    window.__aiReqs = [];
    const real = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.url;
      if (!String(url).includes('/api/ai/')) return real(input, init);
      const body = JSON.parse(init?.body ?? (await input.clone().text()));
      window.__aiReqs.push({ url: String(url), body, beta: init?.headers ? JSON.stringify(init.headers) : '' });
      return new Response(
        JSON.stringify({
          id: 'msg_bench', type: 'message', role: 'assistant', model: body.model,
          content: [{ type: 'thinking', thinking: '', signature: 'bench' }, { type: 'text', text }],
          stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 1900, output_tokens: 300 },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    };
  };
  const seedTutorSave = () => {
    const s = getState();
    s.school.homework = { 'cs101-2': { set: todayStr(), best: 0, of: 0, tries: 0 }, 'cs101-1': { set: '2026-11-30', done: '2026-11-30', best: 4, of: 5, tries: 1, last: '2026-11-30' } };
    s.school.checks = { 'cs101-1': { right: 1, tries: 3 }, 'cs101-2': { right: 3, tries: 3 } };
    save();
  };
  const settle = async () => {
    await until(() => $('[data-tutor]') && $('[data-tutor-pane]')?.children.length);
    await tick(60);
  };
  return {
    async 'tutor-lesson'() {
      aiOff();
      seedTutorSave();
      openTutor({ tutorId: 'ines', mode: 'lesson', classId: 'cs101', lessonId: 'cs101-2' }).then(() => (report.closed = true));
      await settle();
      report.title = $('[data-tutor-title]')?.textContent;
      report.kicker = $('.tut-head .lib-kicker')?.textContent;
      report.tabOn = $('[data-tutor-tab].on')?.dataset.tutorTab;
      report.classes = $$('[data-tutor-class] option').map((o) => o.value);
      report.lessonSel = $('[data-tutor-lesson]')?.value;
      report.parts = $$('[data-part]').map((p) => p.dataset.part);
      report.boards = $$('.tut-boardpart .lib-board').length;
      report.away = !$('[data-tutor-away]').hidden && $('[data-tutor-away]').textContent;
      const asked0 = school().asked?.length ?? 0;
      $('[data-again="b:1"]')?.click();
      await until(() => $('[data-again-out="b:1"]') && !$('[data-again-out="b:1"]').hidden && !$('[data-again-out="b:1"]').classList.contains('thinking'));
      report.again = $('[data-again-out="b:1"]')?.textContent.replace(/\s+/g, ' ').trim();
      report.kept = (school().asked?.length ?? 0) - asked0;
      // the quiz, to its end: a wrong pick first where it can, then right
      $('[data-act="quiz"]')?.click();
      await tick(40);
      report.quizHead = $('[data-tutor-quiz] .lib-box-head')?.textContent;
      report.quizN = $$('[data-tutor-quiz] .lib-pips i').length;
      let first = null;
      for (let i = 0; i < 6 && !$('[data-quiz-score]'); i++) {
        const wrong = $('[data-quiz-pick]:not(.right)');
        const picks = $$('[data-quiz-pick]');
        (i === 0 ? picks[picks.length - 1] : picks[0])?.click();
        await tick(20);
        if (i === 0) first = { why: !!$('[data-tutor-quiz] .lib-why'), marked: !!$('[data-quiz-pick].right') };
        $('[data-act="quiz-next"]')?.click();
        await tick(20);
      }
      report.quizFirst = first;
      report.quizScore = $('[data-quiz-score]')?.textContent;
      // back up to its top for the picture
      $('[data-tutor-pane]').scrollTop = 0;
      $('[data-again-out="b:1"]')?.scrollIntoView({ block: 'center' });
      report.tests = JSON.stringify(school().tests ?? {});
      report.coins = getState().coins;
    },
    async 'tutor-test'() {
      aiOff();
      seedTutorSave();
      const coins = getState().coins;
      openTutor({ tutorId: 'ines', mode: 'test', classId: 'cs101' });
      await settle();
      report.tabOn = $('[data-tutor-tab].on')?.dataset.tutorTab;
      report.record = { heard: $('[data-rec-heard]')?.textContent, test: $('[data-rec-test]')?.textContent, practice: $('[data-rec-practice]')?.textContent };
      report.weakRows = $$('.tut-lessons tr.weak').length;
      report.practiceEnabled = !$('[data-act="practice"]').disabled;
      report.note = $('[data-tutor-pane] .sc-note')?.textContent ?? '';
      $('[data-act="practice"]').click();
      // (the real practice sheet, laid over the tutor's: left at its intro with "Not now")
      await until(() => !!$('[data-practice="cs101"] [data-act="close"]'));
      $('[data-practice="cs101"] [data-act="close"]')?.click();
      await until(() => /left before the end/.test($('[data-tutor-said]')?.textContent ?? ''));
      report.handed = $('[data-tutor]').dataset.handed;
      report.said = $('[data-tutor-said]').textContent;
      $('[data-act="plan"]').click();
      await until(() => $('[data-tutor-plan]')?.textContent.trim().length > 20 && !$('[data-tutor-plan]').classList.contains('thinking'));
      report.plan = $('[data-tutor-plan]')?.textContent.replace(/\s+/g, ' ').trim();
      report.tests = JSON.stringify(school().tests ?? {});
      report.practiceSaved = JSON.stringify(school().practice ?? null);
      report.paid = getState().coins - coins;
      // CS 102, one lesson heard: two questions from it, too few for a practice test — no button offered
      const pick = $('[data-tutor-class]');
      if ([...(pick?.options ?? [])].some((o) => o.value === 'cs102')) {
        pick.value = 'cs102';
        pick.dispatchEvent(new Event('change', { bubbles: true }));
        await until(() => /^1 of/.test($('[data-rec-heard]')?.textContent ?? ''));
      }
      report.few = { heard: $('[data-rec-heard]')?.textContent, enabled: !$('[data-act="practice"]')?.disabled, wait: $('[data-practice-wait]')?.textContent ?? '' };
    },
    async 'tutor-homework'() {
      aiOff();
      seedTutorSave();
      await loadAll(['cs101']);
      // the lesson's real-life homework, on his journal today (as the classroom posts it: its words only)
      const deed = lessonById('cs101-2').homework.deed;
      postDaily(deed, { date: todayStr(), virtues: ['wis'] });
      openTutor({ tutorId: 'ines', mode: 'homework', classId: 'cs101' });
      await settle();
      report.tabOn = $('[data-tutor-tab].on')?.dataset.tutorTab;
      report.waiting = $$('.tut-hw-list:not(.done) [data-tutor-hw]').map((b) => b.dataset.tutorHw);
      report.done = $$('.tut-hw-list.done [data-tutor-hw]').map((b) => b.dataset.tutorHw);
      report.journal = $$('[data-tutor-journal] [data-real]').map((d) => d.dataset.real);
      report.real = $$('[data-real]').map((d) => d.dataset.real);
      $('[data-tutor-hw="cs101-2"]').click();
      await until(() => /waits for you/.test($('[data-tutor-said]')?.textContent ?? ''));
      report.handed = $('[data-tutor]').dataset.handed;
      $('[data-hw-step="cs101-2"]').click();
      await tick(30);
      $('[data-hw-step="cs101-2"]')?.click();
      await tick(30);
      report.steps = $$('[data-hw-steps="cs101-2"] li').map((li) => li.textContent);
      $('[data-hw-help="cs101-2"]').click();
      await until(() => $('[data-hw-helped="cs101-2"]') && !/thinks for a moment/.test($('[data-hw-helped="cs101-2"]').textContent));
      report.helped = $('[data-hw-helped="cs101-2"]')?.textContent.replace(/\s+/g, ' ').trim();
      report.stepsAfter = $$('[data-hw-steps="cs101-2"] li').length;
      // a set done before, tried again and left at its intro: it does not "wait" (the notebook files it as done)
      $('[data-hw="cs101-2"] [data-act="close"]')?.click();
      await until(() => !$('[data-tutor]').hidden);
      $('[data-tutor-hw="cs101-1"]')?.click();
      await until(() => !!$('[data-hw="cs101-1"] [data-act="close"]'));
      $('[data-hw="cs101-1"] [data-act="close"]')?.click();
      await until(() => /best still stands/.test($('[data-tutor-said]')?.textContent ?? ''));
      report.leftDone = $('[data-tutor-said]')?.textContent ?? '';
      $('[data-real="cs101-2"]')?.scrollIntoView({ block: 'center' });
    },
    async 'tutor-ask'() {
      aiOff();
      seedTutorSave();
      openTutor({ tutorId: 'ines', mode: 'lesson', classId: 'cs101', lessonId: 'cs101-2' });
      await settle();
      const input = $('[data-tutor-q]');
      input.value = 'What is the difference between let and const?';
      $('[data-tutor-send]').click();
      await until(() => $$('.tut-log .sc-a').length === 1 && !$('.tut-log .sc-a').classList.contains('thinking'));
      report.away = $('.tut-log .sc-a')?.textContent.replace(/\s+/g, ' ').trim();
      report.awayReqs = (window.__aiReqs ?? []).length;
      // now the AI, stubbed
      stubAi();
      input.value = 'Can you give me another example of a variable?';
      $('[data-tutor-send]').click();
      await until(() => $$('.tut-log .sc-a').length === 2 && !$$('.tut-log .sc-a')[1].classList.contains('thinking'), 8000);
      const a2 = $$('.tut-log .sc-a')[1];
      report.ai = a2?.textContent.replace(/\s+/g, ' ').trim();
      report.cost = a2?.querySelector('.sc-cost')?.textContent;
      report.reqs = window.__aiReqs.length;
      const req = window.__aiReqs[0];
      report.url = req?.url;
      report.body = req ? { model: req.body.model, max_tokens: req.body.max_tokens, effort: req.body.output_config?.effort, fallbacks: req.body.fallbacks, thinking: 'thinking' in req.body, msgs: req.body.messages.length } : null;
      report.system = { lessonWords: /What was taught, in order/.test(req?.body.system ?? '') && (req?.body.system ?? '').includes(lessonById('cs101-2').title), charge: /You are Ines Duarte/.test(req?.body.system ?? ''), line988: /988/.test(req?.body.system ?? ''), noSlang: /No slang \(never "for real"/.test(req?.body.system ?? ''), notAi: /Never mention that you are an AI model/.test(req?.body.system ?? '') };
      const { refuseBody, modelRules } = await import('../../server/aiproxy.js');
      report.refused = window.__aiReqs.map((r) => refuseBody(r.body, modelRules())).filter(Boolean);
      report.kept = (school().asked ?? []).length;
      report.spend = JSON.parse(localStorage.getItem('crownbound_tutor_spend') ?? 'null');
      $('.tut-log').scrollTop = 1e6;
    },
    async 'tutor-voice'() {
      seedTutorSave();
      stubAi('A variable is a named box for a value.');
      report.closed = false;
      openTutor({ tutorId: 'ines', mode: 'lesson', classId: 'cs101', lessonId: 'cs101-2' }).then(() => (report.closed = true));
      await settle();
      report.mic = !!$('[data-tutor-mic]');
    },
    async 'tutor-homework-start'() {
      aiOff();
      seedTutorSave();
      // as the talk hands it on: "You have a practice set waiting for CS 101. Let's start with lesson 2's."
      openTutor({ tutorId: 'ines', mode: 'homework', classId: 'cs101', lessonId: 'cs101-2' });
      await settle();
      await until(() => !!$('[data-tutor]')?.dataset.handed, 3000);
      report.handed = $('[data-tutor]')?.dataset.handed ?? null;
      report.tabOn = $('[data-tutor-tab].on')?.dataset.tutorTab;
    },
    async 'tutor-handoff'() {
      aiOff();
      seedTutorSave();
      openTutor({ tutorId: 'ines', mode: 'test', classId: 'cs101' });
      await settle();
      const root = $('[data-tutor]');
      const seen = [];
      new MutationObserver(() => seen.push(root.hidden)).observe(root, { attributes: true, attributeFilter: ['hidden'] });
      $('[data-act="practice"]').click();
      // (the real practice sheet, laid over the tutor's: left at its intro with "Not now")
      await until(() => !!$('[data-practice="cs101"] [data-act="close"]'));
      $('[data-practice="cs101"] [data-act="close"]')?.click();
      await until(() => /left before the end/.test($('[data-tutor-said]')?.textContent ?? ''));
      await tick(30);
      report.hiddenWhileHanded = seen.includes(true);
      report.shownAfter = !root.hidden && getComputedStyle(root).display !== 'none';
      report.handed = root.dataset.handed;
    },
    async 'tutor-keys'() {
      aiOff();
      seedTutorSave();
      report.closed = false;
      openTutor({ tutorId: 'ines', mode: 'lesson', classId: 'cs101', lessonId: 'cs101-2' }).then(() => (report.closed = true));
      await settle();
    },
  };
}
