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
];
