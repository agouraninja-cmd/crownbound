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
];
