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
      { say: 'A spike is for when nobody can estimate because nobody knows how. Two hours trying the map tool — then estimate for real.' },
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
      how: '1. List every task for your project (your Kanban board’s To Do column is perfect).\n2. Pick one small task you understand well and call it a 2. Size every other task against it: 1, 2, 3, 5, 8 or 13.\n3. Anything over 8? Split it until it isn’t.\n4. This is your first week, so guess a small velocity: about 10 points.\n5. Take tasks from the top until the next one would go over. That’s your sprint. Put the first task on your Quest Board.\n6. At the end of the week, add up the points you really finished. That’s your first real velocity.',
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
      how: '1. Set a timer for 15 minutes. Alone, or with a friend or a study partner.\n2. Write notes in silence for five minutes, under three headings: Went well, Didn’t go well, Try next.\n3. Group the notes that say the same thing. Pick the top one or two.\n4. For each, ask “What let this happen?” — about your setup, not your character.\n5. Write one action with an owner (you) and a day: “By Wednesday, I’ll…” Put it on your Quest Board.\n6. Next week, start your retro by checking whether you did it.',
    },
  },
];
