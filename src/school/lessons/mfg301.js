// MFG 301 — Manufacturing Processes. Professor Hiroshi Tanigawa, the Servo Shop
// (the Proving Works). Casting and forming metal, machining and tolerances,
// welding and joining, additive manufacturing and plastics: how a part is
// really made and what each way costs. Its stations: 0 the demonstration table
// (a cast and a forged bracket cut open, the printed and molded twins), 1 the
// robot arm bench (Mina: the arm welds a seam), 2 the machining center (Gus:
// the block measured against its drawing). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mfg301-1',
    title: 'Casting and forming metal',
    minutes: 13,
    goals: [
      'Pick sand casting, die casting or investment casting for a part',
      'Describe forging, rolling, extrusion and sheet forming',
      'Use constant volume to predict how a part changes shape when it is forged',
    ],
    steps: [
      {
        say: "Welcome to the Servo Shop. I'm Professor Tanigawa. Every part you have ever held was made by some process. This class is about choosing one.",
        board: {
          title: 'MFG 301 · Lesson 1: Casting and forming',
          lines: [
            'Casting: pour liquid metal into a mold',
            'Forming: push solid metal into a new shape',
            'Each one has a cost, a strength and a limit',
            'Today: which to pick, and why',
          ],
        },
      },
      { say: 'See that drawer of broken gears? This one is a cast gear that cracked. Look at the fracture: a little black void right where it started.' },
      {
        say: 'Casting is the oldest idea. Melt the metal, pour it into a cavity shaped like the part, let it freeze, and take it out.',
        board: {
          title: 'Sand casting',
          lines: [
            'A pattern (the part’s shape) is packed in sand: top half cope,',
            'bottom half drag. Remove the pattern: a cavity is left.',
            'Metal enters by the sprue and runner, through the gate.',
            'A riser is a reservoir of extra metal that feeds the part.',
            'A core of sand makes a hollow space inside.',
          ],
        },
      },
      { say: 'Metal shrinks as it freezes and cools. The thickest part freezes last, so it needs the riser to keep feeding it, or a void opens inside.' },
      { say: 'The pattern is made a little oversize, the shrink allowance, so the cooled part ends at the right size. Its walls lean a degree or two: the draft.' },
      {
        say: 'Sand casting is cheap to set up and takes any size, even engine blocks and ship propellers. The surface is rough and the sizes are loose.',
        board: {
          title: 'Three ways to cast',
          lines: [
            'Sand: cheap tooling, any size, rough, loose sizes (low volume)',
            'Die casting: metal forced into a steel die under pressure;',
            '  smooth, accurate, fast, but the die is costly (high volume)',
            'Investment (lost wax): wax pattern coated in ceramic, wax',
            '  melted out; fine detail, e.g. turbine blades',
          ],
        },
      },
      {
        check: {
          ask: 'You need three copies of an 80 kg pump housing in cast iron. Which process fits?',
          replies: ['Die casting, since it is the most accurate', 'Sand casting, since the tooling is cheap and size is no limit', 'Investment casting, since it is the fastest'],
          right: 1,
          why: 'Die steel for an 80 kg part would cost far more than three castings are worth, and die casting suits small parts. Sand casting needs only a pattern and sand.',
        },
      },
      { say: 'Rolled steel beams, drawn wire, a forged hook: much of what holds up the world was never melted at the last step, only squeezed.' },
      { say: 'Now the other family. Forming does not melt the metal. It pushes it past its yield point, so it flows and stays in the new shape.' },
      {
        say: 'Forging squeezes metal between dies. Rolling squeezes it between rollers into plate and bar. Extrusion pushes it through a die like toothpaste.',
        board: {
          title: 'Forming metal',
          lines: [
            'Forging: hammer or press between dies (crankshafts, wrenches)',
            'Rolling: rollers thin it into sheet, plate, bar, rail',
            'Extrusion: pushed through a die (aluminum window frames)',
            'Sheet: bend, stamp or deep-draw (car doors, cans)',
          ],
        },
      },
      { say: 'Metal worked cold gets harder and stronger: strain hardening. Bend a paper clip back and forth and feel it. Heating it, annealing, softens it again.' },
      { say: 'Forging beats casting for strength. The grain of the metal flows along the shape of the part, and there are no voids. Casting wins on complex shapes.' },
      {
        say: 'One rule makes forming math easy: when metal is squeezed into a new shape, its volume stays the same. Squash it shorter and it must get fatter.',
        board: {
          title: 'Constant volume',
          lines: [
            'V = (π/4) d² L stays the same before and after',
            'Bar d = 20 mm, L = 90 mm, upset to L = 40 mm',
            'd² × 40 = 20² × 90, so d² = 900, d = 30 mm',
            'Shorter by 2.25 times, so d grows by √2.25 = 1.5 times',
          ],
        },
      },
      {
        lab: {
          title: 'Cut open: a casting and a forging',
          at: 0,
          intro: 'Come over to the demonstration table. I have sliced a cast bracket and a forged one the same size so you can see inside both.',
          steps: [
            {
              do: 'Pick up the sand-cast bracket',
              see: 'The surface is rough like coarse sandpaper. A thin ridge runs around the middle: the parting line, where the two halves of the mold met. A short stub is left where metal entered.',
            },
            {
              do: 'Check the draft on its walls',
              see: 'The vertical faces lean a degree or two. Without that lean the pattern would drag sand with it as it was pulled out of the mold.',
            },
            {
              do: 'Look at the saw cut through the cast bracket',
              ask: 'The cut face shows tiny round pits in the thickest section. What are they?',
              replies: ['Gas pockets and shrinkage voids from freezing metal', 'Marks left by the saw blade', 'Rust that formed on the cut face'],
              right: 0,
              why: 'The thick section freezes last. As it shrinks it can starve for metal, and dissolved gas comes out of solution. That leaves small voids. A well-placed riser reduces them.',
            },
            {
              do: 'Look at the etched forged bracket',
              see: 'This cut face was polished and etched in acid. Fine lines flow along the part and bend around the corner, like grain in a plank. There are no pits at all.',
            },
            {
              do: 'Decide which one to trust with a shock load',
              ask: 'Same alloy, same size. Which bracket holds up better to repeated shock loads?',
              replies: ['The forged one: the grain follows its shape and it has no voids', 'The cast one: its voids absorb the shock', 'Neither: the same alloy always gives the same strength'],
              right: 0,
              why: 'Forging closes up voids and lines the grain up with the shape, so cracks have a harder time starting. That is why wrenches, crankshafts and hooks are forged.',
            },
          ],
          record: 'In your own words: why would you forge a part that must survive shock and cast a part that has a complex shape?',
          after: 'Strength from forging, shape from casting. Real designers weigh those two every day.',
        },
      },
      {
        solve: {
          title: 'Upsetting a steel bar',
          prompt: 'A round steel bar 40 mm in diameter and 100 mm long is upset in a forging press until it is 50 mm long. Its volume stays the same. What is its new diameter, in millimeters?',
          answer: 56.57,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'Set the volumes equal: d² × 50 = 40² × 100. The π/4 cancels on both sides.',
            'd² = 1600 × 100 ÷ 50 = 3200. Take the square root.',
          ],
          solution: 'Volume stays constant: (π/4)d²(50) = (π/4)(40²)(100). So d² = 1600 × 100 ÷ 50 = 3200, and d = √3200 = 56.57 mm. The bar is half as long, so it is √2 = 1.414 times wider.',
          after: 'About 56.6 mm. Forging dies are designed exactly this way: where the metal must flow to, and how much of it is needed.',
        },
      },
      {
        check: {
          ask: 'A finished casting must be 200 mm. The alloy’s shrink allowance is 1.5%. About how long should the pattern be?',
          replies: ['197 mm, since the metal shrinks', '203 mm, since the casting will shrink onto it', '200 mm, since the allowance is only for the die'],
          right: 1,
          why: 'The cavity must be bigger than the finished part by the shrink allowance: 200 × 1.015 = 203 mm. Make it 200 mm and the casting would come out about 3 mm small.',
        },
      },
      {
        check: {
          ask: 'A paper clip gets harder to bend each time you flex it back and forth. What is that called?',
          replies: ['Annealing', 'Strain hardening', 'Casting shrinkage'],
          right: 1,
          why: 'Working metal cold raises its strength and lowers its ductility: strain hardening. Annealing, heating it up, is the opposite: it softens it again.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one thing casting does best, one thing forging does best, and what the riser is for.',
          example: 'Casting gives complex shapes. Forging gives strength. The riser feeds liquid metal to the thick spots as the casting shrinks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Casting pours liquid metal into a mold: sand for low volume and big parts, die casting for high volume, investment for fine detail.',
      'Metal shrinks as it freezes, so castings need risers and a shrink allowance, and walls need draft.',
      'Forming pushes solid metal into shape: forging, rolling, extrusion, sheet. Cold work strengthens it.',
      'Volume stays constant in forming, so squashing a part shorter makes it wider.',
    ],
    words: [
      { term: 'pattern', means: 'The part’s shape, packed in sand to make the cavity for a casting.' },
      { term: 'riser', means: 'A reservoir of molten metal that feeds a casting as it shrinks.' },
      { term: 'draft', means: 'A slight lean on walls so a pattern or part can be pulled free.' },
      { term: 'forging', means: 'Shaping metal by squeezing or hammering it between dies.' },
      { term: 'strain hardening', means: 'Metal getting stronger and less ductile as it is worked cold.' },
      { term: 'annealing', means: 'Heating metal and cooling it slowly to soften it.' },
    ],
    homework: {
      deed: 'Find a cast, a forged and a stamped part around you',
      how: 'Spend 15 minutes looking at things you own: a wrench, a pot, a bike part, a door hinge, a faucet. Sort five into cast (parting line, rough surface), forged (smooth, no seam but a thin flash line) or stamped from sheet. Write what you think made it that way.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mfg301-2',
    title: 'Machining and tolerances',
    minutes: 13,
    goals: [
      'Tell turning, milling and drilling apart',
      'Read a tolerance as limits and add tolerances in a stack',
      'Explain why a tighter tolerance costs more',
    ],
    steps: [
      {
        say: 'Gus, the machinist, likes to say a part has to be within five thousandths. Today we learn what that sentence really costs.',
        board: {
          title: 'MFG 301 · Lesson 2: Machining and tolerances',
          lines: [
            'Machining: cut away material with a tool',
            'Turn, mill, drill',
            'Tolerance: how far from perfect is still good',
            'Tighter means more cost',
          ],
        },
      },
      { say: 'Casting and forming get close to the final shape. Machining finishes the job: start with a block or bar and cut away everything that is not the part.' },
      {
        say: 'Three cuts do most of it. In turning, the part spins and the tool stays still. In milling, the cutter spins and the part moves. Drilling makes holes.',
        board: {
          title: 'The three cuts',
          lines: [
            'Turning (lathe): part spins, tool feeds along. Round parts.',
            'Milling: cutter spins, part moves. Flat faces, slots, pockets.',
            'Drilling: a spinning bit makes a round hole.',
            'Grinding: an abrasive wheel for the finest finish and size.',
          ],
        },
      },
      { say: 'Machining wastes material as chips, and it takes time, but it can hold sizes that nothing else can. Chips are recycled.' },
      { say: 'Now tolerance. No process makes a part exactly the size on the drawing. Tolerance says how much it may be off and still work.' },
      {
        say: 'A bar called out as 25.00 ± 0.05 mm may be anything from 24.95 to 25.05. Those are the limits. The gap between them, 0.10, is the tolerance band.',
        board: {
          title: 'Reading a tolerance',
          lines: [
            '25.00 ± 0.05 mm  →  limits 24.95 to 25.05',
            'Total tolerance band = upper − lower = 0.10 mm',
            'Unilateral: 25.00 +0.10 / −0.00  (all on one side)',
            'In inches: .500 ± .005 → .495 to .505',
          ],
        },
      },
      { say: 'Each process has a natural capability. Rough rule: sand casting holds about a millimeter, die casting a tenth, milling or turning a few hundredths.' },
      { say: 'Grinding goes finer, a few thousandths of a millimeter, and lapping finer than that. To go tighter you move to a slower, costlier process.' },
      {
        say: 'That is why tolerance drives cost. Tighter means extra finishing passes, slower feeds, steadier temperatures, more inspection and more scrapped parts.',
        board: {
          title: 'Tolerance and cost',
          lines: [
            'Loose tolerance: any process, little inspection, cheap',
            'Tight tolerance: finishing pass, slower feed, grinding',
            'More parts are scrapped, so each good part costs more',
            'Cost climbs steeply, not in a straight line',
          ],
        },
      },
      {
        check: {
          ask: 'A slot is called out as 12.00 ± 0.08 mm wide. Which measured width fails?',
          replies: ['11.93 mm', '12.07 mm', '12.09 mm'],
          right: 2,
          why: 'The limits are 11.92 to 12.08. A slot 12.09 wide is over the upper limit. 11.93 and 12.07 are both inside it.',
        },
      },
      { say: 'Parts that go together have a fit. A shaft always smaller than its hole is a clearance fit. Always larger, it is an interference fit, pressed in.' },
      {
        say: 'Tolerances also add up. If three parts sit end to end in a housing, each one’s error stacks. The worst case is every part off the same way at once.',
        board: {
          title: 'Worst-case stack',
          lines: [
            'Parts in a row: 10.00 ± 0.10, 20.00 ± 0.15, 5.00 ± 0.05',
            'Total length = 35.00 nominal',
            'Worst case ± = 0.10 + 0.15 + 0.05 = ± 0.30',
            'Range: 34.70 to 35.30',
          ],
        },
      },
      { say: 'The rule for designers: no tighter than the function needs. Most dimensions take the title block’s general tolerance. Only critical ones get tight.' },
      {
        lab: {
          title: 'Measure a part against its drawing',
          at: 2,
          intro: 'Come over to the machining center. Gus has just milled a block to a drawing. We will find out whether it passes.',
          steps: [
            {
              do: 'Read the drawing',
              see: 'The drawing calls the block’s width .500 inch, ± .005. That gives the limits: .495 inch at the least and .505 inch at the most.',
            },
            {
              do: 'Wipe the part and the micrometer anvils',
              see: 'Gus wipes both. A single chip or a film of oil on the anvil can add a few ten-thousandths of an inch to a reading. Measurement errors start before the measuring.',
            },
            {
              do: 'Measure the first block',
              ask: 'The micrometer reads .4980 inch. Does the part pass?',
              replies: ['Pass: it is inside .495 to .505', 'Fail: it is not exactly .500', 'Fail: it is under .500 so it is too small'],
              right: 0,
              why: 'Tolerance is a band, not a target. .4980 is above .495 and below .505, so it is good. Nobody is asked for exactly .500.',
            },
            {
              do: 'Measure the second block',
              ask: 'The next block reads .5060 inch. Does it pass?',
              replies: ['Pass: it is only about .006 away', 'Fail: it is above the upper limit of .505', 'Pass: any block over .500 is fine'],
              right: 1,
              why: 'The upper limit is .505. A block at .5060 is .001 over it, so it fails. A mill can recut an oversize block, but nothing can put metal back on an undersize one.',
            },
            {
              do: 'Ask Gus what holding ±.0005 would cost',
              see: 'Gus: “Ten times tighter means another finishing pass, a slower feed, and maybe a grinder. I check the shop temperature, too. The price climbs fast.”',
            },
          ],
          record: 'In your own words: why is “as tight as possible” the wrong way to write a tolerance?',
          after: 'Gus will tell you the same: tight where it matters, loose everywhere else.',
        },
      },
      {
        solve: {
          title: 'Worst-case tolerance stack',
          prompt: 'Three parts sit end to end in a housing: 10.00 ± 0.10 mm, 20.00 ± 0.15 mm and 5.00 ± 0.05 mm, plus a 12.00 ± 0.20 mm spacer. What is the worst-case total ± tolerance on the stack, in mm?',
          answer: 0.5,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'Worst case means every part is off in the same direction at once, so the tolerances add.',
            '0.10 + 0.15 + 0.05 + 0.20. Add all four.',
          ],
          solution: 'Worst case adds every tolerance: 0.10 + 0.15 + 0.05 + 0.20 = ± 0.50 mm. The stack is 47.00 nominal, so it may measure anywhere from 46.50 to 47.50 mm.',
          after: 'Even tight parts add up. Four sloppy-looking parts become half a millimeter of play.',
        },
      },
      {
        check: {
          ask: 'A hole is 25.00 to 25.03 mm. The shaft that goes in it is 24.97 to 24.99 mm. What fit is it?',
          replies: ['Interference: the shaft may be larger than the hole', 'Clearance: even the largest shaft is smaller than the smallest hole', 'A transition fit: it can go either way'],
          right: 1,
          why: 'The largest shaft, 24.99, is still smaller than the smallest hole, 25.00. So there is always a gap: a clearance fit.',
        },
      },
      {
        check: {
          ask: 'A drawing puts ±0.01 mm on a bracket hole that only needs ±0.1 mm for function. What should an engineer do?',
          replies: ['Keep it: tighter is always safer', 'Loosen it to ±0.1: tighter costs money with no benefit', 'Ask for grinding on every part'],
          right: 1,
          why: 'Tolerance should match the function. A tolerance ten times tighter than needed adds machining and inspection and scrap for no gain in the product.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a tighter tolerance costs more to make.',
          look: ['finishing', 'slower', 'inspection', 'scrap'],
          model: 'Holding a tighter size takes extra finishing passes or a finer process like grinding, slower feeds, steadier conditions and more inspection. More parts miss the limits and are scrapped, so each good part costs more.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Machining cuts material away: turning spins the part, milling spins the cutter, drilling makes holes.',
      'A tolerance is a band of allowed sizes. 25.00 ± 0.05 means any size from 24.95 to 25.05 is good.',
      'Cost rises steeply as tolerance tightens, because it takes finer processes, slower cuts, more inspection and more scrap.',
      'Tolerances add in a stack. Worst case is the sum of all of them. Tolerance only as tight as the function needs.',
    ],
    words: [
      { term: 'tolerance', means: 'The total amount a size may vary and still be acceptable.' },
      { term: 'limits', means: 'The largest and smallest sizes allowed.' },
      { term: 'turning', means: 'Cutting on a lathe: the part spins and the tool stays still.' },
      { term: 'milling', means: 'Cutting with a spinning cutter while the part is moved under it.' },
      { term: 'clearance fit', means: 'A fit where the shaft is always smaller than the hole.' },
      { term: 'tolerance stack', means: 'The way the tolerances of parts in a row add up.' },
    ],
    homework: {
      deed: 'Measure a part with calipers and judge it against a tolerance',
      how: 'Take digital calipers (or borrow a set; they cost about $15) and measure the diameter of three bolts of the same size from a hardware store, in three places each. Write the readings. Then pick a ± tolerance that you think a nut would need, and decide which bolts pass.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mfg301-3',
    title: 'Welding and joining',
    minutes: 13,
    goals: [
      'Name the four common welding processes and what each is good for',
      'Explain the heat-affected zone and why a weld distorts',
      'Compare welding, bolting and gluing for a joint',
    ],
    steps: [
      {
        say: 'Almost nothing is made in one piece. Today: how pieces are joined, and how to choose between a weld, a bolt and a glue.',
        board: {
          title: 'MFG 301 · Lesson 3: Welding and joining',
          lines: [
            'Welding: melt the joint into one piece',
            'Fastening: bolts, screws and rivets',
            'Adhesives: glue spread over an area',
            'Pick by load, materials, and repair',
          ],
        },
      },
      { say: 'Welding fuses the pieces. Heat melts the edges and usually a filler metal, they flow together, and when they freeze, the joint is one piece of metal.' },
      { say: 'Most welding uses an electric arc, a spark that stays lit at thousands of degrees. The arc melts a small pool, and you drag it along the seam.' },
      { say: 'Molten steel soaks up oxygen and nitrogen from the air, and the weld turns brittle and full of holes. So the pool is shielded, by gas or by flux.' },
      {
        say: 'Four processes cover most work. They differ in how they feed the filler and how they shield the pool.',
        board: {
          title: 'Four welding processes',
          lines: [
            'Stick (SMAW): flux-coated rod. Simple, outdoors, thick steel.',
            'MIG (GMAW): wire fed through a gun, shielding gas. Fast.',
            'TIG (GTAW): tungsten tip, filler by hand. Clean, thin metal.',
            'Spot: current heats clamped sheets at one spot (car bodies).',
          ],
        },
      },
      { say: 'Spot welding has no arc. Current passes through sheets clamped between copper electrodes, and heat builds where resistance is highest, between them.' },
      {
        say: 'Next to every weld, metal gets hot but does not melt. That is the heat-affected zone, or HAZ. Its properties change, and it is often the weak spot.',
        board: {
          title: 'The heat-affected zone',
          lines: [
            'Weld metal: melted and refrozen',
            'HAZ: heated, not melted; hardness and strength change',
            'Base metal: unaffected',
            'Weld shrinks as it cools and pulls on the plates: distortion',
          ],
        },
      },
      { say: 'That shrinking is why welded plates bow. Designers use clamps, a good weld order, smaller welds and sometimes heat to bring the part back flat.' },
      { say: 'Welds fail in familiar ways: holes (porosity), edges that never fused, cracks. Inspectors look first, then use dye, ultrasound or X-ray.' },
      {
        say: 'Not every metal welds well. Low-carbon steel welds easily. High-carbon steel can crack. Aluminum draws heat away fast. Unlike metals are hard.',
        board: {
          title: 'Weld, bolt or glue?',
          lines: [
            'Weld: permanent, strong, needs heat and like metals',
            'Bolt: removable, any materials, adds holes and parts',
            'Glue: spreads load, joins unlike materials, weak in peel',
            'Rivet: permanent, no heat, a hole through both',
          ],
        },
      },
      {
        say: 'Bolts and screws come apart, need no heat and join any materials. But they need holes, which concentrate stress, and they add parts and weight.',
      },
      { say: 'Adhesives spread load over an area and join unlike materials, such as aluminum to carbon fiber. They are weak in peel and hard to inspect.' },
      {
        check: {
          ask: 'An aluminum panel must be fastened to a carbon-fiber panel across a large area, and it will never be removed. Which joint fits best?',
          replies: ['Arc welding the two together', 'Structural adhesive, bonded over the whole area', 'Spot welding'],
          right: 1,
          why: 'You cannot weld carbon fiber to aluminum, and drilling many holes would concentrate stress in the composite. A bonded joint spreads the load over the full area.',
        },
      },
      {
        lab: {
          title: 'A robot welds a seam',
          at: 1,
          intro: 'Come over to the robot arm bench. Mina has the arm set up to MIG weld two steel plates. Stay behind the cage.',
          steps: [
            {
              do: 'Watch the arm weld a seam',
              see: 'The arm drags the torch along the joint at a steady speed. Wire feeds out, the arc flashes, and shielding gas hisses. A shaded window protects your eyes.',
            },
            {
              do: 'Look at the finished bead',
              see: 'A rippled bead, even in width, fused into both plates. Mina: “Constant speed makes constant ripples. When I slow the arm down, the bead gets fat.”',
            },
            {
              do: 'Look at the test plate welded with the gas off',
              ask: 'The bead is gray and crusty, with tiny holes. What caused them?',
              replies: ['Oxygen and nitrogen from the air got into the molten pool', 'The plates were too thick', 'The arm moved too evenly'],
              right: 0,
              why: 'Without shielding gas, air reaches the molten metal. Gases dissolve in it and come out as bubbles when it freezes, leaving porosity and a brittle weld.',
            },
            {
              do: 'Check the plates away from the bead',
              see: 'Straw and blue colors on the steel, a few millimeters either side of the weld: heat tint. The plates are bowed slightly, too.',
            },
            {
              do: 'Think about why the plates bowed',
              ask: 'Why did the plates bow after the weld cooled?',
              replies: ['The weld metal shrank as it cooled and pulled on the plates', 'The arm pushed down too hard', 'The shielding gas pressure bent them'],
              right: 0,
              why: 'Weld metal shrinks as it freezes and cools, and the cooler plates resist, so the stress bends them. Clamping and weld order reduce this, and they do not remove it.',
            },
          ],
          record: 'In your own words: one job where you would pick a robot welder, and one where you would pick a person.',
          after: 'Mina’s answer: robots win on repeatability, people win on one-offs and tight corners.',
        },
      },
      {
        solve: {
          title: 'How many spot welds',
          prompt: 'A sheet-metal joint must carry 12 kN. Each spot weld is rated for 3.0 kN, and your design uses a safety factor of 2. How many spot welds does it need?',
          answer: 8,
          unit: 'welds',
          hints: [
            'Multiply the load by the safety factor: the joint must be good for 12 × 2 kN.',
            '24 kN ÷ 3.0 kN per weld. Round up to whole welds if needed.',
          ],
          solution: 'Design load = 12 kN × 2 = 24 kN. Each spot weld carries 3.0 kN, so 24 ÷ 3.0 = 8 welds. Real ratings come from tests, and welds are spaced out so they do not shunt current.',
          after: 'Eight welds. The safety factor is the engineer’s margin for flaws you cannot see.',
        },
      },
      {
        check: {
          ask: 'A welded steel bracket comes out of the fixture bowed by two millimeters. What is the most likely cause?',
          replies: ['The shielding gas was too cold', 'Weld metal shrank as it cooled and pulled the bracket', 'The filler was the wrong color'],
          right: 1,
          why: 'Cooling weld metal shrinks, and the shrinkage pulls the parts toward the weld. Distortion is built into welding and is managed with clamping, weld order and smaller welds.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write one case where you would weld, one where you would bolt, and one where you would glue.',
          example: 'Weld a steel frame that never comes apart. Bolt an engine mount that must be serviced. Glue a plastic trim panel to a car body.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Welding fuses the joint with heat. The molten pool must be shielded from air by gas or flux.',
      'Stick, MIG, TIG and spot welding differ in how they feed filler and shield the pool.',
      'The heat-affected zone is often the weakest place, and weld shrinkage distorts the part.',
      'Bolts can be taken apart, glue spreads load and joins unlike materials, and a weld is permanent.',
    ],
    words: [
      { term: 'arc welding', means: 'Welding using an electric arc to melt the joint.' },
      { term: 'shielding gas', means: 'Gas that keeps air away from a molten weld pool.' },
      { term: 'heat-affected zone', means: 'Metal next to a weld that was heated but did not melt.' },
      { term: 'porosity', means: 'Tiny gas holes trapped in a weld.' },
      { term: 'distortion', means: 'Warping of a part as its weld cools and shrinks.' },
      { term: 'adhesive', means: 'A glue that joins parts by sticking over an area.' },
    ],
    homework: {
      deed: 'Find and sort ten joints in your home by type',
      how: 'Walk around your home or car for 15 minutes and find ten joints: a bike frame, a pot handle, a shelf bracket, a car door. Write down, for each one, whether it is welded, bolted, riveted, screwed or glued, and one reason the maker chose it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mfg301-4',
    title: 'Additive manufacturing and plastics',
    minutes: 14,
    goals: [
      'Name the main 3D-printing methods and their limits',
      'Explain how injection molding works and why its mold is costly',
      'Decide when printing beats machining or molding by break-even',
    ],
    steps: [
      {
        say: 'Our last process family builds up instead of cutting down. We will end with how to choose among every process in this class.',
        board: {
          title: 'MFG 301 · Lesson 4: Additive and plastics',
          lines: [
            'Additive: build a part layer by layer from a model',
            'Plastics: melt, shape, cool',
            'Injection molding: costly tool, cheap parts',
            'Break-even: when each one wins',
          ],
        },
      },
      { say: 'Additive manufacturing is the engineer’s name for 3D printing. A machine builds the part layer by layer from a CAD model, with no tool and no mold.' },
      {
        say: 'There are several ways to do it. They differ in what the layer is made of and how it is fused.',
        board: {
          title: 'Printing methods',
          lines: [
            'FDM: melted plastic filament laid in beads (desktop printers)',
            'SLA: UV light cures liquid resin, layer by layer',
            'SLS: laser sinters plastic powder (nylon parts)',
            'Metal powder bed: laser melts metal powder (titanium, steel)',
          ],
        },
      },
      { say: 'The big benefit: complexity is nearly free. A hollow lattice or a channel curling inside a block costs about what a solid cube does.' },
      { say: 'The drawbacks are real. It is slow, and cost per part barely falls with volume. Surfaces show layer lines, and parts need supports and cleanup.' },
      {
        say: 'Layers also make parts weaker in one direction. A printed part is strongest along its layers and weakest across them, where layer must bond to layer.',
        board: {
          title: 'When printing is the answer',
          lines: [
            'One-offs and prototypes: no tooling to pay for',
            'Complex insides: lattices, curved channels',
            'Custom parts: a different one each time',
            'Poor choice: huge volumes, tight tolerance, slick finish',
          ],
        },
      },
      { say: 'Now plastics. Thermoplastics, such as ABS, nylon and polypropylene, soften when heated and harden again, over and over. They suit molding.' },
      { say: 'Thermosets, like epoxy, cure by a chemical change that cannot be undone. Heat them again and they char instead of melting.' },
      {
        say: 'Injection molding makes most small plastic parts. Pellets melt, a screw shoves the melt into a steel mold, it cools, and the part pops out.',
        board: {
          title: 'Injection molding',
          lines: [
            'Melted pellets forced into a two-half steel mold',
            'Cooling takes seconds, so one part every 15 to 60 seconds',
            'The mold costs thousands to hundreds of thousands of dollars',
            'Each part costs pennies to a few dollars',
          ],
        },
      },
      { say: 'Designers help the mold. Keep walls even, since thick spots shrink and leave dents called sink marks. Add draft. Use ribs, not thick walls.' },
      { say: 'Other plastics processes: extrusion makes pipe, blow molding makes bottles, and thermoforming sucks a heated sheet over a mold, like a yogurt cup.' },
      {
        say: 'Printing wins at low volume and molding at high volume. Where they cross is the break-even quantity: tooling cost divided by what each part saves.',
        board: {
          title: 'Break-even quantity',
          lines: [
            'Print: no tooling, $12 each',
            'Mold: $14,700 tooling + $1.50 each',
            'N × 12 = 14,700 + N × 1.50',
            'N = 14,700 ÷ (12 − 1.50) = 1,400 parts',
          ],
        },
      },
      {
        lab: {
          title: 'Print or mold? Samples on the table',
          at: 0,
          intro: 'Come over to the demonstration table. I have a printed bracket and a molded twin of it, and two quotes. Which is the right one?',
          steps: [
            {
              do: 'Run a finger across the printed bracket',
              see: 'Fine ridges, one per layer, run up its sides. Each layer is a bead of plastic a fraction of a millimeter thick. You can feel every one.',
            },
            {
              do: 'Snap two printed bars: one flat, one standing',
              ask: 'The bar printed standing up snaps cleanly along a layer at a lighter load. Why?',
              replies: ['Layers bond to each other less strongly than the plastic is within a layer', 'Standing bars always weigh less', 'The printer used a different plastic'],
              right: 0,
              why: 'Inside a layer the plastic is one continuous bead. Between layers it is only fused at the surface. A load across the layers pulls on that weaker bond.',
            },
            {
              do: 'Look at the injection-molded twin',
              see: 'Same shape, glossy, with no layer lines. A small round mark where plastic entered the mold (the gate) and a thin seam where the mold halves met.',
            },
            {
              do: 'Read the two quotes for 200 parts',
              ask: 'Print: $12 each, no tooling. Mold: $14,700 tooling plus $1.50 a part. Which is cheaper for 200 parts?',
              replies: ['Print: about $2,400 against about $15,000', 'Mold: it costs only $1.50 a part', 'They cost the same'],
              right: 0,
              why: '200 × $12 = $2,400 for printing. Molding costs 14,700 + 200 × 1.50 = $15,000. At 200 parts the tool is not paid back.',
            },
            {
              do: 'Ask what happens at 5,000 parts',
              see: 'At 5,000 parts, printing costs 5,000 × $12 = $60,000. Molding costs $14,700 + $7,500 = $22,200. The mold wins by a wide margin.',
            },
          ],
          record: 'In your own words: why does the answer flip as the number of parts grows?',
          after: 'A tool is a fixed cost. The more parts you spread it over, the less each one carries.',
        },
      },
      {
        solve: {
          title: 'Break-even: print or mold',
          prompt: 'Printing costs $12 per part with no tooling. An injection mold costs $14,700 and then $1.50 per part. At how many parts do the two cost the same?',
          answer: 1400,
          unit: 'parts',
          hints: [
            'Write each total cost. Print: 12 × N. Mold: 14,700 + 1.50 × N. Set them equal.',
            'N × (12 − 1.50) = 14,700, so N = 14,700 ÷ 10.50.',
          ],
          solution: 'Print: 12N. Mold: 14,700 + 1.5N. Equal when 12N = 14,700 + 1.5N, so 10.5N = 14,700 and N = 1,400 parts. Below that, print. Above that, mold.',
          after: '1,400 parts. Above that the mold wins. Add machining to the comparison and the answer changes again.',
        },
      },
      {
        check: {
          ask: 'A hollow aluminum bracket with curved internal cooling channels is needed in a batch of 10. What is most likely the right process?',
          replies: ['Metal 3D printing, since complex insides cost nothing extra', 'Drilling the channels with a long bit', 'Forging, since it is strongest'],
          right: 0,
          why: 'Curved internal channels cannot be drilled or forged, and a mold for ten parts would not pay back. Additive builds the channels as it builds up the part.',
        },
      },
      {
        check: {
          ask: 'A molded part has a dent on its surface just above a thick boss on the back. What is it called, and how would you fix it?',
          replies: ['A sink mark: keep the walls even and thin', 'Flash: add draft', 'A gate: move the part'],
          right: 0,
          why: 'Thick sections cool and shrink last, pulling the surface in. Even walls, ribs instead of solid bosses, and coring out thick areas all prevent it.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would decide between printing, machining and injection molding for a new part.',
          look: ['volume', 'tooling', 'geometry', 'tolerance'],
          model: 'Start with the volume: a few parts favor printing or machining, thousands favor a mold. Check geometry and tolerance: complex insides favor printing, tight sizes favor machining. Then compare tooling cost with per-part cost to find break-even.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Additive manufacturing builds a part layer by layer: no tooling, free complexity, slow, and weaker across layers.',
      'Thermoplastics re-melt and are molded. Thermosets cure for good.',
      'Injection molding has costly tooling and cheap parts, so it wins at high volume.',
      'Break-even quantity is tooling cost divided by the saving per part.',
    ],
    words: [
      { term: 'additive manufacturing', means: 'Building a part layer by layer, as in 3D printing.' },
      { term: 'thermoplastic', means: 'A plastic that softens when heated and can be remelted.' },
      { term: 'thermoset', means: 'A plastic that cures once and cannot be remelted.' },
      { term: 'injection molding', means: 'Forcing melted plastic into a steel mold to make a part.' },
      { term: 'tooling', means: 'The molds, dies and fixtures a process needs before it can make parts.' },
      { term: 'break-even', means: 'The quantity at which two processes cost the same.' },
    ],
    homework: {
      deed: 'Get a real quote: print a part and compare it with molding',
      how: 'Pick a small plastic object you own. Look up an online 3D print service and a molding quote guide (many list a typical mold cost range). Write the price to print one, the price to print 100, and a guess at when molding would pay off. Show your break-even math.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why does a sand casting need a riser?',
    replies: ['To feed liquid metal to thick sections as the casting shrinks', 'To make the surface smooth', 'To cool the casting faster', 'To hold the pattern in place'],
    right: 0,
    why: 'Metal shrinks as it freezes. The riser holds extra liquid metal that flows into the casting and fills the shrinkage that would otherwise leave a void.',
  },
  {
    ask: 'A forged bar 30 mm in diameter and 120 mm long is upset to 30 mm long. Its new diameter is closest to:',
    replies: ['30 mm', '120 mm', '45 mm', '60 mm'],
    right: 3,
    why: 'Volume stays constant, and the bar is four times shorter, so its diameter is √4 = 2 times larger: 60 mm.',
  },
  {
    ask: 'A bolt hole is dimensioned 8.00 ± 0.05 mm. A drilled hole measures 8.06 mm. What is the verdict?',
    replies: ['It passes: it is within 0.1 mm', 'It passes: it is bigger than nominal, so a bolt fits', 'It fails: the upper limit is 8.05 mm', 'It fails: it is not exactly 8.00 mm'],
    right: 2,
    why: 'The limits are 7.95 to 8.05. A hole of 8.06 is over the upper limit. Tolerance is a band, not a target, so it does not need to be exactly 8.00.',
  },
  {
    ask: 'A shop is quoting parts with a tolerance of ±0.002 mm where ±0.2 mm would work. What is the main consequence?',
    replies: ['The part works better', 'The part is lighter', 'The cost is higher, with no real gain in function', 'The part is easier to inspect'],
    right: 2,
    why: 'Tight tolerance forces finishing, slower cutting, grinding, more inspection and more scrap. If the function does not need it, you pay for nothing.',
  },
  {
    ask: 'Four parts in a row have tolerances of ±0.1, ±0.2, ±0.1 and ±0.3 mm. What is the worst-case total tolerance?',
    replies: ['±0.7 mm', '±0.3 mm', '±0.2 mm', '±0.4 mm'],
    right: 0,
    why: 'Worst case adds all of them: 0.1 + 0.2 + 0.1 + 0.3 = ±0.7 mm.',
  },
  {
    ask: 'Why is the shielding gas turned on before a MIG weld starts?',
    replies: ['To keep the wire cool', 'To keep air out of the molten pool', 'To make the arc brighter', 'To melt the filler faster'],
    right: 1,
    why: 'Oxygen and nitrogen in the air would dissolve in the molten metal and leave a porous, brittle weld. The gas pushes the air away.',
  },
  {
    ask: 'Two thin plates of steel are welded along a long seam and come out bowed. What most likely caused it?',
    replies: ['The welder used too much gas', 'The plates were the wrong color', 'The seam was too cool', 'The weld metal shrank as it cooled and pulled on the plates'],
    right: 3,
    why: 'Weld metal contracts as it freezes and cools. The contraction pulls the plates toward the weld, so they bow. Clamping and weld order reduce it.',
  },
  {
    ask: 'A thin aluminum housing must be fastened to a glass-filled plastic cover and still be opened for service. Which joint is best?',
    replies: ['Arc welding', 'Screws or bolts', 'Spot welding', 'Permanent adhesive'],
    right: 1,
    why: 'Aluminum and plastic cannot be welded, and a permanent glue blocks service. Screws join unlike materials and can be undone.',
  },
  {
    ask: 'A part with curved internal channels is needed in a batch of five. Which process is the most sensible?',
    replies: ['Metal 3D printing', 'Die casting', 'Forging and then drilling', 'Injection molding'],
    right: 0,
    why: 'Five parts will not pay for a die or mold, and curved internal channels cannot be drilled. Printing builds the channels as it goes.',
  },
  {
    ask: 'Printing a part costs $10 each. A mold costs $9,000 and then $1 per part. At what quantity do the two cost the same?',
    replies: ['900 parts', '9,000 parts', '1,000 parts', '100 parts'],
    right: 2,
    why: 'Break-even is 9,000 ÷ (10 − 1) = 1,000 parts. Above 1,000 the mold is cheaper in total. Below it, printing is.',
  },
];
