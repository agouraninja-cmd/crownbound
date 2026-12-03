// CPE 202 — Digital Design with Verilog & FPGAs. Professor Tomasz Wieczorek, the
// Logic Loft (the Coilworks, Coppercrown). Hardware written as code: a first
// Verilog module, the testbench that proves it, clocks and registers, and state
// machines with the timing that decides whether they run on a real FPGA. The
// slate runs JavaScript only, so the Verilog is taught on the board, at the
// stations and by problems, and the one slate exercise models what a testbench
// does. Stations: 0 the demonstration table (the synthesizer's schematic, the
// simulator's waveforms), 1 the logic bench (Dalia's FPGA board), 2 the glass
// processor (Henryk's lever: one pull is one rising clock edge). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cpe202-1',
    title: 'Hardware in Code: Your First Verilog Module',
    minutes: 14,
    goals: [
      'Write a Verilog module with ports and assign statements',
      'Read Verilog literals, operators and buses',
      'Explain the difference between simulation and synthesis',
    ],
    steps: [
      {
        say: "Welcome back to the Logic Loft. Last class you drew gates. Today you write them, and a computer builds the circuit from your text.",
        board: {
          title: 'CPE 202 · Lesson 1: First Verilog module',
          lines: [
            'Verilog: describe hardware as text',
            'Modules, ports and wires',
            'assign: logic that is always on',
            'Not a program: nothing runs in order',
          ],
        },
      },
      { say: 'A real chip has billions of gates, and nobody draws them by hand. Engineers describe them in a hardware description language, an HDL. Verilog is one.' },
      { say: 'The other is VHDL. SystemVerilog is Verilog with more features added. What you learn here carries straight over.' },
      { say: 'Here is the biggest trap for programmers. A program is a list of steps. A Verilog design is a list of parts and wires, and all of it exists at once.' },
      {
        say: 'Here is the smallest useful module: an AND gate. It has a name, ports, and one line that says what the output is.',
        board: {
          title: 'A module: the AND gate',
          code: `module and2 (
  input  a,
  input  b,
  output y
);
  assign y = a & b;
endmodule`,
          lines: [
            'A module is a block with a name and ports',
            'assign wires an output to a formula, always',
          ],
        },
      },
      { say: 'Read it: a module called and2, with input ports a and b and an output port y. The assign says y is a AND b. Not once. Always. Change a, and y follows.' },
      {
        say: 'Verilog has the operators you know from the gates, and a way to write numbers of a stated width.',
        board: {
          title: 'Operators, literals and buses',
          lines: [
            '&  AND     |  OR     ^  XOR     ~  NOT',
            "4'b1010: 4 bits, binary 1010 (decimal 10)",
            "8'hFF: 8 bits, hex FF · 4'd9: 4 bits, decimal 9",
            'wire [3:0] x;   a 4-bit bus: x[3] top bit, x[0] lowest',
            '{a, b} joins signals · {2{a}} repeats a twice',
          ],
        },
      },
      {
        check: {
          ask: "What does 4'b0110 & 4'b0011 give? The & works bit by bit.",
          replies: ["4'b0111", "4'b0010", "4'b0101", "4'b0011"],
          right: 1,
          why: "AND each pair of bits: 0&0, 1&0, 1&1, 0&1 gives 0010. OR would give 0111, and XOR would give 0101.",
        },
      },
      {
        say: 'Now the half adder from last class. The sum is an XOR and the carry is an AND. Two assigns, side by side, both always on.',
        board: {
          title: 'The half adder',
          code: `module half_adder (
  input  a, b,
  output sum, carry
);
  assign sum   = a ^ b;
  assign carry = a & b;
endmodule`,
          lines: [
            'The order of the assign lines does not matter',
            'They are gates on a bench, not steps in a list',
          ],
        },
      },
      { say: "A choice between two signals uses the question-mark operator: assign y = sel ? b : a. If sel is 1, y is b. In hardware that is a mux, not a branch." },
      {
        say: 'Modules can contain other modules. This full adder is two half adders and an OR gate: the diagram from last class, written as text.',
        board: {
          title: 'A module built from modules',
          code: `module full_adder (input a, b, cin,
                   output sum, cout);
  wire s1, c1, c2;
  half_adder h1 (.a(a), .b(b),
                 .sum(s1), .carry(c1));
  half_adder h2 (.a(s1), .b(cin),
                 .sum(sum), .carry(c2));
  assign cout = c1 | c2;
endmodule`,
          lines: ['.port(signal): connect by name, never by position'],
        },
      },
      { say: 'In .a(s1), the dot names a port of half_adder and the parentheses name the wire plugged into it. Connect by name: order mistakes are silent bugs.' },
      { say: 'You can also describe what you want and let the tool choose how: assign {cout, sum} = a + b + cin. With 4-bit buses, that builds an adder for you.' },
      {
        say: 'Your text has two jobs. A simulator runs it on a computer so you can watch signals. A synthesizer turns it into gates and wires for a chip.',
        board: {
          title: 'Simulation and synthesis',
          lines: [
            'Simulation: run the text, watch the signals',
            'Synthesis: turn the text into gates and wires',
            'Some Verilog is for simulation only, like $display',
            'Free tools: Icarus Verilog, GTKWave, Yosys',
            'In a browser: EDA Playground',
          ],
        },
      },
      {
        check: {
          ask: "A module holds `assign x = a & b;` and then `assign y = x | c;`. You swap the two lines. What happens to the circuit?",
          replies: ['y now uses an old x, so it breaks', 'The tool reports an error', 'Nothing: it is the same circuit', 'y is delayed by one clock'],
          right: 2,
          why: 'Assign statements describe wires that are always connected. Their order on the page is like the order you draw gates on paper: no effect at all.',
        },
      },
      {
        lab: {
          title: 'What the synthesizer draws',
          at: 0,
          intro: 'Come to the demonstration table. We feed a module to the synthesizer and look at the gates it draws.',
          steps: [
            {
              do: 'Load the half adder and press Synthesize',
              see: 'A schematic appears: an XOR gate and an AND gate, both fed by inputs a and b. The XOR drives sum and the AND drives carry. It is the diagram from last class.',
            },
            {
              do: 'Change a ^ b to a | b and press again',
              ask: 'What changes in the schematic?',
              replies: ['The XOR becomes an OR gate', 'Nothing: it is the same circuit', 'A flip-flop appears'],
              right: 0,
              why: 'The tool draws what you describe. A different operator means a different gate. Nothing in the text asks for memory, so no flip-flop appears.',
            },
            {
              do: 'Load assign y = sel ? b : a; and synthesize',
              see: 'One 2-to-1 multiplexer: a and b on the data inputs, sel on the select line. The question mark became a mux, not a jump.',
            },
            {
              do: 'Assign y twice, once with & and once with |',
              see: 'The synthesizer stops with a multiple-driver error. Two gates pushing one wire would short-circuit. In a simulator the wire would show X, unknown, when they disagree.',
            },
          ],
          record: 'In your own words: what is the difference between a program and a Verilog module?',
          after: 'You describe, and the tool builds. Keep that picture: a drawing you can type.',
        },
      },
      {
        solve: {
          title: 'Join two buses',
          prompt: "Signals a = 2'b10 and b = 2'b01. A module says `assign y = {a, b};` where y is 4 bits. What decimal value is y? (Bits in braces are joined, first one on the left.)",
          answer: 9,
          unit: 'decimal',
          hints: [
            '{a, b} puts the bits of a first, then the bits of b: 10 followed by 01.',
            'That makes the 4-bit number 1001. The places are 8, 4, 2, 1.',
          ],
          solution: "{a, b} joins 10 and 01 into 1001. As a binary number that is 8 + 1 = 9. (The other order, {b, a}, would give 0110, which is 6.)",
          after: 'Joining and slicing buses is something you do constantly in Verilog.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can you shuffle the order of the assign statements in a module without changing the circuit?',
          look: ['always', 'wires', 'at once', 'gates'],
          model: 'Each assign describes a connection that always exists, like a gate on a bench. Nothing runs line by line, so the order on the page means nothing. The circuit is whatever gets wired together.',
        },
      },
      { pause: PAUSE },
      { say: 'You can describe a circuit. Next: how to prove it works before it costs you anything to be wrong.' },
    ],
    recap: [
      'A Verilog module has a name, ports (input, output) and logic. An assign is a connection that is always live.',
      "Literals state a width: 4'b1010 is four bits, binary; 8'hFF is eight bits, hex. {a, b} joins buses.",
      'Modules contain modules. Connect their ports by name, as in .a(s1).',
      'Simulation runs your text to watch signals. Synthesis turns it into gates for a chip.',
    ],
    words: [
      { term: 'Verilog', means: 'a hardware description language: you write text that describes a circuit' },
      { term: 'module', means: 'a named block of hardware with ports, the unit of a Verilog design' },
      { term: 'port', means: 'an input or output of a module, like a pin' },
      { term: 'assign', means: 'a continuous connection: the output is always the given formula of its inputs' },
      { term: 'bus', means: 'a group of wires carried together, written like [3:0]' },
      { term: 'simulation', means: 'running a design on a computer to watch how it behaves' },
      { term: 'synthesis', means: 'turning a description into gates and wires' },
    ],
    homework: {
      deed: 'Write and simulate a Verilog mux in your browser',
      how: "Open EDA Playground (free; pick Icarus Verilog and tick EPWave). Write a 2-to-1 mux: module mux2 with inputs a, b, sel and output y, and assign y = sel ? b : a. Paste in a short testbench from the site's examples, or just change the inputs by hand. Run it and screenshot the waveform.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cpe202-2',
    title: 'Testbenches: Simulating Before You Build',
    minutes: 14,
    goals: [
      'Write the skeleton of a Verilog testbench',
      'Read a waveform, including an unknown X',
      'Choose between exhaustive and corner-case testing',
    ],
    steps: [
      {
        say: 'A circuit you have not tested is a circuit with bugs you have not found. In hardware, finding them late is very expensive. So we test in simulation.',
        board: {
          title: 'CPE 202 · Lesson 2: Testbenches',
          lines: [
            'A testbench drives a design and checks it',
            'Time in a simulation: #10, timescale',
            'Waveforms, X values and self-checking',
            'How many cases is enough?',
          ],
        },
      },
      { say: 'You cannot pause a chip and print a variable. On a board a bug is just a lamp misbehaving, and you must guess why. A simulator shows every wire.' },
      { say: 'A testbench is a Verilog module with no ports. Inside it, you place your design, drive its inputs and watch its outputs. It never becomes hardware.' },
      {
        say: 'Here is a testbench for the AND gate. The design under test is called the DUT. Notice reg for what we drive and wire for what the DUT drives.',
        board: {
          title: 'A testbench skeleton',
          code: `\`timescale 1ns/1ps
module tb;
  reg a, b;
  wire y;
  and2 dut (.a(a), .b(b), .y(y));
  initial begin
    a = 0; b = 0; #10;
    a = 1;        #10;
    b = 1;        #10;
    $finish;
  end
endmodule`,
        },
      },
      { say: 'An initial block runs once, from time zero, line by line. #10 means wait ten time units. Here the rules flip: a testbench acts like a script.' },
      { say: 'The timescale line says one unit is one nanosecond, with a precision of one picosecond. Simulated time is not wall-clock time.' },
      {
        say: 'To see what happened, print it. To catch mistakes while you are asleep, check it. Good testbenches check themselves.',
        board: {
          title: 'Looking and checking',
          lines: [
            '$display("y=%b", y);   prints once, when it runs',
            '$monitor(...);         prints whenever a value changes',
            'Self-check: compare the output with the expected value',
            'if (y !== 1\'b0) $display("FAIL");',
            '!== catches X and Z; != can let them slip by',
          ],
        },
      },
      { say: 'For pictures, the simulator can dump every signal to a VCD file with $dumpfile and $dumpvars. A viewer like GTKWave draws them as timing diagrams.' },
      { say: 'Reading a waveform is a skill. Find the clock first. Then pick one signal that looks wrong, and trace it back to the edge where it first went wrong.' },
      { say: 'Before a reg is ever assigned it holds X, meaning unknown. If a wire stays X, you forgot to drive something. Viewers often draw X in red.' },
      {
        check: {
          ask: 'In simulation, a design output q stays X for the entire run. Which is the most likely cause?',
          replies: ['The clock is too fast', 'The design is too large', 'The simulator is out of date', 'An input or register was never given a value'],
          right: 3,
          why: 'X means unknown, not zero. Anything that depends on a signal nobody has driven stays unknown. Look for a missing initial value, a missing reset or an unconnected port.',
        },
      },
      {
        say: 'How many tests are enough? For a small design, all of them. Loop over every input, with a for loop on an integer: for (i = 0; i < 16; i = i + 1).',
        board: {
          title: 'How much to test',
          lines: [
            'n input bits means 2ⁿ cases',
            '4-bit + 4-bit adder: 2⁸ = 256 cases. Try them all.',
            '32-bit + 32-bit adder: 2⁶⁴ cases. Impossible.',
            'So test corners: 0, 1, the maximum, long carries',
            'Add random tests, and check each answer by itself',
          ],
        },
      },
      {
        check: {
          ask: 'A 4-bit adder has a, b and a carry-in. That is 9 input bits. How many input combinations does an exhaustive test cover?',
          replies: ['9', '81', '512', '1,024'],
          right: 2,
          why: 'Each input bit doubles the cases: 2⁹ = 512. A simulator runs 512 cases in a blink. Squaring 9 or multiplying 9 by something is the usual slip.',
        },
      },
      {
        lab: {
          title: 'Reading a waveform',
          at: 0,
          intro: 'Come to the demonstration table. The simulator wall is running the AND gate testbench. Let us read what it drew.',
          steps: [
            {
              do: 'Run the AND gate testbench',
              see: 'Three lines appear against a time ruler in nanoseconds. At 0: a=0, b=0, y=0. At 10 ns, a rises and y stays low. At 20 ns, b rises, and then y rises too.',
            },
            {
              do: 'Read the waveform at 15 ns',
              ask: 'At t = 15 ns, what are a, b and y?',
              replies: ['a=1, b=0, y=0', 'a=1, b=1, y=1', 'a=0, b=0, y=0'],
              right: 0,
              why: 'a went high at 10 ns and b does not rise until 20 ns. An AND needs both, so y is still 0 at 15 ns.',
            },
            {
              do: 'Break the design: use | instead of &',
              see: 'The waveform is different: y now rises at 10 ns, when only a is high. A self-checking testbench would print FAIL at that moment. A tired eye might miss it.',
            },
            {
              do: 'Remove a = 0; b = 0; but keep the #10; after them',
              ask: 'y shows X (red) at 15 ns even though a is 1. Why?',
              replies: ['b is still X, and 1 AND X is X', 'AND gates need time to settle', 'y needs a clock to start'],
              right: 0,
              why: 'With b unknown, the AND cannot tell if the answer is 0 or 1, so it is X. Had a been 0 the answer would be 0 whatever b was.',
            },
          ],
          record: 'In your own words: what can a self-checking testbench do that watching a waveform cannot?',
          after: 'Eyes find strange things. Checks find wrong things, every time you run, forever.',
        },
      },
      {
        code: {
          title: 'Test every case',
          kind: 'js',
          prompt: 'A testbench tries inputs and compares the output with the expected value. Write `findFailures(design)` that tries every `a` and every `b` from 0 to 15, in that order (`a` in the outer loop). The expected answer is `(a + b) & 15`, a 4-bit sum. Return a list of `[a, b]` pairs where the design is wrong.',
          starter: `// the design under test: a correct 4-bit adder
function good(a, b) {
  return (a + b) & 15;
}

// a buggy copy: bit 2 of the answer is stuck at 0
function stuck(a, b) {
  return (a + b) & 11;
}

function findFailures(design) {
  const failures = [];
  // try every a and every b from 0 to 15
  // if design(a, b) differs from (a + b) & 15, push [a, b]
  return failures;
}

console.log(findFailures(stuck).length);`,
          tests: [
            { name: 'a correct design has no failures', run: 'findFailures(good).length', expect: 0 },
            { name: 'the stuck bit fails 128 of 256 cases', run: 'findFailures(stuck).length', expect: 128 },
            { name: 'the first failure is a = 0, b = 4', run: 'findFailures(stuck)[0]', expect: [0, 4] },
            { name: 'the next one is a = 0, b = 5', run: 'findFailures(stuck)[1]', expect: [0, 5] },
          ],
          hints: [
            'Use two loops, one inside the other: `for (let a = 0; a < 16; a++) { for (let b = 0; b < 16; b++) { … } }`',
            'Inside, ask `if (design(a, b) !== ((a + b) & 15))`. Pay attention to the brackets.',
            'When it is wrong, record it: `failures.push([a, b]);`',
          ],
          solution: `function good(a, b) {
  return (a + b) & 15;
}

function stuck(a, b) {
  return (a + b) & 11;
}

function findFailures(design) {
  const failures = [];
  for (let a = 0; a < 16; a++) {
    for (let b = 0; b < 16; b++) {
      if (design(a, b) !== ((a + b) & 15)) {
        failures.push([a, b]);
      }
    }
  }
  return failures;
}`,
          after: 'That is exhaustive testing. A Verilog testbench does the same with loops, signals and #10 delays.',
        },
      },
      {
        solve: {
          title: 'A clock for the testbench',
          prompt: 'A testbench makes a clock with `initial clk = 0;` and `always #5 clk = ~clk;`, under `timescale 1ns/1ps`. What is the clock frequency, in MHz?',
          answer: 100,
          unit: 'MHz',
          hints: [
            'The clock flips every 5 ns. It takes two flips, one up and one down, to make a full period.',
            'So the period is 10 ns. Frequency is 1 ÷ period: 1 ÷ 10 ns = 0.1 GHz.',
          ],
          solution: 'clk flips every 5 ns, so one full cycle (high, then low) is 10 ns. Frequency = 1 ÷ 10 ns = 100,000,000 Hz = 100 MHz.',
          after: 'Almost every clocked testbench starts with that one-line clock generator.',
        },
      },
      {
        note: {
          prompt: 'For a design you could build, list what its testbench must do, in order, and one corner case you would be sure to test.',
          example: 'Adder testbench: 1. place the DUT. 2. try a few hand-picked sums. 3. loop over all inputs. 4. print FAIL on any wrong sum. Corner case: 15 + 1, a carry out.',
        },
      },
      { pause: PAUSE },
      { say: 'So far the circuits have been pure logic. The next one has memory: a clock and registers, which is where real designs live.' },
    ],
    recap: [
      'A testbench is a module with no ports: it places the DUT, drives its inputs and checks its outputs.',
      'An initial block runs once, in order. #10 waits ten time units, set by the timescale.',
      'Unassigned values are X (unknown). A wire stuck at X means something was never driven.',
      'Test every case when there are few inputs. For wide designs, test corners and random cases.',
    ],
    words: [
      { term: 'testbench', means: 'a Verilog module with no ports that drives a design and checks its outputs in simulation' },
      { term: 'DUT', means: 'design under test: the module a testbench is checking' },
      { term: 'waveform', means: 'a picture of signals changing over time' },
      { term: 'X', means: 'an unknown value in simulation, such as a register nobody has assigned yet' },
      { term: 'self-checking', means: 'a testbench that compares outputs with expected values and reports failures itself' },
      { term: 'corner case', means: 'an extreme input, like zero or the largest number, where bugs tend to hide' },
    ],
    homework: {
      deed: 'Write a testbench for your mux and make it check itself',
      how: "On EDA Playground, take the 2-to-1 mux from last time. Write a testbench that loops over all eight combinations of a, b and sel, computes the expected output with the same ? : rule, and prints FAIL if y differs. Then deliberately break the mux and make sure your testbench catches it.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cpe202-3',
    title: 'Clocks, Registers and Sequential Logic',
    minutes: 14,
    goals: [
      'Write a clocked register with a reset in Verilog',
      'Tell nonblocking from blocking assignment',
      'Spot the code that builds a latch by accident',
    ],
    steps: [
      {
        say: 'Until now every circuit forgot. Today you add memory. In Verilog you ask for it with a pattern, and the tool builds flip-flops from it.',
        board: {
          title: 'CPE 202 · Lesson 3: Clocks and registers',
          lines: [
            'always @(posedge clk): code that wakes on an edge',
            'Nonblocking <= for registers',
            'Reset, counters and shift registers',
            'Latches: the bug you never meant to write',
          ],
        },
      },
      {
        say: 'Here is a D flip-flop. At every rising edge of clk, copy d into q. Between edges it does nothing. That one block is a register bit.',
        board: {
          title: 'A D flip-flop',
          code: `module dff (
  input      clk, d,
  output reg q
);
  always @(posedge clk)
    q <= d;
endmodule`,
          lines: [
            'reg means the signal is assigned inside an always block',
            'It does not always mean a register: the pattern decides',
          ],
        },
      },
      { say: 'The word reg is a leftover of history. A reg assigned in a clocked block becomes flip-flops. In a combinational block it becomes plain gates.' },
      {
        say: 'So there are two kinds of always block, and a different style for each. Mixing the styles is the most common beginner mistake.',
        board: {
          title: 'Two styles of always',
          lines: [
            'Clocked: always @(posedge clk), use <=  → flip-flops',
            'Combinational: always @(*), use =  → plain gates',
            'In a combinational block, assign in every branch',
            'Skip a branch and the tool builds a latch',
          ],
        },
      },
      { say: 'Why a latch? Take always @(*) if (sel) y = b; with no else. When sel is 0, y must keep its old value. That is memory, so the tool adds a latch.' },
      {
        say: 'Now a 4-bit counter with a reset. The reset is checked only at the clock edge. That is a synchronous reset.',
        board: {
          title: 'A counter with reset',
          code: `module counter (
  input            clk, rst,
  output reg [3:0] count
);
  always @(posedge clk) begin
    if (rst) count <= 4'd0;
    else     count <= count + 1;
  end
endmodule`,
          lines: [
            'rst forces a known starting value of 0',
            'After 15 it wraps to 0: four bits hold 0 to 15',
          ],
        },
      },
      { say: 'A reset starts a design in a known state. Without it, count begins as X in simulation. Some FPGAs preset registers, but write a reset anyway.' },
      {
        check: {
          ask: 'The counter above is at 15 (1111) on a clock edge and rst is 0. What is count after the edge?',
          replies: ['16', '0', '15, because it is the largest', 'X, because it overflowed'],
          right: 1,
          why: 'count + 1 is 10000, but the register has only four bits, so the top bit is lost and it wraps to 0000. Four flip-flops hold 16 values.',
        },
      },
      {
        say: 'Now the strange symbol. In a clocked block, use <=, a nonblocking assignment. Every right-hand side is read first, then all updates happen together.',
        board: {
          title: 'Nonblocking and blocking',
          lines: [
            'Nonblocking <=: read everything, then update all at once',
            'Blocking =: update now, then go to the next line',
            'q1 <= d; q2 <= q1;   two flip-flops in a chain',
            'q1 = d; q2 = q1;     q2 gets the NEW q1: really one',
          ],
        },
      },
      { say: 'That is how real flip-flops behave. On the same edge, they all sample their inputs, then they all change. Nonblocking assignment matches the hardware.' },
      {
        check: {
          ask: 'Before an edge, q1 = 0 and q2 = 0, and d = 1. The block is q1 <= d; q2 <= q1; What are q1 and q2 after the edge?',
          replies: ['q1 = 1, q2 = 1', 'q1 = 1, q2 = 0', 'q1 = 0, q2 = 0', 'q1 = 0, q2 = 1'],
          right: 1,
          why: 'Both right-hand sides are read before any update. q1 takes d = 1, while q2 takes the OLD q1, which is 0. It takes another edge for the 1 to reach q2.',
        },
      },
      {
        say: 'Chain flip-flops and you get a shift register. Each edge, every bit moves one place and a new bit enters. Serial data becomes parallel.',
        board: {
          title: 'A 4-bit shift register',
          code: `always @(posedge clk)
  q <= {q[2:0], din};`,
          lines: [
            'Each edge: the top bit drops, din enters at the right',
            'It remembers the last four values of din',
          ],
        },
      },
      { say: 'One more habit. To make a register hold its value on some cycles, add an enable: if (en) q <= d. Do not gate the clock itself. Use enables.' },
      {
        check: {
          ask: 'Which code builds a latch by accident, because a branch is missing?',
          replies: ['always @(*) if (en) y = a;', 'always @(*) if (en) y = a; else y = 0;', 'always @(posedge clk) y <= a;', 'assign y = en ? a : 1\'b0;'],
          right: 0,
          why: 'With no else, y must hold its old value when en is 0, and holding is memory. The other three always give y a value, or are proper clocked registers.',
        },
      },
      {
        lab: {
          title: 'Swapping two registers',
          at: 2,
          intro: 'Come to the glass processor. Henryk has two registers loaded: A holds 3 and B holds 5. His lever makes one clock edge.',
          steps: [
            {
              do: 'Pull with a <= b; b <= a;',
              see: 'Click. Both rows of lamps change at once: A shows 5 and B shows 3. They swapped. Each register read the other’s old value, then both updated.',
            },
            {
              do: 'Reset to A=3, B=5, then pull with a = b; b = a;',
              ask: 'The assignments are blocking this time. What do A and B show after one pull?',
              replies: ['A = 5, B = 3', 'A = 5, B = 5', 'A = 3, B = 3'],
              right: 1,
              why: 'a = b updates A to 5 right away. Then b = a copies the new A, which is already 5. Both end at 5: the old value of A is lost.',
            },
            {
              do: 'Switch the inputs between pulls',
              see: 'Henryk flips a switch feeding register A. Nothing happens. The lamps move only on the lever, so you can reason about a design one clock cycle at a time.',
            },
            {
              do: 'Pull seventeen times on a 4-bit counter from 0',
              ask: 'The counter starts at 0000. What does it show after 17 pulls?',
              replies: ['1', '17', '0'],
              right: 0,
              why: 'A 4-bit counter wraps every 16 edges. After 16 pulls it is back at 0; the 17th takes it to 1. That is 17 mod 16.',
            },
          ],
          record: 'In your own words: why does nonblocking assignment swap two registers correctly?',
          after: 'Every register in a chip lives by that rule: read together, change together, on the edge.',
        },
      },
      {
        solve: {
          title: 'Fill a shift register',
          prompt: "A 4-bit shift register starts at 0000 and runs `q <= {q[2:0], din};`. The input din is 1, then 0, then 1 on three rising edges. What decimal value does q hold after the third edge?",
          answer: 5,
          unit: 'decimal',
          hints: [
            'Each edge drops the top bit and pushes din in at the right. After edge 1, q is 0001.',
            'After edge 2: 0010. After edge 3: 0101. Read it as binary.',
          ],
          solution: 'Edge 1: 0000 → 0001. Edge 2 (din 0): 0001 → 0010. Edge 3 (din 1): 0010 → 0101. 0101 in binary is 4 + 1 = 5.',
          after: 'The newest bit is on the right. The oldest is on the left, ready to fall off the end.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a clocked block use <= while a combinational block uses = ?',
          look: ['edge', 'at once', 'nonblocking', 'immediately'],
          model: 'In a clocked block, every register samples its input at the edge and then changes together, which is what <= does. A combinational block has no edge: gates update immediately, so blocking = in order fits.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have registers. Put logic between them and you have a machine with a sense of its own state. That is next.' },
    ],
    recap: [
      'always @(posedge clk) with <= builds flip-flops. always @(*) with = builds gates.',
      'Nonblocking assignments read every right-hand side first, then update together, like real flip-flops.',
      'A combinational block that skips a branch builds a latch. Assign in every branch.',
      'A synchronous reset sets a known value at a clock edge. An n-bit counter wraps after 2ⁿ counts.',
    ],
    words: [
      { term: 'always block', means: 'Verilog code that runs whenever the signals in its @(...) list change' },
      { term: 'posedge', means: 'the rising edge of a signal, when it goes from 0 to 1' },
      { term: 'nonblocking assignment', means: 'the <= operator: all right-hand sides are read, then all updates happen together' },
      { term: 'blocking assignment', means: 'the = operator: the update happens immediately, before the next line runs' },
      { term: 'reset', means: 'a signal that forces a register to a known starting value' },
      { term: 'shift register', means: 'flip-flops in a chain that move each bit one place on every clock edge' },
      { term: 'latch', means: 'a level-sensitive memory; in Verilog, often built by accident when a branch is missing' },
    ],
    homework: {
      deed: 'Simulate a counter with a reset in EDA Playground',
      how: "On EDA Playground, enter the 4-bit counter from today with a clock generator (always #5 clk = ~clk;) in your testbench. Start with rst = 1 for two clock cycles, then drop it, and run for 20 cycles. Screenshot the waveform and circle the place where count wraps from 15 to 0.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cpe202-4',
    title: 'State Machines and Timing on a Real FPGA',
    minutes: 14,
    goals: [
      'Write a state machine in three parts in Verilog',
      'Work out the fastest clock a design can use',
      'Describe the path from Verilog to a programmed FPGA',
    ],
    steps: [
      {
        say: 'The last step: build a machine that remembers where it is, check that it is fast enough, and put it on a real chip.',
        board: {
          title: 'CPE 202 · Lesson 4: State machines and the FPGA',
          lines: [
            'A state machine in three parts',
            'Timing: setup, hold, and the fastest clock',
            'FPGAs, constraints and the bitstream',
            'From text to a blinking light',
          ],
        },
      },
      { say: 'You met the state machine in 201: a register holds the state, and logic picks the next one. Engineers write it in three standard parts.' },
      {
        say: 'Our machine watches a stream of bits, din, and raises hit once it has seen two 1s in a row. It has three states.',
        board: {
          title: 'Two 1s in a row',
          code: `localparam IDLE=0, ONE=1, TWO=2;
reg [1:0] state, next;
always @(posedge clk)
  state <= rst ? IDLE : next;
always @(*)
  case (state)
    IDLE: next = din ? ONE : IDLE;
    ONE:  next = din ? TWO : IDLE;
    TWO:  next = din ? TWO : IDLE;
    default: next = IDLE;
  endcase
assign hit = (state == TWO);`,
          lines: [
            'IDLE: no 1 yet · ONE: one 1 seen · TWO: two in a row',
          ],
        },
      },
      { say: 'Part one, the clocked block, is the state register. Part two, the case block, is the next-state logic: gates only. Part three is the output.' },
      { say: 'Walk it through din = 0, 1, 1, 1, 0 from IDLE. After each edge the state is IDLE, ONE, TWO, TWO, IDLE. So hit is high for two cycles.' },
      {
        check: {
          ask: 'The machine starts in IDLE and din is 1, 1, 0, 1, 1 on five successive edges. What state is it in after the fifth edge?',
          replies: ['IDLE', 'ONE', 'TWO'],
          right: 2,
          why: 'Edges: ONE, TWO, then the 0 sends it back to IDLE, then ONE, then TWO. Each pair of 1s after a 0 reaches TWO.',
        },
      },
      {
        say: 'Now timing. A signal leaves one flip-flop, runs through gates, and must reach the next flip-flop before the next edge. That race sets the speed.',
        board: {
          title: 'Timing between two flip-flops',
          lines: [
            't_cq: time for Q to change after the clock edge',
            't_logic: time the gates between them take',
            't_setup: D must be steady this long BEFORE the edge',
            't_hold: and this long AFTER the edge',
            'Clock period ≥ t_cq + t_logic + t_setup',
          ],
        },
      },
      { say: 'If the logic is too slow, the next flip-flop catches D before it settles. It may take a wrong value, or hover between 0 and 1: metastability.' },
      { say: 'Tools check this without simulating, adding up delays along every path: static timing analysis. Spare time is slack. Negative slack means failure.' },
      { say: 'The fixes: a slower clock, or less logic between flip-flops. Cutting logic into stages with registers between is pipelining, in CPE 301.' },
      { say: 'Outside signals are another hazard. A button can change at any instant, even at an edge. So pass it through two flip-flops first: a synchronizer.' },
      { say: 'A mechanical button also bounces for a few milliseconds, so one press looks like many. Designs wait until it stays steady a while: debouncing.' },
      {
        say: 'And the chip. An FPGA is a sea of small lookup tables, which hold any small truth table, plus flip-flops, joined by wiring you can reprogram.',
        board: {
          title: 'From Verilog to a lit LED',
          lines: [
            '1. Write Verilog and simulate it with a testbench',
            '2. Constraints: which pin is the clock, button, LED',
            '3. Synthesize: text to gates and lookup tables',
            '4. Place and route: choose spots and wires on the chip',
            '5. Bitstream: the file that programs the FPGA',
          ],
        },
      },
      {
        say: 'A board has an oscillator between 12 and 100 MHz. Far too fast to see. So blink code counts, and drives the LED from a high bit of the counter.',
        board: {
          title: 'The blinking LED',
          code: `reg [25:0] cnt;
always @(posedge clk)
  cnt <= cnt + 1;
assign led = cnt[25];`,
          lines: [
            'With a 100 MHz clock: 100,000,000 ÷ 2²⁶ ≈ 1.5 blinks a second',
            'Top bit of an n-bit counter = clock ÷ 2ⁿ',
          ],
        },
      },
      {
        check: {
          ask: 'Why should a button be passed through two flip-flops before the rest of the design uses it?',
          replies: ['It could change right at a clock edge and upset a flip-flop', 'To make the button respond faster', 'To count how many times it was pressed', 'To save power in the chip'],
          right: 0,
          why: 'The button is not tied to your clock. If it changes just as an edge arrives, the first flip-flop may go metastable. The second one gives it time to settle.',
        },
      },
      {
        check: {
          ask: 'A timing report shows negative slack on one path at 100 MHz. What is a sound fix?',
          replies: ['Reset the design more often', 'Use <= instead of =', 'Run slower, or put a register inside that path', 'Add extra inputs to the module'],
          right: 2,
          why: 'Negative slack means the path takes longer than one period. Lengthen the period, or split the logic with a register so each piece fits in one cycle.',
        },
      },
      {
        lab: {
          title: 'Programming the FPGA board',
          at: 1,
          intro: 'Come to the logic bench. Dalia has an FPGA board on the trainer: LEDs, switches, and a cable to the computer.',
          steps: [
            {
              do: 'Run synthesis, place and route',
              see: 'The tool reports how much of the chip you use: a few dozen lookup tables out of thousands. The timing report shows positive slack at the board’s clock.',
            },
            {
              do: 'Program the board with the bitstream',
              see: 'A progress bar, a second or two, and the chip becomes your design: the LED starts blinking, once or twice a second. Nothing was soldered. The chip rewired itself.',
            },
            {
              do: 'Change cnt to 24 bits and use cnt[23]',
              ask: 'Dalia rebuilds and reprograms. What does the LED do?',
              replies: ['Blinks about four times faster', 'Blinks four times slower', 'Stops blinking'],
              right: 0,
              why: 'The top bit now toggles at the clock ÷ 2²⁴ instead of ÷ 2²⁶. That is 4 times faster. Fewer bits, faster blink.',
            },
            {
              do: 'Press the button on the board',
              see: 'Dalia shows the button on a scope: the line chatters for a few milliseconds before it settles. That is why a button needs a synchronizer and a debouncer.',
            },
          ],
          record: 'In your own words: what happened between your Verilog text and the blinking LED?',
          after: 'Text, simulation, gates, a file, a chip. That loop is a hardware engineer’s working life.',
        },
      },
      {
        solve: {
          title: 'The fastest clock',
          prompt: 'Between two flip-flops, t_cq = 0.5 ns, the logic takes 3.0 ns and t_setup = 0.5 ns. Ignoring everything else, what is the fastest clock this path allows, in MHz?',
          answer: 250,
          unit: 'MHz',
          hints: [
            'The shortest clock period is t_cq + t_logic + t_setup.',
            'That is 0.5 + 3.0 + 0.5 = 4.0 ns. Frequency = 1 ÷ period; 1 ÷ 4 ns = 0.25 GHz.',
          ],
          solution: 'Minimum period = 0.5 + 3.0 + 0.5 = 4.0 ns. Maximum frequency = 1 ÷ 4.0 ns = 250 MHz. A 100 MHz clock (10 ns) would pass with 6 ns of slack.',
          after: 'Real tools do this sum for every path in the chip, and the slowest path sets the speed limit.',
        },
      },
      {
        note: {
          prompt: 'Write a checklist for your first FPGA project, from idea to a lit LED. Put each tool or file in the order you would use it.',
          example: '1. Sketch the idea. 2. Write Verilog. 3. Write a testbench and simulate. 4. Write the constraints file for the board’s pins. 5. Synthesize. 6. Place and route. 7. Program the bitstream. 8. Test it on the board.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole path: describe it, prove it, check the timing, program the chip. Next class takes you inside the processor itself.' },
    ],
    recap: [
      'A state machine has three parts: a state register, next-state logic and an output.',
      'The clock period must be at least t_cq + t_logic + t_setup, or the design fails its timing.',
      'Outside signals like buttons need a two-flip-flop synchronizer, and a bouncing button needs debouncing.',
      'Verilog becomes a bitstream through synthesis and place-and-route, with constraints naming the pins.',
    ],
    words: [
      { term: 'state machine', means: 'a circuit with a state register and logic that picks the next state each tick' },
      { term: 'setup time', means: 'how long a flip-flop’s input must be steady before the clock edge' },
      { term: 'slack', means: 'spare time on a path: the clock period minus the delay along it; negative means failure' },
      { term: 'metastability', means: 'a flip-flop hovering between 0 and 1 after a badly timed input' },
      { term: 'FPGA', means: 'field-programmable gate array: a chip made of lookup tables and flip-flops you can rewire' },
      { term: 'constraints', means: 'a file that tells the tools which pins are the clock, buttons and LEDs, and what clock speed to meet' },
      { term: 'bitstream', means: 'the file that programs an FPGA to become your design' },
    ],
    homework: {
      deed: 'Design the blink counter and work out its speed on paper',
      how: 'Look up the clock speed of an FPGA board you could buy or borrow (the Digilent Basys 3 has 100 MHz; the iCEBreaker has 12 MHz). Work out how many bits a counter needs so that its top bit blinks once every second or two. Write the 4-line Verilog for it and run it in a simulator, with a testbench that counts clock cycles.',
    },
  },
];

export const EXAM = [
  {
    ask: "What does the Verilog literal 8'hA5 mean?",
    replies: ['Eight bits that hold hexadecimal A5', 'Hexadecimal A5 written in eight digits', 'A decimal number, eight hundred and five', 'An 8-bit bus named hA5'],
    right: 0,
    why: "The number before the apostrophe is the width in bits, the letter is the base (h for hex), and the digits follow. 8'hA5 is eight bits, 1010 0101.",
  },
  {
    ask: 'In a module, assign y = a & b; comes first and assign z = y | c; comes second. If the lines are in the other order, what changes?',
    replies: ['z uses the old y for one cycle', 'The tool reports an error', 'y and z swap places', 'Nothing: assigns are always live'],
    right: 3,
    why: 'An assign is a wire that is always connected. The order of lines on the page has no meaning, any more than the order you draw gates on paper.',
  },
  {
    ask: 'The synthesizer reports a multiple-driver error on wire y. What did the code most likely do?',
    replies: ['Used y before declaring it', 'Connected two ports in the wrong order', 'Assigned y in two places at the same time', 'Clocked y on two different edges'],
    right: 2,
    why: 'Two assign statements, or two blocks, both drove y. Two outputs pushing one wire would short-circuit, so the tool refuses.',
  },
  {
    ask: 'A testbench uses `timescale 1ns/1ps and then waits with #25. How much simulated time passes?',
    replies: ['25 picoseconds', '25 microseconds', '25 seconds', '25 nanoseconds'],
    right: 3,
    why: 'The first number of the timescale is the time unit: 1 ns. A delay of #25 is 25 of those units, so 25 ns of simulated time.',
  },
  {
    ask: 'A testbench checks with `if (y != 1\'b1) $display("FAIL");` and y is X. What happens?',
    replies: ['FAIL is printed, since X is not 1', 'The simulator stops with an error', 'Nothing prints: the test is unknown, so it does not fire', 'y becomes 0 automatically'],
    right: 2,
    why: 'Comparing with an X gives X, and an if treats X as false. A broken design slips by. Use !== to compare including X and Z.',
  },
  {
    ask: 'A 3-bit adder with no carry-in has two 3-bit inputs. How many input combinations does an exhaustive test cover?',
    replies: ['6', '16', '64', '512'],
    right: 2,
    why: 'There are 3 + 3 = 6 input bits, and each bit doubles the cases: 2⁶ = 64. That is the same as 8 values of a times 8 values of b.',
  },
  {
    ask: 'Before an edge, a = 4 and b = 7. A clocked block runs a <= b; b <= a; What are a and b afterwards?',
    replies: ['a = 7, b = 4', 'a = 7, b = 7', 'a = 4, b = 4', 'a = 4, b = 7'],
    right: 0,
    why: 'Nonblocking assignments read both right-hand sides first, then update together. Each register gets the other’s old value, so they swap.',
  },
  {
    ask: 'Which description matches always @(*) if (en) y = a; with no else?',
    replies: ['A flip-flop on the clock edge', 'A latch: y holds its value when en is 0', 'Plain gates, with y = 0 when en is 0', 'An error: always blocks need a clock'],
    right: 1,
    why: 'When en is 0 the code does not say what y should be, so y must remember its old value. Remembering is memory, so the tool builds a latch.',
  },
  {
    ask: 'A design has 5 states. What is the fewest flip-flops needed to hold its state?',
    replies: ['2', '5', '4', '3'],
    right: 3,
    why: 'n flip-flops give 2ⁿ patterns. Two give 4, which is not enough. Three give 8, enough for 5 states. You do not need one flip-flop per state.',
  },
  {
    ask: 'Between two flip-flops, t_cq = 1 ns, logic = 7 ns and t_setup = 2 ns. What is the fastest clock that path allows?',
    replies: ['10 MHz', '100 MHz', '125 MHz', '1 GHz'],
    right: 1,
    why: 'The minimum period is 1 + 7 + 2 = 10 ns. Frequency = 1 ÷ 10 ns = 100 MHz. A faster clock would leave the next flip-flop too little time.',
  },
];
