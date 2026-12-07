// CPE 301 — Computer Architecture. Professor Tomasz Wieczorek, the Logic Loft
// (the Coilworks, Coppercrown). RISC-V instructions and how they are encoded,
// the single-cycle datapath, pipelining and its hazards, and caches. Stations:
// 0 the demonstration table (the assembler, a four-slot cache), 1 the logic
// bench, 2 the glass processor (Henryk's lever: one pull is one tick of the
// clock; its lamps show the stages). The delays in lesson 2 and 3 are round
// teaching numbers, said to be so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cpe301-1',
    title: 'Instructions: How Code Becomes Machine Language',
    minutes: 14,
    goals: [
      'Read and write simple RISC-V assembly: arithmetic, loads, stores, branches',
      'Say how an instruction is stored as one 32-bit number',
      'Translate a short piece of C into instructions',
    ],
    steps: [
      {
        say: "Welcome to Computer Architecture. You have written code for a computer. This term, we open the box and see what runs it.",
        board: {
          title: 'CPE 301 · Lesson 1: Instructions',
          lines: [
            'The processor runs only machine instructions',
            'RISC-V: a small, clean instruction set',
            'Registers, memory, branches',
            'Every instruction is just a 32-bit number',
          ],
        },
      },
      { say: 'Your compiler turns code into instructions. The processor does not know about loops, objects or functions. It knows a few dozen simple operations.' },
      { say: 'That list, with the registers and how memory is addressed, is the instruction set architecture, or ISA: the contract between software and hardware.' },
      { say: 'x86 is in most PCs. ARM is in most phones and Apple’s chips. RISC-V is an open ISA anyone may use, and clean enough to learn from. We use RISC-V.' },
      {
        say: 'Instructions work on registers: a few very fast storage slots inside the processor. RISC-V has 32 of them, each holding 32 bits.',
        board: {
          title: 'RISC-V registers (RV32I)',
          lines: [
            '32 registers, x0 to x31, 32 bits each',
            'x0 is always 0: writing to it does nothing',
            'a0–a7 arguments · t0–t6 temporaries · s0–s11 saved',
            'sp (x2) stack pointer · ra (x1) return address',
            'Registers are fast. Memory is big and slow.',
          ],
        },
      },
      { say: 'The R in RISC means reduced: few instructions, all simple and regular. Each does one small thing, and nearly all have three operands.' },
      {
        say: 'Arithmetic first. add x5, x6, x7 means x5 gets x6 plus x7. The destination comes first. A constant has its own form, addi.',
        board: {
          title: 'Arithmetic instructions',
          lines: [
            'add  x5, x6, x7     x5 = x6 + x7',
            'sub  x5, x6, x7     x5 = x6 − x7',
            'addi x5, x6, 10     x5 = x6 + 10  (−2048 to 2047)',
            'and, or, xor        bit by bit, like Verilog & | ^',
            'No subi: use addi with a negative number',
          ],
        },
      },
      { say: 'To compute f = (g + h) − (i + j) takes three instructions: add t0, g, h; then add t1, i, j; then sub f, t0, t1. Temporaries hold the middle results.' },
      {
        check: {
          ask: 'Which instruction puts x5 minus 3 into x7?',
          replies: ['sub x7, x5, 3', 'subi x7, x5, 3', 'addi x7, x5, -3', 'addi x5, x7, 3'],
          right: 2,
          why: 'There is no subi. Subtracting 3 is adding −3, so addi x7, x5, -3. The last choice has the registers backwards: the destination comes first.',
        },
      },
      {
        say: 'Memory is a list of bytes, each with an address. A word is four bytes. Only loads and stores touch memory. We use lw, load word, and sw, store word.',
        board: {
          title: 'Loads and stores',
          code: `# a[3] = a[2] + 1
# the address of a is in s0
lw   t0, 8(s0)
addi t0, t0, 1
sw   t0, 12(s0)`,
          lines: [
            'lw x5, 8(x6): x5 = memory[x6 + 8]',
            'sw x5, 8(x6): memory[x6 + 8] = x5',
            'Address of a[i] = base + 4 × i',
          ],
        },
      },
      { say: 'a[2] is 2 × 4 = 8 bytes from the start, and a[3] is 12. Memory is read and written only by loads and stores. Everything else works on registers.' },
      { say: 'One detail. RISC-V stores the lowest byte of a word at the lowest address. That is called little-endian. It only matters when you look at raw memory.' },
      {
        check: {
          ask: 'An array of 4-byte ints starts at address 2000. At what address is element a[6]?',
          replies: ['2006', '2012', '2024', '2048'],
          right: 2,
          why: 'Each element is 4 bytes, so a[6] starts 6 × 4 = 24 bytes in: 2000 + 24 = 2024. Adding only the index forgets that elements are 4 bytes wide.',
        },
      },
      {
        say: 'Decisions are branches. beq jumps if two registers are equal, bne if not. blt and bge compare. Labels name places in the code.',
        board: {
          title: 'if and else',
          code: `# if (i == j) f = g + h; else f = g - h;
    bne  s3, s4, Else
    add  s0, s1, s2
    j    Exit
Else:
    sub  s0, s1, s2
Exit:`,
          lines: [
            'beq, bne: jump if equal, not equal',
            'blt, bge: jump if less than, or at least (signed)',
            'A loop is a branch that jumps backward',
          ],
        },
      },
      { say: 'So every loop and if in your code is compare-and-jump. The assembler turns labels into distances. Next: how it turns the rest into numbers.' },
      {
        say: 'Every instruction fits in 32 bits. The processor reads each as fields. An add has two source registers, a destination, and codes for which operation.',
        board: {
          title: 'The R-type format',
          lines: [
            'funct7 | rs2 | rs1 | funct3 | rd | opcode',
            '  7      5     5      3      5      7     (bits)',
            'add x5, x6, x7: 0000000 00111 00110 000 00101 0110011',
            'In hex that is 0x007302B3',
            'sub differs only in funct7 (0100000): 0x407302B3',
          ],
        },
      },
      {
        check: {
          ask: 'In add x5, x6, x7, the register fields are 5 bits each. What number is in the rs2 field?',
          replies: ['5', '6', '7', '0'],
          right: 2,
          why: 'rs2 is the second source register, x7, so the field holds 7: 00111. rd holds the destination, 5. rs1 holds 6.',
        },
      },
      {
        lab: {
          title: 'Instructions as numbers',
          at: 0,
          intro: 'Come to the demonstration table. There is an assembler here: you type an instruction, and it prints the number the processor will see.',
          steps: [
            {
              do: 'Type addi x5, x0, 10',
              see: 'The assembler prints 0x00A00293 and marks the pieces: the constant 10 sits in the top twelve bits, x0 is the source, and x5 is the destination.',
            },
            {
              do: 'Type add x5, x6, x7',
              ask: 'It prints 0x007302B3. Which part of that number holds the opcode?',
              replies: ['The low 7 bits, 0110011', 'The top 7 bits, 0000000', 'The middle 5 bits'],
              right: 0,
              why: 'The opcode is always the low 7 bits. 0xB3 is 1011 0011, and its low seven bits are 0110011, the opcode of the register-register instructions.',
            },
            {
              do: 'Type sub x5, x6, x7',
              see: 'It prints 0x407302B3. Compare with add: only one bit changed, bit 30, in the funct7 field. Add and sub are almost the same pattern.',
            },
            {
              do: 'Type lw x5, 8(x6)',
              ask: 'It prints 0x00832283. Where is the offset 8 stored?',
              replies: ['In the top 12 bits, as 0x008', 'In the low 7 bits', 'In bits 7 to 11'],
              right: 0,
              why: 'A load is an I-type instruction, like addi: the 12-bit constant sits at the top. Here, 0x008 is the offset 8.',
            },
          ],
          record: 'In your own words: how can an instruction like add be just a 32-bit number?',
          after: 'To a processor, a program is a list of numbers in memory. The assembler is only a translator.',
        },
      },
      {
        code: {
          title: 'A tiny RISC-V machine',
          kind: 'js',
          prompt: 'Teach the machine three instructions. `run(program)` keeps 32 registers `x`. Each instruction is `[op, rd, a, b]`. For `add` and `sub`, `a` and `b` are register numbers. For `addi`, `a` is a register and `b` is a plain number. Write the result into `x[rd]`.',
          starter: `const program = [
  ['addi', 5, 0, 10],  // x5 = x0 + 10
  ['addi', 6, 0, 3],   // x6 = x0 + 3
  ['add',  7, 5, 6],   // x7 = x5 + x6
  ['sub',  8, 5, 6],   // x8 = x5 - x6
];

function run(program) {
  const x = new Array(32).fill(0);
  for (const [op, rd, a, b] of program) {
    // add:  x[rd] = x[a] + x[b]
    // sub:  x[rd] = x[a] - x[b]
    // addi: x[rd] = x[a] + b
    x[0] = 0; // x0 never changes
  }
  return x;
}

console.log(run(program)[7]);`,
          tests: [
            { name: 'x7 = 10 + 3 = 13', run: 'run(program)[7]', expect: 13 },
            { name: 'x8 = 10 − 3 = 7', run: 'run(program)[8]', expect: 7 },
            { name: 'addi takes a negative number', run: "run([['addi', 5, 0, -1], ['add', 6, 5, 5]])[6]", expect: -2 },
            { name: 'x0 stays 0 when written', run: "run([['addi', 0, 0, 5], ['add', 6, 0, 0]])[6]", expect: 0 },
          ],
          hints: [
            'Use `if (op === \'add\') { x[rd] = x[a] + x[b]; }` and an `else if` for each of the others.',
            'For addi, the last field is a number, so there is no x[b]: `x[rd] = x[a] + b;`',
            'The x[0] = 0 line is already there. It undoes any write to x0, as the hardware does.',
          ],
          solution: `const program = [
  ['addi', 5, 0, 10],
  ['addi', 6, 0, 3],
  ['add',  7, 5, 6],
  ['sub',  8, 5, 6],
];

function run(program) {
  const x = new Array(32).fill(0);
  for (const [op, rd, a, b] of program) {
    if (op === 'add') x[rd] = x[a] + x[b];
    else if (op === 'sub') x[rd] = x[a] - x[b];
    else if (op === 'addi') x[rd] = x[a] + b;
    x[0] = 0;
  }
  return x;
}`,
          after: 'That is a processor, in miniature: fetch the next instruction, do what it says, repeat.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the processor load a value from memory into a register before it adds, instead of adding memory values directly?',
          look: ['register', 'fast', 'simple', 'load'],
          model: 'In RISC-V only loads and stores touch memory. Arithmetic works on registers, which are small and fast, so every instruction stays simple and quick. The pattern is load, work, store.',
        },
      },
      { pause: PAUSE },
      { say: 'Instructions are numbers, and numbers are just wires. Next lesson, we build the wires that carry them out.' },
    ],
    recap: [
      'An ISA is the contract between software and hardware: instructions, registers and memory.',
      'RISC-V has 32 registers, and x0 is always 0. Arithmetic works on registers; only loads and stores (lw, sw) touch memory.',
      'Branches compare and jump: beq, bne, blt, bge. Loops and ifs are built from them.',
      'Each instruction is one 32-bit number split into fields. The low 7 bits are the opcode.',
    ],
    words: [
      { term: 'ISA', means: 'instruction set architecture: the instructions, registers and memory rules that software can count on' },
      { term: 'register', means: 'a fast storage slot inside the processor; RISC-V has 32 of 32 bits' },
      { term: 'assembly', means: 'instructions written as words, such as add x5, x6, x7' },
      { term: 'opcode', means: 'the part of an instruction that says which operation it is' },
      { term: 'branch', means: 'an instruction that jumps to another place only if a condition is true' },
      { term: 'little-endian', means: 'storing the lowest byte of a word at the lowest address' },
    ],
    homework: {
      deed: 'Compile a small C function to RISC-V and read it',
      how: 'Open Compiler Explorer (godbolt.org), choose C, then pick a RISC-V rv32gc compiler, and add -O1 to its options to keep the output short. Write int f(int a, int b) { return a + b * 2; } and read the assembly. Find the add. Then add an if statement and find the branch. Write down which instruction is which.',
      link: 'https://godbolt.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cpe301-2',
    title: 'The Datapath: Building a Simple Processor',
    minutes: 14,
    goals: [
      'Name the parts of a simple processor and what each does',
      'Trace add, lw and beq through the datapath',
      'Work out the clock period of a single-cycle design',
    ],
    steps: [
      {
        say: 'Last time we wrote instructions. Today we build the machine that runs them, entirely from parts you know: registers, muxes, adders and gates.',
        board: {
          title: 'CPE 301 · Lesson 2: The datapath',
          lines: [
            'The five parts of a simple processor',
            'Following add, lw and beq through them',
            'Control signals steer the muxes',
            'One clock for one instruction: how fast?',
          ],
        },
      },
      {
        say: 'The datapath is the set of parts that move and change data. There are five that matter. Remember them, because every processor has them.',
        board: {
          title: 'The parts',
          lines: [
            'PC: a register holding the address of the next instruction',
            'Instruction memory: gives the 32-bit word at the PC',
            'Register file: 32 registers, reads two and writes one',
            'ALU: adds, subtracts, ANDs, ORs, compares',
            'Data memory: read by lw, written by sw',
          ],
        },
      },
      { say: 'The ALU, the arithmetic logic unit, takes two inputs and a choice of operation. It outputs a result and a zero flag that is 1 when the result is 0.' },
      { say: 'Fetch: the PC sends its address to instruction memory. A small adder makes PC + 4, since instructions are four bytes. The next edge, the PC takes it.' },
      {
        say: 'Follow add x5, x6, x7. Fetch it. Decode it: the register file reads x6 and x7. Execute: the ALU adds them. Then write the answer into x5.',
        board: {
          title: 'add x5, x6, x7: five steps',
          lines: [
            '1. Fetch: instruction memory reads the word at the PC',
            '2. Decode: the register file reads x6 and x7',
            '3. Execute: the ALU computes x6 + x7',
            '4. Memory: nothing to do for add',
            '5. Write back: the result goes into x5',
          ],
        },
      },
      { say: 'Now lw x5, 8(x6). The ALU adds x6 and the constant 8, which makes an address. Data memory reads that address, and the data goes into x5.' },
      {
        say: 'The same parts do both jobs. Control signals, set from the opcode, steer the muxes and enable the writes. That is the whole trick.',
        board: {
          title: 'Control signals',
          lines: [
            'add: RegWrite 1, ALUSrc 0 (a register), MemToReg 0',
            'lw:  RegWrite 1, ALUSrc 1 (a constant), MemRead 1, MemToReg 1',
            'sw:  RegWrite 0, ALUSrc 1, MemWrite 1',
            'beq: Branch 1, the ALU subtracts, zero flag decides',
          ],
        },
      },
      { say: 'The control unit is gates: opcode in, control wires out. ALUSrc picks a register or the constant. MemToReg picks the ALU result or memory data.' },
      { say: 'A branch uses the ALU too. For beq, it subtracts the two registers. If zero is 1 and Branch is 1, a mux gives the PC the target, not PC + 4.' },
      {
        check: {
          ask: 'For sw x5, 8(x6), which statement is right?',
          replies: ['A register is written with the stored word', 'Data memory is written, and no register is', 'The ALU compares x5 with x6', 'The PC is loaded with 8'],
          right: 1,
          why: 'The ALU adds x6 + 8 to make the address, and x5 is written into data memory there. A store writes no register, so RegWrite is 0.',
        },
      },
      {
        check: {
          ask: 'During beq, what does the ALU’s zero flag tell the branch logic?',
          replies: ['The first register is larger', 'The result overflowed', 'The branch is a loop', 'The two registers are equal'],
          right: 3,
          why: 'beq makes the ALU subtract. A difference of zero means the registers hold the same value, so the zero flag goes to 1 and the branch is taken.',
        },
      },
      {
        say: 'In this simple design, each instruction takes exactly one clock cycle. One period has to be long enough for the slowest instruction. Numbers next.',
        board: {
          title: 'Delays (round numbers for teaching)',
          lines: [
            'Instruction memory 200 ps · register read 100 ps',
            'ALU 200 ps · data memory 200 ps · register write 100 ps',
            'add: 200 + 100 + 200 + 100 = 600 ps',
            'lw uses all five: 200+100+200+200+100 = 800 ps',
            'One clock for all, so the period must be 800 ps',
          ],
        },
      },
      { say: 'An add finishes in 600 ps and then waits for the clock anyway. A branch needs only 500. All idle behind the slowest. Pipelining fixes that.' },
      {
        lab: {
          title: 'Instructions through the glass processor',
          at: 2,
          intro: 'Come to the glass processor. Henryk has wired it as the datapath on the board. Watch the lamps as an instruction runs.',
          steps: [
            {
              do: 'Load add x5, x6, x7 and pull the lever',
              see: 'The PC lamps light and the instruction word appears. Then x6 and x7 light in the register file, the ALU shows their sum, and x5 lights as it is written.',
            },
            {
              do: 'Watch the data memory during the add',
              ask: 'The data memory panel stays dark the whole time. Why?',
              replies: ['add never reads or writes memory', 'The memory is broken', 'It only works on odd clock edges'],
              right: 0,
              why: 'MemRead and MemWrite are both 0 for add. The memory is simply not asked. The data goes straight from the ALU back into the register.',
            },
            {
              do: 'Run lw x5, 8(x6) with x6 = 100',
              see: 'The ALU lamp shows 108, an address and not an answer. Data memory lights, reads address 108, and its output travels through the lower mux into x5.',
            },
            {
              do: 'Run beq x5, x6, +16 when x5 equals x6',
              ask: 'The PC was at 40. What does it show after the branch?',
              replies: ['56, which is 40 + 16', '44, which is 40 + 4', '0'],
              right: 0,
              why: 'The ALU subtracted equal numbers, so zero is 1. With Branch 1, the mux picks the target, PC + 16 = 56. Unequal registers would have given 44.',
            },
          ],
          record: 'In your own words: how can one set of hardware run add, lw and beq?',
          after: 'The same wires, steered by the opcode. Reuse is the whole art of the datapath.',
        },
      },
      {
        solve: {
          title: 'The single-cycle clock',
          prompt: 'In a single-cycle processor: instruction memory 200 ps, register read 100 ps, ALU 200 ps, data memory 200 ps, register write 100 ps. A load uses all five, one after the other. What is the shortest clock period, in ps?',
          answer: 800,
          unit: 'ps',
          hints: [
            'The clock must be as long as the slowest instruction. A load does every stage.',
            'Add them: 200 + 100 + 200 + 200 + 100.',
          ],
          solution: 'The slowest instruction is lw, which uses every part in turn: 200 + 100 + 200 + 200 + 100 = 800 ps. The clock must be at least that, so about 1.25 GHz. Faster instructions waste time.',
          after: 'These are round numbers, but the lesson is real: the slowest instruction sets the clock for everyone.',
        },
      },
      {
        note: {
          prompt: 'Sketch the datapath as boxes and arrows. Mark the two muxes ALUSrc and MemToReg, and trace lw through it in a different color.',
          example: 'PC → instruction memory → register file → (mux ALUSrc) → ALU → data memory → (mux MemToReg) → register file. The lw trace goes through all of them.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a working processor, and it is slow for a simple reason. Next we start the next instruction before the last one is done.' },
    ],
    recap: [
      'A simple processor has a PC, instruction memory, a register file, an ALU and data memory.',
      'Control signals set from the opcode steer muxes: ALUSrc, MemToReg, RegWrite, MemRead, MemWrite, Branch.',
      'beq subtracts in the ALU; if the zero flag is 1 and Branch is 1, the PC takes the target.',
      'In a single-cycle design, the clock period is set by the slowest instruction, usually lw.',
    ],
    words: [
      { term: 'datapath', means: 'the parts that move and change data inside a processor' },
      { term: 'program counter', means: 'the register that holds the address of the next instruction' },
      { term: 'register file', means: 'the group of registers, with ports to read two values and write one' },
      { term: 'ALU', means: 'arithmetic logic unit: the circuit that adds, subtracts and does logic' },
      { term: 'control signal', means: 'a wire set by the control unit that steers a mux or enables a write' },
      { term: 'single-cycle', means: 'a design in which every instruction takes exactly one clock cycle' },
    ],
    homework: {
      deed: 'Trace three instructions through a datapath diagram',
      how: 'Draw the datapath from today on paper, or print a diagram from your textbook or from RISC-V lecture notes online. With three colored pens, trace add, lw and sw through it. For each, write down the values of RegWrite, ALUSrc, MemRead, MemWrite and MemToReg. (For sw, MemToReg does not matter: write X.) Check your answers against the board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cpe301-3',
    title: 'Pipelining: Five Instructions at Once',
    minutes: 14,
    goals: [
      'Draw a five-stage pipeline and count its cycles',
      'Work out the speedup pipelining gives',
      'Spot data and control hazards and say how each is handled',
    ],
    steps: [
      {
        say: 'Think of laundry: wash, dry, fold. You do not wait for the whole first load to be folded before you wash the second. A processor can do the same.',
        board: {
          title: 'CPE 301 · Lesson 3: Pipelining',
          lines: [
            'Five stages, five instructions at once',
            'Throughput up, no instruction any faster',
            'Hazards: structural, data, control',
            'Forwarding, stalls and branch prediction',
          ],
        },
      },
      {
        say: 'Cut the datapath into five stages. Between stages sit registers that hold the work in progress. Each stage works on a different instruction.',
        board: {
          title: 'The five stages',
          lines: [
            'IF   Instruction Fetch: read the instruction at the PC',
            'ID   Instruction Decode: read the registers',
            'EX   Execute: the ALU works',
            'MEM  Memory: load or store',
            'WB   Write Back: write the register',
          ],
        },
      },
      {
        say: 'Start a new instruction every cycle. Look at how they stagger. By cycle 5, all five stages are busy.',
        board: {
          title: 'Instructions in flight',
          lines: [
            'cycle:       1   2   3   4   5   6   7',
            'instr 1:     IF  ID  EX  MEM WB',
            'instr 2:         IF  ID  EX  MEM WB',
            'instr 3:             IF  ID  EX  MEM WB',
            'From cycle 5 on, one instruction finishes every cycle',
          ],
        },
      },
      { say: 'Pipelining does not make any one instruction faster. Each still takes five cycles. It raises throughput: how many instructions finish per second.' },
      { say: 'The clock now only has to fit the slowest stage, about 200 ps, not the whole 800. So the clock runs about four times faster.' },
      {
        say: 'Count it. A program of 1000 instructions on the single-cycle design versus the pipeline. The pipeline needs four extra cycles to fill.',
        board: {
          title: '1000 instructions',
          lines: [
            'Single-cycle: 1000 × 800 ps = 800,000 ps = 800 ns',
            'Pipelined: (1000 + 4) cycles × 200 ps = 200,800 ps',
            'Speedup = 800,000 ÷ 200,800 ≈ 3.98',
            'Ideal speedup would be 5. Unequal stages cost some.',
          ],
        },
      },
      {
        check: {
          ask: 'A five-stage pipeline has a 200 ps clock and no hazards. How long does it take to run 6 instructions?',
          replies: ['1,200 ps', '2,000 ps', '6,000 ps', '1,000 ps'],
          right: 1,
          why: 'It needs 5 cycles to finish the first instruction and one more cycle for each of the other 5: 10 cycles. 10 × 200 ps = 2,000 ps.',
        },
      },
      { say: 'But instructions depend on each other. Anything that stops the next instruction from going ahead on time is called a hazard. There are three kinds.' },
      { say: 'A structural hazard: two instructions need the same hardware in one cycle, like one memory for fetching and loading. Fix: separate memories for each.' },
      {
        say: 'A data hazard: an instruction needs a result an earlier one has not written yet. Waiting wastes cycles, so we wire the answer straight across.',
        board: {
          title: 'Data hazard and forwarding',
          lines: [
            'add x1, x2, x3     result ready at the end of EX',
            'sub x4, x1, x5     needs x1 at the start of its EX',
            'Without help: wait for x1 to be written, about 2 cycles',
            'Forwarding: wire the ALU output to its input',
            'Then sub follows add with no delay at all',
          ],
        },
      },
      {
        say: 'One case forwarding cannot fix. A load gets its data only at the end of MEM. If the next instruction needs it in EX, it must wait one cycle: a bubble.',
        board: {
          title: 'The load-use stall',
          lines: [
            'cycle:           1   2   3   4   5   6   7',
            'lw  x1, 0(x2):   IF  ID  EX  MEM WB',
            'add x3, x1, x4:      IF  ID  --  EX  MEM WB',
            'The bubble (--) lets the data arrive; then it is forwarded',
          ],
        },
      },
      {
        check: {
          ask: 'With forwarding, which pair of instructions still costs a stall cycle?',
          replies: ['add x1, x2, x3 then sub x4, x1, x5', 'sub x6, x7, x8 then and x9, x6, x10', 'lw x1, 0(x2) then add x3, x1, x4', 'sw x1, 0(x2) then lw x3, 4(x2)'],
          right: 2,
          why: 'A load’s data is not ready until the end of MEM, one cycle too late for the next instruction’s EX. ALU-to-ALU pairs are forwarded with no stall.',
        },
      },
      { say: 'A control hazard is a branch. The pipeline fetched the next instructions before the branch was decided. If that was wrong, they are flushed.' },
      { say: 'Flushing wastes cycles, so the processor guesses. A branch predictor remembers how each branch went before and bets on that. Loops make this easy.' },
      {
        lab: {
          title: 'Watching the pipeline fill',
          at: 2,
          intro: 'Back at the glass processor. Henryk has the pipeline lamps on: five rows, one for each stage. Each pull of the lever is one clock cycle.',
          steps: [
            {
              do: 'Run five independent instructions',
              see: 'On the first pull, only IF lights. On the fifth, all five stages are lit, each holding a different instruction. After that, one instruction finishes on every pull.',
            },
            {
              do: 'Count the pulls from the first fetch to the last finish',
              ask: 'Five independent instructions in a five-stage pipeline. How many cycles in total?',
              replies: ['5', '9', '25'],
              right: 1,
              why: 'The first needs 5 cycles. Each of the other four finishes one cycle after the one before: 5 + 4 = 9. Not 25: that would be no overlap at all.',
            },
            {
              do: 'Run lw x1, 0(x2) then add x3, x1, x4',
              see: 'A gap appears in the EX row, a bubble. The add waits one cycle for the load’s data. When it goes, the forwarding wire from the load’s MEM stage lights.',
            },
            {
              do: 'Run a taken branch',
              ask: 'The branch is decided in EX, but two later instructions were already fetched. What happens to them?',
              replies: ['They are flushed and never change anything', 'They finish and keep their results', 'They run again afterward'],
              right: 0,
              why: 'They are the wrong instructions, since the branch went elsewhere. The processor discards them before any result is written. That costs two cycles.',
            },
          ],
          record: 'In your own words: how does pipelining make a program faster without making any one instruction faster?',
          after: 'More instructions in flight, the same time for each. That is why your laptop does billions a second.',
        },
      },
      {
        solve: {
          title: 'Counting cycles with a stall',
          prompt: 'A five-stage pipeline with forwarding runs four instructions: lw x1,0(x2); add x3,x1,x4; sub x5,x3,x6; sw x5,0(x7). Only one hazard needs a stall. How many cycles from the first fetch to the last write-back stage?',
          answer: 9,
          unit: 'cycles',
          hints: [
            'Four instructions with no stalls take 5 + 3 = 8 cycles.',
            'The add needs the load’s data (load-use, one stall). The others are forwarded. So 8 + 1.',
          ],
          solution: 'Four instructions need 5 + (4 − 1) = 8 cycles with no stalls. The add uses x1 right after the lw: one load-use stall. The sub and sw are forwarded from the ALU with no stall. Total: 9 cycles.',
          after: 'Compilers know this. They reorder instructions to put useful work in the gap.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does pipelining not make a single instruction finish sooner?',
          look: ['throughput', 'five', 'cycles', 'overlap'],
          model: 'Each instruction still goes through all five stages, so it still takes five cycles. Pipelining overlaps different instructions in different stages, so more of them finish per second. It raises throughput, not latency.',
        },
      },
      { pause: PAUSE },
      { say: 'A pipeline wants an instruction every cycle and often data every cycle too. Keeping it fed is the memory’s job, which is the last lesson.' },
    ],
    recap: [
      'A five-stage pipeline (IF, ID, EX, MEM, WB) finishes one instruction a cycle once full. n instructions take n + 4 cycles.',
      'Pipelining raises throughput, not the time for one instruction. The clock is set by the slowest stage.',
      'Data hazards are fixed by forwarding. A load followed by a use of its result still costs a one-cycle stall.',
      'A branch can flush wrongly fetched instructions, so processors predict branches.',
    ],
    words: [
      { term: 'pipeline', means: 'a processor design in which several instructions are in different stages at the same time' },
      { term: 'throughput', means: 'how many instructions finish per unit of time' },
      { term: 'hazard', means: 'something that stops the next instruction from going ahead on time' },
      { term: 'forwarding', means: 'wiring a result straight to where the next instruction needs it' },
      { term: 'stall', means: 'a cycle where the pipeline waits, also called a bubble' },
      { term: 'branch prediction', means: 'guessing which way a branch will go, to keep fetching without waiting' },
    ],
    homework: {
      deed: 'Draw a pipeline diagram for six instructions, with one hazard',
      how: 'On paper, draw a five-stage pipeline diagram (cycles across, instructions down) for these six: addi x1,x0,5; addi x2,x0,6; add x3,x1,x2; lw x4,0(x3); add x5,x4,x1; sw x5,4(x3). Mark where forwarding helps and where a stall is needed. Count the total cycles, then check with a classmate or an online simulator such as Ripes.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cpe301-4',
    title: 'Caches and Why Memory Decides Speed',
    minutes: 14,
    goals: [
      'Explain why computers have a hierarchy of memories',
      'Split an address into tag, index and offset',
      'Predict hits and misses, and work out average access time',
    ],
    steps: [
      {
        say: 'A pipeline wants data every cycle. But memory cannot keep up. This gap is the most important fact about computer speed today.',
        board: {
          title: 'CPE 301 · Lesson 4: Caches',
          lines: [
            'The memory hierarchy',
            'Locality: why caches work',
            'Direct-mapped caches: tag, index, offset',
            'Hit rate, miss penalty and average access time',
          ],
        },
      },
      { say: 'A processor can do an add in a fraction of a nanosecond. Main memory takes tens of nanoseconds to answer. That is well over a hundred times slower.' },
      {
        say: 'The answer is a ladder: small and fast at the top, big and slow at the bottom. Each level keeps copies of what is used most.',
        board: {
          title: 'The memory hierarchy (rough figures)',
          lines: [
            'Registers: under 1 ns · a few hundred bytes',
            'L1 cache: about 1 ns · tens of KB',
            'L2 and L3 caches: a few to tens of ns · MBs',
            'Main memory (DRAM): about 50–100 ns · GBs',
            'SSD: tens of microseconds · hundreds of GB and up',
          ],
        },
      },
      { say: 'A cache is a small, fast memory that keeps copies of recently used data. If it works well, the processor rarely waits for DRAM.' },
      {
        say: 'Why would a tiny cache work? Because programs are predictable. They follow two habits, and both are called locality.',
        board: {
          title: 'Locality',
          lines: [
            'Temporal: data used lately will be used again soon',
            '   (a loop counter, a variable in a loop)',
            'Spatial: data near the last access will be used next',
            '   (the next element of an array)',
            'So a cache fetches a block of 64 bytes at a time',
          ],
        },
      },
      { say: 'When the data is in the cache, that is a hit. When it is not, a miss: the processor stalls while the whole block comes from the next level.' },
      {
        say: 'In a direct-mapped cache, each block of memory has one place it may live. The address splits into three parts.',
        board: {
          title: 'Splitting an address',
          lines: [
            'Address = tag | index | offset',
            'offset: which byte in the block (64 bytes: 6 bits)',
            'index: which slot (16 KB ÷ 64 B = 256 slots: 8 bits)',
            'tag: who is in the slot (32 − 8 − 6 = 18 bits)',
            'Hit = slot holds data and its tag matches the address',
          ],
        },
      },
      {
        check: {
          ask: 'A direct-mapped cache has 128 slots, each holding a 32-byte block. How many bits are in the index and in the offset?',
          replies: ['Index 5, offset 7', 'Index 7, offset 5', 'Index 7, offset 7', 'Index 128, offset 32'],
          right: 1,
          why: '128 slots need 7 bits to number them (2⁷ = 128). A 32-byte block needs 5 bits to say which byte (2⁵ = 32). The widths are the exponents, not the sizes.',
        },
      },
      { say: 'The flaw: two addresses with the same index fight for one slot and keep kicking each other out. These are conflict misses.' },
      { say: 'The cure is associativity. In a 2-way cache, a block may sit in either of two slots of its set. Fully associative means anywhere.' },
      {
        say: 'Now the number that matters: average memory access time. Hits are fast. Misses are slow. The mix decides everything.',
        board: {
          title: 'Average memory access time (AMAT)',
          lines: [
            'AMAT = hit time + miss rate × miss penalty',
            'Hit time 1 ns · miss rate 5% · penalty 100 ns',
            'AMAT = 1 + 0.05 × 100 = 6 ns',
            'Cut the miss rate to 2%: 1 + 0.02 × 100 = 3 ns',
            'Three percentage points made memory twice as fast',
          ],
        },
      },
      { say: 'Writes: write-through sends every store on to memory. Write-back keeps it in the cache, marks the block dirty, and writes it out when evicted.' },
      { say: 'A C matrix is stored row after row. Summing it row by row walks memory in order: one miss, then fifteen hits for the 16 ints in a 64-byte block.' },
      { say: 'Summing it column by column jumps a whole row each step, and may miss on nearly every access. The same additions can run several times slower.' },
      {
        check: {
          ask: 'A C program sums a big 2D int array, which is stored row after row. Which loop order is faster?',
          replies: ['Inner loop over the columns of a row', 'Inner loop down the rows of a column', 'They are the same', 'It depends on the clock'],
          right: 0,
          why: 'Walking along a row visits neighboring addresses, so each cache block loaded serves 16 ints. Walking down a column jumps far apart and wastes the block.',
        },
      },
      {
        lab: {
          title: 'A cache of four slots',
          at: 0,
          intro: 'Come to the demonstration table. I have set up a tiny cache: four slots, one word each. Address cards go in a tray. The slot is the address mod 4.',
          steps: [
            {
              do: 'Send in addresses 0, 1, 2, 3',
              see: 'Four misses. Each card is a new word, so each slot fills in turn. Slots 0 to 3 now hold addresses 0 to 3. The cache is full.',
            },
            {
              do: 'Send in 0, 1, 2, 3 again',
              ask: 'The same four addresses a second time. What happens?',
              replies: ['Four hits', 'Four misses', 'Two hits and two misses'],
              right: 0,
              why: 'Every word is still in its slot. That is temporal locality at work: data used a moment ago is used again, and the cache is already holding it.',
            },
            {
              do: 'Clear it, then send in 0, 4, 0, 4',
              ask: '4 mod 4 is 0, so addresses 0 and 4 share slot 0. How many hits?',
              replies: ['None: each evicts the other', 'Two', 'Three'],
              right: 0,
              why: 'Each card knocks the other out of slot 0, so every access misses, while three slots sit empty. That is a conflict miss.',
            },
            {
              do: 'Switch to two-way sets and repeat',
              see: 'The same four slots, now two sets of two. Addresses 0 and 4 share a set but fit side by side. After two misses, every access hits.',
            },
          ],
          record: 'In your own words: why did 0, 4, 0, 4 miss every time in the first cache, but not in the second?',
          after: 'Same size, better arrangement. That is why real caches are set associative.',
        },
      },
      {
        code: {
          title: 'Count the misses',
          kind: 'js',
          prompt: 'Write `countMisses(addresses, slots)` for a direct-mapped cache with one word per slot. The slot is `address % slots` and the tag is `Math.floor(address / slots)`. A slot starts empty. Return the number of misses; fill the slot on a miss.',
          starter: `function countMisses(addresses, slots) {
  const tags = new Array(slots).fill(-1); // -1: empty
  let misses = 0;
  for (const address of addresses) {
    // slot = address % slots
    // tag = Math.floor(address / slots)
    // if tags[slot] is not tag: it is a miss, so count it and store the tag
  }
  return misses;
}

console.log(countMisses([0, 1, 2, 3, 0, 1, 2, 3], 4));`,
          tests: [
            { name: 'a second pass over four words: 4 misses', run: 'countMisses([0, 1, 2, 3, 0, 1, 2, 3], 4)', expect: 4 },
            { name: 'two addresses fighting over a slot: all 6 miss', run: 'countMisses([0, 4, 0, 4, 0, 4], 4)', expect: 6 },
            { name: 'eight new words: 8 misses', run: 'countMisses([0, 1, 2, 3, 4, 5, 6, 7], 4)', expect: 8 },
            { name: 'a mix', run: 'countMisses([0, 1, 2, 3, 0, 1, 2, 3, 4, 0], 4)', expect: 6 },
          ],
          hints: [
            'Inside the loop, compute `const slot = address % slots;` and `const tag = Math.floor(address / slots);`',
            'Compare: `if (tags[slot] !== tag) { … }`',
            'In the braces: `misses++;` and `tags[slot] = tag;`',
          ],
          solution: `function countMisses(addresses, slots) {
  const tags = new Array(slots).fill(-1);
  let misses = 0;
  for (const address of addresses) {
    const slot = address % slots;
    const tag = Math.floor(address / slots);
    if (tags[slot] !== tag) {
      misses++;
      tags[slot] = tag;
    }
  }
  return misses;
}`,
          after: 'That is a real cache simulator. Architects run ones like it on billions of accesses before they build a chip.',
        },
      },
      {
        solve: {
          title: 'Average memory access time',
          prompt: 'A cache has a hit time of 1 ns, a miss rate of 4% and a miss penalty of 80 ns. What is the average memory access time, in ns? Use AMAT = hit time + miss rate × miss penalty.',
          answer: 4.2,
          tolerance: 0.05,
          unit: 'ns',
          hints: [
            'The miss rate 4% is 0.04 as a decimal. Multiply it by the 80 ns penalty.',
            '0.04 × 80 = 3.2 ns. Then add the 1 ns hit time.',
          ],
          solution: 'AMAT = 1 + 0.04 × 80 = 1 + 3.2 = 4.2 ns. Even with a 96% hit rate, the misses cost more than three times what the hits do.',
          after: 'Memory speed is mostly a story about the misses.',
        },
      },
      {
        note: {
          prompt: 'Name a program you use, and say what is temporal and what is spatial locality in how it touches memory.',
          example: 'A photo filter: for every pixel it reuses the same few numbers (temporal), and it moves to the next pixel in memory (spatial). Looping row by row suits the cache.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the machine under your code: instructions, a datapath, a pipeline and a cache. Knowing it, you will never guess at speed again.' },
    ],
    recap: [
      'Memory is a ladder from fast and small to slow and big. Caches bridge the gap between processor and DRAM.',
      'Caches work because of locality: recently used and nearby data tend to be used next.',
      'In a direct-mapped cache an address splits into tag, index and offset. Same-index addresses cause conflict misses.',
      'AMAT = hit time + miss rate × miss penalty. A small drop in miss rate can double memory speed.',
    ],
    words: [
      { term: 'cache', means: 'a small, fast memory that keeps copies of recently used data' },
      { term: 'locality', means: 'the habit of programs to reuse recent data (temporal) and use nearby data (spatial)' },
      { term: 'cache hit', means: 'the data wanted is in the cache' },
      { term: 'cache miss', means: 'the data wanted is not in the cache and must be fetched from the next level' },
      { term: 'tag', means: 'the part of an address kept in a cache slot to show which block is there' },
      { term: 'associativity', means: 'how many slots a block may occupy: one for direct-mapped, more for set associative' },
      { term: 'AMAT', means: 'average memory access time: hit time + miss rate × miss penalty' },
    ],
    homework: {
      deed: 'Time a matrix sum in two loop orders',
      how: 'Write a short program in C, Java or JavaScript that sums a 4000 × 4000 array two ways: rows in the outer loop and columns inside, then the reverse. Time each with the language’s timer. Write down the two times and a sentence on why they differ. If they are close, try a larger array.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cpe301-5',
    title: 'Practice: Loops, Arrays and Function Calls',
    minutes: 14,
    goals: [
      'Turn a C loop over an array into RISC-V, step by step',
      'Write a function call that saves and restores ra on the stack',
      'Check assembly by tracing a tiny case by hand',
    ],
    steps: [
      {
        say: 'Unit one gave you the parts. Now we practice until writing assembly feels like writing code. We start with loops and calls.',
        board: {
          title: 'CPE 301 · Lesson 5: Assembly practice',
          lines: [
            'Turn a C loop over an array into RISC-V',
            'Step a pointer by 4, not by 1',
            'Call a function and keep the stack in order',
            'Check your work by tracing a tiny case',
          ],
        },
      },
      {
        say: 'Use the same recipe every time. Pick a register for every variable. Set up before the loop. Write the body. Step the counters. Branch back.',
        board: {
          title: 'A loop in four parts',
          lines: [
            '1. Pick a register for every variable',
            '2. Set up: sum = 0, i = 0, pointer at the start',
            '3. Body: load, work, then step the pointer and counter',
            '4. Branch back while the loop is not finished',
          ],
        },
      },
      {
        say: 'Here is the C: sum the n ints of an array a. The address of a is in s0 and n is in a1. Look at how each line of the recipe shows up.',
        board: {
          title: 'Sum an array',
          code: `    addi t0, x0, 0     # sum = 0
    addi t1, x0, 0     # i = 0
Loop:
    lw   t2, 0(s0)     # t2 = a[i]
    add  t0, t0, t2    # sum += a[i]
    addi s0, s0, 4     # next word: +4 bytes
    addi t1, t1, 1     # i++
    bne  t1, a1, Loop  # while (i != n)`,
          lines: ['s0 = address of a, a1 = n, t0 = sum, t1 = i'],
        },
      },
      { say: 'Notice the test is at the bottom. A C for loop tests first, so it can run zero times. This one cannot: if n were 0, it would run on and on.' },
      { say: 'The fix is one line before the loop: beq a1, x0, Done, which skips it when n is 0. Real code always asks what happens when the input is empty.' },
      {
        check: {
          ask: 'The sum loop has two set-up instructions and five in the loop body. How many instructions run when n is 10?',
          replies: ['52', '50', '57', '12'],
          right: 0,
          why: 'Two for the set-up, then five per pass for ten passes: 2 + 5 × 10 = 52. Counting only the five body instructions forgets the set-up.',
        },
      },
      { say: 'Now the most common mistake. The pointer must step by 4, because an int is four bytes. Step by 1 and each load starts inside the last word.' },
      {
        check: {
          ask: 'A student writes addi s0, s0, 1 in the sum loop, not addi s0, s0, 4. What happens?',
          replies: ['It works, only slower', 'Each lw reads a word that overlaps the last one, so the sum is wrong', 'The assembler refuses it', 'The loop runs one pass fewer'],
          right: 1,
          why: 'The address moves one byte at a time, so each load reads bytes from two neighboring ints. The sum is garbage, and some chips would also fault on the odd address.',
        },
      },
      {
        say: 'Now calls. Arguments go in a0 to a7, and the answer comes back in a0. jal jumps to a function and saves the way back in ra.',
        board: {
          title: 'Calling a function',
          lines: [
            'Arguments in a0–a7; the result comes back in a0',
            'jal ra, f: jump to f, save the return address in ra',
            'ret: jump back to the address in ra',
            'A function that calls another must save ra first',
            'The stack grows down; keep sp a multiple of 16',
          ],
        },
      },
      {
        say: 'Here a function calls f. The jal overwrites ra, so it saves its own ra on the stack first and restores it just before it returns.',
        board: {
          title: 'A function that calls another',
          code: `twice_plus:           # 2 * f(a0) + 1
    addi sp, sp, -16
    sw   ra, 12(sp)    # save our way back
    jal  ra, f         # this overwrites ra
    slli a0, a0, 1     # a0 = a0 * 2
    addi a0, a0, 1
    lw   ra, 12(sp)    # restore our way back
    addi sp, sp, 16
    ret`,
        },
      },
      { say: 'Why save ra? The call to f puts the address after the call into ra. Without a copy, twice_plus would lose the address of its own caller for good.' },
      { say: 'A function that calls nothing is a leaf, and it needs no stack frame at all. Make the frame only when you must keep something across a call.' },
      {
        check: {
          ask: 'Which function must save ra on the stack before it does its work?',
          replies: ['One that only returns a0 + a1', 'One that loops over an array and returns the sum', 'One that calls another function with jal', 'One that uses t0 as a temporary'],
          right: 2,
          why: 'jal overwrites ra, so only a function that makes a call must save its own. Temporaries and loops use registers that nothing else is asking it to keep.',
        },
      },
      {
        say: 'How do you know your assembly is right? Trace it, with the smallest case you can. Two elements are enough to show the loop going round.',
        board: {
          title: 'Trace: n = 2, a = [3, 4]',
          lines: [
            'start:   t0 = 0, t1 = 0, s0 = base',
            'pass 1:  t2 = 3, t0 = 3, s0 = base + 4, t1 = 1, loop again',
            'pass 2:  t2 = 4, t0 = 7, s0 = base + 8, t1 = 2, loop ends',
            'Answer 7 = 3 + 4. It matches the C.',
            'Also try n = 1, and the case you are most afraid of',
          ],
        },
      },
      {
        lab: {
          title: 'The sum loop on the glass processor',
          at: 2,
          intro: 'Come to the glass processor. Henryk has loaded the sum loop with n = 3 and a = [5, 6, 7] at address 0x100. Pull the lever and watch the registers.',
          steps: [
            {
              do: 'Pull the lever through the two set-up instructions',
              see: 'The t0 and t1 lamps both read 0. Nothing has touched memory yet. The loop label lamp shows where the branch will return to.',
            },
            {
              do: 'Pull through one whole pass of the loop',
              ask: 'After one pass, what do t0 and s0 show?',
              replies: ['t0 = 5, s0 = 0x104', 't0 = 5, s0 = 0x101', 't0 = 6, s0 = 0x104'],
              right: 0,
              why: 'The first load reads a[0] = 5 into t2, and the add puts it in t0. The pointer moves a whole word, 4 bytes, from 0x100 to 0x104.',
            },
            {
              do: 'Let the loop run to the end',
              ask: 'When bne finally falls through, what is in t0?',
              replies: ['7', '11', '18'],
              right: 2,
              why: 'Three passes add 5 + 6 + 7 = 18. The branch falls through when t1 reaches 3, which is n.',
            },
            {
              do: 'Change the step to addi s0, s0, 1 and run again',
              see: 'The s0 lamp climbs 0x101, 0x102. Each load now reads a word that straddles two numbers, and t0 ends as a strange number, not 18.',
            },
          ],
          record: 'In your own words: what are the four parts of a loop, and which part did the broken step spoil?',
          after: 'Now you have seen the bug as well as read about it. You will recognize it in the wild.',
        },
      },
      {
        code: {
          title: 'Teach the machine to load and branch',
          kind: 'js',
          prompt: 'Extend the machine from lesson 1 with two instructions. `lw` is `[\'lw\', rd, base, offset]`: `x[rd]` gets the word at byte address `x[base] + offset` of `memory`, which holds one number per word, so use `memory[address / 4]`. `bne` is `[\'bne\', a, b, target]`: if `x[a]` differs from `x[b]`, the next instruction is number `target`.',
          starter: `const sumProg = [
  ['addi', 5, 0, 0],    // 0: t0 = 0
  ['addi', 6, 0, 0],    // 1: t1 = 0
  ['addi', 8, 0, 0],    // 2: s0 = 0 (address of a)
  ['addi', 11, 0, 3],   // 3: a1 = 3 (n)
  ['lw',   7, 8, 0],    // 4: t2 = a[i]
  ['add',  5, 5, 7],    // 5: t0 += t2
  ['addi', 8, 8, 4],    // 6: s0 += 4
  ['addi', 6, 6, 1],    // 7: t1++
  ['bne',  6, 11, 4],   // 8: loop while t1 != a1
 ];

function run(program, memory) {
  const x = new Array(32).fill(0);
  let pc = 0;
  let steps = 0;
  while (pc < program.length && steps++ < 10000) {
    const [op, p, q, r] = program[pc];
    let next = pc + 1;
    if (op === 'addi') x[p] = x[q] + r;
    else if (op === 'add') x[p] = x[q] + x[r];
    // lw:  x[p] = memory[(x[q] + r) / 4]
    // bne: if x[p] !== x[q], then next = r
    x[0] = 0;
    pc = next;
  }
  return x;
}

console.log(run(sumProg, [5, 6, 7])[5]);`,
          tests: [
            { name: 'the sum loop adds 5 + 6 + 7 = 18', run: 'run(sumProg, [5, 6, 7])[5]', expect: 18 },
            { name: 'the same loop on 1, 1, 1 gives 3', run: 'run(sumProg, [1, 1, 1])[5]', expect: 3 },
            { name: 'lw uses its offset: the word at byte 8 is memory[2]', run: "run([['lw', 5, 0, 8]], [1, 2, 9])[5]", expect: 9 },
            { name: 'bne does not jump when the registers are equal', run: "run([['addi', 5, 0, 1], ['bne', 5, 5, 0], ['addi', 6, 0, 7]], [])[6]", expect: 7 },
          ],
          hints: [
            'For lw: `else if (op === \'lw\') x[p] = memory[(x[q] + r) / 4];`',
            'For bne, only change `next`: `else if (op === \'bne\') { if (x[p] !== x[q]) next = r; }`',
            'Put both before the line `x[0] = 0;`, and keep the chain of else if going.',
          ],
          solution: `const sumProg = [
  ['addi', 5, 0, 0],
  ['addi', 6, 0, 0],
  ['addi', 8, 0, 0],
  ['addi', 11, 0, 3],
  ['lw',   7, 8, 0],
  ['add',  5, 5, 7],
  ['addi', 8, 8, 4],
  ['addi', 6, 6, 1],
  ['bne',  6, 11, 4],
 ];

function run(program, memory) {
  const x = new Array(32).fill(0);
  let pc = 0;
  let steps = 0;
  while (pc < program.length && steps++ < 10000) {
    const [op, p, q, r] = program[pc];
    let next = pc + 1;
    if (op === 'addi') x[p] = x[q] + r;
    else if (op === 'add') x[p] = x[q] + x[r];
    else if (op === 'lw') x[p] = memory[(x[q] + r) / 4];
    else if (op === 'bne') { if (x[p] !== x[q]) next = r; }
    x[0] = 0;
    pc = next;
  }
  return x;
}`,
          after: 'You just ran a real loop on a machine you built. The program counter changing is what makes it a loop.',
        },
      },
      {
        solve: {
          title: 'Instructions in a loop',
          prompt: 'The sum loop of this lesson has two set-up instructions and five in the loop body. With n = 100, how many instructions does the processor run, counting the set-up?',
          answer: 502,
          unit: 'instructions',
          hints: [
            'The body runs once for each of the 100 elements.',
            'Five instructions a pass: 5 × 100. Then add the two of the set-up.',
          ],
          solution: 'Set-up: 2. Body: 5 instructions × 100 passes = 500. Total 2 + 500 = 502. The loop overhead (the pointer step, the counter and the branch) is three of the five instructions in each pass.',
          after: 'Three of every five instructions are bookkeeping. Remember that when we talk about unrolling later.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the array pointer step by 4 each time, and what goes wrong if it does not?',
          look: ['four', 'bytes', 'word', 'overlap'],
          model: 'An int takes four bytes, so the next element is four bytes further on. Stepping by 1 makes each load start in the middle of the previous number, so the values read are mixtures and the result is wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Loops, arrays and calls are most of what a compiler writes. Next we go below the words, and read and write the numbers themselves.' },
    ],
    recap: [
      'Write a loop in four parts: pick registers, set up, body with the steps, branch back. Test the empty and one-element cases.',
      'Step an array pointer by the element size: 4 bytes for an int.',
      'jal saves the return address in ra. A function that calls another must save ra on the stack and restore it before ret.',
      'Check assembly by tracing the smallest case by hand, writing the registers after each pass.',
    ],
    words: [
      { term: 'pointer', means: 'a register holding a memory address, such as the start of an array' },
      { term: 'stack', means: 'memory used last-in first-out for saved values; it grows toward lower addresses' },
      { term: 'return address', means: 'where to go back to after a function finishes; kept in ra' },
      { term: 'leaf function', means: 'a function that calls no other function' },
      { term: 'trace', means: 'following a program by hand, writing down the registers after each step' },
    ],
    homework: {
      deed: 'Write and trace a RISC-V loop that finds the largest number',
      how: '1. On paper, write RISC-V that finds the largest of 5 numbers in an array (s0 = address, a1 = 5). Hint: blt or bge can skip an update. 2. Trace it with [4, 9, 2, 9, 1] and write down the registers after each pass. 3. Try [7] and [-3, -8]. 4. Optional: run it in the free Ripes simulator and compare. Keep the page.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cpe301-6',
    title: 'Encoding and Decoding Instructions by Hand',
    minutes: 14,
    goals: [
      'Encode an R-type, I-type or S-type instruction into a 32-bit number',
      'Decode a hex instruction back into assembly',
      'Build a large constant with lui and addi without a sign mistake',
    ],
    steps: [
      {
        say: 'Last unit you saw that an instruction is a number. Today you become the assembler. A person who can do this by hand can read a crash dump.',
        board: {
          title: 'CPE 301 · Lesson 6: Encoding by hand',
          lines: [
            'R, I and S formats: where every field lives',
            'Encode, then decode, a real instruction',
            'Negative constants and sign extension',
            'Big constants: lui plus addi',
          ],
        },
      },
      {
        say: 'There are a handful of formats. The register fields always sit in the same bits, which keeps the hardware simple. We use three of them today.',
        board: {
          title: 'Three formats (bit 31 on the left)',
          lines: [
            'R: funct7 | rs2 | rs1 | funct3 | rd | opcode',
            'I: imm[11:0] | rs1 | funct3 | rd | opcode',
            'S: imm[11:5] | rs2 | rs1 | funct3 | imm[4:0] | opcode',
            'When present, rs1 is bits 19–15 and rd is bits 11–7',
          ],
        },
      },
      {
        say: 'The low seven bits, the opcode, tell the processor which format it is. Learn these five and you can sort any simple instruction by sight.',
        board: {
          title: 'Opcodes (the low 7 bits)',
          lines: [
            '0110011  register-register: add, sub, and, or',
            '0010011  register-constant: addi, andi, slli',
            '0000011  loads: lw      0100011  stores: sw',
            '1100011  branches: beq, bne, blt, bge',
          ],
        },
      },
      {
        say: 'Let us encode addi x10, x0, 5. Write each field in binary: the constant 5 in 12 bits, x0 is 00000, funct3 is 000, x10 is 01010, and the opcode.',
        board: {
          title: 'addi x10, x0, 5',
          lines: [
            'imm 000000000101 | rs1 00000 | f3 000 | rd 01010 | op 0010011',
            'Together: 0000 0000 0101 0000 0000 0101 0001 0011',
            'Four bits at a time to hex: 0x00500513',
          ],
        },
      },
      { say: 'Now backward. Given 0x00B50533, look at the low seven bits: 0x33 is 0110011, so it is register-register. Then slice the fields out of the number.' },
      {
        say: 'The fields give rd 10, rs1 10 and rs2 11, and funct7 and funct3 are both 0. That is add x10, x10, x11. Change one bit and it becomes sub.',
        board: {
          title: 'Decode 0x00B50533',
          lines: [
            'opcode 0110011: an R-type instruction',
            'rd = 10, rs1 = 10, rs2 = 11',
            'funct3 = 000 and funct7 = 0000000: add',
            'add x10, x10, x11',
            '0x40B50533 is the same with funct7 0100000: sub',
          ],
        },
      },
      {
        check: {
          ask: 'In sw x5, 12(x6), which register is in the rs1 field?',
          replies: ['x5', 'x6', 'x12', 'none: sw has no register fields'],
          right: 1,
          why: 'In a store, rs1 is the base address register, x6. The data register x5 goes in rs2. This is why S-type splits the constant: rs1 and rs2 must stay in place.',
        },
      },
      { say: 'A decoder is only slicing. Mask out the bits of a field with &, after shifting it down to the right edge with >>. You will do that in code soon.' },
      { say: 'The 12-bit constant is a signed number, so it runs from −2048 to 2047. Negative numbers are two’s complement: −1 is twelve ones, 0xFFF.' },
      { say: 'The processor widens it to 32 bits by copying the top bit upward. That is sign extension. It is why addi x5, x5, -1 encodes as 0xFFF28293.' },
      {
        check: {
          ask: 'Which constant can addi NOT hold in its 12-bit field?',
          replies: ['-2048', '2047', '2048', '0'],
          right: 2,
          why: 'Twelve signed bits reach from −2048 to 2047. The number 2048 is one too many, so it needs a different way in, which is what lui is for.',
        },
      },
      {
        say: 'Bigger constants take two instructions. lui loads the top 20 bits of a register. Then addi adds the low 12. But addi sign-extends, which can bite.',
        board: {
          title: 'Building a 32-bit constant',
          lines: [
            'lui x5, 0x12345   then   addi x5, x5, 0x678',
            'Result: 0x12345678',
            'Trap: if the low 12 bits are 0x800 or more, addi is negative',
            'Then add 1 to the lui part to make up for it',
          ],
        },
      },
      { say: 'Example: 0x12345FFF. Its low 12 bits, 0xFFF, act like −1. So lui loads 0x12346000, then addi −1 gives 0x12345FFF. Assemblers do this for you.' },
      {
        check: {
          ask: 'To load 0x12345FFF, which pair is right?',
          replies: ['lui 0x12345, then addi 0xFFF', 'lui 0x12346, then addi -1', 'lui 0x12345, then addi -1', 'lui 0x12344, then addi 0xFFF'],
          right: 1,
          why: 'addi 0xFFF is really −1, so the lui part must be one higher: 0x12346000 − 1 = 0x12345FFF. The first choice would give 0x12344FFF.',
        },
      },
      {
        lab: {
          title: 'The assembler tells all',
          at: 0,
          intro: 'Back at the demonstration table. The assembler prints the number for any instruction you type. Guess each one before you look.',
          steps: [
            {
              do: 'Type addi x5, x5, -1',
              see: 'It prints 0xFFF28293. The top twelve bits are all ones: that is −1, sign-extended. Both register fields hold 5.',
            },
            {
              do: 'Type sw x5, 12(x6)',
              ask: 'It prints 0x00532623. In which field is x5?',
              replies: ['rs2, bits 24 to 20', 'rs1, bits 19 to 15', 'rd, bits 11 to 7'],
              right: 0,
              why: 'The data register of a store is rs2. Check: 0x00532623 has 00101 in bits 24–20, and 00110, x6, in bits 19–15.',
            },
            {
              do: 'Type lui x5, 0x12345',
              see: 'It prints 0x123452B7. The upper twenty bits are the constant itself, then rd = 5, then the lui opcode 0110111.',
            },
            {
              do: 'Feed in the number 0x40B50533',
              ask: 'The decoder shows one instruction. Which?',
              replies: ['add x10, x10, x11', 'sub x10, x10, x11', 'sub x11, x10, x10'],
              right: 1,
              why: 'Bit 30 is set, so funct7 is 0100000 and it is a subtract. The fields are rd 10, rs1 10, rs2 11, in that order.',
            },
          ],
          record: 'In your own words: what is the quickest way to tell what kind of instruction a hex number is?',
          after: 'The opcode is the key. Everything else in the number is read the way the opcode says.',
        },
      },
      {
        code: {
          title: 'A decoder in JavaScript',
          kind: 'js',
          prompt: 'Write `fields(word)` that returns `[opcode, rd, rs1, rs2]` of an instruction number, and `isSub(word)` that is true when funct7 has bit 30 set. Use shifts and masks: `(word >>> 7) & 31` is the rd field.',
          starter: `function fields(word) {
  const opcode = word & 127;       // the low 7 bits
  const rd = (word >>> 7) & 31;
  // rs1 is bits 19 to 15, rs2 is bits 24 to 20
  return [opcode, rd, 0, 0];
}

function isSub(word) {
  // bit 30 of the word
  return false;
}

console.log(fields(0x00B50533));`,
          tests: [
            { name: 'add x10, x10, x11', run: 'fields(0x00B50533)', expect: [51, 10, 10, 11] },
            { name: 'add x5, x6, x7', run: 'fields(0x007302B3)', expect: [51, 5, 6, 7] },
            { name: 'sub has the same fields', run: 'fields(0x40B50533)', expect: [51, 10, 10, 11] },
            { name: 'isSub is true for sub', run: 'isSub(0x40B50533)', expect: true },
            { name: 'isSub is false for add', run: 'isSub(0x00B50533)', expect: false },
          ],
          hints: [
            'rs1: `(word >>> 15) & 31` and rs2: `(word >>> 20) & 31`.',
            'Bit 30: shift right 30 and keep one bit, `(word >>> 30) & 1`.',
            'isSub returns `((word >>> 30) & 1) === 1`.',
          ],
          solution: `function fields(word) {
  const opcode = word & 127;
  const rd = (word >>> 7) & 31;
  const rs1 = (word >>> 15) & 31;
  const rs2 = (word >>> 20) & 31;
  return [opcode, rd, rs1, rs2];
}

function isSub(word) {
  return ((word >>> 30) & 1) === 1;
}`,
          after: 'That shift-and-mask pattern is what a disassembler does for every instruction, and what the hardware does with wires.',
        },
      },
      {
        solve: {
          title: 'Encode by hand',
          prompt: 'Encode addi x6, x0, 20. Layout: imm (12 bits), rs1, funct3 000, rd, opcode 0010011. Type the 32-bit number in hex, such as 0x01234567.',
          answer: '0x01400313',
          accept: ['01400313', '1400313', '0x1400313'],
          hints: [
            '20 is 0x14. As 12 bits it sits in the top: 0x14 shifted left 20 bits is 0x01400000.',
            'x6 goes in bits 11–7: 6 × 128 = 0x300. The opcode 0x13 fills the last bits. Add them.',
          ],
          solution: 'imm 20 = 0x14, shifted left 20: 0x01400000. rd = 6, shifted left 7: 0x00000300. opcode 0010011 = 0x13. rs1 = 0 and funct3 = 0 add nothing. Sum: 0x01400313.',
          after: 'If that matches the assembler’s answer, you can do what the assembler does.',
        },
      },
      {
        solve: {
          title: 'The lui trap',
          prompt: 'To build 0x00001800 with lui and then addi −2048 (the low 12 bits 0x800 act as −2048), what 20-bit value must lui load? Answer as a number.',
          answer: 2,
          hints: [
            'Whatever lui loads, shifted left 12 bits, plus −2048 must equal 0x1800 = 6144.',
            'Try 1: 4096 − 2048 = 2048, which is too small. Try the next one up.',
          ],
          solution: 'lui 2 gives 2 × 4096 = 8192. Then addi −2048 gives 8192 − 2048 = 6144, which is 0x1800. With lui 1, you would get only 2048.',
          after: 'Whenever the low half looks big, expect to bump the upper half by one.',
        },
      },
      {
        note: {
          prompt: 'Write the steps for encoding an I-type instruction, and the one mistake you are most likely to make.',
          example: 'Imm into the top 12 bits, then rs1, funct3, rd, opcode; group in fours for hex. I might swap rs1 and rd, so I will say the order aloud: constant, source, destination.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now read the numbers the processor reads. Next, we go back to the pipeline and put real numbers on its stalls.' },
    ],
    recap: [
      'The opcode, the low 7 bits, says which format an instruction uses. rs1 and rd always sit in the same bit positions.',
      'To encode, write each field in binary, join them, and read the result four bits at a time in hex. To decode, slice them out.',
      'The 12-bit constant is signed (−2048 to 2047) and is sign-extended to 32 bits.',
      'Big constants use lui plus addi. If the low 12 bits are 0x800 or more, add 1 to the lui part.',
    ],
    words: [
      { term: 'funct3', means: 'a 3-bit field that picks the exact operation within an opcode' },
      { term: 'immediate', means: 'a constant stored inside the instruction itself' },
      { term: 'sign extension', means: 'widening a signed number by copying its top bit into the new bits' },
      { term: 'two’s complement', means: 'the way computers store negative whole numbers' },
      { term: 'lui', means: 'load upper immediate: puts a 20-bit constant in the top of a register' },
      { term: 'disassembler', means: 'a tool that turns machine code back into assembly' },
    ],
    homework: {
      deed: 'Encode three instructions by hand and check them',
      how: '1. On paper, encode addi x7, x0, 100, add x12, x5, x6 and sw x8, 4(x9) into hex, writing every field in binary first. 2. Check each in a RISC-V assembler such as Ripes, which shows the encoded word beside each instruction. 3. For any difference, find the field you got wrong. 4. Keep the page with both answers.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cpe301-7',
    title: 'Pipeline Practice: Hazards, Stalls and Speedup',
    minutes: 14,
    goals: [
      'Use CPU time = instructions × CPI × clock period on a real case',
      'Count stalls with and without forwarding',
      'Reorder instructions to remove a stall',
    ],
    steps: [
      {
        say: 'You know what a hazard is. Now we put numbers on it, because in a job someone will ask how much slower, not just whether it is slower.',
        board: {
          title: 'CPE 301 · Lesson 7: Pipeline practice',
          lines: [
            'The performance equation',
            'Counting stalls with and without forwarding',
            'Branch penalties and prediction',
            'Reordering code to hide a stall',
          ],
        },
      },
      {
        say: 'One equation runs this whole field. CPI is cycles per instruction: 1 in a perfect pipeline, higher once stalls creep in.',
        board: {
          title: 'The performance equation',
          lines: [
            'CPU time = instructions × CPI × clock period',
            'CPI = total clock cycles ÷ instructions',
            'A perfect pipeline: CPI = 1. Stalls raise it.',
            'A 2 GHz clock has a period of 0.5 ns',
          ],
        },
      },
      {
        say: 'A program runs 1000 instructions. 200 loads are used right away, one stall each. 100 taken branches flush two instructions each. Ignore the fill.',
        board: {
          title: 'A worked case',
          lines: [
            'Base cycles: 1000',
            'Load-use stalls: 200 × 1 = 200',
            'Branch flushes: 100 × 2 = 200',
            'Cycles 1400, so CPI = 1.4',
            'At 2 GHz: 1400 × 0.5 ns = 700 ns',
          ],
        },
      },
      { say: 'Stalls stretch the run by 40 percent. Fixing the loads saves 200 cycles, the branches another 200. Pick the bigger win first.' },
      {
        check: {
          ask: 'A program has 500 instructions, 50 load-use stalls of 1 cycle and no other stalls. What is the CPI, ignoring pipeline fill?',
          replies: ['1.0', '1.1', '1.5', '0.9'],
          right: 1,
          why: 'Cycles = 500 + 50 = 550. CPI = 550 ÷ 500 = 1.1. A CPI under 1 is impossible in this simple pipeline, which finishes at most one instruction a cycle.',
        },
      },
      {
        say: 'Without forwarding, a dependency stalls longer. The result is written in the fifth stage, and the next instruction reads in its second.',
        board: {
          title: 'No forwarding: add x1; sub x4, x1',
          lines: [
            'cycle:       1   2   3   4   5   6',
            'add x1,..:   IF  ID  EX  MEM WB',
            'sub x4,x1:       IF  --  --  ID  EX',
            'The sub must wait until x1 is written: 2 stall cycles',
            'One instruction between them: 1 stall cycle',
          ],
        },
      },
      { say: 'Forwarding is the cure, and it costs a few wires and a mux at the ALU’s inputs. That is why every real pipeline has it.' },
      { say: 'So distance matters. With no forwarding, a dependent instruction right behind costs two stalls. With one unrelated instruction between, only one.' },
      {
        check: {
          ask: 'With NO forwarding, add x1,x2,x3 is followed by or x5,x6,x7, then sub x4,x1,x8. How many stalls?',
          replies: ['0', '1', '2', '3'],
          right: 1,
          why: 'The sub is two places behind the add, so it must still wait one cycle for x1 to be written. Only a distance of three or more instructions removes the stall without forwarding.',
        },
      },
      {
        say: 'Branches next. If the pipeline guesses not taken, each taken branch flushes two instructions. A loop that jumps back 1000 times pays 2000 cycles.',
        board: {
          title: 'A loop of 1000 passes, 5 instructions a pass',
          lines: [
            'Taken 999 times, falls out once',
            'Guess not taken: 999 × 2 = 1998 wasted cycles',
            'Guess taken: wrong once = 2 wasted cycles',
            'Base: 5 × 1000 = 5000 instructions',
            'Cycles: 6998 against 5002. A predictor is worth it.',
          ],
        },
      },
      {
        say: 'The cheapest fix for a load stall is not hardware at all. The compiler, or you, can move an unrelated instruction into the gap.',
        board: {
          title: 'Scheduling away a stall',
          code: `# before: 2 stalls          # after: 0 stalls
lw  x1, 0(x2)               lw  x1, 0(x2)
add x3, x1, x4   # stall    lw  x5, 4(x2)
lw  x5, 4(x2)               add x3, x1, x4
add x6, x5, x4   # stall    add x6, x5, x4`,
        },
      },
      { say: 'The meaning is the same, so the answers are the same. Only the order changed, and four instructions went from ten cycles to eight.' },
      { say: 'Common mistakes: counting the four fill cycles twice, adding a stall where forwarding already works, or charging a branch that was guessed right.' },
      {
        check: {
          ask: 'Four instructions take 4 + 4 = 8 cycles with no stalls. If two load-use stalls are added, how many cycles?',
          replies: ['8', '9', '10', '12'],
          right: 2,
          why: 'Each stall adds one cycle to everything behind it. 8 + 2 = 10. Doubling the stalls would not double the whole time, only the stall part.',
        },
      },
      {
        lab: {
          title: 'Forwarding on and off',
          at: 2,
          intro: 'Come to the glass processor. Henryk has a switch that turns the forwarding wires on and off. You will watch the same program both ways.',
          steps: [
            {
              do: 'Switch forwarding OFF and run add x1,x2,x3 then sub x4,x1,x5',
              ask: 'How many bubbles appear in the EX row before the sub?',
              replies: ['2', '1', '0'],
              right: 0,
              why: 'The sub cannot read x1 until the add has written it back, which is two cycles later than the sub would like. Two bubbles.',
            },
            {
              do: 'Switch forwarding ON and run the same pair',
              see: 'The bubbles vanish. A glowing wire carries the add’s result from the ALU straight into the sub’s first input, and both run back to back.',
            },
            {
              do: 'Run lw x1,0(x2) then add x3,x1,x4, with forwarding on',
              ask: 'One bubble remains. Why can forwarding not remove it?',
              replies: ['The load’s data does not exist until the end of MEM', 'The wire is broken for loads', 'Loads write after the ALU'],
              right: 0,
              why: 'The data is read from memory in the MEM stage, one stage after the add wants it in EX. Forwarding cannot send what has not arrived.',
            },
            {
              do: 'Run the reordered version, a spare instruction in the gap',
              see: 'No bubble. The load’s data arrives while the unrelated instruction is in EX, and the add after it gets the value by forwarding.',
            },
          ],
          record: 'In your own words: which stalls does forwarding remove, and which can only be removed by reordering?',
          after: 'Hardware fixes what it can. Software, the compiler, fixes the rest.',
        },
      },
      {
        code: {
          title: 'Count the cycles',
          kind: 'js',
          prompt: 'Write `cycles(program)` for a five-stage pipeline with forwarding. A program is a list like `{ op: \'lw\', rd: 1, rs: [2] }` or `{ op: \'alu\', rd: 3, rs: [1, 4] }`. It takes `program.length + 4` cycles, plus one stall for every instruction that reads the register just loaded by the instruction before it. A load into x0 never causes a stall.',
          starter: `const slow = [
  { op: 'lw',  rd: 1, rs: [2] },
  { op: 'alu', rd: 3, rs: [1, 4] },
  { op: 'lw',  rd: 5, rs: [2] },
  { op: 'alu', rd: 6, rs: [5, 4] },
 ];
const fast = [slow[0], slow[2], slow[1], slow[3]];

function cycles(program) {
  let stalls = 0;
  for (let i = 1; i < program.length; i++) {
    const prev = program[i - 1];
    const cur = program[i];
    // a stall if prev is a load, prev.rd is not 0,
    // and cur.rs includes prev.rd
  }
  return program.length + 4 + stalls;
}

console.log(cycles(slow), cycles(fast));`,
          tests: [
            { name: 'two load-use stalls: 10 cycles', run: 'cycles(slow)', expect: 10 },
            { name: 'reordered: 8 cycles', run: 'cycles(fast)', expect: 8 },
            { name: 'a load into x0 never stalls', run: "cycles([{ op: 'lw', rd: 0, rs: [2] }, { op: 'alu', rd: 3, rs: [0] }])", expect: 6 },
            { name: 'an ALU result is forwarded: no stall', run: "cycles([{ op: 'alu', rd: 1, rs: [2] }, { op: 'alu', rd: 3, rs: [1] }])", expect: 6 },
          ],
          hints: [
            'Test the three things together: `prev.op === \'lw\' && prev.rd !== 0 && cur.rs.includes(prev.rd)`.',
            'When they are all true, do `stalls++;`.',
            'Put that inside the loop, after `const cur = …;`.',
          ],
          solution: `const slow = [
  { op: 'lw',  rd: 1, rs: [2] },
  { op: 'alu', rd: 3, rs: [1, 4] },
  { op: 'lw',  rd: 5, rs: [2] },
  { op: 'alu', rd: 6, rs: [5, 4] },
 ];
const fast = [slow[0], slow[2], slow[1], slow[3]];

function cycles(program) {
  let stalls = 0;
  for (let i = 1; i < program.length; i++) {
    const prev = program[i - 1];
    const cur = program[i];
    if (prev.op === 'lw' && prev.rd !== 0 && cur.rs.includes(prev.rd)) stalls++;
  }
  return program.length + 4 + stalls;
}`,
          after: 'A compiler’s scheduler does this check millions of times to decide where an instruction may go.',
        },
      },
      {
        solve: {
          title: 'The loop with a poor guess',
          prompt: 'A loop body of 5 instructions runs 1000 times. Its last instruction is a branch, taken 999 times. The pipeline guesses not taken, and each taken branch wastes 2 cycles. No other stalls; ignore the fill. How many cycles in all?',
          answer: 6998,
          unit: 'cycles',
          hints: [
            'Instructions: 5 × 1000. Each takes one cycle with no stalls.',
            'Wasted: 999 taken branches × 2 cycles. Add the two numbers.',
          ],
          solution: '5 × 1000 = 5000 cycles of instructions. 999 × 2 = 1998 cycles wasted on flushes. Total 6998 cycles, a CPI of about 1.4. Guessing taken instead loses only 2 cycles.',
          after: 'One wrong guess, repeated, stretched the run by 40 percent (6998 cycles against 5000). Prediction is not a luxury.',
        },
      },
      {
        note: {
          prompt: 'Write three rules for counting pipeline cycles that you would check before trusting your own answer.',
          example: 'Cycles = instructions + 4 + stalls. A load followed by its use is one stall even with forwarding. A taken branch wastes cycles only if the guess was wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the same practice on the memory side: addresses, hits and misses, until you can predict a cache the way you just predicted a pipeline.' },
    ],
    recap: [
      'CPU time = instructions × CPI × clock period. Stalls and flushes raise CPI above 1.',
      'With forwarding only a load followed straight by its use stalls, by one cycle. Without it, a back-to-back dependency costs two.',
      'A branch guessed wrong wastes cycles each time; a poor guess in a loop adds up fast.',
      'Moving an unrelated instruction into the gap hides a stall without changing the answer.',
    ],
    words: [
      { term: 'CPI', means: 'cycles per instruction: total clock cycles divided by instructions run' },
      { term: 'clock period', means: 'the time of one clock cycle; the opposite of the clock rate' },
      { term: 'flush', means: 'throwing away instructions that were fetched along the wrong path' },
      { term: 'scheduling', means: 'reordering instructions, keeping the meaning, to avoid stalls' },
      { term: 'taken branch', means: 'a branch whose condition was true, so execution jumped' },
    ],
    homework: {
      deed: 'Find and fix a stall in your own six-line program',
      how: '1. Write six RISC-V instructions that include two loads, each followed straight away by an instruction using its result. 2. Draw the pipeline diagram with forwarding on and count the cycles (instructions + 4 + stalls). 3. Reorder to remove both stalls and count again. 4. Optional: run both in the Ripes simulator on its five-stage processor and compare. Keep the two diagrams.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cpe301-8',
    title: 'Cache Practice: Addresses, Hits and AMAT',
    minutes: 14,
    goals: [
      'Split an address into tag, index and offset for any cache shape',
      'Trace a sequence of accesses and count hits and misses',
      'Work out AMAT for one level and for two',
    ],
    steps: [
      {
        say: 'Caches are where programmers lose or win speed without knowing it. Today you practice until you can look at a loop and say what the cache will do.',
        board: {
          title: 'CPE 301 · Lesson 8: Cache practice',
          lines: [
            'Split an address for any cache shape',
            'Trace accesses: hit or miss?',
            'The three kinds of miss',
            'AMAT with one level and with two',
          ],
        },
      },
      {
        say: 'Always do the same three steps. Count the offset bits from the block size. Count the index bits from the number of slots or sets. The tag is the rest.',
        board: {
          title: '4 KB direct-mapped, 16-byte blocks',
          lines: [
            'Offset: 16 bytes = 2⁴, so 4 bits',
            'Slots: 4096 ÷ 16 = 256 = 2⁸, so 8 bits of index',
            'Tag: 32 − 8 − 4 = 20 bits',
            '0x1234ABCD: offset D, index BC, tag 0x1234A',
          ],
        },
      },
      { say: 'Read it from the right. The last hex digit is the offset. The next two digits, B and C, are the index. The remaining digits are the tag.' },
      {
        say: 'A set associative cache changes only the index. With two ways, there are half as many sets, so one less index bit and one more tag bit.',
        board: {
          title: '4 KB, 2-way, 16-byte blocks',
          lines: [
            'Blocks: 4096 ÷ 16 = 256',
            'Sets: 256 ÷ 2 = 128 = 2⁷, so 7 index bits',
            'Offset still 4 bits',
            'Tag: 32 − 7 − 4 = 21 bits',
          ],
        },
      },
      {
        check: {
          ask: 'A 32 KB cache, 4-way, 64-byte blocks, 32-bit addresses. How many index bits?',
          replies: ['6', '7', '8', '9'],
          right: 1,
          why: 'Blocks: 32768 ÷ 64 = 512. With 4 ways there are 512 ÷ 4 = 128 sets, and 128 = 2⁷, so 7 index bits. Forgetting to divide by the ways gives 9.',
        },
      },
      {
        say: 'Now trace a sequence. Use byte addresses and a cache of 4 slots with 16-byte blocks. The slot is the block number mod 4. Watch which blocks collide.',
        board: {
          title: 'Trace: 0, 4, 8, 12, 64, 0',
          lines: [
            'Block number = address ÷ 16. Slot = block mod 4.',
            '0: block 0, slot 0: miss      4, 8, 12: same block: hits',
            '64: block 4, slot 0: miss, evicts block 0',
            '0: block 0, slot 0: miss again',
            'Hits 3, misses 3',
          ],
        },
      },
      { say: 'Three hits came from spatial locality: one fetched block served four addresses. The last miss is a conflict: 0 and 64 both want slot 0.' },
      {
        say: 'Name every miss. Compulsory: the first touch of a block. Capacity: the cache is too small for the data. Conflict: blocks fight for one slot.',
        board: {
          title: 'The three kinds of miss',
          lines: [
            'Compulsory: first time the block is ever used',
            'Capacity: the working set is bigger than the cache',
            'Conflict: blocks forced into the same slot or set',
            'Bigger blocks help compulsory, more ways help conflict',
          ],
        },
      },
      {
        check: {
          ask: 'A loop sweeps an 8 KB array again and again through a 4 KB cache. Misses on every pass are mostly:',
          replies: ['Compulsory', 'Conflict', 'Capacity', 'Hits'],
          right: 2,
          why: 'The data cannot all fit, so what the loop needs next has already been pushed out. Making the cache at least 8 KB would end the misses. That is a capacity miss.',
        },
      },
      {
        say: 'Real machines have levels. A miss in L1 goes to L2 and only a miss there goes to memory. AMAT nests, one level inside the next.',
        board: {
          title: 'AMAT with two levels',
          lines: [
            'AMAT = L1 hit + L1 miss rate × (L2 hit + L2 miss rate × memory)',
            'L1 1 ns, misses 10%. L2 5 ns, misses 20% of those.',
            'Memory 100 ns',
            'AMAT = 1 + 0.10 × (5 + 0.20 × 100) = 3.5 ns',
          ],
        },
      },
      { say: 'Read it from the inside out. A miss costs 5 ns to ask L2, plus 20 percent of the time 100 more. That is 25 ns. Only 10 percent of accesses pay it.' },
      {
        check: {
          ask: 'A loop reads an int array in order. Blocks are 64 bytes (16 ints). Roughly what fraction of reads miss?',
          replies: ['1 in 16', '1 in 4', 'Every read', 'None'],
          right: 0,
          why: 'One miss brings in 16 ints, and the next 15 reads hit. 1/16 is about 6 percent. Walking with a 64-byte stride would instead miss on every read.',
        },
      },
      { say: 'Many real caches also track, at least roughly, which block in a set was used longest ago, and evict that one when room is needed.' },
      { say: 'This is why the loop order mattered in the first unit. Stride of one element: one miss in sixteen. Stride of a whole block: a miss every time.' },
      {
        lab: {
          title: 'Blocks, hits and slots',
          at: 0,
          intro: 'At the demonstration table, I have changed the little cache. Now it has 4 slots, but each holds a 16-byte block, four words. Send in byte addresses.',
          steps: [
            {
              do: 'Send in 0, 4, 8, 12',
              ask: 'How many hits?',
              replies: ['3', '0', '4'],
              right: 0,
              why: 'The first address misses and loads the whole block 0 to 15. The next three are in it, so they hit. Spatial locality at work.',
            },
            {
              do: 'Send in 16, 20, 24, 28, then 64',
              see: 'Address 16 misses and loads block 1. Addresses 20, 24 and 28 hit. Address 64 is block 4, which maps to slot 0, and it evicts block 0.',
            },
            {
              do: 'Send in 0 again',
              ask: 'What happens, and why?',
              replies: ['A miss: block 4 took slot 0', 'A hit: it is still stored', 'A miss: a bit flipped'],
              right: 0,
              why: 'Block 0 and block 4 both map to slot 0, so loading one evicts the other. This miss is a conflict miss.',
            },
            {
              do: 'Switch to two-way sets and replay everything',
              see: 'Blocks 0 and 4 now share a set and sit side by side. The final access to address 0 hits. The conflict is gone, with the same total size.',
            },
          ],
          record: 'In your own words: name each miss in the run and say its kind.',
          after: 'Naming the kind of miss tells you the cure: bigger blocks, more ways or a bigger cache.',
        },
      },
      {
        code: {
          title: 'A cache with blocks',
          kind: 'js',
          prompt: 'Write `cacheStats(addresses, slots, blockBytes)` for a direct-mapped cache of byte addresses. The block number is `Math.floor(address / blockBytes)`, the slot is `block % slots` and the tag is `Math.floor(block / slots)`. Return `{ hits, misses }`.',
          starter: `function cacheStats(addresses, slots, blockBytes) {
  const tags = new Array(slots).fill(-1);
  let hits = 0;
  let misses = 0;
  for (const address of addresses) {
    // block, slot and tag as described above
    // if tags[slot] === tag: a hit
    // otherwise: a miss, and tags[slot] = tag
  }
  return { hits, misses };
}

console.log(cacheStats([0, 4, 8, 12, 64, 0], 4, 16));`,
          tests: [
            { name: 'the lesson’s trace: 3 hits', run: 'cacheStats([0, 4, 8, 12, 64, 0], 4, 16).hits', expect: 3 },
            { name: 'and 3 misses', run: 'cacheStats([0, 4, 8, 12, 64, 0], 4, 16).misses', expect: 3 },
            { name: 'a walk through 64 bytes: 4 misses, 12 hits', run: 'cacheStats([0,4,8,12,16,20,24,28,32,36,40,44,48,52,56,60], 4, 16).hits', expect: 12 },
            { name: 'a 16-byte stride misses every time', run: 'cacheStats([0, 16, 32, 48, 64, 80, 96, 112], 4, 16).hits', expect: 0 },
          ],
          hints: [
            'Inside the loop: `const block = Math.floor(address / blockBytes);` then the slot and the tag.',
            'The slot is `block % slots` and the tag is `Math.floor(block / slots)`.',
            'If `tags[slot] === tag`, do `hits++`. Else `misses++` and `tags[slot] = tag`.',
          ],
          solution: `function cacheStats(addresses, slots, blockBytes) {
  const tags = new Array(slots).fill(-1);
  let hits = 0;
  let misses = 0;
  for (const address of addresses) {
    const block = Math.floor(address / blockBytes);
    const slot = block % slots;
    const tag = Math.floor(block / slots);
    if (tags[slot] === tag) hits++;
    else {
      misses++;
      tags[slot] = tag;
    }
  }
  return { hits, misses };
}`,
          after: 'Change blockBytes and the hit count moves. That is the experiment cache designers run every day.',
        },
      },
      {
        solve: {
          title: 'Two-level AMAT',
          prompt: 'L1 hit time 1 ns, L1 miss rate 8%. L2 hit time 6 ns, and 25% of the accesses reaching L2 miss. Memory takes 120 ns. What is the AMAT in ns?',
          answer: 3.88,
          tolerance: 0.02,
          unit: 'ns',
          hints: [
            'Inside first: a miss costs 6 + 0.25 × 120.',
            '0.25 × 120 = 30, so a miss costs 36 ns. Multiply by 0.08, then add the 1 ns.',
          ],
          solution: 'A miss costs 6 + 0.25 × 120 = 36 ns. Only 8% pay it: 0.08 × 36 = 2.88. AMAT = 1 + 2.88 = 3.88 ns.',
          after: 'Check the arithmetic against the board: always work the inside of the bracket first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does reading an array in order hit the cache so much more often than jumping by a whole block each time?',
          look: ['block', 'spatial', 'neighbor', 'miss'],
          model: 'A miss loads a whole block, so the next several addresses are already there: that is spatial locality. Jumping a whole block at a time never uses the extra bytes, so every access is a new block and a miss.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes practice. You can count cycles and misses by hand. Unit three leaves the classroom: how people paid to do this work do it.' },
    ],
    recap: [
      'Offset bits come from the block size, index bits from the number of slots or sets, and the tag is the rest of the 32 bits.',
      'Trace accesses by block number, not byte: addresses in one block share one miss.',
      'Misses are compulsory, capacity or conflict. Each kind has its own cure.',
      'AMAT nests: L1 hit + L1 miss rate × (L2 hit + L2 miss rate × memory time).',
    ],
    words: [
      { term: 'block', means: 'the chunk of memory a cache moves in one go, often 64 bytes' },
      { term: 'compulsory miss', means: 'the first access to a block, which no cache could avoid' },
      { term: 'capacity miss', means: 'a miss because the data in use is larger than the cache' },
      { term: 'conflict miss', means: 'a miss because blocks compete for the same slot or set' },
      { term: 'working set', means: 'the data a program is actively using over a stretch of time' },
    ],
    homework: {
      deed: 'Predict, then measure, a cache’s effect on a loop',
      how: '1. Write a short program, in C, Rust or Java (Python hides the effect), that sums an array of 10 million ints twice: once in order and once with a step of 16 elements, still covering every element (loop 16 times with a different start). 2. Print each sum so the compiler cannot delete the work, and check the two sums match. Before running, write your prediction: which is faster and roughly why. 3. Time both with your language’s timer, and run each three times. 4. Write two sentences on whether the prediction held. Keep the code and the numbers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cpe301-9',
    title: 'On the Job: Reading What the Compiler Wrote',
    minutes: 14,
    goals: [
      'Look at a compiler’s assembly with Compiler Explorer, gcc -S or objdump',
      'Say what changes between -O0 and -O2, and why code can vanish',
      'Report what you found to a teammate in a short message',
    ],
    steps: [
      {
        say: 'Now the lessons are cases from real work. The first: a teammate’s speed test says her function takes zero time.',
        board: {
          title: 'CPE 301 · Lesson 9: On the job',
          lines: [
            'The case: a benchmark that reads 0.0 ns',
            'Tools that show the compiler’s assembly',
            '-O0 against -O2, and code that vanishes',
            'Telling a teammate what you found',
          ],
        },
      },
      { say: 'Priya wrote a function that sums an array and timed a million calls. It printed 0.0 nanoseconds per call. Your manager says: “Find out why.”' },
      {
        say: 'First, the tools. They all answer the same question: what instructions did the compiler really produce? Pick the one that fits the moment.',
        board: {
          title: 'Tools that show the machine code',
          lines: [
            'godbolt.org (Compiler Explorer): C left, assembly right',
            'gcc -S -O2 f.c writes the assembly to f.s',
            'objdump -d prog: disassemble a program already built',
            'Choose the right target: a RISC-V compiler for RISC-V',
            'Use the same -O level the real product is built with',
          ],
        },
      },
      {
        say: 'First look at the plainest case: return a + b. At -O0, no optimization, the compiler writes every variable out to memory and reads it back.',
        board: {
          title: 'a + b at -O0 (roughly)',
          code: `addi sp, sp, -32
sw   s0, 28(sp)
addi s0, sp, 32
sw   a0, -20(s0)
sw   a1, -24(s0)
lw   a4, -20(s0)
lw   a5, -24(s0)
add  a5, a4, a5
mv   a0, a5
lw   s0, 28(sp)
addi sp, sp, 32
ret`,
          lines: ['mv a0, a5 is a shorthand for addi a0, a5, 0'],
        },
      },
      { say: 'At -O2 the same function is two instructions: add a0, a0, a1, then ret. The arguments were already in registers, so the compiler just used them.' },
      {
        check: {
          ask: 'Why does the -O0 version have so many lw and sw instructions?',
          replies: ['Memory is faster than registers', 'Every variable is kept in memory, then reloaded for each use', 'The processor needs them to add', 'They are the function call'],
          right: 1,
          why: 'At -O0 the compiler makes no attempt to keep values in registers, so each variable is stored and loaded. At -O2 the values stay in registers, which is much faster.',
        },
      },
      {
        say: 'Now Priya’s bug. At -O2 the compiler may delete work whose result is never used. That is called dead code elimination, and it is perfectly legal.',
        board: {
          title: 'Why the benchmark read zero',
          lines: [
            'Her loop called sum() a million times',
            'She never printed or stored the result',
            'Nothing could observe it, so the compiler dropped it',
            'It timed an empty loop, or no loop at all',
          ],
        },
      },
      { say: 'How do you prove it? Put her function and timing loop into Compiler Explorer at -O2. Look for the lw that reads the array and the branch back.' },
      {
        check: {
          ask: 'In the -O2 listing of her timing loop there is no lw and no backward branch. What does that tell you?',
          replies: ['The compiler removed the work', 'The processor is very fast', 'The array is in cache', 'The listing is for the wrong chip'],
          right: 0,
          why: 'A loop has to branch backward and a sum has to load the numbers. If neither is there, the compiler found the result unused and deleted the work.',
        },
      },
      { say: 'The fix: use the result. Print it, return it, or add it to a total she prints at the end. Then look at the assembly again to confirm the loop is back.' },
      { say: 'Two things people forget. Compare like with like: the product is built at -O2, so test at -O2. And never trust a time you cannot explain.' },
      { say: 'A rule of the job: anyone can open a Compiler Explorer link. Never paste your employer’s code. Use a stand-in, or run gcc -S yourself.' },
      {
        say: 'Now tell Priya. A good message is short and has what you did, what you saw, why, the fix and how to check it. She should not have to ask follow-ups.',
        board: {
          title: 'The message to Priya',
          lines: [
            'Did: compiled the test at -O2 in Compiler Explorer',
            'Saw: no load and no loop back: the work is gone',
            'Why: the result is never used, so the compiler dropped it',
            'Fix: print or return the sum; recheck that lw is back',
          ],
        },
      },
      {
        check: {
          ask: 'The product is built with -O2, but a test is built at -O0. What is wrong with comparing its speed?',
          replies: ['Nothing, -O0 is the safe setting', 'It measures different code from what ships', 'It will always be faster', 'The assembly will not load'],
          right: 1,
          why: 'The -O0 build has all those extra loads and stores. Its speed says little about the code customers run. Always test the build you ship.',
        },
      },
      {
        lab: {
          title: 'Two builds side by side',
          at: 0,
          intro: 'Come to the demonstration table. The compiler here shows the sum function built both ways, side by side. Look at the loop in each.',
          steps: [
            {
              do: 'Build the sum function at -O0',
              see: 'About twenty instructions in the loop. Every pass loads and stores i and the running total to the stack, and reloads the array pointer each time.',
            },
            {
              do: 'Build it at -O2',
              ask: 'The loop is now four instructions: lw, addi on the pointer, add, bne. Your hand-written loop had five. What is gone?',
              replies: ['The separate counter: it compares the pointer with an end address', 'The load', 'The branch'],
              right: 0,
              why: 'The compiler found it could stop when the pointer reaches the end of the array, so the counter i and its addi are not needed. It rewrote your loop.',
            },
            {
              do: 'Remove the use of the result and build at -O2 again',
              see: 'The loop is gone. The function body is only ret, or the whole call vanishes. This is exactly what hid Priya’s work.',
            },
            {
              do: 'Make the function return the sum and build again',
              see: 'The loop comes back, four instructions long. Now any timing of it measures real work.',
            },
          ],
          record: 'In your own words: how would you check whether a speed test measured real work?',
          after: 'Looking at the assembly is the quickest way to stop guessing about what the compiler did.',
        },
      },
      {
        solve: {
          title: 'How many times fewer?',
          prompt: 'For n = 1000, the -O0 loop runs 20 instructions per pass and the -O2 loop runs 4. Ignoring set-up, how many times fewer instructions does -O2 run?',
          answer: 5,
          unit: 'times',
          hints: [
            'Total instructions: 20 × 1000 for -O0 and 4 × 1000 for -O2.',
            'Divide the first total by the second.',
          ],
          solution: '-O0: 20 × 1000 = 20,000. -O2: 4 × 1000 = 4,000. The ratio is 20,000 ÷ 4,000 = 5 times fewer. It will not be exactly 5 times faster, because the loads and stores of -O0 are cached.',
          after: 'Instruction counts are a clue to speed, not the whole story.',
        },
      },
      {
        note: {
          prompt: 'Someone says “my function is too fast to be true.” List the first three things you would check, in order.',
          example: 'Is the result used? Does the -O2 assembly still have the loop and the loads? Does the test run the same build as the product?',
        },
      },
      { pause: PAUSE },
      { say: 'Reading the compiler’s output is a skill people notice. Next case: the program really is slow, and you have to find out where the time goes.' },
    ],
    recap: [
      'Compiler Explorer, gcc -S and objdump -d show what the compiler really produced. Use the same target and -O level as the real build.',
      'At -O0 every variable lives in memory; at -O2 it stays in registers, and unused work can be deleted.',
      'A time that seems too good is a clue: check the assembly for a missing loop or load.',
      'Report with what you did, what you saw, why, the fix and how to recheck. Never paste private code into public tools.',
    ],
    words: [
      { term: 'optimization level', means: 'the -O setting that tells the compiler how hard to work on speed: -O0 none, -O2 a lot' },
      { term: 'dead code elimination', means: 'the compiler deleting work whose result is never used' },
      { term: 'disassembly', means: 'a listing of the instructions in a built program' },
      { term: 'microbenchmark', means: 'a tiny test that times one small piece of code' },
      { term: 'stand-in', means: 'a small made-up piece of code that shows a problem without revealing private code' },
    ],
    homework: {
      deed: 'Compile a function at -O0 and -O2 and write up the difference',
      how: '1. Open godbolt.org and choose C with a RISC-V compiler (rv32gc). 2. Write int sum(int *a, int n) { int s = 0; for (int i = 0; i < n; i++) s += a[i]; return s; }. 3. Read the assembly with the optimization option on -O0, then -O2, and count the instructions in the loop each time. 4. Write 5 lines on what changed and why. Keep the text and a screenshot.',
      link: 'https://godbolt.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cpe301-10',
    title: 'On the Job: Finding What Makes a Program Slow',
    minutes: 14,
    goals: [
      'Use time, perf stat and a profiler to find where a program spends time',
      'Read IPC and say what it hints about the cause',
      'Use Amdahl’s law to say how much a fix can really give',
    ],
    steps: [
      {
        say: 'Case two. Dana runs the team’s nightly sales report. It used to take ten seconds. Now it takes forty. She asks you to find out why. Here is how.',
        board: {
          title: 'CPE 301 · Lesson 10: On the job',
          lines: [
            'The case: a nightly report four times slower',
            'Measure first: time, perf stat, a profiler',
            'Reading IPC and cache misses',
            'Amdahl’s law: what a fix is worth',
          ],
        },
      },
      { say: 'The first rule of performance work: measure before you change anything. People guess the slow part wrong all the time, and then spend a week on it.' },
      {
        say: 'You have three levels of tool. Start with the cheapest and go deeper only when you must.',
        board: {
          title: 'Measuring a slow program',
          lines: [
            'time ./report: real, user and sys seconds',
            'perf stat ./report (Linux): cycles, instructions, misses',
            'perf record then perf report: time by function',
            'Other systems: Instruments (Mac), Visual Studio profiler',
            'JavaScript: the DevTools Performance tab; Python: cProfile',
          ],
        },
      },
      { say: 'time gives three numbers. Real is the wall clock. User is the CPU time spent in your code. Sys is time in the operating system on your behalf.' },
      {
        check: {
          ask: 'time reports real 40 s, user 1 s, sys 0.5 s. What is the program mostly doing?',
          replies: ['Computing', 'Waiting, for a disk or a network', 'Running in cache', 'Spending time in the pipeline'],
          right: 1,
          why: 'If the CPU was busy, user plus sys would be near real. Only 1.5 of 40 seconds were CPU, so it waits on something else. A CPU profiler would not help here.',
        },
      },
      {
        say: 'Dana’s report shows real 40.2, user 39.8, sys 0.3. It is computing. So perf stat next. It reports the cycles and instructions, and so the IPC.',
        board: {
          title: 'perf stat on the report (rounded)',
          lines: [
            'cycles          120 billion (about 40 s at 3 GHz)',
            'instructions     48 billion',
            'IPC = 48 ÷ 120 = 0.4',
            'cache-misses    very high',
          ],
        },
      },
      { say: 'IPC is instructions per cycle, the inverse of CPI. A modern core can finish several a cycle. An IPC of 0.4 means it mostly waits, often for memory.' },
      {
        check: {
          ask: 'A program’s IPC is 0.4. What is its CPI?',
          replies: ['0.4', '1.4', '2.5', '4'],
          right: 2,
          why: 'CPI is 1 ÷ IPC = 1 ÷ 0.4 = 2.5 cycles per instruction. Choosing 0.4 repeats the IPC itself instead of turning it upside down.',
        },
      },
      { say: 'Now where? perf record, then perf report, lists functions by share of time. Dana’s shows 92 percent in one function, totals(). Fix only that.' },
      {
        say: 'Why only that one? Amdahl’s law says how much a fix can give, from the share of time you improve and how much faster you make it.',
        board: {
          title: 'Amdahl’s law',
          lines: [
            'Speedup = 1 ÷ ((1 − f) + f ÷ s)',
            'f: share of the time you improve · s: how much faster it gets',
            'Example: f = 0.8, s = 5: 1 ÷ (0.2 + 0.16) = 2.78',
            'Even with s infinite: at most 1 ÷ (1 − f) = 5',
          ],
        },
      },
      {
        say: 'Back to the code. totals() adds up a grid of sales. The grid is stored by rows, but the loop walks columns, so each read jumps far away.',
        board: {
          title: 'The slow loop and the fix',
          code: `// before: column order, a jump of N ints
for (c = 0; c < N; c++)
  for (r = 0; r < N; r++)
    total += grid[r][c];

// after: row order, a step of 1 int
for (r = 0; r < N; r++)
  for (c = 0; c < N; c++)
    total += grid[r][c];`,
        },
      },
      { say: 'The cache misses, the low IPC and the loop order all tell one story. A new feature someone added last month swapped the loops. That is the cause.' },
      {
        check: {
          ask: 'You have swapped the loops. What do you do before telling Dana it is fixed?',
          replies: ['Ship it, the logic is obvious', 'Re-run and compare the output to before, and time it again', 'Delete the profiler results', 'Turn off the cache'],
          right: 1,
          why: 'A speed fix that changes the answer is a bug. Compare the report’s output to the old one, then measure the time again to confirm the gain.',
        },
      },
      { say: 'One caution. Adding in a different order can change the last digits of floating-point sums. Whole numbers do not change. Tell Dana which this is.' },
      {
        say: 'Last, the report to Dana: short, with numbers, and without blame. She needs the cause, the fix, the proof and what you did not check.',
        board: {
          title: 'The note to Dana',
          lines: [
            'Cause: the grid is read column by column: misses on every read',
            'Evidence: IPC 0.4; 92% of time in totals()',
            'Fix: swap the two loops; the output is identical',
            'Result: 40 s down to 6 s on the same input',
            'Not checked: the server’s other jobs',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the profile',
          at: 0,
          intro: 'Come to the demonstration table. The slow report is loaded here, with the tools. The numbers on the screen are from a made-up run, as in the story.',
          steps: [
            {
              do: 'Run time on the report',
              ask: 'It prints real 40.2 s, user 39.8 s, sys 0.3 s. What does that say?',
              replies: ['It is computing', 'It is waiting on the disk', 'The OS is slow'],
              right: 0,
              why: 'User time is almost all of real time. The CPU was busy running your code the whole time, so a CPU profiler is the right next tool.',
            },
            {
              do: 'Run perf stat',
              ask: 'It shows 120 billion cycles and 48 billion instructions. What is the IPC?',
              replies: ['0.4', '2.5', '72'],
              right: 0,
              why: 'IPC = instructions ÷ cycles = 48 ÷ 120 = 0.4. The processor is stalled most of the time, which points at memory.',
            },
            {
              do: 'Run perf report',
              ask: 'totals() takes 92 percent, load_file() 5 percent, and main() the rest. Where do you work?',
              replies: ['load_file(), it is simplest', 'totals(), where the time is', 'main()'],
              right: 1,
              why: 'Only totals() is big enough to matter. Making load_file() free would gain 5 percent at best. Always work on the biggest slice.',
            },
            {
              do: 'Swap the loops and run again',
              see: 'The time drops to about 6 seconds. perf stat now shows an IPC near 2, and far fewer cache misses. The output file is identical byte for byte.',
            },
          ],
          record: 'In your own words: what are the first three measurements you would take on a slow program, and what does each tell you?',
          after: 'Measure, find the slice, form a reason, fix it, measure again. That order is the job.',
        },
      },
      {
        solve: {
          title: 'What a fix is worth',
          prompt: 'totals() takes 92% of the run time. A rewrite makes it 8 times faster. Using Amdahl’s law, what is the overall speedup? Give it to two decimal places.',
          answer: 5.13,
          tolerance: 0.02,
          unit: '×',
          hints: [
            'f = 0.92 and s = 8. The part you did not touch is 1 − 0.92 = 0.08.',
            'Denominator: 0.08 + 0.92 ÷ 8 = 0.08 + 0.115. Then take 1 ÷ that.',
          ],
          solution: 'Speedup = 1 ÷ (0.08 + 0.92 ÷ 8) = 1 ÷ (0.08 + 0.115) = 1 ÷ 0.195 = 5.13. The untouched 8% now dominates: even an infinitely fast totals() could not beat 1 ÷ 0.08 = 12.5.',
          after: 'The part you do not change sets the ceiling.',
        },
      },
      {
        note: {
          prompt: 'Write the order of steps for tracking down a slow program. Say what you do first and what you would not do until later.',
          example: 'Time it. Check whether it computes or waits. Profile by function. Take the biggest slice. Look for the reason. Change one thing, then re-measure. I would not rewrite anything before measuring.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now find and prove a slowdown. Next, a different job: choosing the processor in the first place, from a datasheet.' },
    ],
    recap: [
      'Measure first: time shows computing against waiting, perf stat shows IPC and cache misses, a profiler shows the function.',
      'An IPC far below 1 on a busy CPU hints that the program waits on memory, often through poor locality.',
      'Amdahl’s law: speedup = 1 ÷ ((1 − f) + f ÷ s). The part you do not improve sets the limit.',
      'After a fix, compare the output and time it again. Report cause, evidence, fix, result and what you did not check.',
    ],
    words: [
      { term: 'profiler', means: 'a tool that shows which parts of a program use the time' },
      { term: 'IPC', means: 'instructions per cycle: how many instructions finish each clock cycle, on average' },
      { term: 'hot spot', means: 'the small part of a program where most of the time goes' },
      { term: 'Amdahl’s law', means: 'the rule for how much a program speeds up when only part of it is improved' },
      { term: 'wall-clock time', means: 'the elapsed time you would measure with a stopwatch' },
    ],
    homework: {
      deed: 'Profile a loop-order slowdown on your own computer',
      how: '1. Write a small program that fills a 5000 × 5000 array of ints and sums it column by column, then row by row. 2. Time both with time (Mac or Linux), Measure-Command (Windows PowerShell) or your language’s timer. 3. If you are on Linux, run perf stat on each and note instructions, cycles and cache misses. 4. Write a six-line note to an imaginary manager: cause, evidence, fix, result. If both times match, check that your compiler did not swap the loops for you (compile with -O1 or look at the assembly). Allocate the array on the heap or as a global, not on the stack. Keep it.',
      link: 'https://www.brendangregg.com/flamegraphs.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cpe301-11',
    title: 'On the Job: Choosing a Processor from a Spec Sheet',
    minutes: 14,
    goals: [
      'Tell the facts from the advertising in a processor spec sheet',
      'Compare two chips with a benchmark score, not the clock alone',
      'Write a one-page recommendation with its assumptions',
    ],
    steps: [
      {
        say: 'Case three. Maya is building a battery sensor that logs a greenhouse’s temperature. She must pick one of two microcontrollers. You advise her.',
        board: {
          title: 'CPE 301 · Lesson 11: On the job',
          lines: [
            'The case: Chip A or Chip B for a battery sensor',
            'Facts and advertising in a spec sheet',
            'Clock, benchmark score and power',
            'The one-page recommendation',
          ],
        },
      },
      { say: 'Both chips here are made up, so nobody’s real datasheet is misquoted. But the numbers and the questions are the ones you would meet at a real company.' },
      {
        say: 'A spec sheet mixes facts with advertising. Each line answers a different question. Learn which question each one answers.',
        board: {
          title: 'Reading a spec sheet',
          lines: [
            'Clock speed: cycles a second, not work a second',
            'Benchmark score: work done on a standard test',
            'Memory and cache: what the clock can use',
            'Power: current when awake and when asleep',
            'Price, tools and supply: what lets you ship',
          ],
        },
      },
      { say: 'On one instruction set, speed is IPC times clock. A chip with the faster clock but half the IPC is not faster. That is why clock alone fools people.' },
      {
        check: {
          ask: 'Chip X runs at 3.0 GHz with an IPC of 1.0. Chip Y runs at 2.0 GHz with an IPC of 2.0. Which does more instructions a second?',
          replies: ['X: 3.0 billion', 'They tie', 'Y: 4.0 billion', 'It cannot be told'],
          right: 2,
          why: 'Y does 2.0 × 2.0 = 4.0 billion instructions a second. X does 3.0 × 1.0 = 3.0 billion. Clock times IPC is the rate, not the clock alone.',
        },
      },
      {
        say: 'Benchmarks measure the whole chip on standard work. CoreMark is common for microcontrollers, and SPEC CPU for large processors. Higher is better.',
        board: {
          title: 'The two chips (made up)',
          lines: [
            '               Chip A      Chip B',
            'Clock          120 MHz     64 MHz',
            'CoreMark       150         160',
            'Awake current  12 mA       7 mA',
            'Sleep current  10 µA       2 µA     Price $2.10 / $2.60',
          ],
        },
      },
      { say: 'Chip B has almost half the clock and a better score. Divide the score by the clock and you see why: B does 2.5 CoreMark per MHz and A only 1.25.' },
      {
        check: {
          ask: 'Using the table, what is Chip A’s CoreMark per MHz?',
          replies: ['0.8', '1.25', '1.8', '12.5'],
          right: 1,
          why: '150 ÷ 120 MHz = 1.25. Flipping the division gives 0.8, which is MHz per point, not points per MHz.',
        },
      },
      { say: 'Mind the source. A vendor’s number is its best case under its own conditions. Look for independent results, and say in your memo which you used.' },
      { say: 'Now the real question. The sensor mostly sleeps: wake, read, log, sleep. So both currents matter, each weighted by the time spent in it.' },
      {
        solve: {
          title: 'Battery life of a sleepy sensor',
          prompt: 'A chip is awake 5% of the time at 10 mA, and asleep 95% of the time at 0.01 mA. The battery holds 2000 mAh. About how many hours does it last? Average the current first.',
          answer: 3925,
          tolerance: 10,
          unit: 'hours',
          hints: [
            'Average current = 0.05 × 10 + 0.95 × 0.01.',
            'That is 0.5 + 0.0095 = 0.5095 mA. Then hours = 2000 mAh ÷ average mA.',
          ],
          solution: 'Average current = 0.05 × 10 + 0.95 × 0.01 = 0.5 + 0.0095 = 0.5095 mA. Hours = 2000 ÷ 0.5095 ≈ 3925, about 163 days. Notice the awake part is 98% of the use.',
          after: 'So the awake current and how quickly the work finishes both matter, because awake time is what drains the battery.',
        },
      },
      { say: 'A faster chip can win on battery: it finishes sooner and goes back to sleep. Energy is current times time, so do the arithmetic, not the hunch.' },
      {
        say: 'Cores need care too. Four cores do not mean four times as fast. Only the part of the work that can run in parallel speeds up, which is Amdahl again.',
      },
      {
        check: {
          ask: 'Half of a program’s time can run in parallel on 4 cores. The rest is serial. What is the overall speedup?',
          replies: ['4', '2.5', '1.6', '2'],
          right: 2,
          why: 'Speedup = 1 ÷ (0.5 + 0.5 ÷ 4) = 1 ÷ 0.625 = 1.6. The serial half caps it: even with infinite cores the limit is 2.',
        },
      },
      { say: 'Then what is not in the table: the tools and libraries for the chip, whether you can buy a thousand next year, and its errata, the list of known bugs.' },
      {
        say: 'Now the memo. One page, so someone can decide in two minutes. State your pick first. Then the reasons with numbers, and what you could not check.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'Pick: Chip B, with the reason in one line',
            'Table: clock, score, current, price, side by side',
            'Why: better score per MHz, lower current awake and asleep',
            'Risks: price is $0.50 more; vendor scores not tested',
          ],
        },
      },
      {
        lab: {
          title: 'The two chips on the bench',
          at: 1,
          intro: 'Come to the logic bench. Both chips are on boards, running the same sensor loop, with a meter on each. Remember: they are made-up chips.',
          steps: [
            {
              do: 'Run the same timing loop on both boards',
              ask: 'Chip A, at 120 MHz, takes 6.7 ms. Chip B, at 64 MHz, takes 6.3 ms. Which is faster?',
              replies: ['Chip B, in spite of the lower clock', 'Chip A, it has the higher clock', 'They are exactly the same'],
              right: 0,
              why: 'B does more work per cycle. Time, not the clock figure, is what counts, and B finishes first.',
            },
            {
              do: 'Read the meters while they sleep',
              see: 'Chip A’s meter shows 10 microamps and chip B’s shows 2. Both are tiny. Over a month it adds up, but at a few percent awake time the awake current still counts for more.',
            },
            {
              do: 'Read the meters while they run the loop',
              ask: 'Chip A draws 12 mA for 6.7 ms and chip B 7 mA for 6.3 ms. Which uses less energy for the loop?',
              replies: ['Chip B: about half as much', 'Chip A', 'The same'],
              right: 0,
              why: 'Energy follows current × time. A: 12 × 6.7 ≈ 80. B: 7 × 6.3 ≈ 44. B uses a bit more than half of A’s.',
            },
            {
              do: 'Write down what you did not measure',
              see: 'The board lists: real sensor wiring, temperature range, radio, and the price at 1,000 units. A good memo says these were not tested.',
            },
          ],
          record: 'In your own words: why is clock speed a poor way to compare two chips?',
          after: 'Measure on your own work where you can, and say plainly what you could not.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why might a chip with a lower clock speed be the better choice for Maya’s sensor?',
          look: ['IPC', 'sleep', 'battery', 'score'],
          model: 'Clock is only cycles a second. A chip that does more work each cycle can finish the task sooner and go back to sleep. With a low sleep current as well, the battery lasts longer even though the clock number is smaller.',
        },
      },
      { pause: PAUSE },
      { say: 'Choosing a chip is judgment backed by arithmetic. Next case: someone hands you a performance claim to review.' },
    ],
    recap: [
      'Performance is IPC times clock speed, so clock alone proves nothing. Compare benchmark scores, such as CoreMark per MHz.',
      'For a battery device, average current includes sleep: awake share × awake current plus sleep share × sleep current.',
      'More cores help only the parallel part of the work, as Amdahl’s law says.',
      'A recommendation states the pick, the numbers, the sources and what was not tested.',
    ],
    words: [
      { term: 'datasheet', means: 'the maker’s document giving a chip’s specifications and limits' },
      { term: 'CoreMark', means: 'a standard benchmark for small processors; a higher score is better' },
      { term: 'sleep current', means: 'the small current a chip draws while asleep' },
      { term: 'errata', means: 'a list of known faults in a chip and their workarounds' },
      { term: 'recommendation', means: 'a short document that gives a decision and the reasons for it' },
    ],
    homework: {
      deed: 'Compare two real processors in a one-page memo',
      how: '1. Pick two processors or two laptops you could buy (for example two phones or two small boards). 2. From their official spec pages, make a table of clock, core count, cache size, memory, power or battery, price, and any benchmark score with its source. 3. Compute at least one ratio, like score per GHz. 4. Write 5 lines: your pick, the reason, and what you could not check. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cpe301-12',
    title: 'On the Job: Benchmarks, Reviews and Honest Numbers',
    minutes: 14,
    goals: [
      'Run and report a benchmark fairly: repeats, median and spread',
      'Check a speed claim for correctness, arithmetic and the whole program',
      'Write a courteous review comment that asks for evidence',
    ],
    steps: [
      {
        say: 'Case four. A teammate, Sam, opens a pull request: he unrolled a loop four times, and the description says “30 percent faster.” You are the reviewer.',
        board: {
          title: 'CPE 301 · Lesson 12: On the job',
          lines: [
            'The case: a pull request claiming 30% faster',
            'A fair benchmark: repeats, median, spread',
            'Is it right, is the arithmetic right?',
            'How much does it matter overall?',
          ],
        },
      },
      { say: 'A speed claim has four parts: what was measured, on which machine, how many times, and compared with what. If one is missing, ask for it.' },
      {
        say: 'Here is what a fair benchmark looks like. None of this is hard. It only takes discipline, and most people skip it.',
        board: {
          title: 'A fair benchmark',
          lines: [
            'Same machine, same inputs, same build flags, both versions',
            'Warm up first; the first run is often slower',
            'Run it many times, not once',
            'Report the median and the spread',
            'Check that the answer is still correct',
          ],
        },
      },
      { say: 'Why repeat? The first run starts with cold caches. Other programs interrupt. The clock speed may change. A single number can be an accident.' },
      {
        say: 'The tools do the repeating for you. They print a mean and a spread, so you do not have to trust one run.',
        board: {
          title: 'Benchmarking tools',
          lines: [
            'hyperfine ./prog: many runs, mean ± spread, min and max',
            'perf stat -r 10 ./prog: ten runs on Linux',
            'Google Benchmark: for C++ code inside a test',
            'JavaScript: performance.now() around a loop; Python: timeit',
          ],
        },
      },
      {
        check: {
          ask: 'Five runs take 102, 98, 101, 140 and 99 ms. Which single number best describes the typical run?',
          replies: ['98 ms, the fastest', '108 ms, the mean', '101 ms, the median', '140 ms, the slowest'],
          right: 2,
          why: 'The median is the middle value, 101. The one slow run, 140, pulls the mean up to 108. The median ignores one odd run, so it is the usual choice.',
        },
      },
      { say: 'Report the spread too: “101 ms median, 98 to 140 over five runs, one slow outlier.” That line tells the reader how far to trust it.' },
      { say: 'Correctness comes first. A faster wrong answer is a bug. Before any millisecond, run the tests and compare the program’s output before and after.' },
      {
        say: 'Now Sam’s arithmetic. He measured 101 ms before and 80 ms after. There are two honest ways to say that, and neither is 30 percent.',
        board: {
          title: 'Sam’s numbers: 101 ms to 80 ms',
          lines: [
            'Time saved: 101 − 80 = 21 ms',
            'Percent less time: 21 ÷ 101 = 20.8%',
            'Speedup: 101 ÷ 80 = 1.26 times as fast',
            '“30% faster” does not follow from these',
          ],
        },
      },
      {
        solve: {
          title: 'Check the claim',
          prompt: 'Before: 101 ms. After: 80 ms. By what percent did the run time fall? Give it to one decimal place.',
          answer: 20.8,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Time saved is 101 − 80 = 21 ms.',
            'Divide the time saved by the original time, 21 ÷ 101, and multiply by 100.',
          ],
          solution: '(101 − 80) ÷ 101 = 21 ÷ 101 = 0.208, which is 20.8% less time. The same change is a 1.26× speedup. Neither is 30%.',
          after: 'Say which measure you mean, and do the sum. A reviewer who checks the arithmetic is worth having.',
        },
      },
      {
        say: 'Even a true 20 percent may be small. Sam timed one loop on its own, but the loop is only 25 percent of the whole program. Amdahl again.',
        board: {
          title: 'How much does it matter overall?',
          lines: [
            'The loop is 25% of the program: f = 0.25',
            'Sam made it 1.26 times faster: s = 1.26',
            'Speedup = 1 ÷ (0.75 + 0.25 ÷ 1.26) = 1.05',
            'The whole program is about 5% faster, not 26%',
          ],
        },
      },
      {
        check: {
          ask: 'A loop is 10% of a program’s time. Even if it became infinitely fast, what is the largest overall speedup?',
          replies: ['10 times', '1.11 times', '0.9 times', '2 times'],
          right: 1,
          why: 'The other 90% stays. The limit is 1 ÷ (1 − 0.1) = 1 ÷ 0.9 = 1.11. A tiny share cannot give a big gain, however much you speed it.',
        },
      },
      { say: 'Unrolling also makes code longer and harder to read. Is 5 percent worth that? It is a judgment, not a rule, so make it in the open.' },
      {
        say: 'Write the review kindly. Ask for evidence, show your own number, and leave the decision open. You are checking the work, not the person.',
        board: {
          title: 'The review comment to Sam',
          lines: [
            'Thanks, I like the idea. Could you add the benchmark command?',
            'I ran it 10 times: median 101 ms before, 80 ms after',
            'That is 21% less time, not 30%. Can you confirm?',
            'The loop is about 25% of the run: the program gains ~5%',
            'Are the tests and the output still identical?',
          ],
        },
      },
      {
        check: {
          ask: 'Which review comment is best?',
          replies: ['This is wrong, your numbers are fake.', 'Looks good, approved.', 'Median of 10 runs on my machine: 21% less time, not 30%. Can you share your command?', 'Nobody cares about loop speed.'],
          right: 2,
          why: 'It gives your own evidence, names the difference and asks a question. The others accuse, rubber-stamp or dismiss, and none help Sam or the project.',
        },
      },
      {
        lab: {
          title: 'The benchmark table',
          at: 0,
          intro: 'Come to the demonstration table. Sam’s program runs on this machine under hyperfine. The times on the screen are from a made-up run.',
          steps: [
            {
              do: 'Run the old version once',
              see: 'It prints 140 ms. If you had run it only once, you might have reported that. It is a cold start.',
            },
            {
              do: 'Run the old version ten times',
              ask: 'The ten times in ms are 98, 99, 100, 100, 101, 101, 101, 102, 103, 140. What is the median?',
              replies: ['100', '101', '104.5'],
              right: 1,
              why: 'The middle two values are both 101, so the median is 101. The mean would be pulled up to 104.5 by the one slow run.',
            },
            {
              do: 'Run the new version ten times',
              see: 'The ten times range from 79 to 82 ms. The median is 80. The two ranges, 98–140 and 79–82, do not overlap, so the gain is real.',
            },
            {
              do: 'Compare the program’s output files',
              ask: 'The two output files differ by one number in the last decimal place. What do you do?',
              replies: ['Ignore it, it is tiny', 'Find out why, and say so in the review', 'Delete the output'],
              right: 1,
              why: 'A difference needs an explanation. Reordering floating-point additions can change the last digits, and that may be fine, but the team must decide.',
            },
          ],
          record: 'In your own words: what would make you trust a speed claim, and what would make you doubt it?',
          after: 'Trust comes from repeats, a spread, the same answer and an honest total.',
        },
      },
      {
        note: {
          prompt: 'Write a checklist of five things you will check on any “faster” claim before approving it.',
          example: 'Same flags and inputs? Many runs with the median and spread? Output unchanged? Arithmetic right? How big a share of the whole program is it?',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the habits of a careful performance engineer. In the last unit, you build one thing of your own, to show and to keep.' },
    ],
    recap: [
      'A fair benchmark uses the same machine, inputs and flags, warms up, runs many times, and reports the median with the spread.',
      'Check correctness first; a faster wrong answer is a bug.',
      'Do the percentages yourself: 101 ms to 80 ms is 20.8% less time, a 1.26× speedup.',
      'Amdahl’s law decides what a local gain is worth to the whole program. Review kindly and ask for evidence.',
    ],
    words: [
      { term: 'median', means: 'the middle value when the numbers are sorted; one odd run does not move it' },
      { term: 'outlier', means: 'a result far from the others, often from outside interference' },
      { term: 'warm-up', means: 'running the code a few times first so caches and clocks settle' },
      { term: 'pull request', means: 'a proposed code change, shared for teammates to review' },
      { term: 'unrolling', means: 'repeating a loop body several times per pass to cut the loop overhead' },
    ],
    homework: {
      deed: 'Benchmark a change fairly and write a review-ready note',
      how: '1. Take any short program you wrote (the loop-order one from last time is fine) and make one change meant to speed it up. 2. Time the old and new versions at least 10 times each with hyperfine, perf stat -r, or a loop around your language’s timer. 3. Write the median and range of each, the percent less time, and whether the output is identical. 4. Write a 4-line pull-request description with an honest claim. Keep it.',
      link: 'https://github.com/sharkdp/hyperfine',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cpe301-13',
    title: 'Your Project: Plan a Performance Study',
    minutes: 14,
    goals: [
      'Turn a vague curiosity into questions you can test and measure',
      'Predict a result by hand before running anything',
      'Write a one-page plan with measurements, settings and risks',
    ],
    steps: [
      {
        say: 'This is the last unit, and it is yours. Over four lessons you will run one real study, write it up and keep it. Today we plan it.',
        board: {
          title: 'CPE 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a performance study of a small loop',
            'Questions you can test',
            'Predict first, by hand',
            'The plan page',
          ],
        },
      },
      { say: 'The study is what a processor designer does in miniature: take a small program, run it on different machine designs, and explain every difference.' },
      {
        say: 'You use Ripes, a free RISC-V simulator: it shows the pipeline, registers, cycle count and a cache. Your program is lesson 5’s array sum.',
        board: {
          title: 'Four questions for the study',
          lines: [
            '1. How much does forwarding save in the five-stage pipeline?',
            '2. Does moving one instruction remove the load stall?',
            '3. Does unrolling the loop cut the cycles?',
            '4. How does the stride of the loads change cache hits?',
          ],
        },
      },
      { say: 'A question is testable when you can name what you will measure and what result would prove you wrong. “Is it fast?” is not. “How many cycles?” is.' },
      {
        check: {
          ask: 'Which question can this project actually test?',
          replies: ['Is RISC-V better than ARM?', 'Will my loop run in fewer cycles if I move one instruction?', 'Why do people like fast computers?', 'Is the simulator good?'],
          right: 1,
          why: 'You can run both versions and count cycles. The other questions are too broad, or have no measurement that could settle them.',
        },
      },
      { say: 'Now the habit that makes a study real. Write your prediction before you run it. After the fact you can explain anything, and then learn nothing.' },
      {
        say: 'Predict by hand. The program has 5 set-up instructions, 5 in the loop 64 times, and 2 to exit. Count the stalls and flushes the way lesson 7 did.',
        board: {
          title: 'Predicted, five stages with forwarding',
          lines: [
            'Instructions: 5 + 5 × 64 + 2 = 327',
            'Load-use stalls: one a pass: 64',
            'Taken branch flushes: 63 × 2 = 126',
            'Pipeline fill: 4',
          ],
        },
      },
      { say: 'Add them: 327 + 64 + 126 + 4 is your predicted cycle count. The simulator may differ by a few cycles. Next lesson, the gaps will teach you something.' },
      {
        say: 'A single-cycle design needs no counting: one cycle an instruction, 327 cycles. But its clock is longer, so cycles are not time.',
      },
      {
        check: {
          ask: 'A single-cycle design finishes in fewer cycles than the pipeline. Is it faster?',
          replies: ['Yes, fewer cycles means less time', 'Not necessarily: its clock period is much longer', 'Only if the program is short', 'Yes, pipelines are slower'],
          right: 1,
          why: 'Time = cycles × clock period. The single-cycle clock must fit the slowest instruction, about 800 ps against the pipeline’s 200 ps. Compare time, not cycles.',
        },
      },
      {
        say: 'Put it all on a plan page, one side of paper or a short document. Anyone should be able to rerun your study from it.',
        board: {
          title: 'The plan page',
          lines: [
            'Question: one sentence each',
            'Program: the C and the RISC-V',
            'Measure: instructions, cycles, CPI; settings you will use',
            'Predictions: your numbers, with the working',
            'Risks: what could make you wrong',
          ],
        },
      },
      { say: 'Change one thing at a time. If you switch forwarding off and reorder the code in one run, you will not know which one did what.' },
      {
        check: {
          ask: 'You turn forwarding off and reorder the loop in the same run, and cycles change. What can you conclude about forwarding?',
          replies: ['It caused all the change', 'Nothing yet: two things changed at once', 'It caused none of the change', 'The simulator is wrong'],
          right: 1,
          why: 'With two changes together, you cannot split their effects. Run them one at a time, each against the same baseline, and note each result.',
        },
      },
      { say: 'If you cannot install Ripes, do the counts by hand. A hand-counted study is smaller but honest, and the report must say that is what it is.' },
      {
        lab: {
          title: 'Calibrate on a small loop',
          at: 2,
          intro: 'Come to the glass processor. Before trusting your method on 64 passes, test it on four. This loop has two set-up instructions.',
          steps: [
            {
              do: 'Predict n = 4 with forwarding on, then run it',
              ask: 'Instructions 2 + 5 × 4 = 22. Add 4 stalls, 3 taken branches at 2 cycles, and 4 fill. What count do the lamps show?',
              replies: ['36', '26', '22'],
              right: 0,
              why: '22 + 4 + 6 + 4 = 36. The lamp counter agrees, so the counting method works. Scaled to 64 passes the same method gives your plan’s number.',
            },
            {
              do: 'Switch forwarding off and run again',
              ask: 'Now two dependencies stall twice a pass: the load into the add and the counter into the branch. Predict: 22 + 16 + 6 + 4 = ?',
              replies: ['48', '36', '40'],
              right: 0,
              why: 'Four stall cycles a pass, 16 in all, makes 48. The counter reads 48, so the no-forwarding count is also right. This is how predictions earn trust.',
            },
            {
              do: 'Forwarding on; move addi s0 between lw and add',
              see: 'The counter shows 32: four cycles fewer. The load’s data now arrives while the addi is in the ALU, so the add does not wait.',
            },
          ],
          record: 'In your own words: why was it worth checking the method on four passes before using it on 64?',
          after: 'A small case you can check by eye is how you trust a big case you cannot.',
        },
      },
      {
        solve: {
          title: 'Your plan’s headline number',
          prompt: 'Predict the cycles for the array sum with forwarding: 327 instructions, 64 load-use stalls, 63 taken branches at 2 cycles each, and 4 cycles of pipeline fill.',
          answer: 521,
          unit: 'cycles',
          hints: [
            'Taken branches cost 63 × 2 = 126 cycles.',
            'Add 327 + 64 + 126 + 4.',
          ],
          solution: '327 + 64 + 126 + 4 = 521 cycles, a CPI of 521 ÷ 327 = 1.59. Write this on your plan page with the working, then see how close the simulator comes.',
          after: 'Write it down now. The prediction is only worth something if you wrote it before you ran.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s main question in one sentence and the number you predict for it.',
          example: 'Does moving one instruction into the load’s shadow cut the cycles of my 64-element sum? I predict about 64 fewer cycles, one per pass, from 521 to 457.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is your plan page, in real life. Next lesson you run the experiment, make it work, then make it right, then measure.' },
    ],
    recap: [
      'A testable question names what you measure and what would prove you wrong.',
      'Predict before you run, with the working shown. A surprise only teaches you if you wrote down what you expected.',
      'Compare designs by time, not cycles: time = cycles × clock period. Change only one thing at a time.',
      'A plan page has the question, the program, the measurements, the predictions and the risks.',
    ],
    words: [
      { term: 'hypothesis', means: 'a prediction you can test, stated before the test' },
      { term: 'baseline', means: 'the starting version you compare every change against' },
      { term: 'simulator', means: 'a program that imitates a machine so you can watch and measure it' },
      { term: 'variable', means: 'one thing you change in an experiment' },
      { term: 'scope', means: 'how much a project tries to do; small and finished beats big and half done' },
    ],
    homework: {
      deed: 'Write your project plan page, with predictions',
      how: '1. Install Ripes (free) from the link, or decide to do the counts by hand. 2. Write the array sum loop in C and in RISC-V (the lesson 5 loop plus a la at the start and an exit at the end). 3. On one page write your questions, what you will measure, the settings, and your predicted cycles with the working. 4. Save it as plan.md or a document with today’s date. Do not run anything yet.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cpe301-14',
    title: 'Your Project: Build and Run the Experiment',
    minutes: 14,
    goals: [
      'Get the program running and the answer right before measuring speed',
      'Record results in a log and a table you can trust',
      'Debug a loop by single-stepping a small case',
    ],
    steps: [
      {
        say: 'Today you run the experiment. Make it work, make it right, and only then measure speed. Numbers from a broken program are worthless.',
        board: {
          title: 'CPE 301 · Lesson 14: Run it',
          lines: [
            'Make it work, make it right, then measure',
            'The program in Ripes',
            'A results log and table',
            'Debugging by single-stepping',
          ],
        },
      },
      {
        say: 'First the set-up: an array in the data section, and registers for the address, count, sum and counter. la loads an address in two instructions.',
        board: {
          title: 'The program: set-up',
          code: `.data
arr:  .word 1, 1, 1, 1   # 64 ones
.text
    la   s0, arr
    addi a1, x0, 64
    addi t0, x0, 0
    addi t1, x0, 0`,
        },
      },
      {
        say: 'Then the loop you know, and an exit. In Ripes, the exit is a system call: put 10 in a7, then ecall. Without it the processor runs on into the data.',
        board: {
          title: 'The program: loop and exit',
          code: `Loop:
    lw   t2, 0(s0)
    add  t0, t0, t2
    addi s0, s0, 4
    addi t1, t1, 1
    bne  t1, a1, Loop
    addi a7, x0, 10
    ecall`,
        },
      },
      { say: 'Assemble and run it, then look at register t0. That is your sum. Check it against a sum you worked out another way before reading any speed number.' },
      {
        check: {
          ask: 'The program finishes and the cycle count looks great. What do you check first?',
          replies: ['Whether the CPI is below 2', 'Whether the sum in t0 is the correct answer', 'Whether the clock is fast', 'Whether it used the cache'],
          right: 1,
          why: 'A program that computes the wrong answer quickly is just wrong quickly. Check correctness first, always, then look at the numbers.',
        },
      },
      {
        say: 'Now the table. Run each setting from your plan, one at a time, and write down what the simulator reports. Do not trust your memory.',
        board: {
          title: 'The results table',
          lines: [
            'Setting | Instructions | Cycles | CPI | Notes',
            'Single-cycle | 327 | 327 | 1.00 | long clock',
            'Five-stage, forwarding on | ? | ? | ? | predicted 521',
            'Five-stage, forwarding off | ? | ? | ? | your prediction',
          ],
        },
      },
      { say: 'Keep a log: the date, the program version, the setting and the numbers. A screenshot of each run is cheap and settles arguments later.' },
      { say: 'Copy the simulator’s names for its models exactly into your table, with the program version. Someone else should be able to repeat your run.' },
      {
        say: 'CPI is cycles per instruction, but it is not time. To compare the single-cycle and the pipeline fairly, multiply by the clock period of each.',
        board: {
          title: 'Cycles are not time',
          lines: [
            'Single-cycle: 327 cycles × 800 ps = 261,600 ps',
            'Pipelined: 521 cycles × 200 ps = 104,200 ps',
            'Speedup = 261,600 ÷ 104,200 = 2.51',
            'Teaching delays from lesson 2: yours may differ',
          ],
        },
      },
      {
        check: {
          ask: 'Your pipelined run takes more cycles than the single-cycle run. What do you do to compare them?',
          replies: ['Say the single-cycle is faster', 'Multiply each cycle count by its clock period', 'Compare the instruction counts only', 'Run each ten times'],
          right: 1,
          why: 'The pipelined design has a clock four times shorter in the teaching numbers. Time is cycles × period, so convert both to time before comparing.',
        },
      },
      { say: 'Bugs will happen. Common ones: a pointer stepping by 1, a counter starting at 1, a missing exit, and a branch comparing the wrong registers.' },
      { say: 'Debug a small case. Set the count to 2, single-step, and watch the registers after each instruction. It is the same trace table you wrote in lesson 5.' },
      {
        say: 'The cache study uses a second program. Read 64 words, once at a step of 1 word and once at a step of 4 words, and compare the cache’s hits and misses.',
        board: {
          title: 'The cache experiment',
          lines: [
            'Same 64 reads, no word read twice',
            'Cache: direct-mapped, small, 4 words (16 bytes) a block',
            'Stride 1: 64 ÷ 4 = 16 misses, 48 hits (75%)',
            'Stride 4: every read a new block: 64 misses, 0 hits',
            'Stride 4 reads 64 words spread over a 256-word array',
          ],
        },
      },
      { say: 'A bigger array needs room: reserve it with a directive your simulator accepts, such as .space, or list the words. Check its manual.' },
      {
        lab: {
          title: 'Debugging a loop by stepping',
          at: 2,
          intro: 'Come to the glass processor. This loop has a bug. It should add 5, 6 and 7, but the sum is wrong. Step through it with the register lamps.',
          steps: [
            {
              do: 'Run the loop to the end with a = [5, 6, 7] and n = 3',
              ask: 'The t0 lamp says 11. Which number was left out?',
              replies: ['The last, 7', 'The first, 5', 'The middle, 6'],
              right: 0,
              why: '5 + 6 = 11, so the 7 was never added: the loop ran two passes, not three.',
            },
            {
              do: 'Single-step the set-up and watch the counter t1',
              ask: 'What is wrong with the counter?',
              replies: ['It starts at 1, so it reaches n a pass early', 'It counts by 2', 'It is never reset'],
              right: 0,
              why: 'The set-up says addi t1, x0, 1 and not 0. The counter equals n after two passes, so the loop stops one too early.',
            },
            {
              do: 'Fix the set-up to start at 0 and run again',
              see: 'The t0 lamp reads 18, which is 5 + 6 + 7. The loop ran three passes.',
            },
          ],
          record: 'In your own words: how does single-stepping a tiny case find a bug that staring at the code did not?',
          after: 'You will do the same thing with Ripes’s own step button. The method does not change.',
        },
      },
      {
        code: {
          title: 'Your results helpers',
          kind: 'js',
          prompt: 'Write three small helpers for your results table. `cpi(cycles, instructions)` and `ipc(cycles, instructions)` are rounded to 2 decimals. `percentLess(before, after)` is the percent by which the cycles fell, rounded to 1 decimal. Round with `Math.round(x * 100) / 100` (and `* 10) / 10` for the percent).',
          starter: `function cpi(cycles, instructions) {
  return 0;
}

function ipc(cycles, instructions) {
  return 0;
}

function percentLess(before, after) {
  return 0;
}

console.log(cpi(521, 327), ipc(521, 327), percentLess(521, 457));`,
          tests: [
            { name: 'cpi(521, 327) = 1.59', run: 'cpi(521, 327)', expect: 1.59 },
            { name: 'ipc(521, 327) = 0.63', run: 'ipc(521, 327)', expect: 0.63 },
            { name: 'percentLess(521, 457) = 12.3', run: 'percentLess(521, 457)', expect: 12.3 },
            { name: 'a single-cycle run has CPI 1', run: 'cpi(327, 327)', expect: 1 },
          ],
          hints: [
            'CPI is cycles divided by instructions; IPC is the other way round.',
            'Round like this: `return Math.round((cycles / instructions) * 100) / 100;`',
            'percentLess is `(before - after) / before * 100`, rounded to one decimal with 10 in place of 100.',
          ],
          solution: `function cpi(cycles, instructions) {
  return Math.round((cycles / instructions) * 100) / 100;
}

function ipc(cycles, instructions) {
  return Math.round((instructions / cycles) * 100) / 100;
}

function percentLess(before, after) {
  return Math.round(((before - after) / before) * 1000) / 10;
}`,
          after: 'Little scripts like this keep a results table honest: the arithmetic is done the same way every time.',
        },
      },
      {
        solve: {
          title: 'Pipeline against single-cycle',
          prompt: 'Single-cycle: 327 cycles at an 800 ps clock. Pipelined: 521 cycles at a 200 ps clock. By what factor is the pipelined run faster? Give it to two decimal places.',
          answer: 2.51,
          tolerance: 0.02,
          unit: '×',
          hints: [
            'Time = cycles × period. Work out each time in ps.',
            '327 × 800 = 261,600 and 521 × 200 = 104,200. Divide the first by the second.',
          ],
          solution: 'Single-cycle: 327 × 800 = 261,600 ps. Pipelined: 521 × 200 = 104,200 ps. 261,600 ÷ 104,200 = 2.51. More cycles, yet much less time.',
          after: 'This is the result the whole field is built on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you check that the program gives the right sum before reading any cycle count?',
          look: ['correct', 'wrong', 'answer', 'fast'],
          model: 'A fast program that computes the wrong thing is useless, and its numbers measure nothing worth knowing. Check the answer first, then the speed.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the experiment itself. Next lesson, you compare it to your predictions and try to make it better.' },
    ],
    recap: [
      'Make it work, make it right, then measure. Check the sum before any speed number.',
      'Record every run in a table and a log: the setting, the version of the program, instructions, cycles, CPI.',
      'Cycles are not time: multiply by the clock period to compare designs.',
      'Debug by single-stepping the smallest case and watching the registers.',
    ],
    words: [
      { term: 'log', means: 'a dated record of each step and result in an experiment' },
      { term: 'single-step', means: 'running one instruction at a time to watch what changes' },
      { term: 'IPC', means: 'instructions per cycle, the opposite of CPI' },
      { term: 'stride', means: 'the distance, in memory, between one read and the next' },
      { term: 'system call', means: 'a request a program makes to the system, such as exiting' },
    ],
    homework: {
      deed: 'Run your three settings and fill in the results table',
      how: '1. Type your program into Ripes, assemble and run it; check that t0 holds the correct sum. 2. Run it on the single-cycle model and on a five-stage model with forwarding, and if you can, one without it. Write instructions, cycles and CPI for each into a table. 3. Take a screenshot of each run. 4. Do the cache run too if you can: stride 1 and stride 4 (a 256-word array), with hits and misses. Note: a simulator model with no forwarding and no stalling gives wrong sums, so check t0 on every model. Keep the table and the screenshots.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cpe301-15',
    title: 'Your Project: Check, Explain and Improve',
    minutes: 14,
    goals: [
      'Compare measured results with predictions and explain every gap',
      'Make one change at a time and measure its effect',
      'Say what a simulator study can and cannot show',
    ],
    steps: [
      {
        say: 'You have measurements. Today is where a study becomes engineering: compare them with what you predicted, explain the gaps, then try to improve.',
        board: {
          title: 'CPE 301 · Lesson 15: Check and improve',
          lines: [
            'Predicted against measured',
            'Explaining a gap',
            'Two improvements: reorder, then unroll',
            'What a simulator cannot tell you',
          ],
        },
      },
      {
        say: 'Put the two side by side. A gap is not a failure. It is the part of the study where you learn something, so look at its size.',
        board: {
          title: 'Reading the gap',
          lines: [
            'A few cycles: set-up, exit or pipeline fill',
            'Near 64: one stall a pass missed or invented',
            'Near 63 or 126: the branch penalty is not 2 cycles',
            'Large and odd: a bug, or a different model selected',
          ],
        },
      },
      { say: 'Explain each gap in a sentence. “The simulator counted the ecall differently” is an explanation. “The simulator is weird” is not.' },
      {
        check: {
          ask: 'Your measured cycles are 64 higher than predicted. What is the likeliest cause?',
          replies: ['A stall of one cycle on every pass that you did not count', 'The array is too short', 'The clock was too slow', 'Rounding'],
          right: 0,
          why: 'There are 64 passes, so a gap of 64 is one cycle a pass: a hazard you missed. Look for a dependency between neighboring instructions in the loop.',
        },
      },
      {
        say: 'Improvement one: reorder. Move addi s0 into the gap behind the lw. The add now sits two instructions after the load, so there is no stall.',
        board: {
          title: 'Scheduling the load’s shadow',
          code: `# before             # after
lw  t2, 0(s0)        lw   t2, 0(s0)
add t0, t0, t2       addi s0, s0, 4
addi s0, s0, 4       add  t0, t0, t2
addi t1, t1, 1       addi t1, t1, 1
bne t1, a1, Loop     bne  t1, a1, Loop`,
        },
      },
      { say: 'Predict, then measure. All 64 stalls should vanish: 521 becomes 457. Run it, and check that t0 still holds the same sum.' },
      {
        say: 'Improvement two: unroll. Do four elements a pass. The pointer step, the counter and the branch run 16 times instead of 64.',
        board: {
          title: 'Unrolled by four',
          code: `Loop:
    lw   t2, 0(s0)
    lw   t3, 4(s0)
    lw   t4, 8(s0)
    lw   t5, 12(s0)
    add  t0, t0, t2
    add  t0, t0, t3
    add  t0, t0, t4
    add  t0, t0, t5
    addi s0, s0, 16
    addi t1, t1, 4
    bne  t1, a1, Loop`,
        },
      },
      { say: 'The body is 11 instructions for four elements. Count: 5 set-up, 16 passes of 11, 2 exit. No load is followed by its use, so no stalls.' },
      {
        check: {
          ask: 'Why does unrolling by four reduce the cycles?',
          replies: ['Loads become faster', 'Loop bookkeeping runs a quarter as often, and fewer branches flush', 'The cache grows', 'The ALU does four adds at once'],
          right: 1,
          why: 'The pointer step, counter and branch are overhead. Per element, unrolling pays for them a quarter as often, and has fewer taken branches to flush.',
        },
      },
      { say: 'Whatever you try, recheck the sum after every change. A change that speeds the loop and breaks the answer is not an improvement.' },
      { say: 'A warning. Unrolling by four is right only when n is a multiple of four. Real code adds a cleanup loop for the leftovers.' },
      {
        check: {
          ask: 'The unrolled loop handles 4 elements a pass. What goes wrong if n is 6?',
          replies: ['Nothing', 'The counter jumps past 6, so the loop runs on beyond the array', 'It handles 4 and skips 2', 'It cannot be assembled'],
          right: 1,
          why: 'Counting by 4 from 0, the counter goes 4, 8, and never equals 6, so the loop does not stop and reads memory beyond the array. Always test a count that is not a multiple.',
        },
      },
      { say: 'Limits belong in the study. A simulator is exact and repeatable, with no noise. But it is not a real chip, with its branch predictor and memory.' },
      { say: 'Say so in your report. A claim about the simulator is true. A claim that real laptops would show 58 percent would be an overreach nobody has checked.' },
      {
        lab: {
          title: 'The three versions on the glass processor',
          at: 2,
          intro: 'Come to the glass processor. Henryk has your three versions loaded with n = 8, forwarding on. Predict each before you run it.',
          steps: [
            {
              do: 'Run the original loop with n = 8',
              ask: 'Instructions 2 + 40 = 42. Add 8 stalls, 7 flushes of 2, and 4 fill. What does the counter show?',
              replies: ['68', '54', '42'],
              right: 0,
              why: '42 + 8 + 14 + 4 = 68. The same method as on four passes, and it still holds. Prediction and lamps agree.',
            },
            {
              do: 'Run the reordered loop',
              ask: 'The 8 stalls go. What is the count?',
              replies: ['60', '68', '52'],
              right: 0,
              why: '68 − 8 = 60. One cycle saved on every pass, as the plan predicted for the real run.',
            },
            {
              do: 'Run the loop unrolled by four',
              ask: 'Instructions 2 + 2 × 11 = 24. There is one taken branch, costing 2, plus 4 for the fill. What count?',
              replies: ['30', '60', '24'],
              right: 0,
              why: '24 + 0 stalls + 2 + 4 = 30. Fewer passes mean fewer flushes, and no load stalls. The same sum, in under half the cycles.',
            },
          ],
          record: 'In your own words: for each version, say which instructions are overhead and which do the real work.',
          after: 'Same answer, three costs. That is what architecture is about.',
        },
      },
      {
        solve: {
          title: 'Predict the unrolled run',
          prompt: 'Unrolled by four on the full 64 elements: 5 set-up instructions, 16 passes of 11 instructions, 2 to exit, no stalls, 15 taken branches at 2 cycles each, 4 fill. How many cycles?',
          answer: 217,
          unit: 'cycles',
          hints: [
            'Instructions: 5 + 16 × 11 + 2 = 183.',
            'Flushes: 15 × 2 = 30. Add 183 + 30 + 4.',
          ],
          solution: 'Instructions: 5 + 176 + 2 = 183. Flushes: 15 × 2 = 30. Fill: 4. Total 183 + 30 + 4 = 217 cycles, against 521 for the original: 58% fewer.',
          after: 'Now compare with what the simulator reports, and explain whatever difference you find.',
        },
      },
      {
        note: {
          prompt: 'Pick one gap between your prediction and your measurement and write its most likely cause. Say how you would test that cause.',
          example: 'My measured count was 3 cycles above predicted. I think the ecall takes extra cycles. I could test it by running the program with and without the exit and comparing the counts.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a measured result you can defend. Next lesson, you write it up and learn to say what you did, in a résumé line and in an interview.' },
    ],
    recap: [
      'A gap is where you learn: a few cycles is set-up, near 64 a stall a pass, near 63 or 126 a different branch penalty.',
      'Reordering hid the load stall; unrolling cut the loop overhead. Change one thing at a time and recheck the sum.',
      'Unrolling by four needs a count that is a multiple of four, or a cleanup loop.',
      'A simulator is exact but is not real hardware. Say what it cannot show.',
    ],
    words: [
      { term: 'unrolling', means: 'doing several elements per loop pass so the loop overhead runs less often' },
      { term: 'overhead', means: 'instructions that keep the loop going but do none of the real work' },
      { term: 'cleanup loop', means: 'a short loop that handles the leftover elements after an unrolled loop' },
      { term: 'validity', means: 'whether a result really shows what you claim it shows' },
      { term: 'overreach', means: 'claiming more than your evidence supports' },
    ],
    homework: {
      deed: 'Compare to your predictions, then run the reorder and the unroll',
      how: '1. Put your measured numbers beside your predicted ones and write one sentence for each gap. 2. Reorder the loop as shown, run it, check the sum, and record the cycles. 3. Unroll by four (with n = 64), run it, check the sum, and record the cycles. 4. Add both to your results table with the percent change from the baseline. Keep the table and a short note of each result.',
      link: 'https://github.com/mortbopet/Ripes',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cpe301-16',
    title: 'Your Project: Finish, Show and Use It',
    minutes: 14,
    goals: [
      'Write a one-page report that leads with its findings and states its limits',
      'Name the project honestly on a résumé and in a portfolio',
      'Tell the project in a 60-second interview story, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. A result that stays in your head is worth nothing at a job. Today you turn it into one page someone else can read in three minutes.',
        board: {
          title: 'CPE 301 · Lesson 16: Show it',
          lines: [
            'The one-page report',
            'Putting it where people can find it',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Lead with the answer. A busy reader may stop after the first paragraph, so the finding goes first and the working after it.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and the question, in one sentence',
            'Method: program, simulator, settings',
            'Results: a table with the numbers',
            'Findings: two or three, each with a number and a reason',
            'Limits and what you would do next',
          ],
        },
      },
      {
        say: 'A good finding is a claim, a number and a reason. Here is one. Notice it says what changed, by how much and why. Yours will use your own numbers.',
        board: {
          title: 'A finding, written well',
          lines: [
            'Weak: “Reordering made the program faster.”',
            'Strong: “Moving one addi behind each lw cut the loop from',
            '521 to 457 simulated cycles (12.3%), because it removed',
            'the load-use stall on every one of the 64 passes.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the best finding?',
          replies: ['Unrolling is a great optimization.', 'Unrolling cut the cycles from 521 to 217 because loop overhead ran 16 times, not 64.', 'The results were interesting.', 'Unrolling is faster in all programs.'],
          right: 1,
          why: 'It states what changed, the numbers before and after, and the reason. The others are opinion, vague or claim far more than one loop can show.',
        },
      },
      { say: 'The limits section makes you more credible, not less. Say what the simulator cannot show, and what you did not test. Experts look for that first.' },
      {
        check: {
          ask: 'Which limit is honest and worth including?',
          replies: ['None; limits make a report look weak', 'These are simulator results; real chips have branch predictors and bigger caches', 'The simulator is perfect', 'My results apply to every computer'],
          right: 1,
          why: 'It tells the reader what the numbers mean and where they stop. Claiming a simulator is perfect or the result is universal is the overreach a reviewer will catch.',
        },
      },
      { say: 'Put it where it can be found. A folder or a free GitHub repository with the report as the README, your assembly files, your table and the screenshots.' },
      { say: 'Name files plainly, and keep private things out: no passwords, no home address, no photos of your screen with other windows open. A repo is public.' },
      {
        say: 'A résumé line has a verb, what you did, how you measured and the result. It must be true, and it must say simulator. Your numbers are your own.',
        board: {
          title: 'A résumé line',
          lines: [
            'Pattern: verb + what + how measured + result',
            '“Measured how instruction scheduling and loop unrolling',
            'change the cycle count of a RISC-V loop in the Ripes',
            'simulator; unrolling cut simulated cycles by 58%.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is honest?',
          replies: ['Designed a faster processor', 'Studied pipelines', 'Measured a RISC-V loop in a simulator and cut its cycles 58% by unrolling', 'Expert in computer architecture'],
          right: 2,
          why: 'It says what you did, with what and the true result. “Designed a processor” and “expert” claim more than a simulator study shows, and “studied” says nothing.',
        },
      },
      { say: 'For an interview, tell it in about sixty seconds: the question, what you did, one thing that surprised you, and what you would do next.' },
      { say: 'Claim only what you did. “I ran a simulator study and explained every gap between prediction and result” beats any exaggeration.' },
      {
        say: 'What next? CPE 302 puts this on a real microcontroller. CPE 303 shows how an operating system uses it. CPE 202 builds a processor on an FPGA.',
      },
      { say: 'To read: Computer Organization and Design, RISC-V Edition, by Patterson and Hennessy, is the standard text. Nand2tetris builds a computer from gates.' },
      {
        code: {
          title: 'Write your findings paragraph',
          kind: 'write',
          prompt: 'Write the findings paragraph of your report: two or three sentences. Each says what changed, the numbers before and after, and why. Use your own numbers, or the example ones.',
          starter: 'Reordering made the program faster.',
          tests: [
            { name: 'between 35 and 110 words', words: [35, 110] },
            { name: 'two to five sentences', sentences: [2, 5] },
            { name: 'uses at least four numbers', count: '\\d+', min: 4 },
            { name: 'gives a reason (because, since or so)', uses: '\\b(because|since|so that)\\b', flags: 'i' },
            { name: 'avoids vague words like very, really, great', lacks: '\\b(very|really|great|obviously)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you changed, then the before and after numbers.',
            'Add “because” and the mechanism: which stall or overhead went away.',
            'Mention that the sum stayed the same, and that these are simulator numbers.',
          ],
          solution: 'Moving one addi behind each lw cut the loop from 521 to 457 simulated cycles, 12.3% fewer, because it removed the load-use stall on all 64 passes. Unrolling by four then brought it to 217 cycles, since the pointer step, counter and branch now run 16 times instead of 64. All three versions printed the same sum, and these are simulator numbers, not measurements of real hardware.',
          review: 'Look for a claim in each sentence with a number before and after, a mechanism for why, honesty that it is a simulator, and no vague adjectives.',
          after: 'That paragraph could go into a real report as it stands. Put your own numbers in.',
        },
      },
      {
        explain: {
          ask: 'Tell your project as if to an interviewer, in your own words: the question, what you did, one surprise and what you would do next.',
          look: ['question', 'measured', 'surprise', 'next'],
          model: 'I wanted to know how much a pipeline loses to stalls, so I predicted and then measured an array sum in a simulator. Moving one instruction removed the load stall, and unrolling cut the overhead. The gap between my prediction and the count surprised me, and next I would try it on real hardware.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class not knowing what a program becomes. You finish having measured it yourself. Show the report to someone, and keep going.' },
    ],
    recap: [
      'A report leads with its findings; each finding has a claim, a number and a reason. State the limits plainly.',
      'Put the report, code, table and screenshots in a folder or a public repository, with no private information.',
      'A résumé line is verb + what + how measured + a true result, and it says simulator when it was one.',
      'Tell the project in sixty seconds, claim only what you did, and pick your next step: CPE 302, 303 or 202.',
    ],
    words: [
      { term: 'finding', means: 'a result stated with its number and its reason' },
      { term: 'README', means: 'the first file a visitor reads in a project; it explains what the project is' },
      { term: 'portfolio', means: 'a collection of your work that you can show to employers' },
      { term: 'limitation', means: 'something your study cannot show, stated so that readers do not overreach' },
      { term: 'repository', means: 'a folder of project files kept under version control, such as on GitHub' },
    ],
    homework: {
      deed: 'Finish the report, publish it and write a résumé line',
      how: '1. Write the one-page report: question, method, results table, two or three findings with numbers and reasons, limits and next step. 2. Put it, your assembly files and screenshots in a folder or a free GitHub repository (nothing private in it). 3. Write one honest résumé bullet that says simulator. 4. Say your 60-second story aloud once to a friend or record it on your phone. Keep the report.',
      link: 'https://nand2tetris.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which RISC-V instruction puts x6 + 12 into x5?',
    replies: ['add x6, x5, 12', 'addi x5, x6, 12', 'lw x5, 12(x6)', 'addi x6, x5, 12'],
    right: 1,
    why: 'addi rd, rs1, constant: the destination comes first. add takes registers only, lw reads memory at x6 + 12, and the last choice has the registers swapped.',
  },
  {
    ask: 'The array int b[] starts at address 5000, with 4-byte ints. Which instruction loads b[3] if s0 holds 5000?',
    replies: ['lw t0, 12(s0)', 'lw t0, 3(s0)', 'lw t0, 15(s0)', 'lw t0, 5003(s0)'],
    right: 0,
    why: 'b[3] is 3 × 4 = 12 bytes past the start, so the offset is 12 and the register supplies the base. An offset of 3 would land in the middle of b[0].',
  },
  {
    ask: 'In RISC-V, what does the instruction bne x5, x6, Loop do?',
    replies: ['Jumps to Loop if x5 and x6 are equal', 'Stores x5 into memory at x6', 'Subtracts x6 from x5 and loops', 'Jumps to Loop if x5 and x6 differ'],
    right: 3,
    why: 'bne means branch if not equal. It jumps to the label when the two registers hold different values, and otherwise goes on to the next instruction.',
  },
  {
    ask: 'Each RISC-V instruction is 32 bits. In add x5, x6, x7, how many bits of it name registers?',
    replies: ['5', '10', '15', '32'],
    right: 2,
    why: 'There are three register fields, rd, rs1 and rs2, and each is 5 bits because 2⁵ = 32 registers. Three fields of 5 bits is 15 bits.',
  },
  {
    ask: 'During sw x5, 8(x6) in a simple datapath, which control signals are set?',
    replies: ['MemWrite 1 and RegWrite 0', 'MemRead 1 and RegWrite 1', 'Branch 1 and MemWrite 1', 'MemToReg 1 and RegWrite 1'],
    right: 0,
    why: 'A store writes data memory, so MemWrite is 1. It does not write a register, so RegWrite is 0. The ALU only computes the address x6 + 8.',
  },
  {
    ask: 'A single-cycle processor has stage delays of 250, 100, 250, 250 and 100 ps. What is its shortest clock period?',
    replies: ['250 ps', '350 ps', '700 ps', '950 ps'],
    right: 3,
    why: 'The slowest instruction, a load, uses all five stages in order: 250 + 100 + 250 + 250 + 100 = 950 ps. One clock must fit it, and every instruction takes that long.',
  },
  {
    ask: 'A five-stage pipeline with no hazards runs 20 instructions. How many cycles does it take?',
    replies: ['20', '25', '24', '100'],
    right: 2,
    why: 'The first instruction finishes after 5 cycles, and then one finishes every cycle: 5 + 19 = 24, which is n + 4. The pipeline needs four cycles to fill.',
  },
  {
    ask: 'In a pipeline with forwarding, lw x1, 0(x2) is followed directly by add x3, x1, x4. What happens?',
    replies: ['No delay at all', 'One stall cycle', 'Three stall cycles', 'The pipeline flushes'],
    right: 1,
    why: 'The load’s data is not ready until the end of MEM, one cycle too late for the add’s EX. One bubble lets it arrive, and forwarding does the rest.',
  },
  {
    ask: 'A cache has 256 slots of 64-byte blocks, direct-mapped, with 32-bit addresses. How many tag bits are there?',
    replies: ['8', '6', '14', '18'],
    right: 3,
    why: 'The offset takes 6 bits (64 bytes) and the index takes 8 bits (256 slots). The tag is what is left: 32 − 8 − 6 = 18 bits.',
  },
  {
    ask: 'A cache has a 2 ns hit time, a 10% miss rate and a 50 ns miss penalty. What is the AMAT?',
    replies: ['7 ns', '5 ns', '12 ns', '52 ns'],
    right: 0,
    why: 'AMAT = 2 + 0.10 × 50 = 2 + 5 = 7 ns. Adding the whole penalty, 2 + 50, forgets that only 10% of accesses pay it.',
  },
  {
    ask: 'A program runs lui x5, 0x12345 and then addi x5, x5, -1. What does x5 hold?',
    replies: ['0x12344FFF', '0x12345FFF', '0x12345001', '0x1234FFFF'],
    right: 0,
    why: 'lui loads 0x12345000. Adding −1 takes one off that: 0x12344FFF. The constant in addi is signed, so −1 subtracts.',
  },
  {
    ask: 'The word 0x40B50533 has the add opcode, 0110011, and bit 30 set. What instruction is it?',
    replies: ['add x10, x10, x11', 'sub x10, x10, x11', 'sub x11, x10, x10', 'addi x10, x10, 11'],
    right: 1,
    why: 'Bit 30 of funct7 turns add into sub. The fields give rd = 10, rs1 = 10 and rs2 = 11, in that order. The word has the same fields as add x10, x10, x11.',
  },
  {
    ask: 'A loop has 3 set-up instructions and 4 instructions a pass, and runs 50 passes. How many instructions run?',
    replies: ['200', '207', '203', '53'],
    right: 2,
    why: 'The set-up runs once: 3. The body runs 50 times: 4 × 50 = 200. Together 203. Forgetting the set-up gives 200.',
  },
  {
    ask: 'A program has 400 instructions, 40 load-use stalls of 1 cycle, and 20 taken branches that each flush 2 cycles. What is its CPI, ignoring fill?',
    replies: ['1.0', '1.1', '1.5', '1.2'],
    right: 3,
    why: 'Cycles = 400 + 40 + 20 × 2 = 480. CPI = 480 ÷ 400 = 1.2. Leaving out the flushes gives 1.1.',
  },
  {
    ask: 'With no forwarding, sub x4, x1, x5 comes straight after add x1, x2, x3. How many stall cycles?',
    replies: ['0', '2', '3', '1'],
    right: 1,
    why: 'The sub must wait until the add has written x1 back, which is two cycles later. With forwarding it would be zero.',
  },
  {
    ask: 'A direct-mapped cache of 8 KB has 32-byte blocks, with 32-bit addresses. How many tag bits?',
    replies: ['8', '5', '13', '19'],
    right: 3,
    why: 'The offset is 5 bits (32 bytes) and 8192 ÷ 32 = 256 blocks needs 8 index bits. The tag is 32 − 8 − 5 = 19 bits.',
  },
  {
    ask: 'L1 hit time 1 ns with a 5% miss rate. L2 hit time 4 ns, and half of the accesses reaching L2 miss. Memory takes 80 ns. What is the AMAT?',
    replies: ['3.2 ns', '4.0 ns', '5.2 ns', '44 ns'],
    right: 0,
    why: 'A miss costs 4 + 0.5 × 80 = 44 ns. Only 5% pay it: 0.05 × 44 = 2.2. AMAT = 1 + 2.2 = 3.2 ns.',
  },
  {
    ask: 'A speed test of a function reports 0.0 ns per call at -O2. What is the most likely explanation?',
    replies: ['The chip is faster than its spec', 'The timer is broken', 'The compiler removed work whose result was never used', 'The cache hit rate is 100 percent'],
    right: 2,
    why: 'If the result is never used the compiler may delete the work, which is legal. Check the assembly for a missing loop and load, and then use the result.',
  },
  {
    ask: 'A function is 20% of a program’s run time. Even if it became infinitely fast, what is the largest overall speedup?',
    replies: ['5 times', '1.25 times', '1.2 times', 'Unlimited'],
    right: 1,
    why: 'The other 80% stays, so the limit is 1 ÷ 0.8 = 1.25. A small share cannot give a big overall gain, however fast it gets.',
  },
  {
    ask: 'Why write down a prediction before running an experiment?',
    replies: ['To make the result come out right', 'To save time on the run', 'So the report is longer', 'So a surprise shows you something you had misunderstood'],
    right: 3,
    why: 'After the fact, you can explain any number. A written prediction makes a gap visible, and the gap is where you learn.',
  },
];
