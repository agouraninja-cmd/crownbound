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
];
