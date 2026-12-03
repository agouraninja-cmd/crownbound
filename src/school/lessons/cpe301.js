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
];
