// SE 203 — Requirements & User Experience. Professor Iris Calder, the Ivy Room (upstairs).
// Building the right thing, not just building the thing right: interviewing a
// real person about the past, user stories and INVEST, acceptance criteria in
// Given / When / Then, user flows and wireframes, and a usability test with
// five people — and a page that everyone can use. Needs CS 102 (HTML, CSS,
// forms). The examples are a small rental business, a salon and a shop; the
// homework is done with real people, on paper and on his own computer.
// The shape of a lesson is written at the top of ./index.js.

const lines = (...rows) => rows.join('\n');
const para = (...rows) => rows.join('\n\n');

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const SE203 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'se203-1',
    title: 'Find the Real Problem',
    minutes: 14,
    goals: [
      'Tell a real problem from the feature someone asks for',
      'Ask interview questions about what people did, not what they would do',
      'Write down what you learn as a job to be done',
    ],
    steps: [
      {
        say: 'Welcome back to the Ivy Room. This class is about building the right thing — not just building the thing right.',
        board: {
          title: 'SE 203 · Requirements & UX — 1: Find the Real Problem',
          lines: [
            'Most failed software works — it solves the wrong problem',
            'Ask about the past, not the future',
            'Find the job they are trying to get done',
            'Features are guesses; problems are facts',
          ],
        },
      },
      { say: 'Here’s a hard truth. Most software that fails works fine. It just solves a problem nobody really had.' },
      { say: 'Two words for this class. Requirements: what the software must do. User experience, or UX: how it feels to use. Both start with people.' },
      {
        say: 'A landlord tells you, “I want an app with a calendar.” That’s a feature. Ask why. “Two agents booked the same showing.” That’s the problem.',
        board: {
          title: 'Features Are Guesses',
          lines: [
            '“I want a calendar.” — a feature: their guess at a fix',
            'Why? “Two agents booked the same showing last week.”',
            'The problem: double-booked showings',
            'Maybe a calendar fixes it. Maybe a shared list, or a text.',
          ],
        },
      },
      { say: 'People ask for solutions. That’s normal — it’s how we all talk. Your job is to find the problem underneath, then choose the fix.' },
      { say: 'The simplest tool: ask why, gently, two or three times. Not like a toddler. Like a curious friend who wants to help.' },
      {
        check: {
          ask: 'A shop owner says, “I need a mobile app.” What’s your best first reply?',
          replies: [
            'Great — iPhone or Android?',
            'What would it help you do? Tell me about the last time you needed it.',
            'Apps cost too much. Get a website.',
            'Sure, I’ll start tonight.',
          ],
          right: 1,
          why: 'Ask about the need before the solution. Maybe she needs online orders, and a simple web page does it in a week. Jumping to “which phone?” builds her guess, not her fix.',
        },
      },
      {
        say: 'The golden rule of interviews: ask what people did, not what they would do.',
        board: {
          title: 'Ask About the Past',
          lines: [
            'Bad: “Would you use an app that…?” Everyone says yes.',
            'Good: “Tell me about the last time you…”',
            'Good: “What did you do then? What was hardest?”',
            'Good: “How do you handle it today? What does it cost you?”',
          ],
        },
      },
      { say: 'Ask “Would you use this?” and people say yes to be kind. It costs them nothing, and it tells you nothing.' },
      { say: 'Ask “Tell me about the last time” and you get a real story: what happened, what they tried, what it cost. Stories are data.' },
      { say: 'Three more rules. Don’t pitch your idea. Don’t lead: “Isn’t it annoying when…?” And listen far more than you talk.' },
      { say: 'There’s a short, funny book on this called The Mom Test: questions so good that even your mom can’t lie to you. Worth a read.' },
      {
        check: {
          ask: 'Which question gets the most honest answer?',
          replies: [
            'Would you pay $10 a month for this?',
            'Don’t you hate it when tenants pay late?',
            'Tell me about the last time rent came in late. What did you do?',
            'Do you like my idea?',
          ],
          right: 2,
          why: 'It asks about something that really happened. The first asks for a guess about the future, the second leads them to your answer, and the last asks for a compliment.',
        },
      },
      {
        say: 'Another lens. People “hire” a product to get a job done. Nobody wants a drill. They want a shelf on the wall.',
        board: {
          title: 'Jobs to Be Done',
          lines: [
            'People hire a product to get a job done',
            'When [situation], I want to [goal], so I can [outcome]',
            'When a renter asks to see a unit, I want to book a time',
            '  fast, so I can fill it before another landlord does',
          ],
        },
      },
      { say: 'Once you know the job, you can judge any feature with one question: does this get the job done faster, cheaper or with less worry?' },
      {
        note: {
          prompt: 'Think of a business you know: a shop, a gym, a landlord. Write one job its customers hire it for: When…, I want to…, so I can….',
          example: 'When I get home late and hungry, I want to order food in two taps, so I can eat before I fall asleep.',
        },
      },
      { pause: PAUSE },
      { say: 'Now you’ll fix a bad interview. Your slate opens as a writing desk today.' },
      {
        code: {
          title: 'Fix the Interview Questions',
          kind: 'write',
          prompt: para(
            'You’re about to interview a landlord about collecting rent. These questions would get you polite yeses and nothing true.',
            'Rewrite them as at least four questions about what the landlord really did and does: the last time, what happened, how they handle it now. No “would you”, no leading questions, no asking for praise.',
          ),
          starter: lines(
            '1. Would you use an app that reminds tenants to pay rent?',
            '2. Don’t you hate chasing late rent?',
            '3. How much would you pay for it each month?',
            '4. Wouldn’t it be great if tenants paid online?',
            '5. Do you like my idea?',
          ),
          tests: [
            { name: 'at least four questions', count: '\\?', min: 4 },
            { name: 'asks about a real past event (the last time, tell me about…)', uses: '\\b(the last time|tell me about|walk me through|most recent|describe a time)\\b', flags: 'i' },
            { name: 'asks what they did then, or do now', uses: '\\b(what did you do|what do you do|how do you|what have you tried|what happened)\\b', flags: 'i' },
            { name: 'no “would you” guesses about the future', lacks: '\\bwould you\\b', flags: 'i' },
            { name: 'no leading questions (don’t you, wouldn’t it, isn’t it)', lacks: "\\b(don['’]?t you|isn['’]?t it|wouldn['’]?t it|wouldn['’]?t you|aren['’]?t you)\\b", flags: 'i' },
            { name: 'no asking for praise (“do you like my idea?”)', lacks: '\\b(like my idea|my idea good|a good idea)\\b', flags: 'i' },
            { name: 'between 25 and 140 words', words: [25, 140] },
          ],
          hints: [
            'Swap every “Would you…?” for a question about something that already happened: “Tell me about the last time…”',
            'Follow the story: “What happened?”, “What did you do then?”, “How do you handle it today?”',
            'Cut the leading ones and the praise. Instead of “Don’t you hate chasing rent?” ask “What is the hardest part of collecting rent?”',
          ],
          solution: lines(
            '1. Tell me about the last time a tenant paid rent late. What happened?',
            '2. What did you do to get the money in?',
            '3. How do you keep track of who has paid each month?',
            '4. What is the most annoying part of collecting rent?',
            '5. What have you tried to fix it, and why did you stop?',
          ),
          review: 'Strong interview questions ask about specific past events (“the last time…”), follow the story (what happened, what they did, what they do now), and never ask for predictions, compliments or agreement. They are open questions that cannot be answered with a plain yes or no.',
          after: 'Those get stories, not compliments. And the real problem is always hiding somewhere in the story.',
        },
      },
      { say: 'One more trick. After they answer, stay quiet for three seconds. People fill silence with the most useful thing they say all day.' },
      { say: 'And write down their exact words. “I lose an hour every Monday” is gold. Your tidy summary of it is not.' },
      {
        explain: {
          ask: 'Explain why “Would you use an app that…?” is a weak interview question, and what you would ask instead.',
          look: ['past', 'last time', 'yes', 'polite', 'story'],
          model: 'People say yes to be polite, and guessing about the future costs them nothing, so the answer tells me nothing. Instead I ask about the past: “Tell me about the last time this happened. What did you do?” A real story shows the real problem and what it costs them.',
        },
      },
      { say: 'Tonight, talk to one real person for ten minutes. Your questions, their stories. Everything else in this class builds on that talk.' },
    ],
    recap: [
      'Most failed software solves the wrong problem. Find the problem before you pick a feature.',
      'People ask for solutions. Ask why, gently, to find the need underneath.',
      'Ask about the past — “Tell me about the last time…” — never “Would you…?”',
      'Don’t pitch, don’t lead, listen more than you talk, and write down their exact words.',
      'A job to be done: When [situation], I want to [goal], so I can [outcome].',
    ],
    words: [
      { term: 'requirement', means: 'Something the software must do, or a rule it must follow.' },
      { term: 'user experience (UX)', means: 'How it feels to use a product: easy or confusing, quick or slow, pleasant or not.' },
      { term: 'user interview', means: 'A conversation with a real person about their problem: their stories, not your pitch.' },
      { term: 'leading question', means: 'A question that hints at the answer you want, like “Don’t you hate…?”' },
      { term: 'job to be done', means: 'The progress a person is trying to make when they “hire” a product.' },
    ],
    homework: {
      deed: 'Interview one real person for 10 minutes about a problem they have',
      how: '1. Pick someone with a problem you might solve: a landlord, a shop owner, a friend who rents, someone who runs a club.\n2. Before you meet, write five questions about the past: “Tell me about the last time…”, “What did you do then?”, “How do you handle it today?”\n3. Talk for ten minutes, in person or on a call. Don’t pitch your idea. When they ask for a feature, ask why, gently.\n4. Write down their exact words — especially anything that cost them time or money.\n5. Afterward, write one sentence: When [situation], they want to [goal], so they can [outcome].',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'se203-2',
    title: 'User Stories',
    minutes: 15,
    goals: [
      'Write user stories from the user’s side, with a real why',
      'Judge a story with the INVEST checklist',
      'Split a big story into thin slices that each deliver value',
    ],
    steps: [
      {
        say: 'Last time you found a real problem. Today you turn it into work a team can build, one small piece at a time: user stories.',
        board: {
          title: '2: User Stories',
          lines: [
            'As a [who], I want [what], so that [why]',
            'A story is a promise to have a conversation',
            'Good stories are INVEST',
            'Too big? Split it into thin slices',
          ],
        },
      },
      { say: 'You may have met stories in the capstone. Today we go deeper: what makes a story good, and how to cut a big one down to size.' },
      {
        say: 'Three parts. Each one does a job.',
        board: {
          title: 'The Shape of a Story',
          lines: [
            'As a [who]: a real kind of person — not “the user”',
            'I want [what]: what they can do, not how it is built',
            'so that [why]: the value, and how you know it is done',
            'As a renter with a dog, I want to filter by pets allowed,',
            '  so that I only see places that will take my dog.',
          ],
        },
      },
      { say: 'Who: a real kind of person. Renter, landlord, agent. “As a user” is lazy, because different people want different things.' },
      { say: 'What: what they can do, in their own words. Not “add a pets column”. How it gets built is the team’s decision, later.' },
      { say: 'Why: the value. It’s the part people skip, and it’s the part that tells you when you’re finished.' },
      { say: 'A story is short on purpose. It isn’t a full spec. It’s a promise to talk, and the details come from that talk.' },
      {
        check: {
          ask: 'Which of these is a user story, not a task?',
          replies: [
            'Add a pets column to the listings table',
            'As a renter with a dog, I want to filter by pets allowed, so that I skip “no pets” places',
            'Make the search better',
            'As a developer, I want to use React',
          ],
          right: 1,
          why: 'It names a real person, something they can do and why it matters. The first is a task, the third has no finish line, and the last is about the builder’s tools, not anyone’s need.',
        },
      },
      {
        say: 'How do you tell a good story from a weak one? A six-letter checklist: INVEST.',
        board: {
          title: 'INVEST',
          lines: [
            'I — Independent: can be built on its own',
            'N — Negotiable: the details are worked out together',
            'V — Valuable: a real person would notice and care',
            'E — Estimable, S — Small: a few days of work at most',
            'T — Testable: you can tell when it is done',
          ],
        },
      },
      { say: 'Nobody recites INVEST in meetings. Use it when a story feels wrong. Nine times out of ten, it’s too big, or you can’t test it.' },
      { say: '“As a landlord, I want to manage my properties.” Manage how? Done when? It fails Small and Testable. That’s an epic: a big story to split.' },
      {
        say: 'Split by thin slices of value, never by layers. Each slice should be something a person could use.',
        board: {
          title: 'Split It Thin',
          lines: [
            'By workflow step: browse → book → pay',
            'By rule or option: pets first, then parking, then price',
            'By data: one property first, then many',
            'Simple case first: the happy path, then the errors',
            'Never by layer: “the database” is not a story',
          ],
        },
      },
      { say: 'Think of a cake. Don’t bake only the bottom layer for everyone. Cut a thin slice through every layer, so each slice tastes like cake.' },
      { say: 'A slice ships, gets feedback and is useful on its own. A layer is useless until the last layer is done — and that’s when you learn it was wrong.' },
      {
        check: {
          ask: '“As a renter, I want to find, tour and apply for an apartment online.” What’s the best first slice?',
          replies: [
            'Build the whole database first',
            'As a renter, I want to see open units with rent and beds, so that I know what is open',
            'Make the apply page look nice',
            'Keep it whole; splitting slows you down',
          ],
          right: 1,
          why: 'It’s a thin slice a renter could use today. Touring and applying become stories of their own. The database alone helps nobody, and polish before it works is backwards.',
        },
      },
      {
        note: {
          prompt: 'Write one epic from a business you know. Then split it into three thin stories, each useful on its own.',
          example: 'Epic: As a gym member, I want to manage my membership. Slices: see my next payment date · freeze my membership for a month · update my card.',
        },
      },
      { pause: PAUSE },
      { say: 'Your slate: a story checker that catches the three most common mistakes. Splitting a story into its parts is done for you.' },
      {
        code: {
          title: 'Lint a User Story',
          kind: 'js',
          prompt: 'A linter points out mistakes. `parts(story)` is done for you: it splits a story into `{ who, what, why }`, or gives `null` when the story is not in the shape.\n\nWrite `storyProblems(story)`. It returns a list of problem names, in this order:\n\n- `shape`: not in the shape at all (return just `[\'shape\']`)\n- `who`: the who is only “user” (in any capitals)\n- `how`: the what names a word from `TECH`, which says how to build it, not what they need\n- `big`: the what has the word `and` in it: two things in one story\n\nA good story gives `[]`.',
          starter: `// done for you: a story's parts, or null
function parts(story) {
  const m = story.match(/^As an? (.+?), I want (.+?), so that (.+)$/i);
  if (!m) return null;
  return { who: m[1].trim(), what: m[2].trim(), why: m[3].trim() };
}

const TECH = ['database', 'table', 'api', 'sql', 'server'];

function storyProblems(story) {
  const problems = [];
  // 1. no parts? return ['shape']
  // 2. who is just 'user'? push 'who'
  // 3. what names a TECH word? push 'how'
  // 4. what has ' and ' in it? push 'big'
  return problems;
}

console.log(storyProblems('As a user, I want a database and a login, so that it works'));
`,
          tests: [
            { name: 'a good story has no problems', run: "storyProblems('As a renter with a dog, I want to filter listings by pets allowed, so that I only see places that take my dog')", expect: [] },
            { name: 'a task is not a story', run: "storyProblems('Add a database')", expect: ['shape'] },
            { name: 'no why: not a story yet', run: "storyProblems('As a renter, I want to filter by pets')", expect: ['shape'] },
            { name: '“user” is too vague', run: "storyProblems('As a User, I want to see listings, so that I can choose one')", expect: ['who'] },
            { name: 'says how, not what', run: "storyProblems('As an agent, I want a SQL table of showings, so that I can plan my day')", expect: ['how'] },
            { name: 'two things in one story', run: "storyProblems('As a renter, I want to tour and apply online, so that I can move fast')", expect: ['big'] },
            { name: 'all three, in order', run: "storyProblems('As a user, I want a database and a login, so that it works')", expect: ['who', 'how', 'big'] },
          ],
          hints: [
            'Start with `const p = parts(story);` and `if (!p) return [\'shape\'];`',
            'Compare in lower case: `p.who.toLowerCase() === \'user\'`. For the what, `const words = p.what.toLowerCase().split(/\\W+/);` gives you its words.',
            'Then `if (TECH.some((t) => words.includes(t))) problems.push(\'how\');` and `if (p.what.includes(\' and \')) problems.push(\'big\');`',
          ],
          solution: `// done for you: a story's parts, or null
function parts(story) {
  const m = story.match(/^As an? (.+?), I want (.+?), so that (.+)$/i);
  if (!m) return null;
  return { who: m[1].trim(), what: m[2].trim(), why: m[3].trim() };
}

const TECH = ['database', 'table', 'api', 'sql', 'server'];

function storyProblems(story) {
  const p = parts(story);
  if (!p) return ['shape'];
  const problems = [];
  if (p.who.toLowerCase() === 'user') problems.push('who');
  const words = p.what.toLowerCase().split(/\\W+/);
  if (TECH.some((t) => words.includes(t))) problems.push('how');
  if (p.what.includes(' and ')) problems.push('big');
  return problems;
}

console.log(storyProblems('As a user, I want a database and a login, so that it works'));
`,
          after: 'Now your code catches the lazy who, the sneaky how and the two-in-one. Use the same eye on your own stories.',
        },
      },
      { say: 'Now write some for real. A salon wants online booking. Your writing desk opens next.' },
      {
        code: {
          title: 'Stories for a Booking Site',
          kind: 'write',
          prompt: para(
            'A hair salon wants online booking. Write at least three user stories for it, from the side of a customer, a stylist or the owner. Each one: As a…, I want…, so that….',
            'Keep each story to one thing, never say “as a user”, and name no technology: the team decides how.',
          ),
          starter: lines('Make a booking page.', 'Add a calendar database.', 'As a user, I want it to work.'),
          tests: [
            { name: 'at least three stories that start “As a” or “As an”', count: '\\bAs an? ', min: 3 },
            { name: 'each has an “I want”', count: '\\bI want\\b', min: 3 },
            { name: 'each has a “so that”', count: '\\bso that\\b', min: 3, flags: 'i' },
            { name: 'no vague “as a user”', lacks: '\\bas an? user\\b', flags: 'i' },
            { name: 'no tech words (database, table, API, SQL, server)', lacks: '\\b(database|table|api|sql|server)s?\\b', flags: 'i' },
            { name: 'between 40 and 150 words', words: [40, 150] },
          ],
          hints: [
            'Start each story on its own line with “As a customer,” “As a stylist,” or “As a salon owner,”',
            'Then what they can do, in their words: “I want to see which times are free this week”.',
            'End with why it matters to them: “so that I can book without calling.” If a story has “and” in the middle, split it in two.',
          ],
          solution: lines(
            'As a customer, I want to see which times my stylist has free this week, so that I can book without calling.',
            '',
            'As a customer, I want a text reminder the day before, so that I don’t forget my appointment.',
            '',
            'As a stylist, I want to block out my lunch hour, so that nobody books me while I eat.',
            '',
            'As a salon owner, I want to see tomorrow’s bookings each evening, so that I can plan who works.',
          ),
          review: 'Good stories name a specific kind of person (customer, stylist, owner — never “user”), describe one thing that person can do in plain words with no technology named, and give a real reason that shows the value. Each is small enough to build in a few days.',
          after: 'Three kinds of people, four real needs, and not one word about databases. That’s a backlog a team can start on.',
        },
      },
      {
        explain: {
          ask: 'Explain why a team splits a big story into thin slices through every layer, instead of building “the database” first and “the page” later.',
          look: ['slice', 'value', 'use', 'feedback', 'layer'],
          model: 'A thin slice goes through every layer, so a real person can use it as soon as it ships, and the team gets feedback early. A layer like “the database” helps nobody on its own, so nobody can try or judge anything until the very end, when changing course is expensive.',
        },
      },
      { say: 'Next time: acceptance criteria. Exactly when a story is done, written so clearly that nobody can argue about it.' },
    ],
    recap: [
      'A user story: As a [who], I want [what], so that [why]. It’s a promise to have a conversation.',
      'Who is a real kind of person, what is in their words, and why is the value.',
      'INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
      'A story too big for a few days is an epic. Split it into thin slices of value, never by layer.',
    ],
    words: [
      { term: 'user story', means: 'A one-sentence need: As a [who], I want [what], so that [why].' },
      { term: 'epic', means: 'A story too big to build in one go, to be split into smaller stories.' },
      { term: 'INVEST', means: 'A checklist for good stories: Independent, Negotiable, Valuable, Estimable, Small, Testable.' },
      { term: 'slice', means: 'A thin piece of a feature that runs through every layer, so a person can use it on its own.' },
      { term: 'backlog', means: 'The ordered list of stories waiting to be built, the most valuable at the top.' },
    ],
    homework: {
      deed: 'Write 5 user stories from my interview and split the biggest one',
      how: '1. Open your notes from last lesson’s interview.\n2. For each problem they told you about, write a story: As a [who], I want [what], so that [why]. Use their words.\n3. Check each one against INVEST. Circle any that are too big, or that you couldn’t test.\n4. Take the biggest one and split it into three thin slices, each useful on its own.\n5. Put all your stories in order, most valuable first. That’s your first backlog.',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'se203-3',
    title: 'Acceptance Criteria',
    minutes: 15,
    goals: [
      'Write acceptance criteria as Given / When / Then',
      'Cover what goes wrong, not only the happy path',
      'Tell a story’s acceptance criteria from the team’s definition of done',
    ],
    steps: [
      {
        say: 'A story says what and why. Today: exactly when it’s done — written so clearly that nobody can argue about it.',
        board: {
          title: '3: Acceptance Criteria',
          lines: [
            'Acceptance criteria: when THIS story is done',
            'Given [the situation], When [they act], Then [result]',
            'The happy path — then what goes wrong',
            'Definition of done: the team’s list for EVERY story',
          ],
        },
      },
      { say: 'Without criteria, “done” means something different in every head. The builder thinks done; the owner thinks half done. That fight eats weeks.' },
      { say: 'Acceptance criteria are what you agree on after the talk a story promised. Written down, before anyone builds.' },
      {
        say: 'The most common way to write them uses three words.',
        board: {
          title: 'Given / When / Then',
          code: `Story: As a renter with a dog, I want
to filter by pets allowed, so that I
only see places that will take my dog.

Given 10 listings, and 4 allow pets
When I tick "Pets allowed"
Then I see only those 4 listings
And each one shows a "Pets OK" tag`,
        },
      },
      { say: 'Given sets the scene. When is one action the person takes. Then is what anyone can see or check afterward. And adds more.' },
      { say: 'This style is called Gherkin. Tools like Cucumber can even run it as an automated test. But plain words on a ticket work fine.' },
      { say: 'A good Then is observable. “Then it works” isn’t. “Then I see only the 4 pet-friendly listings” is — anyone can check it.' },
      {
        check: {
          ask: 'Which Then can someone actually check?',
          replies: [
            'Then the search is fast and nice',
            'Then the page lists 4 units, each tagged “Pets OK”',
            'Then the user is happy',
            'Then the code is clean',
          ],
          right: 1,
          why: 'Anyone can open the page, count four units and look for the tag. “Fast and nice” and “happy” are opinions, and clean code isn’t something the renter sees at all.',
        },
      },
      {
        say: 'The happy path is when everything goes right. Most bugs live everywhere else.',
        board: {
          title: 'Not Just the Happy Path',
          lines: [
            'Happy path: everything goes right',
            'Then ask: what if nothing matches?',
            'What if it is already taken? Not signed in? A typo?',
            'Each answer is one more Given / When / Then',
            'Bugs live in the paths nobody wrote down',
          ],
        },
      },
      { say: 'Example: Given no listings allow pets, When I tick “Pets allowed”, Then I see “No pet-friendly places yet” and a button to clear it.' },
      { say: 'Without that one, a developer ships a blank page. The renter thinks the site is broken and leaves. One sentence would have saved them.' },
      {
        check: {
          ask: 'Criteria for “As a renter, I want to book a showing.” Which second scenario is most useful?',
          replies: [
            'Given the time is taken, When I pick it, Then I see other open times',
            'Given the app is great, When I use it, Then I love it',
            'Given the database exists, When the code runs, Then it saves',
          ],
          right: 0,
          why: 'It covers something that really will go wrong, and its Then is something you can check. The other two can’t be tested, and the last is about code, not the renter.',
        },
      },
      {
        note: {
          prompt: 'Write Given / When / Then in your own words. Then write one scenario for something you did online today, like ordering food or paying a bill.',
          example: 'Given my cart has a pizza, When I tap Pay with my saved card, Then I see “Order placed” and a delivery time.',
        },
      },
      { pause: PAUSE },
      { say: 'Your writing desk: criteria for a real story, the happy path and the unhappy one.' },
      {
        code: {
          title: 'Criteria for Booking a Showing',
          kind: 'write',
          prompt: para(
            'The story: As a renter, I want to book a showing online, so that I don’t have to call during work hours.',
            'Write at least two scenarios in Given / When / Then, each on its own line: the happy path, and one where something goes wrong. Make every Then something a person can see or check.',
          ),
          starter: lines('Given', 'When', 'Then it works.'),
          tests: [
            { name: 'at least two Given lines', count: '^\\s*Given\\b', min: 2, flags: 'im' },
            { name: 'at least two When lines', count: '^\\s*When\\b', min: 2, flags: 'im' },
            { name: 'at least two Then lines', count: '^\\s*Then\\b', min: 2, flags: 'im' },
            { name: 'every Then can be checked (no “works”, “nice” or “correctly”)', lacks: '\\bThen\\b[^\\n]*\\b(works?|nice|easy|good|happy|fine|properly|correctly)\\b', flags: 'i' },
            { name: 'covers something going wrong (taken, full, missing, an error…)', uses: '\\b(taken|full|already|unavailable|not available|error|invalid|missing|wrong|past|cancel\\w*|closed)\\b', flags: 'i' },
            { name: 'between 35 and 160 words', words: [35, 160] },
          ],
          hints: [
            'Put each Given, When and Then at the start of its own line. Two scenarios means at least two of each.',
            'Make each Then something you can see: a message on the screen, a list, a text sent. Never “it works”.',
            'For the second scenario, ask: what if someone else just booked that time? Given another renter booked it, When I pick it, Then…',
          ],
          solution: lines(
            'Scenario: book an open time',
            'Given 14 Pine St has a showing open on Saturday at 10 AM',
            'When I pick Saturday at 10 AM and enter my name and phone',
            'Then I see “You’re booked” with the address and the time',
            'And the agent gets a text with my name and phone',
            '',
            'Scenario: the time was just taken',
            'Given another renter booked Saturday at 10 AM a minute ago',
            'When I try to book Saturday at 10 AM',
            'Then I see “Sorry, that time was just taken”',
            'And the next three open times are shown',
          ),
          review: 'Good acceptance criteria have one scenario per behavior, each with a concrete Given (the situation), a single When (the action) and a Then that anyone could observe and check. At least one scenario covers something going wrong, and says exactly what the renter sees.',
          after: 'Two scenarios, and a developer now knows exactly what to build — including the part most people forget.',
        },
      },
      { say: 'Here’s the best part. Good criteria turn straight into tests. Each scenario becomes one check the code must pass.' },
      {
        code: {
          title: 'The Criteria as Tests',
          kind: 'js',
          prompt: 'Each test on your slate IS one acceptance criterion, word for word. Write `search(listings, petsOnly)` so they all pass. It returns `{ shown, message }`:\n\n- `shown`: the ids of the listings to show, in order. With `petsOnly` off, every listing; with it on, only those with `pets: true`.\n- `message`: `\'No pet-friendly places yet\'` when `petsOnly` is on and nothing is left; otherwise `\'\'`.',
          starter: `const listings = [
  { id: 'A', pets: true },
  { id: 'B', pets: false },
  { id: 'C', pets: true },
  { id: 'D', pets: false },
  { id: 'E', pets: false },
  { id: 'F', pets: true },
];

function search(listings, petsOnly) {
  // 1. keep every listing, or only the pets: true ones
  // 2. turn them into their ids
  // 3. the message: only when petsOnly and none are left
  return { shown: listings, message: '' };
}

console.log(search(listings, true));
`,
          tests: [
            { name: 'Given 6 listings, When the filter is off, Then all 6 are shown', run: 'search(listings, false).shown', expect: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { name: 'Given 3 allow pets, When the filter is on, Then only those 3 are shown', run: 'search(listings, true).shown', expect: ['A', 'C', 'F'] },
            { name: '…and Then there is no message', run: 'search(listings, true).message', expect: '' },
            { name: 'Given none allow pets, When the filter is on, Then the message shows', run: "search([{ id: 'X', pets: false }], true)", expect: { shown: [], message: 'No pet-friendly places yet' } },
            { name: 'Given no listings, When the filter is off, Then nothing shows, and no message', run: 'search([], false)', expect: { shown: [], message: '' } },
          ],
          hints: [
            'Pick the list first: `const kept = petsOnly ? listings.filter((l) => l.pets) : listings;`',
            'Then the ids: `const shown = kept.map((l) => l.id);`',
            'The message: `const message = petsOnly && shown.length === 0 ? \'No pet-friendly places yet\' : \'\';` and then `return { shown, message };`',
          ],
          solution: `const listings = [
  { id: 'A', pets: true },
  { id: 'B', pets: false },
  { id: 'C', pets: true },
  { id: 'D', pets: false },
  { id: 'E', pets: false },
  { id: 'F', pets: true },
];

function search(listings, petsOnly) {
  const kept = petsOnly ? listings.filter((l) => l.pets) : listings;
  const shown = kept.map((l) => l.id);
  const message = petsOnly && shown.length === 0 ? 'No pet-friendly places yet' : '';
  return { shown, message };
}

console.log(search(listings, true));
`,
          after: 'Every scenario became a test, and every test passes. That’s how a team knows a story is really done — not “I think it works”.',
        },
      },
      {
        say: 'One more idea, often mixed up with criteria: the definition of done.',
        board: {
          title: 'Definition of Done',
          lines: [
            'Acceptance criteria: this story’s rules, unique to it',
            'Definition of done: the team’s checklist for every story',
            'e.g. reviewed by a teammate · the tests pass',
            '     works on a phone · accessible · on the test site',
            'Done = the criteria are met AND the checklist is done',
          ],
        },
      },
      { say: 'The criteria say the pet filter shows four listings. The definition of done says: and it was reviewed, tested, and works on a phone.' },
      {
        check: {
          ask: '“Every story must be reviewed by a teammate and pass all its tests.” Which is that?',
          replies: ['Acceptance criteria for one story', 'The team’s definition of done'],
          right: 1,
          why: 'It applies to every story, not one. Acceptance criteria are specific: this filter, these four listings. The definition of done is the bar everything must clear.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between acceptance criteria and a definition of done, with an example of each.',
          look: ['story', 'every', 'Given', 'checklist', 'reviewed'],
          model: 'Acceptance criteria belong to one story and say exactly when it works, like “Given 4 pet-friendly listings, When I tick Pets allowed, Then I see those 4.” The definition of done is the team’s checklist for every story, like “reviewed, tested and works on a phone.” A story is done when both are met.',
        },
      },
      { say: 'Next time, before any code, we sketch: flows and wireframes, the cheapest place there is to change your mind.' },
    ],
    recap: [
      'Acceptance criteria say exactly when one story is done, agreed before anyone builds.',
      'Given sets the scene, When is one action, Then is something anyone can see or check.',
      'Write the happy path, then what goes wrong: taken, empty, not signed in, a typo.',
      'Good criteria turn straight into tests.',
      'The definition of done is the team’s checklist for every story. Done means both are met.',
    ],
    words: [
      { term: 'acceptance criteria', means: 'The conditions one story must meet to count as done, agreed before it is built.' },
      { term: 'Given / When / Then', means: 'A way to write a scenario: the situation, one action, and the result anyone can check.' },
      { term: 'happy path', means: 'The way through a feature where everything goes right.' },
      { term: 'edge case', means: 'An unusual situation at the edges: nothing found, a time already taken, an empty box.' },
      { term: 'definition of done', means: 'The team’s checklist every story must pass, such as reviewed, tested and works on a phone.' },
    ],
    homework: {
      deed: 'Write Given/When/Then criteria for my 3 most important stories',
      how: '1. Take the top three stories from your backlog.\n2. For each one, write the happy path as Given / When / Then. Make every Then something you could see on a screen.\n3. Add at least one scenario where something goes wrong: nothing found, already taken, a wrong entry, not signed in.\n4. Read them to the person you interviewed, or a friend: “Is this what you mean?” Fix what they correct.\n5. Write your own definition of done: three to five things every story must have before you call it finished.',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'se203-4',
    title: 'Sketch Before You Build',
    minutes: 14,
    goals: [
      'Draw a user flow from where someone starts to where their job is done',
      'Sketch a low-fidelity wireframe of a screen, before any code',
      'Turn a wireframe into a plain, well-structured HTML page',
    ],
    steps: [
      {
        say: 'You know the problem, the stories, and when each one is done. Before you write any code: draw.',
        board: {
          title: '4: Sketch Before You Build',
          lines: [
            'User flow: the path from start to done',
            'Wireframe: boxes and real labels, no color',
            'Low fidelity first: paper is the cheapest tool',
            'Then a plain HTML page, still no color',
          ],
        },
      },
      { say: 'Why draw? A change on paper costs an eraser. The same change in code costs an evening. After launch, it can cost a week.' },
      {
        say: 'Start with the flow: the path someone takes from where they start to where their job is done.',
        board: {
          title: 'A User Flow',
          lines: ['Each box is a screen; each arrow is something they do'],
          code: `[Listing page]
      ↓ taps "Book a showing"
[Pick a time]
      ↓ picks Sat 10 AM
[Your name and phone]
      ↓ taps "Confirm"
[Booked: the address and time]`,
        },
      },
      { say: 'Each box is a screen. Each arrow is something they do. Now count the boxes, because every extra step loses people.' },
      { say: 'If someone can book in three steps instead of six, that’s three fewer chances to give up and close the tab.' },
      {
        check: {
          ask: 'A booking flow: home → search → listing → make an account → confirm email → pick a time → book. What would you question first?',
          replies: [
            'The home page',
            'Making them create an account and confirm email before booking',
            'The final book step',
            'Nothing — more steps feel more professional',
          ],
          right: 1,
          why: 'Two whole steps stand between a renter and the thing they came to do. Maybe a name and phone are enough to book, and an account can come later — or never.',
        },
      },
      {
        say: 'Then sketch each screen in the flow. That sketch is a wireframe.',
        board: {
          title: 'Wireframes',
          lines: [
            'Boxes for areas, real words for labels',
            'No colors, fonts or logos yet',
            'One sketch for each screen in the flow',
            'Low fidelity: paper, a whiteboard, a simple tool',
            'Polished mockups come later, once the flow works',
          ],
        },
      },
      { say: 'Keep it gray and rough on purpose. Show people something polished and they comment on the colors. Show a sketch and they talk about the flow.' },
      { say: 'But use real words. Filler text hides problems. A button that really says “Book a showing” tells you whether the button makes sense.' },
      {
        say: 'Here’s the pick-a-time screen. Ten minutes with a pen.',
        board: {
          title: 'A Wireframe',
          code: `+-------------------------------+
| 14 Pine St                    |
| 2 bed · $1,850 / month        |
|-------------------------------|
| Pick a time                   |
| ( ) Sat 10 AM   ( ) Sat 2 PM  |
| Name   [_____________]        |
| Phone  [_____________]        |
|            [Book a showing]   |
+-------------------------------+`,
        },
      },
      { say: 'Then show it to a real person. Point at the sketch: “You want to see this place. What would you do?” Watch where their finger goes.' },
      { say: 'When you’re unsure, there’s a famous checklist for any screen: Nielsen’s ten usability heuristics. The link is in your homework.' },
      {
        check: {
          ask: 'Why keep early wireframes rough and gray?',
          replies: [
            'Colors are hard to draw',
            'So people react to the flow and the words, and you can change it fast',
            'Designers never use color',
            'Paper is cheaper to print',
          ],
          right: 1,
          why: 'A rough sketch invites honest feedback about what matters — the steps and the words — and costs nothing to redraw. Polish too early and people argue about shades of blue.',
        },
      },
      {
        note: {
          prompt: 'Draw the user flow for something you did online this week, one box per screen. Circle the step that annoyed you most, and say why.',
          example: 'Paying a parking ticket: home → find ticket → enter plate → make an account (why do I need one?) → pay → receipt.',
        },
      },
      { pause: PAUSE },
      { say: 'Once the sketch holds up with real people, turn it into a plain page. Still no color: just structure, in real HTML you can click.' },
      { say: 'This is where CS 102 pays off. Use the right tag for each job: headings, a form, a fieldset, a button. That’s called semantic HTML.' },
      {
        code: {
          title: 'From Wireframe to HTML',
          kind: 'web',
          prompt: 'Build the wireframe as plain HTML, inside `<main>`. No colors needed.\n\n1. An `h1` that says exactly `14 Pine St`, and a `p` with the beds and the rent.\n\n2. A `form`, and in it a `fieldset` whose `legend` says exactly `Pick a time`.\n\n3. In the fieldset, two radio buttons named `time`, one with `value="sat-10am"` and one with `value="sat-2pm"`, each inside its own `label`.\n\n4. A text box named `name` and a phone box (`type="tel"`) named `phone`, each inside its own `label`.\n\n5. A `button` that says exactly `Book a showing`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Book a showing</title>
  <style>
    body { font-family: Georgia, serif; }
    main { max-width: 360px; border: 1px solid #999; padding: 12px; }
    label { display: block; margin: 6px 0; }
  </style>
</head>
<body>
  <!-- The wireframe:
       14 Pine St
       2 bed · $1,850 / month
       ==============================
       Pick a time
       ( ) Sat 10 AM    ( ) Sat 2 PM
       Name   [______________]
       Phone  [______________]
                  [Book a showing]
  -->
  <main>
    <!-- build the wireframe here -->
  </main>
</body>
</html>`,
          tests: [
            { name: 'an h1 that says 14 Pine St', query: 'main h1', text: '14 Pine St' },
            { name: 'a paragraph with the beds and rent', query: 'main p' },
            { name: 'a form inside main', query: 'main form' },
            { name: 'a fieldset whose legend says Pick a time', query: 'form fieldset legend', text: 'Pick a time' },
            { name: 'a Sat 10 AM radio named time, in a label', query: 'fieldset label input[type="radio"][name="time"][value="sat-10am"]' },
            { name: 'a Sat 2 PM radio named time, in a label', query: 'fieldset label input[type="radio"][name="time"][value="sat-2pm"]' },
            { name: 'a name box, in a label', query: 'form label input[name="name"]' },
            { name: 'a phone box (type tel), in a label', query: 'form label input[type="tel"][name="phone"]' },
            { name: 'a button that says Book a showing', query: 'form button', text: 'Book a showing' },
          ],
          hints: [
            'The shape: `<main>` holds the `<h1>`, the `<p>` and the `<form>`. Inside the form: `<fieldset><legend>Pick a time</legend> … </fieldset>`, the two boxes, then the button.',
            'A radio inside its label: `<label><input type="radio" name="time" value="sat-10am"> Sat 10 AM</label>`',
            'The boxes the same way: `<label>Name <input name="name"></label>` and `<label>Phone <input type="tel" name="phone"></label>`, then `<button>Book a showing</button>`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Book a showing</title>
  <style>
    body { font-family: Georgia, serif; }
    main { max-width: 360px; border: 1px solid #999; padding: 12px; }
    label { display: block; margin: 6px 0; }
  </style>
</head>
<body>
  <main>
    <h1>14 Pine St</h1>
    <p>2 bed · $1,850 / month</p>
    <form>
      <fieldset>
        <legend>Pick a time</legend>
        <label><input type="radio" name="time" value="sat-10am"> Sat 10 AM</label>
        <label><input type="radio" name="time" value="sat-2pm"> Sat 2 PM</label>
      </fieldset>
      <label>Name <input name="name"></label>
      <label>Phone <input type="tel" name="phone"></label>
      <button>Book a showing</button>
    </form>
  </main>
</body>
</html>`,
          after: 'That’s your wireframe, working: you can pick a time and type in the boxes. Show it to someone before you add a single color.',
        },
      },
      {
        explain: {
          ask: 'Explain why you sketch a user flow and a wireframe before writing code.',
          look: ['cheap', 'change', 'feedback', 'steps', 'user'],
          model: 'A sketch is cheap to change, so I can try ideas and fix the flow before spending evenings on code. Counting the steps shows where people will give up, and showing a rough sketch to a real user gets honest feedback about the flow and the words, not the colors.',
        },
      },
      { say: 'Next time, the last lesson: we put your work in front of real people and watch — and make sure everyone can use it.' },
    ],
    recap: [
      'Draw before you code: a change on paper costs an eraser, in code an evening.',
      'A user flow is the path from start to done: boxes are screens, arrows are actions. Fewer steps lose fewer people.',
      'A wireframe is a rough, gray sketch of one screen with real words, so people react to the flow, not the colors.',
      'Show sketches to real people, then build plain, semantic HTML before any styling.',
    ],
    words: [
      { term: 'user flow', means: 'The path a person takes through screens and actions to get one job done.' },
      { term: 'wireframe', means: 'A rough sketch of one screen: boxes and real labels, no colors or logos.' },
      { term: 'low fidelity', means: 'Rough and quick, like a paper sketch: cheap to make and to change.' },
      { term: 'mockup', means: 'A polished picture of a screen, with real colors and fonts, made once the flow works.' },
      { term: 'prototype', means: 'Something people can try before the real thing is built: linked sketches, or a plain page.' },
      { term: 'semantic HTML', means: 'Using the tag that means the right thing: a button for a button, a heading for a heading.' },
    ],
    homework: {
      deed: 'Sketch the user flow and 3 wireframes for my idea; show a real user',
      how: '1. On paper, draw the user flow for your most important story: one box per screen, an arrow for each action.\n2. Count the boxes. Can you cut one? Try.\n3. Sketch a wireframe for each screen: boxes and real labels, no color. Five minutes each.\n4. Show them to the person you interviewed. Point and ask: “What would you do here?” Don’t explain; watch.\n5. Write down where they hesitated, and redraw those screens.\n6. Read Nielsen’s ten usability heuristics (the link) and check one wireframe against them.',
      link: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'se203-5',
    title: 'Test It With People — and Make It Accessible',
    minutes: 15,
    goals: [
      'Run a short usability test: a real task, thinking aloud, and no help',
      'Turn what you saw into fixes, worst first',
      'Make a page accessible: labels, alt text, keyboard and contrast',
    ],
    steps: [
      {
        say: 'Last lesson. You’ve found the problem, written the stories and sketched the screens. Now the real question: can a real person use it?',
        board: {
          title: '5: Test It With People — and Make It Accessible',
          lines: [
            'Five people find most of the big problems',
            'A real task, think aloud — and you don’t help',
            'Fix the worst problems first, then test again',
            'Accessible: labels, alt text, keyboard, contrast',
          ],
        },
      },
      { say: 'A usability test is simple. Give someone a task, watch them try it, and say almost nothing. That’s the whole method.' },
      {
        say: 'Five steps. You can run one this afternoon with a friend and a phone.',
        board: {
          title: 'A Usability Test',
          lines: [
            '1. A real task: “Book a showing for Saturday morning.”',
            '2. “Please think aloud — say what you’re thinking.”',
            '3. Watch. Don’t help, don’t explain, don’t defend.',
            '4. Note every pause, wrong tap and sigh.',
            '5. After: “What was the hardest part?”',
          ],
        },
      },
      { say: 'Think aloud means they talk as they go: “I’m looking for the price… is this a button?” Their confusion turns into words you can write down.' },
      { say: 'The hardest part is staying quiet. When they struggle, you’ll want to rescue them. Don’t. The struggle is exactly what you came to see.' },
      { say: 'How many people? About five. Research from the Nielsen Norman Group found that five users show you most of the big problems.' },
      { say: 'After five, you mostly see the same problems again. So test five, fix what you found, then test five new people.' },
      {
        check: {
          ask: 'Mid-test, the tester can’t find the Book button and asks you where it is. Best response?',
          replies: [
            'Point at it so they can keep going',
            'Ask “Where would you expect it to be?” — and note it down',
            'Explain that the design is still rough',
            'End the test; they’re the wrong user',
          ],
          right: 1,
          why: 'Their question IS the finding: real customers won’t have you sitting beside them. Turn it back gently, note where they looked, and move on to the next part of the task if they stay stuck.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of a usability test from memory. Then write one task you could give a tester for your own idea.',
          example: 'Task: “You want to see the two-bedroom on Pine St this weekend. Go ahead and set that up.”',
        },
      },
      {
        say: 'After the tests you’ll have a page of notes. Here’s how to turn them into a plan.',
        board: {
          title: 'From Notes to Fixes',
          lines: [
            'Write each problem once; count how many people hit it',
            'Severity 3: they could not finish the task',
            'Severity 2: it slowed them down or confused them',
            'Severity 1: cosmetic — they noticed, but moved on',
            'Fix the worst first, then the ones most people hit',
          ],
        },
      },
      { say: 'Your slate will do the sorting. Notes from five tests, ranked worst first.' },
      {
        code: {
          title: 'Rank What You Saw',
          kind: 'js',
          prompt: 'Each note is one person hitting one problem: `{ user, problem, severity }`. Severity `3` means they could not finish, `2` it slowed them down, `1` cosmetic.\n\nWrite `rankProblems(notes)`. Return one entry per problem, `{ problem, users, severity }`, where `users` is how many notes named it and `severity` is the highest given.\n\nOrder them worst first: higher severity first, then more users first. A full tie keeps the order the problems first appeared in. No notes? Return `[]`.',
          starter: `const notes = [
  { user: 1, problem: 'Missed the Book button', severity: 3 },
  { user: 1, problem: 'Price hard to read', severity: 1 },
  { user: 2, problem: 'Missed the Book button', severity: 3 },
  { user: 3, problem: 'Phone box refused dashes', severity: 2 },
  { user: 3, problem: 'Price hard to read', severity: 1 },
  { user: 4, problem: 'Price hard to read', severity: 1 },
  { user: 5, problem: 'Phone box refused dashes', severity: 2 },
  { user: 5, problem: 'Missed the Book button', severity: 3 },
];

function rankProblems(notes) {
  const byProblem = {}; // problem → { problem, users, severity }
  // 1. for each note: the first time you meet its problem,
  //    start it at { problem, users: 0, severity: 0 }
  // 2. add 1 to its users; keep the higher severity
  // 3. Object.values(byProblem) gives them as a list
  // 4. sort: severity high to low, then users high to low
  return [];
}

console.log(rankProblems(notes));
`,
          tests: [
            {
              name: 'worst first, from the five tests',
              run: 'rankProblems(notes)',
              expect: [
                { problem: 'Missed the Book button', users: 3, severity: 3 },
                { problem: 'Phone box refused dashes', users: 2, severity: 2 },
                { problem: 'Price hard to read', users: 3, severity: 1 },
              ],
            },
            { name: 'same severity: more users first', run: "rankProblems([{ user: 1, problem: 'A', severity: 2 }, { user: 1, problem: 'B', severity: 2 }, { user: 2, problem: 'B', severity: 2 }]).map((p) => p.problem)", expect: ['B', 'A'] },
            { name: 'severity is the highest one given', run: "rankProblems([{ user: 1, problem: 'Slow search', severity: 1 }, { user: 2, problem: 'Slow search', severity: 3 }])", expect: [{ problem: 'Slow search', users: 2, severity: 3 }] },
            { name: 'a full tie keeps the first-seen order', run: "rankProblems([{ user: 1, problem: 'X', severity: 1 }, { user: 2, problem: 'Y', severity: 1 }]).map((p) => p.problem)", expect: ['X', 'Y'] },
            { name: 'no notes', run: 'rankProblems([])', expect: [] },
          ],
          hints: [
            'Loop `for (const n of notes)`. If `byProblem[n.problem]` doesn’t exist yet, set it to `{ problem: n.problem, users: 0, severity: 0 }`.',
            'Then, with `const p = byProblem[n.problem];`: `p.users += 1;` and `p.severity = Math.max(p.severity, n.severity);`',
            'Return `Object.values(byProblem).sort((a, b) => a.severity !== b.severity ? b.severity - a.severity : b.users - a.users);`',
          ],
          solution: `const notes = [
  { user: 1, problem: 'Missed the Book button', severity: 3 },
  { user: 1, problem: 'Price hard to read', severity: 1 },
  { user: 2, problem: 'Missed the Book button', severity: 3 },
  { user: 3, problem: 'Phone box refused dashes', severity: 2 },
  { user: 3, problem: 'Price hard to read', severity: 1 },
  { user: 4, problem: 'Price hard to read', severity: 1 },
  { user: 5, problem: 'Phone box refused dashes', severity: 2 },
  { user: 5, problem: 'Missed the Book button', severity: 3 },
];

function rankProblems(notes) {
  const byProblem = {};
  for (const n of notes) {
    if (!byProblem[n.problem]) {
      byProblem[n.problem] = { problem: n.problem, users: 0, severity: 0 };
    }
    const p = byProblem[n.problem];
    p.users += 1;
    p.severity = Math.max(p.severity, n.severity);
  }
  return Object.values(byProblem).sort((a, b) => {
    if (a.severity !== b.severity) return b.severity - a.severity;
    return b.users - a.users;
  });
}

console.log(rankProblems(notes));
`,
          after: 'Three people missed the button, and it stopped them cold. That’s Monday’s fix. The pale price can wait.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now: can everyone use it? Accessibility means people with disabilities can use what you build.',
        board: {
          title: 'Accessible to Everyone',
          lines: [
            'Labels: every input has a <label>',
            'Alt text: every image says what it shows',
            'Keyboard: everything works with Tab and Enter',
            'Contrast: text stands out from its background',
            'Semantic HTML: a real <button>, not a clickable <div>',
          ],
        },
      },
      { say: 'Think of a blind renter using a screen reader. Someone with low vision, or color blindness. Someone with a broken wrist who can’t use a mouse.' },
      { say: 'And it helps everyone. Captions help in a loud café. Big buttons help on a bumpy bus. Clear labels help anyone tired at midnight.' },
      { say: 'Labels: a screen reader reads the label when the box gets focus. Gray placeholder text vanishes as you type, so it’s no substitute.' },
      { say: 'Alt text: say what the image shows and why it matters. “Sunny living room with two big windows.” A purely decorative image gets alt="".' },
      { say: 'Keyboard: put your mouse away and press Tab. Can you reach every link and button, and see where you are? A real button does this for free.' },
      { say: 'Contrast: pale gray on white is hard to read. Aim for a ratio of at least 4.5 to 1 for normal text. Free checkers tell you the number.' },
      { say: 'These rules come from the Web Content Accessibility Guidelines, WCAG: the standard most companies, and many laws, point to.' },
      {
        check: {
          ask: 'Which is the best tag for a listing photo?',
          replies: [
            '<img src="a.jpg">',
            '<img src="a.jpg" alt="image">',
            '<img src="a.jpg" alt="Bright kitchen with a gas stove and an island">',
            '<img src="a.jpg" title="photo">',
          ],
          right: 2,
          why: 'It tells someone who can’t see the photo what’s in it, and why it matters to a renter. No alt at all, or alt="image", leaves a screen-reader user with nothing useful.',
        },
      },
      { say: 'Your slate: a booking form that looks fine and quietly shuts out half your users. Fix it.' },
      {
        code: {
          title: 'Make the Form Accessible',
          kind: 'web',
          prompt: 'This page looks fine, and shuts people out. Fix six things:\n\n1. Give the page its language: `<html lang="en">`.\n\n2. Give the photo alt text that says what it shows. (Pretend the gray box is a photo of the living room.)\n\n3. Give the name box `id="name"`, and a `label` with `for="name"`.\n\n4. Make the phone box `type="tel"` with `id="phone"`, and a `label` with `for="phone"`.\n\n5. Turn the clickable `div` into a real `button` that says `Book a showing`.\n\n6. Darken the hint text from `#bbb` (about 2 to 1 on white) to `#555` (about 7 to 1).',
          starter: `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Book a showing</title>
  <style>
    body { font-family: Georgia, serif; }
    .hint { color: #bbb; }
    .btn { display: inline-block; padding: 8px 16px; background: #1d4e89; color: #fff; }
  </style>
</head>
<body>
  <main>
    <h1>14 Pine St</h1>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='160'%3E%3Crect width='320' height='160' fill='%23cfc8b8'/%3E%3C/svg%3E">
    <p class="hint">Showings last about 20 minutes.</p>
    <form>
      <input type="text" placeholder="Name">
      <input placeholder="Phone">
      <div class="btn">Book a showing</div>
    </form>
  </main>
</body>
</html>`,
          tests: [
            { name: 'the page says its language', query: 'html[lang]' },
            { name: 'the photo has alt text', query: 'img[alt]:not([alt=""])' },
            { name: 'a label for the name box', query: 'form label[for="name"]' },
            { name: 'the name box has id="name"', query: 'form input#name' },
            { name: 'a label for the phone box', query: 'form label[for="phone"]' },
            { name: 'the phone box is type="tel", with id="phone"', query: 'form input#phone[type="tel"]' },
            { name: 'Book a showing is a real button', query: 'form button', text: 'Book a showing' },
            { name: 'no clickable div pretending to be a button', uses: '^(?![\\s\\S]*<div[^>]*class="btn")' },
            { name: 'the hint text is dark enough (#555)', query: '.hint', style: { color: 'rgb(85, 85, 85)' } },
          ],
          hints: [
            'Start at the top: `<html lang="en">`. Then the photo: add `alt="Sunny living room with two big windows"` to the `img`.',
            'Each box needs an id, and a label that points at it: `<label for="name">Name</label>` then `<input type="text" id="name" name="name">`. The phone box: `type="tel" id="phone"`.',
            'Swap `<div class="btn">Book a showing</div>` for `<button>Book a showing</button>` (move its style to a `button` rule if you like), and set `.hint { color: #555; }`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Book a showing</title>
  <style>
    body { font-family: Georgia, serif; }
    .hint { color: #555; }
    button { padding: 8px 16px; background: #1d4e89; color: #fff; border: none; }
  </style>
</head>
<body>
  <main>
    <h1>14 Pine St</h1>
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='160'%3E%3Crect width='320' height='160' fill='%23cfc8b8'/%3E%3C/svg%3E" alt="The living room at 14 Pine St, with two big windows and wood floors">
    <p class="hint">Showings last about 20 minutes.</p>
    <form>
      <label for="name">Name</label>
      <input type="text" id="name" name="name">
      <label for="phone">Phone</label>
      <input type="tel" id="phone" name="phone">
      <button>Book a showing</button>
    </form>
  </main>
</body>
</html>`,
          after: 'Same page — but now a screen reader can name every box, the keyboard reaches the button, and the hint can be read in the sun.',
        },
      },
      {
        explain: {
          ask: 'Explain why making a site accessible helps every user, not only people with disabilities. Give two examples.',
          look: ['screen reader', 'keyboard', 'label', 'contrast', 'everyone'],
          model: 'Accessible design is clearer design. Labels help a screen reader, and they also help anyone tired or new to the form. Good contrast helps people with low vision, and everyone reading a phone in the sun. A real button works with the keyboard and on any device.',
        },
      },
      { say: 'That’s the class. Talk to people, write it down, sketch it, test it, and build it so everyone can use it. That’s how you build the right thing.' },
    ],
    recap: [
      'A usability test: a real task, think aloud, watch — and don’t help. Their struggle is the finding.',
      'About five people find most of the big problems. Test, fix, then test new people.',
      'Rank problems by severity, then by how many people hit them. Fix the worst first.',
      'Accessible means everyone can use it: labels, alt text, keyboard, contrast and real buttons.',
      'Accessibility helps every user, not only people with disabilities.',
    ],
    words: [
      { term: 'usability test', means: 'Watching a real person try a real task with your product, without helping.' },
      { term: 'think aloud', means: 'Asking a tester to say what they are thinking as they go, so you hear their confusion.' },
      { term: 'severity', means: 'How bad a problem is: it stopped them, slowed them, or was only cosmetic.' },
      { term: 'accessibility (a11y)', means: 'Making a product usable by people with disabilities — and so, by everyone.' },
      { term: 'alt text', means: 'Words in an image’s alt attribute that say what it shows, read aloud by screen readers.' },
      { term: 'contrast ratio', means: 'How much text stands out from its background. Aim for at least 4.5 to 1.' },
      { term: 'screen reader', means: 'Software that reads a page aloud, used by people who are blind or have low vision.' },
      { term: 'WCAG', means: 'The Web Content Accessibility Guidelines: the standard checklist for accessible sites.' },
    ],
    homework: {
      deed: 'Watch 3 people try my sketch or site, and fix 1 accessibility issue',
      how: '1. Write one real task for your idea: “You want to … Go ahead.”\n2. Find three people: friends, family, classmates. Give each the task on your paper sketch or your page, and ask them to think aloud.\n3. Watch and stay quiet. Write down every pause, wrong tap and “hmm”.\n4. List the problems, count who hit each, and give each a severity from 1 to 3. Fix the worst one.\n5. On your own page, put the mouse away and press Tab through it. Can you reach and use everything?\n6. Check that every image has alt text and every box has a label. Fix one thing that fails. (Test five people when you can.)',
      link: 'https://developer.mozilla.org/en-US/docs/Learn/Accessibility',
    },
  },
];
