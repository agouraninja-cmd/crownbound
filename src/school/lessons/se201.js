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
];
