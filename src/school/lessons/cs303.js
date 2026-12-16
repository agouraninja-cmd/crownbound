// CS 303 — Capstone: Ship a Real Product. Professor Bram Okafor, the Tower Room.
// Five lessons that walk him through shipping one small, real product of his
// own: pick and shrink the idea, plan it, build it in small working steps,
// test it, launch it and keep going. Builds on CS 202 (tables, keys, SQL) and
// CS 203 (pages, servers, JSON). The homework IS the project.
// The shape of a lesson is written at the top of ./index.js.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const CS303 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'cs303-1',
    title: 'Pick It and Shrink It',
    minutes: 14,
    goals: [
      'Choose a project worth building: a real problem for a real person',
      'Cut the idea down to an MVP, the smallest version that is useful',
      'Write user stories that say who wants what, and why',
    ],
    steps: [
      {
        say: "Welcome to the capstone. This one's different. At the end of term you won't just have notes. You'll have a link. Something real that people use.",
        board: {
          title: 'CS 303 · Capstone — 1: Pick It and Shrink It',
          lines: [
            'Pick a real problem for a real person',
            'Cut it to the MVP: the smallest useful version',
            'Write user stories: who wants what, and why',
            'The goal this term: a live link people use',
          ],
        },
      },
      { say: "You've learned to code, store data, build pages and servers, and use AI. This class is where all of it turns into a product." },
      { say: "And I'll be honest about the hard part. It isn't the code. It's finishing. Most projects die half-built. Ours won't, and I'll show you how." },
      { say: 'Step one: the idea. Where do good ideas come from? Not from “what would be cool?” From “what is annoying someone, every single week?”' },
      { say: 'Your own site is proof. Pulling comps by hand is slow and annoying; your site makes it fast. Real annoyance, real product. Same move again.' },
      {
        say: 'Here is what a good capstone idea looks like.',
        board: {
          title: 'A Good Capstone Idea',
          lines: [
            'A real problem you have seen, for a real person',
            'Someone you can talk to this week',
            'Small enough to launch in a few weeks',
            'Something you would use yourself, so you keep going',
            'Example: a lease tracker for your dad’s office',
          ],
        },
      },
      { say: "You have an unfair advantage here. Your dad's business. Your own site. You've seen real problems up close. Mine them." },
      { say: "Maybe his team tracks rent in a messy spreadsheet. Maybe showings get double-booked. Maybe nobody knows which leases end next month." },
      { say: 'Why insist on a real person? Because a real person tells you when you are wrong. Imaginary users love everything you build.' },
      {
        check: {
          ask: 'Which capstone idea is most likely to get finished and actually used?',
          replies: [
            'A social network for every real estate agent in the country',
            'A page where your dad’s office sees which leases end in the next 60 days',
            'An AI that predicts the price of every home in the world',
          ],
          right: 1,
          why: 'It solves one real problem for people you can talk to this week, and it is small enough to launch. The others are whole companies. Start small and real; grow it later.',
        },
      },
      {
        say: 'Now the most important word of the term. MVP: minimum viable product. The smallest version that is actually useful to someone.',
        board: {
          title: 'The MVP',
          lines: [
            'Minimum: the fewest features possible',
            'Viable: it really solves the problem, a little',
            'Not a demo: someone can use it in real life',
            'Everything else goes on the “later” list',
          ],
        },
      },
      { say: "Not the smallest thing you can build. The smallest thing that's useful. A lease list with no login, no charts, no app. Just the list." },
      { say: "Why so small? Three reasons. You'll finish it. You'll learn what users really want. And you'll stop guessing sooner." },
      { say: 'Every feature you add before launch is a guess. Every feature after launch is guided by real people. Guess less.' },
      {
        say: 'Here is the trick for cutting. Write down every feature you dream of. Then ask of each one: would the first user really miss this on day one?',
        board: {
          title: 'Must Have / Later',
          lines: ['Would day-one users miss it? No → later'],
          code: `must:  a list of leases with end dates
must:  sorted, soonest ending first
must:  each tenant's phone number
later: email reminders
later: a login for each agent
later: charts, a phone app, AI`,
        },
      },
      { say: "Be ruthless. A login feels essential. For five users in one office, on day one, is it? Often something simpler will do for now." },
      { say: "Look at that “later” list. Those aren't cancelled. They're version two. Writing them down lets your brain stop worrying about them." },
      {
        note: {
          prompt: 'Write your capstone idea in one sentence: who has the problem, what the problem is, and what your MVP does about it.',
          example: 'My dad’s property managers forget which leases end soon; my MVP is one page listing every lease ending in the next 60 days, soonest first, with the tenant’s phone number.',
        },
      },
      { say: "Let's put that cut into code. Must-haves in, everything else out, and add up the hours." },
      {
        code: {
          title: 'Cut It to the MVP',
          kind: 'js',
          prompt: 'Each feature is `{ name, must, hours }`, where `must` is `true` for a must-have. Write `mvpPlan(features)` that returns `{ names, hours }`:\n\n- `names`: the names of the must-have features, in the order given\n- `hours`: the total hours of just those features\n\nWith no must-haves (or no features at all), return `{ names: [], hours: 0 }`.',
          starter: `const features = [
  { name: 'Lease list', must: true, hours: 4 },
  { name: 'Sort by end date', must: true, hours: 1 },
  { name: 'Email reminders', must: false, hours: 6 },
  { name: 'Agent logins', must: false, hours: 8 },
  { name: 'Tenant phone numbers', must: true, hours: 2 },
];

function mvpPlan(features) {
  const names = [];
  let hours = 0;
  // keep only the must-haves: their names and their hours
  return { names, hours };
}

console.log(mvpPlan(features));
`,
          tests: [
            { name: 'lists the must-haves in order', run: 'mvpPlan(features).names', expect: ['Lease list', 'Sort by end date', 'Tenant phone numbers'] },
            { name: 'adds up only the must-have hours', run: 'mvpPlan(features).hours', expect: 7 },
            { name: 'one must-have', run: "mvpPlan([{ name: 'List', must: true, hours: 3 }])", expect: { names: ['List'], hours: 3 } },
            { name: 'nothing is a must', run: "mvpPlan([{ name: 'Charts', must: false, hours: 5 }])", expect: { names: [], hours: 0 } },
            { name: 'no features at all', run: 'mvpPlan([])', expect: { names: [], hours: 0 } },
          ],
          hints: [
            'Loop with `for (const f of features)`.',
            'Inside, only when `f.must` is true: `names.push(f.name);` and `hours += f.hours;`',
            'for (const f of features) {\n  if (f.must) {\n    names.push(f.name);\n    hours += f.hours;\n  }\n}',
          ],
          solution: `const features = [
  { name: 'Lease list', must: true, hours: 4 },
  { name: 'Sort by end date', must: true, hours: 1 },
  { name: 'Email reminders', must: false, hours: 6 },
  { name: 'Agent logins', must: false, hours: 8 },
  { name: 'Tenant phone numbers', must: true, hours: 2 },
];

function mvpPlan(features) {
  const names = [];
  let hours = 0;
  for (const f of features) {
    if (f.must) {
      names.push(f.name);
      hours += f.hours;
    }
  }
  return { names, hours };
}

console.log(mvpPlan(features));
`,
          after: 'Seven hours instead of twenty-one. The MVP is a third of the dream, and it is the third people need first.',
        },
      },
      { pause: PAUSE },
      {
        say: "Next: user stories. One simple sentence that keeps you honest about who you're building for.",
        board: {
          title: 'User Stories',
          lines: [
            'As a [who], I want [what], so that [why]',
            'As a property manager, I want leases ending soon',
            '  listed first, so that I can call tenants early',
            'One story = one small, testable piece of the product',
          ],
        },
      },
      { say: 'As a property manager, I want leases ending soon listed first, so that I can call tenants early. Who, what, why.' },
      { say: 'The why is the part people skip, and it matters most. Why? Because the why tells you what “done” looks like.' },
      { say: "If the why is “call tenants early”, then done means the list shows phone numbers too. The why just found a feature you'd have missed." },
      {
        check: {
          ask: 'Which is the best user story?',
          replies: [
            'Add a database',
            'As a landlord, I want a dashboard',
            'As a landlord, I want to see who has not paid rent this month, so that I can follow up',
            'Make the app fast and nice',
          ],
          right: 2,
          why: 'It names who, what and why, and it is small enough to build and test. “Add a database” is a task, not a story, and the others are too vague to know when you are done.',
        },
      },
      { say: "Write stories from the user's side, never the code's. “As a database…” is not a story. Users don't care how. They care what, and why." },
      { say: 'Good stories are small. If one would take a week, split it. “See unpaid rent” and “send a reminder” are two stories, not one.' },
      { say: 'A story without a why is unfinished. So let’s write a checker that refuses it.' },
      {
        code: {
          title: 'Check a User Story',
          kind: 'js',
          prompt: 'A finished story looks like `As a <who>, I want <what>, so that <why>`.\n\nWrite `checkStory(story)`. If `story` starts with `As a ` or `As an `, and contains `, I want ` and after that `, so that `, return `{ who, what, why }`: the three parts, trimmed. Otherwise return `null`, because a story with no why is not finished.',
          starter: `function checkStory(story) {
  // starts with 'As an ' or 'As a '? cut that off
  // find ', I want ' and then ', so that '
  // missing a piece? return null
  // otherwise slice out who, what and why (trimmed)
  return null;
}

console.log(checkStory('As a landlord, I want to see unpaid rent, so that I can follow up'));
`,
          tests: [
            {
              name: 'splits a good story',
              run: "checkStory('As a landlord, I want to see unpaid rent, so that I can follow up')",
              expect: { who: 'landlord', what: 'to see unpaid rent', why: 'I can follow up' },
            },
            {
              name: "handles 'As an'",
              run: "checkStory('As an investor, I want cap rates, so that I can compare deals')",
              expect: { who: 'investor', what: 'cap rates', why: 'I can compare deals' },
            },
            {
              name: 'trims extra spaces',
              run: "checkStory('As a  tenant , I want  receipts , so that  I can file taxes ')",
              expect: { who: 'tenant', what: 'receipts', why: 'I can file taxes' },
            },
            { name: 'no why means not finished', run: "checkStory('As a landlord, I want a dashboard')", expect: null },
            { name: 'a task is not a story', run: "checkStory('Add a database')", expect: null },
            { name: 'empty text', run: "checkStory('')", expect: null },
          ],
          hints: [
            "Check `story.startsWith('As an ')` first and cut it off with `story.slice(6)`; else check `'As a '` and `slice(5)`; else return `null`.",
            "On what is left, find `const w = rest.indexOf(', I want ');` and `const s = rest.indexOf(', so that ', w);`. If either is `-1`, return `null`.",
            "', I want ' is 9 letters long and ', so that ' is 10, so: `who: rest.slice(0, w).trim()`, `what: rest.slice(w + 9, s).trim()`, `why: rest.slice(s + 10).trim()`.",
          ],
          solution: `function checkStory(story) {
  let rest;
  if (story.startsWith('As an ')) rest = story.slice(6);
  else if (story.startsWith('As a ')) rest = story.slice(5);
  else return null;
  const w = rest.indexOf(', I want ');
  if (w === -1) return null;
  const s = rest.indexOf(', so that ', w);
  if (s === -1) return null;
  return {
    who: rest.slice(0, w).trim(),
    what: rest.slice(w + 9, s).trim(),
    why: rest.slice(s + 10).trim(),
  };
}

console.log(checkStory('As a landlord, I want to see unpaid rent, so that I can follow up'));
`,
          after: 'Now even your code refuses a story without a why. Hold yourself to the same rule.',
        },
      },
      {
        explain: {
          ask: 'Explain why launching a small MVP first beats building every feature before anyone sees it.',
          look: ['MVP', 'feedback', 'finish', 'guess'],
          model: 'A small MVP gets finished and into real hands quickly. Real users then show me what they actually need, so later features come from feedback instead of guesses. Building everything first means months of work that might be the wrong thing, and a big risk I never finish.',
        },
      },
      { say: "Tonight's homework is the real start. Pick the idea. Talk to the real person. Write the stories. Products begin with a conversation, not with code." },
    ],
    recap: [
      'Pick a real problem for a real person you can talk to this week, small enough to launch in a few weeks.',
      'The MVP is the smallest version that is truly useful. Everything else goes on the “later” list.',
      'Features added before launch are guesses; features added after launch come from real users.',
      'User stories: As a [who], I want [what], so that [why]. The why tells you what “done” means.',
    ],
    words: [
      { term: 'capstone', means: 'A final project that pulls together everything a program of study taught.' },
      { term: 'MVP (minimum viable product)', means: 'The smallest version of a product that is genuinely useful to a real user.' },
      { term: 'user story', means: 'A one-sentence need: As a [who], I want [what], so that [why].' },
      { term: 'must-have', means: 'A feature the first users would truly miss on day one. Everything else can wait.' },
      { term: 'later list', means: 'Ideas written down for after launch, so they are not lost and do not slow you down.' },
    ],
    homework: {
      deed: 'Pick my capstone idea and write 5 user stories for its MVP',
      how: '1. List three problems you have seen this month: at your dad’s office, on your own site, at school or with friends.\n2. For each, write who has it and how often it bites them.\n3. Pick the one where you can talk to the real person this week.\n4. Talk to them for ten minutes. Ask: what is annoying, what do you do about it now, and what would “fixed” look like? Take notes.\n5. Write at least 5 user stories (As a…, I want…, so that…). Mark each one must or later. The musts are your MVP.\n6. At the top of the page, write your one-sentence pitch: who, the problem, what the MVP does.',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'cs303-2',
    title: 'Plan Before You Build',
    minutes: 14,
    goals: [
      'Break a project into small tasks you can finish in one sitting',
      'Sketch a simple data model and a page before writing code',
      'Order tasks by priority, and estimate how long they will really take',
    ],
    steps: [
      {
        say: 'Last time you picked your idea and shrank it. Today we plan it. Not a fifty-page plan: one page that keeps you moving.',
        board: {
          title: '2: Plan Before You Build',
          lines: [
            'Break it into small tasks: one sitting each',
            'Sketch the data: tables, columns, keys',
            'Sketch the page: boxes on paper',
            'Order by priority; estimate, then double it',
          ],
        },
      },
      { say: "Why plan at all? You love starting. I know. But starting with no plan means hitting “what do I do now?” every night. That's where projects stall." },
      { say: 'A plan answers that question in advance. Sit down, look at the list, do the next thing. No decision to make, no energy wasted.' },
      { say: "And I know you. A shiny new idea will arrive halfway through. Good. Write it on the later list, and get back to the plan." },
      {
        say: "A good task fits in one sitting, starts with a verb, and has a finish line. “Work on the app” isn't a task. It's a mood.",
        board: {
          title: 'Good Tasks',
          lines: [
            'Small: done in one sitting (1–2 hours)',
            'Starts with a verb: “Make the lease table”',
            'A clear finish line: you know when it is done',
            'Too big? Split it until it is not',
          ],
        },
      },
      { say: '“Build the lease page” is still too big. Split it: make the table, add three fake leases, show them in a list, sort them by end date.' },
      { say: "Why so small? Finishing something every session feels good, and feeling good brings you back tomorrow. That's not soft advice. It's strategy." },
      {
        check: {
          ask: 'Which of these is a good task for tonight?',
          replies: ['Work on the app', 'Build the whole backend', 'Add a “days left” column to the lease list', 'Make it better'],
          right: 2,
          why: 'It is small, it starts with a verb, and you will know exactly when it is done. The others have no finish line, so they never feel finished.',
        },
      },
      {
        say: 'Next, the data. Remember CS 202? Tables, rows, keys. Before you write a line of code, sketch the tables.',
        board: {
          title: 'Sketch the Data Model',
          lines: ['One table per kind of thing', 'Keys link them: leases.property_id → properties.id'],
          code: `properties: id, address, units
leases:     id, property_id, tenant,
            phone, rent, end_date
payments:   id, lease_id, amount, paid_on`,
        },
      },
      { say: 'One table per kind of thing: properties, leases, payments. Keys connect them. A lease belongs to a property; a payment belongs to a lease.' },
      { say: 'Columns should come from your stories. The phone column is there because of a why from last lesson: call tenants early.' },
      { say: 'Why sketch it first? Because changing a table once real data is in it is painful. Changing a sketch costs an eraser.' },
      { say: "Keep the MVP's data tiny, too. If no must-have story needs a column, the column waits." },
      {
        say: 'Then the page. Paper and pen. A box for each part: the title, the list, the button. Five minutes.',
        board: {
          title: 'Sketch the Page',
          lines: ['Paper first: it is fast and cheap to change'],
          code: `+-------------------------------+
| Leases ending soon            |
|-------------------------------|
| 14 Pine St  Kim   ends Jun 30 |
| 9 Elm Ct    Diaz  ends Jul 12 |
|                     [+ Lease] |
+-------------------------------+`,
        },
      },
      { say: 'Show the sketch to your real user before you build it. “Is this what you need?” You will be amazed what they say. Usually: “Could it also…”' },
      { say: 'Every change made on paper is a change you never have to make in code. Cheapest feedback there is.' },
      { say: "Notice what's missing: no menu, no logo, no settings page. The sketch shows only what the must-have stories need." },
      {
        note: {
          prompt: 'Sketch your capstone’s main page in your notebook, with a box for each part. Then list the tables it needs, with their columns.',
          example: 'Page: a title, a list of leases (address, tenant, end date), an Add button. Tables: properties(id, address), leases(id, property_id, tenant, phone, end_date).',
        },
      },
      { say: "Now order the tasks. Priority first, and among equals, the quick wins. Let's make the computer do the sorting." },
      {
        code: {
          title: 'Order the Task List',
          kind: 'js',
          prompt: 'Each task is `{ name, priority, hours }`, where priority `1` is the most important. Write `sortTasks(tasks)` that returns the task NAMES in the order to do them:\n\n- lower priority number first\n- same priority? the shorter task first (a quick win)\n\nDo not change the original array.',
          starter: `const tasks = [
  { name: 'Add email reminders', priority: 3, hours: 6 },
  { name: 'Make the lease table', priority: 1, hours: 2 },
  { name: 'Deploy it', priority: 2, hours: 3 },
  { name: 'Show leases in a list', priority: 1, hours: 1 },
  { name: 'Pick colors', priority: 3, hours: 1 },
];

function sortTasks(tasks) {
  // copy, sort by priority then hours, return the names
  return tasks.map((t) => t.name);
}

console.log(sortTasks(tasks));
`,
          tests: [
            {
              name: 'orders by priority, then quick wins',
              run: 'sortTasks(tasks)',
              expect: ['Show leases in a list', 'Make the lease table', 'Deploy it', 'Pick colors', 'Add email reminders'],
            },
            { name: 'priority beats hours', run: "sortTasks([{ name: 'Small', priority: 2, hours: 1 }, { name: 'Big', priority: 1, hours: 9 }])", expect: ['Big', 'Small'] },
            { name: 'does not change the original', run: '(sortTasks(tasks), tasks[0].name)', expect: 'Add email reminders' },
            { name: 'one task', run: "sortTasks([{ name: 'Ship', priority: 1, hours: 9 }])", expect: ['Ship'] },
            { name: 'an empty list', run: 'sortTasks([])', expect: [] },
          ],
          hints: [
            'Copy before sorting: `[...tasks].sort(…)`. Then `.map((t) => t.name)` turns the tasks into names.',
            'In the comparator: if the priorities differ, return `a.priority - b.priority`; otherwise return `a.hours - b.hours`.',
            'return [...tasks]\n  .sort((a, b) => {\n    if (a.priority !== b.priority) return a.priority - b.priority;\n    return a.hours - b.hours;\n  })\n  .map((t) => t.name);',
          ],
          solution: `const tasks = [
  { name: 'Add email reminders', priority: 3, hours: 6 },
  { name: 'Make the lease table', priority: 1, hours: 2 },
  { name: 'Deploy it', priority: 2, hours: 3 },
  { name: 'Show leases in a list', priority: 1, hours: 1 },
  { name: 'Pick colors', priority: 3, hours: 1 },
];

function sortTasks(tasks) {
  return [...tasks]
    .sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.hours - b.hours;
    })
    .map((t) => t.name);
}

console.log(sortTasks(tasks));
`,
          after: 'A comparator, running your own to-do list. Tonight you never have to wonder what is next.',
        },
      },
      { pause: PAUSE },
      {
        say: "Now estimates. The uncomfortable truth: everyone underestimates. Every engineer, every company, every time.",
        board: {
          title: 'Estimating',
          lines: [
            'Guess the hours for each task',
            'Then double it: you will hit surprises',
            'Track the real hours: your guesses get better',
            'Plan each week by the hours you really have',
          ],
        },
      },
      { say: "Why? Because you picture the happy path. You don't picture the bug that eats an evening, or the docs that turn out to be wrong." },
      { say: "Try it: track a week of real hours against your guesses. Most people land somewhere near double. Don't feel bad. Everyone does." },
      { say: 'So: guess, then double it. And write down how long it really took. Within a month, your guesses will be scarily good.' },
      { say: "Then plan by the hours you really have. Five hours a week is a real plan. “Every night until 2 a.m.” isn't a plan. It's a crash, booked in advance." },
      {
        check: {
          ask: 'You guess a task will take 2 hours. What should go in your plan?',
          replies: ['2 hours: trust yourself', 'About 4 hours: double it for surprises', '30 minutes: you will be faster than you think'],
          right: 1,
          why: 'Estimates almost always miss the surprises: bugs, setup, confusing docs. Doubling gives honest room, and tracking your real time makes the next guess better.',
        },
      },
      { say: 'Last piece: turn the plan into a schedule. Fill each week with tasks, in order, until its hours run out.' },
      {
        code: {
          title: 'Plan the Weeks',
          kind: 'js',
          prompt: 'Write `planWeeks(tasks, hoursPerWeek)`. `tasks` is already in the order to do them, each `{ name, hours }`. Return an array of weeks, each an array of task names:\n\n- Put each task in the current week if it still fits in `hoursPerWeek`.\n- If it does not fit, start a new week with it.\n- A task bigger than a whole week still gets a week to itself.\n\nNo tasks? Return `[]`.',
          starter: `const plan = [
  { name: 'Make the lease table', hours: 2 },
  { name: 'Show leases in a list', hours: 2 },
  { name: 'Sort by end date', hours: 3 },
  { name: 'Add a lease form', hours: 1 },
  { name: 'Deploy it', hours: 6 },
  { name: 'Send the link to Dad', hours: 1 },
];

function planWeeks(tasks, hoursPerWeek) {
  const weeks = [];
  let week = [];
  let used = 0;
  // for each task: if the week has tasks and this one
  // will not fit, push the week and start a new one
  // then add the task's name and hours to the week
  // at the end, push the last week if it has tasks
  return weeks;
}

console.log(planWeeks(plan, 5));
`,
          tests: [
            {
              name: 'fills 5-hour weeks in order',
              run: 'planWeeks(plan, 5)',
              expect: [
                ['Make the lease table', 'Show leases in a list'],
                ['Sort by end date', 'Add a lease form'],
                ['Deploy it'],
                ['Send the link to Dad'],
              ],
            },
            {
              name: 'more hours a week, fewer weeks',
              run: 'planWeeks(plan, 10)',
              expect: [
                ['Make the lease table', 'Show leases in a list', 'Sort by end date', 'Add a lease form'],
                ['Deploy it', 'Send the link to Dad'],
              ],
            },
            { name: 'a task bigger than a week gets its own week', run: "planWeeks([{ name: 'Huge', hours: 20 }, { name: 'Tiny', hours: 1 }], 5)", expect: [['Huge'], ['Tiny']] },
            { name: 'a week can be filled exactly', run: "planWeeks([{ name: 'a', hours: 2 }, { name: 'b', hours: 3 }, { name: 'c', hours: 1 }], 5)", expect: [['a', 'b'], ['c']] },
            { name: 'no tasks', run: 'planWeeks([], 5)', expect: [] },
          ],
          hints: [
            'Loop `for (const t of tasks)`. The test for a new week is `week.length > 0 && used + t.hours > hoursPerWeek`.',
            'When that is true: `weeks.push(week); week = []; used = 0;`. Then, always: `week.push(t.name); used += t.hours;`',
            'After the loop: `if (week.length > 0) weeks.push(week);` and return `weeks`.',
          ],
          solution: `const plan = [
  { name: 'Make the lease table', hours: 2 },
  { name: 'Show leases in a list', hours: 2 },
  { name: 'Sort by end date', hours: 3 },
  { name: 'Add a lease form', hours: 1 },
  { name: 'Deploy it', hours: 6 },
  { name: 'Send the link to Dad', hours: 1 },
];

function planWeeks(tasks, hoursPerWeek) {
  const weeks = [];
  let week = [];
  let used = 0;
  for (const t of tasks) {
    if (week.length > 0 && used + t.hours > hoursPerWeek) {
      weeks.push(week);
      week = [];
      used = 0;
    }
    week.push(t.name);
    used += t.hours;
  }
  if (week.length > 0) weeks.push(week);
  return weeks;
}

console.log(planWeeks(plan, 5));
`,
          after: 'A real schedule, from real numbers. When a week slips, and one will, run it again. Plans are tools, not promises.',
        },
      },
      { say: "Then put the very first task in your journal tonight. A plan you've started is worth ten you haven't." },
      {
        explain: {
          ask: 'Explain why breaking a project into small tasks helps someone who loves starting things but struggles to finish them.',
          look: ['small', 'finish', 'next', 'decide'],
          model: 'Small tasks have clear finish lines, so every session ends with something done, which feels good and pulls me back. And with the list written in advance, I never sit down wondering what to do: I just pick the next task.',
        },
      },
      { say: 'Planning done. Next time we build: in small, working steps, with your AI tools as a teammate, not a crutch.' },
    ],
    recap: [
      'A plan answers “what do I do now?” before you sit down, so you spend your energy building, not deciding.',
      'Good tasks are small (one sitting), start with a verb and have a clear finish line.',
      'Sketch the tables and the page on paper first, and show the sketch to your real user.',
      'Order by priority, then quick wins. Estimate, double it, and track the real hours.',
    ],
    words: [
      { term: 'task', means: 'One small piece of work you can finish in a sitting, with a clear finish line.' },
      { term: 'data model', means: 'The plan of your tables: what they are, their columns, and the keys that link them.' },
      { term: 'wireframe', means: 'A rough sketch of a page, just boxes and labels, drawn before any code.' },
      { term: 'priority', means: 'How important a task is compared with the others. It decides what you do first.' },
      { term: 'estimate', means: 'Your best guess at how long a task will take. Double it, then track the real time.' },
    ],
    homework: {
      deed: 'Write my capstone’s task list, data model and page sketch',
      how: '1. Make a new repository on GitHub for the project (as in CS 104), with a README.md.\n2. In the README, write your one-sentence pitch and your must-have user stories.\n3. Break each story into tasks of one or two hours, each starting with a verb. Give each a priority (1–3) and an hour guess, then double the guess.\n4. Sketch your tables on paper: names, columns, and the keys that link them. Take a photo and add it to the repo.\n5. Sketch the main page on paper and show it to your real user. Write down what they say.\n6. Decide how many hours a week you truly have, and mark which tasks fit in week one. Put the first one in your journal.',
      link: 'https://docs.github.com/en/repositories',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'cs303-3',
    title: 'Build in Small Working Steps',
    minutes: 15,
    goals: [
      'Build one feature at a time, keeping the app working after every step',
      'Commit often, with messages that say what changed',
      'Use AI coding tools well: describe what and why, then review what they write',
    ],
    steps: [
      {
        say: 'Last time you planned. Today you build. And I am going to teach you the one habit that separates people who ship from people who don’t.',
        board: {
          title: '3: Build in Small Working Steps',
          lines: [
            'One feature at a time',
            'Keep it working after every step',
            'Commit every time it works',
            'AI tools: say what and why, then review',
          ],
        },
      },
      { say: 'Here is the habit: never be more than a small step away from working code. Ever.' },
      { say: 'The beginner way: write for three hours, then run it. A hundred errors, no idea which change caused which. Sound familiar?' },
      { say: 'The pro way: change a little, run it, see it work. Change a little more, run it. Bugs show up one at a time, right where you just typed.' },
      { say: "It feels slower. It's much faster. You save every hour you would have spent hunting bugs at midnight." },
      {
        say: 'Why does this work? Because when something breaks, you know exactly where to look: the last few lines. Tiny steps make tiny bugs.',
        board: {
          title: 'The Build Loop',
          lines: [
            '1. Pick the next small task',
            '2. Make the smallest change toward it',
            '3. Run it: does it still work?',
            '4. Yes → commit. No → fix it now, while it is fresh',
            '5. Repeat',
          ],
        },
      },
      {
        say: 'Start with a walking skeleton: the thinnest version that works from end to end. A page showing one fake lease from the database. Ugly. Working.',
        board: {
          title: 'The Walking Skeleton',
          lines: [
            'The thinnest version that works end to end',
            'Page → server → database → back to the page',
            'One fake lease on screen: ugly, but real',
            'Then thicken it, one story at a time',
          ],
        },
      },
      { say: 'Then thicken it. Real leases. Then sorting. Then the form. After every step it works, and you could show it to someone.' },
      {
        check: {
          ask: 'You added a feature, and now the app shows a blank page. What is the smartest first move?',
          replies: [
            'Rewrite the whole page from scratch',
            'Check the console for errors, and look at the small change you just made',
            'Add more features and hope it fixes itself',
            'Give up on the feature',
          ],
          right: 1,
          why: 'If you work in small steps, the bug is almost certainly in what you just changed. Open the browser console (F12) for the error, look at those few lines, and fix it while it is fresh.',
        },
      },
      { say: 'One feature at a time means one user story at a time. Finish it, all the way, before starting the next. Half-done features add up to a broken app.' },
      { say: "Let's practice. A user story, turned into working code. Read the story first. It tells you exactly what to build." },
      {
        code: {
          title: 'A Feature from a User Story',
          kind: 'js',
          prompt: 'The story: “As a property manager, I want to see which tenants still owe rent this month, biggest amount first, so that I can call them in order.”\n\nEach tenant is `{ name, rent, paid }`. Write `whoOwes(tenants)` that returns `{ name, owes }` for every tenant who owes money (`owes` is `rent - paid`, and more than 0), sorted with the biggest `owes` first. Tenants who paid in full, or overpaid, are left out.',
          starter: `const tenants = [
  { name: 'Kim', rent: 1800, paid: 1800 },
  { name: 'Diaz', rent: 2100, paid: 1000 },
  { name: 'Okoro', rent: 1500, paid: 0 },
  { name: 'Lee', rent: 1950, paid: 2000 },
  { name: 'Patel', rent: 1700, paid: 1500 },
];

function whoOwes(tenants) {
  const owing = [];
  // for each tenant: owes = rent - paid
  // keep the ones who owe more than 0
  // sort: biggest owes first
  return owing;
}

console.log(whoOwes(tenants));
`,
          tests: [
            {
              name: 'lists who owes, biggest first',
              run: 'whoOwes(tenants)',
              expect: [
                { name: 'Okoro', owes: 1500 },
                { name: 'Diaz', owes: 1100 },
                { name: 'Patel', owes: 200 },
              ],
            },
            { name: 'one tenant owing', run: "whoOwes([{ name: 'Solo', rent: 900, paid: 400 }])", expect: [{ name: 'Solo', owes: 500 }] },
            { name: 'leaves out a tenant who overpaid', run: "whoOwes(tenants).some((t) => t.name === 'Lee')", expect: false },
            { name: 'everyone paid: an empty list', run: "whoOwes([{ name: 'A', rent: 100, paid: 100 }])", expect: [] },
            { name: 'no tenants', run: 'whoOwes([])', expect: [] },
          ],
          hints: [
            'Loop `for (const t of tenants)` and work out `const owes = t.rent - t.paid;`',
            'If `owes > 0`, push `{ name: t.name, owes }` onto `owing`.',
            'After the loop, sort biggest first: `owing.sort((a, b) => b.owes - a.owes);` then return `owing`.',
          ],
          solution: `const tenants = [
  { name: 'Kim', rent: 1800, paid: 1800 },
  { name: 'Diaz', rent: 2100, paid: 1000 },
  { name: 'Okoro', rent: 1500, paid: 0 },
  { name: 'Lee', rent: 1950, paid: 2000 },
  { name: 'Patel', rent: 1700, paid: 1500 },
];

function whoOwes(tenants) {
  const owing = [];
  for (const t of tenants) {
    const owes = t.rent - t.paid;
    if (owes > 0) owing.push({ name: t.name, owes });
  }
  owing.sort((a, b) => b.owes - a.owes);
  return owing;
}

console.log(whoOwes(tenants));
`,
          after: 'Read the story again: who, what, why. Your code does exactly that, nothing more. That is how features should be born.',
        },
      },
      {
        say: 'Now commits. Git, from CS 104, is where this habit pays for itself. New to git? The homework link walks you through it.',
        board: {
          title: 'Commit Every Time It Works',
          lines: ['Small commits: one mistake is easy to undo', 'The message says WHAT changed, in plain words', 'Push: your work is safe on GitHub too'],
          code: `git add .
git commit -m "Show leases sorted by end date"
git push`,
        },
      },
      { say: 'Every time it works, commit. Why? A commit is a save point. Break something tomorrow, and you can go back to tonight’s working version.' },
      { say: 'Write messages that say what changed. “Show leases sorted by end date.” Not “stuff”. Future-you reads these, usually while stressed.' },
      { say: 'And push to GitHub. Laptops die. Your code should not die with it.' },
      { say: "How often? Several times a session: every time something works and you'd be sad to lose it. Commits are free." },
      {
        check: {
          ask: 'Which is the best commit message?',
          replies: ['“stuff”', '“fixed it”', '“Add a days-left column to the lease list”', '“Monday work”'],
          right: 2,
          why: 'It says exactly what changed, so you or anyone else can find it later. The others tell you nothing when you are hunting for the commit that broke something.',
        },
      },
      { pause: PAUSE },
      {
        say: "Now AI coding tools. You'll use them. I'd worry if you didn't. But there's a right way, and a lazy way.",
        board: {
          title: 'Building with AI, Well',
          lines: [
            'Say WHAT you want and WHY, with context',
            'Ask for one small step, not the whole app',
            'Read every line; ask about what you do not get',
            'Run it and test it yourself',
            'Never paste secrets: keys, passwords',
          ],
        },
      },
      { say: 'The lazy way: “build me a rent app.” You get a pile of code you don’t understand. When it breaks, and it will, you are stuck.' },
      { say: 'The right way: “In leases.js, add a function that lists tenants who owe rent, biggest first. Here is the data shape. It feeds a call list.”' },
      { say: 'What and why, with context, one small step. Took CS 302? You will recognize it. It IS prompting.' },
      { say: "You're the architect; it's a fast pair of hands. Architects who stop reading the plans end up with buildings that fall down." },
      { say: 'Then review it like a teammate’s code. Can you explain every line? If not, ask. Run it. Test the edges. You are the one who ships it.' },
      { say: "And be careful what you paste in. Never an API key, never a password, never your tenants' private details." },
      {
        note: {
          prompt: 'Write the build loop in your own words, and your personal rules for using AI coding tools.',
          example: 'Small change, run it, commit when it works, and fix it right away when it does not. With AI: say what and why, ask for one step, read every line, run it, never paste keys.',
        },
      },
      { say: 'One more tool for keeping going: a streak. Show up a little, most days. Let’s code the thing that counts it.' },
      {
        code: {
          title: 'Count Your Streak',
          kind: 'js',
          prompt: '`days` is an array of booleans, one per day, oldest first: `true` if you worked on your project that day.\n\nWrite `streaks(days)` that returns `{ longest, current }`. `longest` is the longest run of `true` days in a row. `current` is the run of `true` days at the very END of the array (0 if the last day is `false`).',
          starter: `const days = [true, true, false, true, true, true, false, true, true];

function streaks(days) {
  let longest = 0;
  let run = 0;
  // walk the days: a true day grows the run,
  // a false day resets it to 0
  // keep the biggest run in longest
  return { longest, current: run };
}

console.log(streaks(days)); // { longest: 3, current: 2 }
`,
          tests: [
            { name: 'finds the longest and the current streak', run: 'streaks(days)', expect: { longest: 3, current: 2 } },
            { name: 'a missed last day means current is 0', run: 'streaks([true, true, false])', expect: { longest: 2, current: 0 } },
            { name: 'every day counts', run: 'streaks([true, true, true, true])', expect: { longest: 4, current: 4 } },
            { name: 'one good day', run: 'streaks([true])', expect: { longest: 1, current: 1 } },
            { name: 'one missed day', run: 'streaks([false])', expect: { longest: 0, current: 0 } },
            { name: 'no days yet', run: 'streaks([])', expect: { longest: 0, current: 0 } },
          ],
          hints: [
            'Loop `for (const day of days)`.',
            'Inside: `run = day ? run + 1 : 0;` — a good day adds one, a missed day starts over.',
            'Then `if (run > longest) longest = run;`. After the loop, `run` is the current streak.',
          ],
          solution: `const days = [true, true, false, true, true, true, false, true, true];

function streaks(days) {
  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day ? run + 1 : 0;
    if (run > longest) longest = run;
  }
  return { longest, current: run };
}

console.log(streaks(days));
`,
          after: 'Notice: a missed day never erases your longest streak. It is still there. Miss a day, start a new run tomorrow.',
        },
      },
      { say: 'Seven commits on seven days beats one giant commit on a Sunday. Same hours. A far better habit, and far fewer bugs.' },
      {
        explain: {
          ask: 'Explain why building in small working steps finds bugs faster than writing a lot of code and running it at the end.',
          look: ['small', 'run', 'commit', 'where'],
          model: 'When I change a little and run it every time, any new bug must be in the few lines I just wrote, so I find it fast. Committing each working step gives me save points to go back to. Writing everything first leaves many bugs tangled together, with no idea where they came from.',
        },
      },
      { say: 'Your homework: build your first real feature, in small steps, with at least three commits. Small and working beats big and broken. Every time.' },
    ],
    recap: [
      'Never be more than a small step away from working code: change a little, run it, repeat.',
      'Start with a walking skeleton that works end to end, then thicken it one story at a time.',
      'Commit every time it works, with a message that says what changed, and push it.',
      'With AI tools: say what and why with context, ask for one small step, and read, run and test every line.',
    ],
    words: [
      { term: 'walking skeleton', means: 'The thinnest version of an app that works from end to end, built first and filled in later.' },
      { term: 'build loop', means: 'Small change, run it, commit if it works, fix it now if not. Repeat.' },
      { term: 'commit', means: 'A saved snapshot of your project in git, with a message saying what changed.' },
      { term: 'streak', means: 'A run of days in a row on which you did the thing. Miss one, start again; never miss twice.' },
    ],
    homework: {
      deed: 'Build my MVP’s first feature in small steps, with 3+ git commits',
      how: '1. Open your project in VS Code. Build the walking skeleton: one page that shows one hard-coded item (one fake lease, say).\n2. Run it (open the page, or start your server with node). When it works, commit: git add . then git commit -m "Add walking skeleton", then git push.\n3. Take your top task. Make the smallest change toward it, run it, and commit when it works. Repeat until the first must-have story is done.\n4. If you use an AI tool, say what and why with context, ask for one small step, and read every line before you keep it.\n5. Check your history with git log --oneline: at least three commits, each saying what changed.\n6. Log today in your journal, and start your streak.',
      link: 'https://code.visualstudio.com/docs/sourcecontrol/overview',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'cs303-4',
    title: 'Test It, Break It, Fix It',
    minutes: 15,
    goals: [
      'Write small tests that check a function, including its edge cases',
      'Test the unhappy paths: empty, wrong and strange input',
      'Find a bug, prove it with a failing test, fix it, and watch a real person use your product',
    ],
    steps: [
      {
        say: "You've built something, and it works. Are you sure? Today we find out, on purpose, before your users do.",
        board: {
          title: '4: Test It, Break It, Fix It',
          lines: [
            'A test: run the code, compare with what you expect',
            'Happy path AND unhappy paths',
            'A bug: reproduce it, test it, fix it',
            'Then: watch a real person use it',
          ],
        },
      },
      { say: "A test is just code that runs your code and checks the answer. If lateFee(1000, 10) should be 50, a test checks that it's 50. Every single time." },
      {
        say: "That's all a test is. Real projects use a test runner, like Node's built-in one, but the idea is exactly this.",
        board: {
          title: 'A Tiny Test',
          lines: ['Real projects use a test runner: node --test'],
          code: `function check(name, actual, expected) {
  const ok = actual === expected;
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  return ok;
}

check('10 days late', lateFee(1000, 10), 50);`,
        },
      },
      { say: "Why write tests instead of clicking around? Tests are fast, they don't forget, and they run every time you change something." },
      { say: "Tests also let you change code without fear. Want to tidy a messy function? If the tests still pass, you didn't break it." },
      { say: 'Change one thing on Thursday that breaks something from Monday? Your tests tell you in a second. Your users would tell you in a week. Angrily.' },
      {
        say: "The happy path is the normal case: ten days late, normal rent. Beginners test only that. Bugs don't live there.",
        board: {
          title: 'Where Bugs Live',
          lines: [
            'Edges: exactly 5 days? 0? 1?',
            'Empty: no tenants, empty text, an empty list',
            'Big: a huge rent, thousands of rows',
            'Wrong: “abc” where a number goes, missing fields',
            'Boundaries are where off-by-one bugs hide',
          ],
        },
      },
      { say: 'Bugs live at the edges. If the grace period is five days, what about day five exactly? Is that late? Your code has an opinion. Is it the right one?' },
      { say: '< versus <=. One character. It is one of the most common bugs in all of software, and you only catch it by testing the boundary.' },
      { say: 'So write the rule in plain words first. Then test every place the rule changes its mind: just before, right on, and just after.' },
      {
        check: {
          ask: 'A late fee starts only AFTER a 5-day grace period. Which test is most likely to catch a bug?',
          replies: ['lateFee(1000, 20)', 'lateFee(1000, 5)', 'lateFee(1000, 10)'],
          right: 1,
          why: 'Day 5 is the boundary. Code written with < instead of <= (or the other way round) gets it wrong there and right everywhere else. Test right at the edges.',
        },
      },
      { say: 'Here is an exercise I love. I wrote a late-fee function four times. One is right. Three have bugs. Your tests have to tell them apart.' },
      {
        code: {
          title: 'Tests That Catch Bugs',
          kind: 'js',
          prompt: 'The rule: `lateFee(rent, daysLate)` is `0` for 5 days late or fewer (the grace period). After that it is 5% of the rent, but never more than `100`.\n\n`lateFee` follows the rule. `lateFeeA`, `lateFeeB` and `lateFeeC` each have a different bug. Write `testLateFee(fn)` that runs `fn` on cases you choose and returns `true` only if every answer matches the rule. It must say `true` for `lateFee`, and `false` for every buggy version — including some you cannot see.',
          starter: `// The rule: 0 for up to 5 days late; after that,
// 5% of the rent, but never more than 100.
function lateFee(rent, daysLate) {
  if (daysLate <= 5) return 0;
  return Math.min(rent * 0.05, 100);
}
function lateFeeA(rent, daysLate) {
  if (daysLate < 5) return 0;
  return Math.min(rent * 0.05, 100);
}
function lateFeeB(rent, daysLate) {
  if (daysLate <= 5) return 0;
  return rent * 0.05;
}
function lateFeeC(rent, daysLate) {
  return Math.min(rent * 0.05, 100);
}

function testLateFee(fn) {
  // each case: does fn give what the RULE says?
  // think: the boundary, the cap, not late at all
  return fn(1000, 10) === 50;
}

console.log(testLateFee(lateFee), testLateFee(lateFeeA));
`,
          tests: [
            { name: 'the correct function passes', run: 'testLateFee(lateFee)', expect: true },
            { name: 'catches bug A', run: 'testLateFee(lateFeeA)', expect: false },
            { name: 'catches bug B', run: 'testLateFee(lateFeeB)', expect: false },
            { name: 'catches bug C', run: 'testLateFee(lateFeeC)', expect: false },
            { name: 'catches a 6-day grace period', run: 'testLateFee((rent, days) => (days <= 6 ? 0 : Math.min(rent * 0.05, 100)))', expect: false },
            { name: 'catches a cap of 150 instead of 100', run: 'testLateFee((rent, days) => (days <= 5 ? 0 : Math.min(rent * 0.05, 150)))', expect: false },
            { name: 'catches a fee of 10% instead of 5%', run: 'testLateFee((rent, days) => (days <= 5 ? 0 : Math.min(rent * 0.1, 100)))', expect: false },
          ],
          hints: [
            'Make a list of cases, each `[rent, daysLate, expectedFee]`, and check that `fn` gives every one.',
            'You need: not late at all (0 days), right ON the boundary (day 5 → 0), just after it (day 6), and a big rent where 5% is over 100 (3000 → 100).',
            'const cases = [[1000, 0, 0], [1000, 5, 0], [1000, 6, 50], [3000, 10, 100]];\nreturn cases.every(([rent, days, fee]) => fn(rent, days) === fee);',
          ],
          solution: `// The rule: 0 for up to 5 days late; after that,
// 5% of the rent, but never more than 100.
function lateFee(rent, daysLate) {
  if (daysLate <= 5) return 0;
  return Math.min(rent * 0.05, 100);
}
function lateFeeA(rent, daysLate) {
  if (daysLate < 5) return 0;
  return Math.min(rent * 0.05, 100);
}
function lateFeeB(rent, daysLate) {
  if (daysLate <= 5) return 0;
  return rent * 0.05;
}
function lateFeeC(rent, daysLate) {
  return Math.min(rent * 0.05, 100);
}

function testLateFee(fn) {
  const cases = [
    [1000, 0, 0],    // not late
    [1000, 5, 0],    // last day of grace
    [1000, 6, 50],   // first late day
    [1000, 30, 50],  // very late: same fee
    [2000, 10, 100], // exactly at the cap
    [3000, 10, 100], // 5% would be 150: capped
  ];
  return cases.every(([rent, days, fee]) => fn(rent, days) === fee);
}

console.log(testLateFee(lateFee), testLateFee(lateFeeA));
`,
          after: 'A handful of cases, and every hidden bug had nowhere to hide. That is the power of testing the edges.',
        },
      },
      { say: "See what you did? You didn't read the code to find the bugs. Your tests found them. That scales. Reading every line forever doesn't." },
      { say: "It's also how you check AI-written code. Don't just read it. Throw your edge cases at it." },
      { pause: PAUSE },
      {
        say: 'Next: unhappy paths. What happens when the input is wrong? Users will type anything. Anything.',
        board: {
          title: 'Unhappy Paths',
          lines: [
            'What if the field is empty?',
            'What if they type “$450,000” or “450k”?',
            'What if the server is down?',
            'Decide: accept it, clean it, or reject it clearly',
            'Never crash; never save garbage',
          ],
        },
      },
      { say: 'Someone types “$450,000” into a price box. Your code expects 450000. Does it crash? Save NaN to the database? Or clean it up?' },
      { say: 'You decide, on purpose: accept, clean, or reject with a clear message. What you must never do is crash, or quietly save garbage.' },
      { say: 'Error messages are part of the product. “Invalid input” helps nobody. “Price must be a number, like 450000” tells them how to fix it.' },
      {
        code: {
          title: 'Handle the Unhappy Paths',
          kind: 'js',
          prompt: 'People type prices into a box. Write `parsePrice(input)` that returns a number, or `null` if the input is not a usable price:\n\n- Ignore spaces, `$` and commas: `\' $450,000 \'` → `450000`\n- A `k` or `K` at the end means thousands: `\'450k\'` → `450000`\n- Empty text, words, `0` or a negative number → `null`\n- If `input` is not a string at all → `null`',
          starter: `function parsePrice(input) {
  // not a string? null
  // clean it: trim, lowercase, drop $ , and spaces
  // ends in k? remember to multiply by 1000
  // empty, not a number, or not above 0? null
  return Number(input);
}

console.log(parsePrice(' $450,000 '), parsePrice('450k'), parsePrice('call me'));
`,
          tests: [
            { name: 'cleans a dollar sign, commas and spaces', run: "parsePrice(' $450,000 ')", expect: 450000 },
            { name: 'plain digits', run: "parsePrice('389000')", expect: 389000 },
            { name: 'k means thousands', run: "parsePrice('450k')", expect: 450000 },
            { name: 'K works too, with $ and commas', run: "parsePrice('$1,250K')", expect: 1250000 },
            { name: 'empty text gives null', run: "parsePrice('')", expect: null },
            { name: 'only spaces gives null', run: "parsePrice('   ')", expect: null },
            { name: 'words give null', run: "parsePrice('call me')", expect: null },
            { name: 'zero gives null', run: "parsePrice('0')", expect: null },
            { name: 'a negative number gives null', run: "parsePrice('-5000')", expect: null },
            { name: 'not a string gives null', run: '[parsePrice(undefined), parsePrice(null)]', expect: [null, null] },
          ],
          hints: [
            "Start with `if (typeof input !== 'string') return null;`, then clean: `let text = input.trim().toLowerCase().replaceAll('$', '').replaceAll(',', '').replaceAll(' ', '');`",
            "If `text.endsWith('k')`, set a multiplier of 1000 and cut the k off with `text = text.slice(0, -1);`",
            "If `text === ''`, return `null`. Then `const n = Number(text) * times;` and return `null` unless `Number.isFinite(n) && n > 0`.",
          ],
          solution: `function parsePrice(input) {
  if (typeof input !== 'string') return null;
  let text = input.trim().toLowerCase()
    .replaceAll('$', '')
    .replaceAll(',', '')
    .replaceAll(' ', '');
  let times = 1;
  if (text.endsWith('k')) {
    times = 1000;
    text = text.slice(0, -1);
  }
  if (text === '') return null;
  const n = Number(text) * times;
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

console.log(parsePrice(' $450,000 '), parsePrice('450k'), parsePrice('call me'));
`,
          after: 'Real users will type every one of those. Now your app handles them calmly, instead of saving NaN to the database.',
        },
      },
      {
        say: 'When a user does find a bug, and they will, here is the routine.',
        board: {
          title: 'Fixing a Bug',
          lines: [
            '1. Reproduce it: find the exact steps',
            '2. Write a test that fails because of it',
            '3. Fix the code',
            '4. Watch that test pass, and all the others',
            'The test stays, so that bug can never sneak back',
          ],
        },
      },
      { say: 'Why write the failing test first? It proves you found the real bug. And once it passes, it guards that spot forever.' },
      { say: "That's called a regression test. Every bug you fix leaves a guard behind, so your app gets sturdier over time, not shakier." },
      {
        check: {
          ask: 'A user says the total is wrong when a lease has no payments. What should you do first?',
          replies: [
            'Rewrite the total function from memory',
            'Reproduce it, then write a test with a lease that has no payments',
            'Tell them it works on your machine',
          ],
          right: 1,
          why: 'First make the bug happen on purpose, then capture it in a failing test. Now you know exactly what is broken, and you will know for sure when it is fixed.',
        },
      },
      {
        say: "The last kind of testing is the humbling one. Give it to a friend, or your dad. Then watch them use it. Don't help. Don't explain.",
        board: {
          title: 'The Hallway Test',
          lines: [
            'Hand it to a real person: “Try to …”',
            'Watch silently: no helping, no explaining',
            'Where do they hesitate? What do they click?',
            'Write it all down; fix the biggest confusion first',
          ],
        },
      },
      { say: "Where they hesitate is a design bug. Where they click the wrong thing, your page misled them. That's gold, and you can't see it yourself." },
      { say: 'Resist the urge to explain. If you have to explain it, the page should have explained it. Note it down, and fix the page later.' },
      { say: 'It hurts a bit to watch. Good. That little sting is the sound of your product getting better.' },
      {
        note: {
          prompt: 'List the edge cases and unhappy paths for YOUR capstone’s main feature. Aim for at least five.',
          example: 'No leases yet. A lease ending today. A date typed wrong. Two leases at one address. A really long tenant name. The server is down.',
        },
      },
      {
        explain: {
          ask: 'Explain why testing only the normal case misses most bugs, and what you should test instead.',
          look: ['edge', 'boundary', 'empty', 'unhappy'],
          model: 'The normal case is the one I already thought about while coding, so it usually works. Bugs hide at boundaries (day 5 exactly, zero, one item), in empty input, in huge input and in wrong input. Testing those finds the cases I forgot.',
        },
      },
      { say: 'Next time: launch. A real link, real people, and a plan for not stopping once the excitement wears off.' },
    ],
    recap: [
      'A test runs your code and compares the answer with what you expect, every time you change something.',
      'Test the edges: boundaries (exactly 5), zero, empty, huge and wrong input. Bugs live there.',
      'Unhappy paths: decide on purpose to accept, clean or reject. Never crash, never save garbage.',
      'To fix a bug: reproduce it, write a failing test, fix it, and keep the test.',
      'Watch a real person use it without helping. Their hesitations are your next fixes.',
    ],
    words: [
      { term: 'test', means: 'Code that runs your code with a known input and checks the answer is what you expect.' },
      { term: 'happy path', means: 'The normal case where everything goes as planned.' },
      { term: 'unhappy path', means: 'What happens with wrong, empty or strange input, or when something fails.' },
      { term: 'edge case', means: 'An input at the limits: exactly on a boundary, zero, one item, empty, or huge.' },
      { term: 'off-by-one bug', means: 'A mistake at a boundary, such as < where <= was needed.' },
      { term: 'regression test', means: 'A test written for a bug you fixed, so it can never come back unnoticed.' },
      { term: 'hallway test', means: 'Watching a real person try your product, without helping, to see where they get stuck.' },
    ],
    homework: {
      deed: 'Write 5 tests for my capstone and watch one person try it',
      how: '1. Pick the function behind your main feature. Move it into its own file, for example leases.js, ending with module.exports = { whoOwes }; (if your project uses import and export instead, use those in the steps below).\n2. Create leases.test.js with:\n   const test = require(\'node:test\');\n   const assert = require(\'node:assert\');\n   const { whoOwes } = require(\'./leases\');\n3. Write 5 tests like test(\'no tenants\', () => { assert.deepStrictEqual(whoOwes([]), []); }); — one happy path and four edge or unhappy cases from your notebook list.\n4. Run them in the terminal with: node --test\n5. Fix anything that fails, run again until all pass, and commit.\n6. Hallway test: give one person a task (“try to find who owes rent”), watch without helping, and write down every hesitation.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'cs303-5',
    title: 'Launch and Keep Going',
    minutes: 15,
    goals: [
      'Deploy your project to a host so it has a real link',
      'Get your first users, and turn their feedback into a ranked to-do list',
      'Keep a project alive with small, steady steps',
    ],
    steps: [
      {
        say: 'Last lesson of the capstone. Today your project leaves your laptop and goes out into the world. Then comes the harder part: keeping it going.',
        board: {
          title: '5: Launch and Keep Going',
          lines: [
            'Deploy: a real link anyone can open',
            'First users: five real people',
            'Feedback → a ranked list → the next small step',
            'Consistency beats intensity',
          ],
        },
      },
      {
        say: 'Deploying means putting your code on a computer that is always on and reachable: a host. Many hosts have free tiers for small projects.',
        board: {
          title: 'Deploying',
          lines: [
            'Static site (HTML, CSS, JS): GitHub Pages, Netlify …',
            'Node server: a host that runs Node, such as Render',
            'Connect your GitHub repo: it deploys on each push',
            'Secrets go in the host’s environment settings',
            'Free tiers change: read the host’s current plans',
          ],
        },
      },
      { say: 'Just HTML, CSS and JavaScript? GitHub Pages can host it straight from your repo. Got a Node server? You need a host that runs Node.' },
      { say: 'Most hosts connect to your GitHub repo and redeploy every time you push. Your commits from lesson three now ship themselves.' },
      { say: "And the API keys? They go in the host's environment settings. Never in the repo. You know this rule by heart now. Good." },
      {
        check: {
          ask: 'Your capstone has a Node server that calls an AI model. Where does the API key go when you deploy?',
          replies: [
            'In the code, so the server can find it',
            'In the host’s environment variables',
            'In a comment in index.html',
            'In the README, so you do not forget it',
          ],
          right: 1,
          why: 'Hosts let you set environment variables, which your server reads with process.env. The key stays out of the code, out of git and out of the browser.',
        },
      },
      { say: 'A domain name is optional: yourthing.com instead of a long host address. It helps people trust it, usually for a small yearly fee, and it can wait.' },
      { say: 'Before you send the link anywhere, open it on your phone. Most people will see it on a phone first. Does it work there?' },
      { say: 'Check the unhappy paths live, too: an empty list, wrong input, a slow connection. The real world is less kind than localhost.' },
      { pause: PAUSE },
      {
        say: "Now, first users. Not a thousand. Five. Real people with the real problem. Your dad's team. A friend with a rental.",
        board: {
          title: 'Your First Five Users',
          lines: [
            'People who have the problem, by name',
            'Send the link with one clear ask: “Try to …”',
            'Watch one of them use it, if you can',
            'Ask: “What did you expect to happen?”',
            'Thank them: they are your partners now',
          ],
        },
      },
      { say: 'Why five, not a thousand? Because five people you can talk to teach you more than a thousand strangers who leave without a word.' },
      { say: 'Ask good questions. Not “do you like it?” Everyone says yes to that. Ask “what did you expect to happen when you clicked that?”' },
      { say: 'And the best question of all: “Would you be upset if this disappeared tomorrow?” If they say yes, you have built something real.' },
      {
        check: {
          ask: 'Which question gets you the most useful feedback?',
          replies: ['“Do you like it?”', '“What did you expect to happen when you clicked that?”', '“It’s good, right?”'],
          right: 1,
          why: 'People are polite, so yes-or-no questions get a “yes”. Asking what they expected shows exactly where the product and their mind disagree, which is what you need to fix.',
        },
      },
      {
        say: 'Feedback will pour in, messy. Bugs, ideas, confusion, the same request five times. You need a way to sort it.',
        board: {
          title: 'Feedback → Next Step',
          lines: [
            'Collect it all in one place',
            'Bugs first: broken beats missing',
            'Ideas: count how many people asked',
            'Pick the top one, ship it small, tell them',
            'Then do it again: that is iterating',
          ],
        },
      },
      { say: "Bugs first. Something broken hurts more than something missing. Then ideas, ranked by how many people asked. One loud request isn't a trend." },
      { say: 'Fix the top thing, ship it, and tell the person who asked. People who see their feedback ship become your biggest fans.' },
      { say: 'That loop, launch, listen, improve, ship again, is iterating. Every product you love was built that way, one loop at a time.' },
      { say: 'Your final exercise is exactly that sorting job. It pulls the term together: a user story, a Map, a sort, and the edge cases.' },
      {
        code: {
          title: 'Final: Triage the Feedback',
          kind: 'js',
          prompt: 'The story: “As the maker, I want my users’ feedback merged and ranked, bugs first, so that I always know what to fix next.”\n\nEach item is `{ kind, text }`, where `kind` is `\'bug\'` or `\'idea\'`. Write `triage(feedback)` that returns a list of `{ kind, text, votes }`:\n\n1. Merge items with the same `kind` and the same text, ignoring upper/lower case and spaces at the ends. Keep the text as it was FIRST written, trimmed. `votes` counts how many times it came in.\n2. Sort: every bug before every idea. Within each kind, more votes first. A tie keeps the order they first came in.\n\nNo feedback? Return `[]`.',
          starter: `const feedback = [
  { kind: 'idea', text: 'Email me before a lease ends' },
  { kind: 'bug', text: 'Add button does nothing on my phone' },
  { kind: 'idea', text: 'Dark mode' },
  { kind: 'idea', text: 'email me before a lease ends ' },
  { kind: 'bug', text: 'Dates show as NaN' },
  { kind: 'bug', text: 'dates show as NaN' },
  { kind: 'idea', text: 'Email me before a lease ends' },
];

function triage(feedback) {
  const merged = new Map(); // key → { kind, text, votes }
  // 1. key = kind + ':' + cleaned text; count the votes
  // 2. sort: bugs first, then more votes first
  return [...merged.values()];
}

console.log(triage(feedback));
`,
          tests: [
            {
              name: 'merges and ranks the feedback',
              run: 'triage(feedback)',
              expect: [
                { kind: 'bug', text: 'Dates show as NaN', votes: 2 },
                { kind: 'bug', text: 'Add button does nothing on my phone', votes: 1 },
                { kind: 'idea', text: 'Email me before a lease ends', votes: 3 },
                { kind: 'idea', text: 'Dark mode', votes: 1 },
              ],
            },
            { name: 'bugs come before ideas, even popular ideas', run: 'triage(feedback).map((f) => f.kind)', expect: ['bug', 'bug', 'idea', 'idea'] },
            { name: 'counts votes, ignoring case and spaces', run: "triage(feedback).find((f) => f.kind === 'idea').votes", expect: 3 },
            { name: 'a bug and an idea with the same text stay apart', run: "triage([{ kind: 'bug', text: 'Search' }, { kind: 'idea', text: 'search' }]).length", expect: 2 },
            { name: 'ties keep the order they came in', run: "triage([{ kind: 'idea', text: 'B' }, { kind: 'idea', text: 'A' }]).map((f) => f.text)", expect: ['B', 'A'] },
            { name: 'one item, trimmed', run: "triage([{ kind: 'bug', text: '  Crash on save ' }])", expect: [{ kind: 'bug', text: 'Crash on save', votes: 1 }] },
            { name: 'no feedback', run: 'triage([])', expect: [] },
          ],
          hints: [
            "For each item: `const text = item.text.trim();` and `const key = item.kind + ':' + text.toLowerCase();`. The kind is part of the key, so a bug and an idea never merge.",
            'If the Map already has the key, add 1 to that entry’s `votes`. Otherwise `merged.set(key, { kind: item.kind, text, votes: 1 });`',
            'Sort the values with a comparator: bugs first (give a bug 0 and an idea 1), then `b.votes - a.votes`. .sort() is stable, so ties keep the order they came in.',
          ],
          solution: `const feedback = [
  { kind: 'idea', text: 'Email me before a lease ends' },
  { kind: 'bug', text: 'Add button does nothing on my phone' },
  { kind: 'idea', text: 'Dark mode' },
  { kind: 'idea', text: 'email me before a lease ends ' },
  { kind: 'bug', text: 'Dates show as NaN' },
  { kind: 'bug', text: 'dates show as NaN' },
  { kind: 'idea', text: 'Email me before a lease ends' },
];

function triage(feedback) {
  const merged = new Map();
  for (const item of feedback) {
    const text = item.text.trim();
    const key = item.kind + ':' + text.toLowerCase();
    if (merged.has(key)) merged.get(key).votes++;
    else merged.set(key, { kind: item.kind, text, votes: 1 });
  }
  const rank = { bug: 0, idea: 1 };
  return [...merged.values()].sort((a, b) => {
    if (a.kind !== b.kind) return rank[a.kind] - rank[b.kind];
    return b.votes - a.votes;
  });
}

console.log(triage(feedback));
`,
          after: 'That is next week’s work, decided by your users and sorted by your code. Bugs first, then what most people asked for. Ship the top one.',
        },
      },
      {
        say: 'Now the last lesson I have for you, and maybe the most important one. How to keep going after the launch buzz fades.',
        board: {
          title: 'Consistency Beats Intensity',
          lines: [
            'A little, most days, beats a lot, sometimes',
            'Shrink the task until starting is easy',
            'Same time, same place: make it a habit',
            'Miss a day? Fine. Never miss twice.',
            'Track it: a streak, a log, your journal',
          ],
        },
      },
      { say: "Excitement is wonderful for starting. It's terrible for finishing, because it always fades. Habits don't." },
      { say: 'So make starting tiny. Not “work on the app”. “Open the project and fix one thing.” Twenty minutes. Once you have started, you usually keep going.' },
      { say: 'Miss a day? Fine. Life happens. The rule is: never miss twice. One day off is rest. Two days off is the start of quitting.' },
      { say: 'On a bad day, do the smallest version: open the project, read your task list, fix one typo. The habit survives, and so does the project.' },
      { say: 'And you have a journal right here, tracking real deeds. Use it. Seeing the streak grow is half the motivation.' },
      {
        note: {
          prompt: 'Write your launch plan: where it will be hosted, your first five users by name, and the small daily habit that will keep it going.',
          example: 'Host: GitHub Pages. Users: Dad, Maria at the office, Sam, Jordan, Uncle Ray. Habit: 20 minutes after dinner, open the project and fix one thing. Never miss twice.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend who keeps starting projects and never finishing why “consistency beats intensity”, and what they should do instead.',
          look: ['small', 'habit', 'daily', 'never miss twice'],
          model: 'Big bursts of effort feel great but fade, and then the project stops. Small steps most days add up and become a habit, so the project keeps moving even when motivation is low. Make the task tiny, do it at the same time each day, and never miss twice.',
        },
      },
      { say: "You came up this mountain with ideas. You leave with a shipped product, and the habits to ship the next one. I'm proud of you." },
      { say: 'Now go. Keep going. And when someone asks you “why?”, you will have a very good answer.' },
    ],
    recap: [
      'Deploy to a host so your project has a real link. Keys go in the host’s environment settings, never in the repo.',
      'Start with five real users. Ask what they expected, not whether they like it.',
      'Collect feedback in one place: bugs first, then ideas by how many asked. Ship the top one, then repeat.',
      'Consistency beats intensity: tiny daily steps, same time each day, and never miss twice.',
    ],
    words: [
      { term: 'deploy', means: 'Put your project on a host so anyone can use it at a real address.' },
      { term: 'host', means: 'A service whose always-on computers run your site or server for you.' },
      { term: 'domain name', means: 'A readable web address, like yourthing.com, that you rent each year.' },
      { term: 'feedback', means: 'What real users tell you, or show you, about using your product.' },
      { term: 'iterate', means: 'Improve a product in loops: launch, listen, fix the top thing, ship again.' },
      { term: 'triage', means: 'Sorting a pile of problems so the most important ones get fixed first.' },
    ],
    homework: {
      deed: 'Deploy my capstone and send the link to 5 real users',
      how: '1. Deploy it. A plain HTML, CSS and JS site: in your GitHub repo open Settings → Pages and publish from your main branch. A Node server: create a web service on a host that runs Node (such as Render) from your GitHub repo, with npm start as the start command and your keys in its environment variables.\n2. Open the live link on your phone and a laptop, and fix anything that breaks.\n3. Send it to 5 real people who have the problem, with one clear ask: “Try to …”. Watch at least one of them use it.\n4. Collect every piece of feedback in one place (a note, or a GitHub issue each). Sort it: bugs first, then ideas by how many asked.\n5. Ship the top fix within a week, and tell the person who asked for it.\n6. Add a daily deed to your journal: 20 minutes on the project. Never miss twice.',
      link: 'https://docs.github.com/en/pages',
    },
  },
  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: "cs303-6",
    title: "Acceptance Criteria You Can Test",
    minutes: 12,
    goals: [
      "Write acceptance criteria in Given / When / Then form",
      "Turn each criterion into a check your code must pass",
      "Spot stories that are too big and split them",
    ],
    steps: [
      {
        say: "Welcome to Practice. In unit one you wrote user stories. Today we make them sharp enough that anyone can tell, without arguing, when one is done.",
        board: {
          title: "6: Acceptance Criteria",
          lines: [
            "A story says who wants what, and why",
            "Criteria say exactly when it is DONE",
            "Given … When … Then …",
            "Each criterion becomes a test",
          ],
        },
      },
      { say: "A story without criteria is a wish. “As a reader, I want to save books so I can find them later.” Done when? Nobody can say." },
      {
        say: "Acceptance criteria are the checklist. A common pattern is Given, When, Then: the starting state, the action, and a result you can see.",
        board: {
          title: "Given / When / Then",
          lines: [
            "Given I am on my reading list",
            "When I type a title and press Save",
            "Then the book appears at the top of the list",
            "And the box is cleared",
          ],
        },
      },
      { say: "Good criteria are observable. “It feels fast” is not. “The list shows within one second on my phone” is. You can watch it pass or fail." },
      { say: "Cover the unhappy paths too. Given an empty title, when I press Save, then I see “Add a title first” and nothing is saved." },
      {
        check: {
          ask: "Which of these is a testable acceptance criterion?",
          replies: [
            "The form should be user-friendly",
            "Given an empty title, when I press Save, then nothing is saved and an error shows",
            "The save button should work well",
            "Readers will love saving books",
          ],
          right: 1,
          why: "Only that one names a starting state, an action and a result you can see. The others are hopes. You cannot run a test called “user-friendly”.",
        },
      },
      {
        say: "Here is the worked example. One story, four criteria, and each one turns straight into a check you can run.",
        board: {
          title: "From Criteria to Checks",
          lines: ["Blank title → list unchanged", "Spaces trimmed, newest first", "Same title twice → refused (any case)"],
          code: `addBook([], '   ')     // → []
addBook([], ' Dune ')  // → ['Dune']
addBook(['Dune'], 'dune') // → ['Dune']
addBook(['Dune'], 'Emma') // → ['Emma', 'Dune']`,
        },
      },
      { say: "Your turn on the slate. The criteria are written for you in the prompt. Make every one of them pass." },
      {
        code: {
          title: "Make the Criteria Pass",
          kind: "js",
          prompt: "Write `addBook(list, title)`. It returns a NEW list and never changes `list`.\n\n1. Trim the title. If it is empty, return a copy of the list unchanged.\n\n2. If a book with the same title is already there (ignoring upper and lower case), return a copy unchanged.\n\n3. If the title is longer than 100 letters, return a copy unchanged.\n\n4. Otherwise put the trimmed title FIRST and return the new list.",
          starter: `function addBook(list, title) {
  // 1. trim; empty → copy unchanged
  // 2. already there (any case) → copy unchanged
  // 3. over 100 letters → copy unchanged
  // 4. trimmed title first
  return list;
}

const mine = ['Dune'];
console.log(addBook(mine, ' Emma '));
`,
          tests: [
            { name: "a title is trimmed and put first", run: "addBook(['Dune'], ' Emma ')", expect: ["Emma", "Dune"] },
            { name: "a blank title changes nothing", run: "addBook(['Dune'], '   ')", expect: ["Dune"] },
            { name: "the same title in another case is refused", run: "addBook(['Dune'], 'DUNE')", expect: ["Dune"] },
            { name: "a title over 100 letters is refused", run: "addBook([], 'x'.repeat(101))", expect: [] },
            { name: "100 letters exactly is fine", run: "addBook([], 'x'.repeat(100)).length", expect: 1 },
            { name: "the original list is never changed", run: "(() => { const a = ['Dune']; addBook(a, 'Emma'); return a; })()", expect: ["Dune"] },
            { name: "a refused title still returns a new list", run: "(() => { const a = ['Dune']; return addBook(a, '') !== a; })()", expect: true },
          ],
          hints: [
            "Start with `const t = title.trim();` and work through the criteria in order, returning `[...list]` whenever one says no.",
            "For the duplicate check: `list.some((b) => b.toLowerCase() === t.toLowerCase())`.",
            "The last line is `return [t, ...list];` — the spread makes a new array, so the old one is untouched.",
          ],
          solution: `function addBook(list, title) {
  const t = title.trim();
  if (t === '') return [...list];
  const lower = t.toLowerCase();
  if (list.some((b) => b.toLowerCase() === lower)) return [...list];
  if (t.length > 100) return [...list];
  return [t, ...list];
}

const mine = ['Dune'];
console.log(addBook(mine, ' Emma '));
`,
          after: "Notice you never had to ask me whether it was done. The criteria answered. That is the whole point of writing them first.",
        },
      },
      { say: "Now the mistakes people really make. One: criteria that describe the code, not the user. “Uses an array” is not a criterion. Nobody sees it." },
      { say: "Two: too many criteria in one story. If a story needs fifteen, it is really three stories. Split it, and ship the first one." },
      {
        check: {
          ask: "One user story has grown to 14 acceptance criteria. What is usually the best move?",
          replies: [
            "Build it all in one go and test it at the end",
            "Split it into smaller stories, each with a few criteria",
            "Delete the criteria so it looks smaller",
            "Write the code first and the criteria afterward",
          ],
          right: 1,
          why: "A huge story hides risk and takes weeks before anything works. Split it so each piece can be built, checked and shipped on its own.",
        },
      },
      {
        say: "Three: calling it done without checking. Before you tick a story, run down its criteria one by one, on a real device.",
        board: {
          title: "Done Means Done",
          lines: [
            "Every criterion checked, by hand or by test",
            "Happy path AND unhappy paths",
            "Tried on a phone, not just your laptop",
            "Committed and pushed",
          ],
        },
      },
      { say: "Criteria also help you plan. Once stories are small and clear, you can size them and see how long the launch will really take." },
      {
        solve: {
          title: "How Many Weeks to Launch?",
          prompt: "Your stories for launch add up to 84 points. In the last three weeks you finished 18, 22 and 20 points. At your average pace, how many WHOLE weeks will the 84 points take? (Round up — a part week is still a week.)",
          answer: 5,
          unit: "weeks",
          accept: ["5 weeks"],
          hints: [
            "First find your average: add the three weeks and divide by 3.",
            "The average is 60 ÷ 3 = 20 points a week. Now 84 ÷ 20 = 4.2 weeks.",
          ],
          solution: "Average = (18 + 22 + 20) ÷ 3 = 20 points a week. 84 ÷ 20 = 4.2 weeks. Round up: 5 whole weeks.",
          after: "Your real pace, not your hopeful pace. That is how teams give dates they can keep.",
        },
      },
      { pause: "Questions so far? Ask me about criteria, splitting stories, or sizing them." },
      { say: "Last habit: write criteria before you build, not after. Written afterward, they only describe whatever you happened to make." },
      {
        note: {
          prompt: "Pick one story from your capstone and write three Given / When / Then criteria for it, one of them an unhappy path.",
          example: "Given I am signed in, when I add a workout with no date, then it uses today. Given the name box is empty, when I press Save, then I see “Name it first” and nothing saves.",
        },
      },
      { say: "Next time: where your data lives, and how to keep it from vanishing when you change your app." },
    ],
    recap: [
      "Acceptance criteria say exactly when a story is done: Given a state, When an action, Then a result you can see.",
      "Cover the unhappy paths, and make every criterion observable so it can become a test.",
      "A story with too many criteria is several stories. Split it and ship the first.",
      "Size stories with your real average pace, and round the weeks up.",
    ],
    words: [
      { term: "acceptance criteria", means: "The checklist that says when a user story is done, written so anyone can check it." },
      { term: "Given / When / Then", means: "A common way to write a criterion: the starting state, the action, the visible result." },
      { term: "unhappy path", means: "What happens when something goes wrong or the user does something unexpected." },
      { term: "story points", means: "A rough size for a story, used to compare work and to measure a team's pace." },
      { term: "velocity", means: "How many story points a team usually finishes in a week or sprint." },
    ],
    homework: {
      deed: "Write Given/When/Then criteria for my 3 most important user stories",
      how: "1. Open your capstone's task list or GitHub issues.\n2. Pick the three stories that matter most to your users.\n3. Under each, write three to five criteria in Given / When / Then form. At least one per story must be an unhappy path.\n4. Read each criterion and ask: could a friend check this without asking me anything? Rewrite any that are vague.\n5. If a story needed more than six criteria, split it into two stories.\n6. Pick one criterion and check it right now on your phone. Note whether it passed.",
      link: "https://www.atlassian.com/work-management/project-management/acceptance-criteria",
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: "cs303-7",
    title: "Saving Data That Survives",
    minutes: 13,
    goals: [
      "Save and load app data safely with localStorage and JSON",
      "Fall back to sensible defaults when saved data is missing or broken",
      "Add a version number so old saves still load after you change your app",
    ],
    steps: [
      {
        say: "Today's question: when a user closes your app and comes back, is their stuff still there? Data that vanishes is the fastest way to lose a user.",
        board: {
          title: "7: Saving Data That Survives",
          lines: [
            "localStorage: small, simple, one browser only",
            "Save as JSON text, load with JSON.parse",
            "Missing or broken? Use defaults",
            "Put a version number in every save",
          ],
        },
      },
      { say: "For a first product, the browser's localStorage is often enough. It keeps text under a key, for your site only, on that one browser." },
      {
        say: "It stores strings only. So you turn your data into JSON text to save it, and parse it back to load it.",
        board: {
          title: "Save and Load",
          code: `const KEY = 'habits-save';
function save(data) {
  const text = JSON.stringify(data);
  localStorage.setItem(KEY, text);
}
function load() {
  const text = localStorage.getItem(KEY);
  return text ? JSON.parse(text) : null;
}`,
        },
      },
      { say: "Know its limits. It is a few megabytes, often about five. Clearing site data erases it. And it does not follow the user to their phone." },
      { say: "When users need their data on every device, or shared with others, you need a server and a database. That is a bigger step. Take it when users ask." },
      {
        check: {
          ask: "A user saves notes on their laptop, then opens your localStorage app on their phone. What do they see?",
          replies: [
            "All their notes, synced",
            "None of them: localStorage lives in one browser on one device",
            "Half of them",
            "An error from the phone",
          ],
          right: 1,
          why: "localStorage is kept by each browser on each device. Nothing syncs it. To share data across devices you need to store it on a server.",
        },
      },
      { say: "Now the bug that bites every real app. You ship version one. Then you rename a field. Old saves load, and your code reads undefined." },
      {
        say: "The fix: put a version number in every save. On load, check it, and upgrade old saves step by step. That upgrade is called a migration.",
        board: {
          title: "Versions and Migrations",
          lines: [
            "v1 saved { name, goal }",
            "v2 renamed goal → target and added days: []",
            "On load: if version is 1, move goal → target",
            "Then fill in anything missing from defaults",
            "Never crash on a bad save: start fresh, keep going",
          ],
        },
      },
      {
        say: "And the worst case: the text is not JSON at all. Someone edited it, or a save was cut off. JSON.parse throws. Catch it and use defaults.",
        board: {
          title: "A Safe Loader, in Order",
          lines: [
            "1. Nothing saved? Defaults",
            "2. Not JSON? Defaults (try / catch)",
            "3. Old version? Migrate it",
            "4. Fill any gaps from defaults",
          ],
        },
      },
      { say: "Your turn. Write the loader every app should have: safe, defaulted and versioned." },
      {
        code: {
          title: "A Loader That Never Crashes",
          kind: "js",
          prompt: "Write `loadSave(text)`. It always returns an object shaped like `DEFAULTS`, with `version: 2`.\n\n1. If `text` is null or empty, return a copy of `DEFAULTS`.\n\n2. If `JSON.parse(text)` throws, return a copy of `DEFAULTS`.\n\n3. If the parsed save has `version: 1`, it has `goal` instead of `target`: move `goal` into `target` and drop `goal`.\n\n4. Fill in any field that is missing from `DEFAULTS`, and set `version` to 2.",
          starter: `const DEFAULTS = { version: 2, name: 'Friend', target: 3, days: [] };

function loadSave(text) {
  // 1. nothing saved → copy of DEFAULTS
  // 2. not JSON → copy of DEFAULTS
  // 3. version 1 → goal becomes target
  // 4. fill gaps from DEFAULTS, version 2
  return DEFAULTS;
}

console.log(loadSave('{"version":1,"name":"Ana","goal":5}'));
`,
          tests: [
            { name: "nothing saved gives the defaults", run: "loadSave(null)", expect: { version: 2, name: "Friend", target: 3, days: [] } },
            { name: "an empty string gives the defaults", run: "loadSave('')", expect: { version: 2, name: "Friend", target: 3, days: [] } },
            { name: "broken JSON gives the defaults", run: "loadSave('{oops')", expect: { version: 2, name: "Friend", target: 3, days: [] } },
            { name: "a v1 save is migrated", run: "loadSave('{\"version\":1,\"name\":\"Ana\",\"goal\":5}')", expect: { version: 2, name: "Ana", target: 5, days: [] } },
            { name: "a v2 save keeps its data", run: "loadSave('{\"version\":2,\"name\":\"Bo\",\"target\":4,\"days\":[\"2026-12-01\"]}')", expect: { version: 2, name: "Bo", target: 4, days: ["2026-12-01"] } },
            { name: "the defaults are never changed", run: "(() => { loadSave(null).days.push('x'); return DEFAULTS.days.length; })()", expect: 0 },
          ],
          hints: [
            "Wrap the parse: `let data; try { data = JSON.parse(text); } catch { return fresh(); }` where `fresh()` returns `{ ...DEFAULTS, days: [] }`.",
            "For version 1: `if (data.version === 1) { data.target = data.goal; delete data.goal; }`.",
            "Finish with `return { ...DEFAULTS, days: [], ...data, version: 2 };` — later spreads win, so saved fields beat defaults.",
          ],
          solution: `const DEFAULTS = { version: 2, name: 'Friend', target: 3, days: [] };

function fresh() {
  return { ...DEFAULTS, days: [] };
}

function loadSave(text) {
  if (!text) return fresh();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return fresh();
  }
  if (!data || typeof data !== 'object') return fresh();
  if (data.version === 1) {
    data.target = data.goal;
    delete data.goal;
  }
  return { ...fresh(), ...data, version: 2 };
}

console.log(loadSave('{"version":1,"name":"Ana","goal":5}'));
`,
          after: "That loader means you can change your app next month without wiping anyone's data. Real apps, and real games, do exactly this.",
        },
      },
      { say: "One trap in that exercise: a copy that shares its inner array. Change one, and you change the defaults for everyone. Always copy what you hand out." },
      {
        check: {
          ask: "You rename a field in version 2 of your app. What keeps version 1 users' data safe?",
          replies: [
            "Ask every user to clear their data",
            "A version number in the save, and a migration that upgrades old saves on load",
            "Never change a field name again",
            "Catch the error and show a blank app",
          ],
          right: 1,
          why: "The version tells your loader what shape it is reading. The migration moves old fields into new ones, so nobody loses anything.",
        },
      },
      { say: "One more practical check: will it fit? Do the arithmetic before you choose where to store things." },
      {
        solve: {
          title: "Will It Fit in localStorage?",
          prompt: "Plan for about 5,000,000 bytes of localStorage. Each saved journal entry, as JSON, is about 2,000 bytes. About how many entries fit before you run out?",
          answer: 2500,
          unit: "entries",
          accept: ["2,500 entries"],
          hints: [
            "Divide the space you have by the size of one entry.",
            "5,000,000 ÷ 2,000 = ?",
          ],
          solution: "5,000,000 ÷ 2,000 = 2,500 entries. A daily journal would last years; a photo per entry would not fit at all.",
          after: "Text is small. Pictures are not. Store images on a real host, not in localStorage.",
        },
      },
      { pause: "Any questions about saving data, versions or migrations?" },
      {
        explain: {
          ask: "Explain to a teammate why every save should carry a version number, and what happens without one.",
          look: ["version", "migration", "old saves", "rename"],
          model: "When we change the shape of our data, old saves still have the old shape. A version number tells the loader which shape it is reading, so a migration can upgrade it. Without one, renamed fields read as undefined and users seem to lose their data.",
        },
      },
      { say: "Give users a way out too: an Export button that downloads their data as a file. It is a backup, and it builds trust." },
    ],
    recap: [
      "localStorage keeps strings for one site in one browser. Save JSON with stringify, load it with parse.",
      "Never trust a save: catch broken JSON and fall back to copies of your defaults.",
      "Put a version in every save and migrate old ones on load, so changes never wipe user data.",
      "Do the storage arithmetic first. Big files and data shared across devices need a server.",
    ],
    words: [
      { term: "localStorage", means: "A small store of text in the browser, kept per site and per device, that survives closing the tab." },
      { term: "JSON", means: "A text format for data. JSON.stringify turns data into it; JSON.parse turns it back." },
      { term: "default", means: "The value used when nothing else has been given or saved." },
      { term: "schema", means: "The shape of your data: which fields it has and what type each one is." },
      { term: "migration", means: "Code that upgrades data saved in an old shape to the new one." },
    ],
    homework: {
      deed: "Add a versioned, crash-proof loader to my capstone's saved data",
      how: "1. Find where your capstone saves data (localStorage, a file or a database).\n2. Write down its current shape. That is version 1.\n3. Add `version: 1` to every save from now on.\n4. Write a loader like today's: missing or broken data falls back to defaults, and a version check is ready for future migrations.\n5. Test it: in your browser's DevTools, open Application → Local Storage, change the saved text to nonsense, and reload. The app must still open.\n6. Add an Export button that downloads the data as a .json file, and commit.",
      link: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: "cs303-8",
    title: "Debugging: Reproduce, Isolate, Fix",
    minutes: 13,
    goals: [
      "Reproduce a bug reliably before trying to fix it",
      "Narrow a bug down with logs, breakpoints and halving",
      "Fix the cause, not the symptom, and add a test so it stays fixed",
    ],
    steps: [
      {
        say: "Every product ships with bugs. What separates a pro is not fewer bugs. It is a calm, repeatable way to find them.",
        board: {
          title: "8: Debugging",
          lines: [
            "1. Reproduce it, every time",
            "2. Read the error, all of it",
            "3. Isolate: halve the search",
            "4. Fix the cause, add a test",
          ],
        },
      },
      { say: "Step one: reproduce. Write the exact steps that make it happen. If you can't make it happen on purpose, you can't know you fixed it." },
      { say: "Step two: read the error. The whole message, and the stack trace under it. It names the file and the line. People skip this and guess." },
      {
        say: "Step three: isolate. Cut the search in half each time. Is the data wrong before this function, or after? Log it at the middle and see.",
        board: {
          title: "Tools for Isolating",
          lines: [
            "console.log the value at the halfway point",
            "DevTools: set a breakpoint, step line by line",
            "Network tab: did the request fail?",
            "git bisect: which commit broke it?",
          ],
        },
      },
      { say: "Breakpoints beat a wall of logs. In the browser's DevTools, open Sources, click a line number, and the code pauses there so you can look around." },
      {
        check: {
          ask: "A user says “sometimes my total is wrong”. What do you do first?",
          replies: [
            "Rewrite the total function from scratch",
            "Find exact steps that make the wrong total happen every time",
            "Add more features so they forget about it",
            "Tell them to clear their cache",
          ],
          right: 1,
          why: "Without a reliable way to reproduce it, every fix is a guess and you cannot prove it worked. Get the steps first.",
        },
      },
      {
        say: "Here is a real bug from a shopping cart. Prices come from a form, so they are strings. Watch what plus does with strings.",
        board: {
          title: "A Real Bug",
          lines: ["Expected 8.98, got “04.994.99”"],
          code: `let total = 0;
for (const item of cart) {
  total = total + item.price; // '4.99'
}
// 0 + '4.99' → '04.99'  (joined, not added)`,
        },
      },
      { say: "The symptom is a weird total. The cause is strings. Patching the display would hide it. Converting the prices fixes it." },
      { say: "And there is a second bug hiding. In JavaScript, 0.1 plus 0.2 is not exactly 0.3. Money should be counted in whole cents." },
      {
        code: {
          title: "Fix the Cart Total",
          kind: "js",
          prompt: "The cart below has prices as strings like `'4.99'`. Write `cartTotalCents(cart)` that returns the total in WHOLE CENTS.\n\n1. Each item has `price` (a string) and `qty` (a number).\n\n2. Turn each price into cents with `Math.round(Number(price) * 100)`.\n\n3. Add up cents × qty for every item and return the number.\n\n4. Skip any item whose price is not a number (`Number.isNaN`).",
          starter: `const cart = [
  { name: 'Bread', price: '4.99', qty: 1 },
  { name: 'Milk', price: '3.99', qty: 2 },
];

function cartTotalCents(cart) {
  let total = 0;
  for (const item of cart) {
    total = total + item.price; // the bug
  }
  return total;
}

console.log(cartTotalCents(cart));
`,
          tests: [
            { name: "the sample cart is 1297 cents", run: "cartTotalCents(cart)", expect: 1297 },
            { name: "an empty cart is 0", run: "cartTotalCents([])", expect: 0 },
            { name: "0.10 and 0.20 make exactly 30", run: "cartTotalCents([{ price: '0.10', qty: 1 }, { price: '0.20', qty: 1 }])", expect: 30 },
            { name: "a bad price is skipped", run: "cartTotalCents([{ price: 'free!', qty: 1 }, { price: '2.50', qty: 2 }])", expect: 500 },
            { name: "it returns a number, not a string", run: "typeof cartTotalCents(cart)", expect: "number" },
          ],
          hints: [
            "Inside the loop: `const cents = Math.round(Number(item.price) * 100);`",
            "Then `if (Number.isNaN(cents)) continue;` skips a bad price.",
            "Finally `total += cents * item.qty;` and return `total` after the loop.",
          ],
          solution: `const cart = [
  { name: 'Bread', price: '4.99', qty: 1 },
  { name: 'Milk', price: '3.99', qty: 2 },
];

function cartTotalCents(cart) {
  let total = 0;
  for (const item of cart) {
    const cents = Math.round(Number(item.price) * 100);
    if (Number.isNaN(cents)) continue;
    total += cents * item.qty;
  }
  return total;
}

console.log(cartTotalCents(cart));
`,
          after: "Cents in, cents out, and only turn it into dollars when you show it. Banks and payment services count money the same way.",
        },
      },
      { say: "Then leave a regression test behind, as in lesson four. Here: a cart with '0.10' and '0.20' must total exactly 30 cents." },
      { say: "When you don't know which change broke something, git bisect halves the commits for you. You mark good or bad, and it zeroes in." },
      {
        check: {
          ask: "The cart shows “04.99” instead of 4.99. Which change fixes the cause, not the symptom?",
          replies: [
            "Cut the leading 0 off the text before showing it",
            "Turn each price into a number of cents before adding",
            "Show the total with toFixed(2)",
          ],
          right: 1,
          why: "The cause is adding strings, which joins them. Trimming or formatting the display only hides it; the next cart would still be wrong. Convert the prices, and the sum is right.",
        },
      },
      {
        solve: {
          title: "How Many Bisect Steps?",
          prompt: "A feature worked 100 commits ago and is broken now. git bisect halves the range at each step. At most how many steps does it take to find the commit that broke it? (Find the smallest n with 2ⁿ ≥ 100.)",
          answer: 7,
          unit: "steps",
          accept: ["7 steps"],
          hints: [
            "Count the halvings: 100 → 50 → 25 → 13 → …",
            "2⁶ = 64 is too small. 2⁷ = 128 covers 100.",
          ],
          solution: "Each step halves the range: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. 2⁷ = 128 ≥ 100, so at most 7 steps.",
          after: "Seven checks instead of a hundred. Halving is the most powerful trick in debugging.",
        },
      },
      { pause: "Questions about reproducing, isolating, or the tools?" },
      {
        say: "When you are truly stuck, explain the bug out loud, line by line, to anyone, even a rubber duck. Saying it often shows you the mistake.",
        board: {
          title: "When You're Stuck",
          lines: [
            "Explain it line by line, out loud",
            "Check your assumptions: log what you're SURE of",
            "Take a 10-minute walk",
            "Ask with steps, expected, actual, what you tried",
          ],
        },
      },
      {
        note: {
          prompt: "Write the four debugging steps in your own words, and the one you skip most often.",
          example: "Reproduce it with exact steps. Read the whole error. Halve the search with logs or breakpoints. Fix the cause and add a test. I skip reading the error — I start guessing.",
        },
      },
      { say: "Next time we run through the checklist that turns a working app into a shippable one." },
    ],
    recap: [
      "Reproduce first: exact steps that make the bug happen every time.",
      "Read the whole error and stack trace, then halve the search with logs, breakpoints or git bisect.",
      "Fix the cause, not the symptom. Count money in whole cents.",
      "Add a test for every bug you fix, so it can never come back unnoticed.",
    ],
    words: [
      { term: "reproduce", means: "Make a bug happen on purpose, with exact steps, every time." },
      { term: "stack trace", means: "The list under an error showing which functions were running, with files and line numbers." },
      { term: "breakpoint", means: "A marked line where the debugger pauses the code so you can inspect values." },
      { term: "git bisect", means: "A git command that halves your history to find the commit that introduced a bug." },
      { term: "regression test", means: "A test written for a fixed bug, so it is caught at once if it ever returns." },
    ],
    homework: {
      deed: "Find, fix and test one real bug in my capstone, with a written bug log",
      how: "1. Use your capstone for 10 minutes like a new user, or open your issue list, and pick one real bug.\n2. Write exact steps to reproduce it, plus what you expected and what happened.\n3. Open DevTools. Read the Console's error in full, then set a breakpoint in Sources at the suspect line and step through.\n4. Find the cause (not just the symptom) and fix it.\n5. Add a test, or at least a written check, that would have caught it.\n6. Commit with a message like “Fix: total joined prices as text (closes #12)”. Keep your notes as a short bug log in the repo.",
      link: "https://developer.chrome.com/docs/devtools/javascript",
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: "cs303-9",
    title: "The Ship Checklist",
    minutes: 13,
    goals: [
      "Run a pre-launch checklist covering errors, mobile, speed and access",
      "Make a form usable by keyboard and screen reader users",
      "Use Lighthouse to measure a page and find its biggest problem",
    ],
    steps: [
      {
        say: "Pilots run a checklist before every flight, however experienced they are. Shipping software deserves the same.",
        board: {
          title: "9: The Ship Checklist",
          lines: [
            "Works: the main task, start to finish",
            "Fails well: clear errors, no blank screens",
            "Phones: readable without zooming",
            "Fast: small images, quick first load",
            "Everyone: keyboard, labels, contrast, alt text",
          ],
        },
      },
      { say: "First line: the main task works start to finish on a fresh browser. Use a private window, so no old saved data hides a bug." },
      { say: "Second: it fails well. Turn off your Wi-Fi and try it. A friendly “Couldn't reach the server, try again” beats a frozen spinner." },
      { say: "Third: phones. Most of your users will open your link on one. You need the viewport meta tag, or the page shows tiny and zoomed out." },
      {
        say: "Fourth: speed. The usual culprit is one huge photo. Resize images to the size they're shown, and use a modern format like WebP.",
        board: {
          title: "Measure It: Lighthouse",
          lines: [
            "Chrome DevTools → Lighthouse → Analyze",
            "Scores 0–100: Performance, Accessibility,",
            "Best Practices, SEO",
            "Read the top suggestion, fix it, run again",
          ],
        },
      },
      {
        check: {
          ask: "Your Lighthouse performance score is low, and one hero photo is 2.4 MB. What is the likely first fix?",
          replies: [
            "Buy a faster laptop",
            "Resize and compress the photo to the size it is shown",
            "Add more JavaScript to load it",
            "Remove the page's title",
          ],
          right: 1,
          why: "One oversized image can be most of a page's weight. Shrinking it to its display size and compressing it is often the single biggest speed win.",
        },
      },
      { say: "Let's prove it with numbers before we move on." },
      {
        solve: {
          title: "New Page Weight",
          prompt: "Your page downloads 3,000 KB in all. The hero photo alone is 2,400 KB. You resize and compress it to 200 KB. What does the whole page weigh now, in KB?",
          answer: 800,
          unit: "KB",
          accept: ["800 KB", "800kb"],
          hints: [
            "Take the old photo out of the total, then put the new one in.",
            "3,000 − 2,400 + 200 = ?",
          ],
          solution: "3,000 − 2,400 = 600 KB without the photo. 600 + 200 = 800 KB. The page is now under a third of its old weight.",
          after: "One change, a page nearly four times lighter. Measure first, and the biggest win usually jumps out.",
        },
      },
      {
        say: "Fifth: everyone can use it. About one in four U.S. adults has a disability. Accessibility is not extra. It is part of working.",
        board: {
          title: "Accessible Forms",
          lines: [
            "Every input has a <label for=\"…\">",
            "Real <button>s, not clickable <div>s",
            "Images: alt text that says what they show",
            "Errors in words, not color alone",
            "Tab through it: can you do everything?",
          ],
        },
      },
      { say: "A label tied to its input lets a screen reader say “Email, edit text”. A placeholder alone vanishes when you type and isn't read reliably." },
      { say: "Your slate: a sign-up checker. Write the function that runs the form's checks and returns the messages a user would see." },
      {
        code: {
          title: "Errors a Person Can Read",
          kind: "js",
          prompt: "Write `checkSignup(form)`. `form` has `email`, `password` and `agree` (true or false). Return an array of error messages, in this order, or `[]` if all is well.\n\n1. If the trimmed email has no `@`, or nothing before or after it: `'Enter an email like name@example.com'`.\n\n2. If the password is shorter than 12 letters: `'Use at least 12 characters'`.\n\n3. If `agree` is not true: `'Please accept the terms'`.",
          starter: `function checkSignup(form) {
  const errors = [];
  // 1. email
  // 2. password length
  // 3. agree
  return errors;
}

console.log(checkSignup({ email: 'ana', password: 'short', agree: false }));
`,
          tests: [
            { name: "a good form has no errors", run: "checkSignup({ email: 'ana@example.com', password: 'correct horse b', agree: true })", expect: [] },
            { name: "every error, in order", run: "checkSignup({ email: 'ana', password: 'short', agree: false })", expect: ["Enter an email like name@example.com", "Use at least 12 characters", "Please accept the terms"] },
            { name: "nothing before the @ is an error", run: "checkSignup({ email: '@example.com', password: 'abcdefghijkl', agree: true })", expect: ["Enter an email like name@example.com"] },
            { name: "nothing after the @ is an error", run: "checkSignup({ email: 'ana@', password: 'abcdefghijkl', agree: true })", expect: ["Enter an email like name@example.com"] },
            { name: "spaces around the email are fine", run: "checkSignup({ email: '  ana@example.com ', password: 'abcdefghijkl', agree: true })", expect: [] },
            { name: "12 characters exactly is enough", run: "checkSignup({ email: 'a@b.co', password: 'abcdefghijkl', agree: true })", expect: [] },
          ],
          hints: [
            "For the email: `const e = form.email.trim(); const at = e.indexOf('@');` — it is bad if `at < 1` or `at === e.length - 1`.",
            "Password: `if (form.password.length < 12) errors.push('Use at least 12 characters');`",
            "Agree: `if (form.agree !== true) errors.push('Please accept the terms');` then return `errors`.",
          ],
          solution: `function checkSignup(form) {
  const errors = [];
  const e = form.email.trim();
  const at = e.indexOf('@');
  if (at < 1 || at === e.length - 1) {
    errors.push('Enter an email like name@example.com');
  }
  if (form.password.length < 12) {
    errors.push('Use at least 12 characters');
  }
  if (form.agree !== true) {
    errors.push('Please accept the terms');
  }
  return errors;
}

console.log(checkSignup({ email: 'ana', password: 'short', agree: false }));
`,
          after: "Each message says what to DO, not just “invalid”. Show them in words next to each field, and the form works for everyone.",
        },
      },
      {
        check: {
          ask: "Your form marks a wrong field only by turning its border red. Who is left out?",
          replies: [
            "Nobody, red is universal",
            "People who are color-blind or use a screen reader",
            "Only people on phones",
          ],
          right: 1,
          why: "Color alone carries no meaning for a screen reader, and many people can't tell red from green. Always say the error in words, next to the field.",
        },
      },
      { pause: "Questions about the checklist, Lighthouse, or accessibility?" },
      {
        say: "Make the checklist yours. Keep it in your repo as CHECKLIST.md, and run it before every release, not just the first one.",
        board: {
          title: "CHECKLIST.md",
          lines: [
            "[ ] Main task works in a private window",
            "[ ] Offline: a clear message, no blank screen",
            "[ ] Phone: readable, buttons easy to tap",
            "[ ] Lighthouse run, top fix made",
            "[ ] Keyboard only: every step reachable",
          ],
        },
      },
      { say: "Tick it honestly. A box you tick without checking is worse than no box, because now you believe it." },
      {
        explain: {
          ask: "Explain to a friend why a “working” app is not yet ready to ship, using two items from today's checklist.",
          look: ["phone", "error", "accessibility", "speed"],
          model: "It can work on my laptop and still fail real users. On a phone it may be unreadable without the viewport tag, and a huge image can make it slow to load. If the form has no labels, screen reader users can't use it at all. The checklist catches those before users do.",
        },
      },
      { say: "That ends Practice. Next unit, On the Job: real cases, the way paid teams handle them." },
    ],
    recap: [
      "Run a checklist before every release: works, fails well, phones, speed, accessibility.",
      "Lighthouse in Chrome DevTools scores a page; fix the top suggestion, then measure again.",
      "Oversized images are the usual speed problem: resize to display size and compress.",
      "Label every input, use real buttons, write alt text, and say errors in words, not color.",
    ],
    words: [
      { term: "viewport meta tag", means: "A line in the page's head that tells phones to show the page at their own width." },
      { term: "Lighthouse", means: "A free tool in Chrome DevTools that scores a page's speed, accessibility and more." },
      { term: "accessibility", means: "Making software usable by everyone, including people with disabilities. Often shortened to a11y." },
      { term: "screen reader", means: "Software that reads a screen aloud for people who are blind or have low vision." },
      { term: "alt text", means: "A short description on an image, read aloud when the image can't be seen." },
      { term: "page weight", means: "The total size of everything a page downloads, a big part of how fast it loads." },
    ],
    homework: {
      deed: "Run a Lighthouse audit on my capstone and fix its top two problems",
      how: "1. Open your capstone's live link in Chrome. Open DevTools → Lighthouse, choose Mobile, and click Analyze.\n2. Save a screenshot of the four scores.\n3. Fix the top two suggestions (often an oversized image, a missing label, or low contrast).\n4. Put the mouse aside: Tab through the whole main task with the keyboard alone. Fix anything you can't reach.\n5. Turn Wi-Fi off and try the main task. Make sure the user sees a clear message.\n6. Run Lighthouse again, screenshot the new scores, and commit a CHECKLIST.md with today's five headings.",
      link: "https://developer.chrome.com/docs/lighthouse/overview",
    },
  },
  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: "cs303-10",
    title: "Case: A Customer's Bug Report",
    minutes: 13,
    goals: [
      "Turn a vague complaint into a clear bug report with steps to reproduce",
      "Triage a pile of issues by severity and by how many people they hurt",
      "Reply to a customer honestly, quickly and without blame",
    ],
    steps: [
      {
        say: "Welcome to On the Job. Each lesson now is a real case. Today's: a small bakery uses the order page you built, and the owner is upset.",
        board: {
          title: "10: A Customer's Bug Report",
          lines: [
            "From: Rosa, Hill Street Bakery",
            "“Orders are disappearing!! Fix it please.”",
            "Step 1: get the facts",
            "Step 2: triage   Step 3: reply",
          ],
        },
      },
      { say: "First feeling: panic, or defending your code. Skip both. Rosa isn't wrong to be upset. Her customers' orders matter to her business." },
      {
        say: "Get the facts by asking the same four things every time. Many teams put them in an issue template so nobody forgets.",
        board: {
          title: "A Good Bug Report",
          lines: [
            "Steps to reproduce: exactly what was done",
            "Expected: what should have happened",
            "Actual: what happened instead",
            "Where: device, browser, time, a screenshot",
          ],
        },
      },
      { say: "You reply to Rosa and ask. She answers: orders placed on her iPad after 7 PM are missing from that day's list. Now you can reproduce it." },
      { say: "The page saves dates in UTC. Rosa is in New York, where 7 PM in winter is already midnight UTC. So late orders land on tomorrow's list." },
      {
        check: {
          ask: "Rosa writes “orders are disappearing”. What should your first reply do?",
          replies: [
            "Explain that your code is fine and it must be her iPad",
            "Thank her, say you are on it, and ask for steps, device and a time it happened",
            "Say nothing until it is fixed",
            "Ask her to reinstall the app",
          ],
          right: 1,
          why: "A fast, calm reply that asks for specific facts gets you a reproducible bug and keeps her trust. Silence or blame loses the customer.",
        },
      },
      {
        say: "Meanwhile, other issues are waiting. Triage sorts them: how bad is each one, and how many people does it hurt?",
        board: {
          title: "Severity Levels",
          lines: [
            "S1 Critical: down, data lost, money wrong",
            "S2 Major: a main task broken, no workaround",
            "S3 Minor: broken, but there is a workaround",
            "S4 Cosmetic: looks wrong, works fine",
          ],
        },
      },
      { say: "Rosa's bug loses orders, so it is S1. A misaligned logo is S4. Fix S1 today. An S4 can wait for a quiet afternoon." },
      { say: "Inside a level, sort by reach: a bug hitting 300 users beats one hitting 3. That's the whole idea. Write it as code." },
      {
        code: {
          title: "Triage the Issue List",
          kind: "js",
          prompt: "Write `triage(issues)`. Each issue has `title`, `severity` (1 is worst, 4 is least) and `users` (how many people it hits). Return the TITLES in the order to fix them.\n\n1. Lower severity number first.\n\n2. Same severity: more users first.\n\n3. Do not change the array you were given.",
          starter: `const issues = [
  { title: 'Logo is blurry', severity: 4, users: 500 },
  { title: 'Late orders vanish', severity: 1, users: 40 },
  { title: 'Receipt email slow', severity: 3, users: 120 },
  { title: 'Checkout fails on Safari', severity: 1, users: 90 },
];

function triage(issues) {
  return [];
}

console.log(triage(issues));
`,
          tests: [
            { name: "fixed in the right order", run: "triage(issues)", expect: ["Checkout fails on Safari", "Late orders vanish", "Receipt email slow", "Logo is blurry"] },
            { name: "an empty list gives an empty list", run: "triage([])", expect: [] },
            { name: "the original order is unchanged", run: "(() => { triage(issues); return issues[0].title; })()", expect: "Logo is blurry" },
            { name: "severity beats user count", run: "triage([{ title: 'a', severity: 2, users: 1 }, { title: 'b', severity: 3, users: 999 }])", expect: ["a", "b"] },
          ],
          hints: [
            "Copy first: `[...issues]`, then call `.sort()` on the copy.",
            "The compare function: `(a, b) => a.severity - b.severity || b.users - a.users`.",
            "Finish with `.map((i) => i.title)`.",
          ],
          solution: `const issues = [
  { title: 'Logo is blurry', severity: 4, users: 500 },
  { title: 'Late orders vanish', severity: 1, users: 40 },
  { title: 'Receipt email slow', severity: 3, users: 120 },
  { title: 'Checkout fails on Safari', severity: 1, users: 90 },
];

function triage(issues) {
  return [...issues]
    .sort((a, b) => a.severity - b.severity || b.users - a.users)
    .map((i) => i.title);
}

console.log(triage(issues));
`,
          after: "Real teams do this in their issue tracker with labels, like S1 and S2. The thinking is exactly your compare function.",
        },
      },
      {
        check: {
          ask: "Which issue is S1 under today's scale?",
          replies: [
            "The footer's font is slightly off",
            "Payments charge customers twice",
            "A search filter is missing, but you can scroll instead",
          ],
          right: 1,
          why: "Money wrong is critical. The font is cosmetic (S4), and a missing filter with a workaround is minor (S3).",
        },
      },
      { pause: "Questions about bug reports or triage?" },
      {
        say: "Now the reply. Short, honest, no jargon, no blame. Say what happened, what you did, and what she should do, if anything.",
        board: {
          title: "Reply to Rosa",
          lines: [
            "Thanks for flagging this, it was a real bug",
            "Orders after 7 PM were filed under the next day",
            "No orders were lost; all now show correctly",
            "Fixed today, and I added a test so it stays fixed",
          ],
        },
      },
      { say: "Keep it short enough to read on a phone. Rosa runs a bakery. She needs to know her orders are safe, not how time zones work." },
      { say: "Notice: “no orders were lost” — only say that if you checked. Never promise what you haven't confirmed. Trust is built on accurate updates." },
      {
        note: {
          prompt: "Write the four parts of a good bug report, and the first line you would send an upset customer.",
          example: "Steps, expected, actual, where. “Thanks for telling me — I'm looking into it now. Could you tell me which device and roughly what time it happened?”",
        },
      },
      { say: "Next case: a teammate's pull request lands on your desk for review." },
    ],
    recap: [
      "A good bug report has steps to reproduce, expected, actual, and where (device, browser, time).",
      "Triage by severity first (S1 down or data lost … S4 cosmetic), then by how many users it hits.",
      "Reply fast and calmly: thank them, ask for facts, then say what happened and what you fixed.",
      "Never promise what you haven't checked. Accurate updates build trust.",
    ],
    words: [
      { term: "bug report", means: "A written description of a problem: steps, expected result, actual result, and where it happened." },
      { term: "issue template", means: "A pre-written form for new issues, so every report asks for the same facts." },
      { term: "triage", means: "Sorting problems so the most important ones get fixed first." },
      { term: "severity", means: "How bad a bug is, from critical (S1) to cosmetic (S4)." },
      { term: "UTC", means: "Coordinated Universal Time, the world's reference clock. Servers often store times in it." },
    ],
    homework: {
      deed: "Add an issue template to my capstone repo and triage my open issues",
      how: "1. In your capstone's GitHub repo, create the file .github/ISSUE_TEMPLATE/bug_report.md with four headings: Steps to reproduce, Expected, Actual, Device and browser.\n2. Open a new issue to check the template appears.\n3. Create labels S1, S2, S3 and S4 and give every open issue one.\n4. Sort your issues by severity, then by how many users each one hits. Write the top three in your README's To Do section.\n5. If anyone has reported a problem, send them a short, honest reply: thanks, what you found, and what happens next.",
      link: "https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository",
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: "cs303-11",
    title: "Case: Reviewing a Pull Request",
    minutes: 13,
    goals: [
      "Write a pull request description a reviewer can act on",
      "Review a change for correctness, safety and clarity, kindly",
      "Spot and fix untrusted text put straight into a page",
    ],
    steps: [
      {
        say: "Today's case: your teammate Dev opens a pull request adding comments to your recipe site. You are the reviewer. Nothing merges without you.",
        board: {
          title: "11: Reviewing a Pull Request",
          lines: [
            "A PR: a branch, a description, a diff",
            "Small PRs get real reviews",
            "Check: does it work, is it safe, is it clear?",
            "Comment on the code, never the person",
          ],
        },
      },
      { say: "Start with the description. A good one saves the reviewer twenty minutes. A missing one means you'll be guessing." },
      {
        say: "Many teams use a PR template with these four parts. Dev's PR says “added comments” and nothing else. That's your first comment.",
        board: {
          title: "A Good PR Description",
          lines: [
            "What: one sentence on the change",
            "Why: the issue or story it closes (#14)",
            "How to test: steps a reviewer can follow",
            "Screenshots for anything you can see",
          ],
        },
      },
      { say: "Next, size. Reviews of a few hundred lines catch far more than reviews of a few thousand. Dev's is 120 lines. Good." },
      { say: "Did the checks pass? If tests run automatically on the PR, read the result before reading code. Red checks come first." },
      {
        say: "Now the code. Here is the line that shows a comment on the page. Look hard at it. What could a visitor type?",
        board: {
          title: "The Line in Dev's Diff",
          code: `const div = document.createElement('div');
div.innerHTML = '<b>' + c.name + '</b> '
  + c.text;
list.append(div);`,
        },
      },
      { say: "If someone types a script tag into a comment, innerHTML puts it into every visitor's page. That attack is called cross-site scripting, or XSS." },
      {
        check: {
          ask: "A visitor's comment is put into the page with innerHTML. What is the risk?",
          replies: [
            "The page loads a little slower",
            "Their text can run as code in every other visitor's browser",
            "The comment is shown in bold",
            "There is no risk, browsers block it all",
          ],
          right: 1,
          why: "innerHTML reads text as HTML, so markup in a comment becomes part of the page, and can run scripts or fake a login form. That is XSS, one of the most common web flaws.",
        },
      },
      { say: "The safest fix is textContent, which never reads HTML. Where you must build HTML from a string, escape the five special characters first." },
      {
        code: {
          title: "Escape Before You Show",
          kind: "js",
          prompt: "Write `escapeHtml(text)` so a comment can be shown safely. Replace each special character with its entity:\n\n`&` → `&amp;`   `<` → `&lt;`   `>` → `&gt;`   `\"` → `&quot;`   `'` → `&#39;`\n\nReplace `&` FIRST, or you will escape your own escapes. If `text` is not a string, turn it into one with `String(text)`.",
          starter: `function escapeHtml(text) {
  return text;
}

console.log(escapeHtml('<script>alert(1)</script>'));
`,
          tests: [
            { name: "a script tag is defused", run: "escapeHtml('<script>alert(1)</script>')", expect: "&lt;script&gt;alert(1)&lt;/script&gt;" },
            { name: "& is escaped once", run: "escapeHtml('Salt & pepper')", expect: "Salt &amp; pepper" },
            { name: "quotes are escaped", run: "escapeHtml('\"hi\" it\\'s')", expect: "&quot;hi&quot; it&#39;s" },
            { name: "an existing entity is escaped, not trusted", run: "escapeHtml('&lt;')", expect: "&amp;lt;" },
            { name: "a number becomes text", run: "escapeHtml(42)", expect: "42" },
          ],
          hints: [
            "Start with `String(text)`, then chain `.replace(/&/g, '&amp;')` before the rest.",
            "Each replace needs the `g` flag, or only the first match changes.",
            "Then `.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').replace(/'/g, '&#39;')`.",
          ],
          solution: `function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, "&#39;");
}

console.log(escapeHtml('<script>alert(1)</script>'));
`,
          after: "Good. In Dev's code, though, the simplest fix is textContent on two spans. Reach for escaping only when you truly must build HTML from strings.",
        },
      },
      {
        say: "Now write the review comment. Specific, kind, and with a reason. Mark small things as nits so Dev knows what blocks the merge.",
        board: {
          title: "Review Comments",
          lines: [
            "Blocking: “innerHTML lets a comment run script",
            "(XSS). Could we use textContent here?”",
            "nit: “Maybe name c → comment for clarity.”",
            "Praise: “Nice test for the empty comment!”",
          ],
        },
      },
      { say: "Then choose: Approve, Comment, or Request changes. Here it's Request changes, because of the XSS. Say clearly what would make it approvable." },
      {
        check: {
          ask: "Which review comment is the most useful?",
          replies: [
            "“This is wrong.”",
            "“Line 12: innerHTML with user text allows XSS. Could we use textContent instead?”",
            "“I would have written this differently.”",
          ],
          right: 1,
          why: "It points to the line, names the problem and why it matters, and suggests a fix. The others give Dev nothing to act on, and the first one stings.",
        },
      },
      { pause: "Questions about pull requests or reviewing?" },
      { say: "And when you are the author, review your own diff first. Read it top to bottom on GitHub before you ask anyone. You'll catch half the nits yourself." },
      {
        explain: {
          ask: "Explain to a new teammate what makes a pull request easy to review, and how you'd comment on a problem you find.",
          look: ["small", "description", "how to test", "specific", "kind"],
          model: "Keep it small and focused on one change, and write what it does, why, and how to test it, with screenshots if it's visual. When I review, I point to the exact line, say what the problem is and why it matters, suggest a fix, and keep it about the code, not the person.",
        },
      },
      { say: "Next case: secrets, privacy, and the data you collect." },
    ],
    recap: [
      "A PR description says what, why, how to test, and shows screenshots. Small PRs get better reviews.",
      "Review in order: checks passing, description, then the code for correctness, safety and clarity.",
      "Never put user text into innerHTML. Use textContent, or escape &, <, >, quotes first.",
      "Comments point to a line, say why, and suggest a fix. Mark nits so it's clear what blocks merging.",
    ],
    words: [
      { term: "pull request", means: "A request to merge a branch's changes, with a description, a diff and a place to review it." },
      { term: "diff", means: "The lines added and removed by a change, shown side by side or in red and green." },
      { term: "XSS", means: "Cross-site scripting: an attack where text from one user runs as code in other users' browsers." },
      { term: "escape", means: "Replace special characters so text is shown as text, never read as code." },
      { term: "nit", means: "A small, non-blocking review comment, like a naming or spacing suggestion." },
    ],
    homework: {
      deed: "Review one pull request with care, and add a PR template to my repo",
      how: "1. Add the file .github/pull_request_template.md to your capstone repo with four headings: What, Why, How to test, Screenshots.\n2. Make one small change on a new branch, open a pull request, and fill in the template.\n3. Review your own diff on GitHub line by line and leave yourself at least one comment.\n4. Search your code for innerHTML. Anywhere it shows text a user typed, switch to textContent.\n5. If you have a friend or classmate who codes, swap a PR and review each other's: one blocking comment if you find a problem, one nit, one honest piece of praise.",
      link: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews",
    },
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: "cs303-12",
    title: "Case: Secrets, Privacy and Safe Defaults",
    minutes: 13,
    goals: [
      "Keep API keys and passwords out of your code and your repo",
      "Collect only the personal data a feature needs, and say so plainly",
      "Hide secrets and personal data from your logs",
    ],
    steps: [
      {
        say: "Today's case is a bad morning. A friend's app ran up a large bill overnight. Their API key was in a public GitHub repo, and someone found it.",
        board: {
          title: "12: Secrets and Privacy",
          lines: [
            "Secrets never go in code or git",
            "Leaked? Revoke and replace it now",
            "Collect less, keep less",
            "Tell users plainly what you keep",
          ],
        },
      },
      { say: "Bots scan public repos for keys constantly. A key pushed to a public repo can be found and abused within minutes." },
      {
        say: "You learned the rule in lesson five: keys live in environment variables. Locally, that means a .env file that git ignores.",
        board: {
          title: "Keeping a Key Out of Git",
          lines: [".env holds the key  ·  .gitignore lists .env", "The code reads process.env"],
          code: `# .gitignore
.env
node_modules/

// server.js
const key = process.env.API_KEY;`,
        },
      },
      { say: "And a key in browser code is public, whatever you name it. Anyone can open DevTools and read it. Secret keys live on a server." },
      {
        check: {
          ask: "You realize you pushed an API key to GitHub an hour ago. What do you do first?",
          replies: [
            "Delete the file and push again; that removes it",
            "Revoke the key in the provider's dashboard and make a new one",
            "Make the repo private and hope",
            "Do nothing unless the bill goes up",
          ],
          right: 1,
          why: "Git keeps history, so deleting the file leaves the key in old commits, and it may already be copied. Revoke it first, then put the new one in an environment variable.",
        },
      },
      { say: "Passwords: don't build your own login if you can avoid it. Use a trusted sign-in service." },
      { say: "If you must store passwords, never store them as typed. Store a slow, salted hash made with bcrypt or Argon2." },
      {
        say: "Now privacy. Every piece of personal data you keep is a risk: it can leak. The safest data is data you never collected.",
        board: {
          title: "Collect Less",
          lines: [
            "Ask: does this feature truly need it?",
            "Birthday? Maybe just “over 13”",
            "Delete what you no longer need",
            "Write a plain privacy note: what, why, how long",
          ],
        },
      },
      { say: "A good test for every field on a form: if this leaked tomorrow, could I explain to the user why I had it?" },
      { say: "Laws apply too. Europe has the GDPR, California has the CCPA, and children under 13 in the U.S. have COPPA. Check which ones apply to your users." },
      { say: "Logs are a common leak. Developers log a whole request to debug it, and the password and token go with it into a file nobody guards." },
      { say: "So before anything is logged, redact it: replace secret and personal values with stars. Write that helper now." },
      {
        code: {
          title: "Redact Before You Log",
          kind: "js",
          prompt: "Write `redact(obj)`. It returns a NEW object, the same as `obj` but with secret values hidden.\n\n1. Any key whose name contains `password`, `token`, `secret` or `key` (any case) gets the value `'***'`.\n\n2. Every other value is copied as it is.\n\n3. Do not change `obj`. (One level deep is enough.)",
          starter: `const request = {
  user: 'ana',
  password: 'hunter2hunter2',
  apiKey: 'sk-live-123',
  plan: 'free',
};

function redact(obj) {
  return obj;
}

console.log(redact(request));
`,
          tests: [
            { name: "secrets are hidden, the rest kept", run: "redact(request)", expect: { user: "ana", password: "***", apiKey: "***", plan: "free" } },
            { name: "names are matched in any case", run: "redact({ AUTH_TOKEN: 'abc', Client_Secret: 'x' })", expect: { AUTH_TOKEN: "***", Client_Secret: "***" } },
            { name: "the original is not changed", run: "(() => { redact(request); return request.password; })()", expect: "hunter2hunter2" },
            { name: "an empty object stays empty", run: "redact({})", expect: {} },
          ],
          hints: [
            "Make a new object: `const out = {};` then loop with `for (const [k, v] of Object.entries(obj))`.",
            "Test the name: `/password|token|secret|key/i.test(k)`.",
            "Inside the loop: `out[k] = SECRET.test(k) ? '***' : v;` and return `out` at the end.",
          ],
          solution: `const request = {
  user: 'ana',
  password: 'hunter2hunter2',
  apiKey: 'sk-live-123',
  plan: 'free',
};

const SECRET = /password|token|secret|key/i;

function redact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = SECRET.test(k) ? '***' : v;
  }
  return out;
}

console.log(redact(request));
`,
          after: "Call it everywhere you log a request or an error. One helper, used every time, protects every user's password.",
        },
      },
      {
        check: {
          ask: "Your sign-up form asks for full name, address, phone and birthday. The app is a workout tracker. What is the best change?",
          replies: [
            "Keep them all, they might be useful someday",
            "Ask only for what the tracker needs, like an email to sign in",
            "Ask for more, so the profile looks complete",
          ],
          right: 1,
          why: "Data you never collect can never leak, and fewer fields means more people finish signing up. Collect what a feature needs, and say why.",
        },
      },
      { pause: "Questions about secrets, passwords, privacy or logs?" },
      {
        say: "Last, tell people plainly. A privacy note in everyday words, linked from your footer, is a promise. Then keep it.",
        board: {
          title: "A Plain Privacy Note",
          lines: [
            "What we keep: your email and your workouts",
            "Why: to sign you in and show your history",
            "Who sees it: only you; we never sell it",
            "Delete: Settings → Delete account removes it all",
          ],
        },
      },
      {
        note: {
          prompt: "List every piece of personal data your capstone stores, and next to each, why it needs it, or that you will stop collecting it.",
          example: "Email — to sign in. Display name — shown on shared lists. Birthday — not needed, removing it. IP address in logs — kept 7 days for debugging, then deleted.",
        },
      },
      { say: "This isn't legal advice, and a business with real users should ask a lawyer. But these habits are the baseline every team expects." },
    ],
    recap: [
      "Secrets live in environment variables: a git-ignored .env file locally, the host's settings in production.",
      "Anything in browser code is public. A leaked key must be revoked and replaced, not just deleted.",
      "Collect only what a feature needs, delete what you no longer need, and say it in a plain privacy note.",
      "Redact passwords, tokens and keys before anything is logged.",
    ],
    words: [
      { term: "secret", means: "A value that grants access, like an API key, token or password. It must never be public." },
      { term: "environment variable", means: "A setting given to a program by its environment, the usual home for secrets." },
      { term: ".gitignore", means: "A file listing paths git should never track, such as .env and node_modules." },
      { term: "revoke", means: "Cancel a key or token so it stops working, then issue a new one." },
      { term: "hash", means: "A one-way scramble of a password. Store the hash, never the password itself." },
      { term: "redact", means: "Hide sensitive values, for example by replacing them with stars before logging." },
    ],
    homework: {
      deed: "Audit my capstone for secrets and personal data, and write a privacy note",
      how: "1. Search your capstone's code for key, token, secret and password. Move every secret into a .env file and read it from process.env on the server.\n2. Make sure .env is listed in .gitignore, and run git status to confirm it isn't tracked.\n3. If a real key was ever committed, revoke it in the provider's dashboard and make a new one.\n4. On GitHub, open your repo's Settings, find the security section, and turn on secret scanning and push protection if they're offered.\n5. List every piece of personal data you store and cut what you don't need.\n6. Write a short, plain privacy note (what, why, who sees it, how to delete) and link it in your footer.",
      link: "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning",
    },
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: "cs303-13",
    title: "Case: Launch Day and the Incident",
    minutes: 13,
    goals: [
      "Watch a live product with uptime checks and error alerts",
      "Respond to an outage: roll back first, update users, then fix",
      "Write a blameless incident review that prevents a repeat",
    ],
    steps: [
      {
        say: "Final case. You launched yesterday. This morning the sign-up page fails for everyone. Users are noticing. What now?",
        board: {
          title: "13: Launch Day and the Incident",
          lines: [
            "Know first: alerts, not angry emails",
            "Stop the bleeding: roll back",
            "Tell people what's happening",
            "Fix it, then learn from it, without blame",
          ],
        },
      },
      { say: "You want to hear about it from a tool, not from users. Two cheap tools do most of it: an uptime check, and error reports." },
      {
        say: "An uptime monitor visits your site every few minutes and emails you if it fails. Several services offer a free plan for this.",
        board: {
          title: "Watching a Live Product",
          lines: [
            "Uptime check: is the page up, every 5 min?",
            "Error tracking: what crashed, for whom?",
            "Alert on the RATE of errors, not each one",
            "Someone is on call, and knows it",
          ],
        },
      },
      { say: "Why the rate? One failed request in a thousand is noise. Fifty in a hundred is a fire. An alert that cries wolf gets ignored." },
      { say: "Write the alert rule on your slate. This one decision makes a monitoring system useful or useless." },
      {
        code: {
          title: "When Should It Alert?",
          kind: "js",
          prompt: "Write `shouldAlert(statuses, limit)`. `statuses` is the HTTP status of each recent request, like `[200, 200, 500]`. `limit` is the share of errors allowed, like `0.05` for 5%.\n\n1. A status of 500 or more is an error.\n\n2. With fewer than 20 requests, never alert (too few to judge): return `false`.\n\n3. Otherwise return `true` if errors ÷ requests is MORE than `limit`.",
          starter: `function shouldAlert(statuses, limit) {
  return false;
}

const quiet = Array(99).fill(200).concat([500]);
const fire = Array(50).fill(200).concat(Array(50).fill(503));
console.log(shouldAlert(quiet, 0.05), shouldAlert(fire, 0.05));
`,
          tests: [
            { name: "1% errors is quiet", run: "shouldAlert(quiet, 0.05)", expect: false },
            { name: "50% errors alerts", run: "shouldAlert(fire, 0.05)", expect: true },
            { name: "too few requests never alert", run: "shouldAlert([500, 500, 500], 0.05)", expect: false },
            { name: "404 is not a server error", run: "shouldAlert(Array(30).fill(404), 0.05)", expect: false },
            { name: "exactly the limit does not alert", run: "shouldAlert(Array(19).fill(200).concat([500]), 0.05)", expect: false },
            { name: "just over the limit alerts", run: "shouldAlert(Array(18).fill(200).concat([500, 502]), 0.05)", expect: true },
          ],
          hints: [
            "First: `if (statuses.length < 20) return false;`",
            "Count errors: `const errors = statuses.filter((s) => s >= 500).length;`",
            "Then `return errors / statuses.length > limit;`",
          ],
          solution: `function shouldAlert(statuses, limit) {
  if (statuses.length < 20) return false;
  const errors = statuses.filter((s) => s >= 500).length;
  return errors / statuses.length > limit;
}

const quiet = Array(99).fill(200).concat([500]);
const fire = Array(50).fill(200).concat(Array(50).fill(503));
console.log(shouldAlert(quiet, 0.05), shouldAlert(fire, 0.05));
`,
          after: "A minimum count and a rate. Real error-tracking services let you set exactly these two numbers.",
        },
      },
      {
        say: "The alert fires. The first move is not debugging. It is getting users working again. Roll back to the last version that worked.",
        board: {
          title: "Roll Back First",
          lines: [
            "git revert the bad commit, push, redeploy",
            "Or: redeploy the last good build in the host",
            "Users working again in minutes",
            "THEN find the cause, calmly",
          ],
        },
      },
      {
        check: {
          ask: "Sign-ups broke right after this morning's deploy. What is the best first move?",
          replies: [
            "Debug live in production until you find it",
            "Roll back to the last good version, then investigate",
            "Wait and see if it fixes itself",
            "Post a new feature to distract users",
          ],
          right: 1,
          why: "Rolling back restores service in minutes, and you can then find the cause without users suffering. Debugging under pressure in production often makes things worse.",
        },
      },
      { say: "While it's broken, tell people. A short status note: what's broken, that you're on it, when you'll update next. Silence feels like abandonment." },
      { say: "Teams often promise an uptime target. 99.9% sounds perfect. Work out what it really allows." },
      {
        solve: {
          title: "What Does 99.9% Allow?",
          prompt: "Your host promises 99.9% uptime. A 30-day month has 30 × 24 × 60 = 43,200 minutes. How many minutes of downtime does 99.9% allow in that month?",
          answer: 43.2,
          tolerance: 0.05,
          unit: "minutes",
          accept: ["43.2 minutes"],
          hints: [
            "Downtime allowed is the other 0.1% of the month.",
            "0.1% of 43,200 is 43,200 × 0.001.",
          ],
          solution: "100% − 99.9% = 0.1% = 0.001. 43,200 × 0.001 = 43.2 minutes of downtime a month.",
          after: "Under three-quarters of an hour a month. That is why quick rollbacks matter so much.",
        },
      },
      { pause: "Questions about monitoring, rollbacks, or talking to users during an outage?" },
      {
        say: "Afterward, write it up. A blameless review asks what in the system let a mistake through, not who made it. Blame only teaches people to hide.",
        board: {
          title: "Incident Review",
          lines: [
            "Impact: who was affected, for how long",
            "Timeline: deploy 9:02, alert 9:07, fixed 9:15",
            "Cause: a renamed field the form still sent",
            "Actions: a test for sign-up, a deploy check",
          ],
        },
      },
      { say: "Share it, even for a one-person project. Writing it down is how you learn, and it shows users you take their trust seriously." },
      { say: "The action items are the point. Each should make this kind of failure harder: a test, an alert, a checklist line. Then actually do them." },
      {
        check: {
          ask: "Which incident-review action item is most useful?",
          replies: [
            "“Be more careful next time.”",
            "“Add an automated test that signs up a user before every deploy.”",
            "“The developer who pushed it should apologize.”",
          ],
          right: 1,
          why: "A concrete, automatic safeguard catches the next mistake whoever makes it. “Be careful” changes nothing, and blame teaches people to hide problems.",
        },
      },
      {
        explain: {
          ask: "Explain the order of moves when your live app breaks for everyone, and why rolling back comes before debugging.",
          look: ["roll back", "users", "status", "cause", "review"],
          model: "First restore service by rolling back to the last good version, because users are hurt every minute it's down. Tell users what's happening. Then find the cause calmly, fix it with a test, and write a blameless review with action items so it doesn't happen again.",
        },
      },
      { say: "That ends On the Job. Next unit is yours: we take your capstone to a real 1.0 release." },
    ],
    recap: [
      "Hear about problems from tools: an uptime check and error tracking that alerts on a rate.",
      "When it breaks: roll back first, tell users, then find and fix the cause.",
      "99.9% uptime still allows about 43 minutes down in a 30-day month.",
      "Write a blameless review: impact, timeline, cause, and concrete action items that you then do.",
    ],
    words: [
      { term: "uptime", means: "The share of time a service is up and working, often given as a percentage." },
      { term: "monitoring", means: "Tools that watch a live product and warn you when something goes wrong." },
      { term: "rollback", means: "Putting the last working version back live, to restore service fast." },
      { term: "incident", means: "An unplanned problem that hurts users, like an outage or lost data." },
      { term: "postmortem", means: "A written review of an incident: what happened, why, and what will prevent a repeat." },
      { term: "on call", means: "Being the person responsible for answering alerts during a set time." },
    ],
    homework: {
      deed: "Set up an uptime check on my capstone and write a one-page rollback plan",
      how: "1. Sign up for a free uptime monitor and point it at your capstone's live link, checking every 5 minutes, with alerts to your email.\n2. Make sure errors are visible: at least log server errors, or add a free error-tracking service.\n3. Practice a rollback once, on purpose: make a tiny harmless change, deploy it, then revert it with git revert and redeploy. Time how long it takes.\n4. Write ROLLBACK.md in your repo: the exact steps you just did, and where to post a status note.\n5. Write a short template for an incident review: Impact, Timeline, Cause, Actions.",
      link: "https://sre.google/sre-book/postmortem-culture/",
    },
  },
  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: "cs303-14",
    title: "Project: Plan Your 1.0 Release",
    minutes: 13,
    goals: [
      "Choose the scope of a 1.0 release from real user feedback",
      "Write it as a GitHub milestone of small issues with criteria",
      "Set a release date you can keep, with a buffer and named risks",
    ],
    steps: [
      {
        say: "Welcome to your project. For four lessons you take your capstone from “it's live” to a real 1.0 release: plan, build, check, then show it.",
        board: {
          title: "14: Plan Your 1.0",
          lines: [
            "14 Plan  ·  15 Build  ·  16 Check  ·  17 Show",
            "Today: what goes in 1.0, and when",
            "Start from what users told you",
            "End with a milestone and a date",
          ],
        },
      },
      { say: "No capstone yet? Pick the smallest idea from lesson one, ship its walking skeleton this week, and get three people to try it. Then plan from here." },
      { say: "Start with evidence. Gather everything users said and did since launch: messages, issues, what you watched them struggle with." },
      {
        say: "Then sort it into three piles. Only the first pile is 1.0. The rest waits, written down so nothing is lost.",
        board: {
          title: "Three Piles",
          lines: [
            "1.0: bugs that hurt, and the top 2–3 asks",
            "Next: good ideas, fewer people asked",
            "No: off-mission, however clever",
            "Rule: 1.0 fits in about two weeks",
          ],
        },
      },
      { say: "Keep the No pile kind: thank whoever asked, and tell them it isn't planned. A clear no is better than a maybe that never comes." },
      { say: "Saying no is a skill. Every feature you add is one more thing to test, explain and keep working forever." },
      {
        check: {
          ask: "Five users asked for dark mode, one asked for a chat feature, and two hit a bug that loses their data. What leads your 1.0 list?",
          replies: [
            "The chat feature, it's the most exciting",
            "The data-loss bug, then dark mode",
            "Dark mode, because the most people asked",
            "All three at once",
          ],
          right: 1,
          why: "Data loss is critical whatever the count. After that, the most-asked feature. The single chat request goes on the Next pile.",
        },
      },
      {
        say: "Each 1.0 item becomes a GitHub issue: a user story, its acceptance criteria, a size. Group them in a milestone named 1.0 with a due date.",
        board: {
          title: "One Issue, Ready to Build",
          lines: [
            "#21 Dark mode follows my phone's setting",
            "Given my phone is in dark mode,",
            "when I open the app, then it is dark",
            "Size: 3 hours  ·  Milestone: 1.0",
          ],
        },
      },
      { say: "Now make it fit. You have so many hours. Take the issues in priority order, and skip any one that won't fit in what's left." },
      {
        code: {
          title: "What Fits in 1.0?",
          kind: "js",
          prompt: "Write `planRelease(issues, hours)`. `issues` is already in priority order; each has `title` and `hours`. Return the titles that go into the release.\n\n1. Go through the issues in order.\n\n2. If an issue fits in the hours still left, take it and subtract its hours.\n\n3. If it doesn't fit, skip it and keep going: a smaller one later may still fit.",
          starter: `const backlog = [
  { title: 'Fix: lost data on refresh', hours: 4 },
  { title: 'Dark mode', hours: 3 },
  { title: 'Export to CSV', hours: 6 },
  { title: 'Better empty state', hours: 2 },
];

function planRelease(issues, hours) {
  return [];
}

console.log(planRelease(backlog, 10));
`,
          tests: [
            { name: "takes what fits, skips what doesn't", run: "planRelease(backlog, 10)", expect: ["Fix: lost data on refresh", "Dark mode", "Better empty state"] },
            { name: "plenty of time takes everything", run: "planRelease(backlog, 100).length", expect: 4 },
            { name: "no time takes nothing", run: "planRelease(backlog, 0)", expect: [] },
            { name: "an exact fit is taken", run: "planRelease([{ title: 'a', hours: 5 }], 5)", expect: ["a"] },
          ],
          hints: [
            "Keep `let left = hours;` and an empty `const picked = [];`.",
            "Loop: `for (const issue of issues) { if (issue.hours <= left) { … } }`.",
            "Inside the if: `picked.push(issue.title); left -= issue.hours;` and return `picked` after the loop.",
          ],
          solution: `const backlog = [
  { title: 'Fix: lost data on refresh', hours: 4 },
  { title: 'Dark mode', hours: 3 },
  { title: 'Export to CSV', hours: 6 },
  { title: 'Better empty state', hours: 2 },
];

function planRelease(issues, hours) {
  let left = hours;
  const picked = [];
  for (const issue of issues) {
    if (issue.hours <= left) {
      picked.push(issue.title);
      left -= issue.hours;
    }
  }
  return picked;
}

console.log(planRelease(backlog, 10));
`,
          after: "Export to CSV didn't fit, so it moves to the Next pile. That's planning: an honest list instead of a hopeful one.",
        },
      },
      { say: "How many hours do you really have? Count them from your week, not your hopes. Then plan only about 70% of them. Things always run over." },
      {
        say: "Write a definition of done that every issue must meet. It's your quality bar, agreed before the work starts.",
        board: {
          title: "Definition of Done",
          lines: [
            "All its acceptance criteria pass",
            "A test for any logic it adds",
            "Merged through a pull request",
            "Works on a phone; checklist run",
          ],
        },
      },
      {
        check: {
          ask: "You have 20 free hours before your release date. How many hours of issues should you plan?",
          replies: [
            "25, to push yourself",
            "About 14, leaving a buffer for surprises",
            "Exactly 20",
          ],
          right: 1,
          why: "Estimates run over, bugs appear, life happens. Planning around 70% leaves a buffer, so the date holds and you aren't cutting corners on the last night.",
        },
      },
      { pause: "Questions about scope, issues or dates?" },
      {
        say: "Last, name your risks. What could stop you? Write each one with what you'll do if it happens.",
        board: {
          title: "Risks",
          lines: [
            "Risk: CSV export is harder than it looks",
            "If so: ship 1.0 without it, add it in 1.1",
            "Risk: exam week eats my hours",
            "If so: move the date once, and say so",
          ],
        },
      },
      {
        note: {
          prompt: "Write your 1.0 plan: the three to five issues in it, your hours, your release date, and your biggest risk with what you'll do about it.",
          example: "1.0: fix data loss (4h), dark mode (3h), better empty state (2h). 14 hours planned of 20. Release Saturday the 20th. Risk: exams — if so, cut the empty state, keep the date.",
        },
      },
      { say: "Next lesson you build it, the way teams do: a branch and a pull request for every issue, with tests that run by themselves." },
    ],
    recap: [
      "Plan 1.0 from evidence: bugs that hurt first, then the two or three things most users asked for.",
      "Write each item as an issue with a story, criteria and a size, in a 1.0 milestone with a date.",
      "Plan about 70% of your real hours, and skip what doesn't fit to the Next pile.",
      "Agree a definition of done, and name each risk with what you'll do if it happens.",
    ],
    words: [
      { term: "release", means: "A version of a product made available to users, often named with a number like 1.0." },
      { term: "milestone", means: "A GitHub grouping of issues that must be done by a date, such as a release." },
      { term: "scope", means: "Exactly what is in a piece of work, and just as important, what is not." },
      { term: "definition of done", means: "The quality bar every piece of work must meet before it counts as finished." },
      { term: "buffer", means: "Spare time left in a plan for the surprises that always come." },
      { term: "risk", means: "Something that might go wrong, written down with what you'll do if it does." },
    ],
    homework: {
      deed: "Create a 1.0 milestone with 3–5 sized issues and a release date",
      how: "1. Gather all feedback on your capstone since launch into one list.\n2. Sort it into three piles: 1.0, Next, No.\n3. In your GitHub repo, open Issues → Milestones and create “1.0” with a due date about two weeks out.\n4. For each 1.0 item, open an issue with a user story, Given / When / Then criteria and an hour estimate, and add it to the milestone.\n5. Add up the hours. If they're over 70% of the hours you really have, move the lowest item to Next.\n6. Put your definition of done and your top two risks in the milestone's description.",
      link: "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones",
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: "cs303-15",
    title: "Project: Build It in Pull Requests",
    minutes: 13,
    goals: [
      "Work each issue on its own branch and merge it by pull request",
      "Run your tests automatically on every push with GitHub Actions",
      "Keep main always releasable",
    ],
    steps: [
      {
        say: "Today you build your 1.0, one issue at a time, the way professional teams work. Even alone, this workflow catches mistakes and leaves a record.",
        board: {
          title: "15: Build It in Pull Requests",
          lines: [
            "One issue → one branch → one PR",
            "Tests run by themselves on every push",
            "Merge only when green",
            "main is always safe to release",
          ],
        },
      },
      {
        say: "The loop for each issue. Short-lived branches, a day or two at most, keep merges painless.",
        board: {
          title: "The Loop, per Issue",
          code: `git switch -c fix-data-loss
# build it, commit as it works
git push -u origin fix-data-loss
# open a PR: "Fixes #21"
# checks green, self-review, merge
git switch main && git pull`,
        },
      },
      { say: "Write “Fixes #21” in the PR description. When the PR merges, GitHub closes the issue for you and links the two forever." },
      { say: "Now the safety net. Tests you have to remember to run, you'll forget to run. So make the computer run them on every push." },
      {
        say: "GitHub Actions runs a workflow file from your repo. This one installs your project and runs npm test on every push and pull request.",
        board: {
          title: ".github/workflows/test.yml",
          code: `name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 24 }
      - run: npm ci
      - run: npm test`,
        },
      },
      { say: "Now every PR shows a green tick or a red cross. Turn on branch protection for main, and GitHub won't let a red PR merge." },
      {
        check: {
          ask: "Why run tests automatically on every pull request, instead of by hand?",
          replies: [
            "It makes the app load faster for users",
            "They run every time, even when you forget, and a failing PR can't merge",
            "GitHub requires it for public repos",
          ],
          right: 1,
          why: "Automatic checks never forget and never skip a step on a tired evening. With branch protection, broken code simply can't reach main.",
        },
      },
      { say: "In lesson four you wrote single tests. Now build the runner that runs a whole list of them, the way npm test does." },
      {
        code: {
          title: "A Tiny Test Runner",
          kind: "js",
          prompt: "Write `runTests(fn, cases)`. Each case has `name`, `input` (an array of arguments) and `want`. Return `{ passed, failed }`, where `passed` is a count and `failed` is a list of the failing cases' names.\n\n1. Call `fn(...c.input)` for each case.\n\n2. It passes if `JSON.stringify` of the result equals `JSON.stringify(c.want)`.\n\n3. If `fn` THROWS, that case fails; keep going with the rest.",
          starter: `function add(a, b) {
  if (typeof a !== 'number') throw new Error('not a number');
  return a + b;
}

const cases = [
  { name: 'adds', input: [2, 3], want: 5 },
  { name: 'negatives', input: [-1, -1], want: -2 },
  { name: 'wrong on purpose', input: [1, 1], want: 3 },
  { name: 'throws', input: ['x', 1], want: 2 },
];

function runTests(fn, cases) {
  return { passed: 0, failed: [] };
}

console.log(runTests(add, cases));
`,
          tests: [
            { name: "counts passes and names failures", run: "runTests(add, cases)", expect: { passed: 2, failed: ["wrong on purpose", "throws"] } },
            { name: "no cases, nothing run", run: "runTests(add, [])", expect: { passed: 0, failed: [] } },
            { name: "arrays are compared by value", run: "runTests((n) => [n, n], [{ name: 'pair', input: [1], want: [1, 1] }])", expect: { passed: 1, failed: [] } },
          ],
          hints: [
            "Set `let passed = 0; const failed = [];` and loop `for (const c of cases)`.",
            "Inside, `try { const got = fn(...c.input); … } catch { failed.push(c.name); }`.",
            "In the try: `if (JSON.stringify(got) === JSON.stringify(c.want)) passed++; else failed.push(c.name);`",
          ],
          solution: `function add(a, b) {
  if (typeof a !== 'number') throw new Error('not a number');
  return a + b;
}

const cases = [
  { name: 'adds', input: [2, 3], want: 5 },
  { name: 'negatives', input: [-1, -1], want: -2 },
  { name: 'wrong on purpose', input: [1, 1], want: 3 },
  { name: 'throws', input: ['x', 1], want: 2 },
];

function runTests(fn, cases) {
  let passed = 0;
  const failed = [];
  for (const c of cases) {
    try {
      const got = fn(...c.input);
      if (JSON.stringify(got) === JSON.stringify(c.want)) passed++;
      else failed.push(c.name);
    } catch {
      failed.push(c.name);
    }
  }
  return { passed, failed };
}

console.log(runTests(add, cases));
`,
          after: "That's the heart of every test framework. Real ones, like Jest or Node's built-in node:test, add nicer messages and a lot of conveniences.",
        },
      },
      { say: "Notice the throwing case. A good runner never stops at the first failure. You want the whole list of what's broken in one run." },
      { say: "Node has a test runner built in: put tests in files ending .test.js, and node --test runs them. Make that your npm test script." },
      { say: "What about a feature that takes three PRs? Merge the pieces behind a feature flag: a simple if that keeps it hidden until it's finished." },
      {
        check: {
          ask: "Dark mode is half done, and you need to ship an urgent fix today. How do you keep main releasable?",
          replies: [
            "Hold the fix until dark mode is done",
            "Merge the half-done dark mode behind a feature flag that's off, and ship the fix",
            "Release both and hope nobody notices",
          ],
          right: 1,
          why: "A flag lets unfinished work live in main safely, switched off. main stays releasable, and the urgent fix goes out without waiting.",
        },
      },
      { pause: "Questions about branches, PRs, Actions or flags?" },
      {
        say: "Keep your milestone honest as you go. Every merged PR closes an issue, and the milestone's bar fills. If it's falling behind, cut scope early.",
        board: {
          title: "This Week, Every Session",
          lines: [
            "Pull main, branch for one issue",
            "Build to its criteria, with a test",
            "PR with Fixes #n, green checks, merge",
            "Check the milestone: on track? Cut early",
          ],
        },
      },
      {
        explain: {
          ask: "Explain to a friend why you work on branches with pull requests and automatic tests even when you're the only developer.",
          look: ["branch", "tests", "automatic", "main", "record"],
          model: "Each change is isolated on its own branch, so main always works and I can release any time. The pull request makes me review my own diff, and the automatic tests catch mistakes I'd miss when tired. It also leaves a clear record of what changed and why, which employers can see.",
        },
      },
      { say: "Next lesson: check what you built with real people, measure it, and make it better before release." },
    ],
    recap: [
      "One issue, one short-lived branch, one pull request with “Fixes #n”, merged only when green.",
      "A GitHub Actions workflow runs npm test on every push and PR; branch protection blocks red merges.",
      "A test runner just calls your code with inputs and compares results. node --test is built in.",
      "Unfinished work hides behind a feature flag, so main is always releasable.",
    ],
    words: [
      { term: "branch", means: "A separate line of work in git, so a change can be built without touching main." },
      { term: "continuous integration", means: "Building and testing every change automatically as it is pushed. Often called CI." },
      { term: "GitHub Actions", means: "GitHub's built-in service that runs workflows, like tests, when things happen in a repo." },
      { term: "workflow", means: "A file in .github/workflows that says what Actions should run, and when." },
      { term: "branch protection", means: "A GitHub rule that stops changes merging into a branch unless checks pass." },
      { term: "feature flag", means: "A switch in the code that keeps a feature hidden until it is ready." },
    ],
    homework: {
      deed: "Ship two 1.0 issues through pull requests with tests running in GitHub Actions",
      how: "1. Add a test script to package.json (for example \"test\": \"node --test\") and at least one test file ending .test.js.\n2. Add .github/workflows/test.yml like today's board, push it, and watch it run in your repo's Actions tab.\n3. In Settings → Branches, add a rule for main that requires the test check to pass.\n4. Take two issues from your 1.0 milestone. For each: a new branch, the work with a test, a PR saying “Fixes #n”, a self-review, then merge when green.\n5. Check your milestone's progress bar. If you're behind, move one issue to Next today.",
      link: "https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs",
    },
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: "cs303-16",
    title: "Project: Check It and Make It Better",
    minutes: 13,
    goals: [
      "Run a short usability test with real people and record the results",
      "Measure task success and time, before and after a change",
      "Pick and make the improvements that matter most before release",
    ],
    steps: [
      {
        say: "Your 1.0 issues are built. Before you release, check it with real people and real numbers. Your own opinion of your app is the least reliable one.",
        board: {
          title: "16: Check It and Make It Better",
          lines: [
            "Watch 3–5 people do the main task",
            "Count: did they finish? how long?",
            "Run your checklist and Lighthouse",
            "Fix the top problems, measure again",
          ],
        },
      },
      { say: "In lesson four you watched one person in a hallway test. Now measure it. Around five testers uncover most of the big problems." },
      {
        say: "Run each test the same way. Give a task, not instructions, then stay quiet and watch. Write down where they hesitate.",
        board: {
          title: "Running a Usability Test",
          lines: [
            "Task: “Add a workout you did yesterday.”",
            "Ask them to think out loud",
            "Don't help, don't explain, just note",
            "Record: finished? seconds taken? stuck where?",
          ],
        },
      },
      { say: "Test on the live release build, on the tester's own phone if you can. That's what users will really use." },
      { say: "The hardest part is staying quiet. The moment you explain your app, the test stops measuring your app and starts measuring you." },
      {
        check: {
          ask: "A tester can't find the Save button and asks you where it is. What do you do?",
          replies: [
            "Point to it right away",
            "Ask “Where would you expect it to be?”, and note that they were stuck",
            "End the test early",
            "Tell them they're doing it wrong",
          ],
          right: 1,
          why: "Their confusion IS the finding. Note it, and their answer tells you where to move the button. Pointing hides the problem you came to find.",
        },
      },
      {
        say: "Turn the sessions into two numbers: the share who finished, and the typical time. Use the median for time, so one slow tester doesn't skew it.",
        board: {
          title: "Two Numbers per Task",
          lines: [
            "Success rate = finished ÷ testers",
            "Median time = the middle time when sorted",
            "Before: 3 of 5, 48 s",
            "After the fix: 5 of 5, 21 s",
          ],
        },
      },
      {
        code: {
          title: "Score the Sessions",
          kind: "js",
          prompt: "Write `score(sessions)`. Each session has `done` (true or false) and `seconds`. Return `{ rate, median }`.\n\n1. `rate` is the share that were done, as a whole percent, rounded (`Math.round`).\n\n2. `median` is the median `seconds` of the sessions that were DONE: sort them; with an odd count take the middle one, with an even count the average of the two middle ones.\n\n3. If no session was done, `median` is `null`.",
          starter: `const before = [
  { done: true, seconds: 48 },
  { done: false, seconds: 120 },
  { done: true, seconds: 35 },
  { done: true, seconds: 61 },
  { done: false, seconds: 90 },
];

function score(sessions) {
  return { rate: 0, median: null };
}

console.log(score(before));
`,
          tests: [
            { name: "3 of 5 done, median 48", run: "score(before)", expect: { rate: 60, median: 48 } },
            { name: "an even count averages the middle two", run: "score([{ done: true, seconds: 20 }, { done: true, seconds: 30 }])", expect: { rate: 100, median: 25 } },
            { name: "none done gives a null median", run: "score([{ done: false, seconds: 9 }])", expect: { rate: 0, median: null } },
            { name: "the rate is rounded", run: "score([{ done: true, seconds: 10 }, { done: false, seconds: 5 }, { done: false, seconds: 5 }]).rate", expect: 33 },
          ],
          hints: [
            "`const times = sessions.filter((s) => s.done).map((s) => s.seconds).sort((a, b) => a - b);`",
            "`rate` is `Math.round(times.length / sessions.length * 100)`. Find `const mid = Math.floor(times.length / 2);`",
            "Odd count: `times[mid]`. Even: `(times[mid - 1] + times[mid]) / 2`. No times: `null`.",
          ],
          solution: `const before = [
  { done: true, seconds: 48 },
  { done: false, seconds: 120 },
  { done: true, seconds: 35 },
  { done: true, seconds: 61 },
  { done: false, seconds: 90 },
];

function score(sessions) {
  const times = sessions
    .filter((s) => s.done)
    .map((s) => s.seconds)
    .sort((a, b) => a - b);
  const rate = Math.round((times.length / sessions.length) * 100);
  if (times.length === 0) return { rate, median: null };
  const mid = Math.floor(times.length / 2);
  const median = times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
  return { rate, median };
}

console.log(score(before));
`,
          after: "Sort numbers with a compare function. Plain .sort() sorts as text, and 120 would land before 35. A classic bug.",
        },
      },
      { say: "Now improve. List every problem you saw, and pick fixes by how many testers hit them and how much they hurt. The triage from lesson ten again." },
      {
        solve: {
          title: "How Much Better?",
          prompt: "Before your fix, 3 of 5 testers finished the main task. After it, 5 of 5 did. By how many percentage points did the success rate rise?",
          answer: 40,
          unit: "percentage points",
          accept: ["40%", "40 points"],
          hints: [
            "Work out each rate as a percent first.",
            "3 ÷ 5 = 60%. 5 ÷ 5 = 100%.",
          ],
          solution: "Before: 3 ÷ 5 = 60%. After: 5 ÷ 5 = 100%. The rise is 100 − 60 = 40 percentage points.",
          after: "A number like that is gold in a portfolio. “Raised task success from 60% to 100%” is a sentence employers remember.",
        },
      },
      { say: "Then retest the fixed version with at least two new people. People who saw the old version already know the way." },
      { say: "Be honest about the sample. Five people is enough to find problems, not to prove a fact about everyone. Say “in my tests”, not “users love it”." },
      {
        check: {
          ask: "Your testers' times were 20, 25, 30, 35 and 300 seconds. Which number best describes the typical time?",
          replies: [
            "The average, 82 seconds",
            "The median, 30 seconds",
            "The longest, 300 seconds",
          ],
          right: 1,
          why: "One tester got badly stuck, and that one time drags the average up to 82. The median, 30, describes what most people actually experienced.",
        },
      },
      { pause: "Questions about testing with people, or the numbers?" },
      {
        say: "Finally, rerun your ship checklist and Lighthouse on the release build. Fix anything that slipped. Then freeze: no new features until 1.0 is out.",
        board: {
          title: "Before You Release",
          lines: [
            "Top usability fixes made, retested",
            "CHECKLIST.md run, every box honest",
            "Lighthouse scores no worse than before",
            "Feature freeze: only fixes now",
          ],
        },
      },
      { say: "Keep a short testing log in your repo: the task, the five results, what you changed, and the new numbers. You'll use it next lesson." },
      {
        note: {
          prompt: "Write your test results: the task, how many finished before and after, the median times, and the one change that helped most.",
          example: "Task: log yesterday's workout. Before: 3 of 5, median 48 s. Moved the date picker above the form. After: 5 of 5, median 21 s. Biggest help: the date picker.",
        },
      },
      { say: "Next lesson is the last: release 1.0, and learn to show it so people understand what you did." },
    ],
    recap: [
      "Five quiet usability tests find most big problems: give a task, watch, don't help, note where they stick.",
      "Measure success rate and median time; sort numbers with a compare function.",
      "Fix by how many hit a problem and how much it hurts, then measure again.",
      "Rerun the checklist and Lighthouse, then freeze features until release.",
    ],
    words: [
      { term: "usability test", means: "Watching real people try to do a task with your product, to see where it confuses them." },
      { term: "task success rate", means: "The share of testers who finished a task, as a percent." },
      { term: "median", means: "The middle value when numbers are sorted. Less thrown off by one extreme value than the average." },
      { term: "think aloud", means: "Asking testers to say what they're thinking as they use the product." },
      { term: "feature freeze", means: "A point before a release after which only fixes, no new features, go in." },
    ],
    homework: {
      deed: "Run a usability test with 3–5 people and log the before-and-after numbers",
      how: "1. Pick your capstone's main task and write it as one sentence a tester can follow.\n2. Find three to five people (friends, family, classmates). In person or on a video call, ask them to think aloud while they try it. Don't help.\n3. For each, record: finished or not, the seconds it took, and where they got stuck.\n4. Work out the success rate and the median time.\n5. Fix the top one or two problems, then test with at least two more people and record the new numbers.\n6. Save it all as TESTING.md in your repo, and rerun your checklist and Lighthouse.",
      link: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
    },
  },

  // ───────────────────────────── 17 ─────────────────────────────
  {
    id: "cs303-17",
    title: "Project: Release It, Show It, Tell It",
    minutes: 14,
    goals: [
      "Tag a release with a semantic version and write release notes",
      "Present the project in a README, a short demo and a résumé line",
      "Tell the story of the project in an interview, and choose what to learn next",
    ],
    steps: [
      {
        say: "Last lesson of the class. Today 1.0 goes out, and you learn to show it. Good work nobody understands is invisible, so the showing is part of the job.",
        board: {
          title: "17: Release, Show, Tell",
          lines: [
            "Tag it: v1.0.0",
            "Release notes: what changed, in plain words",
            "README, demo, résumé line",
            "The interview story, and what's next",
          ],
        },
      },
      {
        say: "Version numbers follow semantic versioning: MAJOR.MINOR.PATCH. Each part tells users what kind of change to expect.",
        board: {
          title: "Semantic Versioning",
          lines: [
            "PATCH 1.0.1: bug fixes only",
            "MINOR 1.1.0: new features, nothing breaks",
            "MAJOR 2.0.0: something old stops working",
            "Bump one, reset the parts after it to 0",
          ],
        },
      },
      {
        check: {
          ask: "Your app is at 1.4.2. You add a CSV export, and nothing old changes. What's the next version?",
          replies: ["1.4.3", "1.5.0", "2.0.0", "1.5.2"],
          right: 1,
          why: "A new feature that breaks nothing is a MINOR bump. Bump the middle number and reset PATCH to 0: 1.5.0.",
        },
      },
      {
        code: {
          title: "Bump the Version",
          kind: "js",
          prompt: "Write `nextVersion(version, change)`. `version` is like `'1.4.2'`; `change` is `'major'`, `'minor'` or `'patch'`. Return the new version as a string.\n\n1. major: add 1 to the first number; the other two become 0.\n\n2. minor: add 1 to the second; the third becomes 0.\n\n3. patch: add 1 to the third.\n\n4. Any other `change`: return the version unchanged.",
          starter: `function nextVersion(version, change) {
  return version;
}

console.log(nextVersion('1.4.2', 'minor'));
`,
          tests: [
            { name: "minor", run: "nextVersion('1.4.2', 'minor')", expect: "1.5.0" },
            { name: "major", run: "nextVersion('1.4.2', 'major')", expect: "2.0.0" },
            { name: "patch", run: "nextVersion('1.4.2', 'patch')", expect: "1.4.3" },
            { name: "numbers, not text: 9 → 10", run: "nextVersion('1.9.9', 'patch')", expect: "1.9.10" },
            { name: "the first release from 0.9.0", run: "nextVersion('0.9.0', 'major')", expect: "1.0.0" },
            { name: "an unknown change does nothing", run: "nextVersion('1.4.2', 'huge')", expect: "1.4.2" },
          ],
          hints: [
            "Split and convert: `let [major, minor, patch] = version.split('.').map(Number);`",
            "Use if / else if for the three kinds, and return `version` for anything else.",
            "Join it back: `return [major, minor, patch].join('.');`",
          ],
          solution: `function nextVersion(version, change) {
  let [major, minor, patch] = version.split('.').map(Number);
  if (change === 'major') {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (change === 'minor') {
    minor += 1;
    patch = 0;
  } else if (change === 'patch') {
    patch += 1;
  } else {
    return version;
  }
  return [major, minor, patch].join('.');
}

console.log(nextVersion('1.4.2', 'minor'));
`,
          after: "npm version does exactly this for package.json. Now you know what it's doing.",
        },
      },
      {
        say: "To release: merge the last PR, then tag main and push the tag. On GitHub, draft a release from the tag and write its notes.",
        board: {
          title: "Releasing 1.0",
          code: `git switch main && git pull
git tag -a v1.0.0 -m "1.0"
git push origin v1.0.0
# GitHub → Releases → Draft a new release`,
        },
      },
      { say: "Release notes are for users. Group them as Added, Changed, Fixed. “Fixed: your workouts no longer vanish on refresh” beats “fix state bug”." },
      { say: "Then your README, the repo's front door. One line on what it is and who it's for, the live link, a screenshot, how to run it, what it's built with." },
      { say: "Record a demo of two minutes or less. The problem in one sentence, then the main task done live, then one thing you're proud of. No long intros." },
      {
        say: "Now the résumé line. A strong one starts with an action verb, says what you built, and ends with a result in numbers.",
        board: {
          title: "A Strong Résumé Line",
          lines: [
            "Weak: “Made a workout app.”",
            "Strong: “Built and launched a workout tracker",
            "(JavaScript, Node) used by 12 people; raised",
            "task success from 60% to 100% in user tests.”",
          ],
        },
      },
      { say: "Only real numbers. Your testing log, your milestone and your users are your evidence. Never round twelve users up to “hundreds”." },
      {
        check: {
          ask: "Which résumé line best shows what you did?",
          replies: [
            "“Responsible for an app project.”",
            "“Built and shipped a recipe site with 3 releases; cut page weight from 3 MB to 0.8 MB.”",
            "“Very passionate about coding and learning new things.”",
          ],
          right: 1,
          why: "It names a real thing built, says it shipped, and gives a measured result. The others say nothing an interviewer can check or ask about.",
        },
      },
      {
        say: "In an interview, tell it as a story. A common shape is STAR: the Situation, your Task, the Actions you took, and the Result.",
        board: {
          title: "Tell It: STAR",
          lines: [
            "Situation: my gym friends lost track of workouts",
            "Task: build something they'd actually use",
            "Action: MVP, 5 user tests, fixed the date picker",
            "Result: 1.0 released, 12 users, success 60→100%",
          ],
        },
      },
      { say: "Have one honest story of something that went wrong: an outage, a bug, a cut feature. What you learned impresses more than perfection." },
      { pause: "Questions about releasing, presenting, or the interview?" },
      { say: "What to learn next? Follow your project. Many users want accounts: learn a database and sign-in. Code growing messy: learn TypeScript and a framework." },
      {
        explain: {
          ask: "Tell me, as you would an interviewer, the story of your project using Situation, Task, Action and Result, in four sentences.",
          look: ["situation", "built", "users", "tested", "result"],
          model: "My roommates kept forgetting whose turn it was for chores. I set out to build a shared chore list they'd actually use. I shipped a small first version in two weeks, watched five people use it, and fixed the confusing parts they found. Version 1.0 now has 9 regular users, and in my tests task success went from 60% to 100%.",
        },
      },
      { say: "You picked an idea, shrank it, built it, tested it, launched it and released a real 1.0. That's the job. Congratulations. Now keep shipping." },
    ],
    recap: [
      "Semantic versions are MAJOR.MINOR.PATCH: breaking, new features, fixes. Tag the release in git and on GitHub.",
      "Release notes are for users: Added, Changed, Fixed, in plain words.",
      "Show it with a README, a demo under two minutes, and a résumé line with an action verb and a real number.",
      "Tell it as a STAR story, include something that went wrong, and learn next what your users need.",
    ],
    words: [
      { term: "semantic versioning", means: "Numbering releases MAJOR.MINOR.PATCH, so the number tells users what kind of change it is." },
      { term: "tag", means: "A git label fixed to one commit, used to mark a release such as v1.0.0." },
      { term: "release notes", means: "A plain summary for users of what was added, changed and fixed in a release." },
      { term: "changelog", means: "A file listing every release's notes, newest first." },
      { term: "README", means: "The front page of a repo: what the project is, its live link, and how to run it." },
      { term: "STAR", means: "Situation, Task, Action, Result: a clear way to tell a work story in an interview." },
    ],
    homework: {
      deed: "Release v1.0.0 of my capstone with notes, a README, a demo and a résumé line",
      how: "1. Merge your last 1.0 pull request. Tag main as v1.0.0 and push the tag.\n2. On GitHub, open Releases → Draft a new release from v1.0.0, and write notes grouped as Added, Changed and Fixed. Start a CHANGELOG.md with the same.\n3. Update your README: what it is and who it's for, the live link, a screenshot, how to run it, what it's built with.\n4. Record a demo of two minutes or less with your phone or a free screen recorder, and link it in the README.\n5. Write one résumé line with an action verb and a real number, and a four-sentence STAR story. Practice saying it aloud once.\n6. Send the release link to your users with a thank-you, and pick the first issue for 1.1.",
      link: "https://semver.org/",
    },
  },
];

export const EXAM = [
  {"ask":"You are building a recipe app. Which is the right MVP?","replies":["Save, share, rate, comment and plan meals","A login page and a settings page first","Save a recipe and see your saved recipes","A logo, a color theme and an About page"],"right":2,"why":"The MVP is the smallest version that is truly useful. Saving and seeing recipes is that; the rest goes on the later list."},
  {"ask":"A friend suggests five features before anyone has used your app. What do you do with them?","replies":["Put them on the later list, and let real users show what is needed","Build all five before launch","Build the hardest one first","Ask the friend to build them"],"right":0,"why":"Features added before launch are guesses. After launch, real users show which ones matter, so build those."},
  {"ask":"In \"As a landlord, I want reminders, so that I am paid on time,\" what does the so-that part give you?","replies":["The name of the person who will code it","The deadline for the feature","The list of screens to build","The reason, which tells you what done really means"],"right":3,"why":"The why says what the feature is for. A reminder that does not help her get paid on time is not done, however well it works."},
  {"ask":"Your tasks: the core feature users need, polishing the logo, and dark mode. Which comes first?","replies":["Polishing the logo","The core feature users need","Dark mode","Whichever is the most fun tonight"],"right":1,"why":"Order tasks by priority first. The core feature is why anyone uses the app; the logo and dark mode can wait."},
  {"ask":"What is a walking skeleton?","replies":["A design with every screen drawn","The thinnest version of the app that works end to end","A list of every bug found so far","The app with all its features half done"],"right":1,"why":"Start with something tiny that works from start to finish, then thicken it one story at a time, keeping it working after each step."},
  {"ask":"An AI coding tool writes 200 lines for you at once. What is the better way to work?","replies":["Paste all 200 lines and push them straight away","Never use AI tools for any part of the code","Trust the code, since the tool is usually right","Ask for one small step, then read, run and test what it wrote"],"right":3,"why":"Describe what and why with context, ask for a small step, and check every line. You are still responsible for code you ship."},
  {"ask":"A user types \"abc\" into the quantity box. How should your app handle it?","replies":["Reject it with a clear message, by a rule you chose on purpose","Save it as it is and show it later","Let the app crash so the user notices","Quietly save 0 instead"],"right":0,"why":"Unhappy paths need a decision: accept, clean or reject. Never crash and never save garbage; tell the user plainly what to fix."},
  {"ask":"Why write a failing test for a bug before you fix it?","replies":["Failing tests make the app run faster","It lets you skip running the app","It proves you reproduced the bug, and that your fix truly works","Tests only count if they fail first forever"],"right":2,"why":"A test that fails shows the bug is caught. When it passes after your change, you know the fix worked, and the test keeps it from coming back."},
  {"ask":"You missed a day on your project. What does \"never miss twice\" advise?","replies":["Make up for it with a ten-hour day","Start the project over from scratch","Do one tiny step tomorrow, at your usual time","Wait until you feel ready again"],"right":2,"why":"Consistency beats intensity. One missed day is nothing; the habit survives as long as the next day has a small step in it."},
  {"ask":"Why commit every time the app works?","replies":["Commits make the app load faster","So you can always go back to the last working point","GitHub deletes code that is not committed daily","It means you never need tests"],"right":1,"why":"Each commit is a save point. If the next change breaks things, you can see what changed and return to code that worked."},
  {"ask":"Your average pace is 3 stories a week, and 1.0 has 10 stories. How long should you plan?","replies":["4 weeks","3 weeks","10 weeks","2 weeks"],"right":0,"why":"10 stories at 3 a week is about 3.3 weeks. Round the weeks up, since plans run long; 4 weeks is the honest estimate."},
  {"ask":"Your app loads a save with JSON.parse, and the saved text is broken. What should happen?","replies":["Let the error stop the app","Show the broken text to the user","Delete the user's browser history","Catch the error and fall back to a copy of the defaults"],"right":3,"why":"Never trust a save. Wrap the parse in try/catch, and when it fails, start from a fresh copy of your defaults so the app still works."},
  {"ask":"Users want to save photos in your localStorage app, and use it on several devices. What do you need?","replies":["A bigger font for the photo names","Nothing; localStorage holds any amount","A second browser tab for each photo","A server to store the files and share them across devices"],"right":3,"why":"localStorage keeps a few megabytes of strings for one site in one browser. Big files and data shared across devices need a server."},
  {"ask":"A cart adds prices as  0.1 + 0.2  and shows 0.30000000000000004. What fixes the cause?","replies":["Count money in whole cents: 10 + 20 = 30","Round the number only when it is shown","Use a bigger font so it fits","Subtract 0.00000000000000004 each time"],"right":0,"why":"Decimal fractions are not exact in binary. Keeping money in whole cents fixes the cause; rounding only for display hides it."},
  {"ask":"A bug appeared somewhere in your last 64 commits. Halving the search with git bisect, about how many tests does it take?","replies":["About 64","About 6","About 32","About 2"],"right":1,"why":"Each test throws away half the commits: 64, 32, 16, 8, 4, 2, 1. That is about 6 steps, the same halving as binary search."},
  {"ask":"Which alt text is best for a product photo of a blue rain jacket?","replies":["image.jpg","Photo","Blue rain jacket with a hood","Click here to see it"],"right":2,"why":"Alt text says what the picture shows, so a screen reader user gets the same information. A file name or a vague word tells them nothing."},
  {"ask":"A customer writes only \"it's broken.\" Which detail turns that into a bug report you can work on?","replies":["The exact steps that make it happen","How upset the customer feels","The customer's favorite feature","What the customer paid last month"],"right":0,"why":"A good bug report has steps to reproduce, expected, actual and where. With the steps you can make it happen yourself and start to fix it."},
  {"ask":"A visitor's comment holds  <b>hi</b>  and you show it with textContent. What appears?","replies":["The word hi in bold","Nothing at all","The letters <b>hi</b>, as plain text","An error in the console"],"right":2,"why":"textContent never reads text as HTML, so tags show as typed and no visitor code can run. innerHTML would have made it bold."},
  {"ask":"Your host promises 99.9% uptime. In a 30-day month, about how much downtime does that allow?","replies":["About 4 minutes","About 9 hours","About 3 days","About 43 minutes"],"right":3,"why":"A 30-day month has 43,200 minutes. 0.1% of that is about 43 minutes, so even 99.9% uptime allows a short outage each month."},
  {"ask":"Your app is at 1.4.2. You change how saved files are stored, so old saves no longer load. What's the next version?","replies":["1.5.0","2.0.0","1.4.3","1.4.2"],"right":1,"why":"Semantic versions are MAJOR.MINOR.PATCH. A change that breaks what worked before raises MAJOR and resets the others: 2.0.0."},
];
