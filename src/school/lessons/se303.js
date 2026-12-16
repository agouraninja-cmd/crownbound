// SE 303 — Capstone: Build It as a Team. Professor Bram Okafor, the Tower Room.
// The Software Engineering capstone. CS 303 was one maker shipping one thing;
// this one is a TEAM's process and the paper trail it leaves: a one-page spec,
// a backlog cut into vertical slices, slices built on branches with tests,
// reviews and CI, a release with a version, notes, a flag and a rollback plan,
// and an honest look back — the numbers, a retro, version two, a README.
// Draws on SE 201 (design), SE 202 (tests, review), SE 203 (stories,
// acceptance criteria), SE 301 (branches, pull requests, sprints, retros) and
// SE 302 (CI, config, rollback). The five homeworks are ONE small product:
// his own idea, or the default, a rental-listings page for a small landlord.
// He builds it with a teammate if he can find one, or plays every role.
// The shape of a lesson is written at the top of ./index.js.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// A prompt's paragraphs.
const para = (...rows) => rows.join('\n\n');

export const SE303 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'se303-1',
    title: 'The One-Page Spec',
    minutes: 15,
    goals: [
      'Explain why a team writes a spec before anyone writes code',
      'Write a one-page spec: problem, users, goals, non-goals and success',
      'Turn a fuzzy goal into a number you can check after launch',
    ],
    steps: [
      {
        say: 'Welcome to the second capstone. In CS 303 a maker shipped something alone. This time you build it the way a software team does.',
        board: {
          title: 'SE 303 · Capstone — 1: The One-Page Spec',
          lines: [
            'This term: one product, built the way a team builds',
            'Every step leaves a paper trail',
            'Today: the spec. What, for whom, and why',
            'One page. Everyone reads it. Everyone agrees.',
          ],
        },
      },
      { say: "Why does that matter? Because nearly every job, and every company you'll start, is a team. Teams rarely fail on code. They fail on misunderstandings." },
      { say: 'Two people hear “a listings page”. One builds a map. The other builds a spreadsheet. Both worked hard. Neither built the right thing.' },
      { say: 'The cure is boring, and it works. Write it down first. One page that everyone reads and agrees to, before anyone writes code.' },
      { say: 'And this term you leave a paper trail: a spec, a backlog, pull requests, release notes, a retro. Employers and co-founders love that trail.' },
      { say: 'No teammate yet? Find one if you can: a classmate, a friend who codes. If not, you play every role. The process still works, and still shows.' },
      {
        say: 'A spec has five parts, and it fits on one page.',
        board: {
          title: 'The One-Page Spec',
          lines: [
            'Problem: what hurts, for whom, today',
            'Users: who exactly, and what they do now',
            'Goals: what version one must do (3 to 5)',
            'Non-goals: what it will NOT do, on purpose',
            'Success: a number you can check after launch',
          ],
        },
      },
      { say: 'Problem first, from the user’s side. Not “we need an app”. What hurts, for whom, and how often.' },
      { say: '“Everyone” is not a user. “Students looking for a one-bedroom near campus, on their phones” is. You can picture them. You can find them.' },
      { say: 'Goals: what version one must do, in plain words. Three to five. If you have twelve, you are writing version three.' },
      { say: 'Non-goals are the secret weapon. What you will NOT build, on purpose. No logins. No payments. No map. Not in this version.' },
      { say: 'Why write down what you won’t do? Because every week someone will ask for it. The non-goals let you say “not this version” without a fight.' },
      {
        check: {
          ask: 'Which is the best non-goal for the first version of a rental-listings site?',
          replies: [
            'Be fast',
            'No online payments: tenants keep paying the landlord as they do now',
            'Make users happy',
            'Use good code',
          ],
          right: 1,
          why: 'It names a real, tempting feature and says plainly that it is out, and why. The others are not non-goals at all: nobody would argue for a slow site or unhappy users.',
        },
      },
      { pause: PAUSE },
      {
        say: 'The last part is where most specs go soft. How will you know it worked?',
        board: {
          title: 'Success You Can Measure',
          lines: [
            'Fuzzy: “people like it”',
            'Measured: “20 inquiries sent in the first 30 days”',
            'Fuzzy: “it’s fast”',
            'Measured: “the list loads in under 2 seconds on a phone”',
            'Pick the number BEFORE launch, not after',
          ],
        },
      },
      { say: 'Not “people like it”. A number, and a time. Twenty inquiries in the first thirty days.' },
      { say: 'Why decide before launch? Because after launch you will be tempted to pick whatever number looks good. That is fooling yourself.' },
      { say: 'Count what users DO, not what they say. Inquiries sent. Bookings made. Orders placed. Things that cost them a little effort.' },
      {
        check: {
          ask: 'Which success measure is best for a small shop’s new online order form?',
          replies: [
            'The form looks modern',
            '30 orders placed through the form in its first month',
            'Customers say they like it',
            'The code is clean',
          ],
          right: 1,
          why: 'It counts something customers actually do, with a number and a time, so after a month you will know plainly whether it worked. The others can always be argued either way.',
        },
      },
      { say: "Let's have the slate check a spec for us. A team's spec template often has exactly this kind of checklist." },
      {
        code: {
          title: 'Is the Spec Ready?',
          kind: 'js',
          prompt: para(
            'A spec is an object like the one in the starter. Write `specProblems(spec)`: it returns a list of what is wrong, in this order, or `[]` when the spec is ready to share.',
            "• `'problem is missing'`: no `problem`, or only spaces\n\n• `'users is missing'`: no `users`, or only spaces\n\n• `'no goals'`: `goals` missing or empty\n\n• `'too many goals: cut to 5'`: more than 5 goals\n\n• `'no non-goals'`: `nonGoals` missing or empty\n\n• `'success needs a number'`: `success` missing, or with no digit in it",
          ),
          starter: `const spec = {
  problem: 'Renters call the office all day to ask which units are free.',
  users: 'Students looking near campus, on their phones; the office manager.',
  goals: ['Show the free units', 'Filter by price', 'Send an inquiry'],
  nonGoals: ['No logins', 'No online payments'],
  success: '20 inquiries through the page in the first 30 days',
};

function specProblems(spec) {
  const problems = [];
  // check each part, in order, and push what is wrong
  return problems;
}

console.log(specProblems(spec)); // [] when it is ready
`,
          tests: [
            { name: 'a ready spec has no problems', run: 'specProblems(spec)', expect: [] },
            { name: 'a missing problem', run: 'specProblems({ ...spec, problem: undefined })', expect: ['problem is missing'] },
            { name: 'blank users', run: "specProblems({ ...spec, users: '   ' })", expect: ['users is missing'] },
            { name: 'too many goals', run: "specProblems({ ...spec, goals: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] })", expect: ['too many goals: cut to 5'] },
            { name: 'no non-goals', run: 'specProblems({ ...spec, nonGoals: [] })', expect: ['no non-goals'] },
            { name: 'a fuzzy success measure', run: "specProblems({ ...spec, success: 'people like it' })", expect: ['success needs a number'] },
            {
              name: 'an empty spec, every problem in order',
              run: 'specProblems({})',
              expect: ['problem is missing', 'users is missing', 'no goals', 'no non-goals', 'success needs a number'],
            },
          ],
          hints: [
            "A helper saves typing: `const blank = (text) => typeof text !== 'string' || !text.trim();` Then `if (blank(spec.problem)) problems.push('problem is missing');`",
            "For a list: `const goals = spec.goals ?? [];` then `if (goals.length === 0) …` and `if (goals.length > 5) …`. The same for `nonGoals`.",
            "Success: `if (blank(spec.success) || !/\\d/.test(spec.success)) problems.push('success needs a number');` — `/\\d/` looks for any digit.",
          ],
          solution: `const spec = {
  problem: 'Renters call the office all day to ask which units are free.',
  users: 'Students looking near campus, on their phones; the office manager.',
  goals: ['Show the free units', 'Filter by price', 'Send an inquiry'],
  nonGoals: ['No logins', 'No online payments'],
  success: '20 inquiries through the page in the first 30 days',
};

const blank = (text) => typeof text !== 'string' || !text.trim();

function specProblems(spec) {
  const problems = [];
  if (blank(spec.problem)) problems.push('problem is missing');
  if (blank(spec.users)) problems.push('users is missing');
  const goals = spec.goals ?? [];
  if (goals.length === 0) problems.push('no goals');
  if (goals.length > 5) problems.push('too many goals: cut to 5');
  const nonGoals = spec.nonGoals ?? [];
  if (nonGoals.length === 0) problems.push('no non-goals');
  if (blank(spec.success) || !/\\d/.test(spec.success)) problems.push('success needs a number');
  return problems;
}

console.log(specProblems(spec)); // [] when it is ready
`,
          after: 'A checklist your whole team can run. Now write the real thing, for your own product.',
        },
      },
      {
        code: {
          title: 'Write the One-Page Spec',
          kind: 'write',
          prompt: para(
            'Rewrite this fuzzy spec as a real one, for your own product or for the default: a rental-listings page for a small landlord near a campus. Five parts, each on its own line or under its own heading: Problem, Users, Goals, Non-goals, Success.',
            'Success must have a number in it. No “everything”, no “everyone”: be specific.',
          ),
          starter: 'Problem: People need a better way to find rentals.\n\nGoals: An app that does everything renters want.\n\nSuccess: Everyone likes it.',
          tests: [
            { name: 'a Problem part', uses: '^\\W*problem\\b', flags: 'im' },
            { name: 'a Users part', uses: '^\\W*users?\\b', flags: 'im' },
            { name: 'a Goals part', uses: '^\\W*goals?\\b', flags: 'im' },
            { name: 'a Non-goals part', uses: '^\\W*non-?goals?\\b', flags: 'im' },
            { name: 'a Success part with a number in it', uses: '^\\W*success\\b[^\\n]*(\\n[^\\n]*)?\\d', flags: 'im' },
            { name: 'no “everything” or “everyone”: be specific', lacks: '\\b(everything|everyone|everybody)\\b', flags: 'i' },
            { name: 'between 80 and 300 words', words: [80, 300] },
          ],
          hints: [
            'Problem: who hurts, and how? “Renters call the office all day to ask what is free, and the office loses track of who asked about what.”',
            'Users: two real kinds of people, not everyone. Goals: three short lines. Non-goals: two or three tempting features you will not build yet.',
            'Success: count something users do. “20 inquiries sent through the page in the first 30 days.”',
          ],
          solution: para(
            'Problem: Renters near campus find our six apartments through a sign and a phone number. They call at all hours to ask which units are free, and the office loses track of who asked about what.',
            'Users: Students looking for a one- or two-bedroom near campus, mostly on their phones. The office manager, who answers their calls today.',
            'Goals:\n- Show every free unit with its rent, bedrooms, photo and move-in date.\n- Let a renter filter by price and bedrooms.\n- Let a renter send an inquiry about a unit, which reaches the office by email.',
            'Non-goals:\n- No logins or accounts in version one.\n- No online payments or leases; those stay as they are.\n- No map.',
            'Success: 20 inquiries sent through the page in its first 30 days, and half as many calls asking what is free.',
          ),
          review: 'A strong spec names a specific problem from the user’s side, two real kinds of users, three to five plain goals, two or three tempting non-goals said outright, and a success measure that counts something users do, with a number and a time. It never says everyone or everything.',
          after: 'That page will settle a dozen arguments before they start. Next, your teammate and a real user read it.',
        },
      },
      {
        explain: {
          ask: 'Explain to a teammate why the spec has a non-goals section, when it seems to be about things we are not doing.',
          look: ['non-goals', 'scope', 'later', 'agree', 'focus'],
          model: 'The non-goals say out loud which tempting features are not in this version, so everyone agrees on the scope before we start. When someone asks for a login or payments halfway through, we point at the page and say “later”, instead of arguing or quietly growing the project until it never ships.',
        },
      },
      { say: 'The spec is the contract between you and your team, the way an API contract is between two programs. Next time we turn it into a backlog.' },
    ],
    recap: [
      'Teams fail on misunderstandings more than on code. Write it down first.',
      'A one-page spec: the problem, the users, the goals, the non-goals, and how success is measured.',
      'Non-goals say what this version will not do, on purpose, so the scope stays small.',
      'Success is a number about what users do, picked before launch.',
      'The whole team reads and agrees to the spec before any code is written.',
    ],
    words: [
      { term: 'spec', means: 'Short for specification: a written description of what will be built, for whom, and why.' },
      { term: 'non-goal', means: 'Something the team decides, on purpose, not to build in this version.' },
      { term: 'scope', means: 'Everything a version of the product will include. Keeping it small is how things ship.' },
      { term: 'success measure', means: 'A number, chosen before launch, that says whether the product did its job.' },
      { term: 'stakeholder', means: 'Anyone with a say in, or a stake in, the product: users, the team, the owner.' },
      { term: 'paper trail', means: 'The written record of how a product was built: spec, backlog, pull requests, notes, retros.' },
    ],
    homework: {
      deed: 'Write my capstone’s one-page spec and get one person to agree to it',
      how: '1. Pick the product: your own idea, or the default, a rental-listings page for a small landlord (free units, a filter, an inquiry form).\n2. Find a teammate if you can: a classmate, a friend who codes, a future co-founder. No one yet? You will play every role, and that is fine.\n3. Make a new GitHub repo for it. Add SPEC.md with the five parts. One page.\n4. Show it to a real user (a renter, a landlord, a shop owner) and to your teammate. Ask: “What is missing? What would you cut?”\n5. Update it, and commit with the message “Spec agreed”. That commit is the first line of your paper trail.',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'se303-2',
    title: 'The Backlog and the First Slice',
    minutes: 14,
    goals: [
      'Turn the spec’s goals into a backlog of small user stories with acceptance criteria',
      'Cut the work into vertical slices that each deliver something usable',
      'Order the backlog by value for the effort, and pick the first slice',
    ],
    steps: [
      {
        say: 'Last time, the spec. Today we turn it into work: a list of stories, in order, that the whole team can see. The backlog.',
        board: {
          title: '2: The Backlog and the First Slice',
          lines: [
            'Backlog: every piece of work, as stories, in order',
            'Each story has acceptance criteria: how we know it’s done',
            'Vertical slices: thin, but through every layer',
            'Must-haves first, then value for the effort',
          ],
        },
      },
      { say: 'You met user stories in SE 203 and planning in SE 301. Today we use them on your own product, with one new idea: the vertical slice.' },
      {
        say: 'Each goal in the spec becomes one story or a few.',
        board: {
          title: 'From a Goal to Stories',
          lines: ['Each story small enough for a day or two'],
          code: `Goal: renters can send an inquiry

As a renter, I want an Ask button on
each unit, so that I can ask about it.

As the manager, I want inquiries in my
email, so that I can answer them fast.`,
        },
      },
      { say: 'Give every story acceptance criteria: how you will know it is done. Given a unit, when I press Ask, then a form opens with the unit filled in.' },
      { say: 'Given, when, then. It reads like plain English, and it turns straight into a test. Next lesson, it will.' },
      { say: 'The backlog lives where the whole team can see it. A GitHub board works well: To do, In progress, In review, Done.' },
      {
        say: 'Now the big idea. There are two ways to cut up the work, and one of them is a trap.',
        board: {
          title: 'Layer by Layer, or Slice by Slice',
          code: `Layer by layer:
  week 1  the whole database
  week 2  the whole server
  week 3  the whole page  ← first demo
Slice by slice (page + API + data):
  slice 1  see the free units ← demo, day 3
  slice 2  filter by price
  slice 3  send an inquiry`,
        },
      },
      { say: 'The trap: build the whole database, then the whole server, then the whole page. One layer at a time. It feels organized.' },
      { say: 'Three weeks in, nothing works. Nobody can try it. And the first time the layers meet, they don’t quite fit.' },
      { say: 'A vertical slice cuts through every layer at once, but thinly. A page, a route and a table: just enough for one story to really work.' },
      { say: 'Why slice? After slice one, a real person can use it, and you learn something true. Every slice after is a working product, just bigger.' },
      {
        check: {
          ask: 'Which of these is a vertical slice for a small shop’s order site?',
          replies: [
            'Design every database table',
            'A customer can order one item, and it shows on the owner’s order list',
            'Style all the buttons',
            'Write the whole API',
          ],
          right: 1,
          why: 'It goes through the page, the server and the data, and when it is done a real customer can place a real order. The others are one layer each, and nobody can use them alone.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last, the order. A backlog is a list in order, and the order is a decision.',
        board: {
          title: 'Ordering the Backlog',
          lines: [
            'Must-haves first: the stories the spec’s goals need',
            'Then value for the effort: big gain, small cost',
            'Risky first: what might not work at all? Learn it early',
            'A story waits for the stories it needs',
          ],
        },
      },
      { say: 'Must-haves first: the stories your goals need. That is your MVP. Everything else waits, however fun.' },
      { say: 'Among the must-haves, the best value for the effort first. And one twist: try the riskiest thing early. Can we even send email from our host?' },
      { say: 'Why risky first? A nasty surprise in week one costs a day. The same surprise the night before launch costs the launch.' },
      {
        code: {
          title: 'Pick the Next Slice',
          kind: 'js',
          prompt: para(
            'Each story is `{ id, title, must, value, effort, needs, done }`. `needs` lists the ids of stories that must be done first. Write `nextSlice(backlog)`: it returns the id of the story to build next.',
            '1. Only stories that are ready count: not done, and every id in `needs` is done.\n\n2. Must-haves before anything else.\n\n3. Then the best value for the effort: the highest `value / effort`.\n\n4. A tie keeps the backlog’s order. Nothing ready? Return `null`.',
            '`finish(list, ...ids)` is a helper for trying it out: a copy of the list with those stories marked done.',
          ),
          starter: `const backlog = [
  { id: 'S1', title: 'See the free units', must: true, value: 8, effort: 2, needs: [], done: true },
  { id: 'S2', title: 'Dark mode', must: false, value: 3, effort: 1, needs: [], done: false },
  { id: 'S3', title: 'Send an inquiry', must: true, value: 9, effort: 3, needs: ['S1'], done: false },
  { id: 'S4', title: 'Filter by price', must: true, value: 6, effort: 1, needs: ['S1'], done: false },
  { id: 'S5', title: 'Inquiries reach the manager', must: true, value: 9, effort: 2, needs: ['S3'], done: false },
];

// a copy of the list with those stories marked done
const finish = (list, ...ids) => list.map((s) => (ids.includes(s.id) ? { ...s, done: true } : s));

function nextSlice(backlog) {
  // 1. ready: not done, and every id in needs is done
  // 2. must-haves first; then value / effort, highest first
  // 3. a tie keeps the order; nothing ready: null
  const open = backlog.filter((s) => !s.done);
  return open.length ? open[0].id : null;
}

console.log(nextSlice(backlog));
`,
          tests: [
            { name: 'the next slice is S4: a must-have, best value for the effort', run: 'nextSlice(backlog)', expect: 'S4' },
            { name: 'then S3, while S5 waits for it', run: "nextSlice(finish(backlog, 'S4'))", expect: 'S3' },
            { name: 'then S5, once S3 is done', run: "nextSlice(finish(backlog, 'S4', 'S3'))", expect: 'S5' },
            { name: 'the nice-to-have waits for every must-have', run: "nextSlice(finish(backlog, 'S4', 'S3', 'S5'))", expect: 'S2' },
            {
              name: 'a tie keeps the backlog’s order',
              run: "nextSlice([{ id: 'A', must: true, value: 4, effort: 2, needs: [], done: false }, { id: 'B', must: true, value: 2, effort: 1, needs: [], done: false }])",
              expect: 'A',
            },
            { name: 'all done: null', run: "nextSlice(finish(backlog, 'S2', 'S3', 'S4', 'S5'))", expect: null },
            {
              name: 'blocked stories are not ready',
              run: "nextSlice([{ id: 'A', must: true, value: 5, effort: 1, needs: ['B'], done: false }, { id: 'B', must: true, value: 5, effort: 1, needs: ['A'], done: false }])",
              expect: null,
            },
          ],
          hints: [
            "A story is done when `backlog.some((s) => s.id === id && s.done)`. Ready: `const ready = backlog.filter((s) => !s.done && s.needs.every(isDone));`",
            'Nothing ready? `if (ready.length === 0) return null;` Then sort `ready` with a comparator.',
            'In the comparator: `if (a.must !== b.must) return a.must ? -1 : 1;` then `return b.value / b.effort - a.value / a.effort;`. Sort keeps ties in order. Return `ready[0].id`.',
          ],
          solution: `const backlog = [
  { id: 'S1', title: 'See the free units', must: true, value: 8, effort: 2, needs: [], done: true },
  { id: 'S2', title: 'Dark mode', must: false, value: 3, effort: 1, needs: [], done: false },
  { id: 'S3', title: 'Send an inquiry', must: true, value: 9, effort: 3, needs: ['S1'], done: false },
  { id: 'S4', title: 'Filter by price', must: true, value: 6, effort: 1, needs: ['S1'], done: false },
  { id: 'S5', title: 'Inquiries reach the manager', must: true, value: 9, effort: 2, needs: ['S3'], done: false },
];

// a copy of the list with those stories marked done
const finish = (list, ...ids) => list.map((s) => (ids.includes(s.id) ? { ...s, done: true } : s));

function nextSlice(backlog) {
  const isDone = (id) => backlog.some((s) => s.id === id && s.done);
  const ready = backlog.filter((s) => !s.done && s.needs.every(isDone));
  if (ready.length === 0) return null;
  ready.sort((a, b) => {
    if (a.must !== b.must) return a.must ? -1 : 1;
    return b.value / b.effort - a.value / a.effort;
  });
  return ready[0].id;
}

console.log(nextSlice(backlog));
`,
          after: 'Dark mode came last, even though it was cheap. Must-haves first. That one rule keeps a team shipping the MVP instead of polishing it.',
        },
      },
      {
        note: {
          prompt: 'Write your first three backlog stories, each as a vertical slice, with one acceptance criterion each (given, when, then).',
          example: '1. See the free units. Given three free units, when I open the page, then I see all three with rent and bedrooms. 2. Filter by price. Given a max of 1500, when I filter, then only units at 1500 or less show. 3. Send an inquiry…',
        },
      },
      {
        explain: {
          ask: 'Explain why a team builds in vertical slices instead of one whole layer at a time.',
          look: ['slice', 'every layer', 'working', 'feedback', 'early'],
          model: 'A vertical slice goes through the page, the server and the data, so after the first one a real person can use the product and tell us something true. Building layer by layer means weeks with nothing working, and the layers may not fit when they finally meet. Slices give a working product early and keep it working.',
        },
      },
      { say: 'Next time we build the first slice. Every change on a branch, with a test, a review and CI. The way a team ships.' },
    ],
    recap: [
      'The backlog is every piece of work as small stories, in order, where the whole team can see it.',
      'Each story has acceptance criteria (given, when, then) that say when it is done.',
      'A vertical slice goes through every layer, thinly, so one story really works end to end.',
      'Layer by layer shows nothing for weeks; slices give a working product after the first one.',
      'Order: must-haves first, then value for the effort, with the riskiest work early.',
    ],
    words: [
      { term: 'backlog', means: 'The ordered list of all the work a team plans to do, written as stories.' },
      { term: 'acceptance criteria', means: 'The conditions that say a story is done, often written as given, when, then.' },
      { term: 'vertical slice', means: 'A thin piece of work that goes through every layer, so one story works end to end.' },
      { term: 'MVP', means: 'Minimum viable product: the fewest stories that still make the product genuinely useful.' },
      { term: 'dependency', means: 'A story that has to be done before another one can start.' },
      { term: 'project board', means: 'A board of columns (To do, In progress, In review, Done) that shows where every story stands.' },
    ],
    homework: {
      deed: 'Put my capstone’s backlog on a GitHub board and pick the first slice',
      how: '1. In your capstone’s repo, open the Issues tab. Write one issue for each story from your spec’s goals: “As a…, I want…, so that…”, plus one acceptance criterion: given…, when…, then….\n2. Label each one must or later.\n3. Create a project board (the Projects tab) with the columns To do, In progress, In review and Done, and add your issues.\n4. Order the To do column: must-haves first, then value for the effort, the riskiest early.\n5. Check the top story is a vertical slice: does it touch the page, the server and the data, and can a person use it when it is done? If not, cut it again.\n6. With a teammate, agree the order together and decide who takes the first slice.',
      link: 'https://docs.github.com/en/issues',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'se303-3',
    title: 'Building in Tested, Reviewed Slices',
    minutes: 15,
    goals: [
      'Agree a definition of done that every story must meet',
      'Take a slice from a branch to a merged pull request, with tests, CI and a review',
      'Write a pull request that is small and easy to review',
    ],
    steps: [
      {
        say: 'Today you build your first slice. And you build it the way every good team does: on a branch, with tests, reviewed, through CI.',
        board: {
          title: '3: Tested, Reviewed Slices',
          lines: [
            'Definition of done: the team’s shared checklist',
            'One slice = one branch = one small pull request',
            'Tests come with the code, not after it',
            'CI green + someone else’s approval → merge',
          ],
        },
      },
      { say: '“It works on my laptop” is not an answer to “is it done?” So first, a question that ends a lot of arguments: when is a story done?' },
      {
        say: 'A team writes its answer down once, and uses it every time. The definition of done.',
        board: {
          title: 'Definition of Done',
          lines: [
            'Its acceptance criteria pass',
            'Tests cover it, including an unhappy path',
            'CI is green',
            'Someone else reviewed and approved it',
            'Merged, and running on staging',
          ],
        },
      },
      { say: 'Every story meets every line. No exceptions, not even for small ones. Small ones are where the surprises hide.' },
      { say: 'Why a list? Because “done” in your head and “done” in your teammate’s head are different. The list makes them the same.' },
      {
        check: {
          ask: 'Your slice works and its tests pass, but nobody has reviewed it yet. Is it done?',
          replies: [
            'Yes: it works',
            'No: it is done only when every line of the definition of done is',
            'Yes, if you are confident',
          ],
          right: 1,
          why: 'Done means the whole checklist, every time. A review catches what tests miss, and skipping it once makes skipping it normal.',
        },
      },
      {
        say: 'Here is the whole flow of one slice, from SE 301 and SE 302 put together.',
        board: {
          title: 'The Flow of a Slice',
          code: `git switch -c inquiry-form
# a failing test first, then the code
npm test
git commit -m "Add inquiry form"
git push -u origin inquiry-form
# open a pull request: "Closes #12"
# CI runs → a teammate reviews → merge`,
        },
      },
      { say: 'One slice, one branch. Write the test first if you can, straight from the acceptance criteria. Then the code that makes it pass.' },
      { say: 'Push, and open a pull request. Write “Closes #12” in it, and when it merges, GitHub closes issue 12 for you. The trail joins up.' },
      { say: 'Story, code, tests, review, all linked. A year from now, anyone can see why every line exists. That is what a paper trail is for.' },
      { say: 'Keep it small. A fifty-line pull request gets a careful review. A two-thousand-line one gets “looks good to me”, and nobody really read it.' },
      { pause: PAUSE },
      { say: "Many teams let a robot check the rules before a merge. Let's write that robot's brain." },
      {
        code: {
          title: 'Ready to Merge?',
          kind: 'js',
          prompt: para(
            'A pull request looks like the one in the starter. Write `readyToMerge(pr)`: it returns the reasons it cannot merge yet, in this order, or `[]` when it is ready.',
            "• `'CI is not green'`: `ci` is anything but `'green'`\n\n• `'needs an approval from someone else'`: no review with `approved: true` by someone other than the `author`\n\n• `'no tests added'`: `testsAdded` is 0\n\n• `'no linked issue'`: `issue` is missing\n\n• `'too big: split it'`: more than 400 `lines` changed",
          ),
          starter: `const pr = {
  title: 'Add inquiry form',
  author: 'sam',
  issue: 12,
  lines: 180,
  testsAdded: 3,
  ci: 'green',
  reviews: [{ by: 'priya', approved: true }],
};

function readyToMerge(pr) {
  const reasons = [];
  if (pr.ci !== 'green') reasons.push('CI is not green');
  // the other four checks, in order
  return reasons;
}

console.log(readyToMerge(pr)); // [] when it is ready
`,
          tests: [
            { name: 'a ready pull request', run: 'readyToMerge(pr)', expect: [] },
            { name: 'CI still running', run: "readyToMerge({ ...pr, ci: 'running' })", expect: ['CI is not green'] },
            {
              name: 'approving your own does not count',
              run: "readyToMerge({ ...pr, reviews: [{ by: 'sam', approved: true }] })",
              expect: ['needs an approval from someone else'],
            },
            {
              name: 'a review asking for changes is not an approval',
              run: "readyToMerge({ ...pr, reviews: [{ by: 'priya', approved: false }] })",
              expect: ['needs an approval from someone else'],
            },
            { name: 'big, with no tests', run: 'readyToMerge({ ...pr, lines: 1200, testsAdded: 0 })', expect: ['no tests added', 'too big: split it'] },
            {
              name: 'everything wrong, in order',
              run: "readyToMerge({ ...pr, ci: 'red', reviews: [], testsAdded: 0, issue: null, lines: 900 })",
              expect: ['CI is not green', 'needs an approval from someone else', 'no tests added', 'no linked issue', 'too big: split it'],
            },
          ],
          hints: [
            'Approval: `const approved = pr.reviews.some((r) => r.approved && r.by !== pr.author);` then `if (!approved) reasons.push(…);`',
            "Tests and issue: `if (pr.testsAdded === 0) …` and `if (!pr.issue) …` — `!pr.issue` is true for `null` and for a missing issue.",
            "Size last: `if (pr.lines > 400) reasons.push('too big: split it');` Keep the pushes in the prompt’s order.",
          ],
          solution: `const pr = {
  title: 'Add inquiry form',
  author: 'sam',
  issue: 12,
  lines: 180,
  testsAdded: 3,
  ci: 'green',
  reviews: [{ by: 'priya', approved: true }],
};

function readyToMerge(pr) {
  const reasons = [];
  if (pr.ci !== 'green') reasons.push('CI is not green');
  const approved = pr.reviews.some((r) => r.approved && r.by !== pr.author);
  if (!approved) reasons.push('needs an approval from someone else');
  if (pr.testsAdded === 0) reasons.push('no tests added');
  if (!pr.issue) reasons.push('no linked issue');
  if (pr.lines > 400) reasons.push('too big: split it');
  return reasons;
}

console.log(readyToMerge(pr)); // [] when it is ready
`,
          after: 'A robot that says no for the boring reasons, so the humans can spend their review on the interesting ones.',
        },
      },
      {
        say: 'The pull request’s description is for the reviewer. Two minutes to write. It saves them twenty.',
        board: {
          title: 'A Good Pull Request',
          lines: [
            'Title: what it does. “Add an inquiry form”',
            'The story it closes: “Closes #12”',
            'How to try it: numbered steps a reviewer can follow',
            'What was tested, and a screenshot if it shows on screen',
            'Small: one slice, one idea',
          ],
        },
      },
      { say: 'And reviewing, remember SE 202: kind and useful. Ask questions, suggest, explain why. Review the code, never the person.' },
      { say: 'Working alone? Leave your pull request overnight and review it yourself in the morning, line by line. Fresh eyes are the next best thing.' },
      {
        code: {
          title: 'Write the Pull Request',
          kind: 'write',
          prompt: para(
            'Rewrite this pull request description so a reviewer can do their job. The slice: each unit on the listings page gets an Ask button that opens a short form and sends the renter’s name, email and question. It closes issue #12, and it came with three tests.',
            'Start with a title that says what it does. Then link the issue, say what it does, give numbered steps to try it, and say what was tested.',
          ),
          starter: 'updated stuff\n\nfixed some things, should work now',
          tests: [
            { name: 'starts with a title that says what it does (Add…, Fix…)', uses: '^\\s*(#+\\s*)?(title:\\s*)?(add|fix|show|let|make|creat|build|send|updat|remov|improv|mov|chang)\\w*\\b', flags: 'i' },
            { name: 'links the issue: “Closes #12”', uses: '\\b(closes|fixes|resolves)\\s+#\\d+', flags: 'i' },
            { name: 'numbered steps to try it (at least two)', count: '^\\s*\\d+[.)]\\s+\\S', min: 2, flags: 'm' },
            { name: 'says what was tested', uses: '\\btest', flags: 'i' },
            { name: 'no “should work”: say how you know', lacks: '\\bshould work\\b', flags: 'i' },
            { name: 'between 50 and 180 words', words: [50, 180] },
          ],
          hints: [
            'Title first, starting with a verb: “Add an inquiry form to each unit”. On the next line: “Closes #12”.',
            'What it does, in one or two sentences. Then “How to try it:” and three numbered steps, including one unhappy path, like leaving the email blank.',
            'Last, the tests: what the three tests check, and that CI is green. Replace “should work” with how you know it works.',
          ],
          solution: para(
            'Add an inquiry form to each unit',
            'Closes #12',
            'What it does: each unit on the listings page now has an Ask button. It opens a short form with the unit already filled in, and sends the renter’s name, email and question to POST /api/inquiries.',
            'How to try it:\n1. Run npm start and open the listings page.\n2. Press Ask on any unit and send a question.\n3. Leave the email blank and press Send. You should see “Please add your email.”',
            'Tests: three new tests for checkInquiry cover a good inquiry, a missing email and an unknown unit. All pass, and CI is green.',
            'Screenshot: the open form on a phone is attached below.',
          ),
          review: 'A strong description has a title that starts with a verb and says what the change does, links the issue so it closes on merge, explains the change in a sentence or two, gives numbered steps a reviewer can follow (including an unhappy path), and says what the tests cover. It replaces “should work” with evidence.',
          after: 'Your reviewer now knows what, why, how to try it and how you know it works, before reading a line of code. That is a reviewer who says yes quickly.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new teammate why the team merges only small, tested, reviewed pull requests.',
          look: ['small', 'review', 'tests', 'CI', 'definition of done'],
          model: 'Small pull requests get read properly, so mistakes are caught. Tests prove the acceptance criteria hold and keep holding, CI checks them on a clean machine, and a second person spots what the author cannot. Our definition of done makes all of that the normal way to work, not an extra.',
        },
      },
      { say: 'Next time, release day: a version number, release notes, a switch to turn a feature off, and a plan for when it all goes wrong.' },
    ],
    recap: [
      'A definition of done is the team’s shared checklist. A story is done only when every line is.',
      'One slice, one branch, one small pull request, linked to its issue with “Closes #N”.',
      'Tests come with the code, from the acceptance criteria, including an unhappy path.',
      'Merge only when CI is green and someone else has approved it.',
      'A good pull request says what, why, how to try it and how you know it works.',
    ],
    words: [
      { term: 'definition of done', means: 'The checklist a team agrees every story must meet before it counts as done.' },
      { term: 'pull request', means: 'A request to merge a branch, where the change is tested by CI, discussed and reviewed.' },
      { term: 'linked issue', means: 'The story a pull request delivers. “Closes #12” closes it automatically on merge.' },
      { term: 'approval', means: 'A reviewer’s “yes, merge it”. On most teams it must come from someone other than the author.' },
      { term: 'unhappy path', means: 'What happens when things go wrong: bad input, a missing field, a failed request.' },
    ],
    homework: {
      deed: 'Build my first slice on a branch, with tests, and merge it by pull request',
      how: '1. Write your team’s definition of done in DONE.md (start from today’s board and adjust it). Commit it.\n2. Take the top story from your board and make a branch: git switch -c with a short name.\n3. Write one test from its acceptance criteria and watch it fail. Make it pass. Add one unhappy-path test.\n4. Build the slice through every layer: the page, the route, the data (a JSON file is fine for now).\n5. Push and open a pull request: a title with a verb, “Closes #N”, what it does, numbered steps to try it, what was tested. If you set up CI in SE 302, wait for green.\n6. Get it reviewed: by your teammate, or by you the next morning, line by line. Merge, and move the card to Done.',
      link: 'https://docs.github.com/en/pull-requests',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'se303-4',
    title: 'Release Day',
    minutes: 15,
    goals: [
      'Give a release its version number with semantic versioning',
      'Write release notes that users can read',
      'Release behind a feature flag, with a rollback plan written in advance',
    ],
    steps: [
      {
        say: 'Your slices are merged. Today you release them on purpose, as a version, with a plan. Release day should be boring. Boring is the goal.',
        board: {
          title: '4: Release Day',
          lines: [
            'A version number: MAJOR.MINOR.PATCH',
            'Release notes: what changed, in users’ words',
            'Feature flags: ship the code, switch it on later',
            'A rollback plan, written before you need it',
          ],
        },
      },
      { say: 'Why boring? Because exciting releases are the ones that go wrong. Every surprise you remove in advance is one fewer at midnight.' },
      {
        say: 'First, the version number. It is not decoration. It tells people what kind of change this is, before they read a word.',
        board: {
          title: 'Semantic Versioning',
          lines: [
            'MAJOR.MINOR.PATCH, like 2.4.1',
            'PATCH: a bug fixed, nothing new → 2.4.2',
            'MINOR: something new, nothing broken → 2.5.0',
            'MAJOR: something breaks for users → 3.0.0',
            'Before 1.0.0, anything may still change',
          ],
        },
      },
      { say: 'Patch: a bug fixed. Minor: a feature added, nothing broken. Major: something that worked before won’t now. Remember the API’s v2? Same idea.' },
      { say: 'Notice the resets. A new minor sets the patch back to zero. A new major sets both back to zero. 2.4.1 plus a feature is 2.5.0, not 2.5.1.' },
      {
        check: {
          ask: 'Your app is at 1.3.2. You add a price filter, and nothing old changes. What is the new version?',
          replies: ['1.3.3', '1.4.0', '2.0.0', '1.4.2'],
          right: 1,
          why: 'A new feature with nothing broken is a minor change: the minor goes up by one and the patch resets to zero. 1.3.3 would say “only a bug fix”, and 2.0.0 would warn people something broke.',
        },
      },
      {
        code: {
          title: 'Bump the Version',
          kind: 'js',
          prompt: para(
            "Write `bump(version, change)`. `version` is text like `'1.3.2'`; `change` is `'patch'`, `'minor'` or `'major'`. Return the new version, as text:",
            '• patch: `1.3.2` → `1.3.3`\n\n• minor: `1.3.2` → `1.4.0` (the patch back to 0)\n\n• major: `1.3.2` → `2.0.0` (the minor and patch back to 0)',
            'If `version` is not exactly three whole numbers joined by dots, or `change` is anything else, return `null`.',
          ),
          starter: `function bump(version, change) {
  const [major, minor, patch] = version.split('.').map(Number);
  // patch: patch + 1
  // minor: minor + 1, patch back to 0
  // major: major + 1, minor and patch back to 0
  // a bad version or an unknown change: null
  return major + '.' + minor + '.' + (patch + 1);
}

console.log(bump('1.3.2', 'minor')); // 1.4.0
`,
          tests: [
            { name: 'patch: 1.3.2 → 1.3.3', run: "bump('1.3.2', 'patch')", expect: '1.3.3' },
            { name: 'minor resets the patch: 1.3.2 → 1.4.0', run: "bump('1.3.2', 'minor')", expect: '1.4.0' },
            { name: 'major resets both: 1.3.2 → 2.0.0', run: "bump('1.3.2', 'major')", expect: '2.0.0' },
            { name: 'numbers, not letters: 1.9.9 → 1.10.0', run: "bump('1.9.9', 'minor')", expect: '1.10.0' },
            { name: 'early versions too: 0.1.0 → 0.1.1', run: "bump('0.1.0', 'patch')", expect: '0.1.1' },
            { name: 'not a version: null', run: "[bump('1.2', 'patch'), bump('one.two.three', 'patch'), bump('1.2.x', 'minor')]", expect: [null, null, null] },
            { name: 'an unknown change: null', run: "bump('1.0.0', 'huge')", expect: null },
          ],
          hints: [
            "Check first: `const parts = version.split('.');` and `if (parts.length !== 3 || !parts.every((p) => /^\\d+$/.test(p))) return null;`",
            'Then turn them into numbers: `const [major, minor, patch] = parts.map(Number);`',
            "Last: `if (change === 'patch') return major + '.' + minor + '.' + (patch + 1);` and so on for minor (`(minor + 1) + '.0'`) and major (`(major + 1) + '.0.0'`), then `return null;`",
          ],
          solution: `function bump(version, change) {
  const parts = version.split('.');
  if (parts.length !== 3 || !parts.every((p) => /^\\d+$/.test(p))) return null;
  const [major, minor, patch] = parts.map(Number);
  if (change === 'patch') return major + '.' + minor + '.' + (patch + 1);
  if (change === 'minor') return major + '.' + (minor + 1) + '.0';
  if (change === 'major') return major + 1 + '.0.0';
  return null;
}

console.log(bump('1.3.2', 'minor')); // 1.4.0
`,
          after: 'Watch that 1.10.0. Version numbers are numbers, not letters, so 1.10 comes after 1.9. Tools that sort them as text get it wrong.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Next, release notes. A commit log says “refactor handler, fix null check”. Users can’t read that. Release notes say what they can now do.',
        board: {
          title: 'Release Notes',
          lines: [
            'Written for users, not for developers',
            'New · Improved · Fixed: what they can now do',
            'Plain words: “You can filter units by price”',
            'Anything that breaks for them goes first, with what to do',
            'Keep them all in CHANGELOG.md, newest at the top',
          ],
        },
      },
      { say: 'Group them: New, Improved, Fixed. Lead with what matters most to users. Internal changes they can’t see stay out.' },
      { say: 'And keep every release’s notes in a CHANGELOG file, newest first. That file is the paper trail of every release, forever.' },
      {
        code: {
          title: 'Write the Release Notes',
          kind: 'write',
          prompt: para(
            'These pull requests were merged for version 1.1.0. Rewrite them as release notes a renter could read: the version at the top, then a New part and a Fixed part, in plain words, speaking to the user.',
            'Leave out what users cannot see, and leave out the developer words (refactor, handler, NaN, issue numbers).',
          ),
          starter: '1.1.0\n- Add price filter to listings (#14)\n- Fix NaN rent on units with no price (#15)\n- Refactor inquiry handler into checkInquiry (#16)\n- Add move-in date to each unit card (#17)',
          tests: [
            { name: 'names the version: 1.1.0', uses: '1\\.1\\.0' },
            { name: 'a New part', uses: '^\\W*(new|added)\\b', flags: 'im' },
            { name: 'a Fixed part', uses: '^\\W*fixed\\b', flags: 'im' },
            { name: 'speaks to users (you, your)', uses: '\\b(you|your)\\b', flags: 'i' },
            { name: 'no developer words or issue numbers', lacks: '\\b(refactor\\w*|handler|NaN|null|checkInquiry)\\b|#\\d+', flags: 'i' },
            { name: 'between 25 and 120 words', words: [25, 120] },
          ],
          hints: [
            'Start with a heading: “1.1.0”. Then a line “New” and a line “Fixed”, each with dashes under it.',
            'New: say what the user can now do. “You can filter the listings by price, so you only see units in your budget.” And the move-in date.',
            'Fixed: what they saw before, and what they see now. The refactor goes nowhere: users cannot see it.',
          ],
          solution: '1.1.0\n\nNew\n- You can now filter the listings by price, so you only see units in your budget.\n- Each unit shows its move-in date, so you know when you could move in.\n\nFixed\n- Units with no price listed no longer show a broken rent. They now say “Ask for price”.',
          review: 'Strong release notes name the version, group the changes under New and Fixed, say what the user can now do in plain words (you, your), and leave out internal changes such as the refactor, developer words and issue numbers.',
          after: 'The refactor is not there at all, and that is right. Users don’t care how; the how lives in the commit history.',
        },
      },
      {
        say: 'Now a tool every serious team uses on release day: the feature flag.',
        board: {
          title: 'Feature Flags',
          lines: ['Deploying the code ≠ releasing the feature'],
          code: `// config: each flag a setting, off by default
const flags = { inquiryForm: false };

// in the page code:
if (flags.inquiryForm) showAskButton(unit);

// off → on for the team → on for everyone
// broken? flip it off: no deploy needed`,
        },
      },
      { say: 'A feature flag is a switch in your config. The code ships with the feature turned off. You turn it on when you are ready.' },
      { say: 'Why? Turn it on for your team first. Then for some users. Then everyone. And if it misbehaves, off again in seconds, with no deploy.' },
      { say: 'Flags have a cost: each one is an extra if in your code. Once a feature is on for good, delete its flag. Old flags pile up into a mess.' },
      {
        say: 'Last: the rollback plan. Written before release day, never during it.',
        board: {
          title: 'The Rollback Plan',
          lines: [
            'How to go back: “redeploy 1.0.3 from the host”',
            'Who decides, and when: “errors over 5% for 5 minutes”',
            'Data: can the old version read the new data?',
            'Tried once on staging, before release day',
          ],
        },
      },
      { say: 'How do you go back? Who decides? At what number do you stop hoping and pull it? Decide now, calmly, while nothing is on fire.' },
      { say: 'The tricky part is data. If 1.1 saves data in a new shape, can 1.0 still read it? Check before you ship, or rolling back breaks things too.' },
      {
        check: {
          ask: 'The new inquiry form shipped behind a flag. Ten minutes after you turn it on, inquiries start failing. What is fastest?',
          replies: ['Roll back the whole release', 'Turn the flag off', 'Fix it live in production', 'Delete the inquiries table'],
          right: 1,
          why: 'Flipping the flag off takes seconds and leaves the rest of the release running. A rollback undoes everything, and fixing it live keeps users stuck while you think.',
        },
      },
      {
        note: {
          prompt: 'Write the rollback plan for your capstone’s first release in four lines: how to go back, who decides, the number that triggers it, and what happens to the data.',
          example: 'How: redeploy the last release from the host’s deploy list. Who: me, or whoever is on call. When: errors over 5% for 5 minutes, or any inquiry lost. Data: 0.2 only adds a field, so 0.1 can still read it.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between deploying code and releasing a feature, and why a team keeps them apart.',
          look: ['deploy', 'release', 'flag', 'turn off', 'roll back'],
          model: 'Deploying puts new code on the servers; releasing is when users actually get the feature. With a feature flag the code can be deployed switched off, then released to the team, then to everyone. If it misbehaves we turn it off in seconds instead of rolling back the whole release.',
        },
      },
      { say: 'Next time, the last lesson: did it work? The number from your spec, a retro, the next version, and a README worth showing.' },
    ],
    recap: [
      'Semantic versioning: MAJOR.MINOR.PATCH. Patch fixes, minor adds, major breaks. The numbers after the one bumped reset to zero.',
      'Release notes are for users: New, Improved, Fixed, in plain words, anything that breaks for them first.',
      'Keep every release’s notes in a CHANGELOG, newest at the top.',
      'A feature flag separates deploying code from releasing a feature, and turns it off in seconds.',
      'Write the rollback plan before release day: how, who decides, at what number, and the data.',
    ],
    words: [
      { term: 'semantic versioning', means: 'Version numbers as MAJOR.MINOR.PATCH, where each part says what kind of change it was.' },
      { term: 'release', means: 'A named version of the product, given to users on purpose.' },
      { term: 'release notes', means: 'What changed in a release, written for users in plain words.' },
      { term: 'changelog', means: 'A file listing every release’s notes, newest first.' },
      { term: 'feature flag', means: 'A setting that turns a feature on or off without a new deploy.' },
      { term: 'rollback plan', means: 'How, when and by whom a release is undone, written before it ships.' },
      { term: 'tag', means: 'A name for one exact commit in git, like v1.1.0, so a release can always be found again.' },
    ],
    homework: {
      deed: 'Release my capstone with a version tag, release notes and a rollback plan',
      how: '1. Choose its version: 0.1.0 if it is an early try, 1.0.0 once real users rely on it.\n2. Add CHANGELOG.md: the version, the date, then New and Fixed in your users’ words.\n3. Write ROLLBACK.md in four lines: how to go back, who decides, the number that triggers it, and the data.\n4. Put your newest slice behind a flag in your config, off by default. Deploy. Turn it on for yourself first, then for everyone.\n5. Tag it: git tag v0.1.0 and git push --tags. On GitHub, create a release from the tag and paste in your notes.\n6. Send the notes and the link to your first users.',
      link: 'https://semver.org/',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'se303-5',
    title: 'The Retro, the Numbers and What’s Next',
    minutes: 15,
    goals: [
      'Check a release against the spec’s success measure, honestly',
      'Run a retrospective that ends in real changes',
      'Plan version two, and write a README that tells the whole story',
    ],
    steps: [
      {
        say: 'Last lesson. You wrote a spec, cut a backlog, built in slices and released. Now the part most teams skip: did it actually work?',
        board: {
          title: '5: Look Back, Then Forward',
          lines: [
            'Did it work? Check the number from the spec',
            'The retro: what went well, what didn’t, what changes',
            'Version two: from the numbers and the feedback',
            'A README that tells the whole story',
          ],
        },
      },
      { say: 'Go back to the spec. The success measure you picked before launch. Twenty inquiries in thirty days. What is the real number?' },
      { say: 'Be honest. If it is eight, it is eight. Why? Because a team that fools itself about the numbers keeps building the wrong thing.' },
      {
        say: 'And missing the target is not failure. It is information. The question is where people stopped.',
        board: {
          title: 'The Funnel',
          lines: [
            'Each step loses some people',
            'Find the step that keeps the smallest share',
            'That is where version two should start',
          ],
          code: `visited the page     400
opened a unit        220
pressed Ask           30
sent an inquiry       12  (target: 20)`,
        },
      },
      { say: 'That is a funnel. Visited, opened a unit, pressed Ask, sent it. Each step loses people. The question is which step loses the most.' },
      { say: 'Look: 220 opened a unit, but only 30 pressed Ask. That step kept about one in seven. Is the button hidden on phones? Now you have a clue.' },
      { say: 'Judge each step by the share it keeps, not the raw number lost. A big early step can lose a lot of people and still be healthy.' },
      {
        code: {
          title: 'Read the Funnel',
          kind: 'js',
          prompt: para(
            '`steps` is the funnel in order, each `{ name, count }`. `target` is the success number from the spec, counted at the last step. Write `readFunnel(steps, target)` that returns `{ final, metTarget, conversion, biggestDrop }`:',
            '• `final`: the last step’s count (0 if there are no steps)\n\n• `metTarget`: `true` if `final` is at least `target`\n\n• `conversion`: `final` as a percent of the first step’s count, rounded to one decimal place (`Math.round(x * 10) / 10`), or 0 with no steps\n\n• `biggestDrop`: the name of the step that kept the smallest SHARE of the step before it; a tie goes to the earlier step; `null` with fewer than two steps',
          ),
          starter: `const funnel = [
  { name: 'visited the page', count: 400 },
  { name: 'opened a unit', count: 220 },
  { name: 'pressed Ask', count: 30 },
  { name: 'sent an inquiry', count: 12 },
];

function readFunnel(steps, target) {
  // final: the last count · metTarget: final >= target
  // conversion: final as a % of the first count, 1 decimal
  // biggestDrop: the step that kept the smallest share
  //   of the step before it (a tie: the earlier one)
  return { final: 0, metTarget: false, conversion: 0, biggestDrop: null };
}

console.log(readFunnel(funnel, 20));
`,
          tests: [
            {
              name: 'reads the sample funnel',
              run: 'readFunnel(funnel, 20)',
              expect: { final: 12, metTarget: false, conversion: 3, biggestDrop: 'pressed Ask' },
            },
            { name: 'hitting the target exactly counts', run: 'readFunnel(funnel, 12).metTarget', expect: true },
            {
              name: 'judged by the share kept, not the raw number lost',
              run: "readFunnel([{ name: 'A', count: 1000 }, { name: 'B', count: 400 }, { name: 'C', count: 100 }], 50).biggestDrop",
              expect: 'C',
            },
            { name: 'a tie goes to the earlier step', run: "readFunnel([{ name: 'A', count: 100 }, { name: 'B', count: 50 }, { name: 'C', count: 25 }], 1).biggestDrop", expect: 'B' },
            { name: 'rounded to one decimal: 1 of 3 is 33.3', run: "readFunnel([{ name: 'a', count: 3 }, { name: 'b', count: 1 }], 1).conversion", expect: 33.3 },
            { name: 'one step', run: "readFunnel([{ name: 'visited', count: 50 }], 10)", expect: { final: 50, metTarget: true, conversion: 100, biggestDrop: null } },
            { name: 'no steps', run: 'readFunnel([], 5)', expect: { final: 0, metTarget: false, conversion: 0, biggestDrop: null } },
          ],
          hints: [
            'If `steps.length === 0`, return the empty answer at once. Otherwise `const first = steps[0].count;` and `const final = steps[steps.length - 1].count;`',
            'Conversion: `Math.round((final / first) * 1000) / 10` (the percent, to one decimal), or 0 if `first` is 0.',
            'Biggest drop: loop from `i = 1`, `const kept = steps[i].count / steps[i - 1].count;` and keep the name when `kept < lowest` (start `lowest` at `Infinity`). Strictly less, so a tie keeps the earlier step.',
          ],
          solution: `const funnel = [
  { name: 'visited the page', count: 400 },
  { name: 'opened a unit', count: 220 },
  { name: 'pressed Ask', count: 30 },
  { name: 'sent an inquiry', count: 12 },
];

function readFunnel(steps, target) {
  if (steps.length === 0) {
    return { final: 0, metTarget: 0 >= target, conversion: 0, biggestDrop: null };
  }
  const first = steps[0].count;
  const final = steps[steps.length - 1].count;
  const conversion = first > 0 ? Math.round((final / first) * 1000) / 10 : 0;
  let biggestDrop = null;
  let lowest = Infinity;
  for (let i = 1; i < steps.length; i++) {
    const before = steps[i - 1].count;
    const kept = before > 0 ? steps[i].count / before : 1;
    if (kept < lowest) {
      lowest = kept;
      biggestDrop = steps[i].name;
    }
  }
  return { final, metTarget: final >= target, conversion, biggestDrop };
}

console.log(readFunnel(funnel, 20));
`,
          after: 'Twelve, not twenty. And the funnel points at the Ask button. That is a far better start for version two than a guess.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Then the retro. You ran one after a sprint in SE 301. This one looks back over the whole project, from the spec to the launch.',
        board: {
          title: 'The Retro',
          lines: [
            'What went well? Keep doing it',
            'What didn’t? The system, not the people',
            'What will we change? One or two things, each with an owner',
            'Next retro, first question: did those changes happen?',
          ],
        },
      },
      { say: 'Three questions. What went well? What didn’t? What will we change? And it is blameless, just like an incident review.' },
      { say: 'The last question is the only one that matters. A retro that ends with no changes was just a chat. Pick one or two, each with an owner.' },
      { say: 'And be specific. “Communicate better” changes nothing. “Post a two-line update in our chat every evening” changes something.' },
      {
        check: {
          ask: 'Which retro action will actually change something?',
          replies: [
            'Try harder next time',
            'Communicate better',
            'Keep pull requests under 300 lines; the reviewer checks each Friday',
            'Be more careful',
          ],
          right: 2,
          why: 'It is specific, anyone can check whether it happened, and someone owns it. The others are wishes: nobody can tell on Friday whether they were done.',
        },
      },
      {
        code: {
          title: 'Write the Retro',
          kind: 'write',
          prompt: para(
            'Rewrite this retro so it can change something: what went well, what didn’t go well, and at least two changes, each specific and each with an owner. Use your own project, or the listings page.',
            'Blameless: the system, not the people. No vague promises.',
          ),
          starter: 'Went well: everything mostly.\n\nDidn’t go well: Sam was lazy about reviews.\n\nChange: try harder and communicate better.',
          tests: [
            { name: 'a “went well” part', uses: '\\bwent well\\b', flags: 'i' },
            { name: 'a “didn’t go well” part', uses: "\\b(didn['’]?t|did not) go well\\b", flags: 'i' },
            { name: 'two or more changes, each with an owner', count: '\\bowner\\b', min: 2, flags: 'i' },
            { name: 'no vague promises (try harder, communicate better…)', lacks: '\\b(try harder|be more careful|communicate better|do better|be better)\\b', flags: 'i' },
            { name: 'blameless: no one called lazy or careless', lacks: '\\b(lazy|careless|sloppy|stupid|incompetent)\\b', flags: 'i' },
            { name: 'between 60 and 220 words', words: [60, 220] },
          ],
          hints: [
            'Went well: two real things, with what they gave you. “Slices: renters could use the page after the first week.”',
            'Didn’t go well: what happened and why, about the process. “Pull requests waited two days for review” instead of “Sam was lazy”.',
            'Changes: each one something you could check on Friday, with “Owner:” and a person or a role. “Review pull requests within one day. Owner: both of us, taking turns.”',
          ],
          solution: para(
            'Went well\n- Building in vertical slices: renters could use the listings page after the first week.\n- CI caught two broken tests before they reached anyone.',
            'Didn’t go well\n- The inquiry email slice took three times its estimate, because we found out late that our host blocks outgoing email on its free plan.\n- Pull requests waited two days for a review, so slices piled up.',
            'Changes\n1. Try the riskiest part of the next version in its first week. Owner: whoever plans the sprint.\n2. Review every pull request within one working day; we check on Fridays. Owner: both of us, taking turns.',
          ),
          review: 'A strong retro names real things that went well and why they helped, describes what went wrong in terms of the process (late discovery, slow reviews) rather than a person, and ends with at least two specific changes that can be checked later, each with an owner. No vague promises such as “try harder”.',
          after: 'Two changes you can check on Friday, and nobody blamed. That is a retro that makes the next version easier.',
        },
      },
      {
        say: 'Then version two. Not from a wish list. From three things.',
        board: {
          title: 'Version Two',
          lines: [
            'Inputs: the numbers, what users said, the later list',
            'Bugs first, then the biggest drop in the funnel',
            'Update the spec: new goals, non-goals, a new number',
            'Then the same loop: slice, test, review, release',
          ],
        },
      },
      { say: 'Bugs first, still. Then the biggest drop. Few people pressed Ask? Maybe the button is hidden on phones. Try a small fix, and measure again.' },
      { say: 'Update the spec for version two: new goals, new non-goals, a new number. Then the same loop again. That loop is the job, for good.' },
      {
        note: {
          prompt: 'Write what goes into your version two, and for each item, the number or the feedback that put it there.',
          example: 'Move the Ask button above the photos on phones: only 1 in 7 who opened a unit pressed Ask. Fix the slow photo load: two users said so. New success number: 20 inquiries in the next 30 days.',
        },
      },
      {
        say: 'Last of all: the README, the front door of your repo. An employer or a co-founder will spend about a minute there. Make it count.',
        board: {
          title: 'A README Worth Showing',
          lines: [
            'What it is and who it is for, in two lines',
            'A link to try it, and a screenshot',
            'How to run it: three commands',
            'How it was built: links to the spec, board, PRs, releases',
            'What I learned, and what is next',
          ],
        },
      },
      { say: 'Top: what it is, who it is for, a link, a screenshot. Then how to run it. Then the story: the spec, the board, a pull request, the retro.' },
      { say: 'Most portfolios show code. Yours shows how you work with a team. That is rarer, and it is what people hire for.' },
      {
        explain: {
          ask: 'Explain why a team checks its launch against the number in the spec, even when the number turns out bad.',
          look: ['honest', 'target', 'before launch', 'learn', 'version two'],
          model: 'The number was picked before launch so we could not fool ourselves afterward. If we missed it, that is the most useful thing we learned: the funnel shows where people stopped, and that tells us what version two should fix. Ignoring a bad number means building the wrong thing again.',
        },
      },
      { say: 'That is the capstone. You can take an idea, write it down, slice it, build it with others, ship it, and learn from it. That is the whole job.' },
      { say: 'I asked “why?” all term. Here’s the last one. Why does any of this matter? Because it is how anything worth building gets built. Go build.' },
    ],
    recap: [
      'Check the launch against the success number set before it. A miss is information, not failure.',
      'A funnel shows where users stop. Work on the step that keeps the smallest share.',
      'A retro asks what went well, what didn’t, and what will change, with specific actions and owners.',
      'Version two comes from the numbers, the feedback and the later list, through the same loop.',
      'A portfolio README says what it is, links to try it, and shows the paper trail of how it was built.',
    ],
    words: [
      { term: 'funnel', means: 'The steps users take toward a goal, with how many people reach each step.' },
      { term: 'conversion rate', means: 'The share of people who reach the goal, out of those who started.' },
      { term: 'retrospective', means: 'A blameless look back: what went well, what didn’t, and what the team will change.' },
      { term: 'action item', means: 'A specific change agreed in a retro, with an owner, that can be checked later.' },
      { term: 'README', means: 'The file a repo opens with: what the project is, how to run it, and where to learn more.' },
      { term: 'iteration', means: 'One turn of the loop: plan, build, release, measure, learn, and go again.' },
    ],
    homework: {
      deed: 'Measure my capstone, hold its retro, and write a README with the trail',
      how: '1. Count your success measure from the spec (from your server’s logs, your email, or your host’s analytics) and write it next to the target.\n2. If you can, count each step of the funnel and find the step that keeps the smallest share.\n3. Hold a 20-minute retro with your teammate, or alone and honestly: went well, didn’t go well, and two changes, each with an owner. Save it as RETRO.md.\n4. Update SPEC.md for version two (new goals, non-goals and a number) and add its stories to the board.\n5. Write README.md: what and who, a live link, a screenshot, how to run it, and links to SPEC.md, your board, one pull request, CHANGELOG.md and RETRO.md.\n6. Pin the repo on your GitHub profile.',
      link: 'https://abseil.io/resources/swe-book',
    },
  },

  // ═════════════════════ Unit 2 · Practice ═════════════════════

  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'se303-6',
    title: 'Slicing a Big Story Thin',
    minutes: 13,
    goals: [
      'Split a big feature into thin vertical slices using common splitting patterns',
      'Spot a slice that is really a layer, or still too big',
      'Order the slices so users get something useful first',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you shipped one small product. Now we do each move again, on harder material, until it is automatic.',
        board: {
          title: 'SE 303 · Practice — 6: Slicing a Big Story Thin',
          lines: [
            'An epic: a story too big for one sprint',
            'Splitting patterns: steps, rules, data, happy path',
            'Vertical, not horizontal',
            'Small enough: a few days at most',
          ],
        },
      },
      { say: 'Here is a real request from our landlord client: “Tenants should be able to pay rent online.” That is not a story. It is an epic.' },
      { say: 'An epic is a story too big to finish in one sprint. Teams split it into stories that each take a few days and each give a user something real.' },
      {
        say: 'You don’t split by guessing. There are well-known patterns. Try them one by one and see which cuts cleanly.',
        board: {
          title: 'Splitting Patterns',
          lines: [
            'Workflow steps: see what is due, then pay, then a receipt',
            'Business rules: on time first, late fees later',
            'Data variations: card first, bank account later',
            'Happy path first: errors and edge cases next',
            'Defer speed: make it work, then make it fast',
          ],
        },
      },
      { say: 'Each slice still runs from the screen to the database. A slice that is only “build the payments table” gives no user anything. That is a layer.' },
      {
        check: {
          ask: 'Which of these is a good vertical slice of “pay rent online”?',
          replies: ['A tenant sees the rent due this month on their page', 'Design the whole payments database', 'Write every payment API route', 'Style all the payment screens'],
          right: 0,
          why: 'It touches screen, server and data, and a tenant can use it on its own. The others are layers: lots of work and nothing a user can try.',
        },
      },
      { say: 'One real rule while we are here: never store card numbers yourself. Teams hand payment to a provider like Stripe or Square, and stay out of that risk.' },
      { say: 'Now count. Split “pay rent” by method and by schedule, and you find how many stories hide inside it.' },
      {
        solve: {
          title: 'How many stories inside the epic?',
          prompt: 'The epic “pay rent online” is split like this: first one slice where a tenant sees what is due. Then one story for each payment method (card, bank account) combined with each schedule (one-time, monthly autopay). How many stories in all?',
          answer: 5,
          hints: [
            'Methods × schedules gives the payment stories.',
            '2 methods × 2 schedules = 4. Then add the first slice.',
          ],
          solution: '2 methods × 2 schedules = 4 payment stories. Add the “see what is due” slice: 4 + 1 = 5 stories. And you would ship card + one-time first, because it is the simplest whole path.',
          after: 'Five stories you can order, instead of one lump nobody can estimate.',
        },
      },
      {
        say: 'And the size test. Most teams want a story done in one to three days. Bigger than that, split again.',
        board: {
          title: 'Is It a Good Slice?',
          lines: [
            'Vertical: screen, server and data together',
            'Useful: a user could try it on its own',
            'Small: three days or less',
            'Testable: acceptance criteria you can check',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Here is a teammate’s first split of the epic. Write a checker that finds the slices that are layers, or too big.' },
      {
        code: {
          title: 'Check the Slices',
          kind: 'js',
          prompt: para(
            'Each slice lists the `layers` it touches and its estimate in `days`. Write `sliceProblems(slice)`: it returns a list of problems, in this order, or `[]`.',
            "• `'not vertical'`: it does not touch all three layers, `'ui'`, `'api'` and `'db'`\n\n• `'too big: split it'`: `days` is more than 3",
            'Then write `goodSlices(slices)`: the titles of the slices with no problems, in order.',
          ),
          starter: `const slices = [
  { title: 'Tenant sees rent due', layers: ['ui', 'api', 'db'], days: 2 },
  { title: 'Build the payments table', layers: ['db'], days: 3 },
  { title: 'Pay by card, every rule', layers: ['ui', 'api', 'db'], days: 8 },
  { title: 'Email a receipt', layers: ['ui', 'api', 'db'], days: 1 },
];

function sliceProblems(slice) {
  const problems = [];
  // two checks, in order
  return problems;
}

function goodSlices(slices) {
  return [];
}

console.log(goodSlices(slices));
`,
          tests: [
            { name: 'a good slice has no problems', run: 'sliceProblems(slices[0])', expect: [] },
            { name: 'a layer is not vertical', run: 'sliceProblems(slices[1])', expect: ['not vertical'] },
            { name: 'eight days is too big', run: 'sliceProblems(slices[2])', expect: ['too big: split it'] },
            { name: 'both problems, in order', run: "sliceProblems({ title: 'All the API', layers: ['api'], days: 6 })", expect: ['not vertical', 'too big: split it'] },
            { name: 'three days is still fine', run: "sliceProblems({ title: 'x', layers: ['db', 'ui', 'api'], days: 3 })", expect: [] },
            { name: 'the good slices', run: 'goodSlices(slices)', expect: ['Tenant sees rent due', 'Email a receipt'] },
          ],
          hints: [
            "Vertical: `const vertical = ['ui', 'api', 'db'].every((l) => slice.layers.includes(l));`",
            "Then `if (!vertical) problems.push('not vertical');` and `if (slice.days > 3) problems.push('too big: split it');`",
            'Good slices: `return slices.filter((s) => sliceProblems(s).length === 0).map((s) => s.title);`',
          ],
          solution: `const slices = [
  { title: 'Tenant sees rent due', layers: ['ui', 'api', 'db'], days: 2 },
  { title: 'Build the payments table', layers: ['db'], days: 3 },
  { title: 'Pay by card, every rule', layers: ['ui', 'api', 'db'], days: 8 },
  { title: 'Email a receipt', layers: ['ui', 'api', 'db'], days: 1 },
];

function sliceProblems(slice) {
  const problems = [];
  const vertical = ['ui', 'api', 'db'].every((l) => slice.layers.includes(l));
  if (!vertical) problems.push('not vertical');
  if (slice.days > 3) problems.push('too big: split it');
  return problems;
}

function goodSlices(slices) {
  return slices.filter((s) => sliceProblems(s).length === 0).map((s) => s.title);
}

console.log(goodSlices(slices));
`,
          after: 'Two good slices out of four. The table folds into the first card story, and the eight-day lump gets split by rule.',
        },
      },
      {
        say: 'Then order them. Value first, risk early, and the simplest whole path before the fancy ones.',
        board: {
          title: 'Ordering the Slices',
          lines: [
            'First: the simplest path a user can finish',
            'Next: the riskiest part, while there is time to learn',
            'Then: the rules and the variations',
            'Last: polish and nice-to-haves',
          ],
        },
      },
      { say: 'Why does thin win? Feedback. A slice in users’ hands this week teaches you more than a perfect plan for next month.' },
      { say: 'The mistake people really make: splitting by role. “Frontend story, backend story.” It feels tidy. It means nothing works until both are done.' },
      {
        check: {
          ask: '“Pay by card, every rule” is eight days. Which split follows a pattern?',
          replies: ['Card frontend, then card backend', 'On-time card payment first, then late payments as a second story', 'Half the code this sprint, half the next', 'Skip the tests to make it smaller'],
          right: 1,
          why: 'That is the business-rules pattern: the simple rule first, the harder rule next. Each half still works end to end. Splitting by role or by “half the code” leaves nothing usable.',
        },
      },
      {
        note: {
          prompt: 'Pick a big feature from any app you use. Split it into four slices with two different patterns, and say which you would ship first.',
          example: 'Epic: share a photo album. 1) Share by link, view only (happy path). 2) Invite by email. 3) Let others add photos (rule). 4) Expire the link (rule). Ship 1 first.',
        },
      },
      { say: 'Next time: turning acceptance criteria straight into tests, edges and all.' },
    ],
    recap: [
      'An epic is too big for one sprint. Split it with patterns: workflow steps, rules, data, happy path first.',
      'Every slice is vertical: screen, server and data, so a user can try it on its own.',
      'A good slice takes three days or less and has criteria you can test.',
      'Split by behavior, never by role or layer. Ship the simplest whole path first.',
    ],
    words: [
      { term: 'epic', means: 'A story too big for one sprint, split into smaller stories before it is built.' },
      { term: 'splitting pattern', means: 'A known way to cut a big story: by workflow step, rule, data variation, or happy path first.' },
      { term: 'happy path', means: 'The normal case where everything goes right, built before the errors and edge cases.' },
      { term: 'horizontal slice', means: 'Work on one layer only, such as the database, that no user can try by itself.' },
      { term: 'payment provider', means: 'A company like Stripe or Square that handles card data so your app never stores it.' },
    ],
    homework: {
      deed: 'Split one big feature of my capstone into thin vertical slices',
      how: '1. Pick the biggest item on your capstone’s version-two list (or “pay rent online” for the rental page).\n2. Write it as an epic in one line at the top of a file, SLICING.md.\n3. Try at least three splitting patterns from the board and write the slices each one gives.\n4. Choose the best set: every slice vertical, useful alone, three days or less. Mark the one you would ship first.\n5. Add those slices as issues on your GitHub board, each with two or three acceptance criteria.\n6. Keep SLICING.md in the repo.',
      link: 'https://www.humanizingwork.com/the-humanizing-work-guide-to-splitting-user-stories/',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'se303-7',
    title: 'From Acceptance Criteria to Tests',
    minutes: 13,
    goals: [
      'Turn Given/When/Then acceptance criteria into test cases',
      'Find the edge cases with boundary values',
      'Catch a criterion that is too vague to test, and fix it',
    ],
    steps: [
      {
        say: 'In SE 203 you wrote acceptance criteria. In SE 202 you wrote tests. Today you join them, so the criteria become tests with no gap between.',
        board: {
          title: '7: From Acceptance Criteria to Tests',
          lines: [
            'One criterion, at least one test',
            'Given / When / Then maps to arrange / act / assert',
            'Boundaries hide the bugs',
            'Vague criteria cannot be tested',
          ],
        },
      },
      { say: 'The story: “As a renter, I want to filter units by price and bedrooms, so I only see places I can afford.” Here are its criteria.' },
      {
        say: 'Read each one as a test you could run.',
        board: {
          title: 'Filter: Acceptance Criteria',
          lines: [
            'Given a max price, units at or under it are shown',
            'Given a bedroom count, units with that many or more show',
            'Given no filter, every available unit is shown',
            'A unit that is not available is never shown',
          ],
        },
      },
      { say: 'Each line splits the same way as a test. Given is the setup, arrange. When is the action, act. Then is the result you check, assert.' },
      {
        say: 'Here is one criterion as a test, in Node’s built-in test runner. The comments show where each part went.',
        board: {
          title: 'A Criterion, as a Test',
          code: `test('max price includes the edge', () => {
  // Given
  const units = [{ price: 1500, beds: 1,
    available: true }];
  // When
  const shown = search(units,
    { maxPrice: 1500 });
  // Then
  assert.equal(shown.length, 1);
});`,
        },
      },
      { say: 'Name each test after its criterion. When it fails, the name tells you which promise to the user just broke.' },
      {
        check: {
          ask: 'In a test for “Given a max price of $1,500, units at or under it are shown”, what belongs in the assert?',
          replies: ['Creating the list of units', 'Calling the search with a max of 1500', 'Checking that only units at $1,500 or less came back', 'Logging the result'],
          right: 2,
          why: 'Assert is the Then: the result you check. Making the units is arrange, and calling the search is act.',
        },
      },
      { say: 'Now, where do bugs live? At the edges. “At or under $1,500” is one character away from “under $1,500”. Someone will type < where they meant <=.' },
      {
        say: 'So test the edges on purpose. That is called boundary value analysis.',
        board: {
          title: 'Boundary Values',
          lines: [
            'Test the edge itself: exactly $1,500',
            'Test just past it: $1,501',
            'Test one ordinary value well inside',
            'Empty and missing: no filter at all',
          ],
        },
      },
      {
        solve: {
          title: 'How many test values?',
          prompt: 'A filter shows units priced from a minimum of $800 to a maximum of $1,500, both included. For each of the two edges, you test the edge itself and the first whole dollar just outside it. You add one ordinary value well inside. How many prices do you test?',
          answer: 5,
          hints: [
            'Each edge gives two values: the edge and the one just outside.',
            'Low edge: 800 and 799. High edge: 1500 and 1501. Then one inside, like 1100.',
          ],
          solution: 'Low edge: $800 and $799. High edge: $1,500 and $1,501. One inside: say $1,100. That is 2 + 2 + 1 = 5 prices.',
          after: 'Five small tests catch nearly every off-by-one mistake this filter could have.',
        },
      },
      { say: 'Sometimes the criterion is the problem. “The search should be fast” cannot be tested. Fast for whom? How fast? Push back until it is a number.' },
      {
        check: {
          ask: 'Which criterion can be tested as written?',
          replies: ['The filter should be easy to use', 'Results load quickly', 'With 500 units, results show within 1 second', 'The search works well'],
          right: 2,
          why: 'It has a setup, a number and a limit. A test can measure it. The others are wishes: rewrite them with the product owner until they say what to check.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the search to its criteria. The tests are the criteria, edges included.' },
      {
        code: {
          title: 'Build the Filter to Its Criteria',
          kind: 'js',
          prompt: para(
            'Write `search(units, filter)`. It returns the units that match, in their order.',
            '• A unit that is not `available` is never shown.\n\n• If `filter.maxPrice` is given, show units whose `price` is at or under it.\n\n• If `filter.minBeds` is given, show units with that many `beds` or more.\n\n• With an empty filter `{}`, show every available unit.',
          ),
          starter: `const units = [
  { id: 'A1', price: 1200, beds: 1, available: true },
  { id: 'B2', price: 1500, beds: 2, available: true },
  { id: 'C3', price: 1501, beds: 3, available: true },
  { id: 'D4', price: 900, beds: 2, available: false },
];

function search(units, filter) {
  return units.filter((u) => u.price < filter.maxPrice);
}

console.log(search(units, { maxPrice: 1500 }).map((u) => u.id));
`,
          tests: [
            { name: 'the edge price is included', run: "search(units, { maxPrice: 1500 }).map((u) => u.id)", expect: ['A1', 'B2'] },
            { name: 'just past the edge is left out', run: "search(units, { maxPrice: 1500 }).some((u) => u.id === 'C3')", expect: false },
            { name: 'bedrooms: that many or more', run: "search(units, { minBeds: 2 }).map((u) => u.id)", expect: ['B2', 'C3'] },
            { name: 'both filters together', run: "search(units, { maxPrice: 1500, minBeds: 2 }).map((u) => u.id)", expect: ['B2'] },
            { name: 'no filter shows every available unit', run: "search(units, {}).map((u) => u.id)", expect: ['A1', 'B2', 'C3'] },
            { name: 'a unit that is not available never shows', run: "search(units, { maxPrice: 2000, minBeds: 1 }).some((u) => u.id === 'D4')", expect: false },
          ],
          hints: [
            'Three rules, each one a reason to leave a unit out. Inside the filter, start with `if (!u.available) return false;`',
            'A missing filter means “no limit”: `if (filter.maxPrice !== undefined && u.price > filter.maxPrice) return false;`',
            'Same for beds: `if (filter.minBeds !== undefined && u.beds < filter.minBeds) return false;` then `return true;`',
          ],
          solution: `const units = [
  { id: 'A1', price: 1200, beds: 1, available: true },
  { id: 'B2', price: 1500, beds: 2, available: true },
  { id: 'C3', price: 1501, beds: 3, available: true },
  { id: 'D4', price: 900, beds: 2, available: false },
];

function search(units, filter) {
  return units.filter((u) => {
    if (!u.available) return false;
    if (filter.maxPrice !== undefined && u.price > filter.maxPrice) return false;
    if (filter.minBeds !== undefined && u.beds < filter.minBeds) return false;
    return true;
  });
}

console.log(search(units, { maxPrice: 1500 }).map((u) => u.id));
`,
          after: 'The starter used < and lost the $1,500 unit. That exact bug ships to real users every week somewhere.',
        },
      },
      { say: 'One more habit: write the edge tests before the code. Watch them fail, then make them pass. A test that never failed may test nothing.' },
      { say: 'Check your own work the same way: read each criterion aloud and point at the test that proves it. A criterion with no test is not done.' },
      {
        explain: {
          ask: 'Explain how you turn one acceptance criterion into tests, and why the edges get tests of their own.',
          look: ['Given', 'When', 'Then', 'arrange', 'assert', 'boundary', 'edge'],
          model: 'Given is the setup, When is the action, Then is the check, so each criterion becomes an arrange, act and assert. Then I add tests at the boundary: the edge value and the one just past it, because that is where a < instead of <= slips in.',
        },
      },
      { say: 'Next time you sit on the other side: reviewing a teammate’s pull request.' },
    ],
    recap: [
      'Given, When and Then map to arrange, act and assert: each criterion becomes at least one test.',
      'Bugs hide at the edges. Test the edge value, the one just past it, and an ordinary one.',
      'A vague criterion like “fast” cannot be tested. Rewrite it with a number before you build.',
      'Done means every criterion points at a passing test.',
    ],
    words: [
      { term: 'Given / When / Then', means: 'A way to write acceptance criteria: the setup, the action, and the result to check.' },
      { term: 'arrange, act, assert', means: 'The three parts of a test: set things up, do the action, check the result.' },
      { term: 'boundary value', means: 'A value at or just past the edge of a rule, where off-by-one bugs hide.' },
      { term: 'off-by-one error', means: 'A bug where a limit is one step wrong, such as < where <= was meant.' },
      { term: 'traceability', means: 'Being able to point from each requirement to the test that proves it.' },
    ],
    homework: {
      deed: 'Turn one story’s acceptance criteria into tests, edges included',
      how: '1. Take one slice from your SLICING.md (or the price filter from class).\n2. Write its criteria as Given / When / Then, three to five of them. Rewrite any vague one with a number.\n3. For every criterion, write at least one test in your project (Vitest, Jest or Node’s built-in test runner).\n4. For each limit, add a test at the edge and one just past it.\n5. Run the tests. Fix anything red.\n6. In the issue on your board, list each criterion with the name of the test that proves it.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'se303-8',
    title: 'Reviewing a Teammate’s Pull Request',
    minutes: 13,
    goals: [
      'Review a pull request in a sensible order: goal, correctness, safety, tests, then style',
      'Spot a real security hole in a small change',
      'Write review comments that are clear, labeled and kind',
    ],
    steps: [
      {
        say: 'So far you have opened pull requests. Today you review one. On a real team you review as much code as you write, often more.',
        board: {
          title: '8: Reviewing a Teammate’s Pull Request',
          lines: [
            'Read the goal before the code',
            'Correctness and safety before style',
            'Label each comment: blocking or not',
            'Be kind to the person, firm about the code',
          ],
        },
      },
      { say: 'Why review at all? Two people see more than one. And a review spreads knowledge: now two people understand this part of the code.' },
      {
        say: 'Go in this order. The big questions first, because a typo fix is wasted if the whole approach has to change.',
        board: {
          title: 'The Order of a Review',
          lines: [
            '1. The goal: read the issue and the description',
            '2. Does it work? Run it or read the tests',
            '3. Is it safe? Input, secrets, permissions',
            '4. Are there tests for the criteria?',
            '5. Design and names. Style is the linter’s job',
          ],
        },
      },
      { say: 'Your teammate Jo opened “Save inquiries to the database.” It is small. Read it slowly. Something here is dangerous.' },
      {
        say: 'Here is the heart of the change.',
        board: {
          title: 'Jo’s Pull Request',
          code: `app.post('/inquiry', async (req, res) => {
  const q = \`INSERT INTO inquiries
    VALUES ('\${req.body.email}',
            '\${req.body.msg}')\`;
  await db.run(q);
  res.send('ok');
});`,
        },
      },
      { say: 'The user’s words are pasted straight into the SQL. A message with a quote mark in it can rewrite the query. That is SQL injection.' },
      {
        check: {
          ask: 'What is the right fix for Jo’s query?',
          replies: ['Ask users not to type quote marks', 'Use a parameterized query with placeholders, so input is never run as SQL', 'Remove quote marks from the email only', 'Hide the error message'],
          right: 1,
          why: 'Placeholders like ? send the values apart from the SQL, so the database never treats them as code. It is on the OWASP Top 10 list for a reason, and it is a blocking comment.',
        },
      },
      { say: 'There’s more: no check that the email looks like an email, no test, and the name q says nothing. Those matter less. Label them that way.' },
      {
        say: 'Many teams label comments so the author knows what must change. One common style is called Conventional Comments.',
        board: {
          title: 'Labeled Comments',
          lines: [
            'issue (blocking): must change before merge',
            'suggestion: a better way, your call',
            'question: I don’t understand, please explain',
            'nit: tiny, optional',
            'praise: something done well, said out loud',
          ],
        },
      },
      { say: 'Comment on the code, never the coder. Not “you forgot”, but “this skips validation”. Ask real questions. Say what you’d do instead.' },
      {
        check: {
          ask: 'Which comment is the best one to leave?',
          replies: ['Obviously wrong.', 'Why would you do this?', 'issue: input goes straight into the SQL. Could we use db.run(sql, [email, msg]) instead?', 'nit: I would have written this differently.'],
          right: 2,
          why: 'It is labeled, says what the problem is, and offers a fix as a question. “Obviously” and “why would you” make it about the person, and the nit gives Jo nothing to act on.',
        },
      },
      { say: 'Speed matters too. Google’s published guide asks reviewers to answer within one working day. A pull request that waits a week goes stale.' },
      { pause: PAUSE },
      { say: 'Your turn. Write the review Jo will read: the injection, the missing test, and one smaller thing, each labeled.' },
      {
        code: {
          title: 'Review Jo’s Pull Request',
          kind: 'write',
          prompt: 'Write three review comments on Jo’s change, 50 to 150 words in all. One must be a blocking issue about the SQL. One must ask for a test. Label each comment, and stay kind.',
          starter: 'This is wrong. Fix it.',
          tests: [
            { name: '50 to 150 words', words: [50, 150] },
            { name: 'a comment labeled issue', uses: '\\bissue\\b', flags: 'i' },
            { name: 'names the SQL problem', uses: '\\b(injection|parameteri[sz]ed|placeholders?)\\b', flags: 'i' },
            { name: 'asks for a test', uses: '\\btests?\\b', flags: 'i' },
            { name: 'a smaller comment labeled nit, suggestion or question', uses: '\\b(nit|suggestion|question)\\b', flags: 'i' },
            { name: 'asks at least one question', count: '\\?', min: 1 },
            { name: 'no words that blame the person', lacks: '\\b(obviously|stupid|lazy|you forgot|terrible|why would you)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the blocking one: “issue (blocking): the email and message go straight into the SQL string, so a quote mark could change the query (SQL injection).”',
            'Offer the fix: placeholders, like db.run(sql, [email, msg]). Then ask for a test that saves a message with a quote mark in it.',
            'End with a nit or suggestion (a clearer name than q, or checking the email) and something kind.',
          ],
          solution: 'issue (blocking): the email and message go straight into the SQL string, so a message with a quote mark could change the query. That is SQL injection. Could we use placeholders instead, like db.run(sql, [email, msg])?\n\nissue: there is no test yet. Could you add one that saves a message containing a quote mark, and one for an empty email?\n\nsuggestion: q could be named insertInquiry, and we could check the email has an @ before saving.\n\npraise: nice, small, focused change. Thanks, Jo.',
          review: 'Look for: the blocking issue named and explained, a concrete fix, a request for a specific test, labels on every comment, and a tone about the code, not the person.',
          after: 'Jo knows exactly what must change, what is optional, and that you are on the same side.',
        },
      },
      { say: 'When you get a review, the same rules turn around. Thank them, fix or explain, and never take it personally. The code is shared.' },
      {
        note: {
          prompt: 'Write the order you will review in, and one sentence you will use when you must block someone’s pull request.',
          example: 'Goal, does it work, is it safe, tests, then names. “issue (blocking): this logs the password. Could we drop that field before logging?”',
        },
      },
      { say: 'Next time: two people changed the same lines. Merge conflicts, and keeping main green.' },
    ],
    recap: [
      'Review in order: the goal, does it work, is it safe, are there tests, then design and names.',
      'User input pasted into SQL is SQL injection. Use parameterized queries with placeholders.',
      'Label comments (issue, suggestion, question, nit, praise) so the author knows what must change.',
      'Comment on the code, not the coder, and answer reviews within a working day.',
    ],
    words: [
      { term: 'code review', means: 'A teammate reads a change before it merges, to catch problems and share knowledge.' },
      { term: 'SQL injection', means: 'An attack where input pasted into a query is run as SQL. Prevented with placeholders.' },
      { term: 'parameterized query', means: 'A query with placeholders such as ?, whose values are sent apart from the SQL.' },
      { term: 'blocking comment', means: 'A review comment that must be dealt with before the change can merge.' },
      { term: 'nit', means: 'A tiny, optional review comment, such as a small naming or spacing preference.' },
      { term: 'OWASP Top 10', means: 'A widely used list of the most common, serious security risks in web apps.' },
    ],
    homework: {
      deed: 'Review a real pull request with labeled comments, and log what I found',
      how: '1. Find a pull request to review: your teammate’s, a classmate’s, or one of your own from last week read as if a stranger wrote it.\n2. Read the issue and description first. Then run it or read its tests.\n3. Go down the order: works, safe (input, secrets, permissions), tests, then names.\n4. Leave at least three labeled comments on GitHub: one issue or question, one suggestion or nit, one praise.\n5. Copy your comments into REVIEWS.md with the link, and one line on what you’d check first next time.',
      link: 'https://google.github.io/eng-practices/review/reviewer/',
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'se303-9',
    title: 'Merge Conflicts and a Green Main',
    minutes: 13,
    goals: [
      'Read conflict markers and resolve a conflict by keeping both changes’ intent',
      'Keep a branch close to main so conflicts stay small',
      'Act fast when main breaks: revert first, then fix',
    ],
    steps: [
      {
        say: 'Two people, one file. Sooner or later you both change the same lines. Git can’t guess which you meant, so it asks you. That is a merge conflict.',
        board: {
          title: '9: Merge Conflicts and a Green Main',
          lines: [
            'Why conflicts happen',
            'Reading the markers',
            'Keep both intents, then run the tests',
            'Main stays green: revert first, fix second',
          ],
        },
      },
      { say: 'A conflict is not an error. It is git being honest. Two good changes met, and a human has to decide how they fit together.' },
      {
        say: 'This is what you see in the file. Three markers split it into your side and theirs.',
        board: {
          title: 'Conflict Markers',
          code: `<<<<<<< HEAD
  return '$' + price.toLocaleString('en-US');
=======
  return price + ' / month';
>>>>>>> main`,
        },
      },
      { say: 'Top half, down to the equals signs: your branch. Bottom half: what came in from main. You delete the markers and write what should be there.' },
      { say: 'The classic mistake is picking a side. Keep yours and the teammate’s “per month” silently vanishes. The right answer is usually both.' },
      {
        check: {
          ask: 'You resolved a conflict and the file looks right. What do you do before you push?',
          replies: ['Push at once, it looks fine', 'Run the tests and try the feature, because a clean-looking merge can still be wrong', 'Delete the other person’s tests', 'Ask git to pick a side next time'],
          right: 1,
          why: 'Two changes can each be right and still break when combined. The tests are how you know the merged code works, not just that it has no markers left.',
        },
      },
      {
        say: 'Better still, keep conflicts small. They grow with time apart from main.',
        board: {
          title: 'Keep Conflicts Small',
          lines: [
            'Short-lived branches: merge in a day or two',
            'Bring main into your branch every day',
            'Small pull requests, one slice each',
            'Talk: “I’m reworking the price code today”',
          ],
        },
      },
      {
        solve: {
          title: 'How far behind?',
          prompt: 'Your team merges about 6 pull requests into main each working day. You started your branch on Monday morning and have not pulled main since. It is now Thursday morning. About how many merges is your branch behind?',
          answer: 18,
          hints: [
            'Count the whole working days that passed: Monday, Tuesday, Wednesday.',
            '3 days × 6 merges a day.',
          ],
          solution: 'Monday, Tuesday and Wednesday are 3 full days. 3 × 6 = 18 merges your branch has not seen. Pulling main each morning keeps that number near 6, and conflicts small.',
          after: 'Eighteen changes you have never tested against. That is why long branches hurt.',
        },
      },
      { say: 'To bring main in: git switch to your branch, git fetch, then git merge origin/main or git rebase origin/main. Your team picks one. Ask which.' },
      {
        say: 'Now the bigger rule. Main must always work, because everyone builds on it. Teams call that keeping main green.',
        board: {
          title: 'When Main Breaks',
          lines: [
            'Branch protection: CI must pass to merge',
            'If main goes red anyway: stop merging',
            'Revert the bad commit first: git revert',
            'Then fix it calmly on a branch, with a test',
          ],
        },
      },
      { say: 'git revert makes a new commit that undoes an old one. History stays honest, nothing is erased, and main is green again in minutes.' },
      {
        check: {
          ask: 'Your merge turned main red and three teammates are blocked. What first?',
          replies: ['Spend the afternoon finding the root cause on main', 'Force-push an old version of main', 'Tell nobody and hope', 'Revert your merge so main is green, then fix it on a branch'],
          right: 3,
          why: 'Reverting unblocks everyone in minutes and erases nothing. A force-push rewrites history others already pulled. The root cause still gets found, just not while the whole team waits.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Here is a real conflict. You added commas; your teammate added “/ month” and a rule for missing prices. Keep all three.' },
      {
        code: {
          title: 'Resolve the Conflict',
          kind: 'js',
          prompt: para(
            'The comments show both sides of a conflict. Write `priceLabel(unit)` so it keeps every change, then delete the comment lines with the markers.',
            '• Your side: whole dollars with commas, like `$1,500` (round, then `toLocaleString(\'en-US\')`).\n\n• Their side: add `\' / month\'`, and when `price` is `null`, return `\'Call for price\'`.',
          ),
          starter: `// <<<<<<< HEAD (yours)
//   return '$' + Math.round(unit.price).toLocaleString('en-US');
// =======
//   if (unit.price === null) return 'Call for price';
//   return '$' + unit.price + ' / month';
// >>>>>>> main (theirs)

function priceLabel(unit) {
  return '$' + Math.round(unit.price).toLocaleString('en-US');
}

console.log(priceLabel({ price: 1500 }));
`,
          tests: [
            { name: 'commas and per month', run: 'priceLabel({ price: 1500 })', expect: '$1,500 / month' },
            { name: 'rounded to whole dollars', run: 'priceLabel({ price: 1234.6 })', expect: '$1,235 / month' },
            { name: 'small prices have no comma', run: 'priceLabel({ price: 950 })', expect: '$950 / month' },
            { name: 'a missing price', run: 'priceLabel({ price: null })', expect: 'Call for price' },
            { name: 'no conflict markers left', uses: '^(?![\\s\\S]*(<<<<<<<|=======|>>>>>>>))' },
          ],
          hints: [
            'Start with their guard: `if (unit.price === null) return \'Call for price\';`',
            'Then your formatting, with their ending added: `\'$\' + Math.round(unit.price).toLocaleString(\'en-US\') + \' / month\'`',
            'Delete all six comment lines at the top, markers and all.',
          ],
          solution: `function priceLabel(unit) {
  if (unit.price === null) return 'Call for price';
  return '$' + Math.round(unit.price).toLocaleString('en-US') + ' / month';
}

console.log(priceLabel({ price: 1500 }));
`,
          after: 'Both people’s work survived. That is what a good resolution looks like, and the tests prove it.',
        },
      },
      { say: 'Check your own work: search the whole repo for “<<<<<<<” before you commit. A forgotten marker breaks the build for everyone.' },
      {
        note: {
          prompt: 'Write your steps for a merge conflict, from the moment git reports it to the moment you push.',
          example: 'Read both sides. Ask what each person meant. Write code that keeps both. Delete the markers. Search for leftover markers. Run the tests. Try it. Commit, push.',
        },
      },
      { say: 'That is the practice unit. Next, on the job: your first week on a real team’s codebase.' },
    ],
    recap: [
      'A conflict means two changes touched the same lines. Keep both intents, not one side.',
      'After resolving, search for leftover markers and run the tests before you push.',
      'Short branches, main pulled in daily, and small pull requests keep conflicts small.',
      'If main breaks, stop merging and git revert first. Fix it on a branch, with a test.',
    ],
    words: [
      { term: 'merge conflict', means: 'When two changes touch the same lines and git needs a person to decide the result.' },
      { term: 'conflict markers', means: 'The <<<<<<<, ======= and >>>>>>> lines git writes to show both sides of a conflict.' },
      { term: 'rebase', means: 'Replaying your branch’s commits on top of the latest main, instead of merging main in.' },
      { term: 'git revert', means: 'A command that makes a new commit undoing an earlier one, without erasing history.' },
      { term: 'branch protection', means: 'Repo rules, such as requiring passing CI and a review, before anything merges to main.' },
      { term: 'green main', means: 'A main branch whose build and tests always pass, so everyone can build on it.' },
    ],
    homework: {
      deed: 'Make a merge conflict on purpose, resolve it, and protect my main branch',
      how: '1. In your capstone repo (or a new practice repo), make a branch and change one line of a file. Commit.\n2. Switch to main, change the same line differently, and commit.\n3. Merge the branch into main. Read the markers git writes.\n4. Resolve it so both changes’ intent survives. Search for leftover markers, run your tests, commit.\n5. On GitHub, turn on a rule for main (Settings, then Branches or Rulesets): require a pull request and passing checks. These rules are free on public repos; on a private repo with a free account they may need a paid plan, so make the practice repo public if you can, or just write down the rule you would set.\n6. Write three lines in CONFLICTS.md: what clashed, how you resolved it, and the rule you turned on.',
      link: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line',
    },
  },

  // ═════════════════════ Unit 3 · On the Job ═════════════════════

  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: 'se303-10',
    title: 'Your First Week on a Team’s Codebase',
    minutes: 13,
    goals: [
      'Find your way around a team’s repo: README, contributing guide, CI, recent pull requests',
      'Pick a sensible first issue and ship it within your first week',
      'Ask a question in team chat that gets a fast, useful answer',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Each lesson is a real case. Today: your first week as a junior engineer on a team that already has years of code.',
        board: {
          title: 'SE 303 · On the Job — 10: Your First Week',
          lines: [
            'The case: a new job, an old codebase',
            'Read the map: README, CONTRIBUTING, CI',
            'Learn the habits from merged pull requests',
            'A first small issue, shipped',
            'Asking good questions',
          ],
        },
      },
      { say: 'The case. You join a six-person team that makes booking software for hair salons. The repo is four years old and two hundred thousand lines.' },
      { say: 'Nobody reads all of it. Nobody expects you to. Your first week has one goal: get it running, learn how the team works, and ship one small change.' },
      {
        say: 'Start with the files written for newcomers. Most real repos have most of these.',
        board: {
          title: 'Read the Map',
          lines: [
            'README.md: what it is, how to run it',
            'CONTRIBUTING.md: branches, commits, reviews',
            '.github/workflows: what CI checks on every PR',
            'CODEOWNERS: who reviews which folders',
            'The last ten merged PRs: how they really work',
          ],
        },
      },
      { say: 'Get it running on your laptop on day one. If the README’s steps fail, write down where. Fixing those steps is a great first pull request.' },
      {
        check: {
          ask: 'The setup steps in the README fail at step 4 on your laptop. What is the most useful thing to do?',
          replies: ['Ask for help, then fix the README so the next person doesn’t hit it', 'Quietly work around it and move on', 'Rewrite the build system', 'Wait for someone to notice'],
          right: 0,
          why: 'You are the only person who sees the repo with fresh eyes. A fixed README helps every future hire, and it is a safe first change that teaches you the pull request flow.',
        },
      },
      {
        say: 'Then pick your first real issue. Many teams tag starter work “good first issue”. Choose small and clear over big and impressive.',
        board: {
          title: 'A Good First Issue',
          lines: [
            'Small: a day or two at most',
            'Clear: you can say what done looks like',
            'Touches one area, so you learn it well',
            'Has a test you can add',
          ],
        },
      },
      { say: 'And some care from day one. You may get access to real customer data. Use only what the task needs. Never copy it to your own laptop or a chatbot.' },
      { say: 'Most teams give new people a test database with fake data, and production access to only a few. That is not distrust. It is the standard.' },
      { say: 'Now, questions. You will have many. The skill is asking in a way that is quick to answer, and that shows you tried first.' },
      {
        say: 'A good question in team chat has four parts.',
        board: {
          title: 'Asking a Good Question',
          lines: [
            'What you are trying to do',
            'What you tried, and what happened (the exact error)',
            'Your best guess',
            'A specific question, and what you will do meanwhile',
          ],
        },
      },
      {
        check: {
          ask: 'You have been stuck for 20 minutes on a test that fails only on your machine. What now?',
          replies: ['Keep going alone for two more days', 'Post in the team channel: the goal, what you tried, the exact error, and your guess', 'Message the CTO directly', 'Skip the test'],
          right: 1,
          why: 'Twenty minutes of honest trying, then a clear question, is what teams want. Stuck for days costs far more than a teammate’s two minutes. Ask in the team channel so the answer helps others too.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the message to the team channel about that failing test. Make it easy to answer.' },
      {
        code: {
          title: 'Ask the Team a Good Question',
          kind: 'write',
          prompt: 'Write a message to your team’s chat channel, 50 to 120 words. A test, `booking.test.js`, fails on your laptop but passes in CI. Say what you are trying to do, what you tried, the exact error, your guess, and one specific question.',
          starter: 'hey my test is broken, can someone help??',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'names the test file', uses: 'booking\\.test\\.js' },
            { name: 'says what you tried', uses: '\\b(tried|I ran|ran|checked|reinstalled)\\b', flags: 'i' },
            { name: 'quotes the error', uses: '\\b(error|expected|received|failed with)\\b', flags: 'i' },
            { name: 'gives your guess', uses: '\\b(guess|think|suspect|might be|maybe|could be)\\b', flags: 'i' },
            { name: 'ends with a specific question', count: '\\?', min: 1, max: 2 },
          ],
          hints: [
            'Start with the goal: “I’m working on issue 412, the reminder time fix.”',
            'Then what happened: the test name, the exact error line, and that CI passes. Then what you tried: a fresh npm install, running only that test.',
            'Finish with your guess (time zone? Node version?) and one question someone can answer in a minute.',
          ],
          solution: 'Hi all, I’m working on issue 412, the reminder time fix. booking.test.js fails on my laptop but passes in CI. The error is: expected "09:00", received "14:00". I tried a fresh npm install and ran only that test, same result. My guess is a time zone setting, since my laptop is set to Eastern time and the difference is five hours. Does CI run with TZ set to UTC, and should I set that locally too? Meanwhile I’ll keep going on the parts that don’t need the test.',
          review: 'Look for: the goal, the exact error, what was tried, a guess, and one question that can be answered quickly.',
          after: 'Someone will answer that in one line, because you already did the hard part. And you guessed right: CI usually runs in UTC.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would spend your first week on a team with a big, old codebase, and why you would aim small.',
          look: ['README', 'run', 'pull requests', 'small', 'first issue', 'ask'],
          model: 'Get it running from the README and fix the README where it is wrong. Read the contributing guide, the CI setup and recent merged pull requests to learn the habits. Then ship one small, clear issue with a test. Small, because the first change teaches you the whole flow, and finishing builds trust.',
        },
      },
      { say: 'Next time: a customer writes in. Something is broken, and they are not happy.' },
    ],
    recap: [
      'Start with the newcomer files: README, CONTRIBUTING, the CI workflows, CODEOWNERS, recent merged PRs.',
      'Get it running on day one, and fix the setup steps where they fail.',
      'Pick a small, clear first issue with a test, and ship it in your first week.',
      'Ask well: the goal, what you tried, the exact error, your guess, one question.',
    ],
    words: [
      { term: 'onboarding', means: 'How a new person learns a team’s code, tools and habits in their first weeks.' },
      { term: 'CONTRIBUTING.md', means: 'A repo file that says how to propose changes: branches, commits, reviews, tests.' },
      { term: 'CODEOWNERS', means: 'A GitHub file that names who must review changes in each part of the repo.' },
      { term: 'good first issue', means: 'A label for small, clear tasks that suit someone new to a project.' },
      { term: 'production', means: 'The live system real customers use, as opposed to your laptop or a test copy.' },
    ],
    homework: {
      deed: 'Get an open-source project running and write my first-week notes on it',
      how: '1. Pick a real open-source project you use or like on GitHub (a small one is fine). Search its issues for the label “good first issue”.\n2. Read its README and CONTRIBUTING.md, and look at its .github/workflows folder and its last five merged pull requests.\n3. Clone it and get it running, or its tests passing, on your own computer. Write down every step that failed.\n4. In FIRST-WEEK.md, write: what the project does, how its team works (branches, reviews, CI), one good first issue you could take, and one question you would ask, written the four-part way.\n5. If a setup step was wrong, open a small pull request fixing the docs, following their guide.',
      link: 'https://opensource.guide/how-to-contribute/',
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: 'se303-11',
    title: 'A Bug Report from a Customer',
    minutes: 14,
    goals: [
      'Triage a bug: reproduce it, rate its severity, and decide its priority',
      'Write a bug ticket a teammate can act on without asking you anything',
      'Reply to an upset customer honestly, without blame or false promises',
    ],
    steps: [
      {
        say: 'Today’s case arrives by email on a Tuesday morning. A customer is upset, and the support team has passed it to you.',
        board: {
          title: '11: A Bug Report from a Customer',
          lines: [
            'The case: “appointments at the wrong time!”',
            'Reproduce before you fix',
            'Severity and priority',
            'The ticket, the test, the fix',
            'The reply to the customer',
          ],
        },
      },
      { say: 'Rosa runs a salon in Denver. She writes: “Since yesterday my online bookings show an hour late. Two clients came at the wrong time!”' },
      { say: 'First, reproduce it. A bug you can’t make happen is a bug you can’t prove you fixed. Ask what you need, or find it in the logs.' },
      {
        say: 'Gather the facts, then try to make it happen yourself.',
        board: {
          title: 'Reproduce It',
          lines: [
            'When did it start? “Since yesterday”',
            'What changed then? Check the latest release',
            'Who sees it? One salon, or every salon in a zone?',
            'Steps, browser, time zone, account',
            'Make it happen on a test copy, not on hers',
          ],
        },
      },
      { say: 'You find it. Yesterday’s release changed how times are shown. Salons in Mountain time see them an hour off. That is a regression: it used to work.' },
      {
        say: 'Now triage. Two separate questions. How bad is it, and how soon do we fix it?',
        board: {
          title: 'Severity and Priority',
          lines: [
            'Severity: how bad the harm is when it happens',
            'Priority: how soon we fix it, against other work',
            'Security holes and lost data: drop everything',
            'Blocks work for many: fix today',
            'Cosmetic: schedule it',
          ],
        },
      },
      {
        check: {
          ask: 'A typo on the About page, and wrong appointment times for every salon in one time zone. Which is true?',
          replies: ['Both are the same priority', 'The times bug is high severity and high priority; the typo is low on both', 'The typo first, because it is quicker', 'Neither should be fixed until next sprint'],
          right: 1,
          why: 'Wrong times send real people to the wrong place and cost salons money. A typo harms nobody. Quick does not mean urgent: urgent comes from harm.',
        },
      },
      { say: 'Write the ticket so anyone could pick it up: a title that says what is wrong, steps to reproduce, expected, actual, who is affected, and since when.' },
      { say: 'Then fix it the way unit two taught. A failing test that shows the bug first, then the fix, then a review. The test stops it coming back.' },
      { pause: PAUSE },
      { say: 'Here is a robot’s first pass at triage. Many teams use rules like these to sort the incoming queue. Write it.' },
      {
        code: {
          title: 'Sort the Bug Queue',
          kind: 'js',
          prompt: para(
            'Write `priorityOf(bug)`, returning `\'P1\'`, `\'P2\'` or `\'P3\'`:',
            '• `\'P1\'` if it is a `security` bug, or causes `dataLoss`, or `blocksWork` for 10 or more `customers`\n\n• `\'P2\'` if it `blocksWork` for fewer\n\n• `\'P3\'` for everything else',
            'Then write `triage(bugs)`: the bugs’ `id`s, P1 first, then P2, then P3. Within the same priority, more `customers` first.',
          ),
          starter: `const bugs = [
  { id: 'typo', customers: 300, blocksWork: false },
  { id: 'times', customers: 41, blocksWork: true },
  { id: 'export', customers: 2, blocksWork: true },
  { id: 'leak', customers: 1, security: true },
];

function priorityOf(bug) {
  return 'P3';
}

function triage(bugs) {
  return bugs.map((b) => b.id);
}

console.log(triage(bugs));
`,
          tests: [
            { name: 'a security bug is P1, however few', run: 'priorityOf(bugs[3])', expect: 'P1' },
            { name: 'blocks work for many: P1', run: 'priorityOf(bugs[1])', expect: 'P1' },
            { name: 'blocks work for a few: P2', run: 'priorityOf(bugs[2])', expect: 'P2' },
            { name: 'cosmetic, however many: P3', run: 'priorityOf(bugs[0])', expect: 'P3' },
            { name: 'lost data is P1', run: "priorityOf({ id: 'x', customers: 1, dataLoss: true })", expect: 'P1' },
            { name: 'exactly 10 customers blocked is P1', run: "priorityOf({ id: 'x', customers: 10, blocksWork: true })", expect: 'P1' },
            { name: 'the sorted queue', run: 'triage(bugs)', expect: ['times', 'leak', 'export', 'typo'] },
          ],
          hints: [
            "P1 first: `if (bug.security || bug.dataLoss || (bug.blocksWork && bug.customers >= 10)) return 'P1';`",
            "Then `if (bug.blocksWork) return 'P2';` and finally `return 'P3';`",
            'Sort a copy: `[...bugs].sort((a, b) => priorityOf(a).localeCompare(priorityOf(b)) || b.customers - a.customers).map((b) => b.id)`',
          ],
          solution: `const bugs = [
  { id: 'typo', customers: 300, blocksWork: false },
  { id: 'times', customers: 41, blocksWork: true },
  { id: 'export', customers: 2, blocksWork: true },
  { id: 'leak', customers: 1, security: true },
];

function priorityOf(bug) {
  if (bug.security || bug.dataLoss || (bug.blocksWork && bug.customers >= 10)) return 'P1';
  if (bug.blocksWork) return 'P2';
  return 'P3';
}

function triage(bugs) {
  return [...bugs]
    .sort((a, b) => priorityOf(a).localeCompare(priorityOf(b)) || b.customers - a.customers)
    .map((b) => b.id);
}

console.log(triage(bugs));
`,
          after: 'Three hundred people saw the typo, and it still comes last. Harm sets priority, not volume.',
        },
      },
      {
        say: 'Last, Rosa. She needs to hear from a person, soon, in plain words.',
        board: {
          title: 'Replying to the Customer',
          lines: [
            'Thank her and say you are sorry it happened',
            'What went wrong, in plain words, no blame',
            'What you are doing, and when she will hear next',
            'What she can do meanwhile',
            'No promise you can’t keep',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the reply to Rosa?',
          replies: ['This was the new developer’s fault.', 'It will never happen again.', 'A change we made shifted your times an hour. I’ll update you by 3 pm today.', 'Works on my machine.'],
          right: 2,
          why: 'It is honest, plain and specific, and it promises only an update at a time you control. Blaming a person is wrong and unkind, and “never again” is a promise nobody can keep.',
        },
      },
      { say: 'Your turn. Write the reply to Rosa.' },
      {
        code: {
          title: 'Reply to Rosa',
          kind: 'write',
          prompt: 'Write a reply to Rosa, 60 to 140 words. Apologize, explain what went wrong in plain words, say what you are doing and when she will hear next, and suggest what she can do meanwhile. No blame, no jargon, no “never again”.',
          starter: 'Hi Rosa, this was caused by a timezone regression in the datetime serialization. Should be fine soon.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'apologizes', uses: '\\b(sorry|apologi[sz]e)\\b', flags: 'i' },
            { name: 'gives a time she will hear next', uses: '\\b(by|before)\\s+(\\d{1,2}(:\\d\\d)?\\s*(am|pm)|noon|tomorrow|today|end of (the )?day)', flags: 'i' },
            { name: 'suggests what she can do meanwhile', uses: '\\b(meanwhile|in the meantime|until then|for now)\\b', flags: 'i' },
            { name: 'no jargon', lacks: '\\b(regression|serializ\\w*|timezone offset|UTC|deploy\\w*|datetime)\\b', flags: 'i' },
            { name: 'no blame and no “never”', lacks: '\\b(fault|never|blame)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks and a real apology: two clients came at the wrong time, and that cost her.',
            'Explain plainly: a change yesterday shifted online booking times by one hour for salons in Mountain time. Then: a fix is being tested, and you will update her by a set time today.',
            'Meanwhile: she can check the booking times by phone or text clients today’s times, and you can send her a list of the affected bookings.',
          ],
          solution: 'Hi Rosa,\n\nThank you for telling us, and I’m sorry. Two clients arriving at the wrong time is a real cost to you.\n\nA change we made yesterday shifted online booking times by one hour for salons in Mountain time. Your bookings themselves are safe; only the time shown was wrong. A fix is being tested now, and I’ll write to you by 3 pm today, whether or not it is live yet.\n\nIn the meantime, I’ve attached a list of your bookings for this week with the correct times, so you can confirm them with clients.\n\nThank you for your patience,\nSam',
          review: 'Look for: a real apology, the cause in plain words, a promise of an update at a set time rather than a promise of a result, practical help meanwhile, and no blame.',
          after: 'Customers forgive bugs. They don’t forgive silence or spin. That email keeps Rosa a customer.',
        },
      },
      {
        note: {
          prompt: 'Write the fields of a bug ticket a teammate could act on without asking you a single question.',
          example: 'Title: booking times one hour late in Mountain time. Steps. Expected. Actual. Who: 41 salons. Since: release 2.7.0, Monday. Severity: high. Logs and a screenshot.',
        },
      },
      { say: 'Next time the bug is bigger: the whole site is down, and everyone is watching.' },
    ],
    recap: [
      'Reproduce before you fix: when it started, what changed, who sees it, the exact steps.',
      'Severity is how bad the harm is; priority is how soon. Harm sets priority, not how many noticed.',
      'A ticket has a clear title, steps, expected, actual, who is affected and since when.',
      'Reply to the customer fast and plainly: sorry, what happened, what next and when, no blame.',
    ],
    words: [
      { term: 'triage', means: 'Sorting incoming problems by how bad and how urgent they are, to decide what comes first.' },
      { term: 'reproduce', means: 'Make a bug happen again on purpose, by following exact steps, so you can study and test it.' },
      { term: 'regression', means: 'A bug in something that used to work, usually caused by a recent change.' },
      { term: 'severity', means: 'How much harm a bug does when it happens.' },
      { term: 'priority', means: 'How soon a bug should be fixed, compared with everything else waiting.' },
      { term: 'steps to reproduce', means: 'The exact actions, in order, that make a bug happen, written in a ticket.' },
    ],
    homework: {
      deed: 'Write a real bug report, with steps to reproduce, for an app I use',
      how: '1. Find a real bug in an app or website you use: something wrong, confusing or broken. (Your own capstone counts.)\n2. Reproduce it twice, writing the exact steps as you go.\n3. Write the report: a clear title, steps, expected, actual, your device and browser, how often, and a screenshot.\n4. Rate it: severity (harm) and priority (how soon), with one line why.\n5. Send it through the product’s real channel (its feedback form, support email, or GitHub Issues for open source), or file it on your own board.\n6. Keep a copy in BUG-REPORT.md.',
      link: 'https://developer.mozilla.org/en-US/docs/MDN/Community/Issues',
    },
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: 'se303-12',
    title: 'When Production Breaks',
    minutes: 14,
    goals: [
      'Run the first hour of an incident: stop the harm first, find the cause later',
      'Write a status update customers can understand',
      'Write a blameless postmortem with a timeline and action items',
    ],
    steps: [
      {
        say: 'Today’s case is every engineer’s Friday fear. You release at 4 pm. By 4:10, nobody can book an appointment. This is an incident.',
        board: {
          title: '12: When Production Breaks',
          lines: [
            'The case: bookings fail after a release',
            'Roles: who leads, who talks, who fixes',
            'Mitigate first: roll back or turn the flag off',
            'Tell customers, on a schedule',
            'The blameless postmortem',
          ],
        },
      },
      { say: 'At 4:10 the monitoring alert fires: errors on the booking page jumped from almost none to one in three. Your phone buzzes. Breathe.' },
      {
        say: 'Real teams give each person one job in an incident, so nobody talks over anybody.',
        board: {
          title: 'Incident Roles',
          lines: [
            'Incident lead: decides, keeps the timeline',
            'Communicator: updates customers and the company',
            'Responders: investigate and fix',
            'On a small team, one person may wear two hats',
          ],
        },
      },
      { say: 'The first rule: stop the harm before you understand it. You learned the tools in SE 302 and lesson four: roll back, or turn the flag off.' },
      {
        check: {
          ask: 'Bookings started failing right after your release. You don’t know why yet. What first?',
          replies: ['Debug in production until you find the cause', 'Wait to see if it goes away', 'Ship a quick guess at a fix', 'Roll back to the last good version, then investigate'],
          right: 3,
          why: 'Rolling back stops the harm in minutes with a version you know works. Debugging live or shipping a guess keeps customers broken, and can make it worse.',
        },
      },
      { say: 'At 4:18 you start the rollback to version 2.8.0. At 4:26 the error rate is back to normal. Now customers need to hear from you.' },
      {
        say: 'Status updates go out on a schedule, even when there is nothing new. Silence is what makes customers angry.',
        board: {
          title: 'A Status Update',
          lines: [
            'What customers see, in their words',
            'What we are doing about it',
            'When the next update comes',
            'No guesses about the cause yet',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Your turn to be the communicator. Write the first update for the status page, at 4:15, while the rollback is starting.' },
      {
        code: {
          title: 'Write the Status Update',
          kind: 'write',
          prompt: 'Write the 4:15 pm status-page update, 35 to 90 words. Say what customers are seeing, that the team is working on it, and when the next update comes. Plain words, no guessing at causes, no blame.',
          starter: 'We are aware of an issue.',
          tests: [
            { name: '35 to 90 words', words: [35, 90] },
            { name: 'says what customers see: booking', uses: '\\bbook\\w*', flags: 'i' },
            { name: 'says the team is working on it', uses: '\\b(working|investigating|rolling back|restoring|fixing)\\b', flags: 'i' },
            { name: 'gives the time of the next update', uses: '\\b(next update|update you|update again|another update)\\b[^.]*\\b(by|at|in)\\b', flags: 'i' },
            { name: 'no guesses or blame', lacks: '\\b(probably|we think|fault|blame|bug in|developer)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with what customers see: since about 4 pm, many online bookings fail with an error.',
            'Then what you are doing: the team is restoring the previous version. Say what still works, such as existing appointments.',
            'Finish with the next update: “Next update by 4:45 pm, or sooner if it is fixed.”',
          ],
          solution: 'Investigating, 4:15 pm: Since about 4:00 pm, many attempts to book an appointment online are failing with an error. Existing appointments are not affected. Our team is working on it now and is restoring the previous version of the booking system. We are sorry for the trouble. Next update by 4:45 pm, or sooner if it is fixed.',
          review: 'Look for: the customer’s view first, what is safe, action under way, a fixed time for the next update, and nothing guessed.',
          after: 'Short, calm and honest. Customers can plan around that.',
        },
      },
      { say: 'Monday, with everyone rested, comes the postmortem. It is blameless: we ask what in the system let a good person make this mistake.' },
      {
        say: 'A postmortem has a standard shape.',
        board: {
          title: 'The Postmortem',
          lines: [
            'Summary and impact: who, how many, how long',
            'Timeline, minute by minute',
            'Root cause: ask “why?” until you reach the system',
            'What went well, what went badly',
            'Action items, each with an owner and a date',
          ],
        },
      },
      {
        solve: {
          title: 'How long were customers hurt?',
          prompt: 'The timeline: 4:02 pm the release goes live. 4:10 the alert fires. 4:18 the rollback starts. 4:26 the error rate is back to normal. Bookings were failing from the moment the release went live. For how many minutes were customers affected?',
          answer: 24,
          unit: 'minutes',
          hints: [
            'Impact starts when the release went live, not when the alert fired.',
            'From 4:02 to 4:26.',
          ],
          solution: 'Customers were hurt from 4:02, when the release went live, until 4:26, when errors returned to normal: 24 minutes. Eight of those were before anyone knew: that gap is an action item too.',
          after: 'Twenty-four minutes, eight of them unseen. The postmortem asks how to shrink both numbers.',
        },
      },
      { say: 'Ask why five times. Why did bookings fail? A field was renamed. Why wasn’t it caught? No test covered old saved data. Why? And so on, to the system.' },
      {
        check: {
          ask: 'Which is a good postmortem action item?',
          replies: ['Be more careful next time', 'Sam must double-check his code', 'Add a test that loads last month’s real-shaped booking data in CI. Owner: Priya, by Friday', 'Never release on Fridays again, forever'],
          right: 2,
          why: 'It changes the system, has an owner and a date, and can be checked. “Be careful” changes nothing, naming a person is blame, and “never, forever” is a rule nobody keeps.',
        },
      },
      { say: 'One more duty. If personal data is ever exposed, every U.S. state has a breach notification law. Tell your security and legal team at once.' },
      {
        explain: {
          ask: 'Explain why a team rolls back before it understands the bug, and why its postmortem is blameless.',
          look: ['harm', 'roll back', 'minutes', 'system', 'blame', 'honest'],
          model: 'Rolling back stops the harm in minutes with a version we know works, and the cause can be found calmly afterward. The postmortem is blameless because people hide mistakes when they fear blame, and then nothing gets fixed. Asking what in the system allowed it leads to changes that work.',
        },
      },
      { say: 'Next time: the manager wants one more thing in this sprint. Scope, estimates, and saying no well.' },
    ],
    recap: [
      'In an incident, stop the harm first: roll back or turn the flag off. Find the cause later.',
      'Give each person one role: a lead, a communicator, responders.',
      'Update customers on a schedule, in plain words, with the time of the next update.',
      'A blameless postmortem has impact, a timeline, a root cause, and action items with owners.',
    ],
    words: [
      { term: 'incident', means: 'An unplanned problem that harms a live service, handled urgently by the team.' },
      { term: 'mitigate', means: 'Reduce the harm right now, such as by rolling back, before the full fix.' },
      { term: 'status page', means: 'A public page where a company tells customers about outages and updates.' },
      { term: 'postmortem', means: 'A written review after an incident: what happened, why, and what will change.' },
      { term: 'blameless', means: 'Looking for what in the system allowed a mistake, not for a person to punish.' },
      { term: 'root cause', means: 'The deepest reason a problem happened, found by asking why again and again.' },
      { term: 'time to restore', means: 'How long from when the harm began until the service worked again.' },
    ],
    homework: {
      deed: 'Read a real public postmortem and write a one-page postmortem of my own',
      how: '1. Read one real public postmortem: search for a company’s “incident report” or “post-incident review” (GitHub, Cloudflare and Atlassian publish them).\n2. Write down its timeline, its root cause, and two action items.\n3. Now write your own short postmortem in POSTMORTEM.md for a real problem you had: a broken deploy of your capstone, a lost file, a missed bill. Summary, impact, timeline, root cause (ask why five times), what went well, and two action items with dates.\n4. Do one action item this week, and tick it off.',
      link: 'https://sre.google/sre-book/postmortem-culture/',
    },
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: 'se303-13',
    title: 'When the Manager Adds Scope',
    minutes: 14,
    goals: [
      'Work out whether new work fits a sprint, using the team’s velocity',
      'Offer real options: swap, slice thinner, or move the date',
      'Raise a legal or ethical concern about a feature, plainly and early',
    ],
    steps: [
      {
        say: 'Last case of the unit. Mid-sprint, Dana, the product manager, writes: “Can we squeeze text reminders into this sprint? Sales promised it.”',
        board: {
          title: '13: When the Manager Adds Scope',
          lines: [
            'The case: “just one more thing” mid-sprint',
            'Does it fit? Velocity and capacity',
            'Options, not a flat no',
            'Speak up about legal and ethical risks',
            'Write the reply',
          ],
        },
      },
      { say: 'This happens on every team. Dana is not the villain. Sales made a promise, and she is trying to keep a customer. Your job is to help her decide well.' },
      { say: 'First, numbers. Velocity is how many story points the team finishes in a sprint, on average. Use the last few sprints, not your hopes.' },
      {
        say: 'Here are the team’s numbers.',
        board: {
          title: 'Does It Fit?',
          lines: [
            'Last three sprints: 21, 18 and 24 points done',
            'This sprint’s commitment: 19 points',
            'Text reminders, estimated: 5 points',
            'Average velocity = capacity for this sprint',
          ],
        },
      },
      {
        solve: {
          title: 'How far over?',
          prompt: 'The team finished 21, 18 and 24 points in its last three sprints. Use the average as this sprint’s capacity. The sprint already holds 19 points of work. If the 5-point text-reminder story is added, by how many points does the sprint go over capacity?',
          answer: 3,
          unit: 'points',
          hints: [
            'Average velocity: (21 + 18 + 24) ÷ 3.',
            'Capacity is 21. The new total is 19 + 5 = 24.',
          ],
          solution: '(21 + 18 + 24) ÷ 3 = 63 ÷ 3 = 21 points of capacity. 19 + 5 = 24 points. 24 − 21 = 3 points over.',
          after: 'Three points over. That is the fact Dana needs. Not “we’re busy”, but a number.',
        },
      },
      { say: 'Check the estimate too. If the 5 points came from sales, not from the people who will build it, ask the team to size it first.' },
      { say: 'Points are a rough measure, not a promise. But a sprint planned over capacity is the most common way teams miss dates, burn out and skip tests.' },
      {
        say: 'So don’t answer yes or no. Give options, each with its cost, and let the person who owns the priorities choose.',
        board: {
          title: 'Real Options',
          lines: [
            'Swap: add reminders, take out 3+ points of other work',
            'Slice thinner: email reminders now, texts next sprint',
            'Move the date: texts in the next sprint',
            'Never the hidden option: skip tests, work nights',
          ],
        },
      },
      {
        check: {
          ask: 'Which reply to Dana is most useful?',
          replies: ['No, the sprint is full.', 'Sure, we’ll make it work somehow.', 'It puts us 3 points over. Swap out a story, or ship email reminders first?', 'Ask the team lead, not me.'],
          right: 2,
          why: 'It gives the fact, offers real options, and hands the choice to the person who owns priorities. A flat no blocks her; “somehow” quietly means late work or skipped tests.',
        },
      },
      { say: 'Now the feature itself. In the U.S., automated texts fall under a federal law, the TCPA. Customers must agree first, and be able to reply STOP.' },
      { say: 'You are not the lawyer. But you are often the first to see the risk. Say it early, in writing, and ask who checks it. That is part of the job.' },
      {
        say: 'The professional codes say the same. The ACM Code of Ethics asks engineers to avoid harm and respect privacy.',
        board: {
          title: 'Raising a Concern',
          lines: [
            'Say what you noticed, plainly',
            'Say why it matters: users, law, trust',
            'Suggest a fix: an opt-in checkbox, a STOP reply',
            'Ask who decides, and write it down',
          ],
        },
      },
      {
        check: {
          ask: 'You think the text feature might break a consent rule. What should you do?',
          replies: ['Build it and say nothing, it’s not your call', 'Refuse to work, without explaining', 'Tell Dana, suggest opt-in and a STOP reply, and ask who checks it with legal', 'Post about it publicly online'],
          right: 2,
          why: 'Raising it early, plainly and with a fix is what a professional does. Legal makes the final call, but they can only check what someone tells them about.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the reply to Dana: the numbers, two options, and the consent concern.' },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a reply to Dana, 70 to 150 words. Say the sprint would be 3 points over, offer at least two options, raise the consent concern about text messages with a fix, and end with a question she can answer.',
          starter: 'Sorry Dana, we can’t, the sprint is full.',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'gives the number', uses: '\\b(3|three) points?\\b', flags: 'i' },
            { name: 'offers options', uses: '\\b(option|or we could|alternatively|either)\\b', flags: 'i' },
            { name: 'raises consent', uses: '\\b(consent|opt[- ]?in|agree)\\w*', flags: 'i' },
            { name: 'suggests checking with legal or a lawyer', uses: '\\b(legal|lawyer|counsel|compliance)\\b', flags: 'i' },
            { name: 'ends with a question', uses: '\\?\\s*(\\n.*)?$' },
            { name: 'no hidden option', lacks: '\\b(skip (the )?tests|work (the )?(nights|weekend)|somehow)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the fact: adding the 5-point reminder story puts the sprint 3 points over what we usually finish.',
            'Two options: swap out the 3-point export story, or ship email reminders now and texts next sprint.',
            'Then the concern: texts need customers to opt in first; suggest a checkbox and a STOP reply, and ask who checks it with legal. End with a question.',
          ],
          solution: 'Hi Dana, thanks for the heads-up. Adding text reminders (about 5 points) puts this sprint 3 points over what we usually finish. Two options: we swap out the 3-point export story and do reminders now, or we ship email reminders this sprint and texts next sprint.\n\nOne concern before we build texts: in the U.S., automated texts need the customer’s consent first. I’d suggest an opt-in checkbox at booking and a STOP reply that works. Could someone check the wording with legal before we launch?\n\nWhich option works better for the customer?',
          review: 'Look for: the number, real options with costs, the consent concern with a practical fix, a request for legal review, and a clear question.',
          after: 'Dana can forward that to sales as it stands. You protected the team, the customer and the company in one message.',
        },
      },
      {
        note: {
          prompt: 'Write how you will answer the next “can we just add one more thing?”, at work or in your own life.',
          example: 'Give the number: how far over it puts us. Offer two options: swap something out, or a thinner first version. Name any risk. Ask them to choose.',
        },
      },
      { say: 'That is the job unit. Next, your own project: one real sprint on your capstone, planned, built, checked and shown.' },
    ],
    recap: [
      'Velocity is the average points finished in recent sprints. Use it to see if new work fits.',
      'Offer options with costs: swap, slice thinner, or move the date. Never the hidden one.',
      'In the U.S., automated texts need the customer’s consent first (the TCPA). Raise such risks early.',
      'Raise a concern plainly: what, why it matters, a fix, and who decides, in writing.',
    ],
    words: [
      { term: 'scope creep', means: 'New work added to a plan after it was agreed, often a little at a time.' },
      { term: 'velocity', means: 'The average number of story points a team finishes in a sprint.' },
      { term: 'capacity', means: 'How much work a team can take on in a sprint, based on velocity and who is out.' },
      { term: 'trade-off', means: 'A choice where gaining one thing costs another.' },
      { term: 'opt-in', means: 'A user actively agreeing to something, such as getting texts, before it starts.' },
      { term: 'TCPA', means: 'The U.S. Telephone Consumer Protection Act, which limits automated calls and texts without consent.' },
      { term: 'ACM Code of Ethics', means: 'The computing profession’s code of conduct: avoid harm, be honest, respect privacy.' },
    ],
    homework: {
      deed: 'Work out my real weekly capacity and answer one “add more” request with options',
      how: '1. Look back at the last three weeks of your capstone or any project: count how many tasks (or points) you actually finished each week.\n2. Average them. That is your capacity. Write it at the top of CAPACITY.md.\n3. List what is planned for next week. Is it over capacity? By how much?\n4. Take one real “can you also…” request in your life (work, school, home, a friend) and answer it with a number and two options, in writing.\n5. Read the ACM Code of Ethics summary and note one principle that fits your capstone.',
      link: 'https://www.acm.org/code-of-ethics',
    },
  },

  // ═════════════════════ Unit 4 · Your Project ═════════════════════

  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: 'se303-14',
    title: 'Plan Your Sprint',
    minutes: 13,
    goals: [
      'Write a one-sentence sprint goal for version 1.1 of your capstone',
      'Fill a one-week sprint to your real capacity, in priority order',
      'Set up the board, the reviewer and the test user before you start',
    ],
    steps: [
      {
        say: 'Your project unit. For four lessons you run one real, one-week sprint on your own capstone, the way a team does, and you ship version 1.1.',
        board: {
          title: 'SE 303 · Your Project — 14: Plan Your Sprint',
          lines: [
            'The project: one real sprint, version 1.1',
            '14 plan · 15 build · 16 check · 17 ship and show',
            'A sprint goal in one sentence',
            'Stories that fit your real capacity',
            'A reviewer and a test user, lined up',
          ],
        },
      },
      { say: 'No capstone yet? Use the default from lesson one, the rental listings page. Everything here works the same on any small web app.' },
      { say: 'Start from what you already have: the version-two list from lesson five, the slices from lesson six, and your capacity from lesson thirteen.' },
      {
        say: 'First, the sprint goal. One sentence, about an outcome for a user, not a list of tasks.',
        board: {
          title: 'A Sprint Goal',
          lines: [
            'One sentence, about users',
            'Weak: “do stories 4, 7 and 9”',
            'Strong: “Renters can filter by price and bedrooms”',
            'Every story you pick should serve it',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best sprint goal?',
          replies: ['Work hard on the app this week', 'Finish issues 12, 15 and 18', 'A renter on a phone can find and ask about a unit in under a minute', 'Refactor everything'],
          right: 2,
          why: 'It names a user, an outcome and a number you can check at the end. The others are effort, a task list, or a wish.',
        },
      },
      { say: 'Next, fill the sprint. Go down the backlog in priority order. Take a story if it still fits. If not, skip it and look at the next.' },
      { say: 'Don’t plan to your best week. Plan to your average, and leave a little room for the surprises that every real week brings.' },
      { say: 'And hold every story up to the goal. A story that doesn’t serve it waits for a later sprint, however fun it is.' },
      {
        say: 'Before day one, line up the people. A team sprint needs other eyes.',
        board: {
          title: 'Line Up Before Day One',
          lines: [
            'A reviewer for your pull requests',
            'A test user for lesson sixteen: someone real',
            'The board: a milestone “v1.1”, one issue a story',
            'Each issue: criteria, estimate, done when',
          ],
        },
      },
      { say: 'No teammate? Ask a classmate, a friend who codes, or an online study group. Or review your own pull request a day later, with fresh eyes.' },
      {
        check: {
          ask: 'Your average is 8 points a week. Your list holds 14 points of stories you love. What do you plan?',
          replies: ['About 8, in priority order, and the rest stays on the backlog', 'All 14: aim high', 'None until you have more time', '14, and drop the tests to save time'],
          right: 0,
          why: 'Plan to what you really finish. Finishing 8 points with tests beats starting 14 and shipping none. The rest is not lost; it waits for the next sprint.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write the planner that fills the sprint, the way you will do it by hand tonight.' },
      {
        code: {
          title: 'Fill the Sprint',
          kind: 'js',
          prompt: para(
            'The backlog is already in priority order. Write `planSprint(backlog, capacity)`: go down the list, take each story whose `points` still fit in what is left, and skip any that don’t. Return the `id`s taken, in order.',
            'Then write `leftOver(backlog, capacity)`: the points of capacity left unused.',
          ),
          starter: `const backlog = [
  { id: 'filter', points: 3 },
  { id: 'photos', points: 5 },
  { id: 'phone-layout', points: 2 },
  { id: 'map', points: 3 },
  { id: 'favorites', points: 1 },
];

function planSprint(backlog, capacity) {
  return backlog.map((s) => s.id);
}

function leftOver(backlog, capacity) {
  return 0;
}

console.log(planSprint(backlog, 8));
`,
          tests: [
            { name: 'fills 8 points in priority order', run: 'planSprint(backlog, 8)', expect: ['filter', 'photos'] },
            { name: 'skips what doesn’t fit, takes what does', run: 'planSprint(backlog, 7)', expect: ['filter', 'phone-layout', 'favorites'] },
            { name: 'nothing fits in 0', run: 'planSprint(backlog, 0)', expect: [] },
            { name: 'room for everything', run: 'planSprint(backlog, 20)', expect: ['filter', 'photos', 'phone-layout', 'map', 'favorites'] },
            { name: 'one point left over from 7', run: 'leftOver(backlog, 7)', expect: 1 },
            { name: 'nothing left over from 8', run: 'leftOver(backlog, 8)', expect: 0 },
          ],
          hints: [
            'Keep a running `left = capacity` and a list `taken = []`. Loop over the backlog.',
            'In the loop: `if (s.points <= left) { taken.push(s.id); left -= s.points; }`',
            'For `leftOver`, add up the points of the stories `planSprint` took and subtract from capacity.',
          ],
          solution: `const backlog = [
  { id: 'filter', points: 3 },
  { id: 'photos', points: 5 },
  { id: 'phone-layout', points: 2 },
  { id: 'map', points: 3 },
  { id: 'favorites', points: 1 },
];

function planSprint(backlog, capacity) {
  let left = capacity;
  const taken = [];
  for (const s of backlog) {
    if (s.points <= left) {
      taken.push(s.id);
      left -= s.points;
    }
  }
  return taken;
}

function leftOver(backlog, capacity) {
  const ids = planSprint(backlog, capacity);
  const used = backlog.filter((s) => ids.includes(s.id)).reduce((sum, s) => sum + s.points, 0);
  return capacity - used;
}

console.log(planSprint(backlog, 8));
`,
          after: 'With 7 points, the photos story is skipped and two small ones slip in. Check they still serve the goal before you accept that.',
        },
      },
      {
        say: 'Last, write it all on one page: SPRINT.md. It is your plan now, and your evidence later.',
        board: {
          title: 'SPRINT.md',
          lines: [
            'Sprint goal, and the dates: seven days',
            'Capacity, and how you worked it out',
            'The stories taken, each with criteria',
            'Risks, and what you will do if one hits',
            'Who reviews, and who tests',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your sprint goal in one sentence, your capacity, and the stories you will take, in order.',
          example: 'Goal: a renter on a phone can find a unit under their budget in under a minute. Capacity: 8 points. Stories: price filter (3), phone layout (2), bedroom filter (2), favorites (1).',
        },
      },
      { say: 'Tonight, plan it in real life. Next time, the sprint begins: one story, one branch, one pull request at a time.' },
    ],
    recap: [
      'A sprint goal is one sentence about an outcome for users, with something you can check.',
      'Fill the sprint to your average capacity, in priority order, skipping what doesn’t fit.',
      'Line up a reviewer and a real test user before day one.',
      'SPRINT.md holds the goal, dates, capacity, stories, risks and people.',
    ],
    words: [
      { term: 'sprint goal', means: 'One sentence saying what a sprint achieves for users, that every story serves.' },
      { term: 'sprint planning', means: 'The meeting at the start of a sprint where the team picks the work and the goal.' },
      { term: 'milestone', means: 'In GitHub, a group of issues for one release, with a due date and progress bar.' },
      { term: 'commitment', means: 'The work a team plans to finish in a sprint, sized to its capacity.' },
    ],
    homework: {
      deed: 'Plan my capstone’s one-week v1.1 sprint in SPRINT.md and on the board',
      how: '1. Open your capstone repo. Gather the version-two list (lesson five), your slices (lesson six) and your capacity (lesson thirteen).\n2. Write a one-sentence sprint goal about users, with something you can check.\n3. Go down the backlog in priority order and take stories up to your capacity. Give each two to four acceptance criteria.\n4. On GitHub, make a milestone “v1.1” due in seven days, and put each story in it as an issue.\n5. Ask one person to review your pull requests and one person to try the app in lesson sixteen. Write their names down.\n6. Write SPRINT.md: goal, dates, capacity, stories, risks, people. Commit it.',
      link: 'https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones',
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: 'se303-15',
    title: 'Build the Sprint, One Pull Request at a Time',
    minutes: 13,
    goals: [
      'Work through your sprint one story, branch and pull request at a time',
      'Keep a short written standup each day',
      'Read a burndown to tell if the sprint is on track, and act early if not',
    ],
    steps: [
      {
        say: 'The sprint has started. This lesson is your daily rhythm for the next seven days. You know each move. Now you string them together.',
        board: {
          title: '15: Build the Sprint',
          lines: [
            'One story at a time, top of the list first',
            'Branch, tests from criteria, pull request, CI',
            'A written standup each day',
            'A burndown to see if you are on track',
          ],
        },
      },
      {
        say: 'The loop for every story. Same as lesson three, but now you do it five times in a row.',
        board: {
          title: 'The Loop, per Story',
          lines: [
            'Move the issue to In Progress',
            'Branch: git switch -c filter-price',
            'Tests from the criteria, then the code',
            'Pull request linked to the issue, CI green',
            'Review, merge, move the issue to Done',
          ],
        },
      },
      { say: 'Keep each pull request small, a few hundred lines at most, so your reviewer really reads it.' },
      { say: 'Finish one story before starting the next. Three half-done stories on Friday are worth nothing to a user. One done story is worth one story.' },
      {
        check: {
          ask: 'It is day three. Story one is done; story two is half built. A new idea excites you. What do you do?',
          replies: ['Start the new idea now, while it is fresh', 'Write the idea on the backlog, then finish story two', 'Start story three too, to save time', 'Drop the sprint goal'],
          right: 1,
          why: 'Write it down so it is not lost, then finish what you started. Juggling many stories at once is the main reason sprints end with nothing done.',
        },
      },
      {
        say: 'Each day starts with a written standup. Three lines, two minutes. Post it in the issue, a team chat, or STANDUP.md.',
        board: {
          title: 'A Written Standup',
          lines: [
            'Yesterday: what I finished',
            'Today: what I will finish',
            'Blockers: what is in my way, and who can help',
          ],
        },
      },
      { say: 'Blockers are the point. If you are stuck for more than half an hour, it goes in the standup and you ask someone, the four-part way from lesson ten.' },
      { say: 'Now, are you on track? A burndown chart shows the points left each day. A straight line from the total to zero is the ideal.' },
      {
        say: 'Read it like this.',
        board: {
          title: 'Reading a Burndown',
          lines: [
            'Below the ideal line: ahead',
            'On it: on track',
            'Above it, and flat for days: trouble',
            'Act by mid-sprint: cut scope, ask for help',
          ],
        },
      },
      {
        check: {
          ask: 'Your burndown has been flat for three days. What does that most likely mean?',
          replies: ['You are ahead of plan', 'The chart is broken', 'Nothing: flat is normal', 'Something is blocking you, or a story was bigger than its estimate'],
          right: 3,
          why: 'Points only drop when stories finish. Days with no drop mean a blocker, or a story that was too big to finish in a day or two. Say it in the standup and act.',
        },
      },
      {
        solve: {
          title: 'On track at mid-sprint?',
          prompt: 'Your sprint has 8 points over 7 days. The ideal line falls by the same amount each day, from 8 at the start to 0 at the end of day 7. At the end of day 4, how many points should be left on the ideal line? Round to one decimal place.',
          answer: 3.4,
          tolerance: 0.05,
          unit: 'points',
          hints: [
            'Each day the ideal line drops 8 ÷ 7 points.',
            'After 4 days: 8 − 4 × (8 ÷ 7) = 8 − 32 ÷ 7.',
          ],
          solution: 'Each day the ideal drops 8 ÷ 7 ≈ 1.14 points. After 4 days: 8 − 4 × 1.14 ≈ 8 − 4.57 = 3.43, so about 3.4 points left. If you still have 6 left, you are behind: cut or ask now.',
          after: 'Compare that with your real number each evening. The gap tells you when to act.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn: build the burndown from your daily log, and a warning when you fall behind.' },
      {
        code: {
          title: 'Build the Burndown',
          kind: 'js',
          prompt: para(
            '`done` holds the points you finished on each day so far. Write `burndown(total, done)`: the points left at the end of each day, as a list.',
            'Then write `behind(total, days, done)`: `true` if, at the end of the last day logged, the points left are more than the ideal line’s (the ideal falls by `total / days` each day).',
          ),
          starter: `const total = 8;
const days = 7;
const done = [0, 3, 0, 0]; // points finished on days 1-4

function burndown(total, done) {
  return [];
}

function behind(total, days, done) {
  return false;
}

console.log(burndown(total, done), behind(total, days, done));
`,
          tests: [
            { name: 'points left each day', run: 'burndown(8, [0, 3, 0, 0])', expect: [8, 5, 5, 5] },
            { name: 'a good week', run: 'burndown(8, [2, 1, 2])', expect: [6, 5, 3] },
            { name: 'behind at day 4', run: 'behind(8, 7, [0, 3, 0, 0])', expect: true },
            { name: 'on track at day 3', run: 'behind(8, 7, [2, 1, 2])', expect: false },
            { name: 'exactly on the line is not behind', run: 'behind(7, 7, [1, 1])', expect: false },
          ],
          hints: [
            'Keep a running `left = total`. For each day, `left -= points` and push `left`.',
            'In `behind`, the ideal after n days is `total - n * (total / days)`, where n is `done.length`.',
            'Get the last value of `burndown(total, done)` and return whether it is greater than the ideal.',
          ],
          solution: `const total = 8;
const days = 7;
const done = [0, 3, 0, 0]; // points finished on days 1-4

function burndown(total, done) {
  let left = total;
  const out = [];
  for (const points of done) {
    left -= points;
    out.push(left);
  }
  return out;
}

function behind(total, days, done) {
  const left = burndown(total, done);
  const ideal = total - done.length * (total / days);
  return left[left.length - 1] > ideal;
}

console.log(burndown(total, done), behind(total, days, done));
`,
          after: 'Flat at 5 for three days: that is the shape of a blocker nobody mentioned. Your standup should have said it on day two.',
        },
      },
      { say: 'Check your own work at the end of each story: read the criteria aloud and point at the test for each one, as in lesson seven.' },
      { say: 'Behind? Don’t work all night. Talk to yourself like Dana: cut a story, slice one thinner, or move it to next sprint. Write the decision down.' },
      {
        note: {
          prompt: 'Write today’s standup for your sprint: yesterday, today, blockers. Then where you are against the ideal line.',
          example: 'Yesterday: merged the price filter, 3 points. Today: phone layout. Blockers: none. Left: 5 of 8 at the end of day 2; ideal is 5.7, so slightly ahead.',
        },
      },
      { say: 'Build all week. Next time, with most of it built, we check it with a real person and fix what they find.' },
    ],
    recap: [
      'For each story: issue in progress, branch, tests from criteria, pull request, green CI, review, merge.',
      'Finish one story before starting the next. Write new ideas on the backlog.',
      'A written standup each day: yesterday, today, blockers. Ask after half an hour stuck.',
      'Compare the burndown with the ideal line, and act by mid-sprint: cut, slice or move.',
    ],
    words: [
      { term: 'standup', means: 'A short daily check-in: what I did, what I will do, and what is blocking me.' },
      { term: 'blocker', means: 'Anything that stops work on a story until someone or something clears it.' },
      { term: 'burndown chart', means: 'A chart of the work left each day of a sprint, against an ideal line to zero.' },
      { term: 'work in progress', means: 'Work started but not finished. Teams keep it small so things get done.' },
    ],
    homework: {
      deed: 'Ship my sprint’s first story as a pull request; start standups and a burndown',
      how: '1. Write today’s three-line standup at the top of STANDUP.md (yesterday, today, blockers).\n2. Take the top story (pick your smallest if the top one is big). Move its issue to In Progress and make a branch.\n3. Write a test for each of its criteria, then the code, and open a pull request linked to the issue.\n4. Ask your reviewer to look, or review it yourself tomorrow with fresh eyes. Merge only with CI green.\n5. Start BURNDOWN.md (or a spreadsheet): the date and the points left today, beside the ideal line’s number.\n6. Each day of the sprint after this, add a standup and the points left. It takes two minutes.',
      link: 'https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects',
    },
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: 'se303-16',
    title: 'Check It with Real People, and Improve It',
    minutes: 14,
    goals: [
      'Run a short usability test with one real person, without helping them',
      'Do a quick accessibility pass with the keyboard and Lighthouse',
      'Sort what you find, and fix the top problems in small, tested pull requests',
    ],
    steps: [
      {
        say: 'Most of your sprint is merged. Now the step teams skip when they’re rushed, and regret: check it with real people, and improve it.',
        board: {
          title: '16: Check It and Improve It',
          lines: [
            'Did we meet the sprint goal? Measure it',
            'A usability test with one real person',
            'A quick accessibility pass',
            'Sort the findings, fix the top ones',
          ],
        },
      },
      { say: 'Start with the goal as you wrote it. “A renter on a phone finds a unit in under a minute.” Time it. Did you meet it, yes or no?' },
      {
        say: 'Then watch a real person use it. Not a demo. A test, where you stay quiet.',
        board: {
          title: 'Running a Usability Test',
          lines: [
            'Give a task, not steps: “Find a 2-bed under $1,500”',
            'Ask them to think aloud as they go',
            'Don’t help, don’t explain. Take notes',
            'Note every pause, wrong tap and give-up',
            'Fifteen minutes, then thank them',
          ],
        },
      },
      { say: 'Jakob Nielsen’s well-known research found that about five testers reveal most usability problems. Even one finds the biggest ones.' },
      {
        check: {
          ask: 'Your tester can’t find the price filter and looks at you. What do you do?',
          replies: ['Point to it right away', 'Stay quiet, note it, and afterward ask what they expected to see', 'Explain how the filter works', 'End the test'],
          right: 1,
          why: 'Real users won’t have you beside them. Their struggle is the finding. Afterward, ask what they expected: that tells you how to fix it.',
        },
      },
      { say: 'Be fair to your tester. Ask before you record anything, use the app with fake data, and never ask them to log in to their own private accounts.' },
      { say: 'Next, accessibility. The CDC counts about one in four U.S. adults living with a disability. Your app has to work for them too.' },
      {
        say: 'A quick pass takes fifteen minutes and catches the most common problems.',
        board: {
          title: 'A Quick Accessibility Pass',
          lines: [
            'Keyboard only: Tab, Enter, Esc. Can you do it all?',
            'Every image has alt text; every input has a label',
            'Text contrast at least 4.5 to 1 (WCAG, level AA)',
            'Run Lighthouse in Chrome DevTools',
            'Zoom to 200%: does it still work?',
          ],
        },
      },
      {
        check: {
          ask: 'Lighthouse gives your app 100 for accessibility. Are you done?',
          replies: ['Yes, 100 is perfect', 'No: tools catch only some problems, so test with the keyboard and real people too', 'Yes, unless a user complains', 'No, aim for 110'],
          right: 1,
          why: 'Automated checks find missing labels and low contrast, but not whether the order makes sense or the alt text is any use. A person with a keyboard finds those.',
        },
      },
      { say: 'Now count what happened. Numbers make a findings report hard to argue with.' },
      {
        solve: {
          title: 'Task success rate',
          prompt: 'Two people each tried the same 4 tasks: 8 attempts in all. 5 of the attempts were finished without help. What percentage of attempts succeeded?',
          answer: 62.5,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Success rate = finished ÷ attempts × 100.',
            '5 ÷ 8 = 0.625.',
          ],
          solution: '5 successes ÷ 8 attempts = 0.625 = 62.5%. Three attempts failed: those are your top findings.',
          after: 'A number like that is what you compare after the fix. Same tasks, new testers, a higher rate.',
        },
      },
      {
        say: 'You will find more than you can fix this week. Sort it.',
        board: {
          title: 'Sort the Findings',
          lines: [
            'Blocks the sprint goal: fix now',
            'Hurts many users, and small: fix now',
            'Annoying but rare: to the backlog',
            'Each fix: an issue, a test, a small pull request',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the findings report a teammate could act on without having watched.' },
      {
        code: {
          title: 'Write the Findings Report',
          kind: 'write',
          prompt: 'Write a findings report on your usability test and accessibility pass, 70 to 160 words. Give the success rate, at least two findings with what you saw and the fix, and say which you fix now and which go to the backlog.',
          starter: 'The test went fine. People mostly liked it.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'gives the success rate', uses: '\\d+(\\.\\d+)?\\s*(%|percent)', flags: 'i' },
            { name: 'at least two fixes', count: '\\bfix', min: 2, flags: 'i' },
            { name: 'says what fixes now and what waits', uses: '\\bbacklog\\b', flags: 'i' },
            { name: 'includes an accessibility finding', uses: '\\b(keyboard|contrast|label|alt text|screen reader|zoom)\\b', flags: 'i' },
            { name: 'says what the tester did, not just opinions', uses: '\\b(tapped|clicked|scrolled|looked|searched|paused|gave up|missed)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the numbers: two testers, 4 tasks, 5 of 8 attempts succeeded (62.5%), and whether the sprint goal was met.',
            'Each finding: what the person did (“scrolled past the filter twice”), why it matters, and the fix.',
            'Add one accessibility finding (a missing label, low contrast, a step you can’t reach by keyboard). End with: fix now, and backlog.',
          ],
          solution: 'Two testers tried 4 tasks each; 5 of 8 attempts succeeded (62.5%). The sprint goal was not met: finding a unit took 1:40 on average.\n\n1. Both testers scrolled past the price filter on a phone, then gave up. Fix: move the filter above the photos.\n\n2. The Ask button could not be reached with the keyboard; it is a div, not a button. Fix: use a real button element.\n\n3. One tester paused at “Beds+” and asked what it meant. Fix later: label it “Bedrooms (at least)”.\n\nFix now: 1 and 2, each in its own pull request with a test. Backlog: 3.',
          review: 'Look for: numbers first, findings as observed behavior rather than opinion, a concrete fix for each, an accessibility finding, and a clear now-or-backlog decision.',
          after: 'Anyone on a team could pick up finding 2 from that and fix it today. That is a useful report.',
        },
      },
      { say: 'Then fix the top ones, each in a small, tested pull request, and run the same tasks again. Better numbers are your proof that it improved.' },
      {
        note: {
          prompt: 'After your test, write the one thing that surprised you most about how a real person used your app.',
          example: 'I thought the filter was obvious. Both testers scrolled right past it on a phone, because it sat below the photos.',
        },
      },
      { say: 'Next time, the last lesson: release version 1.1, demo it, and tell its story.' },
    ],
    recap: [
      'Measure the sprint goal as written, then watch a real person try real tasks without your help.',
      'A quick accessibility pass: keyboard only, labels and alt text, 4.5 to 1 contrast, Lighthouse, 200% zoom.',
      'Report numbers and what people did, each finding with a fix.',
      'Fix what blocks the goal now, in small tested pull requests. Backlog the rest. Test again.',
    ],
    words: [
      { term: 'usability test', means: 'Watching a real person try real tasks with your product, without helping, to find problems.' },
      { term: 'think aloud', means: 'Asking a tester to say what they are thinking as they use the product.' },
      { term: 'accessibility', means: 'Making software usable by people with disabilities, such as those using a keyboard or screen reader.' },
      { term: 'WCAG', means: 'The Web Content Accessibility Guidelines, the main standard for accessible websites.' },
      { term: 'Lighthouse', means: 'A free tool in Chrome DevTools that checks a page’s accessibility, speed and more.' },
      { term: 'task success rate', means: 'The share of attempts at a task that a user finished without help.' },
    ],
    homework: {
      deed: 'Test my capstone with a real person and for accessibility; fix the top problem',
      how: '1. Write three or four realistic tasks that test your sprint goal.\n2. Ask one person (a friend, a family member, a classmate) to try them on your app with fake data, thinking aloud, while you take notes and stay quiet. About 15 minutes. Ask before recording anything.\n3. Do the accessibility pass: keyboard only, labels and alt text, Lighthouse in Chrome DevTools, 200% zoom.\n4. Write FINDINGS.md: the success rate, each finding with what you saw and a fix, and now or backlog.\n5. Fix the top finding in a small pull request with a test, and put the rest on the board. Run that task again and note the change.',
      link: 'https://www.w3.org/WAI/test-evaluate/preliminary/',
    },
  },

  // ───────────────────────────── 17 ─────────────────────────────
  {
    id: 'se303-17',
    title: 'Ship Version 1.1 and Tell Its Story',
    minutes: 14,
    goals: [
      'Release version 1.1 with a tag, notes and a rollback plan, and demo it in five minutes',
      'Write a résumé line and a portfolio case study for your capstone',
      'Tell the story of your sprint in an interview, using STAR',
    ],
    steps: [
      {
        say: 'Last lesson. Your sprint ends today. You finish the way teams do: release, demo, a short retro. Then you tell the story, so it opens doors.',
        board: {
          title: '17: Ship Version 1.1 and Tell Its Story',
          lines: [
            'Release: tag, notes, rollback ready',
            'Demo: working software in five minutes',
            'Retro: one change for next time',
            'The story: résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The release is lesson four again, which is the point: by now it should feel routine.',
        board: {
          title: 'Release 1.1',
          lines: [
            'Last pull request merged, CI green',
            'Version: new features, nothing broken, so a minor bump',
            'Tag it, and write the release notes',
            'Check the live site. Rollback plan in hand',
          ],
        },
      },
      {
        check: {
          ask: 'Your app is at 1.0.3. This sprint added filters and a phone layout, and nothing old broke. What is the new version?',
          replies: ['1.0.4', '2.0.0', '1.1.3', '1.1.0'],
          right: 3,
          why: 'New features that don’t break anything are a minor bump, and the patch number resets: 1.1.0. A patch is for fixes only; a major is for breaking changes.',
        },
      },
      { say: 'Then the sprint review: show it to someone. Your reviewer, your test user, a friend. Working software, not slides.' },
      {
        say: 'A demo has a simple shape.',
        board: {
          title: 'A Five-Minute Demo',
          lines: [
            'The sprint goal, in one sentence',
            'Show it working, the way a user would',
            'The numbers: points done, the goal met or not',
            'What you learned, and what is next',
          ],
        },
      },
      { say: 'Record it as a three-minute screen video if you can. A link to a working demo is worth more in a portfolio than a page of claims.' },
      { say: 'And the retro, short, as in lesson five: what went well, what didn’t, and one change you will make in the next sprint.' },
      { say: 'Now the story. You have more than code. You have a spec, a board, pull requests, a review, a burndown, user findings and two releases.' },
      {
        say: 'First, the résumé line. One line, and every word earns its place.',
        board: {
          title: 'A Résumé Line',
          lines: [
            'Start with a strong verb: built, shipped, led',
            'What, and for whom',
            'A number: users, time, success rate',
            'The tools: JavaScript, Node, GitHub Actions',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Worked on a website.', 'Responsible for coding tasks.', 'Shipped a rental-listings web app in 2 releases; raised task success from 62% to 88%.', 'Passionate team player who loves code.'],
          right: 2,
          why: 'A strong verb, a real product, and a number someone can ask about. The others say nothing an employer can check or remember.',
        },
      },
      { say: 'In an interview, use STAR: the Situation, your Task, the Action you took, the Result. Two minutes. Say “I”, and own a mistake honestly.' },
      { pause: PAUSE },
      { say: 'Your turn. Answer the classic question: “Tell me about a time something went wrong on a project.” Use your sprint.' },
      {
        code: {
          title: 'Your STAR Story',
          kind: 'write',
          prompt: 'Answer “Tell me about a time something went wrong on a project”, 90 to 180 words, about your capstone sprint. Use the four parts of STAR: situation, task, action, result. Speak as “I”, include a number, and say what you learned.',
          starter: 'Nothing really went wrong. The project was a success.',
          tests: [
            { name: '90 to 180 words', words: [90, 180] },
            { name: 'speaks as “I”', count: '\\bI\\b', min: 3 },
            { name: 'includes a number', uses: '\\d' },
            { name: 'says what you did: an action', uses: '\\b(I (added|wrote|cut|moved|rolled|asked|fixed|split|changed|tested|ran))\\b' },
            { name: 'gives the result', uses: '\\b(result|in the end|as a result|afterward|so the)\\b', flags: 'i' },
            { name: 'says what you learned', uses: '\\b(learned|now I|next time)\\b', flags: 'i' },
          ],
          hints: [
            'Situation and task: a one-week sprint on your capstone, with a goal and 8 points planned.',
            'Action: what went wrong (behind by mid-sprint, or testers missing the filter), and what you did about it: I cut a story, I asked for help, I moved the filter.',
            'Result and lesson: what shipped, the number that changed, and what you do differently now.',
          ],
          solution: 'In my software engineering capstone I ran a one-week sprint to ship version 1.1 of a rental-listings app. My goal was that a renter on a phone could find a unit in under a minute. By day four my burndown had been flat for three days: the photo story was much bigger than I had estimated. I cut it from the sprint and split it into two smaller stories for later, which let me finish the filters. Then in user testing, only 5 of 8 attempts succeeded, because testers missed the filter on a phone. I moved it above the photos and tested again. In the end I released 1.1 on time, and the success rate rose to 7 of 8. I learned to say when I am behind on day two, not day four.',
          review: 'Look for: all four STAR parts, “I” not “we”, an honest problem, specific actions, a measurable result, and a real lesson.',
          after: 'That answer shows judgment, honesty and follow-through. It is exactly what interviewers are listening for.',
        },
      },
      { say: 'What next? Pick one: contribute to an open-source project, learn the basics of one cloud platform, or study system design. Then build the next thing.' },
      {
        explain: {
          ask: 'Explain why showing how you built your capstone, not just the code, makes it stronger proof of your skill.',
          look: ['team', 'process', 'pull requests', 'tests', 'users', 'evidence'],
          model: 'Most portfolios show finished code. Mine shows the spec, the board, reviewed pull requests with tests, a release with notes, user findings and a retro. That is evidence I can plan, work with others, check my work with real users and improve it, which is what teams hire for.',
        },
      },
      { say: 'That is SE 303. You can plan it, build it in slices, check it with people, ship it, and say why. I asked “why?” all term. Now go build.' },
    ],
    recap: [
      'A release is routine: green CI, a version bump, a tag, notes, and a rollback plan.',
      'Demo working software in five minutes: the goal, the product, the numbers, what is next.',
      'A résumé line has a strong verb, what and for whom, a number, and the tools.',
      'Tell interview stories with STAR, in the first person, with a real mistake and what you learned.',
    ],
    words: [
      { term: 'sprint review', means: 'The meeting at a sprint’s end where the team demos working software and gets feedback.' },
      { term: 'demo', means: 'A short live showing of working software, the way a user would use it.' },
      { term: 'case study', means: 'A portfolio write-up of a project: the problem, what you did, the result, what you learned.' },
      { term: 'STAR', means: 'A way to answer interview questions: Situation, Task, Action, Result.' },
      { term: 'portfolio', means: 'A collection of your work that shows employers what you can do, with links and evidence.' },
    ],
    homework: {
      deed: 'Release v1.1, record a demo, and add a case study and résumé line',
      how: '1. Merge the last pull request, bump to the next minor version, tag it, and publish release notes on GitHub. Check the live site and keep the rollback steps handy.\n2. Show it to one person in five minutes (goal, demo, numbers, next), or record a three-minute screen video and add the link to your README.\n3. Hold a short retro in RETRO.md: went well, didn’t, one change.\n4. Write CASE-STUDY.md, half a page: the problem, your role, the process (spec, board, pull requests, tests, user findings), the result with numbers, and what you learned.\n5. Add one résumé line for the project, and write your STAR story where you keep interview notes.\n6. Pick what you will learn next, and write the first step down with a date.',
      link: 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository',
    },
  },
];

export const EXAM = [
  { ask: 'Why does a team write a one-page spec before anyone writes code?', replies: ['So that some of the coding can be skipped', 'To give the manager a page to sign', 'Teams fail on misunderstandings more than code; writing it down finds them', 'Because a written spec can replace testing'], right: 2, why: 'Most trouble comes from people meaning different things. A short spec the whole team agrees to catches that early.' },
  { ask: 'A spec’s goal reads, “Make booking easier.” What turns it into something you can check after launch?', replies: ['Adding the word “much” to it', 'A list of the pages to be built', 'Asking the owner if she likes the result', 'A number: 60% of bookings made online within two months'], right: 3, why: 'Success is a number about what users do, chosen before launch, so afterward you can tell if it worked.' },
  { ask: 'What is an MVP?', replies: ['The fewest stories that still make the product genuinely useful', 'The team’s most valuable programmer', 'Every feature on the wish list', 'A design mockup with no code behind it'], right: 0, why: 'A minimum viable product is the smallest version people can really use, built first and improved from there.' },
  { ask: 'Two must-have stories are worth the same. One relies on a payment service nobody has tried. Which goes first?', replies: ['The easy one, to build momentum', 'The risky one, so any surprises show up early', 'Neither; risky work should be dropped', 'Whichever has the shorter title'], right: 1, why: 'Order the backlog with the riskiest work early, while there is still time to deal with what you learn.' },
  { ask: 'Story B can’t start until story A is merged. What is that called?', replies: ['A dependency', 'A spike', 'A nit', 'A regression'], right: 0, why: 'A dependency is a story that must be done before another can start. It shapes the order of the backlog.' },
  { ask: 'What does writing “Closes #12” in a pull request’s description do on GitHub?', replies: ['Deletes issue 12', 'Locks the branch', 'Asks 12 reviewers', 'Closes issue 12 when the pull request merges'], right: 3, why: 'It links the pull request to the story it delivers, and closes that issue automatically on merge.' },
  { ask: 'A story: tenants can send an inquiry about a unit. Your tests cover a good inquiry only. What should you add?', replies: ['A test that the page has a title', 'A test of an unhappy path, like an empty message', 'A second copy of the happy-path test', 'Nothing; one test is enough'], right: 1, why: 'Tests come from the acceptance criteria, and they include what happens when things go wrong.' },
  { ask: 'Your app is at 2.4.1. You remove an old API field that callers still use. What is the new version?', replies: ['2.4.2', '2.5.0', '3.0.0', '2.5.1'], right: 2, why: 'A change that breaks callers bumps MAJOR, and the numbers after it reset to zero: 3.0.0.' },
  { ask: 'When should a release’s rollback plan be written?', replies: ['After the first complaint comes in', 'Only if the release goes badly', 'Never, if a feature flag is used', 'Before release day: how, who decides, and at what number'], right: 3, why: 'In the middle of trouble is no time to plan. Decide ahead how to undo it, who calls it, and what triggers it.' },
  { ask: 'Of 200 people who opened the form, 120 filled in the details and 30 pressed Send. Which step should you work on?', replies: ['Details to Send, which keeps only a quarter', 'Opening to details, which keeps 60%', 'Neither; these numbers are fine', 'The landing page, which nobody counted'], right: 0, why: 'Work on the step that keeps the smallest share: 30 of 120 is 25%, against 120 of 200, which is 60%.' },
  { ask: '“Build all the database tables for payments” is put forward as a story. What kind of slice is it?', replies: ['A vertical slice', 'A finished epic', 'A horizontal slice no user can try alone', 'A happy path'], right: 2, why: 'It is one layer only. A vertical slice goes through screen, server and data so a user can really try it.' },
  { ask: 'A rule: inquiries are allowed for units up to $2,000. Which three test values cover the edge best?', replies: ['$500, $1,000 and $1,500', '$1,999, $2,000 and $2,001', '$0, $5,000 and $10,000', '$2,000, three times'], right: 1, why: 'Bugs hide at the edge. Test just under, exactly at, and just over the limit to catch an off-by-one.' },
  { ask: 'Which line is safe from SQL injection?', replies: ['db.get("SELECT * FROM units WHERE id = ?", [id])', 'db.get("SELECT * FROM units WHERE id = " + id)', 'db.get(`SELECT * FROM units WHERE id = ${id}`)', 'db.get("SELECT * FROM units WHERE id = \'" + id + "\'")'], right: 0, why: 'A placeholder sends the value apart from the SQL, so input is never run as code. The others paste input in.' },
  { ask: 'After resolving a merge conflict, what quick search catches a common mistake?', replies: ['Search for TODO', 'Search for console.log', 'Search for the word “fix”', 'Search for leftover <<<<<<< and >>>>>>>'], right: 3, why: 'Conflict markers left behind break the code. Search for them, then run the tests before you push.' },
  { ask: 'It is your first week on a team. Which first issue is the best pick?', replies: ['Rewrite the login system', 'Move the app to a new framework', 'A small, clear bug labeled good first issue', 'Redesign the whole home page'], right: 2, why: 'A small, clear issue lets you learn the team’s flow and ship something real in your first week.' },
  { ask: 'Only one customer has noticed that receipts show the wrong total. How should that affect its priority?', replies: ['Low priority, since only one person noticed', 'Harm sets priority, not how many noticed; wrong money is serious', 'It should be closed as a user error', 'Wait until five people report it'], right: 1, why: 'A wrong total does real harm to everyone it touches, whether or not they noticed. Severity drives priority.' },
  { ask: 'Which status page update is best during an outage?', replies: ['We are aware of an issue.', 'Something broke; the team is on it.', 'Error 503 in the booking service.', 'Bookings failing since 2:10 pm; rolling back; next update 2:45 pm.'], right: 3, why: 'Say what users see, since when, what you are doing, and when the next update comes, in plain words.' },
  { ask: 'Velocity is 12 points, and the sprint already holds 12. A 4-point request arrives. What is the best answer?', replies: ['Offer to swap out 4 points of other work, or move it to next sprint', 'Say yes, and quietly work the weekend', 'Skip the tests to make room for it', 'Say yes, and hope velocity rises'], right: 0, why: 'Offer real options with their costs. Never the hidden one, where quality or your weekends quietly pay for it.' },
  { ask: 'A new feature would text every customer a promotion without asking them first. What is the concern in the U.S.?', replies: ['Texts are too short to be useful', 'Automated texts generally need the customer’s consent first', 'Texting costs more than email does', 'Some phones may not show emoji'], right: 1, why: 'The TCPA limits automated texts without consent. Raise it early, suggest opt-in, and ask who checks with legal.' },
  { ask: 'In an interview you are asked about a project. Which answer best follows STAR?', replies: ['I am a hard worker who loves working on teams', 'We built an app, and everyone said it was good', 'Our form lost users; I led two fixes; task success rose from 60% to 85%', 'I know React, Node, SQL and a little Python'], right: 2, why: 'STAR: the situation, your task, what you did, and the result, with a real number.' },
];
