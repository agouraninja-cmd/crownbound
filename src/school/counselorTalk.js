import { runTalk } from '../ui/talk.js';
import { MAJORS, PICKING, GEN_ED, UNIVERSITY, COUNSELOR, majorById, classById } from './catalogue.js';
import { school, enroll, heroName, metProfessor, meetProfessor } from '../state/state.js';

// The counselor at the gate of Highstrand University: the first person he
// meets on the summit. The first time, she congratulates him on making the
// journey, then asks the owner's question (2026-12-02): does he already have a
// major in mind, would he like help picking one, or would he rather enroll in
// general education? Each way ends with where to go: the Hall of Computer
// Science, east across the Great Lawn — the one hall open so far. After that,
// a visit is a word of welcome, directions, or a change of major.
//
//   counsel({ onVoice }) → Promise<'hall' | null>   'hall': show him the way to the hall
//
// Her name is Maren. She speaks plainly, warmly, and briefly.

export { COUNSELOR };

export function counsel({ onVoice } = {}) {
  let point = null;
  return runTalk(
    async (t) => {
      const say = (text, opts) => t.say(COUNSELOR.short, text, opts);
      const you = heroName();
      if (meetProfessor('counselor')) {
        await say(`Welcome to ${UNIVERSITY.name}${you ? `, ${you}` : ''}! You made it all the way up the Grimfells.`);
        await say('Congratulations on starting this. Most people only talk about learning something new. You came.');
        await say('I’m Maren, the counselor here. Part of my job is making sure nobody gets lost — on the campus or in their studies.');
        await choose(say);
        await say('Sit at any desk in a classroom and your professor will begin. Ask questions any time — just hold V and speak.');
        await say('Write things down, too. Your notebook goes with you — even out of here, into the real world.');
        point = 'hall';
        return;
      }
      const book = school();
      const major = book?.major ? majorById(book.major) : null;
      const r = await say(`${you ? `${you}! ` : ''}Good to see you again. How are the studies going?`, {
        replies: ['Where do I go for class?', major ? `I’d like to change my major (now ${major.name})` : 'I’d like to choose a major', 'Just saying hello'],
      });
      if (r === 0) {
        await say('The Hall of Computer Science — east across the Great Lawn, the hall with the copper dome. Basic classes downstairs, the rest upstairs.');
        await say('The course catalogue is on the back wall of its entrance hall, under the gallery.');
        point = 'hall';
      } else if (r === 1) {
        await choose(say, true);
        point = 'hall';
      } else {
        await say(pickOne(['Keep going — a little every day beats a lot once in a while.', 'Proud of you for coming back. That’s the hard part.', 'Don’t forget your notebook. Future you will thank you.']));
      }
    },
    { onVoice }
  ).then(() => point);
}

const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

// the owner's three ways in
async function choose(say, changing = false) {
  const r = await say(changing ? 'Of course. Do you know what you’d like, or shall we work it out together?' : 'So tell me — do you already have a major in mind, would you like help picking one, or would you like to start with general education?', {
    replies: ['I already have a major in mind', 'Help me pick one', 'Enroll me in general education'],
  });
  if (r === 0) return pickMajor(say);
  if (r === 1) return helpPick(say);
  return genEd(say);
}

async function pickMajor(say) {
  const r = await say('Which one?', { replies: MAJORS.map((m) => `${m.name}${m.open ? '' : ' (hall being built)'}`) });
  await settle(say, MAJORS[r]);
}

// a major chosen: enrolled, and told where it is taught
async function settle(say, m) {
  enroll({ major: m.id });
  if (m.open) {
    await say(`${m.name} — wonderful. ${m.about}`);
    await say('Its hall is open: east across the Great Lawn, the one with the copper dome. The library is behind the waterfall.');
    await say(`Start with ${classById('cs101').code}, ${classById('cs101').title}, in the Lantern Room downstairs. Professor Wren will look after you.`);
  } else {
    await say(`${m.name} — a fine choice. ${m.about}`);
    await say(`${cap(m.hall)} is still being built — you’ll see its scaffolding on the way in.`);
    await say(`Until it opens, take classes in the Hall of Computer Science. ${classById('cs101').code} counts toward general education for every major — and programming helps in every field.`);
  }
}

async function helpPick(say) {
  await say('Happily. A few quick questions — there are no wrong answers.');
  const score = Object.fromEntries(MAJORS.map((m) => [m.id, 0]));
  for (const q of PICKING) {
    const r = await say(q.ask, { replies: q.replies.map((x) => x.say) });
    for (const mark of q.replies[r].marks) for (const m of MAJORS) if (m.likes.includes(mark)) score[m.id] += 1;
  }
  const ranked = [...MAJORS].sort((a, b) => score[b.id] - score[a.id] || (b.open ? 1 : 0) - (a.open ? 1 : 0));
  const [a, b] = ranked;
  await say(`From what you’ve told me, I’d look first at ${a.name}: ${lower(a.about)}`);
  await say(`${b.name} could suit you too: ${lower(b.about)}`);
  const r = await say('What do you think?', { replies: [`${a.name} sounds right`, `${b.name} sounds right`, 'I’ll think about it — general education for now'] });
  if (r === 2) return genEd(say);
  await settle(say, r === 0 ? a : b);
}

async function genEd(say) {
  enroll({ major: null, track: 'gened' });
  await say(`General education it is. ${GEN_ED.about}`);
  const [c1, c2] = GEN_ED.start.map(classById);
  await say(`Start with ${c1.code}, ${c1.title}, and ${c2.code}, ${c2.title} — both in the Lantern Room, downstairs in the Hall of Computer Science.`);
  await say('Whenever a subject catches you, come and tell me. Choosing a major later is perfectly normal.');
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

