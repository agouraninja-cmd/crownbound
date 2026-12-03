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
];
