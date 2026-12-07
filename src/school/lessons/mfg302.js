// MFG 302 — CNC, CAM & Factory Automation. Professor Hiroshi Tanigawa, the Servo
// Shop (the Proving Works). From CAD model to G-code, cutting speeds and feeds
// and tool wear, PLCs and ladder logic, and the sensors, conveyors and
// safeguards of an automated cell. Its stations: 0 the demonstration table,
// 1 the robot arm bench (Mina: the cell’s PLC, its gate, its light curtain),
// 2 the machining center (Gus: a program proved, three cuts in aluminum). The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mfg302-1',
    title: 'From CAD model to toolpath: CAM and G-code',
    minutes: 13,
    goals: [
      'Describe the steps from a CAD model to a G-code program',
      'Read the common G and M codes and a simple program',
      'Estimate how long a cut takes from its path length and feed',
    ],
    steps: [
      {
        say: 'Welcome back to the Servo Shop. This class is about machines that run on programs. We start with the program that tells a mill what to do.',
        board: {
          title: 'MFG 302 · Lesson 1: CAM and G-code',
          lines: [
            'CAD describes the shape',
            'CAM decides how to cut it',
            'G-code is the list of moves the machine follows',
            'Today: model in, motion out',
          ],
        },
      },
      { say: 'That mill cuts a thousand identical parts from one program. Gus loads the stock and the program does the rest. Where does the program come from?' },
      {
        say: 'A CAD model says what the part looks like. It says nothing about how to cut it. That decision is CAM, computer-aided manufacturing.',
        board: {
          title: 'From model to part',
          lines: [
            'CAD model → CAM software',
            'In CAM: stock, setup, tools, operations',
            'Output: toolpath, then the post-processor makes G-code',
            'The control reads G-code and moves the machine',
          ],
        },
      },
      { say: 'In CAM you tell the software the size of the stock, where the part sits in it, and which cutters you own. It works out a path for each cutter.' },
      {
        say: 'The setup fixes work zero: the point on the stock that is X0 Y0 Z0. Every move in the program is measured from that corner or center.',
      },
      { say: 'Typical operations: facing flattens the top, pocketing clears a recess, contouring cuts the outline, then drilling. Rough first, then a light finish.' },
      { say: 'G-code is plain text. Each line is a block, and each block is made of words: a letter and a number. The control reads one block at a time.' },
      {
        say: 'The letters have jobs. G picks a kind of move. X, Y and Z say where. F is feed rate and S is spindle speed. M switches machine functions on and off.',
        board: {
          title: 'The codes you will meet',
          lines: [
            'G00 rapid move (not cutting)   G01 straight cut at feed F',
            'G02 / G03 arc clockwise / counterclockwise',
            'G20 inches  G21 millimeters  G90 absolute  G91 incremental',
            'M03 spindle on, clockwise   M05 spindle stop   M30 program end',
            'F feed rate · S spindle rpm · T tool number',
          ],
        },
      },
      { say: 'Absolute, G90, means X10 is ten units from work zero, every time. Incremental, G91, means move ten units from where you are now.' },
      {
        check: {
          ask: 'The tool sits at X10. The control is in incremental mode (G91). What does the block G01 X5 do?',
          replies: ['Moves to X5', 'Moves to X15', 'Moves 5 inches from work zero'],
          right: 1,
          why: 'In G91 every number is a distance from the current position, so X5 moves 5 units further, to X15. In G90 the same block would go to X5.',
        },
      },
      { say: 'Be careful with G00. A rapid goes as fast as the machine can and ignores the part. At the wrong height it crashes the cutter into stock or clamps.' },
      {
        say: 'Here is a complete little program. It cuts a rectangle 40 by 30 millimeters, 2 deep. The words in parentheses are comments the machine ignores.',
        board: {
          title: 'A rectangle in G-code',
          code: 'G21 G90        (mm, absolute)\nM03 S4000      (spindle on)\nG00 Z5         (rapid up, clear)\nG00 X0 Y0      (over the corner)\nG01 Z-2 F100   (plunge, 100 mm/min)\nG01 X40 F300   (cut along the bottom)\nG01 Y30        (up the side)\nG01 X0         (across the top)\nG01 Y0         (back to the start)\nG00 Z5         (retract)\nM05            (spindle off)\nM30            (end)',
        },
      },
      { say: 'The post-processor turns the toolpath into the dialect of one particular control. Fanuc, Haas and the rest are close to each other, but not identical.' },
      {
        lab: {
          title: 'Prove a program before it cuts',
          at: 2,
          intro: 'Come over to the machining center. Gus has loaded a new program. He never lets a new program cut a real part before he has proved it.',
          steps: [
            {
              do: 'Set work zero on the stock',
              see: 'Gus touches a probe to the left edge, the front edge and the top of the block, and tells the control: that corner is X0 Y0 Z0. Every move is now measured from there.',
            },
            {
              do: 'Run a dry run with the Z zero raised',
              see: 'He raises Z zero by 50 mm so the cutter flies in air. The screen traces the path as he slows the feed with the override knob. Nothing is cut.',
            },
            {
              do: 'Read a block from the program',
              ask: 'The program says G01 X25 Y10 F200, in millimeters. What does the machine do?',
              replies: ['Cuts a straight line to X25 Y10 at 200 mm/min', 'Rapids to X25 Y10 at full speed', 'Cuts a circle of radius 25'],
              right: 0,
              why: 'G01 is a straight cut at the feed rate F. A rapid would be G00. An arc would be G02 or G03, with a center or radius.',
            },
            {
              do: 'Check the program’s first move',
              ask: 'A first block reads G00 X0 Y0 Z-2, a rapid straight down at the corner of the block. What is the danger?',
              replies: ['A rapid into the stock can crash the cutter', 'Nothing: rapids are always safe', 'The spindle will stop'],
              right: 0,
              why: 'A rapid does not slow for anything. Programs rapid to a clear height, move over the part, and only then feed down with G01.',
            },
            {
              do: 'Cut the first part in single-block mode',
              see: 'One block per press of cycle start. Gus watches the first chips curl away, then lets it run. The finished rectangle matches the model.',
            },
          ],
          record: 'In your own words: why does Gus dry-run a program before he cuts?',
          after: 'Every machinist has crashed a cutter once. Dry runs are how they stop it happening twice.',
        },
      },
      {
        solve: {
          title: 'How long does the cut take?',
          prompt: 'Look at the rectangle program on the board. The four cutting moves after the plunge are G01 X40, Y30, X0 and Y0, all at F300 mm/min. About how many seconds do those four moves take?',
          answer: 28,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            'Add up the four moves: 40 + 30 + 40 + 30 millimeters.',
            '140 mm ÷ 300 mm/min = 0.467 minutes. Convert to seconds.',
          ],
          solution: 'Path length = 40 + 30 + 40 + 30 = 140 mm. Time = 140 ÷ 300 = 0.4667 min × 60 = 28 s. This ignores the plunge, the retract and rapid moves.',
          after: '28 seconds. CAM does this sum for every program, which is how a shop quotes a job.',
        },
      },
      {
        check: {
          ask: 'You loaded a new block of stock and forgot to reset work zero. The program is perfect. What is most likely to happen?',
          replies: ['Nothing: the program knows where the stock is', 'The part is cut in the wrong place, or the cutter crashes', 'The control refuses to start'],
          right: 1,
          why: 'G-code only knows distances from work zero. Tell the control the wrong zero and every move lands in the wrong place, even in a flawless program.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the steps from a CAD model to a finished part, and the difference between G00 and G01.',
          example: 'CAD model, CAM picks stock, tools and operations, the post-processor writes G-code, the control moves the machine. G00 is a rapid and G01 is a cut at a feed rate.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'CAD gives the shape, CAM works out the toolpath and the post-processor writes G-code for one machine.',
      'G-code is lines of letter-number words: G for the move, X Y Z for where, F for feed, M for machine functions.',
      'G00 is a rapid, G01 is a cut at feed F, G90 is absolute and G91 is incremental.',
      'Cutting time is path length divided by feed rate. Always dry-run a new program.',
    ],
    words: [
      { term: 'CAM', means: 'Computer-aided manufacturing: software that plans the cutting.' },
      { term: 'G-code', means: 'The text program of moves that a CNC control follows.' },
      { term: 'work zero', means: 'The point on the stock the program measures from, X0 Y0 Z0.' },
      { term: 'toolpath', means: 'The route a cutter follows through the stock.' },
      { term: 'post-processor', means: 'Software that writes G-code in the dialect of one machine.' },
      { term: 'rapid', means: 'A G00 move at top speed that does not cut.' },
    ],
    homework: {
      deed: 'Simulate a G-code program in a free online viewer',
      how: 'Search for a free G-code viewer such as NC Viewer in a web browser. Paste in the rectangle program from the lesson (change nothing). Watch the path draw, then edit one X number and watch the shape change. Write what changed.',
      link: 'https://ncviewer.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mfg302-2',
    title: 'Cutting speeds, feeds and tool wear',
    minutes: 14,
    goals: [
      'Compute spindle speed from a surface speed and a tool diameter',
      'Compute a feed rate and a material removal rate',
      'Explain why a tool wears and how speed shortens its life',
    ],
    steps: [
      {
        say: 'A program is only as good as its numbers. Today: how fast to spin, how fast to feed, and how long the tool will last.',
        board: {
          title: 'MFG 302 · Lesson 2: Speeds and feeds',
          lines: [
            'Surface speed → spindle rpm',
            'Chip load → feed rate',
            'Removal rate: how fast you make chips',
            'Tool life: speed is the big lever',
          ],
        },
      },
      { say: 'Gus has a saying: cutting is a controlled collision. A tool is a hard wedge, and it shears a thin chip off the part. Tiny settings change everything.' },
      {
        say: 'First idea: surface speed, Vc. It is how fast the cutting edge sweeps past the metal. The material and the cutter set it, not the machine.',
      },
      {
        say: 'A big cutter has to turn slower than a small one to keep the same edge speed. That is where spindle speed comes from.',
        board: {
          title: 'Spindle speed',
          lines: [
            'N (rpm) = 1000 × Vc ÷ (π × D)   Vc in m/min, D in mm',
            'Example: Vc 200 m/min, D 10 mm',
            'N = 1000 × 200 ÷ (3.1416 × 10) = 6,366 rpm',
            'Double D at the same Vc: N is cut in half',
          ],
        },
      },
      { say: 'Where does Vc come from? The tool maker prints a recommended range for each material, and you start in the middle and adjust.' },
      {
        say: 'Second idea: feed. Each tooth of the cutter should take a bite of a set thickness, the chip load, fz. Add up the teeth to get the feed rate.',
        board: {
          title: 'Feed rate',
          lines: [
            'F (mm/min) = N × z × fz',
            'N rpm, z teeth (flutes), fz mm per tooth',
            'Example: 6,000 rpm, 2 flutes, 0.05 mm per tooth',
            'F = 6000 × 2 × 0.05 = 600 mm/min',
          ],
        },
      },
      { say: 'Too small a chip load, and the edge rubs instead of cutting. It heats up and wears fast. Too big, and the load can chip or snap the cutter.' },
      {
        say: 'Third idea: how much metal you remove. Multiply the width of cut, the depth of cut and the feed rate. That is the material removal rate, MRR.',
        board: {
          title: 'Material removal rate',
          lines: [
            'MRR = width × depth × feed rate',
            'Slot 10 mm wide, 3 mm deep, F = 600 mm/min',
            'MRR = 10 × 3 × 600 = 18,000 mm³/min',
            '= 18 cm³/min  (1 cm³ = 1,000 mm³)',
          ],
        },
      },
      { say: 'Most of the heat of cutting leaves with the chip, if the chip is the right size. That is why the right chip load protects both tool and part.' },
      {
        check: {
          ask: 'Using the same surface speed, you switch from a 10 mm cutter to a 20 mm cutter. What should the spindle speed do?',
          replies: ['Double', 'Stay the same', 'Drop to half'],
          right: 2,
          why: 'N = 1000 × Vc ÷ (π × D). With D doubled and Vc fixed, N is cut in half. A large cutter has a longer path around each turn, so it needs fewer turns.',
        },
      },
      { say: 'Now wear. Every cut grinds a little off the tool. The flank, the face just behind the edge, wears into a flat land. The face above it can crater.' },
      { say: 'A dull tool needs more force and makes more heat. The surface gets rough and the size drifts. Shops change tools at a wear limit, not at breakage.' },
      {
        say: 'Speed is the biggest lever on life. Taylor’s rule is a fit from tests: V × T^n stays constant, where T is tool life and n depends on the tool.',
        board: {
          title: 'Taylor’s tool life rule',
          lines: [
            'V × Tⁿ = C   (V speed, T life, n and C found by testing)',
            'Carbide: n runs 0.2 to 0.5; we use 0.25 below',
            'So T₂ ÷ T₁ = (V₁ ÷ V₂)^(1/n) = (V₁ ÷ V₂)⁴',
            'Double the speed: life is (1/2)⁴ = 1/16',
          ],
        },
      },
      { say: 'Cutting fluid cools, lubricates and washes chips out of the cut. Chip color and cutting sound tell an experienced operator what is going on.' },
      {
        lab: {
          title: 'Three cuts in aluminum',
          at: 2,
          intro: 'Come over to the machining center. Gus will cut a slot in aluminum three ways. Watch the chips and listen.',
          steps: [
            {
              do: 'Cut a slot at a very low feed',
              see: 'The cutter squeals. The chips are tiny dust. The tool is hot to the touch afterward. The edge is rubbing, not cutting.',
            },
            {
              do: 'Cut a slot at the recommended feed',
              see: 'A steady hum. Chips curl into little commas and fly into the tray. The cutter stays cool and the slot walls are clean.',
            },
            {
              do: 'Read the chips',
              ask: 'Gus calls the commas good news. Why are well-formed chips a good sign?',
              replies: ['They carry heat away from the tool and part', 'They mean the machine costs less to run', 'They show the cutter is brand new'],
              right: 0,
              why: 'A properly sized chip takes most of the cutting heat with it as it leaves. Dust means the edge is rubbing and the heat stays in the tool.',
            },
            {
              do: 'Cut a slot at far too high a feed',
              see: 'The spindle load meter jumps, the machine groans, then the cutter snaps with a crack. Gus hits feed hold. The part is scrap.',
            },
            {
              do: 'Compare a new cutter with a worn one',
              ask: 'The old cutter has a flat worn land as wide as a hair. What will it do in the cut?',
              replies: ['Raise force and heat and leave a rougher surface', 'Make the cut cooler', 'Nothing: it only looks worn'],
              right: 0,
              why: 'A worn land rubs on the metal instead of shearing it. That adds force, heat and roughness, and the part size drifts.',
            },
          ],
          record: 'In your own words: what did the chips tell you about the feed rate in each cut?',
          after: 'Dust means too slow. Commas mean right. A snapped cutter means you went too far.',
        },
      },
      {
        solve: {
          title: 'Spindle speed',
          prompt: 'A 10 mm end mill cuts aluminum at a surface speed of 200 m/min. What spindle speed should you set, in rpm? Use `N = 1000 × Vc ÷ (π × D)`.',
          answer: 6366,
          tolerance: 10,
          unit: 'rpm',
          hints: [
            'Multiply 1000 by 200 to get 200,000.',
            'Divide by π × 10 = 31.416.',
          ],
          solution: 'N = 1000 × Vc ÷ (π × D) = 1000 × 200 ÷ (3.1416 × 10) = 200,000 ÷ 31.416 = 6,366 rpm.',
          after: 'About 6,370 rpm. Most machines would round to 6,400 or whatever the control allows.',
        },
      },
      {
        solve: {
          title: 'Feed rate and removal rate',
          prompt: 'A 10 mm, 2-flute end mill turns at 6,000 rpm at 0.05 mm per tooth. It cuts a slot 10 mm wide and 3 mm deep. What is the material removal rate, in cm³/min?',
          answer: 18,
          tolerance: 0.1,
          unit: 'cm³/min',
          hints: [
            'First the feed rate: F = N × z × fz = 6000 × 2 × 0.05.',
            'F = 600 mm/min. MRR = 10 × 3 × 600 = 18,000 mm³/min. Convert to cm³ by dividing by 1000.',
          ],
          solution: 'F = 6000 × 2 × 0.05 = 600 mm/min. MRR = width × depth × F = 10 × 3 × 600 = 18,000 mm³/min = 18 cm³/min.',
          after: '18 cm³ per minute, about a tablespoon of aluminum a minute. Roughing cuts push this as high as the machine can take.',
        },
      },
      {
        check: {
          ask: 'A carbide tool (n = 0.25) lasts 60 minutes at 100 m/min. You raise the speed to 120 m/min. About how long does it last now?',
          replies: ['50 minutes, since 20% faster means 20% shorter', 'About 29 minutes', 'About 72 minutes, since faster is more efficient'],
          right: 1,
          why: 'T₂ = 60 × (100 ÷ 120)⁴ = 60 × 0.482 = about 29 minutes. Tool life drops far faster than speed rises, so a small speed-up costs you half the tool.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a cutter fed too slowly can wear out fast, even though it is barely cutting anything.',
          look: ['rub', 'heat', 'chip', 'edge'],
          model: 'With too little chip load the edge rubs instead of cutting a chip, so the heat stays in the tool and wears the edge. Too much speed makes extra heat too. Either way the edge gets hot and wears.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Spindle speed N = 1000 × Vc ÷ (π × D). A bigger cutter spins slower for the same surface speed.',
      'Feed rate F = N × teeth × chip load. A chip load that is too small rubs, and one that is too big breaks the tool.',
      'Material removal rate = width × depth × feed rate.',
      'Tools wear, and Taylor’s rule says life falls steeply as speed rises: with n = 0.25, double the speed leaves one sixteenth of the life.',
    ],
    words: [
      { term: 'surface speed', means: 'How fast the cutting edge moves past the work, in m/min or feet/min.' },
      { term: 'chip load', means: 'The thickness of the bite each tooth takes per turn.' },
      { term: 'feed rate', means: 'How fast the cutter advances through the work.' },
      { term: 'material removal rate', means: 'The volume of metal cut away per minute.' },
      { term: 'flank wear', means: 'Wear on the face just behind a tool’s cutting edge.' },
      { term: 'tool life', means: 'How long a tool cuts before it must be replaced.' },
    ],
    homework: {
      deed: 'Work out speeds and feeds for three tools and materials',
      how: 'Find a free speeds-and-feeds table from a tool maker (search for “end mill speeds and feeds aluminum”). Pick three cutter diameters. For each, find a surface speed, compute rpm with N = 1000 × Vc ÷ (π × D), and compute feed rate for a chip load from the same table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mfg302-3',
    title: 'PLCs and ladder logic',
    minutes: 14,
    goals: [
      'Describe a PLC’s scan cycle and what it reads and drives',
      'Read a ladder rung with contacts and a coil',
      'Build a start-stop seal-in rung and use an on-delay timer',
    ],
    steps: [
      {
        say: 'A mill makes parts. A PLC runs the whole line around it: the conveyor, the gates and the signal that tells the arm to go. Today you learn to read one.',
        board: {
          title: 'MFG 302 · Lesson 3: PLCs and ladder logic',
          lines: [
            'PLC: an industrial computer for machines',
            'Scan cycle: read, solve, write, repeat',
            'Ladder: contacts and coils on rungs',
            'Seal-in and timers',
          ],
        },
      },
      { say: 'A programmable logic controller is built to run machines for years in heat, dust and electrical noise. No screen or keyboard: just inputs and outputs.' },
      { say: 'Inputs come from buttons and sensors. Outputs drive motor starters, lights and valves. The program decides which outputs come on for which inputs.' },
      {
        say: 'It runs in a loop called the scan. Each scan takes a few milliseconds, so it looks instant.',
        board: {
          title: 'The scan cycle',
          lines: [
            '1. Read every input into memory',
            '2. Solve the program, rung by rung, top to bottom',
            '3. Write the results to the outputs',
            '4. Repeat, over and over (a few ms each time)',
          ],
        },
      },
      { say: 'The most common language is ladder logic, made to look like the old relay wiring diagrams electricians read. Two rails, with rungs between them.' },
      {
        say: 'Read a rung left to right. If the contacts on the left make a path, power flows and the coil on the right turns on. A contact asks about an input.',
        board: {
          title: 'Reading a rung',
          lines: [
            '] [  contact: true when its input is ON',
            ']/[  contact: true when its input is OFF',
            '( )  coil: the output, on when the rung is true',
            'Series contacts = AND · parallel contacts = OR',
          ],
        },
      },
      { say: 'Here is the problem with buttons. A start button is momentary: you press it, and let go. But you want the motor to keep running after you let go.' },
      {
        say: 'The fix is the seal-in. Put the motor’s own contact in parallel with the start button. Once the motor is on, it holds itself on.',
        board: {
          title: 'The start-stop rung',
          code: ' Start         Stop        Motor\n|--] [---+----] [--------( )--|\n|  Motor |\n|--] [---+',
        },
      },
      { say: 'Walk through it. Press Start: the motor comes on. Let go: the motor’s own contact holds it. Press Stop: the rung breaks and the motor drops out.' },
      { say: 'Notice the Stop contact is an ordinary one, true while its input is on. The stop button is wired normally closed, so its input is on until pressed.' },
      {
        check: {
          ask: 'A technician cuts the wire to a normally closed Stop button while the motor is running. What happens?',
          replies: ['Nothing: the button has not been pressed', 'The motor stops, since a broken wire looks like Stop pressed', 'The motor speeds up'],
          right: 1,
          why: 'A normally closed button sends a signal until pressed. A cut wire loses the signal, which the PLC reads as Stop. A broken wire makes the machine stop: fail-safe.',
        },
      },
      {
        say: 'Timers add time. The on-delay timer, TON, starts counting when its input turns on. When the count reaches its preset, its Done bit goes on.',
        board: {
          title: 'On-delay timer',
          code: ' Sensor        TON  T1  Preset 3.0 s\n|--] [-------[ ON-DELAY TIMER ]--|\n T1.Done           Arm Go\n|--] [---------------------( )-----|',
        },
      },
      { say: 'If the input drops before the time is up, the count resets to zero. The arm goes only when the box has sat at the sensor for the full three seconds.' },
      {
        check: {
          ask: 'A rung turns on an output coil in the middle of a scan. When does the real output wire change?',
          replies: ['At once, in the middle of the scan', 'At the end of the scan, when outputs are written', 'At the start of the next scan, after inputs are read'],
          right: 1,
          why: 'The PLC works on a memory image and only writes it to the physical outputs after the whole program has been solved. Each scan is so short that the delay is not noticeable.',
        },
      },
      {
        lab: {
          title: 'The cell’s PLC at the robot bench',
          at: 1,
          intro: 'Come over to the robot arm bench. Mina’s cell has a PLC that starts the conveyor and tells the arm when a box is ready.',
          steps: [
            {
              do: 'Look at the PLC and its lights',
              see: 'A gray box on a rail. A row of green LEDs shows the inputs: part sensor, gate switch, Start. Another row shows outputs: the conveyor and the arm’s go signal.',
            },
            {
              do: 'Press Start',
              see: 'The Start LED flashes. The conveyor output LED turns on and stays on after you let go. On the laptop, the rung glows green, including the holding contact.',
            },
            {
              do: 'Ask why it keeps running',
              ask: 'You released Start, but the conveyor keeps going. Why?',
              replies: ['The motor’s own contact in parallel with Start holds the rung true', 'The Start button is stuck on', 'The PLC remembers the button forever'],
              right: 0,
              why: 'Once the output is on, its own contact closes a second path around the Start button. That path keeps the rung true until Stop breaks it.',
            },
            {
              do: 'Pull the Stop button’s wire out',
              ask: 'Stop is wired normally closed. With the conveyor running, you unplug its wire. What does the conveyor do?',
              replies: ['It stops, since a lost signal reads as Stop', 'It keeps running', 'It runs faster'],
              right: 0,
              why: 'The PLC sees the Stop input go off and reads it as a press. A break in the wire acts like pressing Stop, so a fault leaves the machine safe.',
            },
            {
              do: 'Watch the box timer run',
              see: 'A box reaches the sensor. The timer’s count climbs from 0 to 3.0 seconds. Then Done goes true and the arm’s go signal turns on. Pull the box away early, and the timer resets to zero.',
            },
          ],
          record: 'In your own words: why is the stop button wired normally closed?',
          after: 'Fail-safe is a habit of the trade: arrange things so that a failure stops the machine.',
        },
      },
      {
        solve: {
          title: 'How long is left on the timer',
          prompt: 'A TON timer has a preset of 4.5 seconds. Its input has been on without a break for 2.7 seconds. How many more seconds until its Done bit comes on?',
          answer: 1.8,
          tolerance: 0.01,
          unit: 'seconds',
          hints: [
            'The timer counts up to its preset. Remaining time = preset − accumulated.',
            '4.5 − 2.7.',
          ],
          solution: 'The timer has counted 2.7 s of a 4.5 s preset, so 4.5 − 2.7 = 1.8 s remain. If the input drops now, the count goes back to zero.',
          after: '1.8 seconds, as long as the input stays on. One blink of the sensor and it starts over.',
        },
      },
      {
        check: {
          ask: 'You press Start and the motor runs, but it stops the moment you release the button. Which part is missing from the rung?',
          replies: ['A Stop button', 'A contact of the motor’s own output in parallel with Start', 'A timer'],
          right: 1,
          why: 'Without the holding contact the rung is only true while Start is pressed. The seal-in contact is what lets the motor keep itself running.',
        },
      },
      {
        note: {
          prompt: 'In your own words: draw or describe the start-stop rung and say what each part does.',
          example: 'Start in parallel with the motor’s own contact, both in series with a normally closed Stop, then the motor coil. Start begins it, the motor contact holds it, Stop breaks it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A PLC scans: it reads inputs, solves the program top to bottom, writes outputs, and repeats within milliseconds.',
      'In ladder logic, contacts ask about inputs and a coil sets an output. Series is AND and parallel is OR.',
      'A seal-in puts the output’s own contact across Start so a momentary push keeps the motor running until a normally closed Stop breaks it.',
      'An on-delay timer turns its Done bit on after its input has stayed on for the preset time.',
    ],
    words: [
      { term: 'PLC', means: 'Programmable logic controller: a rugged computer that runs machines.' },
      { term: 'scan cycle', means: 'The loop of reading inputs, solving the program, writing outputs.' },
      { term: 'ladder logic', means: 'A programming language drawn as rungs of contacts and coils.' },
      { term: 'coil', means: 'A ladder symbol for an output that turns on when its rung is true.' },
      { term: 'seal-in', means: 'A contact that holds an output on after a momentary start.' },
      { term: 'on-delay timer', means: 'A timer that turns on after its input has been on for a set time.' },
    ],
    homework: {
      deed: 'Build the start-stop rung in a free PLC simulator',
      how: 'Open a free web ladder-logic simulator (search for “online PLC ladder logic simulator”). Build the start-stop rung with a seal-in. Test it by pressing Start, releasing, then pressing Stop. Add a TON timer so the motor starts 3 seconds after Start. Take a screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mfg302-4',
    title: 'Sensors, conveyors and safe automated cells',
    minutes: 14,
    goals: [
      'Choose a sensor type for a part to be detected',
      'Compute a conveyor’s belt speed from its motor, gearbox and roller',
      'Name the safeguards on an automated cell and what each one does',
    ],
    steps: [
      {
        say: 'A cell is robots, conveyors, machines and sensors, with people close by. Today: how it senses, how it moves parts, and how it keeps people safe.',
        board: {
          title: 'MFG 302 · Lesson 4: Sensors, conveyors, safety',
          lines: [
            'Sensors: the cell’s eyes',
            'Conveyors: speed from the gearing',
            'Guards, interlocks and light curtains',
            'Emergency stop and lockout',
          ],
        },
      },
      { say: 'Sensors tell the PLC what is happening. Pick the wrong type and the cell misses parts, or sees ghosts. There are a few you will meet everywhere.' },
      {
        say: 'Photoelectric sensors use light. A through-beam pair is broken by the part, a retroreflective one bounces off a mirror, a diffuse one sees the part.',
        board: {
          title: 'Common sensors',
          lines: [
            'Photoelectric: light beam; opaque boxes, bottles on belts',
            'Inductive proximity: metal only, a few mm, no contact',
            'Capacitive: most materials, even liquids behind plastic',
            'Limit switch: a lever the part presses',
            'Encoder: counts shaft turns, so it measures position',
          ],
        },
      },
      { say: 'An inductive sensor ignores plastic and cardboard, so it suits metal cans. Clear glass can fool a diffuse photoeye: light goes right through.' },
      {
        check: {
          ask: 'You need to detect steel brackets on a conveyor, with oil and dust in the air. Which sensor is the best fit?',
          replies: ['An inductive proximity sensor', 'A diffuse photoelectric sensor', 'A camera'],
          right: 0,
          why: 'An inductive sensor detects metal through oil and dust, with no moving parts. A photoeye can be blinded by grime, and a camera is overkill for a yes-or-no question.',
        },
      },
      {
        say: 'Now the conveyor. A motor drives it through a gearbox, which cuts speed. The belt moves one roller circumference for every turn of the roller.',
        board: {
          title: 'Belt speed',
          lines: [
            'Roller rpm = motor rpm ÷ gearbox ratio',
            'Belt speed = π × roller diameter × roller rpm',
            'Example: motor 1,500 rpm, gearbox 30:1, roller 0.10 m',
            'Roller 50 rpm → belt = 3.1416 × 0.10 × 50 = 15.7 m/min',
          ],
        },
      },
      { say: 'Spacing matters too. Parts per minute is belt speed divided by the distance between parts, so closer parts and a faster belt both feed a cell faster.' },
      { say: 'A typical cell loop: the sensor sees a box, the PLC stops the conveyor, the arm picks it, then the belt restarts. That is last lesson’s logic.' },
      { say: 'Now the part that matters most. Robots and conveyors do not stop for a person. Every cell begins with a hazard review, then the right safeguards.' },
      {
        say: 'Guards come first: fixed fences that keep you out. Where people must get in, interlocked gates and light curtains cut the power when opened.',
        board: {
          title: 'Safeguards on a cell',
          lines: [
            'Fixed guard: a fence that needs a tool to remove',
            'Interlocked gate: opening it stops the hazard',
            'Light curtain: invisible beams; breaking one stops it',
            'Emergency stop: red mushroom button on yellow',
            'Lockout/tagout: your lock on the energy source',
          ],
        },
      },
      { say: 'An emergency stop runs through a safety circuit. A safety-rated relay or controller does the stopping, not an ordinary input a program could ignore.' },
      { say: 'Closing a gate must never restart a machine on its own. Restart takes a deliberate reset, from a spot where the person can see the whole danger zone.' },
      {
        say: 'A light curtain must stand far enough away that a hand cannot reach the danger before the machine stops. Distance is speed times stopping time.',
        board: {
          title: 'Safety distance (simplified)',
          lines: [
            'S = K × T',
            'K: approach speed the standard tells you to assume',
            '   (1,600 mm/s if S > 500 mm, else 2,000: ISO 13855)',
            'T: total time for the machine to stop (response + stop)',
            'Example: 1,600 × 0.35 s = 560 mm minimum distance',
          ],
        },
      },
      { say: 'Lockout/tagout is how you service a machine. Switch off the energy, lock the switch, tag it, and try to start it. In the U.S. OSHA requires it.' },
      {
        lab: {
          title: 'Gate, curtain and lockout at the cell',
          at: 1,
          intro: 'Come over to the robot arm bench. Mina’s cell has all the safeguards in a small space. Let us try them one at a time.',
          steps: [
            {
              do: 'Open the cell’s gate',
              see: 'A click, and the arm stops where it is, mid-move, with its brakes on. A red light on the post turns on. Mina: “The gate switch cuts the arm’s power circuit directly. The program does not get a vote.”',
            },
            {
              do: 'Close the gate again',
              ask: 'The gate is shut but the arm does not move. Why not?',
              replies: ['Restart needs a deliberate reset outside the cell, so no one is caught inside', 'The arm is broken', 'The program has crashed'],
              right: 0,
              why: 'If closing the gate restarted the arm, someone left inside would be in danger. The reset button is placed where the person can see all the way into the cell.',
            },
            {
              do: 'Reach through the light curtain at the conveyor entrance',
              ask: 'Your hand breaks a beam, and the conveyor stops 0.3 s later. What sets how far from the danger the curtain must stand?',
              replies: ['How far a hand travels in the machine’s total stopping time', 'The color of the beams', 'The number of beams in the curtain'],
              right: 0,
              why: 'The curtain’s distance is hand speed times total stopping time, including the curtain’s own response. A faster hand or a slower stop means a bigger distance.',
            },
            {
              do: 'Press the emergency stop mushroom',
              see: 'Everything drops out at once and the red button stays down, latched. Twisting it releases it, but nothing starts until the reset is pressed.',
            },
            {
              do: 'Look at the lockout station',
              see: 'A red box of padlocks and tags by the main disconnect. Anyone who works inside puts on their own lock and tag, and each key stays in that person’s pocket.',
            },
          ],
          record: 'In your own words: why must closing a safety gate not restart the machine by itself?',
          after: 'Every safeguard here works the same way: when something goes wrong, the answer is stop.',
        },
      },
      {
        solve: {
          title: 'Belt speed from the gearing',
          prompt: 'A motor turns at 1,500 rpm into a 30:1 gearbox that drives a roller 0.10 m in diameter. How fast does the belt travel, in meters per minute? Use `v = π × D × rpm`.',
          answer: 15.71,
          tolerance: 0.1,
          unit: 'm/min',
          hints: [
            'The roller turns at 1,500 ÷ 30 rpm.',
            'Roller = 50 rpm. Belt speed = 3.1416 × 0.10 × 50.',
          ],
          solution: 'Roller speed = 1,500 ÷ 30 = 50 rpm. Belt speed = π × 0.10 m × 50 = 15.71 m/min, a little under 0.3 m/s.',
          after: 'About 15.7 meters a minute. Change the gearbox ratio and the belt speed changes in proportion.',
        },
      },
      {
        solve: {
          title: 'Light curtain safety distance',
          prompt: 'A machine needs 0.35 seconds to stop, counting the curtain’s response. Assume a hand speed of 1,600 mm/s. Using `S = K × T`, how far from the danger must the light curtain stand, in mm? (Ignore the extra margins a real standard adds.)',
          answer: 560,
          tolerance: 1,
          unit: 'mm',
          hints: [
            'Distance = speed × time. K is 1,600 mm/s and T is 0.35 s.',
            '1,600 × 0.35.',
          ],
          solution: 'S = K × T = 1,600 mm/s × 0.35 s = 560 mm. Since that is over 500 mm, 1,600 mm/s is the right K. A real design adds a margin for the curtain’s reach.',
          after: '560 millimeters, about 22 inches. Real installations add margins on top, and check the stopping time by test.',
        },
      },
      {
        check: {
          ask: 'A worker closes a cell’s gate after clearing a jam, but a coworker is still inside, out of sight. Which design feature protects the coworker?',
          replies: ['A faster conveyor', 'A reset that must be pressed deliberately from outside, where the whole cell is visible', 'A brighter light on the gate'],
          right: 1,
          why: 'If shutting the gate started the machine, the person inside would be at risk. The deliberate reset, placed where the operator can see everything, forces a check first.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how an interlocked gate, a light curtain and an emergency stop each protect a person near a robot cell.',
          look: ['stop', 'power', 'reset', 'distance'],
          model: 'The interlocked gate cuts power when opened, the light curtain stops the machine when a beam is broken, and the emergency stop lets anyone stop everything. None restarts without a deliberate reset, and a curtain must stand far enough that the machine stops first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sensors fit the target: inductive for metal, photoelectric for most boxes, limit switches by touch, encoders for position.',
      'Belt speed is π × roller diameter × roller rpm, where roller rpm is motor rpm divided by the gear ratio.',
      'A cell’s safeguards are guards, interlocked gates, light curtains, hardwired emergency stops and lockout/tagout.',
      'Safeguards stop the machine on a fault, and restart takes a deliberate reset. Curtain distance is hand speed times stopping time.',
    ],
    words: [
      { term: 'inductive sensor', means: 'A sensor that detects metal without touching it.' },
      { term: 'photoeye', means: 'A sensor that uses a light beam to detect an object.' },
      { term: 'encoder', means: 'A sensor that counts a shaft’s turns to measure position.' },
      { term: 'interlock', means: 'A switch that stops a machine when a gate or guard is opened.' },
      { term: 'light curtain', means: 'A row of light beams that stops a machine when one is broken.' },
      { term: 'lockout/tagout', means: 'Locking and tagging a machine’s energy source before service.' },
    ],
    homework: {
      deed: 'Audit the safety features of a machine you use or can see',
      how: 'Pick a machine near you: a garage door, a table saw at school, a treadmill, a blender. Spend 20 minutes finding its guards, interlocks, emergency stops and warnings. Write down each safeguard and what it prevents. Note one gap you can think of.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mfg302-5',
    title: 'Reading and fixing a real G-code program',
    minutes: 13,
    goals: [
      'Read arcs, tool changes and drilling cycles in a G-code program',
      'Find the five most common program bugs before they cut',
      'Work out the time of a curved cut from its length and feed',
    ],
    steps: [
      {
        say: 'In unit one you read a rectangle. Real programs have arcs, tool changes and drilling cycles. Today you read one line by line and hunt for bugs.',
        board: {
          title: 'MFG 302 · Lesson 5: Reading real G-code',
          lines: [
            'Arcs: G02 and G03 with I and J',
            'Tool length offset: G43 with an H number',
            'Drilling cycles: G81 and G83',
            'Catch the bug before the machine does',
          ],
        },
      },
      {
        say: 'An arc needs two things: where it ends and where its center is. X and Y give the end. I and J give the center.',
        board: {
          title: 'Arcs',
          lines: [
            'G02 clockwise, G03 counterclockwise (seen from above)',
            'X Y: where the arc ends',
            'I J: the center, measured from the arc’s START point',
            'Or R: the radius (fine for short arcs, not full circles)',
          ],
        },
      },
      { say: 'On most controls I and J are distances from the start point, even in G90. A few can be set to read them as absolute. Check your control’s manual.' },
      {
        check: {
          ask: 'The tool is at X0 Y0. The block is G03 X20 Y20 I20 J0. Where is the center of the arc?',
          replies: ['X0 Y20', 'X20 Y0', 'X20 Y20'],
          right: 1,
          why: 'I and J are measured from the start point. X0 + 20 and Y0 + 0 put the center at X20 Y0. Both the start and the end sit 20 mm from it, as they must.',
        },
      },
      {
        say: 'Before a tool cuts, the control must know how long it is. G43 with an H number calls up that tool’s length from the offset table.',
        board: {
          title: 'A tool change, done right',
          code: 'T2 M06            (load tool 2)\nG00 G90 G54 X0 Y0 (work offset 1)\nS3000 M03         (spindle on)\nG43 H02 Z25.      (length offset 2)\nG00 Z2.           (down to clear height)',
        },
      },
      { say: 'The classic crash: tool 2 is loaded, but the program calls H01. The control uses tool 1’s length for tool 2. If tool 2 is longer, it plunges too deep.' },
      {
        say: 'Drilling is so common it has one-line commands, called canned cycles. G81 drills straight down. G83 pecks, backing out to clear the chips.',
        board: {
          title: 'Canned drilling cycles',
          lines: [
            'G81 X Y Z R F: feed down to Z, rapid back to R',
            'G83 … Q: peck Q deep each time to clear chips',
            'Each new X Y line drills one more hole',
            'G80 cancels the cycle',
          ],
        },
      },
      { say: 'R is the retract plane, a safe height just above the part. Z is the bottom of the hole. Use G83 for holes deeper than about three diameters.' },
      {
        say: 'Here are the bugs people really make, in the order to hunt for them. Most crashes in a shop come from this short list.',
        board: {
          title: 'Bugs to hunt for',
          lines: [
            'Wrong H for the tool in the spindle, or no G43 at all',
            'G91 left on from an earlier block',
            'First G01 with no F, or a wildly wrong F',
            'Wrong sign on Z: Z2 where Z-2 was meant',
            'No G80 after a drilling cycle',
          ],
        },
      },
      { say: 'Checking is a habit. Read each block aloud: what moves, where to, how fast. Then simulate it. Only then dry-run it on the machine.' },
      {
        lab: {
          title: 'Hunt the bug in a new program',
          at: 2,
          intro: 'Come to the machining center. Gus has a program from a new hire. It looks fine in the simulator, but he still reads every line before it cuts.',
          steps: [
            {
              do: 'Read the tool change',
              ask: 'The program loads T4 M06, then calls G43 H03 Z25. What do you tell Gus?',
              replies: ['That is fine', 'It should be H04, to match tool 4', 'Add a G80 after it'],
              right: 1,
              why: 'The length offset must match the tool in the spindle. H03 is tool 3’s length, so every Z on tool 4 would be off by the difference.',
            },
            {
              do: 'Read the drilling block',
              ask: 'The block is G81 X10 Y10 Z-12 R2 F120. What does R2 mean?',
              replies: ['Repeat the hole twice', 'A radius of 2 mm', 'Rapid down to 2 mm above the part, then feed'],
              right: 2,
              why: 'R is the retract plane. The drill rapids to R2, feeds to Z-12, and rapids back to R2 before the next hole.',
            },
            {
              do: 'Simulate the program with the fix',
              see: 'Gus changes H03 to H04 and runs the simulator. The drill now stops at the right depth, and the screen reads a cycle time of 3 minutes 40 seconds.',
            },
            {
              do: 'Dry-run it above the part',
              see: 'With Z zero raised 50 mm, the tool traces the holes in the air. Gus keeps a hand on the feed override and watches the distance-to-go at every plunge.',
            },
          ],
          record: 'Which bug from the board would you check first in a program someone else wrote, and why?',
          after: 'A simulator catches bad geometry. Only a person catches an offset that does not match the tool in the spindle.',
        },
      },
      { say: 'Now time. Feed rate is measured along the path. A curved path is longer than the straight line between its ends, so it takes longer.' },
      {
        solve: {
          title: 'Time on an arc',
          prompt: 'A G02 cuts a quarter circle of radius 20 mm at F200 (mm/min). How many seconds does the arc take?',
          answer: 9.42,
          tolerance: 0.05,
          unit: 'seconds',
          hints: [
            'A full circle is 2 × π × r long. A quarter circle is a quarter of that.',
            'Length = π × 20 ÷ 2 = 31.42 mm. Divide by 200 mm/min, then times 60.',
          ],
          solution: 'Length = 2 × π × 20 ÷ 4 = 31.42 mm. Time = 31.42 ÷ 200 = 0.157 min × 60 = 9.42 s.',
          after: 'About 9.4 seconds. CAM adds up every arc and line like this to give a cycle time.',
        },
      },
      {
        check: {
          ask: 'A program drills four holes with G81, then moves to X50 Y50 to start a pocket. There is no G80. What is the risk?',
          replies: ['The control may drill a fifth hole at X50 Y50', 'The spindle will stop', 'Nothing: G81 ends by itself'],
          right: 0,
          why: 'A canned cycle stays active until G80. On many controls the next X Y move drills another hole where you meant only to move.',
        },
      },
      { say: 'Most shops add a safe start line at the top of every program: units, absolute, cancel cycles and offsets. It clears whatever was left on.' },
      {
        note: {
          prompt: 'List the five bugs to hunt for, in your own words, and what each would do to a part or a machine.',
          example: 'Wrong H: the tool goes too deep or too shallow. G91 left on: moves land in the wrong place. No F: the control alarms or feeds wrong…',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we take speeds and feeds into inches and into the limits of a real machine.' },
    ],
    recap: [
      'G02 and G03 cut arcs; X Y give the end and I J the center, measured from the start on most controls.',
      'G43 with the right H number tells the control the length of the tool in the spindle.',
      'G81 and G83 drill in one line each, and G80 must cancel them.',
      'Hunt the common bugs in order, then simulate, then dry-run.',
    ],
    words: [
      { term: 'I and J', means: 'The arc center, given as X and Y distances from the arc’s start.' },
      { term: 'tool length offset', means: 'A stored length for each tool, called with G43 and an H number.' },
      { term: 'canned cycle', means: 'A one-line command for a common job such as drilling.' },
      { term: 'retract plane', means: 'The safe height R a drilling cycle returns to between holes.' },
      { term: 'peck drilling', means: 'Drilling in short steps, backing out to clear the chips (G83).' },
      { term: 'safe start line', means: 'A first block that resets units, modes and cycles.' },
    ],
    homework: {
      deed: 'Write and simulate a program with an arc and two drilled holes',
      how: 'Open a free G-code viewer such as NC Viewer. Write a program by hand for a 60 × 40 mm plate: a safe start line, an outline with one rounded corner (G02 or G03), and two holes with G81, then G80 and M30. Simulate it, fix every bug you see, and save the file and a screenshot. About 30 minutes.',
      link: 'https://ncviewer.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mfg302-6',
    title: 'Speeds and feeds in inches and real machine limits',
    minutes: 13,
    goals: [
      'Compute spindle speed and feed in inch units',
      'Adjust the feed when a machine cannot reach the speed you want',
      'Catch the common mistakes in a speeds and feeds sum',
    ],
    steps: [
      {
        say: 'In the U.S., most shops still work in inches. Today you run speeds and feeds in inch units, then meet a machine that cannot do what the chart says.',
        board: {
          title: 'MFG 302 · Lesson 6: Speeds and feeds, in real life',
          lines: [
            'The same ideas as lesson 2, in inches',
            'When the spindle is too slow',
            'Mistakes people make, and how to catch them',
          ],
        },
      },
      {
        say: 'The idea has not changed. Surface speed comes from the tool maker. Spindle speed follows from the diameter. Only the units are new.',
        board: {
          title: 'Inch formulas',
          lines: [
            'RPM = (SFM × 12) ÷ (π × D) ≈ 3.82 × SFM ÷ D',
            'SFM: surface feet per minute · D: tool diameter, inches',
            'IPM = RPM × flutes × chip load (inches per tooth)',
            'Example: 1/2" carbide in aluminum at 800 SFM',
          ],
        },
      },
      { say: 'Where does 3.82 come from? Twelve inches a foot, divided by pi. It is a shortcut every machinist knows by heart.' },
      { say: 'High-speed steel tools want far lower surface speeds than carbide, often a third or less. Always read the row for your tool’s material.' },
      { say: 'Chip loads in inches are tiny: a few thousandths. Write them with a zero in front, 0.003, so nobody misreads them.' },
      {
        solve: {
          title: 'Spindle speed in inches',
          prompt: 'A 1/2-inch carbide end mill cuts aluminum at 800 SFM. What spindle speed is that, in rpm? Use `RPM = 3.82 × SFM ÷ D`.',
          answer: 6112,
          tolerance: 15,
          unit: 'rpm',
          hints: [
            'D is 0.5 inch. Multiply 3.82 by 800 first.',
            '3.82 × 800 = 3,056. Divide by 0.5.',
          ],
          solution: 'RPM = 3.82 × 800 ÷ 0.5 = 3,056 ÷ 0.5 = 6,112 rpm. The exact formula, 800 × 12 ÷ (π × 0.5), gives 6,112 too.',
          after: 'About 6,100 rpm. Now check it against the machine.',
        },
      },
      { say: 'Is 6,112 sensible? A half-inch cutter at a few thousand rpm sounds right. Ask that question of every answer before you trust it.' },
      {
        say: 'Now the snag. Gus’s older mill tops out at 4,000 rpm. Many machines in small shops do. What do you do when the chart asks for more?',
        board: {
          title: 'When the machine says no',
          lines: [
            'Spindle max below the rpm you want? Run at the max',
            'Keep the chip load; the feed drops with the rpm',
            'Less metal per minute, but the tool is safe',
            'Never raise the chip load to win the time back',
          ],
        },
      },
      { say: 'Running slower than the chart is safe: the edge just sweeps more gently. Raising the chip load to catch up can snap the tool.' },
      {
        solve: {
          title: 'Feed at the machine’s limit',
          prompt: 'The same 1/2-inch tool has 3 flutes and a chip load of 0.003 inch per tooth. The mill’s top speed is 4,000 rpm. What feed rate do you program, in inches per minute?',
          answer: 36,
          unit: 'in/min',
          hints: [
            'Use the rpm the machine can really reach: 4,000.',
            'IPM = 4,000 × 3 × 0.003.',
          ],
          solution: 'IPM = RPM × flutes × chip load = 4,000 × 3 × 0.003 = 36 in/min. At the full 6,112 rpm it would have been 55 in/min.',
          after: '36 inches a minute. The chip is the same size, so the tool is as safe as at full speed.',
        },
      },
      {
        check: {
          ask: 'The chart asks for 6,000 rpm but your spindle maxes out at 4,000. How should you set the feed?',
          replies: ['Keep the feed the chart gave for 6,000 rpm', 'Double the chip load to make up the time', 'Keep the chip load, so the feed falls in proportion'],
          right: 2,
          why: 'Chip load is what the tool feels. Keep it, and the feed drops by 4,000 ÷ 6,000. Keeping the old feed at the lower rpm makes each tooth bite half again too deep.',
        },
      },
      {
        say: 'Most bad numbers come from a few slips. Learn them and you will spot them in your own sheets and in other people’s.',
        board: {
          title: 'Mistakes people make',
          lines: [
            'Radius used where the diameter belongs',
            'Millimeters and inches mixed in one sum',
            'Chip load read from the wrong material row',
            'Flute count left out of the feed',
            'Off by ten: 0.05 typed where 0.5 was meant',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet says a 1/2-inch end mill should run at 61,120 rpm. What most likely went wrong?',
          replies: ['The diameter was typed as 0.05 instead of 0.5', 'The flute count was left out', 'Nothing: spindles run that fast'],
          right: 0,
          why: '3.82 × 800 ÷ 0.05 = 61,120: ten times too fast. A quick look at the size of the answer catches it. Ordinary mills run up to about 10,000–15,000 rpm.',
        },
      },
      { say: 'So check every answer two ways. Is it the right size for this tool and machine? And does a second person, or a second method, get the same?' },
      {
        lab: {
          title: 'Tune a cut by ear and by chip',
          at: 2,
          intro: 'Come to the machining center. Gus will run the numbers you just worked out, then tune the cut by listening and by looking at the chips.',
          steps: [
            {
              do: 'Read the tool maker’s chart',
              see: 'For this 3-flute carbide tool in aluminum the chart gives 600–1,000 SFM, and 0.002–0.004 inch per tooth for a 1/2-inch cutter.',
            },
            {
              do: 'Pick a starting point',
              ask: 'Where does Gus start on a new job with a setup he does not know?',
              replies: ['At the top of every range', 'In the middle of the range, then adjust', 'At the bottom of every range'],
              right: 1,
              why: 'The middle is the safe guess. He then listens, looks at the chips and the finish, and moves up or down from there.',
            },
            {
              do: 'Listen to the first cut',
              see: 'A high squeal and a wavy finish: chatter. Gus pulls the tool further into its holder, so less of it sticks out, and cuts again. The squeal is gone.',
            },
            {
              do: 'Look at the chips',
              ask: 'The aluminum comes off as fine dust, not curls. What does that suggest?',
              replies: ['The chip load is too small, so the edge rubs', 'The chip load is too big', 'All is well'],
              right: 0,
              why: 'Dust means each tooth takes too thin a bite and rubs. A little more feed makes a proper chip that carries the heat away.',
            },
          ],
          record: 'What did Gus change to stop the chatter, and why might it work?',
          after: 'The chart gets you close. Your ears and the chips get you the rest of the way.',
        },
      },
      { say: 'A shorter tool is a stiffer tool. Halve the stick-out and the tool bends far less, which is why Gus’s fix worked.' },
      {
        explain: {
          ask: 'Explain why you keep the chip load the same when the machine cannot reach the rpm you want.',
          look: ['chip load', 'tooth', 'feed', 'rpm'],
          model: 'Chip load is how thick a bite each tooth takes, and that is what breaks or wears the tool. If the rpm drops, I lower the feed by the same share so every tooth still takes the same safe bite.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is a tool you will use for the rest of this class: your own speeds and feeds calculator.' },
    ],
    recap: [
      'In inches: RPM ≈ 3.82 × SFM ÷ D, and IPM = RPM × flutes × chip load.',
      'If the spindle cannot reach the rpm, run at its top speed and keep the chip load.',
      'Most bad numbers are a radius for a diameter, mixed units, a missing flute count or a slipped decimal.',
      'Check every answer for its size, then by a second method; tune by sound and chips.',
    ],
    words: [
      { term: 'SFM', means: 'Surface feet per minute: surface speed in inch units.' },
      { term: 'IPM', means: 'Inches per minute: feed rate in inch units.' },
      { term: 'chatter', means: 'Vibration in a cut that squeals and leaves a wavy finish.' },
      { term: 'stick-out', means: 'How far a tool reaches out of its holder.' },
      { term: 'spindle limit', means: 'The top speed a machine’s spindle can turn.' },
    ],
    homework: {
      deed: 'Build your own speeds and feeds calculator in a spreadsheet',
      how: 'In Google Sheets or Excel, make columns for surface speed, tool diameter, flutes, chip load and the machine’s top rpm. Add formulas for rpm and feed in both metric and inch, using MIN() to cap rpm at the machine’s top speed. Test it on this lesson’s answers (6,112 rpm; 36 in/min) and lesson 2’s (6,366 rpm). Save the file. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mfg302-7',
    title: 'Ladder logic practice: interlocks, counters, jams',
    minutes: 13,
    goals: [
      'Write an interlock so one conveyor runs only while the next one does',
      'Use a counter to fill a case and reset it',
      'Detect a jam with a timer, and avoid the classic ladder mistakes',
    ],
    steps: [
      {
        say: 'In lesson 3 you built a start-stop rung and a timer. Today you put them to work on a real packing line, and learn the bugs that trip people up.',
        board: {
          title: 'MFG 302 · Lesson 7: Ladder logic practice',
          lines: [
            'Interlocks: one machine waits on another',
            'Counters: count parts, fill a case, reset',
            'Jam detection with a timer',
            'The mistakes that cost a night shift',
          ],
        },
      },
      { say: 'Picture two belts. Conveyor 1 feeds conveyor 2. If conveyor 2 stops and conveyor 1 keeps going, boxes pile up at the joint and fall off.' },
      {
        say: 'The fix is an interlock. Put a contact for conveyor 2 running in series in conveyor 1’s rung. No conveyor 2, no conveyor 1.',
        board: {
          title: 'An interlock between belts',
          code: ' Start   Stop  C2_Run       C1\n|--] [--+--] [----] [------( )--|\n|  C1   |\n|--] [--+',
        },
      },
      { say: 'Read it as a sentence: conveyor 1 runs if it was started, and Stop is not pressed, and conveyor 2 is running. Every rung is a sentence like that.' },
      { say: 'Use a real running signal for C2_Run if you can, such as an auxiliary contact on its motor starter. It tells you the motor really started.' },
      {
        say: 'Next, counting. A count-up counter, CTU, adds one each time its input goes from false to true. At its preset, its Done bit comes on.',
        board: {
          title: 'Counters',
          lines: [
            'CTU adds 1 on each false-to-true of its input',
            'At the preset, its Done bit turns on',
            'RES (reset) sets the count back to zero',
            'Example: 12 boxes → case full → push it out, reset',
          ],
        },
      },
      {
        check: {
          ask: 'A box stops under the counting sensor and sits there for five seconds. How many counts does the CTU add?',
          replies: ['One per scan', 'Five', 'One'],
          right: 2,
          why: 'A counter counts edges, the moment the input turns from false to true. A box sitting still keeps the input true, which is one edge and one count.',
        },
      },
      {
        say: 'Now jams. If the sensor stays blocked far longer than a box takes to pass, something is stuck. A timer on the sensor turns that into an alarm.',
        board: {
          title: 'Jam detection',
          lines: [
            'TON on the box sensor, preset about twice normal',
            'Done bit → stop the belt and sound the alarm',
            'The alarm latches: it stays on after the box moves',
            'An operator clears the jam and presses reset',
          ],
        },
      },
      { say: 'Why twice normal? Long enough that a slow box is not a false alarm. Short enough that a real jam is caught before boxes stack up behind it.' },
      {
        solve: {
          title: 'How long a box blocks the sensor',
          prompt: 'A box 0.30 m long rides a belt moving at 0.15 m/s. In normal running, how many seconds does the box block the sensor?',
          answer: 2,
          unit: 'seconds',
          hints: [
            'Time = distance ÷ speed. The distance is the box’s own length.',
            '0.30 ÷ 0.15.',
          ],
          solution: 'The box blocks the beam from its front edge to its back edge: 0.30 m ÷ 0.15 m/s = 2 s. So a jam timer preset of about 4 s fits.',
          after: 'Two seconds, so a 4-second preset gives plenty of room.',
        },
      },
      {
        say: 'Now the mistakes. These are the ones a maintenance tech finds at 2 a.m. when a line misbehaves.',
        board: {
          title: 'Ladder mistakes people make',
          lines: [
            'The same coil in two rungs: the later rung wins',
            'Counter never reset, so Done stays on',
            'Stop logic written for the wrong kind of button',
            'A flickering sensor counts one box twice',
          ],
        },
      },
      {
        check: {
          ask: 'Two rungs both drive the coil Motor1. In one scan, the first rung is true and the second is false. What does Motor1 do?',
          replies: ['Turns on', 'Stays off: the later rung wins', 'Flickers on and off'],
          right: 1,
          why: 'Each rung writes the coil in turn. The last one written in the scan is what goes to the output. Drive each coil from one rung only.',
        },
      },
      { say: 'Fix a flickering sensor at the cause: a loose bracket, a dirty lens, a shiny part. A short on-delay can steady the signal, but find the cause first.' },
      { say: 'Before you change a running line’s program, save a backup copy and write down what you changed. You will want both if it goes wrong.' },
      {
        lab: {
          title: 'Count, case and catch a jam',
          at: 1,
          intro: 'Come to the robot arm bench. Mina has the cell’s PLC running a case packer program, with a box sensor and a counter set to 12.',
          steps: [
            {
              do: 'Run twelve boxes past the sensor',
              see: 'The counter on the laptop climbs 1, 2, 3… At 12 its Done bit lights, the pusher fires, and the case slides away.',
            },
            {
              do: 'Remove the reset rung and run more',
              ask: 'Mina deletes the reset. What happens when the next box arrives?',
              replies: ['The count goes to 13 and Done stays on, so the pusher stays out', 'The count starts again at 1', 'The PLC stops'],
              right: 0,
              why: 'With no reset, the count keeps climbing past the preset and Done stays true. The pusher stays out, and the next case is never counted.',
            },
            {
              do: 'Hold a box under the sensor',
              see: 'After four seconds the jam timer’s Done bit comes on, the belt stops and the red stack light flashes. It stays red after the box is lifted away.',
            },
            {
              do: 'Clear the jam and reset',
              see: 'Mina presses the blue reset button. The alarm clears, and the belt waits for Start, as it should. It never restarts on its own.',
            },
          ],
          record: 'Why should the jam alarm stay on until an operator resets it, even after the box has gone?',
          after: 'Interlocks, counters and timers. Most of a real line is just these three, used with care.',
        },
      },
      {
        solve: {
          title: 'Cases an hour',
          prompt: 'The belt brings 18 boxes a minute, and a case holds 12. How many full cases does the packer make in an hour?',
          answer: 90,
          unit: 'cases',
          hints: [
            'Boxes an hour = 18 × 60.',
            '1,080 boxes ÷ 12 a case.',
          ],
          solution: 'Boxes an hour = 18 × 60 = 1,080. Cases = 1,080 ÷ 12 = 90.',
          after: 'Ninety cases an hour. That is the number the manager will ask you for.',
        },
      },
      {
        note: {
          prompt: 'Write the case packer in words: the counter rung, the case-full rung and the reset rung.',
          example: 'Counter: each time the box sensor turns on, count up; preset 12. Case full: when the counter is done, fire the pusher. Reset: when the pusher is out, reset the counter.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we leave the rungs and look at the whole cell: how fast it runs, where it waits, and how far its guards must stand.' },
    ],
    recap: [
      'An interlock puts one machine’s running signal in another’s rung, so they run in the right order.',
      'A counter counts false-to-true edges; at its preset its Done bit comes on, and a reset clears it.',
      'A timer on a sensor detects a jam; the alarm should latch until an operator resets it.',
      'Drive each coil from one rung, reset every counter and fix flickering sensors at the cause.',
    ],
    words: [
      { term: 'interlock (logic)', means: 'A condition in a rung that lets a machine run only when another is ready.' },
      { term: 'CTU', means: 'A count-up counter in a PLC.' },
      { term: 'preset', means: 'The count or time at which a counter or timer is done.' },
      { term: 'latch', means: 'To hold an output on until something deliberately resets it.' },
      { term: 'edge', means: 'The moment a signal changes from false to true, or back.' },
    ],
    homework: {
      deed: 'Build a counter and a jam alarm in a free PLC simulator',
      how: 'In the free online ladder simulator you used for lesson 3, build three rungs: a counter that counts a “box” button with a preset of 5, a light that comes on when it is done, and a reset button. Then add a timer that raises an alarm if the box button is held for 4 seconds. Test each, and take a screenshot of each test. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mfg302-8',
    title: 'Cycle time, takt time and the safety distance',
    minutes: 14,
    goals: [
      'Compute takt time and find the bottleneck of a cell',
      'Compute a light curtain’s safety distance with the full formula',
      'Check your own numbers before anyone builds on them',
    ],
    steps: [
      {
        say: 'Last of the practice lessons. Today you size up a whole cell: is it fast enough for the orders, and is its light curtain far enough away?',
        board: {
          title: 'MFG 302 · Lesson 8: Is the cell fast and safe?',
          lines: [
            'Takt time: how fast the customer needs parts',
            'Cycle time and the bottleneck',
            'The safety distance, with the full formula',
            'Checking your own numbers',
          ],
        },
      },
      { say: 'Start with the customer. If they need 900 parts a shift, the cell must make one every so many seconds. That pace is called takt time.' },
      {
        say: 'Takt is the time you have divided by the parts you owe. Use working time, with breaks and meetings taken out.',
        board: {
          title: 'Takt time',
          lines: [
            'Takt = available working time ÷ demand',
            'One shift: 450 minutes of work, 900 parts wanted',
            'Takt = 27,000 s ÷ 900 = 30 s a part',
            'Every station must finish inside takt',
          ],
        },
      },
      {
        solve: {
          title: 'Takt time for a shift',
          prompt: 'A shift is 8 hours, with 30 minutes of breaks and meetings. The customer needs 900 parts a shift. What is the takt time, in seconds?',
          answer: 30,
          unit: 'seconds',
          hints: [
            'Working time = 480 − 30 = 450 minutes. Turn it into seconds.',
            '27,000 s ÷ 900 parts.',
          ],
          solution: 'Working time = 8 × 60 − 30 = 450 min = 27,000 s. Takt = 27,000 ÷ 900 = 30 s a part.',
          after: 'Thirty seconds. Now see whether the cell can keep that pace.',
        },
      },
      { say: 'Takt is set by the customer, not by the machines. If orders double, takt halves, and the cell must change to keep up.' },
      { say: 'Cycle time is how long each station really takes. Time each one several times with a stopwatch, and use the typical value, not the best one.' },
      {
        say: 'With parts flowing from station to station, the slowest one sets the pace for all. That station is the bottleneck.',
        board: {
          title: 'The bottleneck',
          lines: [
            'Robot load 12 s · mill 26 s · unload and check 8 s',
            'The slowest step sets the pace: 26 s',
            'Parts an hour = 3,600 ÷ 26 ≈ 138',
            'Takt is 30 s, so the cell keeps up, just',
          ],
        },
      },
      {
        check: {
          ask: 'The robot takes 12 s, the mill 26 s and the check 8 s. Your boss wants more parts an hour. Which station should you speed up first?',
          replies: ['The robot', 'The check', 'The mill'],
          right: 2,
          why: 'The mill is the bottleneck. Every other station already waits on it, so making them faster only makes them wait longer.',
        },
      },
      { say: 'Now safety. In lesson 4 you met S = K × T. The real standard, ISO 13855, adds a term for how fine the light curtain is.' },
      {
        say: 'A curtain with widely spaced beams can let fingers through, so it must stand further back. That extra distance is C.',
        board: {
          title: 'ISO 13855, closer to real',
          lines: [
            'S = K × T + C',
            'Try K = 2,000 mm/s; if S > 500 mm, redo with 1,600',
            'C = 8 × (d − 14) for a curtain that detects d mm',
            'T: measured stopping time plus the curtain’s response',
          ],
        },
      },
      { say: 'The d is the curtain’s resolution: the smallest object it is sure to see. A 14 mm curtain sees a finger, so C is zero. A 30 mm one sees a hand.' },
      {
        check: {
          ask: 'Two light curtains guard the same machine: one detects 14 mm objects, one 30 mm. Which may stand closer to the danger?',
          replies: ['The 30 mm curtain', 'The 14 mm curtain', 'Both stand at the same distance'],
          right: 1,
          why: 'For 14 mm, C = 8 × (14 − 14) = 0. For 30 mm, C = 128 mm. A finer curtain catches a finger sooner, so it needs less extra distance.',
        },
      },
      {
        solve: {
          title: 'Safety distance with C',
          prompt: 'A 30 mm light curtain guards a cell whose total stopping time is 0.25 s. First try K = 2,000 mm/s; if S comes out over 500 mm, redo it with K = 1,600. What is the safety distance, in mm?',
          answer: 528,
          tolerance: 1,
          unit: 'mm',
          hints: [
            'C = 8 × (30 − 14) = 128 mm. With K = 2,000: 500 + 128 = 628, which is over 500.',
            'Redo with 1,600: 1,600 × 0.25 + 128.',
          ],
          solution: 'C = 8 × (30 − 14) = 128 mm. With K = 2,000: 2,000 × 0.25 + 128 = 628 mm, over 500, so redo with K = 1,600: 400 + 128 = 528 mm. That is still over 500, so 528 mm stands.',
          after: '528 mm. A real design is checked by a qualified person against the full standard.',
        },
      },
      { say: 'Notice how much C added: 128 mm, a quarter of the total. A finer curtain lets the guard stand closer and saves floor space.' },
      {
        say: 'Before anyone builds on your number, check it. These four habits catch nearly every slip.',
        board: {
          title: 'Check your own work',
          lines: [
            'Units: seconds with seconds, mm with mm',
            'Size: a cell at 2 s a part, or a curtain 5 m back, is suspect',
            'Inputs: measure stopping time; do not take a brochure’s',
            'A second person redoes the sum from scratch',
          ],
        },
      },
      {
        lab: {
          title: 'Time the cell and test its stopping time',
          at: 1,
          intro: 'Come to the robot arm bench. Mina will run the cell for ten cycles while you time each station, then test how fast it stops.',
          steps: [
            {
              do: 'Time each station for ten cycles',
              see: 'Your stopwatch log: robot load 11–13 s, the mill 25–27 s, the check 7–9 s. The robot spends half of each cycle waiting at the mill door.',
            },
            {
              do: 'Name the bottleneck',
              ask: 'From your log, which station sets the pace of the cell?',
              replies: ['The robot, because it moves the most', 'The mill, the slowest at about 26 s', 'The check, because it is last'],
              right: 1,
              why: 'The slowest station sets the pace. The robot waiting at the mill door is the sign of a bottleneck downstream.',
            },
            {
              do: 'Measure the stopping time',
              see: 'Mina clips a stop-time meter to the arm and breaks the curtain at full speed. Over five tries the longest stop is 0.31 s.',
            },
            {
              do: 'Choose the value to design with',
              ask: 'The robot’s brochure says it stops in 0.20 s. You measured up to 0.31 s. Which do you use?',
              replies: ['0.20 s from the brochure', 'The average of the two', 'The measured 0.31 s, the worst case'],
              right: 2,
              why: 'Stopping time grows with load, speed and brake wear. Design with the longest time you measured, and retest it on a schedule.',
            },
          ],
          record: 'Write the cell’s bottleneck, its parts an hour, and the stopping time you would design with.',
          after: 'That is a real cell study: a stopwatch, a meter and a page of numbers anyone can check.',
        },
      },
      {
        explain: {
          ask: 'Explain why speeding up a station that is not the bottleneck does not raise the cell’s output.',
          look: ['bottleneck', 'slowest', 'wait'],
          model: 'Parts can only leave the cell as fast as the slowest station makes them. A faster robot just waits longer at the mill. Only a faster mill raises the output.',
        },
      },
      { say: 'That ends practice. From next time you work on cases from the shop floor: a customer, a manager, a broken line and a cell to sign off.' },
      { pause: PAUSE },
    ],
    recap: [
      'Takt time is working time divided by demand; every station must finish inside it.',
      'The slowest station is the bottleneck; improve it first, because the rest only wait.',
      'ISO 13855: S = K × T + C, with K = 2,000 or 1,600 mm/s and C from the curtain’s resolution.',
      'Check units and size, use measured stopping times, and have a second person redo the sum.',
    ],
    words: [
      { term: 'takt time', means: 'Working time divided by demand: the pace the customer needs.' },
      { term: 'cycle time', means: 'How long one station or cell really takes for one part.' },
      { term: 'bottleneck', means: 'The slowest step, which sets the pace of the whole line.' },
      { term: 'resolution', means: 'The smallest object a light curtain is sure to detect.' },
      { term: 'stopping time', means: 'Time from a curtain being broken until the hazard has stopped.' },
    ],
    homework: {
      deed: 'Time a repeated task at home and find its bottleneck',
      how: 'Pick a task with three or more steps you repeat, such as packing lunches for the week or folding and putting away laundry. Time each step three times with your phone’s stopwatch and write a table. Name the bottleneck and the items an hour. Change one thing at the bottleneck, time it again, and write down what changed. 20–40 minutes.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mfg302-9',
    title: 'A customer job: the quote and the first article',
    minutes: 14,
    goals: [
      'Name the documents that carry a CNC job through a shop',
      'Build a simple quote from setup, cycle time and material',
      'Run a first-article check and answer the customer in writing',
    ],
    steps: [
      {
        say: 'From today you work real cases. A customer emails a drawing and a model: 200 aluminum brackets, needed in three weeks. What happens next?',
        board: {
          title: 'MFG 302 · Lesson 9: From quote to first article',
          lines: [
            'The case: 200 brackets in 6061 aluminum',
            'The paperwork that carries the job',
            'The quote, worked out',
            'The first part, measured and reported',
          ],
        },
      },
      { say: 'In a job shop the programmer often quotes the job too. You know the cycle time better than anyone, so the price starts with you.' },
      {
        say: 'A job moves through the shop on a set of documents. Learn their names: you will meet them in every shop you ever work in.',
        board: {
          title: 'The job’s paperwork',
          lines: [
            'Drawing and model from the customer: check the revision',
            'Quote: setup + cycle time × quantity + material',
            'Traveler: the job’s route through the shop, signed off',
            'Setup sheet: work zero, fixture, tools, offsets',
            'First-article report: every dimension, measured',
          ],
        },
      },
      { say: 'First, check the revision letter on the drawing. Quoting or cutting from an old revision is one of the costliest mistakes in the trade.' },
      { say: 'Then read every tolerance and note. A tight tolerance or a hard material can double the time. Ask about anything unclear before you price it.' },
      {
        check: {
          ask: 'The drawing in the email is revision B. Your shop’s folder holds revision A from last year. Which do you quote and cut?',
          replies: ['Revision A, since you already have it', 'Revision B, after confirming with the customer it is the latest', 'Whichever is easier to make'],
          right: 1,
          why: 'Always work to the latest revision the customer has released, and confirm it in writing. Parts made to an old revision are scrap, however well cut.',
        },
      },
      { say: 'Next, run CAM and simulate to get a cycle time. For these brackets it says 4.5 minutes a part, and setup will take about 2 hours.' },
      {
        say: 'Now the quote. The shop charges a rate for each machine hour. It covers the machine, the operator, the power and the building.',
        board: {
          title: 'The quote',
          lines: [
            'Machine time: 2 h setup + 200 × 4.5 min = 17 h',
            'At $85 an hour: 17 × 85 = $1,445',
            'Material: $3.10 a part × 200 = $620',
            'Total $2,065: about $10.33 a part',
          ],
        },
      },
      {
        solve: {
          title: 'Price the job',
          prompt: 'Setup takes 2 hours. Each part takes 4.5 minutes. The shop rate is $85 an hour, and material is $3.10 a part. What is the total price for 200 parts, in dollars?',
          answer: 2065,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Machine hours = 2 + (200 × 4.5 ÷ 60).',
            '17 hours × $85, plus 200 × $3.10.',
          ],
          solution: 'Run time = 200 × 4.5 = 900 min = 15 h. Machine time = 15 + 2 = 17 h. 17 × $85 = $1,445. Material = 200 × $3.10 = $620. Total = $2,065.',
          after: '$2,065. Real quotes also add tooling, finishing and a margin, but this is the core.',
        },
      },
      { say: 'Write down how you got every number in the quote. When the job runs, compare the real hours with your guess. That is how quotes get better.' },
      {
        check: {
          ask: 'The customer asks for 400 brackets instead of 200. What happens to the price of each part?',
          replies: ['It stays exactly the same', 'It goes up', 'It falls a little, because setup is shared by more parts'],
          right: 2,
          why: 'Setup costs the same 2 hours whatever the quantity. Spread over 400 parts instead of 200, it adds less to each one.',
        },
      },
      { say: 'The customer accepts. Now the first article: you cut one part, then measure every dimension on the drawing before you run the rest.' },
      {
        say: 'Each measured value goes on the report beside its tolerance. Anything out, you fix and cut again. Nothing else runs until it all passes.',
        board: {
          title: 'The first article',
          lines: [
            'Cut one part; measure every dimension on the drawing',
            'Write the measured value beside each tolerance',
            'Out? Adjust the offset, cut, measure again',
            'Aerospace uses a set form for it: AS9102',
          ],
        },
      },
      {
        lab: {
          title: 'Measure the first bracket',
          at: 2,
          intro: 'Come to the machining center. Gus has just cut the first bracket. We measure it before any other part is cut.',
          steps: [
            {
              do: 'Check the calipers on a gauge block',
              see: 'Gus closes the calipers on a 50.000 mm gauge block. They read 50.00. The tool you measure with has to be checked first.',
            },
            {
              do: 'Measure the bracket’s width',
              ask: 'The drawing says 50.00 ± 0.05 mm. The part measures 50.08. Is it good?',
              replies: ['Yes, it is close enough', 'No, it is 0.03 mm over the top limit of 50.05', 'Yes, tolerances are only a guide'],
              right: 1,
              why: 'The limits are 49.95 to 50.05. A width of 50.08 is 0.03 mm over the top. It fails, however close it looks.',
            },
            {
              do: 'Choose the fix',
              ask: 'The outline is cut with cutter compensation. Which change takes 0.08 mm off the width?',
              replies: ['Make the tool’s diameter wear offset 0.08 mm smaller', 'Make the drawing say 50.10', 'Slow the feed by 10%'],
              right: 0,
              why: 'A smaller diameter offset moves the path 0.04 mm inward on each side, which takes 0.08 mm off the width. The program stays as it is.',
            },
            {
              do: 'Cut and measure again',
              see: 'The second bracket measures 50.01. Gus writes 50.01 on the first-article report, signs it and moves the traveler to the next step.',
            },
          ],
          record: 'Write the limits of 50.00 ± 0.05 mm, and say why the calipers were checked before the part was.',
          after: 'Measure, adjust, measure again, and write it down. That is how a shop proves a part.',
        },
      },
      { say: 'Cutter compensation, G41 and G42, offsets the path by the tool’s radius. A small wear value in the table fine-tunes size without touching the program.' },
      { say: 'Last, the customer hears from you. A short, clear email with the price, the date and any question about the drawing wins repeat work.' },
      {
        code: {
          title: 'Email the customer your quote',
          kind: 'write',
          prompt: 'Write a short email to the customer: the price for 200 brackets ($2,065), when they can ship, and one question about the drawing’s revision. Two or three short paragraphs.',
          starter: 'Hi, price is about 2k. Let me know.',
          tests: [
            { name: '50 to 160 words', words: [50, 160] },
            { name: 'Gives the price, $2,065', uses: '\\$\\s?2,?065' },
            { name: 'Asks about the revision', uses: 'revision|rev\\b', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Two to four paragraphs', paragraphs: [2, 4] },
          ],
          hints: [
            'Open with the job: 200 brackets in 6061 aluminum, and the price.',
            'Then the ship date, and a question: is revision B the latest drawing? Close with your name.',
          ],
          solution: 'Hello Ms. Rivera,\n\nThank you for sending the bracket drawing. We can make 200 brackets in 6061 aluminum for $2,065, which includes material and setup. We can ship them within three weeks of your order.\n\nOne question before we start: is revision B the latest drawing? We want to be sure we cut the current version.\n\nBest regards,\nSam, CNC programmer',
          review: 'Clear price and date, a real question about the revision, polite and short.',
          after: 'Short and clear. A customer who gets that email knows exactly what happens next.',
        },
      },
      {
        note: {
          prompt: 'List the five documents of a CNC job in your own words, and what each one is for.',
          example: 'Drawing: what to make. Quote: the price. Traveler: the route through the shop. Setup sheet: how to set up the machine. First-article report: proof the first part is right.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A job moves on its documents: drawing, quote, traveler, setup sheet and first-article report.',
      'A quote starts with machine hours (setup plus cycle time × quantity) times the shop rate, plus material.',
      'The first article is measured dimension by dimension; nothing else runs until it passes.',
      'Tell the customer the price, the date and any question in a short, clear email.',
    ],
    words: [
      { term: 'job shop', means: 'A shop that makes parts to order for many customers.' },
      { term: 'traveler', means: 'The paper or digital route that goes with a job through the shop.' },
      { term: 'setup sheet', means: 'Instructions for setting up a machine for one job.' },
      { term: 'first article', means: 'The first part of a run, fully measured before the rest are cut.' },
      { term: 'shop rate', means: 'What a shop charges for one hour of a machine’s time.' },
      { term: 'cutter compensation', means: 'G41/G42: shifting the path by the tool’s radius, fine-tuned by a wear offset.' },
    ],
    homework: {
      deed: 'Write a setup sheet for a simple part you can hold',
      how: 'Pick a simple object you could imagine machined: a phone stand, a bracket, a block. Sketch it with at least three dimensions and one tolerance. Then write a one-page setup sheet: stock size and material, work zero, how it is held, a tool list with rpm and feed from your calculator, the operations in order, and the dimensions to check on the first article. Save it as a document or a photo of the page. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mfg302-10',
    title: 'A manager’s request: cut the tooling cost per part',
    minutes: 13,
    goals: [
      'Work out tooling cost per part, including tool-change time',
      'Read tool wear on the floor and keep a tool life log',
      'Recommend a change to a manager with numbers behind it',
    ],
    steps: [
      {
        say: 'Today’s case. Your manager writes: tooling spend is up 20% this quarter. Can you find out why, and cut it? You have a week.',
        board: {
          title: 'MFG 302 · Lesson 10: Tooling cost per part',
          lines: [
            'Cost per part, not price per tool',
            'Reading wear on the shop floor',
            'Faster is not always cheaper',
            'A reply the manager can act on',
          ],
        },
      },
      { say: 'Start with facts, not opinions. Pull the tool life log: which tools were changed, how many parts each made, and why each was pulled.' },
      { say: 'Spend can rise for many reasons: more orders, a new material, a price rise, or tools wearing out faster. The log tells you which.' },
      {
        check: {
          ask: 'Tooling spend rose 20%, but the shop also made 20% more parts. What has happened to tooling cost per part?',
          replies: ['It rose 20%', 'It fell 20%', 'It stayed about the same'],
          right: 2,
          why: 'Spend and output rose together, so the cost per part barely moved. Always divide by the parts made before you call a rise a problem.',
        },
      },
      {
        say: 'A carbide insert has several cutting edges. Turn it in its pocket and you have a fresh edge. Cost per edge is the first number.',
        board: {
          title: 'Cost per part from tooling',
          lines: [
            'Insert $12, 4 cutting edges = $3 an edge',
            'Each edge lasts 30 parts → $0.10 a part',
            'Plus the change: 1 min of machine at $85/h ≈ $1.42',
            'Per part: ($3 + $1.42) ÷ 30 ≈ $0.147',
          ],
        },
      },
      {
        solve: {
          title: 'Tooling cost per part',
          prompt: 'An insert costs $12 and has 4 edges. Each edge lasts 30 parts. Changing an edge stops the machine for 1 minute, at a shop rate of $85 an hour. What is the tooling cost per part, in dollars?',
          answer: 0.147,
          tolerance: 0.002,
          unit: 'dollars',
          hints: [
            'Edge cost = 12 ÷ 4 = $3. Change cost = 85 ÷ 60 for one minute.',
            '($3 + $1.417) ÷ 30 parts.',
          ],
          solution: 'Edge = $12 ÷ 4 = $3. Change = $85 ÷ 60 = $1.417. Per edge: $4.417. Per part: $4.417 ÷ 30 = $0.147.',
          after: 'About 15 cents a part. Notice the change time is a third of it.',
        },
      },
      { say: 'Now the wear. Shops change an edge at a set wear limit, not when it breaks. A broken edge can scrap the part and damage the holder.' },
      {
        say: 'The usual limit is the width of the flank wear land. Test standards such as ISO 3685 use about 0.3 mm for carbide.',
        board: {
          title: 'Tool wear on the floor',
          lines: [
            'Flank wear land: change at about 0.3 mm',
            'Tool life counters in the control count parts or minutes',
            'A presetter measures each tool before it goes in',
            'Log each edge: parts made, and why it was pulled',
          ],
        },
      },
      {
        lab: {
          title: 'Read the wear on a used insert',
          at: 2,
          intro: 'Come to the machining center. Gus has pulled an insert at the end of its count. We look at it under a loupe with a scale.',
          steps: [
            {
              do: 'Look at the flank under the loupe',
              see: 'Just under the cutting edge is a shiny, flat band. That is the flank wear land. On the scale it is about 0.35 mm wide.',
            },
            {
              do: 'Judge it against the limit',
              ask: 'The shop’s limit is 0.3 mm. This edge reads 0.35 mm. What does that tell you?',
              replies: ['The edge was run a little past its limit, so the count is set too high', 'It could have run twice as long', 'The loupe is broken'],
              right: 0,
              why: 'It went past 0.3 mm before the counter pulled it. Lower the count a little so edges come out at the limit, not past it.',
            },
            {
              do: 'Read the control’s tool life page',
              see: 'Tool 5: limit 30 parts, made 30, status expired. The control will not start tool 5 again until the edge is turned and the count reset.',
            },
            {
              do: 'Fill in the log',
              ask: 'Which line in the log is most useful to the manager?',
              replies: ['“Insert changed”', '“T5, 30 parts, flank wear 0.35 mm, normal wear”', '“Tool was bad”'],
              right: 1,
              why: 'A useful log line says which tool, how many parts and why it was pulled. A hundred lines like it show the pattern.',
            },
          ],
          record: 'Write a tool life log line for the insert Gus just pulled.',
          after: 'A tool life log is dull to keep and priceless when someone asks why spend went up.',
        },
      },
      { say: 'The log shows the cause: a new operator raised the speed to shorten the cycle. The cycle got 10% shorter, but each edge now makes only 15 parts.' },
      {
        check: {
          ask: 'Raising the speed cut the cycle 10%, but each edge now lasts 15 parts instead of 30. Before calling it good or bad, what must you do?',
          replies: ['Compare total cost per part, machine time and tooling, both ways', 'Keep it: a shorter cycle always wins', 'Undo it: tool cost always matters most'],
          right: 0,
          why: 'Faster cutting saves machine time but spends more tools and more stops. Only the total cost per part, worked out both ways, says which wins.',
        },
      },
      {
        say: 'That is lesson 2’s Taylor rule at work. There is a speed with the lowest total cost, between too slow and too fast.',
        board: {
          title: 'Faster is not always cheaper',
          lines: [
            'Faster cutting: a shorter cycle, less machine cost',
            'But tool life falls fast, and changes stop the machine',
            'The lowest cost per part sits in between',
            'Find it with trial cuts and the log, not hope',
          ],
        },
      },
      { say: 'You also try a better insert: $15, four edges, but its coating makes each edge last 60 parts at the normal speed.' },
      { say: 'Before you trust the 60, run a trial: one shift with the new insert, wear measured at each change, every part checked.' },
      {
        solve: {
          title: 'What the better insert saves in a year',
          prompt: 'The new insert costs $15 with 4 edges, each lasting 60 parts. An edge change still costs $1.417 in machine time. The old cost was $0.1472 a part. The shop makes 20,000 of these parts a year. How much does the new insert save a year, in dollars?',
          answer: 1222,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            'New cost per part = ($15 ÷ 4 + $1.417) ÷ 60.',
            'New = $0.0861 a part. Saving = (0.1472 − 0.0861) × 20,000.',
          ],
          solution: 'New edge = $15 ÷ 4 = $3.75. Per edge with the change: $5.167. Per part: $5.167 ÷ 60 = $0.0861. Saving = ($0.1472 − $0.0861) × 20,000 = $1,222 a year.',
          after: 'About $1,200 a year from an insert that costs $3 more. That is the kind of number a manager can approve.',
        },
      },
      { say: 'Now the reply. Managers read the first lines and decide. Put the answer first and the working after it.' },
      {
        say: 'Keep it to what the manager needs to act on.',
        board: {
          title: 'Your reply to the manager',
          lines: [
            'The cause, in one line',
            'What it costs now, per part and per year',
            'What you propose, and what it saves',
            'What you will check next, and when',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain to a manager why the cheapest insert to buy is not always the cheapest per part.',
          look: ['edges', 'life', 'per part', 'change'],
          model: 'What matters is cost per part. A pricier insert with more life spreads its price and its change time over more parts, so each part can cost less even though the insert costs more.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Tooling cost per part = (cost per edge + the cost of changing it) ÷ parts per edge.',
      'Change edges at a wear limit, about 0.3 mm of flank wear, and log every change with its reason.',
      'Faster cutting is only cheaper if total cost per part falls; work it out both ways.',
      'Answer a manager with the cause, the cost, the proposal and the saving, first.',
    ],
    words: [
      { term: 'insert', means: 'A small replaceable cutting tip with several edges, clamped in a holder.' },
      { term: 'flank wear', means: 'The flat, worn band that grows just below a cutting edge.' },
      { term: 'tool life log', means: 'A record of each tool change: tool, parts made and why.' },
      { term: 'presetter', means: 'A bench instrument that measures a tool’s length before it goes in the machine.' },
      { term: 'cost per part', means: 'What one part costs, with every cost shared over the parts made.' },
    ],
    homework: {
      deed: 'Price a real cutting tool and work out its cost per part',
      how: 'On a tool supplier’s public website, look up the price of a real carbide insert or end mill. Assume a life (from the maker’s data, or 30 parts an edge) and a shop rate of $85 an hour. In a spreadsheet, work out cost per edge, change cost and cost per part. Compare it with a second, pricier tool. Write three sentences recommending one. Save the sheet. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mfg302-11',
    title: 'A call from the night shift: troubleshooting a line',
    minutes: 14,
    goals: [
      'Troubleshoot a stopping line in a safe, set order',
      'Find a root cause with the 5 Whys instead of patching a symptom',
      'Measure a line’s health with OEE and hand off what you did',
    ],
    steps: [
      {
        say: 'Today’s case: the night supervisor emails you. The packing line stopped eleven times last night on a jam alarm, but nobody found a jam.',
        board: {
          title: 'MFG 302 · Lesson 11: Troubleshooting a line',
          lines: [
            'The case: false jam alarms on the night shift',
            'Safety first, then a set order of work',
            'Root cause with the 5 Whys',
            'OEE: how healthy is the line?',
          ],
        },
      },
      {
        say: 'Before you touch anything: who may do what. Opening panels and testing live circuits is work for qualified, authorized people only.',
        board: {
          title: 'Safety first',
          lines: [
            'Lock out and tag out before hands go into a machine',
            'Live electrical tests: qualified people, with the right PPE',
            'In the U.S.: OSHA’s lockout rule and NFPA 70E',
            'Never jumper out a guard or a sensor to “test” it',
          ],
        },
      },
      { say: 'Much of the work needs no tools at all. You ask questions, read the alarm history, and watch the program run from a laptop.' },
      {
        say: 'Troubleshooting has an order. Skip steps and you fix the wrong thing, or the right thing for the wrong reason.',
        board: {
          title: 'Troubleshoot in order',
          lines: [
            'Ask: what, when, how often, and what changed?',
            'Look: the alarm history and the I/O lights',
            'Go online with the PLC and watch the rung',
            'Fix the cause, not the symptom',
            'Confirm it, write it up, tell the next shift',
          ],
        },
      },
      {
        check: {
          ask: 'The alarm happens only on the night shift. What is the most useful first question?',
          replies: ['Who is to blame on nights?', 'What is different at night: people, parts, temperature, cleaning?', 'Can we turn the alarm off at night?'],
          right: 1,
          why: 'A fault tied to a time points to something that changes with it. Ask what differs, not who. Blame stops people from telling you what they saw.',
        },
      },
      { say: 'Nights, it turns out, is when the cleaning crew washes down the line. Keep that in mind as we go to the cell.' },
      { say: 'Talk to the people who were there. An operator who watched the stops often knows more than any log. Listen, and thank them.' },
      {
        lab: {
          title: 'Chase the false jam alarm',
          at: 1,
          intro: 'Come to the robot arm bench. Mina has set the cell up to act like the packing line. Let’s find the fault the right way.',
          steps: [
            {
              do: 'Read the alarm history',
              see: 'JAM AT SENSOR 3, eleven times between 11 p.m. and 5 a.m. None on days. Each note from the operator says: no box found.',
            },
            {
              do: 'Go online and watch the rung',
              see: 'With the belt empty, the Sensor 3 input turns on and stays on. The jam timer counts to 4 s and its Done bit stops the belt.',
            },
            {
              do: 'Lock out and look at the sensor',
              ask: 'With the line locked out, you find the sensor bracket loose. The eye is tilted toward the side rail. What is the root cause?',
              replies: ['The PLC program', 'The loose bracket, which lets the eye see the rail', 'The night shift operators'],
              right: 1,
              why: 'Tilted, the eye sees the rail and reports a box that is not there. The program did its job: it saw a blocked sensor for 4 s and stopped.',
            },
            {
              do: 'Weigh the quick fix',
              ask: 'Someone suggests raising the jam timer to 20 s so the alarms stop. Is that a good fix?',
              replies: ['Yes, there would be fewer alarms', 'No: it hides the cause, and real jams would pile up for 20 s'],
              right: 1,
              why: 'It treats the symptom. The sensor would still be wrong, and a real jam would go unnoticed far longer. Fix the bracket.',
            },
            {
              do: 'Fix it and prove it',
              see: 'Mina re-aims the eye, tightens the bracket with a lock washer, removes the lock and tests ten boxes. The input turns on only when a box passes.',
            },
          ],
          record: 'Write the fault, the cause, the fix and how you proved it, in four lines.',
          after: 'Ask, look, go online, fix the cause, prove it. That order works on almost any machine.',
        },
      },
      {
        say: 'To find a root cause, ask “why?” until you reach something you can fix for good. Five times is a guide, not a rule.',
        board: {
          title: 'The 5 Whys',
          lines: [
            'Why did the belt stop? The jam timer tripped',
            'Why? Sensor 3 stayed on with no box',
            'Why? The eye was tilted toward the rail',
            'Why? Its bracket worked loose',
            'Why? The wash-down hose knocks it; no lock washer',
          ],
        },
      },
      { say: 'The last why gives the lasting fix: a lock washer, and a guard plate so the hose cannot strike the bracket. Add the bracket to the weekly checks.' },
      { say: 'Notice that the answer was not “the sensor is bad”. Swapping a good sensor would have cost money and fixed nothing for long.' },
      { say: 'How do you tell a manager what the stops cost? Most plants use one number for that: overall equipment effectiveness, OEE.' },
      {
        say: 'OEE multiplies three shares. Availability: running time out of planned time. Performance: speed against rated speed. Quality: good parts out of all.',
        board: {
          title: 'OEE',
          lines: [
            'OEE = availability × performance × quality',
            'Example: 0.90 × 0.95 × 0.98 = 0.838, about 84%',
            'Every unplanned stop eats availability',
            'Track it shift by shift to see a fix work',
          ],
        },
      },
      {
        solve: {
          title: 'The line’s OEE',
          prompt: 'The line was planned to run 480 minutes and stopped for 48. While running, it ran at 95% of its rated speed, and 98% of its parts were good. What was its OEE, in percent?',
          answer: 83.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Availability = (480 − 48) ÷ 480.',
            '0.90 × 0.95 × 0.98, then times 100.',
          ],
          solution: 'Availability = 432 ÷ 480 = 0.90. OEE = 0.90 × 0.95 × 0.98 = 0.838, or 83.8%.',
          after: 'About 84%. Fix the false stops and availability, and OEE, go up.',
        },
      },
      {
        check: {
          ask: 'Which part of OEE did the false jam alarms hurt most?',
          replies: ['Availability', 'Quality', 'None of them, as no parts were scrapped'],
          right: 0,
          why: 'Each stop took running time away from planned time, which is availability. The parts made were fine, so quality was not hurt.',
        },
      },
      { say: 'Last, close the loop. Write a short note in the maintenance log and tell the night supervisor what you found, what you did and what to watch for.' },
      {
        note: {
          prompt: 'Write the 5 Whys for a fault you have met: a printer, a bike, a Wi-Fi network, anything. End with a fix that lasts.',
          example: 'The Wi-Fi drops. Why? The router restarts. Why? It overheats. Why? It sits in a closed cabinet. Fix: move it to an open shelf.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Safety first: lock out before hands go in; live electrical work is for qualified people only.',
      'Work in order: ask what changed, read the alarms, go online, fix the cause, prove it, write it up.',
      'Ask “why?” until you reach a cause you can fix for good, not a symptom you can hide.',
      'OEE = availability × performance × quality; every unplanned stop lowers availability.',
    ],
    words: [
      { term: 'root cause', means: 'The underlying reason a fault happens; fix it and the fault stays gone.' },
      { term: '5 Whys', means: 'Asking “why?” again and again to get from a symptom to a root cause.' },
      { term: 'going online', means: 'Connecting a laptop to a PLC to watch its program run live.' },
      { term: 'OEE', means: 'Overall equipment effectiveness: availability × performance × quality.' },
      { term: 'availability', means: 'Running time as a share of planned production time.' },
      { term: 'NFPA 70E', means: 'The U.S. standard for electrical safety in the workplace.' },
    ],
    homework: {
      deed: 'Write a 5 Whys root-cause page for a real nuisance you have',
      how: 'Pick a problem that keeps coming back in your own life: the Wi-Fi drops, you run late on Mondays, a drawer sticks. Write down when it happens and what changed. Ask “why?” until you reach a cause you can fix, try the fix, and write one paragraph on what you changed and how you will know it worked. Do not open or rewire anything plugged into the wall; that is for a qualified person. 20–30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mfg302-12',
    title: 'Signing off a cell: standards, risk and the handoff',
    minutes: 14,
    goals: [
      'Name the U.S. rules and standards behind a robot cell',
      'Walk through a risk assessment and a sign-off checklist',
      'Hand a cell over to production in a clear written note',
    ],
    steps: [
      {
        say: 'Last case of this unit. The new robot cell is built. Before production may use it, someone must check it and sign it off. This time it is you.',
        board: {
          title: 'MFG 302 · Lesson 12: Signing off a cell',
          lines: [
            'The rules behind a cell',
            'Risk assessment, step by step',
            'The sign-off walk',
            'The handoff, and when to say no',
          ],
        },
      },
      {
        say: 'You do not invent the rules. In the U.S., a few documents set them, and your company adds its own on top.',
        board: {
          title: 'The rules behind a cell (U.S.)',
          lines: [
            'OSHA 1910.212: machines must be guarded',
            'OSHA 1910.147: lockout/tagout',
            'ANSI/A3 R15.06: industrial robot safety (ISO 10218)',
            'ISO 12100: how to carry out a risk assessment',
            'Plus your state’s rules and your company’s own',
          ],
        },
      },
      { say: 'OSHA rules are law. The ANSI and ISO standards are how industry meets them in practice, and inspectors and courts look to them.' },
      { say: 'Standards are revised every few years. The robot standard was updated in 2025. Always check you have the current edition.' },
      {
        say: 'A risk assessment is the heart of it. You go task by task, because people get hurt doing tasks, not standing still.',
        board: {
          title: 'Risk assessment, step by step',
          lines: [
            'List every task: run, load, clear a jam, maintain, clean',
            'For each: the hazard, and who is exposed',
            'Rate how bad it could be and how likely',
            'Reduce: design it out, guard it, then warn and train',
            'Re-rate what is left, and sign it',
          ],
        },
      },
      { say: 'The order of the fixes matters. Design out the hazard if you can. Guards next. Signs and training last, because people forget and signs fade.' },
      {
        check: {
          ask: 'Operators reach past the robot to clear jams on the infeed belt. Which fix belongs highest in the order?',
          replies: ['A warning sign on the fence', 'Training the operators to be careful', 'Moving the jam point outside the fence so no one reaches in'],
          right: 2,
          why: 'Designing the hazard out beats guarding it, and guarding beats warning. If the jam can be cleared from outside, no one is near the robot at all.',
        },
      },
      { say: 'Many tasks in the cell have the cleaning crew and maintenance in them, not only operators. Ask each group what they really do there.' },
      {
        lab: {
          title: 'Walk the cell with the sign-off checklist',
          at: 1,
          intro: 'Come to the robot arm bench. Mina has the cell running. You have the checklist. Test each safeguard; do not take any of them on trust.',
          steps: [
            {
              do: 'Open the gate while the arm runs',
              see: 'The arm stops within a moment, and the PLC shows the safety relay open. The conveyor stops too. You tick the line.',
            },
            {
              do: 'Close the gate',
              ask: 'You close the gate. The arm stays still. Is that right?',
              replies: ['No, it should restart at once', 'Yes: a restart needs a deliberate reset from outside', 'It depends on the shift'],
              right: 1,
              why: 'Closing a guard must never restart the machine by itself. Someone could still be inside. Restart takes a reset from where the cell can be seen.',
            },
            {
              do: 'Press each emergency stop',
              see: 'Three e-stops, three stops. Each one stays pressed in until it is twisted out, and the cell still waits for a reset afterward.',
            },
            {
              do: 'Check the fence line',
              ask: 'There is a 30 cm gap under the fence beside the conveyor. What do you do?',
              replies: ['Sign off and mention it later', 'Record it as a failed item; it is fixed and rechecked before sign-off', 'Put a sign up asking people not to crawl under'],
              right: 1,
              why: 'A gap a person can reach or crawl through defeats the fence. It is a failed item. The cell is not signed off until it is closed and checked again.',
            },
          ],
          record: 'Write each check you made, and whether it passed or failed.',
          after: 'Every line tested, one failure found and fixed. That is what a signature on a sign-off means.',
        },
      },
      { say: 'Use the stopping time you measured, not the brochure’s. And use the worst of your tests, not the average.' },
      { say: 'Then stand where the curtain stands, and measure to the nearest point the robot can reach. A tape measure settles it.' },
      {
        solve: {
          title: 'Distance from the measured stopping time',
          prompt: 'Three stopping tests gave 0.28, 0.31 and 0.34 s. The light curtain adds 0.02 s of response, and it detects 14 mm objects, so C = 0. Using ISO 13855 (try K = 2,000; if S is over 500 mm, use 1,600), what is the safety distance, in mm?',
          answer: 576,
          tolerance: 1,
          unit: 'mm',
          hints: [
            'T = the worst test plus the curtain’s response = 0.34 + 0.02 = 0.36 s.',
            '2,000 × 0.36 = 720, over 500. So use 1,600 × 0.36.',
          ],
          solution: 'T = 0.34 + 0.02 = 0.36 s. With K = 2,000: 720 mm, over 500, so use K = 1,600: 1,600 × 0.36 + 0 = 576 mm.',
          after: '576 mm. If the curtain stands closer than that, it fails the sign-off.',
        },
      },
      {
        say: 'Production needs more than a working cell. They need the papers that let them run it safely after you leave.',
        board: {
          title: 'The handoff package',
          lines: [
            'The risk assessment and the safety circuit tests',
            'Stopping-time results and safety distances',
            'A program backup, with its version and date',
            'Operator instructions and the alarm list',
            'Training records: who was shown what',
          ],
        },
      },
      {
        say: 'Last, ethics. Sooner or later someone asks you to skip a check to make a ship date. Your answer is no, and you say it in writing.',
        board: {
          title: 'When to say no',
          lines: [
            'Never bypass a guard to make a date',
            'Put a concern in writing, to the person who decides',
            'In the U.S., OSHA protects workers who report hazards',
            'Your name on a sign-off means you checked',
          ],
        },
      },
      {
        check: {
          ask: 'A supervisor asks you to mute the light curtain for a week, so operators can reach in faster. What do you do?',
          replies: ['Refuse, explain the risk in writing, and offer a safe way to speed up the task', 'Mute it, since the supervisor asked', 'Mute it only on the night shift'],
          right: 0,
          why: 'Muting a curtain so people can reach into a moving cell is exactly what guards exist to prevent. Say no, write it down, and help find a safe fix.',
        },
      },
      { say: 'Now write the handoff note. Short, specific, and complete enough that someone who missed every meeting can run the cell safely.' },
      {
        code: {
          title: 'Hand the cell over to production',
          kind: 'write',
          prompt: 'Write a short handoff email to the production supervisor: the cell passed its sign-off, what was fixed, the safety distance, the training, and where the documents are.',
          starter: 'Hi, the cell is done. Let me know if there are problems.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'Mentions the risk assessment', uses: 'risk assessment', flags: 'i' },
            { name: 'Gives the stopping time or safety distance', uses: 'stopping time|safety distance|\\d+\\s?mm', flags: 'i' },
            { name: 'Says who was trained', uses: 'train', flags: 'i' },
            { name: 'Two to five paragraphs', paragraphs: [2, 5] },
          ],
          hints: [
            'Start with the result: the cell passed its sign-off today. Then the one item that failed and how it was fixed.',
            'Add the safety distance, who was trained, and where the folder is. Close with who to call.',
          ],
          solution: 'Hi Dana,\n\nThe new robot cell passed its sign-off today and is ready for production from Monday. One item failed at first: a 30 cm gap under the fence by the conveyor. It has been closed and rechecked.\n\nThe risk assessment is signed. The worst stopping time we measured was 0.34 s, and the light curtain stands at 600 mm, beyond the 576 mm required. Your four operators on both shifts were trained on Thursday; the training sheet is signed.\n\nThe program backup, alarm list and all test results are in the cell folder on the shared drive. Call me with any questions.\n\nSam',
          review: 'Leads with the result, names the fix, gives real numbers, covers training and where the documents are.',
          after: 'Anyone who reads that knows the cell is safe to run, and why.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order of fixes in a risk assessment, and why signs and training come last.',
          example: 'Design the hazard out first, then guard it, then warn and train. Signs fade and people forget, but a hazard that is gone cannot hurt anyone.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'In the U.S., OSHA sets the law; ANSI/A3 R15.06 (ISO 10218) and ISO 12100 show how to meet it.',
      'Assess risk task by task, then fix in order: design it out, guard it, then warn and train.',
      'Test every safeguard yourself, use the worst measured stopping time, and sign only what you checked.',
      'Hand off a cell with its documents and a clear note, and never bypass a guard to make a date.',
    ],
    words: [
      { term: 'risk assessment', means: 'A task-by-task study of hazards, how bad and how likely, and their fixes.' },
      { term: 'sign-off', means: 'A signed record that a machine was checked and is fit to use.' },
      { term: 'muting', means: 'Switching a safety device off on purpose for a time.' },
      { term: 'hierarchy of controls', means: 'The order of fixes: remove the hazard, guard it, then warn and train.' },
      { term: 'handoff', means: 'Passing a finished job, with its documents, to the people who will run it.' },
    ],
    homework: {
      deed: 'Do a risk assessment of one machine at home or work',
      how: 'Pick one machine you use: a lawn mower, a blender, a paper shredder, a treadmill. Without taking anything apart, list every task (use, clean, clear a jam, store), the hazard in each, how bad and how likely, the safeguard that exists, and one improvement. Use a table with one row per task. Save it. 20–40 minutes.',
      link: 'https://www.osha.gov/machine-guarding',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mfg302-13',
    title: 'Your project: plan a machine-ready job package',
    minutes: 13,
    goals: [
      'Choose a small real part that fits the project',
      'Plan its stock, work zero, operations and tools',
      'Estimate how much metal comes off and how long roughing takes',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a machine-ready job package for a part you design, from the model to simulated G-code.',
        board: {
          title: 'MFG 302 · Your Project: Plan It',
          lines: [
            'One part, four lessons, yours to keep',
            'Model → toolpath → simulated G-code → setup sheet',
            'Today: pick the part, sketch it, plan the cuts',
          ],
        },
      },
      {
        say: 'Here is what you will have at the end. It is what a programmer hands a machinist before the first chip is cut.',
        board: {
          title: 'What you hand in at the end',
          lines: [
            'A CAD model, and a drawing with tolerances',
            'Toolpaths, and a G-code file you have simulated',
            'A setup sheet: stock, work zero, tools, speeds and feeds',
            'A cycle time and a cost per part',
            'A one-page summary to show',
          ],
        },
      },
      {
        say: 'Pick a part that is small, real and simple enough to finish well. A part done well beats a clever one half-done.',
        board: {
          title: 'Pick a part that fits',
          lines: [
            'Fits in a 100 × 100 × 25 mm block of aluminum',
            'Two to four operations: face, pocket, drill, chamfer',
            'Something real: a key tray, a phone stand, a bracket',
            'Nothing that needs more than a 3-axis mill',
          ],
        },
      },
      { say: 'The software is free. Autodesk Fusion is free for personal use and includes CAM. Onshape has a free plan for modeling.' },
      { say: 'To simulate G-code you can use NC Viewer in a browser, or CAMotics, a free program you install.' },
      { say: 'Fusion’s free license limits a few features, such as rapid moves. That is fine here: you are proving a plan, not running a factory.' },
      { say: 'Our example is Sam’s key tray: a 60 × 40 mm aluminum block with a pocket for keys and a hole to screw it to a shelf.' },
      {
        say: 'Sam’s plan, written before any software is opened.',
        board: {
          title: 'Sam’s plan',
          lines: [
            'Stock: 60 × 40 × 10 mm block of 6061 aluminum, squared',
            'Op 1 face the top 0.5 mm · Op 2 pocket 50 × 30 × 4, R5',
            'Op 3 drill a 6 mm hole in the pocket floor · Op 4 chamfer',
            'Tools: 10 mm and 6 mm end mills, 6 mm drill, chamfer mill',
            'Work zero: front-left corner, on the top face',
          ],
        },
      },
      {
        check: {
          ask: 'The pocket’s inside corners have a 5 mm radius. Which end mill cannot finish those corners?',
          replies: ['A 6 mm end mill', 'A 12 mm end mill', 'A 4 mm end mill'],
          right: 1,
          why: 'An end mill leaves its own radius in a corner. A 12 mm tool has a 6 mm radius, larger than the 5 mm corner. Pick a tool with a radius below the corner’s.',
        },
      },
      { say: 'Draw it first on paper, with every dimension and at least one tolerance. If you cannot draw it, you are not ready to model it.' },
      { say: 'Now two rough numbers. They are not the final answer. They are a yardstick to judge the CAM software’s answer by.' },
      {
        solve: {
          title: 'How much metal comes out of the pocket',
          prompt: 'Sam’s pocket is 50 mm by 30 mm and 4 mm deep. Ignoring the rounded corners, how much metal does it remove, in cubic millimeters?',
          answer: 6000,
          unit: 'mm³',
          hints: [
            'Volume = length × width × depth.',
            '50 × 30 × 4.',
          ],
          solution: 'Volume = 50 × 30 × 4 = 6,000 mm³. The rounded corners leave a little metal in, about 86 mm³ in all, so the true figure is a touch under.',
          after: '6,000 cubic millimeters, about the size of six sugar cubes.',
        },
      },
      {
        solve: {
          title: 'Roughing time',
          prompt: 'Facing takes 0.5 mm off the 60 × 40 mm top. Add that to the 6,000 mm³ pocket. If roughing removes 1,500 mm³ a minute, how many minutes does all the roughing take?',
          answer: 4.8,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Facing volume = 60 × 40 × 0.5 = 1,200 mm³.',
            '(1,200 + 6,000) ÷ 1,500.',
          ],
          solution: 'Facing = 60 × 40 × 0.5 = 1,200 mm³. Total = 1,200 + 6,000 = 7,200 mm³. Time = 7,200 ÷ 1,500 = 4.8 min.',
          after: 'About five minutes of roughing. CAM will give a closer figure next time; this one tells you if it is sane.',
        },
      },
      {
        check: {
          ask: 'Where should Sam set work zero for this part?',
          replies: ['Anywhere, as long as the program knows', 'At a corner or center that is easy to find on the real block, on its top face', 'Under the vise'],
          right: 1,
          why: 'Work zero must be a point the machinist can touch off on the real stock. A corner or the center of the top face is easy to find and to check.',
        },
      },
      { say: 'Plan the four sittings: today you plan. Next you model and program. Then you check and improve. Last you finish and show it.' },
      { say: 'Cutting it in real life? Only on a machine you are trained on, at a school or makerspace, under its staff’s rules. Simulation is enough here.' },
      {
        note: {
          prompt: 'Write your part in four lines: what it is for, its size and material, its operations in order, and where work zero is.',
          example: 'A key tray for my desk. 60 × 40 × 10 mm, 6061 aluminum. Face, pocket, drill, chamfer. Work zero: front-left corner, top face.',
        },
      },
      { pause: 'Any questions so far? Picking the part is the hardest step, so ask now if you are unsure yours is the right size.' },
    ],
    recap: [
      'The project is a machine-ready job package: model, toolpaths, simulated G-code, setup sheet, cost.',
      'Pick a small, real 3-axis part in aluminum with two to four operations.',
      'Plan stock, work zero, operations and tools on paper before you open any software.',
      'Rough numbers, volume removed and roughing time, tell you later whether CAM is sane.',
    ],
    words: [
      { term: 'job package', means: 'Everything a machinist needs to make a part: drawing, program, setup sheet.' },
      { term: 'stock', means: 'The raw block the part is cut from.' },
      { term: 'operation', means: 'One machining step, such as facing, pocketing or drilling.' },
      { term: 'inside corner radius', means: 'The rounded corner a pocket must have, at least the tool’s radius.' },
    ],
    homework: {
      deed: 'Plan your part: sketch, operations, tools and work zero',
      how: 'Choose a small part within the limits on the board. Draw it on paper with every dimension and at least one tolerance. Write the stock size, the operations in order, a tool for each, and where work zero is. Estimate the volume removed. Then set up a free CAD account (Fusion for personal use, or Onshape). Photograph the sketch and save the plan. About 40 minutes.',
      link: 'https://www.autodesk.com/products/fusion-360/personal',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mfg302-14',
    title: 'Your project: model it, program it, simulate it',
    minutes: 14,
    goals: [
      'Model your part and set up its CAM job',
      'Choose speeds and feeds for your tools and your machine',
      'Post the program and simulate the G-code file itself',
    ],
    steps: [
      {
        say: 'Today you do the work: model the part, set up CAM, make the toolpaths, post the G-code and simulate it.',
        board: {
          title: 'MFG 302 · Your Project: Do It',
          lines: [
            'Model the part from your sketch',
            'Set up CAM: stock, work zero, tools',
            'Rough, then finish; simulate every operation',
            'Post to G-code and simulate the file',
          ],
        },
      },
      { say: 'Model from your sketch, not from memory. Every dimension on paper becomes a dimension in the model. If they differ, one of them is wrong.' },
      {
        say: 'In CAM, work through the setup in this order. Each step builds on the last.',
        board: {
          title: 'The order of work in CAM',
          lines: [
            'Setup: stock size and work zero (the WCS)',
            'Tool library: your real tools, real flute counts',
            'Op 1 face · Op 2 adaptive rough · Op 3 finish',
            'Op 4 drill · Op 5 chamfer',
            'Simulate with stock shown: watch for red collisions',
          ],
        },
      },
      { say: 'Adaptive roughing keeps the tool’s engagement steady, so it can cut deep and fast without overloading. Most CAM programs have a version of it.' },
      { say: 'Roughing leaves a little stock, say 0.2 mm, on the walls and floor. The finishing pass takes it off cleanly to size.' },
      {
        check: {
          ask: 'In CAM you set the stock to 60 × 40 × 10 mm, but the real block on your bench is 62 × 41 × 10. What should you do?',
          replies: ['Nothing: CAM will cope', 'Set the CAM stock to the real block’s size', 'Make the part smaller'],
          right: 1,
          why: 'CAM plans every cut from the stock you give it. Wrong stock means air cuts, or a first cut far deeper than planned. Measure the real block and enter that.',
        },
      },
      { say: 'Compare CAM’s roughing time with your estimate from last time. If they differ by far more than half, find out why before going on.' },
      {
        say: 'Now the speeds and feeds, from your own calculator. Sam’s 6 mm carbide end mill in aluminum shows the method.',
        board: {
          title: 'Sam’s finishing tool',
          lines: [
            '6 mm, 3-flute carbide, aluminum: Vc = 250 m/min',
            'N = 1000 × 250 ÷ (π × 6) ≈ 13,260 rpm',
            'The mill’s limit is 10,000 rpm: run at 10,000',
            'Chip load 0.03 mm a tooth: F = 10,000 × 3 × 0.03',
          ],
        },
      },
      {
        solve: {
          title: 'The rpm the chart asks for',
          prompt: 'A 6 mm carbide end mill cuts aluminum at Vc = 250 m/min. What spindle speed does that call for, in rpm? Use `N = 1000 × Vc ÷ (π × D)`.',
          answer: 13263,
          tolerance: 20,
          unit: 'rpm',
          hints: [
            '1000 × 250 = 250,000. π × 6 = 18.85.',
            '250,000 ÷ 18.85.',
          ],
          solution: 'N = 1000 × 250 ÷ (3.1416 × 6) = 250,000 ÷ 18.85 = 13,263 rpm.',
          after: 'About 13,300 rpm, more than many mills can give.',
        },
      },
      {
        solve: {
          title: 'The feed at the machine’s limit',
          prompt: 'Sam’s mill tops out at 10,000 rpm. Keeping the chip load at 0.03 mm a tooth on this 3-flute tool, what feed rate does Sam program, in mm/min?',
          answer: 900,
          unit: 'mm/min',
          hints: [
            'Run at the limit, 10,000 rpm, and keep the chip load.',
            'F = 10,000 × 3 × 0.03.',
          ],
          solution: 'F = N × z × fz = 10,000 × 3 × 0.03 = 900 mm/min. The chip load is kept, so the tool is as safe as at full speed.',
          after: '900 mm/min. Put that in the tool library, not just in your head.',
        },
      },
      { say: 'Do the same for every tool. A drill’s feed is per turn, not per tooth: the maker gives it in mm per revolution.' },
      {
        say: 'When every operation simulates cleanly, post the program. Pick the post-processor for the machine you have in mind, or a common one.',
        board: {
          title: 'Post, then prove the file',
          lines: [
            'Pick a post: your machine’s, or a common Fanuc or Haas one',
            'Open the .nc file in NC Viewer or CAMotics',
            'Read the header: G21, G90, G54, the first tool',
            'Check each tool change: T, M06, G43 with the matching H',
          ],
        },
      },
      { say: 'Then open the posted G-code in a separate simulator. You are checking the file the machine would really read, not the CAM’s picture of it.' },
      {
        check: {
          ask: 'Your CAM simulation is perfect. Why simulate the posted G-code file as well?',
          replies: ['The post-processor can change units, offsets or moves on the way out', 'There is no reason; it is the same thing', 'The file is too short to check'],
          right: 0,
          why: 'The machine reads the file, not the CAM screen. A wrong post, units or a missing offset shows up only in the file itself.',
        },
      },
      {
        lab: {
          title: 'Gus proves a student’s program',
          at: 2,
          intro: 'Come to the machining center. Gus will run a past student’s key tray program the way he would any new job, and you will spot the faults.',
          steps: [
            {
              do: 'Load the file into the control',
              see: 'The control’s graphics draw the pocket, the hole and the chamfer. The header says G21 G90 G54. Units, mode and work offset all match the setup sheet.',
            },
            {
              do: 'Check the clearance height',
              ask: 'The graphics show the tool moving at Z2 across the vise jaws, which stand 5 mm above the part. What is the fix?',
              replies: ['Raise the clearance height in CAM above the jaws, and post again', 'Slow the feed down', 'Nothing: the jaws are below the tool'],
              right: 0,
              why: 'At Z2 the tool would hit a jaw 5 mm high. Model the vise in CAM, or raise the clearance height above it, and post a new file.',
            },
            {
              do: 'Dry-run it in the air',
              see: 'With the new file and Z zero raised 50 mm, the tool traces every move in the air. Gus checks each tool’s first plunge on the distance-to-go readout.',
            },
            {
              do: 'Compare the cycle time',
              ask: 'CAM said 11 minutes. The dry run takes 13. What is the likely reason?',
              replies: ['The machine is broken', 'Real acceleration, tool changes and slower corners that CAM did not fully count', 'The dry run cut extra metal'],
              right: 1,
              why: 'CAM estimates often ignore how a real machine speeds up, slows for corners and changes tools. The real time is usually a bit longer.',
            },
          ],
          record: 'What would you add to your own CAM setup after seeing this, so the same fault cannot happen to you?',
          after: 'A clean simulation is a good start, not a finish. Gus trusts what he has proved himself.',
        },
      },
      { say: 'Save as you go: the CAD file, the CAM file, the G-code and a screenshot of each simulation. Name them with the part and a version: tray_v1.nc.' },
      { say: 'Next time you check the whole thing against a list and make one real improvement.' },
      {
        explain: {
          ask: 'Explain in your own words why roughing leaves a little stock for a finishing pass.',
          look: ['finish', 'stock', 'size', 'surface'],
          model: 'Roughing removes most of the metal fast, but the tool bends and leaves a rough surface. Leaving a little stock lets a light finishing pass cut the walls and floor to size with a clean surface.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Model from your sketch, then set up CAM: stock, work zero, real tools, then operations in order.',
      'Rough with adaptive clearing, leave a little stock, and finish to size.',
      'Take speeds and feeds from your calculator, capped at your machine’s spindle limit.',
      'Post the program and simulate the G-code file itself, then save every file with a version.',
    ],
    words: [
      { term: 'WCS', means: 'Work coordinate system: the work zero set in CAM, G54 on the machine.' },
      { term: 'adaptive roughing', means: 'A roughing path that keeps tool engagement steady so it can cut deep and fast.' },
      { term: 'stock to leave', means: 'Metal left on by roughing for the finishing pass to remove.' },
      { term: 'clearance height', means: 'The height the tool moves at between cuts, above every clamp.' },
      { term: 'tool library', means: 'The CAM list of your tools with their sizes, flutes, speeds and feeds.' },
    ],
    homework: {
      deed: 'Model your part, make its toolpaths and simulate the G-code',
      how: 'Model your part from your sketch. In CAM, set the stock and work zero, add your tools with speeds and feeds from your calculator, and make each operation. Post the program, open the file in NC Viewer or CAMotics, and simulate it. Save the CAD file, the G-code and a screenshot of each simulation. If you have been trained on a school or makerspace mill, cut it only under its staff’s rules. 45 minutes.',
      link: 'https://ncviewer.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mfg302-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check your program against a written checklist',
      'Check the part against its drawing and find the cause of a miss',
      'Make one improvement and measure what it gained',
    ],
    steps: [
      {
        say: 'Your program runs in the simulator. Today you check it like a professional would, then make it better, and prove the gain with numbers.',
        board: {
          title: 'MFG 302 · Your Project: Check and Improve',
          lines: [
            'Check the program against a list',
            'Check the part against the drawing',
            'Make one change that matters, and measure it',
          ],
        },
      },
      { say: 'A checklist is not for beginners only. Pilots and surgeons use them every day, because a tired expert skips steps too.' },
      {
        say: 'Here is a program checklist. Every item on it is something you learned in this class.',
        board: {
          title: 'Program checklist',
          lines: [
            'Units G21, absolute G90, the right work offset G54',
            'Each tool: the matching H, and the spindle on before cutting',
            'Clearance above every clamp; no rapid into stock',
            'Pocket corner radius at least the tool’s radius',
            'Ends with the spindle off (M05) and M30',
          ],
        },
      },
      { say: 'Go through the file line by line with the list beside you. Mark each item pass or fail. Do not trust your memory of what you set.' },
      { say: 'Add your own lines to the list. Every bug you have ever made belongs on it, so you never make it twice.' },
      {
        check: {
          ask: 'Your checklist finds T2 M06 followed by G43 H01. The simulator showed no problem. What do you do?',
          replies: ['Leave it, since the simulator was fine', 'Delete the G43 line', 'Fix it to H02, post again and re-simulate'],
          right: 2,
          why: 'Many simulators do not model the offset table, so they cannot see a wrong H. On a real machine it would cut at the wrong depth. Fix it and re-check.',
        },
      },
      { say: 'Next, the part itself. Most simulators let you measure the simulated part. Check every dimension on your drawing against it.' },
      { say: 'A simulation shows the path, not a bending tool. So we also look at a real part, cut from a program much like yours.' },
      {
        lab: {
          title: 'Check a part against its drawing',
          at: 0,
          intro: 'Come to the demonstration table. Gus cut a key tray from a past student’s program. We check it the way you will check yours on screen.',
          steps: [
            {
              do: 'Check the calipers first',
              see: 'Gus closes the calipers on a 25 mm gauge block. They read 25.00. Now any reading on the part can be trusted.',
            },
            {
              do: 'Measure the pocket width',
              ask: 'The drawing says 30.00 ± 0.05 mm. The pocket measures 29.93. Is it good?',
              replies: ['Yes, it is within 0.1', 'No, it is 0.02 under the bottom limit of 29.95', 'Yes, small pockets do not matter'],
              right: 1,
              why: 'The limits are 29.95 to 30.05. 29.93 is 0.02 mm under. It fails, so we look for the cause.',
            },
            {
              do: 'Find the cause',
              ask: 'The walls are slightly tapered: the pocket is narrower at the bottom than at the top. There was no finishing pass. What is the likely cause?',
              replies: ['The tool bent under the roughing load and left extra metal low on the wall', 'The drawing is wrong', 'The calipers are worn'],
              right: 0,
              why: 'A long tool deflects under heavy cuts, most at its tip. A light finishing pass at full depth takes off the leftover metal and straightens the wall.',
            },
            {
              do: 'Add a finishing pass and cut again',
              see: 'With 0.2 mm left by roughing and a light finishing pass, the next tray measures 30.01 top and bottom. The walls are straight.',
            },
          ],
          record: 'Write the measurement, the limits, the cause and the fix, as you would in a revision log.',
          after: 'Measure, find the cause, change one thing, measure again. That is improvement you can prove.',
        },
      },
      {
        say: 'Now improve one thing. Choose the change that matters most for your part, and measure before and after.',
        board: {
          title: 'Improve one thing',
          lines: [
            'Cycle time: adaptive roughing, fewer tool changes',
            'Finish: a light finishing pass, climb milling',
            'Tool life: the right chip load, less stick-out',
            'Measure before and after; keep the better one',
          ],
        },
      },
      { say: 'On a rigid CNC mill, climb milling usually gives a better finish and longer tool life than conventional milling. Most CAM uses it by default.' },
      { say: 'Sam chose cycle time. He swapped a slow pocket path for adaptive roughing and cut out one tool change. The time fell from 14.5 to 9.8 minutes.' },
      {
        solve: {
          title: 'How much time did Sam save?',
          prompt: 'Sam’s cycle time fell from 14.5 minutes to 9.8 minutes. By what percent did it fall?',
          answer: 32.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Saving = 14.5 − 9.8 = 4.7 minutes.',
            '4.7 ÷ 14.5 × 100.',
          ],
          solution: 'Saving = 14.5 − 9.8 = 4.7 min. Percent = 4.7 ÷ 14.5 × 100 = 32.4%.',
          after: 'About a third faster. That is a number worth putting on a résumé.',
        },
      },
      {
        solve: {
          title: 'What the saving is worth per part',
          prompt: 'At a shop rate of $85 an hour, what are Sam’s 4.7 saved minutes worth on each part, in dollars?',
          answer: 6.66,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'The rate per minute is 85 ÷ 60.',
            '4.7 × 1.4167.',
          ],
          solution: 'Rate per minute = $85 ÷ 60 = $1.4167. Saving = 4.7 × $1.4167 = $6.66 a part.',
          after: '$6.66 a part. On a run of 200 that is over $1,300.',
        },
      },
      {
        say: 'Keep a record of every change: what, why and what it did. That record is called a revision log.',
        board: {
          title: 'A revision log',
          lines: [
            'v1 → v2: H01 fixed to H02 on T2 (checklist)',
            'v2 → v3: adaptive roughing; 14.5 → 9.8 min',
            'v3 → v4: finishing pass; pocket now 30.01',
            'Each line: what changed, why, and the result',
          ],
        },
      },
      { say: 'If you can, ask a classmate or a friend to read your checklist with you. A fresh pair of eyes finds what you have stopped seeing.' },
      {
        check: {
          ask: 'You make three changes at once and the cycle time drops 2 minutes. What is the problem?',
          replies: ['There is none: faster is faster', 'You cannot tell which change did what, or whether one made things worse', 'Three changes are too few'],
          right: 1,
          why: 'Change one thing at a time and measure. Then you know what each change was worth, and can undo one that hurt quality.',
        },
      },
      {
        note: {
          prompt: 'Write your own revision log so far: each version, what changed, why, and the result.',
          example: 'v1 first post. v2: raised clearance to 15 mm above the vise (collision in sim). v3: adaptive roughing; 12.0 → 8.6 min.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check every program against a written checklist, line by line, even when the simulator is happy.',
      'Check the part against every dimension on the drawing; when one misses, find the cause.',
      'Improve one thing at a time, and measure before and after.',
      'Keep a revision log: what changed, why, and what it did.',
    ],
    words: [
      { term: 'checklist', means: 'A written list of checks, worked item by item, pass or fail.' },
      { term: 'tool deflection', means: 'A tool bending under the cutting load, leaving extra metal.' },
      { term: 'climb milling', means: 'Milling with the cutter turning so it takes its thickest bite first.' },
      { term: 'revision log', means: 'A record of each version: what changed, why and the result.' },
    ],
    homework: {
      deed: 'Check your program with a checklist and improve one thing',
      how: 'Copy the program checklist from the board. Work through your G-code file line by line and mark each item pass or fail, fixing every fail. Measure your simulated part against your drawing. Then choose one improvement, make it, post again, and compare the cycle time or the result before and after. Write the revision log. Save the new file with a new version number. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mfg302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Assemble a finished job package with a cost per part',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in CNC and automation',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the job package, put a price on the part, and learn how to show the work to someone who might hire you.',
        board: {
          title: 'MFG 302 · Your Project: Finish and Show',
          lines: [
            'The finished job package',
            'A cost per part',
            'On a résumé, in a portfolio, in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A job package is one tidy document. Someone who has never met you should be able to set up the machine from it.',
        board: {
          title: 'The job package',
          lines: [
            'Cover: part name, material, quantity, revision',
            'Drawing, setup sheet, tool list with speeds and feeds',
            'The G-code file name and a simulation screenshot',
            'Cycle time, cost per part and the revision log',
          ],
        },
      },
      { say: 'Make it a single PDF, in that order. Put the version and date on the cover, and the file names exactly as they are saved.' },
      { say: 'Now put a price on it, as you did for the brackets in lesson 9. Sam quotes 50 key trays at his improved cycle time.' },
      {
        solve: {
          title: 'Price per key tray',
          prompt: 'Setup takes 1.5 hours. Each tray takes 9.8 minutes. The shop rate is $85 an hour, and material is $4 a tray. What is the price per tray for 50 trays, in dollars?',
          answer: 20.43,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Machine hours = 1.5 + (50 × 9.8 ÷ 60) = 1.5 + 8.167.',
            '9.667 h × $85 = $821.67. Add 50 × $4, then divide by 50.',
          ],
          solution: 'Run = 50 × 9.8 = 490 min = 8.167 h. Machine = 9.667 h × $85 = $821.67. Material = $200. Total = $1,021.67. Per tray = $1,021.67 ÷ 50 = $20.43.',
          after: 'About $20 a tray. Now you know what your design costs to make, not just what it looks like.',
        },
      },
      {
        check: {
          ask: 'At the old cycle time of 14.5 minutes, would the price per tray be higher or lower?',
          replies: ['Lower', 'Higher, by about $6.66 a tray', 'The same'],
          right: 1,
          why: 'Each tray would take 4.7 more minutes of machine time, worth 4.7 × $85 ÷ 60 = $6.66. The improvement from last lesson shows up in the price.',
        },
      },
      {
        say: 'Now the résumé. One line, built on a strong verb, what you did, the tools, and a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Verb + what + tools + a number',
            '“Programmed a 4-operation aluminum part in Fusion CAM;',
            'cut simulated cycle time 32% with adaptive roughing.”',
            'Link to the portfolio page with the job package',
          ],
        },
      },
      { say: 'Be honest about what it was. “Simulated” is the right word if it was not cut. Interviewers respect an honest simulation and catch an inflated claim.' },
      { say: 'For a portfolio, show the model, the simulation screenshot and one page of the setup sheet, with a short caption for each.' },
      { say: 'A free website builder, a shared drive folder or a GitHub page all work. What matters is a link you can send.' },
      {
        say: 'In an interview, tell it as a short story. The STAR shape keeps you on track.',
        board: {
          title: 'In an interview: STAR',
          lines: [
            'Situation: a key tray to make in aluminum',
            'Task: a program a machinist could run safely',
            'Action: CAM, a checklist, one fix at a time',
            'Result: a 32% faster cycle, $20.43 a part',
            'Bring a mistake you caught, and how',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a mistake in your project. Which answer serves you best?',
          replies: ['“I did not make any.”', '“My checklist caught a wrong length offset the simulator missed.”', '“The software made some errors.”'],
          right: 1,
          why: 'Everyone makes mistakes. Showing that you catch them, and change your process so they do not happen again, is exactly what employers look for.',
        },
      },
      { say: 'What next? It depends on whether you want to run machines, program them, or automate whole lines. All three are in demand.' },
      {
        say: 'Here are good next steps, most of them free or low-cost.',
        board: {
          title: 'What to learn next',
          lines: [
            'NIMS credentials for machinists (in the U.S.)',
            'A community college CNC or mechatronics course',
            'A PLC maker’s free intro course, and a simulator',
            'Makerspace time on a real mill, after its training',
            'Then MFG 303: tolerances, fixtures and inspection',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and portfolio caption',
          kind: 'write',
          prompt: 'Write a résumé line for your project, then a two- or three-sentence portfolio caption. Name the tools, give at least one number, and say honestly whether it was cut or simulated.',
          starter: 'I did a CNC project for class.',
          tests: [
            { name: '35 to 110 words', words: [35, 110] },
            { name: 'Names CAM or G-code', uses: 'CAM|G-code', flags: 'i' },
            { name: 'Gives a number: a percent, minutes or dollars', uses: '\\d+(\\.\\d+)?\\s?(%|percent|min|minutes)|\\$\\d' },
            { name: 'Says whether it was simulated or cut', uses: 'simulat|machined|cut on', flags: 'i' },
            { name: 'Two paragraphs: the line and the caption', paragraphs: [2, 2] },
          ],
          hints: [
            'Start the résumé line with a verb: Programmed, Designed, Planned. Add the tools and the 32% or the cycle time.',
            'Then a blank line, and a caption: what the part is, what you did, and one thing you caught or improved.',
          ],
          solution: 'Programmed a four-operation aluminum key tray in Fusion CAM; cut simulated cycle time 32% (14.5 to 9.8 minutes) with adaptive roughing.\n\nA key tray I designed, programmed and simulated from model to G-code. A checklist caught a wrong tool length offset the simulator missed, and a finishing pass brought the pocket to size. The full job package prices it at $20.43 a part for 50.',
          review: 'An action verb, real tools, honest about simulation, at least one true number, and a caption that tells what was done and caught.',
          after: 'That is a line you can defend in any interview, because every word of it is true.',
        },
      },
      { say: 'You started this class with a rectangle in G-code. You finish it with a job package, a price and a story. Well done. Keep the files.' },
      {
        explain: {
          ask: 'Explain how you would tell an interviewer about your project in under a minute, using the STAR shape.',
          look: ['situation', 'task', 'action', 'result'],
          model: 'Situation: I wanted a key tray made in aluminum. Task: write a program a machinist could run safely. Action: I modeled it, programmed it in CAM, checked it with a list and improved it one change at a time. Result: a 32% shorter simulated cycle and a $20.43 cost per part.',
        },
      },
      { pause: 'Any questions, about the project or about what to do next? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A job package is one document: cover, drawing, setup sheet, tools, G-code, cycle time, cost and log.',
      'Price a part from setup and cycle time at the shop rate, plus material, divided by quantity.',
      'On a résumé: verb, what, tools and a true number, and say honestly if it was simulated.',
      'Next steps: NIMS credentials, a CNC or PLC course, supervised time on a real mill, then MFG 303.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your work that you can show an employer.' },
      { term: 'STAR', means: 'Situation, task, action, result: a shape for telling an interview story.' },
      { term: 'NIMS', means: 'The National Institute for Metalworking Skills, which sets U.S. machining credentials.' },
      { term: 'mechatronics', means: 'The field that joins mechanics, electronics and control, as in automated lines.' },
    ],
    homework: {
      deed: 'Finish your job package and show it to one person',
      how: 'Put your job package together as one PDF: cover, drawing, setup sheet, tool list, simulation screenshot, cycle time, cost per part and revision log. Write your résumé line and portfolio caption. Then show it to one person, a teacher, a friend in the trade or a classmate, and ask what they would change. Write down their answer. 30–45 minutes.',
      link: 'https://www.nims-skills.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In G-code, what is the difference between G00 and G01?',
    replies: ['G00 is a rapid that does not cut; G01 is a straight cut at feed rate', 'G00 is clockwise; G01 is counterclockwise', 'G00 starts the spindle; G01 stops it', 'G00 is inches; G01 is millimeters'],
    right: 0,
    why: 'G00 moves at top speed and does not cut. G01 moves in a straight line at the feed rate F. Arcs are G02 and G03, units are G20 and G21, and the spindle is M03 and M05.',
  },
  {
    ask: 'A machine is in absolute mode (G90) and the tool is at X20. The next block is G01 X5. Where does it go?',
    replies: ['X25', 'X15', 'X5', 'X0'],
    right: 2,
    why: 'In absolute mode every X is measured from work zero, so X5 goes to 5 units from zero. In incremental mode it would have gone 5 units further, to X25.',
  },
  {
    ask: 'What does a post-processor do?',
    replies: ['Measures the finished part', 'Checks the program for safety', 'Cleans the chips from the machine', 'Writes the toolpath as G-code for one machine'],
    right: 3,
    why: 'CAM produces a generic toolpath. The post-processor translates it into the particular dialect of the machine’s control, so the same program can be written for many machines.',
  },
  {
    ask: 'A 20 mm cutter cuts steel at a surface speed of 100 m/min. About what spindle speed is that?',
    replies: ['1,590 rpm', '5,000 rpm', '500 rpm', '6,280 rpm'],
    right: 0,
    why: 'N = 1000 × Vc ÷ (π × D) = 100,000 ÷ (3.1416 × 20) = about 1,592 rpm. Using 20 mm in the wrong place or forgetting the factor of 1000 gives the other answers.',
  },
  {
    ask: 'A 4-flute cutter turns at 1,500 rpm with a chip load of 0.04 mm per tooth. What feed rate is that?',
    replies: ['60 mm/min', '600 mm/min', '240 mm/min', '2,400 mm/min'],
    right: 2,
    why: 'F = N × z × fz = 1,500 × 4 × 0.04 = 240 mm/min.',
  },
  {
    ask: 'Why does a tool wear out faster when the chip load is far too small?',
    replies: ['The tool takes bigger bites', 'The edge rubs instead of cutting, which builds heat', 'The chips are too large to leave', 'The spindle turns too slowly'],
    right: 1,
    why: 'With a chip too thin, the edge rubs over the metal instead of shearing it. Rubbing makes heat, and the heat stays in the tool and wears it.',
  },
  {
    ask: 'A tool lasts 100 minutes at one speed. With n = 0.25, you double the speed. About how long does it last?',
    replies: ['50 minutes', 'About 6 minutes', '25 minutes', '200 minutes'],
    right: 1,
    why: 'Life scales as (V₁ ÷ V₂)^(1/n) = (1/2)⁴ = 1/16. So 100 minutes becomes about 6 minutes. Speed is the strongest lever on tool life.',
  },
  {
    ask: 'A start-stop rung drops out the moment Start is released. What is missing?',
    replies: ['The Stop button', 'A timer', 'A coil', 'A contact of the output in parallel with Start'],
    right: 3,
    why: 'The seal-in contact, the output’s own contact placed across the Start button, is what holds the rung true after Start is released.',
  },
  {
    ask: 'Why is a Stop button wired as a normally closed contact?',
    replies: ['It uses less power', 'A broken wire then looks like a pressed Stop, so the machine fails safe', 'It makes the PLC scan faster', 'It lets the button be pressed twice'],
    right: 1,
    why: 'A normally closed button carries a signal until pressed. If its wire breaks, the signal vanishes, and the PLC reads it as a Stop. A fault leaves the machine stopped.',
  },
  {
    ask: 'A conveyor’s roller is 0.2 m in diameter and turns at 30 rpm. About how fast does the belt move?',
    replies: ['6 m/min', '37.7 m/min', '3 m/min', '18.8 m/min'],
    right: 3,
    why: 'Belt speed = π × D × rpm = 3.1416 × 0.2 × 30 = 18.85 m/min. One turn of the roller moves the belt one circumference, 0.628 m.',
  },
  // ── units 2–4
  {
    ask: 'The tool is at X0 Y0 and the block is G02 X10 Y-10 I10 J0. On most controls, where is the center of the arc?',
    replies: ['X0 Y0', 'X10 Y-10', 'X10 Y0', 'X-10 Y0'],
    right: 2,
    why: 'I and J are distances from the arc’s start point on most controls: X0 + 10 and Y0 + 0 put the center at X10 Y0. Start and end both sit 10 mm from it.',
  },
  {
    ask: 'A program loads T3 with M06, then calls G43 H01. What is the danger?',
    replies: ['Every Z on tool 3 uses tool 1’s length, so it may cut too deep or crash', 'The spindle turns the wrong way', 'The feed rate doubles', 'The arc direction reverses'],
    right: 0,
    why: 'G43 with an H number applies a stored tool length. It must match the tool in the spindle; H01 for tool 3 puts every depth off by the difference in length.',
  },
  {
    ask: 'A 1/2-inch end mill should run at 800 SFM with 3 flutes at 0.003 inch per tooth, but the spindle tops out at 4,000 rpm. What feed do you program?',
    replies: ['55 in/min', '72 in/min', '12 in/min', '36 in/min'],
    right: 3,
    why: 'Run at the spindle’s top speed and keep the chip load: 4,000 × 3 × 0.003 = 36 in/min. Keeping 55 in/min at the lower rpm would overload each tooth.',
  },
  {
    ask: 'A box sits under a counter’s sensor for ten seconds before moving on. How many counts does a CTU counter add?',
    replies: ['Ten', 'One', 'One for each scan', 'None until the box leaves'],
    right: 1,
    why: 'A counter counts edges, the moment its input turns from false to true. A box that sits still keeps the input true: one edge, one count.',
  },
  {
    ask: 'A cell’s stations take 12 s, 26 s and 8 s, with parts flowing from one to the next. About how many parts an hour can it make?',
    replies: ['78', '300', '138', '450'],
    right: 2,
    why: 'The slowest station, 26 s, is the bottleneck and sets the pace: 3,600 ÷ 26 ≈ 138 parts an hour. Speeding up the others would not change that.',
  },
  {
    ask: 'Stopping tests on a robot cell gave 0.28, 0.31 and 0.34 s; the brochure says 0.20 s. Which stopping time do you use for the safety distance?',
    replies: ['0.20 s, from the brochure', '0.31 s, the average', '0.28 s, the best test', '0.34 s, the worst measured, plus the device’s response'],
    right: 3,
    why: 'Stopping time grows with load, speed and brake wear. Design with the longest measured time, add the safety device’s response time, and retest on a schedule.',
  },
  {
    ask: 'Setup takes 2 hours and each part 4.5 minutes, at a shop rate of $85 an hour. What is the machine cost of 200 parts?',
    replies: ['$1,445', '$1,275', '$765', '$2,065'],
    right: 0,
    why: 'Machine time = 2 h + 200 × 4.5 min (15 h) = 17 h, and 17 × $85 = $1,445. Adding $620 of material gives the $2,065 total price.',
  },
  {
    ask: 'A first article measures 50.08 mm where the drawing says 50.00 ± 0.05 mm. What happens next?',
    replies: ['The run starts, since it is close', 'The part fails; the offset is adjusted, a new part cut and measured', 'The drawing is changed to fit the part', 'The calipers are thrown away'],
    right: 1,
    why: 'The limits are 49.95 to 50.05, so 50.08 fails. The shop finds the cause, adjusts (here a wear offset), cuts and measures again. Nothing else runs until it passes.',
  },
  {
    ask: 'A line is planned for 480 minutes and stops for 48. It runs at 95% of rated speed, and 98% of parts are good. What is its OEE?',
    replies: ['90%', '95%', '98%', 'About 84%'],
    right: 3,
    why: 'OEE = availability × performance × quality = (432 ÷ 480) × 0.95 × 0.98 = 0.90 × 0.95 × 0.98 ≈ 0.84.',
  },
  {
    ask: 'In a risk assessment for a robot cell, which fix ranks highest in the hierarchy of controls?',
    replies: ['A warning sign on the fence', 'Training operators to be careful', 'Designing the task so no one needs to enter the cell', 'Gloves and safety glasses'],
    right: 2,
    why: 'Remove the hazard by design first, then guard it, then warn, train and use protective gear. Signs fade and people forget; a hazard designed out cannot hurt anyone.',
  },
];
