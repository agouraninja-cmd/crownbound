// CS 201 — Data Structures. Professor Iris Calder, the Ivy Room (upstairs).
// Needs CS 101: variables, if / else, loops and functions are known; arrays
// are revisited from the start and every newer piece of syntax (arrow
// functions, spread, ??, destructuring, classes) is explained where it first
// appears. The shape of a lesson is in ./index.js.

export const CS201 = [
  // ───────────────────────────────────────────── 1
  {
    id: 'cs201-1',
    title: 'Arrays in Depth',
    minutes: 15,
    goals: [
      'Add and remove items with push, pop, shift, unshift, slice and splice',
      'Transform lists with map, filter, find and reduce',
      'Sort numbers correctly with a compare function',
    ],
    steps: [
      {
        say: 'Welcome to the Ivy Room. I’m Professor Calder. This whole class is about one question: where should your data live?',
        board: {
          title: 'Arrays in Depth',
          lines: [
            'CS 201 · Data Structures',
            'A data structure: a way to organize information',
            'Today: arrays — ordered lists',
            'Add, remove, transform, sort',
          ],
        },
      },
      { say: 'A data structure is a way of organizing information so a program can use it well. You already know one: the array.' },
      { say: 'In CS 101 you used arrays as simple lists. Today we learn to use them fluently, the way working programmers do.' },
      { say: 'An array is an ordered list. Each item has an index, starting at 0. Order is the whole point: first, second, third.' },
      {
        say: 'Four methods, two ends. push and pop work at the end. unshift and shift work at the front.',
        board: {
          title: 'Adding and removing',
          code: `const line = ['Ava', 'Ben'];
line.push('Cy');     // end:   Ava Ben Cy
line.pop();          // takes Cy off the end
line.unshift('Zoe'); // front: Zoe Ava Ben
line.shift();        // takes Zoe off the front`,
        },
      },
      { say: 'pop and shift also give back the item they removed, so you can keep it: const next = line.shift();' },
      { say: 'Hold on to those four. In lesson four they become stacks and queues.' },
      {
        say: 'slice and splice: one letter apart, very different. slice copies out a piece and leaves the array alone.',
        board: {
          title: 'slice copies, splice cuts',
          code: `const units = ['1A', '1B', '2A', '2B'];
units.slice(1, 3);  // ['1B', '2A'] — a copy
// units is unchanged

units.splice(1, 2); // removes '1B' and '2A'
// units is now ['1A', '2B']`,
        },
      },
      { say: 'splice changes the array itself: from index 1, remove 2 items. Changing a thing in place like that is called mutating.' },
      { say: 'slice(1, 3) means from index 1 up to, but not including, index 3. That “not including the end” rule is common across JavaScript.' },
      {
        check: {
          ask: 'You want the first three comps for a summary, without changing the original list. Which do you use?',
          replies: ['comps.splice(0, 3)', 'comps.slice(0, 3)', 'comps.pop(3)', 'comps.shift(3)'],
          right: 1,
          why: 'slice copies and leaves comps untouched. splice would cut those three OUT of comps — a nasty surprise for any other code still using that list.',
        },
      },
      { say: 'Now the methods that changed how JavaScript is written. Each one takes a small function and runs it on the items for you.' },
      {
        say: 'First, a reminder from CS 101: the arrow function. Inputs on the left, the answer on the right, and the return is automatic.',
        board: {
          title: 'Arrow functions',
          code: `function double(n) {
  return n * 2;
}

const double2 = (n) => n * 2;
// the same thing, shorter`,
        },
      },
      {
        say: 'map changes every item. filter keeps the items that pass a test. find gives back the first item that passes.',
        board: {
          title: 'map · filter · find',
          code: `const rents = [1200, 950, 1800];

rents.map((r) => r + 100);
// [1300, 1050, 1900]  every item changed
rents.filter((r) => r >= 1000);
// [1200, 1800]  only the items that pass
rents.find((r) => r < 1000);
// 950  the FIRST item that passes`,
        },
      },
      { say: 'None of these three touch the original. They hand you something new. rents is still the same three numbers.' },
      { say: 'If you’ve written loops that count, filter or find the biggest, these are the same patterns — packaged, named and tested for you.' },
      {
        say: 'reduce boils a whole list down to one value. You give it a function for the running total, and a starting value.',
        board: {
          title: 'reduce: many into one',
          code: `const total = rents.reduce(
  (sum, r) => sum + r,
  0
);
// sum: 0 → 1200 → 2150 → 3950
// total is 3950`,
        },
      },
      { say: 'The function gets two things: the total so far, and the next item. Whatever it returns becomes the new total so far.' },
      { say: 'Always give the starting value — that 0 at the end. Without it, reduce on an empty list throws an error.' },
      {
        check: {
          ask: 'From an array of units, which gives you a list of just the vacant ones?',
          replies: ['units.map(...)', 'units.filter(...)', 'units.find(...)', 'units.reduce(...)'],
          right: 1,
          why: 'filter keeps every item that passes a test and gives back a list. find stops at the first match, map changes every item, reduce boils everything down to one value.',
        },
      },
      {
        code: {
          title: 'Rents, One Line Each',
          kind: 'js',
          prompt: 'Using array methods — no `for` loops this time — make four values from `rents`:\n\n`raised` — every rent plus `100`.\n`big` — only the rents of `1200` or more.\n`total` — all the rents added up.\n`firstCheap` — the first rent under `1000`.\n\nDo not change `rents` itself.',
          starter: `const rents = [1200, 950, 1800, 1400, 700];

// every rent plus 100 (map)
const raised = [];

// only the rents of 1200 or more (filter)
const big = [];

// all the rents added up (reduce, starting at 0)
const total = 0;

// the first rent under 1000 (find)
const firstCheap = 0;
`,
          tests: [
            { name: 'raised: every rent plus 100', run: 'raised', expect: [1300, 1050, 1900, 1500, 800] },
            { name: 'big: the rents of 1200 or more', run: 'big', expect: [1200, 1800, 1400] },
            { name: 'total: 6050', run: 'total', expect: 6050 },
            { name: 'firstCheap: 950', run: 'firstCheap', expect: 950 },
            { name: 'rents is unchanged', run: 'rents', expect: [1200, 950, 1800, 1400, 700] },
            { name: 'it uses map, filter, reduce and find', uses: '^(?=[\\s\\S]*\\.map\\()(?=[\\s\\S]*\\.filter\\()(?=[\\s\\S]*\\.reduce\\()(?=[\\s\\S]*\\.find\\()' },
          ],
          hints: [
            '`map`, `filter` and `find` each take a small arrow function, like `rents.map((r) => r + 100)`.',
            '`filter` and `find` take a test that gives `true` or `false`: `(r) => r >= 1200` and `(r) => r < 1000`.',
            '`const total = rents.reduce((sum, r) => sum + r, 0);` — the `0` at the end is the starting total.',
          ],
          solution: `const rents = [1200, 950, 1800, 1400, 700];

const raised = rents.map((r) => r + 100);
const big = rents.filter((r) => r >= 1200);
const total = rents.reduce((sum, r) => sum + r, 0);
const firstCheap = rents.find((r) => r < 1000);
`,
          after: 'Four jobs, four lines, and rents is untouched. This is how most modern JavaScript handles lists.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Last one today, and it has a famous trap. Sorting.',
        board: {
          title: 'The sort trap',
          code: `[10, 9, 100].sort();
// [10, 100, 9]  — what?!

[10, 9, 100].sort((a, b) => a - b);
// [9, 10, 100]  — numbers, low to high`,
        },
      },
      { say: 'By default, sort compares items as text. As text, “100” comes before “9”, the same way “apple” comes before “b”.' },
      { say: 'To sort numbers, give sort a compare function. It gets two items, a and b, and returns a number.' },
      { say: 'Negative means a goes first. Positive means b goes first. So a - b sorts low to high, and b - a sorts high to low.' },
      { say: 'One more catch: sort mutates. It reorders the array itself. To keep the original, sort a copy instead.' },
      { say: 'The quickest copy is spread: [...prices]. The three dots unpack the items into a brand-new array.' },
      {
        check: {
          ask: 'prices.sort((a, b) => b - a) — what order do you get?',
          replies: ['Lowest first', 'Highest first', 'Alphabetical', 'The order they were added'],
          right: 1,
          why: 'b - a is positive when b is bigger, so bigger items move ahead: highest first. Swap it to a - b for lowest first.',
        },
      },
      {
        code: {
          title: 'Fix the Sort',
          kind: 'js',
          prompt: 'This code tries to sort comp prices. It gets the order wrong — and it scrambles the original list too.\n\nMake `cheapestFirst` the prices low to high, `priciestFirst` high to low, and `top3` the three highest prices. `prices` itself must stay in its original order.',
          starter: `const prices = [250, 1200, 90, 400, 75];

// low to high
const cheapestFirst = prices.sort();

// high to low
const priciestFirst = prices;

// the three highest
const top3 = priciestFirst;
`,
          tests: [
            { name: 'cheapest first', run: 'cheapestFirst', expect: [75, 90, 250, 400, 1200] },
            { name: 'priciest first', run: 'priciestFirst', expect: [1200, 400, 250, 90, 75] },
            { name: 'the top three', run: 'top3', expect: [1200, 400, 250] },
            { name: 'prices keeps its original order', run: 'prices', expect: [250, 1200, 90, 400, 75] },
          ],
          hints: [
            'Run it and print `prices`. The plain `sort()` compares as text AND reorders the original.',
            'Copy before sorting with `[...prices]`, then give a compare function: `(a, b) => a - b` for low to high.',
            '`const priciestFirst = [...prices].sort((a, b) => b - a);` and `const top3 = priciestFirst.slice(0, 3);`',
          ],
          solution: `const prices = [250, 1200, 90, 400, 75];

const cheapestFirst = [...prices].sort((a, b) => a - b);
const priciestFirst = [...prices].sort((a, b) => b - a);
const top3 = priciestFirst.slice(0, 3);
`,
          after: 'Copy, then sort with a compare function. That one habit saves you from a bug that bites experienced programmers too.',
        },
      },
      {
        note: {
          prompt: 'Make a cheat sheet: which array methods change the array itself, and which hand you something new?',
          example: 'CHANGE it: push, pop, shift, unshift, splice, sort. NEW thing: slice, map, filter, find, reduce. Sort a copy: [...list].sort((a, b) => a - b).',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between map, filter and reduce to someone who knows loops but not these methods.',
          look: ['every', 'test', 'one value', 'new array'],
          model: 'map runs a function on every item and gives back a new array of the results. filter gives back a new array of only the items that pass a test. reduce combines all the items into one value, like a total.',
        },
      },
      { say: 'Next time: objects. How to keep a whole record — a comp with its address, price and size — together in one place.' },
    ],
    recap: [
      'push and pop work at the end; unshift and shift work at the front.',
      'slice copies a piece; splice cuts the array itself.',
      'map changes every item, filter keeps some, find gets the first match, reduce makes one value.',
      'Sort numbers with a compare function, on a copy: [...list].sort((a, b) => a - b).',
    ],
    words: [
      { term: 'data structure', means: 'A way of organizing information so a program can use it well.' },
      { term: 'mutate', means: 'To change something in place, as splice and sort change the array itself.' },
      { term: 'arrow function', means: 'A short way to write a function: (x) => x * 2.' },
      { term: 'map', means: 'Makes a new array by running a function on every item.' },
      { term: 'filter', means: 'Makes a new array of only the items that pass a test.' },
      { term: 'reduce', means: 'Combines every item of an array into one value, like a total.' },
      { term: 'compare function', means: 'Tells sort which of two items goes first: negative for a, positive for b.' },
      { term: 'spread', means: 'The ... syntax that unpacks an array’s items, e.g. [...list] to copy it.' },
    ],
    homework: {
      deed: 'Use map, filter, reduce and sort on a list of real asking prices',
      how: '1. Look up 5–8 real listings near you on any property site and write down each asking price.\n2. Open your browser’s console (F12, or Cmd+Option+J on a Mac).\n3. Make an array: const prices = [ ... ];\n4. Use filter to keep the ones under your budget, map to add a 3% closing-cost guess to each, reduce for the total, and sort a copy low to high.\n5. Print each result, and write one line in your notes about what surprised you.',
      link: 'https://javascript.info/array-methods',
    },
  },

  // ───────────────────────────────────────────── 2
  {
    id: 'cs201-2',
    title: 'Objects and Records',
    minutes: 15,
    goals: [
      'Keep one thing’s named parts in an object and read them back',
      'Work with arrays of objects as records, like rows in a table',
      'Loop over keys and values, and unpack them with destructuring',
    ],
    steps: [
      {
        say: 'Last time, lists. Today, things. A comp isn’t just a number — it’s an address, a city, a price and a size, all about one building.',
        board: {
          title: 'Objects and Records',
          lines: [
            'An array: many things, in order',
            'An object: ONE thing, with named parts',
            'An array of objects: records, like table rows',
            'Keys, values, nesting, destructuring',
          ],
        },
      },
      {
        say: 'You met objects at the end of CS 101. An object groups those parts under names: each name is a key, each piece of data its value.',
        board: {
          title: 'An object',
          code: `const comp = {
  address: '12 Dock St',
  city: 'Riverton',
  price: 1200000,
  sf: 8000,
};

comp.price            // 1200000
comp['city']          // 'Riverton'
comp.price / comp.sf  // 150`,
        },
      },
      { say: 'Curly braces make an object. Each line is key: value. Read a value with a dot, comp.price, or with square brackets, comp[\'city\'].' },
      { say: 'Why two ways? Brackets work when the key is inside a variable: const field = \'price\'; comp[field]. The dot needs the real name.' },
      { say: 'You can change or add keys any time: comp.price = 1250000, or comp.sold = true. Even though comp is const.' },
      { say: 'const only means the name comp always points to this same object. What’s inside the object can still change.' },
      { say: 'Ask for a key that isn’t there — comp.owner — and you get undefined. No error, just “nothing here”. Watch for it.' },
      {
        check: {
          ask: "const key = 'sf'; — which of these reads the comp's size?",
          replies: ['comp.key', 'comp[key]', "comp['key']", 'comp(key)'],
          right: 1,
          why: "comp[key] uses what is IN the variable, so it reads comp['sf']. comp.key and comp['key'] both look for a key literally named “key” — there isn't one, so you get undefined.",
        },
      },
      {
        say: 'Now put the two structures together: an array of objects. Each object is one record, like a row in a spreadsheet.',
        board: {
          title: 'Records: an array of objects',
          code: `const comps = [
  { city: 'Riverton', price: 900000, sf: 6000 },
  { city: 'Oakley', price: 2000000, sf: 10000 },
  { city: 'Riverton', price: 750000, sf: 5000 },
];

comps.filter((c) => c.city === 'Riverton');
comps.map((c) => c.price / c.sf);
// [150, 200, 150]`,
        },
      },
      { say: 'This is the most common shape of data in real apps. Database rows, spreadsheet rows and JSON from a server all arrive like this.' },
      { say: 'And last lesson’s methods work on it beautifully. filter by city. map to price per square foot. reduce to a total.' },
      { say: 'Inside the arrow, c is one record at a time, so c.city and c.price read that record’s parts.' },
      { say: 'One more thing: === on two strings compares the letters. So c.city === \'Riverton\' is true only for an exact match, capitals included.' },
      { say: 'Your turn. Three small functions — one filter, one map, and one map-then-reduce.' },
      {
        code: {
          title: 'Query the Comps',
          kind: 'js',
          prompt: '`comps` is an array of records. Write three functions that work on any list of comps:\n\n`compsIn(list, city)` — only the comps in that city.\n`addressList(list)` — just their addresses, in order.\n`averagePPSF(list)` — the average price per square foot: `price / sf` for each comp, then the average of those.',
          starter: `const comps = [
  { address: '12 Dock St', city: 'Riverton', price: 1200000, sf: 8000 },
  { address: '7 Mill Ln', city: 'Oakley', price: 2000000, sf: 10000 },
  { address: '40 Bay Rd', city: 'Riverton', price: 900000, sf: 6000 },
  { address: '3 Pine Ave', city: 'Riverton', price: 1500000, sf: 12500 },
];

function compsIn(list, city) {
  // filter
  return list;
}

function addressList(list) {
  // map
  return [];
}

function averagePPSF(list) {
  // map each comp to price / sf, add those up, divide by how many
  return 0;
}
`,
          tests: [
            { name: 'compsIn finds the one Oakley comp', run: "compsIn(comps, 'Oakley')", expect: [{ address: '7 Mill Ln', city: 'Oakley', price: 2000000, sf: 10000 }] },
            { name: 'compsIn gives [] for a city with no comps', run: "compsIn(comps, 'Nowhere')", expect: [] },
            { name: 'addressList lists every address', run: 'addressList(comps)', expect: ['12 Dock St', '7 Mill Ln', '40 Bay Rd', '3 Pine Ave'] },
            { name: 'the two together: Riverton’s addresses', run: "addressList(compsIn(comps, 'Riverton'))", expect: ['12 Dock St', '40 Bay Rd', '3 Pine Ave'] },
            { name: 'averagePPSF of all four is 155', run: 'averagePPSF(comps)', expect: 155 },
            { name: 'averagePPSF in Riverton is 140', run: "averagePPSF(compsIn(comps, 'Riverton'))", expect: 140 },
            { name: 'comps is unchanged', run: 'comps.length', expect: 4 },
          ],
          hints: [
            '`compsIn`: `return list.filter((c) => c.city === city);`',
            '`addressList`: map each record to one of its keys — `(c) => c.address`.',
            '`averagePPSF`: `const ppsf = list.map((c) => c.price / c.sf);` then reduce that to a sum and divide by `ppsf.length`.',
          ],
          solution: `const comps = [
  { address: '12 Dock St', city: 'Riverton', price: 1200000, sf: 8000 },
  { address: '7 Mill Ln', city: 'Oakley', price: 2000000, sf: 10000 },
  { address: '40 Bay Rd', city: 'Riverton', price: 900000, sf: 6000 },
  { address: '3 Pine Ave', city: 'Riverton', price: 1500000, sf: 12500 },
];

function compsIn(list, city) {
  return list.filter((c) => c.city === city);
}

function addressList(list) {
  return list.map((c) => c.address);
}

function averagePPSF(list) {
  const ppsf = list.map((c) => c.price / c.sf);
  const total = ppsf.reduce((sum, x) => sum + x, 0);
  return total / ppsf.length;
}
`,
          after: 'That’s a real query: filter, map, reduce. In CS 202 you’ll ask a database the very same question in SQL.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Objects can hold objects, and arrays too. That’s nesting: a building has an address, and the address has parts of its own.',
        board: {
          title: 'Nesting',
          code: `const building = {
  name: 'Harbor Lofts',
  address: {
    street: '9 Quay St',
    city: 'Riverton',
  },
  units: ['1A', '1B', '2A'],
};
building.address.city  // 'Riverton'
building.units[2]      // '2A'`,
        },
      },
      { say: 'Read nested data one step at a time, left to right: the building, then its address, then that address’s city.' },
      { say: 'Nest as deep as you like, but not deeper than you need. Two or three levels is usually plenty.' },
      { say: 'If a step is missing, you get a TypeError: “cannot read properties of undefined”. One link in the chain wasn’t there.' },
      {
        say: 'To loop over an object, turn it into an array first: its keys, its values, or its entries — pairs of key and value.',
        board: {
          title: 'Looping over an object',
          code: `const roll = { '1A': 1400, '1B': 1250 };

Object.keys(roll)     // ['1A', '1B']
Object.values(roll)   // [1400, 1250]
Object.entries(roll)  // [['1A', 1400],
                      //  ['1B', 1250]]`,
        },
      },
      { say: 'This object is a rent roll: each unit is a key, each rent its value. Object.values, then reduce, and you have the total rent.' },
      { say: 'And Object.entries gives you both at once, which is perfect when you need the unit AND its rent — say, to print a line for each.' },
      {
        say: 'Destructuring pulls values out by name. Curly braces unpack an object’s keys. Square brackets unpack an array’s items by position.',
        board: {
          title: 'Destructuring: unpack by name',
          code: `const { city, price } = comp;
// same as:
// const city = comp.city;
// const price = comp.price;

const pairs = Object.entries(roll);
for (const [unit, rent] of pairs) {
  console.log(unit + ': ' + rent);
}`,
        },
      },
      { say: 'It isn’t new power, just less typing. And it shows, right at the top, exactly which parts the code uses.' },
      { say: 'In the for loop, each entry is a pair like [\'1A\', 1400]. [unit, rent] unpacks the pair into two well-named variables.' },
      {
        check: {
          ask: 'const { price, sf } = comp; — what does this line do?',
          replies: [
            'Makes a new object with only price and sf',
            'Makes two variables, price and sf, from comp',
            'Deletes price and sf from comp',
            'Checks that comp has price and sf',
          ],
          right: 1,
          why: 'Destructuring copies values into new variables named after the keys. comp itself is untouched.',
        },
      },
      {
        note: {
          prompt: 'When would you use an array, when an object, and when an array of objects? Give one real example of each.',
          example: 'Array: my top 5 listings’ prices, in order. Object: one property — address, price, size. Array of objects: all my comps, each one a record.',
        },
      },
      {
        code: {
          title: 'The Rent Roll',
          kind: 'js',
          prompt: 'A building’s rent roll is an object: each key is a unit, each value its monthly rent.\n\n`totalRent(roll)` — all the rents added up (use `Object.values`).\n`rentLines(roll)` — an array of strings like `\'1A: 1400\'`, one per unit, in order (use `Object.entries`).\n`label(building)` — use destructuring to give back the name, a comma and a space, then the city: `\'Harbor Lofts, Riverton\'`.',
          starter: `const building = {
  name: 'Harbor Lofts',
  address: { street: '9 Quay St', city: 'Riverton' },
  roll: { '1A': 1400, '1B': 1250, '2A': 1600 },
};

function totalRent(roll) {
  return 0;
}

function rentLines(roll) {
  return [];
}

function label(building) {
  // unpack name and address with destructuring
  return '';
}

console.log(totalRent(building.roll)); // should be 4250
`,
          tests: [
            { name: 'totalRent adds every unit: 4250', run: 'totalRent(building.roll)', expect: 4250 },
            { name: 'totalRent of a one-unit roll', run: "totalRent({ '3B': 900 })", expect: 900 },
            { name: 'rentLines, one per unit', run: 'rentLines(building.roll)', expect: ['1A: 1400', '1B: 1250', '2A: 1600'] },
            { name: 'label reads the nested city', run: 'label(building)', expect: 'Harbor Lofts, Riverton' },
            { name: 'label works for another building', run: "label({ name: 'Mill Yard', address: { street: '1 Mill Rd', city: 'Oakley' } })", expect: 'Mill Yard, Oakley' },
            { name: 'it uses destructuring', uses: 'const\\s*\\{[^}]*\\}\\s*=' },
          ],
          hints: [
            '`Object.values(roll)` gives `[1400, 1250, 1600]`. Reduce that to a sum, starting at `0`.',
            "`Object.entries(roll)` gives pairs like `['1A', 1400]`. Map each pair to a string — an arrow can destructure its input: `([unit, rent]) => unit + ': ' + rent`.",
            "In `label`: `const { name, address } = building;` then `return name + ', ' + address.city;`",
          ],
          solution: `const building = {
  name: 'Harbor Lofts',
  address: { street: '9 Quay St', city: 'Riverton' },
  roll: { '1A': 1400, '1B': 1250, '2A': 1600 },
};

function totalRent(roll) {
  return Object.values(roll).reduce((sum, r) => sum + r, 0);
}

function rentLines(roll) {
  return Object.entries(roll).map(([unit, rent]) => unit + ': ' + rent);
}

function label(building) {
  const { name, address } = building;
  return name + ', ' + address.city;
}

console.log(totalRent(building.roll));
`,
          after: 'Objects inside objects, turned into lists and back again. You just read a rent roll the way property software does.',
        },
      },
      { say: 'One rule to keep: an object describes ONE thing. If you catch yourself writing comp1, comp2, comp3 — you wanted an array of objects.' },
      {
        explain: {
          ask: 'Explain the difference between an array and an object, and why an array of objects is so common.',
          look: ['order', 'key', 'record', 'name'],
          model: 'An array keeps many items in order, by position. An object keeps one thing’s parts under names called keys. An array of objects is a list of records — like rows in a table — so you can keep many things, each with named parts.',
        },
      },
      { say: 'Next time: two newer structures, Map and Set — for fast lookups, for counting, and for keeping things unique.' },
    ],
    recap: [
      'An object keeps one thing’s parts under names: keys and their values.',
      "Use a dot for a known key (comp.price), brackets for a key held in a variable (comp[key]).",
      'An array of objects is a list of records — the most common shape of data there is.',
      'Object.keys, Object.values and Object.entries turn an object into arrays you can loop over.',
      'Destructuring unpacks values by name: const { city, price } = comp.',
    ],
    words: [
      { term: 'object', means: 'One thing’s data kept under names, in curly braces.' },
      { term: 'key', means: 'The name of a piece of data in an object.' },
      { term: 'value', means: 'The data stored under a key.' },
      { term: 'record', means: 'One object in a list, describing one thing — like a row in a table.' },
      { term: 'nesting', means: 'Objects and arrays kept inside other objects and arrays.' },
      { term: 'destructuring', means: 'Unpacking values from an object or array into variables in one line.' },
    ],
    homework: {
      deed: 'Model three real buildings as objects and query them in JS',
      how: '1. Pick three buildings you know — your home, a shop, an office. Guess each one’s city, type and size if you don’t know them.\n2. Open your browser’s console (F12, or Cmd+Option+J on a Mac).\n3. Make an array of three objects: const props = [{ name: \'...\', city: \'...\', type: \'...\', sf: 2000 }, ...];\n4. Use filter to find the ones in one city, map to list their names, and reduce to add up their square feet.\n5. Run Object.entries on one of them and print each key and value.',
      link: 'https://javascript.info/object',
    },
  },

  // ───────────────────────────────────────────── 3
  {
    id: 'cs201-3',
    title: 'Map and Set',
    minutes: 14,
    goals: [
      'Use a Map to look things up and to count',
      'Use a Set to keep values unique and to test membership',
      'Decide when a Map or Set beats a plain object or array',
    ],
    steps: [
      {
        say: 'Today, two structures many self-taught programmers skip — and then wonder why their code is so long. Map and Set.',
        board: {
          title: 'Map and Set',
          lines: [
            'Map: keys → values, for lookups and counting',
            'Set: a collection of unique values',
            'Both built into JavaScript',
            'Both quick to answer: is this in here?',
          ],
        },
      },
      {
        say: 'Start with Map. Like an object, it holds keys and values — but it’s built for exactly that job and nothing else.',
        board: {
          title: 'A Map',
          code: `const owners = new Map();
owners.set('12 Dock St', 'Ava Cole');
owners.set('7 Mill Ln', 'Ben Ortiz');

owners.get('12 Dock St')  // 'Ava Cole'
owners.has('3 Pine Ave')  // false
owners.size               // 2
owners.delete('7 Mill Ln');`,
        },
      },
      { say: 'new Map() makes an empty one. set puts a pair in. get reads it back. has asks if a key is there. size counts. delete removes.' },
      { say: 'Why not just use an object? Often you could. But a Map has some real advantages.' },
      { say: 'Real advantage one: keys of any type. With an object, a number key quietly turns into text. A Map keeps 7 as the number 7.' },
      {
        say: 'Keys of any type. A size you can simply read. Order kept. And anyone reading your code knows at once: this is for lookups.',
        board: {
          title: 'Map or object?',
          lines: [
            'Map keys can be anything: numbers, objects, not just text',
            'map.size counts; an object needs Object.keys(o).length',
            'A Map always keeps the order keys went in',
            'A Map has no hidden built-in keys to trip over',
            'A collection that grows and changes → Map',
          ],
        },
      },
      { say: 'My rule of thumb: an object for one thing with fixed parts, like a comp. A Map for a growing collection, looked up by a key.' },
      { say: 'Looping over a Map is easy: for (const [key, value] of map). The pairs come out in the order you put them in.' },
      { say: 'And [...map] spreads a Map into an array of [key, value] pairs — handy for printing it, or for sorting it.' },
      {
        say: 'Now the Map’s best trick: counting. Say you want to know how many comps you have in each city.',
        board: {
          title: 'Counting with a Map',
          code: `const counts = new Map();
for (const c of comps) {
  const now = counts.get(c.city) ?? 0;
  counts.set(c.city, now + 1);
}
// Riverton → 3, Oakley → 1`,
        },
      },
      { say: 'For each comp: read the city’s count so far, add one, store it back. But the first time, get gives back undefined.' },
      { say: 'Try it by hand. First Riverton comp: no count yet, so 0, plus 1 is 1. Next Riverton: 1 plus 1 is 2. Same three moves every time.' },
      { say: 'That’s what ?? is for. It means: if the left side is missing — undefined or null — use the right side. So a new city starts at 0.' },
      {
        check: {
          ask: "counts.get('Oakley') ?? 0 — what is it, if Oakley isn't in the Map yet?",
          replies: ['undefined', '0', 'null', 'An error'],
          right: 1,
          why: 'get gives undefined for a missing key, and ?? swaps that for the right side: 0. Without it, undefined + 1 is NaN — “not a number” — and your counts are ruined.',
        },
      },
      {
        code: {
          title: 'Count Comps by City',
          kind: 'js',
          prompt: 'Write `countByCity(comps)`. It gives back a `Map` from each city to how many comps are in it, with the cities in the order they first appear.\n\nFor the comps below it should hold `Riverton → 3`, `Oakley → 2`, `Lakeside → 1`.',
          starter: `const comps = [
  { city: 'Riverton', price: 1200000 },
  { city: 'Oakley', price: 2000000 },
  { city: 'Riverton', price: 900000 },
  { city: 'Lakeside', price: 750000 },
  { city: 'Oakley', price: 1100000 },
  { city: 'Riverton', price: 1500000 },
];

function countByCity(comps) {
  const counts = new Map();
  // for each comp: get its city's count so far (or 0), add 1, set it back
  return counts;
}

console.log([...countByCity(comps)]);
`,
          tests: [
            { name: 'every city counted, in first-seen order', run: '[...countByCity(comps)]', expect: [['Riverton', 3], ['Oakley', 2], ['Lakeside', 1]] },
            { name: 'get reads one count', run: "countByCity(comps).get('Oakley')", expect: 2 },
            { name: 'a single comp counts as 1', run: "countByCity([{ city: 'Oakley' }]).get('Oakley')", expect: 1 },
            { name: 'no comps: an empty Map', run: 'countByCity([]).size', expect: 0 },
            { name: 'it gives back a Map', run: 'countByCity(comps) instanceof Map', expect: true },
          ],
          hints: [
            'Loop with `for (const c of comps) { ... }`. Each comp’s city is `c.city`.',
            'Inside the loop: `const now = counts.get(c.city) ?? 0;` — the count so far, or 0 for a new city.',
            'Then `counts.set(c.city, now + 1);`. After the loop, `return counts;`.',
          ],
          solution: `const comps = [
  { city: 'Riverton', price: 1200000 },
  { city: 'Oakley', price: 2000000 },
  { city: 'Riverton', price: 900000 },
  { city: 'Lakeside', price: 750000 },
  { city: 'Oakley', price: 1100000 },
  { city: 'Riverton', price: 1500000 },
];

function countByCity(comps) {
  const counts = new Map();
  for (const c of comps) {
    const now = counts.get(c.city) ?? 0;
    counts.set(c.city, now + 1);
  }
  return counts;
}

console.log([...countByCity(comps)]);
`,
          after: 'Counting with a Map is one of the most useful five-line programs there is. You will write it again and again.',
        },
      },
      { say: 'Count tenants by building, leads by source, sales by month — it’s always the same five lines. Only the key changes.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now Set. A Set is a collection where every value appears only once. Add a duplicate, and nothing happens.',
        board: {
          title: 'A Set',
          code: `const cities = new Set();
cities.add('Riverton');
cities.add('Oakley');
cities.add('Riverton');  // already there

cities.size            // 2
cities.has('Oakley')   // true
[...cities]            // ['Riverton', 'Oakley']`,
        },
      },
      { say: 'add, has, delete and size. And spreading a Set into square brackets turns it back into an ordinary array.' },
      { say: 'A Set has no keys and no positions — there’s no cities[0]. It only knows what’s in it. That’s all it’s for.' },
      {
        say: 'The most famous Set trick: removing duplicates. Make a Set from the array, spread it back. The order of first appearance is kept.',
        board: {
          title: 'De-duplicating in one line',
          code: `const tenants = ['Ava', 'Ben', 'Ava', 'Cy'];
const unique = [...new Set(tenants)];
// ['Ava', 'Ben', 'Cy']`,
        },
      },
      { say: 'Sets are also fast at one question: is this in here? An array’s includes checks item by item. A Set jumps straight to the answer.' },
      { say: 'For ten items you’d never notice. For a million, it’s the difference between instant and a long wait.' },
      { say: 'In CS 301 you’ll learn to measure that difference properly. For now, remember: membership checks on big lists → Set.' },
      {
        check: {
          ask: 'You keep 50,000 addresses you have already contacted, and check every new lead against them. Best structure?',
          replies: ['An array, using includes', 'A Set, using has', 'An object with numbered keys', 'A sorted array'],
          right: 1,
          why: 'A Set answers “is this in here?” almost instantly however big it gets, and keeps each address once. includes on an array walks the whole list every single time.',
        },
      },
      {
        say: 'One more: what’s in both of two lists? Put one list in a Set, then filter the other by has.',
        board: {
          title: 'In both lists',
          code: `const mine = new Set(myComps);
const both = theirComps.filter(
  (a) => mine.has(a)
);`,
        },
      },
      {
        note: {
          prompt: 'Write one real situation for a Map and one for a Set — from your own life or your business.',
          example: 'Map: each tenant’s name → how much they owe. Set: every email on my mailing list, with no doubles.',
        },
      },
      {
        code: {
          title: 'Unique, and In Both',
          kind: 'js',
          prompt: 'Two brokers sent you comp lists — just addresses — and they overlap.\n\n`uniqueAll(a, b)` — every address from both lists, each one once, in order of first appearance (list `a` first).\n`inBoth(a, b)` — only the addresses that are in both lists, in the order they appear in `a`.\n\nUse a `Set` in each. Tip: `[...a, ...b]` is one array holding both lists.',
          starter: `const mine = ['12 Dock St', '7 Mill Ln', '40 Bay Rd', '7 Mill Ln'];
const theirs = ['3 Pine Ave', '40 Bay Rd', '12 Dock St'];

function uniqueAll(a, b) {
  return [];
}

function inBoth(a, b) {
  return [];
}
`,
          tests: [
            { name: 'uniqueAll: each address once', run: 'uniqueAll(mine, theirs)', expect: ['12 Dock St', '7 Mill Ln', '40 Bay Rd', '3 Pine Ave'] },
            { name: 'uniqueAll: repeats in one list', run: "uniqueAll(['A', 'A'], [])", expect: ['A'] },
            { name: 'inBoth: the overlap', run: 'inBoth(mine, theirs)', expect: ['12 Dock St', '40 Bay Rd'] },
            { name: 'inBoth: nothing in common', run: 'inBoth(mine, [])', expect: [] },
            { name: 'it uses a Set', uses: 'new Set' },
          ],
          hints: [
            'A `Set` made from `[...a, ...b]` drops the repeats. Spread it back into an array with `[...set]`.',
            '`uniqueAll`: `return [...new Set([...a, ...b])];`',
            '`inBoth`: `const inB = new Set(b);` then `return a.filter((x) => inB.has(x));`',
          ],
          solution: `const mine = ['12 Dock St', '7 Mill Ln', '40 Bay Rd', '7 Mill Ln'];
const theirs = ['3 Pine Ave', '40 Bay Rd', '12 Dock St'];

function uniqueAll(a, b) {
  return [...new Set([...a, ...b])];
}

function inBoth(a, b) {
  const inB = new Set(b);
  return a.filter((x) => inB.has(x));
}
`,
          after: 'Merging and overlapping lists comes up constantly — mailing lists, comps, customers. A Set makes each one a line or two.',
        },
      },
      {
        explain: {
          ask: 'When would you pick a Set over an array, and a Map over a plain object?',
          look: ['unique', 'has', 'lookup', 'count', 'key'],
          model: 'A Set when values must be unique, or when I need to check “is this in here?” quickly. A Map when I am building a growing collection of lookups or counts by key — especially if the keys aren’t just text.',
        },
      },
      { say: 'Map and Set aren’t fancy. They’re the plain tools for two everyday jobs: looking things up, and keeping things unique.' },
      { say: 'Next time we build two structures ourselves, out of arrays: the stack and the queue. Undo buttons and waiting lines.' },
    ],
    recap: [
      'A Map holds key → value pairs: set, get, has, delete and size.',
      'Count with a Map: get the count (?? 0), add 1, set it back.',
      'A Set keeps each value once; [...new Set(list)] removes duplicates.',
      'set.has(x) stays fast on huge collections, where an array’s includes slows down.',
    ],
    words: [
      { term: 'Map', means: 'A built-in collection of key → value pairs, where keys can be any type.' },
      { term: 'Set', means: 'A built-in collection where each value appears only once.' },
      { term: '?? (nullish coalescing)', means: 'Gives the right side when the left is null or undefined: x ?? 0.' },
      { term: 'membership', means: 'Whether a value is in a collection — what has() answers.' },
      { term: 'de-duplicate', means: 'To remove repeated values from a list.' },
    ],
    homework: {
      deed: 'Count the words I use most in my own writing with a Map',
      how: '1. Copy a paragraph you wrote — an email, an essay, a listing description.\n2. Open your browser’s console (F12, or Cmd+Option+J on a Mac).\n3. Paste it between backticks (the key left of 1) so apostrophes don’t break it: const text = `...`;\n4. Split it into words: const words = text.toLowerCase().split(\' \');\n5. Count them with a Map, the way we counted cities: get (or 0), add 1, set.\n6. Print your top five: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5)\n7. Bonus: new Set(words).size is how many different words you used.',
      link: 'https://javascript.info/map-set',
    },
  },

  // ───────────────────────────────────────────── 4
  {
    id: 'cs201-4',
    title: 'Stacks and Queues',
    minutes: 15,
    goals: [
      'Explain last-in-first-out and first-in-first-out',
      'Build a stack and a queue out of an array',
      'Use a stack to check that brackets match',
    ],
    steps: [
      {
        say: 'Today we build. I believe the best way to understand a thing is to build a small one. So: two small things.',
        board: {
          title: 'Stacks and Queues',
          lines: [
            'Stack: last in, first out (LIFO)',
            'Queue: first in, first out (FIFO)',
            'Both are arrays with rules',
            'Uses: undo, waiting lines, matching brackets',
          ],
        },
      },
      { say: 'A stack is like a stack of plates. You put a plate on top. You take a plate off the top. Never from the middle.' },
      { say: 'The last plate in is the first one out. LIFO: last in, first out.' },
      { say: 'Stacks are everywhere once you look. Even JavaScript keeps one: each function call goes on a stack, and comes off when it returns.' },
      { say: 'Your undo button is a stack. Every change goes on top. Undo takes off the most recent one first, then the one before.' },
      {
        say: 'Remember push and pop from lesson one? Both work at the end. Use only those two, and an array IS a stack.',
        board: {
          title: 'A stack',
          code: `const undo = [];
undo.push('typed a title');
undo.push('made it bold');
undo.push('deleted a line');

undo.pop();  // 'deleted a line'
undo.pop();  // 'made it bold'`,
        },
      },
      { say: 'A queue is a line at a counter. People join at the back. The person at the front is served first. FIFO: first in, first out.' },
      { say: 'Requests to tour a property, print jobs, support tickets, emails waiting to send — all queues. Fair, and in order.' },
      { say: 'Same array, different rules. A stack adds and removes at one end. A queue adds at one end and removes at the other.' },
      {
        say: 'push at the back, shift from the front. Ava came first, so Ava is served first.',
        board: {
          title: 'A queue',
          code: `const line = [];
line.push('Ava');   // join at the back
line.push('Ben');
line.push('Cy');

line.shift();  // 'Ava' — served first
line.shift();  // 'Ben'`,
        },
      },
      {
        check: {
          ask: "A browser's back button takes you to the page you were on most recently. Which structure fits?",
          replies: ['A queue — first in, first out', 'A stack — last in, first out', 'A Set — no repeats', 'A sorted array'],
          right: 1,
          why: 'The most recent page comes back first: last in, first out. That is a stack — every page you visit goes on top, and Back pops it off.',
        },
      },
      { say: 'Now let’s build them properly. Not just “an array we promise to use carefully”, but a thing with its own rules.' },
      {
        say: 'For that we use a class: a blueprint for objects that carry their own data and their own functions.',
        board: {
          title: 'A Stack class',
          code: `class Stack {
  constructor() {
    this.items = [];
  }
  push(x) { this.items.push(x); }
  pop() { return this.items.pop(); }
  peek() { return this.items.at(-1); }
  size() { return this.items.length; }
}

const s = new Stack();`,
        },
      },
      { say: 'constructor runs when you make one with new Stack(). Inside, this means “this particular stack”, so each one gets its own items.' },
      { say: 'Functions inside a class are called methods. peek looks at the top without taking it off. at(-1) reads the last item.' },
      { say: 'Why wrap an array at all? Because the class only offers push, pop and peek. Nobody can sneak an item out of the middle.' },
      { say: 'Limiting what can be done is a feature. It makes whole kinds of bugs impossible instead of just unlikely.' },
      { say: 'A note on queues: shift moves every other item forward one place. Fine for a short line; huge queues use cleverer tricks.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Build a Queue',
          kind: 'js',
          prompt: 'Here is my `Stack` class as a model. Build a `Queue` class the same way, keeping its items in `this.items`:\n\n`enqueue(x)` — join at the back.\n`dequeue()` — remove the item at the front and give it back.\n`peek()` — give back the front item without removing it.\n`size()` — how many are waiting.',
          starter: `class Stack {
  constructor() {
    this.items = [];
  }
  push(x) { this.items.push(x); }
  pop() { return this.items.pop(); }
  peek() { return this.items.at(-1); }
  size() { return this.items.length; }
}

class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(x) {
    // join at the back
  }
  dequeue() {
    // leave from the front, and give the item back
  }
  peek() {
    // the front item, without removing it
  }
  size() {
    return 0;
  }
}
`,
          tests: [
            { name: 'first in, first out', run: "(() => { const q = new Queue(); q.enqueue('Ava'); q.enqueue('Ben'); q.enqueue('Cy'); return [q.dequeue(), q.dequeue()]; })()", expect: ['Ava', 'Ben'] },
            { name: 'peek looks without removing', run: "(() => { const q = new Queue(); q.enqueue('Ava'); q.enqueue('Ben'); return [q.peek(), q.size()]; })()", expect: ['Ava', 2] },
            { name: 'size goes down as people are served', run: '(() => { const q = new Queue(); q.enqueue(1); q.enqueue(2); q.dequeue(); return q.size(); })()', expect: 1 },
            { name: 'a new queue is empty', run: 'new Queue().size()', expect: 0 },
            { name: 'each queue has its own line', run: "(() => { const a = new Queue(); const b = new Queue(); a.enqueue('x'); return [a.size(), b.size()]; })()", expect: [1, 0] },
            { name: 'the stack still works', run: '(() => { const s = new Stack(); s.push(1); s.push(2); return s.pop(); })()', expect: 2 },
          ],
          hints: [
            'A queue joins at the back with `push` and leaves from the front with `shift` — both on `this.items`.',
            '`enqueue(x) { this.items.push(x); }` — and `dequeue` must `return` what `this.items.shift()` gives back.',
            '`peek() { return this.items[0]; }` and `size() { return this.items.length; }`',
          ],
          solution: `class Stack {
  constructor() {
    this.items = [];
  }
  push(x) { this.items.push(x); }
  pop() { return this.items.pop(); }
  peek() { return this.items.at(-1); }
  size() { return this.items.length; }
}

class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(x) {
    this.items.push(x);
  }
  dequeue() {
    return this.items.shift();
  }
  peek() {
    return this.items[0];
  }
  size() {
    return this.items.length;
  }
}
`,
          after: 'You built a data structure. Small, but real — every job queue on a real server is this same idea, grown up.',
        },
      },
      { say: 'Notice how little code that was. A data structure isn’t big. It’s a small set of rules about how data goes in and comes out.' },
      { say: 'Now a classic job for a stack, one that runs in every code editor you’ll ever use: checking brackets.' },
      { say: 'Is ( [ ] { } ) balanced? Every opener needs its matching closer, in the right order. ( ] is wrong. ( ( is never finished.' },
      {
        say: 'Openers go on the stack. Each closer must match the opener on top. At the end, nothing may be left waiting.',
        board: {
          title: 'Matching brackets with a stack',
          lines: [
            'Opener ( [ { → push it',
            'Closer ) ] } → pop; it must be the partner',
            'Nothing to pop, or the wrong partner → unbalanced',
            'At the end, the stack must be empty',
          ],
        },
      },
      { say: 'Why a stack? Because the most recent opener is the one that has to close first. Last in, first out — exactly the plates.' },
      { say: 'Trace ( [ ] ) by hand. Push (. Push [. A ] — pop, get [, a match. A ) — pop, get (, a match. Stack empty: balanced.' },
      {
        check: {
          ask: "Checking '( [ ) ]' with a stack: what happens at the ')'?",
          replies: [
            'The stack is empty, so it fails',
            "The top is '[', which isn't the partner of ')', so it fails",
            "It matches the '(' at the start",
            'It is skipped',
          ],
          right: 1,
          why: 'After ( and [, the top of the stack is [. A ) must close the most recent opener, and [ is not its partner — unbalanced, even though the counts match.',
        },
      },
      { say: 'Your editor runs this check every time it highlights a matching bracket. So does JavaScript itself, before it gives you a SyntaxError.' },
      {
        code: {
          title: 'Balanced Brackets',
          kind: 'js',
          prompt: 'Write `balanced(text)`: `true` if every `(`, `[` and `{` in `text` is closed by its partner in the right order, `false` if not. Other characters don’t matter.\n\nUse an array as a stack. `pairs` maps each closer to its opener, and `for (const ch of text)` visits each character of a string.',
          starter: `const pairs = { ')': '(', ']': '[', '}': '{' };

function balanced(text) {
  const stack = [];
  for (const ch of text) {
    // an opener? push it
    // a closer? pop, and check it is the partner
  }
  // balanced only if nothing is left waiting
  return true;
}

console.log(balanced('{[()()]}')); // should be true
console.log(balanced('([)]'));     // should be false
`,
          tests: [
            { name: 'nested and balanced', run: "balanced('{[()()]}')", expect: true },
            { name: 'other characters are ignored', run: "balanced('if (x) { y[0] }')", expect: true },
            { name: 'an empty string is balanced', run: "balanced('')", expect: true },
            { name: 'crossed brackets fail', run: "balanced('([)]')", expect: false },
            { name: 'left open fails', run: "balanced('((')", expect: false },
            { name: 'a closer with nothing open fails', run: "balanced('}')", expect: false },
            { name: 'closed before opened fails', run: "balanced('a)b(')", expect: false },
          ],
          hints: [
            'If `ch` is `(`, `[` or `{`, do `stack.push(ch)`.',
            'If `pairs[ch]` exists, `ch` is a closer: `stack.pop()` must equal `pairs[ch]` — if it doesn’t, `return false` right away.',
            'After the loop, `return stack.length === 0;` — leftover openers mean something was never closed.',
          ],
          solution: `const pairs = { ')': '(', ']': '[', '}': '{' };

function balanced(text) {
  const stack = [];
  for (const ch of text) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

console.log(balanced('{[()()]}'));
console.log(balanced('([)]'));
`,
          after: 'That’s the same check your code editor runs as you type. A stack, a dozen lines, and a real tool.',
        },
      },
      {
        note: {
          prompt: 'Draw a stack and a queue. Write one real-life example of each from your own day.',
          example: 'Stack: a pile of plates; my browser’s back button. Queue: the coffee line; emails in my outbox. Stack = LIFO, queue = FIFO.',
        },
      },
      {
        explain: {
          ask: 'What is the difference between a stack and a queue, and how would you build each one from an array?',
          look: ['last', 'first', 'push', 'pop', 'shift'],
          model: 'A stack is last in, first out, like plates. A queue is first in, first out, like a line. From an array, a stack uses push and pop at the end; a queue pushes at the back and shifts from the front.',
        },
      },
      { say: 'Next time is our last lesson: choosing the right structure for a real problem, and building something with all of them.' },
    ],
    recap: [
      'A stack is last in, first out: push and pop at the end.',
      'A queue is first in, first out: push at the back, shift from the front.',
      'A class is a blueprint: new makes one, this means that one, and its functions are methods.',
      'Brackets balance when each closer fits the opener on top of a stack, and nothing is left over.',
    ],
    words: [
      { term: 'stack', means: 'A collection where the last item in is the first out, like a pile of plates.' },
      { term: 'queue', means: 'A collection where the first item in is the first out, like a line at a counter.' },
      { term: 'LIFO', means: 'Last in, first out — how a stack works.' },
      { term: 'FIFO', means: 'First in, first out — how a queue works.' },
      { term: 'class', means: 'A blueprint for making objects that share the same data and methods.' },
      { term: 'method', means: 'A function that belongs to an object or a class.' },
      { term: 'peek', means: 'Looking at the next item to come out, without removing it.' },
    ],
    homework: {
      deed: 'Build an undo button for a to-do list using a stack',
      how: '1. Open your browser’s console (F12, or Cmd+Option+J on a Mac).\n2. Make let todos = []; and const history = []; — history is your stack.\n3. Write add(item): first history.push([...todos]) to save a copy, then todos.push(item).\n4. Write undo(): if history.length is more than 0, set todos = history.pop().\n5. Add three tasks, undo twice, and print todos after every step to watch the stack at work.',
      link: 'https://javascript.info/class',
    },
  },

  // ───────────────────────────────────────────── 5
  {
    id: 'cs201-5',
    title: 'Choosing the Right Structure',
    minutes: 15,
    goals: [
      'Match a kind of data to the structure that fits it',
      'Design the data for a real problem before coding',
      'Combine arrays, objects, Maps and Sets in one program',
    ],
    steps: [
      {
        say: 'Last lesson. You know six shapes now. Today’s question is the one real programmers face every day: which one, and when?',
        board: {
          title: 'Choosing the Right Structure',
          lines: [
            'The same data can take many shapes',
            'The right shape makes code short and clear',
            'The wrong shape makes every line a fight',
            'Ask: what questions will I ask this data?',
          ],
        },
      },
      { say: 'Here’s the key idea. Don’t choose by what the data is. Choose by the questions you’ll ask of it.' },
      {
        say: 'Copy this one. Order: array. Named parts: object. Lookup by key: Map. Unique: Set. Most recent first: stack. Fair turns: queue.',
        board: {
          title: 'A cheat sheet',
          lines: [
            'In order, by position → array',
            'One thing with named parts → object',
            'Look up or count by a key → Map',
            'Unique values, “is it in here?” → Set',
            'Most recent first → stack · fair turns → queue',
          ],
        },
      },
      { say: 'Most real programs use several at once. The skill is giving each piece of data the shape its questions need.' },
      { say: 'Let’s test the cheat sheet. Quick fire.' },
      {
        check: {
          ask: "You need each tenant's phone number, looked up by the tenant's name, many times a day. Which structure?",
          replies: ['An array of phone numbers', 'A Map from name to phone number', 'A Set of names', 'A stack of phone numbers'],
          right: 1,
          why: 'Looking up by a key is exactly a Map’s job: phones.get(name). With an array you would search the whole list every time.',
        },
      },
      {
        check: {
          ask: 'Maintenance requests come in all day and should be handled in the order they arrived. Which structure?',
          replies: ['A stack', 'A queue', 'A Set', 'An object'],
          right: 1,
          why: 'First come, first served is a queue. A stack would always serve the newest request first — and the tenant who called first might wait forever.',
        },
      },
      { say: 'Now a real design problem. You own a small portfolio: a few buildings, each with tenants paying rent. The data arrives as a spreadsheet.' },
      {
        say: 'One row per lease, like a spreadsheet export: an array of records. Great for storing. But what do we want to ASK it?',
        board: {
          title: 'The data arrives flat',
          code: `const leases = [
  { property: 'Harbor Lofts',
    city: 'Riverton',
    tenant: 'Blue Fin Cafe', rent: 1400 },
  { property: 'Mill Yard',
    city: 'Oakley',
    tenant: 'Pixel Gym', rent: 1900 },
  // ...one record per lease
];`,
        },
      },
      { say: 'Write the questions down before any code. That’s the design step — and it’s the one most people skip.' },
      { say: 'Skip it, and you’ll write a filter over the whole spreadsheet every time anyone asks anything. It works. It’s just a fight.' },
      {
        say: 'Four questions, four structures. Each one makes its question a few lines long. Watch how naturally they fall out.',
        board: {
          title: 'Questions → structures',
          lines: [
            'Tenants in each building? → Map: property → [tenants]',
            'Total rent in each city? → object: city → sum',
            'How many different tenants? → Set, then .size',
            'The biggest lease? → array: find the best',
          ],
        },
      },
      { say: 'Tenants per building: a Map from each property’s name to an array of its tenants. Grouping like this is everywhere in real code.' },
      {
        say: 'Grouping is counting’s big sibling. Instead of adding one, you push the record onto that key’s own list.',
        board: {
          title: 'Grouping into a Map',
          code: `const byProp = new Map();
for (const l of leases) {
  if (!byProp.has(l.property)) {
    byProp.set(l.property, []);
  }
  byProp.get(l.property).push(l.tenant);
}`,
        },
      },
      { say: 'The first time we meet a property, it gets an empty list. Every time, the tenant goes onto its list. The ! means “not”.' },
      { say: 'Compare it with counting from lesson three: there, a new key started at 0. Here, a new key starts with an empty list.' },
      { say: 'Rent per city could be a Map too. Let’s use a plain object, so you practise both: totals[city] = (totals[city] ?? 0) + rent.' },
      { say: 'Different tenants: one business might lease in two buildings. A Set counts it once.' },
      { say: 'And the biggest lease: keep the best record seen so far, comparing rents. The same “find the best” pattern, on records.' },
      {
        check: {
          ask: 'Why group the leases into a Map by property, instead of filtering the leases array each time you need one building?',
          replies: [
            'Maps always use less memory',
            'Group once, then every lookup is one get instead of a scan',
            'filter does not work on objects',
            'Arrays cannot hold strings',
          ],
          right: 1,
          why: 'filter walks every lease, every time you ask. Group once into a Map, and every later question about a building is a single get. Same data, better shape.',
        },
      },
      { pause: 'Questions before the final build? Ask me anything — hold V to talk, or type it.' },
      { say: 'Where would a stack and a queue fit? A queue for repair requests as they come in. A stack behind an undo button when you edit a lease.' },
      {
        note: {
          prompt: 'Pick something real you would track — a portfolio, a business, a club. List three questions you would ask of it, and the structure for each.',
          example: 'My comps. 1. Comps in a city → Map: city → [comps]. 2. Have I seen this address? → Set. 3. Cheapest per square foot → array, sort a copy.',
        },
      },
      { say: 'Your final exercise: everything this class taught, in one small portfolio desk. Take it one function at a time — each one is its own small win.' },
      { say: 'Run after every function. If one fails, the test names tell you which — fix that one before you move on.' },
      {
        code: {
          title: 'The Portfolio Desk',
          kind: 'js',
          prompt: 'Your portfolio arrives as flat lease records. Write four functions, one at a time, and run after each:\n\n`tenantsByProperty(leases)` — a `Map` from each property to an array of its tenants, in order.\n`rentByCity(leases)` — a plain object from each city to its total rent.\n`tenantCount(leases)` — how many different tenants there are (one business may lease in two places).\n`topLease(leases)` — the lease record with the highest rent.\n\nDo not change `leases`.',
          starter: `const leases = [
  { property: 'Harbor Lofts', city: 'Riverton', tenant: 'Blue Fin Cafe', rent: 1400 },
  { property: 'Harbor Lofts', city: 'Riverton', tenant: 'Northside Dental', rent: 1250 },
  { property: 'Mill Yard', city: 'Oakley', tenant: 'Blue Fin Cafe', rent: 2100 },
  { property: 'Pine Court', city: 'Riverton', tenant: 'Corner Books', rent: 980 },
  { property: 'Mill Yard', city: 'Oakley', tenant: 'Pixel Gym', rent: 1900 },
];

function tenantsByProperty(leases) {
  const byProp = new Map();
  // for each lease: make sure its property has a list, then push the tenant
  return byProp;
}

function rentByCity(leases) {
  const totals = {};
  // for each lease: totals[city] = (totals[city] ?? 0) + rent
  return totals;
}

function tenantCount(leases) {
  // a Set of the tenant names, then its size
  return 0;
}

function topLease(leases) {
  // keep whichever lease has the higher rent
  return leases[0];
}
`,
          tests: [
            {
              name: 'tenants grouped by property',
              run: '[...tenantsByProperty(leases)]',
              expect: [
                ['Harbor Lofts', ['Blue Fin Cafe', 'Northside Dental']],
                ['Mill Yard', ['Blue Fin Cafe', 'Pixel Gym']],
                ['Pine Court', ['Corner Books']],
              ],
            },
            { name: 'a property with one tenant', run: "tenantsByProperty(leases).get('Pine Court')", expect: ['Corner Books'] },
            { name: 'rent totalled by city', run: 'rentByCity(leases)', expect: { Riverton: 3630, Oakley: 4000 } },
            { name: 'rentByCity on a one-lease list', run: "rentByCity([{ property: 'A', city: 'Hillcrest', tenant: 'T', rent: 500 }])", expect: { Hillcrest: 500 } },
            { name: 'each tenant counted once', run: 'tenantCount(leases)', expect: 4 },
            { name: 'the top lease', run: 'topLease(leases)', expect: { property: 'Mill Yard', city: 'Oakley', tenant: 'Blue Fin Cafe', rent: 2100 } },
            { name: 'leases is unchanged', run: '(topLease(leases), leases.map((l) => l.rent))', expect: [1400, 1250, 2100, 980, 1900] },
          ],
          hints: [
            '`tenantsByProperty`: loop the leases; if `!byProp.has(l.property)`, `set` it to `[]`; then `byProp.get(l.property).push(l.tenant)`.',
            '`rentByCity`: in a loop, `totals[l.city] = (totals[l.city] ?? 0) + l.rent;`. `tenantCount`: `return new Set(leases.map((l) => l.tenant)).size;`',
            '`topLease`: `let best = leases[0];` then loop, and `if (l.rent > best.rent) { best = l; }`. After the loop, `return best;`.',
          ],
          solution: `const leases = [
  { property: 'Harbor Lofts', city: 'Riverton', tenant: 'Blue Fin Cafe', rent: 1400 },
  { property: 'Harbor Lofts', city: 'Riverton', tenant: 'Northside Dental', rent: 1250 },
  { property: 'Mill Yard', city: 'Oakley', tenant: 'Blue Fin Cafe', rent: 2100 },
  { property: 'Pine Court', city: 'Riverton', tenant: 'Corner Books', rent: 980 },
  { property: 'Mill Yard', city: 'Oakley', tenant: 'Pixel Gym', rent: 1900 },
];

function tenantsByProperty(leases) {
  const byProp = new Map();
  for (const l of leases) {
    if (!byProp.has(l.property)) {
      byProp.set(l.property, []);
    }
    byProp.get(l.property).push(l.tenant);
  }
  return byProp;
}

function rentByCity(leases) {
  const totals = {};
  for (const l of leases) {
    totals[l.city] = (totals[l.city] ?? 0) + l.rent;
  }
  return totals;
}

function tenantCount(leases) {
  return new Set(leases.map((l) => l.tenant)).size;
}

function topLease(leases) {
  let best = leases[0];
  for (const l of leases) {
    if (l.rent > best.rent) {
      best = l;
    }
  }
  return best;
}
`,
          after: 'A Map, an object, a Set and an array, each answering the question it’s best at. That is data structures — and you have them.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would choose a data structure for a brand-new problem.',
          look: ['questions', 'order', 'lookup', 'unique', 'Map'],
          model: 'I start from the questions I will ask of the data, not the data itself. Order by position means an array; one thing’s named parts, an object; lookups or counts by key, a Map; unique values, a Set; most recent first, a stack; first come first served, a queue.',
        },
      },
      { say: 'Look at what you just did: flat rows in, four clear answers out, and not one long tangled loop.' },
      { say: 'You came in knowing arrays as lists. You leave able to shape data to fit the question — and that’s half of programming.' },
      { say: 'In CS 301, Algorithms, you’ll learn why some of these choices are fast and others slow. These structures come with you.' },
      { say: 'Build small things. Lots of them. That’s how understanding gets in. Thank you for building with me.' },
    ],
    recap: [
      'Choose a structure by the questions you will ask of the data.',
      'Array for order, object for one thing’s parts, Map for lookups and counts by key, Set for unique values.',
      'Stack for most recent first, queue for first come, first served.',
      'Data often arrives flat; group it once into the shape your questions need.',
    ],
    words: [
      { term: 'grouping', means: 'Collecting records under a shared key, like tenants by property.' },
      { term: 'data design', means: 'Deciding how data will be shaped before writing the code that uses it.' },
      { term: 'flat data', means: 'Data as one list of rows with nothing nested — like a spreadsheet.' },
      { term: '! (not)', means: 'Flips true to false and false to true: !byProp.has(x) means “x is not in it”.' },
    ],
    homework: {
      deed: 'Design the data for one real thing I track, then build it in JS',
      how: '1. Pick something real you track, or want to: your comps, a budget, your classes, your clients.\n2. On paper, write 3–5 questions you would want answered about it.\n3. Next to each question, write the structure that answers it best, using today’s cheat sheet.\n4. Open your browser’s console (F12, or Cmd+Option+J on a Mac) — or a file in VS Code — and type in a little real data as an array of objects.\n5. Write one function per question and run it. Save the code somewhere: it is the seed of a real tool.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
    },
  },
];
