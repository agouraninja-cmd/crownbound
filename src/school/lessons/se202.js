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

// the kit from lesson 6 on: toBeCloseTo too (to two decimal places, as Jest's is)
const KIT_CLOSE = KIT.replace(`  };
}`, `    toBeCloseTo(expected) {
      if (Math.abs(actual - expected) >= 0.005) {
        throw new Error('expected about ' + expected + ', got ' + actual);
      }
    },
  };
}`);

// the kit from lesson 7 on: toThrow too — it wants a function, as Jest's does
const KIT_FULL = KIT_CLOSE.replace(`  };
}`, `    toThrow(text) {
      if (typeof actual !== 'function') {
        throw new Error('toThrow needs a function: wrap the call in () =>');
      }
      let message = null;
      try {
        actual();
      } catch (err) {
        message = String(err.message);
      }
      if (message === null) {
        throw new Error('expected an error, but none was thrown');
      }
      if (text !== undefined && !message.includes(text)) {
        throw new Error('expected an error with "' + text + '", got "' + message + '"');
      }
    },
  };
}`);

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
        say: 'Last lesson of unit one. On a real team, almost no code goes in until someone else has read it. That’s a code review.',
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
      { say: 'Next comes the practice unit: the same tools, on harder code. Ship things you can trust.' },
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

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────── 6
  {
    id: 'se202-6',
    title: 'Money, Rounding and Close Enough',
    minutes: 12,
    goals: [
      'Explain why 0.1 + 0.2 is not exactly 0.3, and test decimals with toBeCloseTo',
      'Keep money in whole cents so nothing is lost to rounding',
      'Test a rule (the shares add back up), not just one answer',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the tools. Now you use them on harder code — the kind real jobs hand you.',
        board: {
          title: 'Money, Rounding and Close Enough',
          lines: [
            'SE 202 · Practice',
            'Why 0.1 + 0.2 is not 0.3',
            'toBeCloseTo for decimals',
            'Whole cents for money',
          ],
        },
      },
      { say: 'Today: numbers with decimals. They break more real apps than you’d think, and they break tests too.' },
      {
        say: 'Start with a surprise. Type 0.1 + 0.2 into your slate’s console and look closely.',
        board: {
          title: 'A test that fails on correct code',
          code: `0.1 + 0.2
// 0.30000000000000004

test('adds two decimals', () => {
  expect(0.1 + 0.2).toBe(0.3);
});
// FAIL expected 0.3,
//      got 0.30000000000000004`,
        },
      },
      { say: 'Computers store numbers in binary. 0.1 has no exact binary form, just as 1/3 has no exact decimal form. A tiny error sneaks in.' },
      { say: 'It isn’t a JavaScript bug. Python, Java and C# do the same. Nearly every chip follows one standard for this, called IEEE 754.' },
      {
        check: {
          ask: 'Why does expect(0.1 + 0.2).toBe(0.3) fail?',
          replies: ['JavaScript can’t add', '0.1 can’t be stored exactly in binary, so the sum is a hair off', 'toBe only works on strings', 'The test kit is broken'],
          right: 1,
          why: '0.1 and 0.2 are each stored a tiny bit off, and the errors add up. The code is fine. The test asked for exact equality where exact can’t happen.',
        },
      },
      {
        say: 'Fix one, for tests: ask for close enough. Jest and Vitest have toBeCloseTo. It passes when the numbers agree to two decimal places.',
        board: {
          title: 'toBeCloseTo',
          code: `expect(0.1 + 0.2).toBeCloseTo(0.3); // PASS

// inside our kit, as in Jest:
toBeCloseTo(expected) {
  if (Math.abs(actual - expected) >= 0.005) {
    throw new Error('expected about ...');
  }
}`,
        },
      },
      { say: 'Fix two, for money: don’t keep dollars in decimals at all. Keep whole cents. 1999 cents is exact. $19.99 is not.' },
      {
        say: 'Payment companies such as Stripe work this way: their API takes amounts in the smallest unit, cents. You show dollars only on screen.',
        board: {
          title: 'Money in whole cents',
          lines: [
            'Store and add whole cents: 1999 + 1 = 2000',
            'Round once, at the end, with Math.round',
            'Show dollars only on screen: (cents / 100).toFixed(2)',
            'Test a split: the shares must add back up',
          ],
        },
      },
      { say: 'Now a bug that bites real apps: splitting a bill. $100 among three people is $33.33 each — and a cent goes missing.' },
      {
        solve: {
          title: 'The missing cent',
          prompt: 'A $100.00 bill is 10000 cents. It is split among 3 people, and each share is `Math.floor(10000 / 3)` cents.\n\nHow many cents are left over that nobody pays?',
          answer: 1,
          unit: 'cents',
          hints: [
            'First work out one share: 10000 ÷ 3 = 3333.33…, and Math.floor drops the decimals.',
            'Three shares of 3333 cents add up to 9999 cents. Compare that with 10000.',
          ],
          solution: 'One share = Math.floor(10000 / 3) = 3333 cents. Three shares = 3 × 3333 = 9999 cents. Left over: 10000 − 9999 = 1 cent.',
          after: 'One cent. Across a million bills that’s $10,000, and an accountant will find it.',
        },
      },
      { say: 'The fix: hand the leftover cents out, one each, to the first people. Shares then differ by at most one cent and add up exactly.' },
      {
        check: {
          ask: 'Which test best catches the missing cent?',
          replies: [
            'Splitting 10000 among 3 gives three numbers',
            'The shares of 10000 among 3 add up to exactly 10000',
            'The first share is a number',
            'It doesn’t crash',
          ],
          right: 1,
          why: 'It checks a rule that must always hold: the shares add back up to the bill. The others pass even with a cent missing.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Write the split in cents, and the tests that prove no cent is lost.' },
      {
        code: {
          title: 'Split the Bill to the Cent',
          kind: 'js',
          prompt: 'Write `splitCents(totalCents, people)`. It returns an array of `people` whole-cent shares. Shares differ by at most one cent, the bigger ones first, and they add up to exactly `totalCents`. So `splitCents(10000, 3)` is `[3334, 3333, 3333]`.\n\nThen write three tests with exactly these names: `shares add up to the total`, `splits 10000 three ways` and `an even split is even` (600 among 3 is `[200, 200, 200]`).',
          starter: `${KIT_CLOSE}

function splitCents(totalCents, people) {
  const share = totalCents / people;
  const shares = [];
  for (let i = 0; i < people; i++) {
    shares.push(share);
  }
  return shares;
}

// your three tests
`,
          tests: [
            { name: 'all three tests pass', logs: ['PASS shares add up to the total', 'PASS splits 10000 three ways', 'PASS an even split is even'] },
            { name: '10000 among 3', run: 'splitCents(10000, 3)', expect: [3334, 3333, 3333] },
            { name: '10001 among 4', run: 'splitCents(10001, 4)', expect: [2501, 2500, 2500, 2500] },
            { name: '5 cents among 3', run: 'splitCents(5, 3)', expect: [2, 2, 1] },
            { name: 'nothing is lost: 9999 among 7', run: 'splitCents(9999, 7).reduce((a, b) => a + b, 0)', expect: 9999 },
          ],
          hints: [
            'One share is `Math.floor(totalCents / people)`. The leftover is `totalCents - base * people` — always fewer cents than people.',
            'In the loop, push `base + 1` while there are leftover cents (and take one away each time), then plain `base`.',
            'A test: `test(\'shares add up to the total\', () => { const s = splitCents(10000, 3); expect(s[0] + s[1] + s[2]).toBe(10000); });` — and `toEqual` for the two arrays.',
          ],
          solution: `${KIT_CLOSE}

function splitCents(totalCents, people) {
  const base = Math.floor(totalCents / people);
  let left = totalCents - base * people;
  const shares = [];
  for (let i = 0; i < people; i++) {
    if (left > 0) {
      shares.push(base + 1);
      left--;
    } else {
      shares.push(base);
    }
  }
  return shares;
}

test('shares add up to the total', () => {
  const shares = splitCents(10000, 3);
  expect(shares.reduce((a, b) => a + b, 0)).toBe(10000);
});

test('splits 10000 three ways', () => {
  expect(splitCents(10000, 3)).toEqual([3334, 3333, 3333]);
});

test('an even split is even', () => {
  expect(splitCents(600, 3)).toEqual([200, 200, 200]);
});
`,
          after: 'Every cent accounted for, and a test that says so. Banks and bill-splitting apps do exactly this.',
        },
      },
      { say: 'The mistakes people really make: toBe on decimals, rounding on every line instead of once, and testing only the even split, where nothing goes wrong.' },
      { say: 'Look at your first test again. It checks a rule — the shares add back up — not one answer. A rule like that catches bugs you never pictured.' },
      {
        note: {
          prompt: 'In your own words: when do you use toBeCloseTo, and when do you keep money in whole cents instead?',
          example: 'toBeCloseTo when a decimal answer is fine if it’s near enough, like an average. Money: always whole cents, round once at the end, and test that the parts add back up.',
        },
      },
      { say: 'Next time: testing the code that says no — errors and bad input.' },
    ],
    recap: [
      'Decimals are stored a hair off in binary, so 0.1 + 0.2 is not exactly 0.3.',
      'Test decimal answers with toBeCloseTo, not toBe.',
      'Keep money in whole cents, round once at the end, and show dollars only on screen.',
      'Test a rule that must always hold, like “the shares add back up”.',
    ],
    words: [
      { term: 'floating point', means: 'The way computers store decimal numbers, in binary — fast, but often a tiny bit off.' },
      { term: 'rounding error', means: 'The small difference between the true number and the one the computer stored.' },
      { term: 'toBeCloseTo', means: 'A Jest and Vitest check that passes when two numbers agree to two decimal places.' },
      { term: 'cents (integer money)', means: 'Keeping money as whole numbers of the smallest unit, so adding never loses a cent.' },
      { term: 'invariant', means: 'A rule that must always be true, like “the shares add up to the bill” — great to test.' },
    ],
    homework: {
      deed: 'Write splitCents with its tests in my own file, and find one decimal trap',
      how: '1. Open your browser console. Try 0.1 + 0.2, 1.1 * 3 and 0.3 - 0.1, and write down what you see.\n2. In VS Code, make a file split.js. Paste in today’s tiny test kit, your splitCents and its three tests.\n3. Run it with: node split.js — all three should say PASS.\n4. Add two tests of your own: one person (the whole bill), and 1 cent among 3 people ([1, 0, 0]).\n5. Look through any code or spreadsheet of yours that handles money. Write one line on where a cent could go missing.',
      link: 'https://floating-point-gui.de/',
    },
  },

  // ───────────────────────────────────────────── 7
  {
    id: 'se202-7',
    title: 'Testing the Code That Says No',
    minutes: 12,
    goals: [
      'Test that a function throws, with the call wrapped in an arrow function',
      'Check the error’s message, so the right error is thrown',
      'Find a parsing bug by testing bad input on purpose',
    ],
    steps: [
      {
        say: 'Today we test the other half of a function: the times it should refuse. Code that says no is code that protects people.',
        board: {
          title: 'Testing the Code That Says No',
          lines: [
            'SE 202 · Practice',
            'expect(() => fn(bad)).toThrow()',
            'Check the message, not just that it threw',
            'Feed it junk on purpose',
          ],
        },
      },
      { say: 'In lesson two you chose how to meet bad input: skip it, use a default, or throw. Today, when you throw, you prove it with a test.' },
      { say: 'Our case is a quantity box on an order form. People type “2”, “ 3 ”, “two”, “2.5” and nothing at all. The code must sort them out.' },
      {
        say: 'Here’s the shape, as in Jest and Vitest. Notice the arrow function.',
        board: {
          title: 'toThrow',
          code: `test('a blank quantity throws', () => {
  expect(() => parseQuantity(''))
    .toThrow('quantity is required');
});

// toThrow(text): it threw, and the
// message contains text`,
        },
      },
      { say: 'Why the arrow? expect needs to call the function itself, inside its own try and catch. So you hand it a function that makes the call.' },
      {
        say: 'Forget the arrow and this happens.',
        board: {
          title: 'The classic mistake',
          code: `// wrong: the call happens first
expect(parseQuantity('')).toThrow();
// the error flies out before expect runs:
// FAIL ... quantity is required

// right: expect makes the call
expect(() => parseQuantity('')).toThrow();`,
        },
      },
      {
        check: {
          ask: 'Why must the call be wrapped, as in expect(() => parseQuantity(\'\'))?',
          replies: [
            'Arrow functions are faster',
            'So expect can make the call itself and catch the error',
            'Because parseQuantity takes no arguments',
            'It doesn’t matter either way',
          ],
          right: 1,
          why: 'Without the arrow, the error is thrown while the arguments are worked out — before expect even starts. With it, expect runs the call inside its own try and catch.',
        },
      },
      { say: 'Second habit: check the message. A function can throw for the wrong reason — a typo, a null — and a bare toThrow() still passes.' },
      {
        say: 'Here are the form’s rules. Write them down; each one becomes a test.',
        board: {
          title: 'The quantity rules',
          lines: [
            '" 4 " → 4 (spaces are fine)',
            'blank → “quantity is required”',
            '"two", "3abc", "2.5" → “quantity must be a whole number”',
            '"0", "-1" → “quantity must be at least 1”',
          ],
        },
      },
      { say: 'A tool worth knowing: Number turns text into a number, or NaN. Number(“2.5”) is 2.5. Number(“3abc”) is NaN. Number.isInteger says if it’s whole.' },
      { say: 'parseInt is looser. It reads digits until it hits something else: parseInt(“3abc”) is 3, and parseInt(“2.5”) is 2. Quietly wrong.' },
      {
        solve: {
          title: 'How many say no?',
          prompt: 'A correct `parseQuantity` follows the rules on the board. It is given these six inputs, one at a time:\n\n`\'7\'`, `\' 12 \'`, `\'\'`, `\'0\'`, `\'2.5\'`, `\'ten\'`\n\nHow many of them throw an error?',
          answer: 4,
          hints: [
            'Go down the list. Spaces around a number are fine, so \' 12 \' is 12.',
            'The blank, the zero, the decimal and the word each break a rule. The two plain numbers do not.',
          ],
          solution: '\'7\' → 7. \' 12 \' → 12. \'\' → required. \'0\' → at least 1. \'2.5\' → whole number. \'ten\' → whole number. Four throw.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the real thing. The parseQuantity below looks finished. Write the four tests, run them, and fix what they find.' },
      {
        code: {
          title: 'The Quantity Box',
          kind: 'js',
          prompt: 'This `parseQuantity` reads the quantity box of an order form. Write four tests with exactly these names:\n`reads a plain number` (`\' 4 \'` gives 4), `a blank throws` (message contains `required`), `letters throw` (`\'3abc\'`, message contains `whole number`) and `a decimal throws` (`\'2.5\'`, message contains `whole number`).\n\nTwo of them will fail. Fix the function — not the tests — so all four pass.',
          starter: `${KIT_FULL}

function parseQuantity(text) {
  const trimmed = String(text).trim();
  if (trimmed === '') {
    throw new Error('quantity is required');
  }
  const n = parseInt(trimmed);
  if (Number.isNaN(n)) {
    throw new Error('quantity must be a whole number');
  }
  if (n < 1) {
    throw new Error('quantity must be at least 1');
  }
  return n;
}

// your four tests
`,
          tests: [
            { name: 'all four tests pass', logs: ['PASS reads a plain number', 'PASS a blank throws', 'PASS letters throw', 'PASS a decimal throws'] },
            { name: '" 4 " is 4', run: "parseQuantity(' 4 ')", expect: 4 },
            { name: '"2.5" is refused as not whole', run: "(() => { try { parseQuantity('2.5'); return 'no error'; } catch (e) { return e.message; } })()", expect: 'quantity must be a whole number' },
            { name: '"3abc" is refused as not whole', run: "(() => { try { parseQuantity('3abc'); return 'no error'; } catch (e) { return e.message; } })()", expect: 'quantity must be a whole number' },
            { name: '"0" is refused as too small', run: "(() => { try { parseQuantity('0'); return 'no error'; } catch (e) { return e.message; } })()", expect: 'quantity must be at least 1' },
            { name: 'the tests use toThrow', uses: 'toThrow\\(' },
          ],
          hints: [
            'A test of a throw: `test(\'a blank throws\', () => { expect(() => parseQuantity(\'\')).toThrow(\'required\'); });`',
            'Two tests fail because `parseInt` reads `\'3abc\'` as 3 and `\'2.5\'` as 2. Use `Number(trimmed)` instead.',
            'Then the check: `if (!Number.isInteger(n)) { throw new Error(\'quantity must be a whole number\'); }` — it catches NaN and decimals both.',
          ],
          solution: `${KIT_FULL}

function parseQuantity(text) {
  const trimmed = String(text).trim();
  if (trimmed === '') {
    throw new Error('quantity is required');
  }
  const n = Number(trimmed);
  if (!Number.isInteger(n)) {
    throw new Error('quantity must be a whole number');
  }
  if (n < 1) {
    throw new Error('quantity must be at least 1');
  }
  return n;
}

test('reads a plain number', () => {
  expect(parseQuantity(' 4 ')).toBe(4);
});

test('a blank throws', () => {
  expect(() => parseQuantity('')).toThrow('required');
});

test('letters throw', () => {
  expect(() => parseQuantity('3abc')).toThrow('whole number');
});

test('a decimal throws', () => {
  expect(() => parseQuantity('2.5')).toThrow('whole number');
});
`,
          after: 'The happy path was fine all along. Only junk, typed on purpose, showed the bug. Customers type junk every day.',
        },
      },
      { say: 'What you just did is a habit testers call “trying to break it”. Before you trust a form, type the worst things a tired person would.' },
      {
        check: {
          ask: 'A test says expect(() => save(null)).toThrow() and passes. What could still be wrong?',
          replies: [
            'Nothing — it threw',
            'It may have thrown for the wrong reason, like a crash on null.name',
            'toThrow never passes',
          ],
          right: 1,
          why: 'Any error passes a bare toThrow(). Name the message you expect, toThrow(\'name is required\'), and the test proves it’s the error you meant.',
        },
      },
      {
        explain: {
          ask: 'Explain how to test that a function refuses bad input, and the mistake people make with toThrow.',
          look: ['arrow', 'function', 'message', 'toThrow'],
          model: 'Wrap the call in an arrow function, expect(() => fn(bad)), so expect can run it and catch the error, then use toThrow with part of the message you expect. The common mistake is calling the function directly: the error flies out before expect runs. A bare toThrow() can also pass for the wrong error.',
        },
      },
      { say: 'Next time: code that depends on today’s date, or on chance — and tests that pass on Monday and fail on Tuesday.' },
    ],
    recap: [
      'Test a throw with the call wrapped: expect(() => fn(bad)).toThrow().',
      'Name part of the message, so the test proves it’s the error you meant.',
      'parseInt quietly reads “3abc” as 3; Number with Number.isInteger refuses it.',
      'Try to break your own code: type the junk a tired person would.',
    ],
    words: [
      { term: 'toThrow', means: 'A Jest and Vitest check that passes when the function it is given throws an error.' },
      { term: 'error message', means: 'The words an Error carries, like “quantity is required” — what the user or log will see.' },
      { term: 'parse', means: 'To read text and turn it into a value a program can use, such as a number.' },
      { term: 'NaN', means: '“Not a Number”: what JavaScript gives when text can’t be read as a number.' },
      { term: 'negative test', means: 'A test that feeds bad input on purpose and checks the code refuses it properly.' },
    ],
    homework: {
      deed: 'Try to break one real form, and write negative tests for one of my functions',
      how: '1. Pick a web form you use (a sign-up page, a store’s checkout before paying, a search box). Without submitting anything real, type junk: blanks, letters in number boxes, 0, -1, very long text, emoji. This is about how the form answers a person, not about getting past its security — leave that alone.\n2. Write down what each did: a clear message, a silent fix, or nothing at all.\n3. In VS Code, take one function of yours that reads input (or today’s parseQuantity) and write three negative tests with toThrow and a message.\n4. Run them with node and keep the file.',
      link: 'https://jestjs.io/docs/expect#tothrowerror',
    },
  },

  // ───────────────────────────────────────────── 8
  {
    id: 'se202-8',
    title: 'Tests That Pass on Monday and Fail on Tuesday',
    minutes: 13,
    goals: [
      'Spot a flaky test, and say why a test must give the same answer every run',
      'Pass the current time into a function instead of reading the clock inside it',
      'Test date rules with fixed, written-down dates',
    ],
    steps: [
      {
        say: 'Some tests pass today and fail tomorrow, with no code changed. Today we find out why, and how professionals stop it.',
        board: {
          title: 'Tests That Pass on Monday and Fail on Tuesday',
          lines: [
            'SE 202 · Practice',
            'Flaky tests: same code, different results',
            'The cause: the clock, chance, the network',
            'The cure: pass them in, so a test can choose',
          ],
        },
      },
      { say: 'A flaky test is one that sometimes passes and sometimes fails on the same code. Teams hate them, because people stop believing red.' },
      { say: 'Once a team says “oh, that one’s just flaky,” a real failure can hide behind it. A test is only useful if red always means something.' },
      {
        say: 'Here’s a library function. It works. Its test is a time bomb.',
        board: {
          title: 'Reading the clock inside',
          code: `function daysOverdue(dueDate) {
  const now = new Date();   // today!
  const ms = now - dueDate;
  return Math.floor(ms / 86400000);
}

test('ten days late', () => {
  const due = new Date('2026-03-01');
  expect(daysOverdue(due)).toBe(10);
});`,
        },
      },
      { say: 'That test passed on March 11th, and only then. The function reads the real clock, so the answer changes every day.' },
      {
        check: {
          ask: 'Why does the “ten days late” test fail the next day?',
          replies: [
            'Dates in JavaScript are broken',
            'The function reads today’s real date, so its answer changes daily',
            'The test name is wrong',
            'Math.floor rounds up',
          ],
          right: 1,
          why: 'new Date() inside the function is the real clock. The test can’t control it, so the right answer moves every midnight.',
        },
      },
      {
        say: 'The cure is one small change: let the caller pass in now. Real code leaves it out and gets the real clock. A test passes a fixed date.',
        board: {
          title: 'Pass the clock in',
          code: `function daysOverdue(due, now = new Date()) {
  ...
}

// real code: the real clock
daysOverdue(book.due);

// a test: a date that never moves
const now = new Date('2026-03-11T00:00:00Z');
daysOverdue(due, now); // 10, forever`,
        },
      },
      { say: 'This is called dependency injection: whatever the code depends on — the clock, a random number, a server — is handed in from outside.' },
      {
        say: 'The same trick works for chance and for the network.',
        board: {
          title: 'The same cure, three times',
          lines: [
            'The clock: pass now in (or Vitest’s vi.useFakeTimers)',
            'Chance: pass random in, and test with () => 0.5',
            'A server: pass in a fake fetch that answers at once',
            'Write dates in full, with Z for UTC: ...T00:00:00Z',
          ],
        },
      },
      { say: 'Why the Z? A date and time with no zone, like 2026-03-01T00:00, is read in local time. Your laptop and the CI server may disagree.' },
      { say: 'A day is 86,400,000 milliseconds: 24 × 60 × 60 × 1000. Subtracting two dates gives milliseconds; divide to get days.' },
      {
        solve: {
          title: 'How many days late?',
          prompt: 'A library book was due at `2026-03-01T12:00:00Z` (noon) and came back at `2026-03-04T09:00:00Z` (9 a.m.).\n\nThe library counts whole days only: `Math.floor(ms / 86400000)`. How many days late is it?',
          answer: 2,
          unit: 'days',
          hints: [
            'From noon on March 1 to noon on March 4 is exactly 3 days. It came back 3 hours earlier than that.',
            '2 days and 21 hours. Math.floor drops the hours.',
          ],
          solution: 'Noon March 1 → noon March 3 is 2 days. Then 21 more hours to 9 a.m. March 4. That is 2.875 days, and Math.floor gives 2.',
          after: 'Two, not three. Whether a partly late day counts is a business rule — ask, then write a test for it.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Make daysOverdue testable, fix the negative-days bug the tests will find, and pin it down with three tests.' },
      {
        code: {
          title: 'Stop Reading the Clock',
          kind: 'js',
          prompt: 'Give `daysOverdue` a second parameter, `now`, that defaults to `new Date()`. Use it instead of reading the clock inside. A book returned early or on time is `0` days late — never a negative number.\n\nThen write three tests with exactly these names, using fixed dates written with a Z: `on time is 0`, `ten days late` and `early is 0, not negative`.',
          starter: `${KIT_FULL}

function daysOverdue(dueDate) {
  const now = new Date();
  const ms = now - dueDate;
  return Math.floor(ms / 86400000);
}

const due = new Date('2026-03-01T00:00:00Z');

// your three tests
`,
          tests: [
            { name: 'all three tests pass', logs: ['PASS on time is 0', 'PASS ten days late', 'PASS early is 0, not negative'] },
            { name: 'ten days late', run: "daysOverdue(new Date('2026-03-01T00:00:00Z'), new Date('2026-03-11T00:00:00Z'))", expect: 10 },
            { name: 'on the due date: 0', run: "daysOverdue(new Date('2026-03-01T00:00:00Z'), new Date('2026-03-01T00:00:00Z'))", expect: 0 },
            { name: 'early: 0', run: "daysOverdue(new Date('2026-03-10T00:00:00Z'), new Date('2026-03-01T00:00:00Z'))", expect: 0 },
            { name: 'part of a day does not count', run: "daysOverdue(new Date('2026-03-01T12:00:00Z'), new Date('2026-03-04T09:00:00Z'))", expect: 2 },
            { name: 'now is a parameter with a default', uses: 'daysOverdue\\s*\\(\\s*\\w+\\s*,\\s*now\\s*=\\s*new Date\\(\\s*\\)' },
          ],
          hints: [
            'Change the first line to `function daysOverdue(dueDate, now = new Date()) {` and delete the `const now` line.',
            'Never negative: `return Math.max(0, Math.floor(ms / 86400000));`',
            'A test: `test(\'ten days late\', () => { const now = new Date(\'2026-03-11T00:00:00Z\'); expect(daysOverdue(due, now)).toBe(10); });`',
          ],
          solution: `${KIT_FULL}

function daysOverdue(dueDate, now = new Date()) {
  const ms = now - dueDate;
  return Math.max(0, Math.floor(ms / 86400000));
}

const due = new Date('2026-03-01T00:00:00Z');

test('on time is 0', () => {
  expect(daysOverdue(due, new Date('2026-03-01T00:00:00Z'))).toBe(0);
});

test('ten days late', () => {
  expect(daysOverdue(due, new Date('2026-03-11T00:00:00Z'))).toBe(10);
});

test('early is 0, not negative', () => {
  expect(daysOverdue(due, new Date('2026-02-25T00:00:00Z'))).toBe(0);
});
`,
          after: 'Those tests will say the same thing next year. And a book returned early never shows up as minus days on a member’s account.',
        },
      },
      { say: 'Mistakes to watch for: new Date() hidden deep inside a helper, dates with no time zone, and tests that call a real server.' },
      {
        check: {
          ask: 'A test sometimes fails in CI. What should the team do?',
          replies: [
            'Re-run it until it’s green',
            'Find what changes between runs — time, chance, network, order — and control it',
            'Delete it',
          ],
          right: 1,
          why: 'Re-running hides the problem, and deleting loses the safety net. Find the moving part and pass it in, so the test gives one answer every time.',
        },
      },
      {
        note: {
          prompt: 'Write down three things that make tests flaky, and how you’d control each one.',
          example: 'The clock: pass now in. Random numbers: pass random in. A real server: pass in a fake fetch. And always write dates with a Z.',
        },
      },
      { say: 'Next time: the last practice lesson. Your tests pass — but would they notice if the code were wrong?' },
    ],
    recap: [
      'A flaky test passes or fails on the same code; it teaches people to ignore red.',
      'Pass the clock, chance and the network in from outside, so a test can fix them.',
      'Write test dates in full with a Z, so every machine reads the same moment.',
      'Never just re-run a flaky test until green: find the moving part.',
    ],
    words: [
      { term: 'flaky test', means: 'A test that sometimes passes and sometimes fails, with no change to the code.' },
      { term: 'dependency injection', means: 'Handing a function what it depends on (the clock, a random number, a server) from outside.' },
      { term: 'default parameter', means: 'A value a parameter takes when the caller leaves it out: now = new Date().' },
      { term: 'UTC', means: 'The world’s reference time, marked with a Z in a date like 2026-03-01T00:00:00Z.' },
      { term: 'fake timers', means: 'A test tool (vi.useFakeTimers in Vitest) that lets a test set the clock.' },
    ],
    homework: {
      deed: 'Make one time- or chance-based function of mine testable, with fixed-date tests',
      how: '1. Find a function of yours that uses new Date(), Date.now() or Math.random(). None? Write a tiny one: isWeekend(date) or rollDie().\n2. Add a parameter for it with a default: now = new Date(), or random = Math.random.\n3. Write three tests that pass in fixed values: dates written in full with a Z, or a random function like () => 0.99.\n4. Run them with node today and again tomorrow, without changing anything. They must give the same result both days. Note both dates.',
      link: 'https://vitest.dev/guide/mocking',
    },
  },

  // ───────────────────────────────────────────── 9
  {
    id: 'se202-9',
    title: 'Would Your Tests Notice?',
    minutes: 13,
    goals: [
      'Judge a test suite by whether it fails when the code is wrong',
      'Break code on purpose (a mutant) to find a missing test',
      'Read a coverage number, and say what it does not tell you',
    ],
    steps: [
      {
        say: 'Last practice lesson. Green tests feel good. Today’s question is harder: if the code were wrong, would your tests notice?',
        board: {
          title: 'Would Your Tests Notice?',
          lines: [
            'SE 202 · Practice',
            'A test that can’t fail is worth nothing',
            'Mutants: break the code on purpose',
            'Coverage: what ran, not what was checked',
          ],
        },
      },
      { say: 'Here’s a trap. A test can run every line of a function and still check nothing that matters.' },
      {
        say: 'Look at this one. It’s green. It will stay green whatever the code does.',
        board: {
          title: 'A test that can’t fail',
          code: `test('shipping works', () => {
  const cost = shipping(20);
  expect(typeof cost).toBe('number');
});

// shipping(20) could be 0, 5.99 or 999.
// All pass.`,
        },
      },
      { say: 'It checks the type, not the answer. Any number passes. A good test pins down the exact answer the rules demand.' },
      {
        say: 'So how do you test your tests? Break the code on purpose, one small change at a time, and see if a test turns red.',
        board: {
          title: 'Mutants',
          lines: [
            'A mutant: the code with one small bug put in',
            '>= becomes >   ·   + becomes -   ·   a line deleted',
            'A test fails → the mutant is caught. Good.',
            'Every test passes → a gap. Write the missing test.',
            'Tools do this for you: Stryker for JavaScript',
          ],
        },
      },
      { say: 'This is called mutation testing. The tools make hundreds of mutants and report the ones your tests missed. By hand, three or four are enough.' },
      {
        check: {
          ask: 'You change >= to > in the code, and every test still passes. What does that tell you?',
          replies: [
            'The code is correct',
            'No test checks the exact boundary — a test is missing',
            'The tests are too strict',
            'The change made no difference to anyone',
          ],
          right: 1,
          why: 'A real bug was put in and nothing noticed. Add a test right on the line — the exact boundary value — and the mutant is caught.',
        },
      },
      {
        say: 'The other number teams watch is coverage. Jest and Vitest print it for you.',
        board: {
          title: 'Coverage',
          code: `npx vitest run --coverage

File        | % Stmts | % Branch | % Lines
cart.js     |   92.3  |    75    |   92.3

// what RAN during the tests —
// not whether anything was checked`,
        },
      },
      { say: 'Low coverage is useful news: that code was never run by a test at all. High coverage isn’t proof: “shipping works” can reach 100%.' },
      { say: 'Many teams aim for around 80% and stop there. Chasing 100% often buys weak tests written to make a number go up.' },
      {
        check: {
          ask: 'Your tests reach 100% line coverage. What does that prove?',
          replies: [
            'The code has no bugs',
            'Every line ran during the tests — not that the answers were checked',
            'The tests will never need changing',
          ],
          right: 1,
          why: 'Coverage counts what ran. A test with no real expect still counts. Use it to find code no test touches, then judge the tests by mutants.',
        },
      },
      {
        solve: {
          title: 'Read the coverage',
          prompt: 'A coverage report says a file has 240 lines that can run, and the tests ran 180 of them.\n\nWhat is its line coverage, in percent?',
          answer: 75,
          unit: '%',
          hints: [
            'Coverage = lines run ÷ lines that could run.',
            '180 ÷ 240, then times 100.',
          ],
          solution: '180 ÷ 240 = 0.75. 0.75 × 100 = 75%. The other 60 lines never ran in any test.',
          after: 'Now open those 60 lines. Is any of them important? That’s where the next test goes.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn to hunt mutants. The suite below catches one of three. Strengthen it until it catches them all — and still passes the real code.' },
      {
        code: {
          title: 'Catch Every Mutant',
          kind: 'js',
          prompt: 'The rule: shipping is `5.99` under $50, free at $50 or more, and `0` for an empty cart (a total of `0`).\n\n`suite(ship)` returns `true` when every check passes. Right now it catches only one of the three mutants.\n\nAdd checks to `suite` until all four lines print `true`. Don’t mention the mutants by name — check answers, so any wrong version is caught.',
          starter: `// the real code
function shipping(total) {
  if (total === 0) return 0;
  if (total >= 50) return 0;
  return 5.99;
}

// three mutants: each one small bug
function mutantBoundary(total) {
  if (total === 0) return 0;
  if (total > 50) return 0;
  return 5.99;
}
function mutantEmpty(total) {
  if (total >= 50) return 0;
  return 5.99;
}
function mutantAlwaysFree(total) {
  return 0;
}

// the suite: true when every check passes
function suite(ship) {
  return ship(20) === 5.99 && ship(100) === 0;
}

console.log('real code passes: ' + suite(shipping));
console.log('boundary caught: ' + !suite(mutantBoundary));
console.log('empty cart caught: ' + !suite(mutantEmpty));
console.log('always free caught: ' + !suite(mutantAlwaysFree));
`,
          tests: [
            { name: 'all four lines print true', logs: ['real code passes: true', 'boundary caught: true', 'empty cart caught: true', 'always free caught: true'] },
            { name: 'another correct version passes too', run: 'suite((t) => (t > 0 && t < 50 ? 5.99 : 0))', expect: true },
            { name: 'a mutant free from $49 is caught', run: 'suite((t) => (t === 0 || t >= 49 ? 0 : 5.99))', expect: false },
            { name: 'a mutant charging 6.99 is caught', run: 'suite((t) => (t === 0 ? 0 : t >= 50 ? 0 : 6.99))', expect: false },
            { name: 'the suite does not name the mutants', uses: '^(?![\\s\\S]*function suite[\\s\\S]*mutant[\\s\\S]*\\n}\\s*\\n\\s*console)' },
          ],
          hints: [
            'The boundary mutant only differs at exactly 50. Add `ship(50) === 0` to the suite.',
            'The empty-cart mutant only differs at 0. Add `ship(0) === 0`.',
            'For a sharper line, add the cent below it too: `return ship(20) === 5.99 && ship(49.99) === 5.99 && ship(50) === 0 && ship(100) === 0 && ship(0) === 0;`',
          ],
          solution: `// the real code
function shipping(total) {
  if (total === 0) return 0;
  if (total >= 50) return 0;
  return 5.99;
}

// three mutants: each one small bug
function mutantBoundary(total) {
  if (total === 0) return 0;
  if (total > 50) return 0;
  return 5.99;
}
function mutantEmpty(total) {
  if (total >= 50) return 0;
  return 5.99;
}
function mutantAlwaysFree(total) {
  return 0;
}

// the suite: true when every check passes
function suite(ship) {
  return ship(20) === 5.99 &&
    ship(49.99) === 5.99 &&
    ship(50) === 0 &&
    ship(100) === 0 &&
    ship(0) === 0;
}

console.log('real code passes: ' + suite(shipping));
console.log('boundary caught: ' + !suite(mutantBoundary));
console.log('empty cart caught: ' + !suite(mutantEmpty));
console.log('always free caught: ' + !suite(mutantAlwaysFree));
`,
          after: 'Five checks, every mutant caught — and two hidden ones too. That’s a suite that would notice.',
        },
      },
      { say: 'Notice where the missing checks were: at the boundary and at the empty case. Your edge-case checklist from lesson two, again.' },
      {
        explain: {
          ask: 'Explain how you can tell whether a test suite is any good, beyond “it’s green”.',
          look: ['break', 'mutant', 'fail', 'coverage', 'boundary'],
          model: 'Break the code on purpose — change >= to >, delete a line — and run the tests. A good suite turns red; if it stays green, a test is missing, usually at a boundary or an empty case. Coverage shows which code never ran in a test, but high coverage alone doesn’t prove anything was checked.',
        },
      },
      { say: 'That’s the practice unit. Next unit: on the job — a real bug report, the build server, a release, and a manager waiting on your answer.' },
    ],
    recap: [
      'A test that checks only the type, or nothing, can never fail — so it protects nothing.',
      'Mutation testing: break the code on purpose; a missed mutant means a missing test.',
      'Coverage tells you what ran, not what was checked; low coverage is the useful warning.',
      'Missing tests hide at boundaries and empty cases.',
    ],
    words: [
      { term: 'mutant', means: 'A copy of the code with one small bug put in on purpose, to test the tests.' },
      { term: 'mutation testing', means: 'Checking a test suite by making mutants and seeing which ones no test catches.' },
      { term: 'code coverage', means: 'The share of the code that ran while the tests ran, as a percent.' },
      { term: 'branch coverage', means: 'The share of the paths through each if (both the yes and the no) that the tests took.' },
      { term: 'Stryker', means: 'A free mutation-testing tool for JavaScript and other languages.' },
    ],
    homework: {
      deed: 'Mutate one of my own functions three times and add the tests that catch them',
      how: '1. Take a function of yours that has tests (splitCents or daysOverdue from this unit is fine).\n2. Make three mutants, one at a time: flip a >= to >, change a number by one, delete a line.\n3. Run the tests after each one. Write down: caught, or missed.\n4. For every missed mutant, write the test that would catch it, and put the code back.\n5. Keep a short log: mutant → caught or missed → the test you added.',
      link: 'https://stryker-mutator.io/docs/',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────── 10
  {
    id: 'se202-10',
    title: 'A Bug Report from Support',
    minutes: 13,
    goals: [
      'Turn an upset customer’s message into a bug report a developer can act on',
      'Separate severity (how bad) from priority (how soon), and keep private data out',
      'Write the regression test for a double-charge bug',
    ],
    steps: [
      {
        say: 'Welcome to the on-the-job unit. Each lesson is a day at work. Today the support team forwards you an email.',
        board: {
          title: 'A Bug Report from Support',
          lines: [
            'SE 202 · On the Job',
            'The ticket: steps, expected, actual, environment',
            'Severity and priority',
            'No private data in tickets',
          ],
        },
      },
      {
        say: 'Here it is, word for word.',
        board: {
          title: 'From: support — Fwd: customer email',
          lines: [
            '“I clicked Pay and it charged my card TWICE!!!',
            ' Order 48213. Card 4111 1111 1111 1111.',
            ' Using my iPhone. Fix this or I’m done with you.”',
            'Support adds: “3 more like this today.”',
          ],
        },
      },
      { say: 'The customer is upset, and has a right to be. Your job now is to turn this into something a developer can fix — maybe you, maybe a teammate.' },
      { say: 'Teams keep bugs in a tracker: Jira, Linear, GitHub Issues. Every tracker wants the same few things in a bug report.' },
      {
        say: 'Here’s the shape. Every good bug report has these parts.',
        board: {
          title: 'A bug report',
          lines: [
            'Title: what breaks, where — short and searchable',
            'Steps to reproduce: numbered, exact',
            'Expected vs actual result',
            'Environment: device, browser, app version',
            'Severity, priority, evidence (screenshot, logs)',
          ],
        },
      },
      { say: '“Checkout broken” is a bad title. “Double-tapping Pay on iPhone Safari charges the card twice” tells everyone what, where and how bad.' },
      { say: 'Severity is how bad it is for users: losing money is critical. Priority is how soon the team fixes it. Usually they match. Not always.' },
      {
        check: {
          ask: 'Customers are being charged twice, but only when they double-tap Pay. How would most teams rate it?',
          replies: [
            'Low severity: it needs a double tap',
            'Critical severity, top priority: real money is taken wrongly',
            'Cosmetic: nothing is broken on screen',
          ],
          right: 1,
          why: 'Money taken wrongly is about as bad as bugs get, and support already has four cases. It goes to the top, and the charges get refunded.',
        },
      },
      { say: 'Now the part people forget. That card number does NOT go in the ticket. Tickets are read by many people and kept for years.' },
      { say: 'Write the order number instead. Payment rules, called PCI DSS, forbid full card numbers in places like this, and privacy laws protect the rest.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Bug Report',
          kind: 'write',
          prompt: 'Rewrite the note below into a real bug report from the customer email. Give it a clear title, numbered steps to reproduce, the expected and actual results, the environment, and a severity. Use the order number — never the card number.',
          starter: 'checkout broken!!! customer charged twice, card 4111 1111 1111 1111. fix asap',
          tests: [
            { name: 'between 60 and 200 words', words: [60, 200] },
            { name: 'has steps to reproduce', uses: 'steps to reproduce', flags: 'i' },
            { name: 'the steps are numbered', uses: '(?:^|\\n)\\s*1[.)]\\s' },
            { name: 'says what was expected', uses: '\\bexpected\\b', flags: 'i' },
            { name: 'says what actually happened', uses: '\\bactual\\b', flags: 'i' },
            { name: 'names the environment', uses: '\\b(?:iphone|ios|safari|android|chrome|browser|device)\\b', flags: 'i' },
            { name: 'gives a severity', uses: '\\bseverity\\b', flags: 'i' },
            { name: 'no card number', lacks: '\\d{4}[ -]?\\d{4}[ -]?\\d{4}[ -]?\\d{4}' },
            { name: 'calm: no “asap” or “!!!”', lacks: 'asap|!!', flags: 'i' },
          ],
          hints: [
            'Start with a title that says what, where: “Double-tapping Pay on iPhone charges the card twice”. Then a line: Severity: critical.',
            'Steps to reproduce: 1. Open the shop on an iPhone. 2. Add any item to the cart. 3. Tap Pay twice quickly. Then “Expected:” and “Actual:”.',
            'Finish with Environment (iPhone, Safari, app version if known) and evidence: “Order 48213; 3 more reports today. Card details removed from this ticket.”',
          ],
          solution: 'Title: Double-tapping Pay on iPhone charges the card twice\n\nSeverity: critical (customers are charged twice). Priority: fix now.\n\nSteps to reproduce:\n1. Open the shop on an iPhone in Safari.\n2. Add any item to the cart and go to checkout.\n3. Tap Pay twice quickly.\n\nExpected: one charge and one order.\nActual: the card is charged twice for one order.\n\nEnvironment: iPhone, Safari, current web shop.\n\nEvidence: order 48213, plus 3 similar reports to support today. Card details were removed from this ticket on purpose. The affected customers need refunds.',
          review: 'A good report has a searchable title that says what breaks and where, numbered steps that make the bug happen, expected and actual results, the environment, and a severity. It uses the order number and leaves the card number out. It stays calm and factual.',
          after: 'Any developer on the team could pick that up and start. That’s the whole point of a bug report.',
        },
      },
      {
        say: 'A developer reproduces it: a double tap sends two requests, and both are charged. The fix has a name. Read it.',
        board: {
          title: 'The fix: an idempotency key',
          code: `// each order is charged at most once
function charge(payments, orderId, cents) {
  const paid = payments.some(
    (p) => p.orderId === orderId);
  if (paid) return payments; // already charged
  return [...payments, { orderId, cents }];
}`,
        },
      },
      { say: 'Idempotent means doing it twice has the same effect as once. Stripe and other payment APIs accept an idempotency key for exactly this case.' },
      {
        code: {
          title: 'The Double-Charge Test',
          kind: 'js',
          prompt: 'This `charge` adds a payment every time it is called — so a double tap charges twice. Fix it so an order that is already in `payments` is not charged again (return `payments` unchanged).\n\nThen write the regression tests, with exactly these names: `one tap charges once`, `a double tap charges once` and `two orders charge twice`.',
          starter: `${KIT_FULL}

function charge(payments, orderId, cents) {
  return [...payments, { orderId, cents }];
}

// your three tests
`,
          tests: [
            { name: 'all three tests pass', logs: ['PASS one tap charges once', 'PASS a double tap charges once', 'PASS two orders charge twice'] },
            { name: 'a double tap: one payment', run: 'charge(charge([], 48213, 2599), 48213, 2599).length', expect: 1 },
            { name: 'two orders: two payments', run: 'charge(charge([], 1, 500), 2, 700)', expect: [{ orderId: 1, cents: 500 }, { orderId: 2, cents: 700 }] },
            { name: 'it does not change the list it was given', run: '(() => { const p = []; charge(p, 1, 500); return p.length; })()', expect: 0 },
          ],
          hints: [
            'Before adding, ask: is this order already there? `payments.some((p) => p.orderId === orderId)`',
            'If it is, `return payments;` as it is. Otherwise return the new array, as before.',
            'A test: `test(\'a double tap charges once\', () => { const once = charge([], 48213, 2599); expect(charge(once, 48213, 2599).length).toBe(1); });`',
          ],
          solution: `${KIT_FULL}

function charge(payments, orderId, cents) {
  if (payments.some((p) => p.orderId === orderId)) {
    return payments;
  }
  return [...payments, { orderId, cents }];
}

test('one tap charges once', () => {
  expect(charge([], 48213, 2599).length).toBe(1);
});

test('a double tap charges once', () => {
  const once = charge([], 48213, 2599);
  expect(charge(once, 48213, 2599).length).toBe(1);
});

test('two orders charge twice', () => {
  const first = charge([], 1, 500);
  expect(charge(first, 2, 700).length).toBe(2);
});
`,
          after: 'The bug report, the fix and the test go into one pull request. The ticket links to it, and support can tell the customer it’s fixed.',
        },
      },
      {
        check: {
          ask: 'Where does the customer’s card number belong in the bug tracker?',
          replies: ['In the title, so it’s easy to find', 'Nowhere — use the order number', 'In a comment only'],
          right: 1,
          why: 'Tickets are widely read and kept for years. The order number lets the team find everything they need, safely, inside the payment system.',
        },
      },
      {
        note: {
          prompt: 'List the parts of a good bug report, and one thing that must never go in one.',
          example: 'Title (what, where), numbered steps to reproduce, expected vs actual, environment, severity and priority, evidence. Never: card numbers, passwords or other private data.',
        },
      },
      { say: 'Next time: the build server that runs every test on every change, so a bug like this one can’t sneak back.' },
    ],
    recap: [
      'A bug report has a clear title, numbered steps, expected vs actual, the environment and a severity.',
      'Severity is how bad for users; priority is how soon the team fixes it.',
      'Never put card numbers, passwords or private data in a ticket — use an order or account number.',
      'Close the loop: the fix, its regression test and a link to the ticket go out together.',
    ],
    words: [
      { term: 'bug report', means: 'A written record of a bug: how to make it happen, what should happen, and what does.' },
      { term: 'steps to reproduce', means: 'The exact, numbered actions that make a bug appear.' },
      { term: 'severity', means: 'How badly a bug hurts users: from cosmetic to critical.' },
      { term: 'priority', means: 'How soon the team will fix a bug, compared with other work.' },
      { term: 'idempotent', means: 'Safe to repeat: doing it twice has the same effect as doing it once.' },
      { term: 'PCI DSS', means: 'The card industry’s security rules for anyone who handles payment card data.' },
    ],
    homework: {
      deed: 'Write and send a real bug report for an app or site I use',
      how: '1. Think of a real bug you’ve met in an app or website: a button that does nothing, a wrong total, a page that breaks on your phone.\n2. Make it happen again and write down the exact steps.\n3. Write the report: title, numbered steps, expected, actual, device and browser, and a screenshot if you can. Leave out passwords and payment details.\n4. Send it through the app’s feedback form or help email — or, for an open-source project, as a GitHub issue after reading its contributing guide.\n5. Keep a copy.',
      link: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'se202-11',
    title: 'Tests That Run on Every Push',
    minutes: 13,
    goals: [
      'Explain continuous integration: every change is tested by a server before it merges',
      'Read a GitHub Actions workflow that runs npm test',
      'Make a test runner set its exit code, so a red test fails the build',
    ],
    steps: [
      {
        say: 'Your tests only help if they run. People forget. So teams hand the job to a server that never forgets.',
        board: {
          title: 'Tests That Run on Every Push',
          lines: [
            'SE 202 · On the Job',
            'CI: a server runs every test on every change',
            'npm test, and the exit code',
            'A GitHub Actions workflow, line by line',
          ],
        },
      },
      { say: 'That’s continuous integration, or CI. Each push and each pull request starts a fresh machine. It installs your project and runs the tests.' },
      { say: 'Green: the pull request may merge. Red: it’s blocked until fixed. GitHub calls this a required status check, under branch protection.' },
      {
        say: 'It starts in package.json. By habit, npm test runs the project’s tests.',
        board: {
          title: 'npm test and the exit code',
          code: `// package.json
"scripts": {
  "test": "vitest run"
}

$ npm test
  ✓ 41 passed   ✗ 1 failed
$ echo $?
1     // 0 = all good · anything else = failed`,
        },
      },
      { say: 'The exit code is how a program tells the machine how it went. 0 means success. Any other number means failure. CI only reads that number.' },
      {
        check: {
          ask: 'A test runner prints “1 failed” but exits with code 0. What does CI do?',
          replies: [
            'Blocks the merge, because it read the word “failed”',
            'Shows green and lets the change merge — it only reads the exit code',
            'Asks a person',
          ],
          right: 1,
          why: 'CI doesn’t read the words. Exit code 0 means success to it. A runner that forgets to exit with a failure code hides every broken test.',
        },
      },
      {
        say: 'Here’s a whole GitHub Actions workflow. It lives in your repo, in .github/workflows. Twelve lines.',
        board: {
          title: '.github/workflows/test.yml',
          code: `name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm test`,
        },
      },
      { say: 'Read it top down: on every push and pull request, take a fresh Linux machine, check out the code, set up Node, install exactly, run the tests.' },
      { say: 'npm ci installs exactly what package-lock.json says, so the server tests what you tested. GitHub Actions is free for public repositories.' },
      {
        solve: {
          title: 'Build minutes',
          prompt: 'Your team’s test run takes 6 minutes on CI. The team pushes 40 times a working day.\n\nHow many CI minutes does the team use in one working day?',
          answer: 240,
          unit: 'minutes',
          hints: [
            'Each push starts one full test run.',
            '40 runs × 6 minutes each.',
          ],
          solution: '40 pushes × 6 minutes = 240 minutes a day. Over 21 working days that is 5,040 minutes a month — which is why teams work to keep their tests fast.',
          after: 'Slow tests cost money and patience. Fast unit tests at the bottom keep CI quick.',
        },
      },
      { pause: PAUSE },
      { say: 'Your turn. Here’s a tiny test runner with the worst bug a runner can have: it always reports success. Fix it.' },
      {
        code: {
          title: 'The Runner That Always Said Yes',
          kind: 'js',
          prompt: '`runSuite(tests)` runs a list of `{ name, fn }` tests, prints PASS or FAIL for each, then a summary line. It returns `{ passed, failed, exitCode }`.\n\nThe bug: `exitCode` is always 0, so CI shows green even when a test fails. Make `exitCode` 1 when any test failed, and 0 otherwise. The summary line must say how many passed and failed.',
          starter: `function runSuite(tests) {
  let passed = 0;
  let failed = 0;
  for (const t of tests) {
    try {
      t.fn();
      console.log('PASS ' + t.name);
      passed++;
    } catch (err) {
      console.log('FAIL ' + t.name);
    }
  }
  console.log(passed + ' passed, ' + failed + ' failed');
  return { passed, failed, exitCode: 0 };
}

const result = runSuite([
  { name: 'adds', fn: () => {} },
  { name: 'refunds', fn: () => { throw new Error('off by one'); } },
]);
console.log('exit code ' + result.exitCode);
`,
          tests: [
            { name: 'the run prints the truth', logs: ['PASS adds', 'FAIL refunds', '1 passed, 1 failed', 'exit code 1'] },
            { name: 'all green: exit code 0', run: 'runSuite([{ name: "a", fn: () => {} }]).exitCode', expect: 0 },
            { name: 'one red: exit code 1', run: 'runSuite([{ name: "a", fn: () => { throw new Error("x"); } }]).exitCode', expect: 1 },
            { name: 'counts both', run: 'runSuite([{ name: "a", fn: () => {} }, { name: "b", fn: () => { throw new Error("x"); } }, { name: "c", fn: () => { throw new Error("y"); } }])', expect: { passed: 1, failed: 2, exitCode: 1 } },
            { name: 'no tests: exit code 0', run: 'runSuite([]).exitCode', expect: 0 },
          ],
          hints: [
            'Two bugs, really: `failed` never goes up, and `exitCode` is always 0. Start with `failed++;` in the catch.',
            'Then work the code out from the count: `failed > 0 ? 1 : 0`.',
            '`return { passed, failed, exitCode: failed > 0 ? 1 : 0 };`',
          ],
          solution: `function runSuite(tests) {
  let passed = 0;
  let failed = 0;
  for (const t of tests) {
    try {
      t.fn();
      console.log('PASS ' + t.name);
      passed++;
    } catch (err) {
      console.log('FAIL ' + t.name);
      failed++;
    }
  }
  console.log(passed + ' passed, ' + failed + ' failed');
  return { passed, failed, exitCode: failed > 0 ? 1 : 0 };
}

const result = runSuite([
  { name: 'adds', fn: () => {} },
  { name: 'refunds', fn: () => { throw new Error('off by one'); } },
]);
console.log('exit code ' + result.exitCode);
`,
          after: 'In Node a real runner ends with process.exitCode = 1. Jest and Vitest do it for you — and now you know why it matters.',
        },
      },
      {
        say: 'With CI in place, a team lives by a few rules.',
        board: {
          title: 'Life with CI',
          lines: [
            'Never merge on red',
            'A broken main branch is fixed before anything else',
            'Never switch a test off just to get green',
            'A flaky test gets a ticket and a fix, not re-runs',
          ],
        },
      },
      { say: 'Switching a test off — test.skip — happens. When it does, it gets a ticket and an owner, or it stays off forever.' },
      {
        check: {
          ask: 'CI is red on your pull request, and the demo is in an hour. What’s the professional move?',
          replies: [
            'Delete the failing test and merge',
            'Read the failure, fix it or ask for help, and tell the team if the demo is at risk',
            'Merge anyway — it passed on your laptop',
          ],
          right: 1,
          why: 'Red means something is broken in the code, or the test is. Either way, the honest fix and an early heads-up beat a surprise in front of the customer.',
        },
      },
      {
        explain: {
          ask: 'Explain what CI does for a team, and how it knows the tests failed.',
          look: ['every push', 'server', 'npm test', 'exit code', 'merge'],
          model: 'Continuous integration runs the tests on a fresh server for every push and pull request. The test runner exits with code 0 when everything passed and another number when something failed; CI reads that code, shows red or green, and branch protection blocks merging on red. So nobody has to remember to run the tests.',
        },
      },
      { say: 'Next time: a release day. Your manager asks the question every tester hears — can we ship Friday?' },
    ],
    recap: [
      'Continuous integration runs every test on a fresh machine for every push and pull request.',
      'CI reads only the exit code: 0 is success, anything else is failure.',
      'A GitHub Actions workflow in .github/workflows runs npm ci, then npm test.',
      'Never merge on red, and never switch off a test just to get green.',
    ],
    words: [
      { term: 'continuous integration (CI)', means: 'Running the tests automatically on a server for every change pushed.' },
      { term: 'exit code', means: 'The number a program ends with: 0 for success, anything else for failure.' },
      { term: 'GitHub Actions', means: 'GitHub’s built-in CI: workflows in .github/workflows that run on pushes and pull requests.' },
      { term: 'npm ci', means: 'Installs exactly the versions in package-lock.json — the clean install CI uses.' },
      { term: 'branch protection', means: 'A GitHub setting that blocks merging until required checks, like the tests, pass.' },
    ],
    homework: {
      deed: 'Add a GitHub Actions workflow that runs my tests on every push',
      how: '1. Pick a project of yours with a package.json and a test script (npm init -y and a "test": "node split.test.js" script is enough). If you use the tiny test kit, add process.exitCode = 1; inside its catch, as in today’s exercise — or CI will stay green when a test fails. Put it in a GitHub repository.\n2. Add the file .github/workflows/test.yml from today’s board. Check GitHub’s Node.js guide for the newest action versions.\n3. Commit and push. Open the repo’s Actions tab and watch it run.\n4. Break a test on purpose, push, and see it go red. Fix it and see green.\n5. Screenshot the red run and the green run.',
      link: 'https://docs.github.com/en/actions/automating-builds-and-tests/building-and-testing-nodejs',
    },
  },

  // ───────────────────────────────────────────── 12
  {
    id: 'se202-12',
    title: 'Can We Ship Friday?',
    minutes: 13,
    goals: [
      'Describe the test pyramid: many unit tests, some integration, a few end-to-end',
      'Estimate how many users a known bug would hit',
      'Answer a manager’s “can we ship?” with facts, risk and a recommendation',
    ],
    steps: [
      {
        say: 'Thursday afternoon. Your manager stops by: “The new coupon feature — can we ship Friday?” Today you learn to answer that well.',
        board: {
          title: 'Can We Ship Friday?',
          lines: [
            'SE 202 · On the Job',
            'The test pyramid',
            'What the tests say, and what they don’t',
            'A go / no-go answer, in writing',
          ],
        },
      },
      { say: 'First, what the team has. So far you’ve written unit tests: one function at a time, in milliseconds. A real release leans on more.' },
      {
        say: 'Teams picture their tests as a pyramid.',
        board: {
          title: 'The test pyramid',
          lines: [
            'Top · end-to-end: a few. A real browser clicks through',
            '      the whole app (Playwright, Cypress). Slow.',
            'Middle · integration: some. Parts working together.',
            'Base · unit: many. One function each. Fast.',
            'Plus people: exploratory testing by hand',
          ],
        },
      },
      { say: 'Why that shape? Unit tests are fast and pinpoint the bug. End-to-end tests prove a real customer can finish, but they’re slow and more often flaky.' },
      { say: 'And a person still matters. Exploratory testing means using the app like a curious customer, trying odd paths no one wrote a test for.' },
      {
        check: {
          ask: 'Which kind of test should a team have the most of?',
          replies: ['End-to-end tests in a real browser', 'Unit tests', 'Manual tests by hand'],
          right: 1,
          why: 'Unit tests are quick to run and point straight at the broken function. A few end-to-end tests on top prove the main paths work in practice.',
        },
      },
      { say: 'The names you’ll hear: Jest and Vitest for unit and integration tests; Playwright and Cypress for end-to-end tests in a real browser.' },
      {
        say: 'Here’s Thursday’s picture, from CI and from the tester who tried the coupon page by hand.',
        board: {
          title: 'Thursday, 3 p.m.',
          lines: [
            '412 unit tests: all pass · 38 integration: all pass',
            '6 end-to-end: 5 pass, 1 fails',
            'The failure: on Safari, Pay does nothing after a coupon',
            'Chrome, Edge, Firefox: checkout with coupon works',
            'Exploratory testing of the coupon page: 2 typos found',
          ],
        },
      },
      { say: 'Facts first, feelings later. The question is how many customers this would hurt. Your analytics tell you who uses Safari.' },
      {
        solve: {
          title: 'Who would hit the bug?',
          prompt: 'The shop has about 3,000 checkouts a day. Analytics say 18% of shoppers use Safari. The coupon launch email says “use code SPRING” — so assume every checkout uses a coupon.\n\nAbout how many checkouts a day would hit the Safari bug?',
          answer: 540,
          unit: 'checkouts a day',
          hints: [
            'Only Safari shoppers hit it: 18% of 3,000.',
            '0.18 × 3,000.',
          ],
          solution: '18% of 3,000 = 0.18 × 3,000 = 540 checkouts a day that could not pay. That is lost sales and angry customers — a strong reason not to ship as is.',
          after: 'A number like 540 turns “there’s a bug” into a business decision your manager can make.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Your answer goes in writing, so it can’t be misremembered. Here’s the shape professionals use.',
        board: {
          title: 'A go / no-go message',
          lines: [
            'Answer first: yes, no, or yes if…',
            'The facts: what passed, what failed, with numbers',
            'The risk in plain words: who is hurt, how much',
            'Your recommendation and the next step, with a time',
          ],
        },
      },
      { say: 'Two things never go in it: “should be fine” and “trust me”. Your manager can’t check a feeling. They can check 412 passing tests.' },
      { say: 'And it’s their call in the end. Your job is to make the risk clear enough that the decision is easy, and honest enough to trust next time.' },
      {
        code: {
          title: 'The Go / No-Go Email',
          kind: 'write',
          prompt: 'Write the email to your manager, Dana, answering “Can we ship the coupon feature Friday?” Use Thursday’s facts and the 540 checkouts a day. Answer first, then the facts, the risk, and your recommendation with a next step.',
          starter: 'Hi Dana, should be fine, trust me. Ship it!',
          tests: [
            { name: 'between 70 and 200 words', words: [70, 200] },
            { name: 'two to six paragraphs', paragraphs: [2, 6] },
            { name: 'answers about Friday', uses: '\\bFriday\\b' },
            { name: 'names the Safari failure', uses: '\\bSafari\\b' },
            { name: 'uses numbers from the tests', count: '\\b\\d{2,}\\b', min: 2 },
            { name: 'states the risk', uses: '\\brisk', flags: 'i' },
            { name: 'makes a recommendation', uses: '\\brecommend', flags: 'i' },
            { name: 'no “trust me” or “should be fine”', lacks: 'trust me|should be fine|bug-free|no bugs', flags: 'i' },
          ],
          hints: [
            'Open with the answer: “Not as it stands — but yes on Friday if one Safari bug is fixed by Thursday night.”',
            'Then the facts in one paragraph: 412 unit and 38 integration tests pass; 5 of 6 end-to-end pass; on Safari, Pay does nothing after a coupon.',
            'Then the risk (about 540 checkouts a day, 18% of shoppers) and “I recommend…” with a time and what you’ll do next.',
          ],
          solution: 'Hi Dana,\n\nShort answer: not as it stands, but yes on Friday if we fix one Safari bug tonight.\n\nWhere we are: all 412 unit tests and 38 integration tests pass. 5 of our 6 end-to-end tests pass. The one that fails: on Safari, the Pay button does nothing after a coupon is applied. Chrome, Edge and Firefox work.\n\nThe risk: about 18% of our shoppers use Safari, so roughly 540 checkouts a day could not pay during the launch.\n\nI recommend we hold the release until the Safari fix and its test pass in CI. Sam and I are on it now, and I’ll send you an update by 10 a.m. Friday with a go or no-go. The two typos on the coupon page are already fixed.\n\nThanks,\nAlex',
          review: 'A strong answer leads with a clear answer (no, or yes if…), gives the facts with numbers (tests passed and failed, the Safari failure), states the risk in terms of customers affected (about 540 checkouts a day), and ends with a recommendation and a concrete next step and time. It avoids vague reassurance.',
          after: 'Dana can decide in thirty seconds, and forward it to her own boss as it is. That’s what makes testers trusted.',
        },
      },
      { say: 'Notice you didn’t just say no. You offered a path to yes, with a time. Managers remember the people who bring a plan with the problem.' },
      {
        check: {
          ask: 'All tests pass except one end-to-end test that fails on Safari. What belongs in your message?',
          replies: [
            'Just “all good” — it’s only one test',
            'The facts, who the failure hurts and how many, and a recommendation',
            'Nothing until it’s fixed',
          ],
          right: 1,
          why: 'Hiding it or going silent both take the decision away from the person who owns it. Facts, risk and a recommendation let them decide well, and on time.',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a go / no-go message, and one phrase you’ll never put in one.',
          example: 'Answer first. Facts with numbers. The risk — who is hurt and how many. Recommendation and next step with a time. Never: “should be fine”.',
        },
      },
      { say: 'Next time: the quality nobody sees until it’s missing — accessibility, private data, and honesty about what you tested.' },
    ],
    recap: [
      'The test pyramid: many fast unit tests, some integration tests, a few end-to-end tests, plus exploratory testing.',
      'Turn a bug into a number of people affected; that turns it into a business decision.',
      'Answer “can we ship?” with the answer first, the facts, the risk and a recommendation.',
      'Never “should be fine”: give facts a manager can check.',
    ],
    words: [
      { term: 'test pyramid', means: 'Many unit tests at the base, fewer integration tests, and a few end-to-end tests on top.' },
      { term: 'integration test', means: 'A test of several parts working together, such as code and a database.' },
      { term: 'end-to-end test', means: 'A test that drives the real app in a real browser, as a customer would (Playwright, Cypress).' },
      { term: 'exploratory testing', means: 'A person using the app freely, trying odd paths to find what no test covers.' },
      { term: 'go / no-go', means: 'The decision whether a release goes out, and the message that recommends one.' },
    ],
    homework: {
      deed: 'Explore one app for 20 minutes and write a go / no-go note on it',
      how: '1. Pick an app or site you use (or one of your own projects). Choose one feature: search, sign-up, a cart before paying.\n2. Spend 20 minutes trying to break it: odd input, the back button, a small phone screen, a second browser. Don’t buy or submit anything real, and don’t try to get past logins or security — use it as a customer would.\n3. Write down what you tried and what you found, with steps.\n4. Write a five-sentence go / no-go note as if you were releasing it tomorrow: answer, facts, risk, recommendation, next step.\n5. Keep the note and your list.',
      link: 'https://martinfowler.com/articles/practical-test-pyramid.html',
    },
  },

  // ───────────────────────────────────────────── 13
  {
    id: 'se202-13',
    title: 'Quality for Everyone',
    minutes: 13,
    goals: [
      'Run the basic accessibility checks: keyboard, alt text, labels, real buttons',
      'Keep real people’s data and secrets out of tests and code',
      'Report honestly what was tested and what was not',
    ],
    steps: [
      {
        say: 'Today: the quality nobody notices until it’s missing. A page can pass every test and still lock people out.',
        board: {
          title: 'Quality for Everyone',
          lines: [
            'SE 202 · On the Job',
            'Accessibility is part of quality',
            'Fake data in tests, never real people’s',
            'Honest reports',
          ],
        },
      },
      { say: 'Your manager has a new request. A customer who is blind wrote in: she can’t join the newsletter with her screen reader. Let’s find out why.' },
      { say: 'Accessibility means people with disabilities can use what you build — people who are blind, who can’t use a mouse, who see low contrast poorly.' },
      {
        say: 'There’s a standard for it, used around the world.',
        board: {
          title: 'The standard: WCAG',
          lines: [
            'WCAG 2.2: the Web Content Accessibility Guidelines',
            'Levels A, AA and AAA — AA is the usual target',
            'In the U.S., courts have applied the ADA to websites',
            'A 2024 U.S. rule: state and local government sites',
            '  must meet WCAG 2.1 AA',
          ],
        },
      },
      {
        say: 'You don’t need to know all of WCAG to catch most problems. Four checks find a lot.',
        board: {
          title: 'Four checks anyone can run',
          lines: [
            'Tab through the page: can you reach and see everything?',
            'Every image has alt text (alt="" if just decoration)',
            'Every input has a <label>, not only a placeholder',
            'Buttons are <button>, links are <a>',
            'Then run Lighthouse or axe for the rest',
          ],
        },
      },
      { say: 'Why a real button? A div with onclick looks like a button, but a keyboard can’t reach it and a screen reader doesn’t call it one.' },
      {
        check: {
          ask: 'A sign-up box has placeholder text “Email” but no label. Who has trouble?',
          replies: [
            'Nobody — the placeholder says what it is',
            'Screen reader users, and anyone who forgets what the box was once they start typing',
            'Only people on phones',
          ],
          right: 1,
          why: 'A placeholder vanishes as you type, and screen readers may not announce it. A <label for="email"> is always there and is read aloud.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the Newsletter Form',
          kind: 'web',
          prompt: 'This newsletter form fails a screen reader user in three ways. Fix all three:\n\n1. Give the logo image alt text: `alt="Crownbound Books"`.\n2. Give the email box a real label: `<label for="email">Email</label>` before the input.\n3. Turn the clickable `div` into a real `<button>` that says `Subscribe`, still calling `join()`.',
          starter: `<!DOCTYPE html>
<html lang="en">
<body>
  <img src="logo.png" width="120">
  <h1>Join our newsletter</h1>
  <input id="email" type="email" placeholder="Email">
  <div class="btn" onclick="join()">Subscribe</div>
  <p id="msg"></p>
  <script>
    function join() {
      document.getElementById('msg').textContent = 'Thanks for joining!';
    }
  </script>
</body>
</html>
`,
          tests: [
            { name: 'the image has alt text', query: 'img[alt="Crownbound Books"]' },
            { name: 'the email box has a label', query: 'label[for="email"]', text: 'Email' },
            { name: 'a real Subscribe button', query: 'button', text: 'Subscribe' },
            { name: 'no clickable div left', uses: '^(?![\\s\\S]*<div[^>]*onclick)' },
            { name: 'the button still calls join()', uses: '<button[^>]*onclick="join\\(\\)"' },
          ],
          hints: [
            'The image: `<img src="logo.png" width="120" alt="Crownbound Books">`',
            'The label goes just before the input: `<label for="email">Email</label>` — the `for` matches the input’s `id`.',
            'Replace the div with `<button type="button" onclick="join()">Subscribe</button>`.',
          ],
          solution: `<!DOCTYPE html>
<html lang="en">
<body>
  <img src="logo.png" width="120" alt="Crownbound Books">
  <h1>Join our newsletter</h1>
  <label for="email">Email</label>
  <input id="email" type="email" placeholder="you@example.com">
  <button type="button" onclick="join()">Subscribe</button>
  <p id="msg"></p>
  <script>
    function join() {
      document.getElementById('msg').textContent = 'Thanks for joining!';
    }
  </script>
</body>
</html>
`,
          after: 'Press Tab now: you land on the box, then the button, and Enter works. A screen reader says “Email, edit text” and “Subscribe, button”.',
        },
      },
      { say: 'Lighthouse and axe catch more: low color contrast, a missing page language, tiny tap targets. But tools find only part of it. People still test.' },
      { say: 'Then tell the customer: what was wrong, that it’s fixed, and thank her. She did your team a favor by writing in.' },
      { say: 'Second part of quality nobody sees: the data in your tests. Never copy real customers into a test file. Tests end up in repos, logs and laptops.' },
      {
        say: 'Professionals make fake data instead.',
        board: {
          title: 'Test data, done safely',
          lines: [
            'Made-up people: “Test User”, test@example.com',
            'example.com is reserved for examples — it’s nobody’s',
            'Never copy production data into tests',
            'Never commit passwords or API keys — use .env, kept out',
            'Found a real secret in git? Revoke it, then remove it',
          ],
        },
      },
      { say: 'Last, honesty. A test report says what you tested and what you didn’t. “Not tested on Android” is a fine sentence. Pretending otherwise isn’t.' },
      { say: 'Faking a result — skipping a check and reporting it passed — is how planes, cars and medical devices have failed. In software it’s a firing matter.' },
      {
        check: {
          ask: 'You need realistic users for a test. Which is right?',
          replies: [
            'Export ten real customers from the database',
            'Make up users with test@example.com addresses',
            'Use your friends’ real emails',
          ],
          right: 1,
          why: 'Made-up data protects real people, and example.com addresses can never reach anyone’s inbox. Real data in tests leaks sooner or later.',
        },
      },
      {
        note: {
          prompt: 'Write your own quality checklist for a web page: four accessibility checks, one rule for test data, and one for reporting.',
          example: 'Tab through it. Alt text on images. Labels on inputs. Real buttons. Then Lighthouse. Data: made-up users at example.com only. Report: say what I didn’t test.',
        },
      },
      { say: 'That’s the on-the-job unit. Next lesson starts your project: a real test suite on code of your own, with CI, to keep and to show.' },
    ],
    recap: [
      'Accessibility is part of quality: WCAG 2.2, level AA, is the usual target.',
      'Four quick checks: keyboard, alt text, labels, real buttons — then Lighthouse or axe.',
      'Use made-up test data (example.com), and keep secrets out of code.',
      'An honest report says what was tested and what was not.',
    ],
    words: [
      { term: 'accessibility', means: 'Building so that people with disabilities can use it too.' },
      { term: 'WCAG', means: 'The Web Content Accessibility Guidelines: the world’s standard for accessible web pages.' },
      { term: 'screen reader', means: 'Software that reads the screen aloud, used by people who are blind or have low vision.' },
      { term: 'alt text', means: 'Words in an image’s alt attribute that say what it shows, for those who can’t see it.' },
      { term: 'Lighthouse', means: 'A free audit built into Chrome’s DevTools that scores a page, accessibility included.' },
      { term: 'test data', means: 'Made-up records used in tests, so no real person’s information is exposed.' },
    ],
    homework: {
      deed: 'Run an accessibility check on a page and write up three findings',
      how: '1. Open a web page — one of your own if you have one, or any public page you use — in Chrome.\n2. Press Tab from the top and go through the whole page. Note where you got lost or couldn’t see where you were.\n3. Open DevTools (F12), go to the Lighthouse tab, tick Accessibility, and run it.\n4. Write up three findings: what’s wrong, who it affects, and how to fix it.\n5. If it’s your page, fix one and run Lighthouse again. If it isn’t, you may send the findings politely through the site’s feedback form.',
      link: 'https://www.w3.org/WAI/test-evaluate/preliminary/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────── 14
  {
    id: 'se202-14',
    title: 'Plan a Test Suite for Your Own Code',
    minutes: 13,
    goals: [
      'Choose a small piece of your own code worth testing, and what “done” means',
      'Write a one-page test plan: normal cases, edges, bad input, and what you won’t test',
      'Put the riskiest cases first',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and it’s yours to keep: a real test suite on code you wrote, running in CI, published on GitHub.',
        board: {
          title: 'Plan a Test Suite for Your Own Code',
          lines: [
            'SE 202 · Your Project, step 1 of 4',
            'Pick the code',
            'Write the test plan: one page',
            'Riskiest cases first',
          ],
        },
      },
      {
        say: 'Here’s the road.',
        board: {
          title: 'The project, in four steps',
          lines: [
            '14 · Plan it: TEST-PLAN.md',
            '15 · Build it: Vitest, from the plan',
            '16 · Check it: coverage, mutants, a review — then improve',
            '17 · Finish it: CI, a README, your résumé line',
          ],
        },
      },
      { say: 'It all runs on your own computer with Node, and on GitHub for free. Nothing to buy. You’ll use every habit from this class.' },
      {
        say: 'First, pick the code. Choose well and the rest is easy.',
        board: {
          title: 'Good code to test',
          lines: [
            'Yours: from another class, or a tool you really use',
            'Logic, not looks: math, rules, text — little screen code',
            'Two to five functions, in one file',
            'Rules you can state: “free shipping from $50”',
            'No code? Write a small one: a bill splitter, a grader',
          ],
        },
      },
      { say: 'Logic is where tests pay off most. A function that works out a tip, a due date or a grade can be tested in milliseconds, with no browser at all.' },
      {
        check: {
          ask: 'Which is the best first project for a test suite?',
          replies: [
            'The whole look of a website',
            'A file of functions that split bills and round to the cent',
            'Code that sends real emails',
          ],
          right: 1,
          why: 'Pure logic with clear rules is quick to test and full of edge cases. Screens and emails need slower tools and fakes — a good second project.',
        },
      },
      { say: 'Second, the plan. One page called TEST-PLAN.md, next to the code. Writing it takes twenty minutes and saves hours of aimless testing.' },
      {
        say: 'Here’s the shape, for a grade calculator we’ll use as our example in class.',
        board: {
          title: 'TEST-PLAN.md',
          code: `# Test plan: gradeFor(score)
Rules: 90+ A, 80+ B, 70+ C, 60+ D, else F
Normal:  95 → A, 85 → B, 72 → C
Edges:   90 → A, 89.9 → B, 0 → F, 100 → A
Bad:     -1, 101, '85', NaN → throws
Not testing: the page that shows it
Riskiest first: the boundaries`,
        },
      },
      { say: 'Every line is input, arrow, expected answer. That’s already a test, waiting to be typed. And “Not testing” is honest about the limits.' },
      { say: 'Where does the risk live? Ask what would hurt someone if it were wrong. A B shown as a C on a transcript would. Those cases go first.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Test Plan',
          kind: 'write',
          prompt: 'Write a test plan for `gradeFor(score)`: 90 and up is A, 80 B, 70 C, 60 D, below 60 F; anything that isn’t a number from 0 to 100 throws an error. Give normal cases, edge cases and bad input — each as input → expected — then say what you are not testing and which cases are riskiest.',
          starter: 'Test that it works.',
          tests: [
            { name: 'between 60 and 220 words', words: [60, 220] },
            { name: 'has normal cases', uses: '\\bnormal\\b', flags: 'i' },
            { name: 'has edge or boundary cases', uses: '\\b(?:edge|boundary|boundaries)\\b', flags: 'i' },
            { name: 'has bad input', uses: '\\b(?:bad input|invalid|throws?|error)\\b', flags: 'i' },
            { name: 'at least six cases written input → expected', count: '→|->', min: 6 },
            { name: 'tests right on the A line', uses: '\\b90\\b' },
            { name: 'tests just under it', uses: '\\b89(?:\\.\\d+)?\\b' },
            { name: 'says what it won’t test', uses: 'not testing|not tested|out of scope|won.t test', flags: 'i' },
            { name: 'says what is riskiest', uses: '\\brisk', flags: 'i' },
          ],
          hints: [
            'Start with three normal cases, one line each: “Normal: 95 → A, 85 → B, 72 → C”.',
            'Edges sit on the lines between grades: 90 → A and 89.9 → B, the same at 80, 70 and 60, plus 0 and 100. Bad input: -1, 101, \'85\' as text, NaN → throws.',
            'End with “Not testing: …” (the page that shows the grade, rounding done elsewhere) and “Riskiest: …” (the boundaries, because a wrong letter there goes on a transcript).',
          ],
          solution: '# Test plan: gradeFor(score)\n\nRules: 90 and up is A, 80 B, 70 C, 60 D, below 60 F. Not a number from 0 to 100: throws.\n\nNormal: 95 → A, 85 → B, 72 → C, 65 → D, 40 → F.\n\nEdge cases (boundaries): 90 → A, 89.9 → B, 80 → B, 79.9 → C, 70 → C, 60 → D, 59.9 → F, 0 → F, 100 → A.\n\nBad input: -1 → throws, 101 → throws, \'85\' (text) → throws, NaN → throws.\n\nNot testing: the page that shows the grade, and how scores are rounded before they reach this function.\n\nRiskiest first: the boundaries, because one wrong comparison puts the wrong letter on a transcript.',
          review: 'A good plan states the rules, lists normal cases, puts edge cases on both sides of every grade line (90 and 89.9, and so on) plus 0 and 100, covers bad input (out of range, text, NaN), says honestly what is out of scope, and names the riskiest cases.',
          after: 'Every line of that is a test waiting to be typed. Next lesson, you type them.',
        },
      },
      { say: 'Notice how many cases sit on the lines between grades. That’s your edge-case checklist from lesson two, doing its job in a plan.' },
      { say: 'Keep the plan short and alive. When a bug turns up later, add its case to the plan along with its regression test.' },
      {
        check: {
          ask: 'Why write “Not testing: …” in a test plan?',
          replies: [
            'To make the plan look longer',
            'So everyone knows the limits, and nobody assumes something was checked that wasn’t',
            'Because those parts never have bugs',
          ],
          right: 1,
          why: 'An honest plan says where the safety net ends. A reader then knows what still needs another test, another tool or a person.',
        },
      },
      {
        note: {
          prompt: 'Name the code you’ll test for your project, and write its rules in three or four plain sentences.',
          example: 'My bill splitter, split.js. It splits a total in cents among people. Shares differ by at most a cent. The shares always add back to the total. Zero people throws.',
        },
      },
      { say: 'Your homework is the real plan, for your own code. Next time we turn it into a suite with Vitest — the same tool many companies use.' },
    ],
    recap: [
      'Pick a small piece of your own logic: two to five functions with rules you can state.',
      'A test plan lists normal cases, edges and bad input, each as input → expected.',
      'Say what you won’t test, and put the riskiest cases first.',
      'The plan lives next to the code, as TEST-PLAN.md.',
    ],
    words: [
      { term: 'test plan', means: 'A short document saying what will be tested, with which cases, and what will not.' },
      { term: 'test case', means: 'One input and the answer it should give, such as 89.9 → B.' },
      { term: 'scope', means: 'What a piece of work covers — and, just as important, what it leaves out.' },
      { term: 'risk', means: 'How likely a thing is to go wrong, times how much it would hurt if it did.' },
    ],
    homework: {
      deed: 'Choose my project code and write its TEST-PLAN.md',
      how: '1. Choose the code: two to five functions of yours in one file (from another class, or a tool you use). No code yet? Write a small bill splitter or grade calculator first.\n2. Make a folder for the project and put the file in it.\n3. Write TEST-PLAN.md next to it: the rules in plain words; normal cases; edge cases; bad input — each as input → expected.\n4. Add “Not testing:” and “Riskiest first:”.\n5. Aim for at least twelve cases. If you use git, commit it: git commit -m "Add test plan".',
      link: 'https://www.atlassian.com/continuous-delivery/software-testing/types-of-software-testing',
    },
  },

  // ───────────────────────────────────────────── 15
  {
    id: 'se202-15',
    title: 'Build the Suite with Vitest',
    minutes: 14,
    goals: [
      'Set up Vitest in a Node project and run it with npm test',
      'Turn a test plan into tests, using a table for many similar cases',
      'Let the tests find the bugs in the code — and fix the code, not the tests',
    ],
    steps: [
      {
        say: 'Step two: build it. Today your plan becomes real tests, with a real tool — Vitest — the same way a company project does it.',
        board: {
          title: 'Build the Suite with Vitest',
          lines: [
            'SE 202 · Your Project, step 2 of 4',
            'Install Vitest, add npm test',
            'Type the plan in as tests',
            'Red → fix the code → green',
          ],
        },
      },
      { say: 'Why Vitest? It’s fast, free, works with modern JavaScript out of the box, and its tests look just like Jest’s. Learn one and you know both.' },
      {
        say: 'Setting up takes three commands and one edit. Do it in your project folder.',
        board: {
          title: 'Setup',
          code: `npm init -y
npm install -D vitest

// package.json: add these two
"type": "module",
"scripts": { "test": "vitest run" }

npm test`,
        },
      },
      { say: 'npm install -D saves Vitest as a dev dependency: a tool for building, not part of what users run. vitest run runs once; plain vitest keeps watching.' },
      {
        say: 'Your code exports its functions. The test file imports them, with test and expect from Vitest. No kit needed — this is the real thing.',
        board: {
          title: 'grade.test.js',
          code: `import { describe, test, expect } from 'vitest';
import { gradeFor } from './grade.js';

describe('gradeFor', () => {
  test('95 is an A', () => {
    expect(gradeFor(95)).toBe('A');
  });
  test('-1 throws', () => {
    expect(() => gradeFor(-1)).toThrow();
  });
});`,
        },
      },
      { say: 'describe groups the tests for one function. Vitest finds any file ending in .test.js, runs it, and prints a tick or a cross for each test.' },
      {
        check: {
          ask: 'You add Vitest to a project. What does npm test run?',
          replies: [
            'Whatever the "test" script in package.json says — here, vitest run',
            'Every .js file in the folder',
            'Nothing until you install Jest too',
          ],
          right: 0,
          why: 'npm test runs the "test" script. Set it to vitest run, and CI, teammates and future you all run the tests the same way.',
        },
      },
      {
        say: 'Your plan has many cases of the same shape. Don’t copy a test twenty times. Use a table.',
        board: {
          title: 'A table of cases: test.each',
          code: `test.each([
  [90, 'A'],
  [89.9, 'B'],
  [80, 'B'],
  [59.9, 'F'],
])('%s is %s', (score, letter) => {
  expect(gradeFor(score)).toBe(letter);
});`,
        },
      },
      { say: 'Each row becomes its own test, with its own name in the report. Adding a case is one new line. Jest has test.each too.' },
      { pause: PAUSE },
      { say: 'Your turn, on the slate. The cases from the plan are in a table, run by a loop — the same idea as test.each. Make gradeFor pass them.' },
      {
        code: {
          title: 'From Plan to Passing Suite',
          kind: 'js',
          prompt: 'The cases are typed in from the plan, and the loop turns each into a test. Write `gradeFor(score)` so they all pass: 90 and up `A`, 80 `B`, 70 `C`, 60 `D`, below 60 `F`.\n\nAnything that isn’t a number from 0 to 100 — text, `NaN`, -1, 101 — throws `score must be 0 to 100`. Then add two tests with exactly these names: `a score over 100 throws` and `text throws`.',
          starter: `${KIT_FULL}

function gradeFor(score) {
  if (score > 90) return 'A';
  if (score > 80) return 'B';
  if (score > 70) return 'C';
  if (score > 60) return 'D';
  return 'F';
}

// the plan's cases, as a table
const CASES = [
  [95, 'A'], [90, 'A'], [100, 'A'], [89.9, 'B'], [80, 'B'],
  [70, 'C'], [60, 'D'], [59.9, 'F'], [0, 'F'],
];
for (const [score, letter] of CASES) {
  test(score + ' is ' + letter, () => {
    expect(gradeFor(score)).toBe(letter);
  });
}

// your two tests of bad input
`,
          tests: [
            { name: 'every case passes, and both bad-input tests', logs: ['PASS 95 is A', 'PASS 90 is A', 'PASS 100 is A', 'PASS 89.9 is B', 'PASS 80 is B', 'PASS 70 is C', 'PASS 60 is D', 'PASS 59.9 is F', 'PASS 0 is F', 'PASS a score over 100 throws', 'PASS text throws'] },
            { name: '79.9 is C', run: 'gradeFor(79.9)', expect: 'C' },
            { name: '-1 throws the right message', run: "(() => { try { gradeFor(-1); return 'no error'; } catch (e) { return e.message; } })()", expect: 'score must be 0 to 100' },
            { name: 'NaN throws too', run: "(() => { try { gradeFor(NaN); return 'no error'; } catch (e) { return e.message; } })()", expect: 'score must be 0 to 100' },
            { name: '"85" as text throws', run: "(() => { try { gradeFor('85'); return 'no error'; } catch (e) { return e.message; } })()", expect: 'score must be 0 to 100' },
          ],
          hints: [
            'Run it first. 90, 80, 70 and 60 fail: the rule says “and up”, so every > should be >=.',
            'Bad input first, at the top: `if (typeof score !== \'number\' || !(score >= 0 && score <= 100)) { throw new Error(\'score must be 0 to 100\'); }` — the !( … ) form catches NaN too.',
            'The tests: `test(\'a score over 100 throws\', () => { expect(() => gradeFor(101)).toThrow(\'0 to 100\'); });` and the same with `gradeFor(\'85\')` for `text throws`.',
          ],
          solution: `${KIT_FULL}

function gradeFor(score) {
  if (typeof score !== 'number' || !(score >= 0 && score <= 100)) {
    throw new Error('score must be 0 to 100');
  }
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

// the plan's cases, as a table
const CASES = [
  [95, 'A'], [90, 'A'], [100, 'A'], [89.9, 'B'], [80, 'B'],
  [70, 'C'], [60, 'D'], [59.9, 'F'], [0, 'F'],
];
for (const [score, letter] of CASES) {
  test(score + ' is ' + letter, () => {
    expect(gradeFor(score)).toBe(letter);
  });
}

test('a score over 100 throws', () => {
  expect(() => gradeFor(101)).toThrow('0 to 100');
});

test('text throws', () => {
  expect(() => gradeFor('85')).toThrow('0 to 100');
});
`,
          after: 'Four boundary bugs, found by the plan before any student saw a wrong grade. That’s the payoff of planning first.',
        },
      },
      { say: 'Why !(score >= 0 && score <= 100) and not score < 0 || score > 100? Because NaN fails every comparison. Only the first form catches it.' },
      { say: 'When a test fails on your own project, ask first: is the code wrong, or is the plan? Fix whichever is wrong — and never bend a test to match a bug.' },
      {
        check: {
          ask: 'A boundary test fails: gradeFor(90) gives B. Your plan says A, and so does the syllabus. What do you change?',
          replies: ['The test, to expect B', 'The code: > should be >=', 'Delete the test'],
          right: 1,
          why: 'The rule says 90 and up is an A, so the test is right and the code is wrong. Changing the test would make the bug official.',
        },
      },
      {
        explain: {
          ask: 'Explain how you set up Vitest in a project and turn a test plan into tests.',
          look: ['npm install -D vitest', 'test script', '.test.js', 'import', 'test.each'],
          model: 'Run npm install -D vitest, add "test": "vitest run" to package.json, and export the functions from the code. In a file ending .test.js, import test and expect from vitest and the functions from the code, and type each case in the plan as a test; many similar cases go in a test.each table. Then npm test runs them all.',
        },
      },
      { say: 'Homework: build the real suite for your project. Next time we check it the way a reviewer would, and make it better.' },
    ],
    recap: [
      'npm install -D vitest, then "test": "vitest run" in package.json; npm test runs it.',
      'Test files end in .test.js and import test, expect and describe from vitest.',
      'Many similar cases go in a table with test.each — one line per case.',
      'When a test fails, fix whichever is wrong — usually the code, never a test bent to fit a bug.',
    ],
    words: [
      { term: 'Vitest', means: 'A fast, free JavaScript test runner whose tests look like Jest’s.' },
      { term: 'dev dependency', means: 'A package used to build or test the code, not by people using it (npm install -D).' },
      { term: 'describe', means: 'Groups related tests under one name in Jest and Vitest.' },
      { term: 'test.each', means: 'Runs the same test for every row of a table of inputs and answers.' },
      { term: 'watch mode', means: 'The test runner re-runs the tests every time you save a file.' },
    ],
    homework: {
      deed: 'Build my project’s Vitest suite from my test plan and get it green',
      how: '1. In your project folder: npm init -y, then npm install -D vitest.\n2. In package.json add "type": "module" and the script "test": "vitest run". Make sure your code exports its functions.\n3. Make a file ending .test.js. Type in every case from TEST-PLAN.md — use test.each for tables.\n4. Run npm test. For each red test, decide: is the code wrong or the plan? Fix it.\n5. Stop when it’s green with at least twelve tests. Screenshot the result, and commit if you use git.',
      link: 'https://vitest.dev/guide/',
    },
  },

  // ───────────────────────────────────────────── 16
  {
    id: 'se202-16',
    title: 'Check Your Suite and Make It Better',
    minutes: 14,
    goals: [
      'Measure your suite with coverage and a few hand-made mutants',
      'Refactor the code with the tests as a safety net',
      'Get a review of your tests and act on it',
    ],
    steps: [
      {
        say: 'Step three: check it and improve it. Your suite is green. Now you find out how good it really is — and make the code better under its protection.',
        board: {
          title: 'Check Your Suite and Make It Better',
          lines: [
            'SE 202 · Your Project, step 3 of 4',
            'Coverage: what never ran',
            'Mutants: what was never checked',
            'Refactor under green · ask for a review',
          ],
        },
      },
      { say: 'You have every tool for this already: coverage and mutants from lesson nine, reviews from lesson five. Today you turn them on your own work.' },
      {
        say: 'Start with coverage. Vitest offers to install its coverage helper the first time.',
        board: {
          title: 'Coverage in Vitest',
          code: `npx vitest run --coverage
// first time: it offers to install
// @vitest/coverage-v8 — say yes

File     | % Stmts | % Branch | Uncovered
grade.js |   100   |   87.5   | 4`,
        },
      },
      { say: 'Read the last column first: lines no test reached, or where a branch was missed. Is each one important? Then it needs a case in the plan.' },
      {
        solve: {
          title: 'Branch coverage',
          prompt: 'Your report says the tests took 14 of the 16 branches in your code (each if has a yes branch and a no branch).\n\nWhat is the branch coverage, in percent?',
          answer: 87.5,
          unit: '%',
          hints: [
            'Branches taken ÷ all branches, times 100.',
            '14 ÷ 16 = 0.875.',
          ],
          solution: '14 ÷ 16 = 0.875, and 0.875 × 100 = 87.5%. Two branches were never taken by any test.',
          after: 'Find those two branches. Often it’s an error path nobody tried on purpose.',
        },
      },
      {
        say: 'Then mutants. Three by hand is enough for a project this size.',
        board: {
          title: 'Three mutants, by hand',
          lines: [
            'Flip one comparison: >= to >',
            'Change one number by one: 90 to 91',
            'Delete one line: the bad-input check',
            'After each: npm test. Red? Caught. Green? Write the test.',
            'Put the code back every time',
          ],
        },
      },
      {
        check: {
          ask: 'You delete your bad-input check and every test still passes. What now?',
          replies: [
            'Nothing — the check wasn’t needed',
            'Add a test that feeds bad input and expects the throw, then restore the check',
            'Lower the coverage target',
          ],
          right: 1,
          why: 'A missed mutant is a missing test. Write the test that would have caught it, see it fail against the mutant, then put the code back and see it pass.',
        },
      },
      { say: 'Now the reward. With a strong suite you can change the code without fear. That’s refactoring — the shape changes, the behavior doesn’t.' },
      {
        say: 'Here’s a common improvement: a chain of ifs turned into a table of rules.',
        board: {
          title: 'Rules as data',
          code: `const GRADES = [
  { min: 90, letter: 'A' },
  { min: 80, letter: 'B' },
  { min: 70, letter: 'C' },
  { min: 60, letter: 'D' },
  { min: 0, letter: 'F' },
];
// in gradeFor:
return GRADES.find((g) => score >= g.min)
  .letter;`,
        },
      },
      { say: 'Now changing a grade line is a change to one number, in one place. And find stops at the first row that matches, so the order matters.' },
      { say: 'The plan: one small step, then npm test. Another small step, npm test again. If it goes red, you know exactly which step did it.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Refactor Under Green',
          kind: 'js',
          prompt: 'This `gradeFor` works, and the tests prove it — but it’s nested five deep. Refactor it: keep the bad-input check, put the grade lines in a `GRADES` table (A, B, C, D, F, highest first), and find the letter with `GRADES.find`.\n\nRun the tests after each change. They must stay green the whole way. Remove the `letter` variable.',
          starter: `${KIT_FULL}

function gradeFor(score) {
  let letter;
  if (typeof score === 'number' && score >= 0 && score <= 100) {
    if (score >= 90) {
      letter = 'A';
    } else {
      if (score >= 80) {
        letter = 'B';
      } else {
        if (score >= 70) {
          letter = 'C';
        } else {
          if (score >= 60) {
            letter = 'D';
          } else {
            letter = 'F';
          }
        }
      }
    }
  } else {
    throw new Error('score must be 0 to 100');
  }
  return letter;
}

// the safety net
const CASES = [[90, 'A'], [89.9, 'B'], [80, 'B'], [70, 'C'], [60, 'D'], [59.9, 'F'], [0, 'F']];
for (const [score, letter] of CASES) {
  test(score + ' is ' + letter, () => {
    expect(gradeFor(score)).toBe(letter);
  });
}
test('101 throws', () => {
  expect(() => gradeFor(101)).toThrow('0 to 100');
});
`,
          tests: [
            { name: 'the safety net stays green', logs: ['PASS 90 is A', 'PASS 89.9 is B', 'PASS 80 is B', 'PASS 70 is C', 'PASS 60 is D', 'PASS 59.9 is F', 'PASS 0 is F', 'PASS 101 throws'] },
            { name: 'a GRADES table, highest first', run: 'GRADES.map((g) => g.letter)', expect: ['A', 'B', 'C', 'D', 'F'] },
            { name: 'NaN still throws', run: "(() => { try { gradeFor(NaN); return 'no error'; } catch (e) { return e.message; } })()", expect: 'score must be 0 to 100' },
            { name: '100 is still an A', run: 'gradeFor(100)', expect: 'A' },
            { name: 'it uses GRADES.find', uses: 'GRADES\\.find\\(' },
            { name: 'the letter variable is gone', uses: '^(?![\\s\\S]*\\blet\\s+letter\\b)' },
          ],
          hints: [
            'Above the function: `const GRADES = [{ min: 90, letter: \'A\' }, { min: 80, letter: \'B\' }, { min: 70, letter: \'C\' }, { min: 60, letter: \'D\' }, { min: 0, letter: \'F\' }];`',
            'Turn the outer if into a guard at the top: `if (typeof score !== \'number\' || !(score >= 0 && score <= 100)) { throw new Error(\'score must be 0 to 100\'); }`',
            'Then the whole rest of the function is one line: `return GRADES.find((g) => score >= g.min).letter;`',
          ],
          solution: `${KIT_FULL}

const GRADES = [
  { min: 90, letter: 'A' },
  { min: 80, letter: 'B' },
  { min: 70, letter: 'C' },
  { min: 60, letter: 'D' },
  { min: 0, letter: 'F' },
];

function gradeFor(score) {
  if (typeof score !== 'number' || !(score >= 0 && score <= 100)) {
    throw new Error('score must be 0 to 100');
  }
  return GRADES.find((g) => score >= g.min).letter;
}

// the safety net
const CASES = [[90, 'A'], [89.9, 'B'], [80, 'B'], [70, 'C'], [60, 'D'], [59.9, 'F'], [0, 'F']];
for (const [score, letter] of CASES) {
  test(score + ' is ' + letter, () => {
    expect(gradeFor(score)).toBe(letter);
  });
}
test('101 throws', () => {
  expect(() => gradeFor(101)).toThrow('0 to 100');
});
`,
          after: 'A twenty-five-line function became a small table and three lines, and the tests never went red. That’s what tests are for: change without fear.',
        },
      },
      { say: 'Last, another pair of eyes. Ask a friend, classmate or coworker to read your tests for ten minutes: “What case did I miss?”' },
      { say: 'Use your review rules from lesson five, in reverse: thank them, answer every comment, and turn each good one into a test or a fix.' },
      {
        check: {
          ask: 'Halfway through a refactor, a test goes red. What’s the professional move?',
          replies: [
            'Keep going and fix it all at the end',
            'Stop, undo the last small step or fix it, and get back to green',
            'Update the test to match the new answer',
          ],
          right: 1,
          why: 'Refactoring means behavior doesn’t change, so red means you broke something in the last step. Small steps make it easy to find and undo.',
        },
      },
      {
        note: {
          prompt: 'Write a short log of today’s check: your coverage number, your three mutants (caught or missed), and one change you made because of them.',
          example: 'Lines 100%, branches 87.5%. Mutants: >= to > caught; 90 to 91 caught; deleting the NaN check missed — added a NaN test. Refactored to a GRADES table, still green.',
        },
      },
      { say: 'Next time, the last lesson: we finish it, put it on GitHub with CI, and learn to talk about it in an interview.' },
    ],
    recap: [
      'Coverage shows code no test ran; open the uncovered lines and decide which matter.',
      'Three hand-made mutants test your tests; every miss becomes a new test.',
      'Refactor in small steps under green tests; red means undo the last step.',
      'Ask someone to review your tests, and turn good comments into tests or fixes.',
    ],
    words: [
      { term: '@vitest/coverage-v8', means: 'The package that lets Vitest measure coverage, using the V8 engine inside Node.' },
      { term: 'uncovered line', means: 'A line of code that no test ran.' },
      { term: 'refactor', means: 'Change the shape of code without changing what it does.' },
      { term: 'table-driven code', means: 'Rules kept as data in a table and looked up, instead of a long chain of ifs.' },
      { term: 'safety net', means: 'The tests that tell you at once if a change broke something.' },
    ],
    homework: {
      deed: 'Check my project with coverage and three mutants, fill the gaps, refactor once',
      how: '1. In your project, run npx vitest run --coverage (say yes to installing @vitest/coverage-v8). Note the numbers and the uncovered lines.\n2. Add a test for each uncovered line that matters.\n3. Make three mutants by hand, one at a time. Run npm test after each and note caught or missed. Add a test for each miss. Put the code back.\n4. Refactor one thing (a name, a long function, an if-chain) in small steps, running npm test after each.\n5. Ask one person to read your tests, and act on what they say. Keep a short log of it all.',
      link: 'https://vitest.dev/guide/coverage',
    },
  },

  // ───────────────────────────────────────────── 17
  {
    id: 'se202-17',
    title: 'Finish, Publish and Talk About It',
    minutes: 14,
    goals: [
      'Publish your project on GitHub with CI running its tests and a README that shows how',
      'Describe the project in one honest résumé line',
      'Answer “How do you make sure your code works?” in an interview',
    ],
    steps: [
      {
        say: 'Last step, and the last lesson of the class. You finish the project, put it where others can see it, and learn to talk about it.',
        board: {
          title: 'Finish, Publish and Talk About It',
          lines: [
            'SE 202 · Your Project, step 4 of 4',
            'GitHub + CI: green on every push',
            'A README that says how to run the tests',
            'A résumé line and an interview answer',
          ],
        },
      },
      { say: 'Finished means a stranger could clone your repo, run npm install and npm test, and see green. Let’s make that true.' },
      {
        say: 'First, the workflow from lesson eleven, in .github/workflows/test.yml. Push it, and every change is tested. Then the README.',
        board: {
          title: 'README.md: the testing part',
          code: `# Grade calculator
![tests](https://github.com/YOU/grades/
  actions/workflows/test.yml/badge.svg)

## Running the tests
npm install
npm test

42 tests: normal cases, every grade
boundary, and bad input. See TEST-PLAN.md.`,
        },
      },
      { say: 'The badge is a small picture GitHub draws: green “passing” or red “failing”, live. In your README it’s one line; the board splits it to fit.' },
      { say: 'Put the numbers in: how many tests, what they cover. Specific beats impressive. Anyone reading can check it — and that’s the point.' },
      {
        check: {
          ask: 'What makes a project “finished” for someone looking at your GitHub?',
          replies: [
            'It has many files',
            'A stranger can clone it, run npm install and npm test, and see green — the README says how',
            'It has a logo',
          ],
          right: 1,
          why: 'A reviewer can trust what they can run. A clear README and a green CI badge prove the tests are real and pass.',
        },
      },
      {
        say: 'Now the résumé line. One line, starting with a verb, with a number in it.',
        board: {
          title: 'A résumé line',
          lines: [
            '✗ “Expert in software testing.”',
            '✓ “Built a 42-test Vitest suite for a grade calculator,',
            '   run by GitHub Actions on every push; its boundary',
            '   tests caught and fixed 4 bugs.”',
            'Verb · what · tool · number · result',
          ],
        },
      },
      { say: 'The bad one is a claim nobody can check. The good one says what you did, with what, how much, and what came of it. And it’s all true.' },
      {
        say: 'Interviewers often ask: how do you make sure your code works? Here’s a shape for the answer.',
        board: {
          title: '“How do you make sure your code works?”',
          lines: [
            'The habit: plan the cases, edges first, then test',
            'The tools: Vitest or Jest, CI on every push',
            'A real example: the bug your tests caught',
            'The limit you know: what tests can’t tell you',
          ],
        },
      },
      { say: 'The example is what they remember. “My boundary test showed 90 came out as a B” is worth more than any list of tools.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Your Résumé Line and Interview Answer',
          kind: 'write',
          prompt: 'Write two things about your project (or the grade calculator, if yours isn’t done yet). First, one résumé line: a verb, the tool, a number of tests and a result. Then a blank line, and your answer to “How do you make sure your code works?” — the habit, the tools, a real bug the tests caught, and one limit.',
          starter: 'Testing expert. I always test everything and my code has no bugs.',
          tests: [
            { name: 'between 60 and 180 words', words: [60, 180] },
            { name: 'two parts: the line and the answer', paragraphs: [2, 4] },
            { name: 'names the test tool', uses: '\\b(?:Vitest|Jest)\\b' },
            { name: 'gives a number of tests', uses: '\\b\\d+[- ]tests?\\b', flags: 'i' },
            { name: 'mentions CI', uses: '\\bCI\\b|GitHub Actions' },
            { name: 'mentions edge cases or boundaries', uses: 'edge case|boundar', flags: 'i' },
            { name: 'tells of a real bug the tests caught', uses: '\\bbugs?\\b', flags: 'i' },
            { name: 'no empty claims', lacks: '\\b(?:expert|guru|ninja|rockstar|world-class|no bugs)\\b', flags: 'i' },
          ],
          hints: [
            'The résumé line: “Built a 42-test Vitest suite for my grade calculator, run by GitHub Actions on every push; it caught 4 boundary bugs.”',
            'The answer, part one: “I write a short test plan first, with the edge cases — the boundaries and bad input — then turn it into tests with Vitest, and CI runs them on every push.”',
            'Part two: a real bug (“90 came out as a B, because I’d written > instead of >=”), and a limit (“tests show the bugs I thought of, so I also mutate the code and ask for reviews”).',
          ],
          solution: 'Built a 42-test Vitest suite for my grade calculator, run by GitHub Actions on every push; its boundary tests caught 4 bugs before release.\n\nI start with a short test plan: normal cases, the edge cases on every boundary, and bad input. Then I turn it into tests with Vitest, and CI runs them on every push, so nothing merges on red. On my grade calculator, the boundary tests caught a real bug: a score of 90 came out as a B, because I had written > instead of >=. Tests only check what I thought of, so I also break the code on purpose to test my tests, and I ask someone to review them.',
          review: 'A strong résumé line starts with a verb and names the tool, a number of tests and a result. A strong answer gives the habit (plan, edge cases first), the tools (Vitest or Jest, CI), one specific bug the tests caught, and an honest limit of testing. It makes no claims that can’t be checked.',
          after: 'Say that answer out loud three times this week. In an interview it will come out calm, and true.',
        },
      },
      { say: 'What to learn next? End-to-end tests with Playwright, on a page of your own. In SE 301 you’ll review and be reviewed on a real team.' },
      { say: 'Some testers also earn the ISTQB Foundation certificate. It’s a paid exam, optional, and well known in QA jobs. Your GitHub is the free proof.' },
      {
        check: {
          ask: 'An interviewer asks how you test. Which answer lands best?',
          replies: [
            '“I test everything thoroughly.”',
            '“I plan edge cases, test with Vitest and CI; a boundary test once caught 90 as a B.”',
            '“I don’t need to. My code works.”',
          ],
          right: 1,
          why: 'It shows the habit, the tools and a real example. “Thoroughly” is a claim; a story about a bug you caught is evidence.',
        },
      },
      {
        explain: {
          ask: 'Explain what you built in this project and why a team would value someone who can do it.',
          look: ['test plan', 'Vitest', 'CI', 'edge cases', 'bug'],
          model: 'I planned the test cases for my own code, edges and bad input first, built a Vitest suite from the plan, checked it with coverage and mutants, refactored under green tests, and put it on GitHub with CI running every test on every push. A team values that because it catches bugs before customers do and lets everyone change code without fear.',
        },
      },
      { say: 'That’s SE 202. You came in testing by eye. You leave with plans, suites, CI and honest reports. Thank you — go ship things people can trust.' },
    ],
    recap: [
      'Finished means a stranger can clone it, run npm test and see green, with a README that says how.',
      'A résumé line: a verb, the tool, a number and a result — all true.',
      'Answer “how do you test?” with your habit, your tools, a real bug caught and a limit.',
      'Next: Playwright for end-to-end tests, and SE 301 for teamwork.',
    ],
    words: [
      { term: 'README', means: 'The front page of a repository: what it is, how to run it, how to test it.' },
      { term: 'status badge', means: 'A small live image in a README that shows whether the CI tests pass.' },
      { term: 'portfolio', means: 'The real work you show to employers, such as projects on GitHub.' },
      { term: 'Playwright', means: 'A free tool for end-to-end tests that drives a real browser.' },
      { term: 'ISTQB', means: 'A widely known (and paid, optional) certification for software testers.' },
    ],
    homework: {
      deed: 'Publish my tested project with CI and a README; write my résumé line',
      how: '1. Put your project on GitHub (a public repo, so Actions is free). Add .github/workflows/test.yml from lesson eleven and push. Wait for green.\n2. Write README.md: what it does, the status badge, “Running the tests” (npm install, npm test), how many tests and what they cover, and a link to TEST-PLAN.md.\n3. Check it like a stranger: clone it into a new folder, run npm install and npm test.\n4. Write your résumé line and add it to your résumé or LinkedIn projects.\n5. Record yourself on your phone answering “How do you make sure your code works?” in under two minutes. Keep the recording.',
      link: 'https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/monitoring-workflows/adding-a-workflow-status-badge',
    },
  },
];

export const EXAM = [
  { ask: '`expect(sortNames([\'b\', \'a\'])).toBe([\'a\', \'b\'])` fails, though sortNames works. Why?', replies: ['sortNames must return a string for toBe', 'toBe only works inside a describe block', 'toBe asks if it is the very same array; toEqual compares contents', 'The test is missing its arrange step'], right: 2, why: 'toBe compares with ===, and two arrays are never the same one. toEqual checks what is inside them.' },
  { ask: 'A test named “works” calls applyDiscount three times with different inputs and checks all three. What would improve it most?', replies: ['Split it into tests that each act once, named for what they check', 'Add more calls to the same test', 'Take out the assertions so it never fails', 'Rename it to “works well”'], right: 0, why: 'Arrange, act once, assert. One case per test, with a clear name, tells you exactly what broke when one fails.' },
  { ask: 'isAdult(age) should be true from 18 on. The code says `age > 18`. Which test catches the bug?', replies: ['isAdult(30) is true', 'isAdult(10) is false', 'isAdult(-1) is false', 'isAdult(18) is true'], right: 3, why: 'At exactly 18, age > 18 is false. Only a test at the boundary itself shows the off-by-one bug.' },
  { ask: 'In TDD you write a test for a new rule, and it passes at once, before you change any code. What does that tell you?', replies: ['The code is finished, so move on', 'The test may not check what you think, or the rule already exists', 'TDD has worked exactly as planned', 'You should delete the other tests'], right: 1, why: 'A new test should go red first. If it is green at once, it may check nothing, or the code already did this.' },
  { ask: 'Red, green, refactor: at the green step, what code should you write?', replies: ['The full feature, with every rule you can foresee', 'The simplest code that makes the failing test pass', 'No code; the next test will need it', 'A cleanup of the code that was already there'], right: 1, why: 'Green is the simplest code that passes. The next test pulls in the next rule, and cleanup is the refactor step.' },
  { ask: 'A bug report says `total([\'2\', \'3\'])` gives \'23\' instead of 5. What is the best first step?', replies: ['Change the code until it looks right', 'Ask the user to stop typing numbers as text', 'Rewrite total from scratch', 'Write a failing test with that exact input, then fix the code'], right: 3, why: 'A failing test reproduces the bug, proves the fix when it turns green, and stays as a regression test.' },
  { ask: 'After your fix, the new test passes but an older test now fails. What do you do?', replies: ['Find out why: the fix may break what the old test guards', 'Delete the old test, since the new one passes', 'Change the old test’s expected value to match', 'Commit now and look at it next week'], right: 0, why: 'Fix the code, not the test. A red old test is telling you the change broke something that used to work.' },
  { ask: 'Which job is best left to a tool like ESLint rather than a human reviewer?', replies: ['Judging whether the feature solves the user’s problem', 'Deciding whether the tests cover the edge cases', 'Flagging a variable that is declared but never used', 'Spotting a business rule that was misread'], right: 2, why: 'Linters catch mechanical slips like unused variables, so people can spend their review on meaning and correctness.' },
  { ask: '`function addTag(list, tag) { list.push(tag); return list; }` Two tests call it on the same `base` array. What surprise can follow?', replies: ['push returns a new array each time', 'The second call throws an error', 'tag is turned into a number', 'base itself is changed, so the second test sees the first tag'], right: 3, why: 'push mutates the array in place. Both tests hold the same array, so one test’s change leaks into the other.' },
  { ask: 'Your pull request is 1,500 lines, and a reviewer says it is too big to review well. What is the best answer?', replies: ['Ask them to approve it anyway', 'Split it into smaller pull requests, each one change', 'Add more comments to the code', 'Merge it now and review it later'], right: 1, why: 'Small pull requests get careful reviews. A huge one gets a skim, and bugs slip through.' },
  { ask: 'A $100 bill is split among 3 people. Which way keeps every cent?', replies: ['Work in 10000 cents: 3334 to one person, 3333 to the others', 'Divide 100 by 3 and round each share to two places', 'Store each share as 33.333333 dollars', 'Round the bill down to $99 first'], right: 0, why: 'Whole cents add exactly: 3334 + 3333 + 3333 = 10000. Rounding each share gives 33.33 three times, a cent short.' },
  { ask: 'area(0.1, 0.3) multiplies its two inputs, and you expect 0.03. Which assertion fits?', replies: ['expect(area(0.1, 0.3)).toBe(0.03)', 'expect(area(0.1, 0.3)).toEqual(0.03)', 'expect(area(0.1, 0.3)).toBeCloseTo(0.03)', 'expect(area(0.1, 0.3) === 0.03)'], right: 2, why: '0.1 × 0.3 is stored a hair off, as 0.030000000000000002, so toBe and toEqual fail. toBeCloseTo allows for that.' },
  { ask: '`parseInt(\'3abc\')` gives 3. Why is that a problem for a quantity typed into a form?', replies: ['It throws an error the user never sees', 'Junk input is quietly accepted as a valid number', 'It returns NaN for every input', 'It rounds 3 up to 4'], right: 1, why: 'parseInt reads digits until it hits junk and keeps going. Number with Number.isInteger refuses “3abc” instead.' },
  { ask: 'dueSoon(order) reads the clock inside, and its test fails some days. Which change lets the test fix the time?', replies: ['Run the test only in the morning', 'Re-run it until it passes', 'Add a short sleep before the assertion', 'Give it a parameter: dueSoon(order, now = new Date())'], right: 3, why: 'With the clock passed in, a test hands over a fixed date and gets the same answer on every run.' },
  { ask: 'Coverage says 95% of lines ran. A mutant that changes `*` to `+` in one of those lines still passes every test. What does that mean?', replies: ['The code is fully tested', 'The coverage tool is broken', 'The line ran, but no test checks its answer closely enough', 'The mutant was not a real change'], right: 2, why: 'Coverage shows what ran, not what was checked. A surviving mutant points to a missing assertion.' },
  { ask: 'There is a typo in the footer of a page the CEO will demo tomorrow. How is it usually rated?', replies: ['Low severity, but maybe high priority because of the demo', 'Critical severity, because the CEO will see it', 'High severity and low priority', 'It should not be logged at all'], right: 0, why: 'Severity is how bad it is for users: a typo is minor. Priority is how soon, and a demo tomorrow can make it soon.' },
  { ask: 'Your homemade test runner prints FAIL lines, but CI still shows green. What is the likely fix?', replies: ['Print the word FAIL in red', 'Run CI twice in a row', 'Turn off branch protection', 'End with process.exit(1) when any test failed'], right: 3, why: 'CI reads only the exit code. Any failure must end the run with a code other than 0.' },
  { ask: 'A team has 300 end-to-end tests and 20 unit tests, and the suite takes an hour. What does the test pyramid suggest?', replies: ['Add more end-to-end tests', 'Move most checks down to fast unit tests, keeping a few end-to-end', 'Stop testing and rely on users', 'Run the suite once a month'], right: 1, why: 'The pyramid has many fast unit tests at the base and only a few slow end-to-end tests on top.' },
  { ask: 'To make a test realistic, someone pasted a real customer’s email address from the database. What should you do?', replies: ['Replace it with made-up data, like test@example.com', 'Keep it, since only the team sees the tests', 'Encode it so it is harder to read', 'Move it into a comment instead'], right: 0, why: 'Tests use made-up data. Real people’s details do not belong in code, where anyone with the repo can read them.' },
  { ask: 'You have twelve cases of gradeFor(score) and the letter each should give. Which Vitest tool keeps them tidy?', replies: ['describe.skip around the cases', 'Twelve copied tests with new numbers', 'test.each with a table of score and letter', 'Watch mode, so they rerun on save'], right: 2, why: 'test.each runs one test for every row of a table, so each case is one line and easy to read and add to.' },
];
