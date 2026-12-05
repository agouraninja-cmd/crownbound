// CPE 201 — Digital Logic. Professor Tomasz Wieczorek, the Logic Loft (the
// Coilworks, Coppercrown). Binary and hexadecimal and the gates, Boolean algebra
// and Karnaugh maps, the adders, multiplexers and decoders every processor is
// made of, and the flip-flops, counters and state machines that give it a
// memory. Stations: 0 the demonstration table, 1 the logic bench (Dalia's
// trainer: switches, lamps and a drawer of gate chips), 2 the glass processor
// (Henryk's lever: one pull is one tick of the clock). The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cpe201-1',
    title: 'Binary, Hexadecimal and Logic Gates',
    minutes: 13,
    goals: [
      'Convert numbers between binary, hexadecimal and decimal',
      'Add two binary numbers by hand',
      'Read the truth table of AND, OR, NOT, XOR, NAND and NOR',
    ],
    steps: [
      {
        say: "Welcome to the Logic Loft. I'm Professor Wieczorek. By the end of this term you will know what a computer is made of, all the way down.",
        board: {
          title: 'CPE 201 · Lesson 1: Binary and gates',
          lines: [
            'Binary: counting with two digits',
            'Hexadecimal: binary made readable',
            'Gates: the smallest decisions a computer makes',
            'Truth tables: every answer, written out',
          ],
        },
      },
      { say: 'Inside a computer there are no numbers or letters. There are wires, each at high voltage or low voltage. Two states. We call them 1 and 0.' },
      {
        say: 'Binary counts with those two digits. Decimal places are worth 1, 10, 100. Binary places are worth 1, 2, 4, 8: each is twice the one to its right.',
        board: {
          title: 'Binary place values',
          lines: [
            'places:  128  64  32  16  8  4  2  1',
            '1011 = 8 + 0 + 2 + 1 = 11',
            'Only places holding a 1 are added up',
            '1 bit = one binary digit · 8 bits = 1 byte',
            'n bits can hold 2ⁿ different values',
          ],
        },
      },
      {
        check: {
          ask: 'What is the binary number 1101 in decimal?',
          replies: ['11', '13', '14', '15'],
          right: 1,
          why: 'The places are 8, 4, 2, 1. The 1s sit under 8, 4 and 1: 8 + 4 + 1 = 13. Reading it like decimal, "one thousand one hundred one", is the classic slip.',
        },
      },
      { say: 'To go the other way, take the biggest place that fits and subtract. For 37: 32 fits, leaving 5. Then 4 fits, leaving 1. Then 1. So 37 is 100101.' },
      { say: 'A byte has 8 bits, so it holds 2⁸ = 256 values, 0 through 255. That is why a color channel on screen runs 0 to 255.' },
      {
        say: 'Long strings of bits are hard to read. So engineers chop them into groups of four bits and write each group as one digit. That is hexadecimal.',
        board: {
          title: 'Hexadecimal (base 16)',
          lines: [
            'Digits: 0–9, then A=10 B=11 C=12 D=13 E=14 F=15',
            'One hex digit = four bits (a nibble)',
            '1011 0101  →  B 5  →  0xB5',
            '0xB5 = 11 × 16 + 5 = 181',
            '0xFF = 255 (all eight bits on) · 0x10 = 16',
          ],
        },
      },
      {
        check: {
          ask: 'What is the hexadecimal number 0x3C in binary?',
          replies: ['0011 0011', '1100 0011', '0011 1100', '0111 1000'],
          right: 2,
          why: 'Turn each digit into four bits: 3 is 0011 and C (twelve) is 1100. Together: 0011 1100. Swapping the groups gives 0xC3, a different number.',
        },
      },
      {
        say: 'Binary addition is decimal addition with a smaller table. When a column reaches 2, write 0 and carry a 1 to the next column.',
        board: {
          title: 'Adding in binary',
          lines: [
            '0+0 = 0     0+1 = 1     1+1 = 10 (write 0, carry 1)',
            '      1100     ← carries into each column',
            '      0110     (6)',
            '    + 0011     (3)',
            '      1001     (9)',
          ],
        },
      },
      { say: 'Now the building blocks. A logic gate takes one or two input wires and sets an output wire high or low by a fixed rule. Billions make a processor.' },
      {
        say: 'A truth table lists every input combination and the output. With two inputs there are four rows. Here are the six gates you will meet again and again.',
        board: {
          title: 'The gates: A, B → output',
          lines: [
            'A B | AND  OR  XOR  NAND  NOR      NOT A',
            '0 0 |  0    0   0    1     1          1',
            '0 1 |  0    1   1    1     0          1',
            '1 0 |  0    1   1    1     0          0',
            '1 1 |  1    1   0    0     0          0',
          ],
        },
      },
      { say: 'AND: both inputs high. OR: at least one high. NOT flips its one input. NAND is AND followed by NOT, and NOR is OR followed by NOT.' },
      { say: 'XOR means exclusive or: high when the inputs differ. Look at 1 + 1 = 10 again: the sum digit is an XOR and the carry is an AND. Remember that.' },
      {
        check: {
          ask: 'A hallway light has a switch at each end. Flipping either switch toggles the light, and with both switches down it is off. Which gate is that?',
          replies: ['AND', 'OR', 'NAND', 'XOR'],
          right: 3,
          why: 'The light is on exactly when the switches disagree, one up and one down. That is XOR. With both up it is off again, which OR would get wrong.',
        },
      },
      {
        lab: {
          title: 'Gates at the logic bench',
          at: 1,
          intro: 'Come over to the logic bench. Dalia has a trainer set up: two switches, a lamp, and a drawer of gate chips.',
          steps: [
            {
              do: 'Wire switches A and B into an AND chip',
              see: 'The lamp is dark with both switches down, and dark with just one up. Only with A and B both up does it light. That is the AND column of the table.',
            },
            {
              do: 'Swap in an OR chip, flip only A up',
              ask: 'A is up and B is down. What does the OR lamp do?',
              replies: ['It lights', 'It stays dark'],
              right: 0,
              why: 'OR needs at least one high input, and A is high. The lamp lights. It would stay dark only with both switches down.',
            },
            {
              do: 'Swap in an XOR chip, put both switches up',
              ask: 'Both switches are up. Predict the XOR lamp.',
              replies: ['Lit, because both inputs are high', 'Dark, because the inputs are the same'],
              right: 1,
              why: 'XOR lights only when the inputs differ. Both up means they are the same, so the lamp is dark. Same rule as the hallway light.',
            },
            {
              do: 'Tie both inputs of a NAND chip to switch A',
              see: 'Switch up: the lamp is dark. Switch down: the lamp lights. A NAND with its inputs tied together flips its input: it has become a NOT gate.',
            },
          ],
          record: 'Write out the truth table you saw for the OR chip and for the XOR chip.',
          after: 'Remember that last trick. One kind of chip can imitate all the others. We will use it next lesson.',
        },
      },
      {
        solve: {
          title: 'Read a byte',
          prompt: 'A sensor sends the byte `10110101`. What number is that in decimal? (The hex digits are 0xB5, if you want to check.)',
          answer: 181,
          unit: 'decimal',
          hints: [
            'The places from the left are 128, 64, 32, 16, 8, 4, 2, 1. Write the byte under them.',
            'The 1s are under 128, 32, 16, 4 and 1. Add: 128 + 32 + 16 + 4 + 1.',
          ],
          solution: '10110101 has 1s in the 128, 32, 16, 4 and 1 places: 128 + 32 + 16 + 4 + 1 = 181. In hex: 1011 = B and 0101 = 5, so 0xB5 = 11 × 16 + 5 = 181.',
          after: 'Two ways, one answer. Engineers do this cross-check all the time.',
        },
      },
      {
        note: {
          prompt: 'Write the truth tables of AND, OR and XOR, and beside each one a real thing it describes.',
          example: 'AND: a car starts only if it is in park and the brake is pressed. OR: the doorbell rings from the front button or the back button. XOR: the hallway light.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole alphabet: ones and zeros, and six gates. Everything else in this class is spelling.' },
    ],
    recap: [
      'Binary place values are 1, 2, 4, 8, and so on. n bits hold 2ⁿ values; a byte holds 0 to 255.',
      'One hex digit stands for four bits. 0xB5 is 1011 0101, which is 181.',
      'In binary addition a column that reaches 2 writes 0 and carries 1.',
      'AND, OR, NOT, XOR, NAND and NOR each have a truth table. XOR is high when the inputs differ.',
    ],
    words: [
      { term: 'bit', means: 'one binary digit, 0 or 1' },
      { term: 'byte', means: 'eight bits; it holds the values 0 to 255' },
      { term: 'hexadecimal', means: 'base 16, with digits 0–9 and A–F; each digit stands for four bits' },
      { term: 'logic gate', means: 'a circuit that sets an output high or low by a fixed rule from its inputs' },
      { term: 'truth table', means: 'a list of every combination of inputs and the output each gives' },
      { term: 'XOR', means: 'exclusive or: output is high when the inputs are different' },
    ],
    homework: {
      deed: 'Convert five numbers by hand, then check them in a calculator',
      how: 'Take 13, 37, 100, 200 and 255. Write each in binary and in hex on paper. Then open your computer’s calculator in Programmer mode (Windows and macOS both have one) and check. Bonus: the web color #FF8800 is three bytes. Work out its red, green and blue values in decimal.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cpe201-2',
    title: 'Boolean Algebra and Karnaugh Maps',
    minutes: 14,
    goals: [
      'Simplify a logic expression with the laws of Boolean algebra',
      'Turn a truth table into a sum-of-products expression',
      'Minimize a function of three variables with a Karnaugh map',
    ],
    steps: [
      {
        say: "Same gates, new question. Two circuits can give the same truth table, but one may be half the size. Today you learn to find the small one.",
        board: {
          title: 'CPE 201 · Lesson 2: Simplifying logic',
          lines: [
            'Boolean algebra: the rules for 0s and 1s',
            'Sum of products: a truth table as an expression',
            'Karnaugh maps: simplifying by looking',
            'Smaller circuit = cheaper, faster, cooler',
          ],
        },
      },
      { say: "Notation first. We write AND as a product, A·B or just AB. OR is a sum, A + B. NOT is a prime: A'. So AB + C' reads (A AND B) OR (NOT C)." },
      {
        say: 'George Boole worked out this algebra in the 1850s. In 1937 Claude Shannon showed it also describes switching circuits. Here are the laws.',
        board: {
          title: 'Laws of Boolean algebra',
          lines: [
            'A + 0 = A         A · 1 = A',
            'A + 1 = 1         A · 0 = 0',
            "A + A' = 1        A · A' = 0",
            'A + AB = A        (absorption)',
            "A + A'B = A + B",
          ],
        },
      },
      { say: "Some laws match ordinary algebra, like A(B + C) = AB + AC. Others are new: A + A = A and A·A = A, since a wire can't be ‘more high’." },
      { say: "Watch it work. AB + AB': factor out A to get A(B + B'). B + B' is always 1, so that is A·1, which is A. Two ANDs and an OR collapse into a wire." },
      {
        check: {
          ask: "Simplify C + C'D.",
          replies: ["C'D", 'C + D', 'CD', "C + C'"],
          right: 1,
          why: "The last law: A + A'B = A + B. If C is 1 the whole thing is 1. If C is 0 it is D. That is exactly C + D, with one fewer gate input.",
        },
      },
      {
        say: 'One more law, named for Augustus De Morgan. It lets you swap AND for OR by pushing a NOT across them.',
        board: {
          title: "De Morgan's laws",
          lines: [
            "(AB)' = A' + B'",
            "(A + B)' = A'B'",
            'Break the bar, change the sign',
            'So a NAND is an OR of inverted inputs',
            'And a NOR is an AND of inverted inputs',
          ],
        },
      },
      { say: 'Now from a truth table to an expression. For each row with output 1, write an AND term that is true on exactly that row. OR the terms together.' },
      {
        say: 'Say a three-person vote passes when at least two say yes. Four rows have output 1. Each row becomes a term, with a prime on every input that was 0.',
        board: {
          title: 'Majority of three: sum of products',
          lines: [
            'F = 1 for ABC = 011, 101, 110, 111',
            "F = A'BC + AB'C + ABC' + ABC",
            'Four 3-input ANDs and one 4-input OR',
            'Can it be smaller? Yes: F = AB + AC + BC',
          ],
        },
      },
      { say: 'Reaching that smaller form by algebra takes a few clever moves, and it is easy to miss one. A Karnaugh map, or K-map, lets you do it by looking.' },
      {
        say: 'A K-map is the truth table folded into a grid so that neighbors differ in exactly one input. The column order is 00, 01, 11, 10, not counting order.',
        board: {
          title: 'K-map of the majority function',
          lines: [
            '           BC: 00  01  11  10',
            'A = 0           0   0   1   0',
            'A = 1           0   1   1   1',
            'Groups of 1s: BC (both 11s), AC, AB',
            'F = BC + AC + AB',
          ],
        },
      },
      { say: 'The rules: circle rectangles of 1s, sized 1, 2, 4 or 8, as big as you can. Cover every 1. Overlaps are fine, and the map wraps left edge to right.' },
      { say: 'Why does it work? Inside a group, any input that changes drops out. The pair at A=0 and A=1, with B=1 and C=1, shares B and C. So the term is BC.' },
      {
        check: {
          ask: 'On a three-variable K-map you circle a group of four 1s. How many variables does its product term have?',
          replies: ['Three', 'Two', 'One', 'Four'],
          right: 2,
          why: 'Each doubling of a group drops one variable. A group of 1 cell keeps all 3, a pair keeps 2, and a group of four keeps just 1. Bigger groups mean simpler terms.',
        },
      },
      { say: "Some inputs never happen, like four-bit patterns above 9 in a decimal digit. Mark them X, ‘don’t care’, and use an X as a 1 if it helps." },
      {
        code: {
          title: 'Build every gate from NAND',
          kind: 'js',
          prompt: 'The NAND chip is the only part in your drawer. `nand(a, b)` is done for you; it takes 0 or 1 and returns 0 or 1. Build `not`, `and` and `or` using only `nand` and the gates you have already made.\n\nHint: De Morgan says an OR is a NAND of the two inverted inputs.',
          starter: `function nand(a, b) {
  return a && b ? 0 : 1;
}

function not(a) {
  // one NAND with both inputs tied together
}

function and(a, b) {
  // a NAND followed by a NOT
}

function or(a, b) {
  // a NAND of the inverted inputs
}

console.log(and(1, 1), or(0, 0), not(0));`,
          tests: [
            { name: 'not(0) is 1', run: 'not(0)', expect: 1 },
            { name: 'not(1) is 0', run: 'not(1)', expect: 0 },
            { name: 'and gives 0 0 0 1', run: '[and(0, 0), and(0, 1), and(1, 0), and(1, 1)]', expect: [0, 0, 0, 1] },
            { name: 'or gives 0 1 1 1', run: '[or(0, 0), or(0, 1), or(1, 0), or(1, 1)]', expect: [0, 1, 1, 1] },
          ],
          hints: [
            'You saw it at the logic bench: not(a) is nand(a, a).',
            'AND is NAND then NOT: and(a, b) is not(nand(a, b)).',
            'By De Morgan, A + B = (A\'B\')\'. So or(a, b) is nand(not(a), not(b)).',
          ],
          solution: `function nand(a, b) {
  return a && b ? 0 : 1;
}

function not(a) {
  return nand(a, a);
}

function and(a, b) {
  return not(nand(a, b));
}

function or(a, b) {
  return nand(not(a), not(b));
}`,
          after: 'That is why NAND is called universal. Real chips are often built from one kind of gate for exactly this reason.',
        },
      },
      {
        solve: {
          title: 'Minimize with a K-map',
          prompt: "A circuit's output F is 1 for ABC = 000, 001, 100, 101 and 111, and 0 otherwise. Use a K-map to write the simplest sum of products. Type it with ' for NOT, like `A'B + C`.",
          answer: "B'+AC",
          accept: ["AC+B'", "B'+CA", "CA+B'"],
          hints: [
            'Draw the map: row A=0 has 1s under BC = 00 and 01. Row A=1 has 1s under 00, 01 and 11.',
            'The four cells under BC = 00 and 01 (both rows) form one group where only B stays: it is 0. That term is B\'.',
            'The last 1, ABC = 111, pairs with 101 above it: A and C stay 1. So AC. Add the two terms.',
          ],
          solution: "The 1s at 000, 001, 100 and 101 form a group of four where B is always 0: the term B'. The 1 at 111 pairs with 101 (both A=1, C=1): the term AC. So F = B' + AC.",
          after: "Two small terms. Where the table had five rows of 1s, the circuit needs one inverter, one AND and one OR.",
        },
      },
      {
        explain: {
          ask: 'In your own words: why does circling a group of 1s on a Karnaugh map make some variables disappear from the term?',
          look: ['change', 'neighbors', 'both', 'drop'],
          model: 'Cells next to each other differ in exactly one input. If a group holds both values of an input and the output is 1 either way, that input does not matter, so it drops out of the term. Only the inputs that stay the same remain.',
        },
      },
      { pause: PAUSE },
      { say: 'Simplify, then build. The next lesson stacks these gates into blocks that add numbers and choose between them.' },
    ],
    recap: [
      "The laws of Boolean algebra shrink circuits, for example A + AB = A and A + A'B = A + B.",
      "De Morgan's laws: (AB)' = A' + B' and (A + B)' = A'B'. They swap AND and OR.",
      'A truth table becomes a sum of products: one AND term for each row that outputs 1.',
      'On a K-map, circle rectangles of 1s sized 1, 2, 4 or 8. Inputs that change inside a group drop out.',
    ],
    words: [
      { term: 'Boolean algebra', means: 'the algebra of 0 and 1, with AND, OR and NOT' },
      { term: 'sum of products', means: 'an expression that is several AND terms joined by OR' },
      { term: "De Morgan's laws", means: "(AB)' = A' + B' and (A + B)' = A'B'" },
      { term: 'Karnaugh map', means: 'a truth table folded into a grid so that neighbors differ by one input; it makes simplifying visual' },
      { term: "don't care", means: 'an input combination that never happens, so its output may be chosen freely' },
      { term: 'universal gate', means: 'a gate, like NAND, from which every other gate can be built' },
    ],
    homework: {
      deed: 'Design a three-input vote circuit on paper, and simplify it',
      how: "Pick a real rule with three yes/no inputs, like 'the porch light turns on if it is dark and someone is home, or if the switch is on.' Write its truth table, write the sum of products, draw its K-map and circle the groups. Then check your simplified expression against every row of the table.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cpe201-3',
    title: 'Building Blocks: Adders, Multiplexers and Decoders',
    minutes: 14,
    goals: [
      'Build a full adder and chain it into a ripple-carry adder',
      'Explain how two\'s complement lets one adder subtract',
      'Describe what a multiplexer and a decoder do',
    ],
    steps: [
      {
        say: 'Gates are letters. Today we make words. Three blocks show up in every processor ever built, and you can build all of them from what you already know.',
        board: {
          title: 'CPE 201 · Lesson 3: Building blocks',
          lines: [
            'Adders: arithmetic made of gates',
            "Two's complement: negative numbers",
            'Multiplexer: a switch controlled by a number',
            'Decoder: a number turned into one lit wire',
          ],
        },
      },
      { say: 'All of these are combinational circuits: the output depends only on the inputs right now. There is no memory. Memory is lesson 4.' },
      {
        say: 'Add two single bits and you get a sum bit and a carry bit. That circuit is the half adder. Remember: the sum is XOR and the carry is AND.',
        board: {
          title: 'Half adder and full adder',
          lines: [
            'Half adder: Sum = A ⊕ B       Carry = A · B',
            'Full adder adds a carry in too: A + B + Cin',
            'Sum = A ⊕ B ⊕ Cin',
            'Cout = AB + Cin(A ⊕ B)',
            'Check: 1+1+1 = 11, so Sum 1, Cout 1',
          ],
        },
      },
      { say: 'A half adder only suits the lowest column. Every other column also gets a carry from the column on its right, so it needs three inputs: a full adder.' },
      {
        check: {
          ask: 'A full adder gets A = 1, B = 0 and Cin = 1. What do its Sum and Cout output?',
          replies: ['Sum 1, Cout 1', 'Sum 0, Cout 1', 'Sum 1, Cout 0', 'Sum 0, Cout 0'],
          right: 1,
          why: 'It adds three bits: 1 + 0 + 1 = 2, which is binary 10. The low digit is the Sum, 0, and the high digit is the carry, 1.',
        },
      },
      {
        say: 'Line up full adders, one per bit, and send each carry out into the next carry in. That is a ripple-carry adder. Here it adds 5 and 3.',
        board: {
          title: '4-bit ripple-carry: 0101 + 0011',
          lines: [
            'bit 0:  1 + 1       → sum 0, carry 1',
            'bit 1:  0 + 1 + 1   → sum 0, carry 1',
            'bit 2:  1 + 0 + 1   → sum 0, carry 1',
            'bit 3:  0 + 0 + 1   → sum 1, carry 0',
            'Result 1000 = 8, and 5 + 3 = 8',
          ],
        },
      },
      { say: 'The weakness is in the name. Each carry ripples through every stage, so a 64-bit chain is slow. Fast adders use carry-lookahead: all carries at once.' },
      { say: 'Carry-lookahead adds extra gates that work out all the carries at the same time. It is a trade you will see all term: more gates for more speed.' },
      {
        say: "Negative numbers use two's complement. To negate, flip every bit, then add 1. In four bits: 3 is 0011, flipped is 1100, plus 1 is 1101, which is −3.",
        board: {
          title: "Two's complement, 4 bits",
          lines: [
            'Leftmost bit is the sign: 1 means negative',
            '0111 = +7 (the largest) · 1000 = −8 (the smallest)',
            'Negate: flip all bits, add 1',
            '3 = 0011 → 1100 + 1 = 1101 = −3',
            'Subtract by adding: A − B = A + (B flipped) + 1',
          ],
        },
      },
      { say: 'The beauty of it: one adder serves unsigned and signed numbers alike. To subtract, flip B and set the first carry in to 1. No subtractor needed.' },
      {
        say: 'Second block: the multiplexer, or mux. It is a switch controlled by a number. A select input chooses which data input reaches the output.',
        board: {
          title: 'Multiplexer (mux)',
          lines: [
            "2-to-1:  Y = S'·A + S·B",
            'S = 0 sends A through · S = 1 sends B through',
            '4-to-1 needs 2 select wires; 8-to-1 needs 3',
            '2ⁿ data inputs need n select wires',
            'A processor uses muxes to choose where a value comes from',
          ],
        },
      },
      {
        say: 'Third block: the decoder. It turns an n-bit number into 2ⁿ wires and lights exactly one of them. Memory chips use one to pick which row to read.',
        board: {
          title: '2-to-4 decoder',
          lines: [
            "Y0 = A'B'     Y1 = A'B",
            "Y2 = AB'      Y3 = AB",
            'Input AB = 10 lights only Y2',
            'Each output is one product term of the inputs',
            'Decoder + OR gate = any truth table',
          ],
        },
      },
      {
        check: {
          ask: 'A 3-to-8 decoder gets the input 101. Which output wire goes high?',
          replies: ['Y3', 'Y4', 'Y5', 'Y6'],
          right: 2,
          why: 'Binary 101 is 5, and output Yk lights when the input equals k. Y5 goes high and the other seven stay low.',
        },
      },
      {
        lab: {
          title: 'The four-bit adder on the bench',
          at: 1,
          intro: 'Back to the logic bench. Dalia wired four full adders in a row: eight switches in, four sum lamps and a carry lamp out.',
          steps: [
            {
              do: 'Set A = 0101 and B = 0011',
              see: 'The sum lamps show 1000, and the carry-out lamp is dark. Dalia slows the demo down so you can watch the carry lamps light bit by bit, right to left.',
            },
            {
              do: 'Set A = 1111 and B = 0001',
              ask: 'What do the lamps show?',
              replies: ['Sum 0000 with carry-out lit', 'Sum 1111 with carry-out dark', 'Sum 0010 with carry-out dark'],
              right: 0,
              why: '15 + 1 = 16, which needs five bits. The four sum bits wrap to 0000 and the carry-out lamp shows the lost fifth bit.',
            },
            {
              do: 'Set A = 0111 and B = 0001',
              see: 'The sum lamps show 1000 and carry-out is dark. As unsigned that is 8, correct. But the left lamp is the sign bit now, and 1000 is −8 in two’s complement.',
            },
            {
              do: 'Decide what it means',
              ask: 'Read as signed numbers, 7 + 1 gave 1000. What happened?',
              replies: ['Overflow: 8 does not fit in signed four bits', 'The adder is broken', 'The answer −8 is correct'],
              right: 0,
              why: 'Four signed bits hold −8 to 7. Two positives gave a negative, the sign of overflow. The adder did its job; the number just does not fit.',
            },
          ],
          record: 'In your own words: how can the same lamps mean 8 and also −8?',
          after: 'The wires never know what the pattern means. The meaning is something the designer decides, and the program keeps track.',
        },
      },
      {
        code: {
          title: 'A full adder, then four of them',
          kind: 'js',
          prompt: 'Write `fullAdder(a, b, cin)`: it takes three bits (0 or 1) and returns `{ sum, cout }`. Use `^` for XOR, `&` for AND and `|` for OR.\n\nThen finish `add4(x, y)`. It takes two arrays of four bits, lowest bit first, and chains four full adders. It returns `{ bits, cout }`.',
          starter: `function fullAdder(a, b, cin) {
  // sum  = a XOR b XOR cin
  // cout = (a AND b) OR (cin AND (a XOR b))
}

function add4(x, y) {
  const bits = [];
  let carry = 0;
  for (let i = 0; i < 4; i++) {
    // add x[i], y[i] and the carry; save the sum bit; keep the carry
  }
  return { bits, cout: carry };
}

console.log(fullAdder(1, 1, 1));`,
          tests: [
            { name: '1 + 1 + 1 is sum 1, carry 1', run: 'fullAdder(1, 1, 1)', expect: { sum: 1, cout: 1 } },
            { name: '1 + 0 + 1 is sum 0, carry 1', run: 'fullAdder(1, 0, 1)', expect: { sum: 0, cout: 1 } },
            { name: '0 + 1 + 0 is sum 1, carry 0', run: 'fullAdder(0, 1, 0)', expect: { sum: 1, cout: 0 } },
            { name: '0 + 0 + 0 is sum 0, carry 0', run: 'fullAdder(0, 0, 0)', expect: { sum: 0, cout: 0 } },
            { name: '5 + 3 = 8', run: 'add4([1, 0, 1, 0], [1, 1, 0, 0])', expect: { bits: [0, 0, 0, 1], cout: 0 } },
            { name: '15 + 1 wraps with a carry out', run: 'add4([1, 1, 1, 1], [1, 0, 0, 0])', expect: { bits: [0, 0, 0, 0], cout: 1 } },
          ],
          hints: [
            'In fullAdder: `const t = a ^ b;` then sum is `t ^ cin` and cout is `(a & b) | (cin & t)`.',
            'In the loop, call `const r = fullAdder(x[i], y[i], carry);`',
            'Then `bits.push(r.sum);` and `carry = r.cout;`',
          ],
          solution: `function fullAdder(a, b, cin) {
  const t = a ^ b;
  return { sum: t ^ cin, cout: (a & b) | (cin & t) };
}

function add4(x, y) {
  const bits = [];
  let carry = 0;
  for (let i = 0; i < 4; i++) {
    const r = fullAdder(x[i], y[i], carry);
    bits.push(r.sum);
    carry = r.cout;
  }
  return { bits, cout: carry };
}`,
          after: 'That loop is the ripple carry, in code. The hardware does the same thing, only with real wires.',
        },
      },
      {
        note: {
          prompt: 'Sketch a 4-bit adder as four boxes with the carries between them. Add 0110 + 0111 through it, stage by stage.',
          example: 'bit 0: 0+1 = 1 c0. bit 1: 1+1 = 0 c1. bit 2: 1+1+1 = 1 c1. bit 3: 0+0+1 = 1. Result 1101 = 13 unsigned, but −3 signed: overflow.',
        },
      },
      { pause: PAUSE },
      { say: 'Adders, muxes and decoders. Put the three together with a little memory and you are close to a processor. Memory is next.' },
    ],
    recap: [
      'A full adder takes A, B and a carry in: Sum = A ⊕ B ⊕ Cin. Chained, full adders make a ripple-carry adder.',
      "Two's complement negates by flipping bits and adding 1, so one adder both adds and subtracts.",
      'A mux with n select wires chooses one of 2ⁿ inputs. A decoder lights one of 2ⁿ outputs.',
      'The same bit pattern can mean 8 or −8. If a result does not fit the bits, it overflows.',
    ],
    words: [
      { term: 'half adder', means: 'adds two bits: Sum = A XOR B, Carry = A AND B' },
      { term: 'full adder', means: 'adds two bits and a carry in, giving a sum bit and a carry out' },
      { term: 'ripple-carry adder', means: 'full adders in a row, each carry out feeding the next carry in' },
      { term: "two's complement", means: 'the way computers store negative numbers: flip every bit and add 1' },
      { term: 'overflow', means: 'a result too large for the number of bits available' },
      { term: 'multiplexer', means: 'a circuit that passes one of several inputs to its output, chosen by select wires' },
      { term: 'decoder', means: 'a circuit that turns an n-bit number into one high wire out of 2ⁿ' },
    ],
    homework: {
      deed: 'Play Nandgame until you have built an adder',
      how: 'Open the free browser game Nandgame. Play its early levels, which have you build NOT, AND, OR and XOR from NAND gates, and keep going until you reach the half adder and full adder. Take a screenshot of your finished adder and write two sentences on how it matches today’s board.',
      link: 'https://nandgame.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cpe201-4',
    title: 'Memory: Flip-Flops, Counters and State Machines',
    minutes: 14,
    goals: [
      'Explain how a latch and a flip-flop store one bit',
      'Show how flip-flops chain into a counter',
      'Describe a state machine and how many flip-flops it needs',
    ],
    steps: [
      {
        say: "Everything you've built so far forgets. Change the inputs and the outputs change. Today we give circuits a memory, and with it, a sense of time.",
        board: {
          title: 'CPE 201 · Lesson 4: Memory',
          lines: [
            'Latch: two gates that remember one bit',
            'Flip-flop: remembers on the beat of a clock',
            'Counter: flip-flops that count the beats',
            'State machine: a circuit that follows a plan',
          ],
        },
      },
      { say: 'The trick to memory is feedback: wire an output back around to an input. Then the circuit can hold its own state.' },
      {
        say: 'Cross two NOR gates so each one’s output feeds the other. That is an SR latch. The S input sets it to 1 and R resets it to 0.',
        board: {
          title: 'SR latch (two NOR gates)',
          lines: [
            'S = 1, R = 0  →  Q = 1   (set)',
            'S = 0, R = 1  →  Q = 0   (reset)',
            'S = 0, R = 0  →  Q keeps its old value: memory',
            'S = 1, R = 1  →  not allowed',
          ],
        },
      },
      { say: 'Two gates, one stored bit. Its flaw: it reacts the instant an input moves. In a big circuit signals arrive at different moments, and chaos follows.' },
      { say: 'The cure is a clock: one wire that goes low, high, low, high, steadily. A flip-flop looks at its input at one instant only: the clock’s rising edge.' },
      {
        say: 'A D flip-flop copies its D input to its output Q at each rising edge. Between edges, Q does not move, however much D wiggles.',
        board: {
          title: 'D flip-flop',
          lines: [
            'On the rising clock edge: Q takes the value of D',
            'Between edges: Q holds, and D is ignored',
            'A D latch is different: it follows D while clock = 1',
            'One flip-flop stores one bit',
            'Eight flip-flops on one clock make an 8-bit register',
          ],
        },
      },
      {
        check: {
          ask: 'D is 1 until it falls to 0 at t = 12 ns. Rising clock edges come at t = 5, 15 and 25 ns. What is Q at t = 14 ns?',
          replies: ['1, still holding what it caught at 5 ns', '0, because D has fallen', 'It is unknown until 15 ns'],
          right: 0,
          why: 'At the 5 ns edge D was 1, so Q became 1. D falls at 12 ns, but the flip-flop is not looking. Q follows only at the 15 ns edge.',
        },
      },
      { say: 'A 3 GHz processor’s clock ticks three billion times a second, a third of a nanosecond apart. All logic between flip-flops must settle by then.' },
      {
        say: 'Wire a flip-flop’s D to its own inverted output and it flips every tick: it halves the clock. Chain three, each clocked by the last, and you count.',
        board: {
          title: 'A 3-bit counter',
          lines: [
            'Each flip-flop toggles half as often as the one before',
            'Q2 Q1 Q0:  000 001 010 011 100 101 110 111, then 000',
            'n flip-flops count through 2ⁿ states',
            'Frequency of the top bit = clock frequency ÷ 2ⁿ',
          ],
        },
      },
      { say: 'This is a ripple counter: the change passes down the line one flip-flop at a time, like a ripple-carry adder. A synchronous counter shares one clock.' },
      {
        say: 'Now the big idea. A state machine keeps its state in flip-flops. At each tick, gates work out the next state from the current state and the inputs.',
        board: {
          title: 'State machines',
          lines: [
            'State register: flip-flops that hold the state',
            'Next-state logic: gates that pick the next state',
            'Output logic: gates that drive the outputs',
            '2-bit counter: D1 = Q1 ⊕ Q0     D0 = Q0\'',
            '00 → 01 → 10 → 11 → 00',
          ],
        },
      },
      { say: 'A traffic light is a state machine: green, yellow, red, and each tick moves on. Two flip-flops can name four states, so three fit, with one unused.' },
      {
        check: {
          ask: 'A state machine has 40 different states. What is the smallest number of flip-flops that can hold its state?',
          replies: ['4', '5', '6', '40'],
          right: 2,
          why: 'n flip-flops give 2ⁿ patterns. Five give 32, which is too few for 40. Six give 64, enough. Hardware does not need a flip-flop per state.',
        },
      },
      {
        lab: {
          title: 'The glass processor counts',
          at: 2,
          intro: 'Come to the glass processor. Henryk has his hand on the lever. The row of lamps is the program counter: a register of flip-flops.',
          steps: [
            {
              do: 'Pull the lever once',
              see: 'Click. The program counter changes from 0000 to 0001. One tick of the clock, and every flip-flop in the register caught its next value at the same instant.',
            },
            {
              do: 'Pull it three more times',
              ask: 'Four pulls in all. What do the lamps show now?',
              replies: ['0100', '0011', '1000'],
              right: 0,
              why: 'Each pull adds one: this small machine numbers its instructions 0, 1, 2. Four is 0100 in binary. A real RISC-V adds 4 each time, as CPE 301 shows.',
            },
            {
              do: 'Change the switches without pulling',
              see: 'You flip a switch at the register’s input. Nothing happens. The lamps hold steady until the next pull, because the flip-flops only look at the clock’s edge.',
            },
            {
              do: 'Load a jump to instruction 2, then pull',
              ask: 'The counter shows 0111. A jump to 0010 is loaded. What do the lamps show after the next pull?',
              replies: ['0010', '1000', '0111'],
              right: 0,
              why: 'Henryk flips a mux, the block from last lesson, so the register’s input is the jump target instead of the old value plus one. The next edge catches 0010.',
            },
          ],
          record: 'In your own words: what makes a flip-flop different from a gate?',
          after: 'A counter, a mux and a clock. Running a program is only that: count, choose, count again.',
        },
      },
      {
        solve: {
          title: 'Dividing a clock',
          prompt: 'A 3-bit counter is clocked at 8 MHz. How fast, in MHz, does its top bit Q2 switch from low to high? That is, what is the frequency of Q2?',
          answer: 1,
          unit: 'MHz',
          hints: [
            'Each flip-flop in the chain halves the frequency of the one before.',
            'Three flip-flops divide by 2 × 2 × 2 = 8. So 8 MHz ÷ 8 = ?',
          ],
          solution: 'The clock is 8 MHz. Q0 runs at 4 MHz, Q1 at 2 MHz and Q2 at 1 MHz. In general the top bit of an n-bit counter runs at the clock frequency ÷ 2ⁿ: 8 ÷ 2³ = 1 MHz.',
          after: 'A quartz watch does exactly this: a crystal at 32,768 Hz halved fifteen times gives one tick a second.',
        },
      },
      {
        note: {
          prompt: 'Draw the traffic-light state machine: three states, the arrows between them, and the output in each.',
          example: 'GREEN → YELLOW → RED → GREEN on each tick. Outputs: GREEN lights the green lamp, YELLOW the yellow lamp, RED the red one. Codes: 00, 01, 10.',
        },
      },
      { pause: PAUSE },
      { say: 'That is digital logic: gates, blocks, memory, a clock. In the next class you will write all of this as code, and let a chip build it for you.' },
    ],
    recap: [
      'Feedback gives memory. An SR latch is two cross-coupled NOR gates holding one bit.',
      'A D flip-flop copies D to Q only on the clock’s rising edge, and holds between edges.',
      'An n-bit counter steps through 2ⁿ states, and its top bit runs at the clock frequency ÷ 2ⁿ.',
      'A state machine is a register of flip-flops plus next-state logic. n flip-flops hold up to 2ⁿ states.',
    ],
    words: [
      { term: 'latch', means: 'a circuit made of crossed gates that stores one bit' },
      { term: 'flip-flop', means: 'a one-bit memory that copies its input only at a clock edge' },
      { term: 'clock', means: 'a steady square wave that tells all the flip-flops when to act' },
      { term: 'register', means: 'a group of flip-flops sharing a clock, holding a multi-bit value' },
      { term: 'counter', means: 'a register that steps through a sequence of numbers on each tick' },
      { term: 'state machine', means: 'a circuit whose flip-flops hold a state, with logic that picks the next state each tick' },
    ],
    homework: {
      deed: 'Design a two-bit counter state table and check it',
      how: 'On paper, write the state table of a 2-bit counter: current Q1 Q0 and next Q1 Q0 for all four rows. Then check that D1 = Q1 XOR Q0 and D0 = NOT Q0 give the right next state in each row. Optional: build it in the free simulator Logisim Evolution (a download), or in CircuitVerse (it runs in your browser), and watch it count.',
      link: 'https://circuitverse.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cpe201-5',
    title: 'Number Systems Under Pressure',
    minutes: 13,
    goals: [
      'Convert between decimal, binary and hex quickly and check the result',
      'Read the same byte as unsigned or as two’s complement',
      'Spot overflow in signed and unsigned addition',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Unit two is practice, because speed and accuracy only come from doing. We start where many bugs start: number formats.',
        board: {
          title: 'CPE 201 · Lesson 5: Numbers under pressure',
          lines: [
            'Convert fast, and always check the round trip',
            'Unsigned or signed: the bits do not say',
            'Overflow: when the answer does not fit',
          ],
        },
      },
      { say: 'Hex to decimal: multiply each digit by its place, 16 on the left and 1 on the right. So 0xA7 is 10 × 16 + 7 = 167.' },
      {
        say: 'Decimal to binary: subtract the biggest place that fits, again and again. Take 200. A 128 fits, leaving 72. A 64 fits, leaving 8. Then 8.',
        board: {
          title: '200 to binary, then to hex',
          lines: [
            'places: 128 64 32 16  8  4  2  1',
            '200 − 128 = 72 · 72 − 64 = 8 · 8 − 8 = 0',
            'bits:     1   1  0  0  1  0  0  0',
            '1100 1000  →  C 8  →  0xC8',
            'Check back: 12 × 16 + 8 = 200 ✓',
          ],
        },
      },
      { say: 'Habit number one: convert back to check. A wrong conversion almost never survives the round trip, and it takes ten seconds.' },
      { say: 'Now negative numbers. Two’s complement lets a byte hold −128 to 127. The leftmost bit is the sign: 1 means negative.' },
      {
        say: 'To negate a number, flip every bit and add 1. Here is −5 in eight bits.',
        board: {
          title: 'Negating: flip, then add 1',
          lines: [
            '+5 = 0000 0101',
            'flip all bits: 1111 1010',
            'add 1:         1111 1011  = 0xFB  = −5',
            'Check: 0000 0101 + 1111 1011 = 1 0000 0000',
            'The ninth bit is dropped, so 5 + (−5) = 0 ✓',
          ],
        },
      },
      {
        check: {
          ask: 'What is the 8-bit two’s complement pattern for −1?',
          replies: ['1000 0001', '1111 1110', '1111 1111', '0000 0001'],
          right: 2,
          why: 'Flip 0000 0001 to get 1111 1110, then add 1: 1111 1111. Writing the sign bit in front of the plain number, 1000 0001, is not how two’s complement works.',
        },
      },
      { say: 'Here is the catch. A byte does not know whether it is signed. 1111 1011 is 251 if the program says unsigned, and −5 if it says signed.' },
      { say: 'So the first question about any pile of bits is: how many bits, and signed or unsigned? Hardware never tells you. The design does.' },
      {
        say: 'Adders do not know either. They just add. Watch what happens when the true answer does not fit in the bits you have.',
        board: {
          title: 'Signed overflow, 8 bits',
          lines: [
            '  0110 0100   (+100)',
            '+ 0011 0010   (+50)',
            '= 1001 0110   (reads as −106)',
            'True answer +150 is above the limit of +127',
            'The adder reports nothing: it wraps around',
          ],
        },
      },
      { say: 'Two positives gave a negative. The result wrapped like a car’s odometer. A sensor value jumping from 127 to −128 is a classic sign of this.' },
      {
        say: 'Here is the rule for signed overflow. It only happens when you add two numbers of the same sign and the result has the other sign.',
        board: {
          title: 'Spotting overflow',
          lines: [
            'Signed: same-sign inputs, opposite-sign result → overflow',
            'Opposite-sign inputs can never overflow',
            'Unsigned: carry out of the top bit = overflow',
            '0xFF + 0x01 = 0x00 with carry-out 1',
          ],
        },
      },
      {
        check: {
          ask: 'Signed 8-bit: you add 0x7F (+127) and 0x01. What do the sum bits read?',
          replies: ['0x80, which is −128: overflow', '0x80, which is +128: correct', '0x00 with a carry out', '0x7F, nothing changes'],
          right: 0,
          why: '127 + 1 does not fit in signed eight bits. The bits become 1000 0000, and as two’s complement that is −128. Two positives gave a negative, so it overflowed.',
        },
      },
      { say: 'Now you do some. First a lab at the logic bench, where the four-bit adder shows the same bits read two ways.' },
      {
        lab: {
          title: 'One adder, two readings',
          at: 1,
          intro: 'Come over to the logic bench. Dalia has the four-bit adder wired to switches, with lamps on the sum and the carry-out.',
          steps: [
            {
              do: 'Set A = 0111 and B = 0001, then read the lamps',
              see: 'The sum lamps show 1000. The carry-out lamp stays dark.',
            },
            {
              do: 'Read 1000 as an unsigned number',
              ask: 'Unsigned, what number do the sum lamps show?',
              replies: ['8', '−8', '0'],
              right: 0,
              why: 'Unsigned, only the 8 place is on, so the value is 8. And 7 + 1 = 8, so as an unsigned sum it is exactly right.',
            },
            {
              do: 'Read the same lamps as four-bit two’s complement',
              ask: 'Signed, what does 1000 mean?',
              replies: ['+8', '−8', '−1'],
              right: 1,
              why: 'The leftmost bit is the sign, and 1000 is the most negative four-bit value, −8. The range is −8 to +7, so +8 cannot exist here.',
            },
            {
              do: 'Compare with the expected signed answer',
              see: 'You asked for +7 + 1 and got −8. Two positive inputs gave a negative result. That is signed overflow, and nothing on the bench warned you.',
            },
            {
              do: 'Now add 1111 and 0001',
              see: 'The sum lamps show 0000 and the carry-out lamp lights. Unsigned, 15 + 1 = 16 needs a fifth bit, so carry-out flags overflow. Signed, −1 + 1 = 0 is correct.',
            },
          ],
          record: 'In your own words: why can the same four lamps be right and wrong at once?',
          after: 'Same lamps, two readings. Designers write down which one they mean, and they do it first.',
        },
      },
      {
        solve: {
          title: 'How many bits?',
          prompt: 'A counter must count the visitors to a park, up to 1000 a day, starting from 0. What is the smallest number of bits that can hold values 0 to 1000?',
          answer: 10,
          unit: 'bits',
          hints: [
            'n bits hold 2ⁿ values, from 0 to 2ⁿ − 1.',
            '2⁹ = 512 is too small. Try 2¹⁰.',
          ],
          solution: '2⁹ = 512 values would stop at 511. 2¹⁰ = 1024 values reach 1023, which covers 1000. So 10 bits. Always check that the biggest value fits, not just the count of values.',
          after: 'Ten bits. A byte would have wrapped at 255, a classic bug.',
        },
      },
      {
        solve: {
          title: 'Signed byte',
          prompt: 'A signed 8-bit sensor sends the byte 0x9C. What decimal number is that? (The answer is negative.)',
          answer: -100,
          unit: 'decimal',
          hints: [
            'The leftmost bit of 0x9C = 1001 1100 is 1, so it is negative. Find its unsigned value first.',
            'Unsigned 0x9C = 9 × 16 + 12 = 156. Signed = 156 − 256.',
          ],
          solution: '0x9C = 1001 1100. Unsigned it is 156. The sign bit is on, so subtract 256: 156 − 256 = −100. Check by negating: flip 1001 1100 to 0110 0011, add 1 to get 0110 0100 = 100 ✓.',
          after: 'Two methods, one answer. The same bits, read unsigned, would have been 156.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask of any binary number before you trust it, in your own words.',
          example: 'How many bits? Signed or unsigned? Could my biggest result fit, or could it wrap?',
        },
      },
      { pause: PAUSE },
      { say: 'Those three questions will save you more hours than any trick. Next, we simplify logic on bigger maps.' },
    ],
    recap: [
      'Convert back to check any conversion. A wrong answer rarely survives the round trip.',
      'Two’s complement negates by flipping every bit and adding 1. An 8-bit byte holds −128 to 127.',
      'Signed overflow is two same-sign inputs giving the other sign. Unsigned overflow is a carry out of the top bit.',
      'Always ask first: how many bits, and signed or unsigned?',
    ],
    words: [
      { term: 'two’s complement', means: 'the standard way to store negative whole numbers: flip the bits and add 1' },
      { term: 'sign bit', means: 'the leftmost bit of a signed number; 1 means negative' },
      { term: 'overflow', means: 'a result too big for the bits it must fit in' },
      { term: 'carry-out', means: 'the extra bit that leaves the top column of an adder' },
      { term: 'wrap around', means: 'when a value passes its limit and starts again at the other end' },
    ],
    homework: {
      deed: 'Convert five signed bytes by hand, then check them in a calculator',
      how: '1. Pick five numbers between −128 and 127, including −1, −100 and 127. 2. Write each as an 8-bit two’s complement byte and a hex pair on paper. 3. Open the Programmer mode of your computer’s calculator and check each one. 4. For each, also write what the same byte means unsigned. 5. Add 100 + 50 as signed bytes by hand and note the wrap. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cpe201-6',
    title: 'Four-Variable K-Maps and Don’t-Cares',
    minutes: 13,
    goals: [
      'Fill in and group a four-variable K-map',
      'Use wrap-around groups and don’t-care cells',
      'Check a simplified expression against its original',
    ],
    steps: [
      {
        say: 'In lesson 2 you simplified with three variables. Real circuits have more inputs, so today we practice on a four-variable map.',
        board: {
          title: 'CPE 201 · Lesson 6: Bigger K-maps',
          lines: [
            'Four variables: sixteen cells',
            'Groups wrap around the edges',
            'Don’t-cares: free cells, used if they help',
            'Always check the answer against the table',
          ],
        },
      },
      { say: 'A four-variable map is a four-by-four grid. Rows are A and B, columns are C and D. Each cell is one row of the truth table.' },
      {
        say: 'The label order matters: 00, 01, 11, 10, not counting order. Neighbors must differ by exactly one bit. Here is F with minterms 0, 1, 2, 8, 9 and 10.',
        board: {
          title: 'F = Σm(0, 1, 2, 8, 9, 10)',
          lines: [
            'AB\\CD  00  01  11  10',
            '00      1   1   0   1',
            '01      0   0   0   0',
            '11      0   0   0   0',
            '10      1   1   0   1',
          ],
        },
      },
      { say: 'Groups must be rectangles of 1, 2, 4, 8 or 16 cells, all ones. Bigger is better, because a bigger group drops more variables.' },
      { say: 'The map wraps. The top row and bottom row are neighbors, and so are the left and right columns. That is why we number the edges in Gray order.' },
      {
        say: 'Here are the groups for F. Cells 0, 1, 8 and 9 make one group of four. The four wrapped corners, 0, 2, 8 and 10, make another.',
        board: {
          title: 'Reading the groups',
          lines: [
            'Group 1: cells 0, 1, 8, 9 → B = 0, C = 0 → B′C′',
            'Group 2: cells 0, 2, 8, 10 → B = 0, D = 0 → B′D′',
            'F = B′C′ + B′D′',
            'Variables that change inside a group drop out',
          ],
        },
      },
      {
        check: {
          ask: 'A four-variable K-map has a group of four cells. How many variables stay in its product term?',
          replies: ['Four', 'Three', 'Two', 'One'],
          right: 2,
          why: 'Each doubling of a group removes one variable. A group of 1 keeps four, a group of 2 keeps three, and a group of 4 keeps two.',
        },
      },
      { say: 'The mistakes people make are always the same. They group zeros, they make a group of three, they miss the wrap-around, or they stop at small groups.' },
      { say: 'Check yourself with two cells. A group must be all ones, and its size must be a power of two. If you can say both, the group is legal.' },
      {
        say: 'Now don’t-cares. Sometimes an input never happens, so the output there does not matter. Mark it X and use it only if it makes a group bigger.',
        board: {
          title: 'Digit ≥ 5? (inputs are decimal digits 0–9)',
          lines: [
            'Codes 10–15 never occur: all X',
            'Ones: cells 5, 6, 7, 8, 9',
            'Group {8–15} → A',
            'Group {5, 7, 13, 15} → B·D · Group {6, 7, 14, 15} → B·C',
            'F = A + BD + BC',
          ],
        },
      },
      { say: 'Without the X cells, 8 and 9 would only give A·B′·C′, and the whole answer would be bigger. Free cells shrink the circuit, so treat them as wildcards.' },
      { say: 'A don’t-care is a promise. If that input does happen, the circuit answers whatever the grouping chose. Use it only if the input truly cannot occur.' },
      {
        check: {
          ask: 'Why is it safe to treat cells 10–15 as X in a decimal-digit decoder?',
          replies: ['They are always zero', 'A digit code never reaches those values', 'They match the cells next to them', 'The gates ignore them'],
          right: 1,
          why: 'A decimal digit only ever uses codes 0–9. Those inputs never occur, so any output there is harmless. If they could occur, X would be a bug.',
        },
      },
      {
        solve: {
          title: 'One group',
          prompt: 'F is 1 for minterms 4, 5, 6 and 7 of a four-variable map (A is the top variable) and 0 elsewhere. How many literals are in the simplest expression?',
          answer: 2,
          unit: 'literals',
          hints: [
            'Minterms 4–7 are 0100, 0101, 0110 and 0111 in ABCD. Which bits never change?',
            'A is always 0 and B is always 1. The term is A′B.',
          ],
          solution: 'Minterms 4–7 form one group of four: A = 0 and B = 1 in all, while C and D vary. F = A′B, which has 2 literals.',
          after: 'One group of four, two variables. That is how a sixteen-row table collapses.',
        },
      },
      {
        solve: {
          title: 'Two groups',
          prompt: 'F is 1 for minterms 0, 2, 8, 10, 5 and 13, and 0 elsewhere. Minimal sum of products: how many literals in total?',
          answer: 5,
          unit: 'literals',
          hints: [
            'Cells 0, 2, 8, 10 are the four corners. They share B = 0 and D = 0.',
            'Cells 5 and 13 (0101, 1101) share B = 1, C = 0, D = 1. Terms: B′D′ and BC′D.',
          ],
          solution: 'The corners 0, 2, 8, 10 give B′D′ (2 literals). Cells 5 and 13 pair up as BC′D (3 literals). F = B′D′ + BC′D, so 2 + 3 = 5.',
          after: 'The wrapped corners are the one everybody misses. You found them.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would check that a simplified expression still matches the original truth table.',
          look: ['every', 'row', 'truth table', 'compare'],
          model: 'Go through every row of the truth table, work out the simplified expression for that row, and compare it with the original output. If all sixteen rows agree, the simplification is right. Any mismatch means a bad group.',
        },
      },
      { pause: PAUSE },
      { say: 'Checking all sixteen rows takes two minutes and catches every slip. Next lesson, we turn written requirements into circuits.' },
    ],
    recap: [
      'K-map edges are in Gray order, 00 01 11 10, and the map wraps top to bottom and left to right.',
      'Groups are all-ones rectangles of 1, 2, 4, 8 or 16 cells. Each doubling drops one variable.',
      'Don’t-care cells may join groups if it helps, but only when that input can never happen.',
      'Check a simplified answer against every row of the original truth table.',
    ],
    words: [
      { term: 'minterm', means: 'one row of a truth table where the output is 1, written as an AND of every variable' },
      { term: 'literal', means: 'a variable or its complement, such as A or A′' },
      { term: 'don’t-care', means: 'an input combination that never occurs, so its output may be 0 or 1' },
      { term: 'Gray order', means: 'a sequence where each step changes only one bit, such as 00 01 11 10' },
      { term: 'sum of products', means: 'an expression of ANDed terms joined by OR' },
    ],
    homework: {
      deed: 'Simplify two four-variable functions on paper and check every row',
      how: '1. Draw two blank 4×4 K-maps with the labels 00 01 11 10 on each side. 2. Fill the first with ones at minterms 1, 3, 5, 7, 9, 11, 13, 15, then group them. 3. Fill the second with ones at 0, 2, 5, 7, 8, 10, 13, 15. 4. Write each simplified expression. 5. Build a 16-row table for each and check every row. Save your page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cpe201-7',
    title: 'From Requirements to a Circuit',
    minutes: 13,
    goals: [
      'Turn a written requirement into a truth table',
      'Derive gate equations from the table',
      'Test a design on every input row',
    ],
    steps: [
      {
        say: 'On a job nobody hands you a truth table. They hand you a sentence. Your first skill is turning that sentence into a circuit that is provably right.',
        board: {
          title: 'CPE 201 · Lesson 7: Requirement to circuit',
          lines: [
            '1. Name the inputs and outputs',
            '2. Write the truth table',
            '3. Simplify to equations',
            '4. Draw the gates, then test every row',
          ],
        },
      },
      {
        say: 'A real-style requirement: a car’s warning light comes on if the ignition is on and the driver is unbelted, or a passenger is seated and unbelted.',
        board: {
          title: 'Step 1: name everything',
          lines: [
            'Inputs (1 = true): I ignition on, D driver belted,',
            'P passenger seated, B passenger belted',
            'Output: W warning light on',
            'Four inputs → 16 rows',
          ],
        },
      },
      { say: 'Write the sentence as logic. The ignition must be on, AND either the driver is NOT belted, OR the passenger is seated and NOT belted.' },
      {
        say: 'That is a direct translation. Words like AND, OR and NOT in the sentence become the gates. Always translate before you simplify.',
        board: {
          title: 'Steps 2–3: the equation',
          lines: [
            'W = I · ( D′ + P · B′ )',
            'Rows with I = 0: W = 0 (eight rows)',
            'I = 1, D = 0: W = 1 (four rows)',
            'I = 1, D = 1, P = 1, B = 0: W = 1 · otherwise 0',
          ],
        },
      },
      { say: 'Count the gates. We need one NOT on D, one NOT on B, one AND for P and B′, one OR, and one AND with I. Five gates for a requirement of two lines.' },
      { say: 'Simplifying can save gates, but only if it keeps every row right. Here the equation is already small, so we draw it as it stands.' },
      {
        check: {
          ask: 'In the warning-light circuit, I = 1, D = 1, P = 1, B = 1. What is W?',
          replies: ['1, because the passenger is seated', '0, because everyone is belted', '1, because the ignition is on', 'It cannot be known'],
          right: 1,
          why: 'D′ is 0 and B′ is 0, so both branches of the OR are 0. With everyone belted the light stays off. The first reply forgets that P·B′ needs the belt off.',
        },
      },
      {
        check: {
          ask: 'A rule says: the heater runs if the door is closed AND the temperature is low. Which equation is that, with C = closed and L = low?',
          replies: ['H = C + L', 'H = C · L′', 'H = C′ · L', 'H = C · L'],
          right: 3,
          why: 'Both conditions must hold, so AND, with each input in its plain form. C + L would run the heater with the door open, and the primed forms flip a condition.',
        },
      },
      { say: 'Now the part people skip: testing. With four inputs, there are only sixteen rows. Test all of them. A circuit that passes sixteen of sixteen is right.' },
      { say: 'With thirty-two inputs you cannot test every row: there are over four billion. Then you test the corners: all zeros, all ones, one bit set.' },
      {
        say: 'Requirements hide traps. What should the light do with the ignition off and a passenger unbelted? The sentence is silent, so ask the person.',
        board: {
          title: 'Questions to ask before you build',
          lines: [
            'What are all the inputs, and their units?',
            'What should happen in unlisted cases?',
            'Which inputs can never happen together?',
            'What is the safe output if something is wrong?',
          ],
        },
      },
      { say: 'Good engineers ask those four questions early. A wrong assumption costs a minute to fix on paper and a week to fix after the board is built.' },
      { say: 'Now let us make the machine do the testing. A short program can run all sixteen rows in a blink. Open the slate.' },
      {
        code: {
          title: 'Brute-force the warning light',
          kind: 'js',
          prompt: 'Write `warn(i, d, p, b)` that returns 1 or 0 for the warning light, with each input 0 or 1: the light is on when `i` is 1 and either `d` is 0, or `p` is 1 and `b` is 0.\n\nUse bitwise operators `&`, `|` and `^ 1` for NOT. The tests run all 16 rows.',
          starter: 'function warn(i, d, p, b) {\n  // return 1 or 0\n  return 0;\n}\n',
          tests: [
            { name: 'Ignition off: always 0', run: 'warn(0, 0, 1, 0)', expect: 0 },
            { name: 'Driver unbelted, ignition on: 1', run: 'warn(1, 0, 0, 0)', expect: 1 },
            { name: 'Driver belted, nobody else: 0', run: 'warn(1, 1, 0, 0)', expect: 0 },
            { name: 'Passenger seated and unbuckled: 1', run: 'warn(1, 1, 1, 0)', expect: 1 },
            { name: 'All sixteen rows are right', run: 'Array.from({ length: 16 }, (_, n) => warn((n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1)).join("")', expect: '0000000011110010' },
          ],
          hints: [
            'NOT of d is `d ^ 1`. Build the two OR branches first: `d ^ 1` and `p & (b ^ 1)`.',
            'Combine them: the OR with `|` in parentheses, then AND with `i`.',
            'return i & ((d ^ 1) | (p & (b ^ 1)));',
          ],
          solution: 'function warn(i, d, p, b) {\n  return i & ((d ^ 1) | (p & (b ^ 1)));\n}\n',
          after: 'All sixteen rows. That loop is what a hardware engineer’s test does too, only with wires.',
        },
      },
      {
        solve: {
          title: 'Comparator rows',
          prompt: 'A 2-bit comparator takes A (two bits) and B (two bits) and outputs 1 when A > B. Of the 16 input combinations, how many give 1?',
          answer: 6,
          unit: 'rows',
          hints: [
            'List A = 0, 1, 2, 3 and count how many B values are smaller each time.',
            'A = 0 beats none, A = 1 beats 1, A = 2 beats 2, A = 3 beats 3.',
          ],
          solution: 'A = 0 beats 0 values of B, A = 1 beats 1, A = 2 beats 2, A = 3 beats 3. Total 0 + 1 + 2 + 3 = 6 of 16. The other 10 rows are A ≤ B.',
          after: 'Six of sixteen. Counting rows first gives you a number to compare your finished truth table to.',
        },
      },
      {
        solve: {
          title: 'Equal rows',
          prompt: 'Same comparator, but now the output is 1 when A equals B. How many of the 16 rows give 1?',
          answer: 4,
          unit: 'rows',
          hints: [
            'For each value of A, how many values of B equal it?',
            'Exactly one B matches each A, and A has four values.',
          ],
          solution: 'Each of the four values of A has exactly one equal B, so there are 4 rows. Notice 6 (greater) + 6 (less) + 4 (equal) = 16, so every row is accounted for.',
          after: 'Greater, less and equal add up to the whole table. Use sums like that to catch mistakes.',
        },
      },
      {
        note: {
          prompt: 'Pick a rule from daily life (a vending machine, a microwave door, an elevator) and write it as inputs, an output and an equation.',
          example: 'Microwave runs only if the door is closed AND the timer is on. Inputs: door-closed C, timer T. Output: run R = C · T.',
        },
      },
      { pause: PAUSE },
      { say: 'Every circuit in a product started as a sentence like that. Next, we put memory in the middle of the loop and practice with counters.' },
    ],
    recap: [
      'Name inputs and outputs, write the truth table, simplify, draw the gates, test every row.',
      'Translate the sentence word by word into AND, OR and NOT before simplifying.',
      'With few inputs, test every row. With many, test corners and edges.',
      'Ask about unlisted cases and the safe output before you build.',
    ],
    words: [
      { term: 'requirement', means: 'a written statement of what a circuit must do' },
      { term: 'comparator', means: 'a circuit that says whether one number is greater than, less than or equal to another' },
      { term: 'exhaustive test', means: 'testing every possible input row' },
      { term: 'corner case', means: 'an input at an extreme or edge, such as all zeros or all ones' },
    ],
    homework: {
      deed: 'Write a rule from your own life as a truth table and test it',
      how: '1. Pick a real rule with three or four yes/no conditions, such as when your alarm should ring or when to take an umbrella. 2. Name the inputs and the output. 3. Write the sentence, then the equation. 4. Build the full truth table (8 or 16 rows). 5. Ask someone else to give you their answer for each row and compare. Fix any mismatch and save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cpe201-8',
    title: 'Designing a Counter, Step by Step',
    minutes: 14,
    goals: [
      'Design a counter that stops at a chosen count',
      'Derive flip-flop input equations from a state table',
      'Check what happens in unused states',
    ],
    steps: [
      {
        say: 'A 3-bit counter wraps after 7. Real jobs ask for odd counts: six lanes, ten digits, sixty seconds. Today you design one that wraps where you choose.',
        board: {
          title: 'CPE 201 · Lesson 8: Designing a counter',
          lines: [
            '1. List the states and the next state of each',
            '2. Write D for every flip-flop as a K-map',
            '3. Simplify, then draw',
            '4. Check the unused states',
          ],
        },
      },
      { say: 'Say we need a mod-6 counter: 0, 1, 2, 3, 4, 5, then back to 0. Six states need three flip-flops, because two only hold four.' },
      {
        say: 'Start with the state table: each current state and the next state we want. With D flip-flops, each D equals its next bit.',
        board: {
          title: 'Mod-6 state table (Q2 Q1 Q0 → D2 D1 D0)',
          lines: [
            '000 → 001    001 → 010    010 → 011',
            '011 → 100    100 → 101    101 → 000',
            '110 and 111 never occur: next state X (don’t-care)',
            'In a D flip-flop, D is simply the next Q',
          ],
        },
      },
      { say: 'Now one K-map per D, using the don’t-cares for 110 and 111. This is exactly lesson 6, with three small maps instead of one big one.' },
      {
        say: 'Doing the three maps gives these results. D0 is easy, because Q0 flips every tick.',
        board: {
          title: 'The three equations',
          lines: [
            'D0 = Q0′',
            'D1 = Q1·Q0′ + Q2′·Q1′·Q0',
            'D2 = Q2·Q0′ + Q1·Q0',
            'Total: 5 product terms, 3 flip-flops',
          ],
        },
      },
      { say: 'Always verify an equation set by trying states by hand, before drawing a single gate. It is faster than debugging wires.' },
      { say: 'Verify one state by hand. From 101: D0 = 0, D1 = 0 (Q2′ is 0 and Q0′ is 0), D2 = 0 (Q0′ is 0 and Q1 is 0). Next is 000. It wraps, as planned.' },
      {
        check: {
          ask: 'From state 011, D0 = Q0′ gives 0. What are D2 and D1 using the equations?',
          replies: ['D2 = 0, D1 = 0', 'D2 = 1, D1 = 0', 'D2 = 1, D1 = 1', 'D2 = 0, D1 = 1'],
          right: 1,
          why: 'D2 = Q2·Q0′ + Q1·Q0 = 0 + 1 = 1. D1 = Q1·Q0′ + Q2′·Q1′·Q0 = 0 + 0 = 0. The next state is 100, which is correct.',
        },
      },
      { say: 'Now the step that separates careful engineers from lucky ones: unused states. The counter never means to reach 110 or 111, unless a glitch does.' },
      {
        say: 'We left those as don’t-cares, so the equations decided for us. Work through them. Where do 110 and 111 go?',
        board: {
          title: 'Where do the unused states go?',
          lines: [
            '110: D2 = 1, D1 = 1, D0 = 1 → 111',
            '111: D2 = 1, D1 = 0, D0 = 0 → 100',
            '100 is in the main loop',
            'So a stray state recovers in at most two ticks',
          ],
        },
      },
      {
        check: {
          ask: 'A design has an unused state that leads only to another unused state, in a loop. What happens if it lands there?',
          replies: ['It recovers by itself', 'It stays stuck until a reset', 'It restarts at the first state', 'The clock stops'],
          right: 1,
          why: 'A loop among unused states has no way back into the main sequence. Only a reset, or a changed don’t-care, gets it out. That is the bug we check for.',
        },
      },
      { say: 'This counter fixes itself. Not every design does. A bad choice can leave the circuit stuck in a loop of unused states forever, with no way out.' },
      { say: 'Power-up noise or a bad clock edge can land flip-flops in a strange state. That is why unused states get checked and a reset line exists.' },
      {
        lab: {
          title: 'Count to five, then break it',
          at: 1,
          intro: 'Come over to the logic bench. Dalia has the mod-6 counter wired with three flip-flops and a lamp on each output.',
          steps: [
            {
              do: 'Pulse the clock six times from reset',
              see: 'The lamps start at 000, then show 001, 010, 011, 100 and 101 on pulses one to five. The sixth pulse brings 000 again. It counts to five and wraps.',
            },
            {
              do: 'Force the lamps to 110 with the presets, then pulse once',
              ask: 'The counter is in the unused state 110. What do the lamps show after one pulse?',
              replies: ['000', '111', '101'],
              right: 1,
              why: 'From 110 the equations give D2 = 1, D1 = 1, D0 = 1, so the next state is 111. We computed that in the table.',
            },
            {
              do: 'Pulse the clock twice more',
              see: '111 goes to 100, and then 101. The counter has rejoined its normal loop without any help.',
            },
          ],
          record: 'In your own words: why do we check the unused states?',
          after: 'The counter recovered because we checked. If it had not, we would have changed a don’t-care to fix it.',
        },
      },
      {
        solve: {
          title: 'Flip-flops needed',
          prompt: 'A counter must count 20 steps in a loop. What is the smallest number of flip-flops that can hold 20 different states?',
          answer: 5,
          unit: 'flip-flops',
          hints: [
            'n flip-flops hold 2ⁿ states.',
            '2⁴ = 16 is too few. Try 2⁵.',
          ],
          solution: '4 flip-flops hold 16 states, which is not enough for 20. 5 hold 32. So 5 flip-flops, and 12 of the 32 states are unused and must be checked.',
          after: 'Five, with twelve unused states to check. More states, more homework.',
        },
      },
      {
        solve: {
          title: 'A slower pulse',
          prompt: 'A mod-10 counter runs from a 1 MHz clock. Its terminal-count output pulses once each time the counter wraps. How fast is that pulse in kHz?',
          answer: 100,
          unit: 'kHz',
          hints: [
            'The output pulses once per full count of 10 clock ticks.',
            '1 MHz = 1000 kHz. Divide by 10.',
          ],
          solution: 'One pulse comes every 10 clock ticks, so the output frequency is the clock divided by 10: 1 MHz ÷ 10 = 100 kHz. Chaining counters divides again, which is how clocks make seconds.',
          after: 'A hundred thousand a second. Chain six of these and one pulse a second falls out.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of designing a counter, and one mistake you could make at each step.',
          example: 'Table: skip a state. Equations: wrong K-map grouping. Draw: swap two wires. Check: forget the unused states.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit two. You can convert, simplify, design and check. Unit three is how people do this for a living.' },
    ],
    recap: [
      'To design a counter, list each state and its next state, then write each D as a K-map.',
      'In a D flip-flop, D is the next value of Q, so the state table becomes the equations directly.',
      'Always check where the unused states lead. A good design recovers, and a bad one gets stuck.',
      'n flip-flops give 2ⁿ states, and a counter’s output frequency is the clock divided by its count.',
    ],
    words: [
      { term: 'mod-N counter', means: 'a counter that counts N states and then returns to the start' },
      { term: 'state table', means: 'a table of each current state and the state that follows it' },
      { term: 'unused state', means: 'a flip-flop combination the design never intends to reach' },
      { term: 'terminal count', means: 'the last count of a counter, often used as a pulse out' },
      { term: 'self-correcting', means: 'able to return to the normal sequence from any unused state' },
    ],
    homework: {
      deed: 'Design a mod-5 counter on paper and trace its unused states',
      how: '1. Write the state table for a counter 0 to 4 using three flip-flops (states 101, 110 and 111 unused). 2. For each of D2, D1 and D0 fill a K-map, using the unused states as don’t-cares. 3. Write the three equations. 4. Compute where 101, 110 and 111 each go next. 5. Say whether it recovers. Optional: build it in CircuitVerse and watch. Keep your pages.',
      link: 'https://circuitverse.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cpe201-9',
    title: 'Reading a Datasheet and Choosing Chips',
    minutes: 13,
    goals: [
      'Read the key facts on a logic chip’s datasheet',
      'Turn a gate equation into a parts list',
      'Wire power and unused inputs the safe way',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. First case: your manager emails, "I need the seat-belt warning on a breadboard by Friday. What parts do we order?"',
        board: {
          title: 'CPE 201 · Lesson 9: Choosing chips',
          lines: [
            'The case: a manager wants a parts list',
            'The tool: the manufacturer’s datasheet',
            'The result: a short bill of materials',
          ],
        },
      },
      { say: 'Gates are sold in packages with several copies. A 74HC08 holds four AND gates. The 74HC04 holds six inverters. The 74HC32 holds four ORs.' },
      {
        say: 'These are real, cheap and common parts. The number names the function, and the letters in the middle name the family. Here are the ones you will meet.',
        board: {
          title: 'The 74 series: function by number',
          lines: [
            '7400 quad NAND · 7404 hex inverter · 7408 quad AND',
            '7432 quad OR · 7486 quad XOR',
            '7474 dual D flip-flop · 74138 3-to-8 decoder',
            '74151 8-to-1 mux · 74161 4-bit binary counter',
            '74HC… is the CMOS family used in most hobby work',
          ],
        },
      },
      { say: 'Every part has a datasheet, a few pages from the maker. Engineers read it before buying, and again whenever something misbehaves.' },
      {
        say: 'Look for four things first. What supply voltage does it take? How fast is it? How much current can an output give? And what is the package?',
        board: {
          title: 'What to read first',
          lines: [
            'Supply voltage: 74HC runs from about 2 V to 6 V',
            'Absolute maximum ratings: never exceed them',
            'Input levels: “high” is roughly 70% of the supply',
            'Propagation delay: time from input change to output',
            'Package: DIP (through-hole, breadboard) or surface mount',
          ],
        },
      },
      { say: 'The absolute maximum table is the one to respect. It is not the normal operating range. Go past it and the chip can be damaged for good.' },
      {
        check: {
          ask: 'A 5 V logic chip’s output is wired to the input of a chip that runs on 3.3 V. What is the risk?',
          replies: ['None, voltage is just voltage', 'The 3.3 V chip’s input may be damaged', 'The 5 V chip will slow down', 'The output will read low'],
          right: 1,
          why: 'An input pushed above its supply limit can be damaged. Mixing 5 V and 3.3 V parts needs a level shifter or a part whose inputs tolerate 5 V, and the datasheet says which.',
        },
      },
      {
        say: 'Back to the case. The equation is W = I · (D′ + P · B′). Count what it needs: two inverters, two ANDs and one OR.',
        board: {
          title: 'From equation to parts',
          lines: [
            'W = I · ( D′ + P · B′ )',
            'NOT: 2 gates → one 74HC04 (6 inside)',
            'AND: 2 gates → one 74HC08 (4 inside)',
            'OR: 1 gate → one 74HC32 (4 inside)',
            'Three chips, with a lot of gates left over',
          ],
        },
      },
      { say: 'Yes, three packages for five gates. Most gates sit unused, and that is normal. Boards are built from the chips that exist, not the gates you need.' },
      { say: 'Can fewer chip types do? Any gate can be built from NAND, as in lesson 2. Here five NANDs, so two 74HC00 chips, would do.' },
      {
        say: 'Now wiring. Every chip needs power and ground. On a 14-pin DIP, hold the notch at the top. Pin 1 is top left; pins run down the left and up the right.',
        board: {
          title: 'A 14-pin gate chip, notch at top',
          lines: [
            'Pin 1 top left, counting down the left side',
            'Pin 7 bottom left: ground (GND)',
            'Pin 14 top right: power (VCC)',
            'Most quad-gate chips (7400, 7404, 7408, 7432) match',
          ],
        },
      },
      { say: 'Two habits keep chips alive. Add a small 0.1 µF capacitor across power and ground, close to each chip. And never leave an input unconnected.' },
      { say: 'A loose input floats. It picks up noise and may flip at random, and the chip can draw extra current. Always tie unused inputs to a level.' },
      {
        check: {
          ask: 'One input of an AND gate is not needed. Where should it be tied so the gate still works?',
          replies: ['To ground', 'Leave it unconnected', 'To the power supply, VCC', 'To the output'],
          right: 2,
          why: 'An AND needs both inputs high, so a spare input tied high changes nothing. For an OR you would tie it low. A floating input is never the answer.',
        },
      },
      {
        lab: {
          title: 'Handle the parts',
          at: 1,
          intro: 'Come over to the logic bench. Dalia has laid out a drawer of chips and a breadboard. We will read the markings.',
          steps: [
            {
              do: 'Pick up a 74HC08 and find its notch',
              see: 'One end has a half-circle notch, and a small dot marks pin 1. With the notch at the top, pin 1 is top left and the pins run counterclockwise.',
            },
            {
              do: 'Find the ground pin on the 14-pin chip',
              ask: 'Which pin of a 74HC08 is ground?',
              replies: ['Pin 7', 'Pin 8', 'Pin 14'],
              right: 0,
              why: 'Pin 7 is the bottom-left pin, ground. Pin 14, top right, is power. Plugging a chip in backwards swaps them and can destroy it, so always check the notch.',
            },
            {
              do: 'Use two of the four AND gates and leave two spare',
              ask: 'The two spare gates have their inputs left open. What should Dalia do?',
              replies: ['Nothing, they are not used', 'Tie their inputs to ground or power', 'Connect their outputs together'],
              right: 1,
              why: 'Open inputs float and can oscillate, wasting power and adding noise. Tie each spare input to ground or power. It is one wire, and it prevents mystery bugs.',
            },
          ],
          record: 'In your own words: what are the three habits for placing a chip on a board?',
          after: 'Notch, power, and no loose inputs. Those three habits solve most first-day bugs.',
        },
      },
      {
        solve: {
          title: 'How many packages?',
          prompt: 'A design needs 9 two-input AND gates. Each 74HC08 holds 4. How many 74HC08 packages must you order?',
          answer: 3,
          unit: 'packages',
          hints: [
            'Divide 9 by 4, and then think about whether the answer can be a fraction of a chip.',
            '9 ÷ 4 = 2.25. You cannot buy a quarter of a chip.',
          ],
          solution: '9 ÷ 4 = 2.25, and chips come whole. Two packages give 8 gates, which is one short. Round up to 3 packages, giving 12 gates with 3 spare.',
          after: 'Always round up, and order a spare or two. Chips are cheap and a delayed project is not.',
        },
      },
      {
        explain: {
          ask: 'Write the short email you would send your manager with the parts list and one thing to watch.',
          look: ['74HC04', '74HC08', '74HC32', 'unused', 'power'],
          model: 'Hi, for the seat-belt warning I need one 74HC04 (inverters), one 74HC08 (ANDs) and one 74HC32 (OR), plus a breadboard and 0.1 µF capacitors. We will use 5 V power. I will tie every unused input to ground so nothing floats. Ready by Friday.',
        },
      },
      { pause: PAUSE },
      { say: 'A parts list, a power plan and the wiring habits. That is what a hardware engineer actually hands over first.' },
    ],
    recap: [
      'Gate chips hold several gates: a 74HC08 has four ANDs, a 74HC04 six inverters, a 74HC32 four ORs.',
      'On a datasheet read the supply range, the absolute maximums, the input levels, the delay and the package first.',
      'Count gates, divide by gates per package, and round up to get the parts list.',
      'Power the chip correctly, add a 0.1 µF capacitor, and tie every unused input to ground or power.',
    ],
    words: [
      { term: 'datasheet', means: 'the maker’s document that gives a part’s limits, pinout and timing' },
      { term: 'DIP', means: 'dual in-line package: a chip with two rows of pins that fits a breadboard' },
      { term: 'VCC', means: 'the positive power pin of a chip' },
      { term: 'floating input', means: 'an input connected to nothing, so its level is unpredictable' },
      { term: 'bill of materials', means: 'a list of every part a build needs, with quantities' },
      { term: 'absolute maximum', means: 'the limit beyond which a part may be damaged' },
    ],
    homework: {
      deed: 'Read a real datasheet and write a three-line parts note',
      how: '1. Search for the datasheet of the 74HC08 (try Texas Instruments’ SN74HC08 page). 2. Find its supply voltage range, its absolute maximum supply voltage and its typical propagation delay. 3. Write them down with the page number of each. 4. Pick any gate equation from this class and write a bill of materials for it: part, quantity and purpose. 5. Add one sentence about unused inputs. Save the page.',
      link: 'https://www.ti.com/product/SN74HC08',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cpe201-10',
    title: 'Debugging a Circuit on the Bench',
    minutes: 13,
    goals: [
      'Follow a fixed order when a circuit misbehaves',
      'Name the most common bench faults',
      'Report a bug so someone else can fix it',
    ],
    steps: [
      {
        say: 'The circuit is built, and it does not work. That happens to everyone. What marks a good engineer is a calm, repeatable order of checks.',
        board: {
          title: 'CPE 201 · Lesson 10: Debugging',
          lines: [
            'The case: a counter that will not count',
            'The tools: multimeter, logic probe, scope',
            'The result: a short bug report',
          ],
        },
      },
      { say: 'Here is the case. A colleague built a 4-bit counter on a breadboard. The lamps show 0000 and never change. Where do you start?' },
      { say: 'Not by changing things. Guessing and rewiring makes it worse, because now you have two problems and no idea which wire you moved.' },
      {
        say: 'Start with the order that finds most faults fastest: power, then clock, then reset and inputs, then outputs. Each check takes seconds.',
        board: {
          title: 'The order of checks',
          lines: [
            '1. Power: is VCC at the chip’s pin, and GND at its pin?',
            '2. Clock: is it toggling at the clock pin?',
            '3. Reset and enable: held in the right state?',
            '4. Inputs, then outputs, one stage at a time',
            'Change ONE thing, then test again',
          ],
        },
      },
      { say: 'The tools are simple. A multimeter reads DC voltage and beeps for continuity, which finds broken wires. A logic probe tells you high, low or pulsing.' },
      { say: 'An oscilloscope, or a small USB logic analyzer, draws the signal over time. That is how you see a clock, and how you see a glitch.' },
      {
        check: {
          ask: 'The lamps are dead. A multimeter reads 0 V between the chip’s power and ground pins. What next?',
          replies: ['Replace the chip', 'Check the supply and wires leading to those pins', 'Change the clock speed', 'Rewrite the equations'],
          right: 1,
          why: 'No voltage at the chip means the fault is upstream: a loose breadboard row, a dead battery or a broken wire. Fix power first, because nothing else can work without it.',
        },
      },
      {
        say: 'Most bench faults come from a short list. A breadboard row that is loose. A chip in backwards. A floating input. A missing ground between boards.',
        board: {
          title: 'The usual suspects',
          lines: [
            'Loose wire or bad breadboard contact',
            'Floating (unconnected) input',
            'Reset or enable stuck in the wrong state',
            'Chip inserted backwards, or the wrong pin used',
            'Switch bounce: one press counted several times',
          ],
        },
      },
      { say: 'If a chip gets hot to the touch, unplug it immediately. A backwards chip or a short can heat up quickly. Power off before you touch the wiring.' },
      {
        say: 'A safety word. We work only at low voltage: a battery pack or a 5 V USB supply. Never open or wire anything that runs from the wall outlet.',
        board: {
          title: 'Bench safety',
          lines: [
            'Low voltage only: battery or 5 V USB',
            'Power off before you change wiring',
            'Hot chip: unplug, then investigate',
            'Mains wiring is for licensed electricians',
          ],
        },
      },
      { say: 'When the fault is somewhere in a long chain, split it. Probe the middle. If that is right, the fault is downstream. If wrong, upstream. Halve again.' },
      {
        check: {
          ask: 'A signal is right at the input of a 16-stage chain and wrong at the output. You probe stage 8 and find it right. Where is the fault?',
          replies: ['Stages 1 to 8', 'Stages 9 to 16', 'The power supply', 'Nowhere, the probe is wrong'],
          right: 1,
          why: 'Stage 8 is still correct, so the signal went wrong after it. The fault is among stages 9 to 16. Probing the middle halves the search each time.',
        },
      },
      { say: 'Finally, write it down. A bug report has five parts: what you expected, what happened, what you checked, the cause, and the fix.' },
      {
        lab: {
          title: 'The stuck counter',
          at: 2,
          intro: 'Come over to the glass processor. Henryk’s program counter is stuck at 0000. Let us find out why, in order.',
          steps: [
            {
              do: 'Check the power lamp and the supply',
              see: 'The power lamp is lit and the supply reads a steady 5 V. Power is fine, so we move on to the clock.',
            },
            {
              do: 'Pull Henryk’s lever a few times and watch the clock lamp',
              see: 'The clock lamp toggles with every pull. The clock is fine too, so the fault is further in.',
            },
            {
              do: 'Check the reset line’s lamp',
              ask: 'The reset lamp is lit steadily. Why does the counter stay at 0000?',
              replies: ['The clock is too slow', 'Reset is held active, forcing zero', 'The power is too low'],
              right: 1,
              why: 'A reset that is held on keeps the register cleared on every tick, no matter what the clock does. A stuck reset, often a floating or miswired line, is a classic cause.',
            },
            {
              do: 'Release the reset switch and pull the lever again',
              see: 'The counter starts: 0001, 0010, 0011. The fault was a reset held active by a stuck switch.',
            },
          ],
          record: 'Write the bug report in five lines: expected, observed, checked, cause, fix.',
          after: 'Power, clock, reset. Three checks and the cause. That order is worth memorizing.',
        },
      },
      {
        solve: {
          title: 'Halving the search',
          prompt: 'A chain of 16 identical stages has one bad stage. You can probe any stage’s output. By always probing the middle of what is left, how many probes are enough in the worst case?',
          answer: 4,
          unit: 'probes',
          hints: [
            'Each probe halves the stages still under suspicion: 16, then 8, then …',
            '16 → 8 → 4 → 2 → 1 takes four halvings.',
          ],
          solution: 'Each probe cuts the suspects in half: 16 → 8 → 4 → 2 → 1. That is 4 probes, which is log₂ 16. For 1,000 stages it would be only 10 probes.',
          after: 'Four probes against sixteen guesses. Good order beats good luck.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a bug report, and make up a short example of each for a lamp that never lights.',
          example: 'Expected: lamp on with switch up. Observed: dark. Checked: power fine, lamp good. Cause: switch wired to the wrong pin. Fix: moved the wire.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time something fails, in class or at work, resist the urge to guess. Check power, check clock, check reset, and change one thing at a time.' },
    ],
    recap: [
      'Debug in order: power, then clock, then reset and enables, then inputs and outputs. Change one thing at a time.',
      'Common faults: loose wires, floating inputs, stuck reset, backward chips and switch bounce.',
      'Split a long chain by probing its middle, so each probe halves the search.',
      'Stay at low voltage, power off before rewiring, and write a five-part bug report.',
    ],
    words: [
      { term: 'multimeter', means: 'a handheld meter that reads voltage and tests whether a wire is connected' },
      { term: 'logic probe', means: 'a small pen-like tool that shows whether a point is high, low or pulsing' },
      { term: 'oscilloscope', means: 'an instrument that draws a signal’s voltage against time' },
      { term: 'continuity', means: 'an unbroken electrical path between two points' },
      { term: 'bug report', means: 'a written note of what was expected, what happened, the cause and the fix' },
    ],
    homework: {
      deed: 'Plant a bug in a simulated circuit, find it and report it',
      how: '1. In a free simulator such as CircuitVerse, build a small circuit: for example the warning light W = I·(D′ + P·B′) with switches and a lamp. 2. Check that it works on all 16 rows. 3. Now swap two wires on purpose, or tie a gate input to the wrong place. 4. Without looking at your change, test and find it using the order from this lesson. 5. Write the five-part bug report and save it with a screenshot.',
      link: 'https://circuitverse.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cpe201-11',
    title: 'Clocks, Timing and Slow Switches',
    minutes: 13,
    goals: [
      'Work out the fastest clock a circuit can run at',
      'Explain setup time, hold time and propagation delay',
      'Name the fixes for a bouncing switch and an outside signal',
    ],
    steps: [
      {
        say: 'A client asks, "Can your 8-bit adder run at 50 megahertz?" The answer is not a guess. It is a short calculation on the numbers in the datasheet.',
        board: {
          title: 'CPE 201 · Lesson 11: Timing',
          lines: [
            'The case: how fast can this circuit be clocked?',
            'The tools: datasheet delays, a little arithmetic',
            'The result: a one-line answer with the margin',
          ],
        },
      },
      { say: 'Gates are not instant. A signal takes some nanoseconds to pass through one: the propagation delay. A nanosecond is a billionth of a second.' },
      { say: 'A flip-flop has timing rules too. Its input must be steady shortly before the clock edge, the setup time, and shortly after it, the hold time.' },
      {
        say: 'Now follow one signal between two flip-flops. It leaves the first, goes through logic, and must arrive at the second before its setup time starts.',
        board: {
          title: 'The timing budget in one clock period',
          lines: [
            'Clock period T = 1 ÷ clock frequency',
            'T must be at least:',
            't(clock to Q) + logic delay + t(setup)',
            'The longest path sets the clock limit',
            'Example: 2 + 6 + 1 = 9 ns → up to 111 MHz',
          ],
        },
      },
      { say: 'Add the three delays on the slowest path. Invert the sum, and you have the highest clock frequency. Real designs also keep some margin.' },
      {
        check: {
          ask: 'A path has clock-to-Q 3 ns, logic 10 ns and setup 2 ns. What is the shortest clock period that works?',
          replies: ['10 ns', '13 ns', '15 ns', '5 ns'],
          right: 2,
          why: 'Add all three delays: 3 + 10 + 2 = 15 ns. Using only the logic delay forgets that the flip-flops take time too.',
        },
      },
      {
        say: 'A ripple-carry adder is a good example. The carry passes through every stage in turn, so more bits means more delay.',
        board: {
          title: 'An 8-bit ripple-carry adder (example numbers)',
          lines: [
            'Carry delay per stage: 5 ns',
            '8 stages: 8 × 5 = 40 ns',
            'Plus clock-to-Q 2 ns and setup 3 ns = 45 ns',
            'Fastest clock = 1 ÷ 45 ns ≈ 22 MHz',
            'Carry-lookahead is faster but needs more gates',
          ],
        },
      },
      { say: 'So 50 MHz is out of reach for that design. The client needs a different adder, or a slower clock. You tell them with numbers, not opinions.' },
      { say: 'A subtle fact: if the clock is too fast, you have a setup problem, and slowing it fixes it. A hold problem has nothing to do with clock speed.' },
      { say: 'A hold violation: the signal changes too soon after the edge. A slower clock does not help; the fix is a design change.' },
      {
        check: {
          ask: 'A circuit fails at 100 MHz but works at 20 MHz. Which problem is this?',
          replies: ['A setup problem, since slowing the clock fixed it', 'A hold problem', 'A power problem', 'A floating input'],
          right: 0,
          why: 'Setup problems depend on the clock period, so a slower clock gives the signal enough time. Hold problems stay the same at any speed.',
        },
      },
      {
        say: 'Now a different timing enemy: the outside world. A pushbutton is a mechanical switch. When pressed, its contacts bounce for a few milliseconds.',
        board: {
          title: 'Switch bounce',
          lines: [
            'One press can look like many presses',
            'A counter would count them all',
            'Fix: an RC filter and a Schmitt-trigger gate',
            'Fix: a latch that flips once on the first contact',
            'Fix: in software, ignore changes for ~20 ms',
          ],
        },
      },
      { say: 'And a button press has no relation to your clock. It can change right at the edge, breaking setup or hold, so the flip-flop hovers between 0 and 1.' },
      { say: 'That wobble is called metastability. The standard fix is a synchronizer: pass the outside signal through two flip-flops in a row before using it.' },
      {
        lab: {
          title: 'Run it too fast',
          at: 2,
          intro: 'Come over to the glass processor. Henryk can set the clock slow, medium or fast, and the adder’s result shows on the lamps.',
          steps: [
            {
              do: 'Set the clock to slow and add 0111 + 0001',
              see: 'The sum lamps settle on 1000 well before each tick. The result is right.',
            },
            {
              do: 'Set the clock to fast and add the same numbers',
              see: 'The sum lamps flicker, and at the next edge the register captures 0110. The carry has not finished rippling when the flip-flops looked.',
            },
            {
              do: 'Think about the fix',
              ask: 'Which change makes the fast clock work without redesign?',
              replies: ['Slow the clock back down', 'Tie unused inputs to ground', 'Press the button more gently'],
              right: 0,
              why: 'The path’s delay is fixed, so the period must be long enough for it. Slowing the clock cures a setup problem. A faster adder is the other option.',
            },
          ],
          record: 'In your own words: why did the register read the wrong number?',
          after: 'The flip-flops looked before the answer was ready. Speed is only as good as the slowest path.',
        },
      },
      {
        solve: {
          title: 'Fastest clock',
          prompt: 'A 16-bit ripple-carry adder has 5 ns per stage, plus 2 ns clock-to-Q and 3 ns setup. About how fast can its clock run? Answer in MHz, to the nearest whole number.',
          answer: 12,
          tolerance: 0.6,
          unit: 'MHz',
          hints: [
            'Total delay = 16 × 5 + 2 + 3.',
            'That is 85 ns. Frequency = 1 ÷ 85 ns.',
          ],
          solution: '16 × 5 = 80 ns, plus 2 and 3 gives 85 ns. 1 ÷ 85 ns = about 0.01176 GHz = 11.8 MHz. Rounded, about 12 MHz. Double the bits and the speed falls to about half.',
          after: 'Twelve megahertz. That is why real processors use faster adders than ripple-carry.',
        },
      },
      {
        explain: {
          ask: 'Explain to a client why a fast clock makes a circuit give wrong answers, in two or three sentences.',
          look: ['delay', 'setup', 'clock', 'path'],
          model: 'Signals need time to pass through the gates. If the clock edge arrives before the slowest signal has settled, the flip-flop captures a half-finished value. So the clock period must be longer than the slowest path plus the setup time.',
        },
      },
      { pause: PAUSE },
      { say: 'Timing is the part of digital design that textbooks leave for last and jobs start with. You now know the questions to ask.' },
    ],
    recap: [
      'The shortest clock period is clock-to-Q plus the slowest logic delay plus setup time. The highest frequency is its inverse.',
      'A setup problem is cured by a slower clock. A hold problem is not, and needs a design change.',
      'A pushbutton bounces for a few milliseconds, so debounce it before counting presses.',
      'An outside signal needs a two-flip-flop synchronizer to avoid metastability.',
    ],
    words: [
      { term: 'propagation delay', means: 'the time for a change at a gate’s input to appear at its output' },
      { term: 'setup time', means: 'how long a flip-flop’s input must be steady before the clock edge' },
      { term: 'hold time', means: 'how long the input must stay steady after the clock edge' },
      { term: 'switch bounce', means: 'rapid on-off flicker as a mechanical switch’s contacts settle' },
      { term: 'metastability', means: 'a flip-flop hovering between 0 and 1 after its timing rules were broken' },
      { term: 'synchronizer', means: 'two flip-flops in a row that make an outside signal safe to use' },
    ],
    homework: {
      deed: 'Calculate a real chip’s fastest clock from its datasheet',
      how: '1. Open the datasheet for the 74HC74 dual D flip-flop (Texas Instruments’ SN74HC74 page has one). 2. At a 4.5 V supply, find the setup time and the propagation (clock-to-Q) time. 3. Assume one AND gate of 10 ns sits between two flip-flops. 4. Add clock-to-Q, the gate delay and setup, and compute the highest clock frequency. 5. Write your numbers, the page where you found them and the answer on one sheet.',
      link: 'https://www.ti.com/product/SN74HC74',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cpe201-12',
    title: 'Documenting a Design for a Teammate',
    minutes: 12,
    goals: [
      'List what a design handoff must contain',
      'Write a signal table with names and active levels',
      'Write a short handoff note a teammate can act on',
    ],
    steps: [
      {
        say: 'Your design works. Now you go on vacation, and a teammate has to fix a bug in it. What you leave behind decides whether that takes an hour or a week.',
        board: {
          title: 'CPE 201 · Lesson 12: The handoff',
          lines: [
            'The case: a door-lock controller changes hands',
            'The tools: a block diagram and a signal table',
            'The result: a one-page handoff note',
          ],
        },
      },
      { say: 'The case: a small door-lock controller with a keypad, a 4-digit code and a latch output. Your teammate must add a lockout after three wrong codes.' },
      {
        say: 'A good handoff has five parts. Each one answers a question your teammate will otherwise have to ask you.',
        board: {
          title: 'The five parts of a handoff',
          lines: [
            '1. What it does (two sentences)',
            '2. Block diagram: the boxes and the wires between them',
            '3. Signal table: every name, direction and meaning',
            '4. Behavior: truth table or state diagram',
            '5. Tests, and what is known to be wrong',
          ],
        },
      },
      { say: 'The block diagram is a picture of boxes and arrows, inputs on the left and outputs on the right. It answers, "what talks to what?" in ten seconds.' },
      {
        say: 'The signal table is the most useful single page. Every wire gets a name, a direction, a width and a meaning. And the active level.',
        board: {
          title: 'A signal table (excerpt)',
          lines: [
            'name      dir  width  meaning',
            'clk       in   1      1 kHz clock, rising edge',
            'reset_n   in   1      active LOW: 0 clears the counter',
            'key       in   4      keypad digit, binary 0–9',
            'unlock    out  1      1 = latch open',
          ],
        },
      },
      { say: 'Active level means which voltage means "yes". reset_n, with the _n at the end, says that 0 means reset. Name it, or someone will wire it backwards.' },
      {
        check: {
          ask: 'A signal is named enable_n. The latch should be enabled. What level do you drive?',
          replies: ['High, 1', 'Low, 0', 'It does not matter', 'A pulse'],
          right: 1,
          why: 'The _n suffix means active low: the signal does its job when it is 0. Driving it high turns the feature off, which is the classic backwards-wiring mistake.',
        },
      },
      { say: 'Next the behavior. For the lock, a state diagram is best: bubbles for states, arrows labeled with the input that causes each move.' },
      {
        say: 'Keep every name the same in the diagram, table, files and notes. If one page says unlock and another says open, someone will think they differ.',
        board: {
          title: 'Naming and layout rules',
          lines: [
            'One name per signal, used everywhere',
            'Inputs on the left, outputs on the right',
            'Signals flow left to right, clocks along the top',
            'Mark active-low names with _n',
            'Label every wire that leaves a box',
          ],
        },
      },
      { say: 'Tests belong in the handoff. List the cases you ran, such as correct code, one wrong digit, reset in the middle, and what you did not test.' },
      { say: 'Say what is wrong too. "The unused states were not checked" is gold to a teammate. Hiding a known weakness is neither honest nor clever.' },
      { say: 'Keep the files under version control. Circuit files saved as text can be tracked with git just like code, so every change has a name and a date.' },
      {
        say: 'Now a point about responsibility. A door lock can fail two ways when power is lost: unlocked, called fail-safe, or locked, called fail-secure.',
        board: {
          title: 'Which way does it fail?',
          lines: [
            'Fail-safe: opens when power is lost',
            'Fail-secure: stays locked when power is lost',
            'Exit doors often must open for fire safety',
            'Check local codes; ask the responsible person',
          ],
        },
      },
      {
        check: {
          ask: 'A handoff note lists the keypad, the latch and the tests, but says nothing about which way the lock fails on power loss. What is missing?',
          replies: ['Nothing, it is a detail', 'A safety decision someone must make and record', 'A faster clock', 'More gates'],
          right: 1,
          why: 'Which way a lock fails affects people’s safety, especially in a fire. It is a decision for the responsible person, and it belongs in the note.',
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a handoff note of 60 to 120 words to a teammate who will add a lockout to the door-lock controller. Say what the design does, name one signal with its active level, and name one thing that is not yet tested.',
          starter: 'Here is the door lock.',
          tests: [
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Says what it does', uses: 'unlock|latch|door|code|keypad' },
            { name: 'Names an active level', uses: 'active|_n|low|high' },
            { name: 'Says what is not tested', uses: 'not (yet )?tested|untested|not checked|still (need|to)' },
            { name: 'Says where the files are or how to reach you', uses: 'file|folder|repo|git|ask me|reach me|email' },
          ],
          hints: [
            'Start with two sentences: what the controller does, and what you want your teammate to add.',
            'Then name a signal and its level, such as reset_n being active low, and one thing you did not test.',
            'End with where the files are, and how your teammate can reach you.',
          ],
          solution: 'Hi Sam, the door-lock controller reads a four-digit code from the keypad and opens the latch when it matches. Please add a lockout after three wrong codes. The signal reset_n is active low, so drive it to 0 to clear the state counter. The unlock output is high when the latch should open. I tested a correct code, one wrong digit and a reset in the middle of a code. I have not tested two codes in a row, and the unused states are not checked. The files are in the repo called doorlock, and you can reach me by email.',
          review: 'The professor looks for a clear purpose, a named active level, an honest known gap, and where to find the files.',
          after: 'That note saves your teammate a day. Notice that the gap you listed is the first thing they will test.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a handoff in your own words, and which one you usually skip.',
          example: 'Purpose, block diagram, signal table, behavior, tests and known gaps. I usually skip the known gaps.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes unit three. Your project starts next. You will take a real circuit from an idea to something you can show, and keep.' },
    ],
    recap: [
      'A handoff has five parts: purpose, block diagram, signal table, behavior and tests with known gaps.',
      'Name every signal once and everywhere. Mark active-low signals with _n.',
      'List what you did not test. An honest gap helps the next person.',
      'Safety choices, such as which way a lock fails, are recorded and given to the responsible person.',
    ],
    words: [
      { term: 'handoff', means: 'the notes and files that let another person take over your work' },
      { term: 'block diagram', means: 'a picture of the parts of a design as boxes joined by arrows' },
      { term: 'signal table', means: 'a list of every wire with its name, direction, width and meaning' },
      { term: 'active low', means: 'a signal that does its job when it is 0; often named with _n' },
      { term: 'fail-safe', means: 'designed so a failure leads to the safer state, such as a door unlocking' },
    ],
    homework: {
      deed: 'Write a one-page spec of a small circuit and have a friend read it',
      how: '1. Pick a small circuit you know, such as the seat-belt warning from lesson 7. 2. Write two sentences on what it does. 3. Draw a block diagram by hand. 4. Make a signal table with name, direction, width and meaning. 5. Add four test cases and one known gap. 6. Give it to a friend and ask what was unclear. Fix the page and save it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cpe201-13',
    title: 'Project: Plan a Traffic-Light Controller',
    minutes: 13,
    goals: [
      'State a project’s goal, inputs and outputs in a few lines',
      'Write the step table that your circuit will follow',
      'Write a test plan before you build anything',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you will carry one real project through, and keep it. This lesson is the plan. Next come build, test and show.',
        board: {
          title: 'CPE 201 · Lesson 13: Plan the project',
          lines: [
            'Project: a two-way traffic-light controller',
            'Built in a free simulator, on your own computer',
            'Plan → build → test and improve → show',
            'Today: the spec, the step table, the test plan',
          ],
        },
      },
      { say: 'The project is a traffic-light controller for a crossing of two roads: one running north-south, one east-west. It uses a counter, gates and a clock.' },
      { say: 'Why this project? It uses binary counting, flip-flops, gate decoding and timing, plus a safety rule that matters. And it is fun to watch.' },
      {
        say: 'First, the spec in plain words. Write it before you touch the simulator, so you know when you are done.',
        board: {
          title: 'The spec, version 1',
          lines: [
            'Two lights: north-south (NS) and east-west (EW)',
            'Each light shows red, yellow or green, one at a time',
            'The two roads are never green together',
            'A slow clock steps the cycle once a second',
            'A reset input starts the cycle from the beginning',
          ],
        },
      },
      { say: 'Notice the third line. Never both green is a safety rule, not a feature. You will test it explicitly: a mistake there is this circuit’s worst bug.' },
      { say: 'Next, the design choice. The sequence always repeats in the same order, so the simplest controller is a counter whose count says which lamps are on.' },
      {
        say: 'We use eight steps, so a 3-bit counter does it. The NS road gets green for three steps, then yellow for one. Then the EW road does the same.',
        board: {
          title: 'The step table (3-bit counter, Q2 Q1 Q0)',
          lines: [
            'step 0–2 (000–010): NS green · EW red',
            'step 3 (011): NS yellow · EW red',
            'step 4–6 (100–110): NS red · EW green',
            'step 7 (111): NS red · EW yellow',
            'then back to step 0',
          ],
        },
      },
      {
        check: {
          ask: 'In the step table, which counter bit alone tells you which road has the green or yellow?',
          replies: ['Q2, the top bit', 'Q1', 'Q0, the bottom bit', 'None of them'],
          right: 0,
          why: 'Steps 0–3 have Q2 = 0 and belong to NS. Steps 4–7 have Q2 = 1 and belong to EW. So Q2 splits the cycle into two halves, which will make the decoding simple.',
        },
      },
      { say: 'Now outputs: six lamps. Three per road. Each lamp is a small gate expression of the counter bits. You will work them out and build them next lesson.' },
      { say: 'The tool is a free circuit simulator, in your browser or on your computer: CircuitVerse or Logisim Evolution. Saving online needs a free account.' },
      {
        say: 'Before building, write a test plan. A test plan is a list of checks, each with the expected result. You made one for the warning light in lesson 7.',
        board: {
          title: 'The test plan (draft)',
          lines: [
            'T1  Reset: after reset the lamps show step 0',
            'T2  Every one of the 8 steps matches the table',
            'T3  Never two greens, on any step',
            'T4  Each road shows exactly one lamp at any time',
            'T5  After step 7 the cycle returns to step 0',
          ],
        },
      },
      { say: 'Writing tests first feels slow. It is the opposite. It tells you what “done” means, and when something breaks later, you know which check failed.' },
      {
        check: {
          ask: 'Why write the test plan before building the circuit?',
          replies: ['It defines what “working” means', 'The simulator requires it', 'It makes the circuit faster', 'Tests only work if written first'],
          right: 0,
          why: 'If you decide what working means after building, you may bend the tests to fit what you made. A plan written first keeps you honest and shows you the safety checks.',
        },
      },
      { say: 'Last piece of planning: keep a project folder. Save each version with a name and date, like trafficlight_v1_2026-12-05, so you can go back.' },
      {
        solve: {
          title: 'Choose a clock speed',
          prompt: 'The 8-step cycle should take 16 seconds in all, so each step lasts 2 seconds. What clock frequency does that need, in Hz?',
          answer: 0.5,
          unit: 'Hz',
          hints: [
            'Frequency is ticks per second. Each tick comes every 2 seconds.',
            '1 tick ÷ 2 seconds = ?',
          ],
          solution: 'One tick every 2 seconds is 1 ÷ 2 = 0.5 ticks per second, so 0.5 Hz. Check: 8 steps × 2 s = 16 s for the cycle ✓.',
          after: 'Half a hertz. Simulators let you set the clock rate, so you can also speed it up while you are testing.',
        },
      },
      {
        explain: {
          ask: 'In your own words, say what the controller must do, and name the one rule that must never be broken.',
          look: ['counter', 'green', 'never', 'both'],
          model: 'A counter steps through eight states. Each state lights one lamp per road, so one road gets green, then yellow, then the other road. Both roads must never be green at the same time.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan is your contract with yourself. Do the homework now: write it all on one page. Next lesson, we build.' },
    ],
    recap: [
      'Plan first: a plain-words spec, a step table, and a test plan with expected results.',
      'A repeating fixed sequence is simplest as a counter, with gates decoding the count into lamps.',
      'A safety rule such as never two greens gets its own explicit test.',
      'Keep a project folder with dated versions so you can always go back.',
    ],
    words: [
      { term: 'specification', means: 'a written statement of exactly what a design must do' },
      { term: 'step table', means: 'a table of each count and the lamps lit at that step' },
      { term: 'test plan', means: 'a list of checks, each with the result you expect' },
      { term: 'decode', means: 'use gates to turn a binary count into separate output signals' },
    ],
    homework: {
      deed: 'Write the one-page plan for your traffic-light controller',
      how: '1. On one page, write the spec in five lines: what it does, the inputs (clock, reset), the six lamp outputs, and the never-two-greens rule. 2. Copy the eight-row step table. 3. Write the five tests T1 to T5, each with its expected result. 4. Add one idea you might try later. 5. Pick a free simulator (CircuitVerse or Logisim Evolution) and make an account if needed. 6. Save the page as trafficlight_plan with today’s date.',
      link: 'https://circuitverse.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cpe201-14',
    title: 'Project: Build the Controller',
    minutes: 13,
    goals: [
      'Build a 3-bit counter from flip-flops with a reset',
      'Write the gate equations for the six lamps',
      'Build in small stages and test each one',
    ],
    steps: [
      {
        say: 'You have a plan. Now we build. The rule for building anything: a little at a time, and test every little piece before you add the next.',
        board: {
          title: 'CPE 201 · Lesson 14: Build it',
          lines: [
            'Stage 1: clock and counter',
            'Stage 2: reset',
            'Stage 3: the lamp gates',
            'Test after every stage, and save after every stage',
          ],
        },
      },
      { say: 'Stage one is the counter. You built the idea in lesson 4. Three D flip-flops share a clock, and each D comes from simple logic on the outputs.' },
      {
        say: 'Here are the equations for a 3-bit binary counter. Each bit flips when all the bits below it are 1.',
        board: {
          title: 'A 3-bit counter with D flip-flops',
          lines: [
            'D0 = Q0′',
            'D1 = Q1 ⊕ Q0',
            'D2 = Q2 ⊕ (Q1 · Q0)',
            'All three flip-flops share one clock',
            'Wire Q0, Q1, Q2 to lamps and watch them count',
          ],
        },
      },
      { say: 'Build it and test it alone, with the clock at about one tick a second. The lamps should count 000, 001, 010, up to 111, then wrap to 000.' },
      {
        check: {
          ask: 'After 001 the lamps show 011, not 010: Q0 failed to turn off. Which flip-flop input is probably miswired?',
          replies: ['The one for Q0, D0', 'The one for Q1, D1', 'The one for Q2, D2', 'The clock input'],
          right: 0,
          why: 'From 001 the next state is 010, so Q0 must go to 0. D0 = Q0′ gives that. If Q0 stays 1, D0 is probably wired straight from Q0 instead of its opposite.',
        },
      },
      { say: 'If the counter misbehaves, compare the lamps with your table. The first state that is wrong points to the one equation or wire to look at.' },
      { say: 'Stage two is reset. A reset forces the counter to 000, whatever it holds. The simple way is to AND each D input with the opposite of reset.' },
      {
        say: 'If reset is 1, every D becomes 0, so the next tick loads 000. If reset is 0, the D inputs pass through unchanged. Three AND gates do the job.',
        board: {
          title: 'A synchronous reset',
          lines: [
            'D0 becomes D0 · reset′',
            'D1 becomes D1 · reset′',
            'D2 becomes D2 · reset′',
            'reset = 1: next tick loads 000',
            'Test: hold reset, pulse the clock, see 000',
          ],
        },
      },
      { say: 'This is a synchronous reset: it acts on the clock tick. Some flip-flops have an asynchronous clear pin that acts at once. Know which you chose.' },
      {
        say: 'Stage three is the lamps. NS red is simply Q2, since NS has red for the whole second half. EW red is Q2 inverted. The other four need a gate each.',
        board: {
          title: 'The six lamp equations',
          lines: [
            'NS_red = Q2 · EW_red = Q2′',
            'NS_yellow = Q2′ · Q1 · Q0 · EW_yellow = Q2 · Q1 · Q0',
            'NS_green = Q2′ · (Q1 · Q0)′',
            'EW_green = Q2 · (Q1 · Q0)′',
            '(Q1 · Q0)′ is 1 for steps 0, 1, 2 and 4, 5, 6',
          ],
        },
      },
      { say: 'Walk one case. At step 3, Q2 Q1 Q0 = 011. NS_yellow = 1 · 1 · 1 = 1, NS_green = 0 because Q1·Q0 is 1, and EW_red = 1.' },
      {
        check: {
          ask: 'At step 5 (Q2 Q1 Q0 = 101), which lamps are lit?',
          replies: ['NS green, EW red', 'NS red, EW green', 'NS red, EW yellow', 'NS yellow, EW red'],
          right: 1,
          why: 'Q2 = 1, so NS is red. EW_green = Q2 · (Q1 · Q0)′ = 1 · (0 · 1)′ = 1, and EW_yellow needs Q1 = 1, which it is not. EW has the green.',
        },
      },
      { say: 'Label every wire with its name: Q0, Q1, Q2, NS_green and so on. Unlabeled wires are why people cannot read their own circuits a week later.' },
      {
        code: {
          title: 'Check the lamp equations in code',
          kind: 'js',
          prompt: 'Before wiring, check the equations with a few lines of code. Write `lamps(step)` for a step from 0 to 7. It returns a string like `NS-G EW-R`: the NS lamp, then the EW lamp, each R, Y or G. Work from the bits of `step`: `q2`, `q1` and `q0`.',
          starter: 'function lamps(step) {\n  const q2 = (step >> 2) & 1;\n  const q1 = (step >> 1) & 1;\n  const q0 = step & 1;\n  // return a string such as "NS-G EW-R"\n  return "";\n}\n',
          tests: [
            { name: 'Step 0: NS green, EW red', run: 'lamps(0)', expect: 'NS-G EW-R' },
            { name: 'Step 3: NS yellow, EW red', run: 'lamps(3)', expect: 'NS-Y EW-R' },
            { name: 'Step 4: NS red, EW green', run: 'lamps(4)', expect: 'NS-R EW-G' },
            { name: 'Step 7: NS red, EW yellow', run: 'lamps(7)', expect: 'NS-R EW-Y' },
            { name: 'Never two greens', run: '[0, 1, 2, 3, 4, 5, 6, 7].every((s) => (lamps(s).match(/-G/g) || []).length <= 1)', expect: true },
            { name: 'All eight steps match the table', run: '[0, 1, 2, 3, 4, 5, 6, 7].map(lamps).join("|")', expect: 'NS-G EW-R|NS-G EW-R|NS-G EW-R|NS-Y EW-R|NS-R EW-G|NS-R EW-G|NS-R EW-G|NS-R EW-Y' },
          ],
          hints: [
            'Find NS first: red if q2 is 1, yellow if q1 and q0 are both 1, else green.',
            'EW: red if q2 is 0. If q2 is 1, yellow when q1 and q0 are both 1, else green.',
            'return "NS-" + ns + " EW-" + ew; with ns and ew picked as above.',
          ],
          solution: 'function lamps(step) {\n  const q2 = (step >> 2) & 1;\n  const q1 = (step >> 1) & 1;\n  const q0 = step & 1;\n  const both = q1 & q0;\n  const ns = q2 ? "R" : both ? "Y" : "G";\n  const ew = q2 ? (both ? "Y" : "G") : "R";\n  return "NS-" + ns + " EW-" + ew;\n}\n',
          after: 'The equations hold on every step. Now the wiring only has to copy them.',
        },
      },
      {
        solve: {
          title: 'Count the gates',
          prompt: 'The lamp stage uses one NOT for Q2′, one NAND for (Q1·Q0)′, and four ANDs: the two greens and the two yellows. The reds are just Q2 and Q2′. How many gates is that?',
          answer: 6,
          unit: 'gates',
          hints: [
            'Add what the lamp stage lists: the NOT, the NAND and the ANDs.',
            '1 + 1 + 4.',
          ],
          solution: 'The lamp stage has 1 NOT + 1 NAND + 4 ANDs = 6 gates. Counting before you build tells you how many chips or simulator parts to expect, and whether you forgot one.',
          after: 'Six gates make six lamps. Counting is a cheap way to catch a missing part.',
        },
      },
      {
        note: {
          prompt: 'Write the three build stages and what you will test after each one.',
          example: 'Counter: counts 000 to 111. Reset: forces 000. Lamps: eight steps match the table.',
        },
      },
      { pause: PAUSE },
      { say: 'Build it this week in your simulator, stage by stage, saving a version at the end of each. Next lesson, we put it through its tests.' },
    ],
    recap: [
      'Build in stages: counter, then reset, then lamps. Test and save after each stage.',
      'A 3-bit counter uses D0 = Q0′, D1 = Q1 ⊕ Q0 and D2 = Q2 ⊕ (Q1 · Q0).',
      'A synchronous reset ANDs every D input with the opposite of reset.',
      'Label every wire, and check your lamp equations with a few lines of code before wiring.',
    ],
    words: [
      { term: 'synchronous reset', means: 'a reset that takes effect on the next clock tick' },
      { term: 'asynchronous clear', means: 'a clear that takes effect immediately, without waiting for the clock' },
      { term: 'stage', means: 'one piece of a build that is finished and tested before the next' },
      { term: 'label', means: 'a name written on a wire or part so the design can be read' },
    ],
    homework: {
      deed: 'Build and test the counter, reset and lamps in a simulator',
      how: '1. Open your simulator and start a project called trafficlight_v1. 2. Stage 1: build the 3-bit counter with a clock and three lamps. Check it counts. Save a version. 3. Stage 2: add the reset with three ANDs. Check that holding reset gives 000. Save. 4. Stage 3: build the six lamp gates and label each wire. 5. Step through all eight steps and compare with your step table. 6. Take a screenshot of the working circuit.',
      link: 'https://circuitverse.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cpe201-15',
    title: 'Project: Test and Improve It',
    minutes: 14,
    goals: [
      'Run a test plan and record each result',
      'Find a safety weakness and fix it',
      'Explain glitches and when they matter',
    ],
    steps: [
      {
        say: 'Your controller works. Now test it hard, because “it seems to work” is how real bugs get shipped. Today: test, find a weakness, improve.',
        board: {
          title: 'CPE 201 · Lesson 15: Test and improve',
          lines: [
            'Run every test in the plan and write the result',
            'Review the design for what could go wrong',
            'Make one improvement, then test again',
          ],
        },
      },
      { say: 'Go through your test plan one line at a time. Do not skip the ones that seem obvious. Write down the result for each, pass or fail, and what you saw.' },
      {
        say: 'Keep a simple results table. Anyone reading it can see what was tested, and what happened.',
        board: {
          title: 'The results table',
          lines: [
            'test   expected               result   notes',
            'T1     lamps show step 0      pass',
            'T2     8 steps match table    pass',
            'T3     never two greens       pass',
            'Date, version and who tested',
          ],
        },
      },
      { say: 'When a test fails, do not change things at once. Write down what you saw, then use the order from lesson 10: clock, reset, then each stage.' },
      {
        lab: {
          title: 'Test the controller',
          at: 1,
          intro: 'Come over to the logic bench. Dalia has the controller wired with a lamp for each light, a clock switch and a reset switch.',
          steps: [
            {
              do: 'Pulse the clock through all eight steps',
              see: 'NS shows green for three steps and yellow for one. Then EW does the same. The eighth tick wraps back to step 0. T2 and T5 pass.',
            },
            {
              do: 'Pulse to step 5, then press reset and pulse once',
              ask: 'Reset is held and the clock ticks. Where should the lamps go?',
              replies: ['Step 0: NS green, EW red', 'Stay at step 5', 'All lamps off'],
              right: 0,
              why: 'A synchronous reset loads 000 on the next tick, and 000 is step 0, so NS green and EW red. T1 passes. The reset must work from any step, so try several.',
            },
            {
              do: 'Check each light at every step for two lamps on at once',
              see: 'Every step shows exactly one lamp for NS and one for EW. T4 passes. T3 passes too, because the two greens never overlap.',
            },
            {
              do: 'Look at the moment NS turns from yellow to red',
              ask: 'Step 3 is NS yellow and step 4 is EW green at once. What is wrong with that handover?',
              replies: ['Nothing, it is efficient', 'EW goes green while cars may still be crossing', 'The yellow is too short'],
              right: 1,
              why: 'The instant NS turns red, EW turns green. A car that just ran the yellow is still in the junction. Real signals leave a short time with both red. That is the weakness.',
            },
          ],
          record: 'Write down which tests passed, and the weakness you found at the handover.',
          after: 'All five tests pass and there is still a safety gap. That is why reviewing the design matters as much as testing it.',
        },
      },
      {
        say: 'Real signals add an all-red interval after each yellow. Both roads are red for a moment, so vehicles still in the crossing can clear it.',
        board: {
          title: 'The improvement: an all-red step',
          lines: [
            'Make the cycle 16 steps: add a 4th counter bit, Q3',
            'Q3 = 0: NS phase · Q3 = 1: EW phase',
            'Steps 0–5 green, 6 yellow, 7 all-red, in each phase',
            'Green: (Q2 · Q1)′ · Yellow: Q2 · Q1 · Q0′',
            'All-red: Q2 · Q1 · Q0',
          ],
        },
      },
      { say: 'In each phase the low three bits count 0 to 7. Steps 0 to 5 are green, step 6 is yellow and step 7 is red for both roads. Then the other phase.' },
      {
        say: 'Here are the new lamps. The road whose phase it is shows green or yellow. Its red comes on at the all-red step. The other road stays red.',
        board: {
          title: 'The new lamps, 4-bit counter',
          lines: [
            'NS_green = Q3′ · (Q2 · Q1)′ · NS_yellow = Q3′ · Q2 · Q1 · Q0′',
            'NS_red = Q3 + Q2 · Q1 · Q0',
            'EW_green = Q3 · (Q2 · Q1)′ · EW_yellow = Q3 · Q2 · Q1 · Q0′',
            'EW_red = Q3′ + Q2 · Q1 · Q0',
            'D3 = Q3 ⊕ (Q2 · Q1 · Q0)',
          ],
        },
      },
      {
        check: {
          ask: 'In the 16-step design, step 7 is Q3 Q2 Q1 Q0 = 0111. What do both lights show?',
          replies: ['NS green, EW red', 'NS yellow, EW red', 'Both red', 'Both yellow'],
          right: 2,
          why: 'Q2 · Q1 · Q0 = 1, so NS_red = 1 and EW_red = Q3′ + 1 = 1. Both red. NS green and yellow need Q2 · Q1 = 0 or Q0 = 0, so they are off.',
        },
      },
      {
        check: {
          ask: 'After you add the all-red step, which tests must you run again?',
          replies: ['Only the new one', 'None, the change was safe', 'Only the ones that failed before', 'All of them, old and new'],
          right: 3,
          why: 'A change can break something that used to work. Running the old tests again, a regression check, is how you know the improvement did no harm.',
        },
      },
      { say: 'Add the flip-flop, update the gates, rerun every test, and add T6: both roads red at the all-red steps. A changed design means testing again.' },
      {
        solve: {
          title: 'How long both are red',
          prompt: 'The 16-step controller runs at 1 Hz. In one full cycle, for how many seconds are both roads red?',
          answer: 2,
          unit: 'seconds',
          hints: [
            'Both roads are red only at the all-red steps.',
            'There is one all-red step in the NS phase and one in the EW phase.',
          ],
          solution: 'The all-red steps are 7 and 15, two steps a cycle. At 1 Hz each lasts one second, so both roads are red for 2 seconds of every 16.',
          after: 'Two seconds in sixteen. Real intersections use a similar idea, with times set by traffic engineers.',
        },
      },
      {
        solve: {
          title: 'Green share',
          prompt: 'In the 16-step design, NS has green for 6 of the 16 steps. What percent of the cycle is that?',
          answer: 37.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the green steps by the total steps.',
            '6 ÷ 16 = 0.375.',
          ],
          solution: '6 ÷ 16 = 0.375, which is 37.5 percent of the cycle. EW gets the same. The remaining 25 percent is yellow and all-red.',
          after: 'Thirty-seven and a half percent. Changing the steps changes the share, and that is a design choice.',
        },
      },
      { say: 'One more weakness, a quiet one. When the count changes from 011 to 100, three bits flip, and not quite at the same instant.' },
      { say: 'For a moment the gates may see a wrong in-between count, like 111, and a lamp can flicker. That is a glitch. At one tick a second, unseen.' },
      { say: 'It matters when an output drives other circuits that react to a tiny pulse. The fix is to pass the outputs through flip-flops.' },
      {
        note: {
          prompt: 'Write your own results table with each test’s result, then the weakness you found and what you changed.',
          example: 'T1–T5 passed. Weakness: no all-red step. Change: added Q3 and an all-red step. T6 now added and passed.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a tested, improved design. Next lesson you finish it, document it, and learn to show it to an employer.' },
    ],
    recap: [
      'Run every test, record pass or fail with what you saw, and keep a results table with the version and date.',
      'Testing is not enough: review the design for safety gaps, like the missing all-red interval.',
      'After any change, rerun every old test and add a new one for the change.',
      'Gates can glitch when several bits change together. Registering outputs removes glitches.',
    ],
    words: [
      { term: 'results table', means: 'a record of each test, its expected result and what actually happened' },
      { term: 'all-red interval', means: 'a short time when every signal is red so the junction can clear' },
      { term: 'glitch', means: 'a brief wrong output while inputs are changing' },
      { term: 'regression test', means: 'running the old tests again after a change to be sure nothing broke' },
    ],
    homework: {
      deed: 'Run your tests, find a weakness and improve the controller',
      how: '1. Open your trafficlight_v1 circuit. 2. Run T1 to T5 and fill in a results table with the date. 3. Look at the handover from NS yellow to EW green and write what could go wrong on a real road. 4. Make the 16-step version with the all-red step (a fourth flip-flop and the new equations), saved as trafficlight_v2. 5. Add test T6 and run all six again. 6. Save the results table and the circuit.',
      link: 'https://circuitverse.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cpe201-16',
    title: 'Project: Finish It and Show It',
    minutes: 13,
    goals: [
      'Package a project so another person can understand it',
      'Write a résumé line for the project, honestly',
      'Tell the project’s story in a minute',
    ],
    steps: [
      {
        say: 'A finished project nobody can understand is not much use. Today we package yours, describe it, and use it to earn an interview or internship.',
        board: {
          title: 'CPE 201 · Lesson 16: Finish and show',
          lines: [
            'Package: spec, screenshot, tests, notes',
            'Describe: one honest résumé line',
            'Tell: a one-minute story',
            'Look ahead: what to learn next',
          ],
        },
      },
      { say: 'Start with the package. Put the files in one folder: your plan, the circuit file, a screenshot, the results table and a short README.' },
      {
        say: 'The README is the front door. A stranger should learn what it is, how to run it and what you learned within a minute.',
        board: {
          title: 'The first five lines of a README',
          lines: [
            'Name: Traffic-light controller (16 steps)',
            'What it does: two-way signals with an all-red step',
            'Built with: CircuitVerse, D flip-flops, gates',
            'How to run it: open the file, start the clock',
            'Tests: six checks, all pass (see results table)',
          ],
        },
      },
      { say: 'Add two more lines: the result, and what you would improve next. Employers like that last one. It shows you can judge your own work.' },
      { say: 'Take a clear screenshot of the circuit with every wire labeled, and one of the lamps at a few steps. A picture is often all a busy person sees.' },
      {
        check: {
          ask: 'Which belongs in a project README?',
          replies: ['Everything you ever tried, in order', 'What it is, how to run it, test results, next steps', 'Only the circuit file', 'A promise it has no bugs'],
          right: 1,
          why: 'A README answers a stranger’s questions quickly: what, how and does it work. A long history hides the point, and no project is bug-free, so promising it is not honest.',
        },
      },
      {
        say: 'Now the résumé line. A good one has an action verb, what you made, the tools and the proof. One or two lines, never a paragraph.',
        board: {
          title: 'A résumé line, built in parts',
          lines: [
            'Verb: Designed and simulated',
            'What: a 16-step traffic-light controller',
            'Tools: D flip-flops and logic gates in CircuitVerse',
            'Proof: wrote six tests; added an all-red step',
          ],
        },
      },
      { say: 'Be honest. You built it in a simulator, so say simulated. Never claim hardware you never touched. Interviewers ask follow-ups; honesty survives them.' },
      {
        check: {
          ask: 'Which résumé line is better?',
          replies: ['Worked on a traffic light project', 'Designed and simulated a traffic-light controller; wrote six tests', 'Expert in digital logic', 'Built real traffic lights'],
          right: 1,
          why: 'It begins with a verb, says what and with what, includes the proof of testing and is honest about simulation. The others are vague, an empty claim or untrue.',
        },
      },
      { say: 'Now the interview. Someone says, “Tell me about a project.” Use four beats: the goal, what you built, a problem you hit, and the result.' },
      {
        say: 'Your problem beat is the gap you found: no all-red step. “It passed my tests, then in review I saw a safety gap” is a strong story.',
        board: {
          title: 'The one-minute story',
          lines: [
            'Goal: a controller for two crossing roads',
            'Build: a counter and gates, in stages',
            'Problem: no all-red step; found it in review',
            'Fix and result: 16 steps, six tests, all pass',
          ],
        },
      },
      { say: 'Practice saying it out loud, twice. Time it. If it runs over a minute, cut a detail. Talking to a mirror feels silly and works well.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences, 18 to 45 words, that describe your traffic-light controller on a résumé. Start with a verb, name the tools, and include a number.',
          starter: 'Responsible for working on a traffic light project in school.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Names the circuit', uses: 'controller|counter|circuit|flip-flop' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids vague filler', lacks: 'responsible for|worked on|helped with' },
          ],
          hints: [
            'Begin with a verb such as Designed, Built or Simulated.',
            'Name the circuit and one tool, for example D flip-flops and gates in a simulator.',
            'Add a number: the steps, the tests, or the gates you used.',
          ],
          solution: 'Designed and simulated a 16-step traffic-light controller in CircuitVerse using D flip-flops and logic gates, wrote a six-test plan, and fixed a safety gap by adding an all-red interval.',
          review: 'The professor looks for a strong verb, honest wording about simulation, a concrete number and a result.',
          after: 'That line is short, true and specific. An interviewer can ask about any part of it.',
        },
      },
      { say: 'Where does it live? Keep it in a portfolio: a page or document with a link or screenshots. Many simulators can share a link to a project.' },
      {
        say: 'What next? You have the base for the follow-on classes in this room. Each one adds a layer on top of what you just built.',
        board: {
          title: 'Where this leads',
          lines: [
            'CPE 202: describe the same circuits in Verilog',
            'CPE 301: build a whole processor from them',
            'CPE 302: program a real microcontroller',
            'Free: the Nand2Tetris course builds a computer',
          ],
        },
      },
      {
        explain: {
          ask: 'Tell your project’s story in four or five sentences, as if answering an interviewer.',
          look: ['goal', 'built', 'problem', 'result'],
          model: 'I wanted a controller for two crossing roads. I built it in a simulator from a counter and gates, one stage at a time. In review I found no all-red step between phases, so I added one. It now runs 16 steps and passes six tests.',
        },
      },
      { pause: PAUSE },
      { say: 'You started the term with ones and zeros. You are finishing it with a tested design you can show anyone. That is a real skill, and it is yours.' },
    ],
    recap: [
      'Package a project with a README, a screenshot, a plan, a results table and next steps.',
      'A résumé line has an action verb, what you made, the tools and a proof, and it stays honest about simulation.',
      'Tell the story in four beats: goal, build, a problem you found, and the result.',
      'This class leads to Verilog and FPGAs, computer architecture and embedded systems.',
    ],
    words: [
      { term: 'README', means: 'a short file at the front of a project that explains what it is and how to use it' },
      { term: 'portfolio', means: 'a collection of your work to show someone, such as screenshots and links' },
      { term: 'résumé bullet', means: 'a one-line description of an accomplishment on a résumé' },
      { term: 'action verb', means: 'a strong first word like designed, built or tested that starts a résumé line' },
    ],
    homework: {
      deed: 'Package the controller: README, résumé line and a one-minute story',
      how: '1. Make a folder with your plan, the final circuit file, a labeled screenshot and the results table. 2. Write a README of seven lines: name, what it does, tools, how to run it, tests, result and one next improvement. 3. Write one résumé line using the pattern from class. 4. Practice the one-minute story aloud twice, then record it on your phone once. 5. Show the folder and the line to one person and note their question. Keep it all.',
      link: 'https://www.nand2tetris.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A byte reads 1100 1010 in binary. What is it in hexadecimal?',
    replies: ['0xCA', '0xAC', '0xC5', '0x1CA'],
    right: 0,
    why: 'Split into nibbles: 1100 is C (twelve) and 1010 is A (ten). So 0xCA, which is 12 × 16 + 10 = 202 in decimal.',
  },
  {
    ask: 'In binary, what is 0110 + 0111?',
    replies: ['1010', '1011', '1111', '1101'],
    right: 3,
    why: '6 + 7 = 13, and 13 is 8 + 4 + 1 = 1101. Check the columns: 0+1 = 1; 1+1 = 0 carry 1; 1+1+1 = 1 carry 1; 0+0+1 = 1.',
  },
  {
    ask: 'A buzzer should sound when the door is open AND the alarm is armed. Which gate fits, with open = 1 and armed = 1 as the sounding case?',
    replies: ['XOR', 'OR', 'AND', 'NOR'],
    right: 2,
    why: 'AND is high only when both inputs are high. OR would sound with the door open and the alarm off, and XOR would go silent when both are true.',
  },
  {
    ask: "Using De Morgan's law, which expression equals (A + B)'?",
    replies: ["A' + B'", "A'B'", "A'B", "AB'"],
    right: 1,
    why: "Break the bar and change the sign: (A + B)' = A'B'. A NOR gate, NOT of an OR, is therefore an AND of the inverted inputs.",
  },
  {
    ask: "Simplify Y = AB + AB' + A'B.",
    replies: ["A'B'", 'AB', 'A + B', "A + B'"],
    right: 2,
    why: "AB + AB' = A(B + B') = A. Then A + A'B = A + B, by the law from lesson 2. Check: Y is 0 only when A and B are both 0, which is exactly A + B.",
  },
  {
    ask: 'On a K-map, you circle a rectangle of eight 1s on a four-variable map. How many variables does its term have?',
    replies: ['Four', 'Three', 'Two', 'One'],
    right: 3,
    why: 'A four-variable map has 16 cells. Each doubling of a group drops one variable: 1 cell keeps 4, 2 cells keep 3, 4 keep 2, and 8 cells keep just 1.',
  },
  {
    ask: 'A full adder receives A = 1, B = 1 and Cin = 0. What are Sum and Cout?',
    replies: ['Sum 1, Cout 1', 'Sum 1, Cout 0', 'Sum 0, Cout 1', 'Sum 0, Cout 0'],
    right: 2,
    why: '1 + 1 + 0 = 2, which is binary 10. The low digit, the Sum, is 0 and the high digit, the carry out, is 1.',
  },
  {
    ask: 'How many select wires does a 16-to-1 multiplexer need?',
    replies: ['2', '4', '8', '16'],
    right: 1,
    why: 'n select wires choose among 2ⁿ inputs. 2⁴ = 16, so it needs four.',
  },
  {
    ask: 'A 4-bit adder adds 1001 and 1000 as unsigned numbers (9 + 8). What do the sum lamps and the carry-out show?',
    replies: ['Sum 0001, carry-out 1', 'Sum 1111, carry-out 0', 'Sum 0001, carry-out 0', 'Sum 1000, carry-out 1'],
    right: 0,
    why: '9 + 8 = 17, which needs five bits: 1 0001. The four sum bits show 0001, and the carry-out holds the fifth bit.',
  },
  {
    ask: 'A D flip-flop has Q = 0. D goes to 1 and stays there, but no clock edge has arrived yet. What is Q?',
    replies: ['1, as soon as D changes', '0, it waits for the clock edge', 'Unknown, it is in the forbidden state', 'It flips back and forth'],
    right: 1,
    why: 'A flip-flop only captures D at the rising clock edge. Until the edge arrives, Q holds its old value. A latch might follow D, but a flip-flop does not.',
  },
  {
    ask: 'A signed 8-bit byte holds 0xF0. What decimal number is that?',
    replies: ['−16', '240', '−15', '−240'],
    right: 0,
    why: '0xF0 is 1111 0000. The sign bit is on, so subtract 256 from the unsigned value 240: 240 − 256 = −16. Flipping and adding 1 gives 0000 1111 + 1 = 16, confirming it.',
  },
  {
    ask: 'In signed 8-bit arithmetic you add +80 and +80. What do the sum bits show?',
    replies: ['+160', '−96', '−160', '0'],
    right: 1,
    why: '160 is above the +127 limit, so it wraps: 160 − 256 = −96. Two positives gave a negative result, the sign of signed overflow.',
  },
  {
    ask: 'On a four-variable K-map, which group size is NOT allowed?',
    replies: ['Two cells', 'Four cells wrapping across the corners', 'Eight cells', 'Three cells'],
    right: 3,
    why: 'Groups must be 1, 2, 4, 8 or 16 cells, powers of two, so that a whole variable drops out each time. Three cells cannot do that. The wrapped corners are legal.',
  },
  {
    ask: 'A counter must have 12 different states. What is the smallest number of flip-flops?',
    replies: ['3', '12', '4', '6'],
    right: 2,
    why: 'n flip-flops hold 2ⁿ states. 2³ = 8 is too few and 2⁴ = 16 is enough, so you need 4. Four flip-flops leave 4 states unused, which must be checked.',
  },
  {
    ask: 'A design needs 11 two-input AND gates. Each 74HC08 holds four. How many packages do you buy?',
    replies: ['3', '2', '4', '11'],
    right: 0,
    why: '11 ÷ 4 = 2.75. Two chips give only 8 gates, so round up to 3, which gives 12 gates with one spare.',
  },
  {
    ask: 'A breadboard counter shows 0000 and never changes. Which check comes first?',
    replies: ['Rewrite the gate equations', 'Whether power reaches the chip, then the clock', 'Replace every chip', 'Slow the clock to 1 Hz'],
    right: 1,
    why: 'Check the cheap, likely things first: power, then clock, then reset. Rewriting equations or replacing chips is guessing, and it can create new faults.',
  },
  {
    ask: 'Clock-to-Q is 2 ns, the slowest logic is 12 ns and setup is 1 ns. What is the highest clock frequency?',
    replies: ['500 MHz', '83 MHz', 'About 67 MHz', '15 MHz'],
    right: 2,
    why: 'The shortest period is 2 + 12 + 1 = 15 ns. The frequency is 1 ÷ 15 ns, about 67 MHz. Leaving out the flip-flop delays gives the too-high 83 MHz.',
  },
  {
    ask: 'A pushbutton feeds a counter. One press often counts as several. What is the cause and the fix?',
    replies: ['A slow clock; speed it up', 'Too little power; add a capacitor to the chip', 'A wrong equation; redo the K-map', 'Switch bounce; debounce the button'],
    right: 3,
    why: 'A mechanical switch’s contacts bounce for a few milliseconds, making many edges. Debounce it with a latch, an RC filter and Schmitt trigger, or by ignoring changes briefly.',
  },
  {
    ask: 'A signal is named enable_n and the part should be enabled. What level do you drive?',
    replies: ['Low, 0', 'High, 1', 'A fast pulse', 'It does not matter'],
    right: 0,
    why: 'The _n suffix marks an active-low signal: it acts when it is 0. Driving it high turns the feature off, the classic backwards-wiring mistake.',
  },
  {
    ask: 'Why does a traffic-signal design add an all-red interval between one road’s yellow and the other’s green?',
    replies: ['To save power', 'To let the counter reset', 'So vehicles still in the junction can clear it', 'To make the cycle a power of two'],
    right: 2,
    why: 'A car that entered on the yellow may still be crossing. With both roads red for a moment, the junction empties before cross traffic starts. It is a safety step, not a convenience.',
  },
];
