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
          prompt: 'A billet 80 mm in diameter and 200 mm long is drawn down to a rod 40 mm in diameter. Volume stays constant. How long is the rod, in millimeters?',
          answer: 800,
          unit: 'mm',
          hints: [
            'Volume is area times length, and the volume does not change: A1 × L1 = A2 × L2.',
            'The area depends on diameter squared. The diameter halves, so the area drops by (80/40)² = 4. The length rises 4 times.',
          ],
          solution: 'A1 / A2 = (80 / 40)² = 4. L2 = L1 × (A1 / A2) = 200 × 4 = 800 mm. The same metal, in a thinner, longer shape.',
          after: '800 mm. Real drawing needs force to match: the stress must stay below the rod’s strength, or it breaks instead of stretching.',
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
      { say: 'Surface finish is part of the cut too. A finer feed and a sharp tool leave a smoother surface, and a slower, deeper rough pass saves time.' },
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
      { say: 'Tolerance is the sneaky cost. Going from turned to ground to lapped surfaces tightens it each time, and each step often doubles the price or more.' },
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
];
