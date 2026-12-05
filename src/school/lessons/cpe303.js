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
];
