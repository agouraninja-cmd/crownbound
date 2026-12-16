// SE 201 — Software Design. Professor Iris Calder, the Ivy Room (upstairs).
// Needs CS 101 only: variables, if / else, loops, functions, arrays and
// objects are known. Anything newer (the ? : shorthand, ??, closures, the
// { name } shorthand, export and import) is explained where it first appears.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const SE201 = [
  // ───────────────────────────────────────────── 1
  {
    id: 'se201-1',
    title: 'Code Is Read More Than It’s Written',
    minutes: 13,
    goals: [
      'Choose names that say what a thing is or does',
      'Name true-or-false values as yes-or-no questions, and functions as verbs',
      'Replace magic numbers with named constants',
    ],
    steps: [
      {
        say: 'Welcome to the Ivy Room. I’m Professor Calder. This class is about writing code that people can read — and change without fear.',
        board: {
          title: 'Code Is Read More Than It’s Written',
          lines: [
            'SE 201 · Software Design',
            'Design: shaping code so it is easy to change',
            'Today: names',
            'Clear names · yes-or-no booleans · no magic numbers',
          ],
        },
      },
      { say: 'Here’s the fact this whole class rests on: code always changes. Prices change, rules change, the boss changes her mind.' },
      { say: 'So programmers spend far more time reading code than writing it. Many teams say about ten times more.' },
      { say: 'You read code to fix it, to add to it, to review a teammate’s. And the person who reads your code most is you, three months from now.' },
      { say: 'Future you will remember nothing. So write for a smart stranger who just walked in and has to change one thing, fast.' },
      {
        say: 'Here’s a function that works perfectly. Tell me what it’s for.',
        board: {
          title: 'What does this do?',
          code: `function calc(a, b, c) {
  const x = a * 12;
  const y = x - b;
  return y / c;
}

calc(2500, 6000, 400000);  // 0.06`,
        },
      },
      { say: 'Is a a price? A count? A rent? I can’t tell, and neither can you. The computer doesn’t mind. Every human reader does.' },
      {
        say: 'Same code. Only the names changed.',
        board: {
          title: 'Names that explain',
          code: `function capRate(monthlyRent, yearlyCosts,
                 price) {
  const yearlyRent = monthlyRent * 12;
  const netIncome = yearlyRent - yearlyCosts;
  return netIncome / price;
}

capRate(2500, 6000, 400000);  // 0.06`,
        },
      },
      { say: 'Now it reads like a sentence. It’s a cap rate: a property’s yearly income after costs, divided by its price. Six percent.' },
      { say: 'Nothing changed for the computer. Everything changed for the reader. That is software design in one example.' },
      {
        say: 'A few rules for names. Copy these down — you’ll use them every day.',
        board: {
          title: 'Rules for names',
          lines: [
            'Say what it IS: monthlyRent, not a, data or temp',
            'Functions DO things, so use verbs: findVacancies, sendInvoice',
            'True-or-false values answer a question: isVacant, hasPool',
            'Put units in names when they matter: timeoutMs, areaSqft',
            'One word per idea: don’t mix get, fetch and load',
          ],
        },
      },
      { say: 'A name should say what a thing holds. a, x, data, temp, stuff — those tell the reader nothing, so they have to guess.' },
      { say: 'A function does something, so give it a verb: calculateRent, sendReminder, findVacancies. You can read the call like an instruction.' },
      { say: 'A true-or-false value is called a boolean. Name it like a yes-or-no question. if (isVacant) reads like English. if (status) doesn’t.' },
      { say: 'Units go in the name when they could be confused. Is that delay in seconds or minutes? delayMinutes leaves no room for a costly guess.' },
      {
        check: {
          ask: 'Which is the best name for a true-or-false value saying whether a listing allows pets?',
          replies: ['pets', 'petFlag', 'allowsPets', 'checkPets'],
          right: 2,
          why: 'allowsPets reads like a yes-or-no question: if (allowsPets). pets sounds like a list of animals, petFlag says nothing about what it means, and checkPets sounds like a function that does something.',
        },
      },
      { say: 'Watch the opposite trap too. theMonthlyRentAmountForThisUnitInDollars is clear, but tiring. monthlyRent says the same thing.' },
      { say: 'A short name is fine when it lives a short life: i in a three-line loop, r inside a tiny arrow. The farther a name travels, the clearer it must be.' },
      { say: 'Your turn. This booking function works. Its names are a mystery. Rename everything — without changing a single answer.' },
      {
        code: {
          title: 'Rename the Mystery',
          kind: 'js',
          prompt: 'This code works, but nobody can read it. Rename everything so it explains itself:\n\n`f` → `bookingTotal`\n`n` → `nights` and `r` → `nightlyRate`\n`t` → `stayCost` and `c` → `cleaningFee`\n`x` → `total`\n\nThe answers must not change: it still prints `435`.',
          starter: `// A booking app: nights times the nightly rate,
// plus one cleaning fee for the stay.
function f(n, r) {
  const t = n * r;
  const c = 75;
  return t + c;
}

const x = f(3, 120);
console.log(x);
`,
          tests: [
            { name: 'it still prints 435', logs: ['435'] },
            { name: 'bookingTotal(3, 120) is 435', run: 'bookingTotal(3, 120)', expect: 435 },
            { name: 'bookingTotal(1, 200) is 275', run: 'bookingTotal(1, 200)', expect: 275 },
            { name: 'its inputs are nights and nightlyRate', uses: 'function\\s+bookingTotal\\s*\\(\\s*nights\\s*,\\s*nightlyRate\\s*\\)' },
            { name: 'stayCost and cleaningFee are named', uses: '^(?=[\\s\\S]*\\bstayCost\\b)(?=[\\s\\S]*\\bcleaningFee\\b)' },
            { name: 'the result is called total', run: 'total', expect: 435 },
            { name: 'no one-letter names left', uses: '^(?![\\s\\S]*\\b(?:const|let|var|function)\\s+[A-Za-z]\\b)' },
          ],
          hints: [
            'Start with the function’s name: `function bookingTotal(n, r)`. Then fix the line that calls it: `bookingTotal(3, 120)`.',
            'Rename one name at a time, and change EVERY place it’s used — `n` is used inside the function too. Run after each rename.',
            '`function bookingTotal(nights, nightlyRate) { const stayCost = nights * nightlyRate; const cleaningFee = 75; return stayCost + cleaningFee; }` then `const total = bookingTotal(3, 120);` and `console.log(total);`',
          ],
          solution: `// A booking app: nights times the nightly rate,
// plus one cleaning fee for the stay.
function bookingTotal(nights, nightlyRate) {
  const stayCost = nights * nightlyRate;
  const cleaningFee = 75;
  return stayCost + cleaningFee;
}

const total = bookingTotal(3, 120);
console.log(total);
`,
          after: 'Same program, same 435 — and now anyone can read it. In VS Code, F2 on a name renames every use of it at once.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now numbers. Look at this late fee and ask yourself: where did 5 come from? And 0.05?',
        board: {
          title: 'Magic numbers',
          code: `if (daysLate > 5) {
  fee = rent * 0.05;
}`,
        },
      },
      { say: 'A number dropped into code with no name is called a magic number. It works like magic: nobody knows how, or why that number.' },
      {
        say: 'Give each one a name, once, at the top. Then use the name.',
        board: {
          title: 'Named constants',
          code: `const GRACE_DAYS = 5;
const LATE_FEE_RATE = 0.05;

if (daysLate > GRACE_DAYS) {
  fee = rent * LATE_FEE_RATE;
}`,
        },
      },
      { say: 'Now the code explains itself. And when the lease changes to a seven-day grace period, you change one line — not hunt for every 5.' },
      { say: 'ALL_CAPS is a habit for values that never change while the program runs. JavaScript doesn’t enforce it. People just read it that way.' },
      { say: 'Not every number is magic. 0, 1, 12 months in a year — those are clear. Name a number when a reader would ask, “why that one?”' },
      {
        check: {
          ask: 'You see if (units.length > 48) in a loan check. What’s the best fix?',
          replies: [
            'Add a comment that just says // 48',
            'const MAX_UNITS_PER_LOAN = 48; and compare to that',
            'Change 48 to 50 so it’s a rounder number',
            'Nothing — numbers in code are fine',
          ],
          right: 1,
          why: 'A named constant says what 48 means, and it lives in one place, so a new limit is a one-line change. A comment can drift out of date; changing the number changes the rule.',
        },
      },
      {
        code: {
          title: 'Name the Magic Numbers',
          kind: 'js',
          prompt: 'A small online shop works out shipping. It works, but its numbers are magic.\n\nAt the top, name them: `FREE_SHIPPING_MIN` (50), `BASE_RATE` (4.99) and `RATE_PER_LB` (0.5). Then use the names inside `shippingCost` instead of the numbers. The answers must not change.',
          starter: `// A small online shop's shipping.
function shippingCost(subtotal, weightLb) {
  if (subtotal >= 50) {
    return 0;
  }
  return 4.99 + weightLb * 0.5;
}

console.log(shippingCost(60, 3)); // 0
console.log(shippingCost(20, 4)); // 6.99
`,
          tests: [
            { name: 'it still prints 0 and 6.99', logs: ['0', '6.99'] },
            { name: 'the three constants are named', run: '[FREE_SHIPPING_MIN, BASE_RATE, RATE_PER_LB]', expect: [50, 4.99, 0.5] },
            { name: 'just under the minimum still pays', run: 'shippingCost(49.99, 0)', expect: 4.99 },
            { name: 'exactly the minimum ships free', run: 'shippingCost(50, 10)', expect: 0 },
            { name: 'each name is used, not just declared', uses: '^(?=(?:[\\s\\S]*?\\bFREE_SHIPPING_MIN\\b){2})(?=(?:[\\s\\S]*?\\bBASE_RATE\\b){2})(?=(?:[\\s\\S]*?\\bRATE_PER_LB\\b){2})' },
            { name: 'the bare numbers are gone from the function', uses: '^(?![\\s\\S]*(?:>=\\s*50\\b|4\\.99\\s*\\+|\\*\\s*0\\.5\\b))' },
          ],
          hints: [
            'Put three lines above the function, like `const FREE_SHIPPING_MIN = 50;`',
            'Inside the function, swap each number for its name: `if (subtotal >= FREE_SHIPPING_MIN)`.',
            'The last line becomes `return BASE_RATE + weightLb * RATE_PER_LB;`',
          ],
          solution: `const FREE_SHIPPING_MIN = 50;
const BASE_RATE = 4.99;
const RATE_PER_LB = 0.5;

// A small online shop's shipping.
function shippingCost(subtotal, weightLb) {
  if (subtotal >= FREE_SHIPPING_MIN) {
    return 0;
  }
  return BASE_RATE + weightLb * RATE_PER_LB;
}

console.log(shippingCost(60, 3)); // 0
console.log(shippingCost(20, 4)); // 6.99
`,
          after: 'When the shop raises its free-shipping line to 75, that’s one edit at the top. Nobody has to hunt.',
        },
      },
      {
        note: {
          prompt: 'Write your own three rules for naming things, in your own words, with one good and one bad example each.',
          example: '1. Say what it holds: monthlyRent, not x. 2. Booleans are questions: isVacant, not vacantFlag. 3. Numbers get names: GRACE_DAYS, not 5.',
        },
      },
      {
        explain: {
          ask: 'The computer doesn’t care about names. So why do they matter so much? Explain it to a teammate.',
          look: ['read', 'future', 'change', 'guess', 'clear'],
          model: 'Code is read far more often than it is written — by teammates and by future you. Clear names let a reader understand it without guessing, so changes are faster and safer. Named constants mean a rule lives in one place and changes in one line.',
        },
      },
      { say: 'One last trick. If you need a comment to explain a name, try a better name first. Names say what. Comments are for why.' },
      { say: 'Next time: functions. Why a function that does one job beats a function that does five.' },
    ],
    recap: [
      'Code is read far more often than it’s written — write for the reader.',
      'Names say what a thing holds; functions get verbs; booleans read as yes-or-no questions.',
      'Put units in names when they could be confused: delayMinutes, areaSqft.',
      'Replace magic numbers with named constants, so a change is one line.',
    ],
    words: [
      { term: 'software design', means: 'Shaping code so it is easy to read and change, not just so it runs.' },
      { term: 'boolean', means: 'A value that is either true or false. Name it like a question: isVacant.' },
      { term: 'magic number', means: 'A number in code with no name, so nobody knows what it means or why.' },
      { term: 'named constant', means: 'A value given a name once, at the top, and used by name: const GRACE_DAYS = 5.' },
      { term: 'camelCase', means: 'Writing names with no spaces and a capital for each new word: monthlyRent.' },
    ],
    homework: {
      deed: 'Rename the three worst names in my own code and name one magic number',
      how: '1. Open any code you have written — CS 101 homework counts. (No code yet? A spreadsheet with formulas works too.)\n2. Find three names that don’t say what they hold: x, data, temp, thing.\n3. Rename them. In VS Code, click a name and press F2: it renames every use at once.\n4. Find one magic number and give it a named constant at the top.\n5. Run it again and check the answers are the same. Write one line in your notes about which rename helped most.',
      link: 'https://code.visualstudio.com/docs/editing/refactoring',
    },
  },

  // ───────────────────────────────────────────── 2
  {
    id: 'se201-2',
    title: 'Small Functions, One Job',
    minutes: 14,
    goals: [
      'Spot a function that is doing too many jobs',
      'Pull a job out into a function of its own, with a good name',
      'Tell a pure function from one with side effects, and keep them apart',
    ],
    steps: [
      {
        say: 'Last time, names. Today, the things you name most often: functions.',
        board: {
          title: 'Small Functions, One Job',
          lines: [
            'One function, one job',
            'Extract function: pull a job out and name it',
            'Pure functions: same input, same output',
            'Side effects: kept at the edges',
          ],
        },
      },
      { say: 'The rule is short: a function should do one job. If you need the word “and” to describe it, it’s probably doing two.' },
      {
        say: 'Here’s a checkout for a small online shop. Read it, and count the jobs.',
        board: {
          title: 'One function, four jobs',
          code: `function handleOrder(order) {
  let total = 0;
  for (const item of order.items) {
    total += item.price * item.qty;
  }
  if (total >= 100) total = total * 0.9;
  total = total * 1.08;
  console.log('Order ' + order.id);
  console.log('Total: ' + total);
}`,
        },
      },
      { say: 'It adds up the items, AND takes off a discount, AND adds tax, AND prints a receipt. Four jobs in one place.' },
      { say: 'Why does that hurt? Say you need the total for an email, without printing. Or the tax rate changes. You have to dig through all of it.' },
      {
        say: 'Now split it by job. Each piece gets its own function and a name that says what it does.',
        board: {
          title: 'One job each',
          code: `function handleOrder(order) {
  const sub = subtotal(order.items);
  const total = addTax(applyDiscount(sub));
  printReceipt(order.id, total);
}

// subtotal, applyDiscount, addTax and
// printReceipt each do ONE job, below`,
        },
      },
      { say: 'Now handleOrder reads like a table of contents. Each small function can be read, tested and changed on its own.' },
      { say: 'This move has a name: extract function. Find a chunk that does one job, move it into a new function, and give it a good name.' },
      { say: 'A hint where to cut: comments. A comment like “apply the discount” sitting over a few lines is often a function waiting to be born.' },
      {
        check: {
          ask: 'A function is described as “checks the form, saves it, and emails the user.” What does that tell you?',
          replies: [
            'It’s well named',
            'It does three jobs — it could be three functions',
            'It needs more comments',
            'It should be one long line',
          ],
          right: 1,
          why: 'Two “and”s means three jobs. Split it into checkForm, saveForm and emailUser, and one short function calls the three. Each piece can then change on its own.',
        },
      },
      { say: 'How small is small? There’s no magic number. Many teams aim for a function you can read on one screen without scrolling.' },
      { say: 'But don’t chop for the sake of it. A one-line function with a worse name than the code inside it makes things harder. One job, clearly named.' },
      {
        code: {
          title: 'Split the Checkout',
          kind: 'js',
          prompt: '`checkout` does three jobs. Pull each one into its own function:\n\n`subtotal(items)` — adds up `price * qty` for every item.\n`applyDiscount(amount)` — takes 10% off amounts of 100 or more; anything less comes back unchanged.\n`addTax(amount)` — adds 8% tax.\n\nThen make `checkout` use the three. It must still print `99.14`.',
          starter: `const cart = [
  { name: 'Candle', price: 18, qty: 3 },
  { name: 'Mug', price: 12, qty: 4 },
];

// Three jobs in one function. Give each its own.
function checkout(items) {
  // add up the items
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  // 10% off orders of 100 or more
  if (total >= 100) {
    total = total * 0.9;
  }
  // add 8% sales tax
  return total * 1.08;
}

// toFixed(2) shows the number with two decimals
console.log(checkout(cart).toFixed(2)); // 99.14
`,
          tests: [
            { name: 'checkout still prints 99.14', logs: ['99.14'] },
            { name: 'subtotal adds price × qty', run: 'subtotal(cart)', expect: 102 },
            { name: 'subtotal of an empty cart is 0', run: 'subtotal([])', expect: 0 },
            { name: 'applyDiscount leaves 95 alone', run: 'applyDiscount(95)', expect: 95 },
            { name: 'applyDiscount takes 10% off 200', run: 'applyDiscount(200)', expect: 180 },
            { name: 'addTax adds 8%', run: 'Math.round(addTax(100) * 100) / 100', expect: 108 },
            { name: 'checkout works on another cart', run: "Math.round(checkout([{ name: 'Soap', price: 6, qty: 5 }]) * 100) / 100", expect: 32.4 },
            { name: 'checkout uses all three', uses: '^(?=(?:[\\s\\S]*?\\bsubtotal\\b){2})(?=(?:[\\s\\S]*?\\bapplyDiscount\\b){2})(?=(?:[\\s\\S]*?\\baddTax\\b){2})' },
          ],
          hints: [
            'Each comment in `checkout` marks one job. Move the lines under “add up the items” into `function subtotal(items) { … return total; }`.',
            '`function applyDiscount(amount) { if (amount >= 100) { return amount * 0.9; } return amount; }` — and `addTax` is one line: `return amount * 1.08;`',
            'Then `checkout` is just: `return addTax(applyDiscount(subtotal(items)));`',
          ],
          solution: `const cart = [
  { name: 'Candle', price: 18, qty: 3 },
  { name: 'Mug', price: 12, qty: 4 },
];

function subtotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  return total;
}

function applyDiscount(amount) {
  if (amount >= 100) {
    return amount * 0.9;
  }
  return amount;
}

function addTax(amount) {
  return amount * 1.08;
}

function checkout(items) {
  return addTax(applyDiscount(subtotal(items)));
}

// toFixed(2) shows the number with two decimals
console.log(checkout(cart).toFixed(2)); // 99.14
`,
          after: 'Same 99.14. But now, when the tax rate changes, you know exactly which three-line function to open.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now a second idea about functions, and it’s a big one. Some functions only calculate. Others change the world around them.',
        board: {
          title: 'Pure, or side effects?',
          code: `// pure: same input → same output, nothing else
function addTax(amount) {
  return amount * 1.08;
}

// side effect: changes something outside itself
let ordersToday = 0;
function recordOrder() {
  ordersToday = ordersToday + 1;
}`,
        },
      },
      { say: 'A pure function is like a calculator. Same inputs, same answer, every time. It reads its inputs, returns a value, and touches nothing else.' },
      { say: 'A side effect is anything a function does besides returning a value: printing, saving, sending an email, changing a variable outside itself.' },
      { say: 'Side effects aren’t bad. An app with none does nothing useful. The trick is to keep them at the edges, in a few clearly named places.' },
      { say: 'Think of a restaurant. The kitchen cooks — that’s your pure math. The waiter carries it out — that’s the side effect. Don’t make the chef deliver.' },
      { say: 'Why bother? Pure functions are easy to test and easy to trust. Give one an input, check the output. Done. You’ll see it in SE 202.' },
      {
        check: {
          ask: 'Which of these is a pure function?',
          replies: [
            'function save(order) { orders.push(order); }',
            'function nights(checkIn, checkOut) { return checkOut - checkIn; }',
            'function log(message) { console.log(message); }',
            'function bump() { count = count + 1; }',
          ],
          right: 1,
          why: 'nights only reads its inputs and returns an answer. The others all change something outside themselves: a list, the screen, a variable. Those are side effects.',
        },
      },
      {
        code: {
          title: 'Do the Math, Then Print',
          kind: 'js',
          prompt: 'The owner wants this month’s revenue as a number, for a chart — with nothing printed.\n\nPull the math out of `report` into a pure function, `revenue(bookings)`, that RETURNS the total and prints nothing. Then make `report` call `revenue` and print the same line it always did.',
          starter: `const bookings = [
  { guest: 'Kim', nights: 3, rate: 120 },
  { guest: 'Lee', nights: 2, rate: 150 },
];

function report(bookings) {
  let total = 0;
  for (const b of bookings) {
    total += b.nights * b.rate;
  }
  console.log('Revenue: $' + total);
}

report(bookings);
`,
          tests: [
            { name: 'report prints the same one line', logs: ['Revenue: $660'] },
            { name: 'revenue returns 660', run: 'revenue(bookings)', expect: 660 },
            { name: 'revenue of no bookings is 0', run: 'revenue([])', expect: 0 },
            { name: 'revenue of one booking', run: "revenue([{ guest: 'Ann', nights: 1, rate: 99 }])", expect: 99 },
            { name: 'report calls revenue', uses: '(?:[\\s\\S]*?\\brevenue\\b){2}' },
          ],
          hints: [
            'Make a new function, `function revenue(bookings) { … }`, and move the `total` lines into it.',
            'Instead of printing, `revenue` ends with `return total;`',
            '`report` shrinks to one line: `console.log(\'Revenue: $\' + revenue(bookings));`',
          ],
          solution: `const bookings = [
  { guest: 'Kim', nights: 3, rate: 120 },
  { guest: 'Lee', nights: 2, rate: 150 },
];

// pure: just the math
function revenue(bookings) {
  let total = 0;
  for (const b of bookings) {
    total += b.nights * b.rate;
  }
  return total;
}

// the edge: printing
function report(bookings) {
  console.log('Revenue: $' + revenue(bookings));
}

report(bookings);
`,
          after: 'Now the chart, the email and the report can all use revenue — and only report touches the screen.',
        },
      },
      {
        note: {
          prompt: 'Write the “and” test in your own words, and one function — or one routine in your own day — that does too many jobs.',
          example: 'If describing a function needs “and”, it’s probably two functions. My Sunday spreadsheet cleans the data AND makes the chart AND emails it — three jobs.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a pure function and one with side effects — and why you’d keep the side effects at the edges.',
          look: ['same input', 'return', 'outside', 'test', 'edges'],
          model: 'A pure function gives the same output for the same input and only returns a value. A side effect changes something outside, like printing or saving. Keeping the math pure and the side effects in a few places at the edges makes the code easier to test, reuse and trust.',
        },
      },
      { say: 'Next time: repetition. When copying code is a problem — and, surprisingly, when it isn’t.' },
    ],
    recap: [
      'A function should do one job; needing “and” to describe it is a warning.',
      'Extract function: move one job into its own function and name it well.',
      'A pure function returns the same output for the same input and changes nothing else.',
      'Side effects — printing, saving, sending — belong at the edges, in a few named places.',
    ],
    words: [
      { term: 'single responsibility', means: 'The idea that a function or module should have one job.' },
      { term: 'extract function', means: 'Moving a chunk of code that does one job into its own named function.' },
      { term: 'pure function', means: 'A function that always gives the same output for the same input and changes nothing outside itself.' },
      { term: 'side effect', means: 'Anything a function does besides returning a value: printing, saving, changing outside data.' },
    ],
    homework: {
      deed: 'Split one long function of mine into small one-job functions',
      how: '1. Find your longest function, from any class or project. (None yet? Write handleOrder from today’s board.)\n2. Describe it out loud in one sentence. Count the “and”s.\n3. For each job, extract a function with a verb for a name. Run it after each one.\n4. Mark each new function pure or side effect in a comment. Try to keep the printing or saving in just one of them.\n5. Read the top function aloud. Does it read like a table of contents?',
      link: 'https://refactoring.guru/extract-method',
    },
  },

  // ───────────────────────────────────────────── 3
  {
    id: 'se201-3',
    title: 'Don’t Repeat Yourself — and When To',
    minutes: 14,
    goals: [
      'Spot duplicated code and the bugs it breeds',
      'Remove duplication with one function and parameters',
      'Use the rule of three, and know when two look-alikes should stay apart',
    ],
    steps: [
      {
        say: 'Copy and paste is the fastest way to write code. It’s also the fastest way to grow a bug that hides.',
        board: {
          title: 'Don’t Repeat Yourself — and When To',
          lines: [
            'DRY: Don’t Repeat Yourself',
            'Each rule, rate or formula lives in ONE place',
            'Parameters turn copies into one function',
            'The rule of three',
            'Duplication is cheaper than the wrong abstraction',
          ],
        },
      },
      {
        say: 'Here’s a rental app. The same fee rule was pasted into three files. Look closely at the third.',
        board: {
          title: 'Three copies of one rule',
          code: `// listing.js
const fee = rent > 2000 ? 150 : 100;

// email.js
const fee = rent > 2000 ? 150 : 100;

// invoice.js
const fee = rent >= 2000 ? 150 : 100;`,
        },
      },
      { say: 'First, the ? and the : are a short if/else. If rent is over 2000, the fee is 150. Otherwise, 100.' },
      { say: 'Now the third copy says >= where the others say >. Was that a fix someone forgot to copy, or a typo? Nobody knows. That’s the danger.' },
      { say: 'At exactly 2000 a renter sees a 100 fee on the listing — and gets charged 150 on the invoice. That’s an angry phone call.' },
      { say: 'The principle is called DRY: Don’t Repeat Yourself. Every piece of knowledge — a rule, a rate, a formula — should live in one place.' },
      {
        say: 'One function. Every screen asks it.',
        board: {
          title: 'One rule, one place',
          code: `function applicationFee(rent) {
  return rent > 2000 ? 150 : 100;
}

// the listing, the email, the invoice:
const fee = applicationFee(rent);`,
        },
      },
      { say: 'Now there’s one rule. Change it once and every screen agrees. The listing and the invoice can never drift apart again.' },
      {
        check: {
          ask: 'Your app types the 3% service rate, 0.03, in four places. It goes up to 3.5%. What’s the real risk?',
          replies: [
            'None — search and replace will find them all',
            'You miss one copy, and two screens disagree on the price',
            'The code will run slower',
            'JavaScript won’t allow it',
          ],
          right: 1,
          why: 'Four copies means four edits, and it only takes one miss for the listing to say one price while the invoice charges another. In one named constant, the change is one line.',
        },
      },
      { say: 'Your everyday tool for DRY is the parameter. When two pieces of code are the same except for a value, that value becomes an input.' },
      {
        say: 'Two functions that differ by one word become one function with a parameter.',
        board: {
          title: 'Copies become a parameter',
          code: `function greetKim() {
  return 'Hi, Kim! Check-in: 3 PM';
}
function greetLee() {
  return 'Hi, Lee! Check-in: 3 PM';
}

// becomes one function:
function greet(guest) {
  return 'Hi, ' + guest + '! Check-in: 3 PM';
}`,
        },
      },
      { say: 'Now greet works for every guest you will ever have — and you never write greetSam. Let’s try it.' },
      {
        code: {
          title: 'One Reminder, Every Unit',
          kind: 'js',
          prompt: 'Three functions, one pattern. Replace them with one function, `reminder(unit, dueDay)`, so that `reminder(\'3C\', \'5th\')` gives `Unit 3C: rent is due on the 5th.`\n\nPrint the same three lines using it, and delete the three old functions.',
          starter: `function remind1A() {
  return 'Unit 1A: rent is due on the 1st.';
}
function remind2B() {
  return 'Unit 2B: rent is due on the 1st.';
}
function remind3C() {
  return 'Unit 3C: rent is due on the 5th.';
}

console.log(remind1A());
console.log(remind2B());
console.log(remind3C());
`,
          tests: [
            { name: 'the same three lines are printed', logs: ['Unit 1A: rent is due on the 1st.', 'Unit 2B: rent is due on the 1st.', 'Unit 3C: rent is due on the 5th.'] },
            { name: 'reminder works for a new unit', run: "reminder('4D', '15th')", expect: 'Unit 4D: rent is due on the 15th.' },
            { name: 'the three old functions are gone', uses: '^(?![\\s\\S]*\\bremind(?:1A|2B|3C)\\b)' },
          ],
          hints: [
            'Look at what differs between the three: the unit, and the due day. Those two become parameters.',
            'Build the sentence with `+`: `\'Unit \' + unit + \': rent is due on the \' + dueDay + \'.\'`',
            '`function reminder(unit, dueDay) { return \'Unit \' + unit + \': rent is due on the \' + dueDay + \'.\'; }` then `console.log(reminder(\'1A\', \'1st\'));` and so on.',
          ],
          solution: `function reminder(unit, dueDay) {
  return 'Unit ' + unit + ': rent is due on the ' + dueDay + '.';
}

console.log(reminder('1A', '1st'));
console.log(reminder('2B', '1st'));
console.log(reminder('3C', '5th'));
`,
          after: 'Three functions became one. When the wording changes, you change one sentence — for every unit at once.',
        },
      },
      {
        code: {
          title: 'One Rule, One Place',
          kind: 'js',
          prompt: 'The first month’s cost is worked out in three places — and one copy has a bug.\n\nThe landlord’s real rule: rent, plus an application fee of 150 when the rent is OVER 2000 (100 otherwise), plus a 3% service charge on the rent.\n\nReplace all three with one function, `firstMonthCost(rent)`. Name the 3% `SERVICE_RATE` and type `0.03` only once. Delete the old three.',
          starter: `function studioCost(rent) {
  const fee = rent > 2000 ? 150 : 100;
  return rent + fee + rent * 0.03;
}

function oneBedCost(rent) {
  const fee = rent > 2000 ? 150 : 100;
  return rent + fee + rent * 0.03;
}

function twoBedCost(rent) {
  const fee = rent >= 2000 ? 150 : 100;
  return rent + fee + rent * 0.03;
}
`,
          tests: [
            { name: 'a 1000 rent costs 1130', run: 'firstMonthCost(1000)', expect: 1130 },
            { name: 'exactly 2000 gets the 100 fee: 2160', run: 'firstMonthCost(2000)', expect: 2160 },
            { name: 'a 2500 rent costs 2725', run: 'firstMonthCost(2500)', expect: 2725 },
            { name: 'SERVICE_RATE is 0.03', run: 'SERVICE_RATE', expect: 0.03 },
            { name: '0.03 is typed only once', uses: '^(?![\\s\\S]*0\\.03[\\s\\S]*0\\.03)' },
            { name: 'the three old functions are gone', uses: '^(?![\\s\\S]*\\b(?:studioCost|oneBedCost|twoBedCost)\\b)' },
          ],
          hints: [
            'Which copy is right? The rule says OVER 2000, so `>` — the `>=` in twoBedCost is the bug.',
            'Start with `const SERVICE_RATE = 0.03;` at the top, then write `function firstMonthCost(rent) { … }` using it.',
            '`function firstMonthCost(rent) { const fee = rent > 2000 ? 150 : 100; return rent + fee + rent * SERVICE_RATE; }` — then delete the old three.',
          ],
          solution: `const SERVICE_RATE = 0.03;

function firstMonthCost(rent) {
  const fee = rent > 2000 ? 150 : 100;
  return rent + fee + rent * SERVICE_RATE;
}
`,
          after: 'One rule, one rate, one function. The two-bedroom bug is gone — and it can’t come back in just one place.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the twist. DRY can be overdone — and overdone DRY is worse than a few copies.' },
      {
        say: 'Here’s the rule most working programmers use.',
        board: {
          title: 'The rule of three',
          lines: [
            'Once: just write it',
            'Twice: notice it — a copy is OK for now',
            'Three times: now pull it into one place',
            'By then you can see what really repeats',
          ],
        },
      },
      { say: 'Why wait? With two examples you often guess wrong about which parts are truly the same. By the third, the real shape is clear.' },
      { say: 'Here’s the trap. Two pieces of code look alike today but mean different things — and will change for different reasons.' },
      {
        say: 'A late-rent fee and a hotel booking fee looked alike, so someone merged them. Watch what happened.',
        board: {
          title: 'The wrong abstraction',
          code: `function fee(kind, amount, isLate,
             hasPet, isWeekend, isVip) {
  if (kind === 'rent') {
    // ...
  } else if (kind === 'booking') {
    // ...
  }
  // a new flag every month
}`,
        },
      },
      { say: 'Every change needs a new flag. Fixing the rent fee breaks the booking fee. The “shared” function is now the hardest code in the app.' },
      { say: 'That’s called the wrong abstraction. As the programmer Sandi Metz put it: duplication is far cheaper than the wrong abstraction.' },
      { say: 'The honest fix: copy it back out into the separate functions it wanted to be. Then let each one change on its own.' },
      { say: 'So the real question isn’t “do these look alike?” It’s “is this the same knowledge — would they always change together?”' },
      {
        check: {
          ask: 'A late-rent fee and a cleaning fee are both $50 today. Should they share one constant?',
          replies: [
            'Yes — same number, so DRY says share it',
            'No — they mean different things and will change for different reasons',
            'Yes, and name it FIFTY',
            'Only if they’re in the same file',
          ],
          right: 1,
          why: 'DRY is about knowledge, not matching numbers. The late fee follows the lease; the cleaning fee follows the cleaner’s price. Shared, raising one would quietly raise the other. Give each its own name.',
        },
      },
      {
        note: {
          prompt: 'Write down the rule of three, and the one question to ask before merging two look-alike pieces of code.',
          example: 'Once write it, twice notice it, three times pull it together. Before merging, ask: is this the SAME rule — would they always change together?',
        },
      },
      {
        explain: {
          ask: 'Explain DRY to a classmate — and when NOT to follow it.',
          look: ['one place', 'change', 'rule of three', 'wrong abstraction', 'together'],
          model: 'DRY means each rule or formula lives in one place, so a change is made once and nothing drifts apart. But two things that only look alike shouldn’t be merged: if they would change for different reasons, a shared function becomes the wrong abstraction. Wait for three copies, and only merge the same knowledge.',
        },
      },
      { say: 'Next time we zoom out, from functions to whole files: modules, and the boundaries between them.' },
    ],
    recap: [
      'DRY: every rule, rate or formula lives in one place, so a change happens once.',
      'Copies that differ by a value become one function with a parameter.',
      'The rule of three: write it, notice it, then pull it together the third time.',
      'Duplication is cheaper than the wrong abstraction — merge only what changes together.',
    ],
    words: [
      { term: 'DRY', means: 'Don’t Repeat Yourself: each piece of knowledge in a program should live in one place.' },
      { term: 'duplication', means: 'The same code or rule written in more than one place.' },
      { term: 'parameter', means: 'An input a function takes, so one function can handle many cases.' },
      { term: 'rule of three', means: 'Wait until code repeats three times before pulling it into one shared place.' },
      { term: 'abstraction', means: 'One shared piece of code that stands for many similar cases — good when right, painful when wrong.' },
      { term: '? : (ternary)', means: 'A short if/else that gives a value: condition ? this : that.' },
    ],
    homework: {
      deed: 'Find one repeated rule in my code or spreadsheets and put it in one place',
      how: '1. Look through a project — or a spreadsheet you use for money or rentals.\n2. Find a number, rule or formula typed in more than one place (a tax rate, a fee, a markup).\n3. Ask the question: would these always change together? If yes, go on. If not, leave them and write down why.\n4. Put it in one place: a named constant or a function in code, or one named cell that the other cells point to in a spreadsheet.\n5. Change it once and check every place updated.',
    },
  },

  // ───────────────────────────────────────────── 4
  {
    id: 'se201-4',
    title: 'Modules and Boundaries',
    minutes: 15,
    goals: [
      'Group code that belongs together into a module (high cohesion)',
      'Keep modules from leaning on each other’s insides (low coupling)',
      'Give a module a small public interface and keep the rest private',
    ],
    steps: [
      {
        say: 'So far we’ve shaped single functions. A real app has hundreds of them. Where do they all go?',
        board: {
          title: 'Modules and Boundaries',
          lines: [
            'A module: one file (or folder) for one area of the app',
            'Cohesion: what belongs together lives together',
            'Coupling: how much modules lean on each other',
            'A small public interface; the rest kept private',
          ],
        },
      },
      { say: 'Into modules. A module is a file — or a folder of files — that handles one area of the app: bookings, prices, payments, emails.' },
      {
        say: 'Here’s how a booking app might be laid out. One file for each area.',
        board: {
          title: 'A booking app, in modules',
          code: `src/
  bookings.js  // dates, nights, overlaps
  pricing.js   // rates, fees, discounts
  payments.js  // charging cards, refunds
  emails.js    // confirmations, reminders
  app.js       // wires them together`,
        },
      },
      { say: 'When the refund policy changes, you know exactly which file to open. You don’t read the whole app to change one thing.' },
      { say: 'Engineers judge modules with two words. Cohesion: does everything in this module belong together? You want it high.' },
      { say: 'Coupling: how much does one module depend on the inside details of another? You want it low.' },
      { say: 'High cohesion, low coupling. Like a good team: each person owns an area, and they ask each other clearly — no rummaging in each other’s desks.' },
      {
        check: {
          ask: 'pricing.js contains a function that sends a welcome email. What’s the problem?',
          replies: [
            'Nothing — any code can go anywhere',
            'Low cohesion — sending email belongs in emails.js',
            'It makes pricing.js too short',
            'Functions can’t send emails',
          ],
          right: 1,
          why: 'pricing.js should be about prices. A stray email function means the next person looking for email code won’t find it — and changing prices now risks breaking emails.',
        },
      },
      {
        say: 'In a real project, each file is a module. export marks what other files may use. import brings it in.',
        board: {
          title: 'export and import',
          code: `// pricing.js
const SERVICE_RATE = 0.03;      // private
export function quote(nights, rate) {
  const base = nights * rate;
  return base + base * SERVICE_RATE;
}

// app.js
import { quote } from './pricing.js';
quote(3, 120);  // 370.8`,
        },
      },
      { say: 'quote is exported, so app.js can use it. SERVICE_RATE isn’t, so it stays private: no other file can see it or lean on it.' },
      { say: 'The exports are the module’s public interface — its front door. Keep it small. Every export is a promise other code will rely on.' },
      { say: 'Why small? Anything private, you can change freely. Anything public, other code depends on — change it and you may break them.' },
      { say: 'A restaurant’s menu is its interface. The kitchen can change suppliers and recipes all it likes, as long as the menu stays the same.' },
      { say: 'Your slate has no files, so we’ll make a module the other classic way: a function that hands back an object with only the public parts.' },
      {
        say: 'Here’s a shopping cart module built that way.',
        board: {
          title: 'A module from a function',
          code: `function makeCart() {
  const items = [];             // private
  function add(name, price) {
    items.push({ name, price });
  }
  function count() {
    return items.length;
  }
  return { add, count };        // public
}
const cart = makeCart();
cart.add('Mug', 12);`,
        },
      },
      { say: 'makeCart keeps items inside. The outside world gets only add and count. Nobody can reach in and change the list by mistake.' },
      { say: 'That works because a function made inside another can still see the outer one’s variables, even after it has finished. That’s called a closure.' },
      { say: 'Two shorthands on that board. { name, price } means { name: name, price: price }. And { add, count } is an object holding the two functions.' },
      {
        check: {
          ask: 'After const cart = makeCart(), what is cart.items?',
          replies: ['The list of items', 'undefined — items is private', 'An error that stops the program', 'An empty object'],
          right: 1,
          why: 'items lives inside makeCart and was never put in the returned object, so cart has no items key. Reading a missing key gives undefined. That privacy is the whole point.',
        },
      },
      {
        code: {
          title: 'A Booking Calendar Module',
          kind: 'js',
          prompt: 'Build `makeCalendar()` for a one-room rental. A booking from day `start` to day `end` covers the nights `start` up to `end - 1` — the guest leaves on the morning of `end`, so the next guest can arrive that day.\n\nTwo bookings overlap when one starts before the other ends AND ends after the other starts: `start < b.end && end > b.start`.\n\nThe public interface is exactly three functions: `book(guest, start, end)` — adds it and returns `true`, or returns `false` and adds nothing if it overlaps; `isFree(day)` — `true` if no booking covers that night; `count()` — how many bookings. The bookings list and `overlaps` must stay private.',
          starter: `function makeCalendar() {
  const bookings = [];

  function overlaps(start, end) {
    // true if any booking shares a night with start..end
    return false;
  }

  function book(guest, start, end) {
    // refuse (return false) if it overlaps
    bookings.push({ guest, start, end });
    return true;
  }

  function isFree(day) {
    // true if no booking covers the night of day
  }

  function count() {
    return bookings.length;
  }

  return { bookings, overlaps, book, isFree, count };
}
`,
          tests: [
            { name: 'a clash is refused, back-to-back is fine', run: "(() => { const c = makeCalendar(); return [c.book('Kim', 3, 6), c.book('Lee', 5, 8), c.book('Lee', 6, 8), c.count()]; })()", expect: [true, false, true, 2] },
            { name: 'isFree knows which nights are taken', run: "(() => { const c = makeCalendar(); c.book('Kim', 3, 6); return [c.isFree(2), c.isFree(3), c.isFree(5), c.isFree(6)]; })()", expect: [true, false, false, true] },
            { name: 'clashes on either side are refused', run: "(() => { const c = makeCalendar(); c.book('Ann', 10, 12); return [c.book('Bo', 8, 10), c.book('Cy', 11, 15), c.book('Di', 9, 13)]; })()", expect: [true, false, false] },
            { name: 'the public interface is book, count and isFree', run: 'Object.keys(makeCalendar()).sort()', expect: ['book', 'count', 'isFree'] },
            { name: 'two calendars don’t share bookings', run: "(() => { const a = makeCalendar(); const b = makeCalendar(); a.book('Kim', 1, 3); return [a.count(), b.count()]; })()", expect: [1, 0] },
          ],
          hints: [
            'Start with the last line: `return { book, isFree, count };` — that makes `bookings` and `overlaps` private.',
            '`overlaps`: loop the bookings, and `if (start < b.end && end > b.start) { return true; }` — after the loop, `return false;`. In `book`, first `if (overlaps(start, end)) { return false; }`.',
            '`isFree(day)`: loop the bookings, and `if (day >= b.start && day < b.end) { return false; }` — after the loop, `return true;`',
          ],
          solution: `function makeCalendar() {
  const bookings = [];

  function overlaps(start, end) {
    for (const b of bookings) {
      if (start < b.end && end > b.start) {
        return true;
      }
    }
    return false;
  }

  function book(guest, start, end) {
    if (overlaps(start, end)) {
      return false;
    }
    bookings.push({ guest, start, end });
    return true;
  }

  function isFree(day) {
    for (const b of bookings) {
      if (day >= b.start && day < b.end) {
        return false;
      }
    }
    return true;
  }

  function count() {
    return bookings.length;
  }

  return { book, isFree, count };
}
`,
          after: 'Now no code anywhere can double-book. The only way in is book, and book checks the rule every time.',
        },
      },
      { pause: PAUSE },
      { say: 'Notice what that boundary bought you. Before, any code could push straight into bookings and skip the overlap check.' },
      { say: 'Now the rule lives in one place and nothing can go around it. That’s a boundary doing its job.' },
      { say: 'And you can change the inside freely — store bookings by date, say — and no other code notices, because the front door stayed the same.' },
      {
        note: {
          prompt: 'Sketch the modules of an app you’d like to build — maybe for your own company. One line each: its name and its one area.',
          example: 'listings.js — the properties and their details. tenants.js — who rents what. rent.js — what’s owed and paid. reminders.js — texts and emails. app.js — ties them together.',
        },
      },
      {
        explain: {
          ask: 'Explain cohesion, coupling and a public interface, using a business or team you know.',
          look: ['belong together', 'depend', 'public', 'private', 'change'],
          model: 'Cohesion means everything in a module belongs to one area, like a sales team that only does sales. Coupling is how much modules depend on each other’s insides — low is better. A public interface is the small set of things a module offers others; the rest stays private, so it can change without breaking anyone.',
        },
      },
      { say: 'Next time is our last lesson: how to change code that already works — safely, one small step at a time. It’s called refactoring.' },
    ],
    recap: [
      'A module is a file or folder for one area of the app.',
      'High cohesion: what belongs together lives together. Low coupling: modules don’t lean on each other’s insides.',
      'export is the public interface; keep it small. Everything else stays private and free to change.',
      'On the slate, a function that returns only its public parts makes a module — thanks to closures.',
    ],
    words: [
      { term: 'module', means: 'A file or folder of code that handles one area of an app.' },
      { term: 'cohesion', means: 'How well the things in one module belong together. High is good.' },
      { term: 'coupling', means: 'How much one module depends on the inside details of another. Low is good.' },
      { term: 'public interface', means: 'What a module offers to other code — its exports. Everything else is private.' },
      { term: 'export / import', means: 'export marks what a file shares; import brings it into another file.' },
      { term: 'closure', means: 'A function that keeps access to the variables around where it was made, even later.' },
    ],
    homework: {
      deed: 'Split a small script into two modules with export and import',
      how: '1. Make a new folder and open it in VS Code.\n2. Make pricing.mjs with a private constant and one exported function, like today’s quote.\n3. Make app.mjs: import { quote } from \'./pricing.mjs\'; then print quote(3, 120).\n4. In the terminal, run: node app.mjs\n5. Now try to import SERVICE_RATE too, run it again, and read the error. That error is the boundary doing its job.\n(The .mjs ending tells Node these files use import and export.)',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
    },
  },

  // ───────────────────────────────────────────── 5
  {
    id: 'se201-5',
    title: 'Refactoring Safely',
    minutes: 15,
    goals: [
      'Say what refactoring is: a better shape, with the same behavior',
      'Refactor in small steps, checking the results after each one',
      'Replace a long if / else chain with a lookup table',
    ],
    steps: [
      {
        say: 'Last lesson. Everything so far — names, small functions, DRY, modules — you’ll mostly apply to code that already exists. Including your own.',
        board: {
          title: 'Refactoring Safely',
          lines: [
            'Refactoring: a better shape, the same behavior',
            'Small steps, and check after every one',
            'A safety net: record the answers, compare after',
            'Rename · extract · replace if/else with a table',
          ],
        },
      },
      { say: 'Changing the structure of code without changing what it does has a name: refactoring.' },
      { say: 'The key words: without changing what it does. If the behavior changes, it isn’t a refactor. It’s a new feature or a bug fix.' },
      { say: 'Do those separately. Refactor and change behavior in one go, and if something breaks, you can’t tell which change did it.' },
      {
        say: 'Here’s the loop professionals use. It looks slow. It’s the fastest way there is.',
        board: {
          title: 'The safe loop',
          lines: [
            '1. Check it works now: run it, note the answers',
            '2. Make ONE small change',
            '3. Run it again: the same answers?',
            '4. Yes: save it (commit in git), and repeat',
            'No: undo that one step. It was small, so it’s easy',
          ],
        },
      },
      { say: 'Small steps feel slow. But when something breaks, you know exactly which step did it, and you undo one line instead of an afternoon.' },
      { say: 'It’s kind to a busy brain, too. Every step is a finished little win. Get pulled away at any point and the code still works.' },
      {
        say: 'The safety net. Before you touch anything, write down what the code gives for a few inputs — including odd ones.',
        board: {
          title: 'A simple safety net',
          code: `// BEFORE refactoring: record the answers
console.log(lateFee(0), lateFee(5), lateFee(9));
// 0 0 45

// AFTER every small step, the same line
// must print the same answers:
// 0 0 45  ✓ same behavior — keep going`,
        },
      },
      { say: 'In SE 202 you’ll turn that into real automated tests. Today, printed answers compared by eye are enough.' },
      {
        check: {
          ask: 'You rename a function AND fix a bug in its math in one commit. Now something else breaks. What do you know?',
          replies: ['The rename broke it', 'The bug fix broke it', 'You can’t tell which change did it', 'The computer is wrong'],
          right: 2,
          why: 'Two changes at once means two suspects. Rename in one step, check, save. Fix the bug in the next step, check, save. Then a break points straight at its cause.',
        },
      },
      { say: 'Three refactorings you’ll use every week. You know two already: rename, and extract function. Here’s the third.' },
      {
        say: 'A ladder of if / else. It works. But read it.',
        board: {
          title: 'A long if / else ladder',
          code: `function cleaningFee(type) {
  if (type === 'studio') {
    return 60;
  } else if (type === 'oneBed') {
    return 80;
  } else if (type === 'twoBed') {
    return 110;
  } else {
    return 0;
  }
}`,
        },
      },
      { say: 'Every new unit type means another else if. And the real information — what each type costs — is buried inside the logic.' },
      {
        say: 'The same behavior, as a lookup table.',
        board: {
          title: 'A lookup table',
          code: `const CLEANING_FEES = {
  studio: 60,
  oneBed: 80,
  twoBed: 110,
};

function cleaningFee(type) {
  return CLEANING_FEES[type] ?? 0;
}`,
        },
      },
      { say: 'The prices are now data, in a table you can read at a glance. Adding a type is one line. The function is one line too.' },
      { say: 'CLEANING_FEES[type] looks up the key held in type. A type that isn’t in the table gives undefined.' },
      { say: '?? means “if the left side is missing, use the right side instead”. So an unknown type gives 0 — exactly what the old else did.' },
      { say: 'That matters. Same behavior includes the odd cases. The old code gave 0 for a type it didn’t know, so the new code must too.' },
      {
        check: {
          ask: 'Why is the lookup-table version easier to change?',
          replies: [
            'It runs much faster',
            'The prices are data in one place, so a new type is one line',
            'It has fewer letters',
            'JavaScript requires tables',
          ],
          right: 1,
          why: 'The table separates the data (which type costs what) from the logic (look it up, or 0). A new unit type, or a new price, is a one-line change that can’t break the other branches.',
        },
      },
      {
        code: {
          title: 'Table, Not Ladder',
          kind: 'js',
          prompt: 'Refactor `statusLabel` from an if / else ladder into a lookup table called `STATUS_LABELS` (an object with the four statuses as keys), plus a one-line function.\n\nThe safety net at the bottom must print exactly the same five lines — including `Unknown status` for a status that isn’t in the table.',
          starter: `function statusLabel(status) {
  if (status === 'pending') {
    return 'Waiting for the host';
  } else if (status === 'confirmed') {
    return "You're booked!";
  } else if (status === 'cancelled') {
    return 'Cancelled, refund on its way';
  } else if (status === 'completed') {
    return 'Hope you enjoyed your stay';
  } else {
    return 'Unknown status';
  }
}

// the safety net: these five lines must not change
const ALL = ['pending', 'confirmed', 'cancelled', 'completed', 'lost'];
for (const s of ALL) {
  console.log(statusLabel(s));
}
`,
          tests: [
            { name: 'the safety net prints the same five lines', logs: ['Waiting for the host', "You're booked!", 'Cancelled, refund on its way', 'Hope you enjoyed your stay', 'Unknown status'] },
            { name: 'STATUS_LABELS has the four statuses', run: 'Object.keys(STATUS_LABELS)', expect: ['pending', 'confirmed', 'cancelled', 'completed'] },
            { name: 'a missing status is still Unknown status', run: 'statusLabel(undefined)', expect: 'Unknown status' },
            { name: 'no else if ladder left', uses: '^(?![\\s\\S]*\\belse\\s+if\\b)' },
          ],
          hints: [
            'Make the table first: `const STATUS_LABELS = { pending: \'Waiting for the host\', … };` — one line for each of the four.',
            'Then the function looks the status up: `return STATUS_LABELS[status] ?? \'Unknown status\';`',
            'Delete the whole if / else, run, and compare the five lines with what it printed before. Same? Done.',
          ],
          solution: `const STATUS_LABELS = {
  pending: 'Waiting for the host',
  confirmed: "You're booked!",
  cancelled: 'Cancelled, refund on its way',
  completed: 'Hope you enjoyed your stay',
};

function statusLabel(status) {
  return STATUS_LABELS[status] ?? 'Unknown status';
}

// the safety net: these five lines must not change
const ALL = ['pending', 'confirmed', 'cancelled', 'completed', 'lost'];
for (const s of ALL) {
  console.log(statusLabel(s));
}
`,
          after: 'Same five lines, half the code. And a new status is one line in the table.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the whole method on one function. It works, and it’s a mess. You’ll clean it up in four small steps, running after each.' },
      {
        code: {
          title: 'Refactor in Small Steps',
          kind: 'js',
          prompt: 'This works, and nobody can read it. Refactor it in four small steps, running after EACH one:\n\n1. Rename `calc` to `orderTotal` — and its three uses at the bottom.\n2. Name the numbers: `WELCOME_DISCOUNT` (0.1), `FREE_SHIPPING_MIN` (35) and `SHIPPING` (5.99).\n3. Extract the loop into `subtotal(items)`.\n4. Give `t` a name that says what it holds.\n\nThe safety net must print the same three answers the whole way through.',
          starter: `function calc(order) {
  let t = 0;
  for (const x of order.items) {
    t = t + x.price * x.qty;
  }
  if (order.code === 'WELCOME10') {
    t = t - t * 0.1;
  }
  if (t < 35) {
    t = t + 5.99;
  }
  return Math.round(t * 100) / 100;
}

// the safety net: 25.99, 36, 38.39
console.log(calc({ items: [{ price: 10, qty: 2 }], code: '' }));
console.log(calc({ items: [{ price: 20, qty: 2 }], code: 'WELCOME10' }));
console.log(calc({ items: [{ price: 12, qty: 3 }], code: 'WELCOME10' }));
`,
          tests: [
            { name: 'the safety net prints the same three answers', logs: ['25.99', '36', '38.39'] },
            { name: 'calc is renamed orderTotal', uses: '^(?![\\s\\S]*\\bcalc\\b)(?=[\\s\\S]*\\borderTotal\\b)' },
            { name: 'an empty order pays shipping only', run: "orderTotal({ items: [], code: '' })", expect: 5.99 },
            { name: 'the three numbers are named', run: '[WELCOME_DISCOUNT, FREE_SHIPPING_MIN, SHIPPING]', expect: [0.1, 35, 5.99] },
            { name: 'subtotal adds up the items', run: 'subtotal([{ price: 3, qty: 4 }, { price: 1, qty: 1 }])', expect: 13 },
            { name: 't has a real name now', uses: '^(?![\\s\\S]*\\blet\\s+t\\b)' },
          ],
          hints: [
            'One step at a time. Rename first — `orderTotal` in the function and in all three `console.log` lines — and run. Same three answers?',
            'Next, three constants at the top, like `const SHIPPING = 5.99;`, used in place of the numbers. Then `function subtotal(items) { let sum = 0; for (const item of items) { sum += item.price * item.qty; } return sum; }`.',
            'Finally: `let total = subtotal(order.items);` then `if (order.code === \'WELCOME10\') { total = total - total * WELCOME_DISCOUNT; }` and `if (total < FREE_SHIPPING_MIN) { total = total + SHIPPING; }`',
          ],
          solution: `const WELCOME_DISCOUNT = 0.1;
const FREE_SHIPPING_MIN = 35;
const SHIPPING = 5.99;

function subtotal(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.price * item.qty;
  }
  return sum;
}

function orderTotal(order) {
  let total = subtotal(order.items);
  if (order.code === 'WELCOME10') {
    total = total - total * WELCOME_DISCOUNT;
  }
  if (total < FREE_SHIPPING_MIN) {
    total = total + SHIPPING;
  }
  return Math.round(total * 100) / 100;
}

// the safety net: 25.99, 36, 38.39
console.log(orderTotal({ items: [{ price: 10, qty: 2 }], code: '' }));
console.log(orderTotal({ items: [{ price: 20, qty: 2 }], code: 'WELCOME10' }));
console.log(orderTotal({ items: [{ price: 12, qty: 3 }], code: 'WELCOME10' }));
`,
          after: 'Four refactorings, and the same three answers at every step. That’s the whole method — on a real codebase you just do it more often.',
        },
      },
      { say: 'Your editor helps. In VS Code, F2 renames safely, and selecting code then pressing Ctrl+. — Cmd+. on a Mac — offers “Extract to function”.' },
      { say: 'And one honest warning: refactoring without a safety net is just editing and hoping. In SE 202 you’ll build real nets — automated tests.' },
      {
        note: {
          prompt: 'Write the safe refactoring loop in your own words, and the three refactorings you learned this week.',
          example: 'Check it works and note the answers. One small change. Run: same answers? Save and repeat; if not, undo one step. Refactorings: rename, extract function, if/else ladder → lookup table.',
        },
      },
      {
        explain: {
          ask: 'A manager asks why you spent a day refactoring when no new feature shipped. Explain what refactoring is and why it pays.',
          look: ['same behavior', 'easier to change', 'faster', 'bugs', 'small steps'],
          model: 'Refactoring changes the code’s structure without changing what it does. Clearer code is faster and safer to change, so the next features ship sooner and with fewer bugs. Done in small, checked steps, it never leaves the product broken.',
        },
      },
      { say: 'Look at where you started: code that works. You leave able to make code that’s easy to change — and that’s what makes software last.' },
      { say: 'Next in the major is SE 202, testing: how to know your code works, and keep knowing it. It’s the safety net for everything you learned here.' },
      { say: 'Build small things. Keep them clean. Thank you for designing with me.' },
    ],
    recap: [
      'Refactoring changes the shape of code, never what it does.',
      'Never refactor and change behavior in the same step.',
      'Small steps, checked each time: record the answers before, compare after every change.',
      'Rename, extract function, and turn an if / else ladder into a lookup table.',
    ],
    words: [
      { term: 'refactoring', means: 'Changing the structure of code without changing what it does.' },
      { term: 'behavior', means: 'What code does from the outside: the answers it gives and the effects it has.' },
      { term: 'safety net', means: 'Recorded answers or tests that tell you at once if a change broke something.' },
      { term: 'lookup table', means: 'An object that maps keys to values, used in place of a long if / else ladder.' },
      { term: '?? (nullish coalescing)', means: 'Gives the right side when the left is undefined or null: value ?? fallback.' },
    ],
    homework: {
      deed: 'Refactor one old function of mine in small steps, checking after each',
      how: '1. Pick one function you wrote for an earlier class — the messier, the better.\n2. Before touching it, write three console.log lines that call it with different inputs. Note the answers.\n3. Rename one thing (F2 in VS Code). Run. Same answers?\n4. Name one magic number. Run. Same answers?\n5. Extract one helper function. Run. Same answers?\n6. If you use git, commit after each step that passes: git commit -am "Rename x".',
      link: 'https://refactoring.guru/refactoring',
    },
  },

  // ───────────────────────────────────────────── 6
  {
    id: 'se201-6',
    title: 'Flatten the Arrow',
    minutes: 12,
    goals: [
      'Spot deeply nested code and say why it is hard to read',
      'Flatten nested if statements into guard clauses without changing behavior',
      'Trace a function by hand to predict what it returns',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the moves. Now you use them on messier code — the kind real jobs hand you.',
        board: {
          title: 'Flatten the Arrow',
          lines: [
            'SE 201 · Practice',
            'Code smells: hints that code will hurt to change',
            'Guard clauses: leave early on the unusual cases',
            'Tracing: read code the way the computer does',
          ],
        },
      },
      { say: 'Today’s target is a code smell. A smell is not a bug. The code works. It’s a hint that something will be painful to change later.' },
      {
        say: 'Here’s a refund rule from an online shop. It works. Count how far it marches to the right.',
        board: {
          title: 'Arrow code',
          code: `function refundAmount(order, days) {
  let refund = 0;
  if (order) {
    if (!order.isFinalSale) {
      if (days <= 30) {
        refund = order.total;
      }
    }
  }
  return refund;
}`,
        },
      },
      { say: 'Three levels deep. The code points like an arrow. To know when money comes back, you hold three conditions in your head at once.' },
      { say: 'The fix is a guard clause: check the unusual case first, and leave right away. What’s left is the normal path.' },
      {
        say: 'Same behavior, flat. Read it top to bottom.',
        board: {
          title: 'Guard clauses',
          code: `function refundAmount(order, days) {
  if (!order) return 0;
  if (order.isFinalSale) return 0;
  if (days > 30) return 0;
  return order.total;
}`,
        },
      },
      { say: 'Each line is one rule. Fail it and we leave with 0. Pass it and we read on. The normal case sits on the left edge, and there’s no variable to track.' },
      {
        check: {
          ask: 'You flatten a nested function into guard clauses. What must NOT change?',
          replies: ['The number of lines', 'What it returns for every input', 'The names of the variables', 'The indentation'],
          right: 1,
          why: 'Refactoring keeps behavior. The shape changes; the answers don’t. Lines, names and indentation are all free to change.',
        },
      },
      {
        say: 'A second move for tangled conditions. When an if has && or || in it, give the whole condition a name.',
        board: {
          title: 'Name a long condition',
          code: `// hard to read
if (total >= 50 && !isGift && days <= 30) {

// easy to read
const isEligible =
  total >= 50 && !isGift && days <= 30;
if (isEligible) {`,
        },
      },
      { say: 'The name is a comment that can’t drift out of date. And avoid double negatives: if (!isNotReady) makes a reader stop and untangle it.' },
      { say: 'Now a skill that matters as much as writing: reading code like the computer does. Before running anything, trace it by hand.' },
      {
        solve: {
          title: 'Trace by hand',
          prompt: '`function ship(weight, express) { if (weight <= 0) return 0; if (express) return 20; if (weight > 10) return 12; return 5; }`\n\nAdd up the three results: `ship(12, false)`, `ship(4, true)` and `ship(0, true)`.',
          answer: 32,
          hints: [
            'Take one call at a time and go down the guards in order. The first guard that fires gives the answer.',
            '`ship(0, true)`: the weight guard fires first, so it is 0 — even though express is true.',
            '`ship(12, false)` is 12, `ship(4, true)` is 20, `ship(0, true)` is 0.',
          ],
          solution: 'ship(12, false): weight is above 0, not express, above 10 → 12. ship(4, true): above 0, express → 20. ship(0, true): weight 0 or less → 0. Total: 12 + 20 + 0 = 32.',
          after: 'Tracing is how you find out your picture of the code is wrong. Do it before you run it, and you learn faster.',
        },
      },
      {
        check: {
          ask: 'In a guard-clause function, the third guard is if (days > 30) return 0;. What do you know on the line after it?',
          replies: ['days is 30 or less, and the first two guards passed', 'days is more than 30', 'days is undefined', 'Nothing can be known yet'],
          right: 0,
          why: 'Every guard that didn’t fire told you something. By the time you pass the third one, all three rules have been cleared. That’s why the normal path is easy to read.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the real thing. This library lending function is four levels deep. Flatten it with guard clauses, in the same order, and keep every answer.' },
      {
        code: {
          title: 'Flatten the Lending Rules',
          kind: 'js',
          prompt: '`loanDays` says how many days a member may keep a book. It works, but it is four levels deep.\n\nFlatten it with guard clauses, in this order: a member who is not `active` gets `0`; a member who `hasFines` gets `0`; a book that is not `available` gets `0`; a new book (`isNew`) is `7` days; anything else is `21`.\n\nRemove the `days` variable. The answers must not change.',
          starter: `// How many days may this member keep this book?
function loanDays(member, book) {
  let days = 0;
  if (member.active) {
    if (!member.hasFines) {
      if (book.available) {
        if (book.isNew) {
          days = 7;
        } else {
          days = 21;
        }
      }
    }
  }
  return days;
}

// the safety net: 7, 21, 0, 0
const ana = { active: true, hasFines: false };
console.log(loanDays(ana, { available: true, isNew: true }));
console.log(loanDays(ana, { available: true, isNew: false }));
console.log(loanDays(ana, { available: false, isNew: true }));
console.log(loanDays({ active: false, hasFines: false }, { available: true, isNew: false }));
`,
          tests: [
            { name: 'the safety net prints 7, 21, 0, 0', logs: ['7', '21', '0', '0'] },
            { name: 'a member with fines gets 0', run: 'loanDays({ active: true, hasFines: true }, { available: true, isNew: true })', expect: 0 },
            { name: 'an inactive member with fines gets 0', run: 'loanDays({ active: false, hasFines: true }, { available: true, isNew: true })', expect: 0 },
            { name: 'an unavailable old book gets 0', run: 'loanDays({ active: true, hasFines: false }, { available: false, isNew: false })', expect: 0 },
            { name: 'the days variable is gone', uses: '^(?![\\s\\S]*\\blet\\s+days\\b)' },
            { name: 'nothing is indented six spaces or more', uses: '^(?![\\s\\S]*\\n {6,}\\S)' },
            { name: 'it leaves early with return, at least three times', uses: '^(?=(?:[\\s\\S]*?\\breturn\\b){3})' },
          ],
          hints: [
            'Start the function with the rule that gives 0 first: `if (!member.active) { return 0; }`.',
            'Add one guard for fines (`member.hasFines`) and one for the book (`!book.available`). Then `if (book.isNew) { return 7; }` and finally `return 21;`.',
            '`function loanDays(member, book) { if (!member.active) return 0; if (member.hasFines) return 0; if (!book.available) return 0; if (book.isNew) return 7; return 21; }`',
          ],
          solution: `// How many days may this member keep this book?
function loanDays(member, book) {
  if (!member.active) return 0;
  if (member.hasFines) return 0;
  if (!book.available) return 0;
  if (book.isNew) return 7;
  return 21;
}

// the safety net: 7, 21, 0, 0
const ana = { active: true, hasFines: false };
console.log(loanDays(ana, { available: true, isNew: true }));
console.log(loanDays(ana, { available: true, isNew: false }));
console.log(loanDays(ana, { available: false, isNew: true }));
console.log(loanDays({ active: false, hasFines: false }, { available: true, isNew: false }));
`,
          after: 'Nine lines became five, and each is one rule. A librarian could read that back to you.',
        },
      },
      { say: 'The classic mistake: moving guards around. If two rules leave with different answers, the order decides which wins. Keep the original order.' },
      { say: 'And run your safety net after each guard you add, not after all of them. You know the loop from lesson five.' },
      {
        note: {
          prompt: 'In your own words: how do you turn a nested if into guard clauses, and how do you check that you didn’t change what it does?',
          example: 'Take the outermost condition, flip it, return the “nothing happens” answer right away. Repeat for each level. Keep the order. Run the same inputs before and after.',
        },
      },
      { say: 'Next time: functions with too many arguments, and calls nobody can read.' },
    ],
    recap: [
      'Deep nesting makes you hold many conditions in your head at once.',
      'Guard clauses check the unusual cases first and leave early, so the normal path stays on the left.',
      'Name a long condition: if (isEligible) explains itself.',
      'Trace code by hand before you run it, and keep the guards in their original order.',
    ],
    words: [
      { term: 'code smell', means: 'A sign in code that it will be painful to change. Not a bug — the code works.' },
      { term: 'nesting', means: 'Putting if statements or loops inside each other, one level deeper each time.' },
      { term: 'guard clause', means: 'An early check at the top of a function that leaves right away for an unusual case.' },
      { term: 'early return', means: 'Returning in the middle of a function instead of waiting until its last line.' },
      { term: 'trace', means: 'Following code by hand, line by line, writing down what each variable holds.' },
    ],
    homework: {
      deed: 'Flatten one deeply nested function in my own code with guard clauses',
      how: '1. Find a function of yours (any class) with an if inside an if inside an if. No such code? Look at any code you have saved or write a small nested one first.\n2. Write three console.log lines that call it with different inputs, and note the answers.\n3. Turn the outermost if into a guard: flip the condition and return the “nothing” answer at the top.\n4. Run it. Same answers? Do the next level the same way.\n5. Name one long && condition with a const like isEligible.\n6. Keep the before and after side by side, and write one sentence on which version you’d rather read.',
      link: 'https://refactoring.guru/replace-nested-conditional-with-guard-clauses',
    },
  },

  // ───────────────────────────────────────────── 7
  {
    id: 'se201-7',
    title: 'Fewer Arguments, Clearer Calls',
    minutes: 12,
    goals: [
      'Turn a long list of arguments into one options object with defaults',
      'Tell a flag that changes what a function IS from one that tweaks a detail',
      'Make a function return one steady shape, so callers need fewer checks',
    ],
    steps: [
      {
        say: 'Last time we flattened code you read from top to bottom. Today we look at how code is called — and how it answers.',
        board: {
          title: 'Fewer Arguments, Clearer Calls',
          lines: [
            'Long argument lists hide mistakes',
            'One options object, with defaults',
            'Flag arguments: split the function in two',
            'Return one steady shape',
          ],
        },
      },
      { say: 'Open any codebase and you’ll find calls like this one. Without looking at the function, tell me what each value means.' },
      {
        say: 'Seven values, no labels.',
        board: {
          title: 'A call nobody can read',
          code: `createInvoice('Dana', 10, 50, 0.08,
              0.1, true, false);`,
        },
      },
      { say: 'You can’t, and neither can the next teammate. Swap two numbers and the code still runs. It just charges the wrong amount, and nothing warns you.' },
      { say: 'The first fix: one options object. The caller names every value, so the order stops mattering and the call reads like a form.' },
      {
        say: 'Here’s the function’s new first line, and the call.',
        board: {
          title: 'An options object',
          code: `function createInvoice({
  client, hours, rate,
  taxRate = 0,
  rush = false,
}) {
  // ...
}

createInvoice({ client: 'Dana', hours: 10,
                rate: 50, rush: true });`,
        },
      },
      { say: 'Two pieces of syntax. The braces pick values out of the object by name. And taxRate = 0 is a default, used when the caller leaves it out.' },
      { say: 'Required values go in plainly. Optional ones get defaults. Now the call says what it means, and an old caller who never passes taxRate still works.' },
      {
        say: 'Second smell: the flag argument. A bare true or false that changes what a function does.',
        board: {
          title: 'Flag arguments',
          code: `render(page, true);   // true… what?

// two jobs hiding in one function:
renderPreview(page);
renderFinal(page);`,
        },
      },
      { say: 'If the flag switches between two different jobs, split it into two functions with verb names. Each does one thing, and the call explains itself.' },
      { say: 'A named option that tweaks a detail, like rush: true, is fine. The test: does the flag change what the function is, or just part of how?' },
      {
        check: {
          ask: 'Which call is easiest to understand without opening the function?',
          replies: ['save(user, true, false)', 'save({ user, notify: true, overwrite: false })', 'save(user, 1, 0)', 'save(true, user, false)'],
          right: 1,
          why: 'Names travel with the values. The other three make you open the function to learn what true, false, 1 and 0 stand for — and swapping them would still run.',
        },
      },
      { say: 'Third thing: what comes back. A function that sometimes returns a number and sometimes false makes every caller write extra checks.' },
      {
        say: 'Pick one shape for the answer, and keep to it.',
        board: {
          title: 'One steady shape',
          code: `// mixed: callers must check three things
find(id)    // { name } or false or undefined

// steady: one thing to check
find(id)    // { name } or null

// finding many? an empty list, not null
findAll(q)  // [] when nothing matches`,
        },
      },
      {
        solve: {
          title: 'The silent swap',
          prompt: '`total(nights, rate, cleaningFee, discount)` returns `nights * rate * (1 - discount) + cleaningFee`. Someone calls `total(3, 75, 120, 0.1)`, meaning 3 nights at $120, a $75 fee and 10% off. What does the call return?',
          answer: 322.5,
          hints: [
            'Read the call in the order of the parameters: nights is 3, rate is 75, cleaningFee is 120, discount is 0.1.',
            '3 × 75 × (1 − 0.1) = 202.5. Then add the cleaning fee that was passed in.',
            '202.5 + 120 = 322.5. The right answer for what the guest meant is 3 × 120 × 0.9 + 75 = 399.',
          ],
          solution: 'The values land in the wrong parameters: rate = 75, cleaningFee = 120. So 3 × 75 × 0.9 = 202.5, plus 120 = 322.5. The intended total was 3 × 120 × 0.9 + 75 = 399. The wrong answer looks perfectly reasonable.',
          after: 'No error, no warning, a believable number. That’s the danger of positional arguments.',
        },
      },
      {
        check: {
          ask: 'A function finds all the orders that match a search. Nothing matches. What is the best thing to return?',
          replies: ['null', 'false', 'An empty list, []', 'undefined'],
          right: 2,
          why: 'An empty list can be looped over like any other. A caller needs no special case. null, false and undefined all force a check before the loop.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. This invoice function takes five positional values. Rewrite it with an options object and defaults, and keep the answers.' },
      {
        code: {
          title: 'One Object, Clear Calls',
          kind: 'js',
          prompt: '`invoiceTotal` takes five values in a fixed order. Change it to take ONE object with `hours`, `rate`, `taxRate`, `discount` and `rush`.\n\n`taxRate` and `discount` default to `0`, and `rush` defaults to `false`. Then change the two calls at the bottom to pass named values. They must still print `486` and `300`.',
          starter: `function invoiceTotal(hours, rate, taxRate, discount, rush) {
  let total = hours * rate;
  total = total - total * discount;
  if (rush) {
    total = total * 1.25;
  }
  return Math.round(total * (1 + taxRate) * 100) / 100;
}

console.log(invoiceTotal(10, 50, 0.08, 0.1, false));
console.log(invoiceTotal(4, 60, 0, 0, true));
`,
          tests: [
            { name: 'the two calls still print 486 and 300', logs: ['486', '300'] },
            { name: 'defaults: only hours and rate', run: 'invoiceTotal({ hours: 2, rate: 100 })', expect: 200 },
            { name: 'rush adds a quarter', run: 'invoiceTotal({ hours: 3, rate: 40, rush: true })', expect: 150 },
            { name: 'tax applies on its own', run: 'invoiceTotal({ hours: 3, rate: 40, taxRate: 0.1 })', expect: 132 },
            { name: 'order no longer matters', run: 'invoiceTotal({ rate: 40, discount: 0.5, hours: 3 })', expect: 60 },
            { name: 'it takes one object in the parameter list', uses: 'function\\s+invoiceTotal\\s*\\(\\s*\\{' },
            { name: 'the calls pass named values', uses: 'console\\.log\\(\\s*invoiceTotal\\(\\s*\\{[^}]*\\bhours\\s*:' },
          ],
          hints: [
            'Change the first line to `function invoiceTotal({ hours, rate, taxRate = 0, discount = 0, rush = false })`. The body stays exactly the same.',
            'Now fix each call: `invoiceTotal({ hours: 10, rate: 50, taxRate: 0.08, discount: 0.1 })`. A value you leave out takes its default.',
            'The second call is `invoiceTotal({ hours: 4, rate: 60, rush: true })`.',
          ],
          solution: `function invoiceTotal({ hours, rate, taxRate = 0, discount = 0, rush = false }) {
  let total = hours * rate;
  total = total - total * discount;
  if (rush) {
    total = total * 1.25;
  }
  return Math.round(total * (1 + taxRate) * 100) / 100;
}

console.log(invoiceTotal({ hours: 10, rate: 50, taxRate: 0.08, discount: 0.1 }));
console.log(invoiceTotal({ hours: 4, rate: 60, rush: true }));
`,
          after: 'The body didn’t change at all — only the front door. And the calls now read like a form.',
        },
      },
      { say: 'Changing a function’s shape means changing every caller, or you break working code. In VS Code, Shift+F12 finds all references.' },
      {
        note: {
          prompt: 'Find a call in code you know with three or more bare values, or a true or false whose meaning you can’t read. Write how you’d rewrite it.',
          example: 'sendEmail(user, true, false) → sendEmail({ user, withReceipt: true, urgent: false }). The names tell you what the two booleans mean.',
        },
      },
      { say: 'Next time: why a function should calculate first and print last — and how to stop changing things you were only lent.' },
    ],
    recap: [
      'A long list of bare values hides mistakes; swapped values still run.',
      'Pass one options object with names and defaults, so the call reads like a form.',
      'A flag that switches between two jobs means two functions; a named option that tweaks a detail is fine.',
      'Return one steady shape: an object or null, and an empty list for many.',
    ],
    words: [
      { term: 'positional argument', means: 'A value whose meaning depends only on its place in the call.' },
      { term: 'options object', means: 'One object passed in with named values, instead of a long list of arguments.' },
      { term: 'default value', means: 'What a parameter is given when the caller leaves it out: taxRate = 0.' },
      { term: 'destructuring', means: 'Pulling named values out of an object in one step: { hours, rate }.' },
      { term: 'flag argument', means: 'A bare true or false passed in to switch what a function does.' },
    ],
    homework: {
      deed: 'Rewrite one long-argument function of mine to take an options object',
      how: '1. Find a function in your own code with three or more parameters (or write one that mixes numbers and a true/false).\n2. Write two console.log lines that call it, and note the answers.\n3. Change it to take one object with destructuring and defaults for the optional values.\n4. Search for every place that calls it (VS Code: click the name, press Shift+F12) and update each call.\n5. Run again: the same answers?\n6. Save the old and new call side by side in your notes.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment',
    },
  },

  // ───────────────────────────────────────────── 8
  {
    id: 'se201-8',
    title: 'Calculate First, Print Last',
    minutes: 13,
    goals: [
      'Split a function into a pure core that calculates and a thin edge that prints',
      'Avoid changing data that a caller only lent you',
      'Pass the date in, instead of reading the clock inside a function',
    ],
    steps: [
      {
        say: 'Today’s lesson is a habit. Most functions you meet mix two kinds of work: figuring something out, and doing something to the world.',
        board: {
          title: 'Calculate First, Print Last',
          lines: [
            'Figuring out vs doing: keep them apart',
            'A pure core, a thin edge',
            'Never change what you were only lent',
            'Hidden inputs: the clock',
          ],
        },
      },
      { say: 'Doing something to the world means printing, saving, sending an email. Here’s a report function that does both kinds, tangled together.' },
      {
        say: 'Read it once, then tell me what’s wrong.',
        board: {
          title: 'Mixed up',
          code: `function printReport(sales) {
  sales.sort((a, b) => b.amount - a.amount);
  let total = 0;
  for (const s of sales) total += s.amount;
  console.log('Top sale: ' + sales[0].name);
  console.log('Total: ' + total);
}`,
        },
      },
      { say: 'Three problems. You can’t get the total without printing it. An empty list crashes it. And look at the first line.' },
      { say: 'sort doesn’t hand back a sorted copy. It rearranges the array you passed in. The caller’s list is quietly different afterwards. That’s a side effect.' },
      { say: 'You know the words from unit one. A pure function calculates and returns. A side effect changes something outside it. Today it becomes a habit.' },
      { say: 'The shape that holds up is: calculate first, print last. A pure core does the thinking and returns plain data. A thin edge prints, saves or sends it.' },
      {
        say: 'Here’s the same report, split in two.',
        board: {
          title: 'Core and edge',
          code: `function summarize(sales) {   // core: pure
  // ... work out the top sale and total
  return { topName, total };
}

function printReport(sales) { // edge: effects
  const s = summarize(sales);
  console.log('Top sale: ' + s.topName);
  console.log('Total: ' + s.total);
}`,
        },
      },
      { say: 'The core is easy to check: give it a list, look at what comes back. No screen to read. And the same core can feed an email, a web page or a file.' },
      { say: 'The edge is so small there’s hardly anything to get wrong. Most bugs live in the thinking, so that’s the part you want easy to check.' },
      {
        check: {
          ask: 'Which of these is a side effect?',
          replies: ['Adding two numbers and returning the sum', 'Reading a value from a parameter', 'Sorting the array that was passed in', 'Returning a new object'],
          right: 2,
          why: 'Sorting in place changes the caller’s array, which lives outside the function. Everything else only reads values or builds new ones.',
        },
      },
      {
        say: 'To sort without changing what you were lent, sort a copy.',
        board: {
          title: 'Work on a copy',
          code: `// changes the caller's list
sales.sort(byAmount);

// works on a copy
const sorted = [...sales].sort(byAmount);`,
        },
      },
      { say: 'The three dots spread the list into a new array. Sort the copy and the original stays exactly as the caller left it.' },
      { say: 'One more hidden input: the clock. A function that calls new Date() inside gives a different answer every day, which makes it hard to check.' },
      {
        say: 'Pass the date in.',
        board: {
          title: 'Pass the date in',
          code: `// answer changes with the day it runs
function isOverdue(invoice) {
  return invoice.due < new Date();
}

// the caller says what today is
function isOverdue(invoice, today) {
  return invoice.due < today;
}`,
        },
      },
      { say: 'In real use the caller passes new Date(). When you check your work, you pass a fixed date and you always know the answer.' },
      {
        solve: {
          title: 'What did the sort do?',
          prompt: '`sales` holds three sales with amounts 30, 50 and 20, in that order. `report(sales)` begins with `sales.sort((a, b) => b.amount - a.amount)`, which puts the biggest first IN the same array. After the call, what is `sales[0].amount + sales[2].amount`?',
          answer: 70,
          hints: [
            'Sorted biggest first, the amounts become 50, 30, 20.',
            'The array the caller holds is now that sorted array, because sort changes it in place.',
            'Index 0 is 50 and index 2 is 20: 50 + 20 = 70. Before the call it would have been 30 + 20 = 50.',
          ],
          solution: 'sort rearranges the original array into 50, 30, 20. Then sales[0] is 50 and sales[2] is 20, so the sum is 70. Before the call the sum would have been 30 + 20 = 50. The caller never asked for that change.',
          after: 'Silent, and far from where it started. That’s why a function shouldn’t change what it was lent.',
        },
      },
      {
        check: {
          ask: 'Why pass today into isOverdue instead of calling new Date() inside it?',
          replies: ['It runs faster', 'The same inputs always give the same answer, so it is easy to check', 'JavaScript requires it', 'It uses less memory'],
          right: 1,
          why: 'A function whose answer depends only on what you hand it can be checked with fixed inputs. One that reads the clock gives a different answer tomorrow.',
        },
      },
      { pause: PAUSE },
      { say: 'Now split one yourself. This report prints, calculates and rearranges the caller’s list. Make a pure summarize and a thin printReport.' },
      {
        code: {
          title: 'Pure Core, Thin Edge',
          kind: 'js',
          prompt: 'Split `printReport`.\n\nWrite `summarize(sales)`: it returns `{ topName, total }` — the name of the biggest sale and the sum of all amounts. It must never change the list it is given, and for an empty list it returns `{ topName: null, total: 0 }`.\n\nThen make `printReport(sales)` call `summarize` and print the same two lines as before.',
          starter: `function printReport(sales) {
  sales.sort((a, b) => b.amount - a.amount);
  let total = 0;
  for (const s of sales) total += s.amount;
  console.log('Top sale: ' + sales[0].name);
  console.log('Total: ' + total);
}

printReport([
  { name: 'Ben', amount: 30 },
  { name: 'Ana', amount: 50 },
  { name: 'Cy', amount: 20 },
]);
`,
          tests: [
            { name: 'it still prints the two lines', logs: ['Top sale: Ana', 'Total: 100'] },
            { name: 'summarize finds the top sale and the total', run: "summarize([{ name: 'Ben', amount: 30 }, { name: 'Ana', amount: 50 }, { name: 'Cy', amount: 20 }])", expect: { topName: 'Ana', total: 100 } },
            { name: 'an empty list is fine', run: 'summarize([])', expect: { topName: null, total: 0 } },
            { name: 'the list passed in is left alone', run: "(() => { const s = [{ name: 'Ben', amount: 30 }, { name: 'Ana', amount: 50 }]; summarize(s); return s.map((x) => x.name); })()", expect: ['Ben', 'Ana'] },
            { name: 'printReport uses summarize', uses: '^(?=(?:[\\s\\S]*?\\bsummarize\\s*\\(){2})' },
          ],
          hints: [
            'Write `summarize` first. Loop over the sales, adding to `total`, and remember the biggest sale in a variable that starts as `null`.',
            'Inside the loop: `if (top === null || sale.amount > top.amount) { top = sale; }`. After it: `return { topName: top === null ? null : top.name, total };` — or use an if for the null case.',
            'Then `printReport(sales)` is `const s = summarize(sales);` followed by the two `console.log` lines that read `s.topName` and `s.total`.',
          ],
          solution: `function summarize(sales) {
  let total = 0;
  let top = null;
  for (const sale of sales) {
    total += sale.amount;
    if (top === null || sale.amount > top.amount) {
      top = sale;
    }
  }
  if (top === null) {
    return { topName: null, total: 0 };
  }
  return { topName: top.name, total };
}

function printReport(sales) {
  const s = summarize(sales);
  console.log('Top sale: ' + s.topName);
  console.log('Total: ' + s.total);
}

printReport([
  { name: 'Ben', amount: 30 },
  { name: 'Ana', amount: 50 },
  { name: 'Cy', amount: 20 },
]);
`,
          after: 'Now the thinking has no screen attached, and the list you’re given comes back untouched. That core can serve an email as easily as a console.',
        },
      },
      {
        note: {
          prompt: 'Pick a function from any code you know that both calculates and prints, saves or sends. Say what its pure core and its thin edge would be.',
          example: 'sendReminders(): the core decides who is overdue (a list, given today’s date); the edge sends the emails. I could check the core with a made-up list.',
        },
      },
      { say: 'Next time: hidden state, and why two customers shouldn’t share one variable.' },
    ],
    recap: [
      'Keep figuring out and doing apart: a pure core returns data, a thin edge prints, saves or sends it.',
      'sort and other in-place changes alter the caller’s data — work on a copy with [...list].',
      'The clock is a hidden input: pass today in, and the answer depends only on what you hand over.',
    ],
    words: [
      { term: 'pure core', means: 'The part of a program that only calculates: inputs in, answer out, nothing else changes.' },
      { term: 'thin edge', means: 'The small outer layer that prints, saves or sends what the core worked out.' },
      { term: 'side effect', means: 'Any change a function makes outside itself, such as printing or changing an array it was given.' },
      { term: 'in place', means: 'Changing the original data instead of making a changed copy.' },
      { term: 'hidden input', means: 'Something a function reads without being handed it, such as the clock or a global variable.' },
    ],
    homework: {
      deed: 'Split one function of mine into a pure core and a printing edge',
      how: '1. Find a function that calculates something AND prints or saves it. (A CS 101 or CS 201 exercise will have one.)\n2. Write down what it prints for two sample inputs.\n3. Move the calculation into a new function that returns the answer and prints nothing. Name it with a verb: summarize, buildReport, calculateTotal.\n4. Make the original call it and print.\n5. Check the function doesn’t change its input: print the input before and after.\n6. Run both versions and confirm the same output.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
    },
  },

  // ───────────────────────────────────────────── 9
  {
    id: 'se201-9',
    title: 'Hidden State, Hidden Trouble',
    minutes: 13,
    goals: [
      'Spot code that depends on a shared variable outside its function',
      'Give each piece of state one owner and a small public interface',
      'Ask an object to do a job instead of reaching through its insides',
    ],
    steps: [
      {
        say: 'Last time the hidden input was the clock. The sneakiest one is a variable that lives outside the function, where any code can change it.',
        board: {
          title: 'Hidden State, Hidden Trouble',
          lines: [
            'Shared variables: any code can change them',
            'Give state one owner',
            'Each owner, its own copy',
            'Ask, don’t reach in',
          ],
        },
      },
      { say: 'Here’s a welcome discount for a shop. The rule is meant to be: ten percent off a customer’s first order.' },
      {
        say: 'Read it carefully.',
        board: {
          title: 'A shared flag',
          code: `let welcomeUsed = false;

function applyWelcome(total) {
  if (!welcomeUsed) {
    welcomeUsed = true;
    return total * 0.9;
  }
  return total;
}`,
        },
      },
      { say: 'Before I tell you the problem, trace it. Three customers check out, one after another. What do they pay?' },
      {
        solve: {
          title: 'Three customers, one flag',
          prompt: 'Starting fresh, `welcomeUsed` is `false`. Three customers each have a $100 order, and the shop calls `applyWelcome(100)` for each, one after another. What do the three results add up to?',
          answer: 290,
          hints: [
            'The first call runs while `welcomeUsed` is false. What does it set the flag to?',
            'After the first call, the flag is true, so every later call skips the discount and returns the total as it is.',
            'The results are 90, 100 and 100.',
          ],
          solution: 'First call: the flag is false, so it becomes true and returns 100 × 0.9 = 90. The second and third calls find the flag true and return 100 each. Total: 90 + 100 + 100 = 290. Only the first customer ever gets a welcome discount.',
          after: 'One flag, shared by everybody. The rule was meant to be per customer — the code makes it per shop.',
        },
      },
      { say: 'Nothing in the call tells you. applyWelcome(100) gives different answers on different calls, and the cause is somewhere else. That’s hidden state.' },
      { say: 'Hidden state makes bugs depend on what ran earlier. Those are the worst kind: they don’t happen when you look. And it makes checking your work hard.' },
      { say: 'The fix is ownership. Give each piece of state one owner, and let everyone else in only through the owner’s small public interface.' },
      {
        say: 'You built this shape in lesson four, with makeCart. Same trick, new problem.',
        board: {
          title: 'One owner per customer',
          code: `function makeWelcome() {
  let used = false;            // private
  function apply(total) {
    if (used) return total;
    used = true;
    return total * 0.9;
  }
  return { apply };            // public
}

const forAna = makeWelcome();
const forBen = makeWelcome();`,
        },
      },
      { say: 'Each call to makeWelcome makes a fresh used flag, hidden inside. Ana’s and Ben’s discounts can’t touch each other, and nothing else can reach in.' },
      {
        check: {
          ask: 'forAna.apply(100) is called, then forBen.apply(100). What does Ben’s call return?',
          replies: ['90, because Ben has his own used flag', '100, because Ana used the discount up', 'An error', '0'],
          right: 0,
          why: 'Each makeWelcome() call creates its own private used. Ana’s call set hers to true and left Ben’s false, so Ben still gets his ten percent.',
        },
      },
      {
        say: 'A second habit: ask, don’t reach in. Look at this line.',
        board: {
          title: 'Ask, don’t reach in',
          code: `// reaches through three objects
const city = order.customer.address.city;

// asks the object that knows
const city = order.shipCity();`,
        },
      },
      { say: 'The first line knows how an order stores a customer, a customer stores an address, and an address names its city. Change any one and it breaks.' },
      { say: 'Worse, a line like it is usually copied into twenty places. The second form asks the order to do the job, and only the order has to know its insides.' },
      { say: 'A rule of thumb: talk to your direct neighbors, not their neighbors’ neighbors. Engineers call it the Law of Demeter. You only need the habit.' },
      {
        check: {
          ask: 'Which change makes code depend LESS on how orders store their data?',
          replies: ['Copying order.customer.address.city into a variable', 'Adding a shipCity() method to orders and calling that', 'Making the line shorter', 'Renaming order to o'],
          right: 1,
          why: 'With a method, the caller knows only that an order can say its ship city. How it finds it can change freely. The other changes leave the long chain of knowledge in place.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. This loyalty-points code keeps its points in a variable at the top of the file. Give each customer their own account.' },
      {
        code: {
          title: 'One Account Each',
          kind: 'js',
          prompt: 'All customers share one `points` variable. Write `makeLoyalty(startPoints = 0)` which returns an object with `earn(amount)`, `redeem(cost)` and `balance()` — and nothing else.\n\n`earn` adds the whole dollars of `amount` (use `Math.floor`). `redeem` returns `false` and changes nothing when there are too few points; otherwise it subtracts the cost and returns `true`. Each account keeps its own points, kept private.',
          starter: `let points = 0;

function earn(amount) {
  points += Math.floor(amount);
}

function redeem(cost) {
  if (points < cost) return false;
  points -= cost;
  return true;
}

function balance() {
  return points;
}
`,
          tests: [
            { name: 'earn, a refused redeem and a good one', run: '(() => { const a = makeLoyalty(50); a.earn(19.99); return [a.balance(), a.redeem(100), a.redeem(60), a.balance()]; })()', expect: [69, false, true, 9] },
            { name: 'two accounts never share points', run: '(() => { const a = makeLoyalty(0); const b = makeLoyalty(0); a.earn(10); return [a.balance(), b.balance()]; })()', expect: [10, 0] },
            { name: 'an account starts at 0 by default', run: 'makeLoyalty().balance()', expect: 0 },
            { name: 'a refused redeem takes nothing', run: '(() => { const a = makeLoyalty(5); a.redeem(9); return a.balance(); })()', expect: 5 },
            { name: 'the public interface is balance, earn, redeem', run: 'Object.keys(makeLoyalty()).sort()', expect: ['balance', 'earn', 'redeem'] },
          ],
          hints: [
            'Wrap everything: `function makeLoyalty(startPoints = 0) { let points = startPoints; … }`. The three functions go inside it.',
            'Finish with `return { earn, redeem, balance };` so that `points` stays private.',
            'The three inner functions are exactly the ones you were given — they simply live inside `makeLoyalty` now.',
          ],
          solution: `function makeLoyalty(startPoints = 0) {
  let points = startPoints;

  function earn(amount) {
    points += Math.floor(amount);
  }

  function redeem(cost) {
    if (points < cost) return false;
    points -= cost;
    return true;
  }

  function balance() {
    return points;
  }

  return { earn, redeem, balance };
}
`,
          after: 'The bodies didn’t change. What changed is who owns the state: each account, privately. Two customers can’t step on each other now.',
        },
      },
      {
        note: {
          prompt: 'Find a variable in code you know that several functions change. Who should own it, and what small interface should the others use?',
          example: 'The score in my game: the game object should own it, and everything else should call addPoints(n) and read getScore() — never change the number directly.',
        },
      },
      { say: 'That closes the practice unit. Next, the job: how people paid for this work read, review and explain code, starting with code you didn’t write.' },
    ],
    recap: [
      'A variable outside the function that many callers change is hidden state: the answer depends on what ran before.',
      'Give state one owner — a function that keeps it private and hands out a small interface.',
      'Make one owner per customer, account or game, so they can’t step on each other.',
      'Ask an object to do the job instead of reaching through its insides.',
    ],
    words: [
      { term: 'hidden state', means: 'Data that a function depends on or changes but that is not passed in or returned.' },
      { term: 'global variable', means: 'A variable declared outside any function that all code in the file can read and change.' },
      { term: 'owner', means: 'The one piece of code responsible for a piece of state and its rules.' },
      { term: 'encapsulation', means: 'Keeping data private inside its owner and offering only a small set of ways to use it.' },
      { term: 'Law of Demeter', means: 'A rule of thumb: talk to your direct neighbors, not to what they hold inside.' },
    ],
    homework: {
      deed: 'Find one shared variable in my code and give it an owner',
      how: '1. Look through code you have written for a variable at the top of a file that two or more functions change (a score, a counter, a flag, a list).\n2. Write down two ways it could go wrong: for example, two things sharing it that shouldn’t.\n3. Wrap it in a factory function (like makeLoyalty) so it is private, with a small returned interface.\n4. Update the code that used the variable to use the owner.\n5. Run the program: same behavior? Then make two of the owner and confirm they don’t share state.\n6. Write two lines on what is easier to reason about now.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures',
    },
  },

  // ───────────────────────────────────────────── 10
  {
    id: 'se201-10',
    title: 'Reading Code You Didn’t Write',
    minutes: 14,
    goals: [
      'Use search, Go to Definition and Find All References to find where a rule lives',
      'Trace one real example through unfamiliar code before changing anything',
      'Write back to the person who asked, with what you found, what you will change and a question',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Nobody pays you to start from a blank page every day. Mostly they pay you to change code that someone else wrote.',
        board: {
          title: 'Reading Code You Didn’t Write',
          lines: [
            'SE 201 · On the Job',
            'Find where the rule lives: search and definitions',
            'Trace one real example by hand',
            'Report back before you change anything',
          ],
        },
      },
      { say: 'First week. Dana manages forty apartments and uses the team’s rent tools. She writes: “The lease says seven days’ grace, but we charge after five.”' },
      {
        say: 'You open the project. Sixty files, and nobody to ask. You don’t read everything. You follow a method.',
        board: {
          title: 'The reading method',
          lines: [
            '1. Read the README: what it is, how to run it',
            '2. Search for the words from the problem',
            '3. Go to Definition and Find All References',
            '4. Trace ONE real example by hand',
            '5. Write down what you learned. Change nothing yet',
          ],
        },
      },
      { say: 'Search first. In VS Code, Ctrl+Shift+F — Cmd+Shift+F on a Mac — searches every file. Use the words from Dana’s message: late, fee, grace.' },
      {
        say: 'Suppose the search for lateFee finds this.',
        board: {
          title: 'Search results',
          code: `rent/late.js      export function lateFee
rent/invoice.js   const fee = lateFee(rent, d)
rent/remind.js    if (lateFee(rent, d) > 0)
web/page.js       // TODO: show late fee here`,
        },
      },
      { say: 'Click a name and press F12 to jump to its definition. Shift+F12 lists every place that uses it. They show where a rule lives and who relies on it.' },
      { say: 'Dana said five, the lease says seven. Before you change a 5, ask: is it the only place? Two other files call lateFee. Changing it moves them too.' },
      {
        say: 'Here’s the function that search led you to.',
        board: {
          title: 'rent/late.js',
          code: `const GRACE = 5;
const RATE = 0.05;

export function lateFee(rent, daysLate) {
  if (daysLate <= GRACE) return 0;
  return rent * RATE;
}`,
        },
      },
      { say: 'Reading isn’t enough. Trace a real example through it, the way you did in lesson six. Pick one from Dana’s own words: a tenant who paid six days late.' },
      {
        solve: {
          title: 'What is charged today?',
          prompt: 'Using `lateFee` from the board: a tenant with $1,200 rent pays 6 days late. Under the lease Dana quotes (7 days of grace) they would owe nothing. How many dollars does the code charge today?',
          answer: 60,
          unit: 'dollars',
          hints: [
            'Is 6 less than or equal to GRACE, which is 5? Which line runs?',
            '6 is more than 5, so the code skips the first return and reaches the last line.',
            'The fee is 1,200 × 0.05.',
          ],
          solution: 'GRACE is 5 and daysLate is 6, so the guard does not fire. The function returns rent × RATE = 1,200 × 0.05 = $60. Under a 7-day grace the fee would be $0. That’s Dana’s bug, in numbers.',
          after: 'Now you can show her the bug with a real example, not just say you believe her.',
        },
      },
      {
        check: {
          ask: 'You search for lateFee and find it used in three files. What does that tell you?',
          replies: ['A change to it will affect three places, so check all of them', 'You can change the function body freely', 'You should copy it into each file', 'The code must be wrong'],
          right: 0,
          why: 'Callers are the people who depend on the function. Changing it changes all of them, so you find and check every one before you change it.',
        },
      },
      {
        say: 'Also read the history. On GitHub the Blame view shows who last touched each line, and the commit message that explains it.',
        board: {
          title: 'Ask the history',
          lines: [
            'GitHub: open the file, click Blame',
            'Terminal: git log -- rent/late.js',
            'Find the pull request that added the line',
            'Read its description and the comments',
          ],
        },
      },
      { say: 'A message like “grace 5 days, per the old lease” tells you the five wasn’t a mistake. It was right once. Updating it is a different job.' },
      {
        check: {
          ask: 'Dana says “five.” What do you do before changing GRACE from 5 to 7?',
          replies: ['Change it right away, since Dana knows the lease', 'Confirm the lease says 7, check who else calls lateFee, then change it', 'Delete the grace rule', 'Ask Dana to edit the code'],
          right: 1,
          why: 'A request is a clue, not a spec. Confirming the rule and finding every caller protects you from fixing the wrong thing, or breaking the reminders that call the same function.',
        },
      },
      {
        say: 'Then you write back before you change anything. A good first reply has four parts.',
        board: {
          title: 'Report back',
          lines: [
            'What you found: where the rule lives, what it does now',
            'What you will change',
            'What else it touches',
            'One question you need answered',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Practice. Here’s a nervous new hire’s first reply to Dana. Rewrite it so she can act on it.' },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write your reply to Dana, 60 to 130 words. Say what you found (the grace period is 5 days, and lives in one function called lateFee), what you will change (to 7), what else it affects (the invoices and the reminders), and ask her one question: does the lease say 7 days?',
          starter: 'Hi Dana, I looked at the code. It’s complicated. I’ll try to fix it soon. Let me know.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'says the grace period is 5 days', uses: '\\bgrace\\b[\\s\\S]*\\b(5|five)\\b|\\b(5|five)\\b[\\s\\S]*\\bgrace\\b', flags: 'i' },
            { name: 'says what it will change it to, 7', uses: '\\b(7|seven)\\b' },
            { name: 'names what else it affects', uses: '\\b(invoices?|reminders?)\\b', flags: 'i' },
            { name: 'mentions the lease', uses: '\\blease\\b', flags: 'i' },
            { name: 'asks one question', count: '\\?', min: 1, max: 2 },
          ],
          hints: [
            'Open with what you found: “The grace period is 5 days, set in one function, lateFee.” A number and a place.',
            'Then what you’ll change, and what else the same function feeds: the invoices and the reminder emails.',
            'End with one clear question: “Can you confirm the lease says 7 days?”',
          ],
          solution: 'Hi Dana, I found the late fee. The grace period is set to 5 days in one function, lateFee, so a tenant who is 6 days late is charged 5% of rent today. I plan to change the grace period to 7 days. The same function feeds the invoices and the reminder emails, so both will change with it, and I will check both before I ship. Can you confirm that the lease says 7 days, and not 7 business days? I will start as soon as I hear back.',
          review: 'Look for: a concrete finding with numbers, one clear change, what else is affected, and exactly one question the reader can answer in a line. Nothing vague like “it is complicated”.',
          after: 'That message lets Dana answer in one line and leaves nothing to guess. That’s how you earn trust in the first week.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the reading method in your own words, and name the one you usually skip.',
          example: 'README, search, definition and references, trace one example, write it down. I usually skip the trace and start changing things.',
        },
      },
      { say: 'Next time: what happens after you write the fix — the pull request, and what a reviewer looks for.' },
    ],
    recap: [
      'Read unfamiliar code with a method: README, search, definitions and references, one traced example.',
      'Find every caller before changing a function: Shift+F12 in VS Code.',
      'History (Blame, git log) shows why a line is the way it is.',
      'Write back first: what you found, what you’ll change, what it affects, one question.',
    ],
    words: [
      { term: 'codebase', means: 'All the code of one project, usually in one repository.' },
      { term: 'README', means: 'The front-page file of a project: what it is and how to run it.' },
      { term: 'Go to Definition', means: 'An editor command (F12 in VS Code) that jumps to where a name is defined.' },
      { term: 'Find All References', means: 'An editor command (Shift+F12) that lists every place a name is used.' },
      { term: 'git blame', means: 'A view of a file showing who last changed each line, and in which commit.' },
    ],
    homework: {
      deed: 'Trace one behavior through an unfamiliar project and write up what I found',
      how: '1. Pick a small public project on GitHub (search “javascript todo app” or “javascript calculator”), or a classmate’s homework with their permission.\n2. Read its README. Clone or download it only if you want to run it; you can read it all on GitHub.\n3. Choose one visible behavior, such as “what happens when I add an item”.\n4. Find the code with search, then F12 or GitHub’s symbol search, and trace one example by hand.\n5. Open Blame on one line you don’t understand and read the commit.\n6. Write half a page: the files you visited, the function that does the work, who calls it, and what you would ask the author.',
      link: 'https://code.visualstudio.com/docs/editor/editingevolved',
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'se201-11',
    title: 'Code Review: Giving and Getting',
    minutes: 13,
    goals: [
      'Review a pull request with the design checklist from this class',
      'Write a comment that says what you see, why it matters and what you suggest',
      'Open your own pull request so it is easy to review',
    ],
    steps: [
      {
        say: 'On most teams no code goes in until someone else has read it. That reading is a code review, and it happens in a pull request.',
        board: {
          title: 'Code Review: Giving and Getting',
          lines: [
            'A pull request: “please read these changes”',
            'What a reviewer looks for',
            'Comments that help',
            'Small pull requests, clear descriptions',
          ],
        },
      },
      { say: 'A pull request, or PR, says: here is a set of changes, please look before they join the main code. On GitHub, the Files changed tab shows every line.' },
      {
        say: 'Reviewers look for the things you’ve spent this class on.',
        board: {
          title: 'A reviewer’s checklist',
          lines: [
            'Does it do what the ticket asked?',
            'Names: can I read it cold?',
            'One job per function, no magic numbers',
            'Right module? Any hidden shared state?',
            'Is this PR one change, small enough to read?',
          ],
        },
      },
      {
        say: 'Here’s a piece of Priya’s pull request. It adds a pet fee to rent. Read it as the reviewer.',
        board: {
          title: 'In Priya’s PR',
          code: `function calc(r, p) {
  let t = r;
  if (p) t = t + 35;
  return t;
}`,
        },
      },
      { say: 'It works. So what do you write? Not “this is bad.” You’re reviewing the code, not the person, and she can’t hear your tone through a screen.' },
      { say: 'A useful comment has three parts: what you see, why it matters, and what you suggest. Then she can act on it without a meeting.' },
      {
        say: 'Compare these two.',
        board: {
          title: 'Weak and better',
          lines: [
            'Weak: “Bad names.”',
            'Better: “calc(r, p) is hard to read at the call site.',
            'How about totalWithPetFee(rent, hasPet)? And a',
            'PET_FEE = 35 at the top, so a fee change is one edit.”',
          ],
        },
      },
      { say: 'Start a small matter with nit: so the author knows what must change and what is taste. And ask when you’re unsure: “What happens if rent is 0?”' },
      {
        check: {
          ask: 'Which review comment is the most useful?',
          replies: ['This is sloppy.', 'Why would you do it this way? Rewrite it.', 'The 35 is a magic number. Could we name it PET_FEE, so a fee change is one edit?', 'LGTM'],
          right: 2,
          why: 'It names the line, says why it matters and suggests a fix, kindly. LGTM — “looks good to me” — is fine when it’s true, but it gives the author nothing to act on here.',
        },
      },
      { say: 'Now the other chair. When your code is reviewed, the comments are about the code, not about you. Read them all before you answer, and thank people.' },
      { say: 'Disagree? Say why, with a reason. If it’s a matter of taste, the team’s style guide or the owner of that code usually decides, and you move on.' },
      { say: 'Make review easy before anyone opens it. Keep each PR to one change, small enough to read in one sitting, with a description that tells the story.' },
      {
        say: 'A short description beats a long silence.',
        board: {
          title: 'A pull request description',
          lines: [
            'Title: Add pet fee to monthly rent',
            'What: adds a $35 fee when a unit has a pet',
            'Why: ticket #214, from Dana',
            'How I checked: three sample rents, totals match',
            'Not in this PR: late fee changes',
          ],
        },
      },
      { say: 'And never mix a rename with a behavior change. A reviewer can’t tell which lines changed what the code does. Two PRs, each easy to read.' },
      {
        check: {
          ask: 'A PR renames 30 functions and also changes how late fees are calculated. What should the author do?',
          replies: ['Ship it, because it saves time', 'Delete the renames', 'Ask nobody to review it', 'Split it into two PRs: one rename, one behavior change'],
          right: 3,
          why: 'One reviewer can verify a rename quickly because behavior should not change. Mixed with a real change, the real change hides among thirty renames.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write one review comment on Priya’s code: what you see, why it matters and what you suggest.' },
      {
        code: {
          title: 'One Good Review Comment',
          kind: 'write',
          prompt: 'Priya’s PR adds `calc(r, p)`: `let t = r; if (p) t = t + 35; return t;`. Write ONE review comment of 35 to 100 words. Say what you see (the names, the 35), why it matters, and suggest a fix. Be kind, and include one question.',
          starter: 'This code is bad. Rewrite it.',
          tests: [
            { name: '35 to 100 words', words: [35, 100] },
            { name: 'points at the 35', uses: '\\b35\\b' },
            { name: 'suggests a name or a constant', uses: '\\b(name|PET_FEE|constant|rename)\\b', flags: 'i' },
            { name: 'says why it matters', uses: '\\b(because|so that|so the|so a|which means|that way)\\b', flags: 'i' },
            { name: 'asks a question', count: '\\?', min: 1 },
            { name: 'no insults', lacks: '\\b(stupid|sloppy|bad|terrible|dumb|lazy|awful)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you see: the names calc, r and p don’t say what they hold, and 35 has no name.',
            'Say why: a reader has to guess, and a fee change means hunting for the number.',
            'Suggest and ask: “Could we rename it totalWithPetFee(rent, hasPet) and name the fee PET_FEE? Does the fee ever change by unit?”',
          ],
          solution: 'Thanks for adding this, Priya. The names calc, r and p are hard to read at the call site, and the 35 is a magic number. Could we rename the function totalWithPetFee(rent, hasPet) and name the fee PET_FEE at the top? That way, when the pet fee changes, it’s a one-line edit, and a reader can see what the number means. Does the fee ever change with the size of the unit?',
          review: 'Look for: a kind opening, the specific lines named, a reason the change matters, a concrete suggestion, and a real question. Nothing aimed at the person.',
          after: 'That comment gives Priya a reason, a fix and a way to disagree. Reviews like that make a team faster, not defensive.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new teammate how to write a review comment that helps, and why a small PR gets better reviews.',
          look: ['what you see', 'why', 'suggest', 'kind', 'small', 'one change'],
          model: 'A good comment says what you see, why it matters and what you suggest, about the code and not the person. A small PR with one change and a clear description is easy to read in one sitting, so reviewers find more and the author gets answers sooner.',
        },
      },
      { say: 'Next time: how to write things down so that the next person understands — comments, commit messages and the README.' },
    ],
    recap: [
      'A pull request asks others to read changes before they join the main code.',
      'Review with a checklist: right behavior, clear names, one job per function, right module, one small change.',
      'A good comment says what you see, why it matters and what you suggest — about the code, not the person.',
      'Make your own PR easy: one change, small, with a description of what, why and how you checked.',
    ],
    words: [
      { term: 'pull request', means: 'A proposal on GitHub to add a set of changes to the main code, open for others to review.' },
      { term: 'code review', means: 'Teammates reading and commenting on changes before they are accepted.' },
      { term: 'diff', means: 'The lines added and removed by a change, shown side by side.' },
      { term: 'nit', means: 'A tiny comment about taste that the author may take or leave.' },
      { term: 'LGTM', means: 'Short for “looks good to me”: the reviewer approves.' },
    ],
    homework: {
      deed: 'Write three review comments on my own code, and a PR description',
      how: '1. Open a program you wrote for any class (about 30 to 60 lines).\n2. Read it as if a stranger wrote it. Find three things you would comment on: a name, a magic number, a long function, a hidden variable.\n3. For each, write a comment in three parts: what you see, why it matters, what you suggest.\n4. Fix one of the three.\n5. Write a PR description for that fix with Title, What, Why, How I checked, Not in this PR.\n6. Save the comments and description in one text file.',
      link: 'https://google.github.io/eng-practices/review/reviewer/',
    },
  },

  // ───────────────────────────────────────────── 12
  {
    id: 'se201-12',
    title: 'Writing It Down: Comments and Commits',
    minutes: 13,
    goals: [
      'Write comments that say why, and cut the ones that repeat the code',
      'Write a commit message another person can use months later',
      'Describe a project in a README that a stranger could follow',
    ],
    steps: [
      {
        say: 'Six months from now, someone will ask why the grace period is seven days. If the answer is only in your head, it’s gone. Write it down, three ways.',
        board: {
          title: 'Writing It Down',
          lines: [
            'Comments: WHY the code is this way',
            'Commit messages: what changed and why',
            'A README: how to run it and use it',
            'Short descriptions on functions people call',
          ],
        },
      },
      { say: 'Start with comments. A comment that repeats the code is noise, and it goes stale. A comment that says why is worth its weight.' },
      {
        say: 'Same code, two comments.',
        board: {
          title: 'Noise and use',
          code: `// noise: the code already says it
i = i + 1;   // add one to i

// useful: says WHY
// The lease gives tenants 7 days' grace.
const GRACE_DAYS = 7;`,
        },
      },
      { say: 'Write why: a rule that comes from outside the code, a surprise, a workaround. If you’d explain it to a teammate out loud, write it down.' },
      {
        say: 'Also describe functions other people will call. In JavaScript the usual form is JSDoc. VS Code shows it when you hover.',
        board: {
          title: 'A JSDoc block',
          code: `/**
 * Late fee for one rent payment.
 * @param {number} rent monthly rent, dollars
 * @param {number} daysLate whole days past due
 * @returns {number} fee in dollars, 0 in grace
 */
function lateFee(rent, daysLate) {`,
        },
      },
      { say: 'It says what goes in, in what units, and what comes back. A reader would otherwise guess at exactly those things.' },
      {
        check: {
          ask: 'Which comment is the most useful?',
          replies: ['// loop over the tenants', '// fee', '// TODO: fix', '// Grace is 7 days because the lease says so'],
          right: 3,
          why: 'It gives a reason the code can’t show. The others repeat the code, say nothing, or promise a fix without saying what or when.',
        },
      },
      { say: 'Now commits. Each time you save a step in git you write a message, and together they become the project’s memory. You read them with git log.' },
      {
        say: 'Here’s a good one.',
        board: {
          title: 'A good commit message',
          code: `Change late-fee grace period to 7 days

Leases give tenants 7 days before a late
fee applies. The code used 5, so tenants
were charged one or two days early.

Fixes #214.`,
        },
      },
      { say: 'The shape: a subject line of about fifty letters, in the imperative: Change, Add, Fix. Then a blank line, then the reason in plain sentences.' },
      { say: 'The body says why the change was needed. The diff already shows the lines. “Fix stuff” and “updates” help nobody, not even you next month.' },
      {
        check: {
          ask: 'Which is the best commit subject line?',
          replies: ['updates', 'Fixed the thing Dana asked about', 'Change late-fee grace period to 7 days', 'I changed GRACE from 5 to 7 in late.js and also reformatted'],
          right: 2,
          why: 'It’s short, it says what changed in the imperative, and it names the thing. The others are vague, vague about the thing, or far too long for a subject line.',
        },
      },
      { say: 'Commit one idea at a time. A rename and a behavior change in one commit, and the history can’t tell you which is which. It’s the safe loop again.' },
      { say: 'The third place is the README, the front page of the project. It says what the project is, how to run it, and shows one example.' },
      {
        say: 'Write it for someone who has never seen the project, which will one day be you.',
        board: {
          title: 'A README skeleton',
          lines: [
            '# Rent Tools',
            'What it does, in one sentence',
            'How to run it: the exact commands',
            'An example: what goes in, what comes out',
            'What is not done yet, and who to ask',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'Practice. First a commit message for the grace-period change. Then you’ll clean up a function’s comments.' },
      {
        code: {
          title: 'Write the Commit Message',
          kind: 'write',
          prompt: 'Write the commit message for this change: the late-fee grace period went from 5 to 7 days, because the lease says 7. Tenants were being charged one or two days early. It closes ticket #214. A subject line of 50 letters or fewer, a blank line, then the why.',
          starter: 'updated stuff',
          tests: [
            { name: 'three short paragraphs at most, at least two', paragraphs: [2, 3] },
            { name: 'a subject line of 10 to 50 letters, then a blank line', uses: '^[^\\n]{10,50}\\n\\s*\\n' },
            { name: 'the subject starts with an imperative verb, not a past one', lacks: '^(fixed|changed|added|updated|updates|stuff)\\b', flags: 'i' },
            { name: 'mentions the grace period', uses: '\\bgrace\\b', flags: 'i' },
            { name: 'says 7', uses: '\\b(7|seven)\\b' },
            { name: 'says why: the lease or the ticket', uses: '\\blease\\b|#214', flags: 'i' },
          ],
          hints: [
            'First line: start with Change or Fix, name the thing, stay under 50 letters. Then leave a blank line.',
            'Below it, a sentence or two on why: the lease says 7 days, and the code used 5.',
            'Finish with the ticket: “Fixes #214.”',
          ],
          solution: 'Change late-fee grace period to 7 days\n\nThe lease gives tenants 7 days before a late fee applies, but the code used 5, so tenants were charged one or two days early.\n\nFixes #214.',
          review: 'Look for: an imperative subject under about fifty letters, a blank line, a body that explains why and not how, and the ticket reference.',
          after: 'Someone running git log in a year will understand that change without asking you.',
        },
      },
      {
        code: {
          title: 'Comments That Earn Their Place',
          kind: 'js',
          prompt: 'This function works, but its comments only repeat the code. Fix it:\n\n1. Delete the noise comments.\n2. Name the numbers `GRACE_DAYS` (7) and `LATE_FEE_RATE` (0.05).\n3. Add one `//` comment that says WHY the grace period is 7: the lease says so.\n4. Add a JSDoc block above `lateFee` with a `@param` for each parameter and a `@returns`.\n\nBehavior must not change.',
          starter: `// function to calculate late fee
function lateFee(rent, daysLate) {
  // check if days late is 7 or less
  if (daysLate <= 7) {
    // return 0
    return 0;
  }
  // return rent times 0.05
  return rent * 0.05;
}

console.log(lateFee(1000, 7), lateFee(1000, 8));
`,
          tests: [
            { name: 'it still prints 0 and 50', logs: ['0 50'] },
            { name: 'a late payment costs 5%', run: 'lateFee(800, 12)', expect: 40 },
            { name: 'grace costs nothing', run: 'lateFee(800, 3)', expect: 0 },
            { name: 'both numbers have names', uses: '^(?=[\\s\\S]*\\bGRACE_DAYS\\b)(?=[\\s\\S]*\\bLATE_FEE_RATE\\b)' },
            { name: 'a JSDoc block with two params and a return', uses: '/\\*\\*[\\s\\S]*@param[\\s\\S]*@param[\\s\\S]*@returns[\\s\\S]*\\*/' },
            { name: 'a comment says why: the lease', uses: '//[^\\n]*\\blease\\b', flags: 'i' },
            { name: 'the noise comments are gone', uses: '^(?![\\s\\S]*//\\s*(return|check if|function to)\\b)', flags: 'i' },
          ],
          hints: [
            'Delete the three “what” comments inside the function, and the one above it. Then add the two constants at the top.',
            'Above the constants: `// The lease gives tenants 7 days’ grace.` A comment that explains a rule from outside the code.',
            'Above the function, a block that starts with `/**` and has `@param {number} rent`, `@param {number} daysLate` and `@returns {number}` lines, and ends with `*/`.',
          ],
          solution: `// The lease gives tenants 7 days of grace.
const GRACE_DAYS = 7;
const LATE_FEE_RATE = 0.05;

/**
 * Late fee for one rent payment.
 * @param {number} rent monthly rent in dollars
 * @param {number} daysLate whole days past the due date
 * @returns {number} the fee in dollars, 0 while in grace
 */
function lateFee(rent, daysLate) {
  if (daysLate <= GRACE_DAYS) {
    return 0;
  }
  return rent * LATE_FEE_RATE;
}

console.log(lateFee(1000, 7), lateFee(1000, 8));
`,
          after: 'Fewer comments, and every one earns its place. The names carry the what, the comments carry the why.',
        },
      },
      {
        note: {
          prompt: 'Think of a decision in your own work you’d forget in six months. Write the comment or commit message that would remind you why.',
          example: 'Commit: “Cap search results at 20. The page got slow past that on my phone.” The reason is the part I’d forget.',
        },
      },
      { say: 'Next time: you’ll walk into a bigger problem — messy code and a manager who wants features — and learn to say what it costs.' },
    ],
    recap: [
      'Comments say why; names and structure say what. Cut comments that repeat the code.',
      'JSDoc above a function says what goes in, in what units, and what comes back.',
      'A commit message: an imperative subject of about fifty letters, a blank line, then why.',
      'A README tells a stranger what it is, how to run it, and shows one example.',
    ],
    words: [
      { term: 'commit message', means: 'The note you write when you save a step in git, kept forever in the project history.' },
      { term: 'JSDoc', means: 'A comment format that starts with /** and describes a function’s inputs and output.' },
      { term: 'imperative', means: 'The command form of a verb: Change, Add, Fix.' },
      { term: 'git log', means: 'The command that lists a project’s commits and their messages.' },
      { term: 'README', means: 'The front-page file of a project, telling what it is and how to run it.' },
    ],
    homework: {
      deed: 'Write a README and two good commit messages for a project of mine',
      how: '1. Pick a small project of yours (any class, any size). If it isn’t in git yet, run git init in its folder.\n2. Write a README.md with: its name, what it does in one sentence, the exact commands to run it, and one example of input and output.\n3. Read your code for one comment that repeats the code and delete it. Add one that says why.\n4. Commit the README with a good message: an imperative subject under fifty letters, a blank line, then why.\n5. Make one small code change and commit it with a second good message.\n6. Run git log and read your two messages as a stranger would.',
      link: 'https://cbea.ms/git-commit/',
    },
  },

  // ───────────────────────────────────────────── 13
  {
    id: 'se201-13',
    title: 'Technical Debt, Told to a Manager',
    minutes: 13,
    goals: [
      'Explain technical debt in terms a non-programmer cares about',
      'Work out when a cleanup pays for itself',
      'Ask for cleanup time in a message that leads with the benefit',
    ],
    steps: [
      {
        say: 'You can now clean code in small steps. A real job adds a harder question: when? Your manager wants features, and cleaning takes time too.',
        board: {
          title: 'Technical Debt, Told to a Manager',
          lines: [
            'Technical debt: shortcuts that cost interest later',
            'When does a cleanup pay for itself?',
            'Ask in the manager’s words',
            'Write the debt down',
          ],
        },
      },
      { say: 'There’s a handy picture called technical debt. A quick, messy shortcut is like a loan. You ship sooner, and you pay interest later.' },
      {
        say: 'The interest is paid in every later change that takes longer than it should.',
        board: {
          title: 'Debt, in plain terms',
          lines: [
            'A shortcut now is a loan',
            'Interest: extra time on every later change',
            'Cleanup pays the debt down',
            'Some debt is a smart choice. Unwatched, it grows',
          ],
        },
      },
      { say: 'It isn’t always wrong. A demo next week can take shortcuts. But the shortcut should be a decision someone made, not an accident nobody noticed.' },
      { say: 'Now your case. Marcus, the engineering manager, wants the pet fee by Friday. The billing code is a tangle: adding the fee as it is takes six hours.' },
      { say: 'You see two ways. Hack the fee in, and the next change is just as slow. Or clean up first, which takes a few hours, and later changes get quicker.' },
      {
        say: 'Put numbers on it. That’s what makes the choice a real one.',
        board: {
          title: 'Two options',
          lines: [
            'A: hack it in. Every change takes 6 hours',
            'B: clean up once, 4 hours. Then every change takes 2',
            'Count the pet fee as change number 1',
            'When has B cost fewer hours in total?',
          ],
        },
      },
      {
        solve: {
          title: 'When does cleanup pay?',
          prompt: 'Option A: every change takes 6 hours. Option B: 4 hours of cleanup once, then every change takes 2 hours. The pet fee is change 1. What is the smallest number of changes, counting the pet fee, after which B has taken FEWER total hours than A?',
          answer: 2,
          hints: [
            'After n changes, A has taken 6 × n hours. B has taken 4 + 2 × n.',
            'At n = 1: A is 6 and B is 4 + 2 = 6. They tie, so B has not yet taken fewer.',
            'At n = 2: A is 12 and B is 4 + 4 = 8.',
          ],
          solution: 'After n changes A has taken 6n hours and B has taken 4 + 2n. At n = 1 both are 6: a tie. At n = 2, A is 12 and B is 8, so B is ahead. The answer is 2. Notice the pet fee ships on Friday either way, in six hours.',
          after: 'So B costs nothing for Friday and saves four hours on the next change. That’s the argument you take to Marcus.',
        },
      },
      { say: 'Marcus doesn’t care about names or modules. He cares about dates, bugs and cost. So translate: “later billing changes will be three times faster.”' },
      { say: 'A good ask has a few parts. Lead with the benefit, give the cost in hours, offer a smaller option, and say what you’ll do if the answer is no.' },
      {
        check: {
          ask: 'Which is the best way to ask a manager for cleanup time?',
          replies: ['The code is ugly and I can’t work with it.', 'Four hours of cleanup first cuts later billing changes from six hours to two. OK?', 'Refactoring is best practice.', 'I will do it on my own time.'],
          right: 1,
          why: 'It says the benefit and the cost in the manager’s own units, and it asks a yes-or-no question. “Ugly” and “best practice” give a manager nothing to weigh.',
        },
      },
      { say: 'There’s often a middle road. Leave each piece of code a little cleaner than you found it: fix what you touch, in small steps, in separate commits.' },
      { say: 'And write the debt down. A ticket in the team’s tracker — GitHub Issues, Jira — keeps it from living only in your head, and it can be scheduled.' },
      {
        say: 'A debt ticket is short.',
        board: {
          title: 'A debt ticket',
          lines: [
            'Title: what hurts, in plain words',
            'Where: the files and functions',
            'Cost: how much longer each change takes',
            'Idea: the small first step',
            'In the code: a TODO with the ticket number',
          ],
        },
      },
      {
        check: {
          ask: 'A demo is due in two days and the code is messy. What is the sound choice?',
          replies: ['Never take a shortcut', 'Hide the shortcut so no one finds out', 'Rewrite everything first', 'Take the shortcut on purpose, write it down as a ticket, and plan to pay it soon'],
          right: 3,
          why: 'Debt taken on purpose and recorded is a business decision. Hidden or forgotten debt is how a product slowly becomes impossible to change.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the message to Marcus: the cleanup, the benefit, the cost, and a smaller option.' },
      {
        code: {
          title: 'Ask Marcus for Four Hours',
          kind: 'write',
          prompt: 'Write a message to Marcus, 60 to 130 words. Ask for 4 hours of cleanup before the pet fee. Lead with the benefit to the business, give the cost in hours, and offer a smaller alternative. No programmer jargon.',
          starter: 'We need to refactor the billing module because it has too much coupling and the code is messy.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'gives the cost in hours', uses: '\\bhours?\\b', flags: 'i' },
            { name: 'asks for four hours', uses: '\\b(4|four)\\b', flags: 'i' },
            { name: 'says the benefit: faster, cheaper or fewer mistakes', uses: '\\b(faster|cheaper|fewer|mistakes|errors|risk|quicker)\\b', flags: 'i' },
            { name: 'offers a smaller alternative', uses: '\\b(smaller|instead|alternatively|if four hours|only)\\b', flags: 'i' },
            { name: 'asks a question', count: '\\?', min: 1 },
            { name: 'no jargon a manager would not use', lacks: '\\b(refactor\\w*|coupling|cohesion|technical debt|modules?)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the benefit: later billing changes go from about six hours to about two, with fewer billing mistakes.',
            'Then the cost: four hours of cleanup, and the pet fee itself still lands by Friday.',
            'Offer a smaller option (tidy only the function the fee touches) and end with a question that Marcus can answer yes or no.',
          ],
          solution: 'Hi Marcus, I can ship the pet fee by Friday either way. If I spend four hours cleaning up the billing code first, the fee still takes six hours in total, four of cleanup and two for the fee, and every later billing change drops from about six hours to about two, which is much quicker. We would also be less likely to bill a tenant the wrong amount. If four hours is too much, I can tidy only the one function the fee touches, about an hour, and write the rest up as a ticket for later. Which would you prefer?',
          review: 'Look for: the benefit first, the cost in hours, an honest smaller option, plain words a manager uses, and a question that is easy to answer.',
          after: 'That message lets Marcus decide in one reading. Managers say yes to clear trade-offs far more often than to taste.',
        },
      },
      {
        explain: {
          ask: 'Explain technical debt to a friend who isn’t a programmer, and say when taking some on is the right choice.',
          look: ['loan', 'interest', 'slower', 'shortcut', 'on purpose', 'pay'],
          model: 'Technical debt is like a loan: a quick, messy shortcut gets the work done sooner, but every later change then takes longer, which is the interest. It’s right to take on when the deadline matters and you write it down and plan to pay it back. Unnoticed debt keeps charging interest.',
        },
      },
      { say: 'That’s the job unit. Next, your own project: you’ll design, build, check and show a small tool you can keep.' },
    ],
    recap: [
      'Technical debt is a shortcut that costs interest: extra time on every later change.',
      'Put numbers on a cleanup: compare total hours of each option over several changes.',
      'Ask in the manager’s words: benefit first, cost in hours, a smaller option, a question.',
      'Record debt as a ticket, and leave code a little cleaner than you found it.',
    ],
    words: [
      { term: 'technical debt', means: 'The extra cost of future changes caused by shortcuts or messy design taken now.' },
      { term: 'interest', means: 'In this picture, the extra time each later change takes because of the mess.' },
      { term: 'ticket', means: 'A tracked task or problem in a tool such as GitHub Issues or Jira.' },
      { term: 'estimate', means: 'A guess, in hours or days, of how long a piece of work will take.' },
      { term: 'trade-off', means: 'A choice where gaining one thing costs another, such as speed now against speed later.' },
    ],
    homework: {
      deed: 'Write a debt ticket for my own code and a short pitch to “a manager”',
      how: '1. Choose a program of yours (any class) that was awkward to change.\n2. Write a ticket in a text file or in GitHub Issues on your own repo: a plain-words title, the files, the cost (how much longer a change takes now, in your honest guess), and the small first step.\n3. Work out a break-even like today’s: the hours of cleanup, and the hours it saves per later change.\n4. Write a 3-sentence pitch to a manager: benefit first, then the cost, then a smaller option.\n5. Do the small first step if it takes under 20 minutes, in its own commit.\n6. Keep the ticket and the pitch for your portfolio.',
      link: 'https://martinfowler.com/bliki/TechnicalDebt.html',
    },
  },

  // ───────────────────────────────────────────── 14
  {
    id: 'se201-14',
    title: 'Plan Your Tracker on One Page',
    minutes: 13,
    goals: [
      'Choose one real thing to track and cut version one down to two commands',
      'Sketch the modules and what each one offers, with the thinking kept pure',
      'Write examples with expected answers before writing any code',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and you keep it. You’ll build a small tool that tracks one thing in your own life, and put it on GitHub.',
        board: {
          title: 'Plan Your Tracker on One Page',
          lines: [
            'SE 201 · Your Project, step 1 of 4',
            'Pick one real thing to track',
            'Cut version one down to two commands',
            'Sketch the modules, then write examples first',
          ],
        },
      },
      { say: 'It runs on your own computer, in Node, from the terminal. No accounts, no servers, nothing to pay. You’ll use every habit from this class.' },
      {
        say: 'Here are the four steps.',
        board: {
          title: 'The project, in four steps',
          lines: [
            '14 · Plan it: one page of design',
            '15 · Build it: the pure core first, then the edge',
            '16 · Review it and make it better',
            '17 · Finish it: README, GitHub, résumé, interview',
          ],
        },
      },
      { say: 'Planning isn’t paperwork. Ten minutes on paper saves hours of rewriting. Decide the shape before you pour the concrete.' },
      { say: 'First, pick the thing. It must be something you’ll really log this week: study minutes, workouts, pages read. A tool you don’t use can’t teach you.' },
      { say: 'Second, cut hard. Version one does two things: add an entry, and show totals by category. Charts, goals and apps go on a later list.' },
      {
        say: 'Here’s the one-page design that goes in a file called DESIGN.md.',
        board: {
          title: 'One-page design',
          lines: [
            'Purpose: one sentence',
            'An entry: date, minutes, category',
            'Commands: add 45 study · totals',
            'Modules: entries · report · storage · cli',
            'Later: this week only, charts, goals',
          ],
        },
      },
      { say: 'Third, sketch the modules, as in lesson four. The thinking goes in two pure modules. Files and the terminal get two thin ones, as in lesson eight.' },
      {
        say: 'Four files, and a public interface for each.',
        board: {
          title: 'Modules',
          code: `entries.mjs  parseEntry, addEntry     (pure)
report.mjs   totalsByCategory         (pure)
storage.mjs  loadEntries, saveEntries (file)
cli.mjs      reads the command, prints (edge)

Public: only the functions listed here.`,
        },
      },
      { say: 'Fourth, and this habit is what makes projects get finished: write examples first. Real inputs, with the output you expect, before any code.' },
      {
        say: 'Here are three for the tracker.',
        board: {
          title: 'Examples before code',
          lines: [
            'add 45 study → “Saved: 45 min of study”',
            'add abc study → a clear message, nothing is saved',
            'totals, after 45 study, 30 gym, 20 study:',
            '   { study: 65, gym: 30 }',
          ],
        },
      },
      { say: 'Those examples are your safety net from lesson five, and in SE 202 they become automatic tests. You’re done when the tool gives exactly those answers.' },
      {
        check: {
          ask: 'Why write the expected outputs BEFORE the code?',
          replies: ['So the code ends up longer', 'You know what “done” looks like and can check your work against it', 'JavaScript requires it', 'So you can skip testing later'],
          right: 1,
          why: 'Examples turn “it seems to work” into a yes or no. You can check each one in seconds, after every small change.',
        },
      },
      {
        solve: {
          title: 'Work out the answer by hand',
          prompt: 'Your examples need an answer worked out by hand, not guessed from the program. Entries this week: 45 study, 30 gym, 20 study, 15 gym, 10 study. What should `totals` show for study, in minutes?',
          answer: 75,
          unit: 'minutes',
          hints: [
            'Pick out only the study entries: 45, 20 and 10.',
            'Add those three.',
            '45 + 20 + 10.',
          ],
          solution: 'The study entries are 45, 20 and 10. 45 + 20 + 10 = 75 minutes. The gym entries (30 and 15) add up to 45, so totals should show { study: 75, gym: 45 }.',
          after: 'Work it out on paper first. If the program disagrees, you’ve found either a bug or a mistake in your example. Both are worth finding.',
        },
      },
      {
        check: {
          ask: 'Which job belongs in a PURE module of the tracker?',
          replies: ['Reading entries from a file', 'Printing the totals to the terminal', 'Reading what the user typed', 'Adding up minutes by category'],
          right: 3,
          why: 'Adding up is pure thinking: a list in, totals out. Files, printing and reading the command are effects, and belong in the thin edge.',
        },
      },
      { say: 'Last, privacy. Your entries are yours. The data file stays out of git, so publishing the code never publishes your life. We’ll set that up next time.' },
      { pause: PAUSE },
      { say: 'Your turn. Write the first paragraph of your design note: the purpose, and exactly what version one does and doesn’t do.' },
      {
        code: {
          title: 'Purpose and Version One',
          kind: 'write',
          prompt: 'Write the opening of your DESIGN.md, 30 to 120 words: what the tool is for (say what you will track), the two commands version one has (add and totals), and what is left for later.',
          starter: 'A tracker.',
          tests: [
            { name: '30 to 120 words', words: [30, 120] },
            { name: 'says what it tracks or records', uses: '\\b(track|tracks|log|logs|record|records)\\b', flags: 'i' },
            { name: 'names the add command', uses: '\\badd\\b', flags: 'i' },
            { name: 'names the totals command', uses: '\\btotals?\\b', flags: 'i' },
            { name: 'says what is left for later', uses: '\\b(later|not yet|not now|not included|out of scope|will not|won’t)\\b', flags: 'i' },
            { name: 'mentions a category', uses: '\\bcategor(y|ies)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the purpose in your own words: what you will track and why.',
            'Then the two commands: add records an entry with minutes and a category; totals shows the sum for each category.',
            'End with what you are NOT building yet: for example “Later: this week only, charts and goals.”',
          ],
          solution: 'This tool tracks the minutes I spend studying, working out and reading, so I can see where my week really goes. Version one does two things. The command add records an entry with minutes and a category, and the command totals prints the sum for each category. It runs in Node from the terminal and keeps my log in a file on my own computer. Later, not now: totals for this week only, charts and goals.',
          review: 'Look for: a clear purpose, the two commands named, a category, and an honest later list so version one stays small.',
          after: 'That paragraph is your fence. When you’re tempted to add a feature mid-build, check it against this.',
        },
      },
      {
        note: {
          prompt: 'Write down your thing to track, the fields of one entry, and the one feature you are tempted to add that goes on the later list.',
          example: 'I’ll track minutes of piano practice. An entry: date, minutes, piece. Tempting but later: a streak counter.',
        },
      },
      { say: 'Next time: you build. Core first, because it’s the part that’s easy to check.' },
    ],
    recap: [
      'Pick one real thing you will log this week, and cut version one to two commands.',
      'Put the thinking in pure modules and keep the file and terminal modules thin.',
      'Write examples with expected answers first; work them out by hand.',
      'Keep a later list, so version one stays small enough to finish.',
    ],
    words: [
      { term: 'scope', means: 'What a project will and will not do. Cutting it down is how projects get finished.' },
      { term: 'design note', means: 'A short page, written before coding, saying what you are building and how it is shaped.' },
      { term: 'category', means: 'The label on an entry that totals are grouped by, such as study or gym.' },
      { term: 'CLI', means: 'A command-line interface: a program you use by typing commands in the terminal.' },
      { term: 'expected output', means: 'The answer you decide a program should give, written before you run it.' },
    ],
    homework: {
      deed: 'Write DESIGN.md for my tracker: purpose, entry, commands, modules, examples',
      how: '1. Make a folder called tracker and open it in VS Code. In the terminal, run node --version to check Node works.\n2. Make DESIGN.md with these headings: Purpose (one or two sentences), An entry (its fields), Commands (add and totals), Modules (the four files and what each offers), Examples, Later.\n3. Under Examples write three: a good add with the message you expect, a bad add with the message you expect, and totals for four entries of your own with the answers worked out BY HAND.\n4. Under Later put at least three features you are not building yet.\n5. Read it once as a stranger. Cut anything version one doesn’t need.',
      link: 'https://nodejs.org/en/download',
    },
  },

  // ───────────────────────────────────────────── 15
  {
    id: 'se201-15',
    title: 'Build the Core First',
    minutes: 14,
    goals: [
      'Write the pure core functions and check them against your examples',
      'Add the thin edge: a storage module and a command-line module',
      'Run the tool and log an entry',
    ],
    steps: [
      {
        say: 'Today you build. And you build in the order that keeps you safe: the pure core first, because it’s the part that’s easy to check.',
        board: {
          title: 'Build the Core First',
          lines: [
            'SE 201 · Your Project, step 2 of 4',
            'The pure core: entries and report',
            'The thin edge: a file and the terminal',
            'Run it, and log one real entry',
          ],
        },
      },
      { say: 'Your examples from last time are the target. The core should give those exact answers before a file or a terminal even exists.' },
      {
        say: 'Here’s entries.mjs. Version one trusts its input. That’s fine for now; lesson sixteen fixes it.',
        board: {
          title: 'entries.mjs',
          code: `export function parseEntry(text, today) {
  const [minutes, category] = text.split(' ');
  return {
    date: today,
    minutes: Number(minutes),
    category,
  };
}

export function addEntry(entries, entry) {
  return [...entries, entry];
}`,
        },
      },
      { say: 'Two lessons at work. addEntry hands back a new list instead of pushing into the old one. And parseEntry is told today, not left to read the clock.' },
      {
        say: 'The report is the other pure module: entries in, totals out.',
        board: {
          title: 'report.mjs',
          code: `export function totalsByCategory(entries) {
  const totals = {};
  for (const e of entries) {
    const soFar = totals[e.category] ?? 0;
    totals[e.category] = soFar + e.minutes;
  }
  return totals;
}`,
        },
      },
      { say: 'The ?? means: use the right side when the left is undefined. The first time a category shows up, there’s no total yet, so we start from 0.' },
      { say: 'The slate has no files, so you’ll write and check the core here. After that you’ll copy it into your own entries.mjs and report.mjs.' },
      {
        code: {
          title: 'The Tracker’s Core',
          kind: 'js',
          prompt: 'Write the three core functions.\n\n`parseEntry(text, today)` splits text like `"45 study"` into `{ date: today, minutes: 45, category: "study" }` (minutes as a number).\n\n`addEntry(entries, entry)` returns a NEW list with the entry added, and leaves the old list alone.\n\n`totalsByCategory(entries)` returns an object of minutes per category, like `{ study: 65, gym: 30 }`. An empty list gives `{}`.',
          starter: `function parseEntry(text, today) {
  // split "45 study" on the space, and return the entry
}

function addEntry(entries, entry) {
  // return a new list: the old entries, then the new one
}

function totalsByCategory(entries) {
  // an object with one total per category
}
`,
          tests: [
            { name: 'parseEntry builds an entry', run: "parseEntry('45 study', '2025-03-10')", expect: { date: '2025-03-10', minutes: 45, category: 'study' } },
            { name: 'minutes is a number, not text', run: "typeof parseEntry('30 gym', '2025-03-10').minutes", expect: 'number' },
            { name: 'addEntry returns a new, longer list', run: '(() => { const a = [{ minutes: 1, category: "x" }]; const b = addEntry(a, { minutes: 2, category: "y" }); return [a.length, b.length, b[1].category]; })()', expect: [1, 2, 'y'] },
            { name: 'totals add up per category', run: "totalsByCategory([{ category: 'study', minutes: 45 }, { category: 'gym', minutes: 30 }, { category: 'study', minutes: 20 }])", expect: { study: 65, gym: 30 } },
            { name: 'no entries, no totals', run: 'totalsByCategory([])', expect: {} },
            { name: 'one category by itself', run: "totalsByCategory([{ category: 'read', minutes: 15 }])", expect: { read: 15 } },
          ],
          hints: [
            '`parseEntry`: `const [minutes, category] = text.split(" ");` then return an object with `date: today`, `minutes: Number(minutes)` and `category`.',
            '`addEntry` is one line: `return [...entries, entry];` — the three dots spread the old list into a new one.',
            '`totalsByCategory`: start with `const totals = {};`, loop the entries, and for each `totals[e.category] = (totals[e.category] ?? 0) + e.minutes;` then return totals.',
          ],
          solution: `function parseEntry(text, today) {
  const [minutes, category] = text.split(' ');
  return { date: today, minutes: Number(minutes), category };
}

function addEntry(entries, entry) {
  return [...entries, entry];
}

function totalsByCategory(entries) {
  const totals = {};
  for (const e of entries) {
    totals[e.category] = (totals[e.category] ?? 0) + e.minutes;
  }
  return totals;
}
`,
          after: 'That’s your whole core, and you checked it without a file, a terminal or a screen. That’s the payoff of keeping it pure.',
        },
      },
      {
        check: {
          ask: 'Why does addEntry return a new list instead of pushing into the one it was given?',
          replies: ['Pushing is not allowed in JavaScript', 'The caller’s list stays unchanged, so there is no hidden side effect', 'It runs faster', 'New lists use less memory'],
          right: 1,
          why: 'Changing a list you were lent is a side effect the caller never agreed to. A new list keeps the function pure, which keeps it easy to check.',
        },
      },
      {
        say: 'Now the edge. The storage module reads and writes one JSON file. JSON is plain text for lists and objects.',
        board: {
          title: 'storage.mjs',
          code: `import { readFileSync, writeFileSync,
  existsSync } from 'node:fs';

const FILE = 'entries.json';
export function loadEntries() {
  if (!existsSync(FILE)) return [];
  return JSON.parse(readFileSync(FILE, 'utf8'));
}
export function saveEntries(entries) {
  writeFileSync(FILE, JSON.stringify(entries));
}`,
        },
      },
      { say: 'No file yet means an empty list. stringify turns a list into text; parse turns it back. JSON.stringify makes text of the list; JSON.parse reverses it.' },
      {
        say: 'The last module reads what was typed. Node keeps it in process.argv.',
        board: {
          title: 'cli.mjs (the shape)',
          code: `const args = process.argv.slice(2);
const [command, ...words] = args;

if (command === 'add') {
  // parse, add, save, say "Saved."
} else if (command === 'totals') {
  // load, total, print
} else {
  console.log('Use: add 45 study | totals');
}`,
        },
      },
      { say: 'In process.argv the first two items are Node and your file, so slice(2) leaves your words. The first word is the command, and ...words keeps the rest.' },
      { say: 'The CLI does three things only: read the words, call the core, print. No arithmetic, no rules. All the thinking stays in the pure modules.' },
      {
        check: {
          ask: 'You run node cli.mjs add 45 study. In process.argv, where is the word add?',
          replies: ['Index 0', 'Index 1', 'Index 2', 'Index 3'],
          right: 2,
          why: 'Index 0 is the path to Node and index 1 is your script, cli.mjs. Your own words start at index 2, which is why the code uses slice(2).',
        },
      },
      { say: 'Commit as you go: after the core, after storage, after the CLI. And list entries.json in a file called .gitignore, so your log is never published.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why do we build the pure core first and the file and terminal last? Explain it as you would to a teammate.',
          look: ['pure', 'check', 'easy', 'edge', 'thin', 'small steps'],
          model: 'The pure core only turns inputs into answers, so you can check it with no file or screen, and bugs are easy to find. The edge is thin because it only reads, calls the core and prints. Building in small checked steps means something always works.',
        },
      },
      { say: 'Next time: you’ll review your own tool like a stranger, handle bad input, and add the first feature the safe way.' },
    ],
    recap: [
      'Build the pure core first and check it against your examples.',
      'The edge is thin: storage reads and writes one file, the CLI reads words, calls the core and prints.',
      'addEntry returns a new list; parseEntry is told today instead of reading the clock.',
      'Keep your data file out of git with .gitignore, and commit after each working step.',
    ],
    words: [
      { term: 'JSON', means: 'A plain-text format for lists and objects that nearly every language can read and write.' },
      { term: 'process.argv', means: 'The list of words typed on the command line when a Node program was started.' },
      { term: 'spread', means: 'The three dots, [...list], which copy a list’s items into a new list.' },
      { term: '.gitignore', means: 'A file listing names that git must never save, such as private data files.' },
      { term: 'tally', means: 'A running total kept for each category as you go through a list.' },
    ],
    homework: {
      deed: 'Build my tracker: four files, run it, log three real entries, commit',
      how: '1. In your tracker folder make entries.mjs, report.mjs, storage.mjs and cli.mjs from today’s boards. Type them; don’t paste. Add this to entries.mjs too:\nexport function dateString(d) { const mm = String(d.getMonth() + 1).padStart(2, "0"); const dd = String(d.getDate()).padStart(2, "0"); return d.getFullYear() + "-" + mm + "-" + dd; }\n2. Make cli.mjs: import { parseEntry, addEntry, dateString } from "./entries.mjs"; import { totalsByCategory } from "./report.mjs"; import { loadEntries, saveEntries } from "./storage.mjs"; then the shape from the board, with add doing: const entry = parseEntry(words.join(" "), dateString(new Date())); saveEntries(addEntry(loadEntries(), entry)); console.log("Saved: " + entry.minutes + " min of " + entry.category); and totals doing console.log(totalsByCategory(loadEntries())).\n3. Make a file called .gitignore containing one line: entries.json\n4. Run: node cli.mjs add 45 study, then two more entries of your own, then node cli.mjs totals. Compare with the answers you worked out by hand.\n5. Run git init if needed, then git add . and git commit -m "Add the tracker core and command line". Check git status shows no entries.json.',
      link: 'https://nodejs.org/api/fs.html',
    },
  },

  // ───────────────────────────────────────────── 16
  {
    id: 'se201-16',
    title: 'Review and Improve Your Tracker',
    minutes: 14,
    goals: [
      'Review your own project with the checklist from this class',
      'Make bad input fail clearly in the pure core',
      'Add a this-week feature in small steps, passing today in',
    ],
    steps: [
      {
        say: 'You have a working tool. Today you do what professionals do after “it works”: review it, then make it better in small steps.',
        board: {
          title: 'Review and Improve Your Tracker',
          lines: [
            'SE 201 · Your Project, step 3 of 4',
            'Review it with the checklist',
            'Bad input: fail clearly',
            'A new feature, passing today in',
          ],
        },
      },
      {
        say: 'Start with the checklist. It’s the whole class in five questions. Read your own code like a stranger would.',
        board: {
          title: 'The checklist',
          lines: [
            'Names: does each say what it holds?',
            'One job a function? Any “and” in what it does?',
            'Magic numbers, or a rule written twice?',
            'Pure core and thin edge, or mixed together?',
            'Hidden shared state, or long argument lists?',
          ],
        },
      },
      { say: 'Write down what you find. A fair review of your own first version usually turns up three or four things. Fix the worst first, one commit each.' },
      { say: 'One thing nearly every first version has: it trusts its input. Try add abc study. parseEntry gives minutes: NaN, and a junk entry gets saved.' },
      { say: 'NaN means “not a number”. In the file it becomes null, and your totals quietly skip it. Try add 45 with no category, too.' },
      { say: 'That one saves a category named undefined. Neither bad entry raises any error, which is why checking input matters.' },
      {
        say: 'The fix goes in the pure core. parseEntry checks, and answers plainly: a good entry, or an error message.',
        board: {
          title: 'parseEntry, with checks',
          lines: [
            'parseEntry("45 study", today)',
            '  → { ok: true, entry: { … } }',
            'parseEntry("abc study", today)',
            '  → { ok: false, error: "Minutes must be a number" }',
          ],
        },
      },
      { say: 'Returning { ok, … } gives callers one steady shape, as in lesson seven. No half-valid entries. The edge decides how to show the error.' },
      {
        check: {
          ask: 'Why check the input in parseEntry, in the core, rather than in cli.mjs?',
          replies: ['The core is pure, so the rule is easy to check and any front end can reuse it', 'The CLI cannot print errors', 'JavaScript requires it', 'It makes the program shorter'],
          right: 0,
          why: 'A rule in the pure core can be checked by calling the function with examples. If you later add a web page, it gets the same rule for free.',
        },
      },
      { say: 'Two tools for the exercise. /^\\d+$/.test(x) is true only when x is all digits. And text.trim().split(/\\s+/) splits on runs of spaces after trimming.' },
      {
        code: {
          title: 'Input That Fails Clearly',
          kind: 'js',
          prompt: 'Make `parseEntry(text, today)` check its input.\n\nIt returns `{ ok: true, entry }` where `entry` is `{ date: today, minutes, category }`, with minutes a number and the category in lower case. It returns `{ ok: false, error }` (a message in words) when the text is not exactly two words, or the first word is not a whole number of 1 or more. Extra spaces around and between words are fine.',
          starter: `function parseEntry(text, today) {
  const [minutes, category] = text.split(' ');
  return { date: today, minutes: Number(minutes), category };
}
`,
          tests: [
            { name: 'a good entry', run: "parseEntry('45 Study', '2025-03-10')", expect: { ok: true, entry: { date: '2025-03-10', minutes: 45, category: 'study' } } },
            { name: 'extra spaces are fine', run: "parseEntry('  30   read ', '2025-03-10').entry.minutes", expect: 30 },
            { name: 'letters instead of minutes fail', run: "parseEntry('abc study', '2025-03-10').ok", expect: false },
            { name: 'zero fails', run: "parseEntry('0 gym', '2025-03-10').ok", expect: false },
            { name: 'a negative number fails', run: "parseEntry('-5 gym', '2025-03-10').ok", expect: false },
            { name: 'a fraction fails', run: "parseEntry('2.5 gym', '2025-03-10').ok", expect: false },
            { name: 'a missing category fails', run: "parseEntry('45', '2025-03-10').ok", expect: false },
            { name: 'nothing at all fails', run: "parseEntry('', '2025-03-10').ok", expect: false },
            { name: 'a failure explains itself in words', run: "typeof parseEntry('abc study', '2025-03-10').error", expect: 'string' },
          ],
          hints: [
            'Start with `const words = text.trim().split(/\\s+/);` and `if (words.length !== 2) { return { ok: false, error: "Write it like: 45 study" }; }`.',
            'Then `const [minutesText, category] = words;` and check `if (!/^\\d+$/.test(minutesText) || Number(minutesText) < 1)` — return an error about minutes.',
            'Finally return `{ ok: true, entry: { date: today, minutes: Number(minutesText), category: category.toLowerCase() } }`.',
          ],
          solution: `function parseEntry(text, today) {
  const words = text.trim().split(/\\s+/);
  if (words.length !== 2) {
    return { ok: false, error: 'Write it like: 45 study' };
  }
  const [minutesText, category] = words;
  if (!/^\\d+$/.test(minutesText) || Number(minutesText) < 1) {
    return { ok: false, error: 'Minutes must be a whole number above 0.' };
  }
  return {
    ok: true,
    entry: { date: today, minutes: Number(minutesText), category: category.toLowerCase() },
  };
}
`,
          after: 'Now a typo can’t poison your file. In cli.mjs, check parsed.ok: print parsed.error and stop if it’s false, and save only when it’s true.',
        },
      },
      { say: 'Second improvement: totals for this week only. It’s a new feature, so you do it after the cleanups and never in the same commit, as in lesson eleven.' },
      {
        say: 'Another pure function, with the date handed in.',
        board: {
          title: 'entriesSince (report.mjs)',
          code: `export function entriesSince(entries, start) {
  return entries.filter((e) => e.date >= start);
}`,
        },
      },
      { say: 'Dates written year-month-day compare correctly as plain text, so >= just works. That’s why the file stores 2025-03-08, not 3/8/25.' },
      {
        say: 'And the start of the week, six days before today.',
        board: {
          title: 'weekStart (entries.mjs)',
          code: `export function weekStart(today) {
  const [y, m, d] =
    today.split('-').map(Number);
  return dateString(new Date(y, m - 1, d - 6));
}`,
        },
      },
      { say: 'Date rolls over for you: day −2 of March becomes the end of February. And beware toISOString: it gives the UTC date, which late at night is tomorrow.' },
      {
        solve: {
          title: 'Which entries are in the week?',
          prompt: 'Today is 2025-03-08, so “this week” starts on 2025-03-02. Entries are dated 2025-02-28, 2025-03-01, 2025-03-02, 2025-03-05 and 2025-03-08. How many does `entriesSince(entries, "2025-03-02")` keep?',
          answer: 3,
          hints: [
            'An entry is kept when its date is the start date or later.',
            '2025-02-28 and 2025-03-01 are earlier than 2025-03-02, so they are dropped.',
            'The kept ones are 2025-03-02, 2025-03-05 and 2025-03-08.',
          ],
          solution: 'The filter keeps dates greater than or equal to 2025-03-02. February 28 and March 1 are earlier, so they go. March 2, March 5 and March 8 stay: 3 entries.',
          after: 'Notice the start date is passed in. That’s how you can check this feature with a made-up “today” and always know the answer.',
        },
      },
      {
        check: {
          ask: 'Which pair of dates sorts correctly when compared as plain text?',
          replies: ['3/8/25 and 12/1/24', 'March 8 and December 1', '8-3-25 and 1-12-24', '2025-03-08 and 2024-12-01'],
          right: 3,
          why: 'Year first, then month, then day, each with the same number of digits: the text order is the time order. The other forms put the biggest unit last or use varying lengths.',
        },
      },
      { say: 'The last review step is a person. Ask a friend or classmate to read your code for five minutes and say what confused them, without your help.' },
      { say: 'Don’t defend. Write down every place they stumbled. Each one is a name or comment to fix. That’s a code review, and you’ve now sat in both chairs.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three things in your tracker you will change first, in order, and why.',
          example: '1. Validate input, because one typo would break every total. 2. Rename so_far to runningTotal. 3. Add the this-week command.',
        },
      },
      { say: 'Next time is the last step: finish it, publish it, and learn to tell its story.' },
    ],
    recap: [
      'Review your own code with the class checklist: names, one job, magic numbers, core and edge, hidden state.',
      'Check input in the pure core, and answer with one steady shape: { ok: true, entry } or { ok: false, error }.',
      'Add features after the cleanups, in their own commits, with today passed in.',
      'Ask a real person to read it for five minutes and write down where they stumble.',
    ],
    words: [
      { term: 'validation', means: 'Checking that input is acceptable before using it, and saying clearly when it is not.' },
      { term: 'NaN', means: '“Not a number”: what JavaScript gives for a maths result that makes no sense, such as Number("abc").' },
      { term: 'filter', means: 'An array method that keeps only the items for which a test is true.' },
      { term: 'UTC', means: 'The world’s common reference time. Its date can differ from your local date.' },
      { term: 'self-review', means: 'Reading your own work as a stranger would, with a checklist, before others see it.' },
    ],
    homework: {
      deed: 'Review my tracker, fix two things, add validation and a week command',
      how: '1. Run the five checklist questions over your own code and write down what you find.\n2. Fix two things from your list. Make each its own git commit, with a message that says what and why.\n3. Replace parseEntry with the validating version. Change cli.mjs to print parsed.error and stop when parsed.ok is false, and to save and report parsed.entry otherwise. Commit it on its own. Try add abc study, add 0 gym and add 45 and confirm nothing is saved.\n4. Add entriesSince to report.mjs and weekStart to entries.mjs. Import both in cli.mjs and add a week command that prints totalsByCategory(entriesSince(loadEntries(), weekStart(dateString(new Date())))). Commit.\n5. If you have time, or tomorrow: ask someone to read your code for five minutes without help from you. Write down where they stumbled and fix one place.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter',
    },
  },

  // ───────────────────────────────────────────── 17
  {
    id: 'se201-17',
    title: 'Finish, Show and Tell',
    minutes: 13,
    goals: [
      'Write a README that lets a stranger run your project',
      'Publish it to GitHub without publishing anything private',
      'Describe it on a résumé and in an interview, truthfully',
    ],
    steps: [
      {
        say: 'Last step: finishing. A project that works only on your laptop is half done. Finished means a stranger can find it, run it and see what you decided.',
        board: {
          title: 'Finish, Show and Tell',
          lines: [
            'SE 201 · Your Project, step 4 of 4',
            'A README for a stranger',
            'Publish to GitHub, safely',
            'A résumé line and an interview story',
          ],
        },
      },
      { say: 'Start with the README, the project’s front page. Open it as a stranger: what is this, how do I run it, and what will I see?' },
      {
        say: 'Here’s a short one for the tracker.',
        board: {
          title: 'README.md',
          code: `# Tracker
Log minutes spent on anything. See totals.

    node cli.mjs add 45 study
    node cli.mjs totals
    { study: 45 }

Not done yet: charts, goals.`,
        },
      },
      { say: 'Add two honest parts. What’s not done yet, and a sentence or two on a design choice you made. The choices are what employers like to hear about.' },
      { say: 'Next, publish. First check what you’re about to share: no passwords, no keys, no personal data. Your entries.json is personal, so .gitignore lists it.' },
      {
        say: 'Here’s the whole path to GitHub.',
        board: {
          title: 'Publishing',
          code: `git status               # what will be saved?
git add .
git commit -m "Add README"
git branch -M main
# github.com: New repository, named tracker
git remote add origin <address GitHub shows>
git push -u origin main`,
        },
      },
      { say: 'Run git status first, every time, and read the list. If entries.json is there, stop and fix .gitignore. Once published, it’s hard to take back.' },
      {
        check: {
          ask: 'What should you check before pushing a project to GitHub?',
          replies: ['Nothing, because git keeps secrets safe', 'That every line has a comment', 'That no private data or keys are among the files, using git status', 'That the project has many files'],
          right: 2,
          why: 'Anything you push can be seen, and kept, by others. git status shows what is about to be saved, so you can catch a private file before it leaves your computer.',
        },
      },
      {
        say: 'Now the résumé. Employers skim. One strong line beats a paragraph: a verb, what you built, how it’s built, and where to see it.',
        board: {
          title: 'One résumé line',
          lines: [
            'Weak: “Made a tracker app.”',
            'Better: “Built a command-line study tracker in Node,',
            'split into pure modules with input validation,',
            'published on GitHub with a README.”',
          ],
        },
      },
      { say: 'Claim only what’s true. “Used it daily for three weeks” is a strong line, if it’s true. Never invent numbers: interviewers ask.' },
      {
        say: 'In an interview someone will say, “Tell me about a project.” Use a simple shape.',
        board: {
          title: 'Your project story',
          lines: [
            'Problem: I wanted to see where my week went',
            'Choice: a pure core, so I could check the math alone',
            'Mistake: bad input saved junk entries, so I added validation',
            'Next: automatic tests, then a web page',
          ],
        },
      },
      {
        check: {
          ask: 'In an interview, which answer about your project is strongest?',
          replies: ['It was easy.', 'I kept the math pure to check it alone, and fixed bad input saving junk.', 'I copied it from a tutorial.', 'I don’t remember the details.'],
          right: 1,
          why: 'It names a design choice, a real problem and a fix. Specific stories are believable, and they show you understand what you built.',
        },
      },
      { say: 'A portfolio is just links: the repository with its README. Pin it on your GitHub profile. Two good small projects show more than ten abandoned ones.' },
      { say: 'What next? SE 202, testing, turns your examples into automatic checks. SE 203 asks what users need. SE 301 is teamwork, where all this matters most.' },
      { pause: PAUSE },
      { say: 'Practice first on the page and the line. Start with the top of your README.' },
      {
        code: {
          title: 'The Top of the README',
          kind: 'write',
          prompt: 'Write the top of the tracker’s README, 30 to 110 words: a heading with the name, one sentence on what it does, the two commands to try, and a short “Not done yet” line.',
          starter: 'My project.',
          tests: [
            { name: '30 to 110 words', words: [30, 110] },
            { name: 'starts with a heading', uses: '^#\\s+\\S' },
            { name: 'shows the add command', uses: 'node cli\\.mjs add' },
            { name: 'shows the totals command', uses: 'node cli\\.mjs totals' },
            { name: 'says what is not done yet', uses: '\\b(not done|not yet|later|next)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with `# Tracker` (or your own name) on a line by itself, then one sentence about what it does.',
            'Show how to try it: `node cli.mjs add 45 study` and `node cli.mjs totals`, each on its own line.',
            'Finish with “Not done yet:” and one or two honest items.',
          ],
          solution: '# Tracker\n\nLog the minutes you spend on anything, such as study, gym or reading, and see your totals by category. It runs in Node from the terminal and keeps your log in a file on your own computer.\n\nTry it:\n\nnode cli.mjs add 45 study\nnode cli.mjs totals\n\nNot done yet: totals for this week only, and charts.',
          review: 'Look for: a heading, a one-sentence purpose a stranger understands, the commands to copy, and an honest not-done line.',
          after: 'A stranger could run that in a minute. That’s what a README is for.',
        },
      },
      {
        code: {
          title: 'One Résumé Line',
          kind: 'write',
          prompt: 'Write one résumé line for the tracker, 15 to 40 words. Start with a verb, say what it is and how it is built, and say where it can be seen. Invent no numbers.',
          starter: 'Made a thing.',
          tests: [
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'starts with a strong verb', uses: '^(Built|Created|Designed|Developed|Wrote|Implemented|Published)\\b' },
            { name: 'names Node', uses: '\\bNode\\b' },
            { name: 'says how it is built', uses: '\\b(modules?|validation|pure|tested|tests)\\b', flags: 'i' },
            { name: 'says where to see it', uses: '\\b(GitHub|README)\\b', flags: 'i' },
            { name: 'no invented numbers', lacks: '\\d+\\s*%|\\b\\d+\\s+(users|downloads|customers)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb in the past tense: Built, Designed or Created.',
            'Say what it is: “a command-line tracker in Node”, and how: “split into modules, with input validation”.',
            'End with where it lives: “published on GitHub with a README.”',
          ],
          solution: 'Built a command-line tracker in Node that logs and totals my study time, split into pure modules with input validation, and published it on GitHub with a README.',
          review: 'Look for: a strong first verb, a true description of what it is and how it is built, a place to see it, and no made-up numbers.',
          after: 'One line, all true, all checkable. If an interviewer asks about any word in it, you have a story.',
        },
      },
      {
        explain: {
          ask: 'Tell your tracker project the way you would in an interview: the problem, a choice you made, a mistake, and what comes next.',
          look: ['problem', 'choice', 'pure', 'mistake', 'next', 'learned'],
          model: 'I wanted to see where my week went, so I built a small command-line tracker. I kept the math in pure modules so I could check it without a file or screen. Bad input once saved junk entries, so I added validation. Next I want automatic tests and a web page.',
        },
      },
      { say: 'You designed, built, reviewed and published a real thing. That’s software design: not a pile of rules, but a way of making code people can change.' },
    ],
    recap: [
      'A README tells a stranger what it is, how to run it, shows an example and says what isn’t done.',
      'Run git status before every push, and keep personal data and keys out of the repository.',
      'A résumé line: a verb, what you built, how it’s built, where to see it, and nothing invented.',
      'Tell the project as a story: problem, choice, mistake, next step.',
    ],
    words: [
      { term: 'repository', means: 'A project’s folder with its full history, kept by git, often hosted on GitHub.' },
      { term: 'push', means: 'Sending your commits from your computer to a repository on GitHub.' },
      { term: 'portfolio', means: 'A few links to real work that show what you can do.' },
      { term: 'résumé', means: 'A one-page summary of your experience and projects, for employers.' },
      { term: 'remote', means: 'A copy of the repository kept elsewhere, such as the one on GitHub, named origin.' },
    ],
    homework: {
      deed: 'Publish my tracker on GitHub with a README, a résumé line and my story',
      how: '1. Write README.md: a heading, one sentence on what it does, the commands to run it with an example, a short “Not done yet”, and two sentences on a design choice you made.\n2. Run git status. Confirm entries.json is NOT listed, and that no passwords, keys or personal data are in any file. Fix .gitignore first if needed. Then run git log --all --stat -- entries.json: it must print nothing. If it prints a commit, the file is already in your history, so stop and ask someone before you push.\n3. Create a free GitHub account if you have none, make a new empty repository named tracker (leave the “Add a README” box unticked, since you already have one), and follow the commands GitHub shows to push.\n4. Open the repository in your browser, as a stranger would, and check the README looks right.\n5. Write one résumé line for it, true and without invented numbers.\n6. Write four sentences telling it as a story (problem, choice, mistake, next), then say it aloud once to a friend or record yourself on your phone.',
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
    },
  },
];

export const EXAM = [
  { ask: 'A variable `d` holds how many days are left before a lease ends. Which name serves the next reader best?', replies: ['days', 'daysUntilLeaseEnds', 'leaseEndDateString', 'd2'], right: 1, why: 'It says what it holds and in what unit. “days” alone leaves out days until what, and the others are vague or wrong.' },
  { ask: 'You are naming a function that emails a guest their receipt. Which name follows the class’s advice?', replies: ['receipt()', 'receiptData()', 'isReceipt()', 'sendReceipt()'], right: 3, why: 'Functions do things, so they get verbs. isReceipt reads like a yes-or-no question, and the others are nouns.' },
  { ask: '`function checkout(cart) { const total = sum(cart); saveOrder(cart); emailUser(cart); return total; }` What makes the total easiest to test by itself?', replies: ['Put the total in a pure function of its own, called by checkout', 'Add a comment above the line that works out the total', 'Rename checkout to checkoutAndEmail so the name is honest', 'Move emailUser to the top so it runs first'], right: 0, why: 'A pure total function can be checked with no saving or emailing; the side effects stay at the edge, in checkout.' },
  { ask: 'A function returns a price and also writes that price to a log file. How would you describe it?', replies: ['Pure, since it returns a value', 'Impure only when the log file grows large', 'Not pure: writing the log is a side effect', 'Pure, as long as the price is always right'], right: 2, why: 'A pure function changes nothing outside itself. Writing to a file is a side effect, whatever it returns.' },
  { ask: 'You wrote a ten-line address check once, and now a second form needs the same check. What does the rule of three suggest?', replies: ['Pull it into a shared helper right away, before you copy it', 'Rewrite both forms so neither one needs the check', 'Copy it for now, and pull the copies together the third time', 'Never share it, since two forms should never share code'], right: 2, why: 'The rule of three: write it, notice it, and pull it together the third time, once you know what really repeats.' },
  { ask: 'reports.js reads `billing.internalCache.rows` straight out of the billing module. What is the risk?', replies: ['If billing changes its insides, reports breaks: high coupling', 'It makes billing.js less cohesive than before', 'None, as long as the tests pass today', 'It runs slower than calling an exported function'], right: 0, why: 'Leaning on another module’s private insides is high coupling: billing can no longer change them without breaking reports.' },
  { ask: 'You write a late-fee module with one main function and four helpers. What should it export?', replies: ['Every function, so other code can reuse them', 'Nothing; others should copy what they need', 'Only the helpers, not the main function', 'Only lateFee, keeping the helpers private'], right: 3, why: 'Keep the public interface small. Private helpers stay free to change without breaking anyone else.' },
  { ask: 'Which of these changes is a refactoring?', replies: ['Raising the late fee from $50 to $60', 'Renaming `calc` to `monthlyRent` everywhere it is used', 'Adding a new discount for students', 'Fixing a total that came out wrong for zero nights'], right: 1, why: 'Refactoring changes the shape of code, never what it does. A rename keeps every answer the same; the others change behavior.' },
  { ask: 'You want to refactor a pricing function that has no tests. What should you do first?', replies: ['Record its answers for several inputs, to compare after each step', 'Rewrite it from scratch in one go, then try it out', 'Fix its behavior while you are in there, to save time', 'Delete the old version so that nobody calls it'], right: 0, why: 'Recorded answers are a safety net: after each small step you compare, and you know at once if something changed.' },
  { ask: 'An if / else ladder was replaced by `const FEE = { cat: 25, dog: 40 };`. What does `FEE[type] ?? 0` give when type is \'fish\'?', replies: ['undefined', 'An error is thrown', '0', '25'], right: 2, why: 'FEE.fish is undefined, and ?? gives its right side when the left is undefined or null, so the answer is 0.' },
  { ask: 'When you flatten nested if statements into guard clauses, why must the guards keep their original order?', replies: ['So the function stays the same length as before', 'Because JavaScript runs if statements out of order otherwise', 'So the editor can fold all the guards together', 'An earlier guard may settle inputs that a later one also matches'], right: 3, why: 'Guards leave early. Swap two, and an input both would catch now gets the other answer, so behavior changes.' },
  { ask: '`function fee(days) { if (days <= 0) return 0; if (days > 30) return 100; return days * 2; }` What does fee(31) return?', replies: ['62', '100', '0', '60'], right: 1, why: '31 passes the first guard, then days > 30 is true, so it returns 100 before the last line is reached.' },
  { ask: '`book(guest, 3, true, false, \'EUR\')` keeps getting called with its values mixed up. What is the best change?', replies: ['Add a comment that explains each argument', 'Make every argument a global variable', 'Take one options object, like book({ guest, nights: 3, currency })', 'Split it into five functions, one per argument'], right: 2, why: 'Named values in one options object read like a form, and a swapped value can no longer slip by unnoticed.' },
  { ask: '`render(report, true)` prints a short summary when true and the full report when false. What does the class suggest?', replies: ['Two functions: renderSummary and renderFull', 'Rename the flag to x so the call is shorter', 'Add a third value for a medium-length report', 'Keep it, since one function is always simpler'], right: 0, why: 'A flag that switches between two jobs means two functions, each with a name that says what it does.' },
  { ask: '`function top3(list) { return list.sort(byScore).slice(0, 3); }` What is wrong with it?', replies: ['It returns four items instead of three', 'It reorders the caller’s list, since sort works in place', 'slice changes the original list as well', 'sort cannot be given a function'], right: 1, why: 'sort changes the array it is called on. Sort a copy, [...list], so the caller’s data is left alone.' },
  { ask: '`let count = 0; function next() { count++; return count; }` Two parts of an app both call next(). Why might one get a surprise?', replies: ['next() always returns 1', 'count is reset on every call', 'next() is a pure function', 'Each answer depends on every earlier call, from anywhere'], right: 3, why: 'count is hidden state shared by everyone. What you get back depends on what other code ran before you.' },
  { ask: 'A line sets `GRACE = 5`, and you wonder why it is 5 and not 7. Where is the best place to look first?', replies: ['git blame on that line, then the commit message it points to', 'Change it to 7 and wait to see who complains', 'Search the web for common grace periods', 'Delete the constant and type the number in each place'], right: 0, why: 'Blame shows the commit that last changed the line, and its message should say why it is the way it is.' },
  { ask: 'What should a JSDoc comment above `lateFee(rent, daysLate)` tell a reader?', replies: ['Who wrote it and on what day', 'Each line of the function, said again in words', 'What goes in, in what units, and what comes back', 'Every file that imports it'], right: 2, why: 'JSDoc describes the inputs, their units and the output, so a caller can use it without reading the body.' },
  { ask: 'A cleanup takes 6 hours. Without it each billing change takes 5 hours; with it, 2. Four changes are planned. Is it worth it?', replies: ['No: 6 hours is more than any single change', 'No: it only pays off after ten changes', 'Only if the manager writes the code', 'Yes: 14 hours in all, against 20 without it'], right: 3, why: 'Without: 4 × 5 = 20 hours. With: 6 + 4 × 2 = 14 hours. The cleanup saves 6 hours over the four changes.' },
  { ask: 'parseEntry is given "abc" where minutes should be. Which answer fits the class’s advice for the pure core?', replies: ['Return NaN and let the caller notice', 'Return { ok: false, error } with a clear message about minutes', 'Print an error and exit the program from inside it', 'Save the entry anyway and fix it later'], right: 1, why: 'Check input in the core and answer with one steady shape. The core stays pure, and any front end can show the error.' },
];
