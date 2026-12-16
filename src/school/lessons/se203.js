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
      { say: 'Now write some in real life. A salon wants online booking. Your writing desk opens next.' },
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
  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'se203-6',
    title: 'From Notes to Patterns',
    minutes: 13,
    goals: [
      'Turn a pile of interview notes into groups with affinity mapping',
      'Tell a real pattern from one loud opinion by counting people',
      'Write an insight that says who struggles, with what, and why',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the moves. Now you use them on messier material, the kind real teams get.',
        board: {
          title: 'From Notes to Patterns',
          lines: [
            'SE 203 · Practice',
            'One note, one fact, one sticky',
            'Group the stickies: affinity mapping',
            'A pattern is three people, not one loud one',
          ],
        },
      },
      { say: 'In lesson one you interviewed one person. Real teams talk to five, eight, twelve. Then they face a wall of notes.' },
      { say: 'The job now is synthesis: turning many notes into a few true things the whole team can act on.' },
      {
        say: 'Here is the method most teams use. It is called affinity mapping.',
        board: {
          title: 'Affinity mapping',
          lines: [
            '1. One observation per sticky, in their words',
            '2. Tag who said it: P1, P2, P3…',
            '3. Group stickies that feel alike, no labels yet',
            '4. Name each group after you build it',
            '5. Count how many people are in each group',
          ],
        },
      },
      { say: 'Name the groups last. Start with labels and you sort the notes into the boxes you already believed in.' },
      { say: 'Teams do this on a wall with sticky notes, or on an online whiteboard like Miro or FigJam. The tool doesn’t matter. The counting does.' },
      {
        check: {
          ask: 'One salon client talked for ten minutes about wanting an app. Three others said briefly that they forget appointments. Which is the stronger pattern?',
          replies: [
            'The app, because she cared the most',
            'Neither, because four interviews prove nothing',
            'Whichever one the team planned to build',
            'Forgetting appointments, because three people hit it',
          ],
          right: 3,
          why: 'Count people, not minutes. One loud voice is one data point. Three people who ran into the same thing is a pattern worth acting on.',
        },
      },
      {
        say: 'A group is not the end. You turn each strong group into an insight.',
        board: {
          title: 'Observation → insight',
          lines: [
            'Observation: P2 keeps a paper list of late tenants',
            'Insight: who + what they struggle with + why',
            '“Small landlords track late rent on paper,',
            ' because their bank app shows who paid, not who didn’t.”',
          ],
        },
      },
      { say: 'An observation is what you saw. An insight explains it. A good insight surprises the team a little, and points at what to build.' },
      { pause: PAUSE },
      { say: 'Your slate: tagged notes from salon clients. Count how many different people are behind each tag, then pull out the patterns.' },
      {
        code: {
          title: 'Count People, Not Stickies',
          kind: 'js',
          prompt: para(
            'Each note says who said it (`who`) and the group it went into (`tag`). Some people said the same thing more than once.',
            '1. Write `peoplePerTag(notes)`. It returns an object: each tag, and how many DIFFERENT people are in it. One person who said it three times counts once.',
            '2. Write `patterns(notes, min)`. It returns the tags with at least `min` people, the most people first.',
          ),
          starter: `const notes = [
  { who: 'P1', tag: 'forgets', text: 'I forgot my cut twice this year' },
  { who: 'P1', tag: 'forgets', text: 'No reminder, so I missed it' },
  { who: 'P1', tag: 'phone', text: 'I hate calling during work' },
  { who: 'P2', tag: 'forgets', text: 'I wrote the date on my hand' },
  { who: 'P2', tag: 'price', text: 'I never know what color costs' },
  { who: 'P3', tag: 'phone', text: 'The line is always busy' },
  { who: 'P3', tag: 'forgets', text: 'I booked and then lost the card' },
  { who: 'P4', tag: 'price', text: 'The bill surprised me' },
  { who: 'P4', tag: 'phone', text: 'They only answer until 5' },
  { who: 'P4', tag: 'forgets', text: 'My calendar never had it' },
  { who: 'P5', tag: 'parking', text: 'Parking is awful' },
  { who: 'P5', tag: 'parking', text: 'I circled for 20 minutes' },
  { who: 'P5', tag: 'parking', text: 'I nearly gave up on parking' },
];

// How many different people are in each group?
function peoplePerTag(notes) {
  // TODO
  return {};
}

// The groups with at least min people, most people first
function patterns(notes, min) {
  // TODO
  return [];
}

console.log(peoplePerTag(notes));
console.log(patterns(notes, 3));
`,
          tests: [
            { name: 'counts different people in each group', run: 'peoplePerTag(notes)', expect: { forgets: 4, phone: 3, price: 2, parking: 1 } },
            { name: 'one person saying it twice counts once', run: "peoplePerTag([{ who: 'A', tag: 'x' }, { who: 'A', tag: 'x' }])", expect: { x: 1 } },
            { name: 'the patterns with 3 or more people', run: 'patterns(notes, 3)', expect: ['forgets', 'phone'] },
            { name: 'the patterns with 2 or more, most people first', run: 'patterns(notes, 2)', expect: ['forgets', 'phone', 'price'] },
          ],
          hints: [
            'For each tag keep a `Set` of the people in it: `people[note.tag].add(note.who)`. A Set keeps each name once.',
            'Then build the counts: for each tag, `counts[tag] = people[tag].size`.',
            '`patterns`: `const counts = peoplePerTag(notes); return Object.keys(counts).filter((t) => counts[t] >= min).sort((a, b) => counts[b] - counts[a]);`',
          ],
          solution: `const notes = [
  { who: 'P1', tag: 'forgets', text: 'I forgot my cut twice this year' },
  { who: 'P1', tag: 'forgets', text: 'No reminder, so I missed it' },
  { who: 'P1', tag: 'phone', text: 'I hate calling during work' },
  { who: 'P2', tag: 'forgets', text: 'I wrote the date on my hand' },
  { who: 'P2', tag: 'price', text: 'I never know what color costs' },
  { who: 'P3', tag: 'phone', text: 'The line is always busy' },
  { who: 'P3', tag: 'forgets', text: 'I booked and then lost the card' },
  { who: 'P4', tag: 'price', text: 'The bill surprised me' },
  { who: 'P4', tag: 'phone', text: 'They only answer until 5' },
  { who: 'P4', tag: 'forgets', text: 'My calendar never had it' },
  { who: 'P5', tag: 'parking', text: 'Parking is awful' },
  { who: 'P5', tag: 'parking', text: 'I circled for 20 minutes' },
  { who: 'P5', tag: 'parking', text: 'I nearly gave up on parking' },
];

// How many different people are in each group?
function peoplePerTag(notes) {
  const people = {};
  for (const note of notes) {
    if (!people[note.tag]) people[note.tag] = new Set();
    people[note.tag].add(note.who);
  }
  const counts = {};
  for (const tag of Object.keys(people)) {
    counts[tag] = people[tag].size;
  }
  return counts;
}

// The groups with at least min people, most people first
function patterns(notes, min) {
  const counts = peoplePerTag(notes);
  return Object.keys(counts)
    .filter((tag) => counts[tag] >= min)
    .sort((a, b) => counts[b] - counts[a]);
}

console.log(peoplePerTag(notes));
console.log(patterns(notes, 3));
`,
          after: 'Parking has three stickies, but only one person. Count stickies and you would have built a parking feature for one client.',
        },
      },
      {
        say: 'Check your own synthesis before you show it to anyone.',
        board: {
          title: 'Check your synthesis',
          lines: [
            'Every insight points to the stickies behind it',
            'Every group has 3+ people, or is marked a hunch',
            'Quotes are in their words, not yours',
            'Surprises are kept, not smoothed away',
          ],
        },
      },
      { say: 'The mistake people really make: one chatty person writes six stickies, and becomes a “trend”. You just saw it. Count people.' },
      {
        check: {
          ask: 'Which of these is an insight, not just an observation?',
          replies: [
            'Clients phone to book because they want to ask if a style suits their hair',
            'P4 said she books by phone',
            'Three people mentioned the website',
            'We should build an app',
          ],
          right: 0,
          why: 'An insight says who, what and why. The others are a single fact, a count, or a solution in disguise.',
        },
      },
      {
        explain: {
          ask: 'Explain why you count people rather than notes when you look for patterns in interviews.',
          look: ['people', 'pattern', 'one person', 'loud', 'count'],
          model: 'One talkative person can fill a whole wall, so a big pile of notes may be just one voice. A pattern is the same problem showing up for several different people. Counting people keeps one loud opinion from steering the whole product.',
        },
      },
      { say: 'Next time: a story too big to finish. You’ll learn to split it.' },
    ],
    recap: [
      'Synthesis turns many interview notes into a few true things a team can act on.',
      'Affinity mapping: one fact per sticky, group them, name the groups last.',
      'Count people, not stickies. A pattern is several people, not one loud one.',
      'An insight says who struggles, with what, and why, and points at the stickies behind it.',
    ],
    words: [
      { term: 'synthesis', means: 'Turning raw research notes into a few clear findings.' },
      { term: 'affinity mapping', means: 'Grouping notes by how alike they are, then naming the groups.' },
      { term: 'observation', means: 'One thing you saw or heard, written down as it happened.' },
      { term: 'insight', means: 'A finding that explains an observation: who struggles, with what, and why.' },
      { term: 'pattern', means: 'The same problem or behavior showing up for several different people.' },
    ],
    homework: {
      deed: 'Interview one more person and turn my notes into three written insights',
      how: '1. Talk to one more person for ten minutes about the same problem as your lesson-one interview. Ask about the past.\n2. Write every observation from both talks on its own sticky note or line, with P1 or P2 beside it. Use their words.\n3. Group the notes that feel alike. Only then give each group a name.\n4. Count the people in each group. Mark any group with one person as “a hunch”.\n5. Write up to three insights: who + what they struggle with + why. Under each, list the notes behind it.\n6. Take a photo of your wall or save the page. That is your record.',
      link: 'https://www.nngroup.com/articles/affinity-diagram/',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'se203-7',
    title: 'Split the Story',
    minutes: 13,
    goals: [
      'Tell an epic from a story a team can finish in a few days',
      'Split a big story by step, by rule, by data or happy path first',
      'Check that every piece still gives a real user something',
    ],
    steps: [
      {
        say: 'Today: the story that is too big. Every real backlog has them, and they are where projects quietly go late.',
        board: {
          title: 'Split the Story',
          lines: [
            'SE 203 · Practice',
            'An epic: too big to finish in one sprint',
            'Split it so every piece still helps a user',
            'Slice through the cake, not across it',
          ],
        },
      },
      { say: 'In lesson two you met INVEST. The S is Small: a story a team can finish in a few days. Many stories you’ll be handed aren’t.' },
      { say: 'A story too big for one sprint is called an epic. Having one is fine. Starting to build it whole is the mistake.' },
      {
        say: 'Here is a salon’s epic. Read it, then read what hides inside it.',
        board: {
          title: 'An epic',
          lines: [
            'As a salon client, I want to manage my appointments',
            '  online, so that I never have to call.',
            '→ book · see · cancel · move · pay a deposit',
            '→ reminders · a waitlist · each stylist’s calendar',
          ],
        },
      },
      { say: 'That one sentence hides weeks of work. Inside it are at least five stories, each a thing the client can actually do.' },
      {
        say: 'There are a handful of ways to split that work well.',
        board: {
          title: 'Ways to split',
          lines: [
            'By step in the flow: book, then see, then cancel',
            'By rule: a haircut first, then color with a patch test',
            'Happy path first, errors and edge cases next',
            'Simple first: one stylist, then many',
            'By data: pay by card now, gift cards later',
          ],
        },
      },
      { say: 'Each piece is a vertical slice: a thin bit of screen, logic and data that a real client can use. Ship it, show it, learn from it.' },
      { say: 'The mistake people make: splitting by layer. “Build the database”, then “build the screen”. Neither helps a client on its own.' },
      {
        check: {
          ask: 'Which split of “book an appointment online” gives vertical slices?',
          replies: [
            'First the bookings table, then the booking form',
            'First the back end, then the front end',
            'First book a haircut with one stylist, then choose any stylist',
            'First design it, then code it, then test it',
          ],
          right: 2,
          why: 'Each of those two pieces is something a client can really do. The other splits are layers or phases: none of them helps a client until all of them are done.',
        },
      },
      {
        say: 'Then check each piece the way you checked stories in lesson two.',
        board: {
          title: 'Is each piece a real story?',
          lines: [
            'Valuable alone: a user can do something new',
            'Small: done in a few days',
            'Testable: it has its own acceptance criteria',
            'You could show it in a demo',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Your turn at the writing desk. A rental business has handed you an epic. Split it.' },
      {
        code: {
          title: 'Split the Rent Epic',
          kind: 'write',
          prompt: para(
            'Split this epic into at least four user stories a tenant could use on their own. Each one: As a tenant, I want…, so that….',
            'Slice by step, rule or data, never by layer: no database, back end, front end, API or server.',
          ),
          starter: 'As a tenant, I want to handle all my rent online, so that I never mail a check again.',
          tests: [
            { name: 'at least four stories that start “As a” or “As an”', count: '\\bAs an? ', min: 4 },
            { name: 'each has an “I want”', count: '\\bI want\\b', min: 4 },
            { name: 'each has a “so that”', count: '\\bso that\\b', min: 4, flags: 'i' },
            { name: 'no layer words (database, back end, front end, API, server)', lacks: '\\b(database|back[- ]?end|front[- ]?end|api|server)s?\\b', flags: 'i' },
            { name: 'no vague “as a user”', lacks: '\\bas an? user\\b', flags: 'i' },
            { name: 'between 50 and 170 words', words: [50, 170] },
          ],
          hints: [
            'Walk through a month of rent: knowing what you owe, paying it, getting proof, being reminded.',
            'Each step is a story: “As a tenant, I want to see how much I owe this month, so that I pay the right amount.”',
            'Add a story for paying by card, one for an emailed receipt, and one for a reminder before the due date.',
          ],
          solution: lines(
            'As a tenant, I want to see how much rent I owe this month, so that I pay the right amount.',
            'As a tenant, I want to pay this month’s rent by card, so that I don’t have to mail a check.',
            'As a tenant, I want an emailed receipt after I pay, so that I can prove I paid on time.',
            'As a tenant, I want a reminder three days before rent is due, so that I am never late.',
          ),
          review: 'Good splits are vertical: each story is a thing a tenant can do and get value from on its own, in tenant language, with a reason. Layer splits (database, screens) and vague “as a user” stories are the classic mistakes.',
          after: 'Four stories a team can finish one at a time, and a tenant could use the first one next week.',
        },
      },
      { say: 'Now a planning question teams answer every week.' },
      {
        solve: {
          title: 'How many sprints?',
          prompt: 'Your team finishes about 12 story points in a two-week sprint. The epic split into five stories of 3, 5, 2, 8 and 5 points. At that pace, how many whole sprints will it take to finish all five?',
          answer: 2,
          unit: 'sprints',
          hints: [
            'Add the points first: 3 + 5 + 2 + 8 + 5.',
            '23 points at 12 a sprint is a bit under 2. You can’t run part of a sprint, so round up.',
          ],
          solution: '3 + 5 + 2 + 8 + 5 = 23 points. 23 ÷ 12 ≈ 1.9, so it takes 2 sprints. Story points are rough estimates, so treat this as a forecast, not a promise.',
          after: 'And because you split it, the first stories ship in sprint one instead of everything arriving at the end.',
        },
      },
      { say: 'Small stories finish. Big ones drift past every deadline, and nobody can say how far along they are.' },
      {
        check: {
          ask: 'A story says “I want to pay rent by card, by bank transfer and by check online.” What is the cleanest split?',
          replies: [
            'One story per way to pay, card first',
            'One story for the screen, one for the code',
            'Leave it whole, since it is one feature',
            'A morning task and an afternoon task',
          ],
          right: 0,
          why: 'That is a split by data. Each way to pay is useful on its own, so the most common one ships first and the rest follow.',
        },
      },
      {
        note: {
          prompt: 'Write the five ways to split a story, and one example of each from a business you know.',
          example: 'Step: order, then track. Rule: pickup, then delivery. Happy path: card works, then card declined. Simple: one store, then all. Data: card, then gift card.',
        },
      },
      { say: 'Next time: acceptance criteria you can turn straight into tests.' },
    ],
    recap: [
      'An epic is a story too big for one sprint. Split it before you build it.',
      'Split by step, by rule, by data, simple first, or happy path first.',
      'Slice vertically: every piece is something a real user can do. Never split by layer.',
      'Check each piece with INVEST: valuable alone, small, and testable.',
    ],
    words: [
      { term: 'epic', means: 'A story too big to finish in one sprint, to be split into smaller stories.' },
      { term: 'vertical slice', means: 'A thin piece of a feature, through every layer, that a user can really use.' },
      { term: 'story points', means: 'A team’s rough, relative estimate of how much work a story is.' },
      { term: 'happy path', means: 'The way through a feature when everything goes right.' },
      { term: 'sprint', means: 'A short, fixed stretch of work, often two weeks, that ends with something shown.' },
    ],
    homework: {
      deed: 'Split one big feature idea into at least four small user stories',
      how: '1. Pick a big feature for the problem you have been studying (or for an app you use every day): “manage my bookings”, “run the club’s money”.\n2. Write it as one epic: As a…, I want…, so that….\n3. Split it at least two different ways from today’s board: by step, by rule, by data, simple first, or happy path first.\n4. Keep the best split: at least four stories, each a thing a real person can do on its own.\n5. Under each story, write one Given / When / Then criterion.\n6. Circle the one story you would build first, and write one sentence on why.',
      link: 'https://www.humanizingwork.com/the-humanizing-work-guide-to-splitting-user-stories/',
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'se203-8',
    title: 'Criteria Become Tests',
    minutes: 14,
    goals: [
      'Turn a Given / When / Then criterion into a check that runs',
      'Find bugs at the edges by testing both sides of every rule',
      'Rewrite a criterion nobody can test into one anybody can',
    ],
    steps: [
      {
        say: 'In lesson three you wrote acceptance criteria. Today you turn them into tests, and find the bugs that hide at the edges.',
        board: {
          title: 'Criteria Become Tests',
          lines: [
            'SE 203 · Practice',
            'Given / When / Then → set up, act, check',
            'Test the edges: the day before, of, and after',
            'Every criterion gets at least one test',
          ],
        },
      },
      {
        say: 'Here are one landlord’s rules for late rent.',
        board: {
          title: 'The rent rules',
          lines: [
            'Rent is due on the 1st',
            'Given rent paid by the 5th, then no late fee',
            'Given rent paid on the 6th or later, then a fee',
            'The fee is 5% of the rent, but never more than $75',
          ],
        },
      },
      { say: 'These are one made-up landlord’s rules. Real late fees are set by the lease and by state law, and many states cap them. Check your state.' },
      { say: 'Given, When, Then maps straight onto a test. Given: set up the data. When: do the thing. Then: check the result.' },
      {
        say: 'One criterion, one test. Read it top to bottom.',
        board: {
          title: 'One criterion, one test',
          code: `// Given rent of $1,000
const rent = 1000;
// When it is paid on the 6th
const fee = lateFee(rent, 6);
// Then the fee is $50
console.log(fee === 50);`,
        },
      },
      { say: 'Bugs love edges. If the rule changes on the 6th, test the 5th and the 6th. That is called boundary value testing.' },
      {
        check: {
          ask: 'The grace period ends after the 5th. Which two days are the most useful to test?',
          replies: ['The 5th and the 6th', 'The 1st and the 31st', 'The 10th and the 20th', 'Only the 6th'],
          right: 0,
          why: 'The rule flips between the 5th and the 6th, so that is where an off-by-one mistake hides: a > where a >= belonged. Test both sides of every line a rule draws.',
        },
      },
      { say: 'Test the cap the same way. At $1,500 rent, 5% is exactly $75. Try rent just under and just over it too.' },
      {
        solve: {
          title: 'Apply the cap',
          prompt: 'Using the landlord’s rules on the board: rent is $1,800 and the tenant pays on the 9th. What is the late fee, in dollars?',
          answer: 75,
          unit: 'dollars',
          hints: [
            'The 9th is after the 5th, so there is a fee. Start with 5% of $1,800.',
            '5% of $1,800 is $90. Now read the last rule again.',
          ],
          solution: 'Paid on the 9th, so a fee applies. 5% × $1,800 = $90. The fee is never more than $75, so it is $75.',
          after: 'That is the case a quick tester forgets. The cap only shows up when the rent is high.',
        },
      },
      { pause: PAUSE },
      { say: 'Your slate: a developer built lateFee from these rules. It passed the happy path. It has two bugs at the edges. Find them, fix them.' },
      {
        code: {
          title: 'Fix the Late Fee',
          kind: 'js',
          prompt: para(
            'The rules: paid on day 1 to 5, the fee is `0`. Paid on day 6 or later, the fee is 5% of the rent. The fee is never more than `75`.',
            'The four checks at the bottom are those rules written as Given / When / Then. Each should print `true`. Two don’t. Fix `lateFee` until all four do.',
          ),
          starter: `// Given rent paid on day 1 to 5, then the fee is 0.
// Given rent paid on day 6 or later, then the fee
//   is 5% of the rent, but never more than 75.
function lateFee(rent, day) {
  if (day > 6) {
    return rent * 5 / 100;
  }
  return 0;
}

// Each check should print true
console.log(lateFee(1000, 3) === 0);   // early
console.log(lateFee(1000, 5) === 0);   // last free day
console.log(lateFee(1000, 6) === 50);  // first late day
console.log(lateFee(2000, 10) === 75); // the cap
`,
          tests: [
            { name: 'all four checks print true', logs: ['true', 'true', 'true', 'true'] },
            { name: 'paid on the 1st: no fee', run: 'lateFee(1000, 1)', expect: 0 },
            { name: 'rent of $1,400 paid on the 6th: $70', run: 'lateFee(1400, 6)', expect: 70 },
            { name: 'rent of $1,500 paid on the 7th: exactly $75', run: 'lateFee(1500, 7)', expect: 75 },
            { name: 'rent of $3,000 paid on the 31st: capped at $75', run: 'lateFee(3000, 31)', expect: 75 },
          ],
          hints: [
            'Bug one is the boundary. Does `day > 6` include the 6th? The rule says “the 6th or later”.',
            'Bug two is the cap. Nothing stops the fee going over 75. `Math.min(a, b)` gives the smaller of two numbers.',
            '`if (day >= 6) { return Math.min(rent * 5 / 100, 75); }`',
          ],
          solution: `// Given rent paid on day 1 to 5, then the fee is 0.
// Given rent paid on day 6 or later, then the fee
//   is 5% of the rent, but never more than 75.
function lateFee(rent, day) {
  if (day >= 6) {
    return Math.min(rent * 5 / 100, 75);
  }
  return 0;
}

// Each check should print true
console.log(lateFee(1000, 3) === 0);   // early
console.log(lateFee(1000, 5) === 0);   // last free day
console.log(lateFee(1000, 6) === 50);  // first late day
console.log(lateFee(2000, 10) === 75); // the cap
`,
          after: 'One wrong character, > for >=, and every tenant who paid on the 6th got off free. The edge test caught it.',
        },
      },
      {
        say: 'Here is what goes wrong most often with criteria.',
        board: {
          title: 'Mistakes with criteria',
          lines: [
            'Only the happy path is tested',
            'A criterion nobody can test: “the fee is fair”',
            'The edges are skipped: the 5th and the 6th',
            'The cap is never reached in any test',
          ],
        },
      },
      { say: '“The fee is fair” can’t be tested. “The fee is 5%, never more than $75” can. If you can’t write the check, rewrite the criterion.' },
      { say: 'When a test fails, ask first: is the code wrong, or is the rule unclear? Sometimes the fix is a question for the landlord.' },
      {
        check: {
          ask: 'Which acceptance criterion can be tested as written?',
          replies: [
            'The form is easy to use',
            'The page loads fast',
            'Given a blank email, when I press Send, then I see “Enter your email”',
            'Users like the new design',
          ],
          right: 2,
          why: 'It names the starting state, the action and the exact result, so anyone can check it the same way. The others need a number or an observable result before they can be tested.',
        },
      },
      {
        explain: {
          ask: 'Explain how a Given / When / Then criterion becomes a test, and why you test the days on both sides of a rule.',
          look: ['given', 'when', 'then', 'boundary', 'edge', 'both sides'],
          model: 'Given is the setup, When is the action, Then is the check, so each criterion becomes a few lines of test. I test both sides of a rule, like the 5th and the 6th, because off-by-one mistakes hide exactly where the rule changes.',
        },
      },
      { say: 'Next time: forms, where most criteria meet real people.' },
    ],
    recap: [
      'Given, When, Then becomes a test: set up, act, check.',
      'Test both sides of every line a rule draws: the 5th and the 6th, under and over a cap.',
      'If you can’t write a check for a criterion, rewrite the criterion.',
      'A failing test may mean an unclear rule. Ask the person who owns it.',
    ],
    words: [
      { term: 'boundary value', means: 'An input right at the edge where a rule changes, like the last free day.' },
      { term: 'off-by-one error', means: 'A bug where a limit is one too high or too low, often > written for >=.' },
      { term: 'testable', means: 'Clear enough that anyone could check it and get the same answer.' },
      { term: 'happy-path test', means: 'A test of the normal case only, when everything goes right.' },
    ],
    homework: {
      deed: 'Turn three acceptance criteria into checks, with both sides of each edge',
      how: '1. Take three Given / When / Then criteria you wrote in this class (or write three for a rule you know: a store’s return window, a library’s fines).\n2. For each, find the edge: a day, an amount, a count where the rule changes.\n3. In a new file in VS Code, write a small function for the rule, and console.log checks for both sides of each edge, each printing true.\n4. Run it with node. Fix the function, or the criterion, until every check prints true.\n5. Rewrite any criterion you couldn’t test until you can. Save the file.',
      link: 'https://martinfowler.com/bliki/GivenWhenThen.html',
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'se203-9',
    title: 'Forms People Can Finish',
    minutes: 14,
    goals: [
      'Cut every form field that nobody really needs',
      'Use input types, autocomplete and labels so filling is fast',
      'Write error messages that say how to fix the problem',
    ],
    steps: [
      {
        say: 'Forms are where requirements meet real people. Every field is a question you ask a stranger, and each one costs you some of them.',
        board: {
          title: 'Forms People Can Finish',
          lines: [
            'SE 203 · Practice',
            'Ask only what you need',
            'Labels above, the right type, autofill on',
            'Errors that say how to fix it',
          ],
        },
      },
      {
        say: 'Start with the fields themselves.',
        board: {
          title: 'Ask only what you need',
          lines: [
            'For each field: what breaks if we don’t ask?',
            'Nothing breaks → cut it',
            'Needed later → ask later',
            'Optional → say “(optional)”; don’t star the rest',
          ],
        },
      },
      { say: 'A dog walker’s sign-up asked for a fax number, a birthday and a home phone. Nobody used them. Each extra field loses some people.' },
      {
        solve: {
          title: 'Fewer fields, more sign-ups',
          prompt: 'Last month 400 people started the dog walker’s sign-up form and 260 finished it. After three useless fields were cut, 400 started and 320 finished. By how many percentage points did the completion rate go up?',
          answer: 15,
          unit: 'percentage points',
          hints: [
            'Completion rate = finished ÷ started. Work out the rate before and after.',
            'Before: 260 ÷ 400 = 65%. After: 320 ÷ 400 = 80%.',
          ],
          solution: 'Before: 260 ÷ 400 = 0.65, or 65%. After: 320 ÷ 400 = 0.80, or 80%. 80 − 65 = 15 percentage points.',
          after: 'Sixty more people a month, from deleting three boxes. Cutting is often the best feature.',
        },
      },
      {
        say: 'Then make each field you keep easy to fill.',
        board: {
          title: 'Fields that help',
          lines: [
            'type="email" and type="tel" bring the right keyboard',
            'autocomplete="name", "email", "tel" let it autofill',
            'A visible label above every box',
            'Radio buttons inside a fieldset, with a legend',
          ],
        },
      },
      { say: 'Autocomplete matters more than it looks. On a phone, filling your name and email in one tap is the difference between done and gave up.' },
      {
        check: {
          ask: 'What does autocomplete="email" on an input do?',
          replies: [
            'Lets the browser offer the email address it has saved',
            'Checks that the email address really exists',
            'Sends the email to the server right away',
            'Makes the field required',
          ],
          right: 0,
          why: 'It tells the browser what the field is for, so it can fill in what the person has saved. It checks nothing and sends nothing. That is type="email" and the server’s job.',
        },
      },
      {
        say: 'And when something goes wrong, say so kindly and clearly.',
        board: {
          title: 'Error messages',
          lines: [
            'Bad: “Invalid input.”',
            'Good: “Enter an email like name@example.com”',
            'Put it next to the field, in words, not only red',
            'Keep what they typed',
          ],
        },
      },
      { say: 'Never say only “invalid”. Say what is wrong and how to fix it. And never use red alone: some people can’t tell red from green.' },
      { say: 'Tie a hint to its box with aria-describedby, so a screen reader reads the hint when the box gets focus.' },
      { pause: PAUSE },
      { say: 'Your slate: the dog walker’s sign-up form. Make it one people can finish.' },
      {
        code: {
          title: 'A Form People Can Finish',
          kind: 'web',
          prompt: para(
            'Fix the dog walker’s sign-up form:',
            '1. Cut the fax field and its label. Nobody needs it.',
            '2. The name box gets `autocomplete="name"`.',
            '3. The email box gets `type="email"`, `autocomplete="email"` and `required`.',
            '4. Under the email box add `<p id="email-hint" class="hint">We only use it to confirm walks.</p>`, and give the email box `aria-describedby="email-hint"`.',
            '5. The phone box gets `type="tel"` and `autocomplete="tel"`.',
            '6. Put the two radio buttons in a `fieldset`, and turn “Dog size” into its `legend`.',
          ),
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sign up for dog walks</title>
  <style>
    body { font-family: Georgia, serif; }
    label, legend { display: block; margin-top: 12px; }
    .hint { color: #555; font-size: 0.9em; margin: 4px 0; }
  </style>
</head>
<body>
  <main>
    <h1>Sign up for dog walks</h1>
    <form>
      <label for="name">Your name</label>
      <input type="text" id="name" name="name">
      <label for="email">Email</label>
      <input type="text" id="email" name="email">
      <label for="phone">Phone</label>
      <input type="text" id="phone" name="phone">
      <label for="fax">Fax</label>
      <input type="text" id="fax" name="fax">
      <p>Dog size</p>
      <input type="radio" id="small" name="size" value="small"><label for="small">Small</label>
      <input type="radio" id="large" name="size" value="large"><label for="large">Large</label>
      <button>Sign up</button>
    </form>
  </main>
</body>
</html>`,
          tests: [
            { name: 'the fax field is gone', uses: '^(?![\\s\\S]*[Ff]ax)' },
            { name: 'the name box autofills', query: 'input#name[autocomplete="name"]' },
            { name: 'the email box is type="email", autofills and is required', query: 'input#email[type="email"][autocomplete="email"][required]' },
            { name: 'the email hint is there', query: 'p#email-hint', text: 'We only use it to confirm walks.' },
            { name: 'the email box points at its hint', query: 'input#email[aria-describedby="email-hint"]' },
            { name: 'the phone box is type="tel" and autofills', query: 'input#phone[type="tel"][autocomplete="tel"]' },
            { name: 'the dog size question is a fieldset with a legend', query: 'fieldset legend', text: 'Dog size' },
            { name: 'the radio buttons are inside the fieldset', query: 'fieldset input[type="radio"]' },
          ],
          hints: [
            'Delete the two fax lines first. Then add the attributes to each box: `<input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">`.',
            'The hint goes right after the email box: `<p id="email-hint" class="hint">We only use it to confirm walks.</p>`. The phone: `type="tel" autocomplete="tel"`.',
            'Replace `<p>Dog size</p>` and the radios with `<fieldset><legend>Dog size</legend> …the two radios and their labels… </fieldset>`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sign up for dog walks</title>
  <style>
    body { font-family: Georgia, serif; }
    label, legend { display: block; margin-top: 12px; }
    .hint { color: #555; font-size: 0.9em; margin: 4px 0; }
  </style>
</head>
<body>
  <main>
    <h1>Sign up for dog walks</h1>
    <form>
      <label for="name">Your name</label>
      <input type="text" id="name" name="name" autocomplete="name">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-hint">
      <p id="email-hint" class="hint">We only use it to confirm walks.</p>
      <label for="phone">Phone</label>
      <input type="tel" id="phone" name="phone" autocomplete="tel">
      <fieldset>
        <legend>Dog size</legend>
        <input type="radio" id="small" name="size" value="small"><label for="small">Small</label>
        <input type="radio" id="large" name="size" value="large"><label for="large">Large</label>
      </fieldset>
      <button>Sign up</button>
    </form>
  </main>
</body>
</html>`,
          after: 'Fewer boxes, the right keyboards, one-tap autofill, and a screen reader that knows what every question is. Same form, finished far more often.',
        },
      },
      {
        check: {
          ask: 'Nine of ten fields on a form are required, and each has a red star. What is better?',
          replies: [
            'Add a line at the top explaining the stars',
            'Make all ten fields required',
            'Use a bigger star',
            'Drop the stars and mark the one optional field “(optional)”',
          ],
          right: 3,
          why: 'Mark the exception, not the rule. Nine stars are noise; one “(optional)” is clear, and it doesn’t depend on color either.',
        },
      },
      { say: 'Check your own form like a stranger: fill it on your phone with autofill, then once with only the keyboard, then once with mistakes.' },
      { say: 'That is the same checking you did in lesson five, made into a habit instead of a test day.' },
      {
        note: {
          prompt: 'List three things you will check on every form you build from now on.',
          example: 'Can I cut a field? Does every box have a label, the right type and autocomplete? Does every error say how to fix it?',
        },
      },
      { say: 'That is the practice unit. Next: on the job, starting with a request from your manager.' },
    ],
    recap: [
      'Every field costs you people. Ask what breaks if you don’t ask, and cut it if nothing does.',
      'The right type, autocomplete and a visible label make a form fast, especially on a phone.',
      'Errors say what is wrong and how to fix it, next to the field, in words, not only in red.',
      'Group radio buttons in a fieldset with a legend, and tie hints to boxes with aria-describedby.',
    ],
    words: [
      { term: 'completion rate', means: 'The share of people who start a form or task and finish it.' },
      { term: 'autocomplete attribute', means: 'Tells the browser what a field is for, so it can fill in saved details.' },
      { term: 'fieldset and legend', means: 'HTML that groups related inputs and gives the group a name a screen reader reads.' },
      { term: 'aria-describedby', means: 'An attribute that links a box to its hint or error, so screen readers read both.' },
      { term: 'percentage point', means: 'The plain difference between two percentages: 65% to 80% is 15 points.' },
    ],
    homework: {
      deed: 'Fill out three real sign-up forms and list what I would cut or fix',
      how: '1. Pick three real sign-up or contact forms: a gym, a library card, a local shop’s newsletter. Fill them on your phone, but stop before you send anything you don’t want to.\n2. For each, write down: how many fields, which you would cut, whether autofill worked, and whether the right keyboard came up.\n3. On a form you don’t mind sending, like a newsletter you want anyway, leave one box blank or type a bad email on purpose and press the button. Write down the error message word for word. Did it say how to fix it?\n4. On a computer, try one of them with only the Tab key.\n5. Pick the worst form and write a short list of three changes, best one first. Save the list.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete',
    },
  },
  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: 'se203-10',
    title: 'The Request From Your Manager',
    minutes: 13,
    goals: [
      'Read a short request and find what is missing before you build',
      'Write a one-page brief: problem, goal, scope, non-goals, questions',
      'Send clarifying questions your manager can answer quickly',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson is a day at work. Today starts with a message from your manager.',
        board: {
          title: 'The Request From Your Manager',
          lines: [
            'SE 203 · On the Job',
            'A request is a solution. Find the problem.',
            'Ask before you build',
            'One page: the brief everyone agrees on',
          ],
        },
      },
      {
        say: 'You work at a small company that makes booking software for salons. Here is the ticket.',
        board: {
          title: 'The ticket',
          lines: [
            'From: Dana, your manager, in the team’s tracker',
            '“Add a referral program to the booking app.',
            ' Customers who refer friends get a discount.',
            ' Need it by the end of the month.”',
          ],
        },
      },
      { say: 'Teams keep work like this in a tracker: Jira, Linear, Asana or GitHub Issues. The ticket is short. The questions are many.' },
      { say: 'Notice it names a solution: a referral program. In lesson one you learned to look underneath. What problem is Dana trying to solve?' },
      {
        check: {
          ask: 'What is the most useful first question to ask Dana?',
          replies: [
            'Which color should the button be?',
            'Can I use a new framework for it?',
            'Can the deadline move?',
            'What are we hoping changes for the business, and how will we know?',
          ],
          right: 3,
          why: 'It goes underneath the solution to the goal, and asks for a measure. The answer may change what you build, or whether a referral program is the right tool at all.',
        },
      },
      { say: 'Maybe new customers are down. Maybe the owner saw a rival do it. Each answer leads to a different product.' },
      {
        say: 'Once you have answers, write them on one page.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Problem: what is wrong, for whom, with evidence',
            'Goal: what changes, and the number that shows it',
            'Scope: the user stories in version one',
            'Non-goals: what we are NOT doing this time',
            'Open questions: who answers, and by when',
          ],
        },
      },
      { say: 'Many companies call this a product requirements document, a PRD, or just a one-pager. Short is the point: everyone reads it and agrees.' },
      { say: 'Non-goals are the quiet hero. “No cash payouts this time” can save a week of arguing later.' },
      { say: 'A success measure needs a number and a date. “30 first bookings a month from referrals by June 30”, not “more growth”.' },
      {
        check: {
          ask: 'Which is a good success measure for the brief?',
          replies: [
            'Customers love referrals',
            'The feature ships on time',
            '40 first-time bookings a month come from referral links by June 30',
            'Growth goes up',
          ],
          right: 2,
          why: 'It has a number, a source and a date, so anyone can check it later. Shipping on time measures the team, not whether the problem got solved.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Real work has rules too, and the brief is where you write them down.',
        board: {
          title: 'Rules of the job',
          lines: [
            'Promotions must be truthful: limits said up front',
            'Collect only the data you need, with permission',
            'Write down who decided what, and when',
          ],
        },
      },
      { say: 'For example, don’t ask for a customer’s whole contact list. Ask for one friend’s email, and say exactly what you will send them.' },
      { say: 'Now write the reply. Your writing desk opens on a draft that just says yes.' },
      {
        code: {
          title: 'Reply to Your Manager',
          kind: 'write',
          prompt: para(
            'Write a short reply to Dana before you start building. Ask at least three clear questions: what she hopes will change, how you will know it worked, and what version one includes or leaves out.',
            'Say what you will do with her answers. Keep it friendly and short.',
          ),
          starter: 'Hi Dana, sure, I’ll start building it today!',
          tests: [
            { name: 'at least three questions', count: '\\?', min: 3 },
            { name: 'asks about the goal or the problem', uses: '\\b(goal|problem|hoping|hope|why)\\b', flags: 'i' },
            { name: 'asks how you will measure success', uses: '\\b(measure|number|success|know it worked|how will we know)\\b', flags: 'i' },
            { name: 'asks about scope: what is in, what is out', uses: '\\b(scope|version one|first version|leave out|not include|non-goal)', flags: 'i' },
            { name: 'says what you will do next (a brief, a plan, by a day)', uses: '\\b(brief|one-pager|plan|by (monday|tuesday|wednesday|thursday|friday|tomorrow))\\b', flags: 'i' },
            { name: 'between 60 and 180 words', words: [60, 180] },
          ],
          hints: [
            'Open kindly: “Happy to take this. Before I start, three quick questions so I build the right thing.”',
            'Number the questions: 1. what you hope changes, 2. how we will know it worked, 3. what is in version one and what we can leave out.',
            'Close with your next step: “I’ll write a one-page brief from your answers and share it by Thursday.”',
          ],
          solution: para(
            'Hi Dana,',
            'Happy to take the referral program. Before I start, three quick questions so I build the right thing:',
            lines(
              '1. What are we hoping changes for the business? Is it fewer new customers this year, or something else?',
              '2. How will we know it worked? A number and a date would help, like first bookings from referrals by June 30.',
              '3. What is in version one, and what can we leave out? For example, is a discount on the next visit enough, with no cash payouts?',
            ),
            'I’ll write a one-page brief from your answers and share it by Thursday.',
            'Thanks,\nAlex',
          ),
          review: 'A strong reply is short and friendly, asks about the goal behind the request, how success will be measured, and what is in and out of scope, and ends with a clear next step and date.',
          after: 'Five minutes of questions now can save five weeks of building the wrong thing.',
        },
      },
      {
        explain: {
          ask: 'Explain why you send questions and a short brief before you start building what your manager asked for.',
          look: ['problem', 'goal', 'measure', 'scope', 'agree'],
          model: 'A request names a solution, but I need to know the problem and the goal, or I may build the wrong thing well. A one-page brief writes down the goal, how we will measure it, and what is in and out, so everyone agrees before the expensive part starts.',
        },
      },
      { say: 'Next time: ten requests and time for three. How teams decide what comes first.' },
    ],
    recap: [
      'A request from a manager names a solution. Ask what problem it solves and how you will know.',
      'A one-page brief: problem, goal with a number and date, scope, non-goals, open questions.',
      'Non-goals prevent arguments later. Write down what you are not doing.',
      'Promotions must be truthful, and you collect only the data you need, with permission.',
    ],
    words: [
      { term: 'ticket', means: 'One piece of work written down in the team’s tracker, like Jira or GitHub Issues.' },
      { term: 'brief (one-pager)', means: 'A short document that says the problem, goal, scope and open questions.' },
      { term: 'PRD', means: 'Product requirements document: a company’s written description of what to build and why.' },
      { term: 'non-goal', means: 'Something the team has agreed NOT to do in this piece of work.' },
      { term: 'success measure', means: 'A number and a date that show whether the work solved the problem.' },
      { term: 'stakeholder', means: 'Anyone who cares about the result: a manager, a client, sales, support.' },
    ],
    homework: {
      deed: 'Write a one-page brief for one feature a real business or club needs',
      how: '1. Pick a feature for the problem you have been studying, or for a business, club or app you know well.\n2. In a document, write five headings: Problem, Goal, Scope, Non-goals, Open questions.\n3. Problem: two sentences with real evidence (a quote or an insight from your interviews). Goal: one number and one date.\n4. Scope: three user stories for version one. Non-goals: at least two things you are leaving out.\n5. Open questions: three, each with who could answer it.\n6. Send the brief, or just the questions, to the real person it is for, and save their reply. Keep it to one page.',
      link: 'https://www.atlassian.com/agile/product-management/requirements',
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: 'se203-11',
    title: 'Ten Requests, Time for Three',
    minutes: 14,
    goals: [
      'Sort requests for one release with MoSCoW',
      'Score ideas with RICE, and read the score with care',
      'Tell someone kindly and clearly why their request waits',
    ],
    steps: [
      {
        say: 'Monday at the salon-booking company. Sales wants one thing, support another, the owner a third. Your team has two weeks.',
        board: {
          title: 'Ten Requests, Time for Three',
          lines: [
            'SE 203 · On the Job',
            'MoSCoW: must, should, could, won’t (this time)',
            'RICE: reach × impact × confidence ÷ effort',
            'Then tell people, kindly, what waits',
          ],
        },
      },
      { say: 'Everyone’s request is reasonable. That is what makes this hard. You need a way to decide that isn’t “whoever shouts loudest”.' },
      {
        say: 'The first tool is quick, and you can use it in a meeting.',
        board: {
          title: 'MoSCoW, for one release',
          lines: [
            'Must: without it, the release is pointless or unsafe',
            'Should: important, but it works without it',
            'Could: nice, if there is time',
            'Won’t (this time): agreed, and written down',
          ],
        },
      },
      { say: 'The trap: everything becomes a Must. A common rule of thumb keeps the Musts to about 60 percent of the time you have.' },
      {
        check: {
          ask: 'A client reports that the payment page sometimes charges them twice. Where does the fix go?',
          replies: ['Must', 'Should', 'Could', 'Won’t (this time)'],
          right: 0,
          why: 'Taking money wrongly hurts real people and the company’s trust, and can break the card network’s rules. Bugs that take money or lose data jump the queue.',
        },
      },
      { say: 'When people still argue, numbers help. RICE was made popular by Intercom, a software company. You score each idea four ways.' },
      {
        say: 'Here are the four parts and the usual scales.',
        board: {
          title: 'RICE',
          lines: [
            'Reach: how many people in a set time, like a quarter',
            'Impact: 3 huge, 2 high, 1 medium, 0.5 low, 0.25 tiny',
            'Confidence: 100% high, 80% medium, 50% low',
            'Effort: person-months of work',
            'Score = Reach × Impact × Confidence ÷ Effort',
          ],
        },
      },
      { say: 'Confidence is honesty in a number. If the idea came from one loud customer and no interviews, it is 50 percent, not 100.' },
      {
        solve: {
          title: 'A RICE score',
          prompt: 'A waitlist for full days would reach about 500 clients a quarter. Impact: 2 (high). Confidence: 80%. Effort: 2 person-months. What is its RICE score?',
          answer: 400,
          hints: [
            'Multiply reach, impact and confidence, then divide by effort. 80% is 0.8.',
            '500 × 2 = 1,000. 1,000 × 0.8 = 800. Now divide by the effort.',
          ],
          solution: '500 × 2 × 0.8 = 800. 800 ÷ 2 person-months = 400.',
          after: 'On its own 400 means nothing. It matters only next to the other ideas’ scores.',
        },
      },
      { say: 'A score starts a conversation. It doesn’t end one. If the number and your interviews disagree, go and look again.' },
      { pause: PAUSE },
      { say: 'Your slate: four requests from this week. Score them, then rank them.' },
      {
        code: {
          title: 'Rank the Backlog',
          kind: 'js',
          prompt: para(
            '1. Write `rice(idea)`. It returns reach × impact × confidence ÷ effort.',
            '2. Write `rank(ideas)`. It returns the ideas’ titles, the highest score first.',
            'Don’t change the list of ideas.',
          ),
          starter: `const ideas = [
  { title: 'Dark mode', reach: 300, impact: 0.25, confidence: 0.5, effort: 1 },
  { title: 'Waitlist', reach: 500, impact: 2, confidence: 0.8, effort: 2 },
  { title: 'Text reminders', reach: 1200, impact: 1, confidence: 1, effort: 1 },
  { title: 'Gift cards', reach: 600, impact: 1, confidence: 0.5, effort: 1 },
];

function rice(idea) {
  // TODO
  return 0;
}

function rank(ideas) {
  // TODO: titles, highest score first
  return [];
}

console.log(rank(ideas));
`,
          tests: [
            { name: 'the waitlist scores 400', run: 'rice(ideas[1])', expect: 400 },
            { name: 'dark mode scores 37.5', run: 'rice(ideas[0])', expect: 37.5 },
            { name: 'the ranking, highest first', run: 'rank(ideas)', expect: ['Text reminders', 'Waitlist', 'Gift cards', 'Dark mode'] },
            { name: 'rank works on any list', run: "rank([{ title: 'A', reach: 10, impact: 1, confidence: 1, effort: 5 }, { title: 'B', reach: 10, impact: 1, confidence: 1, effort: 1 }])", expect: ['B', 'A'] },
            { name: 'the list of ideas is not changed', run: 'ideas.map((i) => i.title)', expect: ['Dark mode', 'Waitlist', 'Text reminders', 'Gift cards'] },
          ],
          hints: [
            '`rice`: `return idea.reach * idea.impact * idea.confidence / idea.effort;`',
            '`rank`: copy the list before you sort, so the original stays as it was: `[...ideas]`. Sort with `(a, b) => rice(b) - rice(a)`.',
            '`return [...ideas].sort((a, b) => rice(b) - rice(a)).map((idea) => idea.title);`',
          ],
          solution: `const ideas = [
  { title: 'Dark mode', reach: 300, impact: 0.25, confidence: 0.5, effort: 1 },
  { title: 'Waitlist', reach: 500, impact: 2, confidence: 0.8, effort: 2 },
  { title: 'Text reminders', reach: 1200, impact: 1, confidence: 1, effort: 1 },
  { title: 'Gift cards', reach: 600, impact: 1, confidence: 0.5, effort: 1 },
];

function rice(idea) {
  return idea.reach * idea.impact * idea.confidence / idea.effort;
}

function rank(ideas) {
  return [...ideas]
    .sort((a, b) => rice(b) - rice(a))
    .map((idea) => idea.title);
}

console.log(rank(ideas));
`,
          after: 'Text reminders win on reach: nearly every client gets one. And it matches the “forgets” pattern from your interviews. Numbers and people agree.',
        },
      },
      {
        say: 'Then comes the part people skip: telling everyone.',
        board: {
          title: 'Telling people what waits',
          lines: [
            'Say what you chose, and why, in one line',
            'Name their request, and when you will look again',
            'Never say “no, ever” when you mean “not now”',
          ],
        },
      },
      { say: 'Saying no is part of the job. The person who asked for dark mode deserves a reason and a date, not silence.' },
      {
        check: {
          ask: 'Sales asks why gift cards weren’t chosen this sprint. What is the best reply?',
          replies: [
            'It scored low, sorry.',
            'The developers didn’t want to.',
            'Reminders reach the most clients; gift cards are first in line for the March review.',
            'We will never do gift cards.',
          ],
          right: 2,
          why: 'It gives the real reason in plain words and a date when the request comes back. People accept “not now” far better when they can see the reasoning and the next step.',
        },
      },
      {
        note: {
          prompt: 'Write how you would tell a coworker their request is waiting: what you chose, why, and when you will look at theirs again.',
          example: 'We picked text reminders this sprint because they reach almost every client. Your gift-card idea is first in line when we plan again on March 3.',
        },
      },
      { say: 'Next time: a designer hands you a mockup. What a good handoff needs.' },
    ],
    recap: [
      'MoSCoW sorts one release: must, should, could, won’t this time. Keep Musts to about 60% of the time.',
      'RICE = reach × impact × confidence ÷ effort. Be honest about confidence.',
      'A score starts a conversation. Check it against what you learned from people.',
      'Tell people what waits: what you chose, why, and when you will look again.',
    ],
    words: [
      { term: 'backlog', means: 'The ordered list of work a team might do next.' },
      { term: 'prioritize', means: 'Decide what comes first, and so what waits.' },
      { term: 'MoSCoW', means: 'Sorting work into Must, Should, Could and Won’t (this time).' },
      { term: 'RICE', means: 'A score for ideas: reach × impact × confidence ÷ effort.' },
      { term: 'person-month', means: 'The work one person does in about a month, used to estimate effort.' },
    ],
    homework: {
      deed: 'Score five feature ideas with RICE in a spreadsheet and write what waits',
      how: '1. List five feature ideas for the problem you have been studying, or for an app you use. Include at least one that came from a real person you talked to.\n2. In a free spreadsheet (Google Sheets or similar), make columns: Idea, Reach, Impact, Confidence, Effort, Score.\n3. Fill in your best guesses, using today’s scales. Write the formula in Score, for example =B2*C2*D2/E2.\n4. Sort by Score. Then sort the same ideas with MoSCoW for one small release.\n5. Do the two agree? Write two sentences on any idea where they don’t.\n6. Write the short note you would send about the top idea and one idea that waits. Save the sheet.',
      link: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
    },
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: 'se203-12',
    title: 'Every State of the Screen',
    minutes: 14,
    goals: [
      'Read a design handoff and name the states that are missing',
      'Build an empty state and an error message that help people',
      'Make a page fit a phone with a media query',
    ],
    steps: [
      {
        say: 'Today a designer hands you a mockup to build. Your job is to see what the picture doesn’t show.',
        board: {
          title: 'Every State of the Screen',
          lines: [
            'SE 203 · On the Job',
            'A mockup shows one moment. A screen has many.',
            'Empty, loading, error, partly filled, full',
            'Check the phone first',
          ],
        },
      },
      { say: 'The mockup is in Figma, the design tool most teams use. It shows a beautiful list of a client’s booked dog walks.' },
      { say: 'It shows one moment: a happy client with three walks booked. Your job is to ask about all the other moments.' },
      {
        say: 'Every screen that shows data has at least these states.',
        board: {
          title: 'The states of a screen',
          lines: [
            'Empty: nothing yet. What does a new client see?',
            'Loading: what shows while it fetches?',
            'Error: the network fails. What now?',
            'Partial and full: one walk, and fifty walks',
            'Success: the walk is booked. How do they know?',
          ],
        },
      },
      { say: 'The empty state is the one new customers see first, and the one designers most often forget. It should say what to do next.' },
      {
        check: {
          ask: 'A new client opens “My walks” and has never booked one. Which empty state is best?',
          replies: [
            'A blank white page',
            'The words “No data”',
            '“No walks booked yet”, with a “Book a walk” button',
            '“Error 404”',
          ],
          right: 2,
          why: 'It says what is going on in the client’s words, and offers the next step right there. A blank page looks broken, and “No data” is the computer talking.',
        },
      },
      { say: 'Errors too. “Something went wrong” helps nobody. Say what happened and what they can do about it.' },
      {
        say: 'Before you build anything, check the handoff against this list.',
        board: {
          title: 'A good handoff has',
          lines: [
            'Every state, drawn or written down',
            'Sizes and colors from the design system',
            'How it behaves on a phone',
            'The acceptance criteria, linked from the ticket',
          ],
        },
      },
      { say: 'A design system is the team’s shared kit: colors, type sizes, and parts like buttons, all with names. Use its pieces. Don’t invent new ones.' },
      { say: 'Today most web traffic comes from phones. So look at the small screen first, then widen the window.' },
      { pause: PAUSE },
      { say: 'Your slate: the walks page, with nothing booked and a failed refresh. Give it an empty state, a real error, and a phone layout.' },
      {
        code: {
          title: 'The Empty State and the Error',
          kind: 'web',
          prompt: para(
            'The client has no walks yet, and the last refresh failed. Fix the page:',
            '1. Replace the comment `<!-- empty state -->` with `<section class="empty">` holding an `h2` that says `No walks booked yet`, a short `p`, and `<a class="button" href="#book">Book a walk</a>`.',
            '2. Change the error to `<p class="error" role="alert">We could not load your walks. Check your connection and try again.</p>`.',
            '3. Add a media query: `@media (max-width: 600px) { .button { display: block; text-align: center; } }`, so on a phone the button is wide and easy to tap.',
          ),
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My walks</title>
  <style>
    body { font-family: Georgia, serif; margin: 16px; }
    .error { color: #8a1c1c; border-left: 4px solid #8a1c1c; padding-left: 8px; }
    .button { display: inline-block; padding: 12px 20px; background: #1d4e89; color: #fff; text-decoration: none; }
  </style>
</head>
<body>
  <main>
    <h1>My walks</h1>
    <p class="error">Something went wrong.</p>
    <!-- empty state -->
  </main>
</body>
</html>`,
          tests: [
            { name: 'the empty state has a clear heading', query: '.empty h2', text: 'No walks booked yet' },
            { name: 'the empty state offers the next step', query: '.empty a.button', text: 'Book a walk' },
            { name: 'the empty state explains in a sentence', query: '.empty p' },
            { name: 'the error is announced to screen readers', query: 'p.error[role="alert"]' },
            { name: 'the error says what happened and what to do', query: 'p.error', text: 'We could not load your walks. Check your connection and try again.' },
            { name: 'a phone layout below 600px', uses: '@media\\s*\\(\\s*max-width:\\s*600px\\s*\\)' },
          ],
          hints: [
            'Swap the comment for `<section class="empty"><h2>No walks booked yet</h2><p>Book your first walk and it will show up here.</p><a class="button" href="#book">Book a walk</a></section>`.',
            'The error: add `role="alert"` to the `p`, and change its words to exactly the ones in the prompt.',
            'Inside the `style` tag, after the other rules: `@media (max-width: 600px) { .button { display: block; text-align: center; } }`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My walks</title>
  <style>
    body { font-family: Georgia, serif; margin: 16px; }
    .error { color: #8a1c1c; border-left: 4px solid #8a1c1c; padding-left: 8px; }
    .button { display: inline-block; padding: 12px 20px; background: #1d4e89; color: #fff; text-decoration: none; }
    @media (max-width: 600px) {
      .button { display: block; text-align: center; }
    }
  </style>
</head>
<body>
  <main>
    <h1>My walks</h1>
    <p class="error" role="alert">We could not load your walks. Check your connection and try again.</p>
    <section class="empty">
      <h2>No walks booked yet</h2>
      <p>Book your first walk and it will show up here.</p>
      <a class="button" href="#book">Book a walk</a>
    </section>
  </main>
</body>
</html>`,
          after: 'Now a new client knows what to do, a failed refresh says how to recover, and the button fits a thumb. None of that was in the mockup.',
        },
      },
      {
        say: 'A media query changes styles at a screen width. Below 600 pixels here, the button stretches to full width.',
        board: {
          title: 'A phone layout',
          code: `@media (max-width: 600px) {
  .button {
    display: block;
    text-align: center;
  }
}`,
        },
      },
      {
        check: {
          ask: 'Which attribute makes a screen reader announce an error message as soon as it appears?',
          replies: ['class="red"', 'hidden', 'title="error"', 'role="alert"'],
          right: 3,
          why: 'role="alert" tells assistive technology to read the message out right away. A red class only changes how it looks, and hidden hides it from everyone.',
        },
      },
      { say: 'Before you write any code, send the designer your list of missing states. Questions are cheap now, and expensive after launch.' },
      {
        explain: {
          ask: 'Explain why a developer asks for the empty, loading and error states before building from a mockup.',
          look: ['empty', 'error', 'loading', 'one moment', 'new', 'ask'],
          model: 'A mockup shows one happy moment, but real people see the others too: a new client with nothing yet, a slow load, a failed connection. If nobody designed those states, they ship blank or confusing. Asking early is cheap; fixing after launch is not.',
        },
      },
      { say: 'Next time: the feature is live. Is it working? You will measure it, and you will play fair.' },
    ],
    recap: [
      'A mockup shows one moment. Ask for empty, loading, error, partial, full and success states.',
      'An empty state says what is happening and offers the next step.',
      'An error says what happened and what to do; role="alert" makes screen readers announce it.',
      'Check the phone first. A media query changes the layout at a screen width.',
    ],
    words: [
      { term: 'mockup', means: 'A picture of how a screen should look, made in a design tool like Figma.' },
      { term: 'handoff', means: 'When a designer passes a finished design to developers to build.' },
      { term: 'empty state', means: 'What a screen shows when there is nothing in it yet.' },
      { term: 'design system', means: 'A team’s shared, named set of colors, type and components.' },
      { term: 'media query', means: 'CSS that applies only at certain screen sizes, like under 600 pixels wide.' },
      { term: 'role="alert"', means: 'An attribute that makes screen readers announce a message as soon as it appears.' },
    ],
    homework: {
      deed: 'Find the empty, error and loading states of one app, and sketch a missing one',
      how: '1. Pick one app or website you use. Choose one screen that shows a list: messages, orders, saved items.\n2. Find its states. Empty: a new list or a fresh account. Loading: watch as it opens. Error: turn on airplane mode and refresh.\n3. Take a screenshot of each one you find.\n4. For each, write one line: does it say what happened and what to do next?\n5. Pick the weakest state and sketch a better one on paper, with the words you would use.\n6. Keep the screenshots and the sketch together.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries',
    },
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: 'se203-13',
    title: 'After Launch: Measure and Play Fair',
    minutes: 14,
    goals: [
      'Read a funnel and find the step where people drop off',
      'Say what an A/B test can and cannot tell you',
      'Spot dark patterns, refuse to build them, and offer a fair version',
    ],
    steps: [
      {
        say: 'Reminders and the new booking page shipped last month. Dana asks: is it working? Today you answer with numbers, honestly.',
        board: {
          title: 'After Launch: Measure and Play Fair',
          lines: [
            'SE 203 · On the Job',
            'A funnel: where do people drop off?',
            'Numbers say where. People say why.',
            'No dark patterns, ever',
          ],
        },
      },
      {
        say: 'Here is the booking funnel. Each line is a step, and how many people reached it.',
        board: {
          title: 'The booking funnel, last 30 days',
          lines: [
            'Visited the booking page: 2,000',
            'Chose a service: 1,200',
            'Picked a time: 900',
            'Entered their details: 360',
            'Booked: 324',
          ],
        },
      },
      { say: 'Analytics tools, like Google Analytics or a product tool such as Amplitude, count each step. Read from the top and look for the big drop.' },
      {
        solve: {
          title: 'Where people drop off',
          prompt: 'Of the 900 people who picked a time, how many percent went on to enter their details?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Divide the people who entered details by the people who picked a time.',
            '360 ÷ 900 = 0.4. Turn it into a percent.',
          ],
          solution: '360 ÷ 900 = 0.40, so 40% entered their details, and 60% left at that step. Every other step keeps 60% or more of its people, so this is the big drop.',
          after: 'Six in ten leave right at the form. That is where to look first.',
        },
      },
      { say: 'The numbers tell you where people leave. Only watching people, like your test in lesson five, tells you why.' },
      {
        check: {
          ask: 'The details step loses most people. What should you do first?',
          replies: [
            'Redesign the whole app',
            'Add more fields to learn more about them',
            'Watch a few people fill in the details form',
            'Buy ads to send more people to the top',
          ],
          right: 2,
          why: 'You know where the problem is. Now find out why, cheaply, by watching. Then fix that one form. More visitors would just pour into the same leak.',
        },
      },
      {
        say: 'Bigger companies test changes on real traffic. That is an A/B test.',
        board: {
          title: 'A/B tests',
          lines: [
            'Two versions; visitors split at random',
            'Choose the one number to watch before you start',
            'Run it long enough to reach enough people',
            'Small site? Not enough traffic. Test with people.',
          ],
        },
      },
      { say: 'With a few hundred visitors, a difference of a few bookings is often luck. Don’t call a winner from a handful.' },
      { say: 'Now the ethics. A dark pattern is a design that tricks people into doing something they didn’t mean to do.' },
      {
        say: 'Here are some you will be asked to build one day.',
        board: {
          title: 'Dark patterns',
          lines: [
            'Confirmshaming: “No thanks, I like a messy home”',
            'Hidden costs that appear at the last step',
            'Easy to sign up, hard to cancel',
            'Pre-ticked boxes for things they didn’t choose',
          ],
        },
      },
      { say: 'They are not just rude. The FTC takes companies to court over them. In 2025 Amazon agreed to pay $2.5 billion over Prime sign-ups and cancellation.' },
      {
        check: {
          ask: 'Your manager asks for a pre-ticked box that signs every booker up for paid weekly walks. What do you do?',
          replies: [
            'Say it is a dark pattern, and offer an unticked box with the price shown',
            'Build it, since it is the manager’s call',
            'Build it, but make the words very small',
            'Quietly leave it out and say nothing',
          ],
          right: 0,
          why: 'Name the problem out loud, kindly, and offer a fair version that still meets the goal. Charging people for something they didn’t choose loses their trust and can break the law.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, tell Dana. A good update fits in a minute: what shipped, what the numbers say, and what you will do next.' },
      {
        code: {
          title: 'The Launch Update',
          kind: 'write',
          prompt: para(
            'Write Dana a short update on the launch. Say what shipped, give at least one real number from the funnel as a percent, name the biggest drop, and say what you will do next to learn why.',
            'No hype: no “amazing”, no “people love it”.',
          ),
          starter: 'Hi Dana, it’s going amazing, people love it!',
          tests: [
            { name: 'says what shipped', uses: '\\b(shipped|launched|went live)\\b', flags: 'i' },
            { name: 'gives at least one number as a percent', uses: '\\d+\\s?(%|percent)', flags: 'i' },
            { name: 'names the step where people drop off', uses: '\\b(drop|leave|left|lose|lost)\\b', flags: 'i' },
            { name: 'says what you will do next', uses: '\\bnext\\b', flags: 'i' },
            { name: 'plans to find out why by watching or testing with people', uses: '\\b(watch|usability|test with|interview)', flags: 'i' },
            { name: 'no hype words', lacks: '\\b(amazing|love it|awesome|huge success)\\b', flags: 'i' },
            { name: 'between 50 and 160 words', words: [50, 160] },
          ],
          hints: [
            'Start with what shipped and when: “Reminders and the new booking page went live on May 1.”',
            'Then the numbers: “2,000 people visited the booking page and 324 booked, about 16%. The biggest drop is the details form: only 40% of people who pick a time get past it.”',
            'End with the next step: “Next, I will watch five people fill in that form this week to learn why, and send you what I find on Friday.”',
          ],
          solution: para(
            'Hi Dana,',
            'Reminders and the new booking page went live on May 1. In the last 30 days, 2,000 people visited the booking page and 324 booked, about 16%. The biggest drop is the details form: only 40% of people who pick a time get past it.',
            'Next, I will watch five people fill in that form this week to learn why, and send you what I find on Friday.',
            'Thanks,\nAlex',
          ),
          review: 'A good launch update is short and honest: what shipped, real numbers with their source, the biggest problem named plainly, and a concrete next step with a date. No hype and no hiding bad news.',
          after: 'Short, honest and useful. Dana can forward that to the owner as it is.',
        },
      },
      {
        note: {
          prompt: 'Write one design you would refuse to build, and the fair version you would offer instead.',
          example: 'I won’t build a cancel button hidden five screens deep. I would offer a Cancel link on the account page that works in two clicks.',
        },
      },
      { say: 'Honest numbers and fair design build trust, and trust is what brings clients back.' },
      { say: 'That is the job unit. Next: your own project, from plan to finish, with a real person.' },
    ],
    recap: [
      'A funnel shows how many people reach each step. Look for the biggest drop.',
      'Numbers show where people leave. Watching people shows why.',
      'An A/B test needs a number chosen in advance and enough people. Small sites test with people instead.',
      'Never build dark patterns. Name the problem and offer a fair version.',
    ],
    words: [
      { term: 'funnel', means: 'The steps toward a goal, with how many people reach each one.' },
      { term: 'conversion rate', means: 'The share of people who complete a step or a goal.' },
      { term: 'A/B test', means: 'Showing two versions to randomly split visitors to see which does better.' },
      { term: 'analytics', means: 'Tools that count what people do on a site or app.' },
      { term: 'dark pattern', means: 'A design that tricks people into doing something they didn’t mean to do.' },
    ],
    homework: {
      deed: 'Map the steps of one real sign-up or cancel flow and list any dark patterns',
      how: '1. Pick one service you already pay for or have an account with: a streaming app, a gym, a newsletter.\n2. Without buying or cancelling anything, walk through its sign-up steps and, if you can see them, its cancel steps. Stop before the final button.\n3. Write each step as a line, like a funnel: what the screen asks you to do.\n4. Mark any dark pattern you see: confirmshaming, hidden costs, pre-ticked boxes, hard to cancel.\n5. For the worst one, write the fair version in one or two sentences.\n6. Write a three-sentence update about it as if to a manager: what you checked, what you found, what you suggest.',
      link: 'https://www.ftc.gov/reports/bringing-dark-patterns-light',
    },
  },
  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: 'se203-14',
    title: 'Your Project: Plan It',
    minutes: 13,
    goals: [
      'Choose one real person and one page or form to make better for them',
      'Write a project brief with a problem, three stories and a measure',
      'Set your success measure and test plan before you build',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and you keep it. You will make one real page or form better for one real person, and show how.',
        board: {
          title: 'Your Project: Plan It',
          lines: [
            'SE 203 · Your Project, step 1 of 4',
            'One real person, one page or form',
            'Talk to them, then write one page',
            'You keep it: a case study for your portfolio',
          ],
        },
      },
      {
        say: 'Here are the four steps.',
        board: {
          title: 'The project, in four steps',
          lines: [
            '14 · Plan it: the person, the problem, the brief',
            '15 · Build it: sketch, then HTML and CSS',
            '16 · Test it with people, and fix what you find',
            '17 · Finish it: hand it over, write the case study',
          ],
        },
      },
      { say: 'Pick a real person with a real page: a friend’s small business, a club’s sign-up, a relative’s booking form, or a page you made yourself.' },
      { say: 'Keep it small: one page or one form. A contact page, an event sign-up, a booking request. Small things get finished.' },
      {
        check: {
          ask: 'Which project is the right size for four lessons?',
          replies: [
            'Rebuild a local gym’s whole website and app',
            'A new social network for pet owners',
            'Every form on your city’s website',
            'A clearer sign-up form for a friend’s running club',
          ],
          right: 3,
          why: 'One form, one person, one problem. You can interview, build, test and improve it in four sittings. The others are months of work for a team.',
        },
      },
      { say: 'Ask permission first. If it is someone else’s page, ask before you copy it, and never publish it as theirs without a yes.' },
      { say: 'Then interview them for fifteen minutes, the lesson-one way. Ask about the last time the page or form caused them trouble.' },
      {
        say: 'Then write your brief, the lesson-ten way, made for your project.',
        board: {
          title: 'Your brief: PROJECT.md',
          lines: [
            'Person and problem, with one quote',
            'Goal: what will be better, and how you’ll know',
            'Three user stories, each with one criterion',
            'Non-goals: what you won’t touch',
            'Test plan: one task, three people',
          ],
        },
      },
      { say: 'Write it in a plain file called PROJECT.md, or in a document. Markdown is the format GitHub shows nicely, so you will use it again.' },
      {
        say: 'Decide how you will measure success now, before you build, so you can’t move the goalposts later.',
        board: {
          title: 'A measure you set before you build',
          lines: [
            '“3 of 3 testers sign up without help”',
            '“Average sign-up time under 60 seconds”',
            '“The organizer gets every sign-up in one list”',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Your writing desk: the problem statement at the top of a brief. Practice on this sample, then write your own at home.' },
      {
        code: {
          title: 'The Problem Statement',
          kind: 'write',
          prompt: para(
            'Sample notes: Maya runs a weekend running club. New runners sign up by emailing her, and she copies each name into a sheet by hand. She said: “Every Friday night I spend an hour on emails.”',
            'Write the top of her brief: the problem (who, what, why, with her quote), the goal, and a success measure with a number in it.',
          ),
          starter: 'Make the club website better.',
          tests: [
            { name: 'names the person or the club', uses: '\\b(Maya|club)\\b' },
            { name: 'includes her words in quotation marks', uses: '[“"][^”"]{10,}[”"]' },
            { name: 'says why it happens (because…)', uses: '\\bbecause\\b', flags: 'i' },
            { name: 'states a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'a success measure with a number', uses: '\\bsuccess\\b[^\\n]*\\d', flags: 'i' },
            { name: 'between 40 and 140 words', words: [40, 140] },
          ],
          hints: [
            'Start with “Problem:” and say who and what: “Maya runs a weekend running club. New runners sign up by email…”',
            'Add why, with “because”, and her quote. Then “Goal:” in one sentence.',
            'End with “Success:” and a number, like “3 of 3 test runners sign up in under a minute with no help.”',
          ],
          solution: lines(
            'Problem: Maya runs a weekend running club. New runners sign up by email, and she copies every name into a sheet by hand, because the club has no sign-up form. In her words: “Every Friday night I spend an hour on emails.”',
            'Goal: a simple sign-up form that gives Maya her Friday hour back.',
            'Success: 3 of 3 test runners sign up in under a minute with no help, and Maya gets every sign-up in one list.',
          ),
          review: 'A strong problem statement names a real person, says what goes wrong and why, uses their own words as evidence, and sets a goal and a measurable success test before anything is built. It does not name a technology.',
          after: 'Anyone could read that and know what you are building, for whom, and how you’ll know it worked.',
        },
      },
      { say: 'Two mistakes people really make here: picking the solution before the interview, and making the project too big to finish.' },
      {
        check: {
          ask: 'Which is a measurable success goal for the project?',
          replies: [
            'Three of three testers sign up in under a minute without help',
            'The form looks modern',
            'Maya is happy with it',
            'It uses the newest framework',
          ],
          right: 0,
          why: 'It has a number, a task and a condition you can check by watching. “Modern” and “happy” are opinions, and the framework says nothing about the problem.',
        },
      },
      {
        note: {
          prompt: 'Write who your project is for, the page or form, and the one problem you will fix. Then write your first interview question.',
          example: 'For my aunt’s cleaning business: her contact page. People call at night because the form is confusing. First question: “Tell me about the last call you got about the form.”',
        },
      },
      { say: 'Tonight: ask your person, interview them, and write the brief. Next time, you build.' },
    ],
    recap: [
      'One real person, one small page or form: a project you can finish in four sittings.',
      'Ask permission first, then interview them about the last time it caused trouble.',
      'The brief: problem with a quote, goal, three stories with criteria, non-goals, test plan.',
      'Set a success measure with a number before you build.',
    ],
    words: [
      { term: 'project brief', means: 'A one-page plan: the problem, the goal, the scope and how you will know it worked.' },
      { term: 'problem statement', means: 'A few sentences on who has a problem, what it is and why, with evidence.' },
      { term: 'Markdown', means: 'A simple way to format plain text (# for headings), shown nicely on GitHub.' },
      { term: 'case study', means: 'A short write-up of a real project: the problem, what you did, and the result.' },
    ],
    homework: {
      deed: 'Interview my project person and write my one-page project brief',
      how: '1. Choose your person and their page or form. Ask them: “Can I try to make this better for you, and test it with a few people?” Go on only with a yes.\n2. Interview them for 15 minutes. Ask about the last time the page or form caused trouble. Write down their exact words.\n3. Make PROJECT.md (or a document) with: Person and problem (with one quote), Goal, three user stories each with one Given / When / Then criterion, Non-goals, and a Test plan (one task, three people).\n4. Write your success measure with a number in it.\n5. Read it to your person, or send it, and fix anything they say is wrong. Save it.',
      link: 'https://www.nngroup.com/articles/user-interviews/',
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: 'se203-15',
    title: 'Your Project: Build It',
    minutes: 14,
    goals: [
      'Sketch the page on paper and walk your stories through it',
      'Build it in HTML and CSS with labels, the right types and states',
      'Check each acceptance criterion yourself as you finish it',
    ],
    steps: [
      {
        say: 'You have a person, a problem and a brief. Today you build. Paper first, because paper is fast and cheap to throw away.',
        board: {
          title: 'Your Project: Build It',
          lines: [
            'SE 203 · Your Project, step 2 of 4',
            'Sketch on paper first: ten minutes',
            'Build the plain HTML, then style it',
            'Tick each criterion as you go',
          ],
        },
      },
      { say: 'Sketch three versions in ten minutes, the lesson-four way. Pick one. Walk each of your three stories through it with your finger.' },
      {
        say: 'Then build in this order.',
        board: {
          title: 'Build order',
          lines: [
            '1. The HTML: headings, labels, inputs, a button',
            '2. Try it with the keyboard alone',
            '3. The CSS: readable, roomy, good contrast',
            '4. The other states: errors, success, empty',
            '5. Narrow the window: does it fit a phone?',
          ],
        },
      },
      { say: 'Structure first. A page with good HTML and no CSS still works. A pretty page with bad HTML can shut people out.' },
      {
        check: {
          ask: 'You have one evening left. What do you build first?',
          replies: ['The animations', 'A dark mode', 'A logo', 'The plain form that does the job, with labels'],
          right: 3,
          why: 'The plain, working, accessible form is the whole point of the project. Everything else is polish, and polish can wait for a second evening.',
        },
      },
      {
        say: 'You already have every tool you need. Here they are in one place.',
        board: {
          title: 'Your kit, from this class',
          lines: [
            'Labels, types, autocomplete: lesson nine',
            'Fieldset and legend for choices',
            'Errors that say how to fix it',
            'Empty, error and success states: lesson twelve',
            'A media query for phones',
          ],
        },
      },
      { say: 'Ask only what your person really needs. Run each field past the lesson-nine question: what breaks if we don’t ask?' },
      { say: 'A plain HTML page can’t store sign-ups by itself. For now, show a success message. To go live later, link a free form service.' },
      { pause: PAUSE },
      { say: 'Your slate: Maya’s running club sign-up, as a worked example. Build it to her criteria, then build yours the same way at home.' },
      {
        code: {
          title: 'Build the Club Sign-Up',
          kind: 'web',
          prompt: para(
            'Build Maya’s sign-up form inside the `main`:',
            '1. An `h1` that says `Join the Saturday run`.',
            '2. A `form` with a labelled name box (`id="name"`, `autocomplete="name"`) and a labelled email box (`id="email"`, `type="email"`, `autocomplete="email"`, `required`).',
            '3. A `fieldset` with the `legend` `Pace`, holding three labelled radio buttons (`name="pace"`): Easy, Steady, Fast.',
            '4. A `button` that says `Sign me up`.',
            '5. A success message, hidden at first: `<p id="done" role="status" hidden>Thanks! See you Saturday at 8.</p>`. The script is written for you: it shows the message when the form is sent.',
          ),
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Join the Saturday run</title>
  <style>
    body { font-family: Georgia, serif; margin: 16px; }
    label, legend { display: block; margin-top: 12px; }
    button { margin-top: 16px; padding: 12px 20px; }
  </style>
</head>
<body>
  <main>
    <!-- build the sign-up here -->
  </main>
  <script>
    const form = document.querySelector('form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        document.querySelector('#done').hidden = false;
      });
    }
  </script>
</body>
</html>`,
          tests: [
            { name: 'the heading says what the page is for', query: 'main h1', text: 'Join the Saturday run' },
            { name: 'the name box has a label and autofills', query: 'form input#name[autocomplete="name"]' },
            { name: 'a label for the name box', query: 'form label[for="name"]' },
            { name: 'the email box is type="email", autofills and is required', query: 'form input#email[type="email"][autocomplete="email"][required]' },
            { name: 'a label for the email box', query: 'form label[for="email"]' },
            { name: 'the pace choice is a fieldset with a legend', query: 'form fieldset legend', text: 'Pace' },
            { name: 'three pace radio buttons', query: 'fieldset input[type="radio"][name="pace"] ~ input[type="radio"][name="pace"] ~ input[type="radio"][name="pace"]' },
            { name: 'a real button', query: 'form button', text: 'Sign me up' },
            { name: 'a success message for screen readers', query: 'p#done[role="status"]' },
          ],
          hints: [
            'Start with `<h1>Join the Saturday run</h1>` and `<form>`. Inside: `<label for="name">Your name</label><input type="text" id="name" name="name" autocomplete="name">`.',
            'The email the same way, with `type="email" autocomplete="email" required`. Then `<fieldset><legend>Pace</legend>` and three pairs like `<input type="radio" id="easy" name="pace" value="easy"><label for="easy">Easy</label>`.',
            'Close the fieldset, add `<button>Sign me up</button>` and `</form>`, then the message: `<p id="done" role="status" hidden>Thanks! See you Saturday at 8.</p>`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Join the Saturday run</title>
  <style>
    body { font-family: Georgia, serif; margin: 16px; }
    label, legend { display: block; margin-top: 12px; }
    button { margin-top: 16px; padding: 12px 20px; }
  </style>
</head>
<body>
  <main>
    <h1>Join the Saturday run</h1>
    <form>
      <label for="name">Your name</label>
      <input type="text" id="name" name="name" autocomplete="name">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" autocomplete="email" required>
      <fieldset>
        <legend>Pace</legend>
        <input type="radio" id="easy" name="pace" value="easy"><label for="easy">Easy</label>
        <input type="radio" id="steady" name="pace" value="steady"><label for="steady">Steady</label>
        <input type="radio" id="fast" name="pace" value="fast"><label for="fast">Fast</label>
      </fieldset>
      <button>Sign me up</button>
    </form>
    <p id="done" role="status" hidden>Thanks! See you Saturday at 8.</p>
  </main>
  <script>
    const form = document.querySelector('form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        document.querySelector('#done').hidden = false;
      });
    }
  </script>
</body>
</html>`,
          after: 'Plain, clear and usable by anyone, with a keyboard or a screen reader. Now make it look like Maya’s club, and you have version one.',
        },
      },
      {
        say: 'Keep a checklist as you build: every criterion from your brief, ticked only when you have tried it yourself.',
        board: {
          title: 'Your criteria checklist',
          lines: [
            '[ ] Clicking a label puts the cursor in its box',
            '[ ] Tab reaches everything, in order',
            '[ ] A blank email shows a helpful message',
            '[ ] Success says what happens next',
            '[ ] It fits a phone-width window',
          ],
        },
      },
      {
        check: {
          ask: 'How do you know your criterion “a blank email shows a helpful message” is met?',
          replies: [
            'The code looks right',
            'The console shows no errors',
            'Leave the email blank, press the button, and read what appears',
            'It worked once on your laptop',
          ],
          right: 2,
          why: 'A criterion is met when you have done exactly what it says and seen the result. Reading the code is a guess; trying it is evidence.',
        },
      },
      { say: 'Save often. If you use git, commit after each working step. Small steps are easy to undo.' },
      { say: 'Jot down each choice you make as you build, and why. Those notes become your case study in lesson seventeen.' },
      {
        explain: {
          ask: 'Explain why you build the plain HTML first and the styling after.',
          look: ['structure', 'label', 'works', 'keyboard', 'screen reader'],
          model: 'Good HTML is what makes the page work for everyone: labels, real buttons and the right input types work with a keyboard and a screen reader even with no styling at all. Styling on top of that is safe. Styling first tempts you to fake things, like a div that looks like a button.',
        },
      },
      { say: 'Tonight: sketch, build and tick your criteria. Next time, real people try it.' },
    ],
    recap: [
      'Sketch three versions on paper first, and walk your stories through the one you pick.',
      'Build the plain HTML first, then try it with the keyboard, then style it, then the other states.',
      'Use the kit from this class: labels, types, autocomplete, fieldsets, clear errors, phone layout.',
      'Tick a criterion only when you have tried it yourself and seen it work.',
    ],
    words: [
      { term: 'version one', means: 'The first finished, usable version: the smallest thing that solves the problem.' },
      { term: 'role="status"', means: 'An attribute that makes screen readers read out a message, like “Thanks!”, politely.' },
      { term: 'form service', means: 'A service that receives what a web form sends and stores or emails it.' },
      { term: 'checklist', means: 'Your acceptance criteria as boxes to tick, each only after you have tried it.' },
    ],
    homework: {
      deed: 'Sketch and build my project page in HTML and CSS, and tick my criteria',
      how: '1. Sketch three versions of the page on paper in ten minutes. Pick one and walk your three stories through it.\n2. In VS Code, make a folder for the project and an index.html. Build the plain HTML first: headings, labels, inputs, a real button.\n3. Put the mouse away and Tab through it. Fix anything you can’t reach.\n4. Add a style tag: readable text, good contrast, room around each box. Add your error and success states.\n5. Narrow the browser window to phone width and fix what breaks.\n6. Copy your acceptance criteria into a checklist and tick each one only after you try it. Take a screenshot of the page.',
      link: 'https://developer.mozilla.org/en-US/docs/Learn/Forms/Your_first_form',
    },
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: 'se203-16',
    title: 'Your Project: Test and Improve',
    minutes: 14,
    goals: [
      'Run a usability test of your page with three people',
      'Check it for accessibility with the keyboard and Lighthouse',
      'Log what you find, fix the worst first, and test again',
    ],
    steps: [
      {
        say: 'Your page works for you. That proves very little: you know where everything is. Today, other people try it.',
        board: {
          title: 'Your Project: Test and Improve',
          lines: [
            'SE 203 · Your Project, step 3 of 4',
            'Three people, one task, no help',
            'An accessibility check: keyboard and Lighthouse',
            'Fix the worst first, then check again',
          ],
        },
      },
      {
        say: 'You learned the method in lesson five. Here it is as a plan for your page.',
        board: {
          title: 'Your test plan',
          lines: [
            'One task: “Sign up for Saturday’s run.”',
            'Three people who haven’t seen it',
            'They think aloud; you stay quiet',
            'Note every pause, wrong tap and “hmm”',
            'Did they finish? How long? Any help?',
          ],
        },
      },
      { say: 'The new part: you test against the success measure you wrote in your brief, before you built anything.' },
      { say: 'If you can, let them use a phone. Your page should fit one, and thumbs find problems a mouse never does.' },
      {
        check: {
          ask: 'A tester stops and asks you, “Do I press this?” What do you say?',
          replies: [
            '“What do you think it would do?”',
            '“Yes, that one.”',
            '“It’s obvious, just press it.”',
            'Nothing. Take the page back.',
          ],
          right: 0,
          why: 'Turn the question back, kindly. Their answer shows what they expect, which is the finding. If you just say yes, you have helped, and the test no longer tells you anything.',
        },
      },
      { say: 'Then check accessibility. First by hand: put the mouse away, Tab through, and watch where the focus goes.' },
      {
        say: 'Then run a free audit that is built into Chrome.',
        board: {
          title: 'A free accessibility audit',
          lines: [
            'Chrome: right-click → Inspect → Lighthouse',
            'Tick Accessibility, then Analyze page load',
            'Read each failed item; fix the real ones',
            'A score of 100 is not proof. People are.',
          ],
        },
      },
      { say: 'Lighthouse catches missing labels, low contrast and missing alt text. It can’t tell whether your page makes sense. Your testers can.' },
      {
        solve: {
          title: 'Did you meet your measure?',
          prompt: 'Your success measure: average sign-up time under 60 seconds. Your three testers took 48, 95 and 40 seconds. What was the average time, in seconds?',
          answer: 61,
          unit: 'seconds',
          hints: [
            'Add the three times, then divide by how many testers there were.',
            '48 + 95 + 40 = 183.',
          ],
          solution: '48 + 95 + 40 = 183 seconds. 183 ÷ 3 = 61 seconds. Just over the measure of 60, so not met yet.',
          after: 'Missed by a second, and one tester took twice as long as the others. Their notes tell you where to look.',
        },
      },
      { pause: PAUSE },
      { say: 'Now write it all down in a findings log: every problem, how many people hit it, how bad it was, and your fix.' },
      {
        code: {
          title: 'The Findings Log',
          kind: 'write',
          prompt: para(
            'Write a findings log for Maya’s sign-up test (three testers). List at least three problems. For each: how many of the 3 hit it (like “2 of 3”), a severity (3 could not finish, 2 slowed down, 1 cosmetic), and your fix.',
            'End with how you will check that the fixes worked.',
          ),
          starter: 'People had some problems. I will fix them.',
          tests: [
            { name: 'at least three problems, each with how many hit it (“2 of 3”)', count: '\\b[0-3] of 3\\b', min: 3 },
            { name: 'a severity for each (“Severity 3”)', count: '\\bseverity\\s*[1-3]\\b', min: 3, flags: 'i' },
            { name: 'a fix for each', count: '\\bfix\\b', min: 3, flags: 'i' },
            { name: 'a plan to test again', uses: '\\b(retest|test again|test it again|new testers|new people)\\b', flags: 'i' },
            { name: 'between 50 and 180 words', words: [50, 180] },
          ],
          hints: [
            'One line per problem: what happened, how many hit it, the severity, the fix.',
            'For example: “1. The button was below the screen on a phone: 2 of 3 missed it. Severity 3. Fix: move it up and make it full width.”',
            'Finish with a line like: “After the fixes I will retest with two new people and time them again.”',
          ],
          solution: lines(
            '1. The button was below the screen on a phone: 2 of 3 never found it. Severity 3. Fix: move it up and make it full width.',
            '2. Nobody knew what the paces meant: 3 of 3 asked. Severity 2. Fix: add minutes per mile beside each pace.',
            '3. The email box looked optional: 1 of 3 skipped it at first. Severity 2. Fix: add a short hint under it.',
            'After the fixes I will retest with two new people and time them again.',
          ),
          review: 'A useful findings log lists each problem as observed (not a guess), how many testers hit it, a severity on a stated scale, and a specific fix, ordered worst first, and ends with a plan to retest with new people.',
          after: 'Worst first, with numbers, and a plan to prove the fixes worked. That is what a real UX team hands over.',
        },
      },
      {
        say: 'Then fix and check again.',
        board: {
          title: 'Fix, then check again',
          lines: [
            'Severity first, then how many people hit it',
            'One fix at a time; write down what you changed',
            'Retest with one or two new people',
            'Compare with your success measure',
          ],
        },
      },
      {
        check: {
          ask: 'You fixed your top three problems. How do you know the fixes worked?',
          replies: [
            'They look right to you',
            'Ask the first testers if they like it now',
            'Run Lighthouse once more and stop',
            'Test again with one or two new people',
          ],
          right: 3,
          why: 'New people haven’t learned the old version, so they show whether the fix really works. The first testers already know where everything is.',
        },
      },
      { say: 'Keep the log with your project files, with screenshots from before each fix. It goes into your case study next time.' },
      { say: 'Show your person the improved page too. Their reaction is the best evidence you will have for your case study.' },
      {
        note: {
          prompt: 'Write the worst problem your testers found, why you didn’t see it yourself, and how you fixed it.',
          example: 'Two people missed the button on a phone. I built it on a laptop, so it was always on my screen. I moved it up and made it full width.',
        },
      },
      { say: 'Tonight: test with three people, run the audit, fix the worst, and retest. Next time, you finish it and show it.' },
    ],
    recap: [
      'Test your page with three people who haven’t seen it: one task, think aloud, no help.',
      'Check accessibility by hand with the keyboard, then with Lighthouse. A perfect score is not proof.',
      'Keep a findings log: the problem, how many hit it, severity, and your fix.',
      'Fix the worst first, then retest with new people against your success measure.',
    ],
    words: [
      { term: 'Lighthouse', means: 'A free audit tool built into Chrome’s developer tools that checks accessibility and more.' },
      { term: 'findings log', means: 'A list of problems found in testing, with how many hit each, severity and the fix.' },
      { term: 'retest', means: 'Testing again with new people, to prove that your fixes worked.' },
      { term: 'focus', means: 'Which element on the page will take the next key press, shown by an outline.' },
    ],
    homework: {
      deed: 'Test my project page with three people, log the findings and fix the worst',
      how: '1. Give three people who haven’t seen your page the task from your test plan. Ask them to think aloud. Stay quiet and time them.\n2. Write down every pause, wrong tap and question, and whether they finished without help.\n3. Put the mouse away and Tab through the page yourself. Then run Lighthouse in Chrome (right-click, Inspect, Lighthouse, Accessibility).\n4. Write your findings log: problem, how many of 3, severity, fix. Worst first.\n5. Fix the top one or two. Retest with one new person if you can.\n6. Compare the results with your success measure, and save before and after screenshots.',
      link: 'https://developer.chrome.com/docs/lighthouse/overview',
    },
  },

  // ───────────────────────────── 17 ─────────────────────────────
  {
    id: 'se203-17',
    title: 'Your Project: Finish and Show',
    minutes: 14,
    goals: [
      'Hand over your page and publish it safely, with permission',
      'Write a one-page case study: problem, process, result, next steps',
      'Name the project on a résumé and tell it in an interview',
    ],
    steps: [
      {
        say: 'Last step. Unfinished work is invisible. Today you hand it over, and write it up so others can see what you can do.',
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'SE 203 · Your Project, step 4 of 4',
            'Hand it over, and publish it with permission',
            'A one-page case study',
            'A résumé line and a two-minute story',
          ],
        },
      },
      { say: 'First, hand it over. Give your person the files, a short note on how to use them, and what you would do next.' },
      {
        say: 'If you want it online, publish carefully.',
        board: {
          title: 'Publishing it',
          lines: [
            'Free: GitHub Pages, from a public repository',
            'Ask first if the page is someone else’s',
            'Take out real names, emails and phone numbers',
            'A form only collects data once it is connected',
            'Never publish testers’ names or recordings',
          ],
        },
      },
      { say: 'Your testers trusted you. Keep their names out of anything public. “Tester 2” is enough.' },
      {
        check: {
          ask: 'Your case study will be public. What do you do with your testers’ details?',
          replies: [
            'Use their full names to show they are real',
            'Post the screen recordings',
            'Call them Tester 1, 2 and 3, and share no recordings',
            'Ask them for photos to add',
          ],
          right: 2,
          why: 'They agreed to help you, not to be on the internet. Anonymous labels keep the evidence and protect the people.',
        },
      },
      { say: 'Now the case study. People who hire for UX and product jobs read these. Short, honest and specific beats long and shiny.' },
      {
        say: 'One page, five parts.',
        board: {
          title: 'A one-page case study',
          lines: [
            'The problem: who, what, one quote',
            'What you did: interview, stories, sketch, build',
            'What testing found, and what you changed',
            'The result: your measure, before and after',
            'What you would do next',
          ],
        },
      },
      { say: 'Show your process, not just the final screen. Put a sketch, a before screenshot and an after screenshot side by side.' },
      { say: 'Use real numbers only. “Three testers; average time fell from 61 to 38 seconds” is honest. Never turn three people into “users”.' },
      { pause: PAUSE },
      { say: 'Your writing desk: the résumé line, and the short story you will tell in an interview.' },
      {
        code: {
          title: 'The Résumé Line and the Story',
          kind: 'write',
          prompt: para(
            'Using Maya’s club project as the example, write two paragraphs.',
            'First, one résumé line: a strong verb, what you made and for whom, how you worked (interview, testing), and one real number.',
            'Second, a short interview story: the situation, what you did, what testing showed and changed, the result, and what you learned.',
          ),
          starter: 'Made a website. Good at UX.',
          tests: [
            { name: 'two or three paragraphs', paragraphs: [2, 3] },
            { name: 'starts strong: redesigned, designed, built or improved', uses: '\\b(redesigned|designed|built|improved|rebuilt)\\b', flags: 'i' },
            { name: 'says how you worked (interviewed, tested)', uses: '\\b(interview|interviewed|tested|usability)\\b', flags: 'i' },
            { name: 'has a real number', uses: '\\d' },
            { name: 'says what you learned', uses: '\\b(learned|learnt)\\b', flags: 'i' },
            { name: 'no inflated claims (thousands of users, expert)', lacks: '\\b(thousands|millions|hundreds) of users\\b|\\bexpert\\b', flags: 'i' },
            { name: 'between 60 and 170 words', words: [60, 170] },
          ],
          hints: [
            'The résumé line: “Redesigned the sign-up form for a local running club: interviewed the organizer, built it in HTML and CSS, tested it with 3 people…” and end with your number.',
            'Leave a blank line, then the story: the club organizer spent an hour every Friday on emails; what you did; what testing showed.',
            'Finish with the result and one thing you learned: “I learned to test before I polish.”',
          ],
          solution: para(
            'Redesigned the sign-up form for a local running club: interviewed the organizer, wrote user stories, built it in HTML and CSS, and tested it with 3 people; average sign-up time fell from 61 to 38 seconds.',
            'The organizer spent an hour every Friday copying sign-ups from emails. I interviewed her, wrote three user stories, and built a simple, accessible form. Testing showed two of three people missed the button on a phone, so I moved it and retested with new people. Now she gets every sign-up in one list. I learned to test with real people before I polish anything.',
          ),
          review: 'A strong résumé line opens with a verb, names the real project and the methods, and gives one honest number. A strong interview story follows situation, task, action and result, includes a mistake found and fixed, and ends with a lesson. No inflated claims.',
          after: 'True, specific and short. An interviewer can ask about any word of it, and you can answer.',
        },
      },
      {
        say: 'That story has a shape interviewers know. It is called STAR.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: the club, the Friday emails',
            'Task: a sign-up she didn’t have to copy by hand',
            'Action: interview, stories, build, test, fix',
            'Result: the number, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Redesigned a club sign-up form, tested it with 3 people; sign-up time fell 61 → 38 s',
            'Made a website',
            'UX expert for millions of users',
            'Worked on some stuff with HTML',
          ],
          right: 0,
          why: 'It says what you did, how, and what changed, with an honest number. Vague lines say nothing, and inflated ones fall apart at the first interview question.',
        },
      },
      { say: 'What next? SE 301 for teamwork, the Nielsen Norman Group’s free articles, the WCAG 2.2 guidelines, and Figma’s free plan for sketching.' },
      {
        explain: {
          ask: 'Explain what your project shows an employer that a list of skills on a résumé cannot.',
          look: ['real person', 'problem', 'tested', 'changed', 'result', 'process'],
          model: 'A list of skills is a claim. The project is evidence: I found a real person’s problem, wrote it down, built something, tested it with people, changed it because of what they did, and measured the result. It shows how I work, not just what I know.',
        },
      },
      { say: 'You found a real problem, built the right thing, tested it with people and made it better. That is the job. Well done.' },
    ],
    recap: [
      'Hand the work over with a short note, and publish only with permission and without personal data.',
      'A case study: the problem, what you did, what testing found, the result, what is next.',
      'A résumé line: a strong verb, the project, how you worked, one honest number.',
      'Tell it as a STAR story: situation, task, action, result, and what you learned.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your real work that you show when you apply for jobs.' },
      { term: 'GitHub Pages', means: 'A free GitHub service that publishes a repository’s web pages as a website.' },
      { term: 'STAR', means: 'A way to tell a work story: Situation, Task, Action, Result.' },
      { term: 'anonymize', means: 'Remove names and details so that real people can’t be identified.' },
    ],
    homework: {
      deed: 'Hand over my project, write its case study, and record my two-minute story',
      how: '1. Send your person the finished files, or a link, with a three-line note: what it does, how to use it, and what you would do next.\n2. Write a one-page case study: problem (with a quote), what you did, what testing found, the result against your measure, and next steps. Add your sketch and before-and-after screenshots. Call testers Tester 1, 2, 3.\n3. If you want it online and your person agrees, publish it with GitHub Pages. Check first that no real names, emails or phone numbers are in it.\n4. Write your résumé line: a verb, the project, how you worked, one honest number.\n5. Say your STAR story aloud and record it on your phone. Aim for two minutes.',
      link: 'https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site',
    },
  },
];

export const EXAM = [
  { ask: 'In a user interview you ask, “Would you use an app that reminds you to pay rent?” Why is that a weak question?', replies: ['It is too short to get a good answer', 'It asks about money, which is private', 'It should be sent by email instead', 'People guess kindly about the future; ask what they did last time'], right: 3, why: 'Questions about the future get polite guesses. Stories about the last time it happened show what people really do.' },
  { ask: 'Which of these is written as a job to be done?', replies: ['Build a booking page with a calendar and a dark mode by June', 'When my week fills up, I want to see open slots, so I can book without phoning', 'Most of our users say they like apps that are simple and quick', 'Users must sign in with an email and a password to book'], right: 1, why: 'A job to be done names the situation, the goal and the outcome: When [situation], I want to [goal], so I can [outcome].' },
  { ask: '“As a renter, I want the site to be good.” Which INVEST letter does it fail most clearly?', replies: ['Testable: nobody could check when it is done', 'Independent: it leans on other stories', 'Negotiable: it is too fixed to discuss', 'Small: it has too few words in it'], right: 0, why: '“Good” has no check anyone could run, so no one could ever say the story is done.' },
  { ask: 'A team splits “search listings” into: build the database table, then the API, then the page. What is wrong?', replies: ['Nothing; that is the usual way to slice', 'The page should simply come first', 'No piece gives a user anything until all three are done', 'It needs a fourth layer just for styling'], right: 2, why: 'That is splitting by layer. Thin vertical slices through every layer let a person use something after the first one.' },
  { ask: 'Which belongs in one story’s acceptance criteria, rather than the team’s definition of done?', replies: ['Given a unit with no photos, Then a placeholder image shows', 'Every change is reviewed by a teammate', 'All tests pass in CI', 'Every page is checked on a phone'], right: 0, why: 'Acceptance criteria are about this one story’s behavior. Reviews, CI and phone checks apply to every story.' },
  { ask: 'Which of these is a well-formed Given / When / Then?', replies: ['Given the site is fast, When it loads, Then users are happy', 'Given a renter, When things happen, Then it all works', 'Given I am signed in, When I save a listing, Then it appears under My saved', 'Given the code, When it is tested, Then it passes'], right: 2, why: 'It sets a scene, names one action, and ends with a result anyone can see and check.' },
  { ask: 'A user flow takes nine screens just to send one message to a landlord. What does the class suggest?', replies: ['Add a progress bar and keep all nine', 'Look for screens to cut, since every step loses people', 'Make each screen more colorful', 'Move the whole thing to a phone app'], right: 1, why: 'Fewer steps lose fewer people. Question every screen between where a person starts and where the job is done.' },
  { ask: 'A clickable “Book” is built as a <div> with an onclick. What should it be, and why?', replies: ['A <span>, which is lighter to load', 'An <img> that shows a picture of a button', 'A <p> with bold text, so it stands out', 'A <button>, which works with the keyboard and screen readers'], right: 3, why: 'Semantic HTML: a real button can be reached with Tab, pressed with Enter and is announced as a button.' },
  { ask: 'You have time to test with only a few people this week. What does the class suggest?', replies: ['Wait until you can test with fifty', 'Skip testing and ask a friend’s opinion', 'About five people, then fix the worst and test new people', 'Test one person ten times in a row'], right: 2, why: 'About five people find most of the big problems. Fix those, then test fresh people to see the fixes work.' },
  { ask: 'Light gray text on a white page measures 2.8 to 1. What does that mean?', replies: ['It is under the 4.5 to 1 aim for text, so darken it', 'It passes, since anything above 1 to 1 is readable', 'It is fine on phones, whose screens are bright', 'Contrast only matters for pictures'], right: 0, why: 'Text should stand out at least 4.5 to 1 from its background. 2.8 to 1 is too faint for many people.' },
  { ask: 'In affinity mapping, when do you name the groups?', replies: ['Before writing any of the stickies', 'Last, once the notes are grouped by how alike they are', 'Out loud, while the interview is going on', 'Never; the groups stay unnamed'], right: 1, why: 'One fact per sticky, group them, then name the groups last, so the names come from the notes, not your guesses.' },
  { ask: '“Search by price, beds, pets and area” is too big for one sprint. Which split follows a splitting pattern?', replies: ['Build the database first, then the search page', 'One story for designers, another for developers', 'One story for the search button’s color', 'Search by price first, then add one filter per story'], right: 3, why: 'Each filter is a thin vertical slice a renter can use. Splitting by layer or by role gives users nothing.' },
  { ask: 'An acceptance criterion says, “The page loads quickly.” What should you do with it?', replies: ['Leave it, since everyone knows what quickly means', 'Check it on your own fast laptop', 'Rewrite it with a number, like within 2 seconds on a phone', 'Delete it, since speed can’t be checked'], right: 2, why: 'If you can’t write a check for a criterion, rewrite it. A number makes it something anyone can test.' },
  { ask: 'A newsletter sign-up asks for name, email, birthday, phone and address. What should you ask first?', replies: ['What breaks if we don’t ask for each one?', 'Which of these fields could be shown in red?', 'Could we add a sixth field for a nickname?', 'Should the button say Submit or Send?'], right: 0, why: 'Every field costs you people. Keep only the fields something truly needs, and cut the rest.' },
  { ask: 'Which error message helps a person the most?', replies: ['Error 400: the request was not valid', 'Invalid input. Please check the form.', 'Something went wrong. Try again later.', 'Enter the move-in date like 06/14/2026'], right: 3, why: 'A good error says what is wrong and how to fix it, in plain words, next to the field.' },
  { ask: 'Why write non-goals into a one-page brief?', replies: ['To fill the page out', 'So all agree what is not being done, and avoid arguments later', 'To list what you will build next week', 'To keep work hidden from the manager'], right: 1, why: 'Non-goals settle what is out of scope before work starts, so nobody is surprised or upset at the end.' },
  { ask: 'Idea A: reach 400, impact 2, confidence 50%, effort 2. Idea B: reach 100, impact 3, confidence 100%, effort 1. Which scores higher on RICE?', replies: ['B, at 300 against A’s 200', 'A, at 400 against B’s 100', 'They tie, at 200 each', 'A, simply because it reaches more people'], right: 0, why: 'RICE = reach × impact × confidence ÷ effort. A: 400 × 2 × 0.5 ÷ 2 = 200. B: 100 × 3 × 1 ÷ 1 = 300.' },
  { ask: 'A design handoff shows only the screen full of bookings. Which state is most often forgotten, and worth asking for?', replies: ['The logo at a bigger size', 'A second screen full of bookings', 'The empty state, when there are no bookings yet', 'The same screen in a darker blue'], right: 2, why: 'A mockup shows one moment. Ask for the empty, loading, error and success states too; empty is the one new users see first.' },
  { ask: 'Of 1,000 visitors, 600 reach the details step, 150 reach payment and 120 book. Which step loses the largest share?', replies: ['Visit to details', 'Details to payment', 'Payment to booking', 'They all lose the same share'], right: 1, why: 'Details to payment keeps 150 of 600, a quarter. Visit to details keeps 60%, and payment to booking 80%.' },
  { ask: 'A small salon’s site gets about 40 visitors a month. The manager wants an A/B test of two buttons. What is wiser?', replies: ['Run it for one day and pick the winner', 'Pick the version the manager likes', 'Show both buttons on every page', 'Watch a few people try each version instead'], right: 3, why: 'An A/B test needs enough people to mean anything. A small site learns more from watching a few people use it.' },
];
