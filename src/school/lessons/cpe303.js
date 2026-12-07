// CPE 303 — Operating Systems. Professor Tomasz Wieczorek, the Logic Loft (the
// Coilworks, Coppercrown). Processes and scheduling, threads and locks, virtual
// memory and paging, and file systems, as taught today (Unix-style names:
// inodes, the 4 KB page, rwx). Stations: 0 the demonstration table (the two
// clerks and the shared balance, lesson 2), 1 the logic bench (Dalia’s tiny
// sixteen-block disk, lesson 4), 2 the glass processor (Henryk’s lever: a
// context switch, lesson 1; an address translated, lesson 3). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cpe303-1',
    title: 'Processes and Scheduling: Sharing One Processor',
    minutes: 14,
    goals: [
      'Say what a process is and the states it moves between',
      'Explain a context switch and why a timer interrupt starts one',
      'Work out waiting times under FCFS, shortest-job-first and round robin',
    ],
    steps: [
      {
        say: 'Welcome to Operating Systems. You write programs. Today we meet the program that runs them all, and its first problem: one processor, many jobs.',
        board: {
          title: 'CPE 303 · Lesson 1: Processes and scheduling',
          lines: [
            'The OS shares what is scarce: CPU, memory, storage',
            'A process is a program being run',
            'The scheduler picks who runs next',
            'Today: the processor',
          ],
        },
      },
      { say: 'Your laptop runs a browser, music, chat and dozens of background tasks on a few cores. The OS switches among them faster than you notice.' },
      {
        say: 'A program is a file on disk. A process is that program running, with all it needs. Run one program in two terminal windows: two processes.',
        board: {
          title: 'What a process holds',
          lines: [
            'its own address space: code, data, heap, stack',
            'the registers and the program counter',
            'open files and other resources',
            'a process ID, the PID',
            'The OS keeps these in a process control block (PCB)',
          ],
        },
      },
      {
        say: 'A process does not run all the time. It is in one of a few states, and the OS moves it between them.',
        board: {
          title: 'Process states',
          lines: [
            'ready: could run, waiting for a core',
            'running: on a core right now',
            'waiting: needs something, like a disk read or a key',
            'ready → running: the scheduler picks it',
            'running → ready: its time is up · → waiting: it asked for I/O',
          ],
        },
      },
      { say: 'Waiting matters most. A disk read costs hundreds of thousands of cycles or more. While one process waits, the OS runs another.' },
      { say: 'To switch, the OS saves the leaving process’s registers and program counter into its PCB, and loads the next one’s. That is a context switch.' },
      { say: 'A context switch is pure overhead. While the OS swaps, no one’s code runs. It takes microseconds, so doing it a thousand times a second is fine.' },
      { say: 'How does the OS get control from a process that never gives it up? A timer, like the ones from Embedded Systems. It interrupts every few milliseconds.' },
      {
        check: {
          ask: 'A running process asks to read a big file from disk. Which state does the OS put it in?',
          replies: ['Ready', 'Waiting', 'Running', 'Terminated'],
          right: 1,
          why: 'It cannot go on until the data arrives, so it waits. Another process runs. When the disk finishes, an interrupt moves it back to ready, not straight to running.',
        },
      },
      {
        lab: {
          title: 'A context switch, lamp by lamp',
          at: 2,
          intro: 'Come over to the glass processor. Henryk’s lever steps the clock. Today the lamps show two processes, A and B, taking turns.',
          steps: [
            {
              do: 'Pull until the timer lamp lights',
              see: 'A’s instructions step by one for each pull, and the program counter lamps show A’s addresses. Then the timer lamp lights: A’s time slice is used up.',
            },
            {
              do: 'Pull once more',
              see: 'Control jumps into the operating system. A’s register lamps are copied into a row of the process table, A’s PCB. A moves from running to ready.',
            },
            {
              do: 'Pull to load B',
              see: 'The OS picks B. B’s saved registers and program counter are copied into the processor, and every lamp changes to B’s numbers. B is now running.',
            },
            {
              do: 'Let B run, then switch back to A',
              ask: 'The OS switches back to A. What does A’s program counter hold?',
              replies: ['Zero: A starts again from the top', 'Where A stopped, restored from its PCB', 'The same value B had'],
              right: 1,
              why: 'The PCB held A’s program counter and registers exactly as they were. A picks up as if nothing happened.',
            },
          ],
          record: 'In your own words: what does the OS save so a process can pause and later continue seamlessly?',
          after: 'Notice that during the swap neither process did any work. That cost is why a scheduler should not switch too often.',
        },
      },
      {
        say: 'Now the scheduler: who runs next? Two measures. Turnaround is finish time minus arrival. Waiting time is the time spent ready but not running.',
        board: {
          title: 'FCFS: first come, first served',
          lines: [
            'A needs 6, B needs 3, C needs 1. All arrive at time 0.',
            'Run order A, B, C. A: 0–6, B: 6–9, C: 9–10',
            'Waiting: A 0 · B 6 · C 9. Average = 15 ÷ 3 = 5',
            'Short C waits behind long A: the convoy effect',
          ],
        },
      },
      {
        say: 'Shortest job first runs the quickest job next. Here: C, B, A. Waiting 0, 1 and 4: average about 1.67. No order does better on average.',
      },
      { say: 'The catch: the OS cannot know how long a job will run, only guess. And a long job may wait forever behind a stream of short ones: starvation.' },
      {
        say: 'Round robin gives everyone a short turn, a quantum, then sends them to the back of the line. It is fair and keeps response quick.',
        board: {
          title: 'Round robin, quantum 2',
          lines: [
            'A 6, B 3, C 1. Queue A, B, C.',
            'A 0–2 · B 2–4 · C 4–5 (done) · A 5–7 · B 7–8 (done) · A 8–10',
            'Finish: C 5, B 8, A 10. Waiting = finish − burst',
            'A 4 · B 5 · C 4. Average = 13 ÷ 3 ≈ 4.33',
            'Quantum too small: switching eats the time',
          ],
        },
      },
      {
        check: {
          ask: 'Two jobs arrive together, 10 and 2 units long, in that order. What is the average waiting time under FCFS?',
          replies: ['1', '5', '6', '12'],
          right: 1,
          why: 'The long job waits 0 and the short job waits 10 for it. Average = (0 + 10) ÷ 2 = 5. Shortest first would give (0 + 2) ÷ 2 = 1.',
        },
      },
      {
        check: {
          ask: 'You make the round robin quantum enormous, longer than any job. What does the scheduler turn into?',
          replies: ['Shortest job first', 'FCFS', 'It crashes', 'A faster round robin'],
          right: 1,
          why: 'No job ever uses up its quantum, so each runs to the end in arrival order. That is FCFS. The opposite extreme, a tiny quantum, is mostly context switches.',
        },
      },
      {
        code: {
          title: 'Average waiting time',
          kind: 'js',
          prompt: 'All jobs arrive at time 0. `bursts` lists how long each needs, in order. Write `avgWaitFCFS(bursts)`, the average waiting time when they run in that order, and `avgWaitSJF(bursts)`, when the shortest runs first.',
          starter: `function avgWaitFCFS(bursts) {
  return 0;
}
function avgWaitSJF(bursts) {
  return 0;
}

console.log(avgWaitFCFS([6, 3, 1]));`,
          tests: [
            { name: 'FCFS of 6, 3, 1 logs 5', logs: ['5'] },
            { name: 'FCFS of 24, 3, 3 is 17', run: 'avgWaitFCFS([24, 3, 3])', expect: 17 },
            { name: 'FCFS of one job is 0', run: 'avgWaitFCFS([7])', expect: 0 },
            { name: 'SJF of 6, 3, 1 is about 1.67', run: 'Math.round(avgWaitSJF([6, 3, 1]) * 100) / 100', expect: 1.67 },
            { name: 'SJF of 24, 3, 3 is 3', run: 'avgWaitSJF([24, 3, 3])', expect: 3 },
            { name: 'SJF does not change your array', run: '(() => { const b = [5, 1, 3]; avgWaitSJF(b); return b; })()', expect: [5, 1, 3] },
          ],
          hints: [
            'A job waits for the sum of every job that ran before it. Keep a running total as you go.',
            'Add the total so far to a sum of waits, then add this burst to the total. Divide by how many jobs there are.',
            'For SJF, sort a copy first: [...bursts].sort((a, b) => a - b), then do the same thing.',
          ],
          solution: `function avgWaitFCFS(bursts) {
  let clock = 0;
  let waits = 0;
  for (const b of bursts) {
    waits += clock;
    clock += b;
  }
  return waits / bursts.length;
}
function avgWaitSJF(bursts) {
  return avgWaitFCFS([...bursts].sort((a, b) => a - b));
}

console.log(avgWaitFCFS([6, 3, 1]));`,
          after: 'Sorting the same jobs took the average wait from 17 to 3. Order alone made that difference.',
        },
      },
      {
        solve: {
          title: 'Waiting behind a long job',
          prompt: 'Three jobs arrive together needing 8, 4 and 2 time units, in that order. Run first come, first served. What is the average waiting time?',
          answer: 6.67,
          tolerance: 0.02,
          unit: 'time units',
          hints: [
            'Job 1 waits 0. Job 2 waits for job 1 to finish. Job 3 waits for jobs 1 and 2.',
            'Waits are 0, 8 and 12. Add them and divide by 3.',
          ],
          solution: 'Job 1 waits 0. Job 2 waits 8. Job 3 waits 8 + 4 = 12. The total is 20, and 20 ÷ 3 = 6.67. Run shortest first (2, 4, 8) and the waits are 0, 2, 6: an average of 2.67.',
          after: 'Same three jobs, less than half the waiting, just by putting the short ones first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a computer with one core seem to run many programs at once?',
          look: ['switch', 'timer', 'fast', 'time slice'],
          model: 'A timer interrupts the running process every few milliseconds, the OS saves its state and loads another’s, and it keeps doing that. The switching is so fast the programs all seem to run together.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: the OS gives each process a turn, saves its state, and picks who is next, trading fairness against speed.' },
    ],
    recap: [
      'A process is a running program: its own memory, registers and open files, kept in a PCB.',
      'A process is ready, running or waiting. Waiting for I/O lets another process use the core.',
      'A timer interrupt lets the OS take back control and context-switch, which costs microseconds.',
      'FCFS is simple but suffers the convoy effect; shortest-first is best on average but needs guesses; round robin is fair.',
    ],
    words: [
      { term: 'process', means: 'a program that is running, with its own memory, registers and resources' },
      { term: 'PCB', means: 'process control block: the OS’s record of one process’s state' },
      { term: 'context switch', means: 'saving one process’s state and loading another’s' },
      { term: 'scheduler', means: 'the part of the OS that picks which ready process runs next' },
      { term: 'time slice', means: 'how long a process may run before the OS takes the core back' },
      { term: 'convoy effect', means: 'short jobs stuck waiting behind one long job' },
      { term: 'starvation', means: 'a process that never gets its turn' },
    ],
    homework: {
      deed: 'Study your computer’s processes in its task manager',
      how: 'Open Task Manager (Windows), Activity Monitor (Mac), or run top or htop (Linux). Count the processes. Find the three using the most CPU. For one of them, write down its PID and memory use, and say whether it is mostly running or waiting. Do not stop anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cpe303-2',
    title: 'Threads, Race Conditions and Locks',
    minutes: 14,
    goals: [
      'Say what a thread shares with the others in its process, and what it keeps',
      'Show how two threads can lose an update to a shared counter',
      'Fix a race with a lock, and avoid deadlock by ordering locks',
    ],
    steps: [
      {
        say: 'Processes are walled off from each other: safe, but awkward when two tasks share data. Threads fix that, and make some of the worst bugs there are.',
        board: {
          title: 'CPE 303 · Lesson 2: Threads and locks',
          lines: [
            'Threads: many lines of work in one process',
            'They share memory, and that is the danger',
            'Race condition: the answer depends on timing',
            'Lock: one thread in at a time',
          ],
        },
      },
      {
        say: 'A thread is one line of execution inside a process. All a process’s threads share its memory and open files, but each has its own stack and registers.',
        board: {
          title: 'Process and thread',
          lines: [
            'Shared by all threads: code, global data, the heap, files',
            'Private to each thread: stack, registers, program counter',
            'A browser tab: one thread draws, one fetches',
            'On several cores, threads truly run at the same time',
          ],
        },
      },
      { say: 'Threads are cheaper than processes to create and switch between, because they share memory. That sharing is also the trap.' },
      {
        say: 'Say two threads both run counter = counter + 1. In C it is one line. On the processor it is three steps.',
        board: {
          title: 'counter++ is really three steps',
          lines: [
            '1. load   copy counter into a register',
            '2. add    add 1 to the register',
            '3. store  copy the register back to counter',
            'The OS can switch threads between any two steps',
          ],
        },
      },
      {
        say: 'Watch an unlucky order. A loads 0. B loads 0. A adds, B adds, both holding 1. A stores 1, B stores 1. Two increments, and the counter says 1.',
        board: {
          title: 'A lost update (counter starts at 0)',
          lines: [
            'A: load → 0',
            'B: load → 0',
            'A: add → 1 · B: add → 1',
            'A: store 1 · B: store 1',
            'Result 1. It should be 2.',
          ],
        },
      },
      { say: 'That is a race condition: the result depends on timing. These bugs are the hardest kind: rare, different each run, and hidden by a print.' },
      {
        check: {
          ask: 'Two threads each add 1 to a shared counter 1,000 times with no lock. What should you expect?',
          replies: [
            'Exactly 2,000, because addition is exact',
            'Possibly less than 2,000, and a different number each run',
            'Always exactly 1,000',
            'More than 2,000',
          ],
          right: 1,
          why: 'Some increments overwrite each other, so the total can fall short of 2,000, and how many are lost depends on timing. It can never be more, but it can differ every run.',
        },
      },
      { say: 'The fix starts with a name. A critical section is code that touches shared data. The rule is mutual exclusion: only one thread inside at a time.' },
      {
        say: 'The tool is a lock, or mutex. A thread locks it before the critical section and unlocks it after. A second thread that tries to lock must wait.',
        board: {
          title: 'A mutex around the counter',
          code: `pthread_mutex_lock(&m);
counter++;           // critical section
pthread_mutex_unlock(&m);`,
        },
      },
      { say: 'A thread waiting for a mutex normally sits in the waiting state and uses no processor time. Keep critical sections short, or threads queue up.' },
      {
        lab: {
          title: 'Two clerks, one balance',
          at: 0,
          intro: 'Come to the demonstration table. Two clerks share one account with $100. Each will withdraw $80 only if the balance is enough. Let us run them.',
          steps: [
            {
              do: 'Run clerk A, then clerk B',
              see: 'A reads 100, sees enough, takes out 80, and the balance is 20. B reads 20, sees not enough, and refuses. The bank is correct.',
            },
            {
              do: 'Let both read at the same moment',
              ask: 'Both see 100 and decide there is enough. Each then takes 80 out, one after the other. What is the final balance?',
              replies: ['$20: only one withdrawal can happen', '−$60: both passed the check and both withdrew', '$100: both refused'],
              right: 1,
              why: 'Each saw 100, each decided there was enough, and each subtracted 80: 100 − 80 − 80 = −60. The check and the withdrawal were two steps, with a gap between.',
            },
            {
              do: 'Put one lock around the check and the subtract',
              see: 'Now B waits at the lock until A is finished. B reads the new balance, 20, and refuses. The check and the subtract became one indivisible step.',
            },
            {
              do: 'Move the lock to cover only the subtract',
              ask: 'The check happens outside the lock. Is it safe now?',
              replies: ['Yes: the subtract is the only change', 'No: both can pass the check before either takes the lock', 'Yes, if the lock is fast'],
              right: 1,
              why: 'Both can read 100 and pass the check, then take the lock one after the other and subtract. The lock must cover the whole check-then-act, not just the write.',
            },
          ],
          record: 'In your own words: why must the lock cover the check as well as the subtraction?',
          after: 'Checking, then acting, is the classic shape of a race. Look for it in every program that shares data.',
        },
      },
      {
        say: 'Locks bring their own bug. Deadlock: thread A holds lock 1 and wants lock 2, while thread B holds lock 2 and wants lock 1. Neither can move, forever.',
        board: {
          title: 'Deadlock',
          lines: [
            'A: lock(1) → lock(2)      B: lock(2) → lock(1)',
            'A holds 1, waits for 2. B holds 2, waits for 1.',
            'Needs all four: mutual exclusion, hold and wait,',
            'no preemption, circular wait',
            'Break one. Easiest: always lock in the same order',
          ],
        },
      },
      {
        check: {
          ask: 'Two threads each need locks X and Y. Which rule reliably prevents a deadlock between them?',
          replies: [
            'Always take X before Y, in both threads',
            'Take the locks as late as possible',
            'Give each thread a bigger stack',
            'Use more cores',
          ],
          right: 0,
          why: 'A fixed order breaks the circular wait: no thread can hold Y while waiting for X, because it would have taken X first. More cores or bigger stacks do nothing to this.',
        },
      },
      { say: 'There are other tools: atomic operations, semaphores, passing messages instead of sharing. The safest rule is to share as little as you can.' },
      {
        code: {
          title: 'Replay an unlucky schedule',
          kind: 'js',
          prompt: 'Two threads, A and B, each run load, add, store on a shared counter. `run(schedule)` takes a list like `["A","A","B"...]`, each entry letting that thread do its next step. Write the step logic and return the counter.',
          starter: `function run(schedule) {
  let counter = 0;
  const threads = {
    A: { pc: 0, reg: 0 },
    B: { pc: 0, reg: 0 },
  };
  for (const id of schedule) {
    const t = threads[id];
    // pc 0: load  — reg = counter
    // pc 1: add   — reg = reg + 1
    // pc 2: store — counter = reg
    // then move this thread's pc on by one
  }
  return counter;
}

console.log(run(["A", "A", "A", "B", "B", "B"]));`,
          tests: [
            { name: 'A fully, then B, logs 2', logs: ['2'] },
            { name: 'B fully, then A, is 2', run: 'run(["B", "B", "B", "A", "A", "A"])', expect: 2 },
            { name: 'loads together lose an update', run: 'run(["A", "B", "A", "B", "A", "B"])', expect: 1 },
            { name: 'B runs inside A’s gap', run: 'run(["A", "B", "B", "B", "A", "A"])', expect: 1 },
            { name: 'one thread alone adds 1', run: 'run(["A", "A", "A"])', expect: 1 },
          ],
          hints: [
            'Look at t.pc. If it is 0, set t.reg = counter. If 1, add 1 to t.reg. If 2, set counter = t.reg.',
            'After each step, do t.pc++ so the thread moves on to its next step.',
          ],
          solution: `function run(schedule) {
  let counter = 0;
  const threads = {
    A: { pc: 0, reg: 0 },
    B: { pc: 0, reg: 0 },
  };
  for (const id of schedule) {
    const t = threads[id];
    if (t.pc === 0) t.reg = counter;
    else if (t.pc === 1) t.reg = t.reg + 1;
    else if (t.pc === 2) counter = t.reg;
    t.pc++;
  }
  return counter;
}

console.log(run(["A", "A", "A", "B", "B", "B"]));`,
          after: 'You just built a thread scheduler. The OS picks the schedule, and you saw that it can break your program.',
        },
      },
      {
        solve: {
          title: 'How many schedules?',
          prompt: 'Thread A and thread B each have 3 steps (load, add, store). The steps of one thread stay in order, but the two threads can interleave any way. How many different schedules are there in all?',
          answer: 20,
          hints: [
            'There are 6 steps in total. Choose which 3 of the 6 positions belong to A.',
            'That is 6 choose 3 = 6! ÷ (3! × 3!) = 720 ÷ 36.',
          ],
          solution: 'Six positions, and thread A takes 3 of them: 6 choose 3 = 6! ÷ (3! × 3!) = 720 ÷ 36 = 20. Only 2 of the 20 give the right answer: A all the way then B, or B all the way then A.',
          after: 'Eighteen of twenty go wrong. A race is rare in practice only because the window is so small.',
        },
      },
      {
        note: {
          prompt: 'Think of something in daily life two people might share that needs a lock, like one bathroom. What is the critical section, and what is the lock?',
          example: 'A shared whiteboard: the critical section is writing on it. The marker is the lock, since only the person holding it may write.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: threads share memory, so any shared change needs a lock, and locks need an order.' },
    ],
    recap: [
      'Threads of a process share code, globals, heap and files, and each has its own stack and registers.',
      'counter++ is load, add, store. If threads interleave, updates are lost: a race condition.',
      'A lock makes a critical section one thread at a time. Cover the whole check-then-act.',
      'Deadlock is a circle of waiting. Break it by always taking locks in the same order.',
    ],
    words: [
      { term: 'thread', means: 'one line of execution inside a process, sharing its memory with the other threads' },
      { term: 'race condition', means: 'a bug where the result depends on the timing of threads' },
      { term: 'critical section', means: 'code that touches shared data and must run one thread at a time' },
      { term: 'mutex', means: 'a lock: one thread holds it while the others wait' },
      { term: 'deadlock', means: 'threads waiting on each other in a circle, so none can move' },
      { term: 'atomic', means: 'happening as one step that cannot be split by a switch' },
    ],
    homework: {
      deed: 'Make a race in Python and fix it with a lock',
      how: 'Write a Python program with two threads that each loop 100,000 times doing tmp = counter, then counter = tmp + 1 on a shared global. Print the total at the end; run it several times. If it is always 200000, put time.sleep(0) between the two lines. Then wrap both lines in a threading.Lock and confirm it is right every time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cpe303-3',
    title: 'Virtual Memory: Every Program’s Private World',
    minutes: 14,
    goals: [
      'Translate a virtual address into a physical one with a page table',
      'Tell a page fault from a segmentation fault',
      'Count faults under FIFO and LRU page replacement',
    ],
    steps: [
      {
        say: 'Every program you run believes it has all the memory, starting at address zero. None does. The OS and the hardware pull off that illusion together.',
        board: {
          title: 'CPE 303 · Lesson 3: Virtual memory',
          lines: [
            'Programs use virtual addresses',
            'The hardware turns them into physical ones',
            'Pages, frames and the page table',
            'Page faults, and what to evict',
          ],
        },
      },
      { say: 'Why bother? Two programs would write to the same physical addresses and wreck each other, and one buggy program could corrupt all the rest.' },
      { say: 'The answer is translation. Programs use virtual addresses. A hardware unit, the MMU, turns each into a physical address using a table the OS sets up.' },
      {
        say: 'Memory is cut into equal pieces: pages in virtual space, frames in physical memory. A common size is 4 KB. An address is a page number plus an offset.',
        board: {
          title: 'Pages and offsets (4 KB pages)',
          lines: [
            '4 KB = 4096 bytes = 2¹² bytes',
            'page number = address ÷ 4096 (whole part)',
            'offset = address mod 4096',
            'The page table maps page → frame',
            'physical = frame × 4096 + offset',
          ],
        },
      },
      {
        say: 'Take virtual address 8,300. Page 2, since 2 × 4096 = 8192. Offset 108. The table puts page 2 in frame 9. Physical: 9 × 4096 + 108 = 36,972.',
        board: {
          title: 'Translating 8,300',
          lines: [
            '8300 ÷ 4096 = 2, remainder 108',
            'page 2, offset 108',
            'page table: page 2 → frame 9',
            '9 × 4096 + 108 = 36,864 + 108 = 36,972',
          ],
        },
      },
      { say: 'Only the page number changes. The offset rides straight through. In hex with 4 KB pages it is the last three digits: 0x3A7C is page 3, offset 0xA7C.' },
      {
        check: {
          ask: 'With 4 KB pages, virtual address 4,100 is in page 1, and page 1 lives in frame 7. What is the physical address?',
          replies: ['28,676', '4,107', '7,004', '28,672'],
          right: 0,
          why: '4,100 − 4,096 = offset 4. Physical = 7 × 4096 + 4 = 28,672 + 4 = 28,676. The choice 28,672 forgets the offset.',
        },
      },
      { say: 'Each process has its own page table. The same virtual address in two processes can map to different frames. That is isolation.' },
      { say: 'The table also holds permission bits: read, write, execute. Pointing two tables at one frame shares memory on purpose, as shared libraries do.' },
      {
        lab: {
          title: 'An address, translated',
          at: 2,
          intro: 'Come to the glass processor. Henryk has the memory unit’s lamps lit. We will send addresses from two processes and watch them translated.',
          steps: [
            {
              do: 'Send virtual address 4,100 from process A',
              ask: 'The lamps split it: page 1, offset 4. Page 1 maps to frame 7. What physical address goes to memory?',
              replies: ['28,676', '4,107', '7,004'],
              right: 0,
              why: 'Frame 7 starts at 7 × 4096 = 28,672. Add the offset 4 to get 28,676.',
            },
            {
              do: 'Send the same address from process B',
              see: 'B has its own page table, and its page 1 maps to frame 12. The same virtual address reaches different physical memory. Neither process can touch the other’s.',
            },
            {
              do: 'Send an address in a page marked not present',
              see: 'The fault lamp lights. The CPU stops the program and jumps into the OS. The OS finds a free frame, reads the page from disk, fixes the table, and the instruction runs again.',
            },
            {
              do: 'Send an address outside any valid page',
              ask: 'This time the OS finds no mapping that is allowed at all. What happens?',
              replies: ['It loads the page from disk', 'The process is stopped: a segmentation fault', 'It uses another process’s page'],
              right: 1,
              why: 'A page that is not loaded is normal and fixable. An address the process has no right to is an error, and the OS ends the process.',
            },
          ],
          record: 'In your own words: how is a page fault different from a segmentation fault?',
          after: 'Every memory access on your computer goes through this lookup, billions of times a second.',
        },
      },
      {
        check: {
          ask: 'A program touches a page that is valid but not in RAM yet. What does the OS do?',
          replies: [
            'Kills the process with a segmentation fault',
            'Loads the page into a frame, updates the table, and retries',
            'Ignores the access',
            'Restarts the computer',
          ],
          right: 1,
          why: 'That is an ordinary page fault. Pages load on demand, so most faults are normal and invisible. Only an access with no right to the address ends the program.',
        },
      },
      { say: 'Pages load on demand, so a program uses only the RAM it touches. When RAM is full, the OS evicts a page, writing it to disk first if it changed.' },
      {
        say: 'Which page to evict? FIFO drops the oldest. LRU drops the one used longest ago, betting that recent use predicts the future. Three frames:',
        board: {
          title: 'Reference string 1 2 3 1 4 1 5, three frames',
          lines: [
            'FIFO: 1F 2F 3F 1 hit · 4F (out 1) · 1F (out 2) · 5F (out 3)',
            'FIFO faults: 6',
            'LRU: 1F 2F 3F 1 hit · 4F (out 2) · 1 hit · 5F (out 3)',
            'LRU faults: 5. Page 1 was in use, so it stayed.',
          ],
        },
      },
      { say: 'Translating costs a memory lookup on every access. So the chip caches recent translations in the TLB. Locality makes it hit almost every time.' },
      { say: 'If a program needs more pages than there is RAM, it faults constantly. That is thrashing. A disk is far slower than RAM, so the whole machine crawls.' },
      {
        code: {
          title: 'The MMU in code',
          kind: 'js',
          prompt: 'Write `translate(vaddr, table)`. Pages are 4096 bytes. `table` maps page numbers to frame numbers, like `{ 0: 5, 1: 2 }`. Return the physical address, or the text `"page fault"` if the page is not in the table.',
          starter: `function translate(vaddr, table) {
  return 0;
}

console.log(translate(100, { 0: 5 }));`,
          tests: [
            { name: 'page 0 → frame 5, offset 100: logs 20580', logs: ['20580'] },
            { name: 'page 1 → frame 2, offset 4', run: 'translate(4100, { 0: 5, 1: 2 })', expect: 8196 },
            { name: 'the offset is kept: 4095', run: 'translate(4095, { 0: 1 })', expect: 8191 },
            { name: 'a page not in the table is a fault', run: 'translate(9000, { 0: 5, 1: 2 })', expect: 'page fault' },
            { name: 'frame 0 is a real frame', run: 'translate(7, { 0: 0 })', expect: 7 },
          ],
          hints: [
            'page = Math.floor(vaddr / 4096). offset = vaddr % 4096.',
            'Check if the page is in the table: use `page in table`, because frame 0 is a valid answer and falsy.',
            'Return table[page] * 4096 + offset.',
          ],
          solution: `function translate(vaddr, table) {
  const page = Math.floor(vaddr / 4096);
  const offset = vaddr % 4096;
  if (!(page in table)) return "page fault";
  return table[page] * 4096 + offset;
}

console.log(translate(100, { 0: 5 }));`,
          after: 'Real hardware does the same sum with shifts and masks, and caches the result in the TLB.',
        },
      },
      {
        solve: {
          title: 'Translate an address',
          prompt: 'Pages are 4096 bytes. A program reads virtual address 5,000. Its page table maps page 1 to frame 6. What physical address does the read go to?',
          answer: 25480,
          accept: ['25,480'],
          hints: [
            'Page = 5000 ÷ 4096, whole part. The offset is what is left over.',
            'Page 1, offset 904. Now frame × 4096 + offset = 6 × 4096 + 904.',
          ],
          solution: 'Page 1 begins at 4096, so the offset is 5000 − 4096 = 904. Page 1 is in frame 6, which starts at 6 × 4096 = 24,576. Physical = 24,576 + 904 = 25,480.',
          after: 'The program thinks it is at 5,000. The memory chips see 25,480.',
        },
      },
      {
        solve: {
          title: 'Count the faults with LRU',
          prompt: 'There are 3 empty frames and LRU replacement. The pages touched, in order, are 2, 3, 2, 1, 5, 2, 4. How many page faults happen?',
          answer: 5,
          hints: [
            'The first touch of a page not in memory is a fault. Keep a list from least to most recently used.',
            '2 F, 3 F, 2 hit, 1 F. Memory has 2, 3, 1. Next, 5 evicts the least recently used.',
          ],
          solution: '2 F, 3 F, 2 hit, 1 F: frames {2,3,1}. 5 F evicts 3 (used longest ago). 2 hits. 4 F evicts 1. Faults: 2, 3, 1, 5, 4 = 5. FIFO on the same string would fault 6 times.',
          after: 'LRU saved one fault here by keeping page 2, which the program kept using.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does virtual memory keep one program from reading another program’s data?',
          look: ['page table', 'virtual', 'physical', 'own'],
          model: 'Each process has its own page table. Its virtual addresses can only map to frames the OS put in that table, so a process has no address that reaches another process’s memory.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: every address is translated, every process gets a private world, and the OS fills it in on demand.' },
    ],
    recap: [
      'Programs use virtual addresses. The MMU translates them to physical ones with a per-process page table.',
      'Address = page number + offset. Physical = frame × page size + offset; the offset never changes.',
      'A page fault is a normal fetch from disk. A segmentation fault is an address the process may not use.',
      'When RAM is full the OS evicts a page: FIFO the oldest, LRU the longest unused. A TLB caches translations.',
    ],
    words: [
      { term: 'virtual address', means: 'the address a program uses, translated before it reaches memory' },
      { term: 'page', means: 'a fixed-size piece of virtual memory, often 4 KB' },
      { term: 'frame', means: 'a page-sized slot of physical memory' },
      { term: 'page table', means: 'the OS’s map from a process’s pages to frames' },
      { term: 'page fault', means: 'an access to a page not in RAM, which the OS fixes by loading it' },
      { term: 'TLB', means: 'a small fast cache of recent address translations' },
      { term: 'thrashing', means: 'constant page faults because RAM is too small for what is in use' },
    ],
    homework: {
      deed: 'Find your computer’s page size and memory use',
      how: 'On Mac or Linux, open a terminal and run getconf PAGESIZE; Windows users can use WSL, or skip this part. Many PCs report 4096, and Apple silicon Macs 16384. Then open Task Manager, Activity Monitor or free -h. Write down total RAM, how much is used, and how much swap is used. Name the biggest process.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cpe303-4',
    title: 'File Systems: Where Data Lives',
    minutes: 14,
    goals: [
      'Explain how a file system turns a path into blocks on a disk',
      'Say what an inode holds and how a file’s blocks are found',
      'Explain hard links, permissions and why journaling matters',
    ],
    steps: [
      {
        say: 'RAM forgets when the power goes. Storage does not. Today: how the OS turns a pile of numbered blocks into files and folders you can name.',
        board: {
          title: 'CPE 303 · Lesson 4: File systems',
          lines: [
            'A disk only knows numbered blocks',
            'The file system adds names, folders, sizes, rights',
            'Inodes and directories',
            'Links, permissions, crashes',
          ],
        },
      },
      { say: 'The device reads and writes whole blocks, typically 4 KB. The file system’s job is to turn "this file, this byte" into block numbers.' },
      {
        say: 'A directory is a special file: a list of names, each with an inode number. To open a path, the OS walks it one name at a time.',
        board: {
          title: 'Resolving /home/ana/notes.txt',
          lines: [
            'Start at the root directory (inode 2 on ext file systems)',
            'Read it: "home" is inode 11',
            'Read inode 11’s directory: "ana" is inode 40',
            'Read inode 40’s directory: "notes.txt" is inode 93',
            'Inode 93 says where the file’s blocks are',
          ],
        },
      },
      {
        say: 'The inode holds everything about a file except its name.',
        board: {
          title: 'An inode',
          lines: [
            'size in bytes',
            'owner and group, permissions',
            'timestamps: when it was last read and last changed',
            'link count: how many names point here',
            'pointers to the file’s data blocks',
          ],
        },
      },
      { say: 'Files fill whole blocks. A 10,000-byte file takes three 4 KB blocks, 12,288 bytes, so 2,288 are wasted in the last one.' },
      { say: 'How are the blocks found? Contiguous space is fast but leaves gaps. Linked blocks make random access slow. Unix chose an index: the inode lists them.' },
      {
        say: 'In classic Unix an inode has twelve direct pointers. Past those, an indirect block holds more: 1,024 of them with 4 KB blocks and 4-byte pointers.',
        board: {
          title: 'How far an inode reaches (4 KB blocks, 4-byte pointers)',
          lines: [
            '12 direct pointers: 12 × 4 KB = 48 KB',
            '1 single indirect: 1,024 × 4 KB = 4,096 KB (4 MB)',
            'Together 4,144 KB. Then double and triple indirect',
            'Small files need no indirection: fast',
          ],
        },
      },
      {
        check: {
          ask: 'The file system uses 4,096-byte blocks. How many blocks does a file of 4,097 bytes take?',
          replies: ['1', '2', '4,097', '0.5'],
          right: 1,
          why: 'One byte spills past the first block, so a second whole block is used. Space is given out in whole blocks, and the second is nearly empty.',
        },
      },
      { say: 'The OS also needs to know which blocks are free. A bitmap does it: one bit per block, 0 for free, 1 for used.' },
      {
        lab: {
          title: 'A tiny disk of sixteen blocks',
          at: 1,
          intro: 'Come to the logic bench. Dalia has wired a tiny disk, sixteen lamps for sixteen blocks, with a small file system on it. Blocks here hold 4 KB.',
          steps: [
            {
              do: 'Read the free-space bitmap',
              see: 'Lamps 0 to 5 are lit: used by the file system and two files. Lamps 6 to 15 are dark: free. The bitmap is one bit a block.',
            },
            {
              do: 'Create a file of 5 KB',
              ask: 'The file holds 5,120 bytes. How many lamps light?',
              replies: ['1', '2', '5'],
              right: 1,
              why: '5,120 bytes is a block and a quarter, so two blocks. The inode records both block numbers, and the bitmap marks them used.',
            },
            {
              do: 'Make a hard link to the new file',
              see: 'No new data lamp lights. The directory gets a second name pointing to the same inode, and the inode’s link count turns 2.',
            },
            {
              do: 'Delete the first name',
              ask: 'The link count is now 1. Is the file’s data still on the disk?',
              replies: ['No: the first name owned it', 'Yes: the second name still reaches the inode', 'Only until the next reboot'],
              right: 1,
              why: 'Deleting removes a name and lowers the count. The data is freed only when the count reaches 0 and no process has the file open.',
            },
            {
              do: 'Cut the power in the middle of a write',
              see: 'Without a journal, the bitmap says block 8 is used, but no inode points to it: a lost block. The disk must be scanned and repaired. With a journal, the unfinished entry is found at boot and replayed or dropped.',
            },
          ],
          record: 'In your own words: what is the difference between a file’s name and the file itself?',
          after: 'A name is just a directory entry. The file is its inode and its blocks. Many names can lead to one file.',
        },
      },
      { say: 'That crash is why file systems journal. Before changing the disk, they note what they will do. After a crash they read the notes, finish or undo.' },
      { say: 'ext4 and NTFS journal their changes. APFS, on Macs and iPhones, never overwrites in place: it writes new copies, then switches over. Another safe way.' },
      {
        check: {
          ask: 'You rename a file from a.txt to b.txt in the same folder. What does the file system change?',
          replies: [
            'It copies every block to a new place',
            'It changes the inode’s data blocks',
            'Only the name in the directory entry; the inode stays the same',
            'It rewrites the whole disk',
          ],
          right: 2,
          why: 'The name lives in the directory, not in the inode. A rename edits one directory entry, which is why it is instant even for a huge file.',
        },
      },
      {
        say: 'Permissions live in the inode too. On Unix, three groups of three bits: read, write and execute for the owner, the group and everyone else.',
        board: {
          title: 'Unix permissions',
          lines: [
            'r = 4, w = 2, x = 1. Add up each group.',
            '644 = rw-r--r--: owner reads and writes, others read',
            '755 = rwxr-xr-x: owner all, others read and run',
            '600 = rw-------: only the owner at all',
            'On Windows the idea is the same, using ACLs',
          ],
        },
      },
      { say: 'The OS keeps recent blocks in RAM, the page cache. That is why a second open is fast, and why you eject a USB drive: writes may still be in memory.' },
      {
        check: {
          ask: 'A file has two hard links, a and b. You run rm a. What happens to the data?',
          replies: [
            'It is deleted at once',
            'It stays; b still reaches it and the link count drops to 1',
            'It is moved to a hidden folder',
            'b turns into a broken link',
          ],
          right: 1,
          why: 'Both names point at one inode. rm removes one name and lowers the count to 1. The data lives until the last name is gone. A symbolic link is the one that can break.',
        },
      },
      {
        code: {
          title: 'Blocks, waste and reach',
          kind: 'js',
          prompt: 'Write `blocksNeeded(bytes, blockSize)`, the whole blocks a file takes (0 for an empty file). Write `wasted(bytes, blockSize)`, the unused bytes in its last block. Write `maxFileBytes(blockSize, ptrSize)`, how big a file can be with 12 direct pointers and one single indirect block.',
          starter: `function blocksNeeded(bytes, blockSize) {
  return 0;
}
function wasted(bytes, blockSize) {
  return 0;
}
function maxFileBytes(blockSize, ptrSize) {
  return 0;
}

console.log(blocksNeeded(10000, 4096));`,
          tests: [
            { name: '10,000 bytes takes 3 blocks', logs: ['3'] },
            { name: 'an exact block is 1', run: 'blocksNeeded(4096, 4096)', expect: 1 },
            { name: 'one byte over is 2', run: 'blocksNeeded(4097, 4096)', expect: 2 },
            { name: 'an empty file takes none', run: 'blocksNeeded(0, 4096)', expect: 0 },
            { name: '10,000 bytes wastes 2,288', run: 'wasted(10000, 4096)', expect: 2288 },
            { name: 'an exact block wastes nothing', run: 'wasted(4096, 4096)', expect: 0 },
            { name: '4 KB blocks reach 4,243,456 bytes', run: 'maxFileBytes(4096, 4)', expect: 4243456 },
            { name: '1 KB blocks reach 274,432 bytes', run: 'maxFileBytes(1024, 4)', expect: 274432 },
          ],
          hints: [
            'blocksNeeded rounds up: Math.ceil(bytes / blockSize). For 0 bytes that is already 0.',
            'wasted is blocksNeeded × blockSize − bytes.',
            'maxFileBytes: (12 + blockSize / ptrSize) × blockSize. The 12 direct blocks plus the pointers in one indirect block.',
          ],
          solution: `function blocksNeeded(bytes, blockSize) {
  return Math.ceil(bytes / blockSize);
}
function wasted(bytes, blockSize) {
  return blocksNeeded(bytes, blockSize) * blockSize - bytes;
}
function maxFileBytes(blockSize, ptrSize) {
  return (12 + blockSize / ptrSize) * blockSize;
}

console.log(blocksNeeded(10000, 4096));`,
          after: 'Three one-line functions, and you have the arithmetic behind every file system’s size limits.',
        },
      },
      {
        solve: {
          title: 'How big can a file get?',
          prompt: 'An inode has 12 direct pointers and one single indirect pointer. Blocks are 1 KB (1,024 bytes) and each pointer is 4 bytes. What is the largest file it can describe, in KB?',
          answer: 268,
          unit: 'KB',
          hints: [
            'The 12 direct pointers each reach one 1 KB block.',
            'The indirect block holds 1,024 ÷ 4 = 256 pointers. Add 12 and 256 blocks, at 1 KB each.',
          ],
          solution: '12 direct blocks = 12 KB. An indirect block holds 1,024 ÷ 4 = 256 pointers, each reaching a 1 KB block: 256 KB. Total = 12 + 256 = 268 KB.',
          after: 'Double and triple indirect blocks are what let a real file grow to terabytes.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a rename take no time, even for a huge file, but a copy takes a long time?',
          look: ['name', 'directory', 'inode', 'blocks'],
          model: 'A rename edits one directory entry, since the name lives in the directory and the inode and blocks stay put. A copy must read and write every block of the data.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: a name leads to an inode, the inode leads to blocks, and the OS keeps all three honest, even through a crash.' },
    ],
    recap: [
      'A disk only knows numbered blocks. The file system builds names, folders and files on top of them.',
      'A directory maps names to inode numbers. An inode holds size, owner, permissions, link count and block pointers.',
      'Blocks come whole, so the last one wastes space. Direct and indirect pointers let a file grow large.',
      'Hard links are extra names for one inode. Journaling writes intentions first so a crash can be repaired.',
    ],
    words: [
      { term: 'inode', means: 'the record of a file’s size, owner, permissions and block locations, but not its name' },
      { term: 'directory', means: 'a file that maps names to inode numbers' },
      { term: 'block', means: 'the fixed-size unit, often 4 KB, in which a file system stores data' },
      { term: 'hard link', means: 'an extra name for the same inode' },
      { term: 'journal', means: 'a log of intended changes that lets a file system recover from a crash' },
      { term: 'indirect block', means: 'a block that holds pointers to more data blocks' },
      { term: 'page cache', means: 'recently used disk blocks kept in RAM for speed' },
    ],
    homework: {
      deed: 'See inodes and hard links on your own computer',
      how: 'On Mac, Linux or WSL, open a terminal. Make a file with echo hi > a.txt. Run ln a.txt b.txt, then ls -li. Both names show the same inode number and a link count of 2. Run rm a.txt, check b.txt still reads "hi", and ls -li again. Write down what changed. On Windows, fsutil hardlink create does the same.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cpe303-5',
    title: 'Scheduling with Arrivals, Preemption and Priority',
    minutes: 14,
    goals: [
      'Draw a timeline for jobs that arrive at different times',
      'Work out waiting times under preemptive shortest-remaining-time-first',
      'Explain priorities, aging and how real schedulers mix the ideas',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Lesson 1’s jobs all arrived at time 0. Real jobs do not, and that is where most scheduling mistakes come from.',
        board: {
          title: 'CPE 303 · Lesson 5: Scheduling in real life',
          lines: [
            'Jobs arrive at different times',
            'Preemption: the scheduler may stop a running job',
            'Priorities, and how to stop starvation',
            'Draw the timeline every time',
          ],
        },
      },
      { say: 'One habit saves you: draw a timeline, a Gantt chart. A line with time along it, each stretch labeled with who ran. Then read the answers off it.' },
      {
        say: 'Here is the workload for today. P1 arrives at 0 needing 8. P2 arrives at 1 needing 4. P3 arrives at 2 needing 2.',
        board: {
          title: 'Workload: arrival, burst',
          lines: [
            'P1: arrives 0, needs 8',
            'P2: arrives 1, needs 4',
            'P3: arrives 2, needs 2',
            'Waiting = finish − arrival − burst',
          ],
        },
      },
      { say: 'Write that formula on your hand. The most common mistake is forgetting to subtract the arrival time. A job cannot wait before it exists.' },
      { say: 'First come, first served: P1 runs 0 to 8, P2 8 to 12, P3 12 to 14. Waits are 0, 12 − 1 − 4 = 7, and 14 − 2 − 2 = 10. Average 17 ÷ 3, about 5.67.' },
      { say: 'Non-preemptive shortest job first must start P1 at 0, because nothing else exists yet. Once started, P1 runs to 8. Then P3, then P2. Average 5.' },
      {
        say: 'Preemptive shortest-remaining-time-first rechecks whenever a job arrives. If the newcomer needs less than what is left of the runner, it takes over.',
        board: {
          title: 'SRTF timeline',
          lines: [
            '0–1 P1 · P2 arrives needing 4, P1 has 7 left: switch',
            '1–2 P2 · P3 arrives needing 2, P2 has 3 left: switch',
            '2–4 P3 (done) · 4–7 P2 (done) · 7–14 P1 (done)',
            'Waits: P1 14−0−8 = 6 · P2 7−1−4 = 2 · P3 0',
            'Average 8 ÷ 3 ≈ 2.67',
          ],
        },
      },
      {
        check: {
          ask: 'P2 arrives at time 1 and finishes at time 7. Its burst is 4. What is its waiting time?',
          replies: ['6', '2', '3', '7'],
          right: 1,
          why: 'Waiting = finish − arrival − burst = 7 − 1 − 4 = 2. Forgetting the arrival gives 3. Turnaround, finish − arrival, is 6.',
        },
      },
      {
        solve: {
          title: 'SRTF on your own',
          prompt: 'Preemptive shortest-remaining-time-first. A arrives at 0 needing 5. B arrives at 1 needing 2. C arrives at 2 needing 4. Draw the timeline. What is the average waiting time?',
          answer: 2.33,
          tolerance: 0.02,
          unit: 'time units',
          hints: [
            'At 1, B needs 2 and A has 4 left, so B runs 1 to 3. At 2, C needs 4: more than B’s 1 left, so B goes on.',
            'At 3, A has 4 left and C has 4: a tie, so keep A, who came first. A runs 3 to 7, C 7 to 11. Use finish − arrival − burst.',
          ],
          solution: 'A 0–1, B 1–3 (done), A 3–7 (done), C 7–11 (done). Waits: A 7 − 0 − 5 = 2, B 3 − 1 − 2 = 0, C 11 − 2 − 4 = 5. Total 7, average 7 ÷ 3 ≈ 2.33.',
          after: 'Ties happen. Real schedulers break them by arrival order, and so should you. Say which rule you used.',
        },
      },
      {
        say: 'Priority scheduling runs the most important ready job. On Linux and macOS you set a hint with nice: −20 is most favored, 19 least. Lower is stronger.',
        board: {
          title: 'Priorities and starvation',
          lines: [
            'Run the highest-priority ready job',
            'Danger: a low job may never run (starvation)',
            'Fix: aging, raise priority the longer a job waits',
            'nice −20 … 19: lower number, more CPU',
          ],
        },
      },
      { say: 'Real schedulers mix these ideas. The classic is a multilevel feedback queue: new jobs start high; use a whole slice and you drop a level.' },
      { say: 'So a text editor, which wakes for a key and sleeps again, stays high and feels quick. A long video export sinks lower and soaks up spare time.' },
      { say: 'Linux used the Completely Fair Scheduler for years, and since 2023 a newer one, EEVDF. Both share the CPU by weighted fairness, not fixed queues.' },
      {
        check: {
          ask: 'In a multilevel feedback queue, which job tends to stay at the top level?',
          replies: [
            'One that computes for minutes without stopping',
            'One that runs briefly, then waits for input',
            'The one that arrived first',
            'The largest program on disk',
          ],
          right: 1,
          why: 'A job that gives up the core before its slice ends is treated as interactive and kept high. A job that burns whole slices is moved down.',
        },
      },
      {
        code: {
          title: 'Round robin, simulated',
          kind: 'js',
          prompt: 'All jobs arrive at time 0, in order. Write `avgWaitRR(bursts, q)`: run round robin with quantum `q` (a job that still has work goes to the back of the line) and return the average waiting time. Waiting = finish − burst here.',
          starter: `function avgWaitRR(bursts, q) {
  return 0;
}

console.log(avgWaitRR([24, 3, 3], 4).toFixed(2));`,
          tests: [
            { name: '24, 3, 3 with q = 4 logs 5.67', logs: ['5.67'] },
            { name: '6, 3, 1 with q = 2 is about 4.33', run: 'Math.round(avgWaitRR([6, 3, 1], 2) * 100) / 100', expect: 4.33 },
            { name: 'a huge quantum is FCFS', run: 'avgWaitRR([6, 3, 1], 100)', expect: 5 },
            { name: 'one job never waits', run: 'avgWaitRR([9], 2)', expect: 0 },
            { name: 'your array is unchanged', run: '(() => { const b = [4, 2]; avgWaitRR(b, 1); return b; })()', expect: [4, 2] },
          ],
          hints: [
            'Copy the bursts into a "left" array, and keep a queue of job numbers: [0, 1, 2, …].',
            'Take the first job off the queue. It runs Math.min(q, left[i]). Move the clock on. If work is left, push it to the back; if not, note its finish time.',
            'When the queue is empty, add up finish[i] − bursts[i] for every job and divide by the count.',
          ],
          solution: `function avgWaitRR(bursts, q) {
  const left = [...bursts];
  const finish = [];
  const queue = bursts.map((_, i) => i);
  let clock = 0;
  while (queue.length > 0) {
    const i = queue.shift();
    const run = Math.min(q, left[i]);
    clock += run;
    left[i] -= run;
    if (left[i] > 0) queue.push(i);
    else finish[i] = clock;
  }
  let waits = 0;
  for (let i = 0; i < bursts.length; i++) waits += finish[i] - bursts[i];
  return waits / bursts.length;
}

console.log(avgWaitRR([24, 3, 3], 4).toFixed(2));`,
          after: 'That loop is the heart of a real round-robin scheduler. You will grow it in your project in unit 4.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a scheduler need aging if it uses priorities?',
          look: ['starve', 'wait', 'raise', 'priority'],
          model: 'With strict priorities, a steady stream of important jobs can keep a low one from ever running. Aging raises a job’s priority the longer it waits, so in the end it gets a turn.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: draw the timeline, subtract the arrival, and remember that every scheduler trades speed for fairness somewhere.' },
    ],
    recap: [
      'Waiting time = finish − arrival − burst. Turnaround = finish − arrival. Draw a timeline first.',
      'Preemptive SRTF rechecks at each arrival and gives the lowest average wait, if burst lengths are known.',
      'Strict priorities can starve a job; aging raises its priority as it waits. On Unix, nice −20 is most favored.',
      'Real schedulers blend ideas: multilevel feedback queues keep interactive jobs quick; Linux uses weighted fairness.',
    ],
    words: [
      { term: 'Gantt chart', means: 'a timeline showing which job ran during each stretch of time' },
      { term: 'turnaround time', means: 'finish time minus arrival time' },
      { term: 'preemption', means: 'the scheduler stopping a running job to run another' },
      { term: 'SRTF', means: 'shortest remaining time first: the preemptive form of shortest job first' },
      { term: 'aging', means: 'raising a waiting job’s priority over time so it cannot starve' },
      { term: 'multilevel feedback queue', means: 'several queues by priority, where jobs move down if they use whole slices' },
      { term: 'nice value', means: 'a Unix priority hint from −20 (most favored) to 19 (least)' },
    ],
    homework: {
      deed: 'Hand-schedule a week of your own tasks three ways',
      how: 'List five real tasks for this week, each with the day you can start it and hours it needs. On paper draw three timelines: first come first served, shortest first, and round robin with 1-hour turns. Work out each task’s waiting time and the average for each. Write two sentences on which order you will actually use, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cpe303-6',
    title: 'Semaphores, Condition Variables and Deadlock in Practice',
    minutes: 14,
    goals: [
      'Use counting semaphores for a bounded buffer and a pool of resources',
      'Wait on a condition variable correctly, in a while loop',
      'Spot the four conditions of deadlock and break one of them',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you the mutex. Today we use the other tools on the problems you will really meet: queues between threads, pools, and deadlock.',
        board: {
          title: 'CPE 303 · Lesson 6: Synchronization in practice',
          lines: [
            'Semaphores: a counter that can make you wait',
            'The bounded buffer: producers and consumers',
            'Condition variables: wait for a state, in a loop',
            'Deadlock: four conditions, break one',
          ],
        },
      },
      {
        say: 'A semaphore is a count with two operations. wait takes one, and blocks if the count is 0. post gives one back, and wakes a waiter if there is one.',
        board: {
          title: 'A counting semaphore',
          lines: [
            'sem_wait(&s): if s > 0, s − 1 and go on; else block',
            'sem_post(&s): s + 1, wake one waiting thread',
            'Start at N for a pool of N things',
            'A semaphore that starts at 1 acts like a lock',
          ],
        },
      },
      { say: 'Say a server may open only 3 database connections. Start a semaphore at 3. Each request waits before it opens one and posts after it closes it.' },
      {
        solve: {
          title: 'Who is still waiting?',
          prompt: 'A semaphore guarding database connections starts at 3. Five threads call wait, one after another. Then one of the threads that got through calls post. How many threads are still blocked?',
          answer: 1,
          hints: [
            'The first three waits take the count 3 → 2 → 1 → 0. The next two block.',
            'A post wakes one blocked thread, which takes the connection just given back.',
          ],
          solution: 'Three waits succeed and bring the count to 0. Threads four and five block. One post wakes thread four, so only thread five is still blocked, and the count stays 0.',
          after: 'Connection pools in real servers work exactly like this, often with a timeout on the wait.',
        },
      },
      {
        say: 'The classic use is the bounded buffer: producers put items in a queue of N slots, consumers take them out. Think of a print queue or a video decoder.',
        board: {
          title: 'Bounded buffer, N slots',
          code: `// empty = N, full = 0, m = a mutex
producer:  wait(empty); lock(m);
           put(item);
           unlock(m); post(full);
consumer:  wait(full);  lock(m);
           item = take();
           unlock(m); post(empty);`,
        },
      },
      { say: 'Read it slowly. empty counts free slots, full counts items. The mutex protects the queue itself while one thread changes it.' },
      { say: 'Now the classic mistake. Swap the first two lines of the producer: lock, then wait for an empty slot. With the buffer full, that freezes everything.' },
      {
        check: {
          ask: 'The producer locks the mutex and then waits on empty while the buffer is full. What happens?',
          replies: [
            'It works, just a little slower',
            'Deadlock: it sleeps holding the lock the consumer needs to free a slot',
            'The buffer grows by one slot',
            'The consumer skips the lock',
          ],
          right: 1,
          why: 'The producer sleeps holding the mutex. The consumer needs that mutex to take an item and post empty. Neither can move. Always wait on the semaphore first, then lock.',
        },
      },
      {
        lab: {
          title: 'A full shelf and a stuck baker',
          at: 0,
          intro: 'Come to the demonstration table. The baker puts loaves on a shelf of four. The seller takes them off. One key hangs on a hook: the shelf’s lock.',
          steps: [
            {
              do: 'Run the right order: wait, then lock',
              see: 'The baker fills four slots. The fifth time he waits on “empty” at zero and sleeps, the key still on its hook. The seller takes the key, takes a loaf, posts “empty”. The baker wakes.',
            },
            {
              do: 'Swap the baker’s lines: lock, then wait',
              see: 'With four loaves on the shelf, the baker takes the key first, then sleeps waiting for a free slot — with the key in his pocket. The seller reaches for the hook. It is empty.',
            },
            {
              do: 'Wait and watch the clock',
              ask: 'Nothing moves. Which of the four deadlock conditions could you break most simply here?',
              replies: ['Mutual exclusion: let both use the shelf at once', 'Hold and wait: never sleep holding the key', 'Buy a bigger shelf'],
              right: 1,
              why: 'The baker held the key while waiting. Waiting on the semaphore before taking the key means he never holds one thing while waiting for another. A bigger shelf only delays it.',
            },
          ],
          record: 'In your own words: why must you wait on the semaphore before taking the lock?',
          after: 'Two lines in the wrong order, and a whole program stops. This is the bug code reviewers look for first.',
        },
      },
      {
        say: 'A condition variable lets a thread sleep until some state is true, like “queue not empty”. You always wait while holding the lock, and in a loop.',
        board: {
          title: 'Waiting on a condition',
          code: `lock(&m);
while (queue_empty())        // while, not if
    cond_wait(&not_empty, &m);
item = take();
unlock(&m);`,
        },
      },
      { say: 'Why while and not if? A thread can wake when the state is no longer true: another consumer got there first, or a spurious wakeup. Check again.' },
      { say: 'The other side signals: after putting an item it calls cond_signal to wake one waiter, or cond_broadcast to wake all of them.' },
      {
        say: 'Deadlock needs four things at once. Take away any one and it cannot happen.',
        board: {
          title: 'The four conditions of deadlock',
          lines: [
            'Mutual exclusion: a resource has one holder',
            'Hold and wait: holding one, waiting for another',
            'No preemption: nobody can take it away',
            'Circular wait: A waits on B, B waits on A',
            'Usual fix: a fixed lock order breaks the circle',
          ],
        },
      },
      { say: 'In real code you rarely break the first three. You break circular wait: every thread takes locks in the same agreed order, written down for all.' },
      {
        check: {
          ask: 'A thread finds the queue empty and calls cond_wait inside an if. It wakes, and the queue is empty again. What went wrong?',
          replies: [
            'Nothing, that cannot happen',
            'It should have rechecked in a while loop',
            'Condition variables do not need a lock',
            'It should have used sleep(1)',
          ],
          right: 1,
          why: 'Another thread may have emptied the queue first, or the wakeup was spurious. The POSIX rules allow that, so the check must be in a while loop.',
        },
      },
      {
        code: {
          title: 'Find the deadlock',
          kind: 'js',
          prompt: 'A wait-for graph says which thread each thread is waiting on: `{ A: "B", B: null }` means A waits for B and B waits for nobody. Write `hasDeadlock(waitsFor)`: true if following the arrows from any thread ever comes back round in a circle.',
          starter: `function hasDeadlock(waitsFor) {
  return false;
}

console.log(hasDeadlock({ A: "B", B: "A" }));`,
          tests: [
            { name: 'A and B waiting on each other logs true', logs: ['true'] },
            { name: 'a chain that ends is fine', run: 'hasDeadlock({ A: "B", B: "C", C: null })', expect: false },
            { name: 'a circle of three is a deadlock', run: 'hasDeadlock({ A: "B", B: "C", C: "A" })', expect: true },
            { name: 'a thread outside the circle still finds it', run: 'hasDeadlock({ D: "A", A: "B", B: "A" })', expect: true },
            { name: 'nobody waiting is fine', run: 'hasDeadlock({})', expect: false },
          ],
          hints: [
            'Start from each thread in turn and follow the arrows, remembering which threads you have seen on this walk.',
            'If you reach null, this walk is fine. If you reach a thread you have already seen on this walk, there is a circle.',
            'for (const start in waitsFor) { const seen = new Set(); let t = start; while (t) { if (seen.has(t)) return true; seen.add(t); t = waitsFor[t] ?? null; } } return false;',
          ],
          solution: `function hasDeadlock(waitsFor) {
  for (const start in waitsFor) {
    const seen = new Set();
    let t = start;
    while (t) {
      if (seen.has(t)) return true;
      seen.add(t);
      t = waitsFor[t] ?? null;
    }
  }
  return false;
}

console.log(hasDeadlock({ A: "B", B: "A" }));`,
          after: 'Databases run this very check. When they find a circle, they pick one transaction as the victim and roll it back.',
        },
      },
      {
        note: {
          prompt: 'Write the bounded-buffer producer and consumer from memory, in the right order, and mark which line would deadlock if swapped.',
          example: 'Producer: wait(empty), lock, put, unlock, post(full). Consumer: wait(full), lock, take, unlock, post(empty). Locking before wait(empty) deadlocks when full.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: count with semaphores, wait for states in a loop, and never sleep while holding a lock someone else needs.' },
    ],
    recap: [
      'A counting semaphore starts at N: wait takes one and blocks at 0; post gives one back and wakes a waiter.',
      'Bounded buffer: wait on the semaphore first, then lock. The other order deadlocks when the buffer is full.',
      'Wait on a condition variable while holding the lock, and recheck in a while loop.',
      'Deadlock needs mutual exclusion, hold and wait, no preemption and a circular wait. Break one.',
    ],
    words: [
      { term: 'semaphore', means: 'a counter with wait and post that blocks threads when it reaches 0' },
      { term: 'bounded buffer', means: 'a fixed-size queue shared by producer and consumer threads' },
      { term: 'condition variable', means: 'a way for a thread to sleep until another signals that a state may have changed' },
      { term: 'spurious wakeup', means: 'a thread waking from a wait with no real signal, so it must check again' },
      { term: 'wait-for graph', means: 'a drawing of which thread waits on which; a circle in it is a deadlock' },
      { term: 'connection pool', means: 'a fixed set of reusable connections handed out to requests' },
    ],
    homework: {
      deed: 'Write and run a producer-consumer program',
      how: 'Install Node from nodejs.org if you do not have it. Write a script where a producer pushes 10 numbers into an array of at most 3, and a consumer takes them out, each in its own async loop using await new Promise(r => setTimeout(r, 50)) to pause. Make the producer wait while the array is full. Run it, save the output, and write one line on where a lock would go in C.',
      link: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cpe303-7',
    title: 'Virtual Memory by the Numbers: TLBs and Page Tables',
    minutes: 14,
    goals: [
      'Work out how big a page table is, and why real ones have levels',
      'Compute the effective memory access time with a TLB',
      'Show how even rare page faults slow a program badly, and count faults by hand',
    ],
    steps: [
      {
        say: 'Lesson 3 translated one address. Today we put numbers on the cost: how big the tables are, how fast a lookup is, and what a page fault does to speed.',
        board: {
          title: 'CPE 303 · Lesson 7: Virtual memory by the numbers',
          lines: [
            'Page tables are big, so they have levels',
            'The TLB caches translations',
            'Effective access time: the average cost',
            'Page faults: rare, and still ruinous',
          ],
        },
      },
      { say: 'Start with size. A 32-bit address with 4 KB pages has a 12-bit offset and 20 bits of page number. That is about a million pages.' },
      {
        check: {
          ask: '32-bit addresses, 4 KB pages, 4-byte page table entries. How big is one flat page table?',
          replies: ['4 KB', '1 MB', '4 MB', '4 GB'],
          right: 2,
          why: '2^20 entries × 4 bytes = 4 MB, for every process, even one that uses a few pages. That waste is why page tables have levels.',
        },
      },
      {
        say: 'A two-level table splits the page number. The top 10 bits pick a slot in an outer table; the next 10 pick an entry in an inner one.',
        board: {
          title: 'A two-level page table (32-bit)',
          lines: [
            '| 10 bits outer | 10 bits inner | 12 bits offset |',
            'Outer table: 1,024 pointers to inner tables',
            'Only regions in use get an inner table',
            'x86-64: 48-bit addresses, four levels of 9 bits',
          ],
        },
      },
      { say: 'The price of levels is more memory reads. With four levels, one load of yours could need four extra reads just to find where the data is.' },
      { say: 'So the processor keeps a TLB, a translation lookaside buffer: a small, fast cache of recent page-number-to-frame translations, right in the MMU.' },
      {
        say: 'Programs touch the same pages again and again, so TLB hit rates are often 99% or more. The textbook way to count the average cost is this.',
        board: {
          title: 'Effective access time (one-level table)',
          lines: [
            'Hit: TLB time + one memory read',
            'Miss: TLB time + table read + the memory read',
            'EAT = hit rate × hit cost + miss rate × miss cost',
            'Memory 100 ns, TLB 0, 99% hits:',
            '0.99 × 100 + 0.01 × 200 = 101 ns',
          ],
        },
      },
      {
        solve: {
          title: 'Effective access time',
          prompt: 'A TLB lookup takes 10 ns and a memory read takes 100 ns. The page table has one level, so a TLB miss costs one extra memory read. The hit rate is 90%. What is the effective access time?',
          answer: 120,
          unit: 'ns',
          hints: [
            'A hit costs 10 + 100 = 110 ns. A miss costs 10 + 100 + 100 = 210 ns.',
            'EAT = 0.9 × 110 + 0.1 × 210.',
          ],
          solution: 'Hit: 10 + 100 = 110 ns. Miss: 10 + 100 (the table) + 100 (the data) = 210 ns. EAT = 0.9 × 110 + 0.1 × 210 = 99 + 21 = 120 ns.',
          after: 'Raise the hit rate to 99% and it falls to 111 ns. A tiny cache, a big saving.',
        },
      },
      {
        lab: {
          title: 'The TLB at work',
          at: 2,
          intro: 'Come to the glass processor. Henryk has lit a row of eight lamps for the TLB. Watch a loop that walks an array four bytes at a time.',
          steps: [
            {
              do: 'Pull for the first load',
              see: 'The TLB lamps are dark: a miss. The page table walk lights up, the frame number is found, and it is copied into one TLB slot. That load took several extra pulls.',
            },
            {
              do: 'Pull for the next hundred loads',
              see: 'Each one finds its page in the TLB at once. The page table lamps stay dark. 1,024 four-byte loads fit in one 4 KB page.',
            },
            {
              do: 'Run until the loop crosses into the next page',
              ask: 'Out of the 1,024 loads in one page, how many missed the TLB?',
              replies: ['One', 'Half of them', 'All of them'],
              right: 0,
              why: 'Only the first touch of each page misses. The other 1,023 hit, a hit rate near 99.9%. Walking memory in order is why TLBs work so well.',
            },
          ],
          record: 'In your own words: what kind of program would have a poor TLB hit rate?',
          after: 'A program that jumps all over a huge memory, like a big hash table, misses far more. Huge pages of 2 MB are one fix.',
        },
      },
      { say: 'Now page faults. A memory read takes about 100 nanoseconds.' },
      { say: 'A page fault that reads from an SSD costs tens of microseconds. From a spinning hard disk, about 8 milliseconds.' },
      {
        say: 'Put a hard disk’s fault into the same formula. Even one fault in a thousand accesses is a disaster.',
        board: {
          title: 'One fault in a thousand',
          lines: [
            'Memory 100 ns · fault 8 ms = 8,000,000 ns',
            'EAT = 0.999 × 100 + 0.001 × 8,000,000',
            '= 99.9 + 8,000 ≈ 8,100 ns',
            'About 80 times slower than no faults',
            'Too many faults and the machine thrashes',
          ],
        },
      },
      { say: 'Thrashing is when the processes’ working sets do not fit in RAM. The OS spends its time paging, the disk light stays on, and nothing gets done.' },
      { say: 'One more surprise. With FIFO replacement, giving a program more frames can cause more faults. It is called Belady’s anomaly. LRU never does that.' },
      {
        check: {
          ask: 'A machine thrashes. Which change actually helps?',
          replies: [
            'A faster processor',
            'Running fewer programs at once, or adding RAM',
            'A smaller TLB',
            'Bigger time slices',
          ],
          right: 1,
          why: 'Thrashing means the working sets do not fit in memory. Fewer processes or more RAM lets them fit. A faster CPU just waits on the disk faster.',
        },
      },
      {
        code: {
          title: 'Belady’s anomaly',
          kind: 'js',
          prompt: 'Write `fifoFaults(refs, frames)`: the number of page faults when the pages in `refs` are touched in order, with `frames` frames and FIFO replacement (evict the page that came in first). Then see what one more frame does.',
          starter: `function fifoFaults(refs, frames) {
  return 0;
}

const refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
console.log(fifoFaults(refs, 3));
console.log(fifoFaults(refs, 4));`,
          tests: [
            { name: 'three frames give 9 faults, four give 10', logs: ['9', '10'] },
            { name: 'the same page again is one fault', run: 'fifoFaults([1, 1, 1], 1)', expect: 1 },
            { name: 'enough frames: one fault per page', run: 'fifoFaults([1, 2, 3, 1, 2, 3], 3)', expect: 3 },
            { name: 'one frame faults on every change', run: 'fifoFaults([1, 2, 1, 2], 1)', expect: 4 },
          ],
          hints: [
            'Keep the pages in memory in an array, oldest first. A page already in it is a hit: skip it.',
            'On a miss, count a fault. If the array is full, remove its first element with shift(). Then push the new page.',
            'for (const p of refs) { if (mem.includes(p)) continue; faults++; if (mem.length === frames) mem.shift(); mem.push(p); }',
          ],
          solution: `function fifoFaults(refs, frames) {
  const mem = [];
  let faults = 0;
  for (const p of refs) {
    if (mem.includes(p)) continue;
    faults++;
    if (mem.length === frames) mem.shift();
    mem.push(p);
  }
  return faults;
}

const refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
console.log(fifoFaults(refs, 3));
console.log(fifoFaults(refs, 4));`,
          after: 'Nine with three frames, ten with four. More memory, more faults. That is why real systems approximate LRU instead.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a computer with too little RAM slow down so much more than a little?',
          look: ['page fault', 'disk', 'thrash', 'slower'],
          model: 'When the working sets do not fit, pages are thrown out and soon needed again. Each fault waits on the disk, thousands of times slower than RAM, so the machine spends its time paging.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: tables have levels to save space, the TLB hides their cost, and page faults must stay very rare.' },
    ],
    recap: [
      'A flat 32-bit page table is 4 MB a process; multi-level tables store only the parts in use.',
      'The TLB caches translations. EAT = hit rate × hit cost + miss rate × miss cost.',
      'A hard disk fault is about 80,000 times a memory read, so one in a thousand makes memory about 80 times slower.',
      'Thrashing is too little RAM for the working sets. FIFO can fault more with more frames; LRU cannot.',
    ],
    words: [
      { term: 'TLB', means: 'translation lookaside buffer: a small cache of recent address translations' },
      { term: 'multi-level page table', means: 'a page table split into levels so unused regions need no entries' },
      { term: 'effective access time', means: 'the average cost of a memory access counting hits and misses' },
      { term: 'thrashing', means: 'a system spending its time paging because the working sets do not fit in RAM' },
      { term: 'working set', means: 'the pages a process is using in a stretch of time' },
      { term: 'Belady’s anomaly', means: 'FIFO giving more page faults with more frames' },
      { term: 'huge page', means: 'a larger page, often 2 MB, that lets one TLB entry cover more memory' },
    ],
    homework: {
      deed: 'Measure page faults and memory pressure on your own computer',
      how: 'Linux or WSL: run vmstat 1 for a minute and note the si and so columns (swap in and out), then run /usr/bin/time -v on a command and write down its major and minor page faults. Mac: open Activity Monitor’s Memory tab and note Memory Pressure, Swap Used and Page Ins. Windows: Task Manager, Performance, Memory: note Committed and the paged pool. Open many browser tabs and record what changes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cpe303-8',
    title: 'File Systems in Practice: Permissions, Space and Links',
    minutes: 13,
    goals: [
      'Turn rwx permissions into octal and back, and predict a umask',
      'Find what is using disk space, including deleted files still held open',
      'Tell hard links from symbolic links, and say what a journal protects',
    ],
    steps: [
      {
        say: 'Lesson 4 showed how a file system stores files. Today you work it the way a developer does every week: permissions, space, links.',
        board: {
          title: 'CPE 303 · Lesson 8: File systems in practice',
          lines: [
            'Permissions in octal: chmod 640',
            'The umask: what new files get',
            'Where did the disk space go?',
            'Hard links, symbolic links, the journal',
          ],
        },
      },
      {
        say: 'Each group of rwx is three bits: r is 4, w is 2, x is 1. Add them for one digit. Three digits: owner, group, everyone else.',
        board: {
          title: 'Permissions as octal',
          lines: [
            'rwx = 4 + 2 + 1 = 7 · r-x = 5 · rw- = 6 · r-- = 4',
            'rw-r--r-- = 644: a normal file',
            'rwxr-xr-x = 755: a program or a folder',
            'rw------- = 600: a private key',
            'chmod 640 notes.txt sets rw-r-----',
          ],
        },
      },
      {
        solve: {
          title: 'Permissions to octal',
          prompt: 'ls -l shows a script as `-rwxr-x---`. Skip the first character (the file type). What three-digit octal number would chmod need to set exactly these permissions?',
          answer: 750,
          hints: [
            'Split rwxr-x--- into rwx, r-x and ---.',
            'r = 4, w = 2, x = 1. rwx is 7, r-x is 5, --- is 0.',
          ],
          solution: 'Owner rwx = 4 + 2 + 1 = 7. Group r-x = 4 + 1 = 5. Others --- = 0. So chmod 750: the owner can do anything, the group can read and run it, everyone else nothing.',
        },
      },
      { say: 'Read the digits back the other way too. 600 is rw-------: only the owner may read or write. SSH refuses a private key that others can read.' },
      { say: 'On a folder, x means you may pass through it to reach what is inside, and r means you may list it. A folder with r but no x is close to useless.' },
      { say: 'New files do not start with 777. A program asks for 666 for files or 777 for folders, and the umask takes bits away. A umask of 022 gives 644 and 755.' },
      {
        solve: {
          title: 'Predict the umask',
          prompt: 'Your umask is 027. A program creates a new file asking for 666 (rw-rw-rw-). The umask removes its bits from that. What octal permissions does the file get?',
          answer: 640,
          hints: [
            'The umask digit says which bits to remove: 0 removes none, 2 removes w, 7 removes rwx.',
            'Owner 6 − nothing = 6. Group 6 with w removed = 4. Others 6 with everything removed = 0.',
          ],
          solution: 'Owner keeps rw- (6). Group loses w: r-- (4). Others lose everything: --- (0). The file gets 640. Strictly it is 666 AND NOT 027, which here is the same.',
          after: 'A umask of 027 is a common choice on shared servers: your group can read, strangers cannot.',
        },
      },
      {
        check: {
          ask: 'A teammate says to fix a “permission denied” on a server with chmod -R 777. What do you say?',
          replies: [
            'Good idea, it always works',
            'No: grant the one user or group only the right it needs',
            'Use 000 instead',
            'Only run it at night',
          ],
          right: 1,
          why: '777 lets anyone write and run the files: an open door for mistakes and attacks. Find who needs which permission and grant only that. This is the principle of least privilege.',
        },
      },
      {
        say: 'Disk full? Two commands. df -h shows how full each file system is. du -sh * in a folder shows what each item in it uses.',
        board: {
          title: 'Where did the space go? (Linux, Mac)',
          lines: [
            'df -h: free space per file system',
            'df -i: free inodes; you can run out of these too',
            'du -sh * | sort -h: biggest items, last',
            'lsof +L1: deleted files still held open (Linux)',
          ],
        },
      },
      { say: 'The strangest case: you delete a giant log, and df shows no space freed.' },
      { say: 'A program still has it open. Its link count is 0, but the inode and its blocks live on until the program closes it.' },
      {
        lab: {
          title: 'A deleted file that still takes space',
          at: 1,
          intro: 'Come to the logic bench. Dalia’s little disk has sixteen blocks. A logger program has log.txt open and is writing to it.',
          steps: [
            {
              do: 'Let the logger fill ten blocks',
              see: 'Ten block lamps glow. The inode table shows log.txt’s inode, link count 1, and an “open by 1 process” lamp beside it.',
            },
            {
              do: 'Run rm log.txt',
              see: 'The name vanishes from the directory and the link count drops to 0. The ten block lamps stay lit, and the “open” lamp is still on.',
            },
            {
              do: 'Count the free blocks',
              ask: 'How many of the sixteen blocks are free right now?',
              replies: ['Sixteen: the file is gone', 'Six: the blocks are still held', 'Ten'],
              right: 1,
              why: 'The inode and its blocks are freed only when the link count is 0 and no process has the file open. The logger still does, so six are free.',
            },
            {
              do: 'Restart the logger',
              see: 'The old process closes the file. The inode is freed and all ten block lamps go dark at once. Sixteen free.',
            },
          ],
          record: 'In your own words: why did deleting the log not free the space at first?',
          after: 'On a real server, lsof +L1 lists such files. Restart the program that holds them, or better, use log rotation that tells it to reopen.',
        },
      },
      {
        say: 'Two kinds of link. A hard link is a second name for the same inode. A symbolic link is a tiny file holding a path to another name.',
        board: {
          title: 'Hard link or symbolic link?',
          lines: [
            'ln a b: hard link, same inode, same file system only',
            'ln -s a b: symlink, stores the path “a”',
            'Delete a: hard link b still works',
            'Delete a: symlink b now dangles, pointing at nothing',
          ],
        },
      },
      { say: 'Run ls -l and a symlink shows an arrow: b -> a. Run ls -li and two hard links show the same inode number.' },
      { say: 'Symlinks can cross file systems and point at folders. Hard links cannot. Tools like npm and Homebrew use symlinks all the time.' },
      { say: 'And the journal. On Linux, ext4’s default mode journals the metadata, and writes data blocks before the metadata that points at them is committed.' },
      {
        check: {
          ask: 'After a power cut, an ext4 disk mounts in a second instead of a long check. Why?',
          replies: [
            'The disk was not really used',
            'The journal says which updates were in progress, so only those are replayed or discarded',
            'Linux skips checks to save time and hopes',
            'The data was all in RAM',
          ],
          right: 1,
          why: 'With a journal, recovery reads a short log of intended changes instead of scanning every inode and block. The old way, a full fsck, could take hours on a big disk.',
        },
      },
      {
        code: {
          title: 'rwx to octal',
          kind: 'js',
          prompt: 'Write `toOctal(perms)`, which takes nine characters like `"rwxr-x---"` and returns the octal string chmod would use, like `"750"`. Each group of three: r adds 4, w adds 2, x adds 1, a dash adds 0.',
          starter: `function toOctal(perms) {
  return "";
}

console.log(toOctal("rw-r--r--"));`,
          tests: [
            { name: 'rw-r--r-- logs 644', logs: ['644'] },
            { name: 'rwxr-x--- is 750', run: 'toOctal("rwxr-x---")', expect: '750' },
            { name: 'rwxrwxrwx is 777', run: 'toOctal("rwxrwxrwx")', expect: '777' },
            { name: 'nothing at all is 000', run: 'toOctal("---------")', expect: '000' },
            { name: 'write only for the group is 020', run: 'toOctal("----w----")', expect: '020' },
          ],
          hints: [
            'Loop over the three groups: characters 0–2, 3–5 and 6–8.',
            'For each group start a digit at 0. Add 4 if its first char is r, 2 if the second is w, 1 if the third is x.',
            'Build the answer with out += String(digit), and return out.',
          ],
          solution: `function toOctal(perms) {
  let out = "";
  for (let g = 0; g < 9; g += 3) {
    let digit = 0;
    if (perms[g] === "r") digit += 4;
    if (perms[g + 1] === "w") digit += 2;
    if (perms[g + 2] === "x") digit += 1;
    out += String(digit);
  }
  return out;
}

console.log(toOctal("rw-r--r--"));`,
          after: 'Now when you read ls -l, you can say the chmod number in your head.',
        },
      },
      {
        note: {
          prompt: 'Write the octal for the permissions of three real files on your computer: a document, a program and a private key or config file.',
          example: 'notes.txt rw-r--r-- = 644. /usr/bin/ls rwxr-xr-x = 755. ~/.ssh/id_ed25519 rw------- = 600.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: read permissions as numbers, give only what is needed, and when space vanishes, ask who still holds the file.' },
    ],
    recap: [
      'r = 4, w = 2, x = 1; three digits for owner, group and others. 644 for files, 755 for programs, 600 for secrets.',
      'The umask removes bits from what a program asks for: 022 gives 644 files, 027 gives 640.',
      'df -h and du -sh find the space; df -i finds the inodes; a deleted file held open keeps its blocks.',
      'A hard link is another name for an inode; a symlink stores a path and can dangle. A journal makes recovery fast.',
    ],
    words: [
      { term: 'octal permissions', means: 'rwx bits written as three digits, like 644 or 755' },
      { term: 'umask', means: 'the permission bits removed from every new file and folder' },
      { term: 'symbolic link', means: 'a small file that holds the path of another file' },
      { term: 'dangling link', means: 'a symbolic link whose target no longer exists' },
      { term: 'least privilege', means: 'giving each user or program only the access it needs' },
      { term: 'fsck', means: 'the file system checker that repairs a disk after a crash' },
    ],
    homework: {
      deed: 'Audit permissions and disk space in your own home folder',
      how: 'On Mac, Linux or WSL: run umask, then ls -l in your home folder and write the octal for five files. Run ls -l ~/.ssh if it exists and check private keys are 600. Run df -h and du -sh ~/* | sort -h and list your three biggest folders. Make a symlink with ln -s, delete its target, and see it dangle. Change nothing outside your own files.',
      link: 'https://man7.org/linux/man-pages/man1/chmod.1.html',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cpe303-9',
    title: 'On the Job: “The Server Is Slow”',
    minutes: 14,
    goals: [
      'Read load average, CPU, iowait and memory with the standard Linux tools',
      'Tell a CPU-bound slowdown from an I/O-bound one',
      'Report what you found, and what you will do next, to the person who asked',
    ],
    steps: [
      {
        say: 'Unit 3 is the work itself. Here is a message you will get in your first year: “The app server has been slow since lunch. Can you look?”',
        board: {
          title: 'CPE 303 · Lesson 9: The server is slow',
          lines: [
            'The case: a Linux app server, slow since lunch',
            'Measure before you touch anything',
            'CPU-bound or waiting on I/O?',
            'Tell your manager what you found',
          ],
        },
      },
      { say: 'Rule one: measure before you change anything. Restarting things at random may hide the cause until it comes back at a worse hour.' },
      { say: 'Rule two: ask what changed: a deploy, a new job, a traffic spike. Most problems start with a change, and the deploy log often says which.' },
      {
        say: 'Your first command is uptime. It shows three load averages, over the last 1, 5 and 15 minutes.',
        board: {
          title: 'uptime',
          code: `$ uptime
 13:52:07 up 41 days,
 load average: 7.82, 7.40, 3.10`,
        },
      },
      { say: 'On Linux, load counts tasks that are running or ready, plus tasks stuck waiting on the disk. Compare it to the number of cores: nproc tells you.' },
      { say: 'Here, 7.8 on a 4-core machine is about two tasks for every core. And 3.1 fifteen minutes ago, so it rose recently. Something started.' },
      {
        solve: {
          title: 'Load per core',
          prompt: 'uptime on a server shows a 1-minute load average of 6.0. nproc says it has 4 cores. What is the load per core?',
          answer: 1.5,
          unit: 'tasks per core',
          hints: [
            'Divide the load by the number of cores.',
            '6.0 ÷ 4.',
          ],
          solution: '6.0 ÷ 4 = 1.5. On average one and a half tasks are running, ready or stuck on the disk for each core, so about a third of them are waiting at any moment. Under 1.0 per core, there is usually room.',
          after: 'A number per core is worth more than the raw load. Load 6 is a calm 16-core machine and a busy 4-core one.',
        },
      },
      {
        say: 'Next, top or htop. The header splits CPU time. us is your programs, sy the kernel, id idle, and wa: idle while waiting on the disk.',
        board: {
          title: 'top, the CPU line',
          code: `%Cpu(s): 18.0 us,  6.1 sy,  0.0 ni,
          14.2 id, 61.3 wa,  0.4 si`,
        },
      },
      { say: 'Low us, high wa. The processor is mostly waiting for the disk. The load is high because tasks are blocked on I/O, not because the CPU is busy.' },
      {
        check: {
          ask: 'Load is high, but top shows 15% user CPU and 60% iowait. What kind of problem is this most likely to be?',
          replies: [
            'The CPU is too slow',
            'I/O-bound: tasks are waiting on the disk',
            'A memory leak in the kernel',
            'The network cable is unplugged',
          ],
          right: 1,
          why: 'High iowait with little user time means tasks spend their time blocked on storage. A faster CPU would not help. Find who is doing the I/O.',
        },
      },
      {
        say: 'Then find who. These are the standard tools on any Linux box. iostat and iotop may need installing; vmstat and ps are almost always there.',
        board: {
          title: 'Who is doing it?',
          lines: [
            'vmstat 1: r = ready to run, b = blocked on I/O',
            'iostat -x 1: each disk’s %util and await',
            'ps aux --sort=-%cpu | head: top CPU users',
            'sudo iotop: top disk users, live',
            'free -h: memory and swap',
          ],
        },
      },
      { say: 'In this case iotop shows a report job reading the whole orders table. Someone moved its schedule from 2 a.m. to noon last week. There is the change.' },
      { say: 'What now? Not kill -9. Finance needs that report. On a server you do not own outright, you change only what is agreed with the people who run it.' },
      { say: 'A gentle fix: lower the job’s priority. nice for the CPU and ionice for the disk let customer requests go first. Then move the schedule back for good.' },
      {
        check: {
          ask: 'You are sure the report job is the cause. What do you do before stopping it?',
          replies: [
            'Nothing: stop it now and explain later',
            'Tell the owner and your manager, and agree on the change',
            'Reboot the server to be safe',
            'Delete the job’s files',
          ],
          right: 1,
          why: 'In production you agree changes with the people affected, and say what you will do, so nobody is surprised. Many teams have a written change process for exactly this.',
        },
      },
      {
        code: {
          title: 'A status update to your manager',
          kind: 'write',
          prompt: 'Write a short message to your manager, Priya, about the slow server: what you measured (with numbers), the likely cause, what you will do next and when you will update her.',
          starter: '',
          tests: [
            { name: '70 to 170 words', words: [70, 170] },
            { name: 'a greeting, a body and a sign-off: 3 to 6 paragraphs', paragraphs: [3, 6] },
            { name: 'gives the load average', uses: 'load', flags: 'i' },
            { name: 'names a likely cause', uses: '\\b(cause|because|due to)\\b', flags: 'i' },
            { name: 'says what happens next', uses: '\\b(next|will)\\b', flags: 'i' },
            { name: 'has at least two numbers', count: '\\d+', min: 2 },
          ],
          hints: [
            'Lead with the facts: when it started, the load average, the CPU and iowait numbers.',
            'Then the cause, the fix you propose, whose approval you need, and a time for the next update. Keep each part to two or three sentences.',
          ],
          solution: `Hi Priya,

Quick update on the slow app server. Since about 12:40 the load average has been near 7.8 on a 4-core machine, but user CPU is only 18%. Most of the load is tasks waiting on the disk: iowait is about 60%. The likely cause is the nightly report job, which was moved to noon last week and is reading the whole orders table.

Next, I will lower the job’s priority with nice and ionice so customer requests come first. I am not stopping it, because finance needs the report. I will send another update by 2:30 with the new numbers, and I suggest we move the job back to 2 a.m.

Thanks,
Sam`,
          review: 'Numbers, not adjectives; the cause stated with how sure he is; what he will and will not do; and a time for the next update.',
          after: 'Short, with numbers, and with a next step and a time. Managers forward messages like that.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why can a server have a high load average while its CPU is mostly idle?',
          look: ['load', 'disk', 'waiting', 'iowait'],
          model: 'On Linux the load counts tasks blocked on the disk as well as those that want the CPU. If many are stuck waiting for I/O, the load is high while the CPU sits idle in iowait.',
        },
      },
      { say: 'Today in one line: measure, ask what changed, find who is busy, agree the fix, and tell people with numbers.' },
    ],
    recap: [
      'Measure first and ask what changed. Load average over cores says how crowded the CPU queue is.',
      'top’s us, sy, id and wa tell CPU-bound from I/O-bound; vmstat, iostat, iotop and ps find who is busy.',
      'In production, agree changes with their owners; nice and ionice are gentle fixes.',
      'Report with numbers, the likely cause, the next step and when you will update.',
    ],
    words: [
      { term: 'load average', means: 'the average number of tasks running, ready or blocked on disk, over 1, 5 and 15 minutes' },
      { term: 'iowait', means: 'CPU time spent idle while tasks wait for storage' },
      { term: 'CPU-bound', means: 'limited by processor speed: the CPU is busy the whole time' },
      { term: 'I/O-bound', means: 'limited by waiting on storage or the network' },
      { term: 'ionice', means: 'a Linux command that sets a process’s disk priority' },
      { term: 'production', means: 'the live system real customers are using' },
      { term: 'change management', means: 'a team’s agreed process for approving and recording changes to live systems' },
    ],
    homework: {
      deed: 'Diagnose your own computer under load and write it up',
      how: 'On Linux or WSL run uptime, nproc and vmstat 1 for 30 seconds while idle; then start something heavy (a big download, a video export, a compile) and run them again. Mac: use uptime and Activity Monitor. Windows: Task Manager’s CPU and Disk columns. Write a five-line status update, as in class: what you measured, numbers, whether it was CPU- or I/O-bound, and why.',
      link: 'https://man7.org/linux/man-pages/man8/vmstat.8.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cpe303-10',
    title: 'On the Job: The Seat Sold Twice',
    minutes: 14,
    goals: [
      'Find a check-then-act race in real service code, even in single-threaded Node',
      'Fix it with an atomic operation in the database instead of a check in the app',
      'Write a blameless incident summary with a cause and actions',
    ],
    steps: [
      {
        say: 'Today’s case: a ticket site sold seat 14C twice for the same concert. Two customers, one seat, both charged. Your team lead asks you to find out why.',
        board: {
          title: 'CPE 303 · Lesson 10: The seat sold twice',
          lines: [
            'The case: one seat, two buyers',
            'A check-then-act race',
            'Fix it where the data lives: the database',
            'The incident summary, without blame',
          ],
        },
      },
      {
        say: 'Here is the handler, in Node. It reads fine. Look at what happens at each await.',
        board: {
          title: 'The booking handler',
          code: `async function book(seatId, user) {
  const seat = await db.getSeat(seatId);
  if (seat.owner === null) {          // check
    await charge(user);
    await db.setOwner(seatId, user);  // act
    return "booked";
  }
  return "taken";
}`,
        },
      },
      { say: 'Node runs one thread, but each await gives the event loop to another request. Between the check and the act, a second booking can slip in.' },
      { say: 'And the site runs eight copies of this server behind a load balancer. So two requests can truly run at the same moment on different machines.' },
      {
        say: 'Here is the unlucky timeline. It is lesson 2’s lost update, wearing a web server.',
        board: {
          title: 'Two requests for 14C',
          lines: [
            'Ana: getSeat → owner null',
            'Ben: getSeat → owner null',
            'Ana: charge, setOwner(Ana)',
            'Ben: charge, setOwner(Ben)  ← overwrites Ana',
            'Both charged. Ben holds the seat.',
          ],
        },
      },
      {
        check: {
          ask: 'A colleague suggests wrapping the handler in a mutex inside the Node process. Why is that not enough here?',
          replies: [
            'Mutexes do not exist in JavaScript',
            'Eight server copies run separately; a lock in one does not stop the others',
            'It would make booking too fast',
            'The database already locks everything',
          ],
          right: 1,
          why: 'A lock in memory guards only one process. The other seven servers never see it. The one place all requests share is the database, so the fix belongs there.',
        },
      },
      { say: 'The fix is to make check and act one step the database does atomically. Ask it to set the owner only if there is none, and see how many rows changed.' },
      {
        say: 'One SQL statement. If another request won, zero rows change, and you answer “taken” and charge nobody.',
        board: {
          title: 'Check and act in one step',
          code: `UPDATE seats SET owner = $1
 WHERE id = $2 AND owner IS NULL;
-- 1 row changed: it is yours
-- 0 rows changed: someone beat you`,
        },
      },
      { say: 'Notice the order changed too. Claim the seat first, then charge. If the charge fails, release the seat. Never take money for a seat you do not hold.' },
      { say: 'Other tools do the same job: a unique constraint on seat and concert, or a transaction with SELECT … FOR UPDATE that locks the row until you commit.' },
      {
        code: {
          title: 'Claim a seat atomically',
          kind: 'js',
          prompt: '`seats` is an object of seat ids to owners (`null` when free). Write `claimSeat(seats, id, user)` that works like the SQL above: if the seat exists and is free, give it to `user` and return 1 (one row changed); otherwise change nothing and return 0.',
          starter: `function claimSeat(seats, id, user) {
  seats[id] = user;
  return 1;
}

const seats = { "14C": null, "14D": null };
console.log(claimSeat(seats, "14C", "Ana"));
console.log(claimSeat(seats, "14C", "Ben"));
console.log(seats["14C"]);`,
          tests: [
            { name: 'Ana gets 1, Ben gets 0, and Ana keeps the seat', logs: ['1', '0', 'Ana'] },
            { name: 'a free seat is claimed', run: '(() => { const s = { A1: null }; return [claimSeat(s, "A1", "Cy"), s.A1]; })()', expect: [1, 'Cy'] },
            { name: 'an unknown seat changes nothing', run: '(() => { const s = { A1: null }; return [claimSeat(s, "Z9", "Cy"), Object.keys(s).length]; })()', expect: [0, 1] },
            { name: 'a taken seat stays with its owner', run: '(() => { const s = { A1: "Di" }; claimSeat(s, "A1", "Ed"); return s.A1; })()', expect: 'Di' },
          ],
          hints: [
            'First check the seat is a key of the object and its owner is null — both in one condition.',
            'Use `id in seats && seats[id] === null`. Only then assign and return 1. Otherwise return 0.',
          ],
          solution: `function claimSeat(seats, id, user) {
  if (id in seats && seats[id] === null) {
    seats[id] = user;
    return 1;
  }
  return 0;
}

const seats = { "14C": null, "14D": null };
console.log(claimSeat(seats, "14C", "Ana"));
console.log(claimSeat(seats, "14C", "Ben"));
console.log(seats["14C"]);`,
          after: 'In JavaScript that is atomic only because nothing awaits inside it. In a real service the database makes the same promise across every server.',
        },
      },
      {
        solve: {
          title: 'The price of one big lock',
          prompt: 'Another team “fixed” a similar bug with one global lock around every booking. Each booking holds the lock for 2 ms. At most how many bookings per second can the whole site now handle?',
          answer: 500,
          unit: 'bookings per second',
          hints: [
            'Only one booking can hold the lock at a time, so they go through one after another.',
            'One second is 1,000 ms. How many 2 ms bookings fit?',
          ],
          solution: 'A single lock lets one booking through at a time. 1,000 ms ÷ 2 ms = 500 bookings a second, however many servers you add. The row-level fix locks only one seat, so different seats book in parallel.',
          after: 'Correct but slow is still a bug when tickets go on sale. Lock the smallest thing that keeps the data right.',
        },
      },
      { say: 'How do you catch races before customers do? Load tests that fire many requests at one seat at the same moment.' },
      { say: 'For C, C++ and Go there are race detectors: compile with -fsanitize=thread, or run go test -race. They watch shared memory as the program runs.' },
      {
        check: {
          ask: 'Your race fix passes the unit tests, which book one seat at a time. What test would actually show the race is gone?',
          replies: [
            'Run the same unit tests again',
            'Fire many bookings for one seat at once and check exactly one succeeds',
            'Read the code twice',
            'Test on a slower computer',
          ],
          right: 1,
          why: 'A race needs overlap. A test that books one at a time can never show it. Send many at once, many times, and assert exactly one booking and one charge.',
        },
      },
      {
        say: 'Then you write it up. Good teams write a blameless incident summary: what happened and why, not who to blame. People hide what they are punished for.',
        board: {
          title: 'An incident summary',
          lines: [
            'What happened, and who was affected',
            'Timeline, with times',
            'Root cause, in plain words',
            'What we fixed, and what we will do next',
            'No blame: the system let it happen',
          ],
        },
      },
      {
        code: {
          title: 'A blameless incident summary',
          kind: 'write',
          prompt: 'Write a short incident summary of the double-sold seat for your team: what happened, the root cause, the fix, and one action to stop it happening again. Blame no person.',
          starter: '',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'says what happened to the seat', uses: 'seat', flags: 'i' },
            { name: 'names the root cause', uses: '\\b(race|check|at the same time|cause)\\b', flags: 'i' },
            { name: 'names the fix', uses: '\\b(atomic|UPDATE|unique|transaction|database)\\b', flags: 'i' },
            { name: 'names a test or action for the future', uses: '\\b(test|action|will)\\b', flags: 'i' },
            { name: 'blames no one', lacks: '\\b(careless|stupid|lazy|his fault|her fault|should have known)\\b', flags: 'i' },
          ],
          hints: [
            'Four short parts: what happened (and to whom), why, what we changed, what we will do next.',
            'Write about the code and the process, not the person: “the handler checked and then wrote in two steps”, not “Tom forgot”.',
          ],
          solution: `Incident: seat 14C sold twice

On Friday at 19:02 two customers bought seat 14C for the same concert within a second of each other. Both were charged; one now holds the seat. We refunded the second customer and offered a seat of equal value.

Root cause: the booking handler checked that the seat was free and then wrote the new owner in two separate steps. Two requests on different servers both passed the check before either wrote. This is a race condition.

Fix: the claim is now one atomic UPDATE in the database that only sets the owner when it is empty, and we charge only after the claim succeeds.

Next: we will add a load test that sends fifty requests for one seat to every release.`,
          review: 'A clear timeline, the root cause in the system not a person, a fix that is real, and an action that would catch it next time.',
          after: 'That is the kind of summary that makes a team better instead of more careful to hide things.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how can single-threaded Node code still have a race condition?',
          look: ['await', 'between', 'other request', 'servers'],
          model: 'Each await hands control to the event loop, so another request can run between the check and the write. And many copies of the server run at once, so the requests also truly overlap.',
        },
      },
      { say: 'Today in one line: when check and act are two steps, someone can get between them, so make the place everyone shares do both at once.' },
    ],
    recap: [
      'Check-then-act across an await, or across servers, is a race even in single-threaded code.',
      'A lock in one process does not protect data shared by many. Make the database do check and act atomically.',
      'Claim first, then charge. One global lock is correct but caps throughput; lock the smallest thing.',
      'Catch races with load tests and race detectors; write blameless incident summaries.',
    ],
    words: [
      { term: 'check-then-act', means: 'testing a condition and acting on it in separate steps, which another task can get between' },
      { term: 'atomic operation', means: 'an operation that happens all at once, so nothing can see it half done' },
      { term: 'unique constraint', means: 'a database rule that refuses a second row with the same values' },
      { term: 'SELECT … FOR UPDATE', means: 'a SQL read that locks the rows it returns until the transaction ends' },
      { term: 'race detector', means: 'a tool that watches a running program for unprotected shared access' },
      { term: 'blameless postmortem', means: 'an incident write-up that looks for causes in the system, not people to blame' },
    ],
    homework: {
      deed: 'Find and fix a check-then-act race in code of your own',
      how: 'Write a short Node script with a shared object of 3 “seats” and an async book() that reads, awaits a 10 ms timer, then writes. Call it twice for the same seat with Promise.all and log that both succeed. Then fix it so the check and the write happen with no await between them, run it again, and save both outputs with a three-line summary of the cause.',
      link: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cpe303-11',
    title: 'On the Job: Killed for Memory',
    minutes: 14,
    goals: [
      'Read the signs of an out-of-memory kill: exit code 137, OOMKilled, the kernel log',
      'Tell a memory leak from a limit set too low, using a graph over time',
      'Set a memory limit from measurements, and explain the choice',
    ],
    steps: [
      {
        say: 'Today’s case: a web service in a container keeps restarting, about every two hours. The dashboard says “OOMKilled”. Your lead asks you to fix it.',
        board: {
          title: 'CPE 303 · Lesson 11: Killed for memory',
          lines: [
            'The case: a container restarting every two hours',
            'Out of memory: who killed it, and why',
            'A leak or a limit too low?',
            'Set the limit from measurements',
          ],
        },
      },
      { say: 'Containers rest on a Linux feature called cgroups. A cgroup can cap how much memory a group of processes may use. That cap is the container’s limit.' },
      { say: 'When a cgroup goes over its limit and nothing can be freed, the kernel’s OOM killer steps in.' },
      {
        say: 'It ends a process in that group with SIGKILL, signal 9. No warning and no cleanup: the program never gets to save or log a word.',
        board: {
          title: 'What the OOM killer does',
          lines: [
            'The cgroup is over its memory limit',
            'The kernel cannot reclaim enough',
            'It picks a process and sends SIGKILL (9)',
            'The container restarts; logs end mid-line',
          ],
        },
      },
      {
        say: 'Here is how it shows up. These are the clues to look for, by name.',
        board: {
          title: 'Signs of an out-of-memory kill',
          lines: [
            'Exit code 137 = 128 + 9: killed by SIGKILL',
            'Kubernetes: kubectl describe pod → OOMKilled',
            'Docker: docker inspect → "OOMKilled": true',
            'Kernel log (dmesg): “Out of memory: Killed process”',
          ],
        },
      },
      {
        check: {
          ask: 'A process exits with code 143. Using the same rule as 137, which signal ended it?',
          replies: ['9, SIGKILL', '15, SIGTERM', '2, SIGINT', '11, SIGSEGV'],
          right: 1,
          why: '143 − 128 = 15, SIGTERM: a polite request to stop, which a program can catch to clean up. 137 is SIGKILL, which cannot be caught, and is what the OOM killer sends.',
        },
      },
      { say: 'Two numbers: RSS, resident set size, is the RAM a process really holds. VSZ is its whole virtual address space, mostly untouched. Watch RSS.' },
      { say: 'Now the real question: is this a leak, or is the limit just too low for honest work? A graph of memory over time answers it.' },
      {
        lab: {
          title: 'Reading a memory graph',
          at: 0,
          intro: 'Come to the demonstration table. Two paper charts from a recorder: memory of the service over six hours, one before a deploy and one after.',
          steps: [
            {
              do: 'Read the chart from before the deploy',
              see: 'Memory rises with the morning traffic to about 300 MB, falls back to 220 MB at lunch when traffic drops, and rises again. A sawtooth that follows the load.',
            },
            {
              do: 'Read the chart from after the deploy',
              see: 'A straight climb from 200 MB, about 3 MB a minute, through quiet hours and busy ones. It never falls. At 512 MB the line drops to zero and starts again.',
            },
            {
              do: 'Compare the two',
              ask: 'Which explains the restarts?',
              replies: ['A leak added in the deploy', 'The limit was always too low', 'Too much traffic'],
              right: 0,
              why: 'Memory that only grows, even when the traffic falls, is held and never freed: a leak. Before the deploy the same limit was fine. Raising it would only make the restarts rarer.',
            },
          ],
          record: 'In your own words: how does a leak look different from a busy service on a graph of memory?',
          after: 'Raising the limit hides a leak; it does not fix it. Find what is being kept.',
        },
      },
      {
        solve: {
          title: 'When will it die?',
          prompt: 'After a restart the service uses 200 MB. It leaks a steady 3 MB a minute. The container’s limit is 512 MB. How many minutes after a restart is it killed?',
          answer: 104,
          unit: 'minutes',
          hints: [
            'How much room is there between where it starts and the limit?',
            '512 − 200 = 312 MB of room, used at 3 MB a minute.',
          ],
          solution: '512 − 200 = 312 MB of headroom. 312 ÷ 3 = 104 minutes, about an hour and three quarters, which matches “about every two hours” in the report.',
          after: 'A prediction that matches the symptom is good evidence you have the right cause.',
        },
      },
      { say: 'To find the leak in Node, take heap snapshots: run with --inspect, open Chrome DevTools, snapshot, wait, snapshot again, and compare what grew.' },
      { say: 'Here the diff shows a cache object holding every request’s user record, never emptied. Someone added it in the deploy to speed up lookups.' },
      { say: 'The fix is a bounded cache: a size limit with least-recently-used eviction, or a time to live. That is lesson 3’s LRU, used for something new.' },
      {
        say: 'Then set the limit from what you measured, not by guessing. Run a realistic load, note the peak, and add headroom.',
        board: {
          title: 'Choosing a memory limit',
          lines: [
            'Measure the peak under realistic load',
            'Add headroom, often 20–30%',
            'Request ≈ normal use; limit ≈ peak + headroom',
            'Alert before the limit, not after',
            'Write down why you chose the number',
          ],
        },
      },
      {
        solve: {
          title: 'Size the limit',
          prompt: 'After the fix, a load test peaks at 380 MB. Your team adds 25% headroom above the measured peak. What limit, in MB, do you set?',
          answer: 475,
          unit: 'MB',
          hints: [
            '25% of 380 is 380 × 0.25.',
            '380 + 95.',
          ],
          solution: '380 × 0.25 = 95 MB of headroom. 380 + 95 = 475 MB. Many teams then round to a tidy number like 480 or 512, and write the reason in the config’s comments.',
        },
      },
      {
        check: {
          ask: 'A teammate proposes doubling the limit to 1 GB and closing the ticket. What is the problem?',
          replies: [
            'Containers cannot use 1 GB',
            'If it leaks, it will still die, only less often, and it wastes memory meanwhile',
            'It is too cheap',
            'Nothing, that is the fix',
          ],
          right: 1,
          why: 'A leak grows without end, so any limit is reached in time; 1 GB just moves the restart to about five hours. Fix the leak, then size the limit from a measured peak.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask first when a service is killed for memory, in the order you would ask them.',
          example: '1. What was the exit code or reason? 2. Does memory climb steadily or follow the traffic? 3. What changed in the last deploy?',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: 137 means killed, a graph tells leak from load, and limits come from measurements plus room to spare.' },
    ],
    recap: [
      'A container’s memory limit is a cgroup limit; over it, the OOM killer sends SIGKILL. Exit code 137 = 128 + 9.',
      'Watch RSS, not VSZ. Memory that only climbs, even when traffic falls, is a leak.',
      'Raising the limit hides a leak. Find it with heap snapshots, then bound what grows.',
      'Set limits from a measured peak plus headroom, alert before the limit, and record why.',
    ],
    words: [
      { term: 'OOM killer', means: 'the Linux kernel’s way of freeing memory by killing a process when none is left' },
      { term: 'cgroup', means: 'a Linux control group that limits the CPU, memory or I/O a set of processes can use' },
      { term: 'SIGKILL', means: 'signal 9: ends a process at once; it cannot be caught' },
      { term: 'RSS', means: 'resident set size: the physical memory a process actually holds' },
      { term: 'memory leak', means: 'memory a program keeps holding after it no longer needs it' },
      { term: 'heap snapshot', means: 'a record of every object in a program’s memory at one moment' },
      { term: 'headroom', means: 'spare capacity left above the expected peak' },
    ],
    homework: {
      deed: 'Graph one program’s memory over 20 minutes and judge it',
      how: 'Pick a program you use, such as your browser. Every two minutes for 20 minutes, write down its memory from Task Manager, Activity Monitor, or ps -o rss= -p PID on Linux. Open and close a few tabs or files as you go. Draw the graph on paper or in a spreadsheet, then write two sentences: does it follow your use, or only climb? Kill nothing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cpe303-12',
    title: 'On the Job: Disk Full, Backups and Trust',
    minutes: 14,
    goals: [
      'Work a “disk full” alert from df to the cause, without deleting the wrong thing',
      'Explain the 3-2-1 backup rule and why a backup must be test-restored',
      'Use admin access ethically, and hand the work over in writing',
    ],
    steps: [
      {
        say: 'Last case of the unit. At 6 a.m. an alert fires: /var on a database server is 97% full. You are on call. What you delete here, you cannot undelete.',
        board: {
          title: 'CPE 303 · Lesson 12: Disk full',
          lines: [
            'The case: /var at 97% on a database server',
            'Find the space before you free it',
            'Backups: 3-2-1, and test the restore',
            'Admin power, used with care',
          ],
        },
      },
      { say: 'First, how much time do you have? Two df runs a few minutes apart tell you how fast it is filling. A slow leak is a morning job; a fast one is now.' },
      {
        say: 'Then walk down to the biggest thing. Lesson 8’s tools, in order, from the top of the full file system.',
        board: {
          title: 'From alert to cause',
          lines: [
            'df -h /var: how full, how big',
            'df -i /var: out of inodes instead?',
            'sudo du -xsh /var/* | sort -h: biggest folder last',
            'repeat inside the biggest folder',
            'sudo lsof +L1: deleted files still open',
          ],
        },
      },
      { say: 'Here du leads you to /var/log/app: 31 GB of logs. The app writes one file a day and nothing ever removes the old ones. Log rotation was never set up.' },
      { say: 'Do not touch the database’s own files to make room. Deleting one, even an old-looking one, can corrupt it. Ask its owner, or read its docs.' },
      {
        check: {
          ask: 'The disk is 97% full and you find a 20 GB folder called /var/lib/postgresql. What do you do?',
          replies: [
            'Delete the oldest files in it',
            'Leave it: those are the database’s data. Free space elsewhere and ask the owner',
            'Compress it in place',
            'Move it to /tmp',
          ],
          right: 1,
          why: 'That folder is the live database. Deleting or moving its files can destroy data. Database space is managed through the database itself, by people who own it.',
        },
      },
      {
        say: 'The fix for the logs is logrotate, the standard Linux tool. A small config: rotate daily, keep 14, compress the old ones.',
        board: {
          title: '/etc/logrotate.d/app',
          code: `/var/log/app/*.log {
    daily
    rotate 14
    compress
    missingok
    notifempty
}`,
        },
      },
      { say: 'Systems that log through systemd keep a journal too. journalctl --disk-usage shows its size, and journalctl --vacuum-size=500M trims it.' },
      {
        solve: {
          title: 'How long until it is full?',
          prompt: 'After the cleanup, /var has 40 GB free. The logs, kept forever, grew 2.5 GB a day. If rotation had not been set up, how many days until the disk is full again?',
          answer: 16,
          unit: 'days',
          hints: [
            'Divide the free space by the growth each day.',
            '40 ÷ 2.5.',
          ],
          solution: '40 GB ÷ 2.5 GB a day = 16 days. With 14 days of compressed logs kept, the log folder stops growing at a steady size, so the disk never fills from this again.',
          after: 'Always ask when the fix runs out, not just whether it works today.',
        },
      },
      { say: 'Now the scary thought: what if the disk had died instead? Then the only thing that matters is the backup. Most teams use the 3-2-1 rule.' },
      {
        say: 'And a rule underneath it: a backup you have never restored is a hope, not a backup. Test restores on a schedule.',
        board: {
          title: 'The 3-2-1 rule',
          lines: [
            '3 copies of the data',
            'on 2 different kinds of storage',
            '1 copy offsite, out of reach of the same disaster',
            'RAID is not a backup: it copies mistakes too',
            'Test a restore on a schedule',
          ],
        },
      },
      {
        check: {
          ask: 'A server has two mirrored disks (RAID 1). Someone deletes a table by mistake. Does the mirror save you?',
          replies: [
            'Yes, the second disk has a copy',
            'No: the mirror deletes it on both disks at once',
            'Only if you reboot quickly',
            'Yes, RAID keeps a history',
          ],
          right: 1,
          why: 'RAID protects against a disk failing, not against a bad command. Every change, mistakes included, is written to both disks. Only a separate backup goes back in time.',
        },
      },
      { say: 'One more thing on call means. sudo lets you read every user’s files and every customer’s data. Being able to is not permission to.' },
      { say: 'Look only at what the problem needs, log what you did, and never copy customer data to your own laptop. Laws apply: HIPAA in the U.S., GDPR in Europe.' },
      { say: 'Finally, the handoff. At nine the day shift takes over. They need to know what happened, what you did, what is still open, and where things stand.' },
      {
        code: {
          title: 'The on-call handoff',
          kind: 'write',
          prompt: 'Write the handoff note for the day shift: the alert, what you found and did (with numbers), what is still open, and what you recommend next.',
          starter: '',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'says what the alert was', uses: '\\b(alert|disk|full)\\b', flags: 'i' },
            { name: 'says what you did', uses: '\\b(I|we) (found|set|removed|added|deleted|compressed|ran)\\b', flags: 'i' },
            { name: 'says what is still open', uses: '\\b(open|still|remaining|not yet)\\b', flags: 'i' },
            { name: 'gives at least three numbers', count: '\\d+', min: 3 },
            { name: 'recommends a next step', uses: '\\b(recommend|suggest|next)\\b', flags: 'i' },
          ],
          hints: [
            'Use four short headings or paragraphs: Alert, Done, Still open, Next.',
            'Numbers make it trustworthy: the percentage full, the size freed, the days of logs kept, the time.',
          ],
          solution: `Alert: at 06:02, /var on db-2 reached 97% full.

Done: I found 31 GB of application logs in /var/log/app, never rotated. I compressed the logs older than 14 days and removed the ones older than 90, with the app team’s OK in the on-call channel. /var is now at 61%. We added a logrotate rule: daily, keep 14, compress.

Still open: the database files were not touched. Backups for db-2 have not had a test restore in 5 months.

Next: I recommend a test restore of last night’s backup this week, and an alert at 80% instead of 95% so we get more warning.`,
          review: 'Times and numbers, actions in the first person, an honest list of what is still open, and a concrete recommendation.',
          after: 'Anyone could pick that up at nine and carry on. That is the whole point of a handoff.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is a mirrored disk not a backup?',
          look: ['mirror', 'both', 'mistake', 'separate copy'],
          model: 'A mirror writes every change to both disks, a mistaken delete included. It saves you from a failed disk, but only a separate copy kept apart in time and place lets you go back.',
        },
      },
      { say: 'Today in one line: find the space before freeing it, back up three ways and test it, use your access only as the job needs, and write it down.' },
    ],
    recap: [
      'Work disk alerts from df to du to the cause; check inodes and deleted-but-open files too.',
      'Never free space by deleting a database’s own files. Fix log growth with logrotate or journal limits.',
      '3-2-1: three copies, two kinds of storage, one offsite. RAID is not a backup. Test restores.',
      'Admin access is a trust: look only at what the job needs, log it, and hand over in writing.',
    ],
    words: [
      { term: 'on call', means: 'being the person who answers alerts for a system during a shift' },
      { term: 'log rotation', means: 'renaming, compressing and finally deleting old logs on a schedule' },
      { term: 'logrotate', means: 'the standard Linux tool that rotates log files from small config files' },
      { term: '3-2-1 rule', means: 'three copies of data, on two kinds of storage, one kept offsite' },
      { term: 'RAID', means: 'several disks combined for speed or to survive a disk failure; not a backup' },
      { term: 'test restore', means: 'actually recovering data from a backup to prove it works' },
      { term: 'handoff', means: 'a written note passing ongoing work to the next person' },
    ],
    homework: {
      deed: 'Make a 3-2-1 backup plan for your own files and test one restore',
      how: 'List where your important files live today: laptop, phone, cloud. Count the copies, the kinds of storage, and whether one is offsite. Write a one-page plan that reaches 3-2-1 with what you have (an external drive, a free cloud tier). Then restore one real file from a backup to a new folder and check it opens. Note the date and the result.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cpe303-13',
    title: 'Your Project: Plan a Scheduler Simulator',
    minutes: 14,
    goals: [
      'Scope a small, finished project: a CPU scheduler simulator in Node',
      'Fix the input and output formats before writing the logic',
      'Work the test workload by hand, so the program has answers to match',
    ],
    steps: [
      {
        say: 'The last unit is yours. Over four lessons you will build one real program on your own computer, and keep it: a CPU scheduler simulator.',
        board: {
          title: 'CPE 303 · Lesson 13: Plan the project',
          lines: [
            'The project: a scheduler simulator in Node',
            'Small, finished, and yours to show',
            'Formats first: what goes in, what comes out',
            'Answers by hand before code',
          ],
        },
      },
      { say: 'Why this one? Scheduling is the heart of an OS, the program is small enough to finish, and an interviewer can follow it in two minutes.' },
      {
        say: 'Scope it tightly. A finished small thing beats a half-built big one every time. Here is the core, and here is what waits.',
        board: {
          title: 'Scope',
          lines: [
            'Core: read jobs, run FCFS and SJF, print results',
            'Results: a timeline and the average waiting time',
            'Stretch: round robin with a quantum',
            'Stretch: a context-switch cost',
            'Out of scope: a real OS, threads, a GUI',
          ],
        },
      },
      { say: 'Tools: Node from nodejs.org, an editor such as VS Code, and git.' },
      { say: 'Make a folder, run git init, and commit as you go. Your history of small, clear commits is part of what you show.' },
      {
        say: 'Fix the input format before any logic. One job a line: a name, its arrival time and its burst. A line starting with # is a comment.',
        board: {
          title: 'jobs.txt',
          code: `# name arrive burst
A 0 5
B 1 3
C 2 8
D 3 2`,
        },
      },
      { say: 'Fix the output too: for each algorithm, the timeline as “A 0–5, B 5–8 …”, each job’s wait, and the average. Plain text is fine for now.' },
      {
        check: {
          ask: 'Why decide the input and output formats before writing the scheduling code?',
          replies: [
            'Formats are the hardest part of the code',
            'Then every function and test agrees on what it takes and gives',
            'Node requires it',
            'It makes the program faster',
          ],
          right: 1,
          why: 'A fixed format is a contract. Your parser, your schedulers and your tests can be written and checked separately, because they all agree on the shape of the data.',
        },
      },
      {
        code: {
          title: 'Read the jobs file',
          kind: 'js',
          prompt: 'Write `parseJobs(text)`: it takes the contents of jobs.txt and returns an array of `{ name, arrive, burst }`, with the two times as numbers. Skip blank lines and lines that start with #.',
          starter: `function parseJobs(text) {
  return [];
}

const text = "# name arrive burst\\nA 0 5\\nB 1 3\\n";
console.log(parseJobs(text).length);`,
          tests: [
            { name: 'two jobs found in the sample', logs: ['2'] },
            { name: 'the fields are right, with numbers', run: 'parseJobs("A 0 5\\nB 1 3")', expect: [{ name: 'A', arrive: 0, burst: 5 }, { name: 'B', arrive: 1, burst: 3 }] },
            { name: 'comments and blank lines are skipped', run: 'parseJobs("# hi\\n\\nC 2 8\\n\\n").length', expect: 1 },
            { name: 'extra spaces are fine', run: 'parseJobs("  D   3  2  ")', expect: [{ name: 'D', arrive: 3, burst: 2 }] },
          ],
          hints: [
            'Split the text into lines with text.split("\\n"), and trim each one.',
            'Skip a line if it is empty or starts with "#". Otherwise split it on spaces: line.split(/\\s+/).',
            'Push { name: parts[0], arrive: Number(parts[1]), burst: Number(parts[2]) }.',
          ],
          solution: `function parseJobs(text) {
  const jobs = [];
  for (const raw of text.split("\\n")) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const parts = line.split(/\\s+/);
    jobs.push({ name: parts[0], arrive: Number(parts[1]), burst: Number(parts[2]) });
  }
  return jobs;
}

const text = "# name arrive burst\\nA 0 5\\nB 1 3\\n";
console.log(parseJobs(text).length);`,
          after: 'That is the first file of your project, done. In Node you read jobs.txt with fs.readFileSync and hand it to this.',
        },
      },
      { say: 'Now the habit from every good project: work the answers by hand first. Then your program has something to match, and you know when it is wrong.' },
      {
        say: 'First come, first served on our four jobs, with lesson 5’s formula. Waiting = start − arrival here, because nobody is interrupted.',
        board: {
          title: 'FCFS by hand',
          lines: [
            'A 0–5 · B 5–8 · C 8–16 · D 16–18',
            'Waits: A 0 · B 5 − 1 = 4 · C 8 − 2 = 6 · D 16 − 3 = ?',
            'Average = total ÷ 4',
          ],
        },
      },
      {
        solve: {
          title: 'The FCFS answer key',
          prompt: 'Jobs A (arrives 0, needs 5), B (1, 3), C (2, 8), D (3, 2), run first come, first served. What is the average waiting time?',
          answer: 5.75,
          unit: 'time units',
          hints: [
            'D starts at 16 and arrived at 3, so it waits 13.',
            'Add 0 + 4 + 6 + 13 and divide by 4.',
          ],
          solution: 'A 0–5, B 5–8, C 8–16, D 16–18. Waits: 0, 4, 6 and 13. Total 23, average 23 ÷ 4 = 5.75. Write it in your plan as the answer your FCFS must print.',
          after: 'Little D waited 13 behind big C. Your SJF should do better; work it out tonight.',
        },
      },
      {
        check: {
          ask: 'Your program prints 6.25 for FCFS. Your hand answer is 5.75. What do you do first?',
          replies: [
            'Change the hand answer to 6.25',
            'Check the hand working, then find where the program’s timeline differs',
            'Round both to 6',
            'Start again in another language',
          ],
          right: 1,
          why: 'Either could be wrong. Recheck your working, then print the program’s timeline and compare it stretch by stretch. The first place they differ is the bug.',
        },
      },
      {
        say: 'Put it all on one plan page. Anyone should be able to pick it up and know what done looks like.',
        board: {
          title: 'The plan page',
          lines: [
            'Goal: one sentence',
            'Input and output formats, with an example',
            'Core features, and stretch features',
            'Answers worked by hand for the test workload',
            'Milestones: parse, FCFS, SJF, tests, README',
          ],
        },
      },
      { say: 'Write the risks too. Ties between jobs, a gap where nothing has arrived, jobs listed out of order. Each will be a test in lesson 15.' },
      {
        note: {
          prompt: 'Write your project’s goal in one sentence, and the three things that will make it count as done.',
          example: 'A Node program that reads jobs from a file and compares FCFS and SJF. Done when: it parses the file, matches my hand answers, and has a README.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is your plan page and your repository, in real life. Next lesson you write the scheduler itself.' },
    ],
    recap: [
      'Scope small and finished: FCFS and SJF first; round robin and switch costs are stretch goals.',
      'Fix the input and output formats first, so each part can be written and checked on its own.',
      'Work the test workload by hand: FCFS on A, B, C, D averages 5.75. The program must match.',
      'A plan page has the goal, formats, features, hand answers, milestones and risks.',
    ],
    words: [
      { term: 'scope', means: 'how much a project tries to do; small and finished beats big and half done' },
      { term: 'stretch goal', means: 'a feature you add only once the core is finished' },
      { term: 'answer key', means: 'results worked out by hand to check a program against' },
      { term: 'repository', means: 'a project folder tracked by git, with its history of commits' },
      { term: 'milestone', means: 'a point in a project where one clear piece is finished' },
    ],
    homework: {
      deed: 'Set up your simulator repository and write its plan page',
      how: '1. Install Node and git if needed. 2. Make a folder, run git init, and add jobs.txt with the four jobs from class. 3. Write plan.md: the goal, the formats, core and stretch features, milestones, risks, and the FCFS and SJF averages worked by hand (FCFS is 5.75). 4. Add parseJobs in sim.js and commit with a clear message.',
      link: 'https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cpe303-14',
    title: 'Your Project: Build the Scheduler',
    minutes: 14,
    goals: [
      'Write FCFS with arrival times, including the idle gaps',
      'Write non-preemptive shortest-job-first, choosing only among jobs that have arrived',
      'Run the program on the test workload and compare it with the answer key',
    ],
    steps: [
      {
        say: 'Today you build it. Make it work, then make it right, then make it tidy. Commit each time it works, so you can always step back.',
        board: {
          title: 'CPE 303 · Lesson 14: Build the scheduler',
          lines: [
            'A clock that moves forward',
            'FCFS with arrivals and idle gaps',
            'SJF: only from jobs that have arrived',
            'Compare with the answer key',
          ],
        },
      },
      { say: 'Every scheduler you write has the same skeleton: a clock, a list of jobs still to run, and a rule for which one goes next.' },
      {
        say: 'FCFS first. Sort by arrival. For each job, it starts when the CPU is free or when it arrives, whichever is later.',
        board: {
          title: 'FCFS, the core',
          code: `const order = [...jobs].sort(
  (a, b) => a.arrive - b.arrive);
let clock = 0;
for (const j of order) {
  const start = Math.max(clock, j.arrive);
  clock = start + j.burst;
  // record j.name, start, clock
}`,
        },
      },
      { say: 'Math.max is the idle gap. If the next job arrives at 10 and the CPU is free at 7, the CPU sits idle from 7 to 10.' },
      { say: 'Forget the max, and jobs start before they exist. The tell-tale sign is a negative waiting time in your output.' },
      {
        check: {
          ask: 'The CPU finishes a job at time 7. The next job arrives at 10. When does it start?',
          replies: ['7', '10', '3', '17'],
          right: 1,
          why: 'It cannot start before it arrives. start = max(7, 10) = 10, and the CPU idles for 3. A start of 7 would give a negative wait, a sure sign of this bug.',
        },
      },
      {
        code: {
          title: 'FCFS with arrival times',
          kind: 'js',
          prompt: 'Write `fcfs(jobs)`. Each job is `{ name, arrive, burst }`. Return an array of `{ name, start, finish }` in the order they ran. Jobs may be listed out of order; a job never starts before it arrives.',
          starter: `function fcfs(jobs) {
  let clock = 0;
  return jobs.map((j) => {
    const start = clock;
    clock = start + j.burst;
    return { name: j.name, start, finish: clock };
  });
}

const w = [
  { name: "A", arrive: 0, burst: 5 }, { name: "B", arrive: 1, burst: 3 },
  { name: "C", arrive: 2, burst: 8 }, { name: "D", arrive: 3, burst: 2 },
];
console.log(fcfs(w).map((r) => r.finish).join(" "));`,
          tests: [
            { name: 'the workload finishes at 5 8 16 18', logs: ['5 8 16 18'] },
            { name: 'an idle gap waits for the arrival', run: 'fcfs([{ name: "A", arrive: 0, burst: 3 }, { name: "B", arrive: 5, burst: 2 }])', expect: [{ name: 'A', start: 0, finish: 3 }, { name: 'B', start: 5, finish: 7 }] },
            { name: 'jobs listed out of order run by arrival', run: 'fcfs([{ name: "B", arrive: 2, burst: 1 }, { name: "A", arrive: 0, burst: 1 }]).map((r) => r.name)', expect: ['A', 'B'] },
            { name: 'your array is unchanged', run: '(() => { const j = [{ name: "B", arrive: 2, burst: 1 }, { name: "A", arrive: 0, burst: 1 }]; fcfs(j); return j[0].name; })()', expect: 'B' },
          ],
          hints: [
            'Sort a copy first: [...jobs].sort((a, b) => a.arrive - b.arrive).',
            'The start is Math.max(clock, j.arrive), not just clock.',
          ],
          solution: `function fcfs(jobs) {
  const order = [...jobs].sort((a, b) => a.arrive - b.arrive);
  let clock = 0;
  return order.map((j) => {
    const start = Math.max(clock, j.arrive);
    clock = start + j.burst;
    return { name: j.name, start, finish: clock };
  });
}

const w = [
  { name: "A", arrive: 0, burst: 5 }, { name: "B", arrive: 1, burst: 3 },
  { name: "C", arrive: 2, burst: 8 }, { name: "D", arrive: 3, burst: 2 },
];
console.log(fcfs(w).map((r) => r.finish).join(" "));`,
          after: 'Two small changes, a sort and a max, and it handles real arrivals. Commit it: “FCFS with arrivals”.',
        },
      },
      { say: 'Lay the project out in a few small functions, one job each. Small functions are easy to test, which you will do in lesson 15.' },
      {
        say: 'Here is a layout that works. Keep the printing apart from the logic, so the logic can be tested without reading the screen.',
        board: {
          title: 'sim.js, laid out',
          lines: [
            'parseJobs(text) → jobs',
            'fcfs(jobs), sjf(jobs) → timelines',
            'averageWait(jobs, timeline) → a number',
            'printReport(name, timeline, avg)',
            'main: read the file, run both, print',
          ],
        },
      },
      { say: 'Now SJF, the non-preemptive kind. At each decision, look only at jobs that have arrived by now, and pick the shortest.' },
      {
        say: 'If nothing has arrived yet, jump the clock to the next arrival. That is the idle gap again, in a new place.',
        board: {
          title: 'SJF, each decision',
          lines: [
            'ready = jobs not yet run with arrive ≤ clock',
            'none ready: clock = the earliest arrival left',
            'else run the ready job with the smallest burst',
            'tie: the one that arrived first',
            'repeat until every job has run',
          ],
        },
      },
      {
        solve: {
          title: 'The SJF answer key',
          prompt: 'The same four jobs: A (arrives 0, needs 5), B (1, 3), C (2, 8), D (3, 2). Non-preemptive shortest job first. What is the average waiting time?',
          answer: 4,
          unit: 'time units',
          hints: [
            'At 0 only A has arrived, so A runs 0–5. At 5, B, C and D are all ready.',
            'D (2) runs 5–7, B (3) 7–10, C (8) 10–18. Waits: A 0, D 2, B 6, C 8.',
          ],
          solution: 'A 0–5. At 5 the shortest ready is D: 5–7. Then B 7–10, then C 10–18. Waits: A 0, D 5 − 3 = 2, B 7 − 1 = 6, C 10 − 2 = 8. Total 16, average 4.',
          after: 'Down from 5.75 to 4 with the same jobs. That is the headline of your results table.',
        },
      },
      {
        lab: {
          title: 'Your trace on the glass processor',
          at: 2,
          intro: 'Bring your laptop to the glass processor. Henryk will step the four jobs through the lamps while your program prints its trace beside it.',
          steps: [
            {
              do: 'Run node sim.js jobs.txt',
              see: 'Your program prints the FCFS timeline: A 0–5, B 5–8, C 8–16, D 16–18, and an average of 5.75. It matches the answer key.',
            },
            {
              do: 'Step the lamps through SJF and watch time 5',
              see: 'At pull 5, A’s lamps go dark. The ready row shows B, C and D lit together. The chooser lamp jumps to D, the shortest.',
            },
            {
              do: 'Compare your SJF print at time 5',
              ask: 'Your program ran B at time 5. What is the most likely bug?',
              replies: ['It picked the first ready job, not the shortest', 'Node is too slow', 'The file has a typo in A'],
              right: 0,
              why: 'B is first in the list among the ready jobs. If the code takes the first ready job instead of the one with the smallest burst, SJF quietly becomes FCFS.',
            },
          ],
          record: 'In your own words: how did stepping one decision at a time help you find the bug?',
          after: 'Print the decision at each step while you build. Take the prints out when every test passes.',
        },
      },
      { say: 'Then the average. Waiting = start − arrival for both of these, since no job is stopped once started. Print it to two decimals.' },
      {
        check: {
          ask: 'You wrote SJF and it prints 4 for the workload. Are you done?',
          replies: [
            'Yes, it matches',
            'Not yet: one matching case can hide bugs; lesson 15 tries the edge cases',
            'Yes, and delete the hand answers',
            'No, it should print 5.75',
          ],
          right: 1,
          why: 'One right answer shows it can work, not that it always does. Idle gaps, ties and odd orders each break code in their own way. That is next lesson.',
        },
      },
      { say: 'If you get stuck for more than twenty minutes, shrink the case. Two jobs. Then one. A bug you can see in two lines is a bug you can fix.' },
      {
        explain: {
          ask: 'In your own words: why must SJF choose only from jobs that have already arrived?',
          look: ['arrive', 'future', 'clock', 'ready'],
          model: 'A real scheduler cannot run a job that does not exist yet. At each decision it can only pick among jobs already waiting; a later, shorter job has to wait its turn.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework: both schedulers in your repository, matching both answer keys, committed. Next lesson we try to break them.' },
    ],
    recap: [
      'Every scheduler is a clock, the jobs left, and a rule for who goes next.',
      'start = max(clock, arrival): forget it and jobs start before they exist.',
      'SJF picks the shortest job among those that have arrived; with none ready, jump to the next arrival.',
      'On the test workload FCFS averages 5.75 and SJF 4. Commit each time it works.',
    ],
    words: [
      { term: 'idle gap', means: 'time when the CPU has nothing to run because no job has arrived' },
      { term: 'non-preemptive', means: 'once a job starts, it runs to the end' },
      { term: 'trace', means: 'a printed record of every decision a program made, in order' },
      { term: 'commit', means: 'a saved snapshot of a project in git, with a message' },
      { term: 'tie-break', means: 'the rule for choosing between two equal options' },
    ],
    homework: {
      deed: 'Build FCFS and SJF in your simulator and match both answer keys',
      how: '1. In sim.js add fcfs(jobs) and sjf(jobs), each returning the timeline. 2. Add a function for the average wait. 3. Read jobs.txt with fs.readFileSync(process.argv[2], "utf8") and print each timeline and average. 4. Run node sim.js jobs.txt: FCFS must print 5.75 and SJF 4.00. 5. Commit each step that works.',
      link: 'https://nodejs.org/api/fs.html#fsreadfilesyncpath-options',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cpe303-15',
    title: 'Your Project: Test It, Break It, Improve It',
    minutes: 14,
    goals: [
      'Write tests from the answer key and from the edge cases that break schedulers',
      'Fix what the tests find, and keep the tests so it stays fixed',
      'Add one improvement, such as round robin or a context-switch cost, and measure it',
    ],
    steps: [
      {
        say: 'Your simulator matches two answers. Today you try hard to break it, fix what breaks, and then add one improvement.',
        board: {
          title: 'CPE 303 · Lesson 15: Check and improve',
          lines: [
            'Tests from the answer key',
            'Edge cases that break schedulers',
            'Fix, and keep the test',
            'One improvement, measured',
          ],
        },
      },
      { say: 'Node has a test runner built in. Put tests in sim.test.js, use node:test and node:assert, and run node --test. No packages needed.' },
      {
        say: 'A test is a small case with a known answer. Start with the two answer keys you worked by hand.',
        board: {
          title: 'sim.test.js',
          code: `import test from "node:test";
import assert from "node:assert";
import { fcfs, averageWait } from "./sim.js";

test("FCFS answer key", () => {
  const t = fcfs(WORKLOAD);
  assert.equal(averageWait(WORKLOAD, t), 5.75);
});`,
        },
      },
      { say: 'For import to work, export your functions from sim.js, and add "type": "module" to package.json. Or use require and module.exports; either is fine.' },
      {
        say: 'Now the edge cases. Each is a tiny workload that tests one way a scheduler goes wrong. Write the answer by hand first, as always.',
        board: {
          title: 'Edge cases to test',
          lines: [
            'No jobs at all: average 0, no crash',
            'One job: it waits 0',
            'An idle gap: a job arrives after the CPU is free',
            'A tie: two ready jobs with the same burst',
            'Jobs listed out of arrival order',
          ],
        },
      },
      {
        check: {
          ask: 'Your average function divides the total wait by the number of jobs. What does it return for an empty list, and is that a problem?',
          replies: [
            '0, which is fine',
            'NaN (0 ÷ 0), which then prints as “NaN” in the report',
            'Infinity, which is fine',
            'It cannot be called with no jobs',
          ],
          right: 1,
          why: '0 ÷ 0 is NaN in JavaScript. Decide what an empty workload should give, usually 0, and test for it. Empty input is the most common edge case people forget.',
        },
      },
      {
        code: {
          title: 'SJF that survives the edge cases',
          kind: 'js',
          prompt: 'Write `sjfAvgWait(jobs)`: non-preemptive shortest job first with arrival times, returning the average waiting time. With none ready, jump to the next arrival. On a tie in burst, the earlier arrival goes first. An empty list returns 0.',
          starter: `function sjfAvgWait(jobs) {
  const order = [...jobs].sort((a, b) => a.burst - b.burst);
  let clock = 0;
  let waits = 0;
  for (const j of order) {
    waits += clock - j.arrive;
    clock += j.burst;
  }
  return waits / jobs.length;
}

const w = [
  { name: "A", arrive: 0, burst: 5 }, { name: "B", arrive: 1, burst: 3 },
  { name: "C", arrive: 2, burst: 8 }, { name: "D", arrive: 3, burst: 2 },
];
console.log(sjfAvgWait(w));`,
          tests: [
            { name: 'the workload averages 4', logs: ['4'] },
            { name: 'no jobs gives 0', run: 'sjfAvgWait([])', expect: 0 },
            { name: 'an idle gap costs no waiting', run: 'sjfAvgWait([{ name: "A", arrive: 0, burst: 2 }, { name: "B", arrive: 10, burst: 1 }])', expect: 0 },
            { name: 'a short job that arrives later does not jump back in time', run: 'sjfAvgWait([{ name: "A", arrive: 0, burst: 4 }, { name: "B", arrive: 3, burst: 1 }])', expect: 0.5 },
            { name: 'one job waits 0', run: 'sjfAvgWait([{ name: "A", arrive: 5, burst: 3 }])', expect: 0 },
          ],
          hints: [
            'Sorting by burst once is the bug: it runs short jobs before they arrive. Decide one job at a time instead.',
            'Keep a list of jobs left. Each time, filter those with arrive ≤ clock. If none, set clock to the smallest arrival left and loop again.',
            'Pick the ready job with the smallest burst (earlier arrival on a tie), add clock − arrive to the waits, move the clock on by its burst, and remove it from the list.',
          ],
          solution: `function sjfAvgWait(jobs) {
  if (jobs.length === 0) return 0;
  const left = [...jobs];
  let clock = 0;
  let waits = 0;
  while (left.length > 0) {
    const ready = left.filter((j) => j.arrive <= clock);
    if (ready.length === 0) {
      clock = Math.min(...left.map((j) => j.arrive));
      continue;
    }
    let best = ready[0];
    for (const j of ready) {
      if (j.burst < best.burst || (j.burst === best.burst && j.arrive < best.arrive)) best = j;
    }
    waits += clock - best.arrive;
    clock += best.burst;
    left.splice(left.indexOf(best), 1);
  }
  return waits / jobs.length;
}

const w = [
  { name: "A", arrive: 0, burst: 5 }, { name: "B", arrive: 1, burst: 3 },
  { name: "C", arrive: 2, burst: 8 }, { name: "D", arrive: 3, burst: 2 },
];
console.log(sjfAvgWait(w));`,
          after: 'The starter gave negative waits: it ran D before D existed. Every edge-case test you keep guards against that coming back.',
        },
      },
      { say: 'When a test finds a bug, fix the code and keep the test. That is a regression test: it makes sure the same bug can never quietly return.' },
      { say: 'Now one improvement. Pick one: round robin with a quantum, or a cost for each context switch. Do not start both until one is finished and tested.' },
      {
        say: 'If you pick round robin, write down your tie rule: when a job arrives just as another’s quantum ends, who joins the line first?',
        board: {
          title: 'Round robin with arrivals',
          lines: [
            'Common rule: new arrivals join the queue first,',
            'then the job whose quantum just ended',
            'Both rules are fine; state yours in the README',
            'Test with quantum = huge: it must equal FCFS',
          ],
        },
      },
      { say: 'Either way, work a small round robin case by hand before you trust the code, just as you did for FCFS and SJF.' },
      { say: 'That last line is a lovely trick. A huge quantum must give exactly FCFS. When two of your own functions must agree, test that they do.' },
      {
        say: 'If you pick a switch cost, add a fixed time to the clock at every switch. Then you can measure lesson 1’s warning: a small quantum wastes time.',
      },
      {
        solve: {
          title: 'The cost of switching',
          prompt: 'Your simulator now charges 0.5 ms for each context switch. With a quantum of 10 ms, each turn costs 10 ms of work plus 0.5 ms of switching. What percentage of the CPU’s time goes to switching?',
          answer: 4.76,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'Each turn takes 10 + 0.5 = 10.5 ms in all.',
            'The switch is 0.5 of those 10.5 ms. Divide and multiply by 100.',
          ],
          solution: '0.5 ÷ 10.5 = 0.0476, so about 4.76% of the time is switching. With a 2 ms quantum it would be 0.5 ÷ 2.5 = 20%. Your simulator should show the same.',
          after: 'Now you can show, with your own program, why real quanta are milliseconds long and not microseconds.',
        },
      },
      {
        check: {
          ask: 'You add round robin and a test fails: with a quantum of 1,000 your RR differs from your FCFS. What does that tell you?',
          replies: [
            'The test is wrong: they never match',
            'One of the two has a bug; compare their timelines to find it',
            'Round robin is always slower',
            'The quantum is too small',
          ],
          right: 1,
          why: 'With a quantum longer than any job, round robin is FCFS by definition. If they disagree, one of them is wrong, and the first place their timelines differ shows which.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why keep a test after the bug it found is fixed?',
          look: ['regression', 'again', 'change', 'break'],
          model: 'Later changes can bring the same bug back without anyone noticing. A kept test fails the moment it returns, so it is caught at once instead of by a user.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework: your tests, passing, and one improvement measured. Next lesson you finish it, write it up and learn how to talk about it.' },
    ],
    recap: [
      'Test with node --test: first the hand-worked answers, then edge cases — empty, one job, idle gaps, ties, odd order.',
      'Keep every test that found a bug: it is a regression test.',
      'Check functions against each other: round robin with a huge quantum must equal FCFS.',
      'A switch cost of 0.5 ms on a 10 ms quantum wastes about 4.8% of the CPU; smaller quanta waste more.',
    ],
    words: [
      { term: 'unit test', means: 'a small automatic check of one function with a known answer' },
      { term: 'edge case', means: 'an unusual input at the limits, such as empty or tied, where bugs hide' },
      { term: 'regression test', means: 'a test kept to make sure a fixed bug never returns' },
      { term: 'NaN', means: '“not a number”: what JavaScript gives for 0 ÷ 0' },
      { term: 'node --test', means: 'Node’s built-in test runner' },
    ],
    homework: {
      deed: 'Write tests for your simulator and add one measured improvement',
      how: '1. Make sim.test.js with node:test and node:assert. 2. Test both answer keys and the five edge cases from class, each worked by hand first. 3. Run node --test and fix anything that fails. 4. Add round robin or a switch cost, with a test that a huge quantum equals FCFS or that a zero cost changes nothing. 5. Commit, with the test output saved.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cpe303-16',
    title: 'Your Project: Finish, Show and What Comes Next',
    minutes: 13,
    goals: [
      'Finish the project with a README and a results table someone else can follow',
      'Describe it in a résumé line and a two-minute interview answer',
      'Choose a next step in operating systems that builds on it',
    ],
    steps: [
      {
        say: 'Last lesson. A project nobody can run or understand might as well not exist. Today you finish it, show it, and plan what comes after this class.',
        board: {
          title: 'CPE 303 · Lesson 16: Finish and show',
          lines: [
            'A README a stranger can follow',
            'A results table, with what it means',
            'A résumé line and a two-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A good README answers five questions, in this order. Keep it short. Someone should be running your program in two minutes.',
        board: {
          title: 'The README',
          lines: [
            'What it is, in one sentence',
            'How to run it: node sim.js jobs.txt',
            'The input format, with an example',
            'Results: a table, and what it shows',
            'How it was tested; what it does not do',
          ],
        },
      },
      { say: 'Be honest about the limits. “Simulates; does not run real processes. Burst times are given, not guessed.” That honesty reads as skill, not weakness.' },
      {
        say: 'The results table is the heart of it. One row a policy, its average wait, turnaround if you like. Then one sentence on what it means.',
        board: {
          title: 'Results: test workload (A, B, C, D)',
          lines: [
            'Policy · average wait',
            'FCFS · 5.75',
            'SJF · 4.00',
            'Round robin, q = 2 · your number here',
            'Short jobs first cut the wait by about 30%',
          ],
        },
      },
      { say: 'Also report how busy the CPU was. Utilization is the time it ran jobs, divided by the total time from the first arrival to the last finish.' },
      {
        solve: {
          title: 'CPU utilization',
          prompt: 'In one of your edge-case runs, the first job arrives at 0 and the last finishes at 20. The jobs’ bursts add up to 18. The rest was idle gaps. What was the CPU utilization, in percent?',
          answer: 90,
          unit: '%',
          hints: [
            'Busy time ÷ total time.',
            '18 ÷ 20, times 100.',
          ],
          solution: 'The CPU was busy 18 of the 20 units: 18 ÷ 20 = 0.9, so 90%. The other 2 units were idle gaps when no job had arrived. No scheduler can fill a gap with work that does not exist.',
        },
      },
      {
        check: {
          ask: 'Which README line helps a stranger most?',
          replies: [
            '“This is a cool project I worked hard on.”',
            '“Run: node sim.js jobs.txt — prints each policy’s timeline and average wait.”',
            '“See the code for details.”',
            '“Version 1.0.”',
          ],
          right: 1,
          why: 'It says exactly how to run it and what to expect. A stranger can try it at once. The others tell them nothing they can use.',
        },
      },
      { say: 'Put it on GitHub: a public repository with the README at the top. Your commit history shows how you work, step by step. That is worth showing.' },
      { say: 'Now the résumé. One line, starting with a strong verb, naming the tools and a number. Results with numbers are what readers remember.' },
      {
        say: 'And the interview. “Tell me about a project” wants two minutes, in four parts.',
        board: {
          title: 'The two-minute story',
          lines: [
            'The problem: comparing how schedulers treat jobs',
            'What you built: a Node simulator, FCFS, SJF, RR',
            'How you knew it worked: hand answers, edge cases',
            'What you learned, and what you would do next',
          ],
        },
      },
      { say: 'Have one bug story ready. “SJF ran a job before it arrived; a test with an idle gap caught it.” Interviewers love a bug you found and fixed.' },
      {
        code: {
          title: 'Your résumé line and README summary',
          kind: 'write',
          prompt: 'Write a one-line résumé entry for the project, then a blank line, then a two- or three-sentence summary for the top of your README.',
          starter: 'I made a thing for school that does scheduling stuff.',
          tests: [
            { name: '40 to 140 words', words: [40, 140] },
            { name: 'two paragraphs: the résumé line and the summary', paragraphs: [2, 3] },
            { name: 'starts from a strong verb', uses: '\\b(Built|Wrote|Designed|Implemented|Developed)\\b' },
            { name: 'names the tools', uses: '\\b(Node|JavaScript)\\b' },
            { name: 'names the scheduling policies', uses: '(FCFS|first come|shortest job|SJF|round robin)', flags: 'i' },
            { name: 'gives a result as a number', count: '\\d', min: 1 },
            { name: 'no vague words', lacks: '\\b(stuff|thing|things|cool)\\b', flags: 'i' },
          ],
          hints: [
            'Résumé: verb, what, with what, and a result. “Built a … in Node.js that …; showed … cut average wait from 5.75 to 4.00.”',
            'README: what it reads, what it prints, and how it was tested, in two or three plain sentences.',
          ],
          solution: `Built a CPU scheduler simulator in Node.js comparing first come first served, shortest job first and round robin; tested against 8 hand-worked cases, it showed shortest job first cut average waiting time from 5.75 to 4.00 on a sample workload.

This program reads jobs with arrival and burst times from a text file and simulates three CPU scheduling policies. It prints each timeline with the average waiting time, and handles idle gaps, ties and jobs listed out of order. Every policy is checked by tests against answers worked out by hand.`,
          review: 'A strong verb, the tools, the policies, a real number for the result; a summary that says what it reads, what it prints and how it was tested.',
          after: 'That line can go on your résumé today. It is true, it is specific, and you can talk about every word of it.',
        },
      },
      { say: 'What comes next? The free book Operating Systems: Three Easy Pieces goes deeper on all four of our topics.' },
      { say: 'Its homework even includes small scheduler simulators like yours, so you can check your numbers against the book’s.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            '“Worked on an operating systems project.”',
            '“Built a Node.js scheduler simulator; SJF cut average wait 30% vs FCFS in tests.”',
            '“Very passionate about operating systems.”',
            '“Responsible for coding.”',
          ],
          right: 1,
          why: 'It has a strong verb, the tool, what it does and a measured result. The others say nothing a reader can check or ask about.',
        },
      },
      { say: 'After that, xv6: a small teaching Unix used in MIT’s operating systems class, with free labs. You add system calls and change a real scheduler.' },
      {
        note: {
          prompt: 'Write the next OS project you would take on after this class, and the first concrete step you will take toward it.',
          example: 'Add a scheduler to xv6 that favors short jobs. First step: install the tools and boot xv6 under QEMU this weekend.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You know how the OS shares the CPU, memory and the disk, and you built something to prove it. Well done.' },
    ],
    recap: [
      'A README says what it is, how to run it, the input, the results and how it was tested — and its limits.',
      'A results table with one sentence of meaning: on the test workload SJF cut the average wait from 5.75 to 4.00.',
      'Résumé: strong verb, tools, a number. Interview: problem, build, proof, lesson, with one bug story.',
      'Next: Operating Systems: Three Easy Pieces, then xv6 and its labs.',
    ],
    words: [
      { term: 'README', means: 'the file at the top of a project that says what it is and how to use it' },
      { term: 'CPU utilization', means: 'the share of time the processor spent running work' },
      { term: 'portfolio', means: 'a collection of finished work you can show employers' },
      { term: 'xv6', means: 'a small Unix-like teaching operating system from MIT' },
      { term: 'OSTEP', means: 'Operating Systems: Three Easy Pieces, a free operating systems textbook' },
    ],
    homework: {
      deed: 'Publish your simulator with a README and write your résumé line',
      how: '1. Write README.md: what it is, how to run it, the input format, a results table with one sentence on what it means, how it was tested, and its limits. 2. Push the repository to GitHub as a public project. 3. Add the résumé line to your résumé or LinkedIn. 4. Practice the two-minute story aloud once and record it on your phone.',
      link: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
    },
  },

];

export const EXAM = [
  {
    ask: 'A process is running when its time slice ends and the scheduler picks another. Which state change did the first process make?',
    replies: ['Running to waiting', 'Waiting to ready', 'Running to terminated', 'Running to ready'],
    right: 3,
    why: 'It was not blocked and it was not finished, only out of time. It goes back to ready and waits for another turn. Waiting is for processes that asked for I/O.',
  },
  {
    ask: 'Three jobs of 4, 1 and 1 time units arrive together and run first come, first served in that order. What is the average waiting time?',
    replies: ['2', '1', '3', '6'],
    right: 2,
    why: 'Waits are 0, 4 and 5, which total 9. 9 ÷ 3 = 3. Put the two short jobs first and the waits would be 0, 1 and 2.',
  },
  {
    ask: 'Why does round robin use a timer interrupt?',
    replies: [
      'To speed up the processor',
      'To save memory',
      'To take the core back from a process that would not give it up',
      'To tell processes apart',
    ],
    right: 2,
    why: 'A process may never yield. The timer interrupt hands control to the OS every time slice so it can switch to the next process.',
  },
  {
    ask: 'Variable x starts at 5. Two threads each run x = x + 1 with no lock. Which final value can come ONLY from a race?',
    replies: ['7', '6', '5', '8'],
    right: 1,
    why: 'With no overlap, two increments make 7. If both read 5, one update is lost and x ends at 6. Two increments can never give 5 or 8, so 6 is the one that needs a race.',
  },
  {
    ask: 'Thread 1 locks A then B. Thread 2 locks B then A. They both stop and never go on. What is this, and what is the fix?',
    replies: [
      'A race; use more threads',
      'Starvation; shrink the quantum',
      'A page fault; add RAM',
      'Deadlock; make both lock A first, then B',
    ],
    right: 3,
    why: 'Each holds one lock and waits for the other: a circular wait. A fixed locking order makes that circle impossible.',
  },
  {
    ask: 'Pages are 4,096 bytes. Virtual address 4,100 is in page 1, and page 1 is in frame 3. What is the physical address?',
    replies: ['12,292', '4,103', '12,288', '3,004'],
    right: 0,
    why: 'The offset is 4,100 − 4,096 = 4. Physical = 3 × 4096 + 4 = 12,288 + 4 = 12,292. The choice 12,288 drops the offset.',
  },
  {
    ask: 'A program reads an address that is in no valid page of its address space. What happens?',
    replies: [
      'The OS loads a page from disk and goes on',
      'The OS ends the process: a segmentation fault',
      'The OS reads another process’s page',
      'The CPU guesses a value',
    ],
    right: 1,
    why: 'A page not in RAM is fixed by loading it. An address the process has no right to is an error, and the OS stops the process.',
  },
  {
    ask: 'Three frames, LRU, pages touched 1, 2, 3, 1, 4. Which page does the OS evict when 4 arrives?',
    replies: ['1', '3', '4', '2'],
    right: 3,
    why: 'After 1, 2, 3, 1 the least recently used is 2: page 1 was just used, and 3 came after 2. FIFO would have evicted 1 instead.',
  },
  {
    ask: 'Which of these is stored in a file’s inode?',
    replies: [
      'The file’s size and block pointers',
      'The file’s name',
      'The path of its folder',
      'Nothing: the inode only holds its number',
    ],
    right: 0,
    why: 'An inode holds size, owner, permissions, timestamps, link count and the block pointers. The name is in the directory entry that points at it.',
  },
  {
    ask: 'A file has a link count of 2. You remove one of its names. What does the OS do to the file’s data?',
    replies: [
      'Deletes it',
      'Leaves it and drops the link count to 1',
      'Moves it to a trash folder',
      'Marks it read-only',
    ],
    right: 1,
    why: 'Removing a name lowers the link count. The data is freed only when the count reaches 0 and no process has it open.',
  },
  {
    ask: 'A job arrives at time 4, needs 3 units of CPU, and finishes at time 12. What is its waiting time?',
    replies: ['8', '3', '5', '9'],
    right: 2,
    why: 'Waiting = finish − arrival − burst = 12 − 4 − 3 = 5. Its turnaround, finish − arrival, is 8. Forgetting the arrival gives 9.',
  },
  {
    ask: 'In a bounded buffer, which order must a producer follow to avoid deadlock when the buffer is full?',
    replies: [
      'Wait on the empty-slots semaphore, then lock the mutex',
      'Lock the mutex, then wait on the empty-slots semaphore',
      'Post full, then wait on empty',
      'Skip the mutex when the buffer is full',
    ],
    right: 0,
    why: 'Locking first and then sleeping on a full buffer holds the mutex the consumer needs to free a slot. Wait on the semaphore first, lock only once there is room.',
  },
  {
    ask: 'Memory reads take 100 ns, the TLB lookup costs nothing, a miss needs one extra memory read, and 95% of lookups hit. What is the effective access time?',
    replies: ['100 ns', '110 ns', '195 ns', '105 ns'],
    right: 3,
    why: 'Hits cost 100 ns and misses 200 ns. 0.95 × 100 + 0.05 × 200 = 95 + 10 = 105 ns.',
  },
  {
    ask: 'Your umask is 077. A program creates a new file asking for 666. What permissions does the file get?',
    replies: ['666', '600', '644', '700'],
    right: 1,
    why: 'A umask of 077 removes every bit from group and others and nothing from the owner: 666 becomes 600, rw-------. 700 would need the program to ask for x.',
  },
  {
    ask: 'A 4-core Linux server shows a load average of 12, while top shows 10% user CPU and 70% iowait. What is the most likely problem?',
    replies: [
      'Tasks are blocked waiting on storage: it is I/O-bound',
      'The CPU is too slow for the work',
      'The server has too many cores',
      'The load average is broken',
    ],
    right: 0,
    why: 'Linux load counts tasks blocked on disk too. Low user time with high iowait says they are waiting for storage, so find who is doing the I/O.',
  },
  {
    ask: 'A booking service runs on several servers and sometimes sells one seat twice. Which fix actually works?',
    replies: [
      'A mutex inside each server process',
      'Retrying the booking if it fails',
      'One atomic database update that sets the owner only where it is still empty',
      'Logging every booking',
    ],
    right: 2,
    why: 'A lock in one process cannot stop the other servers. The database is the one thing they share, so check and act must happen there, in one step.',
  },
  {
    ask: 'A container restarts and its last exit code was 137. What does that most likely mean?',
    replies: [
      'It exited normally',
      'It crashed reading a bad address',
      'It was asked politely to stop with SIGTERM',
      'It was killed with SIGKILL, often by the out-of-memory killer',
    ],
    right: 3,
    why: '137 = 128 + 9, and signal 9 is SIGKILL. In a container that usually means it went over its memory limit. SIGTERM would give 143.',
  },
  {
    ask: 'Why is a mirrored pair of disks (RAID 1) not a backup?',
    replies: [
      'Mirrors are too slow to restore from',
      'A mistaken delete is written to both disks at once',
      'Mirrors only hold half the data',
      'RAID only works on SSDs',
    ],
    right: 1,
    why: 'RAID survives a failed disk, not a bad command. Only a separate copy, kept apart in time and place as the 3-2-1 rule says, lets you go back.',
  },
  {
    ask: 'In a scheduler simulator, the CPU is free at time 7 and the next job arrives at 10. What start time is right, and what bug shows if you get it wrong?',
    replies: [
      '7; a job that waits forever',
      '17; a crash',
      '10; using 7 makes a negative waiting time',
      '3; a timeline that runs backward',
    ],
    right: 2,
    why: 'A job cannot start before it arrives: start = max(7, 10) = 10, with the CPU idle for 3. Starting it at 7 gives a wait of 7 − 10 = −3.',
  },
  {
    ask: 'You add round robin to your simulator. Which test best checks it against code you already trust?',
    replies: [
      'With a quantum longer than any job, it must give exactly the FCFS result',
      'It must always beat SJF',
      'It must finish in under a second',
      'Its average wait must be a whole number',
    ],
    right: 0,
    why: 'If no job ever uses up its quantum, round robin runs each to the end in arrival order: that is FCFS. If the two disagree, one of them has a bug.',
  },
];
