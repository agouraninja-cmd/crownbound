// SE 301 — Teamwork & Agile. Professor Bram Okafor, the Tower Room (upstairs).
// How software teams work together, as they do today: feature branches and
// small pull requests with real descriptions; code review, CI checks and
// merge conflicts on an open PR; agile, Scrum (backlog, sprint, standup,
// review, retro) and Kanban (WIP limits); story points, planning poker,
// splitting and velocity; blameless retros and clear written messages.
// Needs CS 104 (the terminal, git, branches, GitHub and what a pull request
// is): none of that is taught again here — this class is what a team does
// with it. The homework is done in his own repos and his own week.
// The shape of a lesson is written at the top of ./index.js.

const lines = (...rows) => rows.join('\n');
const para = (...rows) => rows.join('\n\n');

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const SE301 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'se301-1',
    title: 'Branches and Pull Requests',
    minutes: 14,
    goals: [
      'Work on a feature branch, so main always works',
      'Keep a pull request small: one change a reviewer can read in minutes',
      'Write a pull request description that says what, why and how to test it',
    ],
    steps: [
      {
        say: 'Welcome to the Tower Room. This term: how software teams work together. Here’s the secret — code is the easy part. People are the hard part.',
        board: {
          title: 'SE 301 · Teamwork & Agile — 1: Branches and Pull Requests',
          lines: [
            'main always works: nobody commits to it directly',
            'One change, one branch, one pull request',
            'Small pull requests get read — and merged — fast',
            'A good description: what, why, how to test',
          ],
        },
      },
      { say: 'In CS 104 you learned branches, merging and what a pull request is. Today: how a team uses them every single day. And, of course, why.' },
      { say: 'Picture five people committing straight to main. At five o’clock someone pushes a half-finished change. Everyone pulls it. Nobody’s app runs.' },
      { say: 'Why did that happen? Because protecting main was nobody’s job. So teams make one rule: main always works. Every change arrives by pull request.' },
      {
        say: 'Here’s the daily loop. You’ll run it so often it becomes muscle memory.',
        board: {
          title: 'The Feature-Branch Flow',
          code: `git switch main
git pull
git switch -c add-pet-filter
# edit, test, commit — small steps
git push -u origin add-pet-filter
# open a pull request on GitHub
# review + checks pass → merge
# delete the branch; back to main`,
        },
      },
      { say: 'Pull main first, every time. Starting from an old copy of main is how you end up with a pile of conflicts later.' },
      { say: 'Name the branch for the change: add-pet-filter, fix-login-typo. Many teams put the issue number in front, too: 142-add-pet-filter.' },
      { say: 'Many teams also protect main on GitHub: a setting that refuses any change without a pull request and an approval. The rule becomes a wall.' },
      {
        check: {
          ask: 'You’re starting a new feature. What do you run first?',
          replies: [
            'git switch -c new-feature, right away',
            'git switch main, git pull, then git switch -c new-feature',
            'git push --force',
            'git commit -m "start"',
          ],
          right: 1,
          why: 'Start from the newest main, so your branch begins where the team is now. Branch from a stale main and you’ll spend tomorrow untangling conflicts.',
        },
      },
      {
        say: 'Now the habit that separates good teams from slow ones: small pull requests.',
        board: {
          title: 'Small Pull Requests',
          lines: [
            'Small enough to review in 10–15 minutes',
            'A rough guide: a few hundred changed lines at most',
            'One idea per PR — not “filter + new logo + typos”',
            'Big feature? Several small PRs, each safe to merge',
          ],
        },
      },
      { say: 'Why small? An old joke. Show a reviewer ten lines and they find ten problems. Show them five hundred and they say “looks good to me.”' },
      { say: 'Big PRs don’t get reviewed. They get skimmed. Small ones get read carefully, merged sooner — and when something breaks, it’s easy to find.' },
      { say: 'A big feature can still ship in small pieces. The unfinished parts hide behind a switch, called a feature flag, until the whole thing is ready.' },
      {
        check: {
          ask: 'Your PR changes 1,200 lines: a new filter, a redesigned header and three bug fixes. Best move?',
          replies: [
            'Open it anyway — reviewers are paid to read',
            'Split it into three PRs: the filter, the header, the fixes',
            'Squash it into one commit so it looks smaller',
            'Skip the review this time',
          ],
          right: 1,
          why: 'Three focused PRs get three real reviews, and each can merge — or be undone — on its own. Squashing hides the size; it doesn’t shrink it.',
        },
      },
      {
        note: {
          prompt: 'Write the feature-branch flow as your own checklist, from git pull to deleting the branch. Then one line: why must main always work?',
          example: '1. git switch main 2. git pull 3. git switch -c my-change 4. small commits 5. push 6. open a PR 7. review + checks 8. merge, delete the branch. Main must work so everyone can pull it safely.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last piece: the description. It’s a note to a busy teammate, and three headings do most of the work.',
        board: {
          title: 'A Good PR Description',
          code: `Add "Pets allowed" filter to search

## What
A checkbox on /search that shows only
pet-friendly listings.

## Why
Renters with pets asked for it. Closes #142

## How to test
1. Open /search and tick "Pets allowed"
2. Only pet-friendly listings appear`,
        },
      },
      { say: 'The title says what changed, like a good commit message: “Add pets allowed filter to search.” Not “updates”. Not “fix stuff”.' },
      { say: 'What: the change, in a sentence or two. Why: the reason, with the issue. How to test: steps a teammate can follow without asking you.' },
      { say: 'Changed something people can see? Add a screenshot. And “Closes #142” tells GitHub to close that issue when the PR merges.' },
      {
        code: {
          title: 'Write the Pull Request',
          kind: 'write',
          prompt: para(
            'You built a filter that shows only listings with parking. Write the pull request: a clear title line, then three sections — What, Why and How to test.',
            'Give at least two numbered steps under How to test.',
          ),
          starter: lines('updates', '', 'changed some stuff for the parking thing, pls review'),
          tests: [
            { name: 'a What section', uses: '^\\s*(#+\\s*)?What\\b', flags: 'im' },
            { name: 'a Why section', uses: '^\\s*(#+\\s*)?Why\\b', flags: 'im' },
            { name: 'a How to test section', uses: '^\\s*(#+\\s*)?How to test\\b', flags: 'im' },
            { name: 'at least two numbered testing steps', count: '^\\s*\\d+[.)]\\s+\\S', min: 2, flags: 'm' },
            { name: 'the title is not vague (not “updates” or “fix”)', lacks: '^\\s*(title:\\s*)?(updates?|fix(es)?|changes|wip|stuff|misc)\\s*$', flags: 'im' },
            { name: 'no “stuff”, “thing” or “pls”', lacks: '\\b(stuff|thing|things|pls|plz|misc)\\b', flags: 'i' },
            { name: 'between 30 and 160 words', words: [30, 160] },
          ],
          hints: [
            'First line: the title, saying what changed — “Add Parking filter to listing search”. Then a blank line.',
            'Three headings, each on its own line: ## What, ## Why, ## How to test. One or two sentences under the first two.',
            'Under How to test, numbered steps a teammate can follow: 1. Open /search and tick "Parking". 2. Check that…',
          ],
          solution: lines(
            'Add "Parking" filter to listing search',
            '',
            '## What',
            'A "Parking" checkbox on the search page. When it is ticked, only listings with a parking space are shown.',
            '',
            '## Why',
            'Renters ask agents about parking on almost every call. Three asked for this filter last month. Closes #57.',
            '',
            '## How to test',
            '1. Open /search and tick "Parking".',
            '2. Check that only listings marked with parking appear.',
            '3. Untick it and check that every listing comes back.',
          ),
          review: 'A strong PR description has a specific title that says what changed, a short What, a Why that gives the reason (ideally linking an issue), and numbered How to test steps a teammate could follow without asking. No vague words; nothing the reviewer has to guess.',
          after: 'Three minutes to write, and it saves your reviewer twenty. Watch: they’ll start reviewing your PRs first.',
        },
      },
      {
        explain: {
          ask: 'Why do teams prefer many small pull requests over one big one? Give at least two reasons.',
          look: ['review', 'read', 'bug', 'merge', 'conflict'],
          model: 'Small PRs get read carefully, so reviewers actually catch problems instead of skimming. They merge sooner, so there are fewer conflicts with everyone else’s work. And if one breaks something, it’s easy to find and undo.',
        },
      },
      { say: 'Next time, the other chair: reviewing someone’s code, the robot checks on every pull request, and merge conflicts without panic.' },
    ],
    recap: [
      'main always works. Every change comes in through a pull request.',
      'The daily loop: pull main, branch, small commits, push, open a PR, review, merge, delete the branch.',
      'Keep pull requests small: one idea, readable in about fifteen minutes.',
      'A good description has a clear title, then What, Why and How to test.',
    ],
    words: [
      { term: 'feature branch', means: 'A branch for one change, merged into main by a pull request when it’s ready.' },
      { term: 'pull request (PR)', means: 'A request to merge a branch into main, with a description, a diff and a review.' },
      { term: 'protected branch', means: 'A branch GitHub guards: no change goes in without a pull request, an approval or passing checks.' },
      { term: 'feature flag', means: 'A switch in the code that keeps an unfinished feature hidden until it’s ready.' },
      { term: 'diff', means: 'The lines a change adds and removes, shown in green and red.' },
    ],
    homework: {
      deed: 'Open a small pull request on my repo, with What, Why and How to test',
      how: '1. Open any repo of yours in VS Code (the one from CS 104 is perfect).\n2. git switch main, then git pull, then git switch -c with a clear branch name.\n3. Make one small, useful change: fix a line in the README, add a line of output, tidy one function. Commit it.\n4. git push -u origin your-branch-name. GitHub prints a link to open a pull request: open it.\n5. Write the PR: a clear title, then What, Why and How to test.\n6. Read your own diff on the Files changed tab. Then merge it, and delete the branch.',
      link: 'https://docs.github.com/en/pull-requests',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'se301-2',
    title: 'Review, Checks and Merging',
    minutes: 15,
    goals: [
      'Review a pull request — comment, approve or request changes — kindly and usefully',
      'Explain what CI checks do on a pull request, and why red means stop',
      'Resolve a merge conflict by bringing main into your branch',
    ],
    steps: [
      {
        say: 'Last time you opened a pull request. Now somebody has to read it. Today you sit in the reviewer’s chair — then fix what they found.',
        board: {
          title: '2: Review, Checks and Merging',
          lines: [
            'Review: a second pair of eyes before main',
            'Comment · Approve · Request changes',
            'CI: the tests run on every push, by themselves',
            'Conflict? Bring main into your branch and fix it',
          ],
        },
      },
      { say: 'Why review at all? To catch bugs, yes. But mostly so two people understand every change. If you’re out sick, the code isn’t a mystery.' },
      {
        say: 'On GitHub you comment right on the lines of the diff. Then you submit your review as one of three things.',
        board: {
          title: 'Three Ways to Answer',
          lines: [
            'Comment: a question or a thought, no verdict yet',
            'Approve: good to merge',
            'Request changes: must be fixed before merging',
            'Small, optional points start with “nit:”',
          ],
        },
      },
      {
        say: 'How you say it matters as much as what you say. Five rules.',
        board: {
          title: 'Kind and Useful',
          lines: [
            'Talk about the code, never the coder',
            'Ask, don’t order: “What happens if the list is empty?”',
            'Say why: “This runs once per unit — slow at 500 units”',
            'Mark small things as optional: “nit: rename x to rent”',
            'Say what’s good, too',
          ],
        },
      },
      { say: 'Notice the questions. “Why would you do this?” sounds like an attack. “What happens if…?” invites them to find it themselves.' },
      { say: 'And when you’re the author: you are not your code. A comment on a line isn’t a comment on you. Say thanks, fix it or explain, move on.' },
      {
        check: {
          ask: 'Which review comment is most useful?',
          replies: [
            'This is wrong.',
            'Why would anyone write it like this?',
            'What if rents is empty? reduce with no start value throws — add 0?',
            'LGTM',
          ],
          right: 2,
          why: 'It names the exact case, explains why it breaks and suggests a fix, as a question. “Wrong” gives nothing to act on, the second stings, and LGTM on a real bug helps nobody.',
        },
      },
      {
        code: {
          title: 'Rewrite the Harsh Review',
          kind: 'write',
          prompt: para(
            'A teammate’s code loops over every unit, inside another loop over every unit — slow for a big building. Here is the review comment someone left. Rewrite it to be kind and useful.',
            'Ask a question, say why it matters, and suggest a fix. Talk about the code, not the person.',
          ),
          starter: 'This is wrong. Why would you loop like this? Obviously it will be way too slow. Fix it.',
          tests: [
            { name: 'asks a question', uses: '\\?' },
            { name: 'says why it matters (because, so, which means…)', uses: '\\b(because|since|so|which means|that means)\\b', flags: 'i' },
            { name: 'suggests a fix (could, what if, maybe, try…)', uses: '\\b(could|what if|maybe|how about|consider|try|might|suggest)\\b', flags: 'i' },
            { name: 'no harsh words (wrong, obviously, why would you…)', lacks: '\\b(wrong|obviously|why would you|bad|terrible|stupid|lazy|sloppy)\\b', flags: 'i' },
            { name: 'about the code, not the person (no “you always” or “you never”)', lacks: '\\byou (always|never)\\b', flags: 'i' },
            { name: 'between 20 and 90 words', words: [20, 90] },
          ],
          hints: [
            'Start with a question about the code: “What happens when a building has 500 units?”',
            'Say why it matters, with a number if you can: “…so it does about 250,000 steps.”',
            'Suggest, don’t order: “Could we build a Map of rents first?” And say one thing that’s good.',
          ],
          solution: 'What happens when a building has 500 units? This loop runs inside another loop over the units, so it does about 250,000 steps. Could we build a Map of rents first and look each unit up in it? Nice clear names here, by the way.',
          review: 'A good review comment is about the code, not the person: it asks a question or points to a specific case, explains why it matters (ideally with a concrete number), suggests a fix as a question or an option, and keeps a warm tone, with no harsh or absolute words.',
          after: 'Same problem found, same fix suggested. But this one gets a “good catch, thanks!” instead of a sulk.',
        },
      },
      {
        say: 'Now meet your robot teammate: CI, continuous integration.',
        board: {
          title: 'CI: Checks on Every PR',
          lines: [
            'Every push to a PR: a clean machine runs the tests',
            'Green check: all passed. Red X: something broke',
            'Red means stop: fix it before anyone merges',
            'On GitHub, usually set up with GitHub Actions',
            'main can require green checks before any merge',
          ],
        },
      },
      { say: 'Every time you push to a pull request, a fresh server checks out your branch, installs it and runs every test. A few minutes later: green or red.' },
      { say: 'Why, if you ran the tests yourself? Because “works on my machine” is the most famous excuse in software. CI tries it on a clean one.' },
      { say: 'So the work splits nicely. People review the idea and the design. The robot checks that nothing that used to work is now broken.' },
      {
        check: {
          ask: 'Your PR has two approvals, but CI shows a red X. What now?',
          replies: [
            'Merge it — two people approved',
            'Open the failed check, read its log, fix it and push again',
            'Re-run it until it happens to go green',
            'Turn CI off for this repo',
          ],
          right: 1,
          why: 'Red means a test failed on a clean machine. The log usually names the test and the line. And a test that fails only sometimes — a “flaky” test — is a bug too, worth fixing.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the moment that scares people. GitHub says: “This branch has conflicts that must be resolved.”',
        board: {
          title: 'When main Moved On',
          lines: [
            'Someone merged a change to the same lines first',
            'git switch add-late-fee',
            'git pull origin main   (brings main into your branch)',
            'Fix each marked spot, then git add, commit and push',
            'The PR updates itself, and the checks run again',
          ],
        },
      },
      { say: 'You met conflict markers in CS 104. On a team, this is where they usually show up: your PR is open, and someone else merged first.' },
      {
        say: 'Here’s one. Top half: your branch. Bottom half: what main has now.',
        board: {
          title: 'Reading the Markers',
          lines: ['HEAD: your branch · after =======: main', 'Unsure which is right? Ask the person who wrote it'],
          code: `const RENT = 1850;
<<<<<<< HEAD
const LATE_FEE = 50;
=======
const LATE_FEE = 75;
>>>>>>> origin/main`,
        },
      },
      { say: 'Sometimes you keep one side. Sometimes you need both. Never just delete theirs to make the error go away — that’s how bugs sneak in.' },
      { say: 'Not sure which is right? Ask. A two-minute message beats a wrong late fee on two hundred tenants. Then remove the markers, add, commit, push.' },
      {
        code: {
          title: 'Resolve the Conflict',
          kind: 'js',
          prompt: 'Git left one conflict in each of these files. Write `resolve(text, pick)`: it returns the file with the conflict block replaced by the side you pick.\n\n- `ours`: the lines between `<<<<<<<` and `=======`\n- `theirs`: the lines between `=======` and `>>>>>>>`\n- `both`: ours, then theirs\n\nEverything before and after the block stays as it was. No conflict in the text? Return it unchanged.',
          starter: `// two files git left with a conflict in each
const feeFile = [
  'const RENT = 1850;',
  '<<<<<<< HEAD',
  'const LATE_FEE = 50;',
  '=======',
  'const LATE_FEE = 75;',
  '>>>>>>> origin/main',
  'console.log(LATE_FEE);',
].join('\\n');

const extrasFile = [
  'const extras = {',
  '<<<<<<< HEAD',
  '  pets: 25,',
  '=======',
  '  parking: 40,',
  '>>>>>>> origin/main',
  '};',
].join('\\n');

function resolve(text, pick) {
  const lines = text.split('\\n');
  const start = lines.findIndex((l) => l.startsWith('<<<<<<<'));
  // 1. no conflict (start is -1)? return text as it is
  // 2. find the ======= line and the >>>>>>> line
  // 3. ours: the lines between start and =======
  //    theirs: the lines between ======= and >>>>>>>
  // 4. keep ours, theirs, or both (ours first)
  // 5. join: the lines before + kept + the lines after
  return text;
}

console.log(resolve(extrasFile, 'both'));
`,
          tests: [
            { name: 'ours keeps your side', run: "resolve(feeFile, 'ours')", expect: 'const RENT = 1850;\nconst LATE_FEE = 50;\nconsole.log(LATE_FEE);' },
            { name: 'theirs keeps main’s side', run: "resolve(feeFile, 'theirs')", expect: 'const RENT = 1850;\nconst LATE_FEE = 75;\nconsole.log(LATE_FEE);' },
            { name: 'both keeps your lines, then main’s', run: "resolve(extrasFile, 'both')", expect: 'const extras = {\n  pets: 25,\n  parking: 40,\n};' },
            { name: 'no markers are left behind', run: "/<<<<<<<|=======|>>>>>>>/.test(resolve(feeFile, 'both'))", expect: false },
            { name: 'no conflict: the text comes back unchanged', run: "resolve('const A = 1;', 'ours')", expect: 'const A = 1;' },
          ],
          hints: [
            'If `start === -1`, return `text`. Then `const mid = lines.indexOf(\'=======\');` and `const end = lines.findIndex((l) => l.startsWith(\'>>>>>>>\'));`',
            '`const ours = lines.slice(start + 1, mid);` and `const theirs = lines.slice(mid + 1, end);` — slice stops just before its second index.',
            '`const kept = pick === \'ours\' ? ours : pick === \'theirs\' ? theirs : [...ours, ...theirs];` then `return [...lines.slice(0, start), ...kept, ...lines.slice(end + 1)].join(\'\\n\');`',
          ],
          solution: `// two files git left with a conflict in each
const feeFile = [
  'const RENT = 1850;',
  '<<<<<<< HEAD',
  'const LATE_FEE = 50;',
  '=======',
  'const LATE_FEE = 75;',
  '>>>>>>> origin/main',
  'console.log(LATE_FEE);',
].join('\\n');

const extrasFile = [
  'const extras = {',
  '<<<<<<< HEAD',
  '  pets: 25,',
  '=======',
  '  parking: 40,',
  '>>>>>>> origin/main',
  '};',
].join('\\n');

function resolve(text, pick) {
  const lines = text.split('\\n');
  const start = lines.findIndex((l) => l.startsWith('<<<<<<<'));
  if (start === -1) return text;
  const mid = lines.indexOf('=======');
  const end = lines.findIndex((l) => l.startsWith('>>>>>>>'));
  const ours = lines.slice(start + 1, mid);
  const theirs = lines.slice(mid + 1, end);
  let kept;
  if (pick === 'ours') kept = ours;
  else if (pick === 'theirs') kept = theirs;
  else kept = [...ours, ...theirs];
  return [...lines.slice(0, start), ...kept, ...lines.slice(end + 1)].join('\\n');
}

console.log(resolve(extrasFile, 'both'));
`,
          after: 'That’s all a conflict is: two versions and a choice. The hard part is knowing which choice is right — and that’s a question for a person.',
        },
      },
      {
        explain: {
          ask: 'Explain what CI does on a pull request, and why a team waits for a green check before merging.',
          look: ['tests', 'push', 'clean', 'broken', 'main'],
          model: 'CI runs the tests automatically, on a clean machine, every time someone pushes to a pull request. Green means nothing that used to work is broken; red means something is. Waiting for green keeps main working for everyone, and catches the “works on my machine” bugs.',
        },
      },
      { say: 'Next time: how teams plan the work itself. Agile, Scrum, Kanban — and one rule that will change how you finish things.' },
    ],
    recap: [
      'A review answers comment, approve or request changes. Mark optional points “nit:”.',
      'Kind and useful: talk about the code, ask questions, say why, suggest a fix, say what’s good.',
      'CI runs the tests on a clean machine on every push. Red means stop and read the log.',
      'A conflict on your PR: bring main into your branch, choose what to keep, remove the markers, push.',
    ],
    words: [
      { term: 'code review', means: 'A teammate reading your change before it merges, to catch problems and share understanding.' },
      { term: 'request changes', means: 'A review that says the PR must be fixed before it can merge.' },
      { term: 'nit', means: 'A small, optional suggestion in a review, like a better name.' },
      { term: 'CI (continuous integration)', means: 'Running the tests automatically on a clean machine every time code is pushed.' },
      { term: 'GitHub Actions', means: 'GitHub’s built-in way to run CI checks, and other jobs, on every push.' },
      { term: 'flaky test', means: 'A test that sometimes passes and sometimes fails with no change: a bug of its own.' },
    ],
    homework: {
      deed: 'Review a pull request, then make and fix a merge conflict on purpose',
      how: '1. Open the pull request you made last time (or a friend’s). Read the diff on the Files changed tab.\n2. Leave three comments: one question, one “nit:”, and one thing that’s good.\n3. Now a practice conflict in your own repo. On main, change one line of the README and commit it.\n4. Make a branch from just before that change: git switch -c practice HEAD~1. Change the same line differently, and commit.\n5. Run git merge main. Git reports a conflict. Open the file, choose what to keep, delete the markers, then git add . and git commit.\n6. Open the Actions tab of any popular project on GitHub to see real checks running.',
      link: 'https://docs.github.com/en/actions',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'se301-3',
    title: 'Agile, Scrum and Kanban',
    minutes: 15,
    goals: [
      'Explain what agile means: small steps, real feedback, change welcome',
      'Take part in Scrum: the backlog, the sprint, and a clear daily standup',
      'Run a Kanban board with a work-in-progress limit',
    ],
    steps: [
      {
        say: 'Today: how teams decide what to build next, and when. You’ve heard the words — agile, sprint, standup. Let’s make them mean something.',
        board: {
          title: '3: Agile, Scrum and Kanban',
          lines: [
            'Agile: build a little, show it, learn, adjust',
            'Scrum: sprints, a backlog, and four set meetings',
            'Kanban: a board, a flow, and limits on work in progress',
            'Both: small batches and real feedback, often',
          ],
        },
      },
      { say: 'The old way, often called waterfall: plan everything for months, build for a year, show the customer at the end. Why does that so often fail?' },
      { say: 'Because the customer’s needs changed. The plan was wrong from day one. And nobody found out until it was too late, and too costly, to fix.' },
      { say: 'Agile flips it. Build a small working piece, show it to real people, learn, adjust. Every week or two, not once a year.' },
      { say: 'It began as a short manifesto by a group of developers. Two lines: working software over piles of documents; responding to change over a plan.' },
      { say: 'Agile is a set of values, not a tool. The two most common ways to practice it are Scrum and Kanban. Scrum first.' },
      {
        say: 'Scrum gives a team a rhythm: a fixed length of time, a few roles, and a few meetings that each have one job.',
        board: {
          title: 'Scrum in One Board',
          lines: [
            'Product backlog: everything wanted, most valuable first',
            'Sprint: a fixed 1–4 weeks (two is common)',
            'Product owner: decides what matters most',
            'Scrum master: clears the way · developers: build it',
            'Events: planning · daily scrum · review · retro',
          ],
        },
      },
      { say: 'The product backlog is the ordered list of everything wanted. The product owner keeps it sorted, the most valuable at the top.' },
      { say: 'In sprint planning, the team pulls from the top what it can truly finish, and sets one sprint goal. Then that goal is protected.' },
      { say: 'New ideas mid-sprint go on the backlog, not into the sprint. Why? Because a team that drops everything for every request never finishes anything.' },
      {
        check: {
          ask: 'Mid-sprint, a big client wants a new feature “by Friday.” In Scrum, what usually happens?',
          replies: [
            'The team drops the sprint and builds it',
            'It goes on the backlog; the product owner can rank it first for next sprint',
            'Everyone works the weekend',
            'The team quietly adds it without telling anyone',
          ],
          right: 1,
          why: 'The sprint goal stays protected, and the product owner decides where the request ranks. If it truly can’t wait, the owner and the team decide together what comes out to make room.',
        },
      },
      {
        say: 'Every day there’s the daily scrum, or standup. Fifteen minutes, same time, same place.',
        board: {
          title: 'The Daily Standup',
          lines: [
            '15 minutes, same time; standing keeps it short',
            'Yesterday: what I finished',
            'Today: what I will do',
            'Blockers: anything in my way',
            'Big problem? “Let’s talk after” — with just who it concerns',
          ],
        },
      },
      { say: 'It’s not a status report for the boss. It’s the team making a plan for the next day, together. Many teams use those three questions.' },
      { say: 'Keep yours to about thirty seconds. Specific and short: “Finished the pet filter, PR is up. Today, parking. Blocked on the test login.”' },
      {
        code: {
          title: 'Your Standup Update',
          kind: 'write',
          prompt: para(
            'Here’s a standup update that rambles. Rewrite it as three short lines: Yesterday, Today and Blockers. Be specific — name the work, and the pull request if there is one.',
            'No blockers? Write “Blockers: none.”',
          ),
          starter: 'So yesterday I was kind of working on a bunch of stuff, mostly the search thing, and I think it’s going okay, there were some issues but I’m figuring them out, and today I’ll keep going on that and maybe look at the other thing if there’s time.',
          tests: [
            { name: 'a Yesterday line', uses: '^\\s*Yesterday\\b', flags: 'im' },
            { name: 'a Today line', uses: '^\\s*Today\\b', flags: 'im' },
            { name: 'a Blockers line', uses: '^\\s*Block(ers?|ed)\\b', flags: 'im' },
            { name: 'specific: no “stuff”, “thing” or “kind of”', lacks: '\\b(stuff|things?|kind of|sort of|a bunch)\\b', flags: 'i' },
            { name: 'short: 15 to 70 words', words: [15, 70] },
          ],
          hints: [
            'Three lines, each starting with its label: Yesterday:, Today:, Blockers:',
            'Name the actual work: “the pet filter”, “PR #58” — not “the search thing”.',
            'A blocker is something only someone else can clear: “I need the test login from Dana.” None? “Blockers: none.”',
          ],
          solution: lines(
            'Yesterday: I finished the pet filter and opened its pull request, #58.',
            'Today: I’ll fix the review comments on #58, then start the parking filter.',
            'Blockers: I need the test site login from Dana to check it on a phone.',
          ),
          review: 'A good standup update is three short, specific lines — what was finished yesterday, what will be done today, and anything blocking progress (or “none”) — naming the actual work and pull requests, with no rambling or vague words. It should take under thirty seconds to say.',
          after: 'Thirty seconds to say, and everyone knows exactly where you are — and that Dana owes you a login.',
        },
      },
      { say: 'At the sprint’s end, two more meetings. The review: show working software to the people who asked for it. And the retro — that’s lesson five.' },
      { pause: PAUSE },
      {
        say: 'Now Kanban. It comes from car factories, and it’s simpler: a board, cards and columns.',
        board: {
          title: 'Kanban',
          lines: ['Cards move left to right as the work flows', 'WIP limit: at most 2 cards in Doing at once'],
          code: `TO DO          DOING (max 2)  DONE
Parking        Pet filter     Search page
Map view       Login fix      Listing page
Photo upload`,
        },
      },
      { say: 'No sprints needed. Work flows across the board. When you finish a card, you pull the next one from To Do.' },
      { say: 'Its one big rule is the WIP limit: work in progress. Doing can hold two cards. Want to start a third? Finish one first.' },
      { say: 'Why? Starting feels great. Finishing is what pays. Ten half-done things are worth nothing to a customer. Two done things ship.' },
      { say: 'If your brain loves starting new things, a WIP limit is the kindest rule you’ll ever set yourself. I mean that.' },
      {
        check: {
          ask: 'Doing has a WIP limit of 2 and holds 2 cards. You’re blocked on one. What does Kanban say to do?',
          replies: [
            'Start a third card anyway',
            'Help clear the blocker, or help a teammate finish their card',
            'Move the blocked card back to To Do so it doesn’t count',
            'Raise the limit to 10',
          ],
          right: 1,
          why: 'The limit is doing its job: it shows you something is stuck. Swarming on the blocker gets work to Done. Hiding the card or raising the limit just hides the problem.',
        },
      },
      { say: 'Your slate: a Kanban board that enforces its own WIP limit. It won’t let you start a third thing either.' },
      {
        code: {
          title: 'A Board with a WIP Limit',
          kind: 'js',
          prompt: 'Write `move(board, card, to)`. It moves `card` from whatever column holds it onto the end of column `to`, and returns `true`.\n\nIt refuses — returns `false` and changes nothing — when:\n\n- no column holds the card, or\n- `to` has a limit in `board.limits` and is already full.\n\nThe morning at the bottom runs your function. Leave it as it is.',
          starter: `const board = {
  todo: ['Parking filter', 'Map view', 'Photo upload'],
  doing: ['Pet filter'],
  done: ['Search page'],
  limits: { doing: 2 },
};

function move(board, card, to) {
  // 1. which column holds the card? none? return false
  // 2. does \`to\` have a limit, and is it full?
  //    then return false and change nothing
  // 3. take the card out of its column, add it to \`to\`
  return true;
}

// A morning's work (leave this as it is)
const results = [
  move(board, 'Parking filter', 'doing'),
  move(board, 'Map view', 'doing'),
  move(board, 'Pet filter', 'done'),
  move(board, 'Map view', 'doing'),
  move(board, 'Nope', 'done'),
];

console.log(results, board);
`,
          tests: [
            { name: 'the morning’s moves: the second and the last refused', run: 'results', expect: [true, false, true, true, false] },
            { name: 'Doing holds two, in the order they came', run: 'board.doing', expect: ['Parking filter', 'Map view'] },
            { name: 'To Do has what is left', run: 'board.todo', expect: ['Photo upload'] },
            { name: 'Done grew', run: 'board.done', expect: ['Search page', 'Pet filter'] },
            {
              name: 'a full column changes nothing',
              run: "(() => { const b = { todo: ['A'], doing: ['B'], done: [], limits: { doing: 1 } }; return [move(b, 'A', 'doing'), b.todo, b.doing]; })()",
              expect: [false, ['A'], ['B']],
            },
          ],
          hints: [
            'Find the card’s column: `const from = [\'todo\', \'doing\', \'done\'].find((c) => board[c].includes(card));` — no `from`? Return `false`.',
            'The limit: `const limit = board.limits[to];` — if `limit !== undefined && board[to].length >= limit`, return `false`.',
            'Move it: `board[from].splice(board[from].indexOf(card), 1);` then `board[to].push(card);` and return `true`.',
          ],
          solution: `const board = {
  todo: ['Parking filter', 'Map view', 'Photo upload'],
  doing: ['Pet filter'],
  done: ['Search page'],
  limits: { doing: 2 },
};

function move(board, card, to) {
  const from = ['todo', 'doing', 'done'].find((c) => board[c].includes(card));
  if (!from) return false;
  const limit = board.limits[to];
  if (limit !== undefined && board[to].length >= limit) return false;
  board[from].splice(board[from].indexOf(card), 1);
  board[to].push(card);
  return true;
}

// A morning's work (leave this as it is)
const results = [
  move(board, 'Parking filter', 'doing'),
  move(board, 'Map view', 'doing'),
  move(board, 'Pet filter', 'done'),
  move(board, 'Map view', 'doing'),
  move(board, 'Nope', 'done'),
];

console.log(results, board);
`,
          after: 'Your board just said no to a third card. Next time your own brain wants to start something new, let the board say no for you.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between Scrum and Kanban, and when you might choose each.',
          look: ['sprint', 'backlog', 'board', 'WIP', 'flow'],
          model: 'Scrum works in fixed sprints: the team plans a set of backlog items, meets daily, then holds a review and a retro at the end. Kanban has no sprints: work flows across a board, and WIP limits stop people starting too much. Scrum suits a team building a product in steady steps; Kanban suits a steady stream of requests, like support or fixes.',
        },
      },
      { say: 'Next time: how big is a piece of work, really? Estimating, splitting stories, and planning a sprint you can actually finish.' },
    ],
    recap: [
      'Agile: build a small working piece, show it, learn and adjust — every week or two.',
      'Scrum: a backlog kept in order by the product owner, fixed sprints, and planning, daily scrum, review and retro.',
      'A standup is a short plan for the day: yesterday, today, blockers.',
      'Kanban: cards flow across a board, and a WIP limit means finish before you start.',
    ],
    words: [
      { term: 'agile', means: 'Building in small working steps, with real feedback, and changing course as you learn.' },
      { term: 'Scrum', means: 'An agile way of working in fixed sprints, with set roles and four set meetings.' },
      { term: 'product backlog', means: 'The ordered list of everything the product needs, most valuable first.' },
      { term: 'sprint', means: 'A fixed stretch of time, often two weeks, in which a team finishes a set of work.' },
      { term: 'product owner', means: 'The person who decides what matters most and keeps the backlog in order.' },
      { term: 'daily scrum (standup)', means: 'A daily 15-minute meeting: yesterday, today, and anything blocking you.' },
      { term: 'Kanban', means: 'An agile way of working with a board of cards that flow from To Do to Done.' },
      { term: 'WIP limit', means: 'A cap on how many cards can be in progress at once. Finish one before you start another.' },
    ],
    homework: {
      deed: 'Make a Kanban board for my project and keep Doing to 2 cards',
      how: '1. Make a board: GitHub Projects (the Projects tab on any repo), a free board app, or three columns of sticky notes on a wall.\n2. Columns: To Do, Doing, Done. Write a card for every task you have, the most valuable at the top.\n3. Set the rule: at most two cards in Doing. Write “WIP 2” on the column.\n4. Each morning this week, give yourself a 30-second standup: yesterday, today, blockers. Say it out loud, or write it.\n5. At the end of the week, count the cards in Done.',
      link: 'https://scrumguides.org/',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'se301-4',
    title: 'Estimating and Breaking Work Down',
    minutes: 15,
    goals: [
      'Estimate size with story points or t-shirt sizes, not hours',
      'Split a big story into small ones the team can finish',
      'Plan a sprint from the team’s real velocity',
    ],
    steps: [
      {
        say: 'Today, the question every boss and client asks: “How long will it take?” And how to answer it honestly.',
        board: {
          title: '4: Estimating and Breaking Work Down',
          lines: [
            'Estimate size, not hours: points or t-shirt sizes',
            'Too big to estimate? Split it',
            'Velocity: points FINISHED per sprint, on average',
            'Plan the next sprint by what you really finished',
          ],
        },
      },
      { say: 'People are terrible at guessing hours. Why? We picture the happy path. We forget the meetings, the bugs and the one test that won’t pass.' },
      { say: 'But we’re surprisingly good at comparing. Is this bigger than that? About twice as big? So many teams estimate size, not time.' },
      {
        say: 'Story points are a number for size: how much work, how tricky, and how unsure we are.',
        board: {
          title: 'Story Points',
          lines: [
            'Size = effort + complexity + doubt',
            'Common scale: 1, 2, 3, 5, 8, 13',
            'The gaps grow, because big things are harder to guess',
            'Bigger than 13? Too big to estimate — split it',
            'T-shirt sizes (S, M, L, XL) work the same way',
          ],
        },
      },
      { say: 'Points are relative. Pick a small story everyone knows, call it a 2, and size everything against it. About twice as big? Call it a 5.' },
      { say: 'Why those odd numbers? They’re close to the Fibonacci sequence. The growing gaps stop silly arguments about whether something is a 7 or an 8.' },
      {
        say: 'A popular way to estimate together is planning poker.',
        board: {
          title: 'Planning Poker',
          lines: [
            'Everyone picks a card in secret',
            'Reveal at once',
            'Far apart? The highest and lowest explain why',
            'Vote again, then settle on a number',
            'The talk matters more than the number',
          ],
        },
      },
      { say: 'Why secret? So the loudest or most senior person doesn’t pull everyone toward their number. Everyone thinks for themselves first.' },
      { say: 'And when a 2 and a 13 show up together, you’ve struck gold. Someone knows something the others don’t. Find out what.' },
      {
        check: {
          ask: 'In planning poker you show a 2. A teammate shows a 13. What next?',
          replies: [
            'Average them: call it 7',
            'The most senior person decides',
            'You each explain your thinking, then everyone votes again',
            'Pick 13 to be safe',
          ],
          right: 2,
          why: 'A gap that big means you see the work differently. Maybe they know the payment code is a mess; maybe you know a shortcut. Talk, then vote again.',
        },
      },
      {
        say: 'Anything over thirteen points is really a few stories wearing a trench coat. Split it.',
        board: {
          title: 'Splitting Big Stories',
          lines: [
            'By workflow step: search → book → pay',
            'By rule or option: pets first, then parking',
            'By data: one property first, then many',
            'The simple version first, polish in a later story',
            'Unknown? A spike: a short, timeboxed experiment',
          ],
        },
      },
      { say: 'Every slice should still be something a user could use. “Build the database” isn’t a story. “See open units with their rent” is.' },
      { say: 'A spike is for when nobody can estimate because nobody knows how. Two hours trying the map tool — then estimate properly.' },
      {
        check: {
          ask: 'A story is sized at 21 points. The team finishes about 20 a sprint. Best move?',
          replies: [
            'Squeeze it in and work late',
            'Split it into smaller stories that each deliver something',
            'Call it a 13 so it fits',
            'Stop estimating it',
          ],
          right: 1,
          why: 'Something that big is full of unknowns and won’t finish in one sprint. Split it, and the first slices ship this sprint while you learn about the rest.',
        },
      },
      {
        note: {
          prompt: 'Take one big task from your own project or life. Split it into three to five smaller stories, and size each one S, M or L.',
          example: 'Launch my listings site → S: one page with three listings · M: a contact form that emails me · M: put it online · L: a search filter.',
        },
      },
      { pause: PAUSE },
      {
        say: 'So how much fits in a sprint? Look at what the team actually finished before.',
        board: {
          title: 'Velocity and Capacity',
          lines: [
            'Velocity: points FINISHED per sprint',
            'Use the average of the last few sprints',
            'Someone away? Plan less: that’s capacity',
            'Pull from the top of the backlog until it’s full',
            'A planning tool — never a target or a contest',
          ],
        },
      },
      { say: 'Velocity counts finished work only. A story ninety percent done counts zero. Harsh? It’s honest. Half-built features help nobody.' },
      { say: 'Average the last three sprints and plan about that much. Someone on vacation? Plan less. One bad sprint? The average smooths it out.' },
      { say: 'And never turn velocity into a target. Do that and people quietly inflate their estimates. The number goes up. The work doesn’t.' },
      {
        code: {
          title: 'Plan the Sprint',
          kind: 'js',
          prompt: 'Write `planSprint(backlog, lastSprints)`. `lastSprints` holds the points the team finished in each recent sprint. Return `{ velocity, stories, points }`:\n\n- `velocity`: the average of `lastSprints`, rounded down (`Math.floor`). No sprints yet? `0`.\n- `stories`: titles taken from the top of `backlog`, in order, while they still fit within `velocity`. Stop at the first story that would go over — the order is the product owner’s, so don’t skip ahead.\n- `points`: the total points of the stories taken.',
          starter: `const backlog = [
  { title: 'Pet filter', points: 5 },
  { title: 'Parking filter', points: 3 },
  { title: 'Book a showing', points: 8 },
  { title: 'Map view', points: 13 },
  { title: 'Fix login typo', points: 1 },
];
const lastSprints = [18, 22, 20]; // points finished

function planSprint(backlog, lastSprints) {
  let velocity = 0;
  // 1. the average of lastSprints, rounded down
  //    (no sprints yet? leave it at 0)
  const stories = [];
  let points = 0;
  // 2. from the top, take each story that still fits;
  //    stop at the first one that would go over
  return { velocity, stories, points };
}

console.log(planSprint(backlog, lastSprints));
`,
          tests: [
            { name: 'velocity is the average: 20', run: 'planSprint(backlog, lastSprints).velocity', expect: 20 },
            {
              name: 'takes stories from the top until one would go over',
              run: 'planSprint(backlog, lastSprints)',
              expect: { velocity: 20, stories: ['Pet filter', 'Parking filter', 'Book a showing'], points: 16 },
            },
            { name: 'velocity is rounded down', run: 'planSprint(backlog, [17, 20, 21]).velocity', expect: 19 },
            { name: 'stops at the first that doesn’t fit — no skipping ahead', run: "planSprint([{ title: 'A', points: 8 }, { title: 'B', points: 5 }, { title: 'C', points: 1 }], [10]).stories", expect: ['A'] },
            { name: 'a sprint can be filled exactly', run: "planSprint([{ title: 'A', points: 5 }, { title: 'B', points: 5 }, { title: 'C', points: 1 }], [10, 10])", expect: { velocity: 10, stories: ['A', 'B'], points: 10 } },
            { name: 'no past sprints: plan nothing', run: 'planSprint(backlog, [])', expect: { velocity: 0, stories: [], points: 0 } },
          ],
          hints: [
            'Velocity: `if (lastSprints.length > 0) velocity = Math.floor(lastSprints.reduce((s, n) => s + n, 0) / lastSprints.length);`',
            'Loop `for (const s of backlog)`. If `points + s.points > velocity`, `break` — that stops the loop.',
            'Otherwise: `stories.push(s.title); points += s.points;`',
          ],
          solution: `const backlog = [
  { title: 'Pet filter', points: 5 },
  { title: 'Parking filter', points: 3 },
  { title: 'Book a showing', points: 8 },
  { title: 'Map view', points: 13 },
  { title: 'Fix login typo', points: 1 },
];
const lastSprints = [18, 22, 20]; // points finished

function planSprint(backlog, lastSprints) {
  let velocity = 0;
  if (lastSprints.length > 0) {
    const total = lastSprints.reduce((s, n) => s + n, 0);
    velocity = Math.floor(total / lastSprints.length);
  }
  const stories = [];
  let points = 0;
  for (const s of backlog) {
    if (points + s.points > velocity) break;
    stories.push(s.title);
    points += s.points;
  }
  return { velocity, stories, points };
}

console.log(planSprint(backlog, lastSprints));
`,
          after: 'Sixteen points planned out of twenty. That gap is a gift: room for the surprise that always comes.',
        },
      },
      {
        explain: {
          ask: 'Why do many teams estimate in points and plan from velocity, instead of promising dates in hours?',
          look: ['compare', 'relative', 'average', 'finished', 'honest'],
          model: 'People are bad at guessing hours but good at comparing sizes, so points are more reliable. Velocity comes from what the team really finished in past sprints, so planning from its average is honest about how fast the team actually goes, surprises and all.',
        },
      },
      { say: 'Remember: an estimate isn’t a promise. It’s today’s best guess, updated as you learn. Say that to your boss — kindly, and early.' },
      { say: 'Next time, the last lesson: the retro, and how to be someone people love to build with.' },
    ],
    recap: [
      'Estimate size, not hours: story points (1, 2, 3, 5, 8, 13) or t-shirt sizes, compared to a story everyone knows.',
      'Planning poker: secret votes, reveal together, and talk through the big gaps.',
      'Too big to estimate? Split it into thin stories, or run a timeboxed spike.',
      'Velocity is the average of points finished. Plan the next sprint by it — never use it as a target.',
    ],
    words: [
      { term: 'story points', means: 'A number for a story’s size — effort, complexity and doubt — compared with other stories.' },
      { term: 't-shirt sizes', means: 'Estimating with S, M, L and XL instead of numbers.' },
      { term: 'planning poker', means: 'Everyone picks an estimate in secret, all reveal at once, and the far-apart ones explain.' },
      { term: 'spike', means: 'A short, timeboxed experiment to learn enough to estimate something.' },
      { term: 'velocity', means: 'The points a team finishes in a sprint, averaged over the last few sprints.' },
      { term: 'capacity', means: 'How much the team can take on this sprint, after holidays and time away.' },
    ],
    homework: {
      deed: 'Size my project’s tasks in points and plan a one-week sprint',
      how: '1. List every task for your project (your Kanban board’s To Do column is perfect).\n2. Pick one small task you understand well and call it a 2. Size every other task against it: 1, 2, 3, 5, 8 or 13.\n3. Anything over 8? Split it until it isn’t.\n4. This is your first week, so guess a small velocity: about 10 points.\n5. Take tasks from the top until the next one would go over. That’s your sprint. Put the first task in your journal.\n6. At the end of the week, add up the points you really finished. That’s your first real velocity.',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'se301-5',
    title: 'Retros and Working Well Together',
    minutes: 15,
    goals: [
      'Run a short retrospective that ends in one or two real changes',
      'Keep it blameless: fix the system, not the person',
      'Write messages a busy teammate can act on without a meeting',
    ],
    steps: [
      {
        say: 'Last lesson. The part of teamwork nobody lists on a résumé, and everybody notices: how you look back, and how you talk to each other.',
        board: {
          title: '5: Retros and Working Well Together',
          lines: [
            'Retro: what went well, what didn’t, what we change',
            'Blameless: fix the system, not the person',
            'One or two actions, each with an owner and a date',
            'Write so people can act without a meeting',
          ],
        },
      },
      { say: 'A retrospective, or retro, ends every sprint. It asks one question: how do we work better next time? Not what we built — how we built it.' },
      {
        say: 'There are many formats. They all ask the same thing in different words.',
        board: {
          title: 'Retro Formats',
          lines: [
            'Start · Stop · Continue',
            'Went well · Didn’t go well · Try next',
            'Mad · Sad · Glad — when feelings need airing',
            'Everyone writes notes first, in silence',
            'Group them, vote with dots, act on the top one or two',
          ],
        },
      },
      { say: 'Silent writing first. Why? Otherwise the first loud opinion becomes everyone’s opinion. The quiet people often have the sharpest notes.' },
      { say: 'Then group the notes that say the same thing, give everyone three dots to vote with, and talk about the top two. Not twelve. Two.' },
      { say: 'And every retro ends with an action that has an owner and a date. Without that, a retro is just a complaining session with snacks.' },
      {
        check: {
          ask: 'Which retro action is most likely to change something?',
          replies: [
            'Communicate better',
            'Be more careful with deploys',
            'Dana adds a deploy checklist to the PR template by Friday',
            'Try harder next sprint',
          ],
          right: 2,
          why: 'It has an owner, a date and a specific change you can check at the next retro. The others are wishes: nobody owns them, so nobody does them.',
        },
      },
      { say: 'Your slate: the dots from today’s retro. Find the top topics.' },
      {
        code: {
          title: 'Count the Dots',
          kind: 'js',
          prompt: 'Each dot is one vote for a retro topic. Write `topTopics(dots, n)`: it returns the `n` topics with the most dots, most first.\n\nA tie keeps the order the topics first appeared in. Fewer than `n` topics? Return them all. No dots? Return `[]`.',
          starter: `const dots = [
  'Deploys break things',
  'Slow reviews',
  'Deploys break things',
  'Unclear stories',
  'Slow reviews',
  'Deploys break things',
  'Too many meetings',
];

function topTopics(dots, n) {
  const counts = {}; // topic → number of dots
  // 1. count the dots for each topic
  // 2. Object.keys(counts) lists the topics, first seen first
  // 3. sort them: most dots first
  // 4. return the first n
  return [];
}

console.log(topTopics(dots, 2));
`,
          tests: [
            { name: 'the top two from today’s retro', run: 'topTopics(dots, 2)', expect: ['Deploys break things', 'Slow reviews'] },
            { name: 'the top one', run: 'topTopics(dots, 1)', expect: ['Deploys break things'] },
            { name: 'a tie keeps the first-seen order', run: "topTopics(['B', 'A', 'A', 'B', 'C'], 2)", expect: ['B', 'A'] },
            { name: 'asking for more topics than there are', run: "topTopics(['Only one'], 3)", expect: ['Only one'] },
            { name: 'no dots', run: 'topTopics([], 2)', expect: [] },
          ],
          hints: [
            'Count: `for (const d of dots) counts[d] = (counts[d] ?? 0) + 1;`',
            'Sort the topics by their counts, biggest first: `Object.keys(counts).sort((a, b) => counts[b] - counts[a])`. Sort keeps ties in their first-seen order.',
            'Finish with `.slice(0, n)` — it never runs past the end of the list.',
          ],
          solution: `const dots = [
  'Deploys break things',
  'Slow reviews',
  'Deploys break things',
  'Unclear stories',
  'Slow reviews',
  'Deploys break things',
  'Too many meetings',
];

function topTopics(dots, n) {
  const counts = {};
  for (const d of dots) counts[d] = (counts[d] ?? 0) + 1;
  return Object.keys(counts)
    .sort((a, b) => counts[b] - counts[a])
    .slice(0, n);
}

console.log(topTopics(dots, 2));
`,
          after: 'Deploys and reviews. Two things to fix — not seven. That’s a retro that changes something.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the rule that makes retros safe enough to be honest: keep them blameless.',
        board: {
          title: 'Blameless',
          lines: [
            'Assume people did their best with what they knew',
            'Ask what made the mistake easy to make',
            'Fix the system: a test, a check, a clearer step',
            '“Who broke it?” → people hide the next problem',
            '“What let it break?” → people speak up early',
          ],
        },
      },
      { say: 'Say a deploy takes the site down. Blame asks, “Who did it?” Blameless asks, “What let that happen — and how do we make it impossible next time?”' },
      { say: 'Maybe nothing checked for a missing setting. Maybe the deploy steps lived in one person’s head. Fix that, and nobody makes that mistake again.' },
      { say: 'Why does this matter so much? Blame teaches people to hide problems. Hidden problems grow. Safe teams hear bad news early, while it’s still cheap.' },
      {
        check: {
          ask: 'The site went down right after Sam’s deploy. Which retro note is blameless?',
          replies: [
            'Sam needs to be more careful',
            'Our deploy has no check for missing settings; add one to CI',
            'Sam shouldn’t deploy anymore',
            'Nothing went wrong; move on',
          ],
          right: 1,
          why: 'It looks at the system that let the mistake through, and fixes it for everyone. Blaming Sam teaches the team to hide the next mistake — and the missing check would still be missing.',
        },
      },
      {
        code: {
          title: 'Write the Retro',
          kind: 'write',
          prompt: para(
            'Last sprint the pet and parking filters shipped, and reviews were quick. But the site was down for an hour on Thursday — the deploy had no check for a missing setting — and two stories sat in Doing all week.',
            'Write the retro notes under three headings: Went well, Didn’t go well, Try next. Keep it blameless, and give at least one action an owner and a deadline.',
          ),
          starter: lines(
            'Went well: we shipped stuff.',
            'Didn’t go well: Sam broke the site on Thursday because he was careless.',
            'Try next: be more careful.',
          ),
          tests: [
            { name: 'a Went well section', uses: '^\\s*(#+\\s*)?Went well\\b', flags: 'im' },
            { name: 'a Didn’t go well section', uses: "^\\s*(#+\\s*)?(Didn['’]t|Did not) go well\\b", flags: 'im' },
            { name: 'a Try next section', uses: '^\\s*(#+\\s*)?Try next\\b', flags: 'im' },
            { name: 'an action with a deadline (by Friday, by next sprint…)', uses: '\\bby (mon|tue|wed|thu|fri|sat|sun|next|the end|tomorrow|[0-9])', flags: 'i' },
            { name: 'blameless: no “careless”, “fault” or “blame”', lacks: '\\b(careless|fault|to blame|blamed|lazy|stupid|should have known|messed up)\\b', flags: 'i' },
            { name: 'between 40 and 170 words', words: [40, 170] },
          ],
          hints: [
            'Three headings, each on its own line: Went well:, Didn’t go well:, Try next:',
            'Rewrite the Thursday note about the system, not Sam: what let the bad deploy through? “Our deploy has no check for…”',
            'Make an action someone owns, with a day: “Dana adds a CI check for missing settings by Friday.”',
          ],
          solution: lines(
            'Went well:',
            '- We shipped the pet filter and the parking filter.',
            '- Reviews came back within a day.',
            '',
            'Didn’t go well:',
            '- The site was down for an hour on Thursday. Our deploy has no check for a missing setting, so nothing stopped it.',
            '- Two stories sat in Doing all week while we started new ones.',
            '',
            'Try next:',
            '- Dana adds a CI check for missing settings by Friday.',
            '- We keep Doing to two cards, and help each other finish before starting more.',
          ),
          review: 'Good retro notes name specific things that went well and badly, describe problems in terms of the process or the system rather than a person, and end with one or two concrete actions that each have an owner and a deadline.',
          after: 'Same facts, no villain — and an action that means Thursday can’t happen again.',
        },
      },
      {
        say: 'Last skill. Much of a team’s work happens in writing: chat, issues, PR comments. Write so people can act.',
        board: {
          title: 'Writing for a Team',
          lines: [
            'Lead with the point: the question or decision first',
            'The whole question in one message — not “got a sec?”',
            'Context once, with links',
            'Write decisions down where the team can find them',
            'Stuck for an hour? Say so. Early is kind.',
          ],
        },
      },
      { say: '“Hey, got a sec?” and then silence is a trap: they wait for you, you wait for them. Put the whole question in one message.' },
      { say: 'And if you’re stuck for more than an hour, say so. Asking early isn’t weakness. Struggling alone for three days is the real problem.' },
      {
        check: {
          ask: 'Which message gets you a useful answer fastest?',
          replies: [
            'hey',
            'Got a sec?',
            'Late fees: on the rent page or the tenant page? I lean rent page; starting at 3.',
            'Can we meet about late fees sometime?',
          ],
          right: 2,
          why: 'The whole question, your own view and a time: they can answer in one word, whenever they’re free. The others need a second round before any real answer can start.',
        },
      },
      {
        explain: {
          ask: 'Explain what makes a retrospective blameless, and why that helps a team find problems sooner.',
          look: ['system', 'blame', 'hide', 'safe', 'action'],
          model: 'A blameless retro asks what let a mistake happen, not who made it, and fixes the system — a test, a check, a clearer step. When people aren’t blamed, they feel safe admitting problems early, while they are small and cheap to fix, instead of hiding them until they grow.',
        },
      },
      { say: 'That’s the class. Branch, review, plan, estimate, look back, and talk clearly. Do those, and you’ll be the teammate everyone wants.' },
    ],
    recap: [
      'A retro asks how to work better: went well, didn’t, try next — or start, stop, continue.',
      'Write in silence first, vote with dots, and act on the top one or two.',
      'Every action has an owner and a date, or it won’t happen.',
      'Blameless: ask what let it break, and fix the system. Safe teams hear bad news early.',
      'Lead with the point, put the whole question in one message, and say early when you’re stuck.',
    ],
    words: [
      { term: 'retrospective (retro)', means: 'A meeting at the end of a sprint about how the team works, and what to change.' },
      { term: 'action item', means: 'One specific change from a retro, with an owner and a date.' },
      { term: 'dot voting', means: 'Everyone gets a few dots to put on the notes that matter most; the top ones win.' },
      { term: 'blameless', means: 'Looking at what let a mistake happen and fixing that, instead of blaming a person.' },
      { term: 'async', means: 'Work and messages that don’t need everyone at once: chat, issues, PR comments.' },
    ],
    homework: {
      deed: 'Hold a 15-minute retro on my week and pick one real change',
      how: '1. Set a timer for 15 minutes. Alone, or with a friend or a study partner.\n2. Write notes in silence for five minutes, under three headings: Went well, Didn’t go well, Try next.\n3. Group the notes that say the same thing. Pick the top one or two.\n4. For each, ask “What let this happen?” — about your setup, not your character.\n5. Write one action with an owner (you) and a day: “By Wednesday, I’ll…” Put it in your journal.\n6. Next week, start your retro by checking whether you did it.',
    },
  },
  // ═══════════════════════ UNIT 2 · PRACTICE ═══════════════════════

  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'se301-6',
    title: 'Reviewing a Real Pull Request',
    minutes: 13,
    goals: [
      'Review a pull request in order: the description, the tests, then the code',
      'Label each comment so the author knows what blocks the merge',
      'Find a real bug in a diff, and fix it with a test that covers it',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the habits. Now you use them on realistic work, again and again, until they’re automatic.',
        board: {
          title: 'Reviewing a Real Pull Request',
          lines: [
            'SE 301 · Practice',
            'Read in order: description, tests, then code',
            'Label every comment: issue, question, suggestion, nitpick',
            'Find the bug, then cover it with a test',
          ],
        },
      },
      { say: 'In lesson two you learned to review kindly. Today you learn to review well: in an order that finds the real problems first.' },
      {
        say: 'Senior engineers don’t read a pull request top to bottom. They make four passes.',
        board: {
          title: 'A Review in Four Passes',
          lines: [
            '1. Description: what is it for? Is that the right goal?',
            '2. Tests: what do they prove? What is missing?',
            '3. Code: logic, edge cases, names',
            '4. Run it yourself, if the change is risky',
          ],
        },
      },
      { say: 'Start with the description. If you don’t know what the change is for, you can’t tell whether the code does it. Unclear? That’s your first comment.' },
      { say: 'Then the tests, before the code. They show what the author thinks it does. A missing test often points straight at the bug.' },
      {
        check: {
          ask: 'A PR adds a new discount rule: 300 lines of code, no tests. Where does your first comment go?',
          replies: [
            'A nitpick about a variable name on line 12',
            'The missing tests for the discount rule',
            'The spacing in the import lines',
            'Approve it, and mention tests next time',
          ],
          right: 1,
          why: 'Untested money logic is the biggest risk in the PR. Comment on what matters most first. Names and spacing can wait, or the linter can catch them.',
        },
      },
      {
        say: 'Here’s the pull request on your screen. Its issue says: ten percent off orders of one hundred dollars or more.',
        board: {
          title: 'PR #93 · Closes #88',
          code: `// 10% off orders of $100 or more
function discount(total) {
  if (total > 100) {
    return total * 0.1;
  }
  return 0;
}

test('120 gets 12 off', () => {
  expect(discount(120)).toBe(12);
});`,
        },
      },
      { say: 'Look at the comparison. What does an order of exactly one hundred dollars get? Take a moment before I tell you.' },
      { say: 'Zero. The code says more than, not at least. And no test tries 100, so CI is green. Green means the tests passed — not that the code is right.' },
      { say: 'This is the most common bug in the trade: off by one, right at the edge. Always try the boundary itself, and one step either side of it.' },
      {
        say: 'Now how to write it up. Many teams use labels at the start of each comment, a style called Conventional Comments.',
        board: {
          title: 'Label Every Comment',
          lines: [
            'issue: a real problem (add “blocking” if it must change)',
            'question: help me understand',
            'suggestion: a better way, your call',
            'nitpick: tiny and optional, never blocks',
            'praise: say what is genuinely good',
          ],
        },
      },
      { say: 'Labels end arguments before they start. And on GitHub, put a fix in a suggested change: the author can apply it with one click.' },
      {
        check: {
          ask: 'Which of these comments should block the merge?',
          replies: [
            'nitpick: I’d call it orderTotal',
            'issue (blocking): an order of exactly $100 gets no discount',
            'praise: the test name is very clear',
            'suggestion: maybe a constant for 0.1?',
          ],
          right: 1,
          why: 'Only the $100 bug breaks what the issue asked for. The other three are worth saying, but none of them should stop the change from shipping.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn in the reviewer’s chair. Write the review you would post on PR #93, every comment labeled.' },
      {
        code: {
          title: 'Write the Review',
          kind: 'write',
          prompt: para(
            'Review PR #93 from the board. Write at least three comments, each on its own line starting with a label: issue, question, suggestion, nitpick or praise.',
            'One must be the blocking issue about an order of exactly $100, with the fix. Ask for a test that would have caught it.',
          ),
          starter: 'looks good to me',
          tests: [
            { name: 'at least three labeled comments', count: '^\\s*(issue|question|suggestion|nitpick|praise)\\b', min: 3, flags: 'im' },
            { name: 'an issue comment', uses: '^\\s*issue\\b', flags: 'im' },
            { name: 'it names the $100 edge', uses: '\\b100\\b' },
            { name: 'it gives the fix: >=', uses: '>=' },
            { name: 'it asks for a test', uses: '\\btests?\\b', flags: 'i' },
            { name: 'nothing harsh', lacks: '\\b(stupid|obviously|lazy|sloppy|terrible)\\b', flags: 'i' },
            { name: 'between 40 and 200 words', words: [40, 200] },
          ],
          hints: [
            'Start with the bug: “issue (blocking): The issue says $100 or more, but total > 100 gives an order of exactly 100 nothing.”',
            'Give the fix in the same comment: “Could we use total >= 100?” Then a suggestion asking for a test at exactly 100 and at 99.99.',
            'Add one more labeled line — a praise for the clear test name, or a question about rounding to cents.',
          ],
          solution: para(
            'issue (blocking): Issue #88 says 10% off orders of $100 or more, but `total > 100` gives an order of exactly 100 no discount. Could we use `total >= 100`?',
            'suggestion: Please add a test for exactly 100 and one for 99.99, so this edge stays covered.',
            'question: Should the discount be rounded to cents? 10% of 123.45 is 12.345.',
            'praise: The test name says exactly what it checks. Easy to read.',
          ),
          review: 'A strong review leads with the blocking issue (an order of exactly $100 gets nothing because of > instead of >=), gives the fix, asks for boundary tests, and labels every comment. Tone stays kind and specific.',
          after: 'That review takes five minutes and saves a customer an argument at the checkout. That’s the job.',
        },
      },
      { say: 'Now switch chairs. You’re the author. Fix the function, and settle the rounding question too.' },
      {
        code: {
          title: 'Fix It and Cover the Edge',
          kind: 'js',
          prompt: 'Fix `discount(total)`: orders of $100 **or more** get 10% off. Round the discount to cents (`Math.round(total * 10) / 100` does both at once). Anything under $100 gets `0`.\n\nThe three console.log lines are your new tests at the edge. They must print `10`, `0` and `12.35`.',
          starter: `// 10% off orders of $100 or more
function discount(total) {
  if (total > 100) {
    return total * 0.1;
  }
  return 0;
}

// the edge: exactly 100, just under, and cents
console.log(discount(100));
console.log(discount(99.99));
console.log(discount(123.45));
`,
          tests: [
            { name: 'prints 10, 0 and 12.35', logs: ['10', '0', '12.35'] },
            { name: '120 still gets 12 off', run: 'discount(120)', expect: 12 },
            { name: 'a $50 order gets nothing', run: 'discount(50)', expect: 0 },
            { name: 'cents are rounded', run: 'discount(100.06)', expect: 10.01 },
            { name: 'uses >= for “or more”', uses: '>=\\s*100' },
          ],
          hints: [
            'The comparison is the bug: `total >= 100`.',
            'Return the rounded discount: `return Math.round(total * 10) / 100;` — ten percent, in cents.',
            '`function discount(total) { if (total >= 100) { return Math.round(total * 10) / 100; } return 0; }`',
          ],
          solution: `// 10% off orders of $100 or more
function discount(total) {
  if (total >= 100) {
    return Math.round(total * 10) / 100;
  }
  return 0;
}

// the edge: exactly 100, just under, and cents
console.log(discount(100));
console.log(discount(99.99));
console.log(discount(123.45));
`,
          after: 'Fixed, and pinned by a test at the edge. That bug can never quietly come back.',
        },
      },
      {
        explain: {
          ask: 'Why read a pull request’s description and tests before its code? Give two reasons.',
          look: ['goal', 'tests', 'missing', 'edge', 'bug'],
          model: 'The description tells you what the change is for, so you can judge whether the code really does it. The tests show what the author proved — and the cases they forgot, like the edge at exactly 100, often point straight at the bug.',
        },
      },
      { say: 'Next time: keeping your branch up to date while main races ahead — and undoing a mistake without panic.' },
    ],
    recap: [
      'Review in four passes: description, tests, code, and run it if it’s risky.',
      'Green CI means the tests passed, not that the code is right. Look for the missing test.',
      'Test every boundary: the edge itself and one step either side.',
      'Label comments — issue, question, suggestion, nitpick, praise — so the author knows what blocks.',
    ],
    words: [
      { term: 'Conventional Comments', means: 'A habit of starting each review comment with a label, like issue: or nitpick:, so its weight is clear.' },
      { term: 'blocking comment', means: 'A review comment that must be fixed before the pull request can merge.' },
      { term: 'boundary', means: 'The exact value where a rule changes, like $100 for a discount. Bugs gather there.' },
      { term: 'off-by-one error', means: 'A bug where a count or comparison is one step wrong, like > where >= was meant.' },
      { term: 'suggested change', means: 'A GitHub review comment holding a fix the author can apply with one click.' },
    ],
    homework: {
      deed: 'Review a real pull request in four passes and write labeled comments',
      how: '1. Pick a pull request: one of your own from earlier in this class, a study partner’s, or a merged PR on a popular open-source project on GitHub.\n2. Pass one: read the description. Write one line on what it is for.\n3. Pass two: open Files changed and read the tests first. Write down one case they don’t cover.\n4. Pass three: read the code. Look hard at every comparison and boundary.\n5. Write at least three labeled comments (issue, question, suggestion, nitpick, praise) in a file called review-notes.md.\n6. Post them only on your own or your partner’s PR. On a stranger’s project, keep them as practice.',
      link: 'https://conventionalcomments.org/',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'se301-7',
    title: 'Keeping Your Branch Up to Date',
    minutes: 13,
    goals: [
      'Bring main’s new work into your branch, by merging or by rebasing',
      'Push a rebased branch safely with --force-with-lease',
      'Undo a mistake on main with git revert, and find lost work with git reflog',
    ],
    steps: [
      {
        say: 'Your pull request is open. Meanwhile three teammates merged theirs. Your branch is now behind main. Today: how to catch up, safely.',
        board: {
          title: 'Keeping Your Branch Up to Date',
          lines: [
            'SE 301 · Practice',
            'Catch up with main: merge it in, or rebase onto it',
            'After a rebase: push with --force-with-lease',
            'Undo safely: revert on main, reflog for lost work',
          ],
        },
      },
      { say: 'Why bother? Your code was tested against an old main. Someone may have renamed the very function you call. Catch up early, and often.' },
      {
        say: 'There are two ways to bring main’s new work into your branch. Both are fine. Teams pick one and stick to it.',
        board: {
          title: 'Merge or Rebase?',
          code: `git switch add-pet-filter
git fetch origin

# A: merge main into your branch
git merge origin/main

# B: replay your commits on top of it
git rebase origin/main
git push --force-with-lease`,
        },
      },
      { say: 'Merging adds one merge commit that joins the two lines of history. Nothing you already pushed changes. Simple and safe.' },
      { say: 'Rebasing lifts your commits off and replays them on top of the newest main. The history reads as one straight line — but your commits get new IDs.' },
      { say: 'New IDs means GitHub’s copy of your branch no longer matches yours. A normal push is refused. That’s why you force-push after a rebase.' },
      {
        say: 'Force-pushing replaces what’s on GitHub. Two rules keep it safe.',
        board: {
          title: 'Force, Safely',
          lines: [
            'Never rebase a branch someone else is working on',
            'Never force-push main — protect it on GitHub',
            'Use --force-with-lease, never plain --force',
            'It refuses if GitHub has commits you haven’t seen',
          ],
        },
      },
      {
        check: {
          ask: 'You rebased your own branch onto main, and git push is refused. What do you run?',
          replies: [
            'git push --force-with-lease',
            'git push --force origin main',
            'Delete the branch on GitHub and start over',
            'git merge origin/main, then push again',
          ],
          right: 0,
          why: 'After a rebase your commits have new IDs, so the push must replace the old ones. --force-with-lease does it, but stops if a teammate pushed to your branch in the meantime.',
        },
      },
      { say: 'Conflicts can happen either way. When they do, the hard ones aren’t where you pick a side. They’re where both sides were right.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Keep Both Changes',
          kind: 'js',
          prompt: 'You rebased onto main and git stopped with a conflict in `shipping`. Your branch made orders of **$50 or more** ship free. Main (PR #91) lowered the normal shipping price from 5.99 to **4.99**.\n\nBoth changes are right. Resolve the conflict so both survive, and remove every marker. The console.log lines must print `0`, `4.99` and `0`.',
          starter: `function shipping(total) {
<<<<<<< HEAD
  if (total >= 50) return 0;
  return 5.99;
=======
  return 4.99;
>>>>>>> origin/main
}

console.log(shipping(60));
console.log(shipping(20));
console.log(shipping(50));
`,
          tests: [
            { name: 'prints 0, 4.99 and 0', logs: ['0', '4.99', '0'] },
            { name: 'a $49.99 order pays 4.99', run: 'shipping(49.99)', expect: 4.99 },
            { name: 'a $120 order ships free', run: 'shipping(120)', expect: 0 },
            { name: 'no conflict markers are left', uses: '^(?![\\s\\S]*(<<<<<<<|=======|>>>>>>>))' },
            { name: 'the old price 5.99 is gone', uses: '^(?![\\s\\S]*5\\.99)' },
          ],
          hints: [
            'Delete the three marker lines first: <<<<<<<, ======= and >>>>>>>.',
            'Keep your free-shipping rule, and take main’s new price instead of your old one.',
            '`function shipping(total) { if (total >= 50) return 0; return 4.99; }`',
          ],
          solution: `function shipping(total) {
  if (total >= 50) return 0;
  return 4.99;
}

console.log(shipping(60));
console.log(shipping(20));
console.log(shipping(50));
`,
          after: 'The trap was keeping your old 5.99 and quietly undoing someone else’s merged work. You didn’t. Next: git add, then git rebase --continue.',
        },
      },
      {
        say: 'Last, mistakes. Sooner or later a bad change reaches main. Here’s how to undo it without making things worse.',
        board: {
          title: 'Undo Without Panic',
          code: `# a bad commit is on main: undo it
git revert a1b2c3d
# (on GitHub: the Revert button on the PR)

# lost a commit after a reset or rebase?
git reflog
git switch -c rescue 9f8e7d6`,
        },
      },
      { say: 'git revert makes a new commit that undoes an old one. History stays honest, and nobody’s copy breaks. On a shared branch, revert. Never rewrite.' },
      { say: 'And git reflog lists everywhere your branch has pointed lately. A commit you “lost” is almost always still there. Find its ID and branch from it.' },
      {
        check: {
          ask: 'A merged PR broke the checkout on main. Teammates have already pulled it. What’s the safe undo?',
          replies: [
            'git reset --hard to before it, then force-push main',
            'git revert the merge, through a normal pull request',
            'Delete the repository and clone it fresh',
            'Wait for the author to come back from vacation',
          ],
          right: 1,
          why: 'Revert adds a new commit, so everyone’s history still matches. Resetting and force-pushing main rewrites history under your teammates’ feet. GitHub’s Revert button opens the PR for you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when do you merge main in, when do you rebase, and when must you never rebase?',
          example: 'Merge: simple, safe, adds a merge commit. Rebase: a clean straight history, but new commit IDs, so push with --force-with-lease. Never rebase a branch others use, and never rewrite main — revert instead.',
        },
      },
      { say: 'Next time: writing issues a teammate can pick up and finish without asking you a single question.' },
    ],
    recap: [
      'Catch up with main early: merge it into your branch, or rebase onto it.',
      'A rebase gives your commits new IDs; push with --force-with-lease, and only on your own branch.',
      'When both sides of a conflict are right, keep both, and never quietly undo a teammate’s change.',
      'On shared branches, undo with git revert. Lost a commit? git reflog still knows where it is.',
    ],
    words: [
      { term: 'rebase', means: 'Replaying your branch’s commits on top of another branch, giving them new IDs.' },
      { term: 'merge commit', means: 'A commit that joins two lines of history, with two parents.' },
      { term: 'force-push', means: 'A push that replaces the branch on the server instead of adding to it.' },
      { term: '--force-with-lease', means: 'A safer force-push that refuses if the server has commits you haven’t fetched.' },
      { term: 'git revert', means: 'Making a new commit that undoes an earlier one, without rewriting history.' },
      { term: 'git reflog', means: 'Git’s log of everywhere your branches and HEAD have pointed lately.' },
    ],
    homework: {
      deed: 'Rebase a branch onto main and revert a commit in my own repo',
      how: '1. In a repo of yours, git switch -c practice-rebase and make two small commits. Push it once: git push -u origin practice-rebase.\n2. git switch main, change a different line, and commit (pretend a teammate did it).\n3. git switch practice-rebase, then git rebase main. Resolve any conflict, git add, git rebase --continue.\n4. Try git push: it is refused, because the rebase gave your commits new IDs. Push with git push --force-with-lease.\n5. On main, make a deliberately bad commit, then undo it with git revert and its ID.\n6. Run git log --oneline --graph --all and save a screenshot. Then run git reflog and find your old, pre-rebase commits.',
      link: 'https://git-scm.com/book/en/v2/Git-Branching-Rebasing',
    },
  },
  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'se301-8',
    title: 'Issues a Teammate Can Pick Up',
    minutes: 13,
    goals: [
      'Write a bug report with steps to reproduce, expected and actual results',
      'Write acceptance criteria a teammate can check, in Given, When, Then',
      'Use a Definition of Done to know when a story is really finished',
    ],
    steps: [
      {
        say: 'Most of a team’s work starts as a few lines in an issue tracker. Write them badly and someone wastes a day. Today you write them well.',
        board: {
          title: 'Issues a Teammate Can Pick Up',
          lines: [
            'SE 301 · Practice',
            'Bug reports: steps, expected, actual, environment',
            'Stories: acceptance criteria you can check',
            'Definition of Done: the team’s finish line',
          ],
        },
      },
      { say: 'The tracker might be GitHub Issues, Jira or Linear. The tool changes from job to job. What makes a good issue doesn’t.' },
      { say: 'The test of a good issue: a teammate you’ve never met could pick it up tomorrow and finish it without asking you anything.' },
      { say: 'Here’s a real bug report, the kind you’ll see a hundred times: “Search is broken.” That’s it. Broken how? Where? For whom?' },
      {
        say: 'A developer can only fix what they can see happen. So a good bug report is a recipe for making it happen.',
        board: {
          title: 'A Bug Report That Gets Fixed',
          code: `Title: "Pets allowed" hides cat-only listings

Steps to reproduce
1. Open /search
2. Tick "Pets allowed"
Expected: listings that allow cats appear
Actual: only dog-friendly listings appear
Environment: Chrome 131, Windows 11, prod`,
        },
      },
      { say: 'Steps first: numbered, starting from somewhere everyone can reach. Then expected and actual, side by side. The gap between them is the bug.' },
      { say: 'Add the environment: browser, device, which server. Add a screenshot or the error from the console. And one bug per issue, never three.' },
      {
        check: {
          ask: 'Which line turns “Search is broken” into something a developer can fix?',
          replies: [
            'URGENT!!! Please fix ASAP',
            '1. Open /search 2. Tick “Pets allowed” — cat listings vanish',
            'It worked last week',
            'I think the database is the problem',
          ],
          right: 1,
          why: 'Steps let anyone make the bug happen on their own screen, and that’s most of the work of fixing it. Urgency and guesses about the cause don’t help anyone reproduce it.',
        },
      },
      {
        say: 'Now a new feature. A story says who wants what and why. Its acceptance criteria say how everyone will know it works.',
        board: {
          title: 'Acceptance Criteria',
          code: `As a renter with a cat, I want to filter
by pet type, so I only see places I can live.

Given listings for cats, dogs and no pets
When I choose "Cats" in the pet filter
Then only listings that allow cats appear
And the filter stays on when I change page`,
        },
      },
      { say: 'Given sets the scene. When is the one thing the user does. Then is what they see. Each criterion is a test someone could run by hand.' },
      { say: 'Vague criteria start arguments at the end of the sprint. “The filter is fast” — fast how? “Results appear within one second” settles it.' },
      {
        say: 'Last, the team’s own finish line. Every story must pass it, whatever it is.',
        board: {
          title: 'Definition of Done',
          lines: [
            'Code reviewed and merged into main',
            'Tests written, and CI is green',
            'Acceptance criteria checked, by someone else too',
            'Docs and the changelog updated',
            'Deployed to staging (or wherever the team says)',
          ],
        },
      },
      {
        check: {
          ask: 'The code is written and works on your laptop, but isn’t reviewed or merged. Is the story done?',
          replies: [
            'Yes — the code works',
            'No — it hasn’t met the team’s Definition of Done',
            'Yes, if the sprint ends today',
            'Only if the product owner is on vacation',
          ],
          right: 1,
          why: '“Done” means the team’s whole list, not “works for me”. Otherwise the board says done while the work is still days away from users.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Rewrite the Bug Report',
          kind: 'write',
          prompt: para(
            'A customer emailed: “Checkout is broken on my phone.” You tried it yourself: on an iPhone in Safari, tapping Pay with a saved card shows a spinner forever. On a laptop it works.',
            'Write the bug report: a specific title, numbered steps to reproduce, then Expected, Actual and Environment lines.',
          ),
          starter: 'Checkout is broken. Please fix ASAP!!!',
          tests: [
            { name: 'a Steps to reproduce section', uses: 'steps to reproduce', flags: 'i' },
            { name: 'at least three numbered steps', count: '^\\s*\\d+[.)]\\s+\\S', min: 3, flags: 'm' },
            { name: 'an Expected line', uses: '^\\s*expected\\b', flags: 'im' },
            { name: 'an Actual line', uses: '^\\s*actual\\b', flags: 'im' },
            { name: 'an Environment line', uses: '^\\s*environment\\b', flags: 'im' },
            { name: 'names the device and browser', uses: '(?=[\\s\\S]*iphone)(?=[\\s\\S]*safari)', flags: 'i' },
            { name: 'no shouting: no ASAP or !!!', lacks: '(asap|!!)', flags: 'i' },
            { name: 'between 40 and 150 words', words: [40, 150] },
          ],
          hints: [
            'A title that says what happens and where: “Pay with saved card spins forever on iPhone Safari”.',
            'Steps from a place anyone can reach: 1. Sign in on an iPhone in Safari 2. Add an item to the cart 3. Open checkout and tap Pay with a saved card.',
            'Then three lines: Expected: the order is placed. Actual: the spinner never stops. Environment: iPhone, Safari, production; works on a laptop in Chrome.',
          ],
          solution: lines(
            'Title: Pay with saved card spins forever on iPhone Safari',
            '',
            'Steps to reproduce',
            '1. Sign in on an iPhone in Safari.',
            '2. Add any item to the cart and open checkout.',
            '3. Choose a saved card and tap Pay.',
            '',
            'Expected: the order is placed and the confirmation page opens.',
            'Actual: the spinner keeps turning and no order is placed.',
            'Environment: iPhone, Safari, production site. Works on a laptop in Chrome.',
            '',
            'Reported by a customer by email. Screenshot attached.',
          ),
          review: 'A strong bug report has a specific title, numbered steps anyone can follow, clear Expected and Actual lines, and an Environment line naming the device, browser and server. It notes what works too, and stays calm.',
          after: 'A developer can open that, reproduce it in two minutes and start fixing. Compare that with “checkout is broken”.',
        },
      },
      { say: 'One more. Many teams have a bot that checks a new issue for its sections. Build a tiny one.' },
      {
        code: {
          title: 'The Issue Checker',
          kind: 'js',
          prompt: 'Write `missingParts(body)`. It returns the names from `PARTS` that do **not** appear anywhere in the issue text, in the order of `PARTS`. Ignore upper and lower case.\n\nA complete report returns `[]`.',
          starter: `const PARTS = ['Steps to reproduce', 'Expected', 'Actual', 'Environment'];

function missingParts(body) {
  // keep each part the body does not mention
  return [];
}

console.log(missingParts('Checkout is broken. Fix it!'));
`,
          tests: [
            { name: 'a bare report misses everything', run: "missingParts('Checkout is broken. Fix it!')", expect: ['Steps to reproduce', 'Expected', 'Actual', 'Environment'] },
            { name: 'finds what is missing', run: "missingParts('Steps to reproduce\\n1. Open it\\nExpected: works\\nActual: spins')", expect: ['Environment'] },
            { name: 'case does not matter', run: "missingParts('STEPS TO REPRODUCE ... expected ... actual ... environment')", expect: [] },
            { name: 'keeps the order of PARTS', run: "missingParts('Environment: Safari')", expect: ['Steps to reproduce', 'Expected', 'Actual'] },
          ],
          hints: [
            'Lower-case the body once: `const text = body.toLowerCase();`',
            'Keep the parts it doesn’t include: `PARTS.filter((p) => …)`.',
            '`return PARTS.filter((p) => !text.includes(p.toLowerCase()));`',
          ],
          solution: `const PARTS = ['Steps to reproduce', 'Expected', 'Actual', 'Environment'];

function missingParts(body) {
  const text = body.toLowerCase();
  return PARTS.filter((p) => !text.includes(p.toLowerCase()));
}

console.log(missingParts('Checkout is broken. Fix it!'));
`,
          after: 'GitHub issue templates and forms do this in practice: the reporter fills in the boxes before the issue is even saved.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for a good issue: what every bug report needs, and what every story needs.',
          example: 'Bug: clear title, numbered steps, expected, actual, environment, screenshot, one bug only. Story: who, what, why; Given/When/Then criteria someone can check; small enough for a sprint.',
        },
      },
      { say: 'Next time: reading the board itself — how fast work really flows, and how to see a sprint going off track by Wednesday.' },
    ],
    recap: [
      'A good issue can be picked up and finished by someone who has never met you.',
      'Bug reports: a specific title, numbered steps, expected, actual and environment. One bug each.',
      'Acceptance criteria in Given, When, Then — each one a check someone can run.',
      'Done means the team’s Definition of Done: reviewed, tested, merged, checked — not “works for me”.',
    ],
    words: [
      { term: 'issue tracker', means: 'Where a team keeps its bugs and tasks: GitHub Issues, Jira, Linear and others.' },
      { term: 'steps to reproduce', means: 'Numbered steps that make a bug happen again, on anyone’s machine.' },
      { term: 'acceptance criteria', means: 'The checks a story must pass to be accepted, often written Given, When, Then.' },
      { term: 'Given, When, Then', means: 'A way to write a criterion: the starting state, the action, the expected result.' },
      { term: 'Definition of Done', means: 'The team’s shared list every story must meet before it counts as done.' },
      { term: 'issue template', means: 'A form or outline the tracker shows when someone opens a new issue.' },
    ],
    homework: {
      deed: 'Write a real bug report and a story with acceptance criteria',
      how: '1. Find a real bug in an app or website you use (a typo, a broken button, something odd on your phone). Or one in your own project.\n2. Write it up: a specific title, numbered steps to reproduce, Expected, Actual, Environment, and a screenshot.\n3. If it’s your project, open it as a GitHub issue. If it’s someone else’s app, send it through their help or feedback page — only if you’d like to.\n4. Then write one story for a feature you want in your own project: who, what, why, and three Given, When, Then criteria.\n5. Write your own Definition of Done: five lines. Save it as DONE.md in your repo.',
      link: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues',
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'se301-9',
    title: 'Reading the Board: Flow and Burndown',
    minutes: 13,
    goals: [
      'Measure cycle time and throughput from a team’s board',
      'Read a burndown chart and spot a sprint going off track early',
      'Use Little’s Law to show why limiting work in progress speeds things up',
    ],
    steps: [
      {
        say: 'Last lesson of the practice unit. A board isn’t just a to-do list. It’s data about how your team really works — if you read it.',
        board: {
          title: 'Reading the Board: Flow and Burndown',
          lines: [
            'SE 301 · Practice',
            'Cycle time, lead time, throughput',
            'Burndown: are we on track by Wednesday?',
            'Little’s Law: less in progress, faster done',
          ],
        },
      },
      {
        say: 'Three numbers come straight off the board. Tools like Jira and Linear chart them for you, but you should know how they’re made.',
        board: {
          title: 'Three Numbers from the Board',
          lines: [
            'Cycle time: from started to done',
            'Lead time: from asked for to done',
            'Throughput: items finished per week',
          ],
        },
      },
      { say: 'Cycle time is what the team controls. Lead time is what the customer feels: it includes all the time a request sat waiting in the backlog.' },
      { say: 'Watch the average, but look hardest at the longest. One story stuck in Review for nine days tells you more than any average.' },
      {
        check: {
          ask: 'A customer asked for a feature on May 1. Work started May 20 and it shipped May 24. What are the lead time and the cycle time?',
          replies: [
            'Lead time 23 days, cycle time 4 days',
            'Lead time 4 days, cycle time 23 days',
            'Both are 23 days',
            'Both are 4 days',
          ],
          right: 0,
          why: 'Lead time runs from the request (May 1) to done (May 24): 23 days. Cycle time runs from when work started (May 20): 4 days. Most of the wait was in the backlog.',
        },
      },
      { say: 'Here are five tickets from a real-looking sprint. Measure them yourself.' },
      {
        code: {
          title: 'Cycle Time from the Board',
          kind: 'js',
          prompt: 'Each ticket has the `started` and `done` day of the sprint (`done` is `null` if it isn’t finished). Write `cycleStats(tickets)`. Using only finished tickets, return `{ finished, average, longest }`:\n\n- `finished`: how many are done\n- `average`: the mean of `done - started`, rounded to one decimal (`Math.round(x * 10) / 10`)\n- `longest`: the id of the ticket that took longest\n\nNothing finished? Return `{ finished: 0, average: 0, longest: null }`.',
          starter: `const tickets = [
  { id: 'PET-1', started: 1, done: 3 },
  { id: 'PET-2', started: 1, done: 9 },
  { id: 'PET-3', started: 2, done: 4 },
  { id: 'PET-4', started: 5, done: null },
  { id: 'PET-5', started: 6, done: 7 },
];

function cycleStats(tickets) {
  // 1. keep only finished tickets (done is not null)
  // 2. days for each: done - started
  // 3. the average, rounded to one decimal
  // 4. the id of the longest
  return { finished: 0, average: 0, longest: null };
}

console.log(cycleStats(tickets));
`,
          tests: [
            { name: 'four finished, average 3.3, PET-2 longest', run: 'cycleStats(tickets)', expect: { finished: 4, average: 3.3, longest: 'PET-2' } },
            { name: 'unfinished tickets are left out', run: "cycleStats([{ id: 'A', started: 1, done: 2 }, { id: 'B', started: 1, done: null }])", expect: { finished: 1, average: 1, longest: 'A' } },
            { name: 'nothing finished', run: "cycleStats([{ id: 'A', started: 1, done: null }])", expect: { finished: 0, average: 0, longest: null } },
            { name: 'rounds to one decimal', run: "cycleStats([{ id: 'A', started: 0, done: 1 }, { id: 'B', started: 0, done: 1 }, { id: 'C', started: 0, done: 2 }]).average", expect: 1.3 },
          ],
          hints: [
            '`const done = tickets.filter((t) => t.done !== null);` If `done.length === 0`, return the empty answer.',
            'Total the days with a loop, and keep the ticket with the most days so far: `if (days > most) { most = days; longest = t.id; }`',
            '`average: Math.round((total / done.length) * 10) / 10`',
          ],
          solution: `const tickets = [
  { id: 'PET-1', started: 1, done: 3 },
  { id: 'PET-2', started: 1, done: 9 },
  { id: 'PET-3', started: 2, done: 4 },
  { id: 'PET-4', started: 5, done: null },
  { id: 'PET-5', started: 6, done: 7 },
];

function cycleStats(tickets) {
  const done = tickets.filter((t) => t.done !== null);
  if (done.length === 0) return { finished: 0, average: 0, longest: null };
  let total = 0;
  let most = -1;
  let longest = null;
  for (const t of done) {
    const days = t.done - t.started;
    total += days;
    if (days > most) { most = days; longest = t.id; }
  }
  const average = Math.round((total / done.length) * 10) / 10;
  return { finished: done.length, average, longest };
}

console.log(cycleStats(tickets));
`,
          after: 'An average of 3.3 days hides PET-2 at eight. In standup, that’s the ticket to ask about: what is it waiting on?',
        },
      },
      {
        say: 'Now the sprint’s own chart. A burndown shows the points still left, day by day, against a straight line from the start to zero.',
        board: {
          title: 'A Burndown',
          code: `points left at the end of each day

day      Mon  Tue  Wed  Thu  Fri
ideal     16   12    8    4    0
actual    18   17   16   16   ?`,
        },
      },
      { say: 'Read it. On Wednesday, 16 points are left where the ideal says 8. And it went flat: nothing finished from Wednesday to Thursday.' },
      { say: 'Above the ideal line, you’re behind. Flat means nothing is finishing — often too much started at once, or one big story stuck.' },
      { say: 'The point is to see it on Wednesday, not discover it on Friday. Say it in standup, then cut scope with the product owner while there’s still time.' },
      { say: 'Why does starting less make work finish faster? There’s a law for it, from queueing theory, called Little’s Law.' },
      {
        say: 'It holds for any steady system: a coffee line, a hospital, your board.',
        board: {
          title: 'Little’s Law',
          lines: [
            'average cycle time = work in progress ÷ throughput',
            '10 items in progress, 5 done a week → 2 weeks each',
            'Halve the WIP, same throughput → 1 week each',
          ],
        },
      },
      {
        check: {
          ask: 'Your team finishes about 4 items a week. To get each item done faster, what does Little’s Law say to change first?',
          replies: [
            'Start more items at once',
            'Keep fewer items in progress at the same time',
            'Make the board columns wider',
            'Stop measuring cycle time',
          ],
          right: 1,
          why: 'With throughput the same, cycle time falls as work in progress falls. That’s the math behind the WIP limits from lesson three.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'How Long Will It Take?',
          prompt: 'A team’s board has 12 items in progress. Over the last month they finished about 4 items a week. Using Little’s Law, what is the average cycle time, in weeks?',
          answer: 3,
          unit: 'weeks',
          hints: [
            'Little’s Law: average cycle time = work in progress ÷ throughput.',
            '12 items in progress ÷ 4 items a week.',
          ],
          solution: 'Average cycle time = WIP ÷ throughput = 12 ÷ 4 = 3 weeks. Cut the WIP to 8 at the same throughput and it drops to 2 weeks.',
          after: 'Three weeks for every item. Halve what’s started and the same team, working just as hard, delivers twice as soon.',
        },
      },
      { say: 'One warning about checking your own numbers. The board is only true if people move their cards. Stale cards make every chart lie.' },
      {
        explain: {
          ask: 'Your burndown has been flat for two days, and nine items are in progress for a team of four. What do you think is going on, and what would you do?',
          look: ['WIP', 'finish', 'stuck', 'standup', 'scope'],
          model: 'Too much is started and nothing is finishing, so the line can’t go down. I’d raise it in standup, stop starting new items, and swarm on the ones closest to done. If we’re still behind, talk to the product owner about cutting scope now, not on Friday.',
        },
      },
      { say: 'That’s the practice unit. Next: on the job — your first week on a real team, with a real codebase and a manager’s first ticket.' },
    ],
    recap: [
      'Cycle time is started to done; lead time is asked to done; throughput is items finished per week.',
      'Look at the longest item, not only the average. Ask what it’s waiting on.',
      'A burndown above its ideal line, or flat for days, is a warning: say it early and cut scope.',
      'Little’s Law: cycle time = WIP ÷ throughput. Start less, and work finishes sooner.',
    ],
    words: [
      { term: 'cycle time', means: 'How long an item takes from when work starts until it’s done.' },
      { term: 'lead time', means: 'How long an item takes from when it’s asked for until it’s done.' },
      { term: 'throughput', means: 'How many items a team finishes in a set time, like a week.' },
      { term: 'burndown chart', means: 'A chart of the work left in a sprint, day by day, against an ideal straight line.' },
      { term: 'Little’s Law', means: 'Average time in a system equals the number of items in it divided by how fast they leave.' },
      { term: 'swarming', means: 'Several teammates working on one item together to get it finished.' },
    ],
    homework: {
      deed: 'Measure the cycle time of my own tasks and chart my week',
      how: '1. Open the board you made for your own project (or make one in GitHub Projects, Trello or on paper).\n2. For each task you finished in the last week or two, write the day you started and the day it was done.\n3. Work out each cycle time, the average, and the longest. A spreadsheet is perfect.\n4. Count your work in progress right now, and your throughput (tasks done per week). Use Little’s Law to predict how long new tasks will take.\n5. If you have more than two tasks in progress, finish one before starting anything else this week.\n6. Save the sheet, and write two sentences on what the numbers told you.',
      link: 'https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects',
    },
  },
  // ═══════════════════════ UNIT 3 · ON THE JOB ═══════════════════════

  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: 'se301-10',
    title: 'Your First Week on a Team',
    minutes: 13,
    goals: [
      'Find your way around a new codebase: README, CONTRIBUTING, CODEOWNERS and the board',
      'Ask a question that gets a fast answer: what you tried, what you expected',
      'Tell your manager where you are, in a short Friday update',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson is a real situation from a software team. Here’s the first. It’s Monday, and you’re new.',
        board: {
          title: 'Your First Week on a Team',
          lines: [
            'SE 301 · On the Job',
            'Read the map: README, CONTRIBUTING, the board',
            'Run it locally, and fix what the docs got wrong',
            'Ask well, and tell your manager where you are',
          ],
        },
      },
      { say: 'You’ve joined Harborline, a small company with a rental booking app, as a junior developer. Your manager, Priya, sends you a message.' },
      { say: '“Welcome! This week: get the app running on your laptop, meet the team, and take issue 212. It’s tagged good first issue. Ask anything.”' },
      { say: 'Nobody expects you to know the codebase yet. They expect you to learn it in a sensible order, and to ask for help well. Let’s do both.' },
      {
        say: 'Before you change a line, read the map. Every healthy repo has one.',
        board: {
          title: 'Where to Look First',
          lines: [
            'README: what it is, and how to run it',
            'CONTRIBUTING: branch names, commits, PR rules',
            'CODEOWNERS: who must review which folders',
            'The board, and the last ten merged PRs',
            '.github/: PR templates and the CI workflows',
          ],
        },
      },
      { say: 'The last ten merged PRs are the best lesson in how this team really works: how big, how they’re described, what reviewers comment on.' },
      { say: 'Then run the app. Setup docs are almost always out of date, because the people who wrote them never set it up from scratch again.' },
      {
        check: {
          ask: 'The README says npm start. It fails. After some digging, you find the app runs with npm run dev and a .env file. What do you do?',
          replies: [
            'Nothing — you got it working',
            'Fix the README in a small PR: your first contribution',
            'Message the whole company that the docs are wrong',
            'Rewrite the build system so npm start works',
          ],
          right: 1,
          why: 'You’re the only person who just felt that pain. Fixing the setup docs is a perfect first PR: small, useful, and it teaches you the team’s whole review flow.',
        },
      },
      { say: 'Now your issue. To find the code, start from what the user sees. Search the repo for the exact words on that screen, then follow the calls.' },
      { say: 'Stuck? Try on your own for a while first — many teams say fifteen to thirty minutes. Then ask. Hours of silent struggle help nobody.' },
      {
        say: 'And ask in a way that’s easy to answer. Put everything in one message, in the team channel, not a private one.',
        board: {
          title: 'Asking a Good Question',
          code: `Setting up locally for issue #212.
npm run dev fails:
  "DATABASE_URL is not set"
Tried: copied .env.example to .env,
  restarted the terminal.
Expected: the app on localhost:5173.
Who knows the local database setup?`,
        },
      },
      { say: 'Asked in the open, the answer helps the next new person too. And they’ll find it by searching, instead of asking again.' },
      {
        say: 'One more thing your first week: the code isn’t yours, and it isn’t public. A few rules hold at every company.',
        board: {
          title: 'Company Code Stays in the Company',
          lines: [
            'Secrets never go in code, chat or screenshots',
            'Don’t paste company code into public websites',
            'Use AI tools only the way company policy allows',
            'Leaked a secret by mistake? Tell someone at once',
          ],
        },
      },
      {
        check: {
          ask: 'You accidentally pushed a real API key to a branch. What do you do?',
          replies: [
            'Delete the line in the next commit and say nothing',
            'Tell your lead right away, so the key can be revoked and replaced',
            'Make the repository private and hope',
            'Wait to see whether anything bad happens',
          ],
          right: 1,
          why: 'Once pushed, the key is in the history and must be treated as stolen. Deleting the line doesn’t remove it. The fix is to revoke it fast, and only telling someone makes that happen.',
        },
      },
      { pause: PAUSE },
      { say: 'It’s Friday. Priya asked for a short update on your week. Managers love these: they find out where you are without a meeting.' },
      {
        code: {
          title: 'Your Friday Update',
          kind: 'write',
          prompt: para(
            'Write your Friday message to Priya. This week you got the app running, fixed the setup steps in the README (PR #214, merged), and started issue #212. You’re waiting on access to the staging server.',
            'Use three short sections: Done, Next and Blocked. Keep it brief.',
          ),
          starter: 'Hi Priya, sorry, this week was kind of slow, still figuring stuff out.',
          tests: [
            { name: 'a Done section', uses: '^\\s*(\\*\\*)?done\\b', flags: 'im' },
            { name: 'a Next section', uses: '^\\s*(\\*\\*)?next\\b', flags: 'im' },
            { name: 'a Blocked section', uses: '^\\s*(\\*\\*)?blocked\\b', flags: 'im' },
            { name: 'links the PR and the issue', uses: '(?=[\\s\\S]*#214)(?=[\\s\\S]*#212)' },
            { name: 'names what you need: staging access', uses: 'staging', flags: 'i' },
            { name: 'no apologizing for being new', lacks: '\\b(sorry|slow|stuff)\\b', flags: 'i' },
            { name: 'between 40 and 140 words', words: [40, 140] },
          ],
          hints: [
            'Open with one line, then three headings on their own lines: Done, Next, Blocked.',
            'Done: the app runs locally; README setup fixed in PR #214 (merged); started #212. Next: finish #212 and open its PR.',
            'Blocked: “I need access to the staging server to test #212. Who can grant it?” A clear ask, with a question mark.',
          ],
          solution: lines(
            'Hi Priya, here is my week.',
            '',
            'Done: the app runs on my laptop. I fixed the setup steps in the README (PR #214, merged). I started issue #212 and found the code for it.',
            '',
            'Next: finish #212 with tests and open its PR by Wednesday.',
            '',
            'Blocked: I need access to the staging server to test #212. Who can grant it?',
            '',
            'Thanks for a great first week.',
          ),
          review: 'A strong update is short and scannable: Done, Next and Blocked. It links its PR and issue, makes one clear ask with a question, and doesn’t apologize for being new.',
          after: 'Short, linked, and the blocker has an ask attached. Priya can fix it with one click. That’s how a new hire earns trust fast.',
        },
      },
      {
        note: {
          prompt: 'Write your own first-week plan for any new team: what you read, in what order, and how you ask for help.',
          example: 'README, CONTRIBUTING, CODEOWNERS, the board, the last ten merged PRs. Run it; fix the docs. Try 15–30 minutes, then ask in the team channel: what I tried, what I expected. Friday: Done, Next, Blocked.',
        },
      },
      { say: 'Next time: Monday’s sprint planning with the product owner — and a teammate who’s away for half of it.' },
    ],
    recap: [
      'Read the map first: README, CONTRIBUTING, CODEOWNERS, the board, and recent merged PRs.',
      'Setup docs are usually stale. Fixing them is a perfect first pull request.',
      'Try for a while, then ask in the open: what you tried, what you expected, what happened.',
      'Never leak a secret or company code — and if you do by accident, tell someone at once.',
    ],
    words: [
      { term: 'onboarding', means: 'Getting a new person set up and productive on a team.' },
      { term: 'CONTRIBUTING.md', means: 'A file in a repo that says how to contribute: branches, commits, reviews and tests.' },
      { term: 'CODEOWNERS', means: 'A GitHub file naming who must review changes to which folders.' },
      { term: 'good first issue', means: 'A label for small, well-described issues that suit someone new to the code.' },
      { term: 'staging', means: 'A copy of the live system where changes are tested before real users see them.' },
      { term: 'revoke', means: 'To cancel a key or password so it no longer works, after it may have leaked.' },
    ],
    homework: {
      deed: 'Get an open-source project running locally and write onboarding notes',
      how: '1. On GitHub, find a small, active, well-known open-source project with a “good first issue” label, in a language you know.\n2. Read its README and CONTRIBUTING file. Look at its last five merged pull requests.\n3. Clone it and follow its setup steps on your own computer. Write down every step that was missing or wrong.\n4. Save your notes as onboarding-notes.md: what you read, what you ran, what broke, how you fixed it.\n5. If a setup step really was wrong, you may open a small PR to fix the docs, following their rules. That part is optional.',
      link: 'https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github',
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: 'se301-11',
    title: 'Sprint Planning with a Product Owner',
    minutes: 13,
    goals: [
      'Run sprint planning around a sprint goal: why, what and how',
      'Work out the team’s capacity when people are away',
      'Push back on a story that isn’t ready, using a Definition of Ready',
    ],
    steps: [
      {
        say: 'Monday at Harborline: sprint planning. Marcus, the product owner, has the backlog in order. Your team is four developers, two-week sprints.',
        board: {
          title: 'Sprint Planning with a Product Owner',
          lines: [
            'SE 301 · On the Job',
            'Start from why: one sprint goal',
            'Plan to this sprint’s capacity, not a normal one',
            'Only take stories that are ready',
          ],
        },
      },
      {
        say: 'The Scrum Guide gives planning three questions. Many teams use them as the agenda.',
        board: {
          title: 'Three Questions',
          lines: [
            'Why is this sprint valuable? → the sprint goal',
            'What can be done? → stories that serve the goal',
            'How will it get done? → first tasks, who starts',
            'Timebox: at most 8 hours for a month-long sprint',
          ],
        },
      },
      { say: 'Shorter sprints get shorter meetings. For two weeks, an hour or two is common. The work is in the backlog refinement done before it.' },
      { say: 'The sprint goal is the heart of it. One sentence about an outcome, not a list of tickets. It tells the team what to protect when things go wrong.' },
      {
        check: {
          ask: 'Which is the best sprint goal?',
          replies: [
            'Finish tickets 201, 204, 207 and 212',
            'Renters with pets can filter listings and book a showing',
            'Work hard and stay focused',
            'Do as many points as possible',
          ],
          right: 1,
          why: 'A good goal names an outcome for users. If ticket 207 turns out huge, the team can still meet the goal another way. A ticket list can only be met or missed.',
        },
      },
      { say: 'Now the numbers. Your velocity is 30 points. But that’s what four people did in ten normal days. This sprint isn’t normal.' },
      {
        say: 'Monday is a holiday, and Dana is on vacation for five days. So plan to the days you really have.',
        board: {
          title: 'Capacity This Sprint',
          code: `normal:  4 people × 10 days = 40 days
holiday: 4 people ×  9 days = 36 days
Dana away 5 days:  36 − 5   = 31 days

capacity = 30 points × 31 ÷ 40
         = 23.25 → plan about 23 points`,
        },
      },
      { say: 'Round down, never up. And leave room: meetings, reviews and the bug that always shows up. Planning to exactly 100 percent means missing.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Capacity Calculator',
          kind: 'js',
          prompt: 'Write `sprintCapacity(velocity, team, sprintDays)`. `velocity` is the team’s usual points in a normal sprint of `sprintDays` working days. `team` lists each person and the days they are away this sprint.\n\nNormal days are `team.length × sprintDays`. Available days are each person’s `sprintDays - daysOff`, added up. Return `velocity × available ÷ normal`, rounded **down**.',
          starter: `const team = [
  { name: 'You', daysOff: 1 },
  { name: 'Dana', daysOff: 6 },
  { name: 'Lee', daysOff: 1 },
  { name: 'Sam', daysOff: 1 },
];

function sprintCapacity(velocity, team, sprintDays) {
  // normal days, available days, then scale velocity
  return velocity;
}

console.log(sprintCapacity(30, team, 10));
`,
          tests: [
            { name: 'this sprint: 23 points', run: 'sprintCapacity(30, team, 10)', expect: 23 },
            { name: 'nobody away: the full velocity', run: "sprintCapacity(30, [{ name: 'A', daysOff: 0 }, { name: 'B', daysOff: 0 }], 10)", expect: 30 },
            { name: 'rounds down', run: "sprintCapacity(20, [{ name: 'A', daysOff: 3 }], 10)", expect: 14 },
            { name: 'one of two away all sprint: half', run: "sprintCapacity(24, [{ name: 'A', daysOff: 10 }, { name: 'B', daysOff: 0 }], 10)", expect: 12 },
          ],
          hints: [
            '`const normal = team.length * sprintDays;`',
            'Add up `sprintDays - p.daysOff` for each person `p` with a loop or `reduce`.',
            '`return Math.floor((velocity * available) / normal);`',
          ],
          solution: `const team = [
  { name: 'You', daysOff: 1 },
  { name: 'Dana', daysOff: 6 },
  { name: 'Lee', daysOff: 1 },
  { name: 'Sam', daysOff: 1 },
];

function sprintCapacity(velocity, team, sprintDays) {
  const normal = team.length * sprintDays;
  let available = 0;
  for (const p of team) available += sprintDays - p.daysOff;
  return Math.floor((velocity * available) / normal);
}

console.log(sprintCapacity(30, team, 10));
`,
          after: 'Twenty-three, not thirty. Plan thirty and the team “fails” a sprint it could never have finished. That’s how morale dies.',
        },
      },
      { say: 'Then Marcus adds one more: “Make search smarter.” No criteria, no design, nobody knows what smarter means. Do you take it?' },
      {
        say: 'Many teams keep a Definition of Ready: what a story needs before it can enter a sprint. Not a law — a useful check.',
        board: {
          title: 'Ready for a Sprint?',
          lines: [
            'Clear who, what and why',
            'Acceptance criteria someone can check',
            'Small enough to finish in a few days',
            'Estimated by the team that will build it',
            'No blocker waiting on another team',
          ],
        },
      },
      { say: 'So you don’t say no. You say: “Let’s not take it this sprint. Can we spend thirty minutes this week turning it into stories we can size?”' },
      {
        check: {
          ask: 'The product owner wants a vague story in the sprint. What’s the most useful reply?',
          replies: [
            '“No. It’s not ready.”',
            '“Sure, we’ll figure it out as we go.”',
            '“Let’s refine it this week, then size it for next sprint.”',
            '“That’s not my job.”',
          ],
          right: 2,
          why: 'It respects the product owner’s priority and protects the sprint. A vague story taken anyway becomes a week of guessing and a missed goal.',
        },
      },
      { say: 'Last step: post the plan where everyone sees it. The goal at the top of the board, and one line in the team channel. Then start.' },
      {
        explain: {
          ask: 'Why plan a sprint to this sprint’s capacity, instead of the usual velocity? And why a sprint goal, not just a list?',
          look: ['capacity', 'away', 'holiday', 'goal', 'outcome'],
          model: 'Velocity comes from normal sprints. With a holiday and someone away, the team has fewer days, so planning the usual amount sets it up to fail. A goal names the outcome, so when something goes wrong the team knows what to protect and can meet it another way.',
        },
      },
      { say: 'Next time: Friday afternoon, the checkout breaks in production. What a team does in the first hour, and the day after.' },
    ],
    recap: [
      'Planning answers why (the sprint goal), what (stories that serve it) and how (the first tasks).',
      'A good sprint goal names an outcome for users, not a list of tickets.',
      'Scale velocity to the days people really have, round down, and leave room.',
      'Don’t take stories that aren’t ready. Offer to refine them instead.',
    ],
    words: [
      { term: 'product owner', means: 'In Scrum, the person who orders the backlog and decides what’s most valuable next.' },
      { term: 'sprint goal', means: 'One sentence about the outcome a sprint is for.' },
      { term: 'sprint planning', means: 'The meeting at the start of a sprint: the goal, the stories, and how to begin.' },
      { term: 'backlog refinement', means: 'Regular time spent clarifying, splitting and sizing stories before planning.' },
      { term: 'Definition of Ready', means: 'A team’s checklist for whether a story is clear enough to enter a sprint.' },
      { term: 'Scrum Guide', means: 'The short official description of Scrum, free at scrumguides.org.' },
    ],
    homework: {
      deed: 'Interview someone on a team about how they plan their work',
      how: '1. Find someone who works on a team — any field: software, a hospital, a restaurant, a school. A friend or family member is perfect.\n2. Ask for 15 minutes. Questions: How do you decide what to work on each week? What happens when plans change mid-week? How do you handle someone being away? What would you change?\n3. Take notes while you listen. Don’t argue for Scrum — learn how they really do it.\n4. Write a half-page summary: their process, what works, and one idea from this class that might help them.\n5. Send them a thank-you message.',
      link: 'https://scrumguides.org/scrum-guide.html',
    },
  },
  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: 'se301-12',
    title: 'When Production Breaks',
    minutes: 14,
    goals: [
      'Handle the first hour of an incident: declare it, take roles, stop the harm',
      'Roll back first and find the root cause after',
      'Write a blameless postmortem with a timeline and owned action items',
    ],
    steps: [
      {
        say: 'Friday, 4:40 in the afternoon. A deploy went out at 4:15. Now an alert fires: checkout errors are up from almost none to one in five.',
        board: {
          title: 'When Production Breaks',
          lines: [
            'SE 301 · On the Job',
            'Declare it, take roles, talk in one place',
            'Stop the harm first: roll back, revert, flag off',
            'Blameless postmortem: learn, and fix the system',
          ],
        },
      },
      { say: 'Real users can’t pay. Every minute costs the company money and trust. This is an incident, and teams handle it the same way every time.' },
      {
        say: 'Here’s the first hour, roughly as most companies run it.',
        board: {
          title: 'The First Hour',
          lines: [
            'Declare it: open one incident channel',
            'Roles: incident commander, fixer, communicator',
            'Mitigate first: roll back, revert, turn a flag off',
            'Update customers on the status page, honestly',
            'Root cause later, once users are safe',
          ],
        },
      },
      { say: 'The incident commander doesn’t fix anything. They coordinate: who’s doing what, what we know, when the next update is. Someone has to.' },
      { say: 'The communicator keeps the status page and support team informed. That frees the fixers to think without twenty people asking “any news?”' },
      {
        check: {
          ask: 'Checkout errors started right after the 4:15 deploy. What’s the first move?',
          replies: [
            'Find the exact bug, then ship a fix',
            'Roll back the 4:15 deploy, then investigate',
            'Wait until Monday when everyone is in',
            'Restart every server and hope',
          ],
          right: 1,
          why: 'The timing points at the deploy, and a rollback is fast and well tested. Users can pay again within minutes; finding the exact bug can take hours, so do it after.',
        },
      },
      { say: 'This is why small PRs, feature flags and easy reverts matter so much. They’re what make a ten-minute rollback possible.' },
      {
        say: 'Companies rank incidents by severity. Each company writes its own levels; most look something like this.',
        board: {
          title: 'Severity',
          lines: [
            'SEV1: a core feature is down for most users',
            'SEV2: a major feature broken for some users',
            'SEV3: minor, and a workaround exists',
            'Higher severity: more people, faster updates',
          ],
        },
      },
      { say: 'If personal data may have been exposed, bring in security and legal at once. In the U.S., state laws can require telling the people affected.' },
      { pause: PAUSE },
      { say: 'At 4:58 the rollback finishes and errors drop to normal. The fire is out. On Monday comes the part that makes the team better: the postmortem.' },
      {
        say: 'A postmortem is a short document, written within a few days, while people still remember.',
        board: {
          title: 'A Blameless Postmortem',
          lines: [
            'Summary and impact: who was hurt, how long',
            'Timeline, with exact times',
            'Contributing factors — not a culprit',
            'What went well, and what didn’t',
            'Action items, each with an owner and a date',
          ],
        },
      },
      { say: 'Blameless means you ask what let the mistake through. A tired engineer will always exist. A missing test or an unwatched alert can be fixed.' },
      {
        check: {
          ask: 'Which line belongs in a blameless postmortem?',
          replies: [
            'Sam was careless and broke checkout.',
            'No test covered saved cards, so the bug passed CI.',
            'This must never happen again.',
            'We need to be more careful.',
          ],
          right: 1,
          why: 'It names a gap in the system that an action item can close: add the test. Blaming Sam, or vowing to “be careful”, changes nothing about how the next bug gets through.',
        },
      },
      {
        code: {
          title: 'Write the Postmortem Summary',
          kind: 'write',
          prompt: para(
            'Write the top of the postmortem. Facts: the 4:15 deploy changed saved-card payments; at 4:40 an alert fired; at 4:47 the team rolled back; at 4:58 errors were normal. About one in five checkouts failed for 43 minutes. No test covered saved cards.',
            'Write an Impact line, a Timeline with at least three times, a Contributing factors line, and at least two Action items, each with an owner and a date.',
          ),
          starter: 'Sam broke checkout on Friday. Everyone needs to be more careful from now on.',
          tests: [
            { name: 'an Impact line', uses: '^\\s*(#+\\s*)?impact\\b', flags: 'im' },
            { name: 'a Timeline', uses: '^\\s*(#+\\s*)?timeline\\b', flags: 'im' },
            { name: 'at least three times like 4:40', count: '\\b\\d{1,2}:\\d{2}\\b', min: 3 },
            { name: 'contributing factors, not a culprit', uses: 'contributing factor', flags: 'i' },
            { name: 'action items', uses: '^\\s*(#+\\s*)?action items?\\b', flags: 'im' },
            { name: 'action items have owners', count: '\\bowner\\b', min: 2, flags: 'i' },
            { name: 'no blame, no “be more careful”', lacks: '(\\bcareless|\\bblame|more careful|\\bfault\\b)', flags: 'i' },
            { name: 'between 60 and 220 words', words: [60, 220] },
          ],
          hints: [
            'Impact: about 20% of checkouts failed for 43 minutes, from 4:15 to 4:58.',
            'Timeline lines like: 4:15 deploy with the saved-card change. 4:40 alert fires. 4:47 rollback started. 4:58 errors back to normal.',
            'Contributing factors: no test covered saved cards. Action items: “Add tests for saved-card payments. Owner: Sam. Due: Wednesday.” and one more, with its own owner and date.',
          ],
          solution: lines(
            'Impact: about one in five checkouts failed for 43 minutes on Friday, from 4:15 to 4:58 pm. Customers saw an error and were not charged.',
            '',
            'Timeline',
            '4:15 Deploy with a change to saved-card payments.',
            '4:40 Alert: checkout errors up to 20%. Incident declared.',
            '4:47 Rollback of the 4:15 deploy started.',
            '4:58 Errors back to normal. Status page updated.',
            '',
            'Contributing factors: no test covered payments with a saved card, so CI passed. The alert fired 25 minutes after errors began.',
            '',
            'Action items',
            '- Add tests for saved-card payments. Owner: Sam. Due: Wednesday.',
            '- Alert when checkout errors pass 5% for 5 minutes. Owner: Dana. Due: Friday.',
          ),
          review: 'A strong postmortem summary states the impact in numbers, gives a timeline with exact times, names contributing factors in the system (not a person), and ends with specific action items that each have an owner and a date.',
          after: 'Two action items, two owners, two dates. Next time this kind of bug gets caught by CI, or noticed in five minutes instead of twenty-five.',
        },
      },
      {
        explain: {
          ask: 'Why do teams roll back first and look for the root cause later? And why keep postmortems blameless?',
          look: ['users', 'minutes', 'roll back', 'system', 'honest'],
          model: 'Rolling back stops the harm to users in minutes, while finding the real bug can take hours. Blameless postmortems keep people honest: if mistakes get punished, people hide them, and the team never fixes the gaps in the system that let them through.',
        },
      },
      { say: 'Next time: mid-sprint, your manager asks for something extra by Friday. How to answer honestly — and the status update that keeps everyone calm.' },
    ],
    recap: [
      'An incident: one channel, clear roles, and regular honest updates.',
      'Stop the harm first — roll back, revert or turn a flag off. Find the root cause after.',
      'If personal data may be exposed, security and legal join at once.',
      'Blameless postmortems: impact, timeline, contributing factors, and action items with owners and dates.',
    ],
    words: [
      { term: 'incident', means: 'Something in production hurting users that the team must respond to now.' },
      { term: 'incident commander', means: 'The person who coordinates an incident: roles, updates and decisions, not the fix itself.' },
      { term: 'rollback', means: 'Putting the previous working version back into production.' },
      { term: 'mitigation', means: 'Stopping or reducing the harm, even before the real cause is fixed.' },
      { term: 'status page', means: 'A public page where a company tells customers what is broken and when it’s fixed.' },
      { term: 'postmortem', means: 'A written review after an incident: what happened, why, and what will change.' },
    ],
    homework: {
      deed: 'Read a real public postmortem and write a one-page summary of it',
      how: '1. Many companies publish their postmortems. Search for “postmortem” or “incident report” on the engineering blog of a company you know, or read the example in the Google SRE book chapter linked below.\n2. Read one all the way through.\n3. Write one page: the impact, a short timeline, the contributing factors, and the action items.\n4. Add two lines of your own: one thing they did well, and one question you would have asked.\n5. Then write a five-line plan for your own project: “If my site breaks, I will…” — how you’d notice, roll back, and tell users.',
      link: 'https://sre.google/sre-book/postmortem-culture/',
    },
  },

  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: 'se301-13',
    title: 'Status Updates and Changing Plans',
    minutes: 13,
    goals: [
      'Answer a mid-sprint request with honest options, not a silent yes',
      'Give a status update that says green, yellow or red, and means it',
      'Raise bad news early, with a plan and a clear ask',
    ],
    steps: [
      {
        say: 'Wednesday, mid-sprint. Priya messages: “Sales promised a client CSV export for Friday’s demo. Can you add it?” Your sprint is already full.',
        board: {
          title: 'Status Updates and Changing Plans',
          lines: [
            'SE 301 · On the Job',
            'Never a silent yes: give options',
            'Status: green, yellow or red — honestly',
            'Bad news early, with a plan and an ask',
          ],
        },
      },
      { say: 'This happens every week at every company. How you answer it decides whether people trust your estimates. There are three bad answers.' },
      { say: 'One: “Sure!” — then work nights, skip the tests, and still miss. Two: “No, the sprint is locked.” Three: say nothing, and hope.' },
      { say: 'Here’s the thing to remember. When the date is fixed and the people are fixed, the only thing left that can change is the scope.' },
      {
        say: 'So you answer with options, and let the person who owns the priorities choose.',
        board: {
          title: 'Three Honest Options',
          lines: [
            'Swap: add it, and drop something the same size',
            'Shrink: a smaller version by Friday',
            'Move: the full version next sprint',
            'The product owner chooses — you give the facts',
          ],
        },
      },
      { say: 'A smaller version is often the winner. Maybe the demo needs one button that downloads today’s listings, not every filter and date range.' },
      {
        check: {
          ask: 'Your sprint is full and a new urgent request arrives. Which reply is best?',
          replies: [
            '“Sure, I’ll get it done.”',
            '“A simple version by Friday if we move the map view to next sprint. Okay?”',
            '“No. The sprint is locked.”',
            'Say nothing and start on it tonight',
          ],
          right: 1,
          why: 'It says yes to the need, names the real cost, and asks the right person to decide. A silent yes hides the cost until it bites; a flat no ignores a real business need.',
        },
      },
      { say: 'And never pay for it in quality. Skipping tests to hit a date is borrowing at a terrible rate. The bill comes later, usually in production.' },
      { pause: PAUSE },
      {
        say: 'Now the status update itself. Many teams use three colors. They only work if they’re honest.',
        board: {
          title: 'Green, Yellow, Red',
          lines: [
            'Green: on track, nothing needed',
            'Yellow: at risk — here’s my plan',
            'Red: will miss — a decision is needed',
            'Bad news early is cheap. Late, it’s expensive.',
          ],
        },
      },
      { say: 'There’s a name for the classic failure: a watermelon project. Green on the outside, red inside. Every report says fine, until the week it isn’t.' },
      { say: 'Yellow isn’t a failure. It’s the most useful color there is. It gives your manager time to help while help still works.' },
      {
        say: 'A good update has the same parts every time, so people can read it in thirty seconds.',
        board: {
          title: 'A Status Update',
          code: `Status: YELLOW
Done: pet filter merged (#212)
Next: showing booking, PR by Thu
Risk: payment sandbox is down since
  Tue; booking can't be tested yet
Ask: can someone chase the vendor?`,
        },
      },
      {
        check: {
          ask: 'You learn on Tuesday that your feature will probably miss Friday. When do you say so?',
          replies: [
            'Friday, if it really misses',
            'Today, with what’s at risk and a plan',
            'Only if someone asks',
            'After the sprint, in the retro',
          ],
          right: 1,
          why: 'Told on Tuesday, the team can cut scope, move help or warn the client. Told on Friday, there are no good options left. Early bad news is a gift.',
        },
      },
      {
        code: {
          title: 'Reply to Priya',
          kind: 'write',
          prompt: para(
            'Reply to Priya’s request for CSV export by Friday. Your sprint is full; the map view (5 points) hasn’t started. A simple export of today’s listings would take about a day. A full export with filters is about 8 points.',
            'Start with a status (green, yellow or red), give at least two options with their cost, and end by asking her to choose.',
          ),
          starter: 'Sure, no problem! I’ll get it done by Friday.',
          tests: [
            { name: 'starts with a status color', uses: '^\\s*(status:?\\s*)?(green|yellow|red)\\b', flags: 'i' },
            { name: 'mentions Friday', uses: '\\bfriday\\b', flags: 'i' },
            { name: 'offers a smaller or simple version', uses: '\\b(simple|smaller|basic)\\b', flags: 'i' },
            { name: 'names the trade: the map view or next sprint', uses: '(map view|next sprint)', flags: 'i' },
            { name: 'asks her to choose', uses: '\\?' },
            { name: 'no silent yes', lacks: '(no problem|sure thing|^\\s*sure\\b)', flags: 'im' },
            { name: 'between 50 and 170 words', words: [50, 170] },
          ],
          hints: [
            'First line: “Status: yellow — the sprint is full, but there are options.”',
            'Option A: a simple CSV of today’s listings by Friday, if the map view moves to next sprint. Option B: the full export with filters next sprint.',
            'End with a question: “Which would you like? I can start on A today.”',
          ],
          solution: lines(
            'Status: yellow. The sprint is full, but we can still help the demo.',
            '',
            'Option A: a simple CSV export of today’s listings by Friday. It takes about a day, so the map view (5 points, not started) moves to next sprint.',
            'Option B: the full export with filters (about 8 points) next sprint, and the demo shows a mockup.',
            '',
            'I would pick A: the client sees a real download, and we lose nothing that was promised. Which would you like? I can start on A today.',
          ),
          review: 'A strong reply leads with an honest status, gives two or more concrete options with their costs (what moves, how long), recommends one, and ends with a clear question so the decision belongs to the right person.',
          after: 'Priya can forward that to Sales as it is, and decide in a minute. You protected the sprint and still helped.',
        },
      },
      {
        note: {
          prompt: 'Write your own script for an urgent mid-sprint request, and the four parts of your status update.',
          example: 'Thank them, then: status color, two options with costs (swap, shrink, move), my recommendation, “Which would you like?” Update: Status, Done, Next, Risk, Ask.',
        },
      },
      { say: 'That’s unit three. Next: your own project. Four lessons, one real sprint on your own work — planned, built, checked and shown off.' },
    ],
    recap: [
      'Date and people fixed? Then scope is what changes. Offer swap, shrink or move.',
      'The product owner chooses; you give honest costs. Never pay with skipped tests.',
      'Green, yellow, red — and yellow early is the most useful color there is.',
      'A status update: status, done, next, risk, ask. Readable in thirty seconds.',
    ],
    words: [
      { term: 'scope', means: 'How much is being built: which features, and how complete.' },
      { term: 'scope creep', means: 'Work quietly growing beyond what was planned, one extra request at a time.' },
      { term: 'stakeholder', means: 'Anyone who cares about the result: a manager, a client, sales, users.' },
      { term: 'RAG status', means: 'Red, amber (yellow) or green: a quick signal of whether work is on track.' },
      { term: 'watermelon project', means: 'One reported green on the outside while it is really red inside.' },
      { term: 'technical debt', means: 'Shortcuts in code that save time now and cost more time later.' },
    ],
    homework: {
      deed: 'Send a real status update: status, done, next, risk and ask',
      how: '1. Pick something real you’re working on: a project for this class, a job, a school task, a club, a home project.\n2. Pick who should hear about it: a manager, a teacher, a teammate, a client, or a friend you’re building with.\n3. Write the update: Status (green, yellow or red, honestly), Done, Next, Risk, Ask. Under 120 words.\n4. If it’s yellow or red, add two options and say which you’d choose.\n5. Send it. Save a copy, and note their reply when it comes.',
    },
  },
  // ═══════════════════════ UNIT 4 · YOUR PROJECT ═══════════════════════
  // One real project over four lessons: a one-week sprint on his own work, in
  // a public GitHub repo — planned (14), built (15), checked (16), shown (17).

  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: 'se301-14',
    title: 'Your Project: Plan the Sprint',
    minutes: 13,
    goals: [
      'Choose a real project small enough for one honest one-week sprint',
      'Set up a repo the way a team would: protected main, a board, a PR template',
      'Write a sprint goal and a backlog of ready, sized issues',
    ],
    steps: [
      {
        say: 'Unit four is yours. One real project, run as one real sprint. By the end you’ll have a repo that shows every habit from this class.',
        board: {
          title: 'Your Project: Plan the Sprint',
          lines: [
            'SE 301 · Your Project',
            '14 plan · 15 build · 16 check · 17 show',
            'One week, one sprint goal, a handful of issues',
            'Everything in a public GitHub repo',
          ],
        },
      },
      { say: 'Four lessons, four steps: plan it today, build it next, check and improve it, then finish and show it. Each homework is that step, in real life.' },
      {
        say: 'First, pick the project. The right size matters more than the right idea.',
        board: {
          title: 'Pick a Project That Fits',
          lines: [
            'Something real that you, or someone, will use',
            'Small: three to six issues in one week',
            'An old project to improve is perfect',
            'A partner if you can find one; solo works too',
          ],
        },
      },
      { say: 'Ideas: the project from an earlier class, with three features it’s missing. A page for a club or a family event. A tool for a chore you hate.' },
      { say: 'A partner makes it real: a friend learning to code reviews your PRs, you review theirs. Solo? You play product owner, developer and reviewer.' },
      {
        check: {
          ask: 'Which project fits a one-week sprint best?',
          replies: [
            'A social network with chat, video and payments',
            'Add search, sorting and a dark mode to my recipe page',
            'Learn three new languages, then decide',
            'Rewrite my whole portfolio in a new framework',
          ],
          right: 1,
          why: 'Three small features on something that already runs: each one can be an issue, a branch and a PR, and all of it can be done and shown in a week.',
        },
      },
      {
        say: 'Next, set up the repo the way a team would. It takes twenty minutes, and every step is one you’ve learned.',
        board: {
          title: 'Set Up the Repo',
          code: `README.md        what it is, how to run it
CONTRIBUTING.md  branches, PRs, your DoD
.github/
  pull_request_template.md
Settings → Branches (or Rules):
  require a pull request on main
Projects board:
  To Do | Doing (max 2) | Review | Done`,
        },
      },
      { say: 'The PR template is a file GitHub copies into every new pull request. Put your three headings in it: What, Why, How to test.' },
      { say: 'Protecting main is free on a public repo. Use a ruleset with nobody on its bypass list, and even you can’t push to main by accident.' },
      { say: 'On the board, set a limit of two on Doing. GitHub Projects lets you set a column limit, and shows when you go over it.' },
      {
        check: {
          ask: 'You work alone. Why still require pull requests on main?',
          replies: [
            'GitHub charges less for it',
            'Each change gets a description, a diff you reread, and CI checks before it lands',
            'It makes the repo private',
            'There’s no reason when you work alone',
          ],
          right: 1,
          why: 'A PR makes you stop, read your own diff and run the checks. It also leaves a record a future teammate or employer can read: what changed, and why.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Last, the plan itself. It goes in one file in the repo, SPRINT.md, so anyone can see what you set out to do.',
        board: {
          title: 'The Sprint Plan',
          lines: [
            'Sprint goal: one sentence, an outcome',
            'Backlog: three to six issues, in order',
            'Each with acceptance criteria, sized in points',
            'Dates: start, a mid-sprint check, demo day',
          ],
        },
      },
      { say: 'Use what you learned. Split anything over a 5. Plan below your guess of velocity: about ten points for a first solo week is plenty.' },
      {
        code: {
          title: 'Write SPRINT.md',
          kind: 'write',
          prompt: para(
            'Write the sprint plan for your project (or for “add search, sorting and dark mode to my recipe page”).',
            'Give a Sprint goal line, at least three numbered issues each with its points, one Given, When, Then criterion, and the date of your demo.',
          ),
          starter: lines('Sprint goal:', '', 'Issues:', '1.', '', 'Demo:'),
          tests: [
            { name: 'a sprint goal, written out', uses: 'sprint goal:\\s*\\S.{15,}', flags: 'i' },
            { name: 'at least three numbered issues', count: '^\\s*\\d+[.)]\\s+\\S', min: 3, flags: 'm' },
            { name: 'each sized in points', count: '\\b\\d+\\s*(points?|pts)\\b', min: 3, flags: 'i' },
            { name: 'a Given, When, Then criterion', uses: '(?=[\\s\\S]*\\bgiven\\b)(?=[\\s\\S]*\\bwhen\\b)(?=[\\s\\S]*\\bthen\\b)', flags: 'i' },
            { name: 'a demo day', uses: 'demo\\b.*\\S', flags: 'i' },
            { name: 'between 50 and 200 words', words: [50, 200] },
          ],
          hints: [
            'The goal is an outcome: “Sprint goal: a cook can find any recipe in seconds, day or night.”',
            'Issues, numbered, each with points: “1. Search recipes by name — 3 points”. Three to six of them, the most important first.',
            'Under the first issue: “Given ten recipes, when I type ‘soup’, then only soups appear.” Then: “Demo: Sunday, May 17.”',
          ],
          solution: lines(
            'Sprint goal: a cook can find any recipe on my recipe page in seconds, day or night.',
            '',
            'Issues, in order:',
            '1. Search recipes by name — 3 points.',
            '   Given ten recipes, when I type “soup”, then only soups appear.',
            '2. Sort by cooking time — 2 points.',
            '3. Dark mode that follows the system setting — 3 points.',
            '4. Fix the broken photo on mobile — 1 point.',
            '',
            'Total: 9 points, under my guess of 10.',
            'Start: Monday. Mid-sprint check: Thursday. Demo: Sunday.',
          ),
          review: 'A strong sprint plan has a one-sentence outcome goal, three to six small issues in priority order with points, at least one checkable Given, When, Then criterion, a total under the guessed velocity, and dates for the check and the demo.',
          after: 'That’s a real sprint plan. Most teams’ plans look just like it, only with more names on them.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one line, your sprint goal, and the date of your demo. Who will you show it to?',
          example: 'Recipe page: search, sort and dark mode. Goal: a cook finds any recipe in seconds. Demo on Sunday, to my sister, who uses it.',
        },
      },
      { say: 'Next time: build it — one issue, one branch, one small pull request at a time, with a standup each day.' },
    ],
    recap: [
      'Pick a small, real project: three to six issues that fit in one week.',
      'Set up like a team: README, CONTRIBUTING, a PR template, protected main, a board with a WIP limit.',
      'Write SPRINT.md: an outcome goal, ordered and sized issues with criteria, and dates.',
      'Plan below your guessed velocity. A first week finishes less than you think.',
    ],
    words: [
      { term: 'PR template', means: 'A file in .github that GitHub copies into every new pull request’s description.' },
      { term: 'branch protection', means: 'A GitHub rule that guards a branch, such as requiring a pull request before merging.' },
      { term: 'GitHub Projects', means: 'GitHub’s free planning tool: boards and tables built from a repo’s issues.' },
      { term: 'column limit', means: 'A WIP limit set on a board column, so it shows when too much is in it.' },
      { term: 'demo day', means: 'The day the sprint’s work is shown to the people it’s for.' },
    ],
    homework: {
      deed: 'Set up my project repo and write its sprint plan in SPRINT.md',
      how: '1. Choose your project and, if you can, a partner. Make (or reuse) a public GitHub repo for it.\n2. Add README.md, a short CONTRIBUTING.md with your branch and PR rules and your Definition of Done, and .github/pull_request_template.md with What, Why and How to test.\n3. In Settings → Rules, add a ruleset for main that requires a pull request before merging, with nobody on the bypass list.\n4. Create a GitHub Projects board: To Do, Doing (limit 2), Review, Done.\n5. Open three to six issues with acceptance criteria and points, and put them on the board in order.\n6. Commit SPRINT.md with your goal, issues, total and dates — through a pull request, of course.',
      link: 'https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository',
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: 'se301-15',
    title: 'Your Project: Build in Small Slices',
    minutes: 13,
    goals: [
      'Build each issue on its own branch, as a small pull request that closes it',
      'Keep a short daily standup log, and act on what it tells you',
      'Automate a check that keeps your pull requests consistent',
    ],
    steps: [
      {
        say: 'Build week. You have a goal, a board and a backlog. Now the rhythm: one issue, one branch, one small pull request, again and again.',
        board: {
          title: 'Your Project: Build in Small Slices',
          lines: [
            'SE 301 · Your Project',
            'One issue → one branch → one small PR',
            'Slice thin: each PR works on its own',
            'A standup with yourself, every day',
          ],
        },
      },
      {
        say: 'Here’s the loop for each issue. You know every piece already. The skill now is doing it every time, even when nobody’s watching.',
        board: {
          title: 'One Issue, One Slice',
          lines: [
            'Move the card to Doing — only then start',
            'Branch named for the issue: 3-search-recipes',
            'Small commits; push early, open the PR early',
            'Closes #3 in the PR, and the template filled in',
            'Merge, delete the branch, card to Done',
          ],
        },
      },
      { say: 'Slice thin. A search box that finds names, merged on Tuesday, beats a search with filters and suggestions still on a branch on Friday.' },
      { say: 'Tests go in the same PR as the code they cover. Not in a later “add tests” PR. That one never seems to happen.' },
      { say: 'Open the pull request early, marked as a draft. GitHub has a button for it. CI runs from the first push, and you see the diff growing.' },
      {
        check: {
          ask: 'Your search issue is half done on Thursday. What’s the better slice to merge first?',
          replies: [
            'Nothing until search, filters and suggestions all work',
            'A plain search by name that works, with its tests',
            'The CSS for a search box with no code behind it',
            'Everything at once in one big PR on Sunday',
          ],
          right: 1,
          why: 'A thin slice that works end to end is real value, merged and safe. The extras can come as their own PRs, and if time runs out, what’s merged still works.',
        },
      },
      {
        say: 'Every day, before you code, a two-minute standup with yourself. Write it down in the repo or your notebook.',
        board: {
          title: 'Standup Log',
          code: `## Tue
Yesterday: #3 search box; PR #7 open
Today: #3 tests, review PR #7, merge
Blocked: no

## Wed
Yesterday: merged #7 (closes #3)
Today: #4 sort by cooking time
Blocked: unsure how to sort "1 h 20 min"`,
        },
      },
      { say: 'Read it like a teammate would. The same task three days running? It’s too big, or you’re stuck. Split it, or ask someone.' },
      {
        say: 'Working alone, the review is the hard part. Review your own PR after a break — the next morning is best — on GitHub, not in your editor.',
        board: {
          title: 'When You Work Alone',
          lines: [
            'Review your own PR after a break',
            'Read the diff on GitHub, not in your editor',
            'Trade one review a day with a partner if you can',
            'Let the template and CI do the routine checking',
          ],
        },
      },
      { say: 'Fresh eyes on the diff catch what tired ones skipped. If you have a partner, trade one review a day. It’s the best practice there is.' },
      { say: 'Then merge, delete the branch and move the card. Your board should always tell the truth, even when you’re the only one reading it.' },
      {
        check: {
          ask: 'Your standup says “Today: #4 sort” for the third day in a row. What does it tell you?',
          replies: [
            'Nothing — some tasks are just long',
            'The task is too big or you’re stuck: split it or ask for help',
            'You should start #5 alongside it',
            'Stop writing the standup log',
          ],
          right: 1,
          why: 'That’s what a standup is for: spotting stuck work early. Starting another item only raises your WIP; splitting the task or asking gets it moving.',
        },
      },
      { pause: PAUSE },
      { say: 'Teams don’t check every PR description by hand. A bot does it in CI. Write the heart of one for your own repo.' },
      {
        code: {
          title: 'The PR Checker',
          kind: 'js',
          prompt: 'Write `checkPr(pr)`. `pr` has a `title` and a `body`. Return a list of problems, in this order (an empty list means it passes):\n\n- `\'vague title\'` if the title is only one of `VAGUE` (ignore case and spaces at the ends)\n- `\'long title\'` if the title is over 72 characters\n- `\'no linked issue\'` if the body has no `Closes #` followed by a number\n- `\'no test steps\'` if the body doesn’t contain `How to test` (ignore case)',
          starter: `const VAGUE = ['update', 'updates', 'fix', 'fixes', 'changes', 'wip', 'stuff'];

function checkPr(pr) {
  const problems = [];
  // four checks, in order
  return problems;
}

console.log(checkPr({ title: 'Fix', body: 'stuff' }).length);
console.log(checkPr({
  title: 'Add search by recipe name',
  body: 'Closes #3\\n\\n## How to test\\n1. Type soup',
}).length);
`,
          tests: [
            { name: 'a bad PR has three problems', run: "checkPr({ title: 'Fix', body: 'stuff' })", expect: ['vague title', 'no linked issue', 'no test steps'] },
            { name: 'a good PR has none', run: "checkPr({ title: 'Add search by recipe name', body: 'Closes #3\\n\\n## How to test\\n1. Type soup' })", expect: [] },
            { name: 'a vague title with spaces and capitals', run: "checkPr({ title: '  WIP ', body: 'Closes #9. How to test: run it' })", expect: ['vague title'] },
            { name: 'a title over 72 characters', run: "checkPr({ title: 'x'.repeat(73), body: 'Closes #1 how to test' })", expect: ['long title'] },
            { name: 'Closes needs an issue number', run: "checkPr({ title: 'Add sorting', body: 'Closes # soon. How to test: click' })", expect: ['no linked issue'] },
            { name: 'prints 3, then 0', logs: ['3', '0'] },
          ],
          hints: [
            '`if (VAGUE.includes(pr.title.trim().toLowerCase())) problems.push(\'vague title\');` and `if (pr.title.length > 72) …`',
            'A regular expression finds the issue link: `/closes #\\d+/i.test(pr.body)`.',
            'Last: `if (!pr.body.toLowerCase().includes(\'how to test\')) problems.push(\'no test steps\');`',
          ],
          solution: `const VAGUE = ['update', 'updates', 'fix', 'fixes', 'changes', 'wip', 'stuff'];

function checkPr(pr) {
  const problems = [];
  if (VAGUE.includes(pr.title.trim().toLowerCase())) problems.push('vague title');
  if (pr.title.length > 72) problems.push('long title');
  if (!/closes #\\d+/i.test(pr.body)) problems.push('no linked issue');
  if (!pr.body.toLowerCase().includes('how to test')) problems.push('no test steps');
  return problems;
}

console.log(checkPr({ title: 'Fix', body: 'stuff' }).length);
console.log(checkPr({
  title: 'Add search by recipe name',
  body: 'Closes #3\\n\\n## How to test\\n1. Type soup',
}).length);
`,
          after: 'Run something like that in a GitHub Action and every PR gets checked before a human looks. Teams do exactly this.',
        },
      },
      {
        explain: {
          ask: 'Why build in thin slices that each merge on their own, instead of one big branch merged at the end of the week?',
          look: ['works', 'merged', 'small', 'review', 'time'],
          model: 'Each thin slice works end to end and is merged, so it’s real value and safe on main. Small PRs are easy to review and undo. And if the week runs out, what’s merged still works, instead of a big branch that isn’t finished.',
        },
      },
      { say: 'Next time: check and improve — CI on every pull request, your work against your Definition of Done, and an honest mid-sprint look.' },
    ],
    recap: [
      'One issue, one branch, one small PR that says Closes #N. Merge, delete, move the card.',
      'Slice thin: a small thing that works, merged, beats a big thing still on a branch.',
      'A daily standup log shows stuck work. Same task three days? Split it or ask.',
      'Review your own PR the next morning, on GitHub — or trade reviews with a partner.',
    ],
    words: [
      { term: 'vertical slice', means: 'A thin piece of a feature that works end to end, from screen to data.' },
      { term: 'draft pull request', means: 'A PR marked not ready for review yet, so CI runs and the work can be seen early.' },
      { term: 'standup log', means: 'A short daily note: yesterday, today, and anything blocking you.' },
      { term: 'linked issue', means: 'An issue a PR closes on merge, by writing Closes #N in its description.' },
      { term: 'bot', means: 'A program that does a routine job on a repo, like checking every new PR.' },
    ],
    homework: {
      deed: 'Ship two issues of my project as small PRs, with a daily standup log',
      how: '1. Take the top issue from To Do. Move it to Doing.\n2. git switch main, git pull, then git switch -c with the issue number in the name.\n3. Build the thinnest slice that works. Commit small; push; open a draft PR with the template filled in and “Closes #N”.\n4. Mark it ready. Review it yourself after a break (or ask your partner), then merge and delete the branch.\n5. Do the same for a second issue.\n6. Each day, write three lines in STANDUP.md or your notebook: Yesterday, Today, Blocked.',
      link: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue',
    },
  },
  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: 'se301-16',
    title: 'Your Project: Check and Improve',
    minutes: 13,
    goals: [
      'Add a CI workflow that runs your tests on every pull request',
      'Check each finished issue against its criteria and your Definition of Done',
      'Hold a mid-sprint check: read your board, and cut scope honestly',
    ],
    steps: [
      {
        say: 'Middle of the sprint. A few PRs are merged. Today you stop building for an hour and check: is it really done, and are you on track?',
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'SE 301 · Your Project',
            'A robot teammate: CI on every pull request',
            'Done means your Definition of Done',
            'Mid-sprint check: on track, or cut scope now',
          ],
        },
      },
      { say: 'First, the robot teammate from lesson two. Your repo gets its own CI. On GitHub, that’s GitHub Actions: one small file.' },
      {
        say: 'Here is a complete workflow for a Node project. It runs on every push and every pull request.',
        board: {
          title: '.github/workflows/ci.yml',
          code: `name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
      - run: npm ci
      - run: npm test`,
        },
      },
      { say: 'Read it top down. On any push or PR: start a fresh Linux machine, check out the code, install Node, install the locked packages, run the tests.' },
      { say: 'No package.json? Node has a test runner built in: node --test. A plain web page? Even a check that the HTML is valid is a good start.' },
      { say: 'Actions is free for public repositories, and private ones get free minutes each month. Then, in your rule for main, require the check to pass.' },
      {
        check: {
          ask: 'CI fails on your PR, but the tests pass on your laptop. What’s the most likely story?',
          replies: [
            'GitHub is broken',
            'Something on your laptop isn’t in the repo: a file, a package or a setting',
            'CI always fails the first time',
            'The tests are fine; merge anyway',
          ],
          right: 1,
          why: 'CI starts from a clean machine with only what’s committed. A missing file, an uncommitted package-lock change or a local setting is the usual cause. That’s exactly what CI is for.',
        },
      },
      {
        say: 'Next, check the work you called done. Open each closed issue and test it against two lists.',
        board: {
          title: 'Is It Really Done?',
          lines: [
            'Its acceptance criteria: try each one by hand',
            'Your DONE.md: reviewed, tested, merged, docs',
            'Try the edges: empty, huge, on a phone',
            'Fails? Reopen it, or file a bug. Be honest.',
          ],
        },
      },
      { say: 'This is the review habit from lesson six, turned on yourself. Boundaries first. An empty search box. A recipe with no photo. A tiny screen.' },
      { pause: PAUSE },
      {
        say: 'Then the mid-sprint check. Fifteen minutes with your board and your standup log.',
        board: {
          title: 'Mid-Sprint Check',
          lines: [
            'Points done vs. the ideal line: ahead or behind?',
            'Anything in Doing for days? What is it waiting on?',
            'Behind? Cut the last issue now, not on demo day',
            'One small change to how you work, starting today',
          ],
        },
      },
      { say: 'Cutting scope isn’t failing. It’s steering. The goal was an outcome; maybe two issues meet it, and the third becomes next sprint’s.' },
      { say: 'Write the decision down in SPRINT.md, with the reason. Then your demo starts from the truth, and nobody is surprised on Sunday.' },
      {
        check: {
          ask: 'Thursday: 4 of 9 points done, and the demo is Sunday. The last issue is dark mode, 3 points. What do you do?',
          replies: [
            'Stay up late every night to fit it all in',
            'Move dark mode to the next sprint, and finish the rest properly',
            'Skip the tests on everything to save time',
            'Push the demo back a week without telling anyone',
          ],
          right: 1,
          why: 'Search and sort still meet the goal. Cutting the last item, early and openly, protects quality and the demo. Late nights and skipped tests just move the cost to later.',
        },
      },
      {
        code: {
          title: 'Write the Mid-Sprint Check',
          kind: 'write',
          prompt: para(
            'Write your mid-sprint check (for your project, or the recipe page: Thursday, 4 of 9 points done, demo on Sunday).',
            'Give a Status line, what is Done, at least one problem you found when checking, one scope decision, and one change to how you work.',
          ),
          starter: 'Everything is going fine.',
          tests: [
            { name: 'a Status line with a color', uses: '^\\s*status:?\\s*(green|yellow|red)\\b', flags: 'im' },
            { name: 'a Done line', uses: '^\\s*done\\b', flags: 'im' },
            { name: 'points, in numbers', uses: '\\b\\d+\\s*(of\\s*\\d+\\s*)?(points?|pts)\\b', flags: 'i' },
            { name: 'a problem you found', uses: '\\b(found|bug|fails?|broken|missing)\\b', flags: 'i' },
            { name: 'a scope decision', uses: '\\b(scope|cut|move|next sprint)\\b', flags: 'i' },
            { name: 'a change to how you work', uses: '\\b(change|from now on|starting today|try)\\b', flags: 'i' },
            { name: 'between 50 and 180 words', words: [50, 180] },
          ],
          hints: [
            'Open with: “Status: yellow. 4 of 9 points done; the ideal line says 6.”',
            'Done: what merged. Then what checking found: “Search fails on an empty box — reopened #3.”',
            'Scope: “Dark mode (3 points) moves to next sprint.” Change: “From now on I review each PR the next morning.”',
          ],
          solution: lines(
            'Status: yellow. 4 of 9 points done on Thursday; the ideal line says about 6.',
            '',
            'Done: search by name (#3) and the mobile photo fix (#6) are merged, and CI now runs on every PR.',
            '',
            'Found: search fails when the box is empty, so I reopened #3 with a new criterion. Sort has sat in Doing for two days.',
            '',
            'Scope: dark mode (3 points) moves to next sprint. Search and sort still meet the goal.',
            '',
            'Change: from now on I split anything that sits in Doing for two days.',
          ),
          review: 'A strong mid-sprint check gives an honest status in numbers, lists what is really done, names at least one problem found by checking, makes a clear scope decision tied to the sprint goal, and commits to one small change in how the work is done.',
          after: 'Honest, specific, and with a decision in it. That’s what a good mid-sprint check looks like on any team.',
        },
      },
      {
        note: {
          prompt: 'What did checking your own work turn up that you’d missed while building? What will you check earlier next time?',
          example: 'Search broke on an empty box, and the photos didn’t fit on my phone. Next time I’ll try empty, huge and phone-sized before I open the PR.',
        },
      },
      { say: 'Next time, the last lesson: finish the sprint, show it, release it — and learn to talk about it in an interview.' },
    ],
    recap: [
      'GitHub Actions runs your tests on a clean machine for every push and PR. Require it on main.',
      'Check “done” against the acceptance criteria and your Definition of Done, edges first.',
      'Mid-sprint: compare with the ideal, find stuck work, and cut scope early and openly.',
      'Cutting scope is steering, not failing. Skipping tests is failing slowly.',
    ],
    words: [
      { term: 'workflow file', means: 'A YAML file in .github/workflows that tells GitHub Actions what to run, and when.' },
      { term: 'YAML', means: 'A plain-text format for settings, built from indented key: value lines.' },
      { term: 'npm ci', means: 'Installs exactly the package versions in package-lock.json, for a clean, repeatable build.' },
      { term: 'required status check', means: 'A CI check that must pass before GitHub lets a pull request merge.' },
      { term: 'reopen', means: 'To mark a closed issue as open again, because the work isn’t really done.' },
    ],
    homework: {
      deed: 'Add CI to my project and write an honest mid-sprint check',
      how: '1. Add .github/workflows/ci.yml to your repo (through a PR). Use npm test, or node --test if you have no package.json. Make sure at least one real test runs.\n2. Watch the Actions tab until it goes green. In your rule for main, require that check.\n3. Open every issue you closed. Try each acceptance criterion by hand, and the edges: empty, huge, on a phone. Reopen or file a bug for anything that fails.\n4. Write your mid-sprint check in SPRINT.md: Status, Done, Found, Scope, Change.\n5. Make the one change, and fix the most important bug you found.',
      link: 'https://docs.github.com/en/actions/writing-workflows/quickstart',
    },
  },

  // ───────────────────────────── 17 ─────────────────────────────
  {
    id: 'se301-17',
    title: 'Your Project: Finish and Show It',
    minutes: 14,
    goals: [
      'Run a sprint review and a retro on your own sprint',
      'Release your work with a version tag and release notes on GitHub',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Demo day. The last lesson of the class, and the last step of your project: finish it, show it, and learn to talk about it.',
        board: {
          title: 'Your Project: Finish and Show It',
          lines: [
            'SE 301 · Your Project',
            'Sprint review: show it against the goal',
            'Retro: one real change for next time',
            'Release it, and tell its story well',
          ],
        },
      },
      {
        say: 'First the sprint review. It isn’t a slideshow. You show working software to the people it’s for, and listen.',
        board: {
          title: 'Sprint Review',
          lines: [
            'Read the sprint goal out loud. Did you meet it?',
            'Demo what’s done — live, not screenshots',
            'Say plainly what was cut, and why',
            'Ask for feedback; it feeds the next backlog',
          ],
        },
      },
      { say: 'Show it to someone real: your partner, a friend, the person you built it for. Or record a two-minute screen video and send it.' },
      { say: 'Watch their hands more than their words. Where do they hesitate? That’s your next issue. Write it down before you forget.' },
      { say: 'Then the retro, the way you learned it in lesson five: went well, didn’t, try next. One action, with a date, for your next sprint.' },
      {
        check: {
          ask: 'In your sprint review, a friend can’t find the search box on her phone. What do you do?',
          replies: [
            'Explain where it is, and move on',
            'Thank her and open an issue for it — it’s real feedback',
            'Tell her most people use a laptop',
            'Hide the phone version until it’s perfect',
          ],
          right: 1,
          why: 'The review exists to learn what users really do. A confused real user is worth more than any opinion. It becomes a story in the next sprint’s backlog.',
        },
      },
      {
        say: 'Now release it. A release is a named, fixed version that people can point to, and go back to.',
        board: {
          title: 'A Release on GitHub',
          code: `git switch main
git pull
git tag v0.1.0
git push origin v0.1.0

# GitHub → Releases → Draft a new release
# choose v0.1.0 → Generate release notes
# edit: what's new, what's next`,
        },
      },
      { say: 'Most projects number versions MAJOR.MINOR.PATCH: semantic versioning. Below 1.0, anything may still change. 0.1.0 is an honest first release.' },
      { say: 'GitHub writes the first draft of the notes from your merged PRs. Good titles make good release notes — another reason for them.' },
      { pause: PAUSE },
      {
        say: 'Now, telling the story. Employers don’t just want to see code. They want to see how you work. Your repo shows both.',
        board: {
          title: 'On Your Résumé',
          lines: [
            'Start with a strong verb: Planned, Built, Shipped',
            'Say what, how, and a number',
            'Ran a one-week Scrum sprint on my recipe app:',
            '  4 issues, 6 reviewed PRs, CI on every PR',
            'Link the repo: README, board, SPRINT.md',
          ],
        },
      },
      { say: 'In an interview, the question “Tell me about a time you…” wants a story. Use STAR: situation, task, action, result. Two minutes, no more.' },
      {
        check: {
          ask: 'An interviewer asks how you handle running out of time. Which answer is strongest?',
          replies: [
            '“I just work harder until it’s done.”',
            '“In my recipe app sprint I fell behind, cut dark mode on Thursday, and met the goal.”',
            '“That never happens to me.”',
            '“I’d ask my manager what to do.”',
          ],
          right: 1,
          why: 'It’s a real story with a situation, a decision and a result. Specific beats general every time, and it shows exactly the judgment teams hire for.',
        },
      },
      {
        code: {
          title: 'Your Résumé Line and Story',
          kind: 'write',
          prompt: para(
            'First, one résumé bullet for your project, starting with “- ” and a strong verb, with at least one number.',
            'Then a short interview story with four labeled lines: Situation, Task, Action and Result.',
          ),
          starter: lines('- Worked on a project.', '', 'I did some coding and it went well.'),
          tests: [
            { name: 'a résumé bullet starting with a strong verb', uses: '^\\s*[-•]\\s*(planned|built|shipped|ran|led|designed|created|launched|delivered|released)\\b', flags: 'im' },
            { name: 'numbers that show the size', count: '\\b\\d+\\b', min: 2 },
            { name: 'Situation', uses: '^\\s*situation\\b', flags: 'im' },
            { name: 'Task', uses: '^\\s*task\\b', flags: 'im' },
            { name: 'Action', uses: '^\\s*action\\b', flags: 'im' },
            { name: 'Result', uses: '^\\s*result\\b', flags: 'im' },
            { name: 'no weak “worked on” or “helped with”', lacks: '\\b(worked on|helped with)\\b', flags: 'i' },
            { name: 'between 60 and 200 words', words: [60, 200] },
          ],
          hints: [
            '“- Ran a one-week Scrum sprint on my recipe app: 4 issues, 6 reviewed pull requests, CI on every PR.”',
            'Situation: a one-week sprint, four issues, demo on Sunday. Task: meet the goal so a cook could find any recipe fast.',
            'Action: what you noticed on Thursday and what you cut. Result: what shipped, and the release you tagged.',
          ],
          solution: lines(
            '- Ran a one-week Scrum sprint on my recipe app: 4 issues, 6 reviewed pull requests, CI on every PR, released as v0.1.0.',
            '',
            'Situation: I planned a one-week sprint for my recipe app, with 9 points of work and a demo on Sunday.',
            'Task: meet the sprint goal, so a cook could find any recipe in seconds.',
            'Action: at my mid-sprint check I was behind, at 4 of 9 points. I moved dark mode to the next sprint and fixed a search bug I found by testing the edges.',
            'Result: search and sort shipped on time with tests, the goal was met, and dark mode is first in the next sprint.',
          ),
          review: 'A strong answer has a résumé bullet that starts with a strong verb and gives concrete numbers, then a short STAR story about a real decision, ending in a clear result.',
          after: 'That bullet and that story are true, specific, and backed by a public repo. That’s worth more than any certificate.',
        },
      },
      {
        say: 'And what next? Here’s where this class leads.',
        board: {
          title: 'What to Learn Next',
          lines: [
            'SE 302: architecture, deploying, watching it live',
            'SE 303: the capstone, a product built as a team',
            'Open source: a good first issue, done in real life',
            'Run sprint two of your project, starting Monday',
          ],
        },
      },
      {
        explain: {
          ask: 'Looking back at your sprint: which habit from this class helped most, and what will you do differently in your next one?',
          look: ['small', 'pull request', 'goal', 'scope', 'retro'],
          model: 'Small pull requests helped most: each one was easy to review and safe to merge, so the work kept moving. Next sprint I’ll plan fewer points, open draft PRs earlier, and check the edges before I call anything done.',
        },
      },
      { say: 'That’s SE 301. You can branch, review, plan, estimate, run a sprint and tell the story. Every team you join will be glad you came.' },
    ],
    recap: [
      'A sprint review shows working software against the goal, and turns feedback into issues.',
      'Release with a tag (v0.1.0) and notes. Good PR titles make good release notes.',
      'On a résumé: a strong verb, what you did, and a number. In an interview: a STAR story.',
      'Next: SE 302 and 303, open source, and sprint two of your own project.',
    ],
    words: [
      { term: 'sprint review', means: 'The meeting at the end of a sprint where the team shows what’s done and gathers feedback.' },
      { term: 'release', means: 'A named, fixed version of the software that people can use and point back to.' },
      { term: 'git tag', means: 'A name, like v0.1.0, pinned to one commit forever.' },
      { term: 'semantic versioning', means: 'Numbering versions MAJOR.MINOR.PATCH, by how much each one changes.' },
      { term: 'release notes', means: 'A short list of what changed in a release, for the people who use it.' },
      { term: 'STAR', means: 'Situation, Task, Action, Result: a shape for telling a work story in an interview.' },
    ],
    homework: {
      deed: 'Demo my project, tag a release with notes, and write my résumé line',
      how: '1. Show your project to one real person, live or as a two-minute screen recording. Note every place they hesitate, and open an issue for each.\n2. Hold a 15-minute retro. Write one action, with a date, at the bottom of SPRINT.md.\n3. Tag v0.1.0 and publish a GitHub Release with generated notes. Edit them so a user would understand them.\n4. Add a “How this was built” section to the README: the sprint goal, the board, links to a few PRs.\n5. Write your résumé bullet and your STAR story. Put the bullet on your résumé or profile, and practice the story out loud once.',
      link: 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository',
    },
  },
];

export const EXAM = [
  { ask: 'Why does a team keep main working at all times?', replies: ['So anyone can branch from it, or ship it, at any time', 'So nobody on the team needs to write tests', 'So pull requests can safely be skipped', 'So old branches never need to be deleted'], right: 0, why: 'Every change comes in through a reviewed, tested pull request, so main is always a safe place to start from or ship.' },
  { ask: 'Which pull request description is most useful to a reviewer?', replies: ['Fixed some stuff in the search area, please merge', 'Changed files: search.js, filters.js, styles.css, README', 'What: pets filter. Why: renters asked. Test: tick Pets on /search', 'Big update — will explain at standup tomorrow morning'], right: 2, why: 'A good description says what changed, why, and how to test it, so the reviewer needs nothing else.' },
  { ask: 'GitHub says your pull request has a conflict with main in prices.js. What is the usual way to fix it?', replies: ['Close the pull request and start the work over', 'Bring main into your branch, keep the right lines, remove the markers, push', 'Delete prices.js from main so nothing conflicts', 'Ask GitHub support to merge it for you'], right: 1, why: 'Merge main into your branch, choose what to keep in each conflict, take out the markers, and push again.' },
  { ask: 'Which standup update is most useful to the team?', replies: ['I worked on things and will keep going', 'Busy day yesterday, lots of meetings', 'Nothing much to report this morning', 'Yesterday: pets filter. Today: its tests. Blocked: need the API key'], right: 3, why: 'A standup is a short plan: what you did, what you will do, and what is blocking you, so others can help.' },
  { ask: 'In Scrum, who keeps the product backlog in order?', replies: ['The newest developer on the team', 'The whole company, by a vote', 'The scrum master, alone', 'The product owner'], right: 3, why: 'The product owner decides what matters most and keeps the backlog ranked, most valuable first.' },
  { ask: 'A manager asks the team to raise its velocity from 20 points to 30 next sprint. What is the problem?', replies: ['Velocity can only ever go down', 'Points are relative sizes; made a target, they just get inflated', 'Velocity is measured in hours, not points', 'Thirty is not one of the story point numbers'], right: 1, why: 'Velocity is for planning, not a target. Push it up and stories simply get bigger numbers, with no more work done.' },
  { ask: 'Nobody can estimate a story that uses a payment service the team has never touched. What is a sensible move?', replies: ['Guess 100 points and move on', 'Leave it off the backlog for good', 'Run a short, timeboxed spike to learn enough to estimate', 'Build the whole thing first, then estimate it'], right: 2, why: 'A spike is a short experiment with a fixed time limit. It buys just enough knowledge to size the real story.' },
  { ask: 'A retrospective ends with twelve ideas on the board. What should the team do with them?', replies: ['Dot-vote and act on the top one or two, each with an owner and a date', 'Try all twelve of them next sprint', 'Write them down and change nothing', 'Let the manager pick one in private'], right: 0, why: 'A few changes that really happen beat a dozen that don’t. An owner and a date make each one happen.' },
  { ask: 'Why does keeping retros blameless help a team find its problems sooner?', replies: ['It makes the meeting shorter', 'People raise bad news early when they won’t be blamed for it', 'It means the team needs fewer tests', 'It helps managers decide who to let go'], right: 1, why: 'When mistakes are met by fixing the system, not the person, people speak up early instead of hiding problems.' },
  { ask: 'On a Kanban board, cards keep piling up in Review while new cards are started. What helps most?', replies: ['Add a second To Do column', 'Start even more cards at once', 'Hide the Review column from the board', 'Set a WIP limit, and help finish reviews before starting more'], right: 3, why: 'Kanban says finish before you start. A WIP limit shows the jam, and helping clear it gets work done sooner.' },
  { ask: 'You are reviewing a teammate’s pull request. What do you read first?', replies: ['The variable names', 'The CSS changes', 'The description: what it should do and why', 'The commit times'], right: 2, why: 'Review in passes: the description first, so you know what the code should do, then the tests, then the code.' },
  { ask: 'After rebasing your own branch, why push with --force-with-lease rather than --force?', replies: ['It refuses if the server has commits you haven’t fetched yet', 'It uploads faster than a normal force-push', 'It turns the rebase into a merge instead', 'It also pushes your commits to main'], right: 0, why: 'A plain force-push can wipe out a teammate’s commits. --force-with-lease stops if the branch has moved.' },
  { ask: 'You reset your branch by mistake, and a commit seems to be gone. Which command helps you find it?', replies: ['git revert', 'git push --force', 'git clean -fd', 'git reflog'], right: 3, why: 'git reflog lists everywhere your branches and HEAD have pointed lately, lost commits included.' },
  { ask: 'One issue lists three problems: a broken filter, a slow page and a typo. What is better?', replies: ['Keep it as one, since fewer issues is tidier', 'Split it into three issues, one bug each', 'Close it as a duplicate', 'Add any other problems you find to it'], right: 1, why: 'One bug per issue lets each be picked up, tracked and closed on its own.' },
  { ask: 'A team has 12 items in progress and finishes about 4 a week. By Little’s Law, roughly how long does an item take?', replies: ['About 3 weeks', 'About 48 weeks', 'About 4 days', 'About 1 week'], right: 0, why: 'Cycle time = WIP ÷ throughput: 12 ÷ 4 = 3 weeks. Fewer items in progress would make it shorter.' },
  { ask: 'Halfway through a sprint, the burndown sits well above its ideal line. What should you do?', replies: ['Wait, since it usually catches up on the last day', 'Hide the chart until the sprint review', 'Say so now, and agree with the product owner what to cut', 'Add more stories to balance it out'], right: 2, why: 'A burndown above the line is an early warning. Saying it early leaves time to cut scope calmly.' },
  { ask: 'Your team’s velocity is about 20 points over 10 working days. Next sprint, the team has only 7 of those days. What do you plan for?', replies: ['20 points, as usual', 'About 14 points, rounded down', 'About 28 points', 'Exactly 7 points'], right: 1, why: 'Scale velocity to the days people really have: 20 × 7 ÷ 10 = 14, rounded down to leave some room.' },
  { ask: 'During an incident, what is the incident commander’s main job?', replies: ['Write the fix personally', 'Find out who is to blame', 'Stay quiet until it is over', 'Coordinate roles, updates and decisions'], right: 3, why: 'The commander runs the response, not the fix: who does what, when updates go out, and what gets decided.' },
  { ask: 'Your project has been reported green for weeks, but you know two key parts are behind. What is the honest move?', replies: ['Keep it green until the deadline', 'Report red only once it has failed', 'Mark it yellow now, with what is at risk and a plan', 'Stop sending status updates'], right: 2, why: 'Green outside and red inside is a watermelon project. Yellow early, with a plan, is the most useful signal.' },
  { ask: 'Your project is at v0.1.0. You fix one bug and change nothing else. What is the next version?', replies: ['v0.1.1', 'v0.2.0', 'v1.0.0', 'v0.1.0 again'], right: 0, why: 'In semantic versioning a bug fix bumps the last number, the patch: 0.1.0 becomes 0.1.1.' },
];
