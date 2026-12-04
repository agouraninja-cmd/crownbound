// How far he is through a class, and the final test's draw — the one place
// both are reckoned. Words only, no DOM: it loads in plain node.
//
// A class is FINISHED when every one of its lessons has been heard AND its
// final test has been passed (RUNTIME §2.5). A class with no lessons on the
// shelf yet is never finished. Counts come from the manifest (lessonIds):
// nothing is fetched to say how far he is.
//
//   finishedClass(book, id)     → boolean       book: the save's `school` (state.js school()), or null
//   classProgress(book, id)     → { lessons, heard, test: { passed, best, tries } | null,
//                                   heard all, finished, word }   word: "2 of 4 · test not yet taken"
//   passMarkFor(of)             → how many right of `of` questions pass (CONFIG.school.test, scaled)
//   drawTest(pool, { questions, rng }) → { items, of, pass }
//       items: [{ ask, replies, right, why, from }] — drawn without repeats, the
//       replies shuffled and `right` the new place of the right one, `from` the
//       question's place in the pool. `of` = min(questions, pool.length).
import { CONFIG } from '../state/config.js';
import { lessonIds } from './lessonLoader.js';

const T = () => CONFIG.school?.test ?? { questions: 12, pass: 9 };

// the share right that passes, kept when fewer questions are drawn (a pool of 7: 6 of 7)
export function passMarkFor(of) {
  const { questions, pass } = T();
  if (!of) return 0;
  return Math.min(of, Math.ceil((of * pass) / questions - 1e-9));
}

const heardOf = (book, id) => lessonIds(id).filter((l) => !!book?.done?.[l]).length;
const testOf = (book, id) => book?.tests?.[id] ?? null;

export function finishedClass(book, id) {
  const n = lessonIds(id).length;
  return n > 0 && heardOf(book, id) === n && !!testOf(book, id)?.passed;
}

export function classProgress(book, id) {
  const lessons = lessonIds(id).length;
  const heard = heardOf(book, id);
  const t = testOf(book, id);
  const test = t ? { passed: t.passed ?? null, best: t.best ?? 0, of: t.of ?? T().questions, tries: t.tries ?? 0 } : null;
  const heardAll = lessons > 0 && heard === lessons;
  const finished = heardAll && !!test?.passed;
  let word;
  if (!lessons) word = 'lessons still being written';
  else if (finished) word = 'finished ✓';
  else if (test?.passed) word = `${heard} of ${lessons} · test passed`;
  else if (!test?.tries) word = `${heard} of ${lessons} · test not yet taken`;
  else word = `${heard} of ${lessons} · test not passed yet (best ${test.best} of ${test.of})`;
  return { lessons, heard, test, heardAll, finished, word };
}

export function drawTest(pool, { questions = T().questions, rng = Math.random } = {}) {
  const list = Array.isArray(pool) ? pool : [];
  const order = list.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const of = Math.min(questions, list.length);
  const items = order.slice(0, of).map((from) => {
    const q = list[from];
    const places = q.replies.map((_, i) => i);
    for (let i = places.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [places[i], places[j]] = [places[j], places[i]];
    }
    return { ask: q.ask, replies: places.map((k) => q.replies[k]), right: places.indexOf(q.right), why: q.why ?? '', from };
  });
  return { items, of, pass: passMarkFor(of) };
}
