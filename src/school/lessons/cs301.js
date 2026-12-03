// CS 301 — Algorithms. Professor Bram Okafor, the Tower Room.
// Five lessons: Big-O, searching, sorting, recursion, and choosing the faster
// solution. Builds on CS 201 (arrays, objects, maps, sets, stacks).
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
];
