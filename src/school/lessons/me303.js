// ME 303 — Manufacturing Processes. Professor Aylin Demirtas, the Machine Shop
// (the Foundry, Coppercrown). Casting, molding and forming; machining and
// tolerances; welding, fastening and 3D printing; design for manufacturing.
// Its stations: 0 the demonstration table, 1 the lathe (Hollis), 2 the test
// bench (Priyanka). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'me303-1',
    title: 'Casting, Molding and Forming',
    minutes: 13,
    goals: [
      'Say how casting, injection molding and forming each make a shape',
      'Apply the rules that make a casting come out sound',
      'Use constant volume to predict how a formed part changes length',
    ],
    steps: [
      {
        say: 'Welcome back. Machine Design taught you to size a part. Now we ask how it is actually made, because a drawing nobody can build is only a picture.',
        board: {
          title: 'ME 303 · Lesson 1: Making shapes',
          lines: [
            'Casting: pour it and let it freeze',
            'Molding: inject melted plastic',
            'Forming: push solid metal into a shape',
            'Rules for each, so the part comes out sound',
          ],
        },
      },
      { say: 'Every part starts with a choice: pour it, press it, cut it or print it. The right one depends on the shape, the material and how many you need.' },
      { say: 'Casting means pouring molten metal into a cavity to freeze. It makes complicated shapes in one piece: engine blocks, valve bodies, pump housings.' },
      {
        say: 'There are three casting families you should know. They differ in the mold, and the mold decides cost, finish and volume.',
        board: {
          title: 'Three kinds of casting',
          lines: [
            'Sand: mold packed round a pattern, used once',
            '   cheap tooling, big parts, rough surface',
            'Die casting: molten metal forced into a steel mold',
            '   aluminum, zinc: smooth, thousands of parts',
            'Investment (lost wax): fine detail, turbine blades',
          ],
        },
      },
      { say: 'Metal shrinks as it cools and freezes. So the pattern is made slightly oversize, by one to two percent for common metals. Check a handbook for yours.' },
      { say: 'The last part to freeze is the thickest. Without more liquid metal to feed it, it leaves a void. A riser is a reservoir of molten metal that feeds it.' },
      {
        say: 'So designers shape a casting to freeze evenly. These rules come from the foundry floor, and every one is there because someone lost a part.',
        board: {
          title: 'Designing a casting',
          lines: [
            'Draft: taper the sides 1–3° so the pattern lifts out',
            'Even wall thickness; blend thick into thin',
            'Round the corners: cracks start at sharp ones',
            'A riser feeds the last section to freeze',
            'Leave extra metal where you will machine it',
          ],
        },
      },
      {
        check: {
          ask: 'A part must be 250 mm long after cooling. The metal shrinks 1% linearly. How long should the pattern be?',
          replies: ['247.5 mm', '250.0 mm', '252.5 mm', '275.0 mm'],
          right: 2,
          why: 'The metal gets shorter on cooling, so the pattern must start longer: 250 × 1.01 = 252.5 mm. Shrinking the pattern by 1% would make the casting too short.',
        },
      },
      {
        say: 'Plastics are different. Injection molding melts pellets, injects them under pressure into a steel mold, cools them and ejects the part.',
      },
      { say: 'A cycle takes seconds and a part costs pennies. But the steel mold often costs tens of thousands of dollars. It only pays if you make a lot.' },
      {
        say: 'Forming shapes solid metal with force instead of cutting it away. Forging, rolling, extruding, drawing and stamping all work this way.',
        board: {
          title: 'Forming',
          lines: [
            'Volume stays constant: A1 · L1 = A2 · L2',
            'Forging: grain follows the shape, so it is strong',
            'Extrusion: forced through a die, a constant profile',
            'Stamping: sheet pressed between dies; bends spring back',
            'Hot working stays soft; cold working strengthens',
          ],
        },
      },
      { say: 'Hot working is hot enough that grains reform as the metal moves, so it stays soft. Cold working leaves it stronger and smoother but needs more force.' },
      {
        lab: {
          title: 'Pouring an aluminum casting',
          at: 0,
          intro: 'Come to the demonstration table. A sand mold of a small bracket is ready, and a crucible of aluminum is hot. Stand behind the shield.',
          steps: [
            {
              do: 'Pour the aluminum into the sprue',
              see: 'Bright liquid metal runs down the sprue, through the gate, and fills the cavity. It rises into the riser, and the surface dulls to gray as it skins over.',
            },
            {
              do: 'Break out the casting after it cools',
              see: 'The sand falls away. The bracket is attached to its runners and riser like fruit on a branch, and its surface is rough, like fine sandpaper.',
            },
            {
              do: 'Measure the cooled casting',
              ask: 'The pattern was cut 202.6 mm long. The casting measures 200.0 mm. Why was the pattern made oversize?',
              replies: ['The metal shrinks as it cools', 'The sand compresses', 'The pattern was a mistake'],
              right: 0,
              why: 'Aluminum shrinks about 1.3% linearly from freezing to room temperature. The pattern had that allowance added, so the casting lands on size.',
            },
            {
              do: 'Saw through a casting with a thick hub',
              see: 'In the middle of the hub, far from the riser, there is a tiny ragged void, a shrinkage cavity. The metal around it froze first and could not be fed.',
            },
            {
              do: 'Place the void',
              ask: 'Where do shrinkage voids form in a casting?',
              replies: ['In the thin walls that freeze first', 'In the last, thickest region to freeze', 'Right at the surface, where it is cold'],
              right: 1,
              why: 'Metal at the surface freezes first and shrinks inward. The last liquid, in the thickest spot, has nothing to feed it, so a void is left there. That is why a riser sits on thick sections.',
            },
          ],
          record: 'In your own words: what two things did the pattern and the riser each do for the casting?',
          after: 'Notice the rough surface. Where a casting has to fit another part, it still goes to the lathe or mill. We are there next time.',
        },
      },
      {
        check: {
          ask: 'You need 200,000 identical plastic caps. Which process is the sensible choice?',
          replies: ['Sand casting', 'Injection molding', 'Machining each from rod', 'One at a time on a 3D printer'],
          right: 1,
          why: 'The mold’s high price is spread over 200,000 parts, and each cycle takes seconds. At that volume molding is far cheaper than any other way.',
        },
      },
      { say: 'Here is the forming idea at work. The metal is not removed, only moved, so its volume stays the same. Area down means length up.' },
      {
        say: 'Worked example: a 100 mm diameter, 300 mm long billet is extruded to a 20 mm rod. The area drops by 25 times, so the length grows 25 times.',
        board: {
          title: 'Extrusion: constant volume',
          lines: [
            'A1 L1 = A2 L2',
            'A1 / A2 = (100 / 20)² = 25',
            'L2 = 25 × 300 mm = 7,500 mm = 7.5 m',
          ],
        },
      },
      {
        solve: {
          title: 'How long a rod?',
          prompt: 'A billet 80 mm in diameter and 200 mm long is extruded to a rod 40 mm in diameter. Volume stays constant. How long is the rod, in millimeters?',
          answer: 800,
          unit: 'mm',
          hints: [
            'Volume is area times length, and the volume does not change: A1 × L1 = A2 × L2.',
            'The area depends on diameter squared. The diameter halves, so the area drops by (80/40)² = 4. The length rises 4 times.',
          ],
          solution: 'A1 / A2 = (80 / 40)² = 4. L2 = L1 × (A1 / A2) = 200 × 4 = 800 mm. The same metal, in a thinner, longer shape.',
          after: '800 mm. The metal was only moved, never removed. Real extruding takes a big press to push it through the die.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how casting, injection molding and forming each make a part, and when each is the right choice.',
          example: 'Casting pours liquid metal into a mold for complex shapes. Injection molding is for huge volumes of plastic. Forming moves solid metal at constant volume, for strong parts.',
        },
      },
      { say: 'Good. Most of those parts still need some surfaces cut to size. Next: the lathe, the mill, and the tolerances that say how close is close enough.' },
    ],
    recap: [
      'Casting pours liquid metal into a mold. Make the pattern oversize for shrinkage, and add draft, even walls and risers.',
      'Injection molding makes plastic parts in seconds, but its steel mold costs a great deal, so it pays only at high volume.',
      'Forming moves solid metal without removing any, so volume stays constant: A1 L1 = A2 L2.',
      'The cheapest process depends on the shape, the material and above all the number of parts.',
    ],
    words: [
      { term: 'casting', means: 'making a part by pouring molten metal into a mold to freeze' },
      { term: 'pattern', means: 'the model a sand mold is packed around, made oversize for shrinkage' },
      { term: 'riser', means: 'a reservoir of molten metal that feeds the last, thickest part of a casting as it freezes' },
      { term: 'draft', means: 'a slight taper on a part’s sides so it comes out of the mold' },
      { term: 'injection molding', means: 'forcing melted plastic into a steel mold, then cooling and ejecting it' },
      { term: 'forging', means: 'shaping hot solid metal with hammers or presses' },
    ],
    homework: {
      deed: 'Find three objects and say how each was made',
      how: 'Pick three objects in your home: for example a metal pot, a plastic bottle cap, a wrench. Look for seam lines (a line around a molded part), the rough surface of sand casting, or a smooth stamped look. Decide which process made each, and write one sentence on why that process fit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'me303-2',
    title: 'Machining: The Lathe, the Mill and Tolerances',
    minutes: 14,
    goals: [
      'Compute a spindle speed from a cutting speed and a diameter',
      'Read a tolerance and tell a clearance fit from an interference fit',
      'Plan the order of operations for a simple turned part',
    ],
    steps: [
      {
        say: 'Hollis is turning a shaft down the room. Machining is the oldest idea in the shop: start with more metal than you need, and cut away the rest.',
        board: {
          title: 'ME 303 · Lesson 2: Machining',
          lines: [
            'The lathe, the mill and the drill press',
            'Speed, feed and depth of cut',
            'Tolerances and fits',
            'Planning the cuts on a turned part',
          ],
        },
      },
      { say: 'Machining is accurate, often to hundredths of a millimeter. It is also slow, and it wastes metal as chips. That is the price of precision.' },
      { say: 'A lathe spins the work against a fixed tool and makes round parts. A mill spins the cutter and moves the work, making flats, slots and pockets.' },
      {
        say: 'Three settings control every cut. You choose them from the material and the tool, and they decide how fast you work and how long the tool lasts.',
        board: {
          title: 'Three cutting settings',
          lines: [
            'Cutting speed V: metal passing the tool, m/min',
            'Feed f: tool advance per turn, mm/rev',
            'Depth of cut d: thickness removed per pass, mm',
            'Spindle speed N follows from V and the diameter D',
          ],
        },
      },
      { say: 'Typical speeds: high-speed steel in mild steel, near 30 m/min; carbide, 100 to 200; aluminum, much faster. Check the tool maker’s chart.' },
      {
        say: 'Spindle speed is set so the surface moves at the right speed. Here is the formula and a worked case, then material removal rate and time.',
        board: {
          title: 'Turning calculations',
          lines: [
            'N = 1000 V / (π D)         rpm  (V m/min, D mm)',
            'D = 40 mm, V = 100:  N = 796 rpm',
            'MRR = V × 1000 × f × d   mm³/min',
            'f = 0.2, d = 2:  MRR = 40,000 mm³/min',
            'Time = L / (f N) = 100 / (0.2 × 796) = 0.63 min',
          ],
        },
      },
      {
        check: {
          ask: 'You keep the same cutting speed V but turn a part twice the diameter. What happens to the spindle speed?',
          replies: ['It doubles', 'It halves', 'It quadruples', 'It stays the same'],
          right: 1,
          why: 'N = 1000V / (πD). With V fixed, doubling D halves N. A big diameter at the same rpm would move the metal past the tool far too fast.',
        },
      },
      {
        say: 'Now tolerances. No part is ever exactly its drawing size. A tolerance is the range you will accept, and the tighter it is, the more the part costs.',
        board: {
          title: 'Tolerances and fits',
          lines: [
            '25.00 ± 0.02 means 24.98 to 25.02 mm',
            'Hole 25.000–25.021 (H7), shaft 24.980–24.993 (g6)',
            'Clearance fit: shaft always smaller, it slides',
            'Min clearance 0.007, max 0.041 mm',
            'H7 with p6 shaft 25.022–25.035: interference, a press fit',
          ],
        },
      },
      { say: 'Fits are standard. The hole is held to a standard size, usually H7, and you pick the shaft. A smaller shaft slides; a larger one presses in and stays.' },
      {
        check: {
          ask: 'A hole measures 25.000 to 25.021 mm and a shaft 24.980 to 24.993 mm. What is the largest gap between them?',
          replies: ['0.007 mm', '0.028 mm', '0.041 mm', '0.013 mm'],
          right: 2,
          why: 'The most gap is the biggest hole with the smallest shaft: 25.021 − 24.980 = 0.041 mm. The least gap is 25.000 − 24.993 = 0.007 mm.',
        },
      },
      {
        lab: {
          title: 'Measuring against a tolerance',
          at: 1,
          intro: 'Come over to the lathe. Hollis has a finished shaft and a micrometer. The drawing says 25.00 ± 0.02 mm. Let us see if it is any good.',
          steps: [
            {
              do: 'Measure the first shaft in three places',
              see: 'Hollis reads 24.99, 24.99 and 25.00 mm. He wipes the part and the anvil each time. A speck of grit would add a whole hundredth.',
            },
            {
              do: 'Judge the first shaft',
              ask: 'The limits are 24.98 to 25.02. The readings are 24.99 to 25.00. Does it pass?',
              replies: ['Yes, every reading is inside the limits', 'No, it is not exactly 25.00', 'No, it is under size'],
              right: 0,
              why: 'A tolerance is a range. Anything between 24.98 and 25.02 is good. Exactly 25.00 is neither required nor possible.',
            },
            {
              do: 'Measure the second shaft',
              see: 'The micrometer reads 25.03 mm. It is 0.01 over the upper limit, so the inspection tag goes red.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'The second shaft is 0.01 mm oversize. What is the best next move?',
              replies: ['Take another light finishing cut', 'Scrap it', 'Ship it, since it is only 0.01 over'],
              right: 0,
              why: 'Oversize can be fixed by cutting more. Undersize cannot be fixed, so the part is scrap. Hollis’s rule is to leave metal on and sneak up on the size.',
            },
            {
              do: 'Set the cut',
              ask: 'He wants the diameter 0.03 mm smaller. His dial moves the tool by its radius. How far does he advance?',
              replies: ['0.030 mm', '0.015 mm', '0.060 mm'],
              right: 1,
              why: 'The tool takes metal from one side as the part turns, and the whole surface moves in by that depth. A cut of 0.015 mm lowers the radius by 0.015 and the diameter by 0.030.',
            },
          ],
          record: 'In your own words: how do you tell a good part from a scrap part, and which error can you still fix?',
          after: 'That is how every shop works: measure, cut a little, measure again. Metal does not grow back.',
        },
      },
      { say: 'Finish is part of the cut too. A fine feed leaves a smooth surface. A deep, heavy rough pass saves time, then a light finish pass sets the size.' },
      { say: 'Now you try the spindle speed on your own. The method is the one on the board.' },
      {
        solve: {
          title: 'What speed on the lathe?',
          prompt: 'You are turning a 50 mm diameter mild steel bar with a carbide tool at a cutting speed of 120 m/min. What spindle speed do you set, in rpm? Use `N = 1000 V / (πD)`.',
          answer: 764,
          tolerance: 5,
          unit: 'rpm',
          hints: [
            'Use N = 1000 V / (π D) with V in m/min and D in millimeters.',
            'N = 1000 × 120 / (π × 50) = 120,000 / 157.1.',
          ],
          solution: 'N = 1000 V / (π D) = 1000 × 120 / (π × 50) = 120,000 / 157.08 = 764 rpm. In practice you would dial the nearest speed the lathe offers.',
          after: '764 rpm. At 0.2 mm/rev, a 150 mm cut takes about a minute.',
        },
      },
      {
        say: 'Last, planning. A part is made in an order. Rough first, finish last, and keep features that must line up in one setup.',
        board: {
          title: 'Plan a stepped shaft',
          lines: [
            '1  Face one end flat: your reference',
            '2  Rough turn each diameter 0.5 mm oversize',
            '3  Finish turn to size, then chamfer the edges',
            '4  Cut off (part off), then face the other end',
            'Features that must be concentric: one setup',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a machinist cuts a part oversize first and finishes it last.',
          look: ['rough', 'finish', 'oversize', 'scrap', 'fix', 'size'],
          model: 'Taking off too much cannot be undone, so he leaves metal on, cuts roughly first, and sneaks up on the size with light finishing passes. Oversize can be fixed, undersize is scrap.',
        },
      },
      { say: 'Hollis will tell you the same thing in fewer words. Next time we join parts, and add the newest process in the shop: the printer.' },
    ],
    recap: [
      'Machining cuts away metal for accuracy. A lathe makes round parts, a mill makes flats and slots.',
      'Spindle speed is N = 1000 V / (π D). Time for a cut is L / (f N).',
      'A tolerance is an allowed range. A clearance fit slides, an interference fit presses, and tighter tolerances cost more.',
      'Rough first, finish last, one setup for features that must line up. Oversize can be fixed, undersize cannot.',
    ],
    words: [
      { term: 'cutting speed', means: 'how fast the work’s surface passes the tool, in meters per minute' },
      { term: 'feed', means: 'how far the tool advances each turn of the work, in mm per revolution' },
      { term: 'tolerance', means: 'the range of size a part may have and still be accepted' },
      { term: 'clearance fit', means: 'a fit in which the shaft is always smaller than the hole' },
      { term: 'interference fit', means: 'a fit in which the shaft is larger than the hole, so it presses in' },
      { term: 'datum', means: 'the reference surface that other measurements on a part are taken from' },
    ],
    homework: {
      deed: 'Measure a real part against a tolerance',
      how: 'Use a caliper (a cheap digital one costs about $15) to measure the diameter of a few identical things, such as a set of bolts or drill bits. Record the readings. What range do they cover? Pick a tolerance that would accept most of them, and say what happens to the cost of a part if you demand half that range.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'me303-3',
    title: 'Welding, Fastening and 3D Printing',
    minutes: 14,
    goals: [
      'Compare arc welding processes and the problems welding brings',
      'Compute the shear stress in a fillet weld',
      'Explain how 3D printing builds a part and why its orientation matters',
    ],
    steps: [
      {
        say: 'Parts have to be joined, and printing parts is now ordinary. Today: three ways to join, and one way to make a shape without a mold at all.',
        board: {
          title: 'ME 303 · Lesson 3: Joining and printing',
          lines: [
            'Arc welding, and what can go wrong',
            'The strength of a fillet weld',
            'Choosing between welds, bolts and glue',
            '3D printing: layers, speed and strength',
          ],
        },
      },
      {
        say: 'Arc welding strikes an electric arc that melts the edges of two parts and some filler. They freeze into one piece. There are three common kinds.',
        board: {
          title: 'Three arc welding processes',
          lines: [
            'Stick (SMAW): coated rod, simple, works outdoors',
            'MIG (GMAW): wire fed through the gun, shielding gas',
            '   fast, the shop workhorse for steel',
            'TIG (GTAW): tungsten electrode, filler by hand',
            '   slow, clean: thin metal, stainless, aluminum',
          ],
        },
      },
      { say: 'Molten steel soaks up oxygen and nitrogen from air, and the weld turns weak and porous. So a flux coating or a shielding gas covers the pool.' },
      { say: 'Welding heats a small zone and leaves the rest cold. It shrinks and pulls as it cools, so parts warp and keep stress. Clamps and weld order help.' },
      { say: 'Weldability varies. Low-carbon steel welds easily. High-carbon steel can crack unless preheated. Aluminum sheds heat fast and wears an oxide skin.' },
      { say: 'Safety first. An arc’s ultraviolet light burns eyes and skin fast. Wear a proper helmet, cover your arms, and ventilate the fumes.' },
      {
        say: 'How strong is a weld? A common fillet weld has a triangular section. The failure plane is its throat, 0.707 times the leg size.',
        board: {
          title: 'Strength of a fillet weld',
          lines: [
            'Throat = 0.707 h        h: leg of the weld',
            'τ = F / (0.707 h L)     L: weld length',
            'h = 6 mm, L = 100 mm: throat area = 424 mm²',
            'F = 20 kN:  τ = 20,000 / 424 = 47 MPa',
            'E70 rod: 482 MPa tensile; design shear ≈ 0.3 × 482 = 145',
          ],
        },
      },
      { say: 'That 145 MPa comes from the structural steel code in the U.S. For real structures use the current code, and have qualified welders do the work.' },
      {
        check: {
          ask: 'You change a fillet weld’s leg from 5 mm to 10 mm. How do its strength per length and its weld metal change?',
          replies: ['Both double', 'Strength doubles, weld metal quadruples', 'Both quadruple', 'Strength quadruples, metal doubles'],
          right: 1,
          why: 'Strength goes with throat, so it doubles with the leg. The triangle’s area goes with leg squared, so it needs four times the metal. Bigger welds get costly fast.',
        },
      },
      {
        say: 'Welds are permanent, and often you want otherwise. Bolts come apart. Rivets and spot welds join sheet. Glue spreads load. Snap fits assemble plastic.',
        board: {
          title: 'Choosing a joint',
          lines: [
            'Must come apart: bolts or screws',
            'Permanent, steel, heavy load: weld',
            'Thin sheet by the thousands: spot weld or rivet',
            'Unlike materials: adhesive or rivet',
            'Plastic housings: snap fits',
          ],
        },
      },
      {
        say: '3D printing builds a part layer by layer from a CAD file, with no mold. The common kind, FDM, melts plastic filament and lays it down from a nozzle.',
        board: {
          title: 'FDM printing',
          lines: [
            'Nozzle 0.4 mm, layer height 0.2 mm, speed 50 mm/s',
            'Rate = 0.4 × 0.2 × 50 = 4 mm³/s = 14.4 cm³/h',
            '60 mm tall part: 60 / 0.2 = 300 layers',
            'Others: SLA (UV resin), SLS (laser fuses powder)',
          ],
        },
      },
      { say: 'Printing is ideal for one prototype or ten parts and shapes no mold could make. But it is slow, and the surface shows its layers.' },
      {
        lab: {
          title: 'Pulling printed bars',
          at: 2,
          intro: 'Come to the test bench. Priyanka printed two identical plastic bars: one lying flat, and one standing straight up.',
          steps: [
            {
              do: 'Pull the flat bar',
              see: 'The strands run along the bar. It stretches a little and breaks across them, at a good load. The fracture is ragged where the strands tear.',
            },
            {
              do: 'Pull the upright bar',
              see: 'The layers stack across the pull. It snaps cleanly along one layer line, at a much lower load and with almost no stretch.',
            },
            {
              do: 'Compare the loads',
              ask: 'Both bars have the same shape and plastic. Why did the upright one break far sooner?',
              replies: ['Layer-to-layer bonds are weaker than the strands themselves', 'Printed plastic gets weaker with height', 'It was a bad batch of filament'],
              right: 0,
              why: 'Each layer fuses to the one below only partly. A pull across the layers loads those weaker bonds. The strands carry load far better along their length.',
            },
            {
              do: 'Plan a printed hook',
              ask: 'A hook will carry a pull along its curve. How should it be oriented on the bed?',
              replies: ['Lying flat, layers in the plane of the curve', 'Standing up on its tip', 'It does not matter'],
              right: 0,
              why: 'Lay it flat so the strands run along the load path, and no load tries to pull the layers apart. Orientation is a strength decision, like grain direction in wood.',
            },
          ],
          record: 'In your own words: how does the way a part is printed change how strong it is?',
          after: 'Priyanka’s tip: print for the load, not the look. Orientation is a strength decision.',
        },
      },
      {
        check: {
          ask: 'A solid 36 cm³ part prints at the 14.4 cm³/h rate we computed. About how long does it take, ignoring everything else?',
          replies: ['25 minutes', '2.5 hours', '25 hours', '6 hours'],
          right: 1,
          why: '36 ÷ 14.4 = 2.5 hours. Real prints take longer once you add infill choices, travel moves and supports. Big solid parts are slow to print.',
        },
      },
      {
        solve: {
          title: 'Shear stress in a fillet weld',
          prompt: 'A single fillet weld has a 6 mm leg and is 100 mm long. It carries 30 kN in shear. What is the shear stress in the throat, in MPa? Use `τ = F / (0.707 h L)`.',
          answer: 70.7,
          tolerance: 0.7,
          unit: 'MPa',
          hints: [
            'Throat area = 0.707 × 6 mm × 100 mm = 424.2 mm².',
            'τ = 30,000 N / 424.2 mm².',
          ],
          solution: 'Throat area = 0.707 × 6 × 100 = 424.2 mm². τ = 30,000 / 424.2 = 70.7 MPa. That is under the design shear of about 145 MPa for E70 metal, a factor of about 2.',
          after: '70.7 MPa. Welds are checked in shear along the throat, not on the full leg.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: when would you weld, bolt or print, and what is one thing that can go wrong with each?',
          example: 'Weld for permanent steel joints (warping, cracking). Bolt where it must come apart (loosening). Print for one-offs (weak across layers).',
        },
      },
      { say: 'Good. You have all the processes now. Next, the big question: how do you design a part so it is cheap to make?' },
    ],
    recap: [
      'Arc welding melts the edges and filler together. A gas or flux shield protects the pool. MIG is fast, TIG is clean, stick is simple.',
      'Heat from welding warps parts. A fillet weld fails across its throat, 0.707 times the leg: τ = F / (0.707 h L).',
      'Choose a joint by whether it must come apart, how strong it must be and what materials it joins.',
      '3D printing builds layers with no mold. It is slow, and prints are weaker across the layers, so orientation matters.',
    ],
    words: [
      { term: 'arc welding', means: 'joining metal by melting it with an electric arc' },
      { term: 'shielding gas', means: 'a gas that keeps air off the molten weld pool' },
      { term: 'fillet weld', means: 'a triangular weld in the corner where two parts meet' },
      { term: 'throat', means: 'the shortest path through a fillet weld, 0.707 of its leg, where it fails' },
      { term: 'additive manufacturing', means: 'making a part by adding material layer by layer, as in 3D printing' },
      { term: 'FDM', means: 'fused deposition modeling: printing by melting plastic filament through a nozzle' },
    ],
    homework: {
      deed: 'Find a joint and say why it was chosen',
      how: 'Look at five joints around you: a bicycle frame, a chair, a shelf, a laptop. For each, say whether it is welded, bolted, glued or snapped together, and why that choice makes sense. Then find something 3D printed (or look up a printing service’s gallery), and note where layer lines show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'me303-4',
    title: 'Design for Manufacturing: Cost, Quality and Volume',
    minutes: 14,
    goals: [
      'Compute the volume at which one process beats another',
      'Apply design-for-manufacturing rules to cut a part’s cost',
      'Judge a process with the capability index Cpk',
    ],
    steps: [
      {
        say: 'You can now make almost any shape. The question is what it costs. Engineers who know the shop floor design what the shop can really build.',
        board: {
          title: 'ME 303 · Lesson 4: Design for manufacturing',
          lines: [
            'What a part costs, and break-even volume',
            'Design rules that cut cost',
            'The price of tight tolerances',
            'Process capability: Cp and Cpk',
          ],
        },
      },
      { say: 'A part’s cost has pieces: material, machine time, labor, scrap, assembly, and tooling, the price of molds and fixtures spread over the parts made.' },
      {
        say: 'Tooling is why volume decides everything. Put the numbers in a line: cost per part equals variable cost plus tooling divided by the volume.',
        board: {
          title: 'Break-even volume',
          lines: [
            'Cost per part = variable + tooling / N',
            'Mold: $40,000 tooling, $2 per part',
            'CNC machining: no tooling, $18 per part',
            'Equal when 40,000 / N = 18 − 2:  N = 2,500',
            'At 100,000 parts: $2.40 each, against $18',
          ],
        },
      },
      { say: 'Below the break-even, machine or print it. Above, tooling wins by a mile. Always ask first: how many will we make?' },
      {
        check: {
          ask: 'You need only 200 of a complicated part. The mold costs $40,000 and machining has no tooling. What is the sensible choice?',
          replies: ['Build the mold', 'Machine or print it', 'Cast it in sand', 'Neither: it cannot be made'],
          right: 1,
          why: 'At 200 parts the mold would add $200 to every part. Below the break-even of 2,500, machining or printing is far cheaper.',
        },
      },
      {
        say: 'Design for manufacturing is a set of habits that make parts cheap and sound. Here is the checklist the shop wishes every drawing followed.',
        board: {
          title: 'Design for manufacturing',
          lines: [
            'Fewer parts: combine pieces into one casting or molding',
            'Standard stock, standard fasteners, standard sizes',
            'Loosest tolerance and rough finish that still works',
            'Even walls, round corners, features one tool can reach',
            'Mistake-proof: a part fits only one way',
          ],
        },
      },
      { say: 'Fewer parts is the biggest one. A part you remove cannot fail, be lost or be put in wrong, and need not be ordered, stocked or assembled.' },
      { say: 'Tolerance is the sneaky cost. Going from turned to ground to lapped surfaces tightens it each time, and each step can multiply the price.' },
      {
        lab: {
          title: 'Which tolerances matter?',
          at: 1,
          intro: 'Come over to the lathe. Hollis is holding a drawing for a shaft. Someone toleranced every dimension the same. Let us see what that costs.',
          steps: [
            {
              do: 'Read the drawing',
              see: 'Every dimension, including the plain end and the decorative groove, is toleranced ±0.01 mm. Hollis shakes his head. The shop would have to grind it all.',
            },
            {
              do: 'Ask Hollis which features really matter',
              see: 'He circles the two bearing seats and the shoulder that sets a gear’s position. Everything else, he says, could be ±0.2 mm and nothing would notice.',
            },
            {
              do: 'Relax the other tolerances',
              ask: 'If everything except those three features goes to ±0.2 mm, what happens to the cost?',
              replies: ['It falls: no grinding, faster cuts, quicker inspection', 'It rises, since the drawing is changed', 'It stays the same'],
              right: 0,
              why: 'Loose features can be turned in one pass and checked with a quick gauge. Only the critical seats need the slow, careful finishing. Ask for exactly what the part needs.',
            },
            {
              do: 'Check the bearing seat',
              ask: 'Which feature on the shaft most deserves the tightest tolerance?',
              replies: ['The decorative groove', 'The end of the bar', 'The bearing seat'],
              right: 2,
              why: 'The seat sets how the bearing fits and how long it lasts. Tolerance goes where function depends on it, and nowhere else.',
            },
          ],
          record: 'In your own words: how do you decide which dimensions on a drawing need tight tolerances?',
          after: 'Hollis’s line, again: ask for exactly what the part needs, and not one bit more.',
        },
      },
      {
        say: 'Quality means holding the tolerance every time. To judge it, measure many parts and compare their spread to the tolerance band.',
        board: {
          title: 'Process capability',
          lines: [
            'Cp  = (USL − LSL) / (6σ)      could it fit, centered?',
            'Cpk = min(USL − μ, μ − LSL) / (3σ)    does it fit?',
            '25.00 ± 0.05, σ = 0.01, mean μ = 25.02:',
            'Cp = 0.10 / 0.06 = 1.67',
            'Cpk = 0.03 / 0.03 = 1.00',
          ],
        },
      },
      { say: 'Cp ignores where the process is centered. Cpk punishes drifting toward a limit. At Cpk of 1.0 the nearest limit is 3σ away, about 1 part in 740 out.' },
      {
        check: {
          ask: 'A process’s spread stays the same, but its average drifts toward one tolerance limit. Which index falls?',
          replies: ['Cp only', 'Both Cp and Cpk', 'Cpk only', 'Neither'],
          right: 2,
          why: 'Cp depends only on the spread against the band, so it does not move. Cpk measures the distance to the nearest limit, so a drift lowers it.',
        },
      },
      { say: 'Many customers ask for a Cpk of 1.33 or better. Two problems now, both from real purchasing and quality work.' },
      {
        solve: {
          title: 'Where does molding break even?',
          prompt: 'A mold costs $60,000 and each molded part costs $1.50. Machining costs $13.50 per part with no tooling. At what number of parts do they cost the same?',
          answer: 5000,
          tolerance: 10,
          unit: 'parts',
          hints: [
            'Set them equal: 1.50 + 60,000 / N = 13.50.',
            '60,000 / N = 12, so N = 60,000 / 12.',
          ],
          solution: '1.50 + 60,000/N = 13.50. 60,000/N = 12. N = 60,000 / 12 = 5,000 parts. Above that, molding is cheaper; below it, machining.',
          after: '5,000 parts. If the forecast is 3,000, don’t cut the mold yet.',
        },
      },
      {
        solve: {
          title: 'Is the process capable?',
          prompt: 'A shaft diameter is 25.00 ± 0.05 mm. The process averages 25.01 mm with σ = 0.01 mm. What is Cpk? Use `Cpk = min(USL − μ, μ − LSL) / 3σ`.',
          answer: 1.33,
          tolerance: 0.01,
          hints: [
            'USL = 25.05 and LSL = 24.95. Find the distance from the mean to each limit.',
            'USL − μ = 0.04 and μ − LSL = 0.06. Take the smaller one: 0.04 / (3 × 0.01).',
          ],
          solution: 'USL − μ = 25.05 − 25.01 = 0.04. μ − LSL = 25.01 − 24.95 = 0.06. The smaller is 0.04. Cpk = 0.04 / (3 × 0.01) = 1.33.',
          after: 'Cpk 1.33, right at the common target. Re-centering the process at 25.00 would give 1.67.',
        },
      },
      { say: 'A rough guide: a handful, print or machine. Hundreds to thousands, machine, sand cast or bend sheet. Tens of thousands, die cast, mold or stamp.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how the number of parts you need changes which process you pick, and one design habit that lowers cost.',
          look: ['tooling', 'volume', 'break-even', 'tolerance', 'fewer parts', 'machining'],
          model: 'Tooling is spread over the number of parts, so low volume favors machining or printing and high volume favors molds and dies. Fewer parts and loose tolerances where they are not needed both cut cost.',
        },
      },
      { say: 'That is the whole path: choose the process, design for it, hold the tolerance. Take the test when you are ready.' },
    ],
    recap: [
      'Cost per part is variable cost plus tooling divided by volume. Break-even N is tooling divided by the difference in variable cost.',
      'Design for manufacturing: fewer parts, standard stock, loose tolerances except where function needs them, even walls and mistake-proof assembly.',
      'Tighter tolerances cost more at every step, so apply them only to features that function depends on.',
      'Cp = (USL − LSL)/6σ and Cpk = min(USL − μ, μ − LSL)/3σ. Many customers want Cpk of 1.33 or more.',
    ],
    words: [
      { term: 'tooling', means: 'the molds, dies and fixtures that must be built before parts can be made' },
      { term: 'break-even volume', means: 'the number of parts at which two processes cost the same' },
      { term: 'design for manufacturing', means: 'shaping a design so the shop can make it cheaply and reliably' },
      { term: 'process capability', means: 'how well a process stays inside the tolerance, measured by Cp and Cpk' },
      { term: 'standard deviation (σ)', means: 'a measure of how widely a process’s results spread around their average' },
    ],
    homework: {
      deed: 'Redesign something for cheaper manufacture, on paper',
      how: 'Pick a simple product you own, such as a hinge, a bracket or a phone stand. Count its parts and its different fasteners. Sketch a version with fewer parts or one standard fastener. Write what you would gain, and what it would cost to make 100 and 100,000 of them.',
    },
  },
  // ═════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'me303-5',
    title: 'Practice: Choosing the Process for Real Parts',
    minutes: 13,
    goals: [
      'Choose a process for a real part with four questions, in order',
      'Compare cost per part at a given volume, tooling included',
      'Read a finished part for clues to how it was made',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the processes. Now we practice choosing, on parts that look like the ones you will meet at work.',
        board: {
          title: 'ME 303 · Lesson 5: Choosing the process',
          lines: [
            'Four questions, always in the same order',
            'Cost per part at the volume you need',
            'Reading a part for how it was made',
            'The mistakes that sink a choice',
          ],
        },
      },
      { say: 'Less talk today, more doing. I will work one part with you, you will do one, and then you will sort a table of real parts on your own.' },
      {
        say: 'Ask these four in order. Each one rules some processes out, and by the fourth there are usually only one or two left standing.',
        board: {
          title: 'Four questions, in order',
          lines: [
            '1. Material: metal or plastic? which one?',
            '2. Shape: round, flat sheet, boxy, hollow, organic?',
            '3. How many: 10, 1,000 or 100,000?',
            '4. Precision and finish: where must it fit?',
          ],
        },
      },
      { say: 'Worked case: an aluminum bicycle crank arm. It must be strong in fatigue, so forging is first: the grain follows the arm’s shape.' },
      { say: 'Then the pedal and spindle holes must fit to hundredths, so those are machined after forging. Two processes, each doing what it does best.' },
      { say: 'Second case: a steel bracket, 3 mm thick, with two bends, 2,000 a year. Laser cut the flat shape from sheet, then bend it on a press brake.' },
      {
        check: {
          ask: 'You need 300 steel shafts, 25 mm across, with two bearing seats held to ±0.01 mm. What is the sensible route?',
          replies: ['Sand cast them', 'Turn them from bar stock on a lathe', 'Injection mold them', 'Stamp them from sheet'],
          right: 1,
          why: 'A round steel part at a few hundred, with tight diameters, is lathe work from bar. Casting could not hold ±0.01 mm, and molding and stamping do not suit a solid steel shaft.',
        },
      },
      {
        say: 'Now cost. Each process has a tooling cost T paid once and a cost v for every part. Divide the tooling over the parts you make.',
        board: {
          title: 'Cost per part at a volume',
          lines: [
            'Cost per part = v + T / N',
            'Print: v = $18, T = 0',
            'Machine: v = $9, T = $500 (a fixture)',
            'Die cast: v = $2, T = $30,000 (a die)',
            'Work each one at the N you actually need',
          ],
        },
      },
      { say: 'At ten parts the printer wins easily. At a hundred thousand the die wins. The middle is where an engineer earns her pay. Your turn.' },
      {
        solve: {
          title: 'Cheapest at a thousand',
          prompt: 'Use the board: print at $18 a part with no tooling; machine at $9 a part plus a $500 fixture; die cast at $2 a part plus a $30,000 die. You need 1,000 parts. What is the lowest cost per part, in dollars?',
          answer: 9.5,
          tolerance: 0.05,
          unit: 'dollars',
          accept: ['$9.50'],
          hints: [
            'Work all three with cost per part = v + T / N, and N = 1,000.',
            'Print 18 + 0 = 18. Machine 9 + 500/1000 = 9.50. Die cast 2 + 30,000/1000 = 32. Take the smallest.',
          ],
          solution: 'Print: 18 + 0 = $18.00. Machine: 9 + 500/1,000 = $9.50. Die cast: 2 + 30,000/1,000 = $32.00. Machining wins at $9.50 a part.',
          after: '$9.50, by machining. Die casting would only pass it above about 4,200 parts: 29,500 over $7 a part.',
        },
      },
      {
        say: 'Here are the mistakes I see most from new engineers. Each looks fine on the spreadsheet and fails on the calendar or the shop floor.',
        board: {
          title: 'Mistakes that sink a choice',
          lines: [
            'Forgetting the machining after a casting',
            'Forgetting tooling lead time: a mold takes weeks',
            'Pricing one volume, when the forecast is a guess',
            'Calling for a tight tolerance everywhere',
            'Never asking the shop that will make it',
          ],
        },
      },
      { say: 'Check your own choice this way: work the cost at half the forecast and at twice it. If the winner changes, say so in your recommendation.' },
      { say: 'And phone the shop. Ten minutes with the person who will make the part catches more than an afternoon of spreadsheets.' },
      {
        lab: {
          title: 'Reading parts for how they were made',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out six parts from the scrap bin. Each one tells you how it was made, if you know where to look.',
          steps: [
            {
              do: 'Pick up the black plastic housing',
              see: 'A fine line runs all the way round its side, and inside are small round flat marks, each the size of a pencil end.',
            },
            {
              do: 'Name its process',
              ask: 'A thin line round the side and small round marks inside. How was it made?',
              replies: ['Sand casting', 'Injection molding', 'Machining from a block'],
              right: 1,
              why: 'The line is the parting line, where the two halves of the mold met. The round marks are where ejector pins pushed the part out. Both are signs of injection molding.',
            },
            {
              do: 'Run a finger over the gray pump body',
              see: 'Its outside feels like fine sandpaper and its walls taper slightly. Only the flange face and the bore are bright and smooth.',
            },
            {
              do: 'Look closely at the steel pin',
              see: 'Fine rings spiral round it, like the grooves of an old record. One end is chamfered, and there is a tiny nub at its center.',
            },
            {
              do: 'Name the pin’s process',
              ask: 'Fine spiral rings round a steel pin. What made them?',
              replies: ['A lathe tool feeding along it', 'A forging hammer', 'A 3D printer'],
              right: 0,
              why: 'Turning leaves a fine spiral: the tool advances one feed per turn of the work. The nub is where the part was cut off, or where it was held on a center.',
            },
          ],
          record: 'In your own words: one clue each for a molded, a sand-cast and a turned part.',
          after: 'Good eyes. The rough pump body was sand cast, then machined only where it must fit. You will see that pairing all your career.',
        },
      },
      {
        check: {
          ask: 'A part is forecast at 3,000, but the forecast is a guess. Machining wins at 3,000; die casting wins above 5,000. What should you recommend?',
          replies: [
            'Die casting, because it is cheaper at high volume',
            'Machining now, and say that above about 5,000 a die would pay',
            'Whichever the shop likes',
            'Print them all',
          ],
          right: 1,
          why: 'Recommend what wins at the volume you can count on, and name the point where the answer would change. Then the manager can decide when the forecast firms up.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the four questions you ask to choose a process, and the two volumes you check the cost at.',
          example: 'Material, shape, how many, precision. I work the cost at half and at twice the forecast, and say if the winner would change.',
        },
      },
      { say: 'Next time we go to the lathe and the mill again, for harder numbers: speeds, feeds and how long a real part takes to make.' },
    ],
    recap: [
      'Ask four questions in order: material, shape, how many, and precision and finish.',
      'Cost per part = v + T / N. Work it at the real volume, and at half and twice the forecast.',
      'Parts carry clues: parting lines and ejector marks for molding, sandy skin for sand casting, spiral rings for turning.',
      'Common mistakes: forgetting machining after casting, tooling lead time, and tight tolerances everywhere.',
    ],
    words: [
      { term: 'parting line', means: 'the line on a molded or cast part where the two halves of the mold met' },
      { term: 'ejector pin mark', means: 'a small round mark where a pin pushed a part out of its mold' },
      { term: 'press brake', means: 'a machine that bends sheet metal along a straight line between a punch and a die' },
      { term: 'secondary operation', means: 'work done after the main process, such as machining a cast face' },
      { term: 'lead time', means: 'how long it takes before the first parts can be delivered, tooling included' },
    ],
    homework: {
      deed: 'Choose processes for three real products and price one',
      how: '1. Pick three objects at home: one metal, one plastic, one that mixes both.\n2. For each, answer the four questions (material, shape, how many were likely made, precision) and name the process, with the clue you saw.\n3. For one of them, invent sensible tooling and per-part costs for two processes, and work cost per part at 100 and at 100,000.\n4. Write the result on one page and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'me303-6',
    title: 'Practice: Speeds, Feeds and Cycle Time',
    minutes: 14,
    goals: [
      'Set a spindle speed and a table feed for an end mill',
      'Estimate the cycle time of a machined feature',
      'Predict surface finish from feed and tool nose radius',
    ],
    steps: [
      {
        say: 'Today we put numbers on the machine. In lesson 2 you set a lathe’s spindle speed. Now we do the mill, and then the time a part really takes.',
        board: {
          title: 'ME 303 · Lesson 6: Speeds, feeds, time',
          lines: [
            'Milling: spindle speed from the cutter’s diameter',
            'Table feed: chip load × flutes × rpm',
            'Cycle time for a feature',
            'Surface finish from feed and nose radius',
          ],
        },
      },
      { say: 'The spindle formula is the same: N = 1000 V over π D. On a mill, D is the cutter’s diameter, not the part’s. The part does not spin.' },
      {
        say: 'Each tooth, or flute, takes a small bite each turn. That bite is the chip load, fz. The table feed follows from it.',
        board: {
          title: 'Milling: speed and feed',
          lines: [
            'N = 1000 V / (π D)        D = cutter diameter',
            'vf = fz × z × N           mm/min',
            '12 mm, 4 flutes, aluminum, V = 300 m/min',
            'N = 300,000 / (π × 12) = 7,958 rpm',
            'fz = 0.05:  vf = 0.05 × 4 × 7,958 = 1,592 mm/min',
          ],
        },
      },
      { say: 'Chip loads come from the tool maker’s chart, by material and cutter size. Too small and the tool rubs and dulls. Too big and it chips or breaks.' },
      { say: 'A common mistake: putting the part’s diameter into a milling formula. The cutter is what spins, so its diameter sets the speed.' },
      { say: 'If the machine’s top speed is lower than the answer, run at its top speed and work the feed from that rpm. The chip load stays the same.' },
      {
        check: {
          ask: 'You switch from a 4-flute to a 2-flute end mill, same diameter, same rpm and chip load. What happens to the table feed?',
          replies: ['It doubles', 'It halves', 'It stays the same', 'It quadruples'],
          right: 1,
          why: 'vf = fz × z × N. Halving the number of flutes z halves the feed. Two flutes leave more room for chips, so they are often used in aluminum anyway.',
        },
      },
      {
        say: 'Time is length over feed rate. Add a little for the cutter to approach and clear the part. Then add the moves and tool changes between cuts.',
        board: {
          title: 'Cycle time for a feature',
          lines: [
            'Cut time = (L + approach) / vf',
            'Slot 150 mm, approach 10 mm, vf = 400 mm/min',
            'Cut time = 160 / 400 = 0.40 min = 24 s',
            'Plus rapids, tool changes, loading the part',
            'Many shops cost by the hour: time × shop rate',
          ],
        },
      },
      { say: 'Your turn. Work it the way I did: speed first, then feed. Keep your units straight. Meters per minute go into the speed; millimeters into the feed.' },
      {
        solve: {
          title: 'Feed for a slot in steel',
          prompt: 'You mill a slot in mild steel with a 10 mm, 3-flute carbide end mill. Cutting speed V = 100 m/min and chip load fz = 0.04 mm per tooth. What is the table feed vf, in mm/min?',
          answer: 382,
          tolerance: 3,
          unit: 'mm/min',
          hints: [
            'Spindle speed first: N = 1000 × 100 / (π × 10).',
            'N = 3,183 rpm. Then vf = fz × z × N = 0.04 × 3 × 3,183.',
          ],
          solution: 'N = 100,000 / (π × 10) = 3,183 rpm. vf = 0.04 × 3 × 3,183 = 382 mm/min.',
          after: '382 mm/min. A 150 mm slot then takes about 25 seconds of cutting, plus approach. Real shops check this against the CAM program’s estimate.',
        },
      },
      {
        say: 'Finish matters too. A turning tool leaves tiny ridges one feed apart. The bigger the feed, the taller the ridges. A rounder tool tip smooths them.',
        board: {
          title: 'Surface finish in turning',
          lines: [
            'Ra ≈ f² / (32 r)     f feed, r nose radius (mm)',
            'f = 0.2, r = 0.8:  Ra = 0.04 / 25.6 = 0.0016 mm',
            'That is about 1.6 µm Ra: a good turned finish',
            'Halve the feed: Ra falls to a quarter',
          ],
        },
      },
      {
        check: {
          ask: 'A part’s finish is twice as rough as the drawing allows. Which change most directly fixes it, keeping the same tool?',
          replies: ['Double the feed', 'Lower the feed by about 30%', 'Take a deeper cut', 'Use a smaller diameter of bar'],
          right: 1,
          why: 'Ra goes with feed squared. Cutting the feed to about 0.7 times halves Ra, since 0.7² ≈ 0.5. More feed or depth only makes it rougher or harder on the tool.',
        },
      },
      { say: 'The real formula is an estimate. Tool wear, vibration, called chatter, and a soft gummy metal all make a finish worse than it predicts.' },
      { say: 'Check yourself: if your rpm is above the machine’s top speed or the feed seems wildly fast, recheck the units before you blame the chart.' },
      {
        lab: {
          title: 'Feeds and finish on the lathe',
          at: 1,
          intro: 'Come over to the lathe. Hollis will take three finishing cuts on one steel bar, each at a different feed. Glasses on, sleeves up.',
          steps: [
            {
              do: 'Watch Hollis take a cut at 0.30 mm/rev',
              see: 'The chips come off in short curls. Under the light the surface shows clear, even rings you can catch with a fingernail.',
            },
            {
              do: 'Watch the cut at 0.10 mm/rev',
              see: 'The chips are thinner and the surface is bright. You can barely feel the rings with a fingernail.',
            },
            {
              do: 'Compare with the finish gauge',
              ask: 'Ra goes with feed squared. The 0.30 cut measures 4.5 µm. What should the 0.10 cut measure?',
              replies: ['About 0.5 µm', 'About 1.5 µm', 'About 4.5 µm'],
              right: 0,
              why: 'The feed fell to a third, so Ra falls to a ninth: 4.5 / 9 = 0.5 µm. The gauge reads about 0.6, close to the prediction. Wear and vibration add a little.',
            },
            {
              do: 'Watch a cut at very low feed with a dull tool',
              see: 'Long stringy chips wrap the bar, and the surface looks smeared and torn. Hollis stops the lathe at once and clears them with a hook, never his hand.',
            },
          ],
          record: 'In your own words: what changed in the chips and the surface as the feed fell?',
          after: 'Feed sets the finish, and a dull tool ruins it. Stringy chips are dangerous: stop the machine to clear them, every time.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would set the speed and feed for a new end mill in a new material, and how you would check your numbers.',
          look: ['cutting speed', 'diameter', 'chip load', 'flutes', 'chart', 'rpm'],
          model: 'Look up the cutting speed and chip load on the tool maker’s chart. Spindle speed is 1000V over πD using the cutter’s diameter; feed is chip load times flutes times rpm. Then check against the machine’s limits and the CAM estimate.',
        },
      },
      { say: 'Next time: tolerances again, but harder. Several parts stacked together, and how to measure well enough to trust what you see.' },
    ],
    recap: [
      'On a mill, N = 1000 V / (π D) with D the cutter’s diameter. Table feed vf = fz × z × N.',
      'Cut time = (length + approach) / feed. Add rapids, tool changes and loading for the whole cycle.',
      'In turning, Ra ≈ f² / (32 r): halve the feed and the roughness falls to a quarter.',
      'Take speeds and chip loads from the tool maker’s chart, and never clear chips by hand.',
    ],
    words: [
      { term: 'end mill', means: 'a milling cutter with teeth on its end and sides, for slots, pockets and profiles' },
      { term: 'flute', means: 'one cutting edge of a milling cutter, with the groove that carries its chips away' },
      { term: 'chip load', means: 'the thickness of metal each tooth takes per turn, fz in mm per tooth' },
      { term: 'table feed', means: 'how fast the work moves past a milling cutter, in mm per minute' },
      { term: 'surface roughness (Ra)', means: 'the average height of the tiny peaks and valleys on a surface, in micrometers' },
      { term: 'chatter', means: 'a vibration between tool and work that leaves a wavy, rough surface' },
    ],
    homework: {
      deed: 'Make a speeds-and-feeds sheet for three cutters',
      how: '1. Find a free speeds-and-feeds chart from a cutting tool maker (search for “end mill speeds and feeds chart”).\n2. In Google Sheets or Excel, make input cells for cutting speed, cutter diameter, flutes and chip load, with units.\n3. Compute rpm and table feed for three cutters in aluminum and in mild steel, and the time to cut a 100 mm slot.\n4. Check one row by hand with a calculator. Save the file.',
      link: 'https://www.machiningdoctor.com/calculators/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'me303-7',
    title: 'Practice: Tolerance Stacks and Measuring',
    minutes: 14,
    goals: [
      'Add up a chain of tolerances, worst case and statistically',
      'Read a metric micrometer and choose a gauge fine enough',
      'Avoid the common measuring mistakes, heat among them',
    ],
    steps: [
      {
        say: 'One part on its own can be in tolerance and still not fit. Put several together and their small errors add up. That chain is a tolerance stack.',
        board: {
          title: 'ME 303 · Lesson 7: Stacks and measuring',
          lines: [
            'Tolerance stacks: worst case and RSS',
            'Reading a micrometer',
            'The rule of ten: a gauge fine enough',
            'Heat, pressure and other measuring mistakes',
          ],
        },
      },
      { say: 'Here is the classic case. Three spacers sit side by side in a housing. Will there always be a gap, so they slide in? Let’s find out.' },
      { say: 'Draw the chain first. Start at one wall, walk across every part to the other wall, and write each size with its tolerance as you go.' },
      {
        say: 'Worst case assumes every part is at its worst limit at once. It is safe but pessimistic. Add every tolerance straight up.',
        board: {
          title: 'Worst-case stack',
          lines: [
            'Housing 60.50 ± 0.05; three spacers 20.00 ± 0.05',
            'Nominal gap = 60.50 − 3 × 20.00 = 0.50',
            'Worst case: ± (0.05 + 0.05 + 0.05 + 0.05) = ± 0.20',
            'Gap ranges 0.30 to 0.70: always room. PASS',
          ],
        },
      },
      { say: 'It is rare for every part to be at its limit together. So for many parts, a statistical sum is used: root sum of squares, RSS.' },
      {
        say: 'RSS assumes each part varies randomly and is centered. It gives a tighter, more likely range. It is only honest when the process is in control.',
        board: {
          title: 'RSS stack',
          lines: [
            'RSS = √(t1² + t2² + t3² + …)',
            'Four tolerances of 0.05: √(4 × 0.0025) = 0.10',
            'Gap 0.50 ± 0.10: 0.40 to 0.60',
            'Worst case for safety; RSS for many cheap parts',
          ],
        },
      },
      {
        check: {
          ask: 'A stack has five tolerances of ±0.1 mm each. What are the worst-case and the RSS totals?',
          replies: ['±0.5 and ±0.22', '±0.5 and ±0.5', '±0.22 and ±0.5', '±0.1 and ±0.05'],
          right: 0,
          why: 'Worst case adds them: 5 × 0.1 = 0.5. RSS = √(5 × 0.01) = √0.05 = 0.22. RSS is smaller because all five are unlikely to be at their limits together.',
        },
      },
      {
        solve: {
          title: 'Will the blocks fit?',
          prompt: 'A slot is 40.00 ± 0.04 mm wide. Into it go two blocks, each 19.90 ± 0.03 mm. Worst case, what is the SMALLEST gap left in the slot, in millimeters?',
          answer: 0.1,
          tolerance: 0.001,
          unit: 'mm',
          accept: ['0.10'],
          hints: [
            'Nominal gap = 40.00 − 2 × 19.90 = 0.20 mm.',
            'Worst case tolerance = 0.04 + 0.03 + 0.03 = 0.10. Smallest gap = nominal − that.',
          ],
          solution: 'Nominal gap = 40.00 − 39.80 = 0.20 mm. Worst case adds 0.04 + 0.03 + 0.03 = 0.10. Smallest gap = 0.20 − 0.10 = 0.10 mm, from the narrowest slot and the widest blocks.',
          after: '0.10 mm: still a gap, so it always fits. If it came out negative, some assemblies would jam.',
        },
      },
      { say: 'Now measuring. A tolerance means nothing if your gauge cannot see it. The rule of ten: the gauge should read ten times finer than the tolerance.' },
      { say: 'Gauges drift, too. Shops calibrate them on a schedule against gauge blocks, and a sticker on each says when it is next due.' },
      {
        say: 'A caliper reads to about 0.02 mm, fine for ±0.2. A micrometer reads to 0.01 mm, or 0.001 with a digital one, for tighter work.',
        board: {
          title: 'Reading a metric micrometer',
          lines: [
            'Sleeve: lines every 0.5 mm',
            'Thimble: 50 divisions, each 0.01 mm',
            'Sleeve shows 7.5; thimble line 28 meets the axis',
            'Reading = 7.5 + 0.28 = 7.78 mm',
          ],
        },
      },
      {
        check: {
          ask: 'A part is toleranced ±0.02 mm. Which gauge does the rule of ten call for?',
          replies: ['A steel rule', 'A caliper reading 0.02 mm', 'A micrometer reading 0.002 mm or finer', 'Any gauge will do'],
          right: 2,
          why: 'The band is 0.04 mm wide, so the gauge must read 0.004 mm or finer. A caliper’s 0.02 is half the whole band, so it cannot tell good from bad.',
        },
      },
      {
        say: 'Heat is the quiet error. Steel grows about 12 micrometers per meter for each degree Celsius. Measurements are referenced to 20 °C.',
        board: {
          title: 'Measuring mistakes',
          lines: [
            'A warm part: steel grows ~12 µm per m per °C',
            '100 mm part, 10 °C warm: 0.012 mm too big',
            'Too much pressure on the micrometer: use the ratchet',
            'Dirt, burrs, or a gauge not zeroed',
            'Measuring once: measure two or three times',
          ],
        },
      },
      { say: 'Check your own reading: measure twice, and if the two differ by more than the last digit, clean the part and the anvils and try again.' },
      {
        lab: {
          title: 'Measuring a batch of pins',
          at: 0,
          intro: 'Come to the demonstration table. Here are five pins from Hollis’s last run, drawn as 12.00 ± 0.02 mm, and a micrometer. Wipe it first.',
          steps: [
            {
              do: 'Close the micrometer on nothing and read it',
              see: 'With the anvils clean and the ratchet clicking twice, the thimble’s zero lines up with the axis. The gauge is zeroed.',
            },
            {
              do: 'Measure the five pins, ratchet each time',
              see: 'You read 12.01, 11.99, 12.00, 12.02 and 12.01 mm. Each pin measured twice gives the same reading to the last digit.',
            },
            {
              do: 'Judge the batch',
              ask: 'Drawn 12.00 ± 0.02. Readings 12.01, 11.99, 12.00, 12.02, 12.01. Are they all in tolerance?',
              replies: ['Yes, all are between 11.98 and 12.02', 'No, 12.02 is out', 'No, 11.99 is out'],
              right: 0,
              why: 'The limits are 11.98 and 12.02, and a limit itself is in tolerance. All five pass. But one sits right on the upper limit, so the process may be drifting high.',
            },
            {
              do: 'Measure an 80 mm shaft straight from the lathe',
              see: 'It is drawn 80.00 ± 0.02 and is hot from cutting, about 45 °C. It reads 80.03: out. Cooled to 22 °C, it reads 80.01: good.',
            },
          ],
          record: 'In your own words: why did the warm shaft read bigger, and what would you do before judging it?',
          after: '80 mm × 12 µm × 23 °C is about 0.02 mm. A warm part can be scrapped for nothing. Let it cool, then measure. Inspection rooms are held near 20 °C.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: when you would use a worst-case stack, when RSS, and the rule of ten for gauges.',
          example: 'Worst case when a jam would be serious or there are few parts; RSS for many parts from a stable process. The gauge should read ten times finer than the tolerance.',
        },
      },
      { say: 'Next time we practice the joining and forming side: bends in sheet metal, a weld that holds, and a printed part you can trust.' },
    ],
    recap: [
      'Worst case adds tolerances straight up; RSS adds them as √(t1² + t2² + …), smaller and only honest for stable processes.',
      'Read a metric micrometer as the sleeve’s 0.5 mm steps plus the thimble’s 0.01 mm divisions.',
      'The rule of ten: a gauge should read ten times finer than the tolerance it checks.',
      'Measure clean, cool parts at about 20 °C, with the ratchet, more than once.',
    ],
    words: [
      { term: 'tolerance stack', means: 'the build-up of several parts’ tolerances along one chain of dimensions' },
      { term: 'worst case', means: 'a stack that assumes every part is at its worst limit at once' },
      { term: 'RSS', means: 'root sum of squares: a statistical stack, the square root of the summed squared tolerances' },
      { term: 'micrometer', means: 'a screw gauge that measures to 0.01 mm or finer' },
      { term: 'rule of ten', means: 'a gauge should resolve one tenth of the tolerance it checks' },
    ],
    homework: {
      deed: 'Do a tolerance stack on something you can measure',
      how: '1. Find a stack in your home: books on a shelf, coins in a tube, a drawer and its opening. Measure each piece with a ruler or caliper, three times each.\n2. Write each as a size with a plus-or-minus from your readings.\n3. Work the gap worst case and RSS, on paper or in a spreadsheet.\n4. Measure the real gap. Write which method came closer, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'me303-8',
    title: 'Practice: Bends, Welds and Printed Parts',
    minutes: 14,
    goals: [
      'Work out the flat length of a bent sheet-metal part',
      'Read a basic fillet weld symbol and spot a bad weld',
      'Estimate the material cost of a 3D printed part',
    ],
    steps: [
      {
        say: 'Last practice lesson. Three skills from lesson 3, made exact: the flat blank for a bend, a weld on a drawing, and what a print really costs.',
        board: {
          title: 'ME 303 · Lesson 8: Bends, welds, prints',
          lines: [
            'Sheet metal: from a bent part to its flat blank',
            'Weld symbols: reading what the drawing asks',
            'Bad welds, and how a pull test finds them',
            'Printed parts: mass, cost and orientation',
          ],
        },
      },
      { say: 'When sheet bends, the outside stretches and the inside squeezes. Somewhere in between is a line that keeps its length: the neutral axis.' },
      { say: 'So the flat blank is not just the two legs added up. Cut it that way and the bent part comes out too long.' },
      {
        say: 'The K-factor says where that line sits, as a share of thickness. About 0.33 to 0.5; 0.44 is a common starting value. Your shop has its own.',
        board: {
          title: 'Bend allowance',
          lines: [
            'BA = θ × (R + K × T)        θ in radians',
            'Setback (90°) = R + T, from the outside corner',
            'Flat = (leg1 − setback) + (leg2 − setback) + BA',
            '90°, R = 2, T = 2, K = 0.44: BA = 4.52 mm',
          ],
        },
      },
      { say: 'Worked example: an L bracket, legs 40 and 30 mm measured to the outside corner. Setback is R plus T, so 4 mm off each leg.' },
      { say: 'Flat = 36 + 26 + 4.52 = 66.52 mm. Cut 66.5 long, bend it, and the outside legs come out 40 and 30. Your turn, with a different bracket.' },
      {
        solve: {
          title: 'Flat length of a bracket',
          prompt: 'An L bracket of 3 mm steel is bent 90° with an inside radius of 3 mm. Its legs measure 50 mm and 40 mm to the outside corner. Use K = 0.44. What flat length do you cut, in mm? (BA = θ(R + K·T), setback = R + T.)',
          answer: 84.8,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Setback = R + T = 6 mm. So the straight parts are 50 − 6 = 44 and 40 − 6 = 34.',
            'BA = (π/2) × (3 + 0.44 × 3) = 1.571 × 4.32 = 6.79. Add it to 44 + 34.',
          ],
          solution: 'Setback = 3 + 3 = 6 mm. Straight legs 50 − 6 = 44 and 40 − 6 = 34. BA = 1.5708 × (3 + 0.44 × 3) = 1.5708 × 4.32 = 6.79 mm. Flat = 44 + 34 + 6.79 = 84.8 mm.',
          after: '84.8 mm. Cut the blank, bend one test piece, and measure. Shops adjust K until the test piece comes out on size.',
        },
      },
      {
        check: {
          ask: 'A hole sits 1 mm from a bend line in 2 mm sheet. What will most likely happen when it is bent?',
          replies: ['Nothing', 'The hole stretches out of round', 'The sheet gets thicker', 'The bend angle doubles'],
          right: 1,
          why: 'Metal near a bend is stretched and pulled, so a hole too close distorts. Shops give a minimum distance, often about two thicknesses plus the bend radius. Check your shop’s guide.',
        },
      },
      {
        say: 'Now welds on a drawing. The U.S. standard for weld symbols is AWS A2.4. A fillet weld is drawn as a small right triangle on a reference line.',
        board: {
          title: 'Reading a fillet weld symbol',
          lines: [
            'Arrow points at the joint',
            'Triangle BELOW the line: weld on the arrow side',
            'Triangle ABOVE the line: weld on the other side',
            'Number left of the triangle: leg size, e.g. 6',
            'Number right of it: length, e.g. 50',
          ],
        },
      },
      {
        check: {
          ask: 'A fillet symbol sits below the reference line with a 6 to its left. What does the drawing ask for?',
          replies: [
            'A 6 mm fillet on the side the arrow points to',
            'A 6 mm fillet on the far side',
            'Six welds',
            'A weld 6 mm long',
          ],
          right: 0,
          why: 'Below the line means the arrow side, and the number to the left of the triangle is the leg size. The weld’s length, if limited, goes to the right.',
        },
      },
      { say: 'A weld can look neat and still be weak. Lack of fusion means the weld metal sat on the plate without melting into it. Only a test or a cut shows it.' },
      { say: 'Other defects to know: porosity, gas bubbles trapped in the weld; undercut, a groove melted along its edge; and cracks, the worst.' },
      {
        lab: {
          title: 'Pulling two welded coupons',
          at: 2,
          intro: 'Come to the test bench. Priyanka has two welded steel strips: one from a good welder, one welded too cold and fast. We will pull both.',
          steps: [
            {
              do: 'Look at both welds before the test',
              see: 'Both beads look smooth and even. The cold one is a little taller and narrower, with sharp edges where it meets the plate.',
            },
            {
              do: 'Pull the good coupon until it breaks',
              see: 'The strip stretches and necks down well away from the weld, then snaps in the plain plate. The weld is untouched.',
            },
            {
              do: 'Pull the cold coupon',
              see: 'It lets go suddenly at the weld, at well under half the load. The broken face is smooth and shiny, the bead peeled off the plate.',
            },
            {
              do: 'Name the defect',
              ask: 'A weld that peels off smooth and shiny, at low load. What went wrong?',
              replies: ['Lack of fusion: it never melted into the plate', 'The plate was too strong', 'The weld was too wide'],
              right: 0,
              why: 'Too little heat, or too fast a travel, lays the bead on top without fusing it in. The tall, narrow bead with sharp toes was the clue. More heat and a slower pass fix it.',
            },
          ],
          record: 'In your own words: what clue on the outside hinted at the bad weld?',
          after: 'A good weld is stronger than the plate, so the break happens elsewhere. That is exactly what weld qualification tests look for.',
        },
      },
      {
        say: 'Last, prints. The slicer tells you the mass. Multiply by the price of filament. PLA is about 1.24 grams per cubic centimeter.',
        board: {
          title: 'What a print costs',
          lines: [
            'Material = mass × price per gram',
            '45 g of PLA at $20 per kg: 45 × 0.02 = $0.90',
            'Plus machine time, power and failed prints',
            'Print so the load runs ALONG the layers',
          ],
        },
      },
      { say: 'The common mistake is pricing only the plastic. On a shop’s printer the hours cost far more than the grams, and one print in ten may fail.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how you find a flat blank length, and one thing a weld symbol tells you.',
          example: 'Take the setback off each leg and add the bend allowance θ(R + KT). Below the line means a weld on the arrow side, and the left number is the leg size.',
        },
      },
      { say: 'That ends the practice unit. Next unit we go on the job: quotes, inspection, safety and what to do when parts come out wrong.' },
    ],
    recap: [
      'Flat length = each leg less its setback, plus the bend allowance θ(R + K × T). Test-bend one and adjust K.',
      'Keep holes away from bends: often about two thicknesses plus the radius. Check your shop’s guide.',
      'In AWS A2.4, a fillet triangle below the line is on the arrow side; the left number is the leg size.',
      'A neat weld can lack fusion. A print’s material cost is mass times price; orient it so loads run along the layers.',
    ],
    words: [
      { term: 'neutral axis', means: 'the line inside a bend that neither stretches nor squeezes' },
      { term: 'K-factor', means: 'where the neutral axis sits, as a share of the sheet’s thickness' },
      { term: 'bend allowance', means: 'the length of the neutral axis through a bend, added to the straight legs' },
      { term: 'weld symbol', means: 'the drawing’s shorthand for a weld’s type, size, side and length (AWS A2.4 in the U.S.)' },
      { term: 'lack of fusion', means: 'a weld defect where the weld metal did not melt into the base metal' },
      { term: 'slicer', means: 'the program that turns a 3D model into a printer’s layer-by-layer path' },
    ],
    homework: {
      deed: 'Work the flat blank for a bent part you own',
      how: '1. Find a bent sheet-metal part at home: a shelf bracket, an L-angle, a metal clip.\n2. Measure its thickness, its legs to the outside corner, and estimate its inside radius.\n3. Work its flat length with K = 0.44, on paper or in a spreadsheet.\n4. Check yourself: lay a strip of paper along the outside, flatten it and measure. Write how close your number came.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'me303-9',
    title: 'On the Job: Quoting a Machined Part',
    minutes: 14,
    goals: [
      'Read a request for quote and flag what drives the cost',
      'Build a price per part from material, setup, run time and margin',
      'Write a clear quote reply with its assumptions and exceptions',
    ],
    steps: [
      {
        say: 'Welcome to the job. This unit, each lesson is a real day in a shop. Today an email arrives from a customer: a request for quote.',
        board: {
          title: 'ME 303 · Lesson 9: Quoting a part',
          lines: [
            'The RFQ: a drawing, a quantity, a due date',
            'Read the drawing for what drives the cost',
            'Build the price: material, setup, run, margin',
            'Reply in writing: price, lead time, assumptions',
          ],
        },
      },
      { say: 'RFQ means request for quote. A small robotics company wants 200 brackets in 6061 aluminum, anodized, in four weeks. The drawing is attached.' },
      { say: 'Read the whole drawing before you price anything. Note the material, the tightest tolerances, the surface finish, the notes and the revision letter.' },
      {
        say: 'Then flag what drives the cost. Every tight tolerance, deep pocket, thin wall and outside service adds time or risk, and so adds money.',
        board: {
          title: 'Reading an RFQ drawing',
          lines: [
            'Material and stock size: 6061-T6 bar, 50 × 25 mm',
            'Tightest tolerance: the bore, 10.000 to 10.015',
            'Finish and coating: Ra 1.6, clear anodize',
            'Quantity, due date, and the revision letter',
            'Anything unclear: ask before you quote',
          ],
        },
      },
      {
        check: {
          ask: 'The drawing holds a mounting slot’s width to ±0.01 mm, but nothing in the assembly seems to need it. What do you do?',
          replies: [
            'Quote it as drawn and say nothing',
            'Ask the customer if a looser tolerance would work',
            'Quietly machine it looser',
          ],
          right: 1,
          why: 'Ask. A looser tolerance could save them money, but only the customer may change their drawing. Never make a part to anything but the drawing you were given.',
        },
      },
      {
        say: 'A quote is built from a few pieces. The shop rate is what an hour of machine and operator costs, with overhead. In the U.S., often $75 to $150.',
        board: {
          title: 'Building the price',
          lines: [
            'Material per part',
            '+ setup hours × shop rate ÷ quantity',
            '+ run minutes ÷ 60 × shop rate',
            '+ outside services (anodize, heat treat)',
            '= cost; × (1 + markup) = price',
          ],
        },
      },
      { say: 'Setup is the time to load the program, set tools and fixtures and prove the first part. It is paid once a batch, so a bigger batch shares it.' },
      {
        say: 'Worked example: 200 brackets. Material $3.20 each. Setup 3 hours, run 12 minutes, shop rate $90. Anodize $1.50 each. Markup 20%.',
        board: {
          title: 'Worked example: 200 brackets',
          lines: [
            'Setup: 3 × $90 = $270 ÷ 200 = $1.35',
            'Run: 12 ÷ 60 × $90 = $18.00',
            'Material $3.20 + anodize $1.50',
            'Cost = $24.05; price = 24.05 × 1.2 = $28.86',
          ],
        },
      },
      {
        solve: {
          title: 'Price per part for a small batch',
          prompt: 'A customer wants 50 steel spacers. Material is $4.00 a part. Setup takes 2.5 hours, each part runs 15 minutes, and the shop rate is $100 an hour. There is no outside service. With a 20% markup on cost, what price per part do you quote, in dollars?',
          answer: 40.8,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Setup per part = 2.5 × 100 ÷ 50 = $5.00. Run = 15 ÷ 60 × 100 = $25.00.',
            'Cost = 4.00 + 5.00 + 25.00 = $34.00. Multiply by 1.2.',
          ],
          solution: 'Setup = 2.5 × $100 = $250, ÷ 50 = $5.00 a part. Run = 0.25 h × $100 = $25.00. Material $4.00. Cost = $34.00. Price = 34.00 × 1.20 = $40.80.',
          after: '$40.80. Notice that setup is $5 a part at 50 pieces, but would be only $0.50 at 500. That is why quotes often show quantity breaks.',
        },
      },
      {
        lab: {
          title: 'Timing a first part',
          at: 1,
          intro: 'Come to the lathe. Hollis is running the first spacer of a job. A quote is only as good as its run time, so we will time it.',
          steps: [
            {
              do: 'Start the stopwatch as Hollis closes the door',
              see: 'The program runs: face, turn, drill, bore, part off. The cutting cycle stops at 9 minutes 40 seconds.',
            },
            {
              do: 'Time the handling',
              see: 'He opens the door, removes the part, deburrs the edge, blows off chips and loads new bar: about 1 minute 20 seconds more.',
            },
            {
              do: 'Measure the first part',
              see: 'Every dimension is inside its tolerance. The bore reads 10.008 mm, near the middle of its band.',
            },
            {
              do: 'Choose the run time to quote',
              ask: 'Cutting takes 9:40 and handling 1:20 a part. What run time per part should the quote use?',
              replies: ['11 minutes', '9 minutes 40 seconds', '6 minutes'],
              right: 0,
              why: 'The machine is tied up for the whole cycle, cutting and handling: 9:40 + 1:20 = 11 minutes. Quoting only the cutting time loses money on every part.',
            },
          ],
          after: 'Shops keep these real times, job after job. The next quote for a similar part starts from them, not from a guess.',
        },
      },
      { say: 'Lead time matters as much as price. Count the material delivery, the queue of jobs ahead of yours, the outside anodizer’s week, and inspection.' },
      {
        say: 'Then reply in writing. A good quote is short and leaves nothing to guess: what you will make, for how much, by when, and on what terms.',
        board: {
          title: 'The quote reply',
          lines: [
            'Part number and revision you quoted',
            'Price per part at each quantity; lead time',
            'Assumptions: material certs, finish, packaging',
            'Exceptions: anything you could not meet as drawn',
            'How long the price is good: often 30 days',
          ],
        },
      },
      {
        check: {
          ask: 'Why write the drawing’s revision letter on the quote?',
          replies: [
            'It looks more professional',
            'If the drawing changes, it shows which version your price was for',
            'The law requires it on every invoice',
          ],
          right: 1,
          why: 'Drawings change. If revision C adds a feature, your price for revision B no longer holds, and the quote proves what you agreed to make.',
        },
      },
      { say: 'Two rules of the trade. Keep a customer’s drawings confidential, often under a signed NDA. And never quote a tolerance you know you cannot hold.' },
      { say: 'Some U.S. drawings are export-controlled, under ITAR or the EAR. If one is marked that way, follow your company’s rules before you share it.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the quote reply',
          kind: 'write',
          prompt: 'Write the short email that sends your quote for the 200 brackets: the price, the lead time, one assumption and how long the price holds.',
          starter: 'Hi, we can do it. Let me know.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives a price in dollars', uses: '\\$\\d' },
            { name: 'Gives a lead time in weeks or days', uses: '\\d+\\s*(weeks?|days?|business days)', flags: 'i' },
            { name: 'Names the revision', uses: 'rev(ision)?\\.?\\s*[A-Z]\\b', flags: 'i' },
            { name: 'Says how long the price is good', uses: 'valid|good for|holds for', flags: 'i' },
          ],
          hints: [
            'Open with the part and its revision: “Here is our quote for bracket 1042, revision B.”',
            'Then the price, “$28.86 each for 200”, the lead time, “4 weeks”, one assumption, and “valid for 30 days”.',
          ],
          solution: 'Hi Dana,\n\nHere is our quote for bracket 1042, revision B, in 6061-T6 aluminum with clear anodize.\n\n200 pieces: $28.86 each. Lead time is 4 weeks from your purchase order. We assume standard material certifications and bulk packaging. The ±0.01 mm slot width is quoted as drawn, but ±0.05 mm would lower the price if your design allows it.\n\nThis quote is valid for 30 days.\n\nBest regards,\nSam',
          review: 'The professor looks for the part and revision, a price, a lead time, at least one stated assumption, and a validity period, in plain short sentences.',
          after: 'Clear and complete. A buyer can say yes to that email without a single question back.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a quote for 20 parts cost more per part than a quote for 2,000 of the same part?',
          look: ['setup', 'shared', 'quantity'],
          model: 'Setup is paid once a batch. Spread over 20 parts it adds a lot to each; spread over 2,000 it adds almost nothing. Material and run time per part stay about the same.',
        },
      },
      { say: 'Next time the parts are made, and we check the first one against every line of the drawing before the rest ship.' },
    ],
    recap: [
      'An RFQ is a drawing, a quantity and a date. Read it all and flag what drives cost before you price.',
      'Price = (material + setup ÷ quantity + run time × shop rate + outside services) × (1 + markup).',
      'Time the whole cycle, cutting and handling. A quote built on cutting time alone loses money.',
      'Reply in writing: part and revision, price, lead time, assumptions, exceptions and how long it is valid.',
    ],
    words: [
      { term: 'RFQ', means: 'request for quote: a customer asks a shop to price making a part' },
      { term: 'shop rate', means: 'what one machine hour costs, with its operator, power and overhead' },
      { term: 'setup', means: 'the one-time work to get a machine ready to make a batch' },
      { term: 'lead time', means: 'how long from the order until the parts ship' },
      { term: 'quantity break', means: 'a lower price per part quoted for a larger order' },
      { term: 'NDA', means: 'a non-disclosure agreement: a promise to keep a customer’s information private' },
    ],
    homework: {
      deed: 'Write a real-format quote for a part you could make, with price breaks',
      how: '1. Pick a simple part you can see: a spacer, a bracket, a knob. Sketch it with its sizes.\n2. In a spreadsheet, list material, setup hours, run minutes, a shop rate of $90 and a 20% markup.\n3. Work the price per part at 10, 100 and 1,000 pieces.\n4. Write a one-page quote: part and revision, the three prices, a lead time, two assumptions and “valid for 30 days”.\n5. Save it as a PDF.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'me303-10',
    title: 'On the Job: First Article Inspection and Bad Parts',
    minutes: 14,
    goals: [
      'Plan a first article inspection with a ballooned drawing',
      'Handle a nonconforming lot: contain, report, disposition',
      'Find a root cause and work the yield of a process',
    ],
    steps: [
      {
        say: 'Your brackets are running. Before the batch ships, the customer wants proof the first part matches every line of the drawing.',
        board: {
          title: 'ME 303 · Lesson 10: Inspection',
          lines: [
            'First article inspection: prove the process',
            'The ballooned drawing and the report',
            'A bad lot: contain it, write it up, decide',
            'Root cause, and the yield of a process',
          ],
        },
      },
      { say: 'That proof is a first article inspection, or FAI. You measure one of the first parts made, on every requirement of the drawing, and record it.' },
      {
        say: 'First, balloon the drawing. Each dimension, note and tolerance gets a numbered circle. The report then has one line for each number.',
        board: {
          title: 'A first article report',
          lines: [
            'Balloon every characteristic on the drawing',
            'One line each: required, measured, pass or fail',
            'Which gauge measured it, and its ID',
            'Material certs and outside processes listed',
            'Aerospace: the AS9102 forms 1, 2 and 3',
          ],
        },
      },
      { say: 'In aerospace, the standard for this is AS9102. Its form 1 covers the part, form 2 the material and special processes, form 3 each characteristic.' },
      { say: 'Every gauge must be in calibration. Each carries a sticker or tag with its ID and the date it is next due. A gauge past due cannot be trusted.' },
      {
        lab: {
          title: 'Inspecting a first article',
          intro: 'Come to the demonstration table. Here is the first bracket, its ballooned drawing, and the gauges. Let us check the bore, balloon 7.',
          steps: [
            {
              do: 'Read balloon 7 on the drawing',
              see: 'Bore 10.000 to 10.015 mm. Beside the gauges sits a pin gauge set: a GO pin of 10.000 and a NO-GO pin of 10.015.',
            },
            {
              do: 'Try the GO pin',
              see: 'The 10.000 pin slides through the bore with a light push.',
            },
            {
              do: 'Try the NO-GO pin',
              see: 'The 10.015 pin enters the bore and slides through as well.',
            },
            {
              do: 'Judge the bore',
              ask: 'Both the GO and the NO-GO pins pass through the bore. What does that tell you?',
              replies: ['The bore is good', 'The bore is oversize: reject', 'The bore is undersize: rework'],
              right: 1,
              why: 'GO must enter and NO-GO must not. If the NO-GO pin enters, the bore is bigger than 10.015, past its upper limit. That feature fails.',
            },
            {
              do: 'Check the pin set’s calibration tag',
              see: 'The tag reads due last month. Before anyone trusts this result, the set is pulled and the bore is re-measured with a gauge in date.',
            },
          ],
          record: 'In your own words: how does a GO / NO-GO gauge decide a hole is good?',
          after: 'A failed FAI is not a disaster. It is the reason we do one: to catch a problem on part one, not part two hundred.',
        },
      },
      { say: 'Suppose the bore really is oversize, and 12 of the first 200 are bad. Step one is containment: find and tag every suspect part so none ships.' },
      {
        say: 'Then write a nonconformance report, an NCR: what the drawing asked for, what you found, how many, and which lot. Then someone decides.',
        board: {
          title: 'Nonconforming parts',
          lines: [
            'Contain: tag and quarantine every suspect part',
            'NCR: requirement, actual, quantity, lot',
            'Disposition: rework, repair, scrap, use-as-is',
            'Use-as-is or repair: the customer must agree',
            'Then root cause and corrective action',
          ],
        },
      },
      {
        check: {
          ask: 'An oversize bore still works in your test assembly. Can you ship those parts as they are?',
          replies: [
            'Yes, if they work',
            'Only if the customer’s engineer approves it in writing',
            'Yes, if your manager says so',
          ],
          right: 1,
          why: 'It is the customer’s design. Only they may accept a part off their drawing, usually through a review board and in writing. Shipping it quietly is a breach of trust.',
        },
      },
      { say: 'Now ask why, and keep asking. The five whys: the bore is big. Why? The boring bar flexed. Why? It stuck out too far. Why? The fixture was changed.' },
      { say: 'For a harder case, draw a fishbone diagram: causes sorted under machine, method, material, measurement, people and environment.' },
      { say: 'Fix the cause, not the symptom. The corrective action here is a shorter bar and a setup sheet that says so. Then check that it worked.' },
      {
        say: 'One more number tells a manager how healthy a line is. First-pass yield is the share of parts good the first time through a step.',
        board: {
          title: 'Rolled throughput yield',
          lines: [
            'First-pass yield of a step = good first time ÷ started',
            'Several steps in a row: multiply them',
            'RTY = Y1 × Y2 × Y3 …',
            '0.99 × 0.97 × 0.98 = 0.941, so 94.1%',
          ],
        },
      },
      {
        check: {
          ask: 'Three steps each have a 95% first-pass yield. What is the rolled throughput yield?',
          replies: ['95%', 'About 86%', '85%', 'About 90%'],
          right: 1,
          why: '0.95 × 0.95 × 0.95 = 0.857, so about 86%. Yields multiply. Each step can look fine on its own while the line as a whole loses one part in seven.',
        },
      },
      {
        solve: {
          title: 'Yield of the bracket line',
          prompt: 'The bracket line has three steps: milling with a first-pass yield of 98%, boring at 95%, and anodizing at 99%. What is the rolled throughput yield of the line, as a percent?',
          answer: 92.2,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Write each yield as a decimal: 0.98, 0.95 and 0.99.',
            '0.98 × 0.95 = 0.931. Then × 0.99.',
          ],
          solution: 'RTY = 0.98 × 0.95 × 0.99 = 0.931 × 0.99 = 0.9217, so 92.2%.',
          after: '92.2%. The boring step is the weakest, so that is where the next improvement pays most. The data points you to the problem.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the four steps you take when you find a lot of bad parts.',
          example: 'Contain them so none ship. Write an NCR. Get a disposition, with the customer’s OK for use-as-is. Find the root cause and fix it.',
        },
      },
      { say: 'Next time: the rules that keep the people in a shop safe, and what an engineer owes them.' },
    ],
    recap: [
      'A first article inspection measures one early part on every ballooned line of the drawing, with gauges in calibration.',
      'GO enters, NO-GO does not. If the NO-GO pin enters a hole, the hole is oversize.',
      'Bad parts: contain, write an NCR, disposition them, then find and fix the root cause. Use-as-is needs the customer.',
      'Rolled throughput yield multiplies the yields of each step: 0.98 × 0.95 × 0.99 = 92.2%.',
    ],
    words: [
      { term: 'first article inspection', means: 'measuring an early part against every requirement of its drawing, and recording it' },
      { term: 'ballooned drawing', means: 'a drawing with a numbered circle on each characteristic to be inspected' },
      { term: 'GO / NO-GO gauge', means: 'a pair of fixed gauges: the part is good if GO fits and NO-GO does not' },
      { term: 'NCR', means: 'nonconformance report: a record of parts that do not meet their requirement' },
      { term: 'disposition', means: 'the decision on bad parts: rework, repair, scrap or use as is' },
      { term: 'rolled throughput yield', means: 'the share of parts good the first time through every step, the yields multiplied' },
    ],
    homework: {
      deed: 'Balloon a real object and inspect it, with a written report',
      how: '1. Pick a simple object with clear sizes: a LEGO brick, a wooden block, a phone case.\n2. Sketch it and add at least six sizes. Balloon each with a number.\n3. Give each a tolerance you think is fair, then measure it with a ruler or a caliper.\n4. Make a table: balloon, required, measured, gauge used, pass or fail.\n5. If anything fails, write a three-line NCR for it. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'me303-11',
    title: 'On the Job: Shop Safety, Standards and Ethics',
    minutes: 14,
    goals: [
      'Name the main hazards of a machine shop and the U.S. rules for them',
      'Run a safe pre-start check on a lathe and know lockout/tagout',
      'Work the OSHA noise limit, and say what an engineer owes the people on the floor',
    ],
    steps: [
      {
        say: 'Today your manager asks you to write the safe-work checklist for the lathe, for a new hire starting Monday. Let us learn what goes in it.',
        board: {
          title: 'ME 303 · Lesson 11: Safety and ethics',
          lines: [
            'The hazards of a machine shop',
            'The U.S. rules: OSHA, by number',
            'The lathe: a pre-start check; lockout/tagout',
            'Noise, fumes, and what an engineer owes',
          ],
        },
      },
      {
        say: 'Start with what hurts people. A shop’s injuries come from a short list, and every rule in it answers one of them.',
        board: {
          title: 'What hurts people in a shop',
          lines: [
            'Entanglement: hair, sleeves, gloves in turning parts',
            'Flying chips and broken tools: eyes',
            'Sharp edges and hot chips: cuts and burns',
            'Stored energy: a machine that starts unexpectedly',
            'Noise and fumes: harm that builds over years',
          ],
        },
      },
      {
        say: 'In the U.S., OSHA sets the rules. Some states run their own OSHA-approved plans, which can be stricter, so check your state.',
        board: {
          title: 'OSHA rules for a machine shop',
          lines: [
            '29 CFR 1910.212: machine guarding',
            '1910.147: lockout/tagout of hazardous energy',
            '1910.95: occupational noise',
            '1910.133: eye protection (to ANSI Z87.1)',
            '1910 Subpart Q: welding, cutting and brazing',
          ],
        },
      },
      { say: 'At the lathe: safety glasses always, sleeves rolled or tight, long hair tied back, no rings or watches. Never leave the chuck key in the chuck.' },
      { say: 'And no gloves near a turning chuck or workpiece. A glove caught by the work pulls the whole hand in, faster than you can let go.' },
      {
        check: {
          ask: 'A new hire puts on thick work gloves to run the lathe, to protect his hands from chips. What do you tell him?',
          replies: [
            'Good idea, chips are sharp',
            'Take them off: a glove can be caught and pull his hand in',
            'Only wear one glove',
          ],
          right: 1,
          why: 'A turning chuck can grab cloth or leather and drag a hand in. Bare hands, clear of the work. Gloves are for handling sharp stock with the spindle stopped.',
        },
      },
      {
        lab: {
          title: 'A pre-start check at the lathe',
          at: 1,
          intro: 'Come to the lathe. Hollis will start a job, but first we check the machine together, the way a good shop does every time.',
          steps: [
            {
              do: 'Look over the chuck',
              ask: 'The chuck key is still in the chuck. What do you do?',
              replies: ['Take it out before anything else', 'Start slowly so it stays put', 'Leave it for the next tool change'],
              right: 0,
              why: 'At speed a key left in the chuck is thrown like a missile. Take it out every time. Many shops use spring-loaded keys that will not stay in.',
            },
            {
              do: 'Close the chuck guard and test the stop',
              see: 'With the spindle running slowly, Hollis presses the red emergency stop. The spindle brakes to a halt in about a second.',
            },
            {
              do: 'Watch the first cut',
              see: 'A long, stringy chip curls off the work and starts winding around it, getting closer to the tool.',
            },
            {
              do: 'Decide how to clear the chip',
              ask: 'The stringy chip is wrapping the part. How should it be cleared?',
              replies: ['Pull it off by hand, quickly', 'Stop the spindle, then use a chip hook', 'Blow it off with compressed air while it runs'],
              right: 1,
              why: 'Stop the machine first, then use a hook or pliers, never bare hands: those chips are razor sharp. Changing the feed or a chip-breaking insert stops it happening again.',
            },
          ],
          after: 'Two minutes, every time. That check belongs at the top of your new hire’s checklist, in this order.',
        },
      },
      {
        say: 'Clearing a jam inside a guard, or changing a belt, is different from running the machine. Then you lock it out, with your own lock.',
        board: {
          title: 'Lockout/tagout, in short',
          lines: [
            'Tell the people affected; shut the machine down',
            'Isolate the energy: switch off at the disconnect',
            'Put on YOUR lock and tag; release stored energy',
            'Verify: try to start it. It must not run',
            'Only you remove your lock, when the work is done',
          ],
        },
      },
      {
        check: {
          ask: 'Why does each worker put on a personal lock, rather than one shared lock for the crew?',
          replies: [
            'Locks are cheap',
            'So the machine cannot start until every person working on it is clear',
            'OSHA requires the lock to be red',
          ],
          right: 1,
          why: 'Each lock is one person’s life. The machine cannot be restarted until the last person has removed their own lock, so nobody can be forgotten inside it.',
        },
      },
      {
        say: 'Noise harms slowly. OSHA’s limit is 90 dBA for eight hours. Each 5 dB louder halves the time allowed. At 85 dBA a hearing program starts.',
        board: {
          title: 'The OSHA noise limit',
          lines: [
            'T = 8 ÷ 2^((L − 90) ÷ 5) hours',
            '90 dBA: 8 h · 95 dBA: 4 h · 100 dBA: 2 h',
            'At 85 dBA averaged over 8 h: hearing program',
            'NIOSH advises a stricter 85 dBA with 3 dB halving',
          ],
        },
      },
      {
        solve: {
          title: 'How long at the grinder?',
          prompt: 'A surface grinder measures 97 dBA at the operator’s ear. Using OSHA’s formula T = 8 ÷ 2^((L − 90) ÷ 5), how many hours a day may someone work there without hearing protection?',
          answer: 3.03,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            '(97 − 90) ÷ 5 = 1.4. So T = 8 ÷ 2^1.4.',
            '2^1.4 is about 2.64. 8 ÷ 2.64 = ?',
          ],
          solution: '(97 − 90) ÷ 5 = 1.4. 2^1.4 = 2.639. T = 8 ÷ 2.639 = 3.03 hours. OSHA’s own table lists 97 dBA at 3 hours.',
          after: 'About three hours. In practice, the shop gives ear protection to everyone near it, and works to make the machine quieter.',
        },
      },
      { say: 'Hearing lost to noise does not come back. Earplugs or earmuffs, worn right, are the cheapest protection in the shop.' },
      { say: 'Fumes too. Welding stainless makes hexavalent chromium, which OSHA limits strictly. Galvanized steel gives zinc fume, which causes metal fume fever.' },
      { say: 'So weld with fume extraction or good ventilation, and read the safety data sheet, the SDS, for every coolant, oil and solvent in the shop.' },
      {
        say: 'Last, ethics. The NSPE code’s first canon: engineers hold paramount the safety, health and welfare of the public. On the floor, that means this.',
        board: {
          title: 'What an engineer owes',
          lines: [
            'Anyone may stop unsafe work; back them when they do',
            'Report near misses: they warn of the next injury',
            'Never sign for a measurement you did not make',
            'Never pressure anyone to skip a guard to save time',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is a near miss worth reporting, when nobody was hurt?',
          look: ['warning', 'next time', 'cause'],
          model: 'A near miss is the same accident with luck. Reporting it lets the shop find and fix the cause before the next time, when the luck may run out.',
        },
      },
      { say: 'A good checklist is short, in order, and posted at the machine. Next time: a scrap problem, and a report to your manager.' },
    ],
    recap: [
      'Shop hazards: entanglement, flying chips, cuts, stored energy, noise and fumes. In the U.S., OSHA 29 CFR 1910 sets the rules.',
      'At the lathe: glasses, no gloves near the turning work, chuck key out, stop the spindle before you touch a chip.',
      'Lockout/tagout: shut down, isolate, your own lock and tag, release stored energy, verify it will not start.',
      'OSHA noise: T = 8 ÷ 2^((L − 90) ÷ 5) hours. Engineers hold public safety paramount, and never sign for what they did not check.',
    ],
    words: [
      { term: 'OSHA', means: 'the U.S. Occupational Safety and Health Administration, which sets workplace safety rules' },
      { term: 'lockout/tagout', means: 'locking and tagging a machine’s energy off so it cannot start while someone works on it' },
      { term: 'machine guarding', means: 'barriers and devices that keep hands away from moving parts' },
      { term: 'dBA', means: 'decibels on the A scale, weighted the way the human ear hears' },
      { term: 'SDS', means: 'safety data sheet: the hazards and handling of a chemical product' },
      { term: 'near miss', means: 'an event that could have hurt someone but did not' },
    ],
    homework: {
      deed: 'Measure the noise of three home machines and write a safety checklist',
      how: '1. Install a free sound level meter app (the NIOSH SLM app on iPhone, or a free one on Android).\n2. Measure three things at arm’s length: a vacuum, a blender, a hair dryer. Phone readings are rough.\n3. Work OSHA’s allowed hours for each with T = 8 ÷ 2^((L − 90) ÷ 5).\n4. Find the manual for one tool or appliance you own (most are online) and read its safety section.\n5. Write a five-line pre-use checklist for it, in order. Save the page with your readings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'me303-12',
    title: 'On the Job: Solving a Scrap Problem and Reporting It',
    minutes: 14,
    goals: [
      'Use a Pareto chart and a control chart to find where scrap comes from',
      'Find the root cause and work out what the fix is worth',
      'Write a short, honest report to a manager, bottom line first',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your manager writes: “Scrap on the pin line went from 2% to 7% this month. What is going on? Tell me by Friday.”',
        board: {
          title: 'ME 303 · Lesson 12: A scrap problem',
          lines: [
            'Count first: a check sheet and a Pareto chart',
            'Watch the process: a control chart',
            'Find the root cause; fix it; check it',
            'What it is worth, and the report',
          ],
        },
      },
      { say: 'Start with data, not guesses. Pull the scrap tags for the month and count them by reason. That tally is a check sheet.' },
      {
        say: 'Sort the reasons from biggest to smallest and draw them as bars. That is a Pareto chart. It shows where most of the trouble lives.',
        board: {
          title: 'Scrap this month: 60 pins',
          lines: [
            'Diameter oversize: 41   (68%)',
            'Burrs on the end: 9',
            'Scratches: 6',
            'Wrong length: 4',
          ],
        },
      },
      {
        check: {
          ask: 'With that Pareto chart, where do you spend your first day?',
          replies: ['The scratches: they are easy to fix', 'The oversize diameters', 'All four at once'],
          right: 1,
          why: 'Oversize is 41 of 60, more than two thirds of the scrap. Fix it and scrap falls the most. A few causes usually make most of the trouble.',
        },
      },
      { say: 'Next, watch the process itself. Measure the diameter of every 25th part, in order, and plot it. That is the start of a control chart.' },
      {
        say: 'A control chart’s limits come from the process, three standard deviations either side of its average. They are not the drawing’s limits.',
        board: {
          title: 'Reading a control chart',
          lines: [
            'Center line: the process average',
            'Control limits: average ± 3σ of the process',
            'A point outside: something changed. Look',
            'Six or more points rising in a row: a drift',
            'Spec limits are the drawing’s; keep them apart',
          ],
        },
      },
      {
        lab: {
          title: 'Plotting the pin diameters',
          at: 1,
          intro: 'Come to the lathe. Hollis has kept every 25th pin since the last insert change. The drawing says 12.000 ± 0.015 mm. Let us measure them.',
          steps: [
            {
              do: 'Measure the pins in order',
              see: 'Part 25: 11.996. Part 100: 12.001. Part 200: 12.006. Part 300: 12.011. Part 350: 12.016. Part 400: 12.019.',
            },
            {
              do: 'Plot them against part count',
              see: 'The points climb in a steady line. They cross the upper limit of 12.015 at about part 340.',
            },
            {
              do: 'Look at the insert under a loupe',
              see: 'Its cutting edge has a worn, flat band along the flank, wider than on a fresh insert from the box.',
            },
            {
              do: 'Name the cause',
              ask: 'The diameter grows steadily as the parts go by. What is the most likely cause?',
              replies: ['Tool wear: the worn insert cuts less deep', 'A bad batch of bar', 'Someone measuring wrong'],
              right: 0,
              why: 'As the flank wears, the edge sits back from the work, so each part comes out a little bigger. A steady climb that resets at each insert change points to wear.',
            },
          ],
          record: 'In your own words: what did the plot show that a pass or fail count could not?',
          after: 'The setup sheet says change inserts every 500 parts. These go oversize at about 340. Something changed. Now we ask why.',
        },
      },
      { say: 'The five whys find it. Why do they wear sooner? The inserts are a new, cheaper brand. Why? Purchasing switched this month to save money.' },
      { say: 'The cheaper insert saves under a dollar each. It costs far more in scrapped pins. That trade is invisible until someone does the math.' },
      {
        say: 'The fix: change inserts at 300 parts, or go back to the old grade. Update the setup sheet. Then keep measuring for two weeks to prove it.',
        board: {
          title: 'Fix it, then check it',
          lines: [
            'Cause: new insert grade wears out at ~340 parts',
            'Fix: change inserts every 300 parts',
            'Write it into the setup sheet',
            'Check: plot every 25th pin for two weeks',
          ],
        },
      },
      {
        solve: {
          title: 'What the fix is worth a year',
          prompt: 'The line makes 40,000 pins a year. The fix brings scrap from 7% back to 2%. Each scrapped pin costs $18 in material and machine time. Changing inserts more often adds $2,400 a year. What is the net saving a year, in dollars?',
          answer: 33600,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Scrap falls by 5% of 40,000 = 2,000 pins a year.',
            '2,000 × $18 = $36,000. Then take off the $2,400 of extra inserts.',
          ],
          solution: 'Scrap drops by 7% − 2% = 5%. 0.05 × 40,000 = 2,000 pins. 2,000 × $18 = $36,000 saved. Less $2,400 for the extra inserts: $33,600 a year.',
          after: '$33,600 a year. A number like that, worked honestly, is what makes a manager act.',
        },
      },
      { say: 'Show that math in the report, line by line, so anyone can check it. A saving nobody can check is a saving nobody believes.' },
      {
        check: {
          ask: 'A pin measures 12.013 mm, inside the 12.015 limit, but above the control chart’s upper limit. What does that mean?',
          replies: [
            'Nothing: the part is good',
            'The part is good, but the process has changed and you should look',
            'Scrap the part',
          ],
          right: 1,
          why: 'Spec limits judge the part; control limits judge the process. A point outside them is an early warning, a chance to act before any part goes bad.',
        },
      },
      {
        say: 'Now the report. Your manager is busy. Put the bottom line first, then the evidence, then what you need from them.',
        board: {
          title: 'The report to your manager',
          lines: [
            'Bottom line: cause found, fix in place',
            'The evidence: the Pareto and the plot',
            'The fix, and what it is worth a year',
            'What is still unknown, and when you will know',
            'What you need: a decision, or nothing',
          ],
        },
      },
      { say: 'Be honest about what you do not know yet. “Scrap should fall to 2%; I will confirm in two weeks” is better than a promise you cannot keep.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Email your manager',
          kind: 'write',
          prompt: 'Write the email to your manager about the pin scrap: the cause, the fix, what it is worth a year, and how you will confirm it.',
          starter: 'Scrap is up. We are looking into it.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names the cause: the insert or tool wear', uses: 'insert|tool wear', flags: 'i' },
            { name: 'Gives the yearly saving', uses: '33,?600' },
            { name: 'Gives the scrap rates as percents', count: '\\d+\\s*%', min: 2 },
            { name: 'Says how you will confirm it', uses: 'confirm|check|verify|measure', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: “I found the cause of the pin scrap and a fix is in place.”',
            'Then: the new inserts wear out at about 340 parts; we now change them at 300; it saves about $33,600 a year; I will confirm scrap is back to 2% in two weeks.',
          ],
          solution: 'Hi Maria,\n\nI found the cause of the pin scrap, and a fix is in place.\n\nScrap rose from 2% to 7% because the new, cheaper inserts wear out at about 340 parts, but the setup sheet says to change them at 500. Worn inserts make the pins oversize, which was 41 of the 60 scrapped this month.\n\nWe now change inserts every 300 parts, and the setup sheet is updated. That should save about $33,600 a year after the cost of the extra inserts.\n\nI will plot every 25th pin for two weeks and confirm the scrap is back to 2%.\n\nThanks,\nSam',
          review: 'The professor looks for the bottom line first, the cause with its evidence, the fix, the yearly saving, and an honest plan to confirm it.',
          after: 'That email can be read in thirty seconds, and acted on. It is the kind that gets an engineer trusted.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a spec limit and a control limit.',
          example: 'A spec limit comes from the drawing and says if a part is good. A control limit comes from the process data and says if the process has changed.',
        },
      },
      { say: 'That ends the unit on the job. Next unit is yours: one real part, planned, made, checked and shown, start to finish.' },
    ],
    recap: [
      'Count before you guess: a check sheet, then a Pareto chart, then attack the biggest bar first.',
      'Control limits are the process average ± 3σ; spec limits come from the drawing. A drift warns before parts go bad.',
      'Find the root cause with the five whys, fix it, write it into the setup sheet, and keep measuring to prove it.',
      'Report bottom line first: cause, evidence, fix, what it is worth a year, and how you will confirm it.',
    ],
    words: [
      { term: 'check sheet', means: 'a simple tally of how often each problem happens' },
      { term: 'Pareto chart', means: 'a bar chart of causes sorted from biggest to smallest' },
      { term: 'control chart', means: 'a plot of a process measurement over time, with limits drawn from the process itself' },
      { term: 'tool wear', means: 'the slow loss of a cutting edge, which shifts sizes and roughens the finish' },
      { term: 'setup sheet', means: 'the written instructions for setting up and running a job on a machine' },
      { term: 'bottom line up front', means: 'putting the conclusion first in a report or email' },
    ],
    homework: {
      deed: 'Track one problem of your own with a check sheet and a Pareto chart',
      how: '1. Pick a repeated problem you already have records of: failed 3D prints, late bills, missed workouts in an app, bugs in a project.\n2. List at least 15 recent cases and the reason for each, as a tally on paper or in a spreadsheet.\n3. Sort the reasons and draw a Pareto chart (a spreadsheet makes one in a minute).\n4. Pick the biggest bar and ask “why” five times. Write the root cause and one fix.\n5. Write a four-sentence email to yourself, bottom line first. Save the chart and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'me303-13',
    title: 'Project: Plan a Part Made Two Ways',
    minutes: 14,
    goals: [
      'Write testable requirements for a small plastic part of your own',
      'Choose a process for 20 parts and for 20,000, and find the break-even',
      'Sketch the part and plan the four project lessons',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will design one real part for manufacture, make a prototype, check it, and keep the whole package.',
        board: {
          title: 'ME 303 · Lesson 13: Plan your part',
          lines: [
            'The project: a desk phone stand, made two ways',
            '20 printed for friends; 20,000 molded for a store',
            'Today: requirements, process choice, a sketch',
            'Then: draw and price it; check it; show it',
          ],
        },
      },
      { say: 'Why a phone stand? It is small, plastic, and it has a fit, an angle and a cost. Every skill of this class lands on it, and you can hand it to anyone.' },
      { say: 'You may choose your own part instead: a cable clip, a hook, a pen holder. Keep it small, plastic and simple, with at least one feature that must fit.' },
      { say: 'Safety and cost: prototype in cardboard with scissors, or print it at a library makerspace after their training. No power tools at home for this.' },
      {
        say: 'Requirements first, as numbers you can test. Here is my set. Measure your own phone in its case and write yours.',
        board: {
          title: 'Requirements: my sample',
          lines: [
            'Holds a phone in its case, 7 to 12.2 mm thick',
            'Screen tilted 60° to 70° from the desk',
            'Does not tip when the screen is tapped',
            'Room for a charging cable at the bottom',
            'Molded part under 40 g; under $1.50 at 20,000',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a requirement you can test?',
          replies: [
            'It should look modern',
            'The slot fits a phone and case up to 12.2 mm thick',
            'It must be good quality',
          ],
          right: 1,
          why: 'A number can be measured and passed or failed. “Modern” and “good quality” are opinions, and you can never prove you have met them.',
        },
      },
      {
        say: 'Now the two volumes. Use the four questions from lesson 5: material, shape, how many, precision. Only the third changes, and it changes the answer.',
        board: {
          title: 'One part, two volumes',
          lines: [
            '20 for friends: FDM print, no tooling, PLA',
            '20,000 for a store: injection molding, ABS',
            'Molding: a steel mold, then cents a part',
            'Where do the two costs cross?',
          ],
        },
      },
      {
        say: 'Say a print costs $3.50 a part, plastic and machine time. A two-cavity mold costs $12,000, and each molded part $0.60. Find where they cross.',
        board: {
          title: 'Break-even: print or mold?',
          lines: [
            'Print: $3.50 × N',
            'Mold: $12,000 + $0.60 × N',
            'Equal when N = 12,000 ÷ (3.50 − 0.60)',
            'Below N, print. Above N, mold',
          ],
        },
      },
      {
        solve: {
          title: 'Where molding pays',
          prompt: 'A printed phone stand costs $3.50 a part. A mold costs $12,000, and each molded stand then costs $0.60. At what quantity do the two cost the same? Give the number of parts.',
          answer: 4138,
          tolerance: 1,
          unit: 'parts',
          hints: [
            'Set 3.50 N = 12,000 + 0.60 N.',
            '2.90 N = 12,000, so N = 12,000 ÷ 2.90.',
          ],
          solution: '3.50 N = 12,000 + 0.60 N, so 2.90 N = 12,000 and N = 4,137.9, about 4,138 parts. Above that, molding is cheaper.',
          after: 'About 4,100 parts. So 20 is clearly printing, and 20,000 is clearly molding. Write both numbers into your plan.',
        },
      },
      {
        check: {
          ask: 'At 20,000 parts, what does the $12,000 mold add to each molded stand?',
          replies: ['$0.06', '$0.60', '$6.00', '$1.20'],
          right: 1,
          why: '$12,000 ÷ 20,000 = $0.60 a part. Add the $0.60 to mold each one and the stand costs $1.20, under the $1.50 target.',
        },
      },
      { say: 'Next, sketch it by hand in three views: front, side and top. Mark the features that matter most: the slot width, the lip height and the angle.' },
      { say: 'Name what you will not do. You will not buy a mold; a molder designs that. You will not drop-test a thousand stands. Write those limits down.' },
      {
        say: 'Here is the plan for the next three lessons. Each lesson’s homework is that step, done in real life.',
        board: {
          title: 'The project, four steps',
          lines: [
            '13: requirements, process choice, sketch',
            '14: drawing, routing, cost; a prototype',
            '15: check against the requirements; revision B',
            '16: the finished package, and how to show it',
          ],
        },
      },
      { say: 'Keep everything in one folder from today: sketch photos, the spreadsheet, your notes. That folder becomes your package.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: write the requirements for your part, each with a number.',
          example: 'Holds my phone in its case, 11.5 mm thick. Screen at 65°. No tip when tapped. Cable slot 12 mm wide. Molded under 40 g and $1.50.',
        },
      },
      { say: 'Good. Measure your own phone tonight. Your numbers will not match mine, and they should not.' },
    ],
    recap: [
      'Write requirements as numbers you can test: the fit, the angle, the mass and the cost.',
      'Choose the process by volume: 20 parts printed, 20,000 molded. Break-even N = tooling ÷ (cost without − cost with).',
      'Sketch three views and mark the features that matter. Write down what you will not do.',
      'Keep one folder for the whole project. It becomes the package you show.',
    ],
    words: [
      { term: 'requirement', means: 'a target written as a number or a test that the design must meet' },
      { term: 'prototype', means: 'an early version made to test a design before it is produced' },
      { term: 'cavity', means: 'one part-shaped space in a mold; a two-cavity mold makes two parts a shot' },
      { term: 'break-even quantity', means: 'the number of parts at which two ways of making them cost the same' },
      { term: 'makerspace', means: 'a shared workshop, often in a library, where members use tools after training' },
    ],
    homework: {
      deed: 'Write your part’s requirements, a three-view sketch and its break-even',
      how: '1. Choose your part: a phone stand, or another small plastic part with a fit.\n2. Measure what it must hold (your phone in its case) and write five requirements with numbers.\n3. Sketch it by hand in three views and mark the critical features. Photograph the sketch.\n4. In a spreadsheet, work the break-even between printing and molding with my numbers or ones you find.\n5. Save it all in one project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'me303-14',
    title: 'Project: Draw It, Plan the Steps and Price It',
    minutes: 14,
    goals: [
      'Make a dimensioned drawing with tolerances only where they matter',
      'Write a routing for the printed and the molded part',
      'Work the material cost of the part and make a prototype',
    ],
    steps: [
      {
        say: 'Today you do the work: the drawing, the steps to make it, and its cost. Then a prototype you can hold.',
        board: {
          title: 'ME 303 · Lesson 14: Draw it, plan it',
          lines: [
            'The drawing: the contract with the shop',
            'Design for molding: walls, draft, corners',
            'The routing: each step, numbered',
            'The cost, and a prototype',
          ],
        },
      },
      { say: 'Use free CAD if you can: Onshape has a free plan, and FreeCAD is free and open source. Graph paper and a ruler also work.' },
      {
        say: 'A drawing is a contract. A shop will make exactly what it says, so it must say everything, and nothing extra.',
        board: {
          title: 'What your drawing needs',
          lines: [
            'Part number, title, revision A, units (mm)',
            'Material: ABS (molded) or PLA (printed)',
            'Every size needed to make it, once each',
            'Tight tolerances only on what fits: the slot',
            'A general tolerance block for the rest: ±0.5',
          ],
        },
      },
      {
        check: {
          ask: 'Which size on the phone stand deserves the tightest tolerance?',
          replies: ['The overall length of the base', 'The width of the slot that holds the phone', 'The radius of the outer corners'],
          right: 1,
          why: 'The slot is a fit: too narrow and the phone will not go in, too wide and it rattles. The base length can be off a millimeter and nobody will notice.',
        },
      },
      { say: 'Every tight tolerance costs money, as lesson 4 showed. Put them only where a fit or a function needs them, and let the general block cover the rest.' },
      {
        say: 'Design it for the mold from the start. These are the rules molders give, from lesson 4, made specific for your stand.',
        board: {
          title: 'Design for injection molding',
          lines: [
            'Even walls, about 2 to 3 mm in ABS',
            'Draft on walls: 1° to 2°, so it leaves the mold',
            'Round inside corners: radius ≥ half the wall',
            'No undercuts the mold cannot release',
            'Hollow thick parts out; add ribs if needed',
          ],
        },
      },
      { say: 'Next, the routing: the numbered steps from raw material to boxed part. Shops count by tens, so a step can be slipped in later.' },
      {
        say: 'Here is mine for the molded stand. Write a second, shorter one for the printed version: slice, print, remove supports, inspect.',
        board: {
          title: 'Routing: the molded stand',
          lines: [
            '10 Mold built and sampled (the molder)',
            '20 Injection mold, ABS, two cavities, 30 s cycle',
            '30 Trim the gate; check the first shot',
            '40 Inspect samples: slot width, angle, mass',
            '50 Pack 50 to a carton',
          ],
        },
      },
      {
        check: {
          ask: 'A two-cavity mold runs a 30 second cycle. About how many hours of press time make 20,000 stands?',
          replies: ['83 hours', '167 hours', '42 hours', '333 hours'],
          right: 0,
          why: '20,000 parts ÷ 2 per shot = 10,000 shots. 10,000 × 30 s = 300,000 s = 83 hours. With one cavity it would be twice that.',
        },
      },
      { say: 'Your printed routing is shorter, but write it just as carefully. It tells a friend at the makerspace exactly what to do.' },
      { say: 'Now the cost. CAD tells you the part’s volume. Times the density gives the mass; times the price per gram gives the material cost.' },
      {
        solve: {
          title: 'Material cost of a print',
          prompt: 'CAD says your printed stand has 38 cm³ of plastic, counting the infill the slicer will use. PLA has a density of 1.24 g/cm³, and a 1 kg spool costs $22. What is the material cost of one print, in dollars?',
          answer: 1.04,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Mass = 38 × 1.24 = 47.1 g.',
            '$22 per kg is $0.022 a gram. 47.1 × 0.022 = ?',
          ],
          solution: 'Mass = 38 cm³ × 1.24 g/cm³ = 47.12 g. Price = $22 ÷ 1,000 g = $0.022 a gram. Cost = 47.12 × 0.022 = $1.04.',
          after: 'About a dollar of plastic. Machine time, power and a failed print or two are why the full cost is nearer $3.50.',
        },
      },
      {
        lab: {
          title: 'Slicing and printing a test stand',
          intro: 'Come to the demonstration table. The printer is beside it. We will slice a sample stand and choose how it lies on the bed.',
          steps: [
            {
              do: 'Load the stand into the slicer',
              see: 'Standing upright, the slicer estimates 3 h 10 min and 49 g, with supports under the lip.',
            },
            {
              do: 'Lay it on its side',
              see: 'With the side profile flat on the bed, no supports are needed: 2 h 40 min and 46 g.',
            },
            {
              do: 'Choose the orientation',
              ask: 'The phone pushes back on the lip. Which way should the stand be printed?',
              replies: ['On its side, profile flat on the bed', 'Standing upright, base on the bed', 'Either: it makes no difference'],
              right: 0,
              why: 'On its side, the lip’s bending runs along the layers, and no supports are needed. Upright, the push peels the layers apart at the lip’s root.',
            },
            {
              do: 'Watch the first layer go down',
              see: 'The first lines squash flat and stick evenly to the bed. A good first layer decides most prints.',
            },
          ],
          record: 'In your own words: why did lying it on its side make it stronger and cheaper?',
          after: 'Orientation is the first design decision of every print. It changes strength, time, supports and finish, all at once.',
        },
      },
      { say: 'Then make your prototype. Cardboard and tape, cut with scissors, will prove the size and the angle with your own phone. A print is a bonus.' },
      { say: 'Mark the prototype with its revision: A. When you change it next lesson, the new one is B. Shops never let two versions share a name.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why do you put tight tolerances on only a few sizes, not on all of them?',
          look: ['cost', 'fit', 'function'],
          model: 'Every tight tolerance takes more time, care and inspection, so it costs money. Only sizes that affect a fit or a function need them; the rest can use the general tolerance.',
        },
      },
      { say: 'Next lesson you test that prototype against every requirement, find what is wrong, and make it better.' },
    ],
    recap: [
      'A drawing is the contract: part number, revision, units, material, every size once, tight tolerances only where it fits.',
      'Design for molding: even 2–3 mm walls, 1–2° draft, rounded inside corners, no undercuts.',
      'A routing numbers each step by tens. Press time = parts ÷ cavities × cycle time.',
      'Material cost = volume × density × price per gram. Prototype in cardboard first; mark its revision.',
    ],
    words: [
      { term: 'routing', means: 'the numbered list of operations that turns raw material into a finished part' },
      { term: 'general tolerance', means: 'a tolerance in the title block that covers every size not given its own' },
      { term: 'draft', means: 'a slight taper on a molded wall so the part slides out of the mold' },
      { term: 'undercut', means: 'a feature that would lock a part in a simple two-half mold' },
      { term: 'orientation', means: 'the way a part lies on a printer’s bed, which sets its strength and supports' },
      { term: 'revision', means: 'a letter that names one version of a drawing or part' },
    ],
    homework: {
      deed: 'Draw your part with tolerances, write its routing and build a prototype',
      how: '1. Make a dimensioned drawing, in free CAD (Onshape or FreeCAD) or on graph paper: part number, revision A, units, material.\n2. Put a tight tolerance only on the fit (the slot), and a general tolerance block for the rest.\n3. Write two routings, numbered by tens: molded and printed.\n4. Work the material cost of one print and one molded part in your spreadsheet.\n5. Build a cardboard prototype with scissors and tape, mark it “A”, and photograph it holding your phone.',
      link: 'https://www.freecad.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'me303-15',
    title: 'Project: Check It and Make Revision B',
    minutes: 14,
    goals: [
      'Test your prototype against each requirement, with evidence',
      'Check the slot fit with a worst-case tolerance stack',
      'Review the design for molding and save an improved revision B',
    ],
    steps: [
      {
        say: 'Today you are the inspector of your own work. Every requirement gets a test, a result and a pass or a fail. Then you make it better.',
        board: {
          title: 'ME 303 · Lesson 15: Check and improve',
          lines: [
            'Test each requirement, with evidence',
            'Measure the prototype against the drawing',
            'Stack the tolerances on the slot',
            'A design review, then revision B',
          ],
        },
      },
      { say: 'Judge by the requirements, not by how you feel about it. Your own part always looks good to you. A number does not care.' },
      {
        say: 'Here are the tests for my stand. None needs more than a ruler, a phone and a kitchen scale.',
        board: {
          title: 'Testing each requirement',
          lines: [
            'Fit: your phone, in its case, slides in and out',
            'Angle: a free angle app or a protractor, 60–70°',
            'Tip: tap the top of the screen ten times',
            'Cable: the plug passes through the slot',
            'Mass: CAD estimate, or a print on a kitchen scale',
          ],
        },
      },
      {
        lab: {
          title: 'Inspecting a printed prototype',
          intro: 'Come to the demonstration table. Here is a printed stand, its revision A drawing and a caliper. The slot is drawn 13.0 ± 0.3 mm.',
          steps: [
            {
              do: 'Zero the caliper and measure the slot',
              see: 'Closed, the caliper reads 0.00. In the slot, at three places along it: 12.62, 12.58 and 12.65 mm.',
            },
            {
              do: 'Judge the slot',
              ask: 'The drawing says 13.0 ± 0.3 mm. Is the slot good?',
              replies: ['Yes, it is close to 13', 'No: it is under 12.7 mm, the lower limit', 'Only one reading counts'],
              right: 1,
              why: 'The lower limit is 13.0 − 0.3 = 12.7 mm, and every reading is below it. The slot fails, and a thick phone case may not fit.',
            },
            {
              do: 'Ask why the print came out small',
              see: 'Each printed line squashes out wider than the nozzle, so slots and holes in FDM prints often come out a few tenths small.',
            },
            {
              do: 'Choose the fix for prints',
              ask: 'The slot printed about 0.4 mm narrow. What is the sensible fix for the printed version?',
              replies: ['Open the slot about 0.4 mm in the print file, then print a test', 'Change the drawing to 12.6 mm', 'Sand every part by hand'],
              right: 0,
              why: 'The drawing states what the part must be. The print file can be adjusted so the printer hits it. Print one test piece and measure again before you print twenty.',
            },
          ],
          record: 'In your own words: why was the slot undersize, and how will you fix it?',
          after: 'That is a real inspection: measured at three places, judged against the limit, and a cause found. Write it into your report.',
        },
      },
      { say: 'Always measure at more than one place. A printed slot can be narrower at the bottom than at the top, and one reading hides it.' },
      { say: 'Now check the fit on paper, for every phone the stand must take. That is a worst-case tolerance stack, as in lesson 7.' },
      {
        say: 'The tightest case is the smallest slot with the thickest phone. The loosest is the largest slot with the thinnest phone.',
        board: {
          title: 'Worst-case fit of the slot',
          lines: [
            'Slot: 13.0 ± 0.3, so 12.7 to 13.3 mm',
            'Phones in cases: 7.0 to 12.2 mm',
            'Tightest: 12.7 − 12.2 = 0.5 mm clearance',
            'Loosest: 13.3 − 7.0 = 6.3 mm: the lip holds it',
          ],
        },
      },
      {
        solve: {
          title: 'Smallest clearance in the slot',
          prompt: 'A redesigned slot is 14.0 ± 0.4 mm wide. It must take phones in cases from 9.0 to 12.8 mm thick. What is the smallest clearance between phone and slot, in mm?',
          answer: 0.8,
          tolerance: 0.01,
          unit: 'mm',
          hints: [
            'The tightest fit is the smallest slot with the thickest phone.',
            'Smallest slot = 14.0 − 0.4 = 13.6 mm. Subtract 12.8.',
          ],
          solution: 'Smallest slot = 14.0 − 0.4 = 13.6 mm. Thickest phone = 12.8 mm. Smallest clearance = 13.6 − 12.8 = 0.8 mm. It always fits.',
          after: '0.8 mm. Positive at the worst case, so every phone in the range fits. That is the proof a customer wants.',
        },
      },
      {
        check: {
          ask: 'Your worst-case stack gives a clearance of −0.2 mm. What does that mean?',
          replies: [
            'Every phone fits',
            'In the worst case the thickest phone will not go into the smallest slot',
            'The stack was done wrong; it cannot be negative',
          ],
          right: 1,
          why: 'A negative clearance is an interference. Widen the slot or tighten its tolerance until the worst case is positive.',
        },
      },
      { say: 'If the worst case is too tight, you have two levers: move the nominal size, or tighten its tolerance. Moving the nominal is usually cheaper.' },
      {
        say: 'Next, a design review for molding, line by line. Here is what I found on my revision A, and it is typical.',
        board: {
          title: 'Design review of revision A',
          lines: [
            'Base solid, 6 mm thick: sink marks, slow cooling',
            'Sharp inside corner at the lip: stress, poor flow',
            'Straight walls, no draft: sticks in the mold',
            'Mass 48 g: over the 40 g requirement',
          ],
        },
      },
      {
        check: {
          ask: 'Why hollow out a thick, solid base in a molded part?',
          replies: [
            'Only to save plastic',
            'Thick sections sink, cool slowly and waste plastic',
            'Molds cannot make thick parts at all',
          ],
          right: 1,
          why: 'A thick section shrinks as it cools and pulls a dent into the surface. Cooling time grows about with the wall thickness squared. Even walls fix all three.',
        },
      },
      { say: 'So revision B: core out the base to 2.5 mm walls with two ribs, a 1.5 mm radius at the lip, 1.5° of draft, and the slot opened to 14.0 ± 0.4.' },
      {
        say: 'Log every change with its reason. A revision table is how a shop, or an interviewer, sees that you improved the design on purpose.',
        board: {
          title: 'Revision table',
          lines: [
            'Rev  Change                          Why',
            'B    Base cored to 2.5 mm, 2 ribs    sink, mass',
            'B    R1.5 at lip root; 1.5° draft    stress, release',
            'B    Slot 14.0 ± 0.4                 fits 12.8 mm cases',
          ],
        },
      },
      {
        solve: {
          title: 'What revision B saves',
          prompt: 'Revision A molds at 48 g of ABS; revision B at 36 g. ABS costs $2.50 per kg. How much plastic money does revision B save over 20,000 parts, in dollars?',
          answer: 600,
          unit: 'dollars',
          hints: [
            '12 g saved a part × 20,000 parts = 240,000 g = 240 kg.',
            '240 kg × $2.50 = ?',
          ],
          solution: 'Saving = 48 − 36 = 12 g a part. 12 × 20,000 = 240,000 g = 240 kg. 240 × $2.50 = $600. Faster cooling saves press time on top.',
          after: '$600 of plastic, plus a shorter cycle, plus no sink marks. A redesign often pays three ways at once.',
        },
      },
      { say: 'In real work, send the design to a molder early too. Many send design-for-molding feedback free with a quote.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the biggest problem your check found, and what you changed in revision B.',
          example: 'My slot printed 0.4 mm narrow and my thickest case would not fit. In revision B I widened it to 14.0 ± 0.4 and checked the worst case.',
        },
      },
      { say: 'Build or print revision B if you can, and test it again. Next lesson you finish the package and learn to show it.' },
    ],
    recap: [
      'Test every requirement with a number and keep the evidence: readings, photos, a scale reading.',
      'Measure at several places and judge against the limits. FDM slots and holes often print a few tenths small.',
      'Worst case: smallest slot minus thickest phone. It must stay positive.',
      'Review for molding, fix what you find, and log each change and its reason in a revision table.',
    ],
    words: [
      { term: 'inspection', means: 'measuring a part and judging it against its drawing' },
      { term: 'interference', means: 'a negative clearance: the parts overlap and will not go together freely' },
      { term: 'sink mark', means: 'a dent on a molded surface over a thick section that shrank as it cooled' },
      { term: 'rib', means: 'a thin wall added to stiffen a molded part without making it thick' },
      { term: 'revision table', means: 'the list on a drawing of each change, its letter and its reason' },
    ],
    homework: {
      deed: 'Test your prototype against every requirement and save revision B',
      how: '1. Test each requirement of your part, one at a time, and write the result: measured value, pass or fail.\n2. Measure the critical feature at three places with a ruler or a caliper, and photograph it.\n3. Do a worst-case stack on its fit with your own numbers.\n4. Review the design with the molding rules: walls, draft, corners, undercuts.\n5. Update your drawing to revision B with a revision table. Build or print B if you can, and test it again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'me303-16',
    title: 'Project: Finish the Package and Show It',
    minutes: 14,
    goals: [
      'Assemble a manufacturing package a shop could quote from',
      'Write résumé bullets and an interview story about the project',
      'Choose what to learn next in manufacturing',
    ],
    steps: [
      {
        say: 'Last lesson. You have a part, a drawing, a routing, costs, tests and a better revision. Today you put it together and learn to show it.',
        board: {
          title: 'ME 303 · Lesson 16: Finish and show',
          lines: [
            'The manufacturing package',
            'Page one: the summary',
            'Résumé bullets and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A manufacturing package is what a shop needs to quote and make your part. If a molder could price it without calling you, it is done.',
        board: {
          title: 'The manufacturing package',
          lines: [
            'Drawing, revision B, with its revision table',
            'Process choice at 20 and 20,000, with break-even',
            'Routings and a cost sheet',
            'Test results and the tolerance stack',
            'Photos of prototypes A and B',
          ],
        },
      },
      { say: 'Page one is a summary for a busy reader: what the part is, a table of requirements with pass or fail, the costs, and what is left to do.' },
      { say: 'Be honest about the limits on page one. No real mold was quoted; no drop test was done. Saying so is a strength, not a weakness.' },
      {
        say: 'One last number for page one: the cost of each molded stand, mold included. Spread the tooling over the run, as in lesson 4.',
        board: {
          title: 'Cost per part, mold included',
          lines: [
            'Total = tooling + part cost × quantity',
            'Per part = total ÷ quantity',
            'Compare it to the target in your requirements',
          ],
        },
      },
      {
        solve: {
          title: 'Molded cost per stand',
          prompt: 'The mold costs $12,000. Each molded stand costs $0.60 in plastic and press time. What is the average cost per stand over a run of 20,000, in dollars?',
          answer: 1.2,
          tolerance: 0.005,
          unit: 'dollars',
          accept: ['1.20'],
          hints: [
            'Total = 12,000 + 0.60 × 20,000.',
            'Total = 12,000 + 12,000 = $24,000. Divide by 20,000.',
          ],
          solution: 'Total = $12,000 + $0.60 × 20,000 = $24,000. Per part = 24,000 ÷ 20,000 = $1.20, under the $1.50 target. Pass.',
          after: '$1.20, under target. Put that line in the requirements table with a pass beside it.',
        },
      },
      {
        check: {
          ask: 'What belongs on page one of your package?',
          replies: [
            'Only the good results',
            'The summary of results, pass and fail, and the honest limits',
            'Every photo you took',
          ],
          right: 1,
          why: 'A reader trusts a summary that shows the fails and the limits. Hiding them is found out the first time someone checks, and then nothing else is believed.',
        },
      },
      { say: 'Then show it. A portfolio page: three photos, revision A beside revision B, and one paragraph on what changed and why.' },
      {
        say: 'On a résumé, the project becomes two or three bullets. Each one is a strong verb, what you did, and a number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + a number',
            'Designed a molded phone stand for 20,000 units',
            'Cut part mass 25% (48 to 36 g) in a DFM review',
            'Never “responsible for”; never a number you made up',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write three résumé bullets for your project, one per line. Start each with an action verb and include a number in each.',
          starter: 'Responsible for a phone stand project.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Three separate lines', count: '\\n', min: 2 },
            { name: 'Uses at least three numbers', count: '\\d+(\\.\\d+)?', min: 3 },
            { name: 'Uses a strong verb', uses: 'designed|reduced|cut|measured|tested|priced|planned|documented|improved', flags: 'i' },
            { name: 'No “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Begin each line with a verb: Designed, Reduced, Tested, Priced.',
            'Add a number to each: the volume, the mass saved, the clearance, the cost per part.',
          ],
          solution: 'Designed a phone stand for injection molding at 20,000 units, with a break-even against 3D printing at about 4,100 parts.\nReduced part mass 25%, from 48 g to 36 g, by coring the base and adding ribs in a design review.\nTested 2 prototypes against 5 requirements and documented the results in a manufacturing package.',
          review: 'The professor looks for action verbs, true numbers from the project, and no vague words.',
          after: 'Specific and true. Keep the numbers matched to your package, so anyone who asks can see where they came from.',
        },
      },
      { say: 'Keep every number true. An interviewer may ask how you got one, and you should be able to open the file and show them.' },
      {
        say: 'In an interview, tell it as a short story: the situation, your task, what you did, and the result. Interviewers call it STAR.',
        board: {
          title: 'The project as a STAR story',
          lines: [
            'Situation: a phone stand to sell by the thousand',
            'Task: design it to be made cheaply and well',
            'Action: process choice, drawing, tests, rev B',
            'Result: $1.20 a part, 25% less plastic, fits all',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a mistake in your project. What is the strongest answer?',
          replies: [
            'I did not make any',
            'The slot printed undersize; I measured it, found why, and fixed it in revision B',
            'The printer was bad',
          ],
          right: 1,
          why: 'Every real project has mistakes. What an interviewer wants to hear is that you found yours with measurement, understood the cause and fixed it.',
        },
      },
      { say: 'What next? The capstone, ME 305, puts this to work on a whole machine. GD&T, the drawing language of ASME Y14.5, is worth learning early.' },
      { say: 'A CAD certificate such as the CSWA helps a first résumé. Most of all, take a makerspace class on a real lathe, mill or welder, with training.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: tell your project in four sentences, as a STAR story.',
          example: 'I designed a phone stand to be molded by the thousand. I had to make it fit every phone and cost under $1.50. I tested a prototype, found the slot too small, and fixed it. Revision B costs $1.20 and uses 25% less plastic.',
        },
      },
      { say: 'You came in asking how things are made. Now you can plan it, price it, check it and improve it. Keep measuring, and keep the package.' },
    ],
    recap: [
      'A manufacturing package lets a shop quote your part without calling you: drawing, process, routing, costs, tests, photos.',
      'Page one is a summary with passes, fails and honest limits. Cost per part = (tooling + part cost × N) ÷ N.',
      'Résumé bullets are a verb, what you did and a true number. Tell the project as a STAR story, mistake included.',
      'Next: the capstone, GD&T (ASME Y14.5), a CAD certificate, and trained time on real machines.',
    ],
    words: [
      { term: 'manufacturing package', means: 'the drawings, process plan, costs and test results a shop needs to make a part' },
      { term: 'portfolio', means: 'a collection of your work you can show to others' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'GD&T', means: 'geometric dimensioning and tolerancing: the drawing language of ASME Y14.5' },
      { term: 'résumé bullet', means: 'a short line that states an action, an object and a result' },
    ],
    homework: {
      deed: 'Finish your manufacturing package as a PDF and write three résumé bullets',
      how: '1. Assemble the package: page one summary, drawing rev B, process choice and break-even, routings, cost sheet, tests, photos.\n2. On page one, list every requirement with pass or fail, and state the limits honestly.\n3. Export it as one PDF.\n4. Write three résumé bullets with true numbers, and record yourself telling the STAR story in about a minute.\n5. Share the PDF with one person and ask them one question about it.',
    },
  },

];

export const EXAM = [
  {
    ask: 'A casting must be 400 mm long when cool. Its metal shrinks 1.5% linearly. How long should the pattern be?',
    replies: ['394 mm', '400 mm', '406 mm', '415 mm'],
    right: 2,
    why: 'The metal shortens as it cools, so the pattern is longer: 400 × 1.015 = 406 mm. Subtracting 1.5% would make the casting too short.',
  },
  {
    ask: 'A billet 60 mm in diameter and 100 mm long is forged into a bar 30 mm in diameter. Volume is constant. How long is the bar?',
    replies: ['200 mm', '400 mm', '50 mm', '800 mm'],
    right: 1,
    why: 'Area falls by (60/30)² = 4, so the length grows by 4: 100 × 4 = 400 mm. Doubling the length would be the mistake of forgetting the diameter is squared.',
  },
  {
    ask: 'Which process best suits 200,000 identical plastic housings?',
    replies: ['Sand casting', 'Machining from solid blocks', 'Printing each on an FDM printer', 'Injection molding'],
    right: 3,
    why: 'Injection molding makes each part in seconds, and its expensive steel mold is spread over 200,000 parts. Nothing else comes close at that volume.',
  },
  {
    ask: 'You turn a 30 mm diameter part at a cutting speed of 60 m/min. What spindle speed is that?',
    replies: ['637 rpm', '1,273 rpm', '318 rpm', '1,910 rpm'],
    right: 0,
    why: 'N = 1000 V / (π D) = 60,000 / (π × 30) = 637 rpm. Using the radius instead of the diameter doubles it to 1,273.',
  },
  {
    ask: 'A lathe’s cross-slide dial moves the tool by its radius. You want to remove 0.4 mm from the diameter. How far do you advance?',
    replies: ['0.8 mm', '0.4 mm', '0.2 mm', '0.1 mm'],
    right: 2,
    why: 'Taking depth d from the surface lowers the radius by d and the diameter by 2d. For 0.4 mm off the diameter, advance 0.2 mm.',
  },
  {
    ask: 'A hole is 20.000 to 20.021 mm and its shaft 19.980 to 19.993 mm. What is the smallest clearance?',
    replies: ['0.007 mm', '0.021 mm', '0.041 mm', '0.013 mm'],
    right: 0,
    why: 'The smallest gap is the smallest hole with the largest shaft: 20.000 − 19.993 = 0.007 mm. The 0.041 mm is the largest gap.',
  },
  {
    ask: 'A fillet weld has an 8 mm leg and is 150 mm long. It carries 40 kN in shear. What is the stress in its throat?',
    replies: ['33 MPa', '47 MPa', '25 MPa', '67 MPa'],
    right: 1,
    why: 'Throat area = 0.707 × 8 × 150 = 848 mm². τ = 40,000 / 848 = 47 MPa. Using the full leg instead of the throat would give 33 MPa, too low.',
  },
  {
    ask: 'A bracket will be 3D printed on an FDM printer and loaded by a pull straight across the layers. What is the weak link?',
    replies: [
      'The plastic strands themselves',
      'The nozzle diameter',
      'The build plate',
      'The bonds between layers',
    ],
    right: 3,
    why: 'A pull across the layers loads the fused joints between them, which are weaker than the strands. Print the part so the load runs along the layers.',
  },
  {
    ask: 'Tooling for die casting costs $24,000 and each die-cast part costs $2. Machining costs $8 each with no tooling. What is the break-even volume?',
    replies: ['3,000', '4,000', '2,400', '12,000'],
    right: 1,
    why: 'Set 2 + 24,000/N = 8. Then 24,000/N = 6, so N = 4,000 parts. Above that volume die casting is cheaper.',
  },
  {
    ask: 'A part is specified as 50.00 ± 0.30 mm. The process averages 50.10 mm with σ = 0.05 mm. What is its Cpk?',
    replies: ['2.00', '0.67', '1.33', '4.00'],
    right: 2,
    why: 'USL − μ = 0.20 and μ − LSL = 0.40. The smaller is 0.20, so Cpk = 0.20 / (3 × 0.05) = 1.33. Cp would be 0.60 / 0.30 = 2.0, ignoring the drift.',
  },
  {
    ask: 'A job of 100 parts: material $2.00 each, setup 4 hours, run 6 minutes a part, shop rate $80 an hour, 25% markup on cost. What price per part do you quote?',
    replies: ['$16.50', '$13.20', '$12.75', '$20.50'],
    right: 0,
    why: 'Setup 4 × 80 ÷ 100 = $3.20. Run 0.1 h × 80 = $8.00. Material $2.00. Cost $13.20, × 1.25 = $16.50. $13.20 forgets the markup.',
  },
  {
    ask: 'At a first article inspection, both the GO and the NO-GO pin gauge pass through a hole. What do you conclude?',
    replies: ['The hole is good', 'The hole is oversize and fails', 'The hole is undersize and fails', 'The gauges must be swapped'],
    right: 1,
    why: 'GO must enter and NO-GO must not. If the NO-GO pin, made at the upper limit, enters, the hole is bigger than that limit.',
  },
  {
    ask: 'A line has three steps with first-pass yields of 90%, 95% and 98%. What is its rolled throughput yield?',
    replies: ['90%', '94.3%', '83.8%', '98%'],
    right: 2,
    why: 'Yields multiply: 0.90 × 0.95 × 0.98 = 0.838, so 83.8%. Averaging them (94.3%) hides how many parts are lost along the line.',
  },
  {
    ask: 'Under OSHA’s noise rule, how long may a worker be exposed to 100 dBA in a day without hearing protection?',
    replies: ['8 hours', '6 hours', '4 hours', '2 hours'],
    right: 3,
    why: 'T = 8 ÷ 2^((100 − 90) ÷ 5) = 8 ÷ 4 = 2 hours. Each 5 dB above 90 halves the time allowed.',
  },
  {
    ask: 'During lockout/tagout on a lathe, who may remove a worker’s personal lock?',
    replies: ['Only the worker who put it on, when the work is done', 'Any supervisor at shift change', 'Whoever needs the machine next', 'The machine’s operator'],
    right: 0,
    why: 'Each lock protects one person. Only they remove it, so the machine cannot start while anyone is still inside. Rare exceptions follow a strict written procedure.',
  },
  {
    ask: 'A measured pin is inside its drawing tolerance but above the upper control limit of the control chart. What should you do?',
    replies: ['Nothing: the pin is good', 'Keep the pin, but look for what changed in the process', 'Scrap the pin', 'Widen the control limits'],
    right: 1,
    why: 'Spec limits judge the part; control limits judge the process. A point outside them is an early warning to act before parts go out of tolerance.',
  },
  {
    ask: 'What is a Pareto chart used for in solving a quality problem?',
    replies: ['Plotting a measurement over time', 'Proving a part is in tolerance', 'Showing which few causes make most of the defects', 'Pricing a job'],
    right: 2,
    why: 'It sorts the causes from biggest to smallest, so you attack the biggest first. A control chart is the one that plots a measurement over time.',
  },
  {
    ask: 'Your bores are oversize but the parts work in your own test. The customer owns the design. Who may approve shipping them as they are?',
    replies: ['You, as the engineer', 'Your shop’s inspector', 'Your manager', 'The customer, in writing'],
    right: 3,
    why: 'A use-as-is disposition changes what the customer agreed to buy. Only the design owner may accept it, usually through a review board and in writing.',
  },
  {
    ask: 'A slot is 15.0 ± 0.5 mm wide. It must take phones in cases from 9.0 to 13.8 mm thick. What is the worst-case smallest clearance?',
    replies: ['1.2 mm', '0.7 mm', '0.2 mm', '6.5 mm'],
    right: 1,
    why: 'The tightest fit is the smallest slot with the thickest phone: (15.0 − 0.5) − 13.8 = 0.7 mm. Using the nominal 15.0 gives 1.2, which is not the worst case.',
  },
  {
    ask: 'A 90° bend in 2 mm sheet, inside radius 2 mm, K = 0.44. Legs are 60 and 40 mm to the outside corner. What flat length do you cut?',
    replies: ['100.0 mm', '92.0 mm', '96.5 mm', '104.5 mm'],
    right: 2,
    why: 'Setback = R + T = 4, so straights of 56 and 36. BA = (π/2)(2 + 0.44 × 2) = 4.52. Flat = 56 + 36 + 4.52 = 96.5 mm.',
  },
];
