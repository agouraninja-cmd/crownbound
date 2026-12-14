// CS 103 — Thinking Like a Programmer. Professor Ada Wren, the Lantern Room.
// No prerequisites: taken alongside CS 101, so the code stays simple
// (variables, if, loops, functions) and anything beyond that is explained
// the first time it is used. The shape of a lesson is in ./index.js.

export const CS103 = [
  // ───────────────────────────────────────────── 1
  {
    id: 'cs103-1',
    title: 'Big Problems, Small Steps',
    minutes: 13,
    goals: [
      'Break a big problem into small, doable steps',
      'Tell when a step is still too big to start',
      'Turn a list of steps into a short program',
    ],
    steps: [
      {
        say: "Welcome to the Lantern Room. I'm Professor Wren. This class is about the part of programming nobody films: the thinking.",
        board: {
          title: 'Big Problems, Small Steps',
          lines: [
            'CS 103 · Thinking Like a Programmer',
            'Programming is mostly thinking',
            'Today: decomposition — breaking a problem down',
            'Rule: if you cannot start it now, it is too big',
          ],
        },
      },
      { say: "We'll write some code in this class. But the real subject is what happens in your head — and on paper — before the code." },
      { say: "Here's a secret. Programmers don't solve big problems. Nobody can. We turn one big problem into lots of small ones, and solve those." },
      { say: 'That move has a name: decomposition. It just means breaking something down into its parts.' },
      { say: 'Let’s try it on something real. Someone asks you: “What is this building worth?”' },
      { say: 'That question is huge. Where do you even start? Your brain might freeze — or sprint off in six directions at once.' },
      {
        say: 'So we ask a smaller question: what would I need to know first? And then what?',
        board: {
          title: 'Decompose: “What is this building worth?”',
          lines: [
            '1. Find recent sales of similar buildings (comps)',
            "2. Work out each one's price per square foot",
            '3. Average those prices per square foot',
            "4. Multiply by this building's square feet",
            '5. Report the value',
          ],
        },
      },
      { say: 'Five steps. Each one is smaller than the question. And each step uses something the step before it made.' },
      { say: 'Step 2 needs the comps from step 1. Step 4 needs the average from step 3. So order matters, too.' },
      { say: "Now, is every step small enough? Here's my test: could I start it right now, in the next five minutes?" },
      { say: "Step 1, “find comps” — honestly, no. That's still a big job. So we break it down again." },
      {
        say: 'Same trick, one level down. Area, type, time, write it down. Now every piece is something you could start this minute.',
        board: {
          title: 'Too big? Break it again',
          lines: [
            'Find comps →',
            '  a. Pick the area: same part of town',
            '  b. Pick the type: same kind of building',
            '  c. Pick the time: sold in the last few years',
            '  d. Write each one down: its price and its size',
          ],
        },
      },
      { say: 'It makes a tree: the big problem at the top, smaller ones under it, until every leaf is a step you can simply do.' },
      { say: "A tip: a good step starts with a verb. Find, list, add, print. If you can't put a verb on it, it's still a goal." },
      {
        check: {
          ask: 'Which of these is a step small enough to start right now?',
          replies: [
            'Get good at programming',
            'Build a real estate business',
            'Write a function that adds two prices',
            'Understand the whole market',
          ],
          right: 2,
          why: 'You could open the slate and write that in two minutes. The others are goals, not steps — each one needs breaking down many times over.',
        },
      },
      { say: "I'll be honest about something. Lots of people who love starting projects get stuck right here: the first step is too big, so they never start." },
      { say: 'If your brain loves a fresh idea but stalls on a fuzzy one, this is your tool. A small, clear step is easy to start.' },
      { say: 'And each finished step is a quick win. Tick it off. Your brain likes that little hit — so feed it on purpose.' },
      {
        say: 'It works on anything. Planning a week: classes, work, gym, project time. Then project time breaks down again — one task and a timer.',
        board: {
          title: 'Decompose anything',
          lines: [
            'Plan my week →',
            '  classes · work · gym · one project hour a day',
            'One project hour →',
            '  pick ONE task · set a 25-minute timer · start',
            'Same method for code, business and life',
          ],
        },
      },
      {
        note: {
          prompt: 'Pick a big goal of yours. Write it at the top, then break it into 3–5 steps. Break one step again, until you could start it tonight.',
          example: 'Goal: buy my first rental. 1. Learn my budget 2. Pick an area 3. Find comps 4. Talk to a lender. Step 1 → a. list my savings b. list my monthly costs (tonight!)',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now let’s turn the building plan into code. The trick: each step becomes a line or two.',
        board: {
          title: 'Steps become code',
          code: `// 1. comps' price per square foot
const comp1 = 210;
const comp2 = 190;
// 2. average them
const average = (comp1 + comp2) / 2;
// 3. times this building's size
const value = average * 5000;
// 4. report it
console.log('Value: ' + value);`,
        },
      },
      { say: 'Lines that start with // are comments: notes for humans. The computer skips them completely.' },
      { say: 'See how the comments are the plan, and the code just fills in under each one? The plan came first. The code was the easy part.' },
      { say: 'Two comps average 200 dollars a square foot. Times 5,000 square feet: a value of one million. Small steps, each one obvious.' },
      {
        check: {
          ask: 'Why does the order of the steps matter in that program?',
          replies: [
            'JavaScript reads the lines in a random order',
            'Each step uses a value an earlier step made',
            'Comments must come in number order',
            'It does not matter at all',
          ],
          right: 1,
          why: 'The program runs top to bottom. value needs average, so average has to exist first. Decomposition finds the steps; order connects them.',
        },
      },
      {
        code: {
          title: 'Value a Building, Step by Step',
          kind: 'js',
          prompt: 'The plan is written as comments. Fill in the code under each one.\n\n1. Three comps sold for `210`, `190` and `200` dollars per square foot (already done for you).\n2. Make a variable `average` holding their average.\n3. The building is `12000` square feet. Make `value`: the average times that.\n4. Print exactly `Value: 2400000`.',
          starter: `// 1. The comps' prices per square foot
const comp1 = 210;
const comp2 = 190;
const comp3 = 200;

// 2. Average them (add all three, then divide by 3)


// 3. Multiply by this building's size: 12000 square feet


// 4. Print the value, like this:  Value: 2400000
`,
          tests: [
            { name: 'average is 200', run: 'average', expect: 200 },
            { name: 'value is 2400000', run: 'value', expect: 2400000 },
            { name: 'it prints the value', logs: ['Value: 2400000'] },
          ],
          hints: [
            'Step 2 is one line: `const average = ...`. Add the three comps up, then divide by 3.',
            'Brackets matter: `(comp1 + comp2 + comp3) / 3`. Without them, only `comp3` gets divided.',
            "Step 3: `const value = average * 12000;` and step 4: `console.log('Value: ' + value);`",
          ],
          solution: `// 1. The comps' prices per square foot
const comp1 = 210;
const comp2 = 190;
const comp3 = 200;

// 2. Average them (add all three, then divide by 3)
const average = (comp1 + comp2 + comp3) / 3;

// 3. Multiply by this building's size: 12000 square feet
const value = average * 12000;

// 4. Print the value
console.log('Value: ' + value);
`,
          after: "That's a real valuation method in four small steps. Professionals do the same, with more comps and more care.",
        },
      },
      { say: "Did you notice that wasn't hard? The plan did the thinking. The code just followed it." },
      {
        explain: {
          ask: "Explain decomposition to a friend who's never coded. What is it, and how do you know when to stop breaking things down?",
          look: ['smaller', 'steps', 'start', 'order'],
          model: 'Decomposition is breaking a big problem into smaller steps, then breaking those down again. You stop when each step is something you could start right now.',
        },
      },
      { say: 'One more habit before you go: write the steps down. On paper, in comments, anywhere outside your head.' },
      { say: 'Your head is for thinking, not for storage. Every step you write down is one less thing you have to juggle while you work.' },
      { say: 'Every expert was once a beginner who kept going. And keeping going is far easier one small step at a time.' },
      { say: 'Next time we’ll make those steps sharper — written in plain English, before any code. It’s called pseudocode.' },
    ],
    recap: [
      'Decomposition: break a big problem into smaller steps.',
      'Keep breaking a step down until you could start it right now.',
      'Order matters — later steps use what earlier steps made.',
      'Write the steps down; each one then becomes a line or two of code.',
    ],
    words: [
      { term: 'decomposition', means: 'Breaking a big problem into smaller problems you can solve one at a time.' },
      { term: 'step', means: 'One small, clear action you could start right now. It usually begins with a verb.' },
      { term: 'comment', means: 'A note for humans in code, starting with //. The computer skips it.' },
      { term: 'comp', means: 'A comparable sale: a similar property that sold recently, used to estimate value.' },
      { term: 'price per square foot', means: "A sale price divided by the building's size, so buildings of different sizes can be compared." },
    ],
    homework: {
      deed: 'Break one big goal into steps I could start in 5 minutes',
      how: '1. Take a sheet of paper or open a notes app.\n2. Write one big goal at the top — a project, a class, a business idea.\n3. Under it, write 3–5 steps that would get you there. Start each with a verb.\n4. Any step you could not start in five minutes: break it down again.\n5. Circle the smallest first step. Set a 25-minute timer and do it tonight.\n6. Tick it off. That tick counts.',
    },
  },

  // ───────────────────────────────────────────── 2
  {
    id: 'cs103-2',
    title: 'Plan in Plain English',
    minutes: 14,
    goals: [
      'Write pseudocode: a plan in plain English, shaped like code',
      'Use the four building blocks: do, decide, repeat, give back',
      'Turn pseudocode into working JavaScript, comment by comment',
    ],
    steps: [
      {
        say: 'Welcome back. Last time we broke a big problem into small steps. Today we make those steps precise enough to code.',
        board: {
          title: 'Plan in Plain English',
          lines: [
            'Pseudocode: a plan that reads like English…',
            '…but is shaped like code',
            'Write it BEFORE you write code',
            'No strict rules — being clear is the rule',
          ],
        },
      },
      { say: 'Pseudocode means “fake code”. It’s a plan in plain words, with the shape of a program.' },
      { say: "No computer ever runs it. It's for you, and for anyone you're working with." },
      { say: 'Why bother? Because two hard jobs at once is one too many: working out WHAT to do, and HOW to type it in JavaScript.' },
      { say: 'Pseudocode splits them. First you solve the problem in English. Then you translate. Each half is easy on its own.' },
      {
        say: 'Here’s a landlord’s late fee, the way a lease might say it.',
        board: {
          title: 'The rule, in a lease',
          lines: [
            'Rent is due on the 1st.',
            'Paid 5 or fewer days late: no fee.',
            'After that: a $50 fee, plus $10 for each day past 5.',
          ],
        },
      },
      { say: 'Before any code, I work two examples by hand. Paid 3 days late? No fee. 8 days late? 50, plus 3 days past 5 times 10. That’s 80.' },
      { say: "Examples first is a superpower. If you can't do it by hand, you can't tell the computer how." },
      {
        say: 'Here it is as pseudocode. Capital words for the actions. Indents for what belongs inside what.',
        board: {
          title: 'The same rule, in pseudocode',
          code: `lateFee(daysLate):
  IF daysLate is 5 or less
    GIVE BACK 0
  OTHERWISE
    SET extra to daysLate minus 5
    GIVE BACK 50 plus 10 times extra`,
        },
      },
      { say: 'Read it out loud. Anyone could follow it — your business partner, your grandmother, you at two in the morning.' },
      {
        say: 'Almost every plan you’ll ever write is built from four blocks. Do something. Decide. Repeat. Give back an answer.',
        board: {
          title: 'Four building blocks',
          lines: [
            'DO — set a value, calculate, print',
            'DECIDE — IF … OTHERWISE …',
            'REPEAT — WHILE … or FOR EACH …',
            'GIVE BACK — the answer',
            'Nearly every program is made of these four',
          ],
        },
      },
      {
        check: {
          ask: 'In pseudocode, what is the indentation for?',
          replies: [
            'Nothing — it just looks nice',
            'It shows which steps belong inside an IF or a loop',
            'It makes the program run faster',
            'The computer needs it to run the plan',
          ],
          right: 1,
          why: 'Indents show what is inside what: these lines happen only IF this is true; these repeat for each item. JavaScript uses curly braces { } for the same job.',
        },
      },
      { say: 'Now the translation. My favourite method: paste the pseudocode in as comments, then write the code under each line.' },
      {
        say: 'Each comment turns into a line or two. And the comments stay, so the next reader knows what you meant.',
        board: {
          title: 'Comment first, code second',
          code: `function lateFee(daysLate) {
  // IF daysLate is 5 or less, give back 0
  if (daysLate <= 5) {
    return 0;
  }
  // OTHERWISE: 50 plus 10 per day past 5
  const extra = daysLate - 5;
  return 50 + 10 * extra;
}`,
        },
      },
      { say: 'A function is a named recipe. The inputs go in the brackets — here, daysLate. You use it by calling it: lateFee(8).' },
      { say: 'And GIVE BACK became return. It hands the answer back to whoever called the function, and the function stops there.' },
      { say: '“Is 5 or less” became <=, less than or equal to. Turning words into symbols is the whole translation job.' },
      {
        check: {
          ask: 'Test the plan: what is the late fee for paying 6 days late?',
          replies: ['$0', '$50', '$60', '$110'],
          right: 2,
          why: '6 is more than 5, so the free days are over. extra is 6 − 5 = 1. Then 50 + 10 × 1 = 60. If you said 110, you charged for all 6 days instead of the days past 5.',
        },
      },
      { say: 'Your turn. Your building has a parking garage, and I’ve written its plan. You translate.' },
      {
        code: {
          title: 'The Parking Garage',
          kind: 'js',
          prompt: 'Translate the plan in the comments into the body of `parkingFee(hours)`.\n\nThe first 2 hours are free. After that it costs `3` per hour past 2, but never more than `20`. So `parkingFee(2)` is `0`, `parkingFee(5)` is `9`, and `parkingFee(12)` is `20`.\n\nWrite one or two lines of code under each line of the plan.',
          starter: `// The plan:
//
// parkingFee(hours):
//   IF hours is 2 or less
//     GIVE BACK 0
//   SET fee to 3 times (hours minus 2)
//   IF fee is more than 20
//     SET fee to 20
//   GIVE BACK fee

function parkingFee(hours) {
  // write the code under each line of the plan

  return 0;
}

console.log(parkingFee(1));  // should be 0
console.log(parkingFee(5));  // should be 9
console.log(parkingFee(12)); // should be 20
`,
          tests: [
            { name: '1 hour is free', run: 'parkingFee(1)', expect: 0 },
            { name: '2 hours is free', run: 'parkingFee(2)', expect: 0 },
            { name: '3 hours costs 3', run: 'parkingFee(3)', expect: 3 },
            { name: '8 hours costs 18', run: 'parkingFee(8)', expect: 18 },
            { name: '9 hours hits the cap of 20', run: 'parkingFee(9)', expect: 20 },
            { name: 'a whole day is still 20', run: 'parkingFee(24)', expect: 20 },
          ],
          hints: [
            'Start with the IF: `if (hours <= 2) { return 0; }`.',
            'The fee can change (the cap may lower it), so use `let`: `let fee = 3 * (hours - 2);`',
            'Then `if (fee > 20) { fee = 20; }` and finally `return fee;` — delete the old `return 0;`.',
          ],
          solution: `// parkingFee(hours):
//   IF hours is 2 or less, GIVE BACK 0
//   SET fee to 3 times (hours minus 2)
//   IF fee is more than 20, SET fee to 20
//   GIVE BACK fee

function parkingFee(hours) {
  if (hours <= 2) {
    return 0;
  }
  let fee = 3 * (hours - 2);
  if (fee > 20) {
    fee = 20;
  }
  return fee;
}

console.log(parkingFee(1));
console.log(parkingFee(5));
console.log(parkingFee(12));
`,
          after: 'Notice you never had to think about the rule and the syntax at the same moment. That is the whole point of a plan.',
        },
      },
      { say: 'Quick word on let and const. const is a value that stays put. let is a value that can change later, like that fee.' },
      {
        say: 'Now a plan that repeats. Say you’re saving for a down payment on your first property.',
        board: {
          title: 'A plan that repeats',
          code: `monthsToGoal(saved, perMonth, goal):
  SET months to 0
  WHILE saved is less than goal
    ADD perMonth to saved
    ADD 1 to months
  GIVE BACK months`,
        },
      },
      { say: 'By hand first: 0 saved, 500 a month, goal 2,000. After each month: 500, 1,000, 1,500, 2,000. Four months.' },
      { say: 'In JavaScript, WHILE is while. It checks the condition, runs its block, checks again — until the condition is false.' },
      { say: 'One warning: something inside the loop must move toward the end. Forget “ADD perMonth” and the loop runs forever.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write a pseudocode plan for something you do every day — making coffee, choosing a meal, checking messages. Use at least one IF and one WHILE.',
          example: 'makeCoffee: FILL the kettle. WHILE the water is not boiling: wait. IF there is milk: add milk. OTHERWISE: drink it black. GIVE BACK coffee.',
        },
      },
      {
        code: {
          title: 'Saving for a Down Payment',
          kind: 'js',
          prompt: 'Translate the plan into `monthsToGoal(saved, perMonth, goal)`. It gives back how many months of saving `perMonth` it takes for `saved` to reach `goal`.\n\n`monthsToGoal(0, 500, 2000)` is `4`. If you already have enough, the answer is `0`.\n\nUse a `while` loop, exactly as the plan does.',
          starter: `// The plan:
//
// monthsToGoal(saved, perMonth, goal):
//   SET months to 0
//   WHILE saved is less than goal
//     ADD perMonth to saved
//     ADD 1 to months
//   GIVE BACK months

function monthsToGoal(saved, perMonth, goal) {
  // one line of code per line of the plan
  return 0;
}

console.log(monthsToGoal(0, 500, 2000)); // should be 4
`,
          tests: [
            { name: '0 saved, 500 a month, goal 2000: 4 months', run: 'monthsToGoal(0, 500, 2000)', expect: 4 },
            { name: 'a goal that is not a neat multiple', run: 'monthsToGoal(0, 700, 3000)', expect: 5 },
            { name: 'starting with some saved', run: 'monthsToGoal(1000, 500, 3000)', expect: 4 },
            { name: 'already there: 0 months', run: 'monthsToGoal(3000, 500, 3000)', expect: 0 },
            { name: 'it uses a while loop', uses: 'while\\s*\\(' },
          ],
          hints: [
            'First line: `let months = 0;` — `let`, because months changes.',
            'The loop: `while (saved < goal) { ... }`. Inside go the two ADD lines.',
            '`saved = saved + perMonth;` and `months = months + 1;` inside the loop, then `return months;` after it.',
          ],
          solution: `function monthsToGoal(saved, perMonth, goal) {
  // SET months to 0
  let months = 0;
  // WHILE saved is less than goal
  while (saved < goal) {
    // ADD perMonth to saved
    saved = saved + perMonth;
    // ADD 1 to months
    months = months + 1;
  }
  // GIVE BACK months
  return months;
}

console.log(monthsToGoal(0, 500, 2000));
`,
          after: 'A loop, planned in English first. And a question worth asking about your own savings, too.',
        },
      },
      { say: 'Plans help on scattered days, too. If you get pulled away mid-task, the comments tell you exactly where you were.' },
      { say: 'Think of your plan as a bookmark for your brain. Come back an hour later, read the comments, and you’re back in.' },
      {
        explain: {
          ask: 'Why write pseudocode before code, instead of going straight to JavaScript?',
          look: ['plan', 'English', 'examples', 'translate'],
          model: 'Because solving the problem and getting the syntax right at the same time is two hard jobs. Pseudocode lets me solve it in plain English first, check it with examples by hand, then just translate.',
        },
      },
      { say: 'Next time we turn it around. Instead of writing code, we read it, and predict exactly what it does. It’s called tracing.' },
    ],
    recap: [
      'Pseudocode is a plan in plain English, shaped like code.',
      'Work examples by hand first — if you cannot, you are not ready to code it.',
      'Four blocks: do, decide (IF), repeat (WHILE / FOR EACH), give back.',
      'Translate comment by comment; the comments stay as notes for later.',
    ],
    words: [
      { term: 'pseudocode', means: 'A plan for a program in plain English, shaped like code but never run.' },
      { term: 'function', means: 'A named recipe of code: inputs go in the brackets, and it can give back an answer.' },
      { term: 'return', means: "Hands a function's answer back to the code that called it, and ends the function." },
      { term: 'let / const', means: 'let makes a variable that can change later; const makes one that stays put.' },
      { term: 'while loop', means: 'Repeats a block of code as long as its condition stays true.' },
      { term: 'infinite loop', means: 'A loop whose condition never becomes false, so it never stops.' },
    ],
    homework: {
      deed: 'Write pseudocode for a real rule, then code it in the browser console',
      how: '1. Pick a small rule from real life: a tip calculator, a late fee, a discount, a commission.\n2. On paper, work two examples by hand.\n3. Write the plan as pseudocode with at least one IF.\n4. Open your browser’s console: press F12 (Windows) or Cmd+Option+J (Mac) and click Console.\n5. Type the function in, with your plan as comments, then call it with your two examples. Do they match your hand answers?',
      link: 'https://javascript.info/devtools',
    },
  },

  // ───────────────────────────────────────────── 3
  {
    id: 'cs103-3',
    title: 'Be the Computer',
    minutes: 14,
    goals: [
      'Trace a program by hand, one line at a time',
      'Keep a trace table of variables as they change',
      'Predict what a program does before running it, then check',
    ],
    steps: [
      {
        say: 'Today you become the computer. Slowly, carefully, with a pencil.',
        board: {
          title: 'Be the Computer',
          lines: [
            'Tracing: running a program by hand',
            'One line at a time, exactly as written',
            'Keep a table of every variable',
            'Predict first, then run and check',
          ],
        },
      },
      { say: 'Last time you wrote plans. Today you read code — not what it’s supposed to do, but what it actually says.' },
      { say: 'This is the skill that turns “I think it works” into “I know it works”.' },
      {
        say: 'First, the idea that trips up everyone. In code, = does not mean “equals”. It means “becomes”.',
        board: {
          title: '= means “becomes”',
          code: `let rent = 1000;
rent = rent + 50;
// read it: rent becomes 1000 + 50
// rent is now 1050`,
        },
      },
      { say: 'In maths, rent = rent + 50 is impossible. In code it’s normal: work out the right side first, then store it on the left.' },
      { say: 'The old value is gone. A variable holds one value at a time, like a box with room for one thing.' },
      { say: 'That’s why we write let for anything that will change. A const can’t be given a new value; a let can.' },
      {
        check: {
          ask: 'let a = 2; let b = 5; a = b; b = a + 1; — what are a and b now?',
          replies: ['a is 5, b is 6', 'a is 5, b is 2', 'a is 2, b is 5', 'a is 5, b is 3'],
          right: 0,
          why: 'Line by line: a becomes 5 (whatever b holds). Then b becomes a + 1 — and a is 5 by now — so 6. Many people expect a swap, or use a’s old value. Neither happens.',
        },
      },
      { say: 'With more than two variables, your memory runs out. Mine does too. So we write it down, in a trace table.' },
      {
        say: 'One column per variable. A new row every time something changes. Here total goes 0, 1, 3, 6.',
        board: {
          title: 'A trace table',
          code: `let total = 0;
for (let i = 1; i <= 3; i++) {
  total = total + i;
}
// i | total
// - | 0
// 1 | 1
// 2 | 3
// 3 | 6`,
        },
      },
      { say: 'A reminder of that loop’s three parts: start i at 1; keep going while i <= 3; and i++ adds 1 to i after each pass.' },
      { say: 'After the pass where i is 3, i becomes 4. Is 4 <= 3? No. So the loop stops, and total stays at 6.' },
      { say: 'That last check — the one that ends the loop — is where bugs love to hide. Count it every time.' },
      {
        check: {
          ask: 'How many times does this loop run?  for (let i = 0; i <= 5; i++)',
          replies: ['5 times', '6 times', '4 times', 'Forever'],
          right: 1,
          why: 'i takes 0, 1, 2, 3, 4 and 5 — six values, because it starts at 0 AND includes 5. Being one off like this is so common it has a name: an off-by-one error.',
        },
      },
      { say: 'Off-by-one errors. Every programmer makes them. Tracing is how you catch them before your users do.' },
      { say: 'So when you trace, slow down on purpose at the start and the end of a loop. The passes in the middle are rarely the problem.' },
      {
        say: 'Now the habit that makes it all click: predict, THEN run. Write your guess down first. Then let the computer judge you.',
        board: {
          title: 'Predict, then run',
          lines: [
            '1. Read the code, top to bottom',
            '2. Fill in the trace table, row by row',
            '3. Write your prediction down',
            '4. Run it',
            '5. Different? Find the row where you slipped',
          ],
        },
      },
      { say: 'Right? Great — a quick win. Wrong? Even better. You just found a gap in your thinking, and it cost you nothing.' },
      {
        note: {
          prompt: 'Copy the trace table from the board. Then add a row of your own: what if the loop said i <= 4?',
          example: 'i | total: start 0 · 1 | 1 · 2 | 3 · 3 | 6 · 4 | 10. One more pass, so total ends at 10.',
        },
      },
      {
        code: {
          title: 'Predict, Then Check',
          kind: 'js',
          prompt: 'Do not change the program at the top. Trace it by hand first: on paper, make a table with columns `i`, `total` and `rent`.\n\nThen set `predictedTotal` and `predictedRent` to the values you think `total` and `rent` hold when it finishes. Run it to check.\n\nWrong? Good — trace again and find the row where you slipped.',
          starter: `// A 4-unit building. Each unit leases for 50 more than the last.
let units = 4;
let rent = 1200;
let total = 0;
for (let i = 1; i <= units; i++) {
  total = total + rent;
  rent = rent + 50;
}

// Your predictions (trace on paper first!):
const predictedTotal = 0;
const predictedRent = 0;
`,
          tests: [
            { name: 'your predicted total is right', run: 'predictedTotal', expect: 5100 },
            { name: 'your predicted rent is right', run: 'predictedRent', expect: 1400 },
            { name: 'the program itself is unchanged', run: '[total, rent]', expect: [5100, 1400] },
          ],
          hints: [
            'Three columns: i, total, rent. The first row, before the loop: total 0, rent 1200.',
            'Each pass, total grows by the CURRENT rent, and then rent grows by 50. The rent added on the last pass is 1350.',
            'total is 1200 + 1250 + 1300 + 1350 = 5100. But rent goes up once more after the last add — so it ends at 1400.',
          ],
          solution: `// A 4-unit building. Each unit leases for 50 more than the last.
let units = 4;
let rent = 1200;
let total = 0;
for (let i = 1; i <= units; i++) {
  total = total + rent;
  rent = rent + 50;
}

// i | total | rent
// 1 | 1200  | 1250
// 2 | 2450  | 1300
// 3 | 3750  | 1350
// 4 | 5100  | 1400
const predictedTotal = 5100;
const predictedRent = 1400;
`,
          after: 'If rent tripped you up, that’s the classic: the loop changed it once more after its last use. Now you’ll look for that forever.',
        },
      },
      { say: 'Tracing feels slow at first. That’s fine. Speed comes from doing it often, not from rushing it.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Tracing by hand is perfect for small code. For bigger code, let the computer write the trace table for you.' },
      {
        say: 'How? Put a console.log inside the loop. Print the variables on every pass, and the screen fills with your table.',
        board: {
          title: 'Print your trace',
          code: `let value = 100000;
for (let year = 1; year <= 2; year++) {
  value = value + value / 10;
  console.log('year ' + year + ': ' + value);
}
// year 1: 110000
// year 2: 121000`,
        },
      },
      { say: 'This building gains a tenth of its value each year. Year two gains more than year one — it’s a tenth of a bigger number.' },
      { say: 'That’s compounding. A printed trace shows it to you instantly; staring at the code, you might never notice.' },
      { say: 'Rents, loans, savings, a building’s value — money compounds all over business. You’ll trace a lot of these.' },
      { say: 'Your turn to print a trace. And before you run it, predict how many lines it will print. Write the number down.' },
      {
        code: {
          title: 'Print the Trace',
          kind: 'js',
          prompt: 'A new building has `6` empty units, and `2` get leased each month. Before you run anything, predict how many lines this will print.\n\nThen add ONE `console.log` inside the loop so the program prints exactly:\n\n`month 1: 4 empty`\n`month 2: 2 empty`\n`month 3: 0 empty`',
          starter: `let empty = 6;
let month = 0;
while (empty > 0) {
  month = month + 1;
  empty = empty - 2;
  // print the trace here, like:  month 1: 4 empty
}
`,
          tests: [
            { name: 'it prints the trace, one line a month', logs: ['month 1: 4 empty', 'month 2: 2 empty', 'month 3: 0 empty'] },
            { name: 'the loop still ends after month 3', run: '[month, empty]', expect: [3, 0] },
          ],
          hints: [
            'The `console.log` goes inside the loop, after `empty` changes — so it prints the new value.',
            'Join text and numbers with `+`: `\'month \' + month` gives `month 1`.',
            "`console.log('month ' + month + ': ' + empty + ' empty');`",
          ],
          solution: `let empty = 6;
let month = 0;
while (empty > 0) {
  month = month + 1;
  empty = empty - 2;
  console.log('month ' + month + ': ' + empty + ' empty');
}
`,
          after: 'Three lines, three passes. If you predicted three before running it, you traced it right.',
        },
      },
      {
        explain: {
          ask: 'What is a trace table, and why make one instead of just running the code?',
          look: ['variables', 'line', 'predict', 'change'],
          model: 'A trace table tracks every variable’s value as the program runs, line by line. Making one forces me to predict what the code really does, so I catch mistakes like off-by-one before I run it.',
        },
      },
      { say: 'Tracing also works on low-focus days. It’s mechanical: one line, one row. You don’t need inspiration, just a pencil.' },
      { say: 'And the computer never “sort of” does something. It does exactly what’s written. Tracing teaches you to read what’s written.' },
      { say: 'Next time: bugs. What to do when the program surprises you — and how to stay calm while you hunt.' },
    ],
    recap: [
      'In code, = means “becomes”: work out the right side, store it on the left.',
      'A trace table has a column per variable and a row per change.',
      'Count the check that ends a loop — off-by-one errors live there.',
      'Predict first, then run. A wrong guess is a cheap lesson.',
      'A console.log inside a loop prints the trace table for you.',
    ],
    words: [
      { term: 'trace', means: 'To run a program by hand, line by line, keeping track of every variable.' },
      { term: 'trace table', means: 'A table with one column per variable and one row each time a value changes.' },
      { term: 'assignment', means: 'Storing a value in a variable with =. Read it as “becomes”.' },
      { term: 'i++', means: 'Short for i = i + 1: adds one to i.' },
      { term: 'off-by-one error', means: 'A bug where a loop runs one time too many or one too few.' },
      { term: 'compounding', means: 'Growth on top of growth: each year’s gain is a share of a bigger number.' },
    ],
    homework: {
      deed: 'Trace a loop by hand, then check it in the browser console',
      how: '1. On paper, copy this program: let total = 0; for (let i = 1; i <= 5; i++) { total = total + i * 2; }\n2. Make a trace table with columns i and total, and fill it in, one row per pass.\n3. Circle your prediction for total at the end.\n4. Open your browser’s console (F12, or Cmd+Option+J on a Mac), paste the program, press Enter, then type total and press Enter.\n5. Right? Tick the deed. Wrong? Find the row where you slipped.\n6. Bonus: paste it into Python Tutor (pick JavaScript) and watch it trace itself, step by step.',
      link: 'https://pythontutor.com/',
    },
  },

  // ───────────────────────────────────────────── 4
  {
    id: 'cs103-4',
    title: 'Debugging Calmly',
    minutes: 15,
    goals: [
      'Read an error message and find the line it points to',
      'Debug with a method: reproduce, isolate, hypothesize, test',
      'Use console.log as a flashlight and fix one thing at a time',
    ],
    steps: [
      {
        say: 'Today is about the moment your program breaks. Which it will. Often. That’s not failure — that’s Tuesday.',
        board: {
          title: 'Debugging Calmly',
          lines: [
            'A bug: the program does something you did not mean',
            'Everyone writes bugs. Every day.',
            'The skill is finding them — calmly',
            'Panic guesses. Method finds.',
          ],
        },
      },
      { say: 'Engineers called glitches “bugs” long before computers existed. It simply means: the program isn’t doing what you meant.' },
      { say: 'Here’s how most beginners debug. Change something at random. Run it. Change something else. Run it. Get frustrated.' },
      { say: 'That isn’t debugging. That’s a slot machine. Let’s swap it for a method.' },
      {
        say: 'Five steps: read, reproduce, isolate, guess, test. Copy them into your notes — you’ll use them for the rest of your life.',
        board: {
          title: 'The method',
          lines: [
            '1. READ the error message — all of it',
            '2. REPRODUCE: make it happen again, on purpose',
            '3. ISOLATE: which line? which value?',
            '4. HYPOTHESIZE: “I think it is X, because Y”',
            '5. TEST it: change ONE thing, run again',
          ],
        },
      },
      { say: 'Step one: read the error. Beginners see red text and look away. But an error message is the computer trying to help you.' },
      {
        say: 'Every error has three parts: what kind it is, what went wrong, and where — the line to look at.',
        board: {
          title: 'Reading an error',
          code: `function perMonth(total) {
  return totl / 12;
}
perMonth(2400);

// ReferenceError: totl is not defined
//   at perMonth (line 2)`,
        },
      },
      { say: 'ReferenceError: you used a name the computer has never heard of. Usually a typo. Here, totl should be total.' },
      { say: 'TypeError: you used a value the wrong way — like calling a number as if it were a function.' },
      { say: 'SyntaxError: the code isn’t valid JavaScript at all. A missing bracket or quote. Nothing runs until you fix it.' },
      {
        check: {
          ask: 'You see: ReferenceError: rentTotal is not defined. What is the most likely cause?',
          replies: [
            'The computer is broken',
            'A typo in the name, or using it before creating it',
            'The rent number is too big',
            'You need to restart the slate',
          ],
          right: 1,
          why: 'ReferenceError means a name it doesn’t know. Check the spelling — capitals too: rentTotal is not renttotal — and check you created the variable before using it.',
        },
      },
      { say: 'Let’s practise on a program with one bug of each kind. Read each error, fix only that, run again.' },
      {
        code: {
          title: 'Three Errors, Three Reads',
          kind: 'js',
          prompt: 'This program has three bugs: a `SyntaxError`, a `ReferenceError` and a `TypeError`.\n\nRun it. Read the error. Fix only what it points to. Run again. Repeat.\n\nWhen it works, it prints `200` and then `125`.',
          starter: `// Three bugs. Run, read the error, fix ONE thing, run again.
function perMonth(total) {
  return totl / 12;
}

const fee = 25;
function withFee(amount) {
  return amount + fee;
}

console.log(perMonth(2400);
console.log(fee(100));
`,
          tests: [
            { name: 'it prints 200, then 125', logs: ['200', '125'] },
            { name: 'perMonth divides by 12', run: 'perMonth(1200)', expect: 100 },
            { name: 'withFee adds the fee', run: 'withFee(10)', expect: 35 },
          ],
          hints: [
            'The first error is a SyntaxError: one of the `console.log` lines is missing a closing bracket `)`.',
            'Next, a ReferenceError: `totl is not defined`. What is the input really called?',
            'Last, a TypeError: `fee is not a function` — `fee` is a number. The function you meant is `withFee`: `console.log(withFee(100));`',
          ],
          solution: `function perMonth(total) {
  return total / 12;
}

const fee = 25;
function withFee(amount) {
  return amount + fee;
}

console.log(perMonth(2400));
console.log(withFee(100));
`,
          after: 'Three errors, three reads, three fixes. The red text was helping you the whole time.',
        },
      },
      { say: 'Error messages are the easy bugs. The hard ones are quiet: no red text at all, just the wrong answer.' },
      { say: 'That’s where steps two and three earn their keep. Reproduce it with one small input. Then isolate: where does the value go wrong?' },
      {
        say: 'Your best tool is console.log. Think of it as a flashlight: shine it on a variable, and see what’s really in there.',
        board: {
          title: 'console.log is a flashlight',
          code: `function lateFee(daysLate) {
  const extra = daysLate - 5;
  console.log('extra is', extra);
  return 50 + 10 * extra;
}
lateFee(3);
// extra is -2   <- there's the problem`,
        },
      },
      { say: 'Look: 3 days late gives a negative extra. The rule said 5 or fewer days is free. That IF is missing. The flashlight found it.' },
      { say: 'Then form a hypothesis, out loud: “I think the fee is wrong because the IF is missing.” And test exactly that.' },
      { say: 'Change ONE thing, then run. Change three things and it works? You don’t know which one fixed it — or which one broke something else.' },
      {
        check: {
          ask: 'Your total comes out wrong, with no error message. What should you do first?',
          replies: [
            'Rewrite the whole function from scratch',
            'Change a few lines and see if it helps',
            'Print the values along the way to see where they go wrong',
            'Run it again and hope',
          ],
          right: 2,
          why: 'Find where it goes wrong before fixing anything. A console.log at each step shows the first place a value stops matching what you expected — that is where the bug lives.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now my favourite trick, and I’m not joking: the rubber duck.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Explain it to a rubber duck, line by line',
            'Timebox: 15 minutes, then stand up and walk',
            'Keep a bug log: what I tried, what happened',
            'Still stuck? Ask someone — bring your log',
          ],
        },
      },
      { say: 'Explain your code line by line, out loud, to a rubber duck. Or a plant, or a cat. Halfway through, you’ll hear yourself say the bug.' },
      { say: 'It works because explaining forces you to read what you wrote, not what you meant. Real programmers do this. Some keep a duck on the desk.' },
      { say: 'And a word about feelings. Bugs are frustrating. Frustration makes you guess faster. Guessing faster makes more bugs.' },
      { say: 'So I timebox. Fifteen minutes on a bug, with a timer. Still stuck? Stand up, walk, drink some water. Then explain it to someone.' },
      { say: 'Keep a little bug log as you go: what you tried, what happened. A frustrated brain won’t remember. Paper will.' },
      {
        note: {
          prompt: 'Write the five debugging steps in your own words — and one thing you will do when you are stuck and frustrated.',
          example: '1. Read the red text 2. Make it happen again 3. Find the line 4. Guess why 5. Change one thing. Stuck 15 min? Walk, then explain it to the duck.',
        },
      },
      { say: 'Let’s put it together. Remember lesson two’s late fee? Here’s a version someone typed without a plan. Three bugs, and no error messages.' },
      {
        code: {
          title: 'The Late Fee, Debugged',
          kind: 'js',
          prompt: 'The rule: 5 or fewer days late, no fee. After that, `50` plus `10` for each day past 5. So `lateFee(5)` is `0`, `lateFee(6)` is `60`, and `lateFee(8)` is `80`.\n\nThis version has three bugs and no error messages — just wrong answers. Use the method: try one input, shine `console.log` on the values, fix ONE thing, run again.',
          starter: `// Rule: 5 or fewer days late, no fee.
// After that: 50, plus 10 for each day past 5.
function lateFee(daysLate) {
  if (daysLate < 5) {
    return 0;
  }
  const extra = daysLate;
  const fee = 50 + 10 * extra;
}

console.log(lateFee(3)); // should be 0
console.log(lateFee(6)); // should be 60
`,
          tests: [
            { name: '3 days late: no fee', run: 'lateFee(3)', expect: 0 },
            { name: 'exactly 5 days late: still no fee', run: 'lateFee(5)', expect: 0 },
            { name: '6 days late: 60', run: 'lateFee(6)', expect: 60 },
            { name: '8 days late: 80', run: 'lateFee(8)', expect: 80 },
            { name: '15 days late: 150', run: 'lateFee(15)', expect: 150 },
          ],
          hints: [
            'Run it. `lateFee(6)` prints `undefined` — the function never gives anything back. What is missing at the end?',
            'Then try `console.log(lateFee(5))`. Day 5 should be free. Is `5 < 5` true?',
            'Three fixes: `daysLate <= 5`, `const extra = daysLate - 5;`, and `return fee;` as the last line.',
          ],
          solution: `// Rule: 5 or fewer days late, no fee.
// After that: 50, plus 10 for each day past 5.
function lateFee(daysLate) {
  if (daysLate <= 5) {
    return 0;
  }
  const extra = daysLate - 5;
  const fee = 50 + 10 * extra;
  return fee;
}

console.log(lateFee(3));
console.log(lateFee(6));
`,
          after: 'Three bugs, three calm fixes, one at a time. That is exactly how it goes on real projects.',
        },
      },
      {
        explain: {
          ask: 'A friend says: “My code’s broken, I’ve been changing random things for an hour.” What would you tell them to do instead?',
          look: ['read', 'console.log', 'one', 'hypothesis'],
          model: 'Stop changing things. Read the error if there is one. Make the bug happen with one small input, print the values with console.log to find where they go wrong, form a guess about why, then change one thing and test it.',
        },
      },
      { say: 'Expert programmers aren’t people who write no bugs. They’re people who find them quickly — and calmly.' },
      { say: 'Next time is our last lesson: the patterns that turn up in almost every program, and one problem solved start to finish.' },
    ],
    recap: [
      'A bug is the program doing something you did not mean. Everyone writes them.',
      'Read the error: its kind, its message and its line.',
      'Method beats panic: reproduce, isolate, hypothesize, test.',
      'console.log is a flashlight. Change one thing at a time.',
      'Stuck for 15 minutes? Walk, write down what you tried, explain it to the duck.',
    ],
    words: [
      { term: 'bug', means: 'When a program does something its writer did not mean.' },
      { term: 'debugging', means: 'Finding and fixing bugs, step by step.' },
      { term: 'error message', means: "The computer's report of what went wrong, and on which line." },
      { term: 'SyntaxError', means: 'Code that is not valid JavaScript — like a missing bracket — so nothing runs.' },
      { term: 'ReferenceError', means: 'Using a name the program does not know. Usually a typo.' },
      { term: 'TypeError', means: 'Using a value the wrong way, like calling a number as a function.' },
      { term: 'hypothesis', means: 'A guess about the cause that you can test: “I think it is X because Y.”' },
      { term: 'rubber duck debugging', means: 'Explaining code out loud, line by line, until you hear the bug yourself.' },
    ],
    homework: {
      deed: 'Break a program on purpose and fix it by reading the errors',
      how: '1. Open your browser’s console (F12 on Windows, Cmd+Option+J on a Mac).\n2. Type a tiny working function, e.g. function double(n) { return n * 2; } and test it with double(4).\n3. Now break it three ways, one at a time: misspell a name, delete a bracket, call a number like a function.\n4. For each one, read the whole error and write down its kind, its message and what fixed it.\n5. Find a rubber duck — or a mug — and explain one of the fixes to it out loud.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors',
    },
  },

  // ───────────────────────────────────────────── 5
  {
    id: 'cs103-5',
    title: 'Patterns and the Whole Method',
    minutes: 15,
    goals: [
      'Recognize four loop patterns: count, sum, find the best, filter',
      'Loop over a list of values (an array)',
      'Solve a new problem start to finish with the whole method',
    ],
    steps: [
      {
        say: 'Last lesson. Today you’ll see something that makes programming far less scary: most programs are the same few patterns, again and again.',
        board: {
          title: 'Patterns That Come Back',
          lines: [
            'Most loops do one of four jobs:',
            'COUNT · SUM · FIND THE BEST · FILTER',
            'Learn the shapes once, use them forever',
            'Then: one problem, start to finish',
          ],
        },
      },
      {
        say: 'First we need lists. A list of values in JavaScript is called an array. Here’s the short version.',
        board: {
          title: 'An array is a list',
          code: `const rents = [1200, 950, 1800, 1400];

rents[0]      // 1200 — counting starts at 0
rents.length  // 4 — how many items

for (const rent of rents) {
  console.log(rent);  // each one in turn
}`,
        },
      },
      { say: 'Square brackets make the list. rents[0] is the first item — yes, zero. Programmers count from zero; you’ll get used to it.' },
      { say: 'And for…of walks the list: each time round, rent is the next item. That little loop is the engine of all four patterns.' },
      {
        say: 'Count and sum look alike. Start at zero before the loop. Inside, add 1 for a count — or add the value itself for a sum.',
        board: {
          title: 'Patterns 1 and 2: count and sum',
          code: `let count = 0;
let sum = 0;
for (const rent of rents) {
  if (rent >= 1000) {
    count = count + 1;
  }
  sum = sum + rent;
}
// count: 3    sum: 5350`,
        },
      },
      { say: 'Counting usually has an IF: count only the ones that match. Here, the units renting for 1,000 or more.' },
      { say: 'Spot the shape: a starting value, a loop, an update. Once you see it, you’ll see it everywhere.' },
      {
        say: 'Finding the best. Keep the best seen so far. For each item: is it better? Then it becomes the new best.',
        board: {
          title: 'Pattern 3: find the best',
          code: `let best = rents[0];
for (const rent of rents) {
  if (rent > best) {
    best = rent;
  }
}
// best: 1800`,
        },
      },
      { say: 'Why start best at rents[0] and not 0? If every number were negative, 0 would “win” without even being in the list. Start with a real item.' },
      {
        check: {
          ask: 'You want the cheapest rent instead of the highest. What do you change?',
          replies: [
            'Start best at 0',
            'Flip > to < in the IF',
            'Loop over the list backwards',
            'Add 1 to best each time',
          ],
          right: 1,
          why: 'Same pattern, opposite test: keep an item if it is LOWER than the best so far. Starting at 0 would be a bug — no rent is below 0, so 0 would win.',
        },
      },
      {
        say: 'Filtering builds a new list of only the items that pass a test. push adds an item to the end of an array.',
        board: {
          title: 'Pattern 4: filter',
          code: `const cheap = [];
for (const rent of rents) {
  if (rent < 1300) {
    cheap.push(rent);
  }
}
// cheap: [1200, 950]`,
        },
      },
      { say: 'Four patterns: count, sum, best, filter. That’s a huge share of the loops you’ll write this year.' },
      { say: 'In business, too. Deals closed this month? Count. Rent collected? Sum. Biggest tenant? Best. Units still empty? Filter.' },
      {
        code: {
          title: 'Four Patterns, One List',
          kind: 'js',
          prompt: 'Write four functions, one per pattern. Each takes a `list` of rents.\n\n`countAtLeast(list, amount)` — how many rents are `amount` or more.\n`total(list)` — all the rents added up.\n`highest(list)` — the biggest rent.\n`under(list, amount)` — a new list of the rents below `amount`, in their original order.',
          starter: `const rents = [1200, 950, 1800, 1400, 700];

// COUNT: how many rents are amount or more?
function countAtLeast(list, amount) {
  let count = 0;
  // loop over list, and count the matches
  return count;
}

// SUM: all the rents added up
function total(list) {
  return 0;
}

// BEST: the biggest rent
function highest(list) {
  return 0;
}

// FILTER: a new list of the rents below amount
function under(list, amount) {
  return [];
}

console.log(countAtLeast(rents, 1000)); // should be 3
`,
          tests: [
            { name: 'count: 3 rents of 1000 or more', run: 'countAtLeast(rents, 1000)', expect: 3 },
            { name: 'count: exactly 1800 counts', run: 'countAtLeast(rents, 1800)', expect: 1 },
            { name: 'count: none that high', run: 'countAtLeast(rents, 5000)', expect: 0 },
            { name: 'sum: 6050 in all', run: 'total(rents)', expect: 6050 },
            { name: 'best: 1800 is the highest', run: 'highest(rents)', expect: 1800 },
            { name: 'best: works on another list', run: 'highest([300, 900, 500])', expect: 900 },
            { name: 'filter: the rents under 1300', run: 'under(rents, 1300)', expect: [1200, 950, 700] },
            { name: 'filter: nothing under 500', run: 'under(rents, 500)', expect: [] },
          ],
          hints: [
            'Every one has the same shape: a starting value, a `for (const rent of list) { ... }` loop, and a `return` after the loop.',
            'Count: `if (rent >= amount) { count = count + 1; }`. Sum: `let sum = 0;` and `sum = sum + rent;`. Filter: `const result = [];` and `result.push(rent)` when `rent < amount`.',
            'Highest: `let best = list[0];` then inside the loop `if (rent > best) { best = rent; }`, and `return best;` after it.',
          ],
          solution: `const rents = [1200, 950, 1800, 1400, 700];

function countAtLeast(list, amount) {
  let count = 0;
  for (const rent of list) {
    if (rent >= amount) {
      count = count + 1;
    }
  }
  return count;
}

function total(list) {
  let sum = 0;
  for (const rent of list) {
    sum = sum + rent;
  }
  return sum;
}

function highest(list) {
  let best = list[0];
  for (const rent of list) {
    if (rent > best) {
      best = rent;
    }
  }
  return best;
}

function under(list, amount) {
  const result = [];
  for (const rent of list) {
    if (rent < amount) {
      result.push(rent);
    }
  }
  return result;
}

console.log(countAtLeast(rents, 1000));
`,
          after: 'Four patterns, and you’ll write them a thousand times. Later you’ll learn shortcuts for them — and you’ll know exactly what the shortcuts do.',
        },
      },
      { pause: 'Questions before the finale? Ask me anything — hold V to talk, or type it.' },
      { say: 'Now the finale. One new problem, and we use everything: examples, decomposition, a plan, a trace, the patterns, calm debugging.' },
      { say: 'The problem: a streak. You log your focus minutes each day. What’s your longest run of days in a row with at least 25 minutes?' },
      { say: 'Step one: understand it with an example, by hand. Say the week went 30, 40, 0, 25, 25, 25, 10.' },
      { say: 'Days 1 and 2 make a streak of 2. Day 3 breaks it. Days 4, 5 and 6 make a streak of 3. Day 7 breaks it. Longest: 3.' },
      { say: 'Step two: decompose. Walk the days. Keep the current streak. Remember the longest. That’s two patterns at once — count, and best.' },
      {
        say: 'Step three: the plan. Count the current run, keep the best, and reset to zero whenever a day breaks the streak.',
        board: {
          title: 'Plan it: the longest streak',
          code: `longestStreak(days):
  SET best to 0, current to 0
  FOR EACH minutes in days
    IF minutes is 25 or more
      ADD 1 to current
      IF current > best: SET best to current
    OTHERWISE
      SET current to 0
  GIVE BACK best`,
        },
      },
      { say: 'Step four: trace the plan with our week. current goes 1, 2, 0, 1, 2, 3, 0. best goes 1, 2, 2, 2, 2, 3, 3. Answer: 3. It works.' },
      {
        check: {
          ask: 'Trace the plan for [25, 10, 25, 25]. What does it give back?',
          replies: ['1', '2', '3', '4'],
          right: 1,
          why: 'current goes 1, 0, 1, 2 and best goes 1, 1, 1, 2. The 10 resets the run, so the most in a row is 2 — even though three days reached 25.',
        },
      },
      { say: 'Step five: translate it, comment by comment. Step six: test the odd cases on purpose — an empty week, a week with no good days.' },
      { say: 'Those odd inputs are called edge cases. Bugs love edges, so that’s exactly where you look.' },
      {
        code: {
          title: 'Your Longest Streak',
          kind: 'js',
          prompt: 'Turn the plan into code. `longestStreak(days)` gets a list of focus minutes, one number per day, and gives back the longest run of days in a row with `25` or more minutes.\n\n`longestStreak([30, 40, 0, 25, 25, 25, 10])` is `3`. An empty list, or a list with no good days, gives `0`.',
          starter: `// The plan:
// longestStreak(days):
//   SET best to 0, current to 0
//   FOR EACH minutes in days
//     IF minutes is 25 or more
//       ADD 1 to current
//       IF current > best: SET best to current
//     OTHERWISE
//       SET current to 0
//   GIVE BACK best

function longestStreak(days) {
  // translate the plan, comment by comment

  return 0;
}

console.log(longestStreak([30, 40, 0, 25, 25, 25, 10])); // should be 3
`,
          tests: [
            { name: 'the example week: 3', run: 'longestStreak([30, 40, 0, 25, 25, 25, 10])', expect: 3 },
            { name: 'exactly 25 minutes counts', run: 'longestStreak([25, 24, 25])', expect: 1 },
            { name: 'a perfect week', run: 'longestStreak([60, 60, 60, 60])', expect: 4 },
            { name: 'the best run can come first', run: 'longestStreak([40, 40, 40, 0, 30])', expect: 3 },
            { name: 'no good days: 0', run: 'longestStreak([10, 5, 0])', expect: 0 },
            { name: 'an empty list: 0', run: 'longestStreak([])', expect: 0 },
          ],
          hints: [
            'Start with `let best = 0;` and `let current = 0;` — `let`, because both change.',
            'The loop: `for (const minutes of days) { ... }`. Inside: `if (minutes >= 25) { ... } else { current = 0; }`.',
            'Inside the if: `current = current + 1;` then `if (current > best) { best = current; }`. After the loop, `return best;`.',
          ],
          solution: `function longestStreak(days) {
  // SET best to 0, current to 0
  let best = 0;
  let current = 0;
  // FOR EACH minutes in days
  for (const minutes of days) {
    // IF minutes is 25 or more
    if (minutes >= 25) {
      current = current + 1;
      if (current > best) {
        best = current;
      }
    } else {
      // OTHERWISE: the streak is broken
      current = 0;
    }
  }
  // GIVE BACK best
  return best;
}

console.log(longestStreak([30, 40, 0, 25, 25, 25, 10]));
`,
          after: 'That’s the whole method, start to finish — and a function you could really use to track your own streak.',
        },
      },
      {
        explain: {
          ask: 'Walk me through how you would solve a brand-new programming problem, from the moment you read it.',
          look: ['examples', 'steps', 'pseudocode', 'trace', 'test'],
          model: 'Work a few examples by hand to understand it. Break it into steps and write them as pseudocode. Trace the plan. Translate it into code comment by comment, test the edge cases, and debug calmly if something breaks.',
        },
      },
      {
        note: {
          prompt: 'Write the whole method as your own checklist — the one you would tape next to your screen.',
          example: '1. Examples by hand 2. Break it down 3. Pseudocode 4. Trace the plan 5. Code it, comment by comment 6. Test edge cases 7. Bug? Read, isolate, change one thing. Timer on.',
        },
      },
      { say: 'One last thing, from me to you. Consistency doesn’t come from willpower. It comes from small steps that are easy to start.' },
      { say: 'Fifteen minutes a day beats a five-hour burst once a month. Your streak function knows that now, too.' },
      { say: 'You came in thinking programming was typing code. It’s mostly thinking — and now you have a method for the thinking.' },
      { say: 'Every expert was once a beginner who kept going. So keep going. I’ll see you around the Hall.' },
    ],
    recap: [
      'An array is a list: rents[0] is the first item, rents.length is how many.',
      'Four patterns — count, sum, find the best, filter — each a start value, a loop and an update.',
      'Start “find the best” with a real item from the list, not 0.',
      'The whole method: examples, decompose, pseudocode, trace, code, test edge cases, debug calmly.',
      'Small steps that are easy to start beat bursts of willpower.',
    ],
    words: [
      { term: 'array', means: 'A list of values in order, written in square brackets: [1, 2, 3].' },
      { term: 'index', means: "An item's position in an array, counted from 0." },
      { term: 'for…of', means: 'A loop that visits each item of an array in turn.' },
      { term: 'push', means: 'Adds an item to the end of an array.' },
      { term: 'pattern', means: 'A shape of code that solves a common job, used again and again.' },
      { term: 'edge case', means: 'An unusual input — empty, zero, the very largest — where bugs often hide.' },
    ],
    homework: {
      deed: 'Code the four loop patterns on a list of my own real numbers',
      how: '1. Pick a real list of numbers: what you spent each day this week, or the rents of 5 listings near you.\n2. On paper, write one plan for each pattern: count (how many over some amount), sum, highest, and filter (the ones under some amount).\n3. Open your browser’s console (F12, or Cmd+Option+J on a Mac).\n4. Make your array — const nums = [ ... ]; — and code each plan with a for…of loop.\n5. Check each answer against one you worked by hand.\n6. Bonus: log your focus minutes every day for a week, then run longestStreak on them.',
      link: 'https://javascript.info/array',
    },
  },
  // ───────────────────────────────────────────── 6
  {
    id: 'cs103-6',
    title: 'Edge Cases Before Code',
    minutes: 12,
    goals: [
      'Find the unusual inputs a plan has to survive',
      'Decide, in words, what the answer should be at each edge',
      'Write a table of examples before you write the code',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: Practice. Same method as before, on messier material, the way real work arrives. Today: the odd inputs.',
        board: {
          title: 'Edge Cases Before Code',
          lines: [
            'Unit 2 · Practice',
            'An edge case is an input at the edge of normal',
            'Find the edges before they find you',
            'Decide the answer, write it down, then code',
          ],
        },
      },
      { say: 'In Unit 1 you broke problems down, planned in pseudocode and traced by hand. Now we use all of it, harder.' },
      { say: 'Here is a job. A landlord keeps a list of rents, one number per unit. A vacant unit is stored as 0. She wants the average rent.' },
      {
        say: 'A first plan, quick and natural: add up all the rents, divide by how many units, give back the answer.',
        board: {
          title: 'The first plan',
          code: `averageRent(rents):
  ADD up all the rents
  DIVIDE by how many units there are
  GIVE BACK the answer`,
        },
      },
      { say: 'Try it on [1200, 0, 1500, 0, 900]. The sum is 3600 over 5 units: 720. But no tenant pays 720. The vacant units dragged it down.' },
      { say: 'The plan was fine for the easy case. It failed at an edge: an input that is allowed, but not the usual shape.' },
      {
        say: 'So before you code, hunt the edges on purpose. Ask these questions about every input.',
        board: {
          title: 'Hunt the edges',
          lines: [
            'Empty: what if the list has nothing in it?',
            'One item: does it still work with just one?',
            'All the same: every unit vacant, every rent equal?',
            'Odd values: zero, negative, blank, huge?',
            'Each time ask: what SHOULD happen here?',
          ],
        },
      },
      {
        check: {
          ask: 'In JavaScript, what is 0 / 0? That is what the first plan does with an empty list.',
          replies: ['0', 'NaN, which means “not a number”', 'An error that stops the program', 'Infinity'],
          right: 1,
          why: 'JavaScript does not crash. It hands back NaN and keeps going, so the bad value slides quietly into your report.',
        },
      },
      { say: 'That is why edges matter. A loud crash gets fixed in minutes. A quiet NaN can sit in a report until a client spots it.' },
      { say: 'Next, decide what the answer should be. For an average over no paying units, there is no true average. We choose 0 and write it down.' },
      { say: 'Notice that is a decision, not a fact. Another team might choose “no answer”. What matters is that you decide on purpose.' },
      {
        say: 'Now the fixed plan. It counts only the paying units and guards the empty case before dividing.',
        board: {
          title: 'The fixed plan',
          code: `averageRent(rents):
  SET total to 0, paying to 0
  FOR EACH rent in rents
    IF rent is more than 0
      ADD rent to total, ADD 1 to paying
  IF paying is 0: GIVE BACK 0
  GIVE BACK total divided by paying`,
        },
      },
      {
        check: {
          ask: 'Using the fixed plan, what does averageRent([0, 0]) give back?',
          replies: ['NaN', '1', 'Nothing, the program crashes', '0'],
          right: 3,
          why: 'No rent is more than 0, so paying stays 0. The guard gives back 0 before any division happens.',
        },
      },
      {
        say: 'Last habit: write the edge cases as a table of examples, with the answers you want, before you write any code.',
        board: {
          title: 'A table of examples',
          lines: [
            '[1200, 0, 1500, 0, 900]  →  1200',
            '[]  →  0',
            '[0, 0]  →  0',
            '[950]  →  950',
            'Hand-worked first. The code has to match it.',
          ],
        },
      },
      { say: 'That table is your first set of tests. In lesson 9 you will run tables like it.' },
      {
        solve: {
          title: 'Trace the fixed plan',
          prompt: 'Run the fixed plan by hand on `[800, 0, 1000, 0, 0, 1200]`. What does `averageRent` give back?',
          answer: 1000,
          unit: 'dollars',
          hints: [
            'Skip every 0. Which rents are left?',
            'The paying rents are 800, 1000 and 1200. That is 3 units.',
            'Total 3000 divided by 3 paying units.',
          ],
          solution: 'Paying rents: 800, 1000, 1200. total = 3000, paying = 3. 3000 / 3 = 1000.',
          after: 'A thousand. By hand first, and the code will have to agree.',
        },
      },
      {
        code: {
          title: 'The Average Rent',
          kind: 'js',
          prompt: 'Turn the fixed plan into code. `averageRent(rents)` gives back the average of the rents that are more than `0`, or `0` when no unit is paying.\n\n`averageRent([1200, 0, 1500, 0, 900])` is `1200`.',
          starter: `// averageRent(rents):
//   SET total to 0, paying to 0
//   FOR EACH rent in rents
//     IF rent is more than 0
//       ADD rent to total, ADD 1 to paying
//   IF paying is 0: GIVE BACK 0
//   GIVE BACK total divided by paying

function averageRent(rents) {
  // translate the plan, comment by comment

  return 0;
}

console.log(averageRent([1200, 0, 1500, 0, 900])); // should be 1200
`,
          tests: [
            { name: 'the example: 1200', run: 'averageRent([1200, 0, 1500, 0, 900])', expect: 1200 },
            { name: 'an empty list: 0', run: 'averageRent([])', expect: 0 },
            { name: 'all vacant: 0', run: 'averageRent([0, 0])', expect: 0 },
            { name: 'a single unit', run: 'averageRent([950])', expect: 950 },
            { name: 'two paying units', run: 'averageRent([800, 1000])', expect: 900 },
          ],
          hints: [
            'Start with `let total = 0;` and `let paying = 0;`, then `for (const rent of rents) { ... }`.',
            'Inside the loop: `if (rent > 0) { total = total + rent; paying = paying + 1; }`.',
            'After the loop: `if (paying === 0) { return 0; }` and then `return total / paying;`.',
          ],
          solution: `function averageRent(rents) {
  // SET total to 0, paying to 0
  let total = 0;
  let paying = 0;
  // FOR EACH rent in rents
  for (const rent of rents) {
    // IF rent is more than 0
    if (rent > 0) {
      total = total + rent;
      paying = paying + 1;
    }
  }
  // IF paying is 0: GIVE BACK 0
  if (paying === 0) {
    return 0;
  }
  // GIVE BACK total divided by paying
  return total / paying;
}

console.log(averageRent([1200, 0, 1500, 0, 900]));
`,
          after: 'Every edge in the table passes. The thinking happened before the typing, which is the whole point.',
        },
      },
      { pause: 'Any questions so far? Edge cases are a habit, so ask about any input you can think of.' },
      {
        note: {
          prompt: 'Think of a list you use in real life. Write three edge cases for it and the answer you would want at each one.',
          example: 'List: my daily study minutes. Empty week → say “no data”. Every day 0 → average 0. One day only → that day’s number.',
        },
      },
      { say: 'You will use this every time you code. The easy case teaches you the idea; the edges teach you whether you really have it.' },
    ],
    recap: [
      'An edge case is an allowed input at the edge of normal: empty, one item, all the same, zero, odd.',
      'JavaScript turns a bad calculation into NaN without crashing, so guard the edges yourself.',
      'Decide what the answer should be at each edge, and write that decision down.',
      'Write a table of examples before coding. It becomes your tests.',
    ],
    words: [
      { term: 'edge case', means: 'An allowed but unusual input, such as an empty list, a zero or a single item, where plans often break.' },
      { term: 'NaN', means: 'JavaScript’s “not a number”. Calculations like 0 / 0 give it, and it spreads quietly through later math.' },
      { term: 'guard', means: 'A check, usually an if, that handles a bad or empty case before the main work can go wrong.' },
      { term: 'expected output', means: 'The answer you decided, by hand, a program should give for an input.' },
    ],
    homework: {
      deed: 'Write an edge-case table for a list from my own life',
      how: '1. Pick a real list of numbers: your last ten grocery totals, weekly gym minutes, or the prices of five places you looked at.\n2. On paper or in a notes file, write what you would want to know about it: an average, a highest, a total.\n3. List at least four edge cases: empty, one item, all the same, and one odd value such as 0.\n4. For each, write the answer you would want, and why.\n5. Save the table. You will turn it into real tests later in this class.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN',
    },
  },

  // ───────────────────────────────────────────── 7
  {
    id: 'cs103-7',
    title: 'Tracing Two Things at Once',
    minutes: 12,
    goals: [
      'Trace a loop that changes more than one variable',
      'Predict an answer by hand before you run the code',
      'Test the boundary where a rule flips from yes to no',
    ],
    steps: [
      {
        say: 'Welcome back. In lesson 3 you traced one variable. Real loops juggle two or three, and bugs hide where they meet.',
        board: {
          title: 'Tracing Two Things at Once',
          lines: [
            'A trace table has a column for every variable',
            'One row for every pass of the loop',
            'Predict first, then run, then compare',
            'Today: a bank balance, day by day',
          ],
        },
      },
      { say: 'Here is the case. You start with 100 dollars in a checking account. Each day, money comes in or goes out.' },
      { say: 'You want the first day the balance dips below zero. That is an overdraft, and banks charge fees for it.' },
      {
        say: 'The plan: add each day’s change to the balance, and the moment the balance is below zero, give back that day’s number.',
        board: {
          title: 'The plan',
          code: `firstOverdraft(start, changes):
  SET balance to start
  FOR EACH change, counting days from 1
    ADD change to balance
    IF balance is below 0: GIVE BACK this day
  GIVE BACK 0`,
        },
      },
      { say: 'Giving back 0 at the end means “it never happened”. Days start at 1, so 0 can never be a real day. That is a decision, written down.' },
      { say: 'Trace it with a start of 100 and changes of minus 40, minus 70, plus 50 and minus 90. One row for each pass.' },
      {
        say: 'Here is the trace. Read it row by row, and watch both columns move.',
        board: {
          title: 'The trace',
          lines: [
            'day | change | balance | below 0?',
            ' 1  |  -40   |   60    | no',
            ' 2  |  -70   |  -10    | YES, give back 2',
            'The loop stops on day 2',
          ],
        },
      },
      { say: 'See that it never reaches day 3? The return leaves the whole function at once. A trace shows that. Guessing would not.' },
      {
        check: {
          ask: 'If the loop did not stop, what would the balance be at the end of day 3?',
          replies: ['-60', '40', '60', '90'],
          right: 1,
          why: 'Day 2 ended at -10. Day 3 adds +50, so the balance would be 40.',
        },
      },
      { say: 'The habit that makes tracing worth it: before you run the code, write down your predicted answer. Then run it.' },
      { say: 'If the run disagrees, one of you is wrong. Do not guess which. Trace the code until you find the exact row where it parted from your prediction.' },
      {
        say: 'Now the boundary. Is a balance of exactly 0 an overdraft? In most banks it is not. Money is not below zero until it is under zero.',
        board: {
          title: 'The boundary',
          lines: [
            'Below zero means balance < 0',
            'Not balance <= 0',
            'Test exactly 0: start 100, change -100',
            'Expected: 0, no overdraft ever happened',
          ],
        },
      },
      {
        check: {
          ask: 'With a start of 100 and a single change of -100, what does the plan give back?',
          replies: ['1', '2', '-1', '0'],
          right: 3,
          why: 'The balance ends at exactly 0, which is not below 0. The loop never returns early, so the plan reaches GIVE BACK 0.',
        },
      },
      { say: 'Boundaries are where less-than and less-than-or-equal swap places. One character, a different answer. Always test the exact boundary.' },
      {
        solve: {
          title: 'Count the red days',
          prompt: 'You start with `250`. The daily changes are `-100, -200, 300, -400, 100`. On how many days does the balance END below zero?',
          answer: 3,
          unit: 'days',
          hints: [
            'Make a table: one row per day, with the balance after each change.',
            'The balances are 150, -50, 250, -150, -50.',
            'Count the balances under zero.',
          ],
          solution: 'Balances: 250 − 100 = 150; 150 − 200 = −50; −50 + 300 = 250; 250 − 400 = −150; −150 + 100 = −50. Below zero on days 2, 4 and 5: three days.',
          after: 'Three. A column for the balance and a tally for the red days: two variables, one table.',
        },
      },
      {
        code: {
          title: 'The First Overdraft',
          kind: 'js',
          prompt: 'Turn the plan into code. `firstOverdraft(start, changes)` gives back the day number, counting from 1, on which the balance first goes below `0`, or `0` if it never does.\n\n`firstOverdraft(100, [-40, -70, 50, -90])` is `2`.',
          starter: `// firstOverdraft(start, changes):
//   SET balance to start
//   FOR EACH change, counting days from 1
//     ADD change to balance
//     IF balance is below 0: GIVE BACK this day
//   GIVE BACK 0

function firstOverdraft(start, changes) {
  // translate the plan. Hint: a loop with i from 0 can give day i + 1

  return 0;
}

console.log(firstOverdraft(100, [-40, -70, 50, -90])); // should be 2
`,
          tests: [
            { name: 'the example: day 2', run: 'firstOverdraft(100, [-40, -70, 50, -90])', expect: 2 },
            { name: 'never below zero', run: 'firstOverdraft(500, [-100, 50])', expect: 0 },
            { name: 'the very first day', run: 'firstOverdraft(0, [-1])', expect: 1 },
            { name: 'no changes at all', run: 'firstOverdraft(50, [])', expect: 0 },
            { name: 'exactly zero is not below', run: 'firstOverdraft(100, [-100])', expect: 0 },
            { name: 'a late overdraft', run: 'firstOverdraft(100, [10, 10, -150])', expect: 3 },
          ],
          hints: [
            'Use `let balance = start;` and a loop `for (let i = 0; i < changes.length; i++)`.',
            'Inside: `balance = balance + changes[i];` then `if (balance < 0) { return i + 1; }`.',
            'After the loop, `return 0;`. Use `<`, not `<=`, so exactly zero does not count.',
          ],
          solution: `function firstOverdraft(start, changes) {
  // SET balance to start
  let balance = start;
  // FOR EACH change, counting days from 1
  for (let i = 0; i < changes.length; i++) {
    // ADD change to balance
    balance = balance + changes[i];
    // IF balance is below 0: GIVE BACK this day
    if (balance < 0) {
      return i + 1;
    }
  }
  // never below zero
  return 0;
}

console.log(firstOverdraft(100, [-40, -70, 50, -90]));
`,
          after: 'Done. And the boundary test caught what a quick look at the code would have missed.',
        },
      },
      { pause: 'Questions so far? This one comes up constantly: loops, counters, and where to stop.' },
      {
        explain: {
          ask: 'Explain to a friend how a trace table catches mistakes that just reading the code does not.',
          look: ['column', 'variable', 'row', 'predict'],
          model: 'A trace table has a column for each variable and a row for each pass of the loop. You write what each variable really holds, so you see exactly where the code parts from what you predicted.',
        },
      },
      { say: 'Next time: the bugs people really make, and how to spot each one by its face.' },
    ],
    recap: [
      'A trace table has one column per variable and one row per pass of the loop.',
      'Write your predicted answer first, then run. A mismatch tells you to look for the exact row.',
      'return leaves the whole function at once, so later passes never happen.',
      'Always test the exact boundary: below zero is < 0, which exactly zero does not meet.',
    ],
    words: [
      { term: 'trace table', means: 'A table with a column for every variable and a row for every pass of a loop, filled in by hand.' },
      { term: 'boundary', means: 'The exact input where a rule flips from yes to no, such as a balance of exactly 0.' },
      { term: 'counter', means: 'A variable that goes up by one each time something happens, such as the days counted.' },
      { term: 'prediction', means: 'The answer you work out by hand before running code, to compare with what the code gives.' },
    ],
    homework: {
      deed: 'Trace a real week of my money by hand, then check it',
      how: '1. Open your bank app or a receipt pile (keep this page to yourself). Write down your balance at the start of a recent week, and every amount that came in or went out that week.\n2. On paper, draw a trace table: day, change, balance after.\n3. Fill it in row by row. Circle any day the balance would have gone below a limit you choose (such as 50 dollars).\n4. In your browser console (F12), type a small loop that does the same sum and compare its final balance with your table.\n5. Keep the page with your table and the matching console result.',
    },
  },

  // ───────────────────────────────────────────── 8
  {
    id: 'cs103-8',
    title: 'The Bugs People Really Make',
    minutes: 13,
    goals: [
      'Recognize five common bugs by how they look',
      'Fix a bug by finding the first wrong value',
      'Keep money in whole cents to avoid decimal surprises',
    ],
    steps: [
      {
        say: 'In Unit 1 you learned to debug calmly. Today that method gets practice on the bugs that really show up, week after week.',
        board: {
          title: 'The Bugs People Really Make',
          lines: [
            'Five bugs cause most beginner pain',
            'Learn their faces and you spot them fast',
            'Off by one · text for numbers · = for ===',
            'Decimals · a missing return',
          ],
        },
      },
      {
        say: 'Bug one: off by one. A loop goes one step too far, usually because someone wrote less-than-or-equal.',
        board: {
          title: 'Bug 1: off by one',
          code: `for (let i = 0; i <= rents.length; i++) {
  total = total + rents[i];
}
// rents.length is 3, so i runs 0, 1, 2, 3
// rents[3] is undefined
// total + undefined is NaN`,
        },
      },
      { say: 'An array of three items has places 0, 1 and 2. The last place is length minus 1. Use less-than, or use for…of, which cannot overrun.' },
      {
        say: 'Bug two: text where you wanted a number. Form boxes, files and web pages all hand you text, even when it looks like 5.',
        board: {
          title: 'Bug 2: text, not numbers',
          lines: [
            '"5" + 3 is "53"  (joined as text)',
            '"5" - 3 is 2  (minus forces a number)',
            'Forms and files give you text',
            'Fix it: Number("5") + 3 is 8',
          ],
        },
      },
      {
        check: {
          ask: 'What does "10" + 5 give in JavaScript?',
          replies: ['15', '105, joined as text', '5', 'An error'],
          right: 1,
          why: 'When one side of + is text, JavaScript joins instead of adding. The plus sign is the only one that does this; minus always does math.',
        },
      },
      {
        say: 'Bug three: one equals sign where you need three. A single = stores a value. Three === asks a question.',
        board: {
          title: 'Bug 3: = is not ===',
          lines: [
            'if (x = 5) stores 5 in x, then says yes',
            'if (x === 5) asks whether x is 5',
            'Use === to compare',
            'Use = only to store',
          ],
        },
      },
      { say: 'This one is nasty because the program runs without an error. It just takes the same branch every time.' },
      {
        say: 'Bug four: decimals. Computers store them in binary, and some simple decimals have no exact binary form.',
        board: {
          title: 'Bug 4: decimals',
          lines: [
            '0.1 + 0.2 is 0.30000000000000004',
            'Binary cannot hold 0.1 exactly',
            'For money, count whole cents: 1999, not 19.99',
            'Or round: Math.round(x * 100) / 100',
          ],
        },
      },
      {
        check: {
          ask: 'You are adding up prices like $19.99 for a receipt. What is the safest way to store them?',
          replies: ['As whole cents, like 1999', 'As decimals, and hope', 'As text, like "19.99"', 'As dollars and cents in two lists'],
          right: 0,
          why: 'Whole numbers are exact. Add cents, then divide by 100 only when you print. Real payment systems work in cents for this reason.',
        },
      },
      {
        say: 'Bug five: a function that does the math and forgets to give it back. Without a return, the answer is undefined.',
        board: {
          title: 'Bug 5: a missing return',
          code: `function addTax(price) {
  price * 1.08;
}
console.log(addTax(100));  // undefined`,
        },
      },
      { say: 'The math ran. Then the answer was thrown away, because nobody said “give it back”. Fix: return price * 1.08.' },
      { say: 'How to catch any of them: when you see NaN or undefined, you have probably met bug one, two or five. Print values and find the first wrong one.' },
      { say: 'That is the Unit 1 method working: reproduce it, print the values, find the first thing that is wrong, change one thing, run again.' },
      { pause: 'Any questions so far? Bring me any bug you have actually hit. They are all someone’s favorite.' },
      {
        solve: {
          title: 'Predict the strange answer',
          prompt: 'What does this give? `"10" + 5 - 5`. Work left to right, one operator at a time. Type the number.',
          answer: 100,
          hints: [
            'Left to right. First, "10" + 5. Is the plus adding or joining?',
            '"10" + 5 is the text "105".',
            'Then "105" - 5: minus forces a number, so it is 105 - 5.',
          ],
          solution: '"10" + 5 joins into the text "105". Then "105" - 5: minus turns the text into a number, so 105 − 5 = 100.',
          after: '100, not 10. Two bugs in one line. This is exactly why you trace.',
        },
      },
      { say: 'Now three small functions, each with one bug from today. Fix them one at a time, and run after every fix.' },
      {
        code: {
          title: 'Three Bugs, Three Fixes',
          kind: 'js',
          prompt: 'Each function has one bug from today’s list. Fix all three.\n\n`totalRent` adds up a list of rents. `withFee` adds a 50 dollar fee to a deposit that arrives as text, like `"1200"`. `isFiveHundred` says whether a balance is exactly `500`.',
          starter: `// 1. Add up all the rents
function totalRent(rents) {
  let total = 0;
  for (let i = 0; i <= rents.length; i++) {
    total = total + rents[i];
  }
  return total;
}

// 2. The deposit arrives as text from a form, like "1200"
function withFee(depositText) {
  return depositText + 50;
}

// 3. Is the balance exactly 500?
function isFiveHundred(balance) {
  if (balance = 500) {
    return true;
  }
  return false;
}
`,
          tests: [
            { name: 'totalRent adds up', run: 'totalRent([1200, 900, 1500])', expect: 3600 },
            { name: 'totalRent of nothing', run: 'totalRent([])', expect: 0 },
            { name: 'withFee adds numbers', run: "withFee('1200')", expect: 1250 },
            { name: 'withFee on zero', run: "withFee('0')", expect: 50 },
            { name: '500 is five hundred', run: 'isFiveHundred(500)', expect: true },
            { name: '400 is not', run: 'isFiveHundred(400)', expect: false },
            { name: '600 is not', run: 'isFiveHundred(600)', expect: false },
          ],
          hints: [
            'Bug 1 is the loop’s test. The last place is `rents.length - 1`, so use `<`, not `<=`.',
            'Bug 2: turn the text into a number first. `Number(depositText) + 50`.',
            'Bug 3: compare with three equals signs, `balance === 500`.',
          ],
          solution: `function totalRent(rents) {
  let total = 0;
  for (let i = 0; i < rents.length; i++) {
    total = total + rents[i];
  }
  return total;
}

function withFee(depositText) {
  return Number(depositText) + 50;
}

function isFiveHundred(balance) {
  if (balance === 500) {
    return true;
  }
  return false;
}
`,
          after: 'Three bugs, three one-character-ish fixes. Next time one of these turns up, you will know its face.',
        },
      },
      {
        note: {
          prompt: 'Write your own field guide: one line for each of the five bugs, with how it looks and how you would spot it.',
          example: 'Off by one: NaN from a loop that used <=. Text: "53" instead of 8. = vs ===: if always true. Decimals: 0.30000000000000004. Missing return: undefined.',
        },
      },
      { say: 'Keep that field guide near your screen. Most bugs you meet this year will be one of those five wearing a different hat.' },
    ],
    recap: [
      'Off by one: a loop with <= runs past the end of an array and gives NaN.',
      'Forms and files give text. + joins text, so convert with Number() first.',
      'One = stores, three === compares. A single = in an if is a classic bug.',
      'Decimals are inexact, so count money in whole cents. A function with no return gives undefined.',
    ],
    words: [
      { term: 'off by one', means: 'A bug where a loop or count runs one step too far or stops one too soon.' },
      { term: 'undefined', means: 'JavaScript’s “nothing here”: an array place that does not exist, or a function that returned nothing.' },
      { term: '===', means: 'The comparison operator: it asks whether two values are the same, without changing either one.' },
      { term: 'floating point', means: 'How computers store decimals in binary, which is why 0.1 + 0.2 is not exactly 0.3.' },
      { term: 'return', means: 'The word that hands a function’s answer back to whoever called it.' },
    ],
    homework: {
      deed: 'Make a bug field guide and break each bug on purpose',
      how: '1. Open your browser console (F12, or Cmd+Option+J on a Mac).\n2. Type each of these and note what comes back: "10" + 5, "10" - 5, 0.1 + 0.2, and a loop over [1, 2, 3] that uses <= .\n3. Write a one-line function with no return and log what it gives.\n4. In a notes file, write one line for each of the five bugs: how it looks, and the fix.\n5. Add a sixth bug you have hit in real life, in code or in a spreadsheet.',
      link: 'https://javascript.info/type-conversions',
    },
  },

  // ───────────────────────────────────────────── 9
  {
    id: 'cs103-9',
    title: 'Prove It Works: Tests You Write',
    minutes: 13,
    goals: [
      'Write the table of examples before the code',
      'Pick typical, edge and boundary cases for a rule',
      'Write a small check function that reports PASS or FAIL',
    ],
    steps: [
      {
        say: 'Unit 1 ended with tracing by hand. A test is that same idea, kept: an input, the answer you expect, and a computer that checks.',
        board: {
          title: 'Prove It Works',
          lines: [
            'A test is an example that checks itself',
            'Write the table first, then the code',
            'Test the typical, the edge and the boundary',
            'Today: a commission, and a tiny test helper',
          ],
        },
      },
      { say: 'Why bother? Because the next change you make, next week, can break something quietly. Tests tell you in a second instead of a month.' },
      { say: 'Case: an agent’s commission. This rule is made up for class, since real commissions are negotiated, but tiers like it are common.' },
      { say: 'The rule: 5 percent of the first 100,000 dollars of a sale, and 2.5 percent of anything above that.' },
      {
        say: 'Before any code, work out some answers by hand. That is the table the code must match.',
        board: {
          title: 'The table, by hand',
          lines: [
            '50000  →  2500',
            '100000  →  5000   (right at the boundary)',
            '300000  →  10000   (5000 + 2.5% of 200000)',
            '0  →  0   (nothing sold)',
            'Worked first. The code has to agree.',
          ],
        },
      },
      {
        check: {
          ask: 'By the rule, what is the commission on a 120,000 dollar sale?',
          replies: ['6000', '5000', '5500', '3000'],
          right: 2,
          why: 'The first 100,000 earns 5,000. The extra 20,000 earns 2.5 percent, which is 500. Together: 5,500.',
        },
      },
      { say: 'Good tests come in three kinds. A typical case from the middle. An edge, like zero. And a boundary, where the rule changes.' },
      {
        say: 'Here the boundary is 100,000 itself, and a little above it. That is where less-than and less-than-or-equal swap, and bugs live.',
        board: {
          title: 'Three kinds of test',
          lines: [
            'Typical: 50000',
            'Edge: 0',
            'Boundary: 100000 and 100200',
            'Odd: a negative price?',
            'Decide on the odd ones, then write them down',
          ],
        },
      },
      { say: 'A negative price makes no sense. Decide now: refuse it, or give back 0. We will give back 0. Writing it down is what counts.' },
      { say: 'Notice what the table does for you. Once the answers are on paper, the code stops being a guess and becomes a match to make.' },
      { say: 'One more tip. Do the tier math with whole numbers, multiply first and divide last. It dodges the decimal surprises from last lesson.' },
      {
        say: 'Now the helper. Ten lines make you a tiny test runner. Real teams use tools like Jest or Vitest, which do the same job with more polish.',
        board: {
          title: 'A test helper',
          code: `function check(name, actual, expected) {
  if (actual === expected) {
    console.log('PASS: ' + name);
  } else {
    console.log('FAIL: ' + name + ' (expected '
      + expected + ', got ' + actual + ')');
  }
}
check('typical', commission(50000), 2500);`,
        },
      },
      {
        check: {
          ask: 'Why test the boundary, 100000 itself, as well as a typical sale?',
          replies: [
            'Boundaries are where < and <= bugs hide',
            'Large numbers run slowly',
            'It is the only number that works',
            'It proves the code is perfect',
          ],
          right: 0,
          why: 'If the code says price < 100000 where it should say <=, only the exact boundary shows it. Tests never prove perfection, they catch the mistakes you thought of.',
        },
      },
      {
        solve: {
          title: 'Work one by hand',
          prompt: 'By the rule, what is the commission on a `250000` dollar sale? 5% of the first 100,000, 2.5% of the rest.',
          answer: 8750,
          unit: 'dollars',
          accept: ['$8,750'],
          hints: [
            'The first 100,000 earns 5,000.',
            'The rest is 250000 − 100000 = 150000.',
            '2.5% of 150000 is 3750. Add the two parts.',
          ],
          solution: 'First 100,000 at 5% = 5,000. The other 150,000 at 2.5% = 3,750. Together 8,750.',
          after: 'That is a row in your table. Now two exercises: the helper first, then the real function.',
        },
      },
      {
        code: {
          title: 'Your Own Test Helper',
          kind: 'js',
          prompt: 'Write `check(name, actual, expected)`. If `actual === expected` print `PASS: ` and the name. Otherwise print `FAIL: ` and the name, then ` (expected X, got Y)`.\n\nThe calls at the bottom test a function `tripled` that has a bug. Your helper will show it. Fix `tripled` until all three print PASS.',
          starter: `// 1. Write check(name, actual, expected) here


// 2. This function has a bug. The helper will show it.
function tripled(n) {
  return n * 2;
}

// 3. Three tests
check('triple 2', tripled(2), 6);
check('triple 0', tripled(0), 0);
check('triple -1', tripled(-1), -3);
`,
          tests: [
            { name: 'all three print PASS', logs: ['PASS: triple 2', 'PASS: triple 0', 'PASS: triple -1'] },
            { name: 'the helper compares with ===', uses: '===' },
            { name: 'the helper reports failures too', uses: 'FAIL' },
          ],
          hints: [
            'Start with `function check(name, actual, expected) {`. Inside, `if (actual === expected) { ... } else { ... }`.',
            'Print with `console.log(\'PASS: \' + name);`. For the else, join the pieces with +.',
            'Run it first. Two lines say FAIL. The bug is in `tripled`: multiply by 3, not 2.',
          ],
          solution: `function check(name, actual, expected) {
  if (actual === expected) {
    console.log('PASS: ' + name);
  } else {
    console.log('FAIL: ' + name + ' (expected ' + expected + ', got ' + actual + ')');
  }
}

function tripled(n) {
  return n * 3;
}

check('triple 2', tripled(2), 6);
check('triple 0', tripled(0), 0);
check('triple -1', tripled(-1), -3);
`,
          after: 'You wrote a test runner, found a bug with it, and fixed the bug. That loop is how professional code stays honest.',
        },
      },
      {
        code: {
          title: 'The Agent’s Commission',
          kind: 'js',
          prompt: 'Write `commission(price)`: 5% of the first `100000`, 2.5% of anything above it, and `0` for a price of `0` or less.\n\nTip: multiply first, divide last. Use `price * 5 / 100`.',
          starter: `function commission(price) {
  // odd case: no commission on 0 or less

  // the first 100000 earns 5%

  // above 100000, the extra earns 2.5%
  return 0;
}

console.log(commission(50000));   // 2500
console.log(commission(300000));  // 10000
`,
          tests: [
            { name: 'a typical sale', run: 'commission(50000)', expect: 2500 },
            { name: 'exactly at the boundary', run: 'commission(100000)', expect: 5000 },
            { name: 'just over the boundary', run: 'commission(100200)', expect: 5005 },
            { name: 'a large sale', run: 'commission(300000)', expect: 10000 },
            { name: 'between the tiers', run: 'commission(120000)', expect: 5500 },
            { name: 'nothing sold', run: 'commission(0)', expect: 0 },
            { name: 'a negative price gives 0', run: 'commission(-500)', expect: 0 },
          ],
          hints: [
            'Handle the odd case first: `if (price <= 0) { return 0; }`.',
            'Up to the boundary: `if (price <= 100000) { return price * 5 / 100; }`.',
            'Above it: `return 5000 + (price - 100000) * 25 / 1000;`.',
          ],
          solution: `function commission(price) {
  if (price <= 0) {
    return 0;
  }
  if (price <= 100000) {
    return price * 5 / 100;
  }
  return 5000 + (price - 100000) * 25 / 1000;
}

console.log(commission(50000));
console.log(commission(300000));
`,
          after: 'Seven tests, all green. Next week, if you change this rule, the table tells you at once what you broke.',
        },
      },
      { pause: 'Questions so far? Tests are one of the habits that separate a hobby script from work people trust.' },
      {
        note: {
          prompt: 'Pick something you could build. Write its test table: two typical cases, one edge, one boundary, and what the answer should be for each.',
          example: 'A tip splitter. 4 people, $80 → $20 each. 1 person → whole bill. $0 → $0. Odd: what if 3 people split $10?',
        },
      },
      { say: 'Next, Unit 3: how people paid to write code do all this at work, starting with the most common job of all, a vague request.' },
    ],
    recap: [
      'A test is an input, the expected answer worked out by hand, and a computer that checks.',
      'Test a typical case, an edge, and the exact boundary where a rule changes.',
      'Decide what odd inputs should do, and write that down as a test too.',
      'A check helper that prints PASS or FAIL is a working test runner in ten lines.',
    ],
    words: [
      { term: 'test', means: 'An input together with the answer you expect, run by the computer so you do not have to check by eye.' },
      { term: 'expected', means: 'The answer you worked out by hand that the code should give.' },
      { term: 'actual', means: 'The answer the code really gave. A test compares it with the expected one.' },
      { term: 'tier', means: 'A band of a rule with its own rate, such as 5% on the first 100,000 and 2.5% above.' },
      { term: 'regression', means: 'Something that used to work and broke after a change. Tests catch regressions.' },
    ],
    homework: {
      deed: 'Write and run a test table for one function of my own',
      how: '1. Choose one small calculation you do in real life: a tip, a tax, a split bill, a grade average.\n2. On paper, write at least six test rows: typical, edge, boundary, odd. Work every expected answer out by hand.\n3. In your browser console (F12), paste today’s check helper.\n4. Write the function and call check for each row.\n5. Fix any FAIL. Save the page with the helper, the function and a screenshot of all PASS.',
      link: 'https://javascript.info/function-basics',
    },
  },
  // ───────────────────────────────────────────── 10
  {
    id: 'cs103-10',
    title: 'A Manager’s Request, Made Precise',
    minutes: 12,
    goals: [
      'Turn a vague request into questions, a rule and an example',
      'Say what you will not build, so everyone agrees',
      'Write a short reply a busy person can answer in seconds',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: On the Job. This is how people who get paid to program use the thinking you have been practicing.',
        board: {
          title: 'A Manager’s Request, Made Precise',
          lines: [
            'Unit 3 · On the Job',
            'Work arrives as one vague sentence',
            'Your first job: make it precise',
            'Questions, an example, then a confirmation',
          ],
        },
      },
      { say: 'Here is the case. Dana manages a small apartment building. She sends you one email, and you have not met her before.' },
      {
        say: 'Read it as she wrote it. It sounds like a ten-minute job.',
        board: {
          title: 'The email',
          lines: [
            'From: Dana, property manager',
            '“Can you make something that tells me',
            'which tenants are late? Thanks!”',
            'Sounds simple. It is not.',
          ],
        },
      },
      { say: 'Count the unknowns. Late by how many days? Which buildings? Told how: an email, a page, a spreadsheet? Every day, or every month?' },
      {
        say: 'Skilled programmers ask five kinds of question before they build anything. Learn these, and any request gets easier.',
        board: {
          title: 'The five questions',
          lines: [
            'Inputs: where does the data come from?',
            'Outputs: what do I hand back, and in what form?',
            'Rules: what exactly does “late” mean?',
            'Edges: part payments, new tenants, holidays?',
            'People: who reads it, and how often?',
          ],
        },
      },
      { say: 'Why bother? Because the most expensive bug is building the wrong thing well. It passes every test, and Dana still cannot use it.' },
      {
        check: {
          ask: 'Dana says “late”. What is the best first move?',
          replies: [
            'Start coding, and treat one day past due as late',
            'Ask what counts as late, with a real example',
            'Build the biggest version so it covers every case',
            'Wait until she explains more on her own',
          ],
          right: 1,
          why: 'Her word hides a rule only she knows. A quick question with an example costs minutes. Guessing wrong costs days.',
        },
      },
      { say: 'Examples beat adjectives. “Is a tenant who paid on the 8th late?” is easy to answer. “How do you define late?” makes people go vague.' },
      {
        say: 'After her answers, you write the plan down, small. This is a spec, short for specification: the one page everyone agrees to.',
        board: {
          title: 'A one-page spec',
          lines: [
            'Goal: list tenants 5+ days past due, monthly',
            'Input: the rent sheet (name, due date, paid date)',
            'Output: names, days late, amount owed',
            'Example: due 1st, paid 8th → 7 days → listed',
            'Not included: late fees, other buildings',
          ],
        },
      },
      { say: 'Look at that last line, “not included”. It protects Dana’s expectations and your time. Always say what you will not do.' },
      {
        check: {
          ask: 'Why put a concrete example in your reply to Dana?',
          replies: [
            'It makes the email longer and more official',
            'It proves you already built the tool',
            'A real case shows a wrong guess right away',
            'Managers like numbers more than words',
          ],
          right: 2,
          why: 'An example gets a quick yes or “no, not quite”. A wrong guess that comes out in the reply costs nothing. Out in the code, it costs a lot.',
        },
      },
      { say: 'Then you send it back. Short, polite, easy to say yes to in twenty seconds. At this stage, that email is your real work product.' },
      { say: 'Teams do this in email, in Slack, or in a ticket on a tool like Jira or GitHub Issues. The tool changes. The habit does not.' },
      { say: 'One serious point. A rent sheet holds real people’s names and money. Use it only the way Dana meant, and keep it off personal accounts.' },
      { pause: 'Any questions so far? Ask about a request you have had, from a boss, a teacher, a client or a friend.' },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write your reply to Dana’s email. Ask at least three questions, give one concrete example, and thank her. Keep it between 60 and 150 words.',
          starter: 'Sure, I will build it and send it to you.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'asks at least three questions', count: '\\?', min: 3 },
            { name: 'gives a concrete example', uses: '\\b(for example|for instance|say a tenant|e\\.g\\.)', flags: 'i' },
            { name: 'is about what counts as late', uses: '\\blate\\b', flags: 'i' },
            { name: 'thanks her', uses: '\\b(thanks|thank you)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks, then say you want to get it right before you build.',
            'Ask about the rule (how many days is late), the data (where does the rent sheet live) and the output (email or spreadsheet, how often).',
            'Add one real case: “For example, if a tenant is due on the 1st and pays on the 8th, should they be listed?”',
          ],
          solution: 'Hi Dana, thanks for asking. I would be glad to build this, and I want to get it right first. How many days past the due date counts as late: one, five, ten? Where does the rent sheet live, and does it show the day each tenant paid? Do you want the result in an email, a spreadsheet or a page, and how often? For example, if a tenant is due on the 1st and pays on the 8th, should they be on your list with 7 days late? I will leave late fees out unless you tell me otherwise. Thanks, Sam',
          review: 'It should ask specific questions about the rule, the data and the output, give one concrete example, say what is left out, and read as polite and short.',
          after: 'That is a reply a busy manager can answer in a minute. You just saved days of rework.',
        },
      },
      {
        note: {
          prompt: 'Think of a vague request you have received or made. Write the five questions you would ask to make it precise.',
          example: 'Request: “Make me a workout plan.” Inputs: how many days, what gear? Output: a list or a calendar? Rules: what goal? Edges: injuries? People: just me.',
        },
      },
      { say: 'Next, you are handed code you did not write. That happens to every programmer, usually in their first week.' },
    ],
    recap: [
      'A vague request hides rules: ask about inputs, outputs, rules, edges and people.',
      'Ask with a concrete example, since examples get fast, honest answers.',
      'Write a one-page spec and say what is not included.',
      'Treat other people’s data with care, and use it only the way its owner intended.',
    ],
    words: [
      { term: 'spec', means: 'A specification: a short written plan of what will be built, agreed before the work begins.' },
      { term: 'requirement', means: 'Something the finished tool must do, stated clearly enough to check.' },
      { term: 'scope', means: 'The edges of the job: what is included, and what is not.' },
      { term: 'stakeholder', means: 'Anyone who cares how the work turns out, such as the person who asked for it or will use it.' },
    ],
    homework: {
      deed: 'Make a vague request precise with real questions and an example',
      how: '1. Find a real vague request: something a friend, boss, teacher or family member asked, or an idea of your own like “organize my files”.\n2. Write the five questions: inputs, outputs, rules, edges, people.\n3. Write one concrete example with real numbers.\n4. Write a one-page spec: goal, input, output, example, not included.\n5. Send your questions to the person who asked, or read them aloud to a friend and ask whether they sound answerable. Keep what you wrote.',
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'cs103-11',
    title: 'Reading Code You Did Not Write',
    minutes: 13,
    goals: [
      'Run code before you read it, and follow one input through',
      'Notice when a comment and the code disagree',
      'Make the smallest safe change and test it',
    ],
    steps: [
      {
        say: 'Here is a fact nobody tells beginners. Working programmers read far more code than they write. Today you learn how.',
        board: {
          title: 'Reading Code You Did Not Write',
          lines: [
            'Most work is reading, not writing',
            'Run it first, read it second',
            'Find the entrance and follow one input',
            'Do not rewrite what you cannot explain',
          ],
        },
      },
      { say: 'Case: a colleague left the company. His script, overdue.js, adds up what late tenants owe. Dana wants a change, and nobody can ask him.' },
      { say: 'Step one: run it before you read it. A running program answers questions. Try a tiny example and see what comes out.' },
      {
        say: 'Here is the whole routine. It works on a ten-line script and a ten-thousand-line one.',
        board: {
          title: 'The reading routine',
          lines: [
            'Run it with a tiny example',
            'Find the entrance: where does it start?',
            'Follow one input all the way through',
            'Take notes in your own words',
            'Check the history for why it is this way',
          ],
        },
      },
      { say: 'Step two: find the entrance. In a small script that is usually the last lines, where functions are called. Read downward from there.' },
      {
        say: 'Here is the function from overdue.js, with a call under it. The names are short, so let us work out what it does.',
        board: {
          title: 'What does mystery do?',
          code: `function mystery(rows) {
  let t = 0;
  for (const r of rows) {
    if (r[1] >= 5) { t = t + r[2]; }
  }
  return t;
}
mystery([['Ana', 7, 900], ['Bo', 2, 750]]);`,
        },
      },
      { say: 'Follow Ana. r[0] is the name, r[1] is 7, r[2] is 900. Seven is at least 5, so t becomes 900. Bo has 2, so he is skipped. The answer: 900.' },
      { say: 'The guess from there: r[1] is days late, r[2] is the amount owed, and t is a total. A guess, so check it against the sample data.' },
      {
        check: {
          ask: 'What does mystery([[\'Cy\', 5, 400], [\'Di\', 4, 300]]) give back?',
          replies: ['700', '400', '300', '0'],
          right: 1,
          why: 'Cy has 5 days, and 5 is at least 5, so 400 is added. Di has 4, so nothing. The total is 400.',
        },
      },
      { say: 'Step three: remember that a comment is a claim, not a fact. It says what someone once meant. Only the code says what happens.' },
      { say: 'If the two disagree, do not pick a side. Ask whoever owns the rule which is right. Then fix the one that is wrong.' },
      { say: 'Tools help. In git, the log shows who changed a line and when. GitHub’s blame view puts the commit message beside each line, often saying why.' },
      { say: 'And the rule that saves careers: do not rewrite what you cannot yet explain. Old code carries fixes for odd cases you have not met.' },
      {
        say: 'Make the smallest change that does the job, and prove it. Here is the routine for changing someone else’s code.',
        board: {
          title: 'The small-change routine',
          lines: [
            'Write down exactly what should change',
            'Add a test that fails first',
            'Change as little as you can',
            'Run the new test and the old examples',
            'Leave a note for the next reader',
          ],
        },
      },
      {
        check: {
          ask: 'A comment says “five or more days late” but the code tests days > 5. What is the best move?',
          replies: [
            'Trust the code, comments are usually old',
            'Delete the comment and move on',
            'Confirm the real rule with its owner, then fix the one that is wrong',
            'Rewrite the whole function from scratch',
          ],
          right: 2,
          why: 'Either could be wrong. Only the owner of the rule knows. Once you know, the fix is one small change, tested at exactly 5 days.',
        },
      },
      {
        solve: {
          title: 'Trace a stranger’s code',
          prompt: 'The function adds `r[2]` when `r[1] >= 5`. What does it give back for `[[\'Ed\', 9, 500], [\'Flo\', 5, 200], [\'Gus\', 3, 800]]`? Type the number.',
          answer: 700,
          hints: [
            'Check each row: is its second value 5 or more?',
            'Ed has 9 and Flo has 5, so both count. Gus has 3 and does not.',
            'Add the third values of Ed and Flo.',
          ],
          solution: 'Ed: 9 ≥ 5, add 500. Flo: 5 ≥ 5, add 200. Gus: 3 is not ≥ 5, skip. 500 + 200 = 700.',
          after: 'Seven hundred. Tracing a stranger’s code on real data is the fastest way to understand it.',
        },
      },
      {
        code: {
          title: 'Fix the Boundary',
          kind: 'js',
          prompt: 'This function was written by a colleague. Its comment is the rule, and Dana has confirmed it. The code does not match the comment, and a test at exactly 5 days will show it.\n\nChange as little as you can so the code obeys the comment.',
          starter: `// Total rent owed by tenants who are 5 or more days late.
// Each row is [name, daysLate, amountOwed].
function overdueTotal(rows) {
  let total = 0;
  for (const row of rows) {
    const daysLate = row[1];
    const owed = row[2];
    if (daysLate > 5) {
      total = total + owed;
    }
  }
  return total;
}

console.log(overdueTotal([['Ana', 7, 900], ['Bo', 5, 400]])); // should be 1300
`,
          tests: [
            { name: 'exactly 5 days counts', run: "overdueTotal([['Cy', 5, 400]])", expect: 400 },
            { name: 'the example: 1300', run: "overdueTotal([['Ana', 7, 900], ['Bo', 5, 400]])", expect: 1300 },
            { name: '4 days does not count', run: "overdueTotal([['Di', 4, 300]])", expect: 0 },
            { name: 'a mix', run: "overdueTotal([['Ed', 9, 500], ['Flo', 5, 200], ['Gus', 3, 800]])", expect: 700 },
            { name: 'no tenants', run: 'overdueTotal([])', expect: 0 },
          ],
          hints: [
            'Read the comment, then the if. “5 or more” means 5 itself must count.',
            'Only one character needs to change in the if.',
            'Use `daysLate >= 5` instead of `daysLate > 5`.',
          ],
          solution: `// Total rent owed by tenants who are 5 or more days late.
// Each row is [name, daysLate, amountOwed].
function overdueTotal(rows) {
  let total = 0;
  for (const row of rows) {
    const daysLate = row[1];
    const owed = row[2];
    if (daysLate >= 5) {
      total = total + owed;
    }
  }
  return total;
}

console.log(overdueTotal([['Ana', 7, 900], ['Bo', 5, 400]]));
`,
          after: 'One character, found by reading, fixed by testing the boundary. Notice you never had to rewrite a thing.',
        },
      },
      { pause: 'Questions so far? Reading unfamiliar code feels slow at first. It gets quick with practice.' },
      {
        explain: {
          ask: 'You are handed a script you did not write. Tell me your first three moves, and why you do not just rewrite it.',
          look: ['run', 'entrance', 'follow', 'small', 'test'],
          model: 'Run it on a tiny example first, then find where it starts and follow one input through, taking notes. Do not rewrite it: old code holds fixes for odd cases I have not met, so I make the smallest change and test it.',
        },
      },
      { say: 'Next: the other great job of a programmer, turning a spreadsheet someone does by hand into a script that does it for them.' },
    ],
    recap: [
      'Run code first, then find the entrance and follow one input all the way through.',
      'A comment is a claim, and only the code shows what happens. When they disagree, ask the rule’s owner.',
      'Git history and GitHub’s blame view often explain why code is the way it is.',
      'Make the smallest change that works, with a test at the boundary, instead of rewriting.',
    ],
    words: [
      { term: 'entrance', means: 'Where a program starts running, often the last lines of a small script where functions are called.' },
      { term: 'commit', means: 'A saved change in git, with a message saying what changed and why.' },
      { term: 'git blame', means: 'A view that shows, line by line, who last changed it and in which commit.' },
      { term: 'legacy code', means: 'Existing code that someone else wrote and the team now depends on.' },
    ],
    homework: {
      deed: 'Read a real script I did not write and explain it in notes',
      how: '1. Find a short code example you did not write: a function on javascript.info, or a snippet from a tutorial.\n2. Paste it in your browser console (F12) and run it on a tiny example before you read it closely.\n3. Find the entrance and follow one input through, line by line, on paper.\n4. Write 3–5 sentences in your own words saying what it does, and note one thing you could not work out.\n5. Make one small change, predict the result, and run it to check.',
      link: 'https://javascript.info/function-basics',
    },
  },

  // ───────────────────────────────────────────── 12
  {
    id: 'cs103-12',
    title: 'From Spreadsheet to Script',
    minutes: 14,
    goals: [
      'Spot a task that is worth automating',
      'Read spreadsheet rows saved as text and total them by group',
      'Check a script against the spreadsheet’s own answer',
    ],
    steps: [
      {
        say: 'Spreadsheets run most small businesses. Turning one repeated spreadsheet chore into a script is a very common first real programming job.',
        board: {
          title: 'From Spreadsheet to Script',
          lines: [
            'Spreadsheets run most small businesses',
            'A script takes over the boring repeat',
            'CSV: a spreadsheet saved as plain text',
            'Today: monthly totals by category',
          ],
        },
      },
      { say: 'Case: Priya runs a small bakery’s books. Each month she builds totals by category in Google Sheets. It takes forty minutes, every month.' },
      { say: 'Is that worth automating? Ask three things. Is it the same steps every time? Is it boring? Can the answer be checked? All three, here.' },
      { say: 'A poor candidate is a one-time task, or one that needs judgment each time. Do those by hand, or leave them for a person.' },
      { say: 'Both Google Sheets and Excel can save a sheet as CSV, which stands for comma-separated values. It is just text, one row per line.' },
      {
        say: 'Here is a month of the bakery’s spending as CSV. The first line names the columns.',
        board: {
          title: 'A CSV file',
          code: `category,amount
flour,120.50
rent,1200
flour,80
packaging,45.25`,
        },
      },
      { say: 'Commas separate the columns, and each line is a row. Because it is plain text, a program can read it. Skip the header line, since it holds words.' },
      { say: 'Two small tools do the reading. split cuts text at a character, and Number turns text into a number. Remember bug two from lesson 8.' },
      {
        say: 'Here they are in action. Watch what a blank line gives, since real files always have a few.',
        board: {
          title: 'Two tools',
          lines: [
            '"flour,120.5".split(",")  →  ["flour", "120.5"]',
            'Number("120.5")  →  120.5',
            'A blank line split gives [""], so skip blanks',
            'Skip the header line the same way',
          ],
        },
      },
      {
        check: {
          ask: 'What is "flour,120.5".split(",")[1] ?',
          replies: ['"flour"', '"120.5", still as text', '120.5, as a number', 'A comma'],
          right: 1,
          why: 'Place 0 is "flour" and place 1 is "120.5". It is still text, so wrap it in Number() before adding.',
        },
      },
      { say: 'For totals by group you need a tally: an object, which is a set of labeled boxes. totals["flour"] stores or reads the box named flour.' },
      {
        say: 'A box that does not exist yet reads as undefined. So we use “or” to start a new box at zero.',
        board: {
          title: 'A tally by label',
          code: `const totals = {};
totals.flour = (totals.flour || 0) + 120.5;
// first time: undefined || 0 gives 0
// so the box starts at 0, then adds 120.5
// next time it has a value, and keeps it`,
        },
      },
      { say: 'The two bars mean “or”. If the left side is undefined, use the right side. It is a standard trick for tallies.' },
      {
        say: 'Now the whole plan, in pseudocode. You could write this one yourself by now.',
        board: {
          title: 'The plan',
          code: `totalsByCategory(lines):
  SET totals to an empty object
  FOR EACH line in lines
    IF the line is not blank
      CUT it at the comma: category, amount
      ADD the amount to that category
  GIVE BACK totals`,
        },
      },
      { say: 'Never trust a new script blind. Check it against the sheet’s own SUMIF totals the first month. Same numbers, and you can trust it.' },
      { say: 'If they differ, look for a blank line, a category typo, or a quoted amount like "1,200", which a plain split cannot read.' },
      { say: 'And a serious note. This file holds a real business’s money. Keep it on your own computer, and never paste it into online tools you do not trust.' },
      {
        check: {
          ask: 'Why compare the script’s totals with the spreadsheet’s own totals the first month?',
          replies: [
            'The script is always wrong at first',
            'Spreadsheets cannot be wrong',
            'Two methods that agree give you a reason to trust the script',
            'It is a rule of JavaScript',
          ],
          right: 2,
          why: 'Agreement between two independent ways is real evidence. A script you never checked could be wrong for months, and no one would know.',
        },
      },
      {
        solve: {
          title: 'Check the flour',
          prompt: 'From the CSV lines `flour,120.5`, `rent,1200`, `flour,80` and `packaging,45.25`, what is the flour total? Type the number.',
          answer: 200.5,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Only the lines whose category is flour count.',
            'There are two flour lines: 120.5 and 80.',
            '120.5 + 80.',
          ],
          solution: 'Flour lines: 120.5 and 80. 120.5 + 80 = 200.5. Rent and packaging are other boxes.',
          after: 'That is the number the script should match. Now build it.',
        },
      },
      {
        code: {
          title: 'Totals by Category',
          kind: 'js',
          prompt: 'Write `totalsByCategory(lines)`. `lines` is a list of CSV lines like `\'flour,120.5\'`, with no header. Give back an object with one total per category. Skip blank lines.\n\n`totalsByCategory([\'flour,120.5\', \'rent,1200\', \'flour,80\'])` is `{ flour: 200.5, rent: 1200 }`.',
          starter: `// totalsByCategory(lines):
//   SET totals to an empty object
//   FOR EACH line in lines
//     IF the line is not blank
//       CUT it at the comma: category, amount
//       ADD the amount to that category
//   GIVE BACK totals

function totalsByCategory(lines) {
  // translate the plan

  return {};
}

console.log(totalsByCategory(['flour,120.5', 'rent,1200', 'flour,80']));
`,
          tests: [
            { name: 'the example', run: "totalsByCategory(['flour,120.5', 'rent,1200', 'flour,80'])", expect: { flour: 200.5, rent: 1200 } },
            { name: 'blank lines are skipped', run: "totalsByCategory(['rent,1200', '', 'flour,80', ''])", expect: { rent: 1200, flour: 80 } },
            { name: 'no lines, no totals', run: 'totalsByCategory([])', expect: {} },
            { name: 'one category added up', run: "totalsByCategory(['tea,3.5', 'tea,4.25', 'tea,2'])", expect: { tea: 9.75 } },
            { name: 'amounts are numbers, not text', run: "typeof totalsByCategory(['a,5']).a", expect: 'number' },
          ],
          hints: [
            'Start with `const totals = {};` and a `for (const line of lines)` loop.',
            'Inside: `if (line.trim() !== \'\') { ... }`. Then `const parts = line.split(\',\');`.',
            'Then `const amount = Number(parts[1]);` and `totals[parts[0]] = (totals[parts[0]] || 0) + amount;`. Return `totals` after the loop.',
          ],
          solution: `function totalsByCategory(lines) {
  // SET totals to an empty object
  const totals = {};
  // FOR EACH line in lines
  for (const line of lines) {
    // IF the line is not blank
    if (line.trim() !== '') {
      // CUT it at the comma
      const parts = line.split(',');
      const category = parts[0];
      const amount = Number(parts[1]);
      // ADD the amount to that category
      totals[category] = (totals[category] || 0) + amount;
    }
  }
  // GIVE BACK totals
  return totals;
}

console.log(totalsByCategory(['flour,120.5', 'rent,1200', 'flour,80']));
`,
          after: 'That is forty minutes of monthly work, done in under a second, and you can check it against the sheet.',
        },
      },
      { pause: 'Questions so far? This pattern, read rows, group, total, is in nearly every office job that touches data.' },
      {
        note: {
          prompt: 'Name a chore you or someone you know does by hand in a spreadsheet each month. Would the three tests (same steps, boring, checkable) say automate it?',
          example: 'Chore: adding up my monthly gas receipts. Same steps: yes. Boring: yes. Checkable: I can compare with my bank statement. Automate: yes.',
        },
      },
      { say: 'Next: what to do when your script has a bug, or someone else’s does. A good bug report is a skill of its own.' },
    ],
    recap: [
      'Automate a task that has the same steps each time, is boring, and has an answer you can check.',
      'A CSV is a spreadsheet saved as plain text: split each line at the commas, and convert amounts with Number.',
      'An object works as a tally by label: totals[label] = (totals[label] || 0) + amount.',
      'Check a new script against the sheet’s own totals, and keep other people’s data private.',
    ],
    words: [
      { term: 'CSV', means: 'Comma-separated values: a spreadsheet saved as plain text with one row per line.' },
      { term: 'split', means: 'A text tool that cuts a string into a list of pieces at a chosen character.' },
      { term: 'object', means: 'A set of labeled values, written in curly braces, such as { flour: 200.5 }.' },
      { term: 'tally', means: 'A running total kept for each label, such as a total per category.' },
      { term: 'reconcile', means: 'Compare two sources of the same number, such as a script and a spreadsheet, and explain any gap.' },
    ],
    homework: {
      deed: 'Total my own CSV by category, and match it to a spreadsheet',
      how: '1. Make a small sheet in Google Sheets or Excel with two columns, category and amount: your last 8–12 purchases, or study sessions by subject.\n2. Use the sheet’s SUMIF, or add by hand, to get a total for one category.\n3. Save as CSV (Google Sheets: File, Download, Comma-separated values).\n4. Open the CSV in a text editor, copy the lines (not the header) into an array in your browser console, and run your totalsByCategory.\n5. Compare with step 2. If they differ, find out why. Keep the CSV and a screenshot of the matching totals.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split',
    },
  },

  // ───────────────────────────────────────────── 13
  {
    id: 'cs103-13',
    title: 'A Bug Report Someone Can Use',
    minutes: 12,
    goals: [
      'Write a bug report that someone else can reproduce',
      'Shrink a problem to the smallest example',
      'Hand work over with a note the next person can start from',
    ],
    steps: [
      {
        say: 'Even careful programmers meet bugs in other people’s work. How you report one decides whether it gets fixed this week or never.',
        board: {
          title: 'A Bug Report Someone Can Use',
          lines: [
            'A bug nobody can reproduce never gets fixed',
            'Title · Steps · Expected · Actual',
            'The smallest example that shows it',
            'No secrets, no private data',
          ],
        },
      },
      { say: 'Case: your totals script uses a shared helper written by your teammate Lee. Adding 0.1 and 0.2 gives a strange answer. Lee fixes it, so you report it.' },
      { say: 'Teams use a tracker for this: GitHub Issues, Jira, or a shared board. The fields are nearly the same everywhere.' },
      {
        say: 'First, what a bad report looks like. You have probably sent one, and so have I.',
        board: {
          title: 'A bad report',
          lines: [
            '“The totals are wrong. Please fix it.”',
            'What did you do? What did you see?',
            'What did you expect? Which version?',
            'Lee must guess all of it, and guessing is slow',
          ],
        },
      },
      { say: 'A good report lets someone reproduce the bug in two minutes without asking you a single question.' },
      {
        say: 'Here are the fields. Fill each one with exact words and exact numbers.',
        board: {
          title: 'The fields',
          lines: [
            'Title: one line naming what went wrong',
            'Steps: numbered, exact, repeatable',
            'Expected: what should have happened',
            'Actual: what did happen, with exact numbers',
            'Where: browser or version, and the date',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best title for the report?',
          replies: [
            'Totals wrong',
            'Bug!!!',
            'Total of 0.1 and 0.2 shows 0.30000000000000004',
            'Please look at this when you can',
          ],
          right: 2,
          why: 'It names the input and the exact wrong output. Lee knows what to look for before opening the report.',
        },
      },
      { say: 'Next, shrink it. Your real file has three thousand lines. Cut it down to the fewest lines that still show the bug.' },
      {
        check: {
          ask: 'Your data has 3,000 rows and the bug shows with just two. What do you attach to the report?',
          replies: [
            'A screenshot of your whole desktop',
            'The whole file, so nothing is missing',
            'No example, just a description',
            'The two rows that still show the bug',
          ],
          right: 3,
          why: 'Two rows can be read in seconds and reproduced instantly. And cutting data down is itself debugging: it often shows you the cause.',
        },
      },
      {
        say: 'Here is the full report for our case. Check each part against the fields.',
        board: {
          title: 'The report',
          lines: [
            'Title: Total of 0.1 and 0.2 shows 0.30000000000000004',
            'Steps: 1. totalsByCategory(["snacks,0.1","snacks,0.2"])',
            '2. Read totals.snacks',
            'Expected: 0.3     Actual: 0.30000000000000004',
            'Note: looks like decimal rounding. Maybe use cents?',
          ],
        },
      },
      { say: 'That last line is a guess at the cause, offered as a guess. It helps Lee, and it never says “you broke this”.' },
      { say: 'Tone matters. Report the bug, not the person: “the total shows…” beats “you got the total wrong”. Kind reports get fixed faster.' },
      {
        check: {
          ask: 'Which of these should never go into a bug report that many people can read?',
          replies: [
            'A real customer’s name and balance',
            'The steps to reproduce',
            'The result you expected',
            'The version of the tool',
          ],
          right: 0,
          why: 'Issues are often visible to a whole team or even the public. Use made-up sample data that behaves the same, and never paste passwords, keys or real people’s details.',
        },
      },
      {
        say: 'One more document: the handoff note. When you go on vacation, switch teams or finish a contract, it lets the next person start fast.',
        board: {
          title: 'The handoff note',
          lines: [
            'What is done, and what is left',
            'How to run it, in one line',
            'Known problems, with links to the reports',
            'Who to ask, and what you would do next',
          ],
        },
      },
      { say: 'Write it for someone who has never seen the project and starts tomorrow morning. That person, most often, is you in six months.' },
      { pause: 'Any questions so far? Bring a bug you have run into, in an app or a website, and we will think through how to report it.' },
      {
        code: {
          title: 'File the Report',
          kind: 'write',
          prompt: 'Write the bug report for Lee. The helper gives `0.30000000000000004` when you total the sample lines `snacks,0.1` and `snacks,0.2`. Include Title, Steps, Expected and Actual, in separate paragraphs, and no vague words like “broken”.',
          starter: 'The totals are wrong. Please fix it.',
          tests: [
            { name: '60 to 200 words', words: [60, 200] },
            { name: 'has a Title', uses: '\\btitle\\b', flags: 'i' },
            { name: 'has numbered Steps', uses: '\\bsteps\\b[\\s\\S]*\\b1\\.', flags: 'i' },
            { name: 'says what was Expected', uses: '\\bexpected\\b', flags: 'i' },
            { name: 'gives the Actual result exactly', uses: '0\\.30000000000000004' },
            { name: 'stays specific, with no “broken” or “fix it”', lacks: '\\b(broken|fix it)\\b', flags: 'i' },
            { name: 'in at least four paragraphs', paragraphs: [4, 10] },
          ],
          hints: [
            'Start with “Title:” and one line naming the input and the wrong output.',
            'Next, “Steps:” with 1. and 2., then paragraphs for “Expected:” and “Actual:”.',
            'Add a short note with your guess at the cause, and say you are happy to test a fix.',
          ],
          solution: 'Title: Total of 0.1 and 0.2 shows 0.30000000000000004\n\nSteps:\n1. Call totalsByCategory([\'snacks,0.1\', \'snacks,0.2\']).\n2. Read totals.snacks.\n\nExpected: 0.3, which is 30 cents.\n\nActual: 0.30000000000000004.\n\nNote: this looks like decimal rounding in the way the amounts are added. Adding whole cents might avoid it. I tried it in the Chrome browser console today, and I am happy to test a fix whenever you have one ready.',
          review: 'It should have a specific title, numbered steps another person could follow, the expected and actual results with exact numbers, no blame, and no private data.',
          after: 'Lee could reproduce that in two minutes without asking you a thing. That is the whole standard.',
        },
      },
      {
        explain: {
          ask: 'What makes a bug report reproducible, and why does a smaller example help?',
          look: ['steps', 'expected', 'actual', 'smallest', 'reproduce'],
          model: 'A reproducible report has exact steps, what was expected and what actually happened with real numbers. A smaller example is faster to read and run, and cutting it down often reveals the cause.',
        },
      },
      { say: 'Next, Unit 4: a real project of your own, start to finish, that you can keep and show someone.' },
    ],
    recap: [
      'A good bug report has a specific title, numbered steps, the expected result and the actual result.',
      'Shrink the example to the fewest lines that still show the bug. Cutting it down is debugging.',
      'Report the bug, not the person, and never post passwords, keys or real people’s details.',
      'A handoff note says what is done, how to run it, what is known broken and who to ask.',
    ],
    words: [
      { term: 'reproduce', means: 'To make a bug happen again on purpose, by following exact steps.' },
      { term: 'issue', means: 'A tracked report of a bug or a task, kept in a tool such as GitHub Issues or Jira.' },
      { term: 'expected vs actual', means: 'What should have happened beside what really did: the heart of every bug report.' },
      { term: 'handoff', means: 'Passing work to someone else with a note that lets them continue without you.' },
    ],
    homework: {
      deed: 'Write a real bug report and a handoff note for my own code',
      how: '1. Take the check helper or any function from your homework so far. If it has no bug, make a copy with a small one on purpose.\n2. Cut the input down to the smallest example that shows the problem.\n3. Write the report: a specific title, numbered steps, expected, actual (exact output) and where you ran it.\n4. Write a five-line handoff note: what it does, how to run it, what is done, what is not, and one next step.\n5. Read both aloud to someone, or pretend you are a stranger, and cut any line that needs a question to understand. Keep both.',
      link: 'https://docs.github.com/en/issues',
    },
  },
  // ───────────────────────────────────────────── 14
  {
    id: 'cs103-14',
    title: 'Project: Plan Your Numbers Report',
    minutes: 13,
    goals: [
      'Choose real numbers to track and a goal for them',
      'Work out the report’s answers by hand on a sample',
      'Break the project into functions and decide its edge cases',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: Your Project. For four lessons you build one real thing and keep it. Today is step one: plan it.',
        board: {
          title: 'Project: Plan Your Numbers Report',
          lines: [
            'Unit 4 · Your Project',
            'A small program that reports on numbers you track',
            'Four lessons: plan, build, check, show',
            'Today: choose, decide the answers, break it down',
          ],
        },
      },
      { say: 'The project: a program that reads two weeks of numbers you track, and prints one line. Total, average, best day, and longest streak at your goal.' },
      { say: 'Choose numbers that matter to you. Study minutes, workout minutes, dollars spent, pages read, hours slept. Something you will honestly log.' },
      { say: 'Nobody checks this data, so honesty is the whole point. It only has to be one number a day, and quick to write down.' },
      {
        say: 'Keep it safe to share, too. A number like minutes studied is fine. Avoid anything you would not show a friend.',
        board: {
          title: 'Choosing your numbers',
          lines: [
            'One number a day, for 14 days',
            'Something you really do or spend',
            'Easy to log in under a minute',
            'A goal: the number that counts as a good day',
            'Example: 25 study minutes',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best thing to track for this project?',
          replies: [
            'Everything about my day, every hour',
            'Minutes I study, one number a day',
            'My mood, written as paragraphs',
            'My passwords and where I use them',
          ],
          right: 1,
          why: 'One simple number a day is easy to log honestly and easy to total. Paragraphs are hard to count, and passwords must never go into a project.',
        },
      },
      { say: 'Step two: write the questions the report answers, in plain English. Ours has four, and the first three you could answer in your head.' },
      {
        say: 'Now work them out by hand on a sample week. Goal: 25 minutes a day. These answers are what your code must match.',
        board: {
          title: 'The four answers, by hand',
          lines: [
            'Days: 30, 0, 45, 25, 25, 60, 10    Goal: 25',
            'Total: 195',
            'Average: 27.9   (195 / 7)',
            'Best day: 60',
            'Longest streak at 25 or more: 4 days',
          ],
        },
      },
      { say: 'The streak runs 45, 25, 25, 60, which is 4 days. Then the 10 breaks it. Notice the 25s count: 25 is at least 25.' },
      {
        check: {
          ask: 'Why work these answers out by hand before writing any code?',
          replies: [
            'They give the code something real to be checked against',
            'Code is not allowed until the plan is signed',
            'It makes the project look longer',
            'JavaScript needs the answers first',
          ],
          right: 0,
          why: 'If you only compare the code with itself, a wrong answer looks fine. A hand-worked answer is an independent check. You will use these in lesson 16.',
        },
      },
      { say: 'Step three: break it down. Four small functions, one for each answer, plus one that puts them into a line. Small steps, as in lesson 1.' },
      {
        say: 'Here is the breakdown. You have already written two of these ideas, the loop pattern and the streak, back in Unit 1.',
        board: {
          title: 'Break it down',
          lines: [
            'total(days): add everything up',
            'average(days): the total over the count',
            'bestDay(days): the biggest number',
            'longestStreak(days, goal): run of goal or more',
            'report(days, goal): the four, in one line',
          ],
        },
      },
      { say: 'Step four: decide the edges now, before you code. What does an empty log do? A log of all zeros? A single day?' },
      {
        say: 'Our decisions: an empty log reports “No days logged yet.” All zeros gives zeros. Write yours down, as in lesson 6.',
        board: {
          title: 'The report, in pseudocode',
          code: `report(days, goal):
  IF days is empty
    GIVE BACK "No days logged yet."
  GET total, average, best, streak
  GIVE BACK one line:
    Total | Average | Best | Streak`,
        },
      },
      {
        solve: {
          title: 'One more by hand',
          prompt: 'Days are `40, 10, 30, 30, 0, 50` and the goal is `30`. What is the longest streak of days at 30 or more? Type the number.',
          answer: 2,
          unit: 'days',
          hints: [
            'Go one day at a time. A day counts if it is 30 or more.',
            '40 counts, 10 breaks the run. Then 30 and 30 count, 0 breaks it.',
            'The runs are 1, then 2, then 1. The longest is 2.',
          ],
          solution: '40 (run 1), 10 breaks it. 30 and 30 (run 2), 0 breaks it. 50 (run 1). The longest run is 2 days.',
          after: 'Two. Notice the 30s count because the goal is “30 or more”. That is the boundary you will test later.',
        },
      },
      { pause: 'Any questions so far? Ask about your own numbers, and whether they will make a good report.' },
      {
        code: {
          title: 'Your Project Plan',
          kind: 'write',
          prompt: 'Write your plan in 80 to 220 words. Say what you will track and why, what your goal number is, which four answers the report gives, and one edge case with what the report will say there.',
          starter: 'I will make a program.',
          tests: [
            { name: '80 to 220 words', words: [80, 220] },
            { name: 'says what you will track', uses: '\\b(track|log)\\b', flags: 'i' },
            { name: 'names the goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'names the total or the average', uses: '\\b(total|average)\\b', flags: 'i' },
            { name: 'mentions the streak', uses: '\\bstreak\\b', flags: 'i' },
            { name: 'covers an edge case', uses: '\\b(empty|no days|nothing logged|edge)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you will track each day, and one reason it matters to you.',
            'Say the goal as a number, such as “a good day is 25 minutes or more”.',
            'List the four answers: total, average, best day and longest streak. Then one edge case, such as an empty log.',
          ],
          solution: 'I will track the minutes I spend studying each day for fourteen days, because I want to see my real habits and not just how I feel about them. A good day is 25 minutes or more, so my goal is 25. My program will give four answers: the total minutes, the average per day, my best day, and my longest streak of days at my goal. I will build it from small functions and check it against numbers I work out by hand. One edge case is an empty log. If I have not logged any days, the report will say that no days are logged yet instead of showing a strange average.',
          review: 'It should name a real, simple daily number, a clear goal, the four answers and at least one edge case with a decided result.',
          after: 'That is a plan another person could read and build from. You are ready for step two.',
        },
      },
      {
        explain: {
          ask: 'Explain why this project starts with a plan and hand-worked answers instead of code.',
          look: ['plan', 'hand', 'check', 'small', 'edge'],
          model: 'Planning and working the answers out by hand means I know what the program should say before I write it. The hand answers are an independent check, and breaking it into small functions and deciding the edges first keeps the code simple.',
        },
      },
      { say: 'Your homework is the plan itself, on paper, with the first days of your log. Next time we build it.' },
    ],
    recap: [
      'Choose one simple number a day that you will really log, plus a goal that counts as a good day.',
      'Work the answers out by hand on a sample. They are the independent check for your code.',
      'Break the project into small functions, one for each answer and one that builds the report line.',
      'Decide the edge cases, such as an empty log, before you write any code.',
    ],
    words: [
      { term: 'project', means: 'One real thing you plan, build, check and finish, and can show to someone else.' },
      { term: 'goal', means: 'The number that counts as a good day, such as 25 minutes, used to find streaks.' },
      { term: 'streak', means: 'A run of days in a row that each meet your goal.' },
      { term: 'sample', means: 'A small made-up or real set of numbers used to work answers out by hand.' },
    ],
    homework: {
      deed: 'Plan my numbers report and log my first three days',
      how: '1. Choose one number to track each day for 14 days (study minutes, workout minutes, dollars spent, pages read). Write it at the top of a page or file.\n2. Pick your goal: the number that counts as a good day.\n3. Start your log today. Write the day and the number, every day, in a notes file or a sheet.\n4. On paper, take any 7 numbers (yours so far, or made-up ones) and work out by hand: total, average to one decimal, best day, and the longest streak at your goal.\n5. Write the five function names, your plan for report in pseudocode, and what the report says for an empty log. Keep this page: it is your plan.',
    },
  },

  // ───────────────────────────────────────────── 15
  {
    id: 'cs103-15',
    title: 'Project: Build Your Report',
    minutes: 14,
    goals: [
      'Set up a file you can save, reopen and run in a browser',
      'Build the report one small function at a time',
      'Format numbers for display without damaging the math',
    ],
    steps: [
      {
        say: 'Plan in hand, now the build. Today you turn your plan into a file you can keep and open any time.',
        board: {
          title: 'Project: Build Your Report',
          lines: [
            'Plan in hand: now translate it',
            'One small function at a time',
            'Run each one against your hand answers',
            'Save it in a file you can reopen',
          ],
        },
      },
      { say: 'Where do you write it? Not only the console, which forgets everything. Use a text file named report.html, and open it in your browser.' },
      {
        say: 'Here is the skeleton. It is a web page with a small script. It runs on your own computer with no install.',
        board: {
          title: 'report.html',
          code: `<!doctype html>
<html><body>
<h1>My Numbers Report</h1>
<pre id="out"></pre>
<script>
  const days = [30, 0, 45, 25, 25, 60, 10];
  // your functions go here
  document.getElementById('out').textContent =
    report(days, 25);
</script>
</body></html>`,
        },
      },
      { say: 'days is your list. The last lines put the report text onto the page. Change the numbers, save, and reload the tab to see a new report.' },
      { say: 'Build one function at a time. Write it, run it on the sample, compare with your hand answer, then move to the next. Four small wins.' },
      { say: 'Press F12 or Cmd+Option+J to open the console, where errors show up with their line numbers. Read them calmly, as in lesson 4.' },
      { say: 'You wrote a streak counter and a best-of loop in Unit 1. Reusing your own tested code is what professionals do. Adapt it, do not retype it.' },
      { say: 'One reminder from the patterns lesson: start “best” with the first item in the list, not with 0. That way it works for any numbers.' },
      {
        say: 'For display, you want the average to one decimal place. A tool called toFixed does that, but read carefully what it gives back.',
        board: {
          title: 'Rounding for display',
          lines: [
            '(27.857).toFixed(1)  gives  "27.9"',
            'toFixed gives TEXT, not a number',
            'Round only when you print',
            'Keep real numbers for any later math',
          ],
        },
      },
      {
        check: {
          ask: 'What does (27.857).toFixed(1) give back?',
          replies: ['The number 27.9', 'The text "27.9"', 'A list of two numbers', 'Nothing, it only prints'],
          right: 1,
          why: 'toFixed returns text. That is fine for the final line, but never round early and then do math on it.',
        },
      },
      {
        say: 'The report line should be short and plain. A label, a number, and a bar between the four parts. An empty log gets its own message.',
        board: {
          title: 'The report line',
          lines: [
            'Total: 195 | Average: 27.9 | Best: 60 | Streak: 4',
            'Empty log: No days logged yet.',
            'The empty case goes first',
            'Same shape every time',
          ],
        },
      },
      { say: 'Join the pieces with +, as in your check helper. Put the empty-log guard at the very top of report, before anything divides.' },
      {
        check: {
          ask: 'Where should report check for an empty log?',
          replies: [
            'At the very end, once the answers exist',
            'Before it works out the average, so nothing divides by zero',
            'Nowhere, an empty log cannot happen',
            'Only in the check helper',
          ],
          right: 1,
          why: 'The guard has to run first, as in lesson 6. If it runs after the math, the NaN is already made.',
        },
      },
      { say: 'The exercise gives you the total and the streak, copied from Unit 1. You write average, bestDay and report. Do your own on your own file.' },
      {
        code: {
          title: 'Build the Report',
          kind: 'js',
          prompt: '`total` and `longestStreak` are done. Write `average(days)` (give back `0` for an empty list), `bestDay(days)` (give back `0` for an empty list) and `report(days, goal)`.\n\n`report([30, 0, 45, 25, 25, 60, 10], 25)` is `Total: 195 | Average: 27.9 | Best: 60 | Streak: 4`. An empty list gives `No days logged yet.`',
          starter: `function total(days) {
  let sum = 0;
  for (const d of days) {
    sum = sum + d;
  }
  return sum;
}

function longestStreak(days, goal) {
  let best = 0;
  let current = 0;
  for (const d of days) {
    if (d >= goal) {
      current = current + 1;
      if (current > best) {
        best = current;
      }
    } else {
      current = 0;
    }
  }
  return best;
}

// average(days): the total over the count. An empty list gives 0.
function average(days) {
  return 0;
}

// bestDay(days): the biggest number. An empty list gives 0.
function bestDay(days) {
  return 0;
}

// report(days, goal): one line, or "No days logged yet."
function report(days, goal) {
  return '';
}

console.log(report([30, 0, 45, 25, 25, 60, 10], 25));
`,
          tests: [
            { name: 'the sample week', run: 'report([30, 0, 45, 25, 25, 60, 10], 25)', expect: 'Total: 195 | Average: 27.9 | Best: 60 | Streak: 4' },
            { name: 'an empty log', run: 'report([], 25)', expect: 'No days logged yet.' },
            { name: 'all zeros', run: 'report([0, 0], 25)', expect: 'Total: 0 | Average: 0.0 | Best: 0 | Streak: 0' },
            { name: 'a second hand-worked week', run: 'report([40, 10, 30, 30, 0, 50], 30)', expect: 'Total: 160 | Average: 26.7 | Best: 50 | Streak: 2' },
            { name: 'average of two', run: 'average([10, 20])', expect: 15 },
            { name: 'average of none', run: 'average([])', expect: 0 },
            { name: 'best day', run: 'bestDay([5, 9, 2])', expect: 9 },
            { name: 'best day of none', run: 'bestDay([])', expect: 0 },
          ],
          hints: [
            'average: `if (days.length === 0) { return 0; }` then `return total(days) / days.length;`.',
            'bestDay: guard the empty list, then `let best = days[0];` and a loop that replaces best when `d > best`.',
            'report: guard first. Then `\'Total: \' + total(days) + \' | Average: \' + average(days).toFixed(1) + \' | Best: \' + bestDay(days) + \' | Streak: \' + longestStreak(days, goal)`.',
          ],
          solution: `function total(days) {
  let sum = 0;
  for (const d of days) {
    sum = sum + d;
  }
  return sum;
}

function longestStreak(days, goal) {
  let best = 0;
  let current = 0;
  for (const d of days) {
    if (d >= goal) {
      current = current + 1;
      if (current > best) {
        best = current;
      }
    } else {
      current = 0;
    }
  }
  return best;
}

function average(days) {
  if (days.length === 0) {
    return 0;
  }
  return total(days) / days.length;
}

function bestDay(days) {
  if (days.length === 0) {
    return 0;
  }
  let best = days[0];
  for (const d of days) {
    if (d > best) {
      best = d;
    }
  }
  return best;
}

function report(days, goal) {
  if (days.length === 0) {
    return 'No days logged yet.';
  }
  return 'Total: ' + total(days) +
    ' | Average: ' + average(days).toFixed(1) +
    ' | Best: ' + bestDay(days) +
    ' | Streak: ' + longestStreak(days, goal);
}

console.log(report([30, 0, 45, 25, 25, 60, 10], 25));
`,
          after: 'That is your whole report. Now put the same functions in your own file, with your own numbers.',
        },
      },
      { pause: 'Any questions so far? If your file shows a blank page, press F12 and read the first red error. It names the line.' },
      {
        note: {
          prompt: 'Which function was easiest to write and which took longest? Say why in a sentence, and what you would do differently next time.',
          example: 'Total was easiest, it is the sum pattern. Streak took longest because I forgot to reset current. Next time I will trace it on paper first.',
        },
      },
      { say: 'Next time you break it on purpose and test it, which is the step that turns a project into something people can trust.' },
    ],
    recap: [
      'Write the project in a file such as report.html and open it in a browser, so you can keep and rerun it.',
      'Build one small function at a time and compare each with your hand-worked answer.',
      'toFixed rounds for display but gives text, so round only when you print.',
      'Put the empty-log guard first in report so nothing divides by zero.',
    ],
    words: [
      { term: 'HTML file', means: 'A text file a browser can open, which can hold a page and a script together.' },
      { term: 'script', means: 'Code inside a page that the browser runs when it opens.' },
      { term: 'toFixed', means: 'A number tool that gives the number rounded to a set number of decimals, as text.' },
      { term: 'textContent', means: 'The text shown inside a page element, which a script can set.' },
    ],
    homework: {
      deed: 'Build my report in my own file and run it on my real log',
      how: '1. Make a text file named report.html on your computer, with a plain text editor (Notepad, TextEdit in plain-text mode, or VS Code). Paste the skeleton from today.\n2. Add total, average, bestDay, longestStreak and report, one at a time. After each, save, reload the tab and check it against your hand answers from last lesson.\n3. Put your own log in the days list. Use 7 or more days: if you have fewer, add made-up days and mark them in a comment.\n4. Set your own goal in the last line.\n5. If the page is blank, press F12 and read the first red error.\n6. Keep the file and a screenshot of the page showing your report line.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed',
    },
  },

  // ───────────────────────────────────────────── 16
  {
    id: 'cs103-16',
    title: 'Project: Check and Improve It',
    minutes: 13,
    goals: [
      'Test your project against the answers you worked out by hand',
      'Debug a failing check without changing the expected answer',
      'Make the code easier to read without changing what it does',
    ],
    steps: [
      {
        say: 'Your report runs. But running and right are different things. Today you check it properly, then make it better.',
        board: {
          title: 'Project: Check and Improve It',
          lines: [
            'It runs. Is it right?',
            'Test against your hand-worked answers',
            'Hunt the edges you decided on',
            'Then make it easier to read',
          ],
        },
      },
      { say: 'Step one: bring back the check helper from lesson 9, and the hand answers from lesson 14. Every hand answer becomes a check.' },
      {
        say: 'Here is the start of a test table for the sample week. Yours uses your own list, and your own hand answers.',
        board: {
          title: 'Your test table',
          code: `const days = [30, 0, 45, 25, 25, 60, 10];
check('total', total(days), 195);
check('best day', bestDay(days), 60);
check('streak', longestStreak(days, 25), 4);
check('empty total', total([]), 0);
check('empty average', average([]), 0);
check('empty report', report([], 25),
  'No days logged yet.');`,
        },
      },
      { say: 'Add the boundary too. A day exactly at your goal must count, and one below it must not. One check on [25, 24, 25] settles that.' },
      { say: 'A FAIL here is good news. You found it, not someone you were about to show it to.' },
      {
        say: 'When a check fails, follow the lesson-4 method. Do not change the expected answer to make it pass.',
        board: {
          title: 'When a check says FAIL',
          lines: [
            'Trust your hand answer first, then doubt it',
            'Trace the code on that exact input',
            'Find the first value that is wrong',
            'Change one thing, then run every check again',
          ],
        },
      },
      {
        check: {
          ask: 'The streak check says FAIL. What is your next move?',
          replies: [
            'Change the expected answer to match the code',
            'Delete the check, since it fails',
            'Trace the code on that input and find the first wrong value',
            'Run it again until it passes',
          ],
          right: 2,
          why: 'Your hand answer was made independently, so the code is the likelier culprit. A trace shows exactly where code and hand part ways. Only if your hand work is wrong do you fix that.',
        },
      },
      { say: 'Sometimes the hand answer is the wrong one. That is fine. Redo it carefully, and note what you got wrong. Never just edit it to match.' },
      { say: 'Step two: make it readable. Someone will read this later, and that someone is you in six months, with no memory of today.' },
      {
        say: 'Four small changes make most code readable. None of them changes what it does.',
        board: {
          title: 'Readable code',
          lines: [
            'Names say what: days, total, not d, t',
            'One comment a function: what it gives back',
            'One job per function',
            'No leftover console.log from debugging',
            'The same style all the way through',
          ],
        },
      },
      { say: 'The word for changing how code looks without changing what it does is refactoring. Your tests are what make it safe.' },
      {
        check: {
          ask: 'You rename a variable from t to total. What should you do next?',
          replies: [
            'Nothing, renaming cannot break anything',
            'Run every check again',
            'Delete the tests, they are old',
            'Rewrite the function from scratch',
          ],
          right: 1,
          why: 'A rename can miss one spot and break the function. Running the whole table takes a second and tells you straight away.',
        },
      },
      { say: 'Step three: show it to one real person. Ask them to run it, and to tell you what confused them. Real teams call that a code review.' },
      { say: 'Do not defend it while they read. Write down what they say. Confusion you hear today is a bug report you did not have to file.' },
      {
        code: {
          title: 'Fix What the Checks Find',
          kind: 'js',
          prompt: 'This report has three bugs that the checks at the bottom will show: an empty list in `average`, an empty list in `bestDay`, and the boundary in `longestStreak`.\n\nRun it, read each FAIL, trace it, and fix the functions (not the checks) until all seven print PASS.',
          starter: `function check(name, actual, expected) {
  if (actual === expected) {
    console.log('PASS: ' + name);
  } else {
    console.log('FAIL: ' + name + ' (expected ' + expected + ', got ' + actual + ')');
  }
}

function total(days) {
  let sum = 0;
  for (const d of days) {
    sum = sum + d;
  }
  return sum;
}

function average(days) {
  return total(days) / days.length;
}

function bestDay(days) {
  let best = days[0];
  for (const d of days) {
    if (d > best) {
      best = d;
    }
  }
  return best;
}

function longestStreak(days, goal) {
  let best = 0;
  let current = 0;
  for (const d of days) {
    if (d > goal) {
      current = current + 1;
      if (current > best) {
        best = current;
      }
    } else {
      current = 0;
    }
  }
  return best;
}

check('total', total([30, 0, 45]), 75);
check('average', average([10, 20]), 15);
check('average empty', average([]), 0);
check('best', bestDay([5, 9, 2]), 9);
check('best empty', bestDay([]), 0);
check('streak at goal', longestStreak([25, 24, 25], 25), 1);
check('streak run', longestStreak([30, 0, 45, 25, 25, 60, 10], 25), 4);
`,
          tests: [
            {
              name: 'all seven checks print PASS',
              logs: ['PASS: total', 'PASS: average', 'PASS: average empty', 'PASS: best', 'PASS: best empty', 'PASS: streak at goal', 'PASS: streak run'],
            },
          ],
          hints: [
            'Run it first. The FAIL lines name which checks are wrong: average empty, best empty, and the streak ones.',
            'Empty lists: at the top of average and bestDay, `if (days.length === 0) { return 0; }`.',
            'Boundary: in longestStreak the test `d > goal` should be `d >= goal`.',
          ],
          solution: `function check(name, actual, expected) {
  if (actual === expected) {
    console.log('PASS: ' + name);
  } else {
    console.log('FAIL: ' + name + ' (expected ' + expected + ', got ' + actual + ')');
  }
}

function total(days) {
  let sum = 0;
  for (const d of days) {
    sum = sum + d;
  }
  return sum;
}

function average(days) {
  if (days.length === 0) {
    return 0;
  }
  return total(days) / days.length;
}

function bestDay(days) {
  if (days.length === 0) {
    return 0;
  }
  let best = days[0];
  for (const d of days) {
    if (d > best) {
      best = d;
    }
  }
  return best;
}

function longestStreak(days, goal) {
  let best = 0;
  let current = 0;
  for (const d of days) {
    if (d >= goal) {
      current = current + 1;
      if (current > best) {
        best = current;
      }
    } else {
      current = 0;
    }
  }
  return best;
}

check('total', total([30, 0, 45]), 75);
check('average', average([10, 20]), 15);
check('average empty', average([]), 0);
check('best', bestDay([5, 9, 2]), 9);
check('best empty', bestDay([]), 0);
check('streak at goal', longestStreak([25, 24, 25], 25), 1);
check('streak run', longestStreak([30, 0, 45, 25, 25, 60, 10], 25), 4);
`,
          after: 'Three bugs, found by checks you wrote first. Now do the same to your own file.',
        },
      },
      { pause: 'Any questions so far? Ask about a failing check of your own, and we can trace it together.' },
      {
        note: {
          prompt: 'List three things you will check or improve in your own project: one test you will add, one bug you expect, one thing to make clearer.',
          example: 'Add a check for one day only. Expect a bug when every day is 0. Rename d to minutes in the loops and add a comment on each function.',
        },
      },
      { say: 'Next time you finish it and show it. How you describe your project matters almost as much as the project.' },
    ],
    recap: [
      'Turn every hand-worked answer into a check, add the boundary and the empty cases, and run them all.',
      'When a check fails, trace the code on that input. Do not change the expected answer to match.',
      'Refactor for readability: clear names, one comment a function, one job each, and re-run every check after.',
      'Ask one real person to run it, and write down what confuses them.',
    ],
    words: [
      { term: 'refactor', means: 'To change how code is written without changing what it does, so it is easier to read and change.' },
      { term: 'code review', means: 'Another person reading your code and telling you what they find confusing or wrong.' },
      { term: 'regression', means: 'Something that worked before and broke after a change. Tests catch it.' },
      { term: 'test table', means: 'A list of checks, each an input and the expected answer, that you run all at once.' },
    ],
    homework: {
      deed: 'Test my report with a table of checks, fix every FAIL and improve it',
      how: '1. Paste the check helper into your report.html script.\n2. Write at least six checks from the answers you worked out by hand: total, best day, streak, an empty log, a single day and the boundary at your goal.\n3. Open the page and the console (F12). Read every FAIL.\n4. For each FAIL, trace it on paper, fix the function (not the check), and run all the checks again.\n5. Rename unclear variables, add one comment to each function and remove leftover console.log lines. Run the checks again.\n6. Ask one person to open the page and tell you what confused them. Write down three lines: what failed, what you fixed, what they said. Keep the file and that note.',
    },
  },

  // ───────────────────────────────────────────── 17
  {
    id: 'cs103-17',
    title: 'Project: Finish and Show It',
    minutes: 12,
    goals: [
      'Write a README that lets a stranger run your project',
      'Describe the project on a résumé without overclaiming',
      'Tell its story in sixty seconds, bug included',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A working project is good. A working project you can explain is what an employer or a teacher remembers.',
        board: {
          title: 'Project: Finish and Show It',
          lines: [
            'A project nobody can find or explain helps no one',
            'A README, a résumé line and a short story',
            'Then: where to go next',
          ],
        },
      },
      { say: 'Step one: the README. It is a short page that says what the project is and how to run it. On GitHub, it appears right on the project’s front page.' },
      {
        say: 'READMEs are usually written in a simple format called Markdown, where a pound sign makes a heading. Here are the five parts.',
        board: {
          title: 'A README',
          lines: [
            '# My Numbers Report',
            'What it does: one sentence',
            'How to run it: open report.html in a browser',
            'Example: one real line of output',
            'Limits: what it does not do',
          ],
        },
      },
      { say: 'Do not skip “limits”. Saying it assumes one number per day, and no more than a year of data, shows you understand your own work.' },
      { say: 'Step two is optional: put it online. A free GitHub account lets you make a repository and upload report.html and the README.' },
      { say: 'Before you upload, look inside the file. A public repository is open to everyone. Remove anything private, like numbers you would rather not share.' },
      {
        check: {
          ask: 'Before putting a project on a public GitHub page, what should you do?',
          replies: [
            'Make the project name as short as possible',
            'Remove anything private, such as personal numbers you would not share',
            'Put your password in the README so you remember it',
            'Delete the README so nobody asks questions',
          ],
          right: 1,
          why: 'Public means everyone can read it, forever, even if you delete it later. Swap personal data for a sample, and never post passwords or keys.',
        },
      },
      { say: 'Step three: the résumé line. The formula is simple: a strong verb, what you built, the tool, and one true detail.' },
      {
        say: 'Compare these. The weak ones sound like everyone else. The strong one names the thing and tells the truth.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: “Responsible for various coding tasks”',
            'Weak: “Programming expert with many skills”',
            'Strong: “Wrote a JavaScript tool that reports',
            'totals and streaks, tested against hand answers”',
            'Only claim what you did yourself',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Responsible for various coding projects',
            'Programming expert with many skills',
            'Wrote a JavaScript tool that reports totals, averages and streaks, with tests',
            'Did some stuff with numbers',
          ],
          right: 2,
          why: 'It uses a strong verb, names the tool and says what it does. A reader can picture it and ask about it. Never add numbers or claims that are not true.',
        },
      },
      { say: 'Step four: say it out loud in about sixty seconds. Interviewers ask “tell me about something you built.” This is the answer.' },
      {
        say: 'The shape is five beats. The bug beat is the best one, because it shows how you think.',
        board: {
          title: 'Your sixty seconds',
          lines: [
            'Problem: I wanted to see my real habits',
            'Plan: four small functions, planned first',
            'Bug: the streak missed days exactly at my goal',
            'Fix: I traced it and tested the boundary',
            'Next: a chart, or saving the days',
          ],
        },
      },
      { say: 'Keep every word true. If no bug turned up, tell a mistake a check caught. Interviewers ask follow-ups, and the true version is easiest to remember.' },
      {
        say: 'Last, where to go next. Your project can grow, and each class here gives it a new power.',
        board: {
          title: 'What next',
          lines: [
            'CS 104: put it on git and GitHub properly',
            'CS 201: data structures for bigger data',
            'CS 203: turn it into a web app with a form',
            'Keep logging: more days, better data',
          ],
        },
      },
      { pause: 'Any questions so far? About the project, the résumé line, or what to do next.' },
      {
        code: {
          title: 'Say It Honestly',
          kind: 'write',
          prompt: 'Write a résumé bullet for your project, then a short interview answer of four or more sentences. Use a strong verb, name JavaScript, mention a bug and how you checked your work. Keep it true, 70 to 200 words.',
          starter: 'Responsible for various coding tasks.',
          tests: [
            { name: '70 to 200 words', words: [70, 200] },
            { name: 'starts with a strong verb', uses: '\\b(built|wrote|created|made|designed)\\b', flags: 'i' },
            { name: 'names JavaScript', uses: 'JavaScript' },
            { name: 'tells of a bug or problem', uses: '\\b(bug|mistake|problem)\\b', flags: 'i' },
            { name: 'says how you checked it', uses: '\\b(test|tested|tests|check|checked|checks)\\b', flags: 'i' },
            { name: 'avoids empty phrases', lacks: '\\b(responsible for|various|team player|hard.?working)\\b', flags: 'i' },
            { name: 'at least four sentences', sentences: [4, 12] },
          ],
          hints: [
            'Start with the bullet: a verb, what you made, JavaScript, and a true detail.',
            'Then the story: why you built it, how you broke it into small functions, one bug, how you found it.',
            'Close with what you would add next, such as a chart. Cut any word that is not true.',
          ],
          solution: 'Résumé bullet: Wrote a JavaScript report tool that totals, averages and finds streaks in my own daily study log, tested against answers I worked out by hand.\n\nInterview answer: I wanted to see my real study habits, so I built a small JavaScript program. I broke it into four small functions and planned each one in plain English first. My tests caught a bug: the streak missed days that landed exactly on my goal. I traced it, fixed one character, and every test passed. Next I would like to add a chart.',
          review: 'It should open with a concrete bullet, then tell a true, short story with one bug and how it was found, and avoid vague résumé phrases.',
          after: 'That is a real answer to a real interview question, built on something you made and checked yourself.',
        },
      },
      {
        note: {
          prompt: 'Write the first two lines of your README: what your project does in one sentence, and one limit of it.',
          example: 'My Numbers Report totals, averages and finds streaks in 14 days of study minutes. Limit: it expects one number a day.',
        },
      },
      { say: 'You started this class with a big problem and no steps. Now you have a method, a tested project and a way to tell its story.' },
      { say: 'Every expert was once a beginner who kept going. Keep logging, keep building, and I will see you around the Hall.' },
    ],
    recap: [
      'A README says what the project is, how to run it, shows one example and states its limits.',
      'Before putting anything on a public page, remove private data, passwords and keys.',
      'A good résumé line has a strong verb, the thing built, the tool and one true detail.',
      'Tell the project in sixty seconds: the problem, the plan, a bug, how you fixed it and what is next.',
    ],
    words: [
      { term: 'README', means: 'A short page, usually named README.md, that explains what a project is and how to run it.' },
      { term: 'Markdown', means: 'A simple way of writing formatted text, where a # makes a heading.' },
      { term: 'repository', means: 'A project folder kept with git, often shared online on GitHub.' },
      { term: 'portfolio', means: 'A collection of your finished projects that you can show to others.' },
    ],
    homework: {
      deed: 'Finish my project: README, résumé line and a sixty-second story',
      how: '1. Make a text file named README.md in the same folder as report.html.\n2. Write: a heading with the project’s name, one sentence on what it does, how to run it, one real line of output, and its limits.\n3. Write a résumé bullet for it: a strong verb, what you built, JavaScript, and one true detail. No invented numbers.\n4. Write and say aloud a 60-second story: the problem, the plan, one bug you found, the fix and what is next. Time it on your phone.\n5. Optional: make a free GitHub account, create a public repository, upload report.html and README.md. Check first that nothing private is in them.\n6. Show the finished project to one person and ask what they would add. Keep the README, the bullet and your notes.',
      link: 'https://docs.github.com/en/get-started/start-your-journey/hello-world',
    },
  },
];

// The final test: twenty questions of its own, never the lessons’ quick checks.
// The first ten are on the first unit (lessons 1–5), the last ten on the rest.
export const EXAM = [
  {
    ask: 'Your manager says, “Build a budget app.” Using decomposition, what is the best first move?',
    replies: ['Write the whole app in one sitting', 'List the smaller jobs it needs, such as recording a purchase', 'Pick colors for the buttons', 'Wait until the whole plan is clear in your head'],
    right: 1,
    why: 'Decomposition breaks a big problem into smaller steps, and keeps breaking them until each one is small enough to start now.',
  },
  {
    ask: 'You try to work an example of your plan by hand and cannot get an answer. What does that tell you?',
    replies: ['The computer will work it out for you', 'Pseudocode was not needed', 'You are not ready to code it yet', 'The problem has no answer'],
    right: 2,
    why: 'If you cannot solve an example by hand, you do not yet understand the rule well enough to tell a computer how to do it.',
  },
  {
    ask: 'Trace it: let x = 3; x = x * 2; x = x - 1; What is x at the end?',
    replies: ['5', '6', '3', '2'],
    right: 0,
    why: 'Each = means “becomes”: x becomes 3 * 2, which is 6, then becomes 6 - 1, which is 5.',
  },
  {
    ask: 'Trace it: let s = "ab"; s = s + "c"; s = "x" + s; What is s at the end?',
    replies: ['"abcx"', '"xab"', '"abc"', '"xabc"'],
    right: 3,
    why: 'First s becomes "abc". Then "x" is joined in front of it, so s becomes "xabc".',
  },
  {
    ask: 'let total = 0; for (let i = 1; i <= 3; i++) { total = total + i; } What is total after the loop?',
    replies: ['3', '6', '4', '0'],
    right: 1,
    why: 'i takes the values 1, 2 and 3, and each is added: 0 + 1 + 2 + 3 is 6. The loop stops when i becomes 4.',
  },
  {
    ask: 'You guess the total is wrong because the loop skips the last item. What is the next step of the debugging method?',
    replies: ['Rewrite the whole loop from scratch', 'Ask someone else to fix it', 'Test the guess, for example by printing each item the loop visits', 'Delete the last item from the list'],
    right: 2,
    why: 'The method is reproduce, isolate, hypothesize, test. A guess is only a hypothesis until a test such as console.log proves or disproves it.',
  },
  {
    ask: 'You have been stuck on the same bug for fifteen minutes with no progress. What did the lesson advise?',
    replies: ['Take a short walk, write down what you tried, and explain it to the duck', 'Keep changing lines at random until it works', 'Give up on the project', 'Start the whole program over'],
    right: 0,
    why: 'Stepping away, writing down what you have tried and explaining it aloud often shows the gap. Random changes only add new bugs.',
  },
  {
    ask: 'You want to count how many rents in a list are over 2000. What should the count start at, before the loop?',
    replies: ['1', 'The first rent', '2000', '0'],
    right: 3,
    why: 'The count pattern starts at 0 and adds 1 each time an item matches. Starting at 1 would count one match that never happened.',
  },
  {
    ask: 'You look for the lowest temperature in [-4, -9, -2], but start with best = 0. What wrong answer comes out?',
    replies: ['-9', '0', '-4', '-2'],
    right: 1,
    why: 'No temperature is below 0, so best is never replaced and 0 comes out. Start “find the best” with a real item from the list.',
  },
  {
    ask: 'const rents = [900, 1200, 1100]; Which expression gives 1100?',
    replies: ['rents[3]', 'rents.length', 'rents[2]', 'rents[1100]'],
    right: 2,
    why: 'Counting starts at 0: rents[0] is 900, rents[1] is 1200 and rents[2] is 1100. rents[3] is past the end.',
  },
  {
    ask: 'A function finds the largest number in a list. Which input is an edge case it must be ready for?',
    replies: ['[]', '[3, 8, 5]', '[10, 2, 7]', '[4, 9, 1]'],
    right: 0,
    why: 'An empty list is an allowed input at the edge of normal: there is no largest number, so you must decide what it should give back.',
  },
  {
    ask: 'A form gives you the text "5". What does Number("5") + 5 give?',
    replies: ['"55"', 'NaN', '"10"', '10'],
    right: 3,
    why: 'Number() turns the text into the number 5, so + adds instead of joining. Without it, "5" + 5 would give "55".',
  },
  {
    ask: 'A line reads if (status = "paid") { sendReceipt(); }. What goes wrong?',
    replies: ['It throws a SyntaxError', 'It never sends a receipt', 'It stores "paid" in status, so the test passes every time', 'It compares the two safely'],
    right: 2,
    why: 'One = stores a value. status becomes "paid", which counts as true, so every customer gets a receipt. Use === to compare.',
  },
  {
    ask: 'A function adds up a list but has no return line. What does const t = sum([1, 2]); store in t?',
    replies: ['3', 'undefined', '0', 'An error'],
    right: 1,
    why: 'A function with no return gives back undefined, however much work it did inside. The total was made and then thrown away.',
  },
  {
    ask: 'The rule is “free shipping on orders of $35 or more.” Which set of tests best covers a typical case and the boundary?',
    replies: ['$10 and $15', '$50 and $80', '$100 only', '$20, $34.99 and $35'],
    right: 3,
    why: 'A good set has a typical case and both sides of the exact point where the rule flips: $34.99 pays, $35 ships free.',
  },
  {
    ask: 'Your manager asks for “a list of the big orders.” What is the best first question to ask back?',
    replies: ['What counts as big: over what amount?', 'Which font should the list use?', 'Can I use a new language for it?', 'May I start tomorrow?'],
    right: 0,
    why: 'A vague request hides a rule. Asking for the exact line between big and not big turns it into something you can build and test.',
  },
  {
    ask: 'You are handed a file of code you have never seen. What is the best first move before reading it line by line?',
    replies: ['Rewrite it in your own style', 'Delete the parts that look odd', 'Run it on one input and see what it does', 'Add comments to every line'],
    right: 2,
    why: 'Running it first shows what it really does. Then you can find its entrance and follow one input all the way through.',
  },
  {
    ask: 'A line of a CSV splits into ["rent", "1200"]. Why wrap cells[1] in Number before adding it to a total?',
    replies: ['Because split removes the numbers', 'Because the cell is text, and + would join it instead of adding', 'Because Number makes it shorter', 'Because CSV files cannot hold numbers'],
    right: 1,
    why: 'Everything that comes out of a split is text. Number("1200") turns it into a number, so the total adds up instead of gluing text.',
  },
  {
    ask: 'A teammate’s bug report says only: “The report doesn’t work.” What is it missing most?',
    replies: ['A longer title', 'The teammate’s full name', 'A list of every file in the project', 'Steps to reproduce, with the expected and the actual result'],
    right: 3,
    why: 'Someone else can only fix what they can see. Numbered steps, what should happen and what does happen let them reproduce it.',
  },
  {
    ask: 'Why should you use toFixed only when you print a number, and not in the middle of the math?',
    replies: ['Because toFixed gives back text, and later math on text goes wrong', 'Because toFixed is slow', 'Because toFixed only works on whole numbers', 'Because toFixed changes the original variable'],
    right: 0,
    why: 'toFixed rounds for display but returns a string. Adding to that string joins text, so keep numbers as numbers until you print.',
  },
];
