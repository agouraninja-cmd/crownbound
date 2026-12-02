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
            'Not a demo: someone can use it for real',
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
      { say: "Then put the very first task on your Quest Board tonight. A plan you've started is worth ten you haven't." },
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
      how: '1. Make a new repository on GitHub for the project (as in CS 104), with a README.md.\n2. In the README, write your one-sentence pitch and your must-have user stories.\n3. Break each story into tasks of one or two hours, each starting with a verb. Give each a priority (1–3) and an hour guess, then double the guess.\n4. Sketch your tables on paper: names, columns, and the keys that link them. Take a photo and add it to the repo.\n5. Sketch the main page on paper and show it to your real user. Write down what they say.\n6. Decide how many hours a week you truly have, and mark which tasks fit in week one. Put the first one on your Quest Board.',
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
      how: '1. Open your project in VS Code. Build the walking skeleton: one page that shows one hard-coded item (one fake lease, say).\n2. Run it (open the page, or start your server with node). When it works, commit: git add . then git commit -m "Add walking skeleton", then git push.\n3. Take your top task. Make the smallest change toward it, run it, and commit when it works. Repeat until the first must-have story is done.\n4. If you use an AI tool, say what and why with context, ask for one small step, and read every line before you keep it.\n5. Check your history with git log --oneline: at least three commits, each saying what changed.\n6. Log today on your Quest Board, and start your streak.',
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
            'Track it: a streak, a log, your Quest Board',
          ],
        },
      },
      { say: "Excitement is wonderful for starting. It's terrible for finishing, because it always fades. Habits don't." },
      { say: 'So make starting tiny. Not “work on the app”. “Open the project and fix one thing.” Twenty minutes. Once you have started, you usually keep going.' },
      { say: 'Miss a day? Fine. Life happens. The rule is: never miss twice. One day off is rest. Two days off is the start of quitting.' },
      { say: 'On a bad day, do the smallest version: open the project, read your task list, fix one typo. The habit survives, and so does the project.' },
      { say: 'And you have a Quest Board right here, tracking real deeds. Use it. Seeing the streak grow is half the motivation.' },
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
      how: '1. Deploy it. A plain HTML, CSS and JS site: in your GitHub repo open Settings → Pages and publish from your main branch. A Node server: create a web service on a host that runs Node (such as Render) from your GitHub repo, with npm start as the start command and your keys in its environment variables.\n2. Open the live link on your phone and a laptop, and fix anything that breaks.\n3. Send it to 5 real people who have the problem, with one clear ask: “Try to …”. Watch at least one of them use it.\n4. Collect every piece of feedback in one place (a note, or a GitHub issue each). Sort it: bugs first, then ideas by how many asked.\n5. Ship the top fix within a week, and tell the person who asked for it.\n6. Add a daily deed to your Quest Board: 20 minutes on the project. Never miss twice.',
      link: 'https://docs.github.com/en/pages',
    },
  },
];
