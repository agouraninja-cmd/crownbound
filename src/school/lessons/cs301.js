// CS 301 — Algorithms. Professor Bram Okafor, the Tower Room.
// Unit 1, five lessons: Big-O, searching, sorting, recursion, and choosing the faster
// solution. Lessons 6-17 (practice, on the job, your project) follow. Builds on CS 201 (arrays, objects, maps, sets, stacks).
// The shape of a lesson is written at the top of ./index.js.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const CS301 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'cs301-1',
    title: 'Counting Steps: Big-O',
    minutes: 14,
    goals: [
      'Say what an algorithm is, in one sentence',
      'Count how the work in a piece of code grows as its input grows',
      'Name O(1), O(log n), O(n) and O(n²) and spot each one in code',
    ],
    steps: [
      {
        say: "Welcome to the Tower Room. I'm Professor Okafor. Up here we stop asking only “does it work?” and start asking “why — and how fast?”",
        board: {
          title: 'CS 301 · Algorithms — 1: Counting Steps',
          lines: [
            'An algorithm: exact steps that solve a problem',
            'Two that both work can differ hugely in speed',
            'Big-O: how the work grows as the input grows',
          ],
        },
      },
      { say: "You'll hear me ask “why?” a lot. Get used to it. By the end of term, you'll be asking it before I do." },
      { say: 'Remember CS 201? You learned where to keep data: arrays, objects, maps, sets. This class is about what you DO with it.' },
      {
        say: "An algorithm is just a precise recipe. Exact steps, in order, that turn an input into an output, and then stop.",
        board: {
          title: 'What Is an Algorithm?',
          lines: [
            'A finite list of exact steps',
            'Input → steps → output',
            'Example: find the cheapest comp in a list',
            'Precise enough that a computer can follow it',
          ],
        },
      },
      { say: 'Finding the cheapest comp in a list is an algorithm. Look at each price, remember the lowest so far, report it at the end.' },
      { say: "You run algorithms all day without the name. Hunting for your keys room by room? That's a search algorithm. Usually a bad one." },
      { say: 'Now the big question of this class. Two programs both give the right answer. Why would you ever care which one you use?' },
      { say: 'Because one might take a second and the other a week. Same answer, very different bill. Speed is a feature.' },
      { say: "But we can't just time things with a stopwatch. Why not? Your laptop and my old tower machine run at very different speeds." },
      {
        say: 'So instead we count steps. And more than that: we ask how the number of steps GROWS when the input gets bigger.',
        board: {
          title: 'Count the Steps',
          lines: ['One look per price: n prices → about n steps'],
          code: `function cheapest(prices) {
  let low = prices[0];
  for (const p of prices) {
    if (p < low) low = p;
  }
  return low;
}`,
        },
      },
      { say: 'One comparison per price. Ten prices, about ten steps. A thousand prices, about a thousand. The work grows in step with n.' },
      { say: 'We call that O(n). Say it “order n”, or “linear”. Double the list, double the work.' },
      {
        check: {
          ask: 'cheapest() takes 1 second on 1 million prices. About how long will it take on 2 million?',
          replies: ['About 1 second — computers are fast', 'About 2 seconds', 'About 4 seconds'],
          right: 1,
          why: 'It looks at each price once, so twice the prices means twice the looks. Linear work grows in a straight line: O(n).',
        },
      },
      {
        say: 'Now, prices[0]: grabbing the first item. One step, whether the list has ten items or ten million. That is O(1), constant time.',
        board: {
          title: 'O(1) and O(n)',
          lines: ['O(1): constant: the size does not matter', 'O(n): linear: double the input, double the work'],
          code: `// O(1): one step, whatever the size
const first = prices[0];
const rent = rents.get(id);   // Map lookup

// O(n): one step per item
for (const p of prices) total += p;`,
        },
      },
      { say: 'Remember Professor Calder telling you a Map lookup is fast? map.get(key) takes about O(1) steps, however big the map. Now you know why it matters.' },
      {
        say: 'Now the dangerous one. A loop inside a loop.',
        board: {
          title: 'O(n²): A Loop Inside a Loop',
          lines: ['Every item is compared with every other', 'n items → about n × n / 2 comparisons → O(n²)'],
          code: `// is any price listed twice?
const n = prices.length;
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    if (prices[i] === prices[j]) return true;
  }
}
return false;`,
        },
      },
      { say: 'For each price, we walk the rest of the list. Ten prices: 45 comparisons. A thousand prices: about half a million.' },
      { say: "Why does that matter? Because it doesn't grow in a line. It grows like a square. Double the list and the work goes up four times." },
      {
        check: {
          ask: 'Two loops, one nested inside the other, each run over the same list of n comps. What is the Big-O?',
          replies: [
            'O(n), because it is one list',
            'O(2n), because there are two loops',
            'O(n²), because each loop runs n times inside the other',
            'O(log n)',
          ],
          right: 2,
          why: 'Nested means multiply, not add: n times around the outer loop, up to n each time inside. Two loops one AFTER the other would be n + n, which is still O(n).',
        },
      },
      {
        say: "There's one more shape, and it's the magic one. O(log n). Each step throws away half of what's left.",
        board: {
          title: 'O(log n): Halve It Each Step',
          lines: [
            'Guess a number from 1 to 100: “higher” or “lower”',
            '50, then 25 or 75, then … never more than 7 guesses',
            'Each step halves the problem',
            'Double the input → just ONE more step',
          ],
        },
      },
      { say: 'Guess my number between 1 and 100. You say 50; I say lower. You say 25. Every guess cuts the range in half. Seven guesses is always enough.' },
      { say: 'Why seven? Double 1 seven times and you get 128, which is more than 100. A logarithm just counts “how many halvings”.' },
      { say: "We'll build that exact algorithm next time. It's called binary search, and it's one of my favorite things in all of computing." },
      {
        say: 'Now the table I want in your notebook. Watch the right-hand column.',
        board: {
          title: 'How They Grow',
          lines: ['At a million items, O(n²) is a million times worse than O(n)'],
          code: `n          O(1) O(log n) O(n)  O(n²)
10         1    3        10    100
1,000      1    10       1,000 1,000,000
1,000,000  1    20       1 mil 1 trillion`,
        },
      },
      { say: "At ten items, nobody cares. At a million, O(n²) is a trillion steps. That's the difference between instant and “go get lunch. And dinner.”" },
      { say: "Small inputs hide slow algorithms. Real data grows. That's why we study this." },
      {
        note: {
          prompt: 'Write the four Big-O shapes in your own words, with one everyday example of each.',
          example: 'O(1): grab the top file. O(log n): the higher/lower guessing game. O(n): read every listing once. O(n²): compare every listing with every other one.',
        },
      },
      {
        say: 'Three rules of thumb for reading Big-O. Simple, but they trip people up.',
        board: {
          title: 'Big-O Rules of Thumb',
          lines: [
            'Drop constants: 3n steps is still O(n)',
            'Keep the biggest term: n² + n is O(n²)',
            'Nested loops multiply; loops one after another add',
            'Big-O is about large n, usually the worst case',
          ],
        },
      },
      { say: 'Why drop constants? Because we care about the shape as n gets huge. 3n and n both grow in a straight line. n² curves away from both.' },
      { say: 'Your turn on the slate. Write a linear one: look at every price exactly once.' },
      {
        code: {
          title: 'The Highest Price, in O(n)',
          kind: 'js',
          prompt: 'Write `maxPrice(prices)` that returns the highest number in the array `prices`, looking at each price once with a loop (so it is O(n)).\n\nIf the array is empty, return `null`. Write the loop yourself, without `Math.max`.',
          starter: `function maxPrice(prices) {
  // keep the highest price seen so far
  // look at each price once
  // an empty list? return null
}

console.log(maxPrice([450000, 610000, 380000]));
`,
          tests: [
            { name: 'finds the highest of three', run: 'maxPrice([450000, 610000, 380000])', expect: 610000 },
            { name: 'works when the highest is first', run: 'maxPrice([9, 2, 5])', expect: 9 },
            { name: 'works when the highest is last', run: 'maxPrice([1, 2, 3, 4])', expect: 4 },
            { name: 'one price gives that price', run: 'maxPrice([725000])', expect: 725000 },
            { name: 'an empty list gives null', run: 'maxPrice([])', expect: null },
            { name: 'uses a loop', uses: '\\bfor\\b|\\bwhile\\b' },
            { name: 'does not use Math.max', uses: '^(?![\\s\\S]*Math\\.max)' },
          ],
          hints: [
            'Start with `let best = null;` before the loop.',
            'Inside `for (const p of prices)`, replace `best` when it is still `null` or when `p > best`.',
            'for (const p of prices) {\n  if (best === null || p > best) best = p;\n}\nreturn best;',
          ],
          solution: `function maxPrice(prices) {
  let best = null;
  for (const p of prices) {
    if (best === null || p > best) best = p;
  }
  return best;
}

console.log(maxPrice([450000, 610000, 380000]));
`,
          after: 'One pass, n looks: O(n). And you cannot do better here. Why? Any price you skip could be the highest.',
        },
      },
      { pause: PAUSE },
      { say: "Now let's prove the n² claim with your own hands. Count the comparisons that nested loop really makes." },
      {
        code: {
          title: 'Count the Comparisons',
          kind: 'js',
          prompt: 'The nested loop on the board compares every pair of items once. Write `countComparisons(n)` that RUNS that same double loop for a list of size `n` (outer `i` from 0, inner `j` from `i + 1`) and counts how many times the inside runs. Return the count.\n\nYou can check your answers against the formula n × (n − 1) / 2, but use the loops, not the formula.',
          starter: `function countComparisons(n) {
  let count = 0;
  // outer loop: i from 0 up to n - 1
  // inner loop: j from i + 1 up to n - 1
  // add one to count each time inside
  return count;
}

console.log(countComparisons(4)); // should be 6
`,
          tests: [
            { name: '0 items: no comparisons', run: 'countComparisons(0)', expect: 0 },
            { name: '1 item: no comparisons', run: 'countComparisons(1)', expect: 0 },
            { name: '2 items: 1 comparison', run: 'countComparisons(2)', expect: 1 },
            { name: '4 items: 6 comparisons', run: 'countComparisons(4)', expect: 6 },
            { name: '10 items: 45 comparisons', run: 'countComparisons(10)', expect: 45 },
            { name: '1,000 items: 499,500 comparisons', run: 'countComparisons(1000)', expect: 499500 },
            { name: 'uses two loops', uses: '(for|while)[\\s\\S]*(for|while)' },
          ],
          hints: [
            'The outer loop is `for (let i = 0; i < n; i++)`.',
            'Inside it, put `for (let j = i + 1; j < n; j++)` — starting at `i + 1` means each pair is counted once.',
            'for (let i = 0; i < n; i++) {\n  for (let j = i + 1; j < n; j++) {\n    count++;\n  }\n}',
          ],
          solution: `function countComparisons(n) {
  let count = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      count++;
    }
  }
  return count;
}

console.log(countComparisons(4));
`,
          after: 'From 10 items to 1,000: a hundred times the items, about ten thousand times the work. That is n² in the flesh.',
        },
      },
      {
        explain: {
          ask: 'A program that checks every pair of comps runs fine on 100 comps. Why might it be hopeless on 100,000?',
          look: ['pairs', 'n²', 'grows', 'square'],
          model: 'Checking every pair is O(n²). 100 comps is about 5,000 pairs, which is nothing. 100,000 comps is about 5 billion pairs: a thousand times the comps means a million times the work.',
        },
      },
      { say: "That's the heart of it. Not “is it fast on my laptop today?” but “what happens when the data grows?”" },
      { say: "Next time: searching, and why sorted data is worth so much. Enjoy the view on the way down. The sea's calm today." },
    ],
    recap: [
      'An algorithm is a finite list of exact steps that turns an input into an output.',
      'Big-O describes how the work grows as the input grows, not how many seconds it takes.',
      'O(1) ignores size, O(log n) halves the problem each step, O(n) touches each item once, O(n²) compares pairs.',
      'Nested loops multiply; loops one after another add. Drop constants and keep the biggest term.',
    ],
    words: [
      { term: 'algorithm', means: 'A finite list of exact steps that solves a problem: input in, output out.' },
      { term: 'Big-O', means: 'A way to describe how an algorithm’s work grows as its input gets bigger.' },
      { term: 'O(1)', means: 'Constant time: the same few steps however big the input is.' },
      { term: 'O(n)', means: 'Linear time: the work grows in step with the input. Double it, double the work.' },
      { term: 'O(n²)', means: 'Quadratic time: the work grows with the square of the input, as with a loop inside a loop.' },
      { term: 'O(log n)', means: 'Logarithmic time: each step halves what is left, so a huge input needs only a few more steps.' },
    ],
    homework: {
      deed: 'Time an O(n) and an O(n²) loop in my browser console',
      how: '1. Open Chrome or Edge and press F12 (on a Mac: Cmd+Option+J), then click the Console tab.\n2. Paste a linear function: `function lin(n) { let c = 0; for (let i = 0; i < n; i++) c++; return c; }`\n3. Paste a nested one: `function quad(n) { let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c++; return c; }`\n4. Time each with `console.time(\'q\'); quad(1000); console.timeEnd(\'q\');` for n = 1,000, then 2,000, then 4,000. Do the same for lin with n = 1,000,000, 2,000,000, 4,000,000. (Do not run quad above 10,000 — it will freeze the tab.)\n5. Write the times in a table in your notebook. When n doubles, does lin’s time double? Does quad’s go up about four times? Write one sentence on why.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/console',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'cs301-2',
    title: 'Searching: Linear and Binary',
    minutes: 14,
    goals: [
      'Write a linear search and say why it is O(n)',
      'Write a binary search and say why it is O(log n)',
      'Explain why binary search only works on sorted data',
    ],
    steps: [
      {
        say: 'Last time we learned to count steps. Today we use that on the most common job in all of software: finding something.',
        board: {
          title: '2: Finding Things',
          lines: [
            'Linear search: check every item: O(n)',
            'Binary search: halve a SORTED list each step: O(log n)',
            'Sorted data is what makes the fast one possible',
          ],
        },
      },
      { say: 'Every time you type an address into a search box, something has to find it among millions. How it searches decides whether you wait.' },
      {
        say: "Start with the obvious way. Look at the first item. Not it? Look at the next. Keep going until you find it or run out.",
        board: {
          title: 'Linear Search',
          lines: ['Works on ANY list, sorted or not', 'Worst case: looks at all n items → O(n)'],
          code: `function indexOf(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1;   // not found
}`,
        },
      },
      { say: "Returning -1 for “not found” is a convention you'll see everywhere. JavaScript's own indexOf does exactly the same." },
      { say: "Best case, it's the first item: one step. Worst case, it's last or missing: n steps. So why do we usually quote the worst case?" },
      { say: 'Because the worst case is a promise. “This will never take more than n steps.” You can plan a business around a promise.' },
      {
        check: {
          ask: 'You run a linear search over 500 comps, and the address is not in the list. How many comps does it look at?',
          replies: ['Just 1', 'About 250, on average', 'All 500'],
          right: 2,
          why: 'To be sure something is missing, linear search has to check every item. That is its worst case, and it is O(n).',
        },
      },
      { say: "Linear search is honest and simple. For a list of twenty things, it's perfect. Don't build a rocket to cross the street." },
      {
        code: {
          title: 'Find the Comp: Linear Search',
          kind: 'js',
          prompt: 'Each comp is an object like `{ address: \'12 Oak St\', price: 410000 }`.\n\nWrite `findComp(comps, address)` that uses a loop to check the comps one by one and returns the FIRST comp whose `address` is exactly `address`. If none matches, or the list is empty, return `null`.',
          starter: `const comps = [
  { address: '12 Oak St', price: 410000 },
  { address: '88 Bay Rd', price: 655000 },
  { address: '5 Hill Ave', price: 389000 },
];

function findComp(comps, address) {
  // look at each comp in turn
  // found it? return that comp
  // after the loop: return null
}

console.log(findComp(comps, '88 Bay Rd'));
`,
          tests: [
            { name: 'finds a comp in the middle', run: "findComp(comps, '88 Bay Rd')", expect: { address: '88 Bay Rd', price: 655000 } },
            { name: 'finds the first comp', run: "findComp(comps, '12 Oak St').price", expect: 410000 },
            { name: 'finds the last comp', run: "findComp(comps, '5 Hill Ave').price", expect: 389000 },
            { name: 'a missing address gives null', run: "findComp(comps, '1 Main St')", expect: null },
            { name: 'an empty list gives null', run: "findComp([], '12 Oak St')", expect: null },
            { name: 'returns the first match when an address repeats', run: "findComp([{ address: 'A', price: 1 }, { address: 'A', price: 2 }], 'A').price", expect: 1 },
            { name: 'uses a loop', uses: '\\bfor\\b|\\bwhile\\b' },
          ],
          hints: [
            'Use `for (const comp of comps)` to visit each comp in turn.',
            'Inside the loop: `if (comp.address === address) return comp;`',
            'After the loop, write `return null;` — that line only runs if nothing matched.',
          ],
          solution: `const comps = [
  { address: '12 Oak St', price: 410000 },
  { address: '88 Bay Rd', price: 655000 },
  { address: '5 Hill Ave', price: 389000 },
];

function findComp(comps, address) {
  for (const comp of comps) {
    if (comp.address === address) return comp;
  }
  return null;
}

console.log(findComp(comps, '88 Bay Rd'));
`,
          after: 'That is what the built-in find() does under the hood. O(n), and perfectly good for a short list.',
        },
      },
      {
        say: "Now the clever one. Remember the guessing game? Higher, lower, halve the range. Let's turn that into code.",
        board: {
          title: 'Binary Search: The Idea',
          lines: [
            'The list must be SORTED',
            'Look at the middle item',
            'Too small? Throw away the left half',
            'Too big? Throw away the right half',
            'Repeat until found, or nothing is left',
          ],
        },
      },
      { say: 'Picture 1,000 sale prices, sorted low to high. You want $412,000. Look at item 500. It says $530,000. Too big.' },
      { say: "Here's the beautiful part. Everything to the right of item 500 is even bigger. Why look there at all? Gone. Half the list, in one step." },
      { say: "Look at the middle of what's left. Too small this time? Throw away the left part. Every look halves what remains." },
      {
        say: "We track what's left with two numbers: lo and hi, the first and last index still in play.",
        board: {
          title: 'Binary Search in Code',
          lines: ['Try it: [210, 340, 395, 410, 520, 655, 780], find 520'],
          code: `function find(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
        },
      },
      { say: 'Trace it once with me. Seven prices, looking for 520. lo is 0, hi is 6, so mid is 3: that is 410. Too small, so lo becomes 4.' },
      { say: 'Now lo is 4 and hi is 6, so mid is 5: 655. Too big, so hi becomes 4. lo is 4, hi is 4, mid is 4: 520. Found, in three looks.' },
      { say: 'Math.floor, because an index must be a whole number. If lo is 0 and hi is 5, the middle is 2, not 2.5.' },
      { say: 'And why lo <= hi, not lo < hi? When they are equal, one item is still left to check. Skip it and you miss real answers.' },
      { say: "When hi drops below lo, the window is empty. Nothing left to look at. That's how we know it's missing, and we return -1." },
      {
        check: {
          ask: 'About how many looks does binary search need to find a price among 1,000,000 sorted prices?',
          replies: ['About 20', 'About 1,000', 'About 500,000', 'About 1,000,000'],
          right: 0,
          why: 'Each look halves what is left. Halve a million about 20 times and you are down to one item. That is O(log n): a million items, twenty looks.',
        },
      },
      {
        say: 'Look at this. Make the list a thousand times bigger, and binary search needs ten more looks. Ten.',
        board: {
          title: 'Halving Grows Slowly',
          lines: ['A thousand times more data: just 10 more looks'],
          code: `items           linear    binary
1,000           1,000     10
1,000,000       1 mil     20
1,000,000,000   1 bil     30`,
        },
      },
      { say: "That's why databases keep their indexes in order. When you look up a row by its key in CS 202, a search much like this runs underneath." },
      {
        note: {
          prompt: 'Why does binary search need the list to be sorted? Write the reason so that future-you would understand it.',
          example: 'It throws away half the list after each look, trusting that everything on that side is too big (or too small). That is only true if the list is sorted.',
        },
      },
      { say: "Now the catch. Binary search on an unsorted list doesn't crash. It quietly gives wrong answers. Which is worse." },
      {
        check: {
          ask: 'You run binary search on a list of prices that is NOT sorted. What happens?',
          replies: [
            'It still works, only slower',
            'It can say a price is missing when it is really there',
            'JavaScript throws an error',
            'It sorts the list first',
          ],
          right: 1,
          why: 'Binary search throws half the list away on trust. If the list is not sorted, that trust is broken, and it can throw away the half holding your answer. No error: just a wrong answer.',
        },
      },
      {
        say: "So when is sorting first worth it? Sorting costs more than one linear search. But search the same list many times? Sort once, search fast forever.",
        board: {
          title: 'Sorted Data Pays Off',
          lines: [
            'Search once? Linear search is fine',
            'Search many times? Sort once, then binary search',
            'Exact key lookups? A Map or Set: about O(1)',
            'Choose by what you will DO with the data',
          ],
        },
      },
      { say: 'And remember CS 201: for “is this exact key here?”, a Set or Map is faster still. Binary search shines for ranges, like “prices near $400k”.' },
      { pause: PAUSE },
      {
        say: 'One warning before you write it. Binary search is famous for being easy to explain and easy to get slightly wrong.',
        board: {
          title: 'Watch the Edges',
          lines: [
            'Empty list: hi starts at -1, the loop never runs → -1',
            'One item: lo = hi = 0, so check it once',
            'A target smaller than everything, or bigger',
            'Use lo <= hi, and move PAST mid: mid + 1, mid - 1',
          ],
        },
      },
      { say: 'Why mid + 1 and not just mid? If you set lo = mid, the window can stop shrinking, and your loop runs forever.' },
      {
        code: {
          title: 'Binary Search',
          kind: 'js',
          prompt: 'Write `binarySearch(sorted, target)`. `sorted` is an array of numbers in ascending order. Return the index of `target`, or `-1` if it is not there.\n\nUse the halving method from the board: keep `lo` and `hi`, look at the middle, throw half away. Do not use `indexOf`, `includes` or `find`.',
          starter: `function binarySearch(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  // while something is left (lo <= hi):
  //   find the middle index
  //   found it? return mid
  //   too small? move lo past mid
  //   too big? move hi below mid
  return -1;
}

const prices = [210, 340, 395, 410, 520, 655, 780];
console.log(binarySearch(prices, 520)); // 4
`,
          tests: [
            { name: 'finds 520 at index 4', run: 'binarySearch(prices, 520)', expect: 4 },
            { name: 'finds an item left of the middle', run: 'binarySearch(prices, 340)', expect: 1 },
            { name: 'finds the first item', run: 'binarySearch(prices, 210)', expect: 0 },
            { name: 'finds the last item', run: 'binarySearch(prices, 780)', expect: 6 },
            { name: 'a missing price gives -1', run: 'binarySearch(prices, 400)', expect: -1 },
            { name: 'smaller than everything gives -1', run: 'binarySearch(prices, 5)', expect: -1 },
            { name: 'bigger than everything gives -1', run: 'binarySearch(prices, 9999)', expect: -1 },
            { name: 'an empty list gives -1', run: 'binarySearch([], 7)', expect: -1 },
            { name: 'one item, found', run: 'binarySearch([42], 42)', expect: 0 },
            { name: 'works on 100,000 items', run: 'binarySearch(Array.from({ length: 100000 }, (_, i) => i * 3), 29997)', expect: 9999 },
            { name: 'does not use indexOf, includes or find', uses: '^(?![\\s\\S]*\\.(indexOf|includes|find)\\()' },
          ],
          hints: [
            'Loop with `while (lo <= hi)`, and inside it compute `const mid = Math.floor((lo + hi) / 2);`',
            'Compare `sorted[mid]` with `target`: equal → `return mid`; smaller → `lo = mid + 1`; bigger → `hi = mid - 1`.',
            'while (lo <= hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (sorted[mid] === target) return mid;\n  if (sorted[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}',
          ],
          solution: `function binarySearch(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

const prices = [210, 340, 395, 410, 520, 655, 780];
console.log(binarySearch(prices, 520));
`,
          after: 'A hundred thousand items, about seventeen looks. And you handled every edge. Why do edges matter? Because real data has them.',
        },
      },
      {
        explain: {
          ask: 'Explain binary search to your dad, using a sorted list of sale prices. Why is it so much faster than checking each one?',
          look: ['middle', 'half', 'sorted', 'throw away'],
          model: 'Sort the prices, then look at the middle one. If it is too high, the answer must be in the lower half, so throw the top half away. Keep halving. A million prices take about 20 looks instead of a million.',
        },
      },
      { say: 'Next time: sorting itself. How does a list get into order in the first place, and how fast can that be done?' },
    ],
    recap: [
      'Linear search checks every item. It works on any list and is O(n).',
      'Binary search looks at the middle of a SORTED list and throws half away each step: O(log n).',
      'On unsorted data, binary search does not crash; it gives wrong answers.',
      'Search once: linear is fine. Search often: sort once. Exact keys: a Map or Set.',
    ],
    words: [
      { term: 'linear search', means: 'Checking items one by one from the start until the target is found or the list ends.' },
      { term: 'binary search', means: 'Finding an item in a sorted list by looking at the middle and throwing away half each step.' },
      { term: 'worst case', means: 'The most work an algorithm can ever need for an input of a given size.' },
      { term: 'index', means: 'An item’s position in an array, counting from 0. -1 usually means “not found”.' },
    ],
    homework: {
      deed: 'Write binary search in Node and test it on five different lists',
      how: '1. Make a folder called algorithms and open it in VS Code (File → Open Folder).\n2. Create search.js and write binarySearch from memory first. Only look back at your notes if you are stuck.\n3. Below it, add console.log tests: a normal list, the first item, the last item, a missing item, an empty list [] and a one-item list.\n4. Open the terminal in VS Code (Ctrl+` or View → Terminal) and run: node search.js\n5. Bonus: make a list of a million numbers with `Array.from({ length: 1000000 }, (_, i) => i)`, add a counter inside your loop and print how many looks it took. Is it about 20?',
      link: 'https://javascript.info/while-for',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'cs301-3',
    title: 'Sorting: Putting Things in Order',
    minutes: 15,
    goals: [
      'Sort a short list by hand with selection sort and insertion sort',
      'Explain how merge sort splits and merges, and why it is O(n log n)',
      'Sort real objects with .sort() and a comparator, and say what “stable” means',
    ],
    steps: [
      {
        say: 'Last time, binary search needed sorted data. Fair question: how does data GET sorted? Today we find out.',
        board: {
          title: '3: Sorting',
          lines: [
            'Simple sorts by hand: selection and insertion: O(n²)',
            'Merge sort: split, sort the halves, merge: O(n log n)',
            'In real code: .sort() with a comparator',
          ],
        },
      },
      { say: "Sorting is one of the most studied problems in computer science. Not because it's glamorous. Because everything uses it." },
      { say: 'Comps by price. Tenants by due date. Search results by relevance. Under every sorted list on every screen is a sorting algorithm.' },
      {
        say: "Let's start with the way you'd sort a hand of cards. People naturally do it one of two ways.",
        board: {
          title: 'Selection Sort',
          lines: [
            'Find the smallest item; put it first',
            'Find the smallest of the rest; put it second',
            '… and repeat until done',
            '[5, 2, 8, 1] → [1 | 2, 8, 5] → [1, 2 | 8, 5] → …',
            'n scans of up to n items each → O(n²)',
          ],
        },
      },
      { say: 'Selection sort: scan the whole list for the smallest, swap it to the front. Then scan the rest for the next smallest. Over and over.' },
      { say: "Why is that O(n²)? Each scan is O(n), and you do n of them. A loop inside a loop. You've seen that shape before." },
      {
        say: "Insertion sort is the card-player's way. Pick up cards one at a time and slide each one left into its proper place.",
        board: {
          title: 'Insertion Sort',
          lines: ['Slide each item left past every bigger item'],
          code: `[5 | 2, 8, 1] → [2, 5 | 8, 1]
[2, 5, 8 | 1] → [1, 2, 5, 8]

for (let i = 1; i < a.length; i++) {
  const item = a[i];
  let j = i - 1;
  while (j >= 0 && a[j] > item) {
    a[j + 1] = a[j];   // shift right
    j--;
  }
  a[j + 1] = item;   // drop it in the gap
}`,
        },
      },
      { say: 'Here is the nice thing about insertion sort. On a list that is already nearly sorted, each item barely slides. It runs in almost O(n).' },
      { say: "Why care? Because real data is often nearly sorted. Yesterday's sorted listings plus three new ones. Insertion sort loves that." },
      {
        check: {
          ask: 'Insertion sort on [3, 1, 2]. After the second item has been slid into place, what does the list look like?',
          replies: ['[1, 3, 2]', '[1, 2, 3]', '[3, 1, 2]', '[2, 1, 3]'],
          right: 0,
          why: 'Start with the second item, 1. It is smaller than 3, so it slides left past it: [1, 3, 2]. Next, 2 slides past 3 but stops at 1: [1, 2, 3].',
        },
      },
      {
        code: {
          title: 'Insertion Sort by Hand',
          kind: 'js',
          prompt: 'Write `insertionSort(list)` that returns a NEW array with the numbers in ascending order, using insertion sort: take each item in turn and slide it left past every bigger item.\n\nDo not change `list` itself, and do not use the built-in sort method — the point is to write the algorithm yourself.',
          starter: `function insertionSort(list) {
  const a = [...list]; // work on a copy
  // for each index i from 1 to the end:
  //   remember the item at i
  //   shift bigger items one place right
  //   drop the item into the gap
  return a;
}

console.log(insertionSort([5, 2, 8, 1]));
`,
          tests: [
            { name: 'sorts four numbers', run: 'insertionSort([5, 2, 8, 1])', expect: [1, 2, 5, 8] },
            { name: 'sorts a reversed list', run: 'insertionSort([9, 7, 5, 3, 1])', expect: [1, 3, 5, 7, 9] },
            { name: 'keeps duplicates', run: 'insertionSort([4, 1, 4, 2, 1])', expect: [1, 1, 2, 4, 4] },
            { name: 'sorts by value, not as text', run: 'insertionSort([10, 9, 100, 1])', expect: [1, 9, 10, 100] },
            { name: 'an already sorted list stays sorted', run: 'insertionSort([1, 2, 3])', expect: [1, 2, 3] },
            { name: 'an empty list', run: 'insertionSort([])', expect: [] },
            { name: 'one item', run: 'insertionSort([7])', expect: [7] },
            { name: 'does not change the original', run: '(() => { const x = [3, 1, 2]; insertionSort(x); return x; })()', expect: [3, 1, 2] },
            { name: 'does not use the built-in sort', uses: '^(?![\\s\\S]*\\.sort\\()' },
          ],
          hints: [
            'Loop `for (let i = 1; i < a.length; i++)` and save `const item = a[i];`',
            'Walk left with `let j = i - 1;` and `while (j >= 0 && a[j] > item)`: copy `a[j]` one place right with `a[j + 1] = a[j]`, then `j--`.',
            'After the while loop, the gap is at `j + 1`, so write `a[j + 1] = item;`. Return `a` after the outer loop ends.',
          ],
          solution: `function insertionSort(list) {
  const a = [...list];
  for (let i = 1; i < a.length; i++) {
    const item = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > item) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = item;
  }
  return a;
}

console.log(insertionSort([5, 2, 8, 1]));
`,
          after: 'The same slide your hands do with cards. Now you know what O(n²) feels like from the inside.',
        },
      },
      {
        say: "Both of those are O(n²). For a million items, that's a trillion steps. Can we do better? Yes, and the trick is a beautiful one.",
        board: {
          title: 'Merge Sort',
          lines: [
            'Split the list in half',
            'Sort each half (the same way: split again!)',
            'Merge the two sorted halves into one',
            'A list of one item is already sorted',
          ],
        },
      },
      {
        say: 'Merging is the key move. Two sorted piles, face up. Compare the top cards, take the smaller, repeat. One pass: O(n).',
        board: {
          title: 'Merging Two Sorted Lists',
          lines: ['Always take the smaller front item'],
          code: `[2, 5, 9]  +  [1, 6]
take 1  → [1]
take 2  → [1, 2]
take 5  → [1, 2, 5]
take 6  → [1, 2, 5, 6]
left over: 9 → [1, 2, 5, 6, 9]`,
        },
      },
      { say: 'And why is the whole thing O(n log n)? How many times can you halve n items until every piece has one item? About log n times.' },
      { say: 'At each level of halving, the merges touch every item once: O(n). log n levels, n work at each. n log n.' },
      {
        say: "A million items: about twenty million steps instead of a trillion. That's the difference between a blink and a long weekend.",
        board: {
          title: 'O(n log n) vs O(n²)',
          lines: ['The best general-purpose sorts are O(n log n)'],
          code: `n           n log n       n²
1,000       10,000        1,000,000
1,000,000   20 million    1 trillion`,
        },
      },
      { say: "Merge sort sorts each half by calling merge sort. A function that calls itself. Hold onto that thought. It's next lesson's whole topic." },
      { pause: PAUSE },
      {
        say: 'Now the honest truth. At work you will almost never write your own sort. JavaScript already has a fast one: .sort().',
        board: {
          title: '.sort() with a Comparator',
          lines: ['Plain .sort() compares as TEXT: [10, 9, 1] → [1, 10, 9]', '.sort() changes the original: copy first with [...list]'],
          code: `const byPrice = [...comps].sort(
  (a, b) => a.price - b.price
);

// negative: a goes first
// positive: b goes first
// zero: keep their order`,
        },
      },
      { say: 'A comparator is a tiny function that answers one question: given two items, which one goes first?' },
      { say: 'Trap one. Plain .sort() with no comparator sorts as text. So 10 lands before 9. Why? Because “1” comes before “9”, like words in a dictionary.' },
      { say: 'Trap two. .sort() sorts the array in place: it changes the original. Spread it into a copy first if anything else uses that list.' },
      { say: "Why does that bite? Another part of your page was relying on the original order. Now it's gone, and nothing told it." },
      {
        check: {
          ask: 'What does [10, 9, 1].sort() give you in JavaScript?',
          replies: ['[1, 9, 10]', '[1, 10, 9]', '[10, 9, 1]', 'An error'],
          right: 1,
          why: 'With no comparator, .sort() turns the numbers into text and sorts them like words. “10” starts with “1”, so it lands before “9”. For numbers, always pass (a, b) => a - b.',
        },
      },
      {
        say: 'One more word: stable. A stable sort keeps items that tie in the order they were already in.',
        board: {
          title: 'Stable Sorts',
          lines: [
            'Stable: items that tie keep their original order',
            'Sort by name, then stably by rent →',
            '  tenants with the same rent stay alphabetical',
            'JavaScript’s .sort() is required to be stable',
            'Merge sort is stable; selection sort usually is not',
          ],
        },
      },
      { say: 'Why does that matter? Sort tenants by name, then by rent. With a stable sort, tenants paying the same rent stay alphabetical. Free tie-breaking.' },
      { say: 'Without stability, tied tenants could come out in any order, and your carefully alphabetized list would be scrambled.' },
      {
        note: {
          prompt: 'Write the two .sort() traps and how to avoid each, in your own words.',
          example: 'Trap 1: with no comparator it sorts numbers as text, so pass (a, b) => a - b. Trap 2: it changes the original array, so sort a copy: [...list].sort(...).',
        },
      },
      { say: "Let's sort some comps the way a real report would: cheapest first, and a sensible tie-breaker." },
      {
        code: {
          title: 'Sort Comps for a Report',
          kind: 'js',
          prompt: 'Write `sortComps(comps)` that returns a NEW array of the comps sorted by `price`, lowest first. When two comps have the same price, put the BIGGER one (more `sqft`) first.\n\nUse `.sort()` with a comparator, and do not change the original array.',
          starter: `const comps = [
  { address: '12 Oak St', price: 410000, sqft: 1800 },
  { address: '88 Bay Rd', price: 655000, sqft: 2600 },
  { address: '5 Hill Ave', price: 410000, sqft: 2100 },
  { address: '9 Elm Ct', price: 389000, sqft: 1500 },
];

function sortComps(comps) {
  const copy = [...comps];
  // sort the copy with a comparator:
  // by price (low first); same price → bigger sqft first
  return copy;
}

console.log(sortComps(comps).map((c) => c.address));
`,
          tests: [
            { name: 'cheapest first, ties broken by size', run: 'sortComps(comps).map((c) => c.address)', expect: ['9 Elm Ct', '5 Hill Ave', '12 Oak St', '88 Bay Rd'] },
            { name: 'a tie on price puts the bigger home first', run: 'sortComps(comps)[1].sqft', expect: 2100 },
            { name: 'sorts prices as numbers, not text', run: 'sortComps([{ price: 90000, sqft: 1 }, { price: 100000, sqft: 1 }, { price: 5, sqft: 1 }]).map((c) => c.price)', expect: [5, 90000, 100000] },
            { name: 'does not change the original', run: '(sortComps(comps), comps[0].address)', expect: '12 Oak St' },
            { name: 'an empty list gives an empty list', run: 'sortComps([])', expect: [] },
            { name: 'one comp', run: "sortComps([{ address: 'A', price: 1, sqft: 1 }]).length", expect: 1 },
            { name: 'uses .sort with a comparator', uses: '\\.sort\\(\\s*(\\(|function|[a-zA-Z_$][\\w$]*\\s*=>)' },
          ],
          hints: [
            'A comparator returns a negative number when `a` should come first, so `(a, b) => a.price - b.price` sorts by price, low first.',
            'For the tie: when the prices are equal, return `b.sqft - a.sqft` instead. That puts the bigger home first.',
            'return [...comps].sort((a, b) => {\n  if (a.price !== b.price) return a.price - b.price;\n  return b.sqft - a.sqft;\n});',
          ],
          solution: `const comps = [
  { address: '12 Oak St', price: 410000, sqft: 1800 },
  { address: '88 Bay Rd', price: 655000, sqft: 2600 },
  { address: '5 Hill Ave', price: 410000, sqft: 2100 },
  { address: '9 Elm Ct', price: 389000, sqft: 1500 },
];

function sortComps(comps) {
  return [...comps].sort((a, b) => {
    if (a.price !== b.price) return a.price - b.price;
    return b.sqft - a.sqft;
  });
}

console.log(sortComps(comps).map((c) => c.address));
`,
          after: 'Four lines, and it runs in O(n log n). Write insertion sort once to understand sorting; use .sort() for the rest of your life.',
        },
      },
      {
        explain: {
          ask: 'Why is merge sort so much faster than insertion sort on a big list? Explain it the way you would to a friend.',
          look: ['split', 'merge', 'halves', 'n log n'],
          model: 'Insertion sort can end up comparing each item with nearly every other one: n². Merge sort keeps splitting the list in half, which only takes about log n levels, and at each level it merges everything in one pass. That is n log n: millions of steps for a million items instead of a trillion.',
        },
      },
      { say: "Next time: recursion. Functions that call themselves. It sounds like a trick. It's actually one of the most natural ways to think." },
    ],
    recap: [
      'Selection and insertion sort are easy to do by hand but O(n²). Insertion sort is fast on nearly sorted data.',
      'Merge sort splits the list, sorts the halves and merges them: O(n log n).',
      'In real code, use .sort() with a comparator: (a, b) => a - b for numbers.',
      'Plain .sort() compares as text and changes the original. Copy first with [...list].',
      'A stable sort keeps tied items in their original order. JavaScript’s .sort() is stable.',
    ],
    words: [
      { term: 'selection sort', means: 'Repeatedly find the smallest remaining item and move it to the front. O(n²).' },
      { term: 'insertion sort', means: 'Take each item in turn and slide it left into place among the sorted ones. O(n²), fast on nearly sorted data.' },
      { term: 'merge sort', means: 'Split the list in half, sort each half, then merge the sorted halves. O(n log n).' },
      { term: 'O(n log n)', means: 'The growth of the best general sorts: a little more than linear, far less than n².' },
      { term: 'comparator', means: 'A function (a, b) that tells .sort() which goes first: negative for a, positive for b, zero for a tie.' },
      { term: 'stable sort', means: 'A sort that keeps items that tie in the order they were already in.' },
    ],
    homework: {
      deed: 'Sort 10 cards by insertion sort and merge sort, then sort comps in code',
      how: '1. Take 10 playing cards (or 10 scraps of paper with numbers on them) and shuffle them.\n2. Insertion sort them by hand: pick up one card at a time and slide it into place. Make a tally mark every time you compare two cards.\n3. Shuffle again. Merge sort them: split into piles until each has one card, then merge pairs of piles, always taking the smaller top card. Tally again. Which needed fewer comparisons?\n4. Open your browser console (F12, or Cmd+Option+J on a Mac). Type [10, 9, 1].sort() and see the text-sorting trap for yourself.\n5. Make an array of five comp objects with price and sqft and sort it by price per square foot with a comparator: (a, b) => a.price / a.sqft - b.price / b.sqft.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'cs301-4',
    title: 'Recursion: Functions That Call Themselves',
    minutes: 15,
    goals: [
      'Write a recursive function with a base case and a recursive case',
      'Trace a recursive call on the call stack',
      'Use recursion on nested data: lists inside lists, folders inside folders',
    ],
    steps: [
      {
        say: 'Last time, merge sort sorted each half by... calling merge sort. A function calling itself. Today we make that feel normal.',
        board: {
          title: '4: Recursion',
          lines: [
            'A function that calls itself on a SMALLER problem',
            'Base case: the answer is obvious, so stop',
            'Recursive case: shrink the problem, call yourself',
            'Perfect for nested things: folders, lists, trees',
          ],
        },
      },
      { say: "Here's one from real life. You're in a long line for coffee and want to know your position. You can't see the front." },
      { say: 'So you ask the person ahead of you: “what number are you?” They don’t know either, so they ask the person ahead of them. And so on.' },
      { say: 'The person at the very front knows: “I’m number one.” That is the base case. Each answer comes back down the line, plus one.' },
      { say: "That's recursion. Everyone does the same small job: ask, then add one. Nobody needs to see the whole line." },
      { say: 'Why a coffee line? Because nobody in it does anything clever. Each person does one tiny step and passes the rest of the question on.' },
      {
        say: 'Factorial is the classic example. 4 factorial is 4 × 3 × 2 × 1. Notice something: that is 4 times 3 factorial.',
        board: {
          title: 'Two Parts, Always',
          lines: ['Base case: when to stop', 'Recursive case: a smaller version of the same problem'],
          code: `function factorial(n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);   // recursive
}

factorial(4); // 4 * 3 * 2 * 1 = 24`,
        },
      },
      { say: 'So factorial(n) is n times factorial(n - 1). And factorial(1) is just 1. That is the person at the front of the line.' },
      { say: 'Why does the base case matter so much? Without it, the function calls itself forever. Well, until the computer runs out of room.' },
      {
        say: 'And that room has a name: the call stack.',
        board: {
          title: 'The Call Stack',
          lines: ['Each call waits on the stack until the one above it answers', 'Too deep, or no base case → a stack overflow error'],
          code: `factorial(4)
  factorial(3)
    factorial(2)
      factorial(1) → 1
    2 * 1 = 2
  3 * 2 = 6
4 * 6 = 24`,
        },
      },
      { say: 'Every call that is waiting for an answer sits on the stack, like plates. Remember stacks from CS 201? Last in, first out. Here it is in the wild.' },
      { say: 'factorial(1) answers first, even though it was called last. Then the answers unwind back down the stack, one by one.' },
      { say: 'Forget the base case and JavaScript gives up with “Maximum call stack size exceeded”. When you see that, check your base case first.' },
      {
        check: {
          ask: 'What happens when a recursive function has no base case?',
          replies: [
            'It returns undefined',
            'It calls itself until the call stack runs out of room',
            'JavaScript adds a base case for you',
            'It runs once and stops',
          ],
          right: 1,
          why: 'Each call makes another call, and none of them ever returns. The waiting calls pile up on the call stack until there is no room left, and JavaScript throws “Maximum call stack size exceeded”.',
        },
      },
      {
        say: 'Honestly? Factorial is easier with a loop. So why bother with recursion? Because some problems are SHAPED like recursion.',
        board: {
          title: 'Nested Data Is Recursive',
          lines: ['A list can hold lists, which hold lists …'],
          code: `sumNested([1, [2, 3], [4, [5]]]); // 15

function sumNested(list) {
  let total = 0;
  for (const x of list) {
    if (Array.isArray(x)) total += sumNested(x);
    else total += x;
  }
  return total;
}`,
        },
      },
      { say: "A list that holds lists that hold lists. How deep? You don't know. Plain loops struggle with unknown depth. Recursion handles it naturally." },
      { say: "Read it out loud. Add up a list. If an item is a number, add it. If an item is itself a list, add IT up... the same way. That's all." },
      { say: 'Where is the base case? Hidden. A list with no lists inside: the loop finishes and returns without calling itself again.' },
      {
        check: {
          ask: 'What does sumNested([[1], [], [2, [3]]]) return?',
          replies: ['6', '3', 'An error, because of the empty list', '[1, 2, 3]'],
          right: 0,
          why: '1 + 0 + (2 + 3) = 6. The empty list is fine: its loop runs zero times and it returns 0. Empty inputs are often the easiest base case of all.',
        },
      },
      {
        say: "Now the most useful shape of all. Folders. You've used them every day of your life.",
        board: {
          title: 'A Tree of Folders',
          lines: ['Size of a folder = its own files + the size of each subfolder'],
          code: `{ name: 'Deals', files: [120],
  folders: [
    { name: 'Photos', files: [40, 60],
      folders: [] },
    { name: 'Leases', files: [15],
      folders: [
        { name: 'Old', files: [5],
          folders: [] },
      ] },
  ] }`,
        },
      },
      { say: 'How big is the Deals folder? Its own files, plus the size of each folder inside it. And how big is each of those? Same question. Recursion.' },
      { say: "Files on your computer. Replies to comments. An org chart. The HTML of a web page. All trees. All recursive." },
      { say: 'A trick for writing any recursive function: write the base case first. Then pretend the function already works on smaller inputs, and use it.' },
      {
        note: {
          prompt: 'Write the two parts every recursive function needs, and what goes wrong if either one is missing.',
          example: 'Base case: a small case I can answer straight away. Without it: endless calls and a stack overflow. Recursive case: call myself on a SMALLER piece. If it does not shrink, it never reaches the base case.',
        },
      },
      {
        code: {
          title: 'How Big Is This Folder?',
          kind: 'js',
          prompt: 'A folder is an object `{ name, files, folders }`. `files` is an array of file sizes in MB, and `folders` is an array of more folders, shaped the same way.\n\nWrite `folderSize(folder)` that returns the total size of every file in the folder AND in every folder inside it, however deep. Use recursion: a folder’s size is its own files plus `folderSize` of each subfolder.',
          starter: `const deals = {
  name: 'Deals', files: [120],
  folders: [
    { name: 'Photos', files: [40, 60], folders: [] },
    { name: 'Leases', files: [15], folders: [
      { name: 'Old', files: [5], folders: [] },
    ] },
  ],
};

function folderSize(folder) {
  let total = 0;
  // add up this folder's own files
  // then add the size of each subfolder (call yourself!)
  return total;
}

console.log(folderSize(deals)); // 240
`,
          tests: [
            { name: 'the whole tree is 240', run: 'folderSize(deals)', expect: 240 },
            { name: 'a folder with no subfolders', run: 'folderSize(deals.folders[0])', expect: 100 },
            { name: 'a folder with one subfolder', run: 'folderSize(deals.folders[1])', expect: 20 },
            { name: 'an empty folder is 0', run: "folderSize({ name: 'New', files: [], folders: [] })", expect: 0 },
            { name: 'deep nesting', run: "folderSize({ name: 'a', files: [1], folders: [{ name: 'b', files: [], folders: [{ name: 'c', files: [2, 3], folders: [] }] }] })", expect: 6 },
          ],
          hints: [
            'First loop: `for (const size of folder.files) total += size;`',
            'Second loop: for each `sub` in `folder.folders`, add `folderSize(sub)` to `total`. Trust it to work.',
            'Where is the base case? A folder whose `folders` array is empty: the second loop runs zero times, and the function returns just its own files.',
          ],
          solution: `const deals = {
  name: 'Deals', files: [120],
  folders: [
    { name: 'Photos', files: [40, 60], folders: [] },
    { name: 'Leases', files: [15], folders: [
      { name: 'Old', files: [5], folders: [] },
    ] },
  ],
};

function folderSize(folder) {
  let total = 0;
  for (const size of folder.files) total += size;
  for (const sub of folder.folders) total += folderSize(sub);
  return total;
}

console.log(folderSize(deals));
`,
          after: 'That is what your computer does when it shows a folder’s size. Two loops and one leap of faith.',
        },
      },
      { pause: PAUSE },
      {
        say: "Let's close the loop on last lesson. Merge sort, written the way it was meant to be written: recursively.",
        board: {
          title: 'Merge Sort, Recursively',
          lines: [
            '0 or 1 items? Already sorted: return it (base case)',
            'Split the list at the middle',
            'mergeSort each half (trust it!)',
            'merge the two sorted halves, and return that',
          ],
        },
      },
      { say: "The hardest part of recursion isn't the code. It's trust. When you call mergeSort on a half, trust that it comes back sorted. Then merge." },
      { say: "Notice the base case again: a list of zero or one items. You can't sort it any more than it already is." },
      { say: "Some call that the “leap of faith”. I call it delegation. Like running a business: hand off half the job, trust the result, combine." },
      {
        code: {
          title: 'Merge Sort',
          kind: 'js',
          prompt: '`merge(left, right)` is already written for you: it merges two sorted arrays into one sorted array.\n\nWrite `mergeSort(list)` recursively. If the list has 0 or 1 items, return it. Otherwise split it at the middle with `slice`, `mergeSort` each half, and return `merge` of the two sorted halves. Do not use the built-in sort method.',
          starter: `function merge(left, right) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) out.push(left[i++]);
    else out.push(right[j++]);
  }
  return [...out, ...left.slice(i), ...right.slice(j)];
}

function mergeSort(list) {
  // base case: 0 or 1 items → return list
  // split at the middle, mergeSort each half, merge
  return list;
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
`,
          tests: [
            { name: 'sorts seven numbers', run: 'mergeSort([38, 27, 43, 3, 9, 82, 10])', expect: [3, 9, 10, 27, 38, 43, 82] },
            { name: 'sorts two numbers', run: 'mergeSort([2, 1])', expect: [1, 2] },
            { name: 'keeps duplicates', run: 'mergeSort([5, 1, 5, 1])', expect: [1, 1, 5, 5] },
            { name: 'an empty list', run: 'mergeSort([])', expect: [] },
            { name: 'one item', run: 'mergeSort([4])', expect: [4] },
            {
              name: 'sorts 10,000 numbers',
              run: '(() => { const big = Array.from({ length: 10000 }, (_, i) => (i * 7919) % 10007); const s = mergeSort(big); return s.length === 10000 && s.every((v, k) => k === 0 || s[k - 1] <= v); })()',
              expect: true,
            },
            { name: 'does not use the built-in sort', uses: '^(?![\\s\\S]*\\.sort\\()' },
          ],
          hints: [
            'Base case first: `if (list.length <= 1) return list;`',
            'The middle is `Math.floor(list.length / 2)`. Then `list.slice(0, mid)` and `list.slice(mid)` are the two halves.',
            'const left = mergeSort(list.slice(0, mid));\nconst right = mergeSort(list.slice(mid));\nreturn merge(left, right);',
          ],
          solution: `function merge(left, right) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) out.push(left[i++]);
    else out.push(right[j++]);
  }
  return [...out, ...left.slice(i), ...right.slice(j)];
}

function mergeSort(list) {
  if (list.length <= 1) return list;
  const mid = Math.floor(list.length / 2);
  const left = mergeSort(list.slice(0, mid));
  const right = mergeSort(list.slice(mid));
  return merge(left, right);
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
`,
          after: 'Five lines, O(n log n), and ten thousand numbers sorted in a blink. That is recursion earning its keep.',
        },
      },
      {
        explain: {
          ask: 'How would you find the total size of a folder that has folders inside it, which have folders inside them? Why does recursion fit?',
          look: ['base case', 'subfolder', 'itself', 'smaller'],
          model: "A folder's size is its own files plus the size of each subfolder. To get a subfolder's size I ask the same question again, so the function calls itself on each smaller folder. The base case is a folder with no subfolders: just add up its files.",
        },
      },
      { say: 'Next time, our last lesson: choosing between algorithms. We take something slow and make it fast. Bring your “why”.' },
    ],
    recap: [
      'A recursive function calls itself on a smaller version of the same problem.',
      'Every recursive function needs a base case (stop) and a recursive case (shrink and call again).',
      'Waiting calls sit on the call stack. No base case means a stack overflow.',
      'Recursion fits nested data: lists in lists, folders in folders, any tree.',
    ],
    words: [
      { term: 'recursion', means: 'Solving a problem by having a function call itself on a smaller piece of it.' },
      { term: 'base case', means: 'The simplest case, answered straight away, where the recursion stops.' },
      { term: 'recursive case', means: 'The step where the function calls itself on a smaller problem.' },
      { term: 'call stack', means: 'The pile of function calls still waiting for an answer. The last one called finishes first.' },
      { term: 'stack overflow', means: 'The error when calls pile up past the stack’s room, usually from a missing base case.' },
      { term: 'tree', means: 'Data where each item can hold more items of the same kind, like folders inside folders.' },
    ],
    homework: {
      deed: 'Write a Node script that lists every file in a folder, recursively',
      how: '1. Make a small test folder with a few files and two or three folders inside it (and one inside one of those).\n2. Next to it, create list.js in VS Code with:\n   const fs = require(\'fs\');\n   const path = require(\'path\');\n   function list(dir, depth = 0) {\n     for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {\n       console.log(\'  \'.repeat(depth) + entry.name);\n       if (entry.isDirectory()) list(path.join(dir, entry.name), depth + 1);\n     }\n   }\n   list(\'./test\');\n3. Run it in the terminal: node list.js\n4. In your notebook, mark where the base case is (a folder with no folders inside) and where the recursive call is.\n5. Bonus: change it to add up file sizes with fs.statSync(file).size, like folderSize. Do not point it at a huge folder such as node_modules.',
      link: 'https://javascript.info/recursion',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'cs301-5',
    title: 'Choosing the Faster Solution',
    minutes: 15,
    goals: [
      'Find the Big-O of a solution by reading its loops, including hidden ones',
      'Turn an O(n²) nested loop into O(n) with a Set or a Map',
      'Decide when a faster algorithm is worth it, and when simple is better',
    ],
    steps: [
      {
        say: 'Last lesson of the term. Today you put it all together: look at slow code, ask why it is slow, and make it fast.',
        board: {
          title: '5: Choosing the Faster Solution',
          lines: [
            'Read the loops: find the Big-O',
            'Spot the repeated work',
            'Trade a little memory for a lot of speed',
            'Keep it simple when n is small',
          ],
        },
      },
      { say: "Here's a problem from your own world. You've pulled 5,000 comps from three sources. Some addresses appear twice. Find them." },
      {
        say: "Here's the first solution most people write. It works. Read the loops and tell me: what is its Big-O?",
        board: {
          title: 'The Slow Way',
          code: `function hasDuplicate(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] === list[j]) return true;
    }
  }
  return false;
}`,
        },
      },
      {
        check: {
          ask: 'What is the Big-O of hasDuplicate on the board?',
          replies: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          right: 3,
          why: 'A loop inside a loop over the same list: every address is compared with every later one. About n²/2 comparisons, which is O(n²).',
        },
      },
      { say: '5,000 comps means about 12 million comparisons. Fine, actually. But 500,000 comps? About 125 billion. Now your report takes hours.' },
      { say: 'So ask the question I always ask. Why is it slow? What work is being repeated?' },
      { say: 'For each address, we re-scan the list asking “have I seen you before?” The same question, again and again, the slow way.' },
      {
        say: "What if we just... remembered? Keep everything we've seen in a Set. Asking a Set “do you have this?” is about O(1).",
        board: {
          title: 'The Fast Way: Remember What You Saw',
          lines: ['One pass, about O(1) per check → O(n)', 'The cost: memory for the Set, O(n) space'],
          code: `function hasDuplicate(list) {
  const seen = new Set();
  for (const item of list) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}`,
        },
      },
      { say: 'One loop. Each check about O(1). So the whole thing is O(n). 500,000 comps: half a million steps instead of 125 billion.' },
      { say: 'Nothing is free, though. The Set uses memory: one slot per address. We traded space for time. That trade is almost always worth it.' },
      {
        say: 'Big-O measures memory too. We call it space complexity. The Set version uses O(n) space; the nested loops used almost none.',
        board: {
          title: 'Time vs Space',
          lines: [
            'Time complexity: how many steps',
            'Space complexity: how much extra memory',
            'A Set or Map trades memory for speed',
            'Or sort first (O(n log n)): repeats end up side by side',
          ],
        },
      },
      { say: 'Another way: sort the list first. Then duplicates sit next to each other, and one pass comparing neighbors finds them. Why might you pick that?' },
      { say: "If memory is tight, or the data arrives already sorted. Different situations, different best answers. That's what “choosing” means." },
      {
        say: 'And watch out for hidden loops. .includes(), .indexOf() and .find() each walk the array. Put one inside a for loop, and you have O(n²) in disguise.',
        board: {
          title: 'Hidden Loops',
          lines: ['.includes, .indexOf, .find, .filter: each is a loop', 'Inside another loop → O(n²), even if it looks like one loop'],
          code: `for (const a of addresses) {
  if (seenList.includes(a)) …   // O(n) inside!
}

for (const a of addresses) {
  if (seenSet.has(a)) …         // O(1) inside
}`,
        },
      },
      {
        check: {
          ask: 'You must check 1 million addresses for duplicates, and memory is no problem. What is the best choice?',
          replies: [
            'Nested loops: simple, and O(n²)',
            'A Set: one pass, O(n)',
            'An array with .includes() inside the loop',
            'Binary search on the unsorted list',
          ],
          right: 1,
          why: 'With memory to spare, a Set gives one pass at about O(1) per check: O(n). Nested loops and .includes() inside a loop are both O(n²), around half a trillion steps, and binary search needs sorted data.',
        },
      },
      {
        note: {
          prompt: 'Write today’s pattern in your own words: how to turn “a loop inside a loop” into one loop. Use an example of your own.',
          example: 'If the inner loop only asks “have I seen this?” or “where is this?”, replace it with a Set or Map that I fill as I go. One pass, O(n), at the cost of some memory.',
        },
      },
      {
        say: 'Real addresses are messy, though. “12 Oak St” and “ 12 oak st ” are the same building. To a computer, they are different strings.',
        board: {
          title: 'Clean, Then Compare',
          lines: ['Normalize before you compare', 'The clean key goes in the Set or Map, not the raw text'],
          code: `const key = (a) => a.trim().toLowerCase();

key(' 12 Oak St ');  // '12 oak st'
key('12 OAK ST');    // '12 oak st'`,
        },
      },
      { say: 'So we normalize: trim the spaces and lowercase it, and use that as the key. Cleaning data is half of real-world algorithm work.' },
      { say: 'Your own site does this every day. A comp typed with slightly different spacing is still the same building, and it should count once.' },
      {
        code: {
          title: 'Find the Duplicate Addresses',
          kind: 'js',
          prompt: 'Write `findDuplicates(addresses)` that returns an array of every address that appears more than once, each listed once, in the order they FIRST appear in the list.\n\nAddresses that differ only by spaces at the ends or by upper/lower case are the same: compare `address.trim().toLowerCase()`, and return that cleaned form. Use a Map (or Set) so it runs in O(n), with no loop inside a loop.',
          starter: `const addresses = [
  '12 Oak St', '88 Bay Rd', ' 12 oak st', '5 Hill Ave',
  '88 BAY RD', '9 Elm Ct', '12 Oak St',
];

function findDuplicates(addresses) {
  const counts = new Map();
  // 1. count each cleaned address
  // 2. keep the ones counted more than once
  return [];
}

console.log(findDuplicates(addresses));
`,
          tests: [
            { name: 'finds both repeated addresses', run: 'findDuplicates(addresses)', expect: ['12 oak st', '88 bay rd'] },
            { name: 'lists an address once, even if it appears three times', run: "findDuplicates(['A', 'a', ' A ']).length", expect: 1 },
            { name: 'keeps first-seen order', run: "findDuplicates(['b', 'a', 'a', 'b'])", expect: ['b', 'a'] },
            { name: 'no repeats gives an empty array', run: "findDuplicates(['1 Main St', '2 Main St'])", expect: [] },
            { name: 'an empty list', run: 'findDuplicates([])', expect: [] },
            { name: 'one address', run: "findDuplicates(['1 Main St'])", expect: [] },
            { name: 'works on 20,000 addresses', run: "findDuplicates(Array.from({ length: 20000 }, (_, i) => 'Lot ' + (i % 10000))).length", expect: 10000 },
            { name: 'uses a Map or a Set', uses: 'new (Map|Set)\\b' },
          ],
          hints: [
            'Clean each address first: `const key = a.trim().toLowerCase();`',
            'Count with `counts.set(key, (counts.get(key) ?? 0) + 1);`. A Map remembers the order its keys were first added.',
            'Then loop `for (const [key, n] of counts)` and push `key` when `n > 1`. Two loops one after the other is still O(n).',
          ],
          solution: `const addresses = [
  '12 Oak St', '88 Bay Rd', ' 12 oak st', '5 Hill Ave',
  '88 BAY RD', '9 Elm Ct', '12 Oak St',
];

function findDuplicates(addresses) {
  const counts = new Map();
  for (const a of addresses) {
    const key = a.trim().toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const out = [];
  for (const [key, n] of counts) {
    if (n > 1) out.push(key);
  }
  return out;
}

console.log(findDuplicates(addresses));
`,
          after: 'Two loops in a row, not one inside the other: O(n). On 500,000 comps, that is the difference between hours and under a second.',
        },
      },
      { pause: PAUSE },
      {
        say: "Now a warning, because I'd be a bad teacher without it. Fast isn't always the goal.",
        board: {
          title: 'When Simple Wins',
          lines: [
            'Small n? The simple version is fine',
            'Readable code is cheaper to fix',
            'Measure before you optimize',
            'Speed up the part that is actually slow',
            'Pick the right Big-O first; clever tricks last',
          ],
        },
      },
      { say: "Measure first. If a page is slow, time each part. Nine times out of ten, the slow part isn't where you guessed." },
      { say: 'If a list will never hold more than twenty items, the nested loop is fine. When n is small, clear code beats clever code.' },
      { say: 'But when data can grow, and in a business it always grows, pick the right shape of algorithm from the start. Why? Because rewrites are expensive.' },
      {
        say: 'Your final problem pulls the whole term together. Clean the data, skip repeats, sort it, and find the middle.',
        board: {
          title: 'Final: Median Price per Square Foot',
          lines: [
            '1. Skip repeated addresses (a Set of clean keys)',
            '2. Price per sqft for each comp you keep',
            '3. Sort the numbers with a comparator',
            '4. Median: the middle one; even count? average the two',
            '5. Round to whole dollars',
          ],
        },
      },
      { say: 'Why the median, not the average? One mansion in your comps drags the average way up. The median barely notices it. Real estate leans on it.' },
      {
        code: {
          title: 'Final: Median Price per Foot',
          kind: 'js',
          prompt: 'Write `medianPpsf(comps)`. Each comp is `{ address, price, sqft }`.\n\n1. Skip any comp whose address, cleaned with `trim().toLowerCase()`, you have already seen. Keep the first one.\n2. Work out price per square foot for each comp you keep: `price / sqft`.\n3. Sort those numbers and return the median, rounded with `Math.round`. For an even count, the median is the average of the two middle numbers.\n\nIf there are no comps, return `null`.',
          starter: `const comps = [
  { address: '12 Oak St', price: 410000, sqft: 2000 },
  { address: '88 Bay Rd', price: 650000, sqft: 2600 },
  { address: '12 OAK ST', price: 999999, sqft: 1000 },
  { address: '5 Hill Ave', price: 360000, sqft: 1600 },
];

function medianPpsf(comps) {
  // 1. skip repeats (a Set of cleaned addresses)
  // 2. price / sqft for each one you keep
  // 3. sort the numbers, pick the middle, round it
  return null;
}

console.log(medianPpsf(comps)); // 225
`,
          tests: [
            { name: 'median of the unique comps is 225', run: 'medianPpsf(comps)', expect: 225 },
            { name: 'skips a repeat even with odd spacing and case', run: "medianPpsf([{ address: 'A', price: 100, sqft: 1 }, { address: ' a ', price: 900, sqft: 1 }, { address: 'B', price: 300, sqft: 1 }])", expect: 200 },
            { name: 'averages the middle two for an even count', run: "medianPpsf([{ address: 'A', price: 300, sqft: 1 }, { address: 'B', price: 100, sqft: 1 }, { address: 'C', price: 400, sqft: 1 }, { address: 'D', price: 200, sqft: 1 }])", expect: 250 },
            { name: 'sorts numbers as numbers, not text', run: "medianPpsf([{ address: 'A', price: 90, sqft: 1 }, { address: 'B', price: 100, sqft: 1 }, { address: 'C', price: 5, sqft: 1 }])", expect: 90 },
            { name: 'one comp, rounded to whole dollars', run: "medianPpsf([{ address: 'A', price: 1000, sqft: 3 }])", expect: 333 },
            { name: 'no comps gives null', run: 'medianPpsf([])', expect: null },
            { name: 'uses a Set or a Map', uses: 'new (Set|Map)\\b' },
          ],
          hints: [
            'Keep `const seen = new Set();` and `const ppsf = [];`. For each comp: clean the address into a key, `continue` if `seen.has(key)`, otherwise add the key and push `c.price / c.sqft`.',
            'If `ppsf` is empty, return `null`. Otherwise sort it with `(a, b) => a - b` and find `const mid = Math.floor(ppsf.length / 2);`',
            'Odd count: the median is `ppsf[mid]`. Even count: `(ppsf[mid - 1] + ppsf[mid]) / 2`. Return `Math.round(median)`.',
          ],
          solution: `const comps = [
  { address: '12 Oak St', price: 410000, sqft: 2000 },
  { address: '88 Bay Rd', price: 650000, sqft: 2600 },
  { address: '12 OAK ST', price: 999999, sqft: 1000 },
  { address: '5 Hill Ave', price: 360000, sqft: 1600 },
];

function medianPpsf(comps) {
  const seen = new Set();
  const ppsf = [];
  for (const c of comps) {
    const key = c.address.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    ppsf.push(c.price / c.sqft);
  }
  if (ppsf.length === 0) return null;
  ppsf.sort((a, b) => a - b);
  const mid = Math.floor(ppsf.length / 2);
  const median = ppsf.length % 2 === 1
    ? ppsf[mid]
    : (ppsf[mid - 1] + ppsf[mid]) / 2;
  return Math.round(median);
}

console.log(medianPpsf(comps));
`,
          after: 'Skip repeats in O(n), sort in O(n log n), pick the middle in O(1): O(n log n) overall. A real valuation tool, and you know exactly why it is fast.',
        },
      },
      {
        explain: {
          ask: 'Your partner matches 200,000 comps to 200,000 tax records by address with a loop inside a loop. It takes hours. What would you change, and why is it faster?',
          look: ['Map', 'O(n)', 'nested', 'lookup'],
          model: 'The nested loops compare every comp with every record: O(n²), about 40 billion checks. I would put the tax records in a Map keyed by the cleaned address, once, then look each comp up in about O(1). Two passes, O(n): seconds instead of hours.',
        },
      },
      { say: 'Look at what you can do now. Count steps. Search in log time. Sort, recurse, and turn a slow loop into a fast one.' },
      { say: "That's the core of most coding interviews. And of most fast software." },
      { say: 'More than that: you can look at any slow program and ask why. That question is the whole class. Go and ask it of everything.' },
    ],
    recap: [
      'Read the loops to find the Big-O, and watch for hidden loops like .includes() inside a for loop.',
      'If an inner loop only asks “have I seen this?” or “where is this?”, a Set or Map turns O(n²) into O(n).',
      'Faster time often costs memory: that is the space-for-time trade.',
      'Normalize messy data (trim, lowercase) before you compare it.',
      'When n is small, simple and readable wins. When data will grow, choose the right Big-O from the start.',
    ],
    words: [
      { term: 'time complexity', means: 'How the number of steps grows with the input, written in Big-O.' },
      { term: 'space complexity', means: 'How the extra memory an algorithm needs grows with the input.' },
      { term: 'hidden loop', means: 'A built-in like .includes() or .find() that walks the whole array, so it costs O(n) every time.' },
      { term: 'normalize', means: 'Clean data into one standard form, such as trimmed and lowercase, so equal things compare equal.' },
      { term: 'median', means: 'The middle value of a sorted list (or the average of the two middle ones). Outliers barely move it.' },
    ],
    homework: {
      deed: 'Rewrite a slow nested loop in my own code with a Set or a Map',
      how: '1. Open a project of yours in VS Code: your own site, or your CS 201 exercises.\n2. Press Ctrl+Shift+F (Cmd+Shift+F on a Mac) and search for loops. Look for a loop inside a loop, or .includes(), .indexOf() or .find() inside a loop: a hidden loop.\n3. Write its Big-O in a comment above it, and why.\n4. Rewrite it with a Set or a Map built once before the loop. Run it and check you get the same answers.\n5. Time both versions with console.time() on a big made-up list (for example 50,000 items) and write the times down.\n6. In your notebook: one sentence on what you changed and why it is faster. If you could not find a slow loop, write the duplicate-finder for a list of your own comps instead.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
    },
  },
  // ───────────────────────────────────────────── 6
  {
    id: 'cs301-6',
    title: 'Reading Big-O in Real Code',
    minutes: 14,
    goals: [
      'Read a function and name its Big-O, including loops hidden inside built-ins',
      'Tell a fixed inner loop from one that grows with the input',
      'Check a guess by counting steps and by doubling the input',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the shapes. Now you read real code and name its cost, the way a reviewer does.',
        board: {
          title: 'Reading Big-O',
          lines: [
            'Unit 2 · Practice',
            'Name the cost of code you did not write',
            'Find the loops, find what they run over',
            'Then check the guess with a count',
          ],
        },
      },
      { say: 'This is the skill you will use most. Nobody asks you to recite definitions. They show you a function and ask, “will this hold up?”' },
      {
        say: 'I use four questions every time. Ask them in order and the answer falls out.',
        board: {
          title: 'Four Questions',
          lines: [
            '1. What is n? (what grows?)',
            '2. Where are the loops, hidden ones too?',
            '3. Nested multiplies. One after another adds.',
            '4. Keep the biggest term, drop constants',
          ],
        },
      },
      {
        say: 'Two snippets. The first is easy. The second looks innocent. Name the cost of each.',
        board: {
          title: 'Snippets A and B',
          code: `// A: total the prices
for (const c of comps) total += c.price;

// B: how many repeat addresses?
let dup = 0;
const seen = [];
for (const c of comps) {
  if (seen.includes(c.address)) dup++;
  else seen.push(c.address);
}`,
        },
      },
      { say: 'A is O(n): one look per comp. B has one loop on the page, but includes() is a loop too. It walks the seen list from the start every time.' },
      {
        check: {
          ask: 'In snippet B, the seen array can grow to about n items. What is the Big-O of the whole snippet?',
          replies: ['O(n), because there is only one for loop', 'O(n²), because includes() walks the array inside the loop', 'O(log n), because seen is searched', 'O(1)'],
          right: 1,
          why: 'includes() is a hidden loop. A loop of n steps that calls a loop of up to n steps is n times n: O(n²). A Set would make each check O(1).',
        },
      },
      {
        say: 'Two more traps, in one board. One loop inside a loop that is NOT n². One loop that is far cheaper than it looks.',
        board: {
          title: 'Snippets C and D',
          code: `// C: five fixed checks per comp
for (const c of comps) {
  for (let k = 0; k < 5; k++) check(c, k);
}

// D: halve until one is left
let n = comps.length, steps = 0;
while (n > 1) {
  n = Math.floor(n / 2);
  steps++;
}`,
        },
      },
      { say: 'C: the inner loop always runs exactly 5 times, whatever n is. That is 5n steps, so O(n). Only a loop that grows with the input multiplies.' },
      { say: 'D halves n each time around, so it runs about log₂ n times: about 20 for a million comps. Halving is the fingerprint of O(log n).' },
      {
        check: {
          ask: 'A function loops over n comps and, for each one, runs a loop of exactly 10 steps. What is its Big-O?',
          replies: ['O(n²)', 'O(10n), which is a different class from O(n)', 'O(n)'],
          right: 2,
          why: 'The inner loop is a constant, so the total is 10n steps. We drop the constant 10 and keep the shape: O(n).',
        },
      },
      { say: 'Now sequences. Sort a list, then loop over it once. Sorting costs n log n, the loop n. The total is O(n log n): the biggest term wins.' },
      {
        say: 'Real code often has two inputs. Be careful not to call both of them n.',
        board: {
          title: 'Two Inputs: n and m',
          lines: [
            'n comps, m rents, one find() per comp over the rents',
            'Cost: n × m, not n²',
            'Say what each letter stands for',
            'It is only n² if m is about the same as n',
          ],
        },
      },
      { say: 'When you say “O(n²)” in a review, say what n is. “O(n times m), where m is the number of rents” is something a teammate can act on.' },
      { say: 'Last tool: the doubling test. Time it at n, then at 2n. Double means linear, four times means quadratic, barely changed means constant or log.' },
      {
        check: {
          ask: 'You time a function at 2,000 items, then at 4,000. The time goes from 0.1 s to 0.4 s. What is the likely shape?',
          replies: ['O(n²)', 'O(n)', 'O(log n)'],
          right: 0,
          why: 'Double the input, four times the time: that is the quadratic signature. Linear would have gone to about 0.2 s.',
        },
      },
      {
        solve: {
          title: 'Count the comparisons',
          prompt: 'A function loops over 2,000 comps. For each one it calls `rents.includes(rent)` on a list of 500 rents, and the rent is never found, so each call scans all 500. About how many comparisons in all?',
          answer: 1000000,
          unit: 'comparisons',
          hints: [
            'Each of the 2,000 comps costs one full scan of the 500 rents.',
            'Multiply: n times m, not n times n.',
          ],
          solution: 'The outer loop runs 2,000 times and each includes() makes 500 comparisons: 2,000 × 500 = 1,000,000.',
          after: 'A million is nothing for a computer. Now try 200,000 comps and 50,000 rents. That is the kind of jump that bites.',
        },
      },
      { say: 'Now count with code instead of guessing. Counting is how you settle an argument about speed without a stopwatch.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Count It, Do Not Guess',
          kind: 'js',
          prompt: 'Write two functions that each return `{ found, steps }` for a list of numbers: `found` is true if any value appears twice.\n\n`hasDuplicateSlow(list)` compares every pair (`i`, then `j` from `i + 1`), adding 1 to `steps` per comparison, and stops at the first match.\n\n`hasDuplicateFast(list)` uses a `Set`, adding 1 to `steps` per item looked at, and stops at the first repeat.',
          starter: `function hasDuplicateSlow(list) {
  let steps = 0;
  // compare each pair (i, j) with j > i
  // steps++ per comparison; return at the first match
  return { found: false, steps };
}

function hasDuplicateFast(list) {
  const seen = new Set();
  let steps = 0;
  // steps++ per item; return at the first repeat
  return { found: false, steps };
}
`,
          tests: [
            { name: 'slow: no repeats, all 6 pairs compared', run: 'hasDuplicateSlow([1, 2, 3, 4])', expect: { found: false, steps: 6 } },
            { name: 'slow: a repeat at the end still costs 6', run: 'hasDuplicateSlow([1, 2, 3, 3])', expect: { found: true, steps: 6 } },
            { name: 'slow: an early repeat stops early', run: 'hasDuplicateSlow([5, 5, 1])', expect: { found: true, steps: 1 } },
            { name: 'slow: an empty list takes no steps', run: 'hasDuplicateSlow([])', expect: { found: false, steps: 0 } },
            { name: 'fast: no repeats, one step per item', run: 'hasDuplicateFast([1, 2, 3, 4])', expect: { found: false, steps: 4 } },
            { name: 'fast: stops at the repeat', run: 'hasDuplicateFast([1, 2, 1, 4])', expect: { found: true, steps: 3 } },
            { name: 'fast: an empty list takes no steps', run: 'hasDuplicateFast([])', expect: { found: false, steps: 0 } },
            { name: 'the fast one uses a Set', uses: 'new Set' },
          ],
          hints: [
            'Slow: `for (let i = 0; i < list.length; i++)` with `for (let j = i + 1; j < list.length; j++)` inside. Do `steps++` before comparing.',
            'Slow: `if (list[i] === list[j]) return { found: true, steps };` and after both loops `return { found: false, steps };`.',
            'Fast: `for (const x of list) { steps++; if (seen.has(x)) return { found: true, steps }; seen.add(x); }`',
          ],
          solution: `function hasDuplicateSlow(list) {
  let steps = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      steps++;
      if (list[i] === list[j]) return { found: true, steps };
    }
  }
  return { found: false, steps };
}

function hasDuplicateFast(list) {
  const seen = new Set();
  let steps = 0;
  for (const x of list) {
    steps++;
    if (seen.has(x)) return { found: true, steps };
    seen.add(x);
  }
  return { found: false, steps };
}
`,
          after: 'Try both on 1,000 distinct numbers in your head: 499,500 steps against 1,000. That gap is the whole lesson.',
        },
      },
      { say: 'Notice the early return. Both stop at the first match, so “no repeats” is their worst case. That is why we quote the worst case.' },
      { say: 'The last habit is to say your check out loud in a review. “I counted 6 pairs for 4 items, so the formula n(n−1)/2 holds.” Evidence beats opinion.' },
      {
        solve: {
          title: 'Predict the time',
          prompt: 'An O(n²) function takes 3 seconds on 1,000 comps. About how long will it take on 4,000 comps?',
          answer: 48,
          tolerance: 2,
          unit: 'seconds',
          hints: [
            'The input is 4 times bigger. What does that do to n²?',
            'Four times the input is 4 × 4 = 16 times the work.',
          ],
          solution: '4,000 is 4 times 1,000, so the work is 4² = 16 times larger: 16 × 3 s = 48 s.',
          after: 'And that is why a feature that felt fine in testing can freeze in production.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions in order, then one example of a hidden loop and one of a fixed inner loop.',
          example: '1. What is n? 2. Where are the loops, hidden ones too? 3. Nested multiplies. 4. Biggest term wins. Hidden: includes(). Fixed: an inner loop that always runs 5 times.',
        },
      },
    ],
    recap: [
      'Ask four questions: what is n, where are the loops (hidden ones too), nested multiplies, keep the biggest term.',
      'A built-in like includes() or find() is a loop. Put it inside a loop over n and you have O(n²).',
      'An inner loop with a fixed count is just a constant. Halving at each step signals O(log n).',
      'Check a guess by counting steps or by the doubling test: double the input and see how the time changes.',
    ],
    words: [
      { term: 'worst case', means: 'The input that makes an algorithm do the most work. It is the promise a Big-O makes.' },
      { term: 'dominant term', means: 'The part of the cost that grows fastest. In n² + n it is n², and it is all that Big-O keeps.' },
      { term: 'doubling test', means: 'Time a function at n and at 2n. Twice the time is linear, four times is quadratic.' },
      { term: 'step count', means: 'A tally you keep inside code to see exactly how much work it did, instead of guessing.' },
    ],
    homework: {
      deed: 'Label three loops in real code with Big-O and test one by doubling',
      how: '1. Open a project of your own, or any small open-source project on GitHub, in VS Code.\n2. Find three functions that loop. For each, write one line in a text file: the function name, what n is, and your Big-O guess with a reason.\n3. Pick the one you think is the slowest. Open the browser console (F12) and copy it in with some made-up data.\n4. Time it with `console.time(\'t\'); f(data); console.timeEnd(\'t\');` for n = 1,000, then 2,000, then 4,000.\n5. Add the three times to your file. Did doubling n change the time the way your guess said? One sentence on what you found.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/console/time_static',
    },
  },

  // ───────────────────────────────────────────── 7
  {
    id: 'cs301-7',
    title: 'Binary Search Without the Bugs',
    minutes: 14,
    goals: [
      'Write a binary search that finds where a value belongs, even with duplicates',
      'Use an invariant to get the boundaries right and avoid endless loops',
      'Count how many items fall in a range with two searches',
    ],
    steps: [
      {
        say: 'You wrote binary search in unit one. Now we make it hard to get wrong. Binary search is easy to say and famously easy to write with a bug.',
        board: {
          title: 'Binary Search, Bug-Free',
          lines: [
            'Find where a value belongs, not only if it is there',
            'An invariant keeps the edges honest',
            'Two searches count a whole range',
          ],
        },
      },
      { say: 'Knuth notes the first binary search was published in 1946, but a bug-free one did not appear until 1962. The idea is simple. The edges are not.' },
      { say: 'Here is a real question. You have a million sale prices, sorted. How many sold for at least $400,000 and under $500,000?' },
      {
        say: 'The trick: do not look for a value. Ask for a position. Where does 400,000 belong in the sorted list, and where does 500,000?',
        board: {
          title: 'Count a Range',
          lines: [
            'firstAtLeast(x): first index whose value is ≥ x',
            'Sorted: [100, 200, 200, 300, 400, 400, 500]',
            'firstAtLeast(200) = 1',
            'count of 200 ≤ v < 400 = firstAtLeast(400) − firstAtLeast(200)',
          ],
        },
      },
      { say: 'The two searches subtract: 4 minus 1 is 3 items, which are 200, 200 and 300. No loop over the data at all. Two O(log n) searches.' },
      {
        say: 'I call this function lowerBound. Study the shape. It looks different from the find() you wrote before.',
        board: {
          title: 'lowerBound',
          code: `function lowerBound(a, x) {
  let lo = 0;
  let hi = a.length;      // one past the end
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;        // a[mid] >= x
  }
  return lo;
}`,
        },
      },
      { say: 'Here is the invariant, the promise that stays true on every pass: everything before lo is less than x, and everything from hi onward is at least x.' },
      { say: 'When lo meets hi, the two promises touch, and lo is exactly the first index that is at least x. The proof is the loop. That is why you can trust it.' },
      { say: 'Why does hi start at a.length, one past the end? The answer can be “after everything”, when x beats every item. Index length is legal.' },
      {
        check: {
          ask: 'lowerBound([10, 20, 20, 30], 20) returns what?',
          replies: ['0', '1', '2', '3'],
          right: 1,
          why: 'It returns the FIRST index whose value is at least 20, which is index 1. Even with duplicates, lowerBound always lands on the first.',
        },
      },
      {
        say: 'Now the classic bugs. If you remember one board from today, make it this one.',
        board: {
          title: 'The Three Classic Bugs',
          lines: [
            'lo = mid instead of mid + 1 → endless loop',
            'hi = length − 1 but loop lo < hi → misses the last item',
            'Not sorted, or sorted by a different key',
          ],
        },
      },
      { say: 'The endless loop is the most common. If lo = mid and mid equals lo, nothing moves. Every branch must shrink the range, or the loop never ends.' },
      {
        check: {
          ask: 'In lowerBound, a[mid] < x. Which line keeps the loop from running forever?',
          replies: ['lo = mid', 'lo = mid + 1', 'hi = mid + 1', 'hi = lo'],
          right: 1,
          why: 'mid + 1 steps past the item we have just ruled out, so the range always shrinks. lo = mid can leave lo exactly where it was.',
        },
      },
      { say: 'Test the edges every time: the empty list, smaller than everything, bigger than everything, a duplicate, and a miss in the middle.' },
      {
        say: 'Here is the edge set I keep in a notebook. Five cases catch almost every binary search bug.',
        board: {
          title: 'Five Edge Cases',
          lines: [
            'Empty list → 0',
            'x smaller than all → 0',
            'x bigger than all → length',
            'x equal to a duplicate → its first index',
            'x between two items → where it would go',
          ],
        },
      },
      {
        solve: {
          title: 'Count a range',
          prompt: 'The sorted prices are `[100, 200, 200, 300, 400, 400, 400, 500]`. Using the two-search trick, how many prices are at least 200 and under 400?',
          answer: 3,
          hints: [
            'firstAtLeast(200) is index 1. What is firstAtLeast(400)?',
            'firstAtLeast(400) is index 4. Subtract: 4 − 1.',
          ],
          solution: 'lowerBound(200) = 1 (the first 200). lowerBound(400) = 4 (the first 400). 4 − 1 = 3 items: 200, 200, 300.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'lowerBound and countInRange',
          kind: 'js',
          prompt: 'Write `lowerBound(a, x)`: the first index of the sorted array `a` whose value is at least `x`, or `a.length` if none. Use a binary search with `lo` and `hi`, not `filter`, `indexOf` or `findIndex`.\n\nThen write `countInRange(a, from, to)`: how many values `v` have `from <= v < to`, using two calls to `lowerBound`.',
          starter: `function lowerBound(a, x) {
  let lo = 0;
  let hi = a.length;
  // while lo < hi: look at the middle, then move lo or hi
  return lo;
}

function countInRange(a, from, to) {
  // two searches and a subtraction
  return 0;
}
`,
          tests: [
            { name: 'an empty list gives 0', run: 'lowerBound([], 5)', expect: 0 },
            { name: 'a duplicate gives its first index', run: 'lowerBound([10, 20, 20, 30], 20)', expect: 1 },
            { name: 'smaller than all gives 0', run: 'lowerBound([10, 20, 20, 30], 5)', expect: 0 },
            { name: 'bigger than all gives the length', run: 'lowerBound([10, 20, 20, 30], 35)', expect: 4 },
            { name: 'the last item is found', run: 'lowerBound([10, 20, 20, 30], 30)', expect: 3 },
            { name: 'a value between items', run: 'lowerBound([10, 20, 30], 25)', expect: 2 },
            { name: 'works on a long list', run: 'lowerBound(Array.from({ length: 1000 }, (_, i) => i * 2), 777)', expect: 389 },
            { name: 'countInRange 200 to 400', run: 'countInRange([100, 200, 200, 300, 400, 400, 400, 500], 200, 400)', expect: 3 },
            { name: 'countInRange 400 up to 401 counts the duplicates', run: 'countInRange([100, 200, 200, 300, 400, 400, 400, 500], 400, 401)', expect: 3 },
            { name: 'countInRange below everything is 0', run: 'countInRange([100, 200], 0, 100)', expect: 0 },
            { name: 'no filter, indexOf or findIndex', uses: '^(?![\\s\\S]*\\.(filter|indexOf|findIndex)\\()' },
          ],
          hints: [
            'Loop `while (lo < hi)` and take `const mid = Math.floor((lo + hi) / 2);`.',
            'If `a[mid] < x` then `lo = mid + 1;` otherwise `hi = mid;`. Return `lo`.',
            'countInRange is `lowerBound(a, to) - lowerBound(a, from)`.',
          ],
          solution: `function lowerBound(a, x) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function countInRange(a, from, to) {
  return lowerBound(a, to) - lowerBound(a, from);
}
`,
          after: 'That is the same trick a database uses to answer “between these two values” without reading the whole table.',
        },
      },
      { say: 'One last check on your own work. For a list of n items the loop runs at most about log₂(n+1) times, rounded up. A million items: 20 passes at most.' },
      {
        solve: {
          title: 'How many passes?',
          prompt: 'Binary search on a sorted list of 1,000,000 items. About how many passes does the loop make in the worst case? (Round up the base-2 logarithm.)',
          answer: 20,
          hints: [
            'Each pass halves the range. How many times can you halve 1,000,000 before one item is left?',
            '2^20 is 1,048,576, which is just over a million.',
          ],
          solution: 'log₂(1,000,000) ≈ 19.93, so rounded up it is 20. Twenty passes at most, for a million items.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what does lowerBound return, what is its invariant, and which two bugs do you now check for?',
          example: 'It returns the first index at least x. Before lo is less than x, from hi on is at least x. Bugs: lo = mid (endless loop) and hi = length − 1 (misses the end).',
        },
      },
    ],
    recap: [
      'lowerBound returns the first index whose value is at least x. That makes duplicates, misses and “after the end” all work the same way.',
      'An invariant (before lo is less than x, from hi on is at least x) is what makes the edges right.',
      'Every branch must shrink the range. lo = mid is the classic endless loop.',
      'Two lowerBound calls count a range in O(log n). Always test empty, smallest, largest, duplicate and in-between cases.',
    ],
    words: [
      { term: 'lower bound', means: 'The first position in a sorted list whose value is at least a given value.' },
      { term: 'invariant', means: 'A fact that stays true on every pass of a loop, used to prove the loop is right.' },
      { term: 'off-by-one', means: 'A bug where a boundary is one place too far or one too short, such as hi = length − 1.' },
      { term: 'edge case', means: 'An unusual input at the limits, such as an empty list, that often breaks code.' },
    ],
    homework: {
      deed: 'Write a binary search test list with the six edge cases',
      how: '1. Open the browser console (F12) or a file in VS Code.\n2. Type out lowerBound from today in your own words, without copying.\n3. Write a table of at least eight tests as comments or code: empty list, one item, smaller than everything, bigger than everything, a duplicate, a value between two items, the first item and the last item. Work out each expected answer by hand first.\n4. Run them all. If one fails, find out whether the code or your hand answer was wrong.\n5. Save the file. Add one line at the top: how many tests passed on the first run.',
      link: 'https://en.wikipedia.org/wiki/Binary_search',
    },
  },

  // ───────────────────────────────────────────── 8
  {
    id: 'cs301-8',
    title: 'Sorting Real Records',
    minutes: 14,
    goals: [
      'Sort records by several keys at once with one comparator',
      'Avoid the comparator and mutation traps that cause wrong or surprising results',
      'Pick the top few items and estimate a sort’s cost',
    ],
    steps: [
      {
        say: 'In unit one you sorted numbers. Real data is records: a city, a price, an address. Today you sort them the way a report needs.',
        board: {
          title: 'Sorting Records',
          lines: [
            'Sort by several keys: city, then price, then address',
            'Two traps: boolean comparators and mutation',
            'Top few items, and what a sort costs',
          ],
        },
      },
      { say: 'Case: your manager wants the monthly comps list. Group by city. Within a city, highest price first. If two tie, order by address.' },
      {
        say: 'One comparator does all three. The trick is that 0 is falsy in JavaScript, so || moves on to the next key only when the first one ties.',
        board: {
          title: 'Several Keys at Once',
          code: `comps.sort((a, b) =>
  a.city.localeCompare(b.city) ||
  b.price - a.price ||
  a.address.localeCompare(b.address)
);`,
        },
      },
      { say: 'Read it as a chain of tie-breakers. City first. If the cities are equal the first line gives 0, so the second runs. Price, then address.' },
      { say: 'Notice b.price − a.price puts the biggest first. Swap them (a − b) and the order flips to smallest first. For text use localeCompare, not subtraction.' },
      {
        check: {
          ask: 'Two comps are in the same city and have the same price. In the comparator on the board, which key decides their order?',
          replies: ['The address', 'The city again', 'Nothing, so they are random'],
          right: 0,
          why: 'The city line and the price line both return 0 for a tie, so the || chain falls through to the address.',
        },
      },
      {
        say: 'Now the nastiest trap in sorting. A comparator that returns true or false.',
        board: {
          title: 'The Boolean Trap',
          lines: [
            'Wrong: (a, b) => a.price > b.price',
            'It returns true or false: 1 or 0, never negative',
            'The sort cannot tell “less than” from “equal”',
            'Right: (a, b) => a.price - b.price',
          ],
        },
      },
      { say: 'A comparator must say three things: negative for “a first”, zero for “tie”, positive for “b first”. A boolean says only two, so it misleads.' },
      {
        check: {
          ask: 'Which comparator sorts prices from lowest to highest, correctly?',
          replies: ['(a, b) => a > b', '(a, b) => b - a', '(a, b) => a - b', '(a, b) => a < b'],
          right: 2,
          why: 'a − b is negative when a is smaller, so a goes first: ascending. b − a would be descending, and the two comparisons return only true or false.',
        },
      },
      {
        say: 'Second trap: sort() changes the array you give it. A function that sorts its own argument can scramble data somebody else was still using.',
        board: {
          title: 'Do Not Scramble Their Data',
          lines: [
            'array.sort() reorders the original array',
            'Copy first, then sort the copy',
            'Spread syntax makes the copy',
          ],
          code: `const sorted = [...comps].sort(byCityThenPrice);`,
        },
      },
      { say: 'When a bug report says “the list changed order by itself,” this is my first suspect. The copy costs O(n), nothing next to the sort.' },
      {
        say: 'Dates sort well as text only if they are written the right way round: year, month, day.',
        board: {
          title: 'Dates as Text',
          lines: [
            '"2024-03-09" sorts correctly as text',
            '"03/09/2024" does not',
            'Year first, then month, then day',
            'Zero-pad: "2024-03-09" not "2024-3-9"',
          ],
        },
      },
      { say: 'ISO dates (2024-03-09) compare correctly with plain < and >. An American 03/09/2024 would sort March of 2023 after February of 2024.' },
      { say: 'Top few items: sort a copy, slice the first k. That is O(n log n), fine for thousands of rows. For millions, programmers keep a small heap.' },
      { say: 'A rough cost to carry in your head: sorting n items takes about n times log₂ n comparisons. For 1,000 items that is about 10,000 comparisons.' },
      {
        solve: {
          title: 'Estimate the sort',
          prompt: 'Merge sort takes about n × log₂(n) comparisons. About how many for 1,024 items? (1,024 is 2 to the power 10.)',
          answer: 10240,
          tolerance: 300,
          unit: 'comparisons',
          hints: [
            'log₂(1,024) is 10, because 2^10 = 1,024.',
            'Multiply: 1,024 × 10.',
          ],
          solution: 'log₂(1,024) = 10, so n × log₂ n = 1,024 × 10 = 10,240 comparisons. A quadratic sort would need about half a million.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Sort the Comps Report',
          kind: 'js',
          prompt: 'Write `sortComps(comps)`: return a NEW array sorted by `city` (A to Z), then `price` (highest first), then `address` (A to Z). Do not change the array you were given.\n\nThen write `topPrices(prices, k)`: the `k` highest prices, highest first, without changing `prices`. If `k` is bigger than the list, return them all.',
          starter: `function sortComps(comps) {
  // copy, then sort with a comparator that chains three keys
  return comps;
}

function topPrices(prices, k) {
  // copy, sort high to low, take the first k
  return prices;
}
`,
          tests: [
            { name: 'sorts by city, price high to low, address', run: "sortComps([{ city: 'Oakley', price: 300, address: '9 Elm' }, { city: 'Riverton', price: 500, address: '1 Oak' }, { city: 'Oakley', price: 300, address: '2 Elm' }, { city: 'Oakley', price: 450, address: '5 Pine' }]).map((c) => c.address)", expect: ['5 Pine', '2 Elm', '9 Elm', '1 Oak'] },
            { name: 'an empty list gives an empty list', run: 'sortComps([])', expect: [] },
            { name: 'does not change the original', run: "(() => { const a = [{ city: 'B', price: 1, address: 'x' }, { city: 'A', price: 1, address: 'y' }]; sortComps(a); return a[0].city; })()", expect: 'B' },
            { name: 'topPrices takes the highest two', run: 'topPrices([5, 1, 9, 3], 2)', expect: [9, 5] },
            { name: 'topPrices with k bigger than the list', run: 'topPrices([5, 1, 9, 3], 10)', expect: [9, 5, 3, 1] },
            { name: 'topPrices with k of 0', run: 'topPrices([5, 1], 0)', expect: [] },
            { name: 'topPrices sorts numbers, not text', run: 'topPrices([10, 9, 100], 3)', expect: [100, 10, 9] },
            { name: 'topPrices leaves the original alone', run: '(() => { const p = [5, 1, 9]; topPrices(p, 2); return p; })()', expect: [5, 1, 9] },
          ],
          hints: [
            'Start with `[...comps].sort((a, b) => ... )`.',
            'Chain: `a.city.localeCompare(b.city) || b.price - a.price || a.address.localeCompare(b.address)`.',
            'topPrices: `[...prices].sort((a, b) => b - a).slice(0, k)`.',
          ],
          solution: `function sortComps(comps) {
  return [...comps].sort((a, b) =>
    a.city.localeCompare(b.city) ||
    b.price - a.price ||
    a.address.localeCompare(b.address)
  );
}

function topPrices(prices, k) {
  return [...prices].sort((a, b) => b - a).slice(0, k);
}
`,
          after: 'Two lines, two common jobs. Every report in every company has a sort like this somewhere.',
        },
      },
      { say: 'Reading someone else’s sort, run three checks: is the comparator three-valued, does it copy first, and are the keys the right way round.' },
      {
        note: {
          prompt: 'Write the two sorting traps from today, and the one-line fix for each.',
          example: 'Boolean comparator: return a - b, not a > b. Mutation: sort a copy with [...list].sort(...), not the original.',
        },
      },
    ],
    recap: [
      'Chain keys with || in one comparator: each later key runs only when the earlier ones tie.',
      'A comparator must return negative, zero or positive. A true/false comparator gives unreliable results.',
      'sort() changes the array it is called on. Copy with [...list] first when others may still use the original.',
      'Sorting n items costs about n × log₂ n. Sort a copy and slice for a top-k list, fine for thousands of rows.',
    ],
    words: [
      { term: 'comparator', means: 'A small function that says which of two items goes first: negative, zero or positive.' },
      { term: 'tie-breaker', means: 'A second key used to order items that are equal on the first key.' },
      { term: 'mutation', means: 'Changing data in place. sort() mutates its array, so copy before sorting.' },
      { term: 'top-k', means: 'The k best items of a list, such as the 3 highest prices.' },
      { term: 'ISO date', means: 'A date written year-month-day with zero padding, like 2024-03-09, which sorts correctly as text.' },
    ],
    homework: {
      deed: 'Sort a real list of mine by two keys and write down the result',
      how: '1. Pick a real list from your life with at least 12 rows: your music, books, a budget, your workouts, your classes. Put it in a spreadsheet or write it as an array of objects.\n2. Choose two sort keys, such as category then amount, or date then name.\n3. In a spreadsheet use Data > Sort range with two sort columns. Or in the browser console use a comparator chained with ||.\n4. Check by eye: do rows that tie on the first key come out in order of the second?\n5. Save a screenshot or the code, plus one sentence on one row you were surprised by.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
    },
  },

  // ───────────────────────────────────────────── 9
  {
    id: 'cs301-9',
    title: 'Recursion with Choices and Memory',
    minutes: 14,
    goals: [
      'Write a recursion that tries each choice: take an item or leave it',
      'Spot repeated sub-problems and fix them with a memo (a Map)',
      'Explain why a missing base case crashes with a stack overflow',
    ],
    steps: [
      {
        say: 'In unit one recursion walked a tree of folders. Today it makes decisions, and we meet the trick that rescues slow recursion: remembering answers.',
        board: {
          title: 'Choices and Memory',
          lines: [
            'Recursion that tries every choice',
            'Repeated work: the same question asked again and again',
            'Memo: remember the answer in a Map',
          ],
        },
      },
      { say: 'Every recursion has a base case that stops and a call on a smaller problem. Keep both in mind. Today the smaller problem comes from a choice.' },
      { say: 'Case: a contractor has three quotes, $40, $25 and $15. Can any combination of them add up to exactly $55? Try it in your head.' },
      {
        say: 'For each quote there are exactly two choices: take it, or leave it. The question after each choice is the same question, just smaller.',
        board: {
          title: 'Take It or Leave It',
          lines: [
            'canMake(55, [40, 25, 15])',
            'Take 40 → canMake(15, [25, 15])',
            'Leave 40 → canMake(55, [25, 15])',
            'Each choice leaves fewer items to decide',
          ],
        },
      },
      { say: 'Take the 40 and you need 15 more from the rest. Leave it and you still need 55. The same question, with one fewer item. That is recursion.' },
      {
        say: 'Here it is in code. i is the index of the item we are deciding on.',
        board: {
          title: 'canMake',
          code: `function canMake(target, items, i = 0) {
  if (target === 0) return true;
  if (target < 0 || i === items.length)
    return false;
  return (
    canMake(target - items[i], items, i + 1) ||
    canMake(target, items, i + 1)
  );
}`,
        },
      },
      { say: 'Base cases first. Target zero: we hit it exactly. Negative, or no items left: it cannot work. Then try “take it”, and if that fails, “leave it”.' },
      {
        check: {
          ask: 'What does canMake(0, []) return, an empty list and a target of zero?',
          replies: ['false, there are no items', 'true, taking nothing adds up to zero', 'It crashes'],
          right: 1,
          why: 'The target-zero check comes first, so it is true: choosing nothing makes exactly 0. The order of base cases is part of the meaning.',
        },
      },
      { say: 'What does it cost? Each item gives two branches, so n items can mean 2ⁿ calls. Twenty items is about a million. Thirty is a billion.' },
      {
        check: {
          ask: 'canMake runs on 20 items and no combination works. About how many calls does it make at most?',
          replies: ['About 20', 'About 400', 'About a million', 'About 20 factorial'],
          right: 2,
          why: 'Two branches per item, twenty items: 2^20 is 1,048,576. Doubling at every step is called exponential, and it is why this only works for small lists.',
        },
      },
      {
        say: 'Second pattern: branches that ask the SAME smaller question again and again. How many ways can you climb n stairs, taking one or two at a time?',
        board: {
          title: 'Repeated Work',
          lines: [
            'ways(n) = ways(n − 1) + ways(n − 2)',
            'ways(1) = 1, ways(2) = 2',
            'ways(5) needs ways(4) and ways(3)',
            'ways(4) needs ways(3) again!',
          ],
        },
      },
      { say: 'Written naively, ways(50) makes billions of calls, recomputing ways(3) over and over. The answer never changes, so why ask twice?' },
      {
        say: 'The fix is a memo: a Map from the question to its answer. Ask the map first. Only work it out if it is not there, and then write it down.',
        board: {
          title: 'Memoize',
          code: `function ways(n, memo = new Map()) {
  if (n <= 1) return 1;
  if (memo.has(n)) return memo.get(n);
  const result = ways(n - 1, memo) +
                 ways(n - 2, memo);
  memo.set(n, result);
  return result;
}`,
        },
      },
      { say: 'Now each n is worked out once: about n steps, not billions. We paid with memory, one Map entry per n. Space for time, as in unit one.' },
      { say: 'Last, the crash. Every waiting call sits on the stack. With no base case, the stack fills: “Maximum call stack size exceeded”.' },
      { say: 'Real engines allow roughly ten thousand nested calls, give or take. So recursion that goes a million deep needs to become a loop. Know your depth.' },
      {
        solve: {
          title: 'Count the ways',
          prompt: 'Using ways(1) = 1, ways(2) = 2 and ways(n) = ways(n − 1) + ways(n − 2): how many ways can you climb 7 stairs, taking 1 or 2 at a time?',
          answer: 21,
          hints: [
            'Build it up: ways(3) = ways(2) + ways(1).',
            'The values run 1, 2, 3, 5, 8, 13, and then the next.',
          ],
          solution: 'ways: 1, 2, 3, 5, 8, 13, 21. So ways(7) = ways(6) + ways(5) = 13 + 8 = 21.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Can the Quotes Hit the Budget?',
          kind: 'js',
          prompt: 'Write `canMake(target, items)` that returns true if some subset of `items` (each item used at most once) adds up to exactly `target`, and false otherwise. Use recursion: take the item or leave it. An empty selection counts as zero.\n\nAll the numbers are positive.',
          starter: `function canMake(target, items, i = 0) {
  // base: target is 0 → true
  // base: target < 0, or no items left → false
  // otherwise: take items[i], or leave it
  return false;
}
`,
          tests: [
            { name: '40 and 15 make 55', run: 'canMake(55, [40, 25, 15])', expect: true },
            { name: 'nothing makes 50', run: 'canMake(50, [40, 25, 15])', expect: false },
            { name: 'a single item can be the answer', run: 'canMake(15, [40, 25, 15])', expect: true },
            { name: 'all three make 80', run: 'canMake(80, [40, 25, 15])', expect: true },
            { name: '81 is out of reach', run: 'canMake(81, [40, 25, 15])', expect: false },
            { name: 'target zero is always true', run: 'canMake(0, [])', expect: true },
            { name: 'no items cannot make 5', run: 'canMake(5, [])', expect: false },
            { name: 'an item is not used twice', run: 'canMake(30, [15])', expect: false },
            { name: 'uses recursion', uses: 'canMake\\([^)]*\\)[\\s\\S]*canMake\\(' },
          ],
          hints: [
            'First two lines: `if (target === 0) return true;` and `if (target < 0 || i === items.length) return false;`.',
            'Take it: `canMake(target - items[i], items, i + 1)`. Leave it: `canMake(target, items, i + 1)`.',
            'Join the two calls with `||`.',
          ],
          solution: `function canMake(target, items, i = 0) {
  if (target === 0) return true;
  if (target < 0 || i === items.length) return false;
  return (
    canMake(target - items[i], items, i + 1) ||
    canMake(target, items, i + 1)
  );
}
`,
          after: 'That is the shape of every “try all combinations” problem: budgets, packing, scheduling. Small inputs only, though. It is 2ⁿ.',
        },
      },
      {
        code: {
          title: 'Climb Fast: Memoize',
          kind: 'js',
          prompt: 'Write `ways(n)`: the number of ways to climb `n` stairs taking 1 or 2 at a time (`ways(0)` and `ways(1)` are both 1). It must stay fast for `n = 50`, so remember answers in a `Map`.',
          starter: `function ways(n, memo = new Map()) {
  // base: n <= 1 → 1
  // already in the memo? return it
  // otherwise add the two smaller answers, save, return
  return 0;
}
`,
          tests: [
            { name: 'ways(1) is 1', run: 'ways(1)', expect: 1 },
            { name: 'ways(2) is 2', run: 'ways(2)', expect: 2 },
            { name: 'ways(5) is 8', run: 'ways(5)', expect: 8 },
            { name: 'ways(10) is 89', run: 'ways(10)', expect: 89 },
            { name: 'ways(50) is fast and right', run: 'ways(50)', expect: 20365011074 },
            { name: 'uses a Map', uses: 'new Map' },
          ],
          hints: [
            'Base case: `if (n <= 1) return 1;`.',
            'Look in the memo: `if (memo.has(n)) return memo.get(n);`.',
            'Compute `const result = ways(n - 1, memo) + ways(n - 2, memo);`, then `memo.set(n, result)` and return it.',
          ],
          solution: `function ways(n, memo = new Map()) {
  if (n <= 1) return 1;
  if (memo.has(n)) return memo.get(n);
  const result = ways(n - 1, memo) + ways(n - 2, memo);
  memo.set(n, result);
  return result;
}
`,
          after: 'Without the memo that call would take hours. With it, it takes a blink. Remembering answers is one of the most useful ideas in the whole subject.',
        },
      },
      {
        note: {
          prompt: 'Write how to tell when a recursion needs a memo, and what it costs you.',
          example: 'If the calls ask the same sub-question many times, add a Map from question to answer. It costs memory, one entry per different question.',
        },
      },
    ],
    recap: [
      'For a choice problem, recurse twice per item: take it, or leave it. Base cases come first.',
      'Trying every combination costs 2ⁿ, so it is for small inputs only.',
      'If recursion asks the same question again and again, store answers in a Map (a memo). That turns exponential into linear, at the cost of memory.',
      'A recursion with no base case, or one too deep, ends in “Maximum call stack size exceeded”.',
    ],
    words: [
      { term: 'exponential', means: 'Work that doubles with each extra item, like 2ⁿ. Fine for 20 items, hopeless for 60.' },
      { term: 'memoization', means: 'Remembering the answer to each question so it is only worked out once.' },
      { term: 'subset', means: 'Any selection of items from a list, in any amount from none to all of them.' },
      { term: 'stack overflow', means: 'The crash when function calls nest too deep, usually from a missing base case.' },
    ],
    homework: {
      deed: 'Time slow and memoized recursion and note the difference',
      how: '1. Open the browser console (F12).\n2. Paste a naive version: `function slow(n) { return n <= 1 ? 1 : slow(n - 1) + slow(n - 2); }`\n3. Time it: `console.time(\'s\'); slow(30); console.timeEnd(\'s\');` then try 35 and 40. (Each step of 5 is about 11 times more work. Do not go much past 40, or the tab freezes for a long while.)\n4. Paste the memoized `ways` from today and time `ways(30)`, `ways(500)` and `ways(1000)`. (Past about 1,400 the answer is too big for a number and prints Infinity. The time is still worth seeing.)\n5. Make a small table of the times. Write two sentences: why does the memoized one stay fast, and what does it cost?',
      link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
    },
  },
  // ───────────────────────────────────────────── 10
  {
    id: 'cs301-10',
    title: 'Case: The Report That Takes Forty Seconds',
    minutes: 14,
    goals: [
      'Follow the professional routine: reproduce, measure, find the hot spot, fix, measure again',
      'Replace a find() inside a map() with a Map built once',
      'Tell a manager what was wrong and what changed, in plain words',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. From here every lesson is one realistic case, the kind that lands in your inbox on a Tuesday.',
        board: {
          title: 'On the Job: A Slow Report',
          lines: [
            'Unit 3 · On the Job',
            'The case: a payments page that freezes',
            'The routine: reproduce, measure, fix, measure',
            'Then tell the person who asked',
          ],
        },
      },
      { say: 'The email comes from Dana, an operations manager at a property company. “The monthly payments page freezes for about forty seconds. Can you look?”' },
      { say: 'Notice what she did not say. She did not say which function, or what Big-O. A user reports a feeling. Your job is to turn it into evidence.' },
      {
        say: 'Professionals follow a routine, because guessing wastes days. Memorize the order.',
        board: {
          title: 'The Routine',
          lines: [
            '1. Reproduce it with the same data',
            '2. Measure: write down the time',
            '3. Find the hot spot with a profile',
            '4. Change ONE thing',
            '5. Measure again, and compare the output',
          ],
        },
      },
      { say: 'Step one: get her data, or its shape: a year of payments, 200,000, and 40,000 tenants. If you cannot make it slow, you cannot know you fixed it.' },
      {
        say: 'Step two is measuring. You have three tools, from quick to thorough.',
        board: {
          title: 'Measuring',
          code: `console.time('report');
buildReport(payments, tenants);
console.timeEnd('report');

const t0 = performance.now();
buildReport(payments, tenants);
const ms = performance.now() - t0;`,
        },
      },
      { say: 'The third tool is the Performance panel in DevTools. Press record, use the page, stop. The flame chart’s wide bars are where the time went.' },
      { say: 'Why profile at all? Because people guess the slow part wrong all the time. The profile points at one line, and that line is often a surprise.' },
      {
        say: 'Here the profile points at one line. This is the code Dana’s page runs.',
        board: {
          title: 'The Hot Spot',
          code: `// for each payment, find its tenant
const report = payments.map((p) => ({
  ...p,
  name: tenants.find(
    (t) => t.id === p.tenantId
  ).name,
}));`,
        },
      },
      {
        check: {
          ask: 'The report has 200,000 payments and 40,000 tenants. Why is that find() line slow?',
          replies: ['find() scans the tenants list again for every payment', 'map() is always slow', 'The spread operator copies too much', 'The names are long'],
          right: 0,
          why: 'find() is a hidden loop, and map() runs it once per payment. That is n times m: billions of comparisons. The other pieces cost almost nothing.',
        },
      },
      {
        say: 'The fix is the one from lesson five. Build a Map from id to tenant once, then look each payment up in O(1).',
        board: {
          title: 'The Fix',
          code: `const byId = new Map(
  tenants.map((t) => [t.id, t])
);
const report = payments.map((p) => ({
  ...p,
  name: byId.get(p.tenantId)?.name ?? 'Unknown',
}));`,
        },
      },
      { say: 'Two details worth a second look. ?. and ?? mean a payment whose tenant is missing gets “Unknown” instead of crashing the page. Real data has gaps.' },
      { say: 'Step five has two halves. Measure again, yes. But also compare the OUTPUT before and after. A faster function that changes the answer is a bug.' },
      {
        check: {
          ask: 'After your change the page loads in 0.05 seconds. What must you still do before you tell Dana?',
          replies: ['Nothing, it is fast now', 'Check the report’s numbers match the old version on a sample', 'Rewrite the whole page', 'Add a loading spinner'],
          right: 1,
          why: 'Speed is only a win if the answer is unchanged. Compare old and new output on a sample, including odd rows like a missing tenant.',
        },
      },
      { say: 'And know when not to bother. If the list has fifty rows, or the code runs once a month, leave it simple. Fix what you measured and what matters.' },
      {
        solve: {
          title: 'How big was the problem?',
          prompt: 'Each of 200,000 payments uses find() on 40,000 tenants. On average find() checks half the list before it finds a match. About how many comparisons does the report make?',
          answer: 4000000000,
          unit: 'comparisons',
          hints: [
            'On average one find() checks about half of 40,000 tenants. How many is that?',
            'Half of 40,000 is 20,000 per payment. Multiply by 200,000 payments.',
          ],
          solution: 'Average scan = 40,000 ÷ 2 = 20,000. Times 200,000 payments = 4,000,000,000 comparisons. With a Map it is about 200,000 lookups plus 40,000 to build it.',
          after: 'Four billion against two hundred and forty thousand. That is where the forty seconds went.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix the Report',
          kind: 'js',
          prompt: 'Write `attachNames(payments, tenants)`. Each payment is `{ tenantId, amount }` and each tenant is `{ id, name }`. Return a new array of payments, each with a `name` added; a payment whose tenant does not exist gets the name `\'Unknown\'`.\n\nBuild a `Map` once. Do not call `find`, `includes` or `filter` inside a loop, so it stays fast for big lists.',
          starter: `function attachNames(payments, tenants) {
  // build a Map from tenant id to name, once
  // then map over the payments and look each one up
  return payments;
}
`,
          tests: [
            { name: 'adds the name', run: "attachNames([{ tenantId: 2, amount: 900 }], [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }])", expect: [{ tenantId: 2, amount: 900, name: 'Ben' }] },
            { name: 'a missing tenant is Unknown', run: "attachNames([{ tenantId: 9, amount: 5 }], [{ id: 1, name: 'Ana' }])[0].name", expect: 'Unknown' },
            { name: 'keeps the order of the payments', run: "attachNames([{ tenantId: 2, amount: 1 }, { tenantId: 1, amount: 2 }], [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }]).map((p) => p.name)", expect: ['Ben', 'Ana'] },
            { name: 'an empty list gives an empty list', run: 'attachNames([], [])', expect: [] },
            { name: 'does not change the original payment', run: "(() => { const p = { tenantId: 1, amount: 3 }; attachNames([p], [{ id: 1, name: 'Ana' }]); return 'name' in p; })()", expect: false },
            { name: 'fast on 20,000 payments and 4,000 tenants', run: "(() => { const t = Array.from({ length: 4000 }, (_, i) => ({ id: i, name: 'n' + i })); const p = Array.from({ length: 20000 }, (_, i) => ({ tenantId: (i * 7) % 4000, amount: i })); const r = attachNames(p, t); return [r.length, r[3].name]; })()", expect: [20000, 'n21'] },
            { name: 'uses a Map', uses: 'new Map' },
            { name: 'no find, includes or filter', uses: '^(?![\\s\\S]*\\.(find|includes|filter)\\()' },
          ],
          hints: [
            'Make the lookup first: `const byId = new Map(tenants.map((t) => [t.id, t.name]));`.',
            'Then `payments.map((p) => ({ ...p, name: ... }))`.',
            'The name is `byId.get(p.tenantId) ?? \'Unknown\'`.',
          ],
          solution: `function attachNames(payments, tenants) {
  const byId = new Map(tenants.map((t) => [t.id, t.name]));
  return payments.map((p) => ({
    ...p,
    name: byId.get(p.tenantId) ?? 'Unknown',
  }));
}
`,
          after: 'That is the fix, and it is the one I have made most often in my career. One Map, built once.',
        },
      },
      { say: 'Now the part many beginners skip, and the part that gets you trusted. Tell Dana what happened, in words she can use.' },
      {
        say: 'A good reply has four parts. What was wrong. What you changed. The result, with numbers. Anything she needs to do.',
        board: {
          title: 'Reply to the Requester',
          lines: [
            'What was wrong, in plain words',
            'What you changed',
            'Before and after, with numbers',
            'Anything they need to do or watch for',
            'No jargon: she does not need “O(n²)”',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a short reply to Dana (60 to 140 words). Say what was wrong, what you changed, the time before and after (40 seconds and under 1 second), and one thing she should watch for. Use plain words with no Big-O notation.',
          starter: 'Fixed the O(n²) find in map by using a Map. Should be faster now.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'says how it was before', uses: '\\bbefore\\b|\\bused to\\b|\\bwas taking\\b', flags: 'i' },
            { name: 'says how it is after', uses: '\\bafter\\b|\\bnow\\b', flags: 'i' },
            { name: 'gives a number', uses: '\\d' },
            { name: 'talks about seconds', uses: '\\bseconds?\\b', flags: 'i' },
            { name: 'no Big-O notation', lacks: 'O\\(' },
            { name: 'speaks to her: you or your', uses: '\\byou\\b|\\byour\\b', flags: 'i' },
          ],
          hints: [
            'Start with what you found: for every payment the page searched the whole tenant list.',
            'Then say what changed and give the numbers: about 40 seconds before, under a second now.',
            'End with one watch-out, such as: tell me if any tenant name shows up as Unknown.',
          ],
          solution: 'Hi Dana,\n\nI found the cause. For every payment on the page, the code searched the entire tenant list from the top to find the matching name, so the work grew very fast as the list grew. I changed it to build a lookup of tenants once and use it for every payment.\n\nBefore the change, your page took about 40 seconds. After it, the same page loads in under a second, and I checked that the totals match the old version.\n\nOne thing to watch: if a payment points at a tenant that is missing, it now shows as Unknown instead of breaking the page. Please tell me if you see any of those.\n\nThanks for flagging it,\nYour developer',
          review: 'Plain words a non-programmer can act on. What was wrong, what changed, numbers before and after, one watch-out. No jargon.',
          after: 'That email is something she can forward to her boss. That is what “communicates well” means on a job.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the routine in order, and why you compare the output as well as the time.',
          example: 'Reproduce, measure, find the hot spot, change one thing, measure again. Compare output because a fast wrong answer is a bug.',
        },
      },
    ],
    recap: [
      'Work the routine in order: reproduce, measure, find the hot spot with a profile, change one thing, measure again.',
      'A find() or includes() inside a map or loop is a hidden loop. Build a Map once and look up in O(1).',
      'After a speed fix, compare the output on a sample, including odd rows. A fast wrong answer is a bug.',
      'Reply with what was wrong, what changed, numbers before and after, and what they should watch. No jargon.',
    ],
    words: [
      { term: 'profile', means: 'To record where a program spends its time, so you fix the real slow part instead of guessing.' },
      { term: 'hot spot', means: 'The small piece of code where most of the time goes.' },
      { term: 'flame chart', means: 'A DevTools picture of a profile: the wider the bar, the more time that function took.' },
      { term: 'lookup table', means: 'A Map built once so you can find things by key in O(1) instead of scanning a list.' },
      { term: 'reproduce', means: 'To make a reported problem happen again with the same data, so you can prove it is fixed.' },
    ],
    homework: {
      deed: 'Profile and speed up one slow function of my own',
      how: '1. Use a script of your own or write a quick one: 20,000 fake payments, 4,000 fake tenants, and the slow `find()` version of the report from today. (That is about 40 million comparisons, a fraction of a second. Double both numbers a few times to watch it get slower, but stop when it takes more than a few seconds.)\n2. In Chrome, open the page or the console (F12), time the slow version with console.time and write the time down.\n3. Record a profile: DevTools > Performance > Record, run it, stop. Find the wide bar and note which function it is.\n4. Fix it with a Map built once. Time again.\n5. Check old and new output match on 100 rows.\n6. Write a four-sentence reply to an imaginary manager: what was wrong, what you changed, before and after, one watch-out. Save the file.',
      link: 'https://developer.chrome.com/docs/devtools/performance',
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'cs301-11',
    title: 'Case: The Coding Interview',
    minutes: 14,
    goals: [
      'Work an interview problem in order: restate, examples, brute force, improve, code, test',
      'Say the time and space cost of each approach out loud',
      'Solve two-sum with a Map in a single pass',
    ],
    steps: [
      {
        say: 'This lesson is for a day many of you will face. A coding interview. Most of them ask exactly what you have learned: how to find the fast way, and why.',
        board: {
          title: 'The Coding Interview',
          lines: [
            'The interviewer watches HOW you think',
            'Brute force first, then improve',
            'Say the cost of each version out loud',
            'Test with small examples before you finish',
          ],
        },
      },
      { say: 'Interviews differ by company, and not every job has one. But algorithm questions are common enough that practicing the method is time well spent.' },
      { say: 'Today’s question, in the interviewer’s words: “Given a list of listing prices and a budget, find two listings whose prices add up to it.”' },
      {
        say: 'Do not start typing. Use a fixed order. It keeps you calm, and it shows the interviewer a professional.',
        board: {
          title: 'The Order',
          lines: [
            '1. Restate it and ask questions',
            '2. Try a small example by hand',
            '3. Say the brute-force way, and its cost',
            '4. Find the improvement',
            '5. Code it, then test it',
          ],
        },
      },
      { say: 'Step one: questions. Can a price repeat? Can I use one listing twice? What do I return if none works? The answers change the code.' },
      { say: 'Say the answers are: no listing twice, prices may repeat, return the two positions, or null. Now an example: prices 2, 7, 11, 15, budget 9.' },
      { say: 'By hand, you see 2 and 7 work. They sit at positions 0 and 1. Doing one by hand makes sure you really understand the question.' },
      {
        say: 'Step three: the obvious solution. Try every pair. Say it, and say what it costs, before you improve it.',
        board: {
          title: 'Brute Force',
          code: `for (let i = 0; i < p.length; i++) {
  for (let j = i + 1; j < p.length; j++) {
    if (p[i] + p[j] === budget) {
      return [i, j];
    }
  }
}
return null;`,
        },
      },
      { say: 'Say it plainly: “Every pair is O(n²) time and O(1) extra space. It is correct, and it will be slow for a large list.” You have earned credit already.' },
      {
        check: {
          ask: 'You list brute force first. What is a good thing to say next in an interview?',
          replies: ['Nothing. Brute force is the answer', 'Name its cost, then look for what makes the inner loop repeat work', 'Apologize for the slow code', 'Start writing a different language'],
          right: 1,
          why: 'Naming the cost shows you understand it. Then ask which step repeats work. Here the inner loop searches for a partner, which is a lookup.',
        },
      },
      {
        say: 'Step four: the improvement. For each price ask, “what partner do I need?” That is budget minus the price. A Map of prices seen makes it a lookup.',
        board: {
          title: 'One Pass with a Map',
          code: `const seen = new Map();   // price → index
for (let j = 0; j < p.length; j++) {
  const need = budget - p[j];
  if (seen.has(need))
    return [seen.get(need), j];
  seen.set(p[j], j);
}
return null;`,
        },
      },
      { say: 'The same trick as lesson five: a hidden inner loop replaced by a Map. Time is O(n), one pass. Extra space is O(n), the Map. Memory for speed.' },
      { say: 'Why check the Map before adding the current price? That is what stops a listing from being paired with itself. It is a subtle detail, so test it.' },
      {
        check: {
          ask: 'Prices [3, 3], budget 6. Walking the one-pass solution, when is the pair found?',
          replies: ['At the first 3', 'At the second 3, because the first 3 is already in the Map', 'Never, duplicates are not allowed'],
          right: 1,
          why: 'At the first 3 the Map is empty, so we store it. At the second 3 we need 3, find it in the Map at index 0, and return [0, 1].',
        },
      },
      { say: 'Step five: test aloud with small cases. A duplicate pair, no answer, an empty list, one item. Interviewers love when you find your own bug.' },
      {
        solve: {
          title: 'The cost of brute force',
          prompt: 'The list has 100,000 prices. Brute force checks every pair once, which is n × (n − 1) ÷ 2 pairs. How many pairs in the worst case?',
          answer: 4999950000,
          unit: 'pairs',
          hints: [
            'n × (n − 1) is 100,000 × 99,999.',
            'Then halve it, because each pair is counted once.',
          ],
          solution: '100,000 × 99,999 = 9,999,900,000. Half of that is 4,999,950,000: almost five billion pairs. The one-pass version looks at 100,000 items.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Two Prices, One Budget',
          kind: 'js',
          prompt: 'Write `twoSum(prices, budget)` that returns `[i, j]`, with `i < j`, for two different positions whose prices add up to `budget`, or `null` if there are none. Scan once and use a `Map` of price → index.\n\nWhen two answers exist, return the pair that is found first as `j` moves right.',
          starter: `function twoSum(prices, budget) {
  const seen = new Map(); // price → index
  // for each price, work out the partner you need
  // is the partner in seen? return [its index, this index]
  // otherwise remember this price
  return null;
}
`,
          tests: [
            { name: '2 + 7 = 9', run: 'twoSum([2, 7, 11, 15], 9)', expect: [0, 1] },
            { name: 'a repeated price can pair with itself', run: 'twoSum([3, 3], 6)', expect: [0, 1] },
            { name: 'the pair can be anywhere', run: 'twoSum([3, 2, 4], 6)', expect: [1, 2] },
            { name: 'no pair gives null', run: 'twoSum([1, 2], 10)', expect: null },
            { name: 'an empty list gives null', run: 'twoSum([], 5)', expect: null },
            { name: 'one price is not enough', run: 'twoSum([5], 10)', expect: null },
            { name: 'a single price is not used twice', run: 'twoSum([5, 1], 10)', expect: null },
            { name: 'fast on 200,000 prices', run: 'twoSum(Array.from({ length: 200000 }, (_, i) => i), 399997)', expect: [199998, 199999] },
            { name: 'uses a Map', uses: 'new Map' },
          ],
          hints: [
            'Loop with an index: `for (let j = 0; j < prices.length; j++)`.',
            'The partner is `const need = budget - prices[j];`. If `seen.has(need)`, return `[seen.get(need), j]`.',
            'After the check, `seen.set(prices[j], j);`.',
          ],
          solution: `function twoSum(prices, budget) {
  const seen = new Map();
  for (let j = 0; j < prices.length; j++) {
    const need = budget - prices[j];
    if (seen.has(need)) return [seen.get(need), j];
    seen.set(prices[j], j);
  }
  return null;
}
`,
          after: 'That is a real interview question, and you solved it in O(n). The trick will come back in a hundred disguises.',
        },
      },
      {
        explain: {
          ask: 'Pretend I am the interviewer. Walk me through two-sum: brute force first, then the improvement, with the cost of each.',
          look: ['pairs', 'n²', 'Map', 'one pass', 'space'],
          model: 'Brute force tries every pair: O(n²) time, O(1) space. The inner loop is really a search for the partner, budget minus the price. A Map of prices seen so far makes that O(1), so one pass is O(n) time and O(n) space.',
        },
      },
      { say: 'Three habits will carry you. Think aloud, so they hear your reasoning. Name the cost. Test your own code before you are asked.' },
    ],
    recap: [
      'Follow the order: restate and ask, work an example, say the brute force and its cost, improve it, code, then test.',
      'Name time and space for every version. Brute-force pairs are O(n²) time and O(1) space.',
      'Two-sum is a hidden search. A Map of what you have seen makes it one pass: O(n) time, O(n) space.',
      'Think out loud and find your own bugs with small tests. The process is what the interviewer is grading.',
    ],
    words: [
      { term: 'brute force', means: 'The obvious solution that tries every possibility. It is correct, usually slow, and a fine place to start.' },
      { term: 'time and space', means: 'The two costs of an algorithm: how many steps it takes and how much extra memory it needs.' },
      { term: 'one pass', means: 'Solving a problem by walking through the data once, remembering what you need as you go.' },
      { term: 'think aloud', means: 'Saying your reasoning as you work, so an interviewer can follow it and help.' },
    ],
    homework: {
      deed: 'Solve three practice problems out loud and record one',
      how: '1. Open a free practice site such as LeetCode and sign up for a free account. Pick three problems tagged Easy, for example Two Sum, Valid Anagram and Contains Duplicate.\n2. For each, follow the order from today on paper: questions, a small example, brute force and its cost, the improvement, then code.\n3. For one of them, record yourself on your phone explaining it for about two minutes, as if to an interviewer. Say the Big-O out loud.\n4. Save the three solutions and the recording. In your notes, write what you did well and one step you skipped.',
      link: 'https://leetcode.com/problems/two-sum/',
    },
  },

  // ───────────────────────────────────────────── 12
  {
    id: 'cs301-12',
    title: 'Case: Search and Paging at Scale',
    minutes: 14,
    goals: [
      'Explain what a database index is and why it makes a lookup fast',
      'Compare OFFSET paging with keyset paging and say which holds up',
      'Write a page-after function using binary search',
    ],
    steps: [
      {
        say: 'Today the data is big. A product owner wants a listings page that stays fast with two million rows. You know the tools; now see them in a real system.',
        board: {
          title: 'Search and Paging at Scale',
          lines: [
            'Case: two million listings, 50 on a page',
            'An index is a sorted structure',
            'OFFSET paging slows down; keyset paging does not',
          ],
        },
      },
      { say: 'Priya, the product owner, writes: “Customers filter listings by price and page through the results. It gets slower the further they go.”' },
      { say: 'First question, as always: what is n? Two million rows in a database table. The code that reads them is probably SQL, and the Big-O still applies.' },
      { say: 'Say the query is “listings priced between 400,000 and 500,000.” With no help, the database checks every row. That is a full scan: O(n).' },
      {
        say: 'The help is an index. Think of the index at the back of a book: a sorted list of values, each pointing at where to find the row.',
        board: {
          title: 'What an Index Is',
          lines: [
            'A separate, sorted structure of one column',
            'Each entry points at its row',
            'Finding a value is a search of sorted data',
            'Most databases use a B-tree: binary search, wider',
          ],
        },
      },
      { say: 'Sorted data means a binary search. A B-tree is a wide version of the same idea. It is built so each step reads one disk page instead of one item.' },
      {
        say: 'In SQL you ask for an index, and you ask the database to explain its plan. Here is what that looks like.',
        board: {
          title: 'In SQL',
          code: `CREATE INDEX idx_price
  ON listings (price);

EXPLAIN
SELECT * FROM listings
WHERE price BETWEEN 400000 AND 500000;`,
        },
      },
      { say: 'EXPLAIN shows whether the database used the index or scanned every row. Check it before you claim a query is fast. It is the same habit as measuring.' },
      {
        check: {
          ask: 'You add an index on listings(price). Which query gets faster?',
          replies: ['Finding listings with price between two values', 'Finding listings whose description contains a word', 'Counting all rows with no filter', 'Inserting a new listing'],
          right: 0,
          why: 'An index on price helps lookups and ranges on price. It does not help a word search in another column, and it makes inserts slightly slower.',
        },
      },
      { say: 'Indexes are not free. Each one takes disk space and must be updated on every insert. So index the columns you search and sort by, not every column.' },
      {
        say: 'Now the paging problem Priya reported. The common way to page is OFFSET. It looks fine and it is quietly expensive.',
        board: {
          title: 'OFFSET vs Keyset',
          code: `-- page 4,001: skips 200,000 rows first
SELECT * FROM listings
ORDER BY id LIMIT 50 OFFSET 200000;

-- keyset: jump straight to where we left off
SELECT * FROM listings
WHERE id > 200050 ORDER BY id LIMIT 50;`,
        },
      },
      { say: 'OFFSET has to walk past all the skipped rows, so page 4,001 does 200,000 rows of work to throw them away. Deeper pages get slower and slower.' },
      { say: 'Keyset paging remembers the last id the customer saw and asks for the rows after it. With an index on id, that is one binary search on every page.' },
      {
        check: {
          ask: 'A customer is on page 4,000. Why is keyset paging faster than OFFSET here?',
          replies: ['It skips straight to the last id seen', 'It uses a smaller page', 'It does not need ORDER BY', 'It caches every page'],
          right: 0,
          why: 'Keyset starts at “id greater than the last one shown” using the index, so deep pages cost the same as page one. OFFSET still counts through every skipped row.',
        },
      },
      { say: 'The tradeoff: keyset paging gives “next” and “previous”, not “jump to page 4,000”. For endless scroll and feeds, that is right. Pick by need.' },
      {
        solve: {
          title: 'How many halvings?',
          prompt: 'An index finds an id by halving the sorted ids each step. For 2,000,000 rows, about how many halvings does it take in the worst case? (Round the base-2 logarithm up.)',
          answer: 21,
          hints: [
            'How many times can you halve 2,000,000 before one is left?',
            '2^20 is about 1,048,576 and 2^21 is 2,097,152.',
          ],
          solution: 'log₂(2,000,000) ≈ 20.9, so rounded up it is 21. About twenty-one steps to find a row among two million.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Page After an Id',
          kind: 'js',
          prompt: 'The array `rows` is sorted by `id`, ascending, like an index. Write `pageAfter(rows, lastId, size)` that returns the next `size` rows whose `id` is greater than `lastId`. When `lastId` is `null`, start at the beginning.\n\nFind the starting point with a binary search, not a loop over every row: a test calls it twenty thousand times on a million rows.',
          starter: `function pageAfter(rows, lastId, size) {
  // lastId null → start at index 0
  // otherwise binary search for the first row with id > lastId
  // return rows.slice(start, start + size)
  return [];
}
`,
          tests: [
            { name: 'the first page', run: 'pageAfter([{ id: 10 }, { id: 20 }, { id: 30 }, { id: 40 }, { id: 50 }], null, 2).map((r) => r.id)', expect: [10, 20] },
            { name: 'the next page', run: 'pageAfter([{ id: 10 }, { id: 20 }, { id: 30 }, { id: 40 }, { id: 50 }], 20, 2).map((r) => r.id)', expect: [30, 40] },
            { name: 'a short last page', run: 'pageAfter([{ id: 10 }, { id: 20 }, { id: 30 }, { id: 40 }, { id: 50 }], 40, 2).map((r) => r.id)', expect: [50] },
            { name: 'past the end is empty', run: 'pageAfter([{ id: 10 }, { id: 20 }], 20, 5)', expect: [] },
            { name: 'a lastId that is not in the list', run: 'pageAfter([{ id: 10 }, { id: 20 }, { id: 30 }, { id: 40 }, { id: 50 }], 25, 2).map((r) => r.id)', expect: [30, 40] },
            { name: 'an empty table gives an empty page', run: 'pageAfter([], null, 3)', expect: [] },
            { name: 'fast on a million rows', run: '(() => { const rows = Array.from({ length: 1000000 }, (_, i) => ({ id: i * 2 })); let sum = 0; for (let k = 0; k < 20000; k++) sum += pageAfter(rows, (k * 97) * 2 % 1999990, 3).length; return sum; })()', expect: 60000 },
          ],
          hints: [
            'If `lastId` is `null`, `start` is 0. Otherwise search with `lo = 0` and `hi = rows.length`.',
            'In the loop, if `rows[mid].id <= lastId` then `lo = mid + 1;` else `hi = mid;`. Then `start = lo`.',
            'Finish with `return rows.slice(start, start + size);`.',
          ],
          solution: `function pageAfter(rows, lastId, size) {
  let start = 0;
  if (lastId !== null) {
    let lo = 0;
    let hi = rows.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (rows[mid].id <= lastId) lo = mid + 1;
      else hi = mid;
    }
    start = lo;
  }
  return rows.slice(start, start + size);
}
`,
          after: 'That loop is your lowerBound from lesson seven with one change: greater than, not at least. Every database does this under the hood.',
        },
      },
      { say: 'The lesson of the case: the fast path was always about sorted data. Binary search from lesson two, in a real database, serving a real page.' },
      {
        note: {
          prompt: 'Explain in your own words what an index is, and why OFFSET paging gets slower on deep pages.',
          example: 'An index is a sorted copy of one column pointing at rows, so a lookup is a binary search. OFFSET must walk past every skipped row, so page 4,000 does 200,000 rows of wasted work.',
        },
      },
    ],
    recap: [
      'Without an index a filter scans every row: O(n). An index is a sorted structure, usually a B-tree, so a lookup is a binary-search-style O(log n).',
      'Use EXPLAIN to see whether a query used an index. Measure, do not assume.',
      'Indexes cost disk space and slow inserts, so index the columns you search and sort by.',
      'OFFSET paging walks past skipped rows and slows on deep pages. Keyset paging (id greater than the last seen) costs the same on every page.',
    ],
    words: [
      { term: 'index', means: 'A sorted structure of one column, pointing at rows, so the database can find values without scanning the table.' },
      { term: 'full scan', means: 'Reading every row of a table to answer a query. It is O(n).' },
      { term: 'B-tree', means: 'The wide, shallow tree most database indexes use. It works like binary search but reads a page at a time.' },
      { term: 'keyset paging', means: 'Paging by asking for rows after the last id seen, instead of skipping a number of rows.' },
      { term: 'EXPLAIN', means: 'A SQL command that shows the plan a database will use for a query, including whether it uses an index.' },
    ],
    homework: {
      deed: 'Time 1,000 lookups, linear and binary, on a million sorted ids',
      how: '1. Open the browser console (F12).\n2. Make the data: `const ids = Array.from({ length: 1000000 }, (_, i) => i * 2);`\n3. Write `linear(x)` with a for loop and `binary(x)` using your lowerBound from lesson seven.\n4. Make 1,000 targets with `Array.from({ length: 1000 }, () => Math.floor(Math.random() * 2000000));`\n5. Time `targets.forEach(linear)` and `targets.forEach(binary)` with console.time.\n6. Save the two times and a sentence on the ratio. Then read the first page of the PostgreSQL manual chapter on indexes and write down one thing it says that you did not know.',
      link: 'https://www.postgresql.org/docs/current/indexes-intro.html',
    },
  },

  // ───────────────────────────────────────────── 13
  {
    id: 'cs301-13',
    title: 'Case: Reviewing a Slow Pull Request',
    minutes: 14,
    goals: [
      'Review code for hidden cost, asking what n really is before you object',
      'Replace repeated filtering and sorting with one pass and a Map',
      'Write a review comment that is specific, kind and backed by a number',
    ],
    steps: [
      {
        say: 'Last case of the unit. A teammate opens a pull request and you are the reviewer. Your tone matters as much as your Big-O.',
        board: {
          title: 'Reviewing a Slow Pull Request',
          lines: [
            'A pull request is a proposed change for review',
            'Ask first: what is n in real life?',
            'Back the comment with a number',
            'Be kind, be specific, offer a fix',
          ],
        },
      },
      { say: 'The pull request adds a “latest sale per address” list to a market page. It works on the test data. Here is the core of it.' },
      { say: 'A reviewer’s job is not to rewrite the code. It is to help the author ship something that works at the size it will really meet.' },
      {
        say: 'Read it as a reviewer. Do not look for what is wrong yet. Look for the loops, the hidden loops and the sorts.',
        board: {
          title: 'The Pull Request',
          code: `function latestPerAddress(sales) {
  const out = [];
  for (const a of addresses) {
    const mine = sales.filter(
      (s) => s.address === a);
    mine.sort(newestFirst);
    out.push(mine[0]);
  }
  return out.sort(byAddress);
}`,
        },
      },
      { say: 'Walk it. For each address, filter() scans every sale. Then it sorts that group just to take the newest. So the filter alone is addresses times sales.' },
      { say: 'Before you object, ask the question that decides everything: what is n in real life? If a page has fifty sales, this is fine and you approve.' },
      { say: 'Here the market page loads 50,000 sales across 5,000 addresses, and it runs whenever a filter changes. Now it matters.' },
      {
        check: {
          ask: 'The PR runs filter() over 50,000 sales once for each of 5,000 addresses. What is the shape of its cost?',
          replies: ['About 5,000 + 50,000 steps', 'About 5,000 × 50,000 steps', 'About 50,000 × log 50,000 steps'],
          right: 1,
          why: 'filter() inside a loop over addresses is addresses times sales: about 250 million comparisons, on every filter change. The sort inside adds more.',
        },
      },
      {
        say: 'A good comment has a number in it. “This feels slow” is an opinion. “This is about 250 million comparisons” is something a teammate can verify.',
        board: {
          title: 'A Good Review Comment',
          lines: [
            'Name the problem and why it matters',
            'Give a number, or measure it',
            'Suggest a fix, as a question or an offer',
            'Say if it blocks the merge or is a nit',
            'Praise what is good',
          ],
        },
      },
      { say: 'Tone is a skill. “Could we make this one pass with a Map?” gets a fix. “This is bad code” gets an argument, a sulk, and no fix.' },
      {
        say: 'Now the fix you would suggest. One pass, one Map, keeping the newest sale for each address as you go.',
        board: {
          title: 'The Suggested Fix',
          code: `const latest = new Map();
for (const s of sales) {
  const cur = latest.get(s.address);
  if (!cur || s.date > cur.date) {
    latest.set(s.address, s);
  }
}
return [...latest.values()].sort(byAddress);`,
        },
      },
      { say: 'One pass of n steps, plus one sort of the unique addresses at the end. No filter, no sort inside a loop. ISO dates compare with a plain greater-than.' },
      { say: 'A reviewer also checks the basics: is there a test, does it handle an empty list, is the name clear. A speed fix with no test is a gamble.' },
      {
        check: {
          ask: 'You suggest the Map version in a comment. What makes the comment strongest?',
          replies: ['Saying the code is sloppy', 'Giving the cost with real numbers and offering to pair on it', 'Rewriting the file yourself without asking', 'Approving and fixing it later'],
          right: 1,
          why: 'A number makes it checkable and an offer keeps it friendly. It is the author’s code, so you suggest. You do not take it over.',
        },
      },
      {
        solve: {
          title: 'The reviewer’s estimate',
          prompt: 'The filter() in the pull request scans all 50,000 sales once for each of 5,000 addresses. About how many comparisons is that in all?',
          answer: 250000000,
          unit: 'comparisons',
          hints: [
            'One scan is 50,000 comparisons. How many scans are there?',
            'Multiply 5,000 addresses by 50,000 sales.',
          ],
          solution: '5,000 × 50,000 = 250,000,000 comparisons. The one-pass Map version makes about 50,000 lookups.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the Fix',
          kind: 'js',
          prompt: 'Write `latestPerAddress(sales)`. Each sale is `{ address, date, price }` with `date` like `\'2024-03-01\'`. Return one sale per address, the one with the latest date, sorted by `address` from A to Z using `<` and `>`.\n\nUse one loop and a `Map`. No `filter` and no sorting inside a loop. Do not change the array you are given.',
          starter: `function latestPerAddress(sales) {
  // one pass: keep the newest sale for each address in a Map
  // then sort the Map's values by address
  return sales;
}
`,
          tests: [
            { name: 'keeps the latest sale per address, sorted', run: "latestPerAddress([{ address: 'B', date: '2024-03-01', price: 1 }, { address: 'A', date: '2024-01-05', price: 2 }, { address: 'B', date: '2024-06-10', price: 3 }, { address: 'A', date: '2023-12-31', price: 4 }]).map((s) => s.price)", expect: [2, 3] },
            { name: 'an empty list gives an empty list', run: 'latestPerAddress([])', expect: [] },
            { name: 'one sale gives that sale', run: "latestPerAddress([{ address: 'Z', date: '2024-01-01', price: 9 }])", expect: [{ address: 'Z', date: '2024-01-01', price: 9 }] },
            { name: 'an older sale later in the list does not win', run: "latestPerAddress([{ address: 'A', date: '2024-05-01', price: 1 }, { address: 'A', date: '2024-01-01', price: 2 }])[0].price", expect: 1 },
            { name: 'does not change the original', run: "(() => { const s = [{ address: 'B', date: '2024-01-01', price: 1 }, { address: 'A', date: '2024-01-01', price: 2 }]; latestPerAddress(s); return s[0].address; })()", expect: 'B' },
            { name: 'fast on 100,000 sales', run: "(() => { const s = Array.from({ length: 100000 }, (_, i) => ({ address: 'a' + (i % 50000), date: (2000 + Math.floor(i / 50000)) + '-01-01', price: i })); const r = latestPerAddress(s); return [r.length, r[0].price]; })()", expect: [50000, 50000] },
            { name: 'uses a Map', uses: 'new Map' },
            { name: 'no filter', uses: '^(?![\\s\\S]*\\.filter\\()' },
          ],
          hints: [
            'Make `const latest = new Map();` then `for (const s of sales)`.',
            'Inside, `const cur = latest.get(s.address);` and set it when `!cur || s.date > cur.date`.',
            'Finish with `[...latest.values()].sort((a, b) => (a.address < b.address ? -1 : a.address > b.address ? 1 : 0))`.',
          ],
          solution: `function latestPerAddress(sales) {
  const latest = new Map();
  for (const s of sales) {
    const cur = latest.get(s.address);
    if (!cur || s.date > cur.date) latest.set(s.address, s);
  }
  return [...latest.values()].sort((a, b) =>
    a.address < b.address ? -1 : a.address > b.address ? 1 : 0
  );
}
`,
          after: 'That is what you would suggest in the review. Now write the comment itself, the part people remember.',
        },
      },
      {
        code: {
          title: 'The Review Comment',
          kind: 'write',
          prompt: 'Write your review comment on the pull request (45 to 120 words). Say what you noticed, why it matters with a number, suggest a fix as a question or an offer, and stay kind.',
          starter: 'This is slow. Fix it.',
          tests: [
            { name: '45 to 120 words', words: [45, 120] },
            { name: 'gives a reason', uses: '\\bbecause\\b|\\bsince\\b|\\bso that\\b', flags: 'i' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'suggests rather than orders', uses: '\\bcould\\b|\\bsuggest\\b|\\bwhat about\\b|\\bhow about\\b|\\bconsider\\b', flags: 'i' },
            { name: 'no insults', lacks: '\\b(obvious|obviously|stupid|lazy|sloppy|terrible|awful)\\b', flags: 'i' },
            { name: 'mentions a Map or one pass', uses: '\\bMap\\b|\\bone pass\\b|\\bsingle pass\\b', flags: 'i' },
          ],
          hints: [
            'Start with something good, then “one thing I noticed”.',
            'Give the number: 5,000 addresses times 50,000 sales is about 250 million comparisons.',
            'Suggest the fix with a question: “Could we keep the newest sale per address in a Map in one pass?”',
          ],
          solution: 'Nice work getting this feature in, and thanks for the tests. One thing I noticed: for every address, this filters the whole sales list, so with 50,000 sales and 5,000 addresses that is about 250 million comparisons, and the page will feel slow because it reruns on every filter change. Could we keep the newest sale per address in a Map in one pass? I tried it on the sample data and the output matched. Happy to pair on it if that helps. I would call this blocking only if it is slow on real data.',
          review: 'Specific, kind, backed by a number, suggests a fix, says whether it blocks. No insults.',
          after: 'That comment gets a fix and keeps a teammate. Both matter in a career.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you ask first when reviewing code for speed.',
          example: 'What is n in real life? Where are the loops, including filter and includes? Is there a test, and does the output stay the same?',
        },
      },
    ],
    recap: [
      'In review, ask first what n is in real life. If n is small, approve; if it grows, check for hidden loops and sorts inside loops.',
      'filter() inside a loop over another list is n times m. One pass with a Map that keeps the best per key is O(n).',
      'A strong comment names the problem, gives a number, suggests a fix kindly, and says whether it blocks the merge.',
      'Check the basics too: a test, the empty case, a clear name, and the same output after a speed change.',
    ],
    words: [
      { term: 'pull request', means: 'A proposed change to a codebase, shared so teammates can review it before it is merged.' },
      { term: 'reviewer', means: 'A teammate who reads a pull request and gives feedback before it is merged.' },
      { term: 'blocking', means: 'A review comment that must be fixed before the change can merge, as opposed to a nit.' },
      { term: 'nit', means: 'A small, optional review comment about style or polish that does not block a merge.' },
      { term: 'merge', means: 'To combine an approved change into the main codebase.' },
    ],
    homework: {
      deed: 'Review my own old code like a pull request and write one comment',
      how: '1. Open a function you wrote a while ago, in a project of your own, with a loop in it.\n2. Pretend a teammate wrote it. Ask: what is n in real life? Is there a filter, find or includes inside a loop, or a sort inside a loop?\n3. If you find one, write the comment you would leave: what you noticed, why it matters with a rough number, a suggested fix, whether it blocks. Aim for 50 to 100 words.\n4. If your code has no such problem, take the nested filter from the pull request today instead and review that.\n5. Save the comment in a text file. If you can, make the fix and write down the before and after times.',
      link: 'https://google.github.io/eng-practices/review/reviewer/',
    },
  },
  // ───────────────────────────────────────────── 14
  {
    id: 'cs301-14',
    title: 'Your Project: Plan the Algorithm Showdown',
    minutes: 14,
    goals: [
      'Describe a project small enough to finish and say what “done” means',
      'Write predictions for how each algorithm should grow before you run anything',
      'Generate repeatable test data with a seeded random generator',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you build one real thing, in your own life, and you keep it. You will show it to people by the end.',
        board: {
          title: 'Your Project: Algorithm Showdown',
          lines: [
            'Unit 4 · Your Project',
            '14 Plan it · 15 Build it',
            '16 Check and improve it · 17 Finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The project is the Algorithm Showdown: a web page that races algorithms on growing inputs and shows you Big-O with your own eyes.' },
      {
        say: 'Three races. Every pair is one you already know, so the work goes into building and measuring, not into learning something new.',
        board: {
          title: 'The Three Races',
          lines: [
            '1. Find a value: linear search vs binary search',
            '2. Find a repeat: nested loops vs a Set',
            '3. Sort: insertion sort vs the built-in sort',
            'Inputs: 1,000, 2,000, 4,000 and 8,000 numbers',
          ],
        },
      },
      { say: 'One catch for race two. A duplicate check stops at the first repeat it meets, and random numbers repeat sooner than you would think.' },
      { say: 'That early stop would hide the n² cost. So for race two use a list with no repeats, such as 0, 1, 2 up to n − 1. Both versions then do full work.' },
      { say: 'Why this project? It is small enough for four sittings, it makes a page you can link on a résumé, and anyone can follow “I measured these.”' },
      { say: 'Before you build, define done. Without it a project drifts forever, and a half-built project teaches much less than a finished small one.' },
      {
        say: 'Here is mine. Put it in your plan, in your own words.',
        board: {
          title: 'Definition of Done',
          lines: [
            'One page that runs all three races',
            'A table: n, time A, time B, how much faster',
            'Both algorithms checked to give the same answer',
            'Predictions written BEFORE the first run',
            'A README and a link anyone can open',
          ],
        },
      },
      {
        say: 'The most important line is the fourth. A prediction written first means you learn something when you are wrong. Here is how to predict.',
        board: {
          title: 'What Doubling n Should Do',
          lines: [
            'O(1) or O(log n): the time barely moves',
            'O(n): the time doubles, about × 2',
            'O(n log n): a bit more than double, about × 2.2',
            'O(n²): the time quadruples, × 4',
          ],
        },
      },
      {
        check: {
          ask: 'The nested-loop duplicate check takes 10 ms at 2,000 numbers. Predict its time at 4,000.',
          replies: ['About 20 ms', 'About 40 ms', 'About 100 ms'],
          right: 1,
          why: 'Doubling the input quadruples an O(n²) function: 4 × 10 = 40 ms. Writing that prediction down first is the whole point.',
        },
      },
      { say: 'Next, fair tests. Four rules. Same data for both algorithms. Data you can reproduce. A fresh copy for every run. And the median of several runs.' },
      {
        say: 'Why a fresh copy? Sorting changes the array. Sort the same one five times and runs two to five get a sorted list and look magically fast.',
        board: {
          title: 'Fair Test Rules',
          lines: [
            'Same input for both algorithms',
            'Seeded data: the same numbers every run',
            'A fresh copy per run (sort mutates!)',
            'Median of several runs, not one',
          ],
        },
      },
      { say: 'Math.random() gives new numbers every time, so you could never rerun a result. A seeded generator gives the same list for the same seed.' },
      {
        say: 'You do not need a library. Here is a tiny generator that has been used for decades. Same seed in, same numbers out.',
        board: {
          title: 'A Seeded Generator',
          code: `function makeData(n, seed) {
  let s = seed >>> 0;
  const out = [];
  for (let i = 0; i < n; i++) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    out.push(
      Math.floor(s / 4294967296 * 1000000));
  }
  return out;
}`,
        },
      },
      {
        check: {
          ask: 'Why use a seeded generator for the test data instead of Math.random()?',
          replies: ['It is faster', 'Another run, or another person, can get exactly the same numbers', 'It makes the algorithms faster', 'Math.random() cannot make integers'],
          right: 1,
          why: 'A result you cannot reproduce is only an anecdote. With the same seed anyone can rerun your benchmark on the same data and compare.',
        },
      },
      { say: 'Keep the scope small. Three races, four sizes, one table. A chart is a good extra later. Do not add it now.' },
      { say: 'Files: index.html, showdown.js, a README, and a short plan. Keep it to one folder, ideally a git repository, so each sitting ends in a commit.' },
      {
        solve: {
          title: 'Predict a growth ratio',
          prompt: 'Merge-style sorts take about n × log₂(n) steps. Going from 1,000 to 2,000 numbers, about how many times longer should a sort take? (Use log₂ 1,000 ≈ 9.966 and log₂ 2,000 ≈ 10.966.) Give a number like 2.2.',
          answer: 2.2,
          tolerance: 0.05,
          hints: [
            'Work out n × log₂ n at each size: 1,000 × 9.966 and 2,000 × 10.966.',
            'Divide the bigger by the smaller. Doubling n alone gives 2, and the log part adds a little.',
          ],
          solution: '1,000 × 9.966 ≈ 9,966 and 2,000 × 10.966 ≈ 21,932. 21,932 ÷ 9,966 ≈ 2.2. A little more than double, as predicted.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Seeded Test Data',
          kind: 'js',
          prompt: 'Write `makeData(n, seed)`: an array of `n` integers from 0 up to 999,999. Start with `s = seed >>> 0`. For each number: `s = (s * 1664525 + 1013904223) % 4294967296`, and push `Math.floor(s / 4294967296 * 1000000)`.\n\nThe same seed must always give the same array.',
          starter: `function makeData(n, seed) {
  let s = seed >>> 0;
  const out = [];
  // n times: update s, then push a number from 0 to 999999
  return out;
}
`,
          tests: [
            { name: 'makes n numbers', run: 'makeData(25, 7).length', expect: 25 },
            { name: 'zero numbers is an empty array', run: 'makeData(0, 1)', expect: [] },
            { name: 'seed 1 gives the known numbers', run: 'makeData(3, 1)', expect: [236455, 369270, 504242] },
            { name: 'seed 42 gives the known numbers', run: 'makeData(3, 42)', expect: [252345, 88125, 577281] },
            { name: 'the same seed gives the same array', run: 'JSON.stringify(makeData(50, 9)) === JSON.stringify(makeData(50, 9))', expect: true },
            { name: 'a different seed gives a different array', run: 'JSON.stringify(makeData(50, 9)) === JSON.stringify(makeData(50, 10))', expect: false },
            { name: 'all whole numbers below a million', run: 'makeData(1000, 5).every((v) => Number.isInteger(v) && v >= 0 && v < 1000000)', expect: true },
          ],
          hints: [
            'Use `for (let i = 0; i < n; i++)`.',
            'Inside: `s = (s * 1664525 + 1013904223) % 4294967296;`',
            'Then `out.push(Math.floor(s / 4294967296 * 1000000));`',
          ],
          solution: `function makeData(n, seed) {
  let s = seed >>> 0;
  const out = [];
  for (let i = 0; i < n; i++) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    out.push(Math.floor(s / 4294967296 * 1000000));
  }
  return out;
}
`,
          after: 'That function goes straight into your project. Keep it exactly as it is.',
        },
      },
      {
        code: {
          title: 'Write the Plan',
          kind: 'write',
          prompt: 'Write your project plan (80 to 180 words). Name the three races, the input sizes, your predictions for how the times should grow, how you will test fairly (seed, median), and what done looks like.',
          starter: 'I will build a page that compares algorithms.',
          tests: [
            { name: '80 to 180 words', words: [80, 180] },
            { name: 'names the search race', uses: '\\bsearch\\b', flags: 'i' },
            { name: 'names the duplicate check', uses: '\\bduplicates?\\b|\\brepeats?\\b', flags: 'i' },
            { name: 'names the sort race', uses: '\\bsort', flags: 'i' },
            { name: 'makes predictions', uses: '\\bpredict', flags: 'i' },
            { name: 'mentions the median', uses: '\\bmedian\\b', flags: 'i' },
            { name: 'mentions the seed', uses: '\\bseed', flags: 'i' },
            { name: 'says what done is', uses: '\\bdone\\b|\\bfinished\\b|\\bcomplete\\b', flags: 'i' },
          ],
          hints: [
            'Open with one sentence: what the page does and the three races.',
            'Then the sizes (1,000 to 8,000) and your predictions: which race should double, which should quadruple.',
            'Close with how you will test fairly and the list that means done: table, matching answers, README and a link.',
          ],
          solution: 'I will build a web page called Algorithm Showdown that races three pairs of algorithms: linear search against binary search, a nested-loop duplicate check against a Set, and insertion sort against the built-in sort. Each race runs on 1,000, 2,000, 4,000 and 8,000 numbers. I predict the linear search and the Set will roughly double when the size doubles, the nested loops and insertion sort will roughly quadruple, and binary search will barely move. For a fair test I will use seeded data, give every run a fresh copy, and take the median of five runs. It is done when the page shows a table of times, both algorithms in each race give the same answer, the README holds my predictions, and a link works.',
          review: 'A complete, specific plan: three named races, sizes, predictions, a fair method and a clear definition of done.',
          after: 'Keep that plan. Next time you build against it, and at the end you check your predictions.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you write predictions before running the benchmark?',
          example: 'So I learn something when I am wrong. If I wrote the prediction after, I would only explain whatever happened.',
        },
      },
    ],
    recap: [
      'A good project is small enough to finish and has a written definition of done.',
      'Write predictions first: doubling n should double O(n), roughly quadruple O(n²), and barely move O(log n).',
      'Fair tests use the same input for both, seeded data, a fresh copy per run and the median of several runs.',
      'A seeded generator like makeData gives the same numbers every time, so results can be reproduced.',
    ],
    words: [
      { term: 'definition of done', means: 'A short written list of what must be true for a project to count as finished.' },
      { term: 'prediction', means: 'What you expect a test to show, written down before you run it.' },
      { term: 'seed', means: 'The starting number of a random generator. The same seed gives the same sequence.' },
      { term: 'benchmark', means: 'A repeatable measurement of how fast code runs on defined input.' },
      { term: 'scope', means: 'How much a project includes. A small scope is easier to finish.' },
    ],
    homework: {
      deed: 'Set up the Showdown folder and write PLAN.md with predictions',
      how: '1. Make a new folder called algorithm-showdown, and if you can, turn it into a git repository (`git init`) or create a new public repository on GitHub with that name.\n2. Create PLAN.md with your plan from today: the three races, the four input sizes, your predictions as numbers (for example “nested loops at 4,000 should take about 4 times the 2,000 time”), the fair-test rules and your definition of done.\n3. Create showdown.js and paste in makeData exactly as it stands.\n4. Open the browser console (F12), paste makeData and run `makeData(5, 42)`. Check that the first three numbers are 252345, 88125 and 577281.\n5. Commit the folder with the message “Plan the showdown”, or just save it.',
      link: 'https://docs.github.com/en/get-started/quickstart/hello-world',
    },
  },

  // ───────────────────────────────────────────── 15
  {
    id: 'cs301-15',
    title: 'Your Project: Build the Races',
    minutes: 14,
    goals: [
      'Time code fairly with repeated runs and the median',
      'Build one complete race first, then copy the pattern for the others',
      'Compare results so the page checks correctness, not just speed',
    ],
    steps: [
      {
        say: 'Plan done, now we build. Build the smallest thing that runs, see it work, and only then grow it. That rule saves more projects than any other.',
        board: {
          title: 'Build the Races',
          lines: [
            'One race, end to end, first',
            'A fair timing function',
            'Check the answers match',
            'Then copy the pattern twice',
          ],
        },
      },
      { say: 'Start with the first race, linear search against binary search. Get it printing numbers to the console before you touch the page.' },
      {
        say: 'The heart of the project is a timing function. This one is short and does the fair-test rules from last time.',
        board: {
          title: 'The Timing Function',
          code: `function bench(task, runs = 5) {
  const times = [];
  for (let r = 0; r < runs; r++) {
    const t0 = performance.now();
    task();
    times.push(performance.now() - t0);
  }
  return median(times);
}`,
        },
      },
      { say: 'Why the median and not the average? One run can be slow for no reason of yours: another tab, the garbage collector. The median ignores that outlier.' },
      { say: 'A tiny task lies to you. Browsers round performance.now() to a coarse tick, so one binary search reads 0 ms. Time a thousand in one go.' },
      {
        say: 'So the task you hand to bench does a whole batch. One timed call, many lookups.',
        board: {
          title: 'Time a Batch',
          code: `const data = makeData(n, 1)
  .sort((a, b) => a - b);
const targets = makeData(1000, 2);

const linear = bench(() => {
  for (const t of targets) linearFind(data, t);
});
const binary = bench(() => {
  for (const t of targets) binaryFind(data, t);
});`,
        },
      },
      {
        check: {
          ask: 'One binary search on 8,000 items reads as 0 ms. What should you do?',
          replies: ['Report 0 ms, it is that fast', 'Time 1,000 searches inside one timed call', 'Use a smaller list', 'Use Math.random() for the target'],
          right: 1,
          why: 'The timer cannot see something that short. A batch of 1,000 searches inside one timed call takes long enough to measure, and you can divide by 1,000 later.',
        },
      },
      { say: 'One more trick. The first run is often slower, as the engine is still compiling your code. Throw one warm-up run away before the real five.' },
      {
        check: {
          ask: 'What is the median of the run times 5, 7, 100, 6, 8 milliseconds?',
          replies: ['25.2 ms', '7 ms', '8 ms', '100 ms'],
          right: 1,
          why: 'Sorted they are 5, 6, 7, 8, 100. The middle one is 7. The average would be 25.2, pulled up by the one slow run.',
        },
      },
      { say: 'Correctness comes before speed. If the two algorithms give different answers, it is not a race, it is a bug. Check them against each other first.' },
      {
        say: 'Each race returns a row of results. One shape for all three races means one table renderer for all three.',
        board: {
          title: 'One Row Per Size',
          lines: [
            '{ n: 4000, a: 12.4, b: 3.1, same: true }',
            'a and b are the median times in milliseconds',
            'same: did both algorithms give the same answer?',
            'The page draws the rows as a table',
          ],
        },
      },
      { say: 'For sorting, give each run a fresh copy of the data, made OUTSIDE the timed part, or the copy itself is part of what you measure.' },
      { say: 'The page itself can be dull. A button, a loop that builds table rows, a line of text while it runs. Do not spend your sitting on styling.' },
      { say: 'Save a checkpoint when something works. A commit named “first race prints numbers” is worth more than an evening of untested changes.' },
      {
        solve: {
          title: 'Median by hand',
          prompt: 'Five timed runs came back, in milliseconds: 12, 9, 15, 300, 10. What is the median?',
          answer: 12,
          unit: 'ms',
          hints: [
            'Put them in order, smallest first.',
            'In order: 9, 10, 12, 15, 300. Take the middle one.',
          ],
          solution: 'Sorted: 9, 10, 12, 15, 300. The middle of five is the third: 12 ms. The average would be 69.2 ms, a number nothing actually took.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'median and timeMedian',
          kind: 'js',
          prompt: 'Write `median(list)`: the middle value of the numbers; the average of the two middle ones when there is an even count; `null` for an empty list. Do not change the list you are given.\n\nThen write `timeMedian(task, runs, now)`: call `task()` `runs` times; before and after each call read `now()`; return the median of the `runs` elapsed times. (In the page you will pass `() => performance.now()`.)',
          starter: `function median(list) {
  // sort a copy, then take the middle
  return null;
}

function timeMedian(task, runs, now) {
  const times = [];
  // for each run: start = now(); task(); push now() - start
  return median(times);
}
`,
          tests: [
            { name: 'median of an odd count', run: 'median([3, 1, 2])', expect: 2 },
            { name: 'median of an even count', run: 'median([4, 1, 3, 2])', expect: 2.5 },
            { name: 'median ignores one outlier', run: 'median([5, 7, 100, 6, 8])', expect: 7 },
            { name: 'median of an empty list is null', run: 'median([])', expect: null },
            { name: 'median does not change the list', run: '(() => { const a = [3, 1, 2]; median(a); return a; })()', expect: [3, 1, 2] },
            { name: 'timeMedian of three runs', run: '(() => { const seq = [0, 5, 5, 12, 12, 112]; let k = 0; return timeMedian(() => {}, 3, () => seq[k++]); })()', expect: 7 },
            { name: 'timeMedian calls the task once per run', run: '(() => { let calls = 0; let t = 0; timeMedian(() => { calls++; }, 4, () => t++); return calls; })()', expect: 4 },
            { name: 'timeMedian of two runs averages them', run: '(() => { const seq = [0, 4, 4, 10]; let k = 0; return timeMedian(() => {}, 2, () => seq[k++]); })()', expect: 5 },
          ],
          hints: [
            'median: `const s = [...list].sort((a, b) => a - b);`, return `null` if it is empty, then `const m = Math.floor(s.length / 2);`.',
            'Odd count: `s[m]`. Even count: `(s[m - 1] + s[m]) / 2`.',
            'timeMedian: `const start = now(); task(); times.push(now() - start);` inside a for loop of `runs`.',
          ],
          solution: `function median(list) {
  if (list.length === 0) return null;
  const s = [...list].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function timeMedian(task, runs, now) {
  const times = [];
  for (let r = 0; r < runs; r++) {
    const start = now();
    task();
    times.push(now() - start);
  }
  return median(times);
}
`,
          after: 'Passing the clock in as a parameter is how professionals test timing code. It made a test with no real waiting.',
        },
      },
      { say: 'Notice what you just did: you tested the timing code itself, with a fake clock. Testing your tools is part of trusting them.' },
      {
        note: {
          prompt: 'Write the three rules of fair timing you used today, and why each one matters.',
          example: 'Time a batch, because tiny tasks read as 0. Take the median, because one slow run misleads. Warm up first, because the first run is slow.',
        },
      },
    ],
    recap: [
      'Build one race end to end first, then copy its pattern. A working small thing beats a broken big one.',
      'Time fairly: a warm-up run, a batch of work per timed call, several runs and the median.',
      'Check that both algorithms give the same answer before comparing their speed.',
      'Give a timing function the clock as a parameter and you can test it with a fake one.',
    ],
    words: [
      { term: 'median', means: 'The middle value of a sorted list. One slow outlier does not move it.' },
      { term: 'warm-up run', means: 'A first run that is thrown away, because the engine is still compiling the code.' },
      { term: 'batch', means: 'Many small tasks done inside one timed call, so the total is long enough to measure.' },
      { term: 'outlier', means: 'A result far from the rest, such as one run slowed by something else on the computer.' },
      { term: 'checkpoint', means: 'A saved, working state of a project, usually a git commit.' },
    ],
    homework: {
      deed: 'Build the Showdown page and get all three races running',
      how: '1. In your algorithm-showdown folder, create index.html with a button, a results area and `<script src="showdown.js"></script>`.\n2. In showdown.js add median and timeMedian from today, plus linearFind and binaryFind. Get race one printing a row to the console for n = 1,000 using a batch of 1,000 searches.\n3. Commit when it works. Then add race two (a nested-loop duplicate check against a Set, run on a list with no repeats such as `Array.from({ length: n }, (_, i) => i)`) and race three (insertion sort against `[...data].sort((a, b) => a - b)`, since plain sort() would sort as text), each with a fresh copy per run.\n4. Have each row record `same`, whether both algorithms agree.\n5. Render the rows as a table when the button is clicked. Open index.html in your browser and run it.\n6. Save a screenshot of the first table you get and commit the folder.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
    },
  },

  // ───────────────────────────────────────────── 16
  {
    id: 'cs301-16',
    title: 'Your Project: Check and Improve It',
    minutes: 14,
    goals: [
      'Test an algorithm against a trusted reference on many inputs',
      'Spot flaws in a benchmark and fix them',
      'Compare results with your predictions and explain any surprise',
    ],
    steps: [
      {
        say: 'You have a page that prints numbers. Numbers are not results yet. Today you find out whether to believe them, and make them better.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Is every answer right?',
            'Is the benchmark fair?',
            'Do the results match your predictions?',
            'Explain the surprises',
          ],
        },
      },
      { say: 'Check one: correctness. Your fast algorithm must give the same answer as a slow one you trust. That slow, trusted one is called the reference.' },
      { say: 'The built-in sort is a good reference for your insertion sort, a nested loop for the Set check, and linear search for binary search.' },
      {
        say: 'Do not test with one list. Test with many, including small and odd ones, because bugs live at the edges.',
        board: {
          title: 'Test Against a Reference',
          code: `for (let t = 0; t < 200; t++) {
  const input = makeData(t % 20, t);
  const mine = candidate(input.slice());
  const ref = reference(input.slice());
  const same = JSON.stringify(mine) ===
               JSON.stringify(ref);
  if (!same) {
    console.log('mismatch', t, input);
  }
}`,
        },
      },
      { say: 'Notice slice(): each function gets its own copy, so one cannot mutate the other’s data. And sizes 0 to 19 include the empty list.' },
      {
        check: {
          ask: 'You test your insertion sort on 200 random lists of 1,000 numbers and it always matches. What have you not tried?',
          replies: ['A larger list', 'Small, empty and repeated-value lists', 'Different sizes of numbers'],
          right: 1,
          why: 'Edge cases live at the small end: the empty list, one item, all items equal. Include them. Random big lists rarely hit those.',
        },
      },
      { say: 'Check two: the benchmark. Here are the flaws I see most in first versions. You will probably find at least two in yours.' },
      {
        say: 'Go down this list with your code open.',
        board: {
          title: 'Benchmark Flaws',
          lines: [
            'Sorting the same array on every run',
            'Timing one tiny call instead of a batch',
            'Including the setup (copying, building data)',
            'No warm-up run, or one run only',
            'Different data for each algorithm',
          ],
        },
      },
      { say: 'A sixth flaw hides in race two. If the data has repeats, the duplicate check stops at the first one and looks fast. Use a list with no repeats there.' },
      { say: 'The first one is the sneakiest. If run two sorts what run one already sorted, insertion sort looks lightning fast, because it is O(n) on sorted data.' },
      {
        check: {
          ask: 'Your insertion sort benchmark gets faster on every run, and run five is 100 times faster than run one. What is the likely cause?',
          replies: ['The engine is learning', 'It is sorting the already sorted array again', 'The seed changed', 'The browser caches the result'],
          right: 1,
          why: 'Sort changes the array in place. The next run receives sorted data, and insertion sort is fast on that. Make a fresh copy before each run, outside the timer.',
        },
      },
      {
        say: 'Check three: your predictions. Open PLAN.md and put your actual ratios beside your predicted ones. A mismatch means you found something.',
        board: {
          title: 'Predicted vs Actual',
          lines: [
            'Race, size doubled, predicted ratio, actual ratio',
            'Match: good, say so',
            'Mismatch: find out why',
            'Repeat the run five times first',
          ],
        },
      },
      { say: 'Surprise one: at small n a Set can be slower than nested loops. Big-O is about growth. At n of ten, the cost of building a Set can lose.' },
      { say: 'Surprise two: your n log n ratio may read 2.5 or 1.8. Timers are noisy. Run it several times and report the range, not one lucky number.' },
      {
        solve: {
          title: 'Read the results',
          prompt: 'The nested-loop duplicate check took 4 ms at 1,000 numbers, 16 ms at 2,000 and 64 ms at 4,000. Following the same pattern, about how many milliseconds should it take at 8,000?',
          answer: 256,
          tolerance: 10,
          unit: 'ms',
          hints: [
            'Look at the ratios: 16 ÷ 4 and 64 ÷ 16.',
            'Each doubling multiplies the time by 4. Multiply 64 by 4.',
          ],
          solution: 'Each doubling quadruples the time (×4, ×4), the quadratic signature. So 8,000 should take 64 × 4 = 256 ms.',
          after: 'And if your page shows something very different, that is not a failure. That is your project’s most interesting paragraph.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The Mismatch Finder',
          kind: 'js',
          prompt: 'Write `firstMismatch(candidate, reference, makeInput, trials)`. For each trial number `t` from 0 up to `trials - 1`, build `input = makeInput(t)`, run `candidate` and `reference` each on its OWN copy of the input (`input.slice()`), and compare the results with `JSON.stringify`.\n\nReturn `{ trial: t, input }` for the first trial where they differ, or `null` if every trial matches.',
          starter: `function firstMismatch(candidate, reference, makeInput, trials) {
  for (let t = 0; t < trials; t++) {
    // build the input, give each function its own copy
    // if the results differ, return { trial: t, input }
  }
  return null;
}
`,
          tests: [
            { name: 'matching functions give null', run: 'firstMismatch((a) => a, (a) => a, (t) => [t, 2], 5)', expect: null },
            { name: 'finds a text-sort bug on trial 0', run: 'firstMismatch((a) => a.slice().sort(), (a) => a.slice().sort((x, y) => x - y), (t) => [10, 9, t], 3)', expect: { trial: 0, input: [10, 9, 0] } },
            { name: 'reports the first failing trial', run: 'firstMismatch((a) => (a[0] === 3 ? [99] : a), (a) => a, (t) => [t], 10)', expect: { trial: 3, input: [3] } },
            { name: 'zero trials gives null', run: 'firstMismatch((a) => [], (a) => a, (t) => [1], 0)', expect: null },
            { name: 'an in-place sort is not confused by sharing', run: 'firstMismatch((a) => a.sort((x, y) => x - y), (a) => a.sort((x, y) => x - y), (t) => [3, 1, 2], 2)', expect: null },
            { name: 'the input given back is untouched by the functions', run: '(() => { let kept; firstMismatch((a) => a.sort((x, y) => x - y), (a) => a.slice().sort((x, y) => x - y), (t) => (kept = [3, 1, 2]), 1); return kept; })()', expect: [3, 1, 2] },
          ],
          hints: [
            'Inside the loop: `const input = makeInput(t);`.',
            'Run each on a copy: `const a = candidate(input.slice());` and `const b = reference(input.slice());`.',
            'If `JSON.stringify(a) !== JSON.stringify(b)`, `return { trial: t, input };`.',
          ],
          solution: `function firstMismatch(candidate, reference, makeInput, trials) {
  for (let t = 0; t < trials; t++) {
    const input = makeInput(t);
    const a = candidate(input.slice());
    const b = reference(input.slice());
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      return { trial: t, input };
    }
  }
  return null;
}
`,
          after: 'Drop that into showdown.js and run every race through it before you trust its times.',
        },
      },
      { say: 'Improve one or two things only. Show the check as a visible tick. Run the table five times and record the range. More is another project.' },
      {
        note: {
          prompt: 'Write the three checks of today and one thing your own project surprised you with, or might.',
          example: 'Correctness against a reference, a fair benchmark, results against predictions. A Set could be slower than loops at tiny n.',
        },
      },
    ],
    recap: [
      'Test each algorithm against a slow, trusted reference on many inputs, including empty and tiny ones, each on its own copy.',
      'Common benchmark flaws: reusing a sorted array, timing one tiny call, timing the setup, no warm-up, different data per algorithm.',
      'Compare actual growth ratios with your predictions. Quadratic quadruples when n doubles.',
      'A surprise is the best part of the project. Explain it: small n, noisy timers, and constant costs all matter.',
    ],
    words: [
      { term: 'reference', means: 'A slow but trusted version of an algorithm, used to check that a faster one gives the same answers.' },
      { term: 'mismatch', means: 'An input where two algorithms that should agree give different results.' },
      { term: 'growth ratio', means: 'The time at 2n divided by the time at n. It shows the shape of the Big-O.' },
      { term: 'noise', means: 'Random variation in timings from other programs, caches and the timer. It is why you repeat runs.' },
    ],
    homework: {
      deed: 'Test the Showdown against references and fix what I find',
      how: '1. Add firstMismatch to showdown.js. Run each race through it for at least 200 trials, with input sizes from 0 up to 20.\n2. If it reports a mismatch, find the bug: the printed input tells you where to look. Fix it.\n3. Go down the benchmark-flaws list from today with your code open. Write down which flaws you found and fix them.\n4. Run the full table five times. In PLAN.md, write your predicted ratios next to your actual ones for each race, with the range from the five runs.\n5. Write two sentences on your biggest surprise and what you think caused it.\n6. Commit the folder with the message “Check and improve”.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
    },
  },

  // ───────────────────────────────────────────── 17
  {
    id: 'cs301-17',
    title: 'Your Project: Finish and Show It',
    minutes: 14,
    goals: [
      'Write a README and a results table that someone else can understand',
      'Publish the project and describe it on a résumé in one strong line',
      'Tell the story in an interview and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A finished project nobody can find is worth little. Today you write it up, put it online and learn to talk about it.',
        board: {
          title: 'Finish and Show',
          lines: [
            'A README that explains it',
            'A results table with honest numbers',
            'A link anyone can open',
            'One résumé line and one 60-second story',
          ],
        },
      },
      {
        say: 'A README is the front door. Someone opens your project for thirty seconds. These sections cover what they want.',
        board: {
          title: 'A Good README',
          lines: [
            'What it is, in one sentence, and a link',
            'How to run it',
            'Results: the table, then what it shows',
            'Predictions vs reality, and the surprise',
            'What I would do next',
          ],
        },
      },
      { say: 'Your README’s strongest part is the honest one: predictions against results. Most people show only what went right. You show how you thought.' },
      { say: 'Put the results in a table. Plain text in a README is enough. You can generate the table from your data, so it never goes stale.' },
      {
        say: 'Here is the shape I use. Markdown tables are just pipes and dashes.',
        board: {
          title: 'A Markdown Table',
          code: `| n | A ms | B ms | A ÷ B |
|---|---|---|---|
| 1000 | 12.00 | 3.00 | 4.0× |
| 2000 | 48.00 | 6.10 | 7.9× |`,
        },
      },
      {
        check: {
          ask: 'In your README, which line makes a reader trust your project most?',
          replies: ['A claim that it is the fastest possible', 'Your predictions next to the actual results, with the surprise explained', 'A very long list of features', 'A screenshot with no numbers'],
          right: 1,
          why: 'Showing what you predicted, what happened and why it differed proves you measure instead of guess. That is the skill an employer is hiring.',
        },
      },
      { say: 'Publishing is easy now. GitHub Pages serves a folder of web files for free, straight from a repository. Your index.html is already a web page.' },
      { say: 'In your repository: Settings, then Pages, deploy from the main branch, save. In a minute or two you get an address. Test the link in a private window.' },
      { say: 'One caution: a public repository is public. Put no passwords or private details in it. Your project has none, so it is safe to publish.' },
      {
        say: 'Now the résumé. One line, built from a formula: a strong verb, what you made, and a number.',
        board: {
          title: 'The Résumé Line',
          lines: [
            'Verb: Built, Designed, Benchmarked',
            'What: a JavaScript page racing 3 algorithm pairs',
            'Number: sizes, times, a speedup you measured',
            'No “I”: start with the verb',
          ],
        },
      },
      { say: 'A number makes a line real. Use a number you actually measured, such as the speedup at 8,000 items. Never invent one. An interviewer may ask about it.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['I did a project about algorithms for my class', 'Built a JavaScript benchmark of 3 algorithm pairs; measured a 40× speedup at 8,000 items', 'Familiar with Big-O and sorting'],
          right: 1,
          why: 'It starts with a verb, says what was built and gives a measured number. The others have no result and no proof.',
        },
      },
      {
        say: 'In an interview you get asked, “Tell me about a project.” Sixty seconds, in this order: the problem, what you built, the surprise, what you learned.',
        board: {
          title: 'Your 60-Second Story',
          lines: [
            'The question I wanted to answer',
            'What I built, in one sentence',
            'The result, and one surprise',
            'What I learned, and what I would do next',
          ],
        },
      },
      { say: 'Where next? Graphs and shortest paths, heaps, and dynamic programming are the big topics past this class. Free courses cover all three.' },
      { say: 'MIT’s open course on algorithms, the Sedgewick and Wayne textbook, and a practice site such as LeetCode will carry you for a year.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Make the Results Table',
          kind: 'js',
          prompt: 'Write `toMarkdownTable(rows)`. Each row is `{ n, a, b }` (times in ms). Return the table as a string, lines joined with `\\n`:\n\nThe first line is `| n | A ms | B ms | A ÷ B |`, the second is `|---|---|---|---|`, then one line per row: `| n | a to 2 decimals | b to 2 decimals | a/b to 1 decimal followed by × |`.\n\nIf `b` is 0, write `–` (an en dash) for the last cell.',
          starter: `function toMarkdownTable(rows) {
  const lines = [
    '| n | A ms | B ms | A ÷ B |',
    '|---|---|---|---|',
  ];
  // one line per row: use toFixed(2) and toFixed(1)
  return lines.join('\\n');
}
`,
          tests: [
            { name: 'one row', run: 'toMarkdownTable([{ n: 1000, a: 12, b: 3 }])', expect: '| n | A ms | B ms | A ÷ B |\n|---|---|---|---|\n| 1000 | 12.00 | 3.00 | 4.0× |' },
            { name: 'two rows in order', run: 'toMarkdownTable([{ n: 1000, a: 12, b: 3 }, { n: 2000, a: 48, b: 6.4 }]).split("\\n").slice(2)', expect: ['| 1000 | 12.00 | 3.00 | 4.0× |', '| 2000 | 48.00 | 6.40 | 7.5× |'] },
            { name: 'no rows gives just the header', run: 'toMarkdownTable([])', expect: '| n | A ms | B ms | A ÷ B |\n|---|---|---|---|' },
            { name: 'a zero b shows a dash', run: 'toMarkdownTable([{ n: 10, a: 1, b: 0 }]).split("\\n")[2]', expect: '| 10 | 1.00 | 0.00 | – |' },
            { name: 'rounds the times to two decimals', run: 'toMarkdownTable([{ n: 5, a: 1.23456, b: 0.5 }]).split("\\n")[2]', expect: '| 5 | 1.23 | 0.50 | 2.5× |' },
          ],
          hints: [
            'Loop with `for (const r of rows)` and `lines.push(...)`.',
            'Build the last cell first: `const speed = r.b === 0 ? \'–\' : (r.a / r.b).toFixed(1) + \'×\';`.',
            'The line is `` `| ${r.n} | ${r.a.toFixed(2)} | ${r.b.toFixed(2)} | ${speed} |` ``.',
          ],
          solution: `function toMarkdownTable(rows) {
  const lines = [
    '| n | A ms | B ms | A ÷ B |',
    '|---|---|---|---|',
  ];
  for (const r of rows) {
    const speed = r.b === 0 ? '–' : (r.a / r.b).toFixed(1) + '×';
    lines.push(\`| \${r.n} | \${r.a.toFixed(2)} | \${r.b.toFixed(2)} | \${speed} |\`);
  }
  return lines.join('\\n');
}
`,
          after: 'Paste its output into your README, one table per race, and the numbers are always your real ones.',
        },
      },
      {
        code: {
          title: 'Your Résumé Line',
          kind: 'write',
          prompt: 'Write one résumé bullet (15 to 35 words) for your Showdown project. Start with a strong verb, say what you built, and include a number. Use no “I” or “my”.',
          starter: 'I made a thing about algorithms for my class.',
          tests: [
            { name: '15 to 35 words', words: [15, 35] },
            { name: 'starts with a strong verb', uses: '^(Built|Created|Designed|Implemented|Developed|Wrote|Benchmarked|Engineered)\\b', flags: 'i' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'mentions JavaScript or a benchmark', uses: '\\bJavaScript\\b|\\bbenchmark', flags: 'i' },
            { name: 'no I, my or me', lacks: '\\b(I|my|me)\\b' },
          ],
          hints: [
            'Start with a verb such as Built or Benchmarked.',
            'Then say what: a JavaScript page that races three algorithm pairs on four input sizes.',
            'End with a number you measured, like a speedup at 8,000 items.',
          ],
          solution: 'Built a JavaScript benchmark page that races three algorithm pairs on four input sizes, checks each against a reference, and shows binary search 200× faster than linear search at 8,000 items.',
          review: 'Starts with a verb, says what was built, has a real measured number, and uses no first person.',
          after: 'Use only a number you measured. That line is now yours to put on a résumé.',
        },
      },
      {
        explain: {
          ask: 'Tell your 60-second project story: the question, what you built, the result and one surprise, and what you learned.',
          look: ['predicted', 'measured', 'surprise', 'learned', 'median'],
          model: 'I wanted to see Big-O in real numbers, so I built a page that races three algorithm pairs on growing inputs. I predicted the ratios first, used seeded data and medians, and checked every result against a reference. The nested loops quadrupled as predicted. The surprise was that at tiny sizes the Set was slower. I learned to measure before claiming, and next I want to learn graphs.',
        },
      },
    ],
    recap: [
      'A README says what it is, how to run it, the results table, predictions against reality, and what you would do next.',
      'Generate the results table from your data so it is always real. GitHub Pages publishes a project for free.',
      'A résumé line is a strong verb, what you built and a number you really measured. Never invent a number.',
      'In an interview, tell the project as a story: the question, what you built, the surprise and what you learned.',
    ],
    words: [
      { term: 'README', means: 'The first file people read in a project: what it is, how to run it and what it showed.' },
      { term: 'GitHub Pages', means: 'A free GitHub service that publishes the web files in a repository as a website.' },
      { term: 'portfolio', means: 'A collection of finished projects you can show to an employer or school.' },
      { term: 'résumé bullet', means: 'One short line on a résumé describing something you did, starting with a verb and showing a result.' },
      { term: 'dynamic programming', means: 'A way of solving problems by remembering answers to smaller pieces, like the memo you wrote in lesson nine.' },
    ],
    homework: {
      deed: 'Finish the Showdown: README, published link, résumé line, recorded story',
      how: '1. Write README.md with the five parts from today. Use toMarkdownTable to produce one table per race and paste the output in. Include your predictions next to the actual numbers and your biggest surprise.\n2. Publish with GitHub Pages: in your public repository open Settings, then Pages. Under Build and deployment choose Deploy from a branch, pick the main branch and the root folder, and save. Open the web address in a private window and check the table appears. Make sure the repository has nothing private in it.\n3. Write your résumé bullet using a number you really measured. Add it to your résumé or a notes file.\n4. Record yourself on your phone telling your 60-second story. Listen back and note one thing to improve.\n5. Send the link to one friend, family member or teacher and ask what was unclear.\n6. Commit the final version.',
      link: 'https://docs.github.com/en/pages/quickstart',
    },
  },
];

export const EXAM = [
  {"ask":"One loop runs over n comps, and then a separate loop, not nested, runs over the same n comps. What is the Big-O?","replies":["O(n)","O(n²)","O(log n)","O(2)"],"right":0,"why":"Loops one after another add: n + n is 2n, and Big-O drops the constant 2. Only nested loops multiply."},
  {"ask":"What is the Big-O of  for (let i = 1; i < n; i *= 2) { count++; } ?","replies":["O(n)","O(n²)","O(log n)","O(1)"],"right":2,"why":"i doubles each time, so it reaches n after about log₂ n steps. Halving or doubling each step is the mark of O(log n)."},
  {"ask":"Binary search for 60 in [10, 20, 30, 40, 50, 60, 70]. It looks first at 40, the middle. What is left to search?","replies":["10, 20 and 30","50, 60 and 70","Only 60","The whole list again"],"right":1,"why":"60 is bigger than 40, and the list is sorted, so 60 can only be to the right. The left half and the middle are thrown away."},
  {"ask":"Why is merge sort O(n log n)?","replies":["It compares every pair, then halves the result","It looks at each item exactly once","It sorts only the larger half of the list","It halves the list about log n times, and each level of merging does n work"],"right":3,"why":"Splitting in half again and again makes about log n levels. At each level, merging touches all n items, so the total is n times log n."},
  {"ask":"Why write  [...list].sort((a, b) => a - b)  instead of  list.sort((a, b) => a - b) ?","replies":["The copy sorts in a different order","sort only works on arrays made with ...","The copy makes the sort run in O(1)","sort changes the array it is called on; the copy keeps the original as it was"],"right":3,"why":"sort() reorders the array in place. Code elsewhere that still needs the original order would be surprised, so sort a copy."},
  {"ask":"Comps already in date order are sorted by price with a stable sort. Two have the same price. What order are they in?","replies":["Reversed, the later date first","Still in date order, as they were before","In random order","In order of their addresses"],"right":1,"why":"A stable sort keeps tied items in their original order. The two prices tie, so they stay in the date order they started in."},
  {"ask":"function f(n) { if (n === 0) return 0; return n + f(n - 1); }   What does f(3) return?","replies":["3","0","6","It never stops"],"right":2,"why":"f(3) is 3 + f(2), which is 2 + f(1), which is 1 + f(0), which is 0. Adding them up as the calls return: 3 + 2 + 1 + 0 = 6."},
  {"ask":"Which task fits recursion most naturally?","replies":["Counting the files in folders that hold other folders","Adding up a flat list of ten prices","Reading one value from a Map","Swapping two numbers in an array"],"right":0,"why":"Recursion fits nested data: a folder holds folders that hold folders. The same function handles each one, and an empty folder is the base case."},
  {"ask":"for (const a of list) { if (other.includes(a)) count++; }  Both lists have n items. What is the Big-O?","replies":["O(n²)","O(n)","O(log n)","O(1)"],"right":0,"why":"includes() is a hidden loop over other. Running it once for each of n items gives n × n. A Set built from other would make it O(n)."},
  {"ask":"A list of 10,000 prices is almost in order already. Insertion sort or selection sort: which finishes faster?","replies":["Selection sort, since it never slides items","They always take exactly the same time","Neither; nearly sorted lists cannot be sorted","Insertion sort, since each item slides only a step or two"],"right":3,"why":"Insertion sort only slides an item as far as it is out of place, so nearly sorted data is fast. Selection sort scans the whole rest every time."},
  {"ask":"You double the input, and the function's time barely changes. What shape does that suggest?","replies":["O(n)","O(n²)","O(log n)","O(n log n)"],"right":2,"why":"Doubling n adds just one more halving step to an O(log n) function. O(n) would double, and O(n²) would roughly quadruple."},
  {"ask":"What does  lowerBound([10, 20, 30], 35)  return?","replies":["2, the index of 30","3, the index just after the end","-1, because 35 is missing","35, the value itself"],"right":1,"why":"lowerBound gives the first index whose value is at least x. No value is at least 35, so the answer is the length, 3: where 35 would go."},
  {"ask":"With a = [10, 20, 20, 30, 40], what is  lowerBound(a, 30) - lowerBound(a, 20) ?","replies":["1, the number of 20s minus one","2, the number of values from 20 up to but not including 30","3, the number of values up to 30","10, the gap between 30 and 20"],"right":1,"why":"lowerBound(a, 30) is 3 and lowerBound(a, 20) is 1. Their difference counts the items in the range: the two 20s."},
  {"ask":"What order does  (a, b) => a.city.localeCompare(b.city) || b.price - a.price  give?","replies":["Highest price first, then cities A to Z","Cities Z to A, and in each city the lowest price first","Cities A to Z, and in each city the highest price first","Cities A to Z, and in each city the lowest price first"],"right":2,"why":"The first key decides unless it ties, giving 0; then || moves on to the price. b.price - a.price puts bigger prices first."},
  {"ask":"About how many comparisons does it take to sort 1,024 items, by the rule from class?","replies":["About 1,000","About 1,000,000","About 20","About 10,000"],"right":3,"why":"Sorting n items costs about n × log₂ n. log₂ of 1,024 is 10, so it is about 1,024 × 10, or roughly 10,000 comparisons."},
  {"ask":"A recursive function asks the same smaller question many times over. What is the usual fix?","replies":["Store each answer in a Map, and reuse it when the question comes again","Remove the base case so it runs faster","Call the function twice and compare the answers","Turn every number into a string first"],"right":0,"why":"A memo stores answers by their question. Repeated questions become lookups, often turning exponential time into linear, at the cost of memory."},
  {"ask":"The one-pass two-sum with a Map: what are its time and space costs?","replies":["O(n²) time and O(1) space","O(log n) time and O(n) space","O(n) time and O(n) space","O(1) time and O(1) space"],"right":2,"why":"It walks the list once, and each Map lookup is about constant, so O(n) time. The Map may hold up to n items, so O(n) space."},
  {"ask":"What does  SELECT * FROM listings WHERE id > 1200 ORDER BY id LIMIT 20  fetch?","replies":["The next 20 listings after the last one seen, id 1200","Listings 1 through 20 again","The 1,200th page of 20 listings","20 random listings above 1200"],"right":0,"why":"That is keyset paging: start after the last id you showed. With an index on id, it costs the same on page 2 or page 4,000."},
  {"ask":"A pull request has a nested loop over a settings list that will always hold about 12 items. What do you do?","replies":["Block it until it uses a Map","Approve it; with n that small, simple and readable wins","Ask for merge sort instead","Rewrite it yourself before merging"],"right":1,"why":"Ask what n really is before you object. 12 × 12 is 144 steps, nothing at all; a rewrite would add risk and save no real time."},
  {"ask":"In your benchmark, why give each sort run a fresh copy of the data?","replies":["Fresh copies make the timer more accurate","JavaScript can only sort an array once","A copy uses less memory than the original","A sort changes the array, so later runs would get sorted input"],"right":3,"why":"After one sort the array is in order. A later run on it would time an easy, sorted input and look far faster than it really is."},
];
