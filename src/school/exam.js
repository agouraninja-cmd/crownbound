import { sfx } from '../ui/audio.js';
import { drawTest, passMarkFor } from './progress.js';
import { recordTest } from '../state/state.js';
import { LEFT } from '../ui/talk.js';

// A class's final test (RUNTIME §2.5), taken in the speech box at a desk of
// the class's own room. classroom.js offers it once every lesson has been
// heard, seats him (he stays seated: no walking, the eye on his desk, no
// notebook, no question box, no board card), and hands it here:
//
//   runTest(ctx, cls, pool) → Promise<{ right, of, passed, first } | null>   null: he chose not to begin
//     ctx = { say, setTest(on), scholar, seats }   (classroom.js)
//     pool: examOf(cls.id) — its EXAM, or for a class written before tests, its lessons' checks
//
// Questions one at a time, drawn afresh each try (CONFIG.school.test.questions
// of them, or the whole pool when it holds fewer), the replies shuffled; no
// second try on a question, the right answer and its `why` told after each.
// Esc walks out of it: a try, never a pass (recordTest { left: true }) — once
// every question is answered, though, it is recorded as it stands. It
// pays nothing — the sacred rule: a test passed is not a deed.

export async function runTest(ctx, cls, pool) {
  const { say } = ctx;
  const test = drawTest(pool);
  if (!test.of) {
    await say(`${cls.code} has no final test yet. Its lessons are what count for now.`);
    return null;
  }
  const r = await say(`The final test for ${cls.code}: ${test.of} questions, and ${test.pass} right to pass. No notes and no questions until it’s over. Ready?`, {
    replies: ['Begin the test', 'Not yet'],
  });
  if (r !== 0) return null;

  ctx.setTest(true);
  // she walks the front of the room in her mind, at least: a slow turn from one side of the class to the other
  const seats = ctx.seats ?? [];
  let k = 0;
  const pacing = seats.length
    ? setInterval(() => {
        const s = seats[k++ % seats.length];
        ctx.scholar?.turnTo?.(s.x, s.z);
      }, 3800)
    : 0;
  let right = 0;
  let asked = 0;
  let recorded = null; // recordTest's answer, once every question has been answered
  try {
    await say('Eyes on your own paper. Begin.');
    for (const [i, q] of test.items.entries()) {
      // (no reply stands chosen till he picks one: an E or Enter pressed on through the last answer's words must not answer this one)
      const pickd = await say(q.ask, { replies: q.replies, aside: `Question ${i + 1} of ${test.of}`, deliberate: true });
      asked++;
      if (pickd === q.right) right++;
      // every question answered: the test is taken, whatever he does next (an Esc on the last answer's
      // `why` is not a test walked out of — it is recorded as it stands, once)
      if (asked === test.of) recorded = recordTest(cls.id, { right, of: test.of });
      if (pickd === q.right) {
        sfx.questDone();
        await say(`Right. ${q.why}`.trim(), { aside: `${right} right so far` });
      } else {
        await say(`No — it’s “${q.replies[q.right]}”. ${q.why}`.trim(), { aside: `${right} right so far` });
      }
    }
  } catch (err) {
    if (err === LEFT && !recorded) recordTest(cls.id, { right, of: test.of, left: true });
    throw err;
  } finally {
    clearInterval(pacing);
    ctx.scholar?.turnBack?.();
    ctx.setTest(false);
  }
  const res = recorded ?? recordTest(cls.id, { right, of: test.of });
  if (res.passed) {
    sfx.levelUp();
    await say(`${right} of ${test.of} — passed.${res.first ? ' Well done. That one is yours for good.' : ' You still have it.'}`);
  } else {
    await say(`${right} of ${test.of} — not a pass yet. You need ${passMarkFor(test.of)}. Read the recap and try again when you are ready — there is no limit on tries.`);
  }
  return { right, of: test.of, passed: res.passed, first: res.first };
}
