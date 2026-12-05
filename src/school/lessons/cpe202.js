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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cpe202-5',
    title: 'Bug Hunt: Latches, Widths and Missing Resets',
    minutes: 13,
    goals: [
      'Spot the five bugs that cost beginners the most time',
      'Work out how wide a result must be so no bit is lost',
      'Find the first wrong signal in a design and trace it back',
    ],
    steps: [
      {
        say: 'Unit one taught you the syntax. Now you practice, and practice in Verilog mostly means finding bugs. Today: the five that eat the most afternoons.',
        board: {
          title: 'CPE 202 · Lesson 5: Bug hunt',
          lines: [
            'Accidental latches',
            'Blocking assignments in clocked code',
            'Widths that quietly lose a bit',
            'Registers with no reset',
            'The incomplete sensitivity list',
          ],
        },
      },
      { say: 'Experienced engineers hit these too. The skill is not never writing them. The skill is recognizing the symptom in a minute instead of an hour.' },
      {
        say: 'Bug one: the accidental latch. Look at this combinational block. It says what y is when en is 1, and says nothing when en is 0.',
        board: {
          title: 'Bug 1: the accidental latch',
          code: `always @(*)
  if (en) y = a;
// en = 0: nothing says what y is,
// so y must REMEMBER its old value.
// Remembering is memory: a latch.

always @(*) begin     // the fix
  y = 0;              // a default first
  if (en) y = a;
end`,
        },
      },
      { say: 'The tool reads silence as remember and builds a latch, a memory you never asked for. Give every output a value in every case, with a default first.' },
      {
        say: 'Bug two: blocking assignments in clocked code. Two registers in a row should delay d by two clocks. Watch what the equals sign does instead.',
        board: {
          title: 'Bug 2: blocking in a clocked block',
          code: `always @(posedge clk) begin
  q1 = d;     // blocking: q1 changes NOW
  q2 = q1;    // so this sees the NEW q1
end
// After one edge q1 and q2 both equal d.
// That is one register, not two.
// Fix: q1 <= d;  q2 <= q1;`,
        },
      },
      { say: 'You met this rule in lesson 3. Here is how it looks broken: a pipeline shorter than you drew it. In clocked blocks, use <=.' },
      {
        say: 'Bug three: widths. Verilog does not complain when a result is too wide for its wire. It just drops the top bits.',
        board: {
          title: 'Bug 3: a width that loses a bit',
          code: `wire [3:0] a = 4'd9, b = 4'd9;
wire [3:0] s  = a + b;   // 18 -> 2 (lost)
wire [4:0] s5 = a + b;   // 18 fits`,
          lines: [
            'Adding N-bit and M-bit: max(N, M) + 1 bits',
            'Multiplying N-bit by M-bit: N + M bits',
            'A plain 5 is 32 bits wide inside a sum',
          ],
        },
      },
      {
        check: {
          ask: 'In always @(*), y is set when s is 2’b00 and when s is 2’b01, and nowhere else. What happens when s is 2’b10?',
          replies: ['y becomes 0', 'y holds its previous value, so a latch is built', 'y becomes X in the chip', 'The tool refuses to compile'],
          right: 1,
          why: 'No branch covers 2’b10, so y must keep its old value. That is memory, and the tool builds a latch. A default value at the top of the block fixes it.',
        },
      },
      {
        say: 'Bug four: no reset. In a simulator, every register starts as X, unknown. A counter that is X plus one is still X, forever.',
        board: {
          title: 'Bug 4: the register with no reset',
          lines: [
            'Simulation: registers start as X (unknown)',
            'X + 1 is X: the counter never leaves X',
            'An FPGA often loads a starting value; do not count on it',
            'Chips for sale (ASICs) have no starting value at all',
            'Fix: reset every register that matters',
          ],
        },
      },
      { say: 'Bug five: always @(a) when the block also reads b. The simulator only reruns the block when a changes, so changes on b are missed. Write always @(*).' },
      {
        check: {
          ask: 'A 3-stage shift register is written with = inside always @(posedge clk): s1 = d; s2 = s1; s3 = s2. After ONE clock edge, what is s3?',
          replies: ['What s2 held before the edge', 'What s1 held before the edge', 'Still X', 'The value d has at that edge'],
          right: 3,
          why: 'Blocking assignments run in order, so d flows through s1 and s2 into s3 in that single edge. The three stages collapse into one. Use <= to get three clocks of delay.',
        },
      },
      { say: 'How do you catch them? Read the tool’s warnings, lint with Verilator, which flags latches and widths, and look for X in the waveform.' },
      { say: 'When a design misbehaves, find the earliest moment in the waveform where something is wrong, then trace that signal backwards.' },
      {
        lab: {
          title: 'Reading a latch warning',
          at: 0,
          intro: 'Come to the demonstration table. We will feed the synthesizer the latch bug from the board, then fix it.',
          steps: [
            {
              do: 'Load the buggy module and press Synthesize',
              see: 'The log says a latch was inferred for y, and the schematic shows a latch symbol where you expected plain gates.',
            },
            {
              do: 'Hold en at 0 and raise a from 0 to 1',
              ask: 'In the buggy version, en is 0 and a goes from 0 to 1. What does y do?',
              replies: ['y follows a up to 1', 'y stays at whatever it held before', 'y goes to X'],
              right: 1,
              why: 'With en at 0 the latch is closed. It holds its last value no matter what a does. That memory is exactly the bug.',
            },
            {
              do: 'Add y = 0 as the first line and synthesize again',
              see: 'The latch is gone. The schematic is one AND gate: y is en AND a. The warning no longer appears.',
            },
          ],
          record: 'In your own words: how did the tool’s drawing tell you the code was wrong?',
          after: 'That is the habit: when a schematic shows a part you did not ask for, your code asked for it by accident.',
        },
      },
      { say: 'Width bugs are pure arithmetic, so practice the arithmetic. Find the largest value the result can take, then count the bits that hold it.' },
      {
        solve: {
          title: 'How wide is the sum?',
          prompt: 'You add four unsigned 8-bit numbers, each from 0 to 255. What is the fewest number of bits the sum needs so that no value is ever cut off?',
          answer: 10,
          unit: 'bits',
          hints: [
            'Find the largest possible sum first: four numbers at their maximum.',
            '4 × 255 = 1020. Now find the smallest power of two bigger than 1020.',
            '2^10 = 1024, which is more than 1020. Nine bits only reach 511.',
          ],
          solution: 'The biggest sum is 4 × 255 = 1020. Ten bits hold 0 to 1023, so 1020 fits. Nine bits hold only 0 to 511. Answer: 10 bits.',
          after: 'Each extra operand adds at most one bit. Two 8-bit numbers need 9, four need 10.',
        },
      },
      {
        solve: {
          title: 'How wide is the product?',
          prompt: 'You multiply an unsigned 6-bit number by an unsigned 5-bit number. How many bits does the product need so that nothing is lost?',
          answer: 11,
          unit: 'bits',
          hints: [
            'The largest values are 63 and 31.',
            '63 × 31 = 1953. Which bit count holds 1953?',
            'Or use the rule: N bits times M bits needs N + M bits.',
          ],
          solution: 'The biggest product is 63 × 31 = 1953. Eleven bits hold 0 to 2047. Ten bits stop at 1023. The rule agrees: 6 + 5 = 11 bits.',
        },
      },
      { say: 'Before your questions, put the five bugs in your own words. Teaching them back to yourself is the quickest way to remember them.' },
      { note: { prompt: 'Write the five bugs in your own words, each with a one-line fix.', example: 'Latch: no default, so add y = 0 first. …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'An output with no value in some case becomes a latch. Give every output a default at the top of the block.',
      'In clocked blocks use <=. A blocking = collapses a pipeline into one register.',
      'A sum needs max(N, M) + 1 bits and a product N + M bits, or the top bits are lost.',
      'Reset what matters, use always @(*), and trace a wrong output back from the first moment it goes wrong.',
    ],
    words: [
      { term: 'latch', means: 'a memory element that holds a value while closed; often built by accident' },
      { term: 'inferred', means: 'built by the tool from what your code implies, not what you wrote' },
      { term: 'sensitivity list', means: 'the signals in @( … ) that make an always block run again' },
      { term: 'lint', means: 'a tool that reads your code and warns about likely mistakes without running it' },
      { term: 'X', means: 'the simulator’s symbol for a value that is unknown' },
      { term: 'width mismatch', means: 'a value placed in a wire with fewer bits than it needs, so top bits are lost' },
    ],
    homework: {
      deed: 'Simulate the blocking-assignment bug and its fix; compare waves',
      how: "1. Open EDA Playground (free; choose Icarus Verilog and tick EPWave).\n2. Write a module with a clock, input d, and q1, q2. Inside always @(posedge clk) use q1 = d; q2 = q1;. Add a short testbench that toggles d and dumps waves.\n3. Run it and screenshot the wave: q1 and q2 change together.\n4. Change both to <=, run again, screenshot: q2 now follows one clock behind.\n5. Write two sentences saying why the waves differ. Keep both screenshots and the sentences.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cpe202-6',
    title: 'Counters, Dividers and Edge Detectors',
    minutes: 13,
    goals: [
      'Build a counter that wraps at any number and gives a one-cycle tick',
      'Work out the counter size for a slower rate from a fast clock',
      'Detect a button press as a single clock-wide pulse',
    ],
    steps: [
      {
        say: 'Three small circuits turn up in almost every design: a wrapping counter, a clock divider and an edge detector. Today you make all three.',
        board: {
          title: 'CPE 202 · Lesson 6: Counters and edges',
          lines: [
            'A modulo-N counter and its tick',
            'Slowing down: enables, not new clocks',
            'Synchronizing and detecting a button',
            'Sizing a counter from the clock rate',
          ],
        },
      },
      { say: 'First, a counter that counts from 0 up to N minus 1 and wraps. Its output tick is high for exactly one clock each time it reaches the top.' },
      {
        say: 'Here it is, with N as a parameter. A parameter is a constant you can change when you use the module, so one file serves every N.',
        board: {
          title: 'A modulo-N counter with a tick',
          code: `module modn #(parameter N = 10) (
  input clk, rst,
  output tick
);
  reg [$clog2(N)-1:0] cnt;
  always @(posedge clk)
    if (rst || cnt == N-1) cnt <= 0;
    else                   cnt <= cnt + 1;
  assign tick = (cnt == N-1);
endmodule`,
          lines: ['$clog2(N): how many bits are needed to count N values'],
        },
      },
      { say: 'Count it: with N equal to 10, cnt runs 0, 1 … 9, then 0 again. Tick is high only while cnt is 9. That is one pulse every ten clock cycles.' },
      { say: 'A beginner’s instinct is to turn that tick into a new, slower clock. Resist it. Slow clocks made from logic cause timing trouble on an FPGA.' },
      {
        say: 'The professional habit: keep one fast clock for everything, and use the tick as an enable. A register updates only when the tick is high.',
        board: {
          title: 'Slow rate: one clock, one enable',
          code: `// 1 kHz tick from a 100 MHz clock
modn #(.N(100_000)) t1k (.clk(clk),
    .rst(rst), .tick(tick_1k));

always @(posedge clk)
  if (tick_1k) ms <= ms + 1;`,
          lines: [
            'The clock stays at 100 MHz everywhere',
            'ms changes once per 100,000 clocks',
          ],
        },
      },
      {
        check: {
          ask: 'A modulo-6 counter starts at 0 on a rising edge. How many clock edges pass between two consecutive tick pulses?',
          replies: ['5', '7', '6', '3'],
          right: 2,
          why: 'The counter goes 0, 1, 2, 3, 4, 5 and tick is high at 5. The next high tick is at 5 again, six edges later. A modulo-N counter ticks every N clocks.',
        },
      },
      { say: 'Now the edge detector. A button is held for many clock cycles, but you want to count one press. You need a pulse at the moment it goes up.' },
      {
        say: 'Remember the button’s last value in a flip-flop. A rising edge is: the button is 1 now and was 0 last cycle.',
        board: {
          title: 'Synchronize, then detect the edge',
          code: `reg s1, s2, prev;
always @(posedge clk) begin
  s1   <= btn;      // btn is asynchronous
  s2   <= s1;       // two flops: safe
  prev <= s2;
end
assign rise = s2 & ~prev;`,
          lines: [
            'rise is high for one clock per press',
            'Falling edge: ~s2 & prev',
          ],
        },
      },
      { say: 'Flops s1 and s2 are a synchronizer. A button changes at any moment, and a flip-flop that catches it mid-change can go metastable.' },
      { say: 'Two flip-flops in a row give the first one a whole cycle to settle. That is the standard fix for any slow outside signal.' },
      {
        check: {
          ask: 'rise = s2 & ~prev. A synchronized button reads 0, 1, 1, 1, 0 on five clocks, with prev starting at 0. For how many clocks is rise high?',
          replies: ['Three', 'Two', 'One', 'Zero'],
          right: 2,
          why: 'Rise is high only when s2 is 1 and prev is 0: the single clock where the button first reads 1. While it stays held, prev is also 1, so rise drops back to 0.',
        },
      },
      {
        lab: {
          title: 'A button that counts too much',
          at: 1,
          intro: 'Come to the logic bench. Dalia’s board has a button wired to a counter with the lamps showing the count. Let us press it.',
          steps: [
            {
              do: 'Press the button once, with only the edge detector',
              see: 'You pressed once, and the lamps show 3. The detector saw the contact bounce, with the signal chattering up and down for a moment.',
            },
            {
              do: 'Look at the scope on the raw button line',
              ask: 'The scope shows the line flipping several times in about a millisecond. What does the edge detector see?',
              replies: ['One edge', 'Several rising edges', 'No edges at all'],
              right: 1,
              why: 'Every bounce that goes low and high again is a genuine rising edge, so a single press counts several times. The cure is debouncing, which comes in lesson 10.',
            },
            {
              do: 'Hold the button for ten seconds',
              see: 'The count rises once only. A held button gives one rising edge, however long you hold it. That part of the detector works.',
            },
          ],
          after: 'So the edge detector solves held buttons, and debounce solves chatter. Real designs need both.',
        },
      },
      { say: 'Sizing is arithmetic you will do on every project: clock rate divided by tick rate gives N, and the bits come from powers of two.' },
      {
        solve: {
          title: 'The size of the divider',
          prompt: 'The board clock is 100 MHz. You need a tick 1,000 times a second (1 kHz). What N does a modulo-N counter need?',
          answer: 100000,
          hints: [
            'N is how many clock cycles pass between ticks.',
            'Divide the clock rate by the tick rate: 100,000,000 ÷ 1,000.',
            'That is 100,000 clocks per tick.',
          ],
          solution: 'The clock makes 100,000,000 cycles a second. One tick every 1/1000 s means one tick per 100,000,000 ÷ 1,000 = 100,000 cycles. N = 100,000.',
        },
      },
      {
        solve: {
          title: 'How many bits count to N?',
          prompt: 'The counter must count from 0 to 99,999. How many flip-flops does the counter register need?',
          answer: 17,
          unit: 'bits',
          hints: [
            'n bits count 0 up to 2^n minus 1.',
            '2^16 = 65,536 is too small. Try one more.',
            '2^17 = 131,072, which is more than 99,999.',
          ],
          solution: 'Sixteen bits reach 65,535, not enough. Seventeen bits reach 131,071, which covers 99,999. Answer: 17 flip-flops.',
          after: 'Seventeen bits count a thousand ticks a second from a 100 MHz clock.',
        },
      },
      { say: 'The slate cannot run Verilog, so model the same logic in JavaScript. A loop stands in for the clock and a variable stands in for the register.' },
      {
        code: {
          title: 'Model the tick and the edge',
          kind: 'js',
          prompt: 'The slate cannot run Verilog, so model the two circuits. Write `ticks(n, cycles)`: a counter starts at 0 and counts up, wrapping to 0 after n-1; return the 0-based cycle numbers where it equals n-1. Write `risingEdges(samples)`: return the indexes where a sample is 1 and the sample before it was 0 (treat the sample before the first as 0).',
          starter: `function ticks(n, cycles) {
  const out = [];
  let cnt = 0;
  // for each cycle, record it if cnt === n - 1,
  // then advance cnt and wrap after n - 1
  return out;
}

function risingEdges(samples) {
  const out = [];
  let prev = 0;
  // an edge: this sample is 1 and prev is 0
  return out;
}

console.log(ticks(4, 10).join(','));`,
          tests: [
            { name: 'ticks(4, 10) is cycles 3 and 7', run: 'ticks(4, 10)', expect: [3, 7] },
            { name: 'ticks(3, 7) is cycles 2 and 5', run: 'ticks(3, 7)', expect: [2, 5] },
            { name: 'ticks(1, 3) ticks every cycle', run: 'ticks(1, 3)', expect: [0, 1, 2] },
            { name: 'one edge in a long press', run: 'risingEdges([0, 1, 1, 1, 0])', expect: [1] },
            { name: 'bounce gives three edges', run: 'risingEdges([0, 1, 0, 1, 0, 1, 1])', expect: [1, 3, 5] },
            { name: 'a button already down on cycle 0 is an edge', run: 'risingEdges([1, 1, 0])', expect: [0] },
          ],
          hints: [
            'Loop `for (let i = 0; i < cycles; i++)`. At the top of the loop, `if (cnt === n - 1) out.push(i);`.',
            'Then advance: `cnt = cnt === n - 1 ? 0 : cnt + 1;`',
            'For edges: loop over samples, push i when `samples[i] === 1 && prev === 0`, then set `prev = samples[i]`.',
          ],
          solution: `function ticks(n, cycles) {
  const out = [];
  let cnt = 0;
  for (let i = 0; i < cycles; i++) {
    if (cnt === n - 1) out.push(i);
    cnt = cnt === n - 1 ? 0 : cnt + 1;
  }
  return out;
}

function risingEdges(samples) {
  const out = [];
  let prev = 0;
  for (let i = 0; i < samples.length; i++) {
    if (samples[i] === 1 && prev === 0) out.push(i);
    prev = samples[i];
  }
  return out;
}

console.log(ticks(4, 10).join(','));`,
          after: 'That is the same logic as the Verilog: remember the last value, compare, and wrap a count.',
        },
      },
      { explain: { ask: 'In your own words: why do we use a tick as an enable instead of building a slower clock?', look: ['enable', 'one clock', 'timing', 'tick'], model: 'Keep one fast clock for every register and let a one-cycle tick decide when a register updates. A derived slow clock is a second clock domain that causes timing trouble.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A modulo-N counter ticks every N clocks. Count to N-1, then wrap, and tick when cnt equals N-1.',
      'N is the clock rate divided by the tick rate. n bits count up to 2^n minus 1.',
      'Use the tick as an enable on one fast clock instead of making a slow clock.',
      'A rising edge is s2 & ~prev, after two synchronizer flops. Held buttons are handled; bounce is not yet.',
    ],
    words: [
      { term: 'parameter', means: 'a constant set when a module is used, so one module serves many sizes' },
      { term: 'tick', means: 'a one-clock-wide pulse that says now' },
      { term: 'clock enable', means: 'a signal that lets a register update only when it is high' },
      { term: 'edge detector', means: 'a circuit that makes a one-clock pulse when a signal changes' },
      { term: 'synchronizer', means: 'two flip-flops in a row that safely bring an outside signal into the clock’s timing' },
      { term: 'bounce', means: 'the chatter of a mechanical switch for a moment when pressed' },
    ],
    homework: {
      deed: 'Simulate a mod-10 counter with a tick and read the waves',
      how: "1. Open EDA Playground (Icarus Verilog, tick EPWave).\n2. Type the modn module from the board and a testbench that makes a clock, holds rst high for two cycles, then runs 35 cycles.\n3. Open the wave and mark the tick: it should pulse once every 10 clocks.\n4. Change N to 7 and run again.\n5. Write one line: for your own board's clock (look it up), what N gives a 1 Hz tick? Keep the screenshot and the line.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cpe202-7',
    title: 'From a Word Problem to a State Machine',
    minutes: 14,
    goals: [
      'Turn a plain description into states, inputs and outputs',
      'Choose between Moore and Mealy outputs and between binary and one-hot',
      'Trace a state machine through a stream of inputs',
    ],
    steps: [
      {
        say: 'In unit one you wrote a machine someone had designed. Now you design one. Real requests come as plain sentences, so we start from words.',
        board: {
          title: 'CPE 202 · Lesson 7: Words to state machine',
          lines: [
            'List the situations: those are the states',
            'Write the table: state + input -> next state',
            'Moore or Mealy outputs',
            'Binary or one-hot encoding',
          ],
        },
      },
      { say: 'Our request: a snack machine costs 15 cents and takes nickels (5) and dimes (10), one coin at a time. When it has 15 or more, it lights dispense.' },
      { say: 'Step one: what must the machine remember? Only how much money has gone in. So the situations are 0, 5, 10 and 15 cents. That makes four states.' },
      {
        say: 'Step two: the table. For each state and each input, where does it go? Input n is a nickel, d is a dime, and a dash means no coin this clock.',
        board: {
          title: 'The snack machine table',
          lines: [
            'S0:  - -> S0   n -> S5    d -> S10',
            'S5:  - -> S5   n -> S10   d -> S15',
            'S10: - -> S10  n -> S15   d -> S15',
            'S15: anything -> S0   (dispense is on)',
          ],
        },
      },
      { say: 'Check the table for holes: every state needs an answer for every input. A missing entry is how latches and stuck states sneak in.' },
      { say: 'A design question hides in S15: a coin dropped during dispense is ignored. A real product must decide: hold it or reject it. Ask the customer.' },
      {
        say: 'Step three: outputs. If dispense depends only on the state, that is a Moore machine. If it depends on the state and the input, that is Mealy.',
        board: {
          title: 'Moore and Mealy',
          lines: [
            'Moore: output = f(state)   steady, one clock later',
            'Mealy: output = f(state, input)   reacts at once',
            'Here: dispense = (state == S15)  is Moore',
            'Mealy outputs can glitch when inputs change',
          ],
        },
      },
      {
        check: {
          ask: 'Dispense should go high on the same clock the winning coin is dropped, before the state changes. Which type of output is that?',
          replies: ['Moore', 'Mealy', 'Neither: it needs a latch', 'Either; they behave the same'],
          right: 1,
          why: 'A Mealy output looks at the input as well as the state, so it can respond in the same cycle. A Moore output waits until the state register changes on the next edge.',
        },
      },
      {
        say: 'Step four: the code, in the three parts you know. First the state register and the output. Four states need two bits.',
        board: {
          title: 'The state register and output',
          code: `localparam S0=0, S5=1, S10=2, S15=3;
reg [1:0] state, next;
always @(posedge clk)
  state <= rst ? S0 : next;
assign dispense = (state == S15);`,
        },
      },
      {
        say: 'Second part: the next-state logic, a case on the state. The code follows the table row by row.',
        board: {
          title: 'The next-state logic',
          code: `always @(*) begin
  next = state;          // default: stay
  case (state)
    S0:  if (n) next = S5;
         else if (d) next = S10;
    S5:  if (n) next = S10;
         else if (d) next = S15;
    S10: if (n || d) next = S15;
    S15: next = S0;
  endcase
end`,
        },
      },
      { say: 'See the line next equals state before the case. That default is your latch insurance: any branch you forget simply stays where it is.' },
      {
        say: 'Last choice: the encoding. Binary uses the fewest flip-flops. One-hot gives each state its own flip-flop, with exactly one set at a time.',
        board: {
          title: 'Binary or one-hot',
          lines: [
            'Binary: n flip-flops for up to 2^n states',
            'One-hot: one flip-flop per state',
            'FPGAs have plenty of flip-flops: one-hot is often faster',
            'Tools can re-encode; say what you need to be sure',
          ],
        },
      },
      {
        check: {
          ask: 'A controller has 6 states. How many flip-flops hold its state in binary, and in one-hot?',
          replies: ['3 in binary, 6 in one-hot', '6 in binary, 3 in one-hot', '2 in binary, 6 in one-hot', '3 in binary, 3 in one-hot'],
          right: 0,
          why: 'Three bits give 8 patterns, enough for 6 states. One-hot uses one flip-flop for every state, so 6. One-hot spends flip-flops to make the next-state logic simpler.',
        },
      },
      {
        check: {
          ask: 'You wrote a case on state with no default and no next = state line. Three states are not listed. What happens to those?',
          replies: ['Nothing, next is always defined', 'A latch holds next, which is a bug', 'The machine resets', 'The tool picks state 0'],
          right: 1,
          why: 'next is not assigned for the unlisted states, so it must remember its old value: an accidental latch. Always give next a default before the case.',
        },
      },
      { say: 'Always trace on paper before you trust the code. If the table traces right, the Verilog is only typing. Try one yourself.' },
      {
        solve: {
          title: 'Trace the machine',
          prompt: 'Start in S0 on the snack machine table. The inputs on four successive clocks are n, n, - (no coin), d. After the fourth clock, how many cents does the state show? (S0 = 0, S5 = 5, S10 = 10, S15 = 15)',
          answer: 15,
          unit: 'cents',
          hints: [
            'Go one clock at a time and write the state after each.',
            'n takes S0 to S5, n takes S5 to S10, the dash stays in S10.',
            'Then d from S10 goes to S15.',
          ],
          solution: 'S0, n: S5. S5, n: S10. S10, no coin: S10. S10, d: S15. After the fourth clock it is in S15, 15 cents, and dispense is on.',
          after: 'Tracing a machine on paper is how you test your table before you write a line of code.',
        },
      },
      {
        solve: {
          title: 'Flip-flops for a bigger machine',
          prompt: 'A machine has 11 states. In binary, what is the fewest flip-flops that can hold its state?',
          answer: 4,
          unit: 'flip-flops',
          hints: [
            'n flip-flops give 2^n different patterns.',
            '2^3 = 8 is too few for 11 states.',
            '2^4 = 16 is enough.',
          ],
          solution: 'Three flip-flops give 8 patterns, not enough for 11. Four give 16. Answer: 4. In one-hot it would be 11.',
        },
      },
      {
        code: {
          title: 'Run the table',
          kind: 'js',
          prompt: 'Write `run(table, start, inputs)`. `table[state][input]` is the next state. Starting from `start`, apply each input in order and return the list of states after each one. Use `\'-\'` for no coin. The snack machine table is in the starter.',
          starter: `const table = {
  S0:  { '-': 'S0',  n: 'S5',  d: 'S10' },
  S5:  { '-': 'S5',  n: 'S10', d: 'S15' },
  S10: { '-': 'S10', n: 'S15', d: 'S15' },
  S15: { '-': 'S0',  n: 'S0',  d: 'S0' },
};

function run(table, start, inputs) {
  const states = [];
  let state = start;
  // for each input: look up the next state, record it
  return states;
}

console.log(run(table, 'S0', ['n', 'n', '-', 'd']).join(' '));`,
          tests: [
            { name: 'n, n, -, d ends in S15', run: "run(table, 'S0', ['n', 'n', '-', 'd'])", expect: ['S5', 'S10', 'S10', 'S15'] },
            { name: 'three nickels reach S15', run: "run(table, 'S0', ['n', 'n', 'n'])", expect: ['S5', 'S10', 'S15'] },
            { name: 'a dime then a dime returns to zero after S15', run: "run(table, 'S0', ['d', 'd', '-'])", expect: ['S10', 'S15', 'S0'] },
            { name: 'no inputs, no states', run: "run(table, 'S5', [])", expect: [] },
          ],
          hints: [
            'Loop over the inputs: `for (const x of inputs) { … }`.',
            'Inside, set `state = table[state][x];`.',
            'Then record it with `states.push(state);`.',
          ],
          solution: `const table = {
  S0:  { '-': 'S0',  n: 'S5',  d: 'S10' },
  S5:  { '-': 'S5',  n: 'S10', d: 'S15' },
  S10: { '-': 'S10', n: 'S15', d: 'S15' },
  S15: { '-': 'S0',  n: 'S0',  d: 'S0' },
};

function run(table, start, inputs) {
  const states = [];
  let state = start;
  for (const x of inputs) {
    state = table[state][x];
    states.push(state);
  }
  return states;
}

console.log(run(table, 'S0', ['n', 'n', '-', 'd']).join(' '));`,
          after: 'A table-driven model like this is how engineers test a machine before the hardware exists.',
        },
      },
      { note: { prompt: 'Write the four steps of designing a state machine from a request, in your own words.', example: '1. List what must be remembered. 2. …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'List what the machine must remember: those are the states. Then write a table with an answer for every input in every state.',
      'Moore outputs depend on the state alone. Mealy outputs also see the input and react sooner.',
      'Always give next a default before the case, so a forgotten branch cannot make a latch.',
      'Binary uses the fewest flip-flops; one-hot uses one per state and is often faster on an FPGA.',
    ],
    words: [
      { term: 'Moore machine', means: 'a state machine whose outputs depend only on the current state' },
      { term: 'Mealy machine', means: 'a state machine whose outputs depend on the state and the current input' },
      { term: 'one-hot', means: 'an encoding with one flip-flop per state, exactly one of them set' },
      { term: 'state table', means: 'a list of what each state does for each input' },
      { term: 'next-state logic', means: 'the gates that choose the next state from the state and the inputs' },
      { term: 'encoding', means: 'the bit pattern assigned to each state' },
    ],
    homework: {
      deed: 'Design a turnstile state machine on paper, then simulate it',
      how: "A turnstile has two states: Locked and Unlocked. A coin unlocks it; a push while unlocked locks it again; a push while locked does nothing, and a coin while unlocked does nothing.\n1. Draw the diagram and write the state table (every state and both inputs).\n2. Write it in Verilog with the three-part style and next = state as the default.\n3. Simulate eight clocks of your own coin/push inputs in EDA Playground and screenshot the wave.\n4. Check the waveform against your table by hand. Keep the diagram, code and screenshot.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cpe202-8',
    title: 'Timing Practice: Slack, Pipelines and Clock Crossings',
    minutes: 14,
    goals: [
      'Calculate the slack of a path and tell whether it meets timing',
      'Fix a path that is too slow by adding a pipeline register',
      'Explain why hold problems and clock crossings need other cures',
    ],
    steps: [
      {
        say: 'Timing is where hardware stops being like software. A slow program runs late; a slow circuit gives wrong answers. Today we practice the arithmetic.',
        board: {
          title: 'CPE 202 · Lesson 8: Timing practice',
          lines: [
            'Slack = period - (t_cq + logic + setup)',
            'Pipelining: faster clock, one more cycle of delay',
            'Hold time: a different problem',
            'Two clocks: the two-flop synchronizer',
          ],
        },
      },
      { say: 'From lesson 4: a signal leaves a flip-flop after t_cq, crosses the logic, and must be steady t_setup before the next edge. All fits in one period.' },
      {
        say: 'The spare time is called slack. Positive slack means the path meets timing. Zero is just barely. Negative means it fails.',
        board: {
          title: 'Worked case: slack',
          lines: [
            '100 MHz clock: period T = 10 ns',
            't_cq = 0.5 ns   logic = 8.2 ns   setup = 0.3 ns',
            'Path = 0.5 + 8.2 + 0.3 = 9.0 ns',
            'Slack = 10 - 9.0 = +1.0 ns: it meets timing',
          ],
        },
      },
      { say: 'Always check the units first. A clock in megahertz becomes a period in nanoseconds by 1000 divided by the number: 100 MHz is 10 ns, 125 MHz is 8 ns.' },
      {
        say: 'Now a failure. At 200 MHz the period is 5 ns, and the same 9.0 ns path is far too long. The slack is minus 4 ns. What are the cures?',
        board: {
          title: 'Ways to fix a failing path',
          lines: [
            '1. Slow the clock (always works, costs speed)',
            '2. Simplify the logic on the path',
            '3. Pipeline: put a register in the middle',
            '4. Let the tool try harder (placement, effort)',
          ],
        },
      },
      {
        say: 'Pipelining splits one long path into two shorter ones with a register between them. The clock can now be set by the longer half, not the whole.',
        board: {
          title: 'Worked case: pipelining',
          lines: [
            'One path: t_cq 0.5 + logic 12 + setup 0.5 = 13 ns',
            'Fastest clock: 1 / 13 ns = 77 MHz',
            'Split the logic: 6 ns + 6 ns, register between',
            'Each stage: 0.5 + 6 + 0.5 = 7 ns, so 143 MHz',
          ],
        },
      },
      { say: 'The price: the answer arrives one clock later. Latency grows by a cycle, but throughput, the answers per second, rises with the clock.' },
      {
        check: {
          ask: 'You pipeline a path, adding one register in the middle. What happens to the delay before the first answer appears?',
          replies: ['It shrinks by half', 'It stays the same', 'It grows by one clock cycle', 'It drops to zero'],
          right: 2,
          why: 'The answer now passes through one more register, so it takes one more clock edge to come out. The reward is a faster clock, so more answers per second.',
        },
      },
      { say: 'Now hold time, a different animal. Setup asks: did the data arrive in time? Hold asks: did the old data stay long enough after the edge?' },
      {
        say: 'Lowering the clock frequency helps setup because it gives the data more time. It does not help hold at all. Hold does not depend on the period.',
        board: {
          title: 'Setup against hold',
          lines: [
            'Setup: data too slow. Cure: slower clock, shorter path.',
            'Hold: data too fast. A slower clock does not help.',
            'Hold is fixed by the tools adding a little delay',
            'On an FPGA the tools usually handle hold for you',
          ],
        },
      },
      {
        check: {
          ask: 'A path fails HOLD in the timing report. A teammate suggests halving the clock frequency. Will that fix it?',
          replies: ['Yes, a slower clock fixes every violation', 'Yes, but only on an FPGA', 'No, hold does not depend on the clock period', 'No, hold needs a faster clock'],
          right: 2,
          why: 'Hold compares when the new data arrives with when the flip-flop is done holding the old value, both relative to the same edge. The period never enters, so slowing the clock changes nothing.',
        },
      },
      {
        say: 'Last case: two clocks. A signal from another clock changes at moments unrelated to yours, so setup and hold cannot be promised. It can go metastable.',
        board: {
          title: 'Crossing between clocks',
          lines: [
            'A single bit: two flip-flops in the new domain',
            'A group of bits: never just two flops each',
            'Use a handshake or a FIFO with Gray-coded pointers',
            'Rule: tell the tools which clocks are unrelated',
          ],
        },
      },
      {
        lab: {
          title: 'Overclocking the glass processor',
          at: 2,
          intro: 'Come to the glass processor. Henryk lets you raise the clock until the slowest path cannot keep up. Watch the lamps.',
          steps: [
            {
              do: 'Pull the lever once at the safe speed',
              see: 'One pull is one rising clock edge. The program counter lamps step and every register shows the value you expect.',
            },
            {
              do: 'Raise the clock until the slowest path fails',
              see: 'One register now holds a wrong pattern. The signal had not arrived when the edge came, so it captured a half-changed value. Setup failed.',
            },
            {
              do: 'Insert a pipeline register in the slow path and rerun',
              ask: 'With the register inserted, the same fast clock now works. What changed?',
              replies: ['The path got longer', 'Each stage is shorter than the period', 'The processor got smaller'],
              right: 1,
              why: 'Splitting the path gave each half less logic. Each stage now fits within one period, so no register catches a half-changed value.',
            },
          ],
          after: 'You have just closed timing by hand: find the slowest path, split it, check again.',
        },
      },
      { say: 'Make these a reflex: convert megahertz to nanoseconds, add the three parts of the path, then subtract from the period.' },
      {
        solve: {
          title: 'Find the slack',
          prompt: 'The clock is 125 MHz. A path has t_cq = 0.6 ns, logic = 6.9 ns and t_setup = 0.4 ns. What is its slack in nanoseconds?',
          answer: 0.1,
          tolerance: 0.005,
          unit: 'ns',
          hints: [
            'First find the period: 1000 ÷ 125 MHz, in nanoseconds.',
            'The period is 8 ns. Add the path: 0.6 + 6.9 + 0.4.',
            'The path is 7.9 ns. Slack = 8 - 7.9.',
          ],
          solution: 'Period = 1000 ÷ 125 = 8 ns. Path = 0.6 + 6.9 + 0.4 = 7.9 ns. Slack = 8 - 7.9 = +0.1 ns. It meets timing, but only just.',
          after: 'A slack of 0.1 ns passes today. A bigger chip or a hotter room could turn it negative.',
        },
      },
      {
        solve: {
          title: 'The pipelined clock',
          prompt: 'A path has t_cq = 0.5 ns, logic = 12 ns, setup = 0.5 ns. You split the logic into two stages of 6 ns each. Fastest clock after the split, in MHz (round to the nearest MHz)?',
          answer: 143,
          tolerance: 1,
          unit: 'MHz',
          hints: [
            'Each stage must fit: t_cq + its logic + t_setup.',
            'That is 0.5 + 6 + 0.5 = 7 ns.',
            'Frequency in MHz is 1000 divided by the period in ns: 1000 ÷ 7.',
          ],
          solution: 'Each stage takes 0.5 + 6 + 0.5 = 7 ns. The clock can be as fast as 1000 ÷ 7 ≈ 142.86 MHz, so about 143 MHz. Before the split it was 1000 ÷ 13 ≈ 77 MHz.',
        },
      },
      { say: 'One warning for real tools. If a clock is not constrained, the tool has nothing to check against, and a clean report means nothing.' },
      { explain: { ask: 'In your own words: why can a slower clock fix a setup violation but not a hold violation?', look: ['setup', 'hold', 'period', 'time'], model: 'Setup is about data arriving before the next edge, so a longer period gives it more time. Hold is about the data not changing too soon after the same edge, and the period does not enter into it.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Slack = clock period - (t_cq + logic + setup). Positive meets timing; negative fails.',
      'To fix a slow path, shorten it, or split it with a pipeline register: a faster clock for one more cycle of latency.',
      'A hold violation does not depend on the clock period, so slowing the clock does not cure it.',
      'Signals crossing between clocks need a synchronizer, and groups of bits need a handshake or FIFO.',
    ],
    words: [
      { term: 'slack', means: 'the spare time on a path: period minus the delay along it' },
      { term: 'pipelining', means: 'splitting a long path with registers so the clock can run faster' },
      { term: 'latency', means: 'how many clock cycles pass before an answer appears' },
      { term: 'throughput', means: 'how many answers come out per second' },
      { term: 'hold time', means: 'how long a flip-flop’s input must stay steady after the clock edge' },
      { term: 'clock domain', means: 'the set of flip-flops that share one clock' },
    ],
    homework: {
      deed: 'Fill in a timing worksheet for three paths at three clock speeds',
      how: "1. On paper or in a spreadsheet, invent three paths. Give each t_cq between 0.4 and 0.8 ns, a logic delay between 2 and 12 ns, and t_setup between 0.2 and 0.5 ns.\n2. For each path, find the slack at 50 MHz, 100 MHz and 200 MHz (periods 20, 10 and 5 ns).\n3. Mark each cell PASS or FAIL.\n4. For one failing path, write how you would split it with a pipeline register and the new fastest clock.\n5. Keep the sheet.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cpe202-9',
    title: 'The Pull Request: Reviewing a Teammate’s Hardware',
    minutes: 13,
    goals: [
      'Review a Verilog change with a checklist, not a hunch',
      'Run a linter and say what it can and cannot catch',
      'Write a review comment that is specific, reasoned and kind',
    ],
    steps: [
      {
        say: 'Unit two was practice. Now the job. People who design hardware read far more code than they write, and the way they read it is a review.',
        board: {
          title: 'CPE 202 · Lesson 9: The pull request',
          lines: [
            'The case: a teammate’s LED dimmer',
            'A checklist for reading Verilog',
            'Lint: what a tool catches for free',
            'Writing a comment worth reading',
          ],
        },
      },
      { say: 'Your teammate Priya has opened a pull request, a proposed change that waits for a teammate to read it. It adds a dimmer for an LED, built from PWM.' },
      { say: 'PWM, pulse-width modulation, switches a signal on and off very fast. The fraction of time it is on, the duty cycle, sets how bright an LED looks.' },
      {
        say: 'Here is her module. A counter c runs round and round. The LED is on while c is below the wanted level d. Read it before I say a word.',
        board: {
          title: 'Priya’s pull request',
          code: `module pwm (input clk, input [7:0] d,
            output led);
  reg [7:0] c;
  always @(posedge clk)
    c = c + 1;
  assign led = (c < d);
endmodule`,
        },
      },
      { say: 'Do not start with what you would change. First say what it is meant to do. Then read it against a list. A list catches what a mood misses.' },
      {
        say: 'Here is a checklist built from units one and two. Every hardware review asks these things before it asks anything about style.',
        board: {
          title: 'A hardware review checklist',
          lines: [
            'Reset: does every register start somewhere known?',
            '<= in clocked blocks, = in combinational ones?',
            'Widths: does any value lose or gain bits?',
            'Latches: does every output have a value always?',
            'Names, parameters, and a test that proves it',
          ],
        },
      },
      { say: 'Walk it. Reset: c has none, so in simulation it starts as X and stays X. Clocked assignment: c = c + 1 uses an equals sign where <= belongs.' },
      { say: 'Widths: a plain 1 is 32 bits wide, so check each sum against its wire. Names: a port called d tells you nothing. And there is no testbench.' },
      { say: 'One finding is about behavior. Because c is below d, a level of 255 is on for 255 of 256 clocks. It can never be fully on. That may be fine, but ask.' },
      {
        say: 'Before humans spend time, let tools take the cheap findings. The standard tool is a linter. Verilator can lint with verilator --lint-only -Wall.',
        board: {
          title: 'Tools a reviewer runs first',
          lines: [
            'Verilator --lint-only -Wall: style, width and latch checks',
            'Yosys synth; stat: what the design becomes',
            'The simulator: does the testbench pass?',
            'Lint is quick; it cannot know what you meant',
          ],
        },
      },
      {
        check: {
          ask: 'Verilator’s lint prints a width warning on a line in the pull request. What is the best first move?',
          replies: ['Ignore it: lint is always noisy', 'Ask the author to turn off the check', 'Read it: width warnings often point at a lost bit', 'Merge now and fix it later'],
          right: 2,
          why: 'A width warning means a value was cut or extended. That is where lost bits and wrong sums hide, so read it. Some warnings are harmless, but you decide that after reading.',
        },
      },
      {
        say: 'Now the writing. A good comment has three parts: what you saw, why it matters, and what you suggest. Say it about the code, never the person.',
        board: {
          title: 'A review comment worth reading',
          lines: [
            'Saw: the exact line and what it does',
            'Why: what goes wrong because of it',
            'Suggest: a concrete fix, as a question or offer',
            'Mark each: blocking, or a nit (small, optional)',
            'About the code. Never about the person.',
          ],
        },
      },
      {
        check: {
          ask: 'The pull request has `always @(posedge clk) c = c + 1;`. Which review comment is the best?',
          replies: ['Wrong. Fix it.', 'Why did you write it like this?', 'I would do this differently.', 'Use <= here: = can update registers in the wrong order. Please change it.'],
          right: 3,
          why: 'It names the line, gives the reason, and says what to do, without blaming anyone. The first three leave the author guessing what is wrong and why.',
        },
      },
      { say: 'Two more duties. Check the license of any pasted-in code: you cannot use what you have no right to use. And never approve what you did not read.' },
      {
        lab: {
          title: 'Linting the pull request',
          at: 1,
          intro: 'Come to the logic bench. We will run the linter on Priya’s module and then see what it missed.',
          steps: [
            {
              do: 'Run verilator --lint-only -Wall on pwm.v',
              see: 'It warns about the blocking assignment in the clocked block. It says nothing about the missing reset, because lint cannot know you wanted one.',
            },
            {
              do: 'Fix it by using <= and lint again',
              ask: 'The linter is now silent. Is the module correct?',
              replies: ['Yes: lint is clean', 'No: lint cannot see a missing reset or a missing test', 'Yes, once it simulates once'],
              right: 1,
              why: 'Lint reads code against rules. It cannot know that you wanted a reset or that nobody tested the duty cycle. A clean lint is a start, not a verdict.',
            },
            {
              do: 'Open the simulation and watch c from time zero',
              see: 'The counter c is X from the very first instant and never changes. The missing reset is the bug the linter never mentioned.',
            },
          ],
          record: 'In your own words: what did the linter catch, and what did only the simulation show?',
          after: 'Use the tools for the cheap findings, and spend your own attention on what only a reader can see.',
        },
      },
      {
        solve: {
          title: 'How fast is the PWM?',
          prompt: 'The board clock is 25 MHz, and the 8-bit counter c wraps every 256 clocks. How many kilohertz is the PWM, one full on-off cycle per wrap? Round to two decimals.',
          answer: 97.66,
          tolerance: 0.05,
          unit: 'kHz',
          hints: [
            'One PWM cycle takes 256 clock periods.',
            'So the PWM frequency is the clock frequency divided by 256.',
            '25,000,000 ÷ 256 = 97,656 Hz. Now convert to kilohertz.',
          ],
          solution: '25,000,000 Hz ÷ 256 = 97,656.25 Hz, which is about 97.66 kHz. That is far above what the eye can notice, so the LED looks steadily dim, not flickering.',
        },
      },
      {
        code: {
          title: 'Write the review comment',
          kind: 'write',
          prompt: 'Write your review comment on the missing reset in Priya’s pwm module. Name the problem, say why it matters, and ask for a fix. Be kind and specific.',
          starter: 'This is wrong. Fix it.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Between 2 and 7 sentences', sentences: [2, 7] },
            { name: 'Names the reset', uses: '\\breset\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|so that|otherwise|which means)\\b', flags: 'i' },
            { name: 'Asks politely for a fix', uses: '\\b(please|could you|would you|can you|consider)\\b', flags: 'i' },
            { name: 'Is about the code, not the person', lacks: '\\b(stupid|obviously|sloppy|lazy|careless)\\b', flags: 'i' },
          ],
          hints: [
            'Start by naming the thing: the counter c has no reset.',
            'Give the reason: in simulation it starts as X, and X plus one is still X.',
            'End with a request: could you add a reset input and clear c in it?',
          ],
          solution: 'Priya, thanks for the PR. The dimmer idea is clean. The counter c has no reset, so it starts as X in simulation and stays X, because X plus one is still X. On a chip it would start at an unknown value. Could you add a reset input and clear c with it? I would also use <= in that block. Happy to look again once it is in.',
          review: 'Look for: the missing reset named, a reason, a concrete suggestion, a kind tone, and no blame on the person.',
          after: 'Notice the order: what, why, what to do. That is a comment an author can act on in one read.',
        },
      },
      { note: { prompt: 'Write three questions you will ask of every Verilog change you review.', example: 'Does every register have a reset? …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Review with a checklist: reset, <= and =, widths, latches, names, and a test. A list catches what a mood misses.',
      'Lint is quick and catches width, latch and style problems. It cannot know a reset is missing.',
      'A good comment says what you saw, why it matters and what to do, about the code and not the person.',
      'Check licenses on pasted code, and never approve what you did not really read.',
    ],
    words: [
      { term: 'pull request', means: 'a proposed change to a project, held for teammates to review before it is merged' },
      { term: 'code review', means: 'a teammate reading a change to find bugs and improve it before it is accepted' },
      { term: 'lint', means: 'automatic checking of code against rules, without running it' },
      { term: 'PWM', means: 'pulse-width modulation: switching on and off fast so the on-fraction sets the effect' },
      { term: 'duty cycle', means: 'the fraction of each PWM cycle that the signal is on' },
      { term: 'nit', means: 'a small, optional point in a review, such as a name or spacing' },
    ],
    homework: {
      deed: 'Review your own Verilog as if a teammate wrote it',
      how: "1. Pick the best Verilog you have written so far, such as the counter from lesson 6.\n2. Read it with the checklist: reset, <= and =, widths, latches, names, a test.\n3. Write five review comments in a text file, each with what, why and a suggestion. Mark each blocking or nit.\n4. If you have Verilator installed (free), run verilator --lint-only -Wall on it and add what it says.\n5. Fix at least two things. Keep the comments file.",
      link: 'https://verilator.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cpe202-10',
    title: 'From Request to Spec: Debouncing a Button',
    minutes: 14,
    goals: [
      'Turn a vague request into questions, a spec and a block diagram',
      'Size a debounce counter from a clock rate and a bounce time',
      'Write an interface table that another engineer can use',
    ],
    steps: [
      {
        say: 'Here is a request, word for word: press the button and the four LEDs count up by one. It has to work every time. Demo is Friday. Where do you start?',
        board: {
          title: 'CPE 202 · Lesson 10: Request to spec',
          lines: [
            'Ask the questions before the code',
            'Write the spec: a port table',
            'Draw the block diagram',
            'Debounce: size it from the real numbers',
          ],
        },
      },
      { say: 'Not with Verilog. A design that answers the wrong question is perfect and useless. First turn the vague request into facts everyone agrees on.' },
      {
        say: 'Here are the questions this one needs. Each hides a decision the requester has not noticed yet.',
        board: {
          title: 'Questions to ask first',
          lines: [
            'What is the clock? Which board and pins?',
            'Does a press read 1 or 0? (Boards differ.)',
            'What happens after 15? Wrap to 0?',
            'Held down: count once, or keep counting?',
            'What do the LEDs show right after power-up?',
          ],
        },
      },
      { say: 'Many of these you can answer yourself from the board’s manual and its schematic. Ask a person only what the documents cannot tell you.' },
      {
        say: 'Next, write the answers as a spec, and the heart of a spec is a port table: every signal, its direction, its width and its meaning.',
        board: {
          title: 'The port table',
          lines: [
            'clk    in   1  100 MHz system clock',
            'rst    in   1  synchronous reset, active high',
            'btn_n  in   1  button: 0 when pressed (asynchronous)',
            'leds   out  4  the count in binary, leds[0] lowest',
            'After 15, the next press wraps to 0',
          ],
        },
      },
      { say: 'Notice the name btn_n. A trailing _n marks a signal that is active when low. Name it once and a reader never has to guess which way it points.' },
      {
        say: 'Then the block diagram: boxes and arrows, one box for each small module. Each box can be written and tested alone.',
        board: {
          title: 'The block diagram',
          lines: [
            'btn_n -> [invert] -> [2-flop sync]',
            '  -> [debounce 10 ms] -> [rising edge]',
            '  -> [4-bit counter] -> leds',
            'Each box: one small module with its own test',
          ],
        },
      },
      { say: 'Why debounce? A mechanical switch does not close cleanly. Its contacts chatter for a few milliseconds, and the edge detector counts every chatter.' },
      { say: 'The fix: only believe a new button value once it has stayed the same for a while. The datasheet of the actual switch tells you how long it can bounce.' },
      {
        say: 'Here is the module. The counter climbs while noisy disagrees with clean, and restarts whenever they agree. Only a steady disagreement wins.',
        board: {
          title: 'The debounce module',
          code: `module debounce #(parameter N = 1_000_000) (
  input clk, rst, noisy, output reg clean);
  reg [$clog2(N)-1:0] cnt;
  always @(posedge clk)
    if (rst) begin cnt <= 0; clean <= 0; end
    else if (noisy == clean) cnt <= 0;
    else if (cnt == N-1) begin
      clean <= noisy;  cnt <= 0;
    end else cnt <= cnt + 1;
endmodule`,
        },
      },
      {
        check: {
          ask: 'During a bounce, noisy flips up and down every few microseconds. What does the debounce counter do?',
          replies: ['It keeps climbing until N', 'It reaches N faster', 'It stops, holding at X', 'It keeps restarting, so clean waits until the input is steady'],
          right: 3,
          why: 'Each time noisy flips back to match clean, the counter resets to 0. Only an input that stays different for N clocks in a row changes clean. That is exactly what steady means.',
        },
      },
      {
        say: 'N comes from the clock and the time you want. It is the number of clocks in that time: clock rate divided by one thousand, times the milliseconds.',
        board: {
          title: 'Deriving N',
          lines: [
            'N = clock Hz ÷ 1000 × milliseconds',
            '100 MHz and 10 ms: 100,000 × 10 = 1,000,000',
            '$clog2(1,000,000) = 20 bits',
            'Take the bounce time from the switch’s datasheet',
          ],
        },
      },
      {
        check: {
          ask: 'The spec says "press the button", but boards differ: some buttons read 1 when pressed, others 0. When should you settle which?',
          replies: ['Never: just try both on the bench', 'At the testbench, after the design is done', 'Before coding: ask, or read the board’s schematic', 'After the demo, if it fails'],
          right: 2,
          why: 'This decision shapes a signal’s name and logic from the first line. The schematic usually answers it in a minute. Deciding late means rewriting what was already tested.',
        },
      },
      {
        check: {
          ask: 'A switch bounces for up to 4 ms. You choose a 10 ms debounce. Is that sensible?',
          replies: ['No: it must equal the bounce time exactly', 'Yes: well over the bounce, far too short for a person to notice', 'No: anything over 1 ms feels slow', 'Yes, but only under 1 ms'],
          right: 1,
          why: 'You want a margin above the worst bounce. A person’s press lasts 50 ms or more, so ten milliseconds is invisible to them but wide enough to ride out the chatter.',
        },
      },
      {
        lab: {
          title: 'Debouncing on Dalia’s board',
          at: 1,
          intro: 'Come to the logic bench. Dalia’s counter is wired to the button, and we can switch the 10 ms debounce on and off.',
          steps: [
            {
              do: 'Press five times with the debounce off',
              see: 'The four lamps show a count well past five. The chatter was counted as extra presses.',
            },
            {
              do: 'Switch the debounce on and press five times',
              ask: 'The debounce is on and you press five times. What do the lamps show?',
              replies: ['0101, which is five', '1011, which is eleven', '0000'],
              right: 0,
              why: 'The debounce lets each steady press through once and swallows the chatter. Five presses make a count of five.',
            },
            {
              do: 'Tap the button for about 3 ms with a signal generator',
              see: 'Nothing counts. A pulse shorter than the 10 ms window looks like noise, and the debounce ignores it. The price of a clean button is a short delay and short pulses lost.',
            },
          ],
          after: 'Every design choice has a cost. Writing it down in the spec is how the next engineer finds out.',
        },
      },
      {
        solve: {
          title: 'N for another board',
          prompt: 'A board runs at 12 MHz and its switch bounces for up to 2 ms. You choose a 5 ms debounce. What N does the debounce counter need?',
          answer: 60000,
          unit: 'clocks',
          hints: [
            'N is the number of clock cycles in 5 ms.',
            'Clock rate ÷ 1000 gives clocks per millisecond: 12,000,000 ÷ 1000.',
            '12,000 clocks per millisecond, times 5 milliseconds.',
          ],
          solution: '12 MHz is 12,000,000 clocks a second, so 12,000 clocks per millisecond. Five milliseconds is 12,000 × 5 = 60,000 clocks. N = 60,000.',
        },
      },
      {
        solve: {
          title: 'Bits for that counter',
          prompt: 'The counter must count up to N − 1 = 59,999. How many bits does it need?',
          answer: 16,
          unit: 'bits',
          hints: [
            'n bits count 0 up to 2^n − 1.',
            '2^15 = 32,768 is too small.',
            '2^16 = 65,536 is enough for 59,999.',
          ],
          solution: 'Fifteen bits reach 32,767, which is not enough. Sixteen bits reach 65,535, which covers 59,999. Answer: 16 bits, the same as $clog2(60000).',
        },
      },
      { note: { prompt: 'Write the first three questions you would ask before building a button-controlled counter.', example: 'Does the button read 1 or 0 when pressed? …' } },
      { say: 'Last, tell the requester what you decided. Lead with the result, list your assumptions, and ask only what you could not answer yourself.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Turn a vague request into questions first, then a spec with a port table and a block diagram.',
      'Name signals so their meaning is clear: a trailing _n means active when low.',
      'A debounce believes a new value only after it holds steady for N clocks. N is clock Hz ÷ 1000 × milliseconds.',
      'Say your assumptions and the costs of your choices in the spec, and ask only what the documents cannot answer.',
    ],
    words: [
      { term: 'spec', means: 'a written description of what a design must do, agreed before building it' },
      { term: 'port table', means: 'a list of every signal of a module: name, direction, width and meaning' },
      { term: 'block diagram', means: 'a drawing of boxes and arrows showing the parts of a design and how they connect' },
      { term: 'debounce', means: 'wait for a switch value to hold steady before trusting it' },
      { term: 'active-low', means: 'a signal that means yes when it is 0, usually named with _n' },
      { term: 'margin', means: 'room kept above the worst case, such as a debounce time well over the switch’s bounce' },
    ],
    homework: {
      deed: 'Write a one-page spec for a button-counter with a port table',
      how: "1. Pick a real board you could use (look up its manual online), or invent one with a clock rate.\n2. List five questions you would ask about a button that counts. Answer the ones the manual answers.\n3. Write a port table: name, direction, width and meaning, for each signal. Mark any active-low signal with _n.\n4. Sketch the block diagram with a pen: invert, synchronizer, debounce, edge, counter.\n5. Work out N and the counter width for a 10 ms debounce at your board's clock. Keep the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cpe202-11',
    title: 'The FPGA Flow: Constraints, Reports and Timing Closure',
    minutes: 14,
    goals: [
      'Name the steps from Verilog to a programmed FPGA',
      'Read a utilization report and a timing summary',
      'Choose an honest fix when a design fails timing',
    ],
    steps: [
      {
        say: 'The case: Maya’s design works in simulation. She added a 32-bit multiplier, and now the tool says timing failed by 1.4 nanoseconds at 100 megahertz.',
        board: {
          title: 'CPE 202 · Lesson 11: The FPGA flow',
          lines: [
            'Synthesis, place and route, bitstream',
            'Constraints: pins and clocks',
            'Reading utilization and timing reports',
            'Fixing it honestly',
          ],
        },
      },
      {
        say: 'Your job is to read what the tools say and decide what to do. First the flow: three steps turn your text into a programmed chip.',
        board: {
          title: 'From Verilog to a lit board',
          lines: [
            'Synthesis: text -> lookup tables and flip-flops',
            'Place and route: choose where each goes, wire it',
            'Timing check: does every path fit its clock?',
            'Bitstream: the file that programs the chip',
            'Program the board, usually over USB',
          ],
        },
      },
      { say: 'The tools have names. Vivado is AMD’s, for the chips Xilinx made. Quartus is Altera’s. Yosys and nextpnr are free and open source.' },
      { say: 'The open-source tools work with several small families, such as iCE40 and ECP5. A student can run the whole flow on a laptop with no license at all.' },
      {
        say: 'The tools know your Verilog, not your board. A constraints file tells them which pin is the clock, which are the LEDs, and how fast the clock runs.',
        board: {
          title: 'Constraints, in Vivado’s style',
          code: `set_property PACKAGE_PIN <pin> [get_ports clk]
set_property IOSTANDARD LVCMOS33 [get_ports clk]
create_clock -period 10.000 [get_ports clk]`,
          lines: [
            'The board manual lists the pins and the voltage',
            'Open-source flows use a different file, same idea',
          ],
        },
      },
      { say: 'Without the last line, the tool has no clock period to check against. It cannot tell you a path is too slow, and a clean report is meaningless.' },
      {
        say: 'Two reports matter first. Utilization says how much of the chip you used. Timing says whether every path meets its clock.',
        board: {
          title: 'The two reports',
          lines: [
            'Utilization: LUTs, flip-flops, block RAM, DSP slices',
            'A LUT is a tiny memory that works as any small gate',
            'WNS: worst negative slack, the single worst path',
            'TNS: total of all the failing slack',
            'WHS: worst hold slack. Zero or more is a pass.',
          ],
        },
      },
      {
        check: {
          ask: 'A timing summary shows WNS = −0.8 ns. What does that tell you?',
          replies: ['The design has 0.8 ns to spare', 'The worst path misses its clock by 0.8 ns', 'The clock is 0.8 ns too fast on every path', 'Hold time is failing by 0.8 ns'],
          right: 1,
          why: 'WNS is the slack of the single worst setup path. Negative means that path takes 0.8 ns longer than the clock allows, so the design fails timing at that clock.',
        },
      },
      { say: 'Back to Maya. WNS minus 1.4 ns at a 10 ns period means the worst path needs 11.4 ns. The design could run at about 88 megahertz, not 100.' },
      {
        say: 'Open the worst path. It lists each cell it crosses and the delay. Here it runs through the multiplier, then an adder, then into a register.',
        board: {
          title: 'Fixes, best first',
          lines: [
            'Check the constraints are right and complete',
            'Pipeline: a register between multiplier and adder',
            'Use the chip’s DSP block for the multiply',
            'Simplify or shorten the logic on that path',
            'Last: lower the clock, and say so out loud',
          ],
        },
      },
      { say: 'A DSP slice is a multiplier built into the chip, far faster than one made of LUTs. Tools often use it for a plain multiply; check the report.' },
      { say: 'Notice the order of work: read the report, find the one path, then pick the smallest change that fixes that path. Do not rewrite the whole design.' },
      { say: 'Beware the quiet fix. Change the constraint to 80 megahertz and the report turns green, and the product has changed. Tell the people who need 100.' },
      {
        check: {
          ask: 'A report says no timing violations, but the clock summary is empty. What should you conclude?',
          replies: ['Timing is perfect', 'The FPGA is too small', 'Hold is the only problem', 'The clock was never constrained, so the check means nothing'],
          right: 3,
          why: 'Timing analysis checks paths against a clock you declared. With no clock declared there is nothing to check against, so the tool reports no violations while verifying nothing.',
        },
      },
      {
        lab: {
          title: 'Reading Maya’s timing report',
          at: 0,
          intro: 'Come to the demonstration table. The synthesizer has run Maya’s design, and its reports are up on the screen.',
          steps: [
            {
              do: 'Open the timing summary',
              see: 'WNS is −1.400 ns and WHS is +0.050 ns, with many failing endpoints. Setup fails; hold passes.',
            },
            {
              do: 'Open the worst path',
              ask: 'The worst path runs from a 32-bit multiply through an adder into a register. Which fix attacks the cause?',
              replies: ['Lower the clock without telling anyone', 'Put a register between the multiplier and the adder', 'Delete the constraints file'],
              right: 1,
              why: 'The path is long because the multiply and the add are chained in one cycle. A register between them splits the path in two. The other two only hide the problem.',
            },
            {
              do: 'Add the register and run the flow again',
              see: 'WNS is now +0.6 ns. All timing constraints are met. The answer comes out one clock later than before.',
            },
            {
              do: 'Open the clock summary',
              see: 'It lists clk with a period of 10.000 ns. The clock was constrained, so the green report is a real result.',
            },
          ],
          record: 'In your own words: what are the first two things you check in a timing report?',
          after: 'Read the clock first, then the slack. Only then does a green report mean something.',
        },
      },
      {
        solve: {
          title: 'How much of the chip?',
          prompt: 'The chip has 20,800 LUTs. Maya’s design uses 5,200 of them. What percent of the LUTs is used?',
          answer: 25,
          unit: 'percent',
          hints: [
            'Percent used is used divided by total, times 100.',
            '5,200 ÷ 20,800 is one part in four.',
            'One quarter is 25 percent.',
          ],
          solution: '5,200 ÷ 20,800 = 0.25, which is 25 percent. A quarter full leaves plenty of room, so this design is limited by speed, not by size.',
        },
      },
      {
        solve: {
          title: 'The speed the path allows',
          prompt: 'At a 10 ns clock period, WNS is −1.4 ns. Roughly what is the fastest clock the worst path allows, in MHz? Round to one decimal place.',
          answer: 87.7,
          tolerance: 0.2,
          unit: 'MHz',
          hints: [
            'The path needs the period plus the miss: 10 + 1.4 ns.',
            'The path needs 11.4 ns.',
            'Frequency in MHz is 1000 divided by the period in ns: 1000 ÷ 11.4.',
          ],
          solution: 'The worst path takes 10 + 1.4 = 11.4 ns. The fastest clock is 1000 ÷ 11.4 ≈ 87.7 MHz. So 100 MHz is about 14 percent faster than this design can run.',
        },
      },
      { note: { prompt: 'Write the three numbers you read first in a timing summary and what each tells you.', example: 'WNS: the worst setup slack. …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Synthesis, place and route, timing check, then the bitstream: that is the whole flow from text to chip.',
      'Constraints tell the tools the pins and the clock. With no clock constraint, a clean timing report means nothing.',
      'WNS is the worst setup slack, and negative means the design fails at that clock. Utilization says how much of the chip you used.',
      'Fix failing timing by pipelining or using the DSP block, not by quietly lowering the clock.',
    ],
    words: [
      { term: 'LUT', means: 'lookup table: the FPGA’s basic gate, a tiny memory that can be any small function' },
      { term: 'place and route', means: 'choosing where each part sits on the chip and wiring them together' },
      { term: 'constraints file', means: 'a file telling the tools the pins, voltages and clock speeds of the design' },
      { term: 'WNS', means: 'worst negative slack: the slack of the single worst path' },
      { term: 'DSP slice', means: 'a fast multiplier-and-adder block built into many FPGAs' },
      { term: 'timing closure', means: 'getting every path to meet its clock' },
    ],
    homework: {
      deed: 'Run a free synthesis on a design and read its cell counts',
      how: "1. Download the free OSS CAD Suite (it bundles Yosys) from the YosysHQ page, or use any Yosys install.\n2. Save your counter from lesson 6 as counter.v.\n3. Run: yosys -p \"read_verilog counter.v; synth -top modn; stat\"\n4. Find the number of flip-flop cells and logic cells it prints. Check the flip-flop count against the bits you computed.\n5. Write three sentences on what the numbers mean. If you cannot install it, read a sample report on the Yosys documentation site and do step 5. Keep your notes.",
      link: 'https://github.com/YosysHQ/oss-cad-suite-build',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cpe202-12',
    title: 'Proving It and Handing It Off: Tests, Regression, README',
    minutes: 13,
    goals: [
      'Write a test plan and a testbench that reports PASS or FAIL',
      'Explain a regression and why a random test must print its seed',
      'Hand a design to another engineer so they can use it without you',
    ],
    steps: [
      {
        say: 'Your debounced counter works. Sam, a firmware engineer, needs it next week, and you will be away. The design is only done when Sam can use it alone.',
        board: {
          title: 'CPE 202 · Lesson 12: Proving and handing off',
          lines: [
            'A test plan tied to the spec',
            'Self-checking tests and regression',
            'Bug reports and seeds',
            'The README and the handoff note',
          ],
        },
      },
      {
        say: 'Start with a test plan: a short table that lists each thing the spec promises and the test that proves it. Nothing in the spec goes untested.',
        board: {
          title: 'A test plan',
          lines: [
            'Spec line               Test',
            'One press counts once   hold 50 ms, expect +1',
            'Chatter is ignored      toggle 1 ms x 5, expect +1',
            'Wraps 15 to 0           16 presses, expect 0',
            'Reset clears            reset mid-count, expect 0',
          ],
        },
      },
      {
        say: 'A testbench that only draws waveforms needs a human to read them. A self-checking one compares to an expected value and prints PASS or FAIL.',
        board: {
          title: 'A self-checking testbench',
          code: `integer errors = 0;
task check(input [3:0] got, exp);
  if (got !== exp) begin
    errors = errors + 1;
    $display("FAIL t=%0t got %h want %h",
             $time, got, exp);
  end
endtask
// at the end:
if (errors == 0) $display("PASS");
else $display("FAIL: %0d errors", errors);`,
        },
      },
      { say: 'Random stimulus finds corners you would never think of. But a failure you cannot repeat is a ghost. Print the seed, and the same seed replays it.' },
      {
        check: {
          ask: 'A random test fails once overnight and passes when you rerun it. What should the testbench have printed?',
          replies: ['The time of day', 'The seed that generated the stimulus', 'The name of the tester', 'Nothing: reruns fix it'],
          right: 1,
          why: 'With the seed you can replay the exact stimulus and watch it fail again. Without it, a once-a-night bug cannot be repeated, so it cannot be fixed or proved fixed.',
        },
      },
      {
        say: 'A regression runs every test after every change, with one command. A teammate’s change must never quietly break what already worked.',
        board: {
          title: 'A regression script',
          code: `#!/bin/sh
for t in tb_*.v; do
  iverilog -g2012 -o sim $t dut/*.v || exit 1
  vvp sim | tee out.txt
  grep -q PASS out.txt || exit 1
done
echo ALL PASS`,
          lines: ['On a team, a server runs this on every push'],
        },
      },
      { say: 'That server step is called continuous integration. GitHub Actions can do it free for a public project. A push that fails is seen that same day.' },
      {
        say: 'When a test does fail, the bug report you write decides how fast it is fixed. Give the reader everything they need to see it fail themselves.',
        board: {
          title: 'A bug report',
          lines: [
            'Expected: what the spec says should happen',
            'Saw: what happened instead, with the time or cycle',
            'To repeat: version, command, and the seed',
            'Waveform: the few signals that show it',
          ],
        },
      },
      {
        check: {
          ask: 'A teammate edits the expected value in a failing check so it prints PASS, without knowing why it failed. What is wrong?',
          replies: ['Nothing: a green run is a green run', 'It slows the regression', 'Expected values must stay in decimal', 'It may hide a real bug, so PASS stops meaning anything'],
          right: 3,
          why: 'The test failed for a reason. Changing the expected value without understanding it can bury a real bug. A test is only worth running while a PASS can be trusted.',
        },
      },
      {
        say: 'Now the handoff. A README is the first file Sam opens. It says what the block does, its ports, its assumptions, and how to run the tests.',
        board: {
          title: 'What a README holds',
          lines: [
            'What it does, in two sentences',
            'The port table, with clock and reset assumptions',
            'Latency: how many cycles from input to output',
            'How to run the tests (one command)',
            'Not tested, and known limits',
          ],
        },
      },
      { say: 'Say what you did not test. A line such as reset during a press is untested costs you nothing now, and saves Sam an afternoon on the bench.' },
      { say: 'Give Sam a version, not a folder. Tag the commit in git, so v1.0 means the same files for everyone. A folder named final-v3-real means nothing.' },
      { say: 'Safety work has the same habit on a larger scale. Aircraft hardware follows DO-254 and cars follow ISO 26262: each requirement traced to a test.' },
      { say: 'You will not meet those standards on day one. But a test plan tied to a spec is the same habit, and it is the one an employer looks for first.' },
      {
        solve: {
          title: 'How long is the regression?',
          prompt: 'A regression has 40 tests that take 12 seconds each. Your machine runs 4 at the same time. How many seconds does the whole regression take?',
          answer: 120,
          unit: 'seconds',
          hints: [
            'Tests run 4 at a time, so they go in rounds.',
            '40 tests ÷ 4 at once = 10 rounds.',
            'Each round takes 12 seconds, so 10 × 12.',
          ],
          solution: '40 tests run 4 at a time make 10 rounds. Each round takes 12 s, so the regression takes 10 × 12 = 120 seconds. Serially it would take 480 s.',
          after: 'A regression that finishes in two minutes gets run. One that takes two hours gets skipped.',
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write your handoff message to Sam. Say what the block does, its clock and reset assumptions, its latency, and how to run the tests. Say one thing you did not test.',
          starter: 'Done. It works. Read the code.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'One to three paragraphs', paragraphs: [1, 3] },
            { name: 'States the clock', uses: '\\bclock\\b', flags: 'i' },
            { name: 'States the reset', uses: '\\breset\\b', flags: 'i' },
            { name: 'Gives the latency', uses: '\\b(latency|cycles?|delay|lags?)\\b', flags: 'i' },
            { name: 'Says how to run the tests', uses: '\\btests?\\b', flags: 'i' },
            { name: 'Does not brush the reader off', lacks: '\\b(obviously|trivial|read the code)\\b', flags: 'i' },
          ],
          hints: [
            'Open by saying what is ready and where: the tagged version.',
            'Then the assumptions: the clock rate, a synchronous active-high reset, how long a press must last.',
            'End with how to run the tests, what has not been tested, and an offer to help.',
          ],
          solution: 'Hi Sam, the debounced button counter is ready: tag v1.0 in the repo. It takes a noisy active-low button and drives a 4-bit count that goes up by one per press. It assumes a 100 MHz clock and a synchronous active-high reset, and a press must last at least 10 ms to count. The output lags a press by about 10 ms plus a few clock cycles. To run the tests, type make test; it prints PASS or FAIL. Not tested yet: a reset in the middle of a press. Tell me what you see on the board.',
          review: 'Look for: what it does, clock and reset assumptions, latency, how to run the tests, an honest limit, and a helpful close.',
          after: 'Sam can now start without you. That is what a handoff is for.',
        },
      },
      { explain: { ask: 'In your own words: why must a self-checking test print PASS or FAIL instead of only showing waveforms?', look: ['regression', 'automatic', 'human', 'compare'], model: 'A regression runs tests with no human watching, so each test has to decide for itself. It compares the output with the expected value and prints PASS or FAIL, which a script can read.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Tie a test plan to the spec so nothing it promises goes untested.',
      'A self-checking testbench compares to expected values and prints PASS or FAIL; a random test also prints its seed.',
      'A regression runs every test after every change with one command, so a change cannot quietly break old work.',
      'Hand off with a README, a tagged version and an honest list of what is untested.',
    ],
    words: [
      { term: 'test plan', means: 'a list of what the spec promises and the test that proves each item' },
      { term: 'self-checking testbench', means: 'a testbench that compares outputs to expected values and reports PASS or FAIL itself' },
      { term: 'regression', means: 'running all tests after every change to catch what broke' },
      { term: 'seed', means: 'the starting number of a random sequence, so the same stimulus can be replayed' },
      { term: 'continuous integration', means: 'a server that runs the tests on every change and shows the result' },
      { term: 'handoff', means: 'giving a design to someone else with what they need to use it alone' },
    ],
    homework: {
      deed: 'Write a README with a port table and a test line for a design',
      how: "1. Pick your best design so far and put it in its own folder with its testbench.\n2. Make the testbench self-checking: it must print PASS or FAIL: n errors at the end.\n3. Write README.txt with: two sentences on what it does, the port table, the clock and reset assumptions, the latency in cycles, the command that runs the test, and one thing you did not test.\n4. Run the test and paste its PASS line into the README. If you like, put the folder on a free GitHub repository and tag it v1.0.\n5. Keep the folder.",
      link: 'https://docs.github.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cpe202-13',
    title: 'Plan It: A Traffic-Light Controller',
    minutes: 13,
    goals: [
      'Write requirements, including one thing that must never happen',
      'Turn them into a state table, a port list and a test plan',
      'Plan four sittings so the project gets finished',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one thing and keep it: a traffic-light controller in Verilog. Today you plan it.',
        board: {
          title: 'CPE 202 · Lesson 13: Plan the project',
          lines: [
            'Why this project',
            'Requirements, and the safety rule',
            'States, ports and a test plan',
            'Four sittings, one log',
          ],
        },
      },
      { say: 'Why this one? It is small enough for four sittings. It uses a state machine, a timer, a testbench and a README. And it runs in a free simulator.' },
      { say: 'First, honesty: this is a learning model. Real signals use certified controllers with a separate monitor. Never wire this to a real intersection.' },
      {
        say: 'Requirements come first, in plain sentences. Each one must be something a tester can check as true or false.',
        board: {
          title: 'The requirements',
          lines: [
            'R1: two roads, NS and EW, each with red, yellow, green',
            'R2: NS green, NS yellow, all red, EW green, EW yellow, all red',
            'R3: green, yellow and the red gap lengths are parameters',
            'R4: never both open: one road open, the other red',
            'R5: reset starts the cycle at NS green',
          ],
        },
      },
      { say: 'Look at R4. Most requirements say what must happen. This one says what must never happen: a safety property, and the most important line here.' },
      { say: 'A safety property is checked at every single clock, not once. In lesson 15 your testbench will watch R4 every cycle and shout the moment it breaks.' },
      {
        say: 'Now the states. Six of them: three for each road. Each lasts a set number of ticks and then moves on in a fixed order.',
        board: {
          title: 'The state table',
          lines: [
            'NSG  NS green    G ticks  -> NSY',
            'NSY  NS yellow   Y ticks  -> AR1',
            'AR1  all red     R ticks  -> EWG',
            'EWG, EWY, AR2: the same for EW, ending back at NSG',
            'Six states: three bits in binary',
          ],
        },
      },
      { say: 'Time is a tick input. In a real build one tick is one second. In the testbench you can pulse tick every clock, and a whole cycle is over in a moment.' },
      {
        say: 'The timer is a down-counter loaded when a state is entered. At zero on a tick, the machine moves on. Parameters keep the numbers in one place.',
        board: {
          title: 'The port list',
          lines: [
            'clk, rst, tick   in, 1 bit each',
            'ns_r  ns_y  ns_g   out, 1 bit each: the NS lamps',
            'ew_r  ew_y  ew_g   out, 1 bit each: the EW lamps',
            'G, Y, R   parameters, in ticks (say 20, 4, 2)',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a safety property, rather than just a feature?',
          replies: ['The cycle runs NS first, then EW', 'The durations are parameters', 'When one road is green or yellow, the other is always red', 'Reset starts at NS green'],
          right: 2,
          why: 'A safety property says what must never happen. The others say what must happen. The never-property is checked every clock and a single violation is a failure.',
        },
      },
      {
        say: 'Plan the tests now, not later, in a table beside the requirements. Every requirement gets a test, and R4 gets a check on every clock.',
        board: {
          title: 'The test plan',
          lines: [
            'R2: record the order of states, compare to the list',
            'R3: measure each state’s length in ticks',
            'R4: check every clock: never both open',
            'R5: assert reset mid-cycle, expect NS green',
            'Tick gating: tick every 4th clock, same order',
          ],
        },
      },
      {
        check: {
          ask: 'A timer is loaded with G − 1 and counts down to 0, and the state changes on the tick when it reads 0. How many ticks does the state last?',
          replies: ['G − 1', 'G + 1', '2G', 'G'],
          right: 3,
          why: 'The values G−1, G−2 … 0 are G values, one per tick, and the change comes on the tick at 0. So the state lasts exactly G ticks. Loading G itself would make it last G + 1.',
        },
      },
      {
        check: {
          ask: 'Why make green, yellow and the red gap parameters instead of fixed numbers?',
          replies: ['So one design can run short times in tests and real times on a board', 'To make the code shorter', 'Because Verilog forbids constants', 'To use more of the chip'],
          right: 0,
          why: 'With parameters the testbench uses G = 3 and finishes in microseconds, while the real build uses G = 20. One design, no copy-and-edit, and the tested code is the shipped code.',
        },
      },
      {
        say: 'Scope matters. Do the core first. A pedestrian button or a night flashing mode makes good stretch goals, but only after the core passes its tests.',
      },
      {
        say: 'Plan the four sittings. This lesson plans it, lesson 14 builds it, lesson 15 tests and improves it, and lesson 16 finishes and shows it.',
      },
      {
        solve: {
          title: 'How long is the whole cycle?',
          prompt: 'Green lasts 20 ticks, yellow 4 and each red gap 2. The cycle is NS green, NS yellow, all red, EW green, EW yellow, all red. How many ticks is one full cycle?',
          answer: 52,
          unit: 'ticks',
          hints: [
            'One road’s share is green + yellow + red gap.',
            '20 + 4 + 2 = 26 ticks for each road.',
            'Two roads take turns, so double it.',
          ],
          solution: 'Each road gets 20 + 4 + 2 = 26 ticks, and there are two roads, so one cycle is 2 × 26 = 52 ticks. At one tick a second that is 52 seconds.',
        },
      },
      {
        solve: {
          title: 'Bits for the timer',
          prompt: 'The timer is loaded with the largest state length minus 1. With a green of 20 ticks the largest load is 19. How many bits does the timer register need?',
          answer: 5,
          unit: 'bits',
          hints: [
            'n bits count 0 up to 2^n − 1.',
            '2^4 = 16 only reaches 15, which is too small for 19.',
            '2^5 = 32 reaches 31, which covers 19.',
          ],
          solution: 'Four bits reach 15, not enough for 19. Five bits reach 31, which is enough. Answer: 5 bits. A 6-bit timer would let green be up to 64 ticks.',
        },
      },
      {
        code: {
          title: 'Write the safety requirement',
          kind: 'write',
          prompt: 'Write requirement R4 as a sentence a tester can check. Say what must never happen, and between which roads.',
          starter: 'Lights should be safe.',
          tests: [
            { name: 'Between 10 and 50 words', words: [10, 50] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Says never or must not', uses: '\\b(never|must not|shall not)\\b', flags: 'i' },
            { name: 'Names both roads', uses: '(north|\\bNS\\b)[\\s\\S]*(east|\\bEW\\b)|(east|\\bEW\\b)[\\s\\S]*(north|\\bNS\\b)', flags: 'i' },
            { name: 'Says both at the same time', uses: '\\b(both|same time|at once|together|simultaneous)', flags: 'i' },
            { name: 'Is not vague', lacks: '\\b(hopefully|if possible|should probably|try to)\\b', flags: 'i' },
          ],
          hints: [
            'Use the word never so the sentence is a safety property.',
            'Name the two roads: north-south and east-west.',
            'Say what they must never do at the same time: both be green or yellow.',
          ],
          solution: 'The north-south and east-west roads must never show green or yellow at the same time; at every clock at least one direction must show red.',
          review: 'Look for: a never statement, both roads named, the same time, and something a tester can check on every clock.',
          after: 'That sentence is exactly what your testbench will check on every clock.',
        },
      },
      { note: { prompt: 'Write the four sittings of your project and the one thing you will finish in each.', example: 'Sitting 1: plan and test plan. …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Write requirements a tester can check. One of them should say what must never happen: the safety property.',
      'Turn them into a state table, a port list and a test plan before writing any Verilog.',
      'Loading a timer with G−1 makes a state last G ticks. Parameters let one design run short in tests and long on a board.',
      'Plan four sittings, do the core first and keep a log. Stretch goals come after the tests pass.',
    ],
    words: [
      { term: 'requirement', means: 'a sentence saying what a design must do, written so it can be checked' },
      { term: 'safety property', means: 'a rule about what must never happen, checked on every clock' },
      { term: 'state table', means: 'a list of each state, how long it lasts and where it goes next' },
      { term: 'parameter', means: 'a constant set when a module is used, such as G, Y and R here' },
      { term: 'stretch goal', means: 'an extra feature to add only after the core works and passes its tests' },
      { term: 'project log', means: 'dated notes of what you did, kept as you go' },
    ],
    homework: {
      deed: 'Write the traffic-light plan: requirements, states, ports, tests',
      how: "1. Make a folder called traffic-light and a text file plan.txt inside it.\n2. Write requirements R1 to R5 in your own words, including the never rule.\n3. Draw the six-state diagram on paper and photograph it, and write the state table.\n4. Write the port list and choose your parameters (for example G = 20, Y = 4, R = 2).\n5. Write the test plan (one line per requirement) and your four sittings with dates.\n6. Start log.txt with today's date and one line. Keep the folder.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cpe202-14',
    title: 'Build It: The Controller, Piece by Piece',
    minutes: 14,
    goals: [
      'Write the controller in four small pieces and run it after each',
      'Load a timer so each state lasts exactly the right number of ticks',
      'Find the usual first bugs: off by one, no reset, no tick gate',
    ],
    steps: [
      {
        say: 'Today you build the controller from your plan. Build it in pieces, and run it after each piece. When something breaks, it is the piece you just added.',
        board: {
          title: 'CPE 202 · Lesson 14: Build it',
          lines: [
            'Piece 1: states and signals',
            'Piece 2: next-state logic',
            'Piece 3: the timer and state register',
            'Piece 4: the lamps',
          ],
        },
      },
      { say: 'Do not write all four pieces and then press run. That is how a ten-minute job turns into an evening of guessing which line is wrong.' },
      {
        say: 'Piece one: names for the six states and the signals that hold them. Nothing runs yet. Just check that it compiles.',
        board: {
          title: 'Piece 1: states and signals',
          code: `localparam NSG=0, NSY=1, AR1=2,
           EWG=3, EWY=4, AR2=5;
reg [2:0] state, next;
reg [5:0] left;      // ticks left in a state
wire done = (left == 0);`,
          lines: ['The module header holds clk, rst, tick, G, Y, R'],
        },
      },
      {
        say: 'Piece two: the next-state logic. It moves on only when a tick comes and the timer has run out. Note the default first.',
        board: {
          title: 'Piece 2: next-state logic',
          code: `always @(*) begin
  next = state;
  if (tick && done)
    case (state)
      NSG: next = NSY;
      NSY: next = AR1;
      AR1: next = EWG;
      EWG: next = EWY;
      EWY: next = AR2;
      default: next = NSG;
    endcase
end`,
        },
      },
      { say: 'The first line, next = state, is your latch insurance: with no tick, or time left, stay put. The default also catches any illegal state.' },
      {
        say: 'Piece three, part one: a small function gives the load value for each state, which is its length minus one.',
        board: {
          title: 'Piece 3a: the load value',
          code: `function [5:0] len(input [2:0] s);
  case (s)
    NSG, EWG: len = G - 1;
    NSY, EWY: len = Y - 1;
    default:  len = R - 1;
  endcase
endfunction`,
        },
      },
      {
        say: 'Part two: the clocked block. Reset, the state register and the timer all live together, and only a tick moves them.',
        board: {
          title: 'Piece 3b: the clocked block',
          code: `always @(posedge clk)
  if (rst) begin
    state <= NSG;  left <= G - 1;
  end else if (tick) begin
    state <= next;
    left  <= done ? len(next) : left - 1;
  end`,
        },
      },
      { say: 'Read the last line: on a tick, if time is up, load the next state’s length; if not, count down. Reset loads the first state’s length.' },
      {
        say: 'Piece four: the lamps. Each is a plain comparison on the state. Red is whatever is not green or yellow, so a road can never show two colors.',
        board: {
          title: 'Piece 4: the lamps',
          code: `assign ns_g = (state == NSG);
assign ns_y = (state == NSY);
assign ns_r = ~(ns_g | ns_y);
assign ew_g = (state == EWG);
assign ew_y = (state == EWY);
assign ew_r = ~(ew_g | ew_y);`,
          lines: ['Both roads red in AR1 and AR2'],
        },
      },
      { say: 'After each piece, simulate with short times: G = 3, Y = 2, R = 1, tick on every clock. Watch the state in the waveform against your table.' },
      {
        check: {
          ask: 'A state is loaded with G − 1 so that it lasts G ticks. Why the minus one?',
          replies: ['So the state lasts G + 1 ticks', 'Because Verilog counts from 1', 'Counting G − 1 down to 0 is G values, so G ticks', 'To save a flip-flop'],
          right: 2,
          why: 'The values G−1 down to 0 are G values, one per tick. The change happens on the tick that finds the timer at 0. Loading G would make the state last one tick too long.',
        },
      },
      {
        check: {
          ask: 'Which line in the next-state block protects against an accidental latch?',
          replies: ['next = state; before the case', 'The word endcase', 'wire done = (left == 0);', 'state <= next;'],
          right: 0,
          why: 'next gets a value on every path because it is set to state first. A forgotten branch then simply stays put. Without that default, next would have to remember its old value: a latch.',
        },
      },
      { say: 'Three mistakes you will meet: a timer one too long or short, a reset loading the wrong length, and a tick that never gates the register.' },
      {
        check: {
          ask: 'You simulate for the first time and every lamp is X. What is the most likely cause?',
          replies: ['The clock is too fast', 'rst was never pulsed, so state starts as X', 'The case has six branches', 'There are too many outputs'],
          right: 1,
          why: 'Registers start as X in the simulator. Until reset gives state and left a value, everything computed from them is X. Pulse rst for a clock or two at the start of the testbench.',
        },
      },
      {
        say: 'One habit for the whole project: after each piece works, save a snapshot. In git, commit it with a message like: timer loaded, states change on time.',
      },
      {
        lab: {
          title: 'The controller on Dalia’s board',
          at: 1,
          intro: 'Come to the logic bench. Dalia has loaded a finished controller onto her FPGA board with six lamps wired to the outputs.',
          steps: [
            {
              do: 'Pulse tick every clock with G=3, Y=2, R=1',
              see: 'The lamps step quickly: NS green for three ticks, NS yellow for two, both red for one, then the same for EW.',
            },
            {
              do: 'Slow the tick to once per second',
              see: 'Now each light lasts as many seconds as its parameter. The design is the same one: only the tick changed.',
            },
            {
              do: 'Change green from 20 to 30 and rebuild',
              ask: 'What do you edit in the Verilog to make green last 30 ticks?',
              replies: ['Only the G parameter', 'The next-state logic', 'The testbench only'],
              right: 0,
              why: 'The length lives in one parameter, and the timer and the tests read it from there. That is why the numbers were made parameters in the plan.',
            },
            {
              do: 'Press reset in the middle of EW yellow',
              see: 'The lamps jump back to NS green at once. Reset has priority over everything, as the requirement says.',
            },
          ],
          after: 'You have run a design you wrote on a real chip. Now it only needs proof.',
        },
      },
      {
        solve: {
          title: 'When does EW first go green?',
          prompt: 'With G = 3, Y = 2, R = 1 and a tick on every clock, reset releases with the machine in NSG. After how many ticks does the state first become EWG?',
          answer: 6,
          unit: 'ticks',
          hints: [
            'Add the lengths of the states before EWG: NSG, NSY and AR1.',
            'NSG lasts 3 ticks, NSY lasts 2, AR1 lasts 1.',
            '3 + 2 + 1 = 6 ticks.',
          ],
          solution: 'NSG lasts 3 ticks, NSY 2 and AR1 1. After 3 + 2 + 1 = 6 ticks the machine enters EWG.',
        },
      },
      {
        solve: {
          title: 'How big a timer?',
          prompt: 'A customer wants green to last up to 45 ticks. The timer is loaded with 44. How many bits does the timer register need?',
          answer: 6,
          unit: 'bits',
          hints: [
            'n bits count 0 up to 2^n − 1.',
            '2^5 = 32 is not enough to hold 44.',
            '2^6 = 64 is enough.',
          ],
          solution: 'Five bits reach 31, which is not enough for 44. Six bits reach 63, which covers it. Answer: 6 bits, which is what the piece-one code already uses.',
        },
      },
      { note: { prompt: 'List the four pieces in order, and what you will check in the waveform after each.', example: 'Piece 1: it compiles. …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Build in pieces and run after each one, so a failure points at the piece you just added.',
      'Give next a default before the case, and load a timer with the length minus one so a state lasts exactly its length.',
      'Compute the lamps from the state, with red as not green and not yellow, so a road cannot show two colors.',
      'Pulse reset first, run with short times, and tick every step off against your table.',
    ],
    words: [
      { term: 'localparam', means: 'a constant inside a module, used here to name the six states' },
      { term: 'down-counter', means: 'a counter that counts toward zero and changes something when it gets there' },
      { term: 'off by one', means: 'a count that is one too many or one too few, a very common bug' },
      { term: 'function', means: 'a small piece of combinational logic written once and used by name' },
      { term: 'commit', means: 'a saved snapshot of a project in git, with a message saying what changed' },
    ],
    homework: {
      deed: 'Build the controller in four pieces and simulate a full cycle',
      how: "1. Open EDA Playground (Icarus Verilog, tick EPWave), or use iverilog and GTKWave on your own computer.\n2. Type in pieces 1 to 4 one at a time. Run after each, and fix what the tool says.\n3. Write a small testbench: make a clock, pulse rst for two cycles, tick every clock, G = 3, Y = 2, R = 1, run 30 cycles.\n4. Screenshot the wave showing state and all six lamps for one whole cycle.\n5. Check the order and lengths against your plan from lesson 13.\n6. Add a dated line to log.txt about the bug you hit, if any, and keep your files.",
      link: 'https://edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cpe202-15',
    title: 'Check and Improve: Self-Checking Tests and Mutants',
    minutes: 14,
    goals: [
      'Write checks that watch the safety rule on every clock',
      'Use deliberately broken copies, called mutants, to test your tests',
      'Lint the design and write down what is still untested',
    ],
    steps: [
      {
        say: 'Your controller runs. Running is not proving. Today you try to break your own design, and you test your tests too.',
        board: {
          title: 'CPE 202 · Lesson 15: Check and improve',
          lines: [
            'A check on every clock',
            'Order and length of each state',
            'Mutants: do my tests have teeth?',
            'Lint and an honest list of limits',
          ],
        },
      },
      {
        say: 'First the safety rule from your plan. At every clock edge, the roads must not both be open, and each road must show exactly one lamp.',
        board: {
          title: 'Check the rule on every clock',
          code: `always @(posedge clk) begin
  if ((ns_g | ns_y) & (ew_g | ew_y)) begin
    errors = errors + 1;
    $display("FAIL both open %0t", $time);
  end
  if (ns_r + ns_y + ns_g != 1)
    errors = errors + 1;   // one lamp each
end`,
          lines: ['Repeat the lamp check for ew_*'],
        },
      },
      { say: 'A check made at the clock edge sees the lamps as they were just before the edge: the values the next stage would have used.' },
      {
        say: 'Next, order and length. Record how many ticks each state lasts and compare with the expected list. A wrong length is a failure, not a curiosity.',
        board: {
          title: 'Check order and length',
          lines: [
            'Expected: NSG 3, NSY 2, AR1 1, EWG 3, EWY 2, AR2 1',
            'Count ticks while the state stays the same',
            'When it changes, compare the count to the list',
            'Run through two full cycles, not just one',
          ],
        },
      },
      { say: 'Two more tests: reset in the middle of EW yellow, expecting NS green, and a run with tick every fourth clock: same order, four times slower.' },
      {
        check: {
          ask: 'Which expression flags the two roads both being open?',
          replies: ['ns_r & ew_r', 'ns_g ^ ew_g', '~(ns_g | ew_g)', '(ns_g | ns_y) & (ew_g | ew_y)'],
          right: 3,
          why: 'Open means green or yellow. The test fires when NS is open and EW is open at once. ns_r & ew_r is the safe all-red gap, so it would fire at the wrong moments.',
        },
      },
      { say: 'Tests are code too, and they can be wrong. A check that never fires may be a check that cannot fire. Mutants are how you find out.' },
      {
        say: 'Now the sharpest tool. A passing test only means something if it could have failed. So break your design on purpose, and see if tests notice.',
        board: {
          title: 'Mutants: broken on purpose',
          lines: [
            'M1: ew_g also on during NSG (two greens)',
            'M2: yellow lasts R ticks instead of Y',
            'M3: tick ignored, the timer runs every clock',
            'M4: reset loads the wrong length',
            'A mutant that passes the tests: your tests are weak',
          ],
        },
      },
      { say: 'If a mutant gets through, you have a missing test, not a broken design. Add the check that kills it, and your trust in the tests grows.' },
      { say: 'Keep it honest. Some mutants behave exactly like the original, so they can never be caught. Look at each survivor and decide which kind it is.' },
      {
        check: {
          ask: 'Your testbench passes on the design and also on a mutant where yellow lasts the wrong time. What does that tell you?',
          replies: ['The mutant is actually correct', 'The tests do not check durations, so they are too weak', 'The design has a latch', 'Reset is broken'],
          right: 1,
          why: 'A test that cannot tell the right design from a broken one proves little. The fix is a check on how long each state lasts, and then that mutant fails.',
        },
      },
      { say: 'When a test fails, go to the first moment something is wrong in the waveform, not the last. Then trace backwards: lamps, state, timer, tick, reset.' },
      {
        say: 'Then lint and measure. Run Verilator’s lint. Run a free synthesis to see the cell count. And report a speed only if a tool gave it to you.',
        board: {
          title: 'Improve, then write the limits',
          lines: [
            'Lint clean: names, widths, no latches',
            'A check that stops if G, Y or R is zero',
            'Comments on the state table in the code',
            'Speed: quote the tool’s number, or write not measured',
            'Untested: say it (illegal states, odd parameters)',
          ],
        },
      },
      { say: 'Write the limits down while they are fresh. A short, honest list in the README is worth more than a claim you cannot back up.' },
      {
        check: {
          ask: 'A test fails at 4,310 ns in the simulation. Where do you start looking?',
          replies: ['At time 0', 'At the very end of the run', 'Around 4,310 ns, then trace signals backwards from the first bad value', 'In the license file'],
          right: 2,
          why: 'The first wrong moment is closest to the cause. Later wrong values are usually effects of it. Look there, then follow the signals back toward their source.',
        },
      },
      {
        lab: {
          title: 'A mutant with two greens',
          at: 0,
          intro: 'Come to the demonstration table. We have two copies of the controller: the good one and mutant M1, where east-west is also green during NSG.',
          steps: [
            {
              do: 'Run the waveform of the mutant',
              see: 'During NSG both ns_g and ew_g are high at once. Two greens: exactly what R4 forbids.',
            },
            {
              do: 'Run the self-checking testbench on the mutant',
              see: 'It prints a FAIL line with the time of the first violation and ends with a FAIL summary of the errors counted.',
            },
            {
              do: 'Run the same testbench on the good design',
              see: 'It prints PASS and counts no errors across two full cycles and the tick-gating run.',
            },
            {
              do: 'Compare the two results',
              ask: 'The tests fail on the mutant and pass on the good design. What have you proved?',
              replies: ['The design is perfect', 'The tests can tell a broken design from a good one', 'The mutant was a good design'],
              right: 1,
              why: 'It shows these tests have teeth against this fault. It does not prove the design is perfect: only what you check is covered. That is why the limits go in the README.',
            },
          ],
          record: 'In your own words: why is a mutant that survives your tests useful to you?',
          after: 'A test that has never failed has never been shown to work.',
        },
      },
      {
        solve: {
          title: 'The cycle in ticks',
          prompt: 'In the test run G = 3, Y = 2 and R = 1. How many ticks is one full cycle through all six states?',
          answer: 12,
          unit: 'ticks',
          hints: [
            'One road’s share is G + Y + R.',
            '3 + 2 + 1 = 6 ticks per road.',
            'Two roads, so double it.',
          ],
          solution: 'Each road takes 3 + 2 + 1 = 6 ticks, and there are two roads, so one full cycle is 12 ticks.',
        },
      },
      {
        solve: {
          title: 'The cycle in clocks',
          prompt: 'The same cycle is 12 ticks, but the testbench gives a tick only every 4th clock. How many clock cycles does one full cycle take?',
          answer: 48,
          unit: 'clocks',
          hints: [
            'Each tick takes 4 clock cycles to come around.',
            'Multiply the ticks in a cycle by clocks per tick.',
            '12 × 4 clock cycles.',
          ],
          solution: 'A tick arrives every 4 clocks, so 12 ticks take 12 × 4 = 48 clock cycles. Run the gated test for at least 96 clocks to see two full cycles.',
        },
      },
      {
        code: {
          title: 'Model the checker',
          kind: 'js',
          prompt: 'Model your testbench checks. A frame is `{ ns, ew }`, each `\'G\'`, `\'Y\'` or `\'R\'`. Write `unsafe(frames)`: the indexes of frames where both roads are not red. Write `longestRun(frames, road, color)`: the longest run of consecutive frames where that road shows that color.',
          starter: `function make(nsText, ewText) {
  return [...nsText].map((c, i) => ({ ns: c, ew: ewText[i] }));
}

function unsafe(frames) {
  const bad = [];
  // push i when both roads are open (neither is 'R')
  return bad;
}

function longestRun(frames, road, color) {
  let best = 0;
  let run = 0;
  // count consecutive frames where frames[i][road] === color
  return best;
}

console.log(unsafe(make('GGYRRRRR', 'RRRRGGYR')).length);`,
          tests: [
            { name: 'a good cycle has no unsafe frame', run: "unsafe(make('GGYRRRRR', 'RRRRGGYR'))", expect: [] },
            { name: 'two greens at the start are found', run: "unsafe(make('GGYRRRRR', 'GGRRGGYR'))", expect: [0, 1] },
            { name: 'yellow with green is unsafe too', run: "unsafe(make('RYRG', 'RGRY'))", expect: [1, 3] },
            { name: 'NS green runs for 2', run: "longestRun(make('GGYRRRRR', 'RRRRGGYR'), 'ns', 'G')", expect: 2 },
            { name: 'EW red runs for 4, then breaks', run: "longestRun(make('GGYRRRRR', 'RRRRGGYR'), 'ew', 'R')", expect: 4 },
            { name: 'a color that never shows has a run of 0', run: "longestRun(make('GGYR', 'RRRR'), 'ns', 'X')", expect: 0 },
          ],
          hints: [
            'Loop with `for (let i = 0; i < frames.length; i++)`. Unsafe when `frames[i].ns !== \'R\' && frames[i].ew !== \'R\'`.',
            'For the run: if the frame matches, `run++` and `best = Math.max(best, run)`.',
            'If it does not match, set `run = 0`.',
          ],
          solution: `function make(nsText, ewText) {
  return [...nsText].map((c, i) => ({ ns: c, ew: ewText[i] }));
}

function unsafe(frames) {
  const bad = [];
  for (let i = 0; i < frames.length; i++) {
    if (frames[i].ns !== 'R' && frames[i].ew !== 'R') bad.push(i);
  }
  return bad;
}

function longestRun(frames, road, color) {
  let best = 0;
  let run = 0;
  for (let i = 0; i < frames.length; i++) {
    if (frames[i][road] === color) {
      run++;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
  }
  return best;
}

console.log(unsafe(make('GGYRRRRR', 'RRRRGGYR')).length);`,
          after: 'Your Verilog checks do the same two jobs on every clock: find any unsafe frame, and measure how long each color lasts.',
        },
      },
      { note: { prompt: 'Write down three mutants you will make of your own controller and the check that should kill each.', example: 'Mutant: yellow lasts too long. Check: …' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Check the safety rule on every clock, and check the order and length of every state, not only that the lamps light.',
      'A mutant is a deliberately broken copy. If your tests pass on a mutant, add the check that kills it.',
      'Debug from the first wrong moment in the waveform, then trace backwards toward its cause.',
      'Lint, quote a speed only if a tool gave it, and write down honestly what you did not test.',
    ],
    words: [
      { term: 'invariant', means: 'a rule that must hold on every clock, checked continuously' },
      { term: 'mutant', means: 'a copy of a design broken on purpose to see whether the tests notice' },
      { term: 'self-checking', means: 'a test that decides pass or fail by itself, with no one watching a waveform' },
      { term: 'tick gating', means: 'letting a register change only when a tick is high' },
      { term: 'untested', means: 'something the tests do not cover, written down honestly in the README' },
    ],
    homework: {
      deed: 'Make your testbench self-checking and test it with three mutants',
      how: "1. Add to your testbench: the safety check on every clock, a count of each state's length compared to the expected list, a reset in the middle of EW yellow, and a run with tick every 4th clock. End with PASS or FAIL: n errors.\n2. Run it on your design. It should print PASS.\n3. Make three mutants (change one thing each, such as a lamp, a length, or the tick). Run the test on each and write down KILLED or SURVIVED in a small table.\n4. For any survivor, add the check that kills it.\n5. Run Verilator's lint if you can, and write three lines of what is still untested. Keep the table and the testbench.",
      link: 'https://verilator.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cpe202-16',
    title: 'Finish and Show: Repo, README, Résumé and Interview',
    minutes: 13,
    goals: [
      'Package the project so a stranger can run it in three commands',
      'Write a résumé line that is honest, specific and checkable',
      'Tell the story of the project in sixty seconds, and plan what to learn next',
    ],
    steps: [
      {
        say: 'A project nobody can find or run might as well not exist. Today you package it, write it up and practice telling it.',
        board: {
          title: 'CPE 202 · Lesson 16: Finish and show',
          lines: [
            'A tidy folder and a README',
            'The résumé line',
            'The sixty-second story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with the folder. Keep it small and obvious, so a visitor finds each thing where they expect it.',
        board: {
          title: 'The project folder',
          code: `traffic-light/
  README.md
  LICENSE
  src/traffic.v
  tb/tb_traffic.v
  sim/run.sh
  docs/
    state-diagram.png
    waves.png
  log.txt`,
        },
      },
      {
        say: 'The README is the first file anyone opens. Use the outline from lesson 12, and add a picture and the proof.',
        board: {
          title: 'The README, section by section',
          lines: [
            'What it is, in two sentences, and the safety note',
            'The state diagram and the waveform',
            'How to run: three commands that work',
            'Results: your PASS line and the mutants killed',
            'Limits: what you did not test or measure',
          ],
        },
      },
      { say: 'The waveform picture matters most. Show one whole cycle with the state and six lamps, and label the states. A good picture beats a paragraph.' },
      { say: 'Add a license. With none, nobody else may legally reuse your work. MIT is a common, permissive choice. Credit any code that is not yours.' },
      { say: 'A free GitHub repository is the easiest way to show it. Its history shows how the project grew. Never upload passwords, keys or personal files.' },
      {
        say: 'A board is a bonus, not a requirement. A well-proved simulation beats a half-wired board. With a board you need pins and a one-hertz tick.',
        board: {
          title: 'If you have a board: a 1 Hz tick',
          lines: [
            'Constraints: pins for clk, rst and the six lamps',
            'A 12 MHz clock needs N = 12,000,000 for a 1 Hz tick',
            'Use the modulo-N counter from lesson 6 as the tick',
            'Say in the README which board and which tools',
          ],
        },
      },
      {
        check: {
          ask: 'You have no FPGA board. Is the project still worth showing?',
          replies: ['No: only a lit board counts', 'Only with a bigger design', 'Only if you leave out that it was simulated', 'Yes: simulate honestly, say so, and show the proof'],
          right: 3,
          why: 'Verified simulation is how the design work is really judged first. Say clearly that it is a simulation, show the passing tests and the waveform, and it stands on its own.',
        },
      },
      {
        say: 'Now the résumé line. Start with a strong verb, say what you built, how you proved it, and give one real number. Then stop.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you built + how you verified it + a number',
            'Designed a traffic-light controller in Verilog; verified',
            '  it with a self-checking testbench and [N] mutants',
            'Put in YOUR real numbers, and nothing you did not do',
            'Not: worked on, helped with, responsible for',
          ],
        },
      },
      { say: 'Every line on a résumé invites: tell me more. Claim timing and you need the report. Claim a board and you need the pins. Claim only what you did.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Worked on a traffic project.', 'Designed a Verilog traffic-light controller; tested it with a testbench and 3 mutants.', 'Expert in all hardware design.', 'Responsible for FPGA stuff.'],
          right: 1,
          why: 'It starts with a verb, names what was built, says how it was proved and gives a number. The others are vague, or claim more than a student project can show.',
        },
      },
      {
        say: 'In the interview you get about a minute. Use five beats: the problem, the design, how you proved it, one bug you found, and what you would do next.',
        board: {
          title: 'The sixty-second story',
          lines: [
            'Problem: a controller that is safe and adjustable',
            'Design: six states, a timer, parameters',
            'Proof: a check every clock, and mutants',
            'A bug: what you saw, and how you found it',
            'Next: what you would add or learn',
          ],
        },
      },
      { say: 'The bug is your best material. An off-by-one in the timer, told plainly, shows you debug like a professional. Never pretend there were none.' },
      { say: 'Job posts for hardware, FPGA and verification roles name Verilog, testbenches, timing and the tool flow. You have now used all four.' },
      { say: 'Next steps: CPE 301 for processors, CPE 302 for microcontrollers, SystemVerilog, a UART or VGA signal, or a pedestrian button as a stretch goal.' },
      {
        check: {
          ask: 'Which file does a visitor to your repository read first?',
          replies: ['The testbench', 'The license', 'The README', 'The log'],
          right: 2,
          why: 'The README is shown on the repository’s front page. If it does not say what the project is and how to run it, most visitors leave before opening anything else.',
        },
      },
      {
        solve: {
          title: 'N for a one-hertz tick',
          prompt: 'Your board clock is 12 MHz. What N does the modulo-N counter need to make a tick once a second?',
          answer: 12000000,
          unit: 'clocks',
          hints: [
            'N is the number of clocks in one second.',
            '12 MHz is 12 million clocks each second.',
            'N = 12,000,000.',
          ],
          solution: '12 MHz means 12,000,000 clocks every second. One tick per second needs one tick every 12,000,000 clocks, so N = 12,000,000.',
        },
      },
      {
        solve: {
          title: 'Bits for that counter',
          prompt: 'The counter must count from 0 to 11,999,999. How many bits does it need?',
          answer: 24,
          unit: 'bits',
          hints: [
            'n bits count 0 up to 2^n − 1.',
            '2^23 = 8,388,608 is too small.',
            '2^24 = 16,777,216 is enough.',
          ],
          solution: '23 bits reach 8,388,607, which is not enough. 24 bits reach 16,777,215, which covers 11,999,999. Answer: 24 bits.',
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your traffic-light project. Begin with a verb, say what you built and how you verified it, and include one real number.',
          starter: 'Responsible for a project about traffic lights.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Built|Developed|Implemented|Created|Wrote)\\b', flags: 'i' },
            { name: 'Names Verilog', uses: '\\bVerilog\\b', flags: 'i' },
            { name: 'Says how it was verified', uses: '\\b(testbench|simulat|verified|tested)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids vague phrases', lacks: '\\b(responsible for|helped|worked on|various|stuff)\\b', flags: 'i' },
          ],
          hints: [
            'Open with a verb: Designed, Built or Implemented.',
            'Add what and how: a traffic-light controller in Verilog, verified with a self-checking testbench.',
            'Add a real number, such as the mutants you made: caught all 3 of my broken versions.',
          ],
          solution: 'Designed a parameterized traffic-light controller in Verilog and verified it with a self-checking testbench that caught all 3 of my deliberately broken versions.',
          review: 'Look for: a strong verb, Verilog named, how it was verified, a real number, and no vague phrases or claims beyond the project.',
          after: 'That line is checkable: your repository holds the proof behind every word.',
        },
      },
      { explain: { ask: 'In your own words: tell the story of your project in four or five sentences, as you would to an interviewer.', look: ['state machine', 'testbench', 'bug', 'timer'], model: 'I built a traffic-light controller in Verilog: a six-state machine with a timer and parameters. I checked a safety rule on every clock, and I broke it on purpose to see my tests catch it. My bug was an off-by-one in the timer. Next I would add a pedestrian button.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Package the project: a clear folder, a README with a diagram, a waveform and three commands that work, and a license.',
      'A résumé line has a verb, what you built, how you verified it and a real number. Claim only what you did.',
      'Tell the story in five beats: problem, design, proof, one real bug, and what comes next.',
      'A verified simulation, honestly described, is a real project. A board is a bonus.',
    ],
    words: [
      { term: 'repository', means: 'a folder of a project tracked by git, often hosted online' },
      { term: 'README', means: 'the first file a visitor reads: what the project is and how to run it' },
      { term: 'license', means: 'a file stating what others may do with your work' },
      { term: 'portfolio', means: 'a collection of your projects shown to employers' },
      { term: 'résumé bullet', means: 'one line on a résumé that states what you did and proves it' },
      { term: 'verification', means: 'showing by tests that a design does what its spec says' },
    ],
    homework: {
      deed: 'Publish the project, write the README and a résumé line',
      how: "1. Tidy the folder as on the board: src, tb, sim, docs, log.txt.\n2. Write README.md with the five sections: what it is, diagram and waveform, how to run, results, limits.\n3. Add a LICENSE (MIT is a common choice) and put your name in it.\n4. Put it on a free GitHub repository (public), or zip it if you prefer. Do not include anything private.\n5. Write your résumé line and the five beats of your sixty-second story. Record yourself telling it on your phone and listen once.\n6. Ask a friend to follow your README from scratch and tell you where they got stuck. Fix that.",
      link: 'https://docs.github.com',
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
  {
    ask: 'wire [7:0] s = a + b; with a = 8\'d200 and b = 8\'d100. What does s hold?',
    replies: ['300', '255', '44', '0'],
    right: 2,
    why: 'The true sum is 300, but 8 bits hold only 0 to 255. The top bit is dropped, leaving 300 − 256 = 44. A 9-bit result wire would hold all of it.',
  },
  {
    ask: 'The clock is 100 MHz and you need a tick 10,000 times a second. What N does a modulo-N counter need?',
    replies: ['10,000', '1,000', '100,000', '10'],
    right: 0,
    why: 'N is clocks per tick: 100,000,000 ÷ 10,000 = 10,000. The counter counts 0 to 9,999 and ticks at 9,999, once every 10,000 clocks.',
  },
  {
    ask: 'A controller has 9 states. How many flip-flops hold its state in binary, and how many in one-hot?',
    replies: ['3 and 9', '4 and 4', '9 and 4', '4 and 9'],
    right: 3,
    why: 'Three bits give only 8 patterns, so binary needs 4 (16 patterns). One-hot uses one flip-flop per state, so 9. One-hot spends flip-flops to keep the next-state logic simple.',
  },
  {
    ask: 'At 200 MHz a path has t_cq 0.6 ns, logic 3.9 ns and setup 0.4 ns. What is its slack?',
    replies: ['−0.1 ns', '+0.1 ns', '+1.1 ns', '−0.9 ns'],
    right: 1,
    why: 'The period is 5 ns. The path takes 0.6 + 3.9 + 0.4 = 4.9 ns. Slack = 5 − 4.9 = +0.1 ns, so it meets timing by a narrow margin.',
  },
  {
    ask: 'A path fails HOLD in the timing report. Which change actually helps?',
    replies: ['Halve the clock frequency', 'Add a pipeline register to the path', 'Add a little delay to the fast data path', 'Raise the clock frequency'],
    right: 2,
    why: 'Hold fails when new data arrives too soon after the edge. A little extra delay on that path cures it, and the tools usually add it. The clock period has no effect on hold.',
  },
  {
    ask: 'The board clock is 50 MHz and you want a 4 ms debounce window. What N does the debounce counter need?',
    replies: ['200,000', '20,000', '2,000,000', '50,000'],
    right: 0,
    why: 'N = clock Hz ÷ 1000 × milliseconds = 50,000,000 ÷ 1000 × 4 = 200,000 clocks. At 50 MHz one millisecond is 50,000 clocks.',
  },
  {
    ask: 'Verilator lint reports nothing on your module. What can still be wrong with it?',
    replies: ['Nothing: lint proves correctness', 'Only the formatting', 'Only the license', 'A missing reset, or behavior the spec never asked for'],
    right: 3,
    why: 'Lint checks code against rules. It cannot know what you meant, so a missing reset or a wrong duty cycle can pass cleanly. Only tests against the spec show that.',
  },
  {
    ask: 'A timing summary shows WNS = +0.4 ns and WHS = −0.2 ns. What does it say?',
    replies: ['Both setup and hold pass', 'Setup passes but hold fails', 'Setup fails but hold passes', 'The clock is unconstrained'],
    right: 1,
    why: 'WNS is the worst setup slack, and +0.4 ns means setup is met. WHS is the worst hold slack, and −0.2 ns means hold fails. A hold failure needs the tools to add delay.',
  },
  {
    ask: 'A regression has 18 tests of 20 seconds each, and your machine runs 6 at a time. How long does it take?',
    replies: ['120 s', '20 s', '360 s', '60 s'],
    right: 3,
    why: '18 tests at 6 a time make 3 rounds of 20 seconds each, so 3 × 20 = 60 seconds. Run one after another it would take 360 seconds.',
  },
  {
    ask: 'In the controller a state must last G = 5 ticks, the change comes on the tick when the timer reads 0. What is the timer loaded with?',
    replies: ['3', '5', '4', '6'],
    right: 2,
    why: 'Loading 4 gives the values 4, 3, 2, 1, 0: five values, five ticks. The state changes on the tick that finds 0. Loading 5 would make it last six ticks.',
  },
];
