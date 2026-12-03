// SE 202 — Testing & Quality. Professor Iris Calder, the Ivy Room (upstairs).
// Needs CS 101 only (SE 201 is not assumed): variables, if / else, loops,
// functions, arrays and objects are known. try / catch, throw, a method
// written inside an object, JSON.stringify and ?? are explained where they
// first appear. The shape of a lesson is in ./index.js.
//
// The slate has no Jest, so every exercise carries a tiny test kit of its own
// — test(name, fn) and expect(x).toBe(y) / .toEqual(y), built in lesson 1 —
// that prints PASS or FAIL lines. The slate judges those lines (`logs`) and
// the code itself (`run`), so a test that only says PASS cannot fool it.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// the kit as lesson 1 first builds it: toBe only
const KIT_BE = `// --- the tiny test kit (Jest and Vitest give you these) ---
function test(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (err) {
    console.log('FAIL ' + name + ': ' + err.message);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error('expected ' + expected + ', got ' + actual);
      }
    },
  };
}`;

// the kit from lesson 1's second exercise on: toBe and toEqual
const KIT = `// --- the tiny test kit (Jest and Vitest give you these) ---
function test(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (err) {
    console.log('FAIL ' + name + ': ' + err.message);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error('expected ' + expected + ', got ' + actual);
      }
    },
    toEqual(expected) {
      const a = JSON.stringify(actual);
      const e = JSON.stringify(expected);
      if (a !== e) {
        throw new Error('expected ' + e + ', got ' + a);
      }
    },
  };
}`;

export const SE202 = [
  // ───────────────────────────────────────────── 1
  {
    id: 'se202-1',
    title: 'Your First Unit Test',
    minutes: 15,
    goals: [
      'Say what a unit test is, and why software teams write them',
      'Write a test in three parts: arrange, act, assert',
      'Read a test runner’s PASS and FAIL lines, and know why toBe fails on lists',
    ],
    steps: [
      {
        say: 'Welcome to the Ivy Room. I’m Professor Calder. This class answers the question professionals ask all day: how do you KNOW your code works?',
        board: {
          title: 'Your First Unit Test',
          lines: [
            'SE 202 · Testing & Quality',
            'A test: code that checks your code',
            'Arrange · Act · Assert',
            'Jest, Vitest and node:test all work the same way',
          ],
        },
      },
      { say: 'Most beginners test by running the program and looking at it. That works once. It doesn’t work the fiftieth time, after every change.' },
      { say: 'A test is code that checks your code. You write it once, and it checks again every time you run it — in a second, without getting tired.' },
      { say: 'A unit test checks one small unit, usually one function, on its own. Give it an input. Check the output. That’s it.' },
      {
        say: 'Here’s a real one, the way it looks at a software company.',
        board: {
          title: 'A real unit test (Jest or Vitest)',
          code: `// booking.test.js
import { nights } from './booking.js';

test('Friday to Sunday is two nights', () => {
  expect(nights(12, 14)).toBe(2);
});`,
        },
      },
      { say: 'test takes a name and a function. Inside, expect(actual).toBe(expected) checks one thing. If the two don’t match, the test fails.' },
      { say: 'That’s Jest, the most widely used JavaScript test runner. Vitest looks almost the same, and Node has one built in, called node:test.' },
      { say: 'You run them from the terminal — npx vitest, or npm test — and get a list: each test passed, or failed with the reason. Red says where to look.' },
      {
        say: 'Every good test has the same three parts.',
        board: {
          title: 'Arrange · Act · Assert',
          code: `test('7 nights gets 10% off', () => {
  // Arrange: set up the inputs
  const nights = 7;
  const rate = 100;
  // Act: call the thing you're testing
  const total = stayPrice(nights, rate);
  // Assert: check the result
  expect(total).toBe(630);
});`,
        },
      },
      { say: 'Arrange the inputs. Act: call the function, once. Assert: check what came back. Three short steps, in that order, every time.' },
      { say: 'One test checks one behavior, and its name says that behavior in plain words. So a failure reads like a sentence: “7 nights gets 10% off — failed.”' },
      {
        check: {
          ask: 'In arrange, act, assert — which part is expect(total).toBe(630)?',
          replies: ['Arrange', 'Act', 'Assert'],
          right: 2,
          why: 'Assert is the check: is the result what it should be? Arrange was setting up nights and rate; act was calling stayPrice.',
        },
      },
      { say: 'Your slate doesn’t have Jest. So we’ll build the two pieces it gives you — test and expect — ourselves. It’s about fifteen lines, and nothing magic.' },
      {
        say: 'First, test. It runs your function and reports what happened.',
        board: {
          title: 'Building test()',
          code: `function test(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (err) {
    const msg = 'FAIL ' + name + ': ';
    console.log(msg + err.message);
  }
}`,
        },
      },
      { say: 'Two new words. throw stops a function on the spot with an error. try runs some code, and catch catches any error thrown inside it.' },
      { say: 'So if the function inside a test throws, catch prints FAIL and the reason — and the next test still runs. One failure never stops the rest.' },
      {
        say: 'Then expect. It holds the actual value and gives you a way to check it.',
        board: {
          title: 'Building expect()',
          code: `function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error('expected ' + expected
          + ', got ' + actual);
      }
    },
  };
}`,
        },
      },
      { say: 'expect returns an object with a toBe method — a function stored in the object. toBe compares with ===, and throws if they differ.' },
      { say: 'That really is how Jest’s works, give or take the nicer messages. Every test runner is this idea, grown up.' },
      {
        check: {
          ask: 'What does our test() print if the function inside it throws an error?',
          replies: ['PASS and the name', 'FAIL, the name and the error’s message', 'Nothing — the program stops', 'The whole test’s code'],
          right: 1,
          why: 'catch catches the error, prints FAIL with the test’s name and the message, and the program carries on to the next test.',
        },
      },
      {
        code: {
          title: 'Test the Stay Price',
          kind: 'js',
          prompt: 'A rental charges `nights * rate`, with 10% off the whole stay for 7 nights or more. The code is right — your job is to prove it.\n\nOne test is written. Add three more, with exactly these names:\n`seven nights at 100 is 630`\n`six nights at 100 is 600`\n`zero nights is 0`\n\nUse arrange, act, assert in each. All four should print PASS.',
          starter: `${KIT_BE}

// --- the code under test ---
// 7 nights or more: 10% off the whole stay
function stayPrice(nights, rate) {
  const price = nights * rate;
  if (nights >= 7) {
    return price * 0.9;
  }
  return price;
}

// --- the tests ---
test('two nights at 100 is 200', () => {
  const total = stayPrice(2, 100);
  expect(total).toBe(200);
});

// your three tests here
`,
          tests: [
            { name: 'all four tests pass, in order', logs: ['PASS two nights at 100 is 200', 'PASS seven nights at 100 is 630', 'PASS six nights at 100 is 600', 'PASS zero nights is 0'] },
            { name: 'you wrote four tests', uses: '(?:[\\s\\S]*?\\btest\\(\\s*[\'"`]){4}' },
            { name: 'your tests call stayPrice', uses: '(?:[\\s\\S]*?\\bstayPrice\\(){5}' },
          ],
          hints: [
            'Copy the first test and change three things: its name, the inputs to `stayPrice`, and the number in `toBe`.',
            'The names must match exactly, letters and spaces — the runner prints them back, and the slate compares the lines.',
            '`test(\'seven nights at 100 is 630\', () => { const total = stayPrice(7, 100); expect(total).toBe(630); });` — and the same shape for 6 nights (600) and 0 nights (0).',
          ],
          solution: `${KIT_BE}

// --- the code under test ---
// 7 nights or more: 10% off the whole stay
function stayPrice(nights, rate) {
  const price = nights * rate;
  if (nights >= 7) {
    return price * 0.9;
  }
  return price;
}

// --- the tests ---
test('two nights at 100 is 200', () => {
  const total = stayPrice(2, 100);
  expect(total).toBe(200);
});

test('seven nights at 100 is 630', () => {
  const total = stayPrice(7, 100);
  expect(total).toBe(630);
});

test('six nights at 100 is 600', () => {
  const total = stayPrice(6, 100);
  expect(total).toBe(600);
});

test('zero nights is 0', () => {
  const total = stayPrice(0, 100);
  expect(total).toBe(0);
});
`,
          after: 'Four green lines. Now try this: change 0.9 to 0.8, run, and watch exactly one test go red. Then put it back. That’s what tests are for.',
        },
      },
      { pause: PAUSE },
      { say: 'One trap before you go, and every tester meets it. Try toBe on two lists with the same items.' },
      {
        say: 'Two arrays that look the same are still two different arrays. === asks “is this the very same one?” — so it says no.',
        board: {
          title: 'toBe vs toEqual',
          code: `['1B', '2A'] === ['1B', '2A']   // false!

// Jest has two checks:
expect(n).toBe(2);              // same value
expect(list).toEqual(['1B', '2A']);
                         // same contents`,
        },
      },
      { say: 'toBe is for numbers, text and true or false. For arrays and objects, Jest gives you toEqual: it compares what’s inside.' },
      { say: 'Let’s add toEqual to our kit. A quick way: JSON.stringify turns a list into text, like [\"1B\",\"2A\"], and text compares by its letters.' },
      {
        code: {
          title: 'toBe Isn’t Enough',
          kind: 'js',
          prompt: 'Run it first. The test fails with `expected 1B,2A, got 1B,2A` — the same on both sides! `toBe` uses `===`, and two different arrays are never `===`.\n\nAdd a `toEqual(expected)` method to `expect`: turn both values into text with `JSON.stringify`, and throw if the texts differ. Then switch the test to `toEqual`, and add a second test named `no vacancies gives an empty list`, where every unit has a tenant.',
          starter: `// --- the tiny test kit ---
function test(name, fn) {
  try {
    fn();
    console.log('PASS ' + name);
  } catch (err) {
    console.log('FAIL ' + name + ': ' + err.message);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error('expected ' + expected + ', got ' + actual);
      }
    },
    // add toEqual(expected) here
  };
}

// --- the code under test ---
function vacantUnits(units) {
  const vacant = [];
  for (const unit of units) {
    if (!unit.tenant) {
      vacant.push(unit.id);
    }
  }
  return vacant;
}

// --- the tests ---
test('lists the vacant units', () => {
  const units = [
    { id: '1A', tenant: 'Kim' },
    { id: '1B', tenant: null },
    { id: '2A', tenant: null },
  ];
  expect(vacantUnits(units)).toBe(['1B', '2A']);
});
`,
          tests: [
            { name: 'both tests pass', logs: ['PASS lists the vacant units', 'PASS no vacancies gives an empty list'] },
            { name: 'toEqual passes on equal lists', run: "(() => { try { expect(['1B', '2A']).toEqual(['1B', '2A']); return true; } catch (e) { return false; } })()", expect: true },
            { name: 'toEqual fails on different lists', run: "(() => { try { expect(['1B']).toEqual(['2A']); return false; } catch (e) { return true; } })()", expect: true },
            { name: 'toBe still works for numbers', run: "(() => { try { expect(2).toBe(2); return true; } catch (e) { return false; } })()", expect: true },
          ],
          hints: [
            'Write `toEqual` just like `toBe`, right under it inside the object: `toEqual(expected) { … },`',
            'Inside it: `const a = JSON.stringify(actual); const e = JSON.stringify(expected);` and then `if (a !== e) { throw new Error(\'expected \' + e + \', got \' + a); }`',
            'In the test, change `.toBe(` to `.toEqual(`. The new test: units that all have tenants, and `expect(vacantUnits(units)).toEqual([]);`',
          ],
          solution: `${KIT}

// --- the code under test ---
function vacantUnits(units) {
  const vacant = [];
  for (const unit of units) {
    if (!unit.tenant) {
      vacant.push(unit.id);
    }
  }
  return vacant;
}

// --- the tests ---
test('lists the vacant units', () => {
  const units = [
    { id: '1A', tenant: 'Kim' },
    { id: '1B', tenant: null },
    { id: '2A', tenant: null },
  ];
  expect(vacantUnits(units)).toEqual(['1B', '2A']);
});

test('no vacancies gives an empty list', () => {
  const units = [
    { id: '1A', tenant: 'Kim' },
    { id: '1B', tenant: 'Lee' },
  ];
  expect(vacantUnits(units)).toEqual([]);
});
`,
          after: 'Your kit now has toBe and toEqual — the two checks you’ll use most in Jest. (Jest’s toEqual is smarter than ours: it doesn’t care about the order of an object’s keys.)',
        },
      },
      { say: 'Why do teams bother with all this? Tests let you change code without fear. Change anything, run the tests, and in seconds you know what broke.' },
      { say: 'Tests are also instructions that can’t go out of date: they show exactly how a function is meant to be used, and they’re checked on every run.' },
      { say: 'And they catch bugs before customers do. A bug a test finds costs you a minute. A bug a customer finds costs a refund, or a bad review.' },
      {
        note: {
          prompt: 'Write arrange, act, assert in your own words, with one example test for an app you’d like to build.',
          example: 'Arrange: a cart with two $10 items. Act: total(cart). Assert: expect it toBe 20. Arrange the inputs, call once, check the answer.',
        },
      },
      {
        explain: {
          ask: 'A friend who runs a business asks why her developers spend time writing tests instead of features. Explain it to her.',
          look: ['change', 'fear', 'bugs', 'customers', 'seconds'],
          model: 'Tests are code that checks the code, automatically, in seconds. They let the team change and add features without fear of breaking what already works, and they catch bugs before customers do — which is much cheaper than fixing them after a refund or a bad review.',
        },
      },
      { say: 'Next time: edge cases — the odd inputs where bugs love to hide. Empty lists, zeros, negatives, and the line between two rules.' },
    ],
    recap: [
      'A unit test is code that checks one small piece of your code, automatically.',
      'Arrange the inputs, act once, assert the result.',
      'test() runs a check and reports PASS or FAIL; expect().toBe() compares with ===.',
      'Use toBe for numbers and text, toEqual for arrays and objects.',
      'Jest, Vitest and node:test all work this way; you run them from the terminal.',
    ],
    words: [
      { term: 'unit test', means: 'An automatic check of one small piece of code, usually one function.' },
      { term: 'test runner', means: 'A tool, like Jest or Vitest, that runs your tests and reports which passed and which failed.' },
      { term: 'assertion', means: 'The check inside a test: expect(actual).toBe(expected).' },
      { term: 'arrange, act, assert', means: 'The three parts of a test: set up the inputs, call the code, check the result.' },
      { term: 'throw / try / catch', means: 'throw stops code with an error; try runs code and catch handles any error thrown inside.' },
      { term: 'toEqual', means: 'An assertion that compares what’s inside arrays or objects, not whether they are the very same one.' },
    ],
    homework: {
      deed: 'Install Vitest and run one real test on my own computer',
      how: '1. Make a new folder and open it in VS Code. In its terminal, run: npm init -y then npm pkg set type=module then npm install -D vitest\n2. Make price.js: export function stayPrice(nights, rate) { return nights * rate; }\n3. Make price.test.js: import { test, expect } from \'vitest\'; import { stayPrice } from \'./price.js\'; then one test: expect(stayPrice(2, 100)).toBe(200)\n4. Run: npx vitest run — and see it pass.\n5. Change 200 to 201, run again, and read the failure. Then put it back.',
      link: 'https://vitest.dev/guide/',
    },
  },

  // ───────────────────────────────────────────── 2
  {
    id: 'se202-2',
    title: 'Edge Cases',
    minutes: 14,
    goals: [
      'Walk a checklist of edge cases: empty, zero, one, negative, boundaries, bad input',
      'Test just under, exactly at and just over a limit, to catch off-by-one bugs',
      'Decide what a function should do with bad input — and test that too',
    ],
    steps: [
      {
        say: 'Last time, tests for normal inputs. Today, the inputs that break code.',
        board: {
          title: 'Edge Cases',
          lines: [
            'The happy path: the input you expect',
            'Edge cases: the inputs at the edges',
            'Empty · zero · one · negative · boundaries · bad input',
            'Bugs live at the edges',
          ],
        },
      },
      { say: 'The normal, expected input is called the happy path. Beginners test it and stop. Their code works — until it meets a real user.' },
      { say: 'Real users send empty forms, zero, negative numbers, a name with an apostrophe. Those are edge cases, and that’s where bugs live.' },
      {
        say: 'Here’s a checklist. Keep it — walk down it before you call any function done.',
        board: {
          title: 'The edge-case checklist',
          lines: [
            'Empty: [], "", a cart with nothing in it',
            'Zero and one: 0 nights, a list of one item',
            'Negative: -1, a refund, a typo',
            'Boundaries: exactly at a limit, one under, one over',
            'Bad input: null, a blank cell, "abc" where a number goes',
          ],
        },
      },
      {
        say: 'Watch an empty list break a simple average.',
        board: {
          title: 'The empty list',
          code: `function averageRent(rents) {
  let sum = 0;
  for (const r of rents) {
    sum += r;
  }
  return sum / rents.length;
}

averageRent([1200, 1400]);  // 1300
averageRent([]);            // NaN — 0 / 0`,
        },
      },
      { say: 'The happy path is fine. An empty list is 0 divided by 0, which JavaScript calls NaN: “not a number”. On a dashboard: “Average rent: NaN”.' },
      { say: 'The fix starts with a decision, not code. What SHOULD the average of no rents be? 0? Nothing? An error? Decide it, then write a test that says it.' },
      {
        check: {
          ask: 'Which input is most likely to break a function that finds the cheapest listing?',
          replies: ['A list of five listings', 'An empty list', 'A list already sorted by price', 'A list with prices in dollars'],
          right: 1,
          why: 'With no listings there is no “first one” to compare against, so code that starts from list[0] reads undefined and crashes, or returns nonsense. Always ask what empty should give.',
        },
      },
      { say: 'Now boundaries. Any rule with a limit has an edge: exactly at it, just under, just over. That’s where the off-by-one bug hides.' },
      {
        say: 'The rule says seven nights OR MORE. The code says more than seven.',
        board: {
          title: 'Test both sides of the line',
          code: `// rule: 7 nights OR MORE get 10% off
if (nights > 7) { ... }  // bug: 7 misses out

// test all three sides of the line:
stayPrice(6, 100)  // 600  just under
stayPrice(7, 100)  // 630  exactly at
stayPrice(8, 100)  // 720  just over`,
        },
      },
      { say: 'Happy-path tests at 3 nights and 10 nights both pass with that bug. Only a test at exactly 7 catches it.' },
      { say: 'So for every limit, test three numbers: one under, exactly at, one over. Three tiny tests, and the classic bug has nowhere to hide.' },
      {
        check: {
          ask: 'Free shipping on orders of $50 or more. Which three order totals test the boundary best?',
          replies: ['10, 50 and 100', '49.99, 50 and 50.01', '0, 25 and 50', '50, 50 and 50'],
          right: 1,
          why: 'Just under, exactly at, just over. 10 and 100 are far from the line, so a > where >= belongs slips past them. 49.99, 50 and 50.01 pin the line down from both sides.',
        },
      },
      {
        code: {
          title: 'Test the Boundary',
          kind: 'js',
          prompt: 'The shop’s rule: free shipping on orders of $50 or more; otherwise $5.99. One happy-path test passes.\n\nAdd three boundary tests with exactly these names:\n`just under: 49.99 pays 5.99`\n`exactly at: 50 ships free`\n`just over: 50.01 ships free`\n\nRun. One of them fails — that’s a real bug. Fix the CODE (not the test) until all four pass.',
          starter: `${KIT}

// --- the code under test ---
// Free shipping on orders of $50 or more. Otherwise $5.99.
function shippingCost(subtotal) {
  if (subtotal > 50) {
    return 0;
  }
  return 5.99;
}

// --- the tests ---
test('a $20 order pays 5.99', () => {
  expect(shippingCost(20)).toBe(5.99);
});

// your three boundary tests here
`,
          tests: [
            { name: 'all four tests pass', logs: ['PASS a $20 order pays 5.99', 'PASS just under: 49.99 pays 5.99', 'PASS exactly at: 50 ships free', 'PASS just over: 50.01 ships free'] },
            { name: 'the code is right at the line', run: '[shippingCost(49.99), shippingCost(50), shippingCost(50.01)]', expect: [5.99, 0, 0] },
          ],
          hints: [
            'Each test has the same shape as the first: `test(\'exactly at: 50 ships free\', () => { expect(shippingCost(50)).toBe(0); });`',
            'Run it. Which test says FAIL? “exactly at” — the code charges shipping on exactly $50.',
            'The rule says “50 or more”, which is `>=`. Change `subtotal > 50` to `subtotal >= 50`, and leave the tests alone.',
          ],
          solution: `${KIT}

// --- the code under test ---
// Free shipping on orders of $50 or more. Otherwise $5.99.
function shippingCost(subtotal) {
  if (subtotal >= 50) {
    return 0;
  }
  return 5.99;
}

// --- the tests ---
test('a $20 order pays 5.99', () => {
  expect(shippingCost(20)).toBe(5.99);
});

test('just under: 49.99 pays 5.99', () => {
  expect(shippingCost(49.99)).toBe(5.99);
});

test('exactly at: 50 ships free', () => {
  expect(shippingCost(50)).toBe(0);
});

test('just over: 50.01 ships free', () => {
  expect(shippingCost(50.01)).toBe(0);
});
`,
          after: 'The happy-path test was green the whole time. The bug was sitting exactly on the line — where you looked.',
        },
      },
      { pause: PAUSE },
      { say: 'Last, bad input. What should a function do when it’s handed junk — a blank, a null, the word “abc”? You have three honest choices.' },
      {
        say: 'Pick one on purpose, write it down in a test, and be consistent.',
        board: {
          title: 'Three ways to meet bad input',
          lines: [
            'Skip it: leave blank cells out of the average',
            'A safe default: no rents at all → 0',
            'Throw a clear error: throw new Error("rent must be a number")',
            'Jest checks a throw with expect(fn).toThrow()',
            'The worst choice is the accidental one: NaN on screen',
          ],
        },
      },
      { say: 'Throwing is loud: right when bad input means a real mistake upstream. Skipping or a default is right when messy data is normal, like a spreadsheet.' },
      { say: 'Spreadsheets are a good example. Rents pasted from one have blank cells, “n/a”, and the odd typo. Let’s make averageRent survive that.' },
      { say: 'A useful check: typeof tells you what kind of value you have. typeof 1200 is “number”. typeof “” is “string”. typeof null is “object”.' },
      {
        code: {
          title: 'Survive the Edges',
          kind: 'js',
          prompt: 'These rents came from a spreadsheet: some cells are blank (`\'\'`), some are `null`, some say `\'n/a\'`, and one typo is negative.\n\nThe decision: count only real rents — numbers above 0 — and skip everything else. If there are no real rents at all, the average is `0`.\n\nRun it first and read the three lines — `NaN` for none, and a wild number once a blank cell turns the sum into text. Then fix `averageRent` so it never gives `NaN` or a wrong number.',
          starter: `function averageRent(rents) {
  let sum = 0;
  for (const rent of rents) {
    sum += rent;
  }
  return sum / rents.length;
}

console.log('two rents: ' + averageRent([1200, 1400]));
console.log('none: ' + averageRent([]));
console.log('a blank cell: ' + averageRent([1200, '', 1400]));
`,
          tests: [
            { name: 'the happy path: 1300', run: 'averageRent([1200, 1400])', expect: 1300 },
            { name: 'one rent is its own average', run: 'averageRent([1000])', expect: 1000 },
            { name: 'empty: 0, not NaN', run: 'averageRent([])', expect: 0 },
            { name: 'a blank cell is skipped', run: "averageRent([1200, '', 1400])", expect: 1300 },
            { name: 'null, a negative and n/a are skipped', run: "averageRent([1200, null, -50, 1400, 'n/a'])", expect: 1300 },
            { name: 'nothing real at all: 0', run: "averageRent([null, '', 0])", expect: 0 },
          ],
          hints: [
            'Count the real rents yourself instead of using `rents.length`: `let count = 0;` and add 1 only when you add a rent.',
            'A real rent passes this test: `typeof rent === \'number\' && rent > 0`. Wrap the `sum +=` in that `if`, with `count++` beside it.',
            'Before dividing: `if (count === 0) { return 0; }` — then `return sum / count;`',
          ],
          solution: `function averageRent(rents) {
  let sum = 0;
  let count = 0;
  for (const rent of rents) {
    if (typeof rent === 'number' && rent > 0) {
      sum += rent;
      count++;
    }
  }
  if (count === 0) {
    return 0;
  }
  return sum / count;
}

console.log('two rents: ' + averageRent([1200, 1400]));
console.log('none: ' + averageRent([]));
console.log('a blank cell: ' + averageRent([1200, '', 1400]));
`,
          after: 'Before, a blank cell turned the sum into text and the average into nonsense. Now the messy spreadsheet gives a real number.',
        },
      },
      {
        note: {
          prompt: 'Copy the edge-case checklist into your notes, with one example of each from an app you’d build.',
          example: 'Empty: no listings match the search. Zero: a $0 deposit. One: a single tenant. Negative: a refund. Boundary: exactly 30 days late. Bad input: “abc” typed as the rent.',
        },
      },
      {
        explain: {
          ask: 'Explain what an off-by-one bug is, and how testing a boundary catches it.',
          look: ['boundary', 'exactly', 'under', 'over', '>='],
          model: 'An off-by-one bug is when code is wrong by one step at a limit — like using > where the rule says “or more”, so the exact limit is treated wrongly. Normal inputs far from the limit pass anyway. Testing just under, exactly at and just over the limit catches it.',
        },
      },
      { say: 'Next time we flip the order: write the test FIRST, watch it fail, then write the code. It’s called test-driven development.' },
    ],
    recap: [
      'The happy path isn’t enough: bugs live at the edges.',
      'The checklist: empty, zero, one, negative, boundaries, bad input.',
      'For every limit, test just under, exactly at, and just over.',
      'Decide on purpose what bad input does — skip it, default, or throw — and write a test that says so.',
    ],
    words: [
      { term: 'happy path', means: 'The normal, expected input and use of a piece of code.' },
      { term: 'edge case', means: 'An unusual input at the edges: empty, zero, negative, a limit, or junk.' },
      { term: 'boundary', means: 'The exact point where a rule changes, like “$50 or more”.' },
      { term: 'off-by-one bug', means: 'A mistake of one step at a limit, like > where >= was meant.' },
      { term: 'NaN', means: '“Not a number”: what JavaScript gives for math that has no answer, like 0 / 0.' },
      { term: 'typeof', means: 'Tells you what kind of value something is: "number", "string", and so on.' },
    ],
    homework: {
      deed: 'Write down and test the edge cases of one function I wrote',
      how: '1. Pick a function from your own homework — or type in today’s averageRent.\n2. Walk the checklist: empty, zero, one, negative, boundaries, bad input. Next to each, write what the function SHOULD do.\n3. Write one test for each line — in Vitest if you set it up, or with today’s tiny kit pasted into your browser’s console (F12).\n4. Run them. Fix any the code gets wrong, and keep every test.',
      link: 'https://jestjs.io/docs/expect',
    },
  },

  // ───────────────────────────────────────────── 3
  {
    id: 'se202-3',
    title: 'Test-Driven Development',
    minutes: 15,
    goals: [
      'Work in the red, green, refactor loop',
      'Write a failing test before the code that makes it pass',
      'Grow a function one small test at a time',
    ],
    steps: [
      {
        say: 'So far: code first, then tests. Today, the other way round. It sounds backwards. It’s one of the most useful habits in the field.',
        board: {
          title: 'Test-Driven Development',
          lines: [
            'TDD: write the test first',
            'Red: a small test that fails',
            'Green: the simplest code that passes',
            'Refactor: clean up while every test stays green',
            'Repeat, one small step at a time',
          ],
        },
      },
      { say: 'It’s called test-driven development, or TDD. The loop has three steps, named after the colors your test runner shows.' },
      { say: 'Red: write one small test for something the code can’t do yet. Run it. Watch it fail. That proves the test really tests something.' },
      { say: 'Green: write the simplest code that makes it pass. Simple, even a little silly. Don’t build ahead of the tests.' },
      { say: 'Refactor: now tidy up — names, repeated bits — while every test stays green. Then back to red, with the next small test.' },
      { say: 'Why? Writing the test first makes you decide WHAT the code should do before you’re tangled up in how. Every feature arrives with its proof.' },
      { say: 'And for a brain that loves to wander, TDD always gives you one tiny next step. A red test is a clear to-do. Green is a quick win.' },
      {
        check: {
          ask: 'In TDD, why watch a new test fail before writing the code?',
          replies: [
            'It’s a tradition',
            'It proves the test can fail — a test that always passes checks nothing',
            'Failing tests run faster',
            'So the code can be written slower',
          ],
          right: 1,
          why: 'A test written after the code might pass for the wrong reason — a typo, the wrong function, a check that can’t fail. Seeing it red first, then green, proves it is really watching the code.',
        },
      },
      { say: 'Let’s watch a whole loop. A shop wants a discount: none under $50, 10% off from $100. We start with no code at all.' },
      {
        say: 'Red. One small test. Run it: it fails, because discount doesn’t exist yet.',
        board: {
          title: 'Red',
          code: `test('under $50: no discount', () => {
  expect(discount(30)).toBe(0);
});

// FAIL under $50: no discount:
//   discount is not defined`,
        },
      },
      {
        say: 'Green. The simplest code that passes. Yes, really.',
        board: {
          title: 'Green',
          code: `function discount(subtotal) {
  return 0;
}

// PASS under $50: no discount`,
        },
      },
      { say: '“return 0” feels like cheating. It’s on purpose. You don’t build what no test asks for yet. The next test will force the real logic.' },
      {
        say: 'Red again: the next rule.',
        board: {
          title: 'Red again',
          code: `test('$100 or more: 10% off', () => {
  expect(discount(200)).toBe(20);
});

// PASS under $50: no discount
// FAIL $100 or more: 10% off:
//   expected 20, got 0`,
        },
      },
      {
        say: 'Green again: just enough to pass both.',
        board: {
          title: 'Green again',
          code: `function discount(subtotal) {
  if (subtotal >= 100) {
    return subtotal * 0.1;
  }
  return 0;
}

// PASS under $50: no discount
// PASS $100 or more: 10% off`,
        },
      },
      { say: 'Each step is tiny. That’s the skill. If you’re ever stuck, your next test is too big — make it smaller.' },
      { say: 'Now you do the next loop. The shop adds a middle tier: 5% off from $50.' },
      {
        code: {
          title: 'The Next Rule',
          kind: 'js',
          prompt: 'The shop adds a middle tier: 5% off orders from $50 up to $100. ($100 or more still gets 10%.)\n\nRED: write the test first, named exactly `from $50: 5% off` — `discount(80)` should be `4`. Run it and watch it fail.\n\nGREEN: then change `discount` until all three tests pass.',
          starter: `${KIT}

function discount(subtotal) {
  if (subtotal >= 100) {
    return subtotal * 0.1;
  }
  return 0;
}

test('under $50: no discount', () => {
  expect(discount(30)).toBe(0);
});

test('$100 or more: 10% off', () => {
  expect(discount(200)).toBe(20);
});

// RED: your test 'from $50: 5% off' here
`,
          tests: [
            { name: 'all three tests pass', logs: ['PASS under $50: no discount', 'PASS $100 or more: 10% off', 'PASS from $50: 5% off'] },
            { name: 'every tier is right, edges included', run: '[discount(49.99), discount(50), discount(80), discount(90), discount(100), discount(200)]', expect: [0, 2.5, 4, 4.5, 10, 20] },
          ],
          hints: [
            'The test first: `test(\'from $50: 5% off\', () => { expect(discount(80)).toBe(4); });` — run it, and see it say FAIL.',
            'Now a new `if` for 50 and up, returning `subtotal * 0.05`.',
            'Order matters: check `>= 100` FIRST, then `>= 50`. The other way round, $200 would stop at 5% — and your old test would catch it.',
          ],
          solution: `${KIT}

function discount(subtotal) {
  if (subtotal >= 100) {
    return subtotal * 0.1;
  }
  if (subtotal >= 50) {
    return subtotal * 0.05;
  }
  return 0;
}

test('under $50: no discount', () => {
  expect(discount(30)).toBe(0);
});

test('$100 or more: 10% off', () => {
  expect(discount(200)).toBe(20);
});

test('from $50: 5% off', () => {
  expect(discount(80)).toBe(4);
});
`,
          after: 'Red, then green, and the old tests kept watching your back. Next, the refactor step would be naming those numbers.',
        },
      },
      { pause: PAUSE },
      { say: 'Now a full one, from nothing. Your company’s sign-up form needs a password check. Four rules, four loops of red and green.' },
      { say: 'One new tool you may want: includes. text.includes(\'abc\') is true when the text contains “abc”. And toLowerCase() makes text all small letters.' },
      {
        code: {
          title: 'Grow a Password Check',
          kind: 'js',
          prompt: '`passwordProblems(pw)` returns a list of what’s wrong, in this order — or `[]` if nothing is:\nfewer than 8 characters → `\'too short\'`\nno digit 0–9 → `\'needs a number\'`\ncontains “password”, in any capitals → `\'too common\'`\n\nWork test-first. The first test is written and red. Make it green, then add these one at a time — red, then green — with exactly these names:\n`a password with no digit needs a number` (\'abcdefgh\')\n`a common password is too common` (\'myPassword1\')\n`a good password has no problems` (\'sunny-loft-42\')',
          starter: `${KIT}

function passwordProblems(pw) {
  return [];
}

// cycle 1: red — now make it green
test('a short password is too short', () => {
  expect(passwordProblems('ab1')).toEqual(['too short']);
});

// cycle 2: 'abcdefgh' gives ['needs a number']
// cycle 3: 'myPassword1' gives ['too common']
// cycle 4: 'sunny-loft-42' gives []
`,
          tests: [
            { name: 'all four tests pass', logs: ['PASS a short password is too short', 'PASS a password with no digit needs a number', 'PASS a common password is too common', 'PASS a good password has no problems'] },
            { name: 'short and no number: both problems', run: "passwordProblems('abc')", expect: ['too short', 'needs a number'] },
            { name: 'PASSWORD in capitals is caught', run: "passwordProblems('PASSWORD')", expect: ['needs a number', 'too common'] },
            { name: 'exactly 8 characters is long enough', run: "passwordProblems('abcdefg1')", expect: [] },
            { name: 'a strong password passes', run: "passwordProblems('correct-horse-7')", expect: [] },
          ],
          hints: [
            'Cycle 1: start with `const problems = [];` and `if (pw.length < 8) { problems.push(\'too short\'); }` — then `return problems;`',
            'Cycle 2: `/[0-9]/.test(pw)` is true when pw has a digit — `[0-9]` is a pattern meaning “any digit”. So `if (!/[0-9]/.test(pw)) { problems.push(\'needs a number\'); }`',
            'Cycle 3: `if (pw.toLowerCase().includes(\'password\')) { problems.push(\'too common\'); }` Cycle 4 needs no new code — it should pass at once.',
          ],
          solution: `${KIT}

function passwordProblems(pw) {
  const problems = [];
  if (pw.length < 8) {
    problems.push('too short');
  }
  if (!/[0-9]/.test(pw)) {
    problems.push('needs a number');
  }
  if (pw.toLowerCase().includes('password')) {
    problems.push('too common');
  }
  return problems;
}

test('a short password is too short', () => {
  expect(passwordProblems('ab1')).toEqual(['too short']);
});

test('a password with no digit needs a number', () => {
  expect(passwordProblems('abcdefgh')).toEqual(['needs a number']);
});

test('a common password is too common', () => {
  expect(passwordProblems('myPassword1')).toEqual(['too common']);
});

test('a good password has no problems', () => {
  expect(passwordProblems('sunny-loft-42')).toEqual([]);
});
`,
          after: 'Four rules, each one pulled into the code by a test. And every rule now has a guard that runs in a blink.',
        },
      },
      { say: 'Notice the last test passed the moment you wrote it. That’s fine when it confirms what earlier steps built. It’s only a warning if you expected red.' },
      { say: 'An honest note: TDD isn’t for everything. When you don’t yet know what you’re building, play first. Once you know, TDD the real thing.' },
      { say: 'Where it shines: rules and calculations. Prices, fees, dates, sign-up checks — exactly the code that costs money when it’s wrong.' },
      {
        check: {
          ask: 'All your tests are green. What is the refactor step for?',
          replies: [
            'Adding the next feature',
            'Cleaning up the code while every test stays green',
            'Deleting the tests you don’t need',
            'Making the tests fail again',
          ],
          right: 1,
          why: 'Green means the behavior is right, so now you can safely improve the shape — better names, no repeats — running the tests after each change. New behavior waits for the next red test.',
        },
      },
      {
        note: {
          prompt: 'Write red, green, refactor as three short steps you could tape to your monitor.',
          example: 'RED: one small test, watch it fail. GREEN: the simplest code that passes. REFACTOR: tidy up, tests still green. Then the next small test.',
        },
      },
      {
        explain: {
          ask: 'A teammate says writing tests first is backwards. Explain TDD to them, and what it gives you.',
          look: ['red', 'green', 'refactor', 'fail first', 'decide'],
          model: 'In TDD you write one small failing test, then the simplest code that passes it, then clean up while the tests stay green. Writing the test first makes you decide what the code should do before how, proves the test can fail, and leaves every feature with a test guarding it.',
        },
      },
      { say: 'Next time: bugs. When a customer finds one, how a failing test turns a scary bug into a small, fixed, never-again one.' },
    ],
    recap: [
      'TDD: red (a failing test), green (the simplest code that passes), refactor (tidy, tests still green).',
      'Watching a test fail first proves it can catch something.',
      'Build only what a test asks for; the next test pulls in the next rule.',
      'Stuck? The next test is too big — make it smaller.',
    ],
    words: [
      { term: 'TDD', means: 'Test-driven development: write a failing test first, then the code that makes it pass.' },
      { term: 'red, green, refactor', means: 'The TDD loop: a failing test, the simplest code that passes, then cleaning up.' },
      { term: 'includes', means: 'A text method that is true when the text contains another piece of text.' },
      { term: 'regular expression', means: 'A pattern for matching text, like /[0-9]/ for “any digit”.' },
    ],
    homework: {
      deed: 'Build one small function test-first, red then green, on my own computer',
      how: '1. Pick a tiny rule from real life: a late fee, a tip, a tiered price, a check on an email address.\n2. Write its rules as a list, one line each.\n3. For each line: write ONE test, run it and see it fail, then write just enough code to pass. Use Vitest — or Node’s built-in runner: name the file prices.test.mjs, use assert.equal in place of expect (the link shows how), and run node --test.\n4. After every green, tidy one thing. Stop when every rule has a test.\n5. Note in your notebook how many red-green loops it took.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────────────────────── 4
  {
    id: 'se202-4',
    title: 'Debugging with a Failing Test',
    minutes: 15,
    goals: [
      'Turn a bug report into a failing test that reproduces it',
      'Fix the code until that test passes, without breaking the others',
      'Keep the test, so the same bug can never quietly come back',
    ],
    steps: [
      {
        say: 'Bugs happen to everyone, every week. Today: the professional way to fix one so it stays fixed.',
        board: {
          title: 'Debugging with a Failing Test',
          lines: [
            '1. Reproduce: write a test that fails because of the bug',
            '2. Fix: change the code until that test passes',
            '3. Run everything: all green',
            '4. Keep the test: it guards against that bug forever',
            'A regression: a bug that comes back',
          ],
        },
      },
      { say: 'A bug report arrives. A guest writes: “I booked Friday to Sunday and got charged for three nights.” Where do you start?' },
      { say: 'Not in the code. Reproduce it first: make the bug happen on purpose, with the guest’s exact input. If you can’t, you can’t prove you fixed it.' },
      { say: 'And the best way to reproduce a bug is a test. Write it the way the code SHOULD behave, with the guest’s input. Run it. It fails. Good.' },
      {
        say: 'Here’s that test. Red, on purpose — this red line IS the bug.',
        board: {
          title: 'Reproduce it in a test',
          code: `// the report: in on the 12th, out on the 14th
test('Friday to Sunday is two nights', () => {
  expect(nights(12, 14)).toBe(2);
});

// FAIL Friday to Sunday is two nights:
//   expected 2, got 3`,
        },
      },
      { say: 'Now you can run the bug a hundred times while you look, in a second each. No clicking through the booking app to get to it.' },
      {
        say: 'Now look at the code.',
        board: {
          title: 'Find the cause',
          code: `function nights(checkIn, checkOut) {
  return checkOut - checkIn + 1;
}

// 12, 13, 14 is three DAYS —
// but only two NIGHTS: the 12th and 13th`,
        },
      },
      { say: 'Someone counted days instead of nights. The fix is to drop the + 1. Run the tests: the new one turns green — and so do all the old ones.' },
      { say: 'That last part matters. A fix that breaks something else isn’t a fix. Running every test tells you in seconds.' },
      { say: 'Then: keep the test. Never delete it. Months from now, someone “tidies” nights and adds the + 1 back. The test fails before any guest pays for it.' },
      { say: 'A bug that comes back is called a regression. A test that guards against one is a regression test. Big test suites are full of them, each a story.' },
      {
        check: {
          ask: 'You fixed a bug. Why keep the test you wrote for it?',
          replies: [
            'It makes the project look bigger',
            'So the same bug can’t come back without a test failing',
            'Tests can’t be deleted',
            'To slow the build down',
          ],
          right: 1,
          why: 'Bugs come back — a later change, a merge, someone “simplifying”. A kept test turns that silent comeback into a loud red line before customers see it.',
        },
      },
      {
        check: {
          ask: 'A user reports a bug, but you can’t make it happen. What do you do first?',
          replies: [
            'Change code until it probably works',
            'Ask for the exact steps and input, and reproduce it before changing anything',
            'Close the report',
            'Rewrite the whole feature',
          ],
          right: 1,
          why: 'Without reproducing it you’re guessing, and you can’t tell if a change fixed anything. Get the exact input — the dates, the cart, the browser — and pin it in a test first.',
        },
      },
      {
        code: {
          title: 'Search Ignores Capitals',
          kind: 'js',
          prompt: 'Bug report: “I searched for loft and got nothing — but there are two lofts!”\n\n1. Reproduce it: add a test named exactly `search ignores capitals`, expecting `search(listings, \'loft\')` to equal `[\'Sunny Loft\', \'Loft by the Park\']`. Run it — it should FAIL.\n2. Fix `search` (not the test) until both tests pass.',
          starter: `${KIT}

const listings = [
  { id: 1, title: 'Sunny Loft' },
  { id: 2, title: 'Garden Studio' },
  { id: 3, title: 'Loft by the Park' },
];

function search(listings, query) {
  const found = [];
  for (const listing of listings) {
    if (listing.title.includes(query)) {
      found.push(listing.title);
    }
  }
  return found;
}

test('finds a listing by a word in its title', () => {
  expect(search(listings, 'Studio')).toEqual(['Garden Studio']);
});

// reproduce the bug report here
`,
          tests: [
            { name: 'both tests pass', logs: ['PASS finds a listing by a word in its title', 'PASS search ignores capitals'] },
            { name: 'capitals in the search don’t matter', run: "search(listings, 'LOFT')", expect: ['Sunny Loft', 'Loft by the Park'] },
            { name: 'small letters find Garden Studio', run: "search(listings, 'garden')", expect: ['Garden Studio'] },
            { name: 'no match is still an empty list', run: "search(listings, 'pool')", expect: [] },
          ],
          hints: [
            'The test: `test(\'search ignores capitals\', () => { expect(search(listings, \'loft\')).toEqual([\'Sunny Loft\', \'Loft by the Park\']); });` Run it: red.',
            'Why? `includes` is exact, capitals and all: “Sunny Loft” doesn’t contain “loft”.',
            'Compare both in small letters: `listing.title.toLowerCase().includes(query.toLowerCase())`',
          ],
          solution: `${KIT}

const listings = [
  { id: 1, title: 'Sunny Loft' },
  { id: 2, title: 'Garden Studio' },
  { id: 3, title: 'Loft by the Park' },
];

function search(listings, query) {
  const found = [];
  const wanted = query.toLowerCase();
  for (const listing of listings) {
    if (listing.title.toLowerCase().includes(wanted)) {
      found.push(listing.title);
    }
  }
  return found;
}

test('finds a listing by a word in its title', () => {
  expect(search(listings, 'Studio')).toEqual(['Garden Studio']);
});

test('search ignores capitals', () => {
  expect(search(listings, 'loft')).toEqual(['Sunny Loft', 'Loft by the Park']);
});
`,
          after: 'Reproduced, fixed, kept. That test now guards search for as long as the app exists.',
        },
      },
      { pause: PAUSE },
      { say: 'Now a sneakier one, and a famous kind of bug. The report: “Every time a customer refreshes checkout, the price drops another 10%!”' },
      { say: 'A hint before you start. A function can change the very objects it’s handed. That’s called mutating them — and the caller’s data changes too.' },
      {
        code: {
          title: 'The Price That Keeps Dropping',
          kind: 'js',
          prompt: 'Everything is 10% off this week. The checkout page calls `checkoutTotal(cart)` every time it refreshes — and the total keeps falling.\n\n1. REPRODUCE: add a test named exactly `the same total on a second look`: one cart, call `checkoutTotal` on it twice, and expect the second total `toBe` the first. Run — red.\n2. Add a test named exactly `the cart is not changed`: after `checkoutTotal(cart)`, the first item’s price is still its old price.\n3. FIX `checkoutTotal` — not the tests — until all three pass.',
          starter: `${KIT}

const SALE = 0.9; // everything 10% off this week

function checkoutTotal(cart) {
  let total = 0;
  for (const item of cart) {
    item.price = item.price * SALE;
    total += item.price;
  }
  return total;
}

test('a $20 and a $30 item total $45 on sale', () => {
  const cart = [{ name: 'Mug', price: 20 }, { name: 'Lamp', price: 30 }];
  expect(checkoutTotal(cart)).toBe(45);
});

// 1. reproduce: 'the same total on a second look'
// 2. 'the cart is not changed'
`,
          tests: [
            { name: 'all three tests pass', logs: ['PASS a $20 and a $30 item total $45 on sale', 'PASS the same total on a second look', 'PASS the cart is not changed'] },
            { name: 'the total is the same every time, and the cart untouched', run: "(() => { const c = [{ name: 'A', price: 10 }, { name: 'B', price: 40 }]; const first = checkoutTotal(c); const second = checkoutTotal(c); return [first, second, c[0].price, c[1].price]; })()", expect: [45, 45, 10, 40] },
            { name: 'an empty cart totals 0', run: 'checkoutTotal([])', expect: 0 },
          ],
          hints: [
            'Reproduce: `test(\'the same total on a second look\', () => { const cart = [{ name: \'Mug\', price: 20 }]; const first = checkoutTotal(cart); const second = checkoutTotal(cart); expect(second).toBe(first); });`',
            'The cause is `item.price = item.price * SALE;` — it overwrites the price stored in the cart, so the next call discounts it again.',
            'Work out the sale price without storing it: `total += item.price * SALE;` and delete the line that changes `item.price`.',
          ],
          solution: `${KIT}

const SALE = 0.9; // everything 10% off this week

function checkoutTotal(cart) {
  let total = 0;
  for (const item of cart) {
    total += item.price * SALE;
  }
  return total;
}

test('a $20 and a $30 item total $45 on sale', () => {
  const cart = [{ name: 'Mug', price: 20 }, { name: 'Lamp', price: 30 }];
  expect(checkoutTotal(cart)).toBe(45);
});

test('the same total on a second look', () => {
  const cart = [{ name: 'Mug', price: 20 }, { name: 'Lamp', price: 30 }];
  const first = checkoutTotal(cart);
  const second = checkoutTotal(cart);
  expect(second).toBe(first);
});

test('the cart is not changed', () => {
  const cart = [{ name: 'Mug', price: 20 }];
  checkoutTotal(cart);
  expect(cart[0].price).toBe(20);
});
`,
          after: 'Notice the first test passed the whole time — the bug only showed on the SECOND call. That’s why the report’s exact steps matter.',
        },
      },
      { say: 'One rule for fixing: change the code, not the test. The test says what SHOULD happen. Bend it to match the bug, and you’ve made the bug official.' },
      {
        say: 'Here’s the whole recipe. It works on every bug you’ll ever meet.',
        board: {
          title: 'The bug-fix recipe',
          lines: [
            'Get the exact input that breaks it',
            'Write a test with that input — watch it fail',
            'Fix the code: the smallest change that works',
            'Run every test: all green',
            'Commit the fix AND its test together',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the bug-fix recipe in your notes: five steps, in your own words.',
          example: 'Get the exact input. Test it, see red. Smallest fix. All tests green. Commit fix + test together — the test stays forever.',
        },
      },
      {
        explain: {
          ask: 'Explain what a regression test is, and why a team keeps one for every bug it fixes.',
          look: ['comes back', 'same bug', 'fail', 'keep', 'reproduce'],
          model: 'A regression test is the test written to reproduce a bug, kept after the bug is fixed. If a later change brings the bug back, that test fails at once, so the team finds out before customers do. Keeping one per bug means old bugs stay fixed.',
        },
      },
      { say: 'Next time, the last lesson: other people’s eyes on your code. The code review — how to give one, and how to take one.' },
    ],
    recap: [
      'Reproduce a bug before you fix it — and the best way to reproduce it is a failing test.',
      'Fix the code, not the test; then run every test.',
      'Keep the test: a regression test stops the bug from quietly coming back.',
      'Commit the fix and its test together.',
    ],
    words: [
      { term: 'reproduce', means: 'Make a bug happen on purpose, with the exact input that caused it.' },
      { term: 'regression', means: 'A bug that comes back after it was fixed, or a feature that stops working.' },
      { term: 'regression test', means: 'A test kept after a bug fix, so that bug can’t return unnoticed.' },
      { term: 'mutate', means: 'To change an object or array in place — which also changes it for whoever else holds it.' },
      { term: 'toLowerCase', means: 'A text method that gives the same text in small letters.' },
    ],
    homework: {
      deed: 'Turn one real bug into a failing test, fix it, and keep the test',
      how: '1. Find a bug: one in your own code, or plant one on purpose (change >= to > in last lesson’s function).\n2. Write a test with the exact input that breaks it. Run it and watch it fail.\n3. Fix the code with the smallest change that works.\n4. Run every test. All green?\n5. If you use git, commit the fix and the test together: git commit -m "Fix: two nights, not three (with test)"',
    },
  },

  // ───────────────────────────────────────────── 5
  {
    id: 'se202-5',
    title: 'Code Review',
    minutes: 15,
    goals: [
      'Know what to look for in a review: correctness, tests, clarity, fit',
      'Write review comments that are kind, specific and useful',
      'Let linters and formatters handle style, so people can focus on what matters',
    ],
    steps: [
      {
        say: 'Last lesson. On a real team, almost no code goes in until someone else has read it. That’s a code review.',
        board: {
          title: 'Code Review',
          lines: [
            'A second pair of eyes before code is merged',
            'Look for: does it work? is it tested? is it clear?',
            'Comment kindly, and specifically',
            'Let Prettier and ESLint catch the nitpicks',
          ],
        },
      },
      { say: 'On GitHub it happens in a pull request. You propose a change, a teammate reads the diff — the lines added and removed — and comments line by line.' },
      { say: 'Reviews catch bugs, yes. But mostly they spread knowledge. Now two people understand this code, and the team keeps one shared way of working.' },
      {
        say: 'What to look for, most important first.',
        board: {
          title: 'What to look for, in order',
          lines: [
            '1. Does it work? Edge cases? Could it lose money or data?',
            '2. Is it tested? Would a test catch it if it broke?',
            '3. Is it clear? Names, small functions, no magic numbers',
            '4. Does it fit? The right place, no needless copies',
            'Last and least: style — let the tools do that',
          ],
        },
      },
      { say: 'Start with what hurts users: a wrong total, a missing check, an empty cart that crashes. Then tests. Then clarity.' },
      { say: 'Notice what’s last: commas, quotes, spaces. Humans arguing about those wastes a review. Machines can do it, and never get tired.' },
      {
        say: 'Two tools nearly every JavaScript team runs.',
        board: {
          title: 'Formatters and linters',
          code: `npx prettier --write .
  // rewrites every file in one style

npx eslint .
  // flags likely mistakes:
  // 'total' is assigned but never used
  // 'cart' is not defined`,
        },
      },
      { say: 'Prettier is a formatter. It rewrites your code into one consistent style, automatically. Nobody ever argues about spacing again.' },
      { say: 'ESLint is a linter. It reads your code and flags likely mistakes: a variable never used, a name that doesn’t exist, == where you meant ===.' },
      { say: 'Teams run both automatically on every pull request. By the time a human reviews, the nitpicks are already gone.' },
      {
        check: {
          ask: 'A reviewer leaves twenty comments about spaces and semicolons. What would help most?',
          replies: ['Fewer reviews', 'A formatter like Prettier, run automatically', 'Longer comments', 'Never using semicolons'],
          right: 1,
          why: 'Style is a machine’s job. With Prettier run on every change, the style is always the same, and the reviewer’s attention goes to correctness, tests and clarity.',
        },
      },
      { say: 'Now the human part: how you say it. A comment is read by a person who worked hard on that code. Tone decides whether it helps.' },
      {
        say: 'Five rules for a useful comment.',
        board: {
          title: 'A useful comment',
          lines: [
            'About the code, not the person: “this line”, not “you”',
            'Specific: which line, what input, what happens',
            'Say why it matters',
            'Suggest a fix, or ask a real question',
            'Say what’s good, too',
          ],
        },
      },
      {
        say: 'Compare these.',
        board: {
          title: 'Unhelpful vs helpful',
          lines: [
            '✗ “This is wrong.”',
            '✗ “Why would you do it like this?”',
            '✓ “discount(100) gives 0 here, but the rule is 10% from',
            '   $100. Should line 4 be >= instead of >?”',
            '✓ “Nice — the table makes the fees easy to update.”',
          ],
        },
      },
      { say: 'The bad ones are vague and land as personal. The good one names the line, the input, what happens and why — and offers the fix as a question.' },
      { say: 'Questions are powerful. “What happens if the cart is empty?” teaches more, and stings less, than “you forgot the empty cart.”' },
      { say: 'Many teams mark small things “nit:” — a tiny point, take it or leave it. It tells the author what must change and what’s only taste.' },
      {
        check: {
          ask: 'Which review comment is most useful?',
          replies: [
            '“This is confusing.”',
            '“Could we rename x to nightsBooked? It took me a minute to see what x held.”',
            '“I would never write it this way.”',
            '“Looks good to me.” on a 2,000-line change',
          ],
          right: 1,
          why: 'It names the exact thing, suggests a fix, and says why — honestly, about the code. “Confusing” gives nothing to act on, and a quick approval of a huge change usually means nobody really read it.',
        },
      },
      { say: 'When you’re the author: thank the reviewer, answer every comment, and remember it’s about the code. You are not your code.' },
      { say: 'And keep pull requests small. Fifty lines get a careful review. Two thousand lines get “looks fine” — because nobody can hold it all in their head.' },
      { pause: PAUSE },
      {
        say: 'Your turn to review. A teammate opened this pull request. The shop’s rule: free shipping on orders of $50 or more.',
        board: {
          title: 'Pull request: checkout total',
          code: `1 const x = 0.08;
2 function checkout(cart) {
3   let total = 0;
4   for (const item of cart) {
5     total += item.price;
6   }
7   if (total > 50) return total + total * x;
8   return total + 5.99 + total * x;
9 }`,
        },
      },
      {
        code: {
          title: 'Review This Pull Request',
          kind: 'write',
          prompt: 'A teammate’s pull request (the rule: free shipping on orders of $50 or more):\n`1  const x = 0.08;`\n`2  function checkout(cart) {`\n`3    let total = 0;`\n`4    for (const item of cart) {`\n`5      total += item.price;`\n`6    }`\n`7    if (total > 50) return total + total * x;`\n`8    return total + 5.99 + total * x;`\n`9  }`\n\nSomeone already left the review below. Rewrite it into a review that helps: name the line of the real bug, say what happens and why it matters, ask for tests, ask at least one real question, and say one thing that’s good. About the code — not the person.',
          starter: 'This is wrong. You forgot the tests. Fix line 7.',
          tests: [
            { name: 'between 40 and 180 words', words: [40, 180] },
            { name: 'points to a line by its number', uses: '\\bline\\s*\\d', flags: 'i' },
            { name: 'catches the $50 boundary', uses: '>=|or more|exactly \\$?50|boundary', flags: 'i' },
            { name: 'asks for tests', uses: '\\btests?\\b', flags: 'i' },
            { name: 'asks at least one real question', uses: '\\?' },
            { name: 'says something good, too', uses: '\\b(?:nice|good|great|clear|clean|love|thanks|thank you|well done|readable|neat|I like|easy to (?:read|follow))\\b', flags: 'i' },
            { name: 'about the code, not the person', lacks: '\\b(?:this is wrong|you forgot|you always|you never|obviously|lazy|stupid|bad code)\\b', flags: 'i' },
          ],
          hints: [
            'Find the bug first: on line 7, an order of exactly $50 is NOT over 50, so it still pays shipping. The rule says “$50 or more”.',
            'Write it as a question with the line: “Line 7: an order of exactly $50 still pays shipping here — should this be >= ?” Then one on names: “Line 1: could x be TAX_RATE?”',
            'End with something good and the tests: “Nice and short overall — the loop is easy to follow. Could you add tests for $49.99, exactly $50 and $50.01?”',
          ],
          solution: 'Line 7: the rule is free shipping on orders of $50 or more, but `total > 50` still charges shipping on exactly $50. Should it be `>=`? A customer at exactly $50 would be overcharged.\n\nLine 1: could we rename `x` to `TAX_RATE`? And `5.99` on line 8 could be a named constant, `SHIPPING`. Then line 8 reads on its own.\n\nNice and short overall, and the loop is easy to follow. Could you add tests for $49.99, exactly $50 and $50.01, and one for an empty cart?',
          review: 'A strong review names line 7 and explains the boundary bug: an order of exactly $50 still pays shipping, though the rule says “$50 or more”, so the check should be >=. It asks for boundary tests (49.99, 50, 50.01, an empty cart), raises clarity points as questions (rename x to TAX_RATE, name 5.99), says something genuinely good, and talks about the code, never the person.',
          after: 'Read it as the author would. It tells them exactly what to change, why, and that the rest is good. That’s a review people thank you for.',
        },
      },
      { say: 'Now switch seats. You’re the author, and the review came back. Answering it well is a skill too.' },
      {
        code: {
          title: 'Answer the Review',
          kind: 'js',
          prompt: 'The review of your pull request said:\n• Line 1: please rename `x` to `TAX_RATE`.\n• Line 7: free shipping is for $50 OR MORE — should this be `>=`?\n• Line 8: could `5.99` be a named constant, `SHIPPING`?\n• An empty cart charges $5.99 for nothing. It should total 0.\n• Please add tests.\n\nMake every change. Then add four tests with exactly these names: `an empty cart is 0`, `under $50 pays shipping` (a $25 item → 32.99), `exactly $50 ships free` (→ 54) and `over $50 ships free` (a $100 item → 108).',
          starter: `${KIT}

const x = 0.08;

function checkout(cart) {
  let total = 0;
  for (const item of cart) {
    total += item.price;
  }
  if (total > 50) return total + total * x;
  return total + 5.99 + total * x;
}

// the tests the reviewer asked for
`,
          tests: [
            { name: 'all four tests pass', logs: ['PASS an empty cart is 0', 'PASS under $50 pays shipping', 'PASS exactly $50 ships free', 'PASS over $50 ships free'] },
            { name: 'exactly $50 ships free', run: 'checkout([{ price: 50 }])', expect: 54 },
            { name: 'an empty cart is 0', run: 'checkout([])', expect: 0 },
            { name: 'under $50 still pays shipping', run: 'Math.round(checkout([{ price: 20 }, { price: 5 }]) * 100) / 100', expect: 32.99 },
            { name: 'TAX_RATE and SHIPPING are named', run: '[TAX_RATE, SHIPPING]', expect: [0.08, 5.99] },
            { name: 'x is gone', uses: '^(?![\\s\\S]*\\b(?:const|let|var)\\s+x\\b)' },
          ],
          hints: [
            'Names first: `const TAX_RATE = 0.08;` and `const SHIPPING = 5.99;` — then use them in place of `x` and `5.99`.',
            'The two fixes: `if (cart.length === 0) { return 0; }` at the very start, and `>=` on the shipping line.',
            'A test: `test(\'exactly $50 ships free\', () => { expect(checkout([{ price: 50 }])).toBe(54); });` — and the same shape for `[]` (0), `[{ price: 25 }]` (32.99) and `[{ price: 100 }]` (108).',
          ],
          solution: `${KIT}

const TAX_RATE = 0.08;
const SHIPPING = 5.99;
const FREE_SHIPPING_MIN = 50;

function checkout(cart) {
  if (cart.length === 0) {
    return 0;
  }
  let total = 0;
  for (const item of cart) {
    total += item.price;
  }
  if (total >= FREE_SHIPPING_MIN) {
    return total + total * TAX_RATE;
  }
  return total + SHIPPING + total * TAX_RATE;
}

test('an empty cart is 0', () => {
  expect(checkout([])).toBe(0);
});

test('under $50 pays shipping', () => {
  expect(checkout([{ price: 25 }])).toBe(32.99);
});

test('exactly $50 ships free', () => {
  expect(checkout([{ price: 50 }])).toBe(54);
});

test('over $50 ships free', () => {
  expect(checkout([{ price: 100 }])).toBe(108);
});
`,
          after: 'Every comment answered, and the tests prove it. On GitHub you’d reply “Done — thanks!” under each comment and ask for another look.',
        },
      },
      {
        note: {
          prompt: 'Write your own review checklist: four things you’ll look for, in order — and one rule for how you’ll word your comments.',
          example: '1. Does it work, edge cases too? 2. Is it tested? 3. Clear names, small functions? 4. In the right place? Rule: name the line, say why, ask as a question.',
        },
      },
      {
        explain: {
          ask: 'Explain how to write a code review comment that helps instead of hurts.',
          look: ['specific', 'line', 'why', 'question', 'code, not the person'],
          model: 'Make it about the code, not the person. Be specific: name the line, the input and what happens, and say why it matters. Offer a fix or ask a real question, and say what’s good too. Leave spacing and style to tools like Prettier and ESLint.',
        },
      },
      { say: 'Look back at where you started: testing by looking at the screen. You leave with unit tests, edge cases, TDD, regression tests and reviews.' },
      { say: 'Those are the habits of a professional team. In SE 301 you’ll use them on real pull requests, with teammates.' },
      { say: 'Ship things you can trust. Thank you for testing with me.' },
    ],
    recap: [
      'A code review is a second pair of eyes before a change is merged — usually on a GitHub pull request.',
      'Look for correctness and edge cases first, then tests, then clarity and fit; style last.',
      'Prettier formats and ESLint flags likely mistakes, so reviewers don’t have to.',
      'Good comments are about the code, specific, explain why, suggest or ask, and say what’s good.',
      'Keep pull requests small, and answer every comment.',
    ],
    words: [
      { term: 'code review', means: 'A teammate reading your change before it is merged, to catch problems and share knowledge.' },
      { term: 'pull request', means: 'A proposed change on GitHub, shown as a diff, where teammates review and comment.' },
      { term: 'diff', means: 'The lines a change adds and removes, shown side by side or one under another.' },
      { term: 'linter', means: 'A tool, like ESLint, that reads code and flags likely mistakes.' },
      { term: 'formatter', means: 'A tool, like Prettier, that rewrites code into one consistent style.' },
      { term: 'nit', means: 'A review comment on a tiny point — take it or leave it.' },
    ],
    homework: {
      deed: 'Set up Prettier and ESLint on one project and fix what they find',
      how: '1. Open a project folder in VS Code — any homework folder (run npm init -y first if it has no package.json).\n2. Run: npm install -D prettier then npx prettier --write . and look at what changed.\n3. Run: npm init @eslint/config@latest (accept the suggested answers), then npx eslint .\n4. Fix each problem ESLint reports, or write down why it’s fine.\n5. Bonus: review one function a friend or classmate wrote, using today’s five rules — or ask them to review one of yours.',
      link: 'https://google.github.io/eng-practices/review/',
    },
  },
];
