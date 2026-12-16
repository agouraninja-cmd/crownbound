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
  // ───────────────────────────────────────────── 6
  {
    id: 'cs201-6',
    title: 'Messy Data: Missing, Blank and Wrong',
    minutes: 14,
    goals: [
      'Tell undefined, null and an empty string apart, and handle each',
      'Read fields safely with ?. and ?? and clean text into numbers',
      'Check your own function against answers you worked out by hand',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the six shapes. Now we use them on data that is as messy as the real thing.',
        board: {
          title: 'Messy Data',
          lines: [
            'Unit 2 · Practice',
            'Real data has blanks, typos and text where numbers belong',
            'Clean it once, at the door',
            'Then check your own work',
          ],
        },
      },
      { say: 'Here is the truth nobody tells beginners: most of a data job is cleaning. The tidy arrays in lesson one were a kindness.' },
      { say: 'Today’s case: a property manager emails you a rent roll exported from a spreadsheet. Your job is to total it. Look at what arrived.' },
      {
        say: 'Four rows, four different problems. Can you see them?',
        board: {
          title: 'The export',
          code: `const rows = [
  { unit: '1A', rent: '1,400', city: 'Pine' },
  { unit: '1B', rent: '', city: ' oakley ' },
  { unit: '2A', city: 'Pine' },
  { unit: '2B', rent: '950', city: null },
]; // four rows`,
        },
      },
      { say: 'The first rent is text with a comma in it. The second is empty text. The third has no rent field at all. And a city is null, another has stray spaces.' },
      {
        say: 'Three different kinds of nothing. Learn to tell them apart, because code treats each one differently.',
        board: {
          title: 'Three kinds of nothing',
          lines: [
            'undefined — the field is not there at all',
            'null — someone put “nothing” there on purpose',
            '"" — an empty piece of text',
            'row.rent is undefined for unit 2A',
          ],
        },
      },
      { say: 'The classic crash comes from reading inside nothing: row.tenant.name when tenant is missing. JavaScript says “Cannot read properties of undefined.”' },
      {
        say: 'The cure is two small operators. ?. means “if this is nothing, stop and give undefined”. ?? means “if the left side is nothing, use this instead”.',
        board: {
          title: 'Read safely',
          code: `const name = row.tenant?.name;
// no crash: undefined if tenant is missing

const city = row.city ?? 'Unknown';
// null or undefined become 'Unknown'

const a = '' ?? 5;   // ''  (not nothing!)
const b = '' || 5;   // 5   (|| skips '' and 0)`,
        },
      },
      {
        check: {
          ask: 'A row has rent: \'\' (empty text). What does row.rent ?? 0 give?',
          replies: ['0', 'An empty string', 'undefined', 'An error'],
          right: 1,
          why: '?? only replaces null and undefined. An empty string is a real value, so it stays. You must test for blank text yourself.',
        },
      },
      { say: 'Now the text-to-number problem. Number(\'950\') gives 950. But Number(\'1,400\') gives NaN, which means “not a number”, because of the comma.' },
      { say: 'And a nasty one: Number(\'\') gives 0, not NaN. A blank rent quietly becomes a free apartment, and your average drops. Always test for blank first.' },
      {
        say: 'Here is the pattern professionals use: one small function that turns whatever arrives into a clean number, or null for “no usable value”.',
        board: {
          title: 'One door for prices',
          code: `function toPrice(v) {
  if (v === undefined || v === null) {
    return null;
  }
  const t = String(v).replace('$', '').trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isNaN(n) ? null : n;
}`,
        },
      },
      { say: 'Why null and not 0 for a missing value? Because 0 is an answer, and null says “we do not know”. Mixing them lies to every total after.' },
      {
        check: {
          ask: 'What does Number(\'\') give?',
          replies: ['NaN', '0', 'null', 'An error'],
          right: 1,
          why: 'An empty string converts to 0. That is why a blank cell turns into a zero rent unless you catch it before converting.',
        },
      },
      { say: 'The last habit: check your own work. Work out one answer by hand before you run the function, then compare. If they differ, find which is wrong.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Clean the Rent Roll',
          kind: 'js',
          prompt: 'Rent rolls arrive messy: rent may be text like `\'1,400\'`, blank, missing or `\'n/a\'`; a city may have stray spaces or odd capitals, or be missing.\n\nWrite `toRent(v)`: a number, or `null` when there is no usable rent (my `toPrice` is the model, but rents have commas, not dollar signs).\n\nWrite `cleanRow(row)`: give back a NEW object `{ unit, rent, city }` with the rent through `toRent`, and the city trimmed and capitalised like `\'Oakley\'`, or `\'Unknown\'` if missing or blank. Do not change `row`.',
          starter: `function toRent(v) {
  // null, undefined, blank text and "n/a" all mean no rent: give null
  return v;
}

function cleanRow(row) {
  return row;
}
`,
          tests: [
            { name: 'toRent reads \'1,400\' as 1400', run: "toRent('1,400')", expect: 1400 },
            { name: 'toRent trims spaces', run: "toRent(' 950 ')", expect: 950 },
            { name: 'toRent keeps a number as it is', run: 'toRent(1200)', expect: 1200 },
            { name: 'toRent: blank text is null', run: "toRent('')", expect: null },
            { name: 'toRent: undefined is null', run: 'toRent(undefined)', expect: null },
            { name: 'toRent: \'n/a\' is null', run: "toRent('n/a')", expect: null },
            { name: 'cleanRow fixes a blank rent and a spaced city', run: "cleanRow({ unit: '1B', rent: '', city: ' oakley ' })", expect: { unit: '1B', rent: null, city: 'Oakley' } },
            { name: 'cleanRow: null city becomes Unknown', run: "cleanRow({ unit: '2B', rent: '950', city: null })", expect: { unit: '2B', rent: 950, city: 'Unknown' } },
            { name: 'cleanRow: missing rent, shouting city', run: "cleanRow({ unit: '2A', city: 'RIVERTON' })", expect: { unit: '2A', rent: null, city: 'Riverton' } },
            { name: 'cleanRow leaves the original row alone', run: "(() => { const r = { unit: '1A', rent: '1,400', city: ' x ' }; cleanRow(r); return r.rent; })()", expect: '1,400' },
          ],
          hints: [
            'Follow `toPrice`: return `null` for undefined and null, then trim, then return `null` if the text is empty.',
            'Take the commas out before converting: `String(v).replaceAll(\',\', \'\').trim()`. Then `Number(text)`, and `null` if it is `NaN`.',
            'For the city: `const city = (row.city ?? \'\').trim();` then capitalise with `city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()`.',
          ],
          solution: `function toRent(v) {
  if (v === undefined || v === null) return null;
  const text = String(v).replaceAll(',', '').trim();
  if (text === '') return null;
  const n = Number(text);
  return Number.isNaN(n) ? null : n;
}

function cleanRow(row) {
  const city = (row.city ?? '').trim();
  return {
    unit: row.unit,
    rent: toRent(row.rent),
    city: city === ''
      ? 'Unknown'
      : city.charAt(0).toUpperCase() + city.slice(1).toLowerCase(),
  };
}
`,
          after: 'That is the door every row now goes through. Everything after it can trust the shape.',
        },
      },
      {
        say: 'Now use it. Totals and averages must only count rents that exist, and say how many were missing. That is honest reporting.',
        board: {
          title: 'Report what you know',
          lines: [
            'known — rows with a usable rent',
            'missing — rows with null',
            'average — over the known rows only',
            'No known rows? The average is null, not 0',
          ],
        },
      },
      {
        code: {
          title: 'How Complete Is the Roll?',
          kind: 'js',
          prompt: 'Rows are already clean: each has a `rent` that is a number or `null`.\n\nWrite `rentReport(rows)` giving `{ known, missing, average }`: how many rows have a rent, how many are `null`, and the average of the known rents rounded to a whole dollar (`Math.round`), or `null` if none are known.\n\nCareful: a rent of `0` is known.',
          starter: `function rentReport(rows) {
  return { known: 0, missing: 0, average: null };
}
`,
          tests: [
            { name: 'three known, one missing', run: 'rentReport([{ rent: 1400 }, { rent: null }, { rent: 950 }, { rent: 1200 }])', expect: { known: 3, missing: 1, average: 1183 } },
            { name: 'nothing known: average is null', run: 'rentReport([{ rent: null }, { rent: null }])', expect: { known: 0, missing: 2, average: null } },
            { name: 'no rows at all', run: 'rentReport([])', expect: { known: 0, missing: 0, average: null } },
            { name: 'a rent of 0 still counts as known', run: 'rentReport([{ rent: 0 }, { rent: 1000 }])', expect: { known: 2, missing: 0, average: 500 } },
          ],
          hints: [
            'Make a list of the known rents first: `rows.map((r) => r.rent).filter((r) => r !== null)`.',
            '`missing` is `rows.length - known`. For the average, `reduce` the known rents to a sum, then divide.',
            'Test `r !== null`, never `r` alone: a rent of `0` is falsy but real.',
          ],
          solution: `function rentReport(rows) {
  const rents = rows.map((r) => r.rent).filter((r) => r !== null);
  const known = rents.length;
  const sum = rents.reduce((s, r) => s + r, 0);
  return {
    known,
    missing: rows.length - known,
    average: known === 0 ? null : Math.round(sum / known),
  };
}
`,
          after: 'Notice the 0 case. Plenty of real bugs are a falsy zero treated as nothing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a coworker why a missing rent should be null and not 0, and what goes wrong in the average if you use 0.',
          look: ['null', 'unknown', 'average', 'lower', 'zero', 'wrong'],
          model: 'Zero is an answer: it says the unit pays nothing. Null says we do not know. If you count missing rents as 0, the average is pulled too low and every total built on it is quietly wrong. Null rows get skipped and reported.',
        },
      },
    ],
    recap: [
      'undefined is missing, null is on purpose, and an empty string is a value: each needs its own test.',
      '?. reads inside possibly-missing things without crashing; ?? only replaces null and undefined.',
      'Convert text to numbers through one small function that returns null for “no usable value”. Number(\'\') is 0, so catch blanks first.',
      'Report how many values were missing, and work one answer out by hand before you trust the code.',
    ],
    words: [
      { term: 'null', means: 'A value someone put on purpose to mean “nothing here”.' },
      { term: 'undefined', means: 'What you get when a field or variable has no value at all.' },
      { term: '?. (optional chaining)', means: 'Reads a property, but gives undefined instead of crashing if the thing before it is missing.' },
      { term: 'NaN', means: '“Not a number”: what a failed conversion like Number(\'n/a\') gives.' },
      { term: 'data cleaning', means: 'Fixing blanks, typos and wrong types in data before you analyse it.' },
    ],
    homework: {
      deed: 'Clean a messy list of my own data with a toX function',
      how: '1. Pick a list from your life you could type in 8 rows: study sessions, workouts, purchases, books.\n2. Type it into a file in VS Code (or the browser console) as an array of objects, and make three rows messy on purpose: a number as text with a comma or symbol, a blank, a missing field.\n3. Write a toX(v) function like toRent that returns a number or null.\n4. Write cleanRow(row) that returns a new object and does not change the original.\n5. Print the cleaned rows with console.table(rows), and count how many values were null. Save the file.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining',
    },
  },

  // ───────────────────────────────────────────── 7
  {
    id: 'cs201-7',
    title: 'Group, Count and Rank',
    minutes: 14,
    goals: [
      'Total values by key with a Map',
      'Turn a Map into a sorted list and take the top few',
      'Break ties on purpose, and average per group',
    ],
    steps: [
      {
        say: 'Last time we cleaned the data. Today we ask it the question every manager asks: which are the biggest, and which are the busiest?',
        board: {
          title: 'Group, Count and Rank',
          lines: [
            'Total by key: a Map',
            'Map to a list: [...map.entries()]',
            'Rank: sort a copy, take the top few',
            'Break ties on purpose',
          ],
        },
      },
      { say: 'The case: the leasing manager asks, “Which two cities bring in the most rent?” You have one record per lease. Let’s walk it through, then you do one.' },
      { say: 'You know the counting pattern from lesson three: get the count so far, or 0, and add one. Totals are the same with the rent added instead of one.' },
      {
        say: 'Total rent per city. A Map from city to the running total.',
        board: {
          title: 'Total by key',
          code: `const totals = new Map();
for (const l of leases) {
  const soFar = totals.get(l.city) ?? 0;
  totals.set(l.city, soFar + l.rent);
}
// Map { 'Riverton' => 3630,
//       'Oakley' => 4000 }`,
        },
      },
      { say: 'A Map keeps order of first appearance, but it has no sort method. A Map is for lookup; to rank, you need an array.' },
      {
        say: 'The bridge from Map to array is entries. Spread it into brackets and you have an array of [key, value] pairs. Now you can sort.',
        board: {
          title: 'Rank them',
          code: `const ranked = [...totals.entries()]
  .sort((a, b) => b[1] - a[1]);
// [['Oakley', 4000], ['Riverton', 3630]]

const top2 = ranked.slice(0, 2);
// the two biggest`,
        },
      },
      { say: 'Each pair is [city, total], so b[1] - a[1] compares totals, biggest first. Spread made a fresh array, so sorting it harms nothing.' },
      {
        check: {
          ask: 'A teammate writes totals.sort((a, b) => b[1] - a[1]) directly on the Map. What happens?',
          replies: ['It sorts the Map', 'It sorts but keeps the old order', 'An error: a Map has no sort method', 'It returns undefined quietly'],
          right: 2,
          why: 'Only arrays have sort. Maps do not, so JavaScript throws “totals.sort is not a function”. Spread the entries into an array first.',
        },
      },
      { say: 'Now ties. When two cities share a total, which comes first? If you do not say, it depends on the order the data arrived: a bug waiting for Monday.' },
      {
        say: 'Break ties on purpose. Compare totals first. If they are equal the difference is 0, which is falsy, so || moves on to the name.',
        board: {
          title: 'Break ties',
          code: `.sort((a, b) =>
  b[1] - a[1] || a[0].localeCompare(b[0])
);
// same total? alphabetical by city
// localeCompare gives a negative, 0
// or positive number, like a - b`,
        },
      },
      { say: 'The same compare function as in lesson one, with one extra clause. Biggest total first; for equal totals, A before B.' },
      {
        say: 'One more question. An average needs two numbers at once: a sum and a count. Keep both per key, in a small object.',
        board: {
          title: 'Average per group',
          lines: [
            'Map: key → { sum, count }',
            'Each lease: add to sum, add 1 to count',
            'At the end: sum / count, per key',
            'Never average the averages',
          ],
        },
      },
      { say: 'Never average the averages: a city with 2 leases and a city with 20 do not count equally. Keep sums and counts, divide last.' },
      {
        check: {
          ask: 'Riverton has two leases averaging 1,000. Oakley has eight averaging 1,500. What is the average of all ten?',
          replies: ['1,250', '1,400', '1,500', '1,000'],
          right: 1,
          why: 'The totals are 2,000 and 12,000, so 14,000 over 10 leases is 1,400. Averaging 1,000 and 1,500 gives 1,250, which ignores how many leases each city has.',
        },
      },
      { pause: 'Questions before you try it yourself? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The Top Cities',
          kind: 'js',
          prompt: 'Write `topCities(leases, n)`. Each lease is `{ city, rent }`. Give back the `n` cities with the highest total rent, as an array of `[city, total]` pairs, biggest first.\n\nWhen two cities have the same total, the one that comes first alphabetically goes first. Do not change `leases`.',
          starter: `function topCities(leases, n) {
  const totals = new Map();
  // add each lease's rent to its city's total
  return [];
}
`,
          tests: [
            { name: 'two biggest cities', run: "topCities([{ city: 'Riverton', rent: 1400 }, { city: 'Oakley', rent: 2100 }, { city: 'Riverton', rent: 1250 }, { city: 'Pine', rent: 980 }], 2)", expect: [['Riverton', 2650], ['Oakley', 2100]] },
            { name: 'n larger than the number of cities gives them all', run: "topCities([{ city: 'A', rent: 5 }, { city: 'B', rent: 7 }], 5)", expect: [['B', 7], ['A', 5]] },
            { name: 'ties go alphabetical', run: "topCities([{ city: 'Zed', rent: 100 }, { city: 'Abe', rent: 100 }, { city: 'Mid', rent: 100 }], 3)", expect: [['Abe', 100], ['Mid', 100], ['Zed', 100]] },
            { name: 'no leases, no cities', run: 'topCities([], 3)', expect: [] },
            { name: 'the leases are not changed', run: "(() => { const ls = [{ city: 'B', rent: 2 }, { city: 'A', rent: 1 }]; topCities(ls, 1); return ls.map((l) => l.city); })()", expect: ['B', 'A'] },
          ],
          hints: [
            'Fill the Map like the board: `totals.set(l.city, (totals.get(l.city) ?? 0) + l.rent)`.',
            'Then `[...totals.entries()]`, sort it with `b[1] - a[1] || a[0].localeCompare(b[0])`, and `slice(0, n)`.',
            'Return the sliced array. `slice` with an `n` bigger than the length just gives everything.',
          ],
          solution: `function topCities(leases, n) {
  const totals = new Map();
  for (const l of leases) {
    totals.set(l.city, (totals.get(l.city) ?? 0) + l.rent);
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}
`,
          after: 'Total, spread, sort a copy, slice. That four-step shape answers a whole family of “top N” questions.',
        },
      },
      {
        code: {
          title: 'Average Rent per City',
          kind: 'js',
          prompt: 'Now an average. Write `averageByCity(leases)`: a plain object from each city to its average rent, rounded to a whole dollar with `Math.round`.\n\nKeep a sum and a count per city, and divide at the end. Do not average averages.',
          starter: `function averageByCity(leases) {
  const stats = new Map();
  // per city: { sum, count }
  const result = {};
  return result;
}
`,
          tests: [
            { name: 'two cities', run: "averageByCity([{ city: 'Riverton', rent: 1000 }, { city: 'Oakley', rent: 1500 }, { city: 'Riverton', rent: 1100 }])", expect: { Riverton: 1050, Oakley: 1500 } },
            { name: 'rounded to a whole dollar', run: "averageByCity([{ city: 'A', rent: 1000 }, { city: 'A', rent: 1000 }, { city: 'A', rent: 1001 }])", expect: { A: 1000 } },
            { name: 'uneven group sizes are weighted properly', run: "averageByCity([{ city: 'R', rent: 1000 }, { city: 'R', rent: 1000 }, { city: 'O', rent: 1500 }]).R", expect: 1000 },
            { name: 'no leases, no keys', run: 'averageByCity([])', expect: {} },
          ],
          hints: [
            'Per lease: `const s = stats.get(l.city) ?? { sum: 0, count: 0 };` then add `l.rent` to `sum` and `1` to `count`, and `set` it back.',
            'Afterwards loop `for (const [city, s] of stats)` and set `result[city]`.',
            '`result[city] = Math.round(s.sum / s.count);`',
          ],
          solution: `function averageByCity(leases) {
  const stats = new Map();
  for (const l of leases) {
    const s = stats.get(l.city) ?? { sum: 0, count: 0 };
    s.sum += l.rent;
    s.count += 1;
    stats.set(l.city, s);
  }
  const result = {};
  for (const [city, s] of stats) {
    result[city] = Math.round(s.sum / s.count);
  }
  return result;
}
`,
          after: 'Sum and count together, divide last. That is how every spreadsheet pivot table works under the hood.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps for any “top N by total” question, in your own words.',
          example: 'Total by key in a Map. Spread entries into an array. Sort with a tie-break. Slice the first N.',
        },
      },
    ],
    recap: [
      'Total by key: get the running total or 0, add, and set it back into a Map.',
      'A Map cannot sort. Spread its entries into an array, sort that, then slice the top few.',
      'Break ties on purpose, such as b[1] - a[1] || a[0].localeCompare(b[0]), so the answer never depends on input order.',
      'An average needs a sum and a count per key; divide at the end and never average averages.',
    ],
    words: [
      { term: 'entries', means: 'The [key, value] pairs of a Map or object, as an array you can sort.' },
      { term: 'tie-break', means: 'A second rule that decides order when the first rule says two items are equal.' },
      { term: 'localeCompare', means: 'A string method that returns a negative, zero or positive number for sorting text.' },
      { term: 'top N', means: 'The first N items after sorting from biggest to smallest.' },
    ],
    homework: {
      deed: 'Find the top 3 categories in 15 real rows I track by hand',
      how: '1. Write down 15 real rows from your own life with a category and a number each: a week of purchases, workout minutes, study hours.\n2. Type them into a file as an array of objects.\n3. Write topCategories(rows, n) with a Map, spread entries, a sort with a tie-break, and slice.\n4. Run it with n = 3 and print the result with console.table.\n5. Say in a comment one thing the ranking tells you that you did not already know.',
    },
  },

  // ───────────────────────────────────────────── 8
  {
    id: 'cs201-8',
    title: 'Set Operations: Who Is In, Who Is Out',
    minutes: 13,
    goals: [
      'Find what is in one list but not another with a Set',
      'Compute the overlap and the union of two lists',
      'Normalise values first, and avoid putting objects in a Set',
    ],
    steps: [
      {
        say: 'Today the question is about two lists at once. Who is on this one but not that one? Who is on both? Sets were made for this.',
        board: {
          title: 'Set Operations',
          lines: [
            'Difference: in A but not in B',
            'Intersection: in both',
            'Union: in either',
            'Clean the values first',
          ],
        },
      },
      { say: 'The case: it is the fifth of the month. You have a list of every tenant’s email and a list of the emails that paid. Who still owes?' },
      {
        say: 'The three operations, drawn as lists. These come up constantly: who attended, who signed up, who is on both mailing lists.',
        board: {
          title: 'A = [a, b, c]   B = [b, c, d]',
          lines: [
            'In A but not B (difference): a',
            'In both (intersection): b, c',
            'In either (union): a, b, c, d',
            'In exactly one (symmetric difference): a, d',
          ],
        },
      },
      { say: 'These sound like set theory from math class, and they are. A Set is the data structure that makes them one line each.' },
      { say: 'You can do these with arrays and includes, but includes scans the whole list every time. A Set answers has in one step, even for huge lists.' },
      {
        say: 'Put one list in a Set, then filter the other. This works in every browser.',
        board: {
          title: 'The filter-and-has pattern',
          code: `const paid = new Set(['b@x.com', 'c@x.com']);

const owing = all.filter((e) => !paid.has(e));
const both = all.filter((e) => paid.has(e));

const joined = [...all, ...paid];
const everyone = [...new Set(joined)];
// a Set removes the repeats`,
        },
      },
      { say: 'Very recent browsers also have built-in methods like set.difference(). They are handy, but older ones lack them, so filter and has is the safe choice.' },
      {
        check: {
          ask: 'With paid as a Set, what does all.filter((e) => !paid.has(e)) give you?',
          replies: ['The emails in both lists', 'The emails in all that are not in paid', 'The emails in paid that are not in all', 'All the emails, unchanged'],
          right: 1,
          why: 'The ! flips has, so only emails NOT in paid pass the filter. That is the difference: the people who still owe.',
        },
      },
      { say: 'Now the first trap. Sets compare exactly. \'Ava@x.com\' and \'ava@x.com \' are two different values, so Ava looks unpaid when she paid.' },
      {
        say: 'Clean first, compare second. A tiny normalise function, used on both lists, fixes it.',
        board: {
          title: 'Normalise first',
          code: `const norm = (e) => e.trim().toLowerCase();

const paid = new Set(paidRaw.map(norm));
const owing = allRaw
  .map(norm)
  .filter((e) => !paid.has(e));`,
        },
      },
      { say: 'Same lesson as lesson six: clean once, at the door. Here the door is the function you map over both lists before the Set sees them.' },
      {
        say: 'The second trap is objects. A Set tells objects apart by identity, not by what is inside them.',
        board: {
          title: 'Objects in a Set',
          code: `const s = new Set();
s.add({ id: 1 });
s.add({ id: 1 });
console.log(s.size);   // 2  — two objects

// put the id in the Set, not the object
const ids = new Set(people.map((p) => p.id));`,
        },
      },
      { say: 'Two objects that look the same are still two objects, so a Set of objects removes no duplicates. Put a simple value, like an id or email, in the Set.' },
      {
        check: {
          ask: 'You have two lists of tenant objects, loaded separately. You put each into a Set and look for overlap. What goes wrong?',
          replies: ['Nothing; Sets compare contents', 'Nothing matches, because the objects are different even with equal contents', 'Sets refuse objects', 'It matches every object'],
          right: 1,
          why: 'Sets compare objects by identity. Objects loaded separately are never the same object, so nothing overlaps. Use ids or emails instead.',
        },
      },
      { pause: 'Questions before the exercises? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Who Still Owes?',
          kind: 'js',
          prompt: 'Write `notPaid(allEmails, paidEmails)`. Both lists are raw and messy: extra spaces and mixed capitals.\n\nGive back the emails from `allEmails` that are NOT in `paidEmails`, cleaned (trimmed, lower case), in the order they first appear, with no repeats.',
          starter: `const norm = (e) => e.trim().toLowerCase();

function notPaid(allEmails, paidEmails) {
  return [];
}
`,
          tests: [
            { name: 'finds who has not paid', run: "notPaid(['ava@x.com', 'ben@x.com', 'cy@x.com'], ['ben@x.com'])", expect: ['ava@x.com', 'cy@x.com'] },
            { name: 'ignores case and spaces when matching', run: "notPaid(['Ava@x.com ', 'Ben@x.com'], [' ava@X.com'])", expect: ['ben@x.com'] },
            { name: 'a repeated email is listed once', run: "notPaid(['a@x.com', 'A@x.com', 'b@x.com'], [])", expect: ['a@x.com', 'b@x.com'] },
            { name: 'everyone paid: empty', run: "notPaid(['a@x.com'], ['a@x.com', 'z@x.com'])", expect: [] },
            { name: 'it uses a Set', uses: 'new Set' },
          ],
          hints: [
            'Clean both lists with `norm`: `allEmails.map(norm)` and `paidEmails.map(norm)`.',
            'Make `const paid = new Set(...)` from the cleaned paid list, then `filter` the cleaned list for `!paid.has(e)`.',
            'To drop repeats, wrap the result: `[...new Set(result)]` keeps the first of each.',
          ],
          solution: `const norm = (e) => e.trim().toLowerCase();

function notPaid(allEmails, paidEmails) {
  const paid = new Set(paidEmails.map(norm));
  const owing = allEmails.map(norm).filter((e) => !paid.has(e));
  return [...new Set(owing)];
}
`,
          after: 'Normalise, set, filter, dedupe. That is a real reconciliation, and people do it in spreadsheets by hand every month.',
        },
      },
      {
        code: {
          title: 'Compare Two Lists',
          kind: 'js',
          prompt: 'Write `compareLists(a, b)` for two lists of simple values (no cleaning needed). Give back `{ both, onlyA, onlyB }`: the values in both, only in `a`, and only in `b`.\n\nEach list is sorted alphabetically, with no repeats.',
          starter: `function compareLists(a, b) {
  return { both: [], onlyA: [], onlyB: [] };
}
`,
          tests: [
            { name: 'the three groups', run: "compareLists(['a', 'b', 'c'], ['b', 'c', 'd'])", expect: { both: ['b', 'c'], onlyA: ['a'], onlyB: ['d'] } },
            { name: 'repeats and order are tidied', run: "compareLists(['z', 'a', 'a'], ['a', 'q'])", expect: { both: ['a'], onlyA: ['z'], onlyB: ['q'] } },
            { name: 'an empty list', run: "compareLists([], ['x'])", expect: { both: [], onlyA: [], onlyB: ['x'] } },
            { name: 'the inputs are not changed', run: "(() => { const a = ['b', 'a']; compareLists(a, ['a']); return a; })()", expect: ['b', 'a'] },
          ],
          hints: [
            'Make a Set of each: `const sa = new Set(a)` and `const sb = new Set(b)`.',
            'Loop over each Set (that also removes repeats) and use `.has` on the other.',
            '`[...sa].filter((x) => sb.has(x)).sort()`. Do the same with `!sb.has(x)` for onlyA, and swap for onlyB.',
          ],
          solution: `function compareLists(a, b) {
  const sa = new Set(a);
  const sb = new Set(b);
  return {
    both: [...sa].filter((x) => sb.has(x)).sort(),
    onlyA: [...sa].filter((x) => !sb.has(x)).sort(),
    onlyB: [...sb].filter((x) => !sa.has(x)).sort(),
  };
}
`,
          after: 'Three filters off two Sets. You will write this shape again and again.',
        },
      },
      {
        note: {
          prompt: 'Name two real pairs of lists from your life where “who is on one but not the other” would be useful.',
          example: 'Friends I invited vs friends who replied. Books I own vs books I have read.',
        },
      },
    ],
    recap: [
      'Put one list in a Set, then filter the other with has or !has to get overlap or difference.',
      'A Set removes repeats, so [...new Set(list)] is the one-line way to de-duplicate.',
      'Sets compare exactly, so trim and lower-case values with one function before they go in.',
      'Do not put objects in a Set to compare them: put an id or an email instead.',
    ],
    words: [
      { term: 'difference', means: 'The items in one list that are not in another.' },
      { term: 'intersection', means: 'The items that are in both lists.' },
      { term: 'union', means: 'Every item that is in either list, counted once.' },
      { term: 'normalise', means: 'Rewriting values into one standard form, like trimmed lower case, so equal things look equal.' },
      { term: 'reconcile', means: 'Compare two records of the same thing and find where they disagree.' },
    ],
    homework: {
      deed: 'Reconcile two real lists from my life with Sets',
      how: '1. Choose two lists of 8–12 items from your life, such as friends invited vs friends who replied, or movies you want to see vs movies you have seen.\n2. Type each one into a file as an array, and make some entries messy: capital letters, extra spaces, a repeat.\n3. Write norm(), then notReplied(a, b) with a Set, and print the result.\n4. Also print the values in both lists and the union.\n5. Add a comment saying what you would do next with the answer.',
    },
  },

  // ───────────────────────────────────────────── 9
  {
    id: 'cs201-9',
    title: 'Undo, Redo and Waiting Lines',
    minutes: 14,
    goals: [
      'Build undo and redo from two stacks',
      'Follow a queue by hand through arrivals and service',
      'Choose a stack or a queue for a real problem',
    ],
    steps: [
      {
        say: 'Stacks and queues looked small in lesson four. Today you see where they live in real software: undo buttons and waiting lines.',
        board: {
          title: 'Undo, Redo and Waiting Lines',
          lines: [
            'Undo and the back button: stacks',
            'Redo needs a second stack',
            'Help desks and print jobs: queues',
            'Trace one by hand before you code it',
          ],
        },
      },
      { say: 'The case: a teammate is building a small lease editor, and the manager wants an undo button. You will build the engine behind it.' },
      { say: 'Undo is a stack because you always undo the most recent change first. Last in, first out. You met that rule in lesson four.' },
      {
        say: 'Keep every earlier version of the text on a stack. Each edit pushes the old text. Undo pops the latest one back.',
        board: {
          title: 'Undo with one stack',
          lines: [
            'text is "", undo stack is []',
            'type "Hi"  → push "", text "Hi"',
            'type " there" → push "Hi", text "Hi there"',
            'undo → pop "Hi", text is "Hi"',
          ],
        },
      },
      { say: 'But if you undo, you may change your mind. Redo needs somewhere to keep what undo threw away. That is a second stack.' },
      {
        say: 'Undo moves the current text onto the redo stack, and takes the last one off the undo stack. Redo does the opposite.',
        board: {
          title: 'Two stacks',
          code: `undo() {
  if (this.past.length === 0) return;
  this.future.push(this.text);
  this.text = this.past.pop();
}
// redo() does the mirror image:
// push text to past, pop from future`,
        },
      },
      {
        check: {
          ask: 'You type A, then B, then undo twice, then type C. What can you redo?',
          replies: ['B', 'A and B', 'Nothing; typing C cleared the redo stack', 'C'],
          right: 2,
          why: 'Every editor follows this rule: a new edit wipes the redo stack, because those future versions no longer follow from where you are.',
        },
      },
      { say: 'Redo is the half beginners forget, and it is where the second stack earns its keep.' },
      { say: 'That rule is the part beginners miss. Type, then clear the future stack: this.future = []. Without it redo would bring back text that makes no sense.' },
      { say: 'Now the other shape: a queue. Customers waiting at a help desk: the first to arrive is the first served. First in, first out.' },
      {
        say: 'Trace a queue by hand. Arrivals join the back. Serving takes from the front.',
        board: {
          title: 'A queue, traced',
          lines: [
            'Start: [ ]',
            'A arrives → [A]     B arrives → [A, B]',
            'serve → A leaves → [B]',
            'C arrives → [B, C]     serve → B leaves → [C]',
          ],
        },
      },
      { say: 'In JavaScript, push joins the back and shift serves the front. On a very large array shift can be slow, so big systems track a front position.' },
      {
        check: {
          ask: 'Which structure fits a browser’s Back button?',
          replies: ['A queue', 'A stack', 'A Set', 'A Map'],
          right: 1,
          why: 'Back goes to the page you visited most recently, so the latest page must come off first: a stack.',
        },
      },
      { say: 'One honest limit: a queue serves strictly by arrival. If urgent jobs must jump ahead you need a priority queue. That is CS 301.' },
      { pause: 'Questions before you build it? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Who is served third?',
          prompt: 'A help desk starts empty. In order: A arrives, B arrives, C arrives, serve one, D arrives, serve one, E arrives, serve one. Which person is served third? (a letter)',
          answer: 'C',
          hints: [
            'Write the line out after each event. The first serve takes whoever is at the front.',
            'After the first serve, A has gone and the line is B, C. D joins: B, C, D. The second serve takes B.',
            'The line is now C, D. E joins at the back. The third serve takes the front of the line.',
          ],
          solution: 'Line after each step: A,B,C → serve A → B,C → D joins: B,C,D → serve B → C,D → E joins: C,D,E → serve C. Third served: C.',
          after: 'Hand-tracing is how you test a queue before you code it, and how you debug one after.',
        },
      },
      {
        code: {
          title: 'Build the Editor Engine',
          kind: 'js',
          prompt: 'Build a class `Editor` with a `text` field starting as `\'\'`, and two arrays `past` and `future`.\n\n`type(s)` — push the current text onto `past`, clear `future`, then add `s` to the end of `text`.\n`undo()` — if `past` has something, push the current text onto `future` and make `text` the last item popped from `past`.\n`redo()` — the mirror image. Both do nothing when there is nothing to go back to.',
          starter: `class Editor {
  constructor() {
    this.text = '';
    this.past = [];
    this.future = [];
  }

  type(s) {
  }

  undo() {
  }

  redo() {
  }
}
`,
          tests: [
            { name: 'typing builds the text', run: "(() => { const e = new Editor(); e.type('Hi'); e.type(' there'); return e.text; })()", expect: 'Hi there' },
            { name: 'undo takes back the last edit', run: "(() => { const e = new Editor(); e.type('Hi'); e.type(' there'); e.undo(); return e.text; })()", expect: 'Hi' },
            { name: 'undo twice goes back to empty', run: "(() => { const e = new Editor(); e.type('Hi'); e.type(' there'); e.undo(); e.undo(); return e.text; })()", expect: '' },
            { name: 'undo with nothing to undo changes nothing', run: "(() => { const e = new Editor(); e.undo(); e.type('a'); e.undo(); e.undo(); return e.text; })()", expect: '' },
            { name: 'redo brings it back', run: "(() => { const e = new Editor(); e.type('Hi'); e.type(' there'); e.undo(); e.redo(); return e.text; })()", expect: 'Hi there' },
            { name: 'redo with nothing to redo changes nothing', run: "(() => { const e = new Editor(); e.type('Hi'); e.redo(); return e.text; })()", expect: 'Hi' },
            { name: 'a new edit clears redo', run: "(() => { const e = new Editor(); e.type('A'); e.type('B'); e.undo(); e.type('C'); e.redo(); return e.text; })()", expect: 'AC' },
          ],
          hints: [
            '`type(s)`: `this.past.push(this.text); this.future = []; this.text = this.text + s;`',
            '`undo()`: `if (this.past.length === 0) return;` then `this.future.push(this.text);` then `this.text = this.past.pop();`',
            '`redo()` is `undo` with the two arrays swapped: guard on `this.future`, push the text onto `this.past`, pop from `this.future`.',
          ],
          solution: `class Editor {
  constructor() {
    this.text = '';
    this.past = [];
    this.future = [];
  }

  type(s) {
    this.past.push(this.text);
    this.future = [];
    this.text = this.text + s;
  }

  undo() {
    if (this.past.length === 0) return;
    this.future.push(this.text);
    this.text = this.past.pop();
  }

  redo() {
    if (this.future.length === 0) return;
    this.past.push(this.text);
    this.text = this.future.pop();
  }
}
`,
          after: 'That is the core of every undo button you have ever used. Two stacks and one rule.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why undo uses a stack and a help desk uses a queue.',
          look: ['stack', 'queue', 'recent', 'first', 'last', 'order'],
          model: 'Undo must reverse the most recent change first, so the last item in is the first out: a stack. A help desk must serve people in the order they arrived, so the first in is the first out: a queue.',
        },
      },
    ],
    recap: [
      'Undo is a stack: every edit pushes the old state, and undo pops the latest one back.',
      'Redo needs a second stack for what undo removed, and any new edit must clear it.',
      'A queue serves strictly in arrival order: push to join, shift to serve. Trace one by hand to test it.',
      'Pick by the order you need: most recent first is a stack, first come first served is a queue.',
    ],
    words: [
      { term: 'history', means: 'The list of earlier states a program keeps so you can go back.' },
      { term: 'LIFO', means: 'Last in, first out: how a stack hands items back.' },
      { term: 'FIFO', means: 'First in, first out: how a queue hands items back.' },
      { term: 'priority queue', means: 'A queue where urgent items can jump ahead; it is a different structure.' },
      { term: 'trace', means: 'Following a program by hand, one step at a time, writing down what changes.' },
    ],
    homework: {
      deed: 'Hand-trace a queue and a stack for a real situation, then code it',
      how: '1. Pick one real situation: your browser tabs closing, a to-do list you work through in order, a line at a coffee shop.\n2. On paper, decide whether it is a stack or a queue and say why in one sentence.\n3. Write out 6 events (join, serve, undo) and the state of the list after each.\n4. In a file, code the structure with push and pop or shift, and run your 6 events.\n5. Check the final state matches your paper trace. If not, find which one was wrong.',
    },
  },
  // ───────────────────────────────────────────── 10
  {
    id: 'cs201-10',
    title: 'From Spreadsheet to Records: Reading a CSV',
    minutes: 14,
    goals: [
      'Turn the text of a CSV export into an array of records',
      'Find the rows that do not fit before they corrupt a report',
      'Handle a client’s file safely and report back clearly',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. From here, each lesson is a case like the ones you would get at work. This one begins with an email and an attachment.',
        board: {
          title: 'Reading a CSV',
          lines: [
            'Unit 3 · On the Job',
            'CSV: a spreadsheet saved as plain text',
            'Header row, then one record per line',
            'Check every line before you trust it',
          ],
        },
      },
      { say: 'Dana from the leasing office writes: “Attached is this month’s rent roll, exported from our property system. Can you total it by city?”' },
      { say: 'The attachment is rent-roll.csv. CSV means comma-separated values: a spreadsheet saved as plain text. Excel and Google Sheets both export it.' },
      {
        say: 'In Excel it is Save As, then CSV. In Google Sheets it is File, Download, CSV. Open it in a text editor and this is what you see.',
        board: {
          title: 'rent-roll.csv, as text',
          code: `unit,tenant,rent,city
1A,Blue Fin Cafe,1400,Pine
1B,Northside Dental,1250,Oakley
2A,Corner Books,980,Pine`,
        },
      },
      { say: 'The first line is the header: the names of the columns. Every line after it is one record, and commas separate its cells.' },
      {
        say: 'To read it in JavaScript: split the text into lines, split each line at the commas, then pair each cell with its header.',
        board: {
          title: 'Text to records',
          code: `const lines = text.split(/\\r?\\n/);
const headers = lines[0].split(',');
const row = {};
const cells = lines[1].split(',');
headers.forEach((h, i) => {
  row[h] = cells[i];
});
// { unit: '1A', tenant: 'Blue Fin Cafe', ... }`,
        },
      },
      { say: 'The /\\r?\\n/ matters. Windows ends each line with two characters, \\r and \\n. Splitting on \\n alone leaves a stray \\r on every last cell.' },
      { say: 'Everything you read from a file is text. The rent is \'1400\', not 1400. Convert it after you read it, the same way you did in lesson six.' },
      {
        check: {
          ask: 'You split a Windows CSV with text.split(\'\\n\'). What is likely wrong with the last cell of each line?',
          replies: ['Nothing', 'It has an invisible \\r on the end', 'It is missing', 'It is a number'],
          right: 1,
          why: 'Windows line endings are \\r\\n. Splitting on \\n alone leaves the \\r on the end of each line, so a value like \'Pine\' becomes \'Pine\\r\'.',
        },
      },
      {
        say: 'Now the trap that bites every beginner. What if a business is named Blue Fin Cafe, LLC? The export puts quotes around it.',
        board: {
          title: 'A comma inside a cell',
          code: `unit,tenant,rent
1A,"Blue Fin Cafe, LLC",1400

// line.split(',') gives FOUR cells:
// 1A | "Blue Fin Cafe | LLC" | 1400`,
        },
      },
      { say: 'Splitting on commas cannot tell a separator from a comma inside quotes. For files like that, real projects use a CSV library, such as Papa Parse.' },
      { say: 'But you can still protect yourself. If a line has a different number of cells than the header, something is off. Find those lines and report them.' },
      {
        check: {
          ask: 'The header has 4 columns. A line splits into 5 cells. What is the most likely cause?',
          replies: ['The file is empty', 'A quoted cell contains a comma', 'The rent is too big', 'The header is wrong'],
          right: 1,
          why: 'A cell like "Blue Fin Cafe, LLC" holds a comma, so a plain split makes an extra cell. That is the signal to use a real CSV parser.',
        },
      },
      { say: 'Two professional habits. Never edit the original export: work on a copy. And the rent roll holds real people’s names, so share the least you can.' },
      { say: 'Spreadsheets add more surprises. Excel can drop leading zeros, so ZIP code 02134 becomes 2134, and some countries use semicolons instead of commas.' },
      { pause: 'Questions before you build the reader? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Read the Rent Roll',
          kind: 'js',
          prompt: 'Write `parseCsv(text)`. The first line is the header. Give back an array of objects, one per record, with every value as trimmed text.\n\nHandle Windows line endings, skip blank lines, and give `\'\'` for a cell a short line leaves out. A header with no records gives `[]`.',
          starter: `function parseCsv(text) {
  return [];
}
`,
          tests: [
            { name: 'a simple file', run: "parseCsv('unit,rent,city\\n1A,1400,Pine\\n1B,950,Oakley')", expect: [{ unit: '1A', rent: '1400', city: 'Pine' }, { unit: '1B', rent: '950', city: 'Oakley' }] },
            { name: 'Windows line endings, spaces and blank lines', run: "parseCsv('unit, rent\\r\\n1A , 1400\\r\\n\\r\\n1B,950\\r\\n')", expect: [{ unit: '1A', rent: '1400' }, { unit: '1B', rent: '950' }] },
            { name: 'a short line gets empty cells', run: "parseCsv('a,b,c\\n1,2')", expect: [{ a: '1', b: '2', c: '' }] },
            { name: 'a header and no records', run: "parseCsv('a,b')", expect: [] },
            { name: 'empty text', run: "parseCsv('')", expect: [] },
          ],
          hints: [
            'Split on `/\\r?\\n/`, then `filter` out lines where `line.trim() === \'\'`.',
            'Headers: `lines[0].split(\',\').map((h) => h.trim())`. Then for each later line, split and trim the cells the same way.',
            'Build each record with `headers.forEach((h, i) => { row[h] = cells[i] ?? \'\'; })`. Return `[]` early if there are no lines.',
          ],
          solution: `function parseCsv(text) {
  const lines = text.split(/\\r?\\n/).filter((l) => l.trim() !== '');
  if (lines.length === 0) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cells = line.split(',').map((c) => c.trim());
    const row = {};
    headers.forEach((h, i) => {
      row[h] = cells[i] ?? '';
    });
    return row;
  });
}
`,
          after: 'That reads most simple exports. Everything is still text, so the cleaning from lesson six comes next.',
        },
      },
      {
        code: {
          title: 'Find the Bad Lines',
          kind: 'js',
          prompt: 'Write `badLines(text)`: the line numbers, counting from 1 as a text editor does, whose number of cells is different from the header’s. Blank lines are skipped, but they still count in the numbering.\n\nA cell is whatever sits between commas, so a quoted comma makes an extra one.',
          starter: `function badLines(text) {
  return [];
}
`,
          tests: [
            { name: 'a short line and a long line', run: "badLines('a,b\\n1,2\\n3\\n4,5,6\\n\\n7,8')", expect: [3, 4] },
            { name: 'a quoted comma is caught', run: "badLines('name,rent\\n\"Fin, LLC\",1400')", expect: [2] },
            { name: 'a clean file has none', run: "badLines('a,b\\n1,2\\n3,4')", expect: [] },
            { name: 'Windows line endings are fine', run: "badLines('a,b\\r\\n1,2\\r\\n3\\r\\n')", expect: [3] },
          ],
          hints: [
            'The header decides the width: `text.split(/\\r?\\n/)[0].split(\',\').length`.',
            'Use `forEach((line, i) => …)` over the split lines. The line number is `i + 1`.',
            'Skip the blank ones with `if (line.trim() === \'\') return;`, and push `i + 1` when `line.split(\',\').length !== width`.',
          ],
          solution: `function badLines(text) {
  const lines = text.split(/\\r?\\n/);
  const width = lines[0].split(',').length;
  const bad = [];
  lines.forEach((line, i) => {
    if (line.trim() === '') return;
    if (line.split(',').length !== width) bad.push(i + 1);
  });
  return bad;
}
`,
          after: 'This is the reply Dana needs: not “it broke”, but “lines 3 and 4 do not fit”.',
        },
      },
      {
        note: {
          prompt: 'Write the short reply to Dana: what you loaded, what was wrong, and what you need from her.',
          example: 'Dana, I loaded 41 records from rent-roll.csv. Lines 12 and 30 have an extra comma inside a tenant name. Can you re-export with a different delimiter, or confirm the correct rent for those two?',
        },
      },
    ],
    recap: [
      'A CSV is text: split into lines, split lines into cells, and pair each cell with its header.',
      'Split lines on /\\r?\\n/, trim cells, and remember every value arrives as text until you convert it.',
      'A line with the wrong number of cells is a warning, often a quoted comma; real projects use a CSV library.',
      'Work on a copy, share only what is needed, and report problems by line number.',
    ],
    words: [
      { term: 'CSV', means: 'Comma-separated values: a spreadsheet saved as plain text, one record per line.' },
      { term: 'header row', means: 'The first line of a CSV, naming each column.' },
      { term: 'delimiter', means: 'The character that separates cells, usually a comma.' },
      { term: 'parse', means: 'Read text and turn it into structured data a program can use.' },
      { term: 'export', means: 'Saving data out of one program in a file another can read.' },
    ],
    homework: {
      deed: 'Export a real CSV from my own sheet and load it in JavaScript',
      how: '1. Make or open a small spreadsheet of your own, 6 or more rows, such as a budget, a workout log or a class schedule.\n2. Export it: in Google Sheets File, Download, Comma-separated values; in Excel Save As, CSV.\n3. Open the .csv in a text editor and look at it. Add one line on purpose with a comma inside a quoted cell.\n4. Paste the text into a JavaScript template string in the browser console or a file, and run your parseCsv and badLines on it.\n5. Write two sentences: how many records loaded, and which lines did not fit.',
      link: 'https://www.rfc-editor.org/rfc/rfc4180',
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'cs201-11',
    title: 'JSON From an API',
    minutes: 14,
    goals: [
      'Read and write JSON, and catch bad JSON without crashing',
      'Flatten nested API data with flatMap and safe reads',
      'Know what JSON cannot hold, including Maps and Sets',
    ],
    steps: [
      {
        say: 'CSV is how spreadsheets travel. JSON is how programs talk to each other. Almost every web service you will ever call sends it.',
        board: {
          title: 'JSON From an API',
          lines: [
            'JSON: text that looks like objects and arrays',
            'JSON.parse: text to data',
            'JSON.stringify: data to text',
            'Not everything survives the trip',
          ],
        },
      },
      { say: 'The case: a teammate runs a small listings service. Your dashboard needs the rent of every unit, with its owner. Here is what the service sends back.' },
      {
        say: 'A typical API reply: a status, then a data object, with lists nested inside lists. Real responses are rarely flat.',
        board: {
          title: 'An API response',
          code: `{
  "status": "ok",
  "data": { "listings": [
    { "owner": { "name": "Ava Cole" },
      "units": [
        { "unit": "1A", "rent": 1400 },
        { "unit": "1B", "rent": 1250 } ] }
  ] }
}`,
        },
      },
      { say: 'Arrives as one long piece of text. JSON.parse(text) turns it into real objects and arrays you can walk through with everything from lesson two.' },
      {
        say: 'JSON looks like JavaScript but is stricter. These rules cause most “why won’t it parse” moments.',
        board: {
          title: 'JSON rules',
          lines: [
            'Keys and text use double quotes only',
            'No trailing commas, no comments',
            'Values: text, number, true, false, null, array, object',
            'No undefined, no functions, no dates',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is valid JSON?',
          replies: ['{ \'a\': 1 }', '{ "a": 1, }', '{ "a": 1 }', '{ a: 1 }'],
          right: 2,
          why: 'Only the third has double-quoted keys and no trailing comma. Single quotes, a trailing comma, or a bare key all make JSON.parse throw.',
        },
      },
      { say: 'When text is bad, JSON.parse throws an error and your whole program stops. Services go down and send an error page instead. Wrap it in try and catch.' },
      {
        say: 'try runs risky code. If it throws, catch takes over, and the program carries on with a plan B.',
        board: {
          title: 'Parse without crashing',
          code: `function safeParse(text) {
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch (err) {
    return { ok: false, error: 'Bad JSON' };
  }
}`,
        },
      },
      { say: 'Now going the other way: JSON.stringify(data) turns data into text to save or send. Add null, 2 and it is indented, which is how you read it yourself.' },
      { say: 'Here is where the data structures from this class bite. A Map and a Set do not survive stringify. Both become an empty object, with no warning at all.' },
      {
        check: {
          ask: 'You call JSON.stringify(new Map([[\'a\', 1]])). What do you get?',
          replies: ['"{\\"a\\":1}"', '"[[\\"a\\",1]]"', '"{}"', 'An error'],
          right: 2,
          why: 'A Map has no ordinary properties, so stringify writes an empty object. Convert first: JSON.stringify([...map.entries()]) or Object.fromEntries(map).',
        },
      },
      { say: 'Also: undefined values are dropped, and a Date becomes a text string. When you parse it back it is just text. Convert it again if you need a Date.' },
      {
        say: 'Back to the listings. The data is a list of owners, each with a list of units. We want one flat list of units. flatMap does it.',
        board: {
          title: 'flatMap: map, then flatten one level',
          code: `const nested = [[1, 2], [3]];
nested.flatMap((x) => x);
// [1, 2, 3]

listings.flatMap((l) =>
  l.units.map((u) => ({
    owner: l.owner.name, ...u }))
);`,
        },
      },
      { say: 'Real APIs are inconsistent: an owner may have no units, or a listing no owner. Use ?. and ?? from lesson six so one bad record cannot sink the page.' },
      { say: 'Two rules for real services. Keep any API key out of code you share, and read the service’s terms and rate limits before you call it.' },
      { pause: 'Questions before the exercises? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Parse Safely',
          kind: 'js',
          prompt: 'Write `safeParse(text)`. If `text` is valid JSON give back `{ ok: true, data }` with the parsed value. If it is not, give back `{ ok: false, error: \'Bad JSON\' }`. It must never throw.',
          starter: `function safeParse(text) {
  return JSON.parse(text);
}
`,
          tests: [
            { name: 'valid JSON', run: "safeParse('{\"a\": 1}')", expect: { ok: true, data: { a: 1 } } },
            { name: 'valid JSON list', run: "safeParse('[1, 2]')", expect: { ok: true, data: [1, 2] } },
            { name: 'single quotes are bad', run: "safeParse(\"{'a': 1}\")", expect: { ok: false, error: 'Bad JSON' } },
            { name: 'empty text is bad', run: "safeParse('')", expect: { ok: false, error: 'Bad JSON' } },
            { name: 'an HTML error page is bad', run: "safeParse('<html>502</html>')", expect: { ok: false, error: 'Bad JSON' } },
          ],
          hints: [
            'Put `JSON.parse(text)` inside `try { … }`.',
            'In `try`, return `{ ok: true, data: JSON.parse(text) }`.',
            '`catch (err) { return { ok: false, error: \'Bad JSON\' }; }` handles the failure.',
          ],
          solution: `function safeParse(text) {
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch (err) {
    return { ok: false, error: 'Bad JSON' };
  }
}
`,
          after: 'Now a service that goes down gives your program a plan B, not a crash.',
        },
      },
      {
        code: {
          title: 'Flatten the Listings',
          kind: 'js',
          prompt: 'Write `unitRents(response)`. Given a response like the one on the board, give back one flat array of `{ owner, unit, rent }`, one per unit, owners in order.\n\nBe defensive: if `data.listings` is missing, give `[]`; a listing with no `units` adds nothing; a listing with no owner name uses `\'Unknown\'`.',
          starter: `function unitRents(response) {
  return [];
}
`,
          tests: [
            { name: 'two owners flattened', run: "unitRents({ status: 'ok', data: { listings: [{ owner: { name: 'Ava' }, units: [{ unit: '1A', rent: 1400 }, { unit: '1B', rent: 1250 }] }, { owner: { name: 'Ben' }, units: [{ unit: '2A', rent: 980 }] }] } })", expect: [{ owner: 'Ava', unit: '1A', rent: 1400 }, { owner: 'Ava', unit: '1B', rent: 1250 }, { owner: 'Ben', unit: '2A', rent: 980 }] },
            { name: 'a missing owner is Unknown', run: "unitRents({ data: { listings: [{ units: [{ unit: '9Z', rent: 500 }] }] } })", expect: [{ owner: 'Unknown', unit: '9Z', rent: 500 }] },
            { name: 'a listing with no units adds nothing', run: "unitRents({ data: { listings: [{ owner: { name: 'Cy' } }] } })", expect: [] },
            { name: 'no listings at all', run: "unitRents({ status: 'error' })", expect: [] },
            { name: 'null response', run: 'unitRents(null)', expect: [] },
          ],
          hints: [
            'Start safely: `const listings = response?.data?.listings ?? [];`',
            '`listings.flatMap((l) => …)`, and inside, map over `l.units ?? []`.',
            'Each unit becomes `{ owner: l.owner?.name ?? \'Unknown\', unit: u.unit, rent: u.rent }`.',
          ],
          solution: `function unitRents(response) {
  const listings = response?.data?.listings ?? [];
  return listings.flatMap((l) =>
    (l.units ?? []).map((u) => ({
      owner: l.owner?.name ?? 'Unknown',
      unit: u.unit,
      rent: u.rent,
    }))
  );
}
`,
          after: 'Flat, safe, and ready for the grouping and ranking you did in lesson seven.',
        },
      },
      {
        note: {
          prompt: 'Describe the shape of the response in five lines, as a handoff note for the next developer.',
          example: 'The response has status and data. data.listings is an array. Each listing has owner.name and a units array. Each unit has unit and rent. owner or units may be missing.',
        },
      },
    ],
    recap: [
      'JSON.parse turns text into data and JSON.stringify turns data into text; JSON allows only double quotes and no trailing commas.',
      'Wrap JSON.parse in try and catch, so a bad reply gives your program a plan B instead of a crash.',
      'A Map or Set stringifies to {}. Convert to entries or an object first, and convert back when you load.',
      'Flatten nested replies with flatMap, and read every optional field with ?. and ??.',
    ],
    words: [
      { term: 'API', means: 'A way for one program to ask another for data or actions over a defined interface.' },
      { term: 'JSON', means: 'A text format for data that looks like JavaScript objects and arrays.' },
      { term: 'stringify', means: 'Turn data into JSON text.' },
      { term: 'try / catch', means: 'Run risky code, and take a backup path if it throws an error.' },
      { term: 'flatMap', means: 'Map each item to a list, then join all the lists into one.' },
    ],
    homework: {
      deed: 'Fetch a public practice API and write down its shape',
      how: '1. Open https://jsonplaceholder.typicode.com/users in your browser. It is a free practice API made for learning.\n2. On that same page open the console (F12) and run: fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()).then(console.log)\n3. Count the users and note which fields are nested objects.\n4. Write five lines describing the shape, as in today’s handoff note.\n5. Run it again, but print one record neatly: fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()).then((data) => console.log(JSON.stringify(data[0], null, 2)))\nThen save your five lines in a file.',
      link: 'https://jsonplaceholder.typicode.com/',
    },
  },

  // ───────────────────────────────────────────── 12
  {
    id: 'cs201-12',
    title: 'Why Is It Slow? Lookups in Real Code',
    minutes: 14,
    goals: [
      'Spot a loop that scans a whole list for every item',
      'Replace repeated searching with a Map or Set index',
      'Measure before and after, and keep the code readable',
    ],
    steps: [
      {
        say: 'This is the lesson where data structures pay rent. You will see why the same answer can take a blink or a coffee break.',
        board: {
          title: 'Why Is It Slow?',
          lines: [
            'A search inside a loop is a loop inside a loop',
            'Index once with a Map or Set',
            'Measure with console.time',
            'Make it right, then make it fast',
          ],
        },
      },
      { say: 'The case: the manager writes, “The match report worked fine in testing. With the real 20,000 leases it runs for minutes. Can you look?”' },
      {
        say: 'Here is the report code. It looks reasonable. For every lease it finds the tenant’s name in the tenants list.',
        board: {
          title: 'The slow report',
          code: `function withNames(leases, tenants) {
  return leases.map((l) => {
    const id = l.tenantId;
    const t = tenants.find((x) => x.id === id);
    const name = t ? t.name : 'Unknown';
    return { ...l, name };
  });
}`,
        },
      },
      { say: 'Nothing is wrong with it on a small list. The trouble only appears when the lists get big, which is why testing missed it.' },
      { say: 'find walks the tenants list until it hits a match. Do that for every lease, and you have a loop inside a loop.' },
      { say: 'Count it. 1,000 leases and 1,000 tenants: up to 1,000 times 1,000, so 1,000,000 comparisons. Ten times as much data is a hundred times as much work.' },
      {
        solve: {
          title: 'Count the comparisons',
          prompt: 'The report has 20,000 leases and 5,000 tenants. For each lease, `find` may scan every tenant before it finds the match. In the worst case, how many comparisons is that?',
          answer: 100000000,
          unit: 'comparisons',
          accept: ['100,000,000', '1e8'],
          hints: [
            'One lease can cost up to 5,000 comparisons.',
            'Multiply that by the number of leases.',
            '20,000 × 5,000 = 100,000,000.',
          ],
          solution: 'Each of the 20,000 leases may scan all 5,000 tenants. 20,000 × 5,000 = 100,000,000 comparisons in the worst case.',
          after: 'A hundred million steps. No wonder it crawls.',
        },
      },
      { say: 'The fix is an index. Walk the tenants once and put them in a Map by id. After that, each lease is a single get. This is exactly what a Map is for.' },
      {
        say: 'Build the index once, outside the loop. Then every lookup is one step, however many tenants there are.',
        board: {
          title: 'Index once, look up many',
          code: `function withNames(leases, tenants) {
  const byId = new Map();
  for (const t of tenants) {
    byId.set(t.id, t.name);
  }

  return leases.map((l) => ({
    ...l,
    name: byId.get(l.tenantId) ?? 'Unknown',
  }));
}`,
        },
      },
      { say: 'Now it is 5,000 steps to build the index plus 20,000 lookups: about 25,000, not 100 million. Same answer if each id appears once.' },
      {
        check: {
          ask: 'Which change makes the report fast?',
          replies: ['Use for loops instead of map', 'Build a Map of tenants by id once, then use get', 'Sort the tenants first', 'Use a longer variable name'],
          right: 1,
          why: 'The cost came from scanning the tenants list for every lease. A Map answers each lookup in one step, so build it once and get from it.',
        },
      },
      { say: 'The same trap hides in repeated includes. leases.filter(l => seen.includes(l.id)) scans the list again for each one. A Set makes it has.' },
      {
        say: 'Never trust a guess about speed. Measure. console.time starts a stopwatch with a label, console.timeEnd stops it and prints the time.',
        board: {
          title: 'Measure it',
          code: `console.time('slow');
const out = withNames(leases, tenants);
console.timeEnd('slow');
// slow: 1843.2 ms   (your number will differ)`,
        },
      },
      {
        check: {
          ask: 'Your report is slow. What should you do before changing any code?',
          replies: ['Rewrite everything with Maps', 'Measure which part is slow', 'Delete the loops', 'Add comments'],
          right: 1,
          why: 'Time the pieces first. The slow part is often not where you guessed, and fast code you did not need can be harder to read.',
        },
      },
      { say: 'Keep the order straight: make it right, then make it fast, and only where a measurement says so. A Map version this small stays easy to read.' },
      { pause: 'Questions before you fix the report? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Speed Up the Report',
          kind: 'js',
          prompt: 'Both functions below are correct but slow. Rewrite them with the right structure and the same answers.\n\n`withNames(leases, tenants)` — add `name` from the tenant with that `id`, or `\'Unknown\'`. Use a `Map`, with no `find` in the code.\n`firstSeen(rows)` — keep only the first row of each `id`, in order. Use a `Set`, with no `some` in the code.',
          starter: `function withNames(leases, tenants) {
  return leases.map((l) => {
    const t = tenants.find((x) => x.id === l.tenantId);
    return { ...l, name: t ? t.name : 'Unknown' };
  });
}

function firstSeen(rows) {
  return rows.filter((r, i) => !rows.slice(0, i).some((p) => p.id === r.id));
}
`,
          tests: [
            { name: 'names are attached', run: "withNames([{ id: 1, tenantId: 'a' }, { id: 2, tenantId: 'z' }], [{ id: 'a', name: 'Ava' }])", expect: [{ id: 1, tenantId: 'a', name: 'Ava' }, { id: 2, tenantId: 'z', name: 'Unknown' }] },
            { name: 'the first tenant with an id wins', run: "withNames([{ tenantId: 'a' }], [{ id: 'a', name: 'First' }, { id: 'a', name: 'Second' }])", expect: [{ tenantId: 'a', name: 'First' }] },
            { name: 'withNames works on a big list', run: "(() => { const t = []; const l = []; for (let i = 0; i < 3000; i++) { t.push({ id: i, name: 'n' + i }); l.push({ tenantId: 2999 - i }); } return withNames(l, t)[0].name; })()", expect: 'n2999' },
            { name: 'firstSeen keeps the first of each id', run: "firstSeen([{ id: 1, v: 'a' }, { id: 2, v: 'b' }, { id: 1, v: 'c' }])", expect: [{ id: 1, v: 'a' }, { id: 2, v: 'b' }] },
            { name: 'firstSeen on a big list', run: "(() => { const r = []; for (let i = 0; i < 5000; i++) r.push({ id: i % 100 }); return firstSeen(r).length; })()", expect: 100 },
            { name: 'withNames has no find, and uses a Map', uses: '^(?![\\s\\S]*\\.find\\()(?=[\\s\\S]*new Map)' },
            { name: 'firstSeen has no some, and uses a Set', uses: '^(?![\\s\\S]*\\.some\\()(?=[\\s\\S]*new Set)' },
          ],
          hints: [
            'For `withNames`: loop the tenants into `const byId = new Map()`, setting the name only if the id is not there yet, so the first wins.',
            'Then `leases.map((l) => ({ ...l, name: byId.get(l.tenantId) ?? \'Unknown\' }))`.',
            'For `firstSeen`: `const seen = new Set();` then `rows.filter((r) => { if (seen.has(r.id)) return false; seen.add(r.id); return true; })`.',
          ],
          solution: `function withNames(leases, tenants) {
  const byId = new Map();
  for (const t of tenants) {
    if (!byId.has(t.id)) byId.set(t.id, t.name);
  }
  return leases.map((l) => ({
    ...l,
    name: byId.get(l.tenantId) ?? 'Unknown',
  }));
}

function firstSeen(rows) {
  const seen = new Set();
  return rows.filter((r) => {
    if (seen.has(r.id)) return false;
    seen.add(r.id);
    return true;
  });
}
`,
          after: 'Same answers, a tiny fraction of the work. Send Dana the before and after timings and she will be thrilled.',
        },
      },
      {
        explain: {
          ask: 'In two or three sentences, explain to a non-programmer why the report got slow with more data, and what you changed.',
          look: ['scan', 'every', 'loop', 'Map', 'index', 'lookup'],
          model: 'For every lease the code searched the whole tenant list, so doubling the data quadrupled the work. I built an index once, a Map from tenant id to name, so each lookup is a single step. The result is the same but much faster.',
        },
      },
    ],
    recap: [
      'A search such as find or includes inside a loop is a loop inside a loop, and it gets much slower as data grows.',
      'Build a Map or Set once outside the loop, then use get or has, which take one step.',
      'Measure with console.time before and after, and tell people the result in plain numbers.',
      'Make it right first, and keep the faster version readable.',
    ],
    words: [
      { term: 'index', means: 'A Map or Set built so that lookups take one step instead of a scan.' },
      { term: 'scan', means: 'Checking items one after another until you find what you want.' },
      { term: 'worst case', means: 'The most work a piece of code could ever need on given data.' },
      { term: 'console.time', means: 'A browser tool that times how long some code takes to run.' },
      { term: 'benchmark', means: 'Timing code under the same conditions to compare versions.' },
    ],
    homework: {
      deed: 'Time a slow version and a Map version of the same lookup',
      how: '1. In the browser console or a file, build two arrays: 3,000 objects like { id: i, name: "n" + i } and 3,000 like { tenantId: i }.\n2. Write the find version of withNames and time it with console.time and console.timeEnd.\n3. Write the Map version and time it the same way.\n4. Try 6,000 items. Does the slow one grow more than the fast one?\n5. Write two sentences with your two timings and what you learned. Save the file.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/console',
    },
  },

  // ───────────────────────────────────────────── 13
  {
    id: 'cs201-13',
    title: 'Code Review: Spot the Mutation Bug',
    minutes: 14,
    goals: [
      'Tell which array methods change the original and which do not',
      'Copy data safely, knowing a spread copy is shallow',
      'Write a specific, kind review comment',
    ],
    steps: [
      {
        say: 'Professionals read each other’s code before it ships. Today you are the reviewer, and you are hunting one of the most common bugs there is.',
        board: {
          title: 'Spot the Mutation Bug',
          lines: [
            'A pull request: a proposed change, open for review',
            'Mutation: changing data in place',
            'A copy made with spread is shallow',
            'A good comment is specific and kind',
          ],
        },
      },
      { say: 'The case: a teammate’s pull request adds a topThree function to the dashboard. The tests pass. After it ships, another list on the page scrambles.' },
      {
        say: 'Here is the diff. A diff shows what a pull request adds. Read it like a reviewer and find the problem.',
        board: {
          title: 'The pull request',
          code: `+ function topThree(leases) {
+   return leases
+     .sort((a, b) => b.rent - a.rent)
+     .slice(0, 3);
+ }`,
        },
      },
      { say: 'Take your time with it. The bug is one word, and a good reviewer finds it by asking, “what does each line do to what it is given?”' },
      { say: 'Remember lesson one: sort changes the array it is called on. So topThree reorders the dashboard’s own leases list. That is a mutation.' },
      {
        say: 'Know which methods mutate. Treat this list as something to copy down.',
        board: {
          title: 'Mutates or not?',
          lines: [
            'Mutate: push, pop, shift, unshift, splice, sort, reverse',
            'Return something new: map, filter, slice, concat',
            'Newer browsers add toSorted and toReversed',
            'Objects: assigning to obj.x mutates obj',
          ],
        },
      },
      {
        check: {
          ask: 'Which line changes the original array?',
          replies: ['const a = list.slice(0, 2)', 'const b = list.map((x) => x + 1)', 'list.reverse()', 'const c = [...list]'],
          right: 2,
          why: 'reverse turns the array around in place. slice, map and spread each build a new array and leave the original alone.',
        },
      },
      { say: 'The fix looks easy: sort a copy. [...leases].sort(…). That works for this bug. But there is a second, quieter trap.' },
      {
        say: 'Spread copies the array, but the objects inside are the same objects. Change one through the copy and the original changes too.',
        board: {
          title: 'A shallow copy',
          code: `const copy = [...leases];
copy[0].rent = 0;
console.log(leases[0].rent);   // 0  !

// a new object, not the old one changed:
const lower = { ...leases[0], rent: 0 };`,
        },
      },
      {
        check: {
          ask: 'const copy = [...leases]; copy[0].rent = 0; Does leases[0].rent change?',
          replies: ['No, copy is separate', 'Yes, both hold the same object', 'Only if leases is a Map', 'It throws an error'],
          right: 1,
          why: 'Spread copies only the top level. The first item is the very same object in both arrays, so changing its rent changes it everywhere.',
        },
      },
      { say: 'For a fully independent copy, nesting included, modern browsers and Node have structuredClone(data). It copies deeply, but it cannot copy functions.' },
      { say: 'Often you do not need a deep copy. Make a new object where something changes and reuse the rest. That is cheap, and how most careful code works.' },
      { say: 'Now the human side. A review comment that says “this is wrong” helps nobody. A good one names the line, says what happens, and offers a fix.' },
      { say: 'Be kind, and ask when unsure: “Did you mean for this to reorder leases?” You will want the same when someone reviews you.' },
      { pause: 'Questions before you fix the pull request? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix the Pull Request',
          kind: 'js',
          prompt: 'These three functions all change what they are given. Rewrite them so they return new data and leave the inputs untouched.\n\n`topThree(leases)` — the three leases with the highest rent, highest first.\n`withRaise(lease, pct)` — a new lease whose `rent` is raised by `pct` percent, rounded to a whole dollar.\n`addTenant(building, tenant)` — a new building whose `tenants` list has `tenant` added at the end.',
          starter: `function topThree(leases) {
  return leases.sort((a, b) => b.rent - a.rent).slice(0, 3);
}

function withRaise(lease, pct) {
  lease.rent = Math.round(lease.rent * (1 + pct / 100));
  return lease;
}

function addTenant(building, tenant) {
  building.tenants.push(tenant);
  return building;
}
`,
          tests: [
            { name: 'topThree gives the highest three', run: "topThree([{ id: 1, rent: 900 }, { id: 2, rent: 1500 }, { id: 3, rent: 1200 }, { id: 4, rent: 700 }, { id: 5, rent: 1400 }]).map((l) => l.id)", expect: [2, 5, 3] },
            { name: 'topThree leaves the list in its old order', run: "(() => { const ls = [{ id: 1, rent: 900 }, { id: 2, rent: 1500 }, { id: 3, rent: 1200 }]; topThree(ls); return ls.map((l) => l.id); })()", expect: [1, 2, 3] },
            { name: 'withRaise returns the raised rent', run: "withRaise({ id: 1, rent: 1000 }, 5).rent", expect: 1050 },
            { name: 'withRaise keeps the other fields', run: "withRaise({ id: 7, rent: 1000, unit: '2B' }, 10)", expect: { id: 7, rent: 1100, unit: '2B' } },
            { name: 'withRaise does not change the original', run: "(() => { const l = { id: 1, rent: 1000 }; withRaise(l, 5); return l.rent; })()", expect: 1000 },
            { name: 'addTenant adds one', run: "addTenant({ name: 'Mill Yard', tenants: ['Ava'] }, 'Ben')", expect: { name: 'Mill Yard', tenants: ['Ava', 'Ben'] } },
            { name: 'addTenant does not change the original', run: "(() => { const b = { name: 'M', tenants: ['Ava'] }; addTenant(b, 'Ben'); return b.tenants; })()", expect: ['Ava'] },
          ],
          hints: [
            '`topThree`: sort a copy, `[...leases].sort(…)`, then `slice(0, 3)`.',
            '`withRaise`: return `{ ...lease, rent: Math.round(lease.rent * (1 + pct / 100)) }`.',
            '`addTenant`: return `{ ...building, tenants: [...building.tenants, tenant] }`. The new list is a new array.',
          ],
          solution: `function topThree(leases) {
  return [...leases].sort((a, b) => b.rent - a.rent).slice(0, 3);
}

function withRaise(lease, pct) {
  return { ...lease, rent: Math.round(lease.rent * (1 + pct / 100)) };
}

function addTenant(building, tenant) {
  return { ...building, tenants: [...building.tenants, tenant] };
}
`,
          after: 'Three small fixes, and the dashboard stops scrambling. That is a good review.',
        },
      },
      {
        note: {
          prompt: 'Write the review comment you would leave on the topThree pull request: the line, what goes wrong, and a fix.',
          example: 'On topThree: sort changes the original leases array, so the dashboard’s other list reorders. Could we sort a copy, with [...leases].sort(…)? Happy to pair on it.',
        },
      },
    ],
    recap: [
      'sort, reverse, push, pop, shift, unshift and splice change the array in place; map, filter, slice and concat return new ones.',
      'A spread copy is shallow: nested objects are shared, so changing one changes both lists.',
      'Return a new object with { ...old, changed: value } instead of editing the one you were given.',
      'A good review comment names the line, says what goes wrong, and suggests a fix, kindly.',
    ],
    words: [
      { term: 'mutation', means: 'Changing data in place instead of making a new copy.' },
      { term: 'shallow copy', means: 'A copy where nested objects are still shared with the original.' },
      { term: 'structuredClone', means: 'A built-in function that makes a deep, independent copy of data.' },
      { term: 'pull request', means: 'A proposed change to a project, shared so teammates can review it before it is merged.' },
      { term: 'diff', means: 'A view of exactly which lines a change adds and removes.' },
    ],
    homework: {
      deed: 'Review my own code for a mutation bug and write the comment',
      how: '1. Open code you wrote in this class, or any function with sort, reverse, push or splice.\n2. Find one place where it changes an array or object it was given. Check with console.log before and after.\n3. Fix it with a copy or a spread, and show that the original is unchanged.\n4. Write a three-sentence review comment as if you reviewed a teammate: the line, what goes wrong, a kind fix.\n5. If you use GitHub, commit the fix on a branch and open a pull request to yourself with your comment; otherwise save the comment in a file next to the code.',
      link: 'https://google.github.io/eng-practices/review/',
    },
  },
  // ───────────────────────────────────────────── 14
  {
    id: 'cs201-14',
    title: 'Project: Plan Your Data Desk',
    minutes: 13,
    goals: [
      'Choose a real thing to track that you can feed with real data',
      'Write four questions and match each to the right structure',
      'Define what “done” means before you write any code',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you will build one real thing and keep it: a data desk for something in your own life.',
        board: {
          title: 'Plan Your Data Desk',
          lines: [
            'Unit 4 · Your Project',
            'Plan it, build it, test it, show it',
            'One file, your own data, four questions',
            'Today: plan, so building is easy',
          ],
        },
      },
      { say: 'A data desk is a small program that loads your own records, cleans them and answers questions. Everything you learned in this class goes into it.' },
      { say: 'It should be small enough to finish in four short sittings, and real enough that you will want to keep it afterward.' },
      { say: 'Why plan first? In lesson five you saw that the questions decide the structure. Skip the plan and you write code that fights your own data.' },
      {
        say: 'Choose your subject. It must be something you can add real rows to this week, with a date, a category and a number.',
        board: {
          title: 'Choose a subject',
          lines: [
            'Study sessions: date, subject, minutes',
            'Workouts: date, kind, minutes',
            'Spending you write down: date, category, amount',
            'Books, job applications, game scores, chores',
          ],
        },
      },
      { say: 'Keep it yours. Use your own data, not other people’s private details, and no passwords or account numbers. A hand-typed list of purchases is fine.' },
      {
        check: {
          ask: 'Which is the best subject for a first data desk?',
          replies: ['A friend’s phone contacts', 'My study sessions, which I can log daily', 'My bank password list', 'Six rows from last Tuesday only'],
          right: 1,
          why: 'It is yours, it grows with real use, and it has a date, a category and a number. Other people’s details and passwords do not belong in your code, and six rows is too few to learn from.',
        },
      },
      {
        say: 'Next, the shape of one record. Write one real row. This is the sample you will build everything around.',
        board: {
          title: 'One record',
          code: `const rows = [
  { date: '2026-03-02',
    subject: 'math',
    mins: 45 },
  // ... aim for 20 rows by lesson 16
]; // your own fields`,
        },
      },
      { say: 'Dates written as year-month-day, like 2026-03-02, sort correctly as plain text. That is why professionals use that format.' },
      {
        say: 'Now four questions, one for each tool you learned. This is the design step that most people skip.',
        board: {
          title: 'Four questions, four structures',
          lines: [
            'A total by group → Map (lesson 7)',
            'The biggest few → Map, then sort a copy',
            'What did I do this week but not last? → Set (lesson 8)',
            'The latest first, or the next in line → stack or queue',
          ],
        },
      },
      { say: 'For study sessions: minutes per subject, my top three subjects, which subjects I skipped this week, and my most recent sessions first.' },
      {
        check: {
          ask: 'Which subjects did I study last week but not this week? Which structure fits?',
          replies: ['A stack', 'Two Sets, and filter with has', 'A single number', 'A queue'],
          right: 1,
          why: 'It is a difference between two lists. Put this week’s subjects in a Set, and keep the ones from last week that it does not have.',
        },
      },
      { say: 'Write each question as a sentence, then a function name, then the structure. You will build them in order next lesson, one at a time.' },
      {
        say: 'Last piece: write down what “done” means. A checklist now stops you adding features forever, and tells you when to stop.',
        board: {
          title: 'My data desk is done when…',
          lines: [
            'It loads 20 or more real rows',
            'A clean step handles blanks and text numbers',
            'It answers four questions',
            'It has checks and a readable report',
          ],
        },
      },
      { pause: 'Questions about your subject or your four questions? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Check the Rows You Collected',
          kind: 'js',
          prompt: 'A plan needs data you can trust. Write `missingFields(rows, fields)`: find the rows missing any of the required `fields`.\n\nA field is missing when it is `undefined`, `null`, or blank text. Give back an array of `{ index, missing }`, one per bad row, where `index` counts from 0 and `missing` lists the field names, in the order of `fields`. A row with nothing missing is left out.',
          starter: `function missingFields(rows, fields) {
  return [];
}
`,
          tests: [
            { name: 'finds a missing and a blank field', run: "missingFields([{ date: '2026-03-02', subject: 'math', mins: 45 }, { date: '2026-03-03', subject: '', mins: 30 }, { date: '2026-03-04', subject: 'art' }], ['date', 'subject', 'mins'])", expect: [{ index: 1, missing: ['subject'] }, { index: 2, missing: ['mins'] }] },
            { name: 'several fields at once, in order', run: "missingFields([{ mins: null }], ['date', 'subject', 'mins'])", expect: [{ index: 0, missing: ['date', 'subject', 'mins'] }] },
            { name: 'a zero is not missing', run: "missingFields([{ mins: 0 }], ['mins'])", expect: [] },
            { name: 'spaces alone count as blank', run: "missingFields([{ subject: '   ' }], ['subject'])", expect: [{ index: 0, missing: ['subject'] }] },
            { name: 'clean rows give nothing', run: "missingFields([{ a: 1 }, { a: 2 }], ['a'])", expect: [] },
          ],
          hints: [
            'Go through the rows with `forEach((row, index) => …)`.',
            'For each row, `fields.filter((f) => …)` the ones whose value is `undefined`, `null` or blank after `String(v).trim()`.',
            'Push `{ index, missing }` only when `missing.length > 0`. Test the value with `=== undefined || === null`, so a `0` is kept.',
          ],
          solution: `function missingFields(rows, fields) {
  const problems = [];
  rows.forEach((row, index) => {
    const missing = fields.filter((f) => {
      const v = row[f];
      return v === undefined || v === null || String(v).trim() === '';
    });
    if (missing.length > 0) problems.push({ index, missing });
  });
  return problems;
}
`,
          after: 'You will run this on your own rows next lesson. Holes found early cost minutes. Holes found late cost an afternoon.',
        },
      },
      {
        note: {
          prompt: 'Write your subject, the fields of one record, and your four questions with the structure for each.',
          example: 'Study sessions: date, subject, mins. 1. Minutes per subject → Map. 2. Top 3 subjects → Map then sort. 3. Subjects skipped this week → Set. 4. Latest sessions first → sort a copy by date.',
        },
      },
    ],
    recap: [
      'Pick a subject that is yours, grows with real use, and has a date, a category and a number.',
      'Write the questions first, then choose each structure from the question, never from the data.',
      'Write down what “done” means so the project has an edge.',
      'Check the rows you collect for holes before you build anything on them.',
    ],
    words: [
      { term: 'data desk', means: 'Your small program that loads records, cleans them and answers questions.' },
      { term: 'record', means: 'One row of your data: an object with a few named fields.' },
      { term: 'scope', means: 'How much a project includes; a small, clear scope is finished sooner.' },
      { term: 'definition of done', means: 'A written list of what must be true before you call the work finished.' },
    ],
    homework: {
      deed: 'Plan my data desk: subject, 10 real rows, four questions',
      how: '1. Choose your subject: something of your own with a date, a category and a number.\n2. Create a file called desk.js in VS Code, or a note, and type 10 real rows as an array of objects. Aim to add rows daily to reach 20 by lesson 16.\n3. Under the data, write four questions as comments, each with the function name and the structure you will use.\n4. Write your “done when” checklist as a comment at the top.\n5. Run missingFields on your rows and fix any holes. Save the file.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures',
    },
  },

  // ───────────────────────────────────────────── 15
  {
    id: 'cs201-15',
    title: 'Project: Build It, One Question at a Time',
    minutes: 14,
    goals: [
      'Load, clean and answer one question, running after every step',
      'Keep each question in its own small function',
      'Show results clearly with console.table',
    ],
    steps: [
      {
        say: 'Plan done, so now we build. Beginners write it all, then run it. Do the opposite: run after every small piece.',
        board: {
          title: 'Build It',
          lines: [
            'Data at the top, then a clean step',
            'One question, one function',
            'Run after each one',
            'Show results with console.table',
          ],
        },
      },
      { say: 'I will build the study-log version with you. Yours has other field names, but the shape of the file will be exactly the same.' },
      {
        say: 'The file has a shape: data, a clean step, one function per question, and a place at the bottom that prints the answers.',
        board: {
          title: 'The shape of desk.js',
          lines: [
            '1. rows: your data',
            '2. cleanLog(rows): the door every row passes',
            '3. one function per question',
            '4. a few lines at the bottom that run it all',
          ],
        },
      },
      { say: 'Resist the urge to add features now. Your plan says what done looks like, and every extra question is another thing to test.' },
      { say: 'Step one is the clean step, the door from lesson six. Everything below it can trust that every record is tidy.' },
      {
        say: 'Fix text numbers, trim and lowercase the subject, and drop rows that cannot be used. Remember Number(\'\') is 0, so a blank needs its own test.',
        board: {
          title: 'The clean step',
          code: `function cleanLog(rows) {
  return rows
    .map((r) => ({
      date: String(r.date ?? '').trim(),
      subject: String(r.subject ?? '').trim()
        .toLowerCase(),
      mins: Number(String(r.mins ?? '').trim()),
    }))
    .filter((r) => r.date !== '' && r.mins > 0);
}`,
        },
      },
      { say: 'It returns new objects and never changes its input: lesson thirteen at work. Number(\'abc\') is NaN, which is not above 0, so it is dropped too.' },
      {
        check: {
          ask: 'A row has mins: \'\' (blank). What happens to it in the clean step above?',
          replies: ['It becomes 0 and stays', 'It becomes 0 and is dropped, because 0 is not greater than 0', 'It crashes', 'It becomes null'],
          right: 1,
          why: 'Number(\'\') is 0, and the filter keeps only rows with mins > 0. So blanks and zeros are both dropped, and so is NaN from text like “abc”.',
        },
      },
      { say: 'Run it now, before anything else. Print the cleaned rows with console.table. If the table looks wrong, the bug is in the last few lines you wrote.' },
      {
        say: 'Now a question. Minutes per subject, biggest first: a Map to total, then sort a copy of its entries. You did exactly this in lesson seven.',
        board: {
          title: 'Question 1: minutes per subject',
          code: `function minutesBySubject(log) {
  const totals = new Map();
  for (const r of log) {
    const sofar = totals.get(r.subject) ?? 0;
    totals.set(r.subject, sofar + r.mins);
  }
  return [...totals.entries()].sort(
    (a, b) =>
      b[1] - a[1] || a[0].localeCompare(b[0])
  );
}`,
        },
      },
      {
        say: 'To print it, pass an array of objects to console.table. It draws a neat table in the console, which beats squinting at nested brackets.',
        board: {
          title: 'Run it and look',
          code: `const log = cleanLog(rows);
console.table(log);
console.table(
  minutesBySubject(log).map(
    ([subject, mins]) => ({ subject, mins })
  )
);`,
        },
      },
      { say: 'Name things for the question they answer. bestDay beats f2. In a month you will read this file as a stranger, and names are your only guide.' },
      { say: 'One more habit: a function takes what it needs as inputs and returns an answer, with no reaching for a global list. That makes it easy to test.' },
      {
        check: {
          ask: 'Why build and run one question at a time?',
          replies: ['It makes the file longer', 'A bug has to be in the newest piece, so it is easy to find', 'The console only runs one function', 'Maps need it'],
          right: 1,
          why: 'If you only just added one function and it fails, the bug is there. If you wrote 200 lines before running anything, it could be anywhere.',
        },
      },
      { pause: 'Questions before you build your own? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The Clean Step',
          kind: 'js',
          prompt: 'Write `cleanLog(rows)` for study-log rows `{ date, subject, mins }`. Give back a NEW array of new objects:\n\n`date` trimmed; `subject` trimmed and lower case; `mins` as a number.\nDrop any row with a blank date, a blank subject, or `mins` that is not a number above 0.\n\nDo not change `rows`.',
          starter: `function cleanLog(rows) {
  return rows;
}
`,
          tests: [
            { name: 'cleans, converts and drops', run: "cleanLog([{ date: '2026-03-02', subject: ' Math ', mins: '45' }, { date: '2026-03-02', subject: 'art', mins: '' }, { date: '', subject: 'math', mins: '30' }, { date: '2026-03-03', subject: 'math', mins: 'abc' }, { date: '2026-03-03', subject: 'Art', mins: 60 }])", expect: [{ date: '2026-03-02', subject: 'math', mins: 45 }, { date: '2026-03-03', subject: 'art', mins: 60 }] },
            { name: 'a negative or zero duration is dropped', run: "cleanLog([{ date: 'd', subject: 's', mins: '-5' }, { date: 'd', subject: 's', mins: 0 }])", expect: [] },
            { name: 'a blank subject is dropped', run: "cleanLog([{ date: 'd', subject: '  ', mins: 10 }])", expect: [] },
            { name: 'missing fields do not crash', run: "cleanLog([{ date: 'd' }, {}])", expect: [] },
            { name: 'the input is left alone', run: "(() => { const r = [{ date: 'd', subject: ' X ', mins: '5' }]; cleanLog(r); return r[0].subject; })()", expect: ' X ' },
          ],
          hints: [
            'First `map` each row to a new object: `date: String(r.date ?? \'\').trim()`, and the same for `subject` with `.toLowerCase()`.',
            'For minutes: `Number(String(r.mins ?? \'\').trim())`. A blank becomes 0, and bad text becomes `NaN`.',
            'Then `filter((r) => r.date !== \'\' && r.subject !== \'\' && r.mins > 0)`. A `NaN` is not above 0, so it goes too.',
          ],
          solution: `function cleanLog(rows) {
  return rows
    .map((r) => ({
      date: String(r.date ?? '').trim(),
      subject: String(r.subject ?? '').trim().toLowerCase(),
      mins: Number(String(r.mins ?? '').trim()),
    }))
    .filter((r) => r.date !== '' && r.subject !== '' && r.mins > 0);
}
`,
          after: 'That is your door. Everything after it can trust the data.',
        },
      },
      {
        code: {
          title: 'Two Questions',
          kind: 'js',
          prompt: 'The log is already clean: `{ date, subject, mins }`. Write two functions.\n\n`minutesBySubject(log)` — `[subject, total]` pairs, most minutes first; equal totals alphabetical.\n`bestDay(log)` — `{ date, mins }` for the date with the most minutes in total; on a tie the earlier date wins; `null` for an empty log.',
          starter: `function minutesBySubject(log) {
  return [];
}

function bestDay(log) {
  return null;
}
`,
          tests: [
            { name: 'minutes per subject, biggest first', run: "minutesBySubject([{ date: 'a', subject: 'math', mins: 45 }, { date: 'a', subject: 'art', mins: 30 }, { date: 'b', subject: 'math', mins: 60 }])", expect: [['math', 105], ['art', 30]] },
            { name: 'ties are alphabetical', run: "minutesBySubject([{ date: 'a', subject: 'zoo', mins: 10 }, { date: 'a', subject: 'art', mins: 10 }])", expect: [['art', 10], ['zoo', 10]] },
            { name: 'empty log for minutesBySubject', run: 'minutesBySubject([])', expect: [] },
            { name: 'bestDay adds a day up', run: "bestDay([{ date: '2026-03-02', subject: 'math', mins: 45 }, { date: '2026-03-02', subject: 'art', mins: 30 }, { date: '2026-03-03', subject: 'math', mins: 60 }])", expect: { date: '2026-03-02', mins: 75 } },
            { name: 'bestDay: a tie goes to the earlier date', run: "bestDay([{ date: '2026-03-05', subject: 'a', mins: 50 }, { date: '2026-03-04', subject: 'a', mins: 50 }])", expect: { date: '2026-03-04', mins: 50 } },
            { name: 'bestDay of nothing is null', run: 'bestDay([])', expect: null },
          ],
          hints: [
            'Both are the Map-totals pattern from lesson seven: one keyed by `subject`, the other by `date`.',
            'Sort the entries with `b[1] - a[1] || a[0].localeCompare(b[0])`. Year-month-day dates compare correctly as text, so the tie rule works for both.',
            'For `bestDay`, take the first entry of the sorted list, or return `null` if there is none, and build `{ date, mins }` from it.',
          ],
          solution: `function totalsBy(log, key) {
  const totals = new Map();
  for (const r of log) {
    totals.set(r[key], (totals.get(r[key]) ?? 0) + r.mins);
  }
  return [...totals.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
}

function minutesBySubject(log) {
  return totalsBy(log, 'subject');
}

function bestDay(log) {
  const top = totalsBy(log, 'date')[0];
  return top ? { date: top[0], mins: top[1] } : null;
}
`,
          after: 'Notice the helper they share. Two questions, one pattern, written once. That is good design.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you run the program after every function you write instead of at the end.',
          look: ['bug', 'newest', 'small', 'find', 'run'],
          model: 'If I run after each function and something breaks, the bug is in the thing I just wrote, so it is small and easy to find. If I write everything first, a bug could be in any of it and I have to hunt through all of it.',
        },
      },
    ],
    recap: [
      'Shape the file: data, a clean step, one function per question, then a few lines that run and print.',
      'Run after every function. A bug is then always in the newest piece.',
      'Functions take inputs and return answers; they never reach out for globals, and they never change their input.',
      'console.table prints an array of objects as a readable table.',
    ],
    words: [
      { term: 'console.table', means: 'A console tool that prints an array of objects as a neat table.' },
      { term: 'pure function', means: 'A function whose answer depends only on its inputs and which changes nothing else.' },
      { term: 'helper function', means: 'A small function that several others share, so code is written once.' },
      { term: 'incremental build', means: 'Building in small steps and checking each one before the next.' },
    ],
    homework: {
      deed: 'Build my data desk: clean step plus two questions, with output',
      how: '1. Open your desk.js from lesson 14. Add up to 20 real rows if you can.\n2. Write a clean function for your own fields, and run it with console.table before anything else.\n3. Write your first question as a function. Run it and read the table.\n4. Write a second question, using a shared helper if the two are alike. Run it.\n5. Check one answer by hand with a calculator or paper. Save the file and keep a copy of the console output.\n6. Your plan has four questions. Your last two (the Set one and the latest-first one) are written in the homework for the next lesson, so look at them again now.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/console',
    },
  },

  // ───────────────────────────────────────────── 16
  {
    id: 'cs201-16',
    title: 'Project: Test, Break and Improve It',
    minutes: 14,
    goals: [
      'Write small checks with answers you worked out by hand',
      'Try the edge cases that real data throws at a function',
      'Improve names and structure so someone else can read it',
    ],
    steps: [
      {
        say: 'Your desk gives answers. Can you believe them? Today you try to break your own work, which is how working programmers earn trust.',
        board: {
          title: 'Test, Break and Improve',
          lines: [
            'Checks: expected answer vs real answer',
            'Edge cases: empty, one, ties, bad rows',
            'Then make it easier to read',
            'Trust comes from trying to break it',
          ],
        },
      },
      { say: 'The first rule of checking: you must know the right answer without using the code. Work it out on paper or in a calculator, then compare.' },
      { say: 'A check is tiny. It names what you test, runs the function, and compares the answer with the one you expected.' },
      {
        say: 'Here is a check helper you can write in ten lines. It prints ok or FAIL for each one.',
        board: {
          title: 'A tiny check helper',
          code: `function check(name, got, want) {
  const same =
    JSON.stringify(got) ===
    JSON.stringify(want);
  console.log(same ? 'ok  ' : 'FAIL', name);
}

check('total', total([1, 2]), 3);`,
        },
      },
      { say: 'It compares with JSON.stringify so lists and objects work. But from lesson eleven, a Map stringifies as {}: turn it into an array before checking.' },
      {
        check: {
          ask: 'You check a function that returns a Map, using JSON.stringify on both sides. What happens?',
          replies: ['It compares the contents correctly', 'Two different Maps both become {}, so the check passes falsely', 'It throws an error', 'It always fails'],
          right: 1,
          why: 'Every Map stringifies to {}, so any two Maps look equal. Turn it into an array first, with [...map.entries()], and compare that.',
        },
      },
      {
        say: 'Now break it. Real data is not like your first sample. These are the cases to try on every function.',
        board: {
          title: 'Edge cases to try',
          lines: [
            'Empty: no rows at all',
            'One row only',
            'Ties: two with the same total',
            'A bad row: blank, text, negative',
            'Same row twice',
          ],
        },
      },
      { say: 'Most bugs live at the edges. An average of an empty list is 0 divided by 0, which is NaN. A top three of two rows has one slot empty.' },
      { say: 'Read errors; don’t fear them. “Cannot read properties of undefined (reading ‘x’)” names the line. Go there and ask what was undefined.' },
      {
        say: 'A famous edge case: the median. Sort numbers with the compare function, take the middle, and average the two middle ones if the count is even.',
        board: {
          title: 'The middle value',
          lines: [
            'Sort a copy: [...nums].sort((a, b) => a - b)',
            'Odd count: the middle one',
            'Even count: the average of the two middle ones',
            'Empty: null, because there is no answer',
          ],
        },
      },
      {
        check: {
          ask: 'What is the median of [3, 9, 4, 12]?',
          replies: ['7', '4', '6.5', '9'],
          right: 2,
          why: 'Sorted it is 3, 4, 9, 12. There are four, so average the two middle ones: (4 + 9) / 2 = 6.5. The 7 is the mean of all four.',
        },
      },
      { say: 'Notice that 7 is the average of all four numbers, not the middle one. Working it out by hand first is how you catch that kind of slip.' },
      { say: 'After it works, make it readable. Rename anything vague, split any function doing two jobs, and put magic numbers in a named constant.' },
      { say: 'Then ask a real person to read it. Not to praise it: to tell you the first thing that confuses them. Fresh eyes find what yours skip.' },
      { pause: 'Questions before you write the checker? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The Check Runner',
          kind: 'js',
          prompt: 'Write `runChecks(checks)`. Each check is `{ name, got, want }`. Give back an array of the NAMES of the checks that failed, in order.\n\nTwo checks agree when `JSON.stringify` of `got` and of `want` are equal. An empty list, or all passing, gives `[]`.',
          starter: `function runChecks(checks) {
  return [];
}
`,
          tests: [
            { name: 'names the failing check', run: "runChecks([{ name: 'a', got: 1, want: 1 }, { name: 'b', got: [1, 2], want: [1, 3] }, { name: 'c', got: { x: 1 }, want: { x: 1 } }])", expect: ['b'] },
            { name: 'several failures keep their order', run: "runChecks([{ name: 'x', got: 1, want: 2 }, { name: 'y', got: 'a', want: 'a' }, { name: 'z', got: null, want: 0 }])", expect: ['x', 'z'] },
            { name: 'all passing gives nothing', run: "runChecks([{ name: 'a', got: [], want: [] }])", expect: [] },
            { name: 'no checks gives nothing', run: 'runChecks([])', expect: [] },
          ],
          hints: [
            '`filter` the checks to the ones that fail, then `map` them to their `name`.',
            'A check fails when `JSON.stringify(c.got) !== JSON.stringify(c.want)`.',
            '`checks.filter((c) => JSON.stringify(c.got) !== JSON.stringify(c.want)).map((c) => c.name)`',
          ],
          solution: `function runChecks(checks) {
  return checks
    .filter((c) => JSON.stringify(c.got) !== JSON.stringify(c.want))
    .map((c) => c.name);
}
`,
          after: 'Twenty checks like these in your desk.js will tell you in a second whether a change broke something.',
        },
      },
      {
        code: {
          title: 'Fix the Middle Value',
          kind: 'js',
          prompt: 'This `median` is wrong in three ways: it sorts as text, it reorders the array it was given, and it ignores the even case and the empty one.\n\nFix it: the median of a list of numbers, `null` for an empty list, the average of the two middle numbers for an even count. Do not change `nums`.',
          starter: `function median(nums) {
  nums.sort();
  const mid = Math.floor(nums.length / 2);
  return nums[mid];
}
`,
          tests: [
            { name: 'sorts as numbers', run: 'median([10, 9, 100])', expect: 10 },
            { name: 'an even count averages the middle two', run: 'median([1, 2, 3, 4])', expect: 2.5 },
            { name: 'one value', run: 'median([5])', expect: 5 },
            { name: 'empty is null', run: 'median([])', expect: null },
            { name: 'the input is left in its order', run: '(() => { const n = [3, 1, 2]; median(n); return n; })()', expect: [3, 1, 2] },
          ],
          hints: [
            'Return `null` first if `nums.length === 0`.',
            'Sort a copy with a compare function: `[...nums].sort((a, b) => a - b)`.',
            'With `mid = Math.floor(sorted.length / 2)`: odd lengths give `sorted[mid]`; even lengths give `(sorted[mid - 1] + sorted[mid]) / 2`.',
          ],
          solution: `function median(nums) {
  if (nums.length === 0) return null;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}
`,
          after: 'Three bugs, found by trying the edges. This is what testing is for.',
        },
      },
      {
        note: {
          prompt: 'List five edge cases for the questions in your own data desk, and what each function should do.',
          example: 'Empty log → minutesBySubject gives []. One row → top 3 gives one pair. A tie → alphabetical. A row with mins "abc" → dropped by cleanLog. The same row twice → counted twice, on purpose.',
        },
      },
    ],
    recap: [
      'Work out the right answer by hand first, then compare it with what the code gives.',
      'Try the edges on every function: empty, one row, ties, bad rows and repeats.',
      'A check helper that compares with JSON.stringify works for lists and objects, but turn a Map into an array first.',
      'After it works, rename, split and simplify, and ask a real person what confuses them.',
    ],
    words: [
      { term: 'edge case', means: 'An unusual input, such as empty or tied data, that is likely to break code.' },
      { term: 'test', means: 'A small program that checks that another piece of code gives the expected answer.' },
      { term: 'expected value', means: 'The answer you worked out independently, to compare with the code.' },
      { term: 'refactor', means: 'Reshaping code to be clearer without changing what it does.' },
      { term: 'median', means: 'The middle value of a sorted list.' },
    ],
    homework: {
      deed: 'Test and improve my data desk with 8 checks and 3 edge cases',
      how: '1. If your Set question and your latest-first question are not written yet, write them now in desk.js and run them. Add the check function (or runChecks) too.\n2. Work out by hand the answer for at least 5 questions about your own data.\n3. Write 8 checks in all, including at least 3 edge cases: an empty list, one row, a tie or a bad row.\n4. Run them. Fix every failure, or fix the wrong expected value if your hand work was wrong.\n5. Ask a friend or family member to read your code for two minutes and tell you the first confusing thing. Rename or comment it, and save the file.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/console',
    },
  },

  // ───────────────────────────────────────────── 17
  {
    id: 'cs201-17',
    title: 'Project: Finish, Show and Name It',
    minutes: 14,
    goals: [
      'Print a clear report and write a README that others can follow',
      'Describe the project on a résumé and in an interview, honestly',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Your desk works and is checked. Now you make it something another person can use and understand, and learn to talk about it.',
        board: {
          title: 'Finish, Show and Name It',
          lines: [
            'A report anyone can read',
            'A README: what, how to run, what you learned',
            'A résumé line and a 60-second story',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the output. The console table is for you. A formatted report is for everyone else, and it is a strong thing to show.' },
      {
        say: 'Two string methods make columns line up. padEnd fills spaces after text; padStart fills spaces before it, which right-aligns numbers.',
        board: {
          title: 'Lining up columns',
          code: `'math'.padEnd(8)      // 'math    '
'45'.padStart(5)      // '   45'

const line =
  'math'.padEnd(12) + String(120).padStart(6);
// 'math           120'`,
        },
      },
      { say: 'A report has a title, a rule under it, one line per row, and a total. Nothing fancy. A reader should see the answer in ten seconds.' },
      {
        check: {
          ask: 'What does \'7\'.padStart(4) give?',
          replies: ['\'7   \'', '\'   7\'', '\'0007\'', '\'7\''],
          right: 1,
          why: 'padStart adds spaces at the start until the text is 4 long, so the 7 sits at the right edge, which lines up a column of numbers.',
        },
      },
      {
        say: 'Next, the README, a plain text file at the top of a project. It is the first thing a visitor reads, and often the only thing.',
        board: {
          title: 'A README, in five parts',
          lines: [
            'What it is, in one sentence',
            'How to run it, in numbered steps',
            'A short sample of its output',
            'What data it uses, and what is left out',
            'What you learned, and what is next',
          ],
        },
      },
      { say: 'Write it for a stranger, or for yourself in six months. Both of them have forgotten how your project works.' },
      { say: 'Before you share anything, check the data. If it holds anything private, keep the real file to yourself and publish sample data instead.' },
      { say: 'If you put it on GitHub, make a repository for it and push. A repository with a clear README is a better portfolio piece than five unfinished ones.' },
      {
        say: 'A résumé line has a formula: a strong verb, what you built, the tools, and a real result with a number.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what you built + tools + result',
            'Built a JavaScript data tool that cleans 60 rows…',
            'Use your real numbers, never inflated ones',
            'Say “personal project” if that is what it is',
          ],
        },
      },
      { say: 'Here is a line that works: “Built a JavaScript data tool that cleans 60 rows and ranks subjects using Maps and Sets.” It is short and checkable.' },
      { say: 'Avoid “responsible for” and “worked on”: they say where you stood, not what you did. Never claim more than you did; interviewers follow up.' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['Worked on a study project', 'Responsible for a data tool', 'Built a JavaScript tool that ranks 60 study sessions with Maps', 'Good with data and computers'],
          right: 2,
          why: 'It opens with a strong verb, names the tool, says what it does and gives a number a recruiter can ask about. The others say where you stood or make vague claims.',
        },
      },
      {
        explain: {
          ask: 'Tell your 60-second story: the problem, the structure you chose and why, one bug you found, and what you would do next.',
          look: ['Map', 'Set', 'problem', 'bug', 'next', 'chose'],
          model: 'I wanted to see where my study time went. I chose a Map to total minutes per subject and a Set to find subjects I skipped. A blank minutes value was counted as zero, which I caught with a check. Next I would move the data into a database with SQL.',
        },
      },
      {
        say: 'In an interview the story matters more than the code: the problem, one decision and why, one thing that went wrong, and the result.',
        board: {
          title: 'Where to go next',
          lines: [
            'More data than an array holds: CS 202, SQL',
            'Put it on a web page: CS 203',
            'How fast it can be: CS 301, Algorithms',
            'Keep adding real rows: a tool you use stays alive',
          ],
        },
      },
      { pause: 'Last questions of the class. Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Print the Report',
          kind: 'js',
          prompt: 'Write `formatReport(title, pairs)`. `pairs` is a list of `[name, minutes]`. Give back the report as an array of lines:\n\nThe title, then a line of `-` as long as the title, then one line per pair: the name padded to 12 characters (`padEnd`) and the minutes right-aligned in 6 (`padStart`), then a final `Total` line in the same format with the sum.',
          starter: `function formatReport(title, pairs) {
  return [title];
}
`,
          tests: [
            { name: 'title and rule', run: "formatReport('Study minutes', [['math', 120]]).slice(0, 2)", expect: ['Study minutes', '-------------'] },
            { name: 'rows and a total', run: "formatReport('T', [['math', 120], ['art', 45]]).slice(2)", expect: ['math           120', 'art             45', 'Total          165'] },
            { name: 'one row', run: "formatReport('T', [['reading', 30]]).slice(2)", expect: ['reading         30', 'Total           30'] },
            { name: 'no rows still has a zero total', run: "formatReport('T', []).slice(2)", expect: ['Total            0'] },
          ],
          hints: [
            'Start the list with `title` and `\'-\'.repeat(title.length)`.',
            'A row is `name.padEnd(12) + String(mins).padStart(6)`. Write a small `row(name, mins)` helper, since the Total line needs it too.',
            '`pairs.map(([n, m]) => row(n, m))`, then add `row(\'Total\', sum)`, where the sum comes from `reduce`.',
          ],
          solution: `function formatReport(title, pairs) {
  const row = (name, mins) =>
    name.padEnd(12) + String(mins).padStart(6);
  const total = pairs.reduce((sum, p) => sum + p[1], 0);
  return [
    title,
    '-'.repeat(title.length),
    ...pairs.map(([name, mins]) => row(name, mins)),
    row('Total', total),
  ];
}
`,
          after: 'Join the lines with a newline and print it. That is the output you show people.',
        },
      },
      {
        code: {
          title: 'Write the Résumé Line',
          kind: 'write',
          prompt: 'Write ONE résumé bullet for a data desk like yours. Start with a strong verb, say what you built and with what, and give a result with a number. Use real-sounding numbers of your own.',
          starter: 'Responsible for working on a study tracker.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Built|Designed|Created|Wrote|Developed|Implemented|Analyzed|Automated|Engineered|Programmed|Coded|Tracked|Compiled|Produced|Streamlined)\\b', flags: 'i' },
            { name: 'Has a number in it', uses: '\\d' },
            { name: 'Names a tool, such as JavaScript, Map or Set', uses: 'JavaScript|Map|Set|JSON|CSV' },
            { name: 'Avoids “responsible for” and “worked on”', lacks: 'responsible for|worked on', flags: 'i' },
          ],
          hints: [
            'Open with a verb like Built, Designed or Created, not “Responsible for”.',
            'Add the tools: JavaScript, Maps and Sets, a CSV file. Then the result: how many rows, how much time saved, how many checks.',
          ],
          solution: 'Built a JavaScript data tool that cleans 60 rows of study logs and ranks subjects using Maps and Sets, replacing a weekly tally that took 15 minutes with a report that runs in seconds.',
          review: 'The professor looks for a strong opening verb, the tools named, a concrete number, and nothing the student could not defend in an interview.',
          after: 'Short, specific, honest. You could say that in any interview.',
        },
      },
    ],
    recap: [
      'padEnd and padStart line text up in columns; a report is a title, a rule, rows and a total.',
      'A README says what it is, how to run it, a sample of output, what data it uses, and what you learned.',
      'A résumé line is verb + what you built + tools + a real result, with no inflated claims.',
      'Next steps: SQL for bigger data, a web page for sharing it, and algorithms for speed.',
    ],
    words: [
      { term: 'README', means: 'The first file a visitor reads: what the project is and how to run it.' },
      { term: 'padStart / padEnd', means: 'String methods that add spaces before or after text to reach a width.' },
      { term: 'portfolio', means: 'A collection of your finished work that you can show others.' },
      { term: 'repository', means: 'A project’s folder tracked by git, often hosted on GitHub.' },
    ],
    homework: {
      deed: 'Finish my data desk: report, README, résumé line and a 60-second story',
      how: '1. Add a formatReport-style function to desk.js and print a clean report of your own data.\n2. Write README.md with the five parts: what it is, how to run it, sample output, data used, what you learned.\n3. Check that no private data is in the files. If there is, replace it with sample data.\n4. If you use GitHub, create a repository and push desk.js and the README. Otherwise keep the folder safe.\n5. Write one résumé line, then say your 60-second story aloud once and record it on your phone.',
      link: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
    },
  },
];

// The final test: twenty questions of its own, never the lessons’ quick checks.
// The first ten are on the first unit (lessons 1–5), the last ten on the rest.
export const EXAM = [
  {
    ask: 'const a = [1, 2, 3]; const last = a.pop(); What are last and a now?',
    replies: ['last is 1, a is [2, 3]', 'last is 3, a is [1, 2]', 'last is 3, a is [1, 2, 3]', 'last is [3], a is [1, 2]'],
    right: 1,
    why: 'pop takes the last item off the end of the array itself and hands it back: 3 comes out, and [1, 2] is left.',
  },
  {
    ask: 'const list = [10, 20, 30]; list.splice(1, 1); What is list now?',
    replies: ['[10, 20, 30]', '[20]', '[10, 30]', '[10, 20]'],
    right: 2,
    why: 'splice cuts the array itself: starting at index 1, it removes one item, the 20. slice would have copied and left list alone.',
  },
  {
    ask: 'What does [2, 3, 4].reduce((sum, n) => sum + n, 0) give?',
    replies: ['9', '[2, 3, 4]', '24', '0'],
    right: 0,
    why: 'reduce boils the list down to one value: it starts at 0 and adds each item in turn, 0 + 2 + 3 + 4, which is 9.',
  },
  {
    ask: 'What does Object.keys({ city: "Oakley", price: 900 }) give back?',
    replies: ['["Oakley", 900]', '[["city", "Oakley"], ["price", 900]]', '2', '["city", "price"]'],
    right: 3,
    why: 'Object.keys gives the names. Object.values would give ["Oakley", 900], and Object.entries the [key, value] pairs.',
  },
  {
    ask: 'homes is an array of objects, each with a price. What does homes.map((h) => h.price) give?',
    replies: ['The most expensive home', 'A list of the prices, one for each home', 'The total of all the prices', 'The homes with a price, the rest dropped'],
    right: 1,
    why: 'map turns each record into something new, here its price, and keeps one item per home. Summing would want reduce.',
  },
  {
    ask: 'What is new Set([1, 1, 2, 3, 3]).size?',
    replies: ['5', '2', '3', '1'],
    right: 2,
    why: 'A Set keeps each value only once, so the repeats fall away: it holds 1, 2 and 3, and its size is 3.',
  },
  {
    ask: 'const m = new Map(); m.set("a", 1); m.set("a", 5); What are m.size and m.get("a")?',
    replies: ['m.size is 1, and m.get("a") is 5', 'm.size is 2, and m.get("a") is 1', 'm.size is 2, and m.get("a") is 5', 'm.size is 1, and m.get("a") is 1'],
    right: 0,
    why: 'A Map holds one value per key. Setting "a" again replaces its value, so there is still one entry, and it now holds 5.',
  },
  {
    ask: 'A queue is made from an array. You push "A", then "B", then "C", then call shift(). What comes out?',
    replies: ['"C"', '"B"', 'undefined', '"A"'],
    right: 3,
    why: 'A queue is first in, first out: push joins at the back and shift serves from the front, so the first to join, "A", comes out.',
  },
  {
    ask: 'A stack: push 1, push 2, push 3, pop, push 4, pop. What did the last pop hand back?',
    replies: ['3', '4', '2', '1'],
    right: 1,
    why: 'A stack is last in, first out. The first pop takes 3; then 4 goes on top, so the last pop takes 4.',
  },
  {
    ask: 'You track which units have already been inspected: each unit once, checked quickly many times a day. Which structure fits?',
    replies: ['An array, searched with includes', 'A queue', 'A Set of unit ids', 'A stack'],
    right: 2,
    why: 'A Set keeps values unique and set.has(id) stays fast however many there are. An array’s includes slows down as it grows.',
  },
  {
    ask: 'A row has units: 0, a real count of zero. What does row.units ?? 1 give?',
    replies: ['0', '1', 'undefined', 'null'],
    right: 0,
    why: '?? only replaces null and undefined, so a real 0 is kept. row.units || 1 would wrongly turn it into 1.',
  },
  {
    ask: 'A record has no owner field at all. What does row.owner?.name give?',
    replies: ['It crashes with a TypeError', '""', 'null', 'undefined'],
    right: 3,
    why: '?. stops at the missing owner and gives undefined instead of crashing. row.owner.name would throw a TypeError.',
  },
  {
    ask: 'Two areas both total 5 in your ranking. Why add a tie-breaker, such as sorting tied names A to Z?',
    replies: ['To make the code run faster', 'To change the totals', 'So the order never depends on how the input happened to be sorted', 'Because sort refuses to work with ties'],
    right: 2,
    why: 'Without a rule, tied items keep whatever order the input had, so the same data can rank differently. A tie-breaker fixes it.',
  },
  {
    ask: 'totals is a Map of area → total. What does [...totals.entries()] give you?',
    replies: ['A sorted Map', 'An array of [key, value] pairs, ready to sort', 'Just the totals', 'A new, empty Map'],
    right: 1,
    why: 'A Map cannot sort, so you spread its entries into an array of [key, value] pairs, sort that, and slice the top few.',
  },
  {
    ask: 'all = ["x", "y", "z"] and paid = new Set(["y"]). What does all.filter((e) => paid.has(e)) give?',
    replies: ['["x", "z"]', '["x", "y", "z"]', '[]', '["y"]'],
    right: 3,
    why: 'filter keeps the items that pass, and only "y" is in the Set. That is the overlap; !paid.has(e) would give the others.',
  },
  {
    ask: 'One list has "Ana@Mail.com " and another has "ana@mail.com". Your Set says they are different people. What is the fix?',
    replies: ['Trim and lower-case every email with one function before it goes in', 'Use an array instead of a Set', 'Put the whole person objects in the Set', 'Sort both lists first'],
    right: 0,
    why: 'A Set compares values exactly, so stray spaces and capitals make two emails. Normalize them the same way first.',
  },
  {
    ask: 'In an undo and redo editor, why must a brand-new edit clear the redo stack?',
    replies: ['To save memory', 'Because undo stops working otherwise', 'The old redo steps no longer follow from what is now on screen', 'So the edit can be undone twice'],
    right: 2,
    why: 'Redo replays what undo removed. Once a new edit takes a different path, those removed steps belong to a history that is gone.',
  },
  {
    ask: 'What happens when you call JSON.parse("{\'rent\': 900}"), with single quotes around the key?',
    replies: ['It gives back { rent: 900 }', 'It throws a SyntaxError: JSON wants double quotes', 'It gives back the text unchanged', 'It gives back an empty object'],
    right: 1,
    why: 'JSON allows only double quotes, so the parse fails and throws. Wrap JSON.parse in try and catch so bad text has a plan B.',
  },
  {
    ask: 'You wrap a slow report in console.time("report") and console.timeEnd("report"). What do you get?',
    replies: ['A faster report', 'The time of day the report ran', 'A list of every slow line', 'How long the code between the two calls took'],
    right: 3,
    why: 'console.time starts a timer and timeEnd prints how long passed. Measure before and after a change, then report the numbers.',
  },
  {
    ask: 'After const sorted = rents.sort((a, b) => a - b); what is true of rents?',
    replies: ['rents is sorted too: both names point at the same array', 'rents is unchanged; sorted is a copy', 'rents is emptied', 'rents is sorted from high to low'],
    right: 0,
    why: 'sort changes the array in place and returns that same array. Copy first, [...rents].sort(…), to keep the original as it was.',
  },
];
