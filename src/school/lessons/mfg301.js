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

  // ═════════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mfg301-5',
    title: 'Practice: choosing a process for a real part',
    minutes: 13,
    goals: [
      'Work through process selection in a fixed order: material, size, shape, volume, tolerance',
      'Compare cost per part at a given quantity, tooling included',
      'Catch the common mistake of picking a process the material cannot use',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the processes. This unit you practice using them on real parts until the choice feels routine. Today: picking a process.',
        board: {
          title: 'MFG 301 · Lesson 5: Choosing a process',
          lines: [
            'Same five questions, every part, in this order',
            '1 Material  2 Size  3 Shape  4 Volume  5 Tolerance',
            'Then compare cost per part, tooling included',
            'Worked example, then one you do, then one alone',
          ],
        },
      },
      { say: 'Why an order? Material and size rule out whole families at once. It is quicker to cross off what cannot work than to argue about what might.' },
      { say: 'Die casting, for example, is done in aluminum, zinc and magnesium. Steel melts too hot for the die, so a steel part never goes there.' },
      { say: 'Size rules out more. A die-casting machine has a limit on part size, and a desktop printer has a small build box. Sand casting has almost none.' },
      {
        say: 'Worked example. A customer wants an aluminum gearbox cover, palm-sized, with ribs and bosses, 10,000 a year, ±0.1 mm on two holes.',
        board: {
          title: 'Worked example: gearbox cover',
          lines: [
            'Material: aluminum: sand, die cast, machine, print all OK',
            'Size: palm-sized: anything fits',
            'Shape: ribs, bosses, thin walls: casting or molding shape',
            'Volume: 10,000 a year: tooling can pay back',
            'Tolerance: ±0.1 on two holes: die cast, then machine them',
          ],
        },
      },
      { say: 'Notice the last line. Many real parts use two processes: a near-net shape from casting or forging, then machining only where it matters.' },
      {
        say: 'Now the cost check. Cost per part is the tooling spread over all the parts, plus what each part costs to make.',
        board: {
          title: 'Cost per part',
          lines: [
            'Cost per part = tooling ÷ quantity + cost to make one',
            'Sand: $1,500 pattern ÷ 10,000 + $9.00 = $9.15',
            'Die cast: $40,000 die ÷ 10,000 + $2.10 = $6.10',
            'At 500 parts: sand $12.00, die cast $82.10',
          ],
        },
      },
      { say: 'Same two processes, opposite answers. At 10,000 parts the die wins. At 500, the die costs far more per part than sand. Always state the quantity.' },
      {
        check: {
          ask: 'A steel lifting hook must survive shock loads, about 2,000 a year. Which process fits best?',
          replies: ['Die casting, since it is fast', 'Forging, since grain follows the shape and steel forges well', 'FDM printing, since there is no tooling'],
          right: 1,
          why: 'Steel cannot be die cast, and a printed plastic hook cannot lift a load. Hooks are forged: no voids, and the grain runs around the curve.',
        },
      },
      {
        solve: {
          title: 'Cost per part, tooling included',
          prompt: 'A die-cast zinc housing needs a $40,000 die. Each part then costs $2.10 to cast and trim. What is the cost per part for a run of 8,000 parts?',
          answer: 7.1,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Spread the die over the run: 40,000 ÷ 8,000.',
            'That is $5.00 a part. Add the $2.10 it costs to make each one.',
          ],
          solution: 'Tooling per part = 40,000 ÷ 8,000 = $5.00. Add the making cost: 5.00 + 2.10 = $7.10 a part.',
          after: '$7.10. Notice the die is still most of the cost at this quantity.',
        },
      },
      { say: 'Your turn alone in a moment. First, the mistakes people really make when they choose.' },
      { say: 'One more trap: a quote that looks cheap per part but leaves out the tooling. Ask every supplier to show tooling and part price apart.' },
      {
        say: 'These are the ones I see on real drawings and quotes, again and again.',
        board: {
          title: 'Common selection mistakes',
          lines: [
            'A process the material cannot use (die-cast steel)',
            'Comparing cost without naming the quantity',
            'Forgetting the second operation (machining, finishing)',
            'Asking a casting to hold a machined tolerance',
            'Choosing what your own shop owns, not what fits',
          ],
        },
      },
      { say: 'Check your own pick with one question: could a supplier really quote this? If not, you skipped a step.' },
      {
        lab: {
          title: 'Sort the parts by how they were made',
          at: 0,
          intro: 'Come to the demonstration table. Six real parts are laid out. For each, tell me the process, and the clue that told you.',
          steps: [
            {
              do: 'Pick up the shiny gray faucet handle',
              see: 'It is heavy for its size, smooth, with a fine line around it and two small round marks on the back where pins pushed it out of the die. Zinc, die cast.',
            },
            {
              do: 'Look at the open-end wrench',
              ask: 'The wrench has a thin ground-off line around its edge. What made it?',
              replies: ['Forging: the line is trimmed flash', 'Sand casting: the line is a riser', 'Injection molding: it is a gate mark'],
              right: 0,
              why: 'Forging squeezes extra metal out between the dies as flash. It is trimmed off, leaving a thin line. Wrenches are forged for strength.',
            },
            {
              do: 'Turn over the steel shelf bracket',
              see: 'Even thickness everywhere, a crisp bend with a small inside radius, and holes punched clean with a slight rollover on one side. Stamped and bent from sheet.',
            },
            {
              do: 'Look at the aluminum block with a square pocket',
              ask: 'The pocket corners are rounded, about 3 mm, and the floor shows fine circular swirls. What made it?',
              replies: ['Milling with an end mill', 'Die casting', 'Extrusion'],
              right: 0,
              why: 'A spinning end mill leaves swirl marks on a floor and cannot cut a sharp inside corner: it leaves its own radius. That is milling.',
            },
          ],
          record: 'In your own words: which clue was the most reliable for telling a casting from a forging?',
          after: 'Every part carries the fingerprints of how it was made. Learn to read them and you can quote parts by looking.',
        },
      },
      {
        check: {
          ask: 'You need 50 aluminum brackets with one hole held to ±0.02 mm. What is the best plan?',
          replies: ['Die cast them all', 'Machine them from bar or plate', 'Sand cast them and use as-cast'],
          right: 1,
          why: 'Fifty parts cannot pay for a die, and no casting holds ±0.02 mm as cast. Machining from stock needs no tooling and holds the size.',
        },
      },
      {
        note: {
          prompt: 'Write the five selection questions in order, and one mistake you will watch for in your own choices.',
          example: 'Material, size, shape, volume, tolerance. I will always say the quantity before I compare costs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose in order: material, size, shape, volume, tolerance. Cross off what cannot work first.',
      'Cost per part = tooling ÷ quantity + cost to make one. Never compare costs without the quantity.',
      'Many parts take two processes: a near-net shape, then machining where it matters.',
      'Check your pick: could a real supplier quote it?',
    ],
    words: [
      { term: 'process selection', means: 'Choosing how a part will be made from its material, size, shape, volume and tolerance.' },
      { term: 'near-net shape', means: 'A part made close to its final shape, so little machining is left.' },
      { term: 'secondary operation', means: 'A step after the main process, such as machining, drilling or finishing.' },
      { term: 'flash', means: 'Thin extra material squeezed out where dies or mold halves meet.' },
    ],
    homework: {
      deed: 'Write a process selection table for three things you own',
      how: 'Pick three objects at home with metal or plastic parts (a stapler, a pan, a phone case). For each, make a row: part, material, your guess at yearly volume, the process, the clue you saw, and one second operation. Write one line on what would change if only 10 were made. Keep the table as a page or a file. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mfg301-6',
    title: 'Practice: fits and tolerance stacks',
    minutes: 13,
    goals: [
      'Find the smallest and largest clearance of a shaft in a hole',
      'Compare a worst-case stack with a root-sum-square stack',
      'Measure a part with a caliper and a micrometer and judge it',
    ],
    steps: [
      {
        say: 'Lesson 2 named fits and stacks. Today you work them on real numbers, the way a designer checks a drawing before it goes to the shop.',
        board: {
          title: 'MFG 301 · Lesson 6: Fits and stacks',
          lines: [
            'Clearance: hole always bigger than shaft',
            'Interference: shaft always bigger, pressed in',
            'Transition: could be either, check the limits',
            'Work every fit from its limits, never its nominal',
          ],
        },
      },
      { say: 'The trick is simple. To find the tightest fit, take the smallest hole and the biggest shaft. For the loosest, the biggest hole and smallest shaft.' },
      {
        say: 'Worked example. A pin slides in a bushing. The hole is 12.000 to 12.018 mm. The pin is 11.973 to 11.984 mm.',
        board: {
          title: 'Worked example: a sliding pin',
          lines: [
            'Hole 12.000 – 12.018    Pin 11.973 – 11.984',
            'Min clearance = 12.000 − 11.984 = 0.016 mm',
            'Max clearance = 12.018 − 11.973 = 0.045 mm',
            'Always positive, so it is a clearance fit',
          ],
        },
      },
      { say: 'Those numbers are not made up. They are an ISO H7/f6 fit at 12 mm, a close running fit. Fit tables like these are in ISO 286 and in handbooks.' },
      { say: 'In the U.S. you will also see inch fits from ANSI tables. Same idea, different letters. Look up the table; never guess a press fit.' },
      { say: 'Now you do one. Work it on paper first, then type the answer. Write both limits down before you subtract.' },
      {
        solve: {
          title: 'Smallest clearance',
          prompt: 'A hole is 10.00 to 10.05 mm. A shaft is 9.95 ± 0.02 mm. What is the smallest clearance between them, in millimeters?',
          answer: 0.03,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'The tightest case is the smallest hole with the biggest shaft.',
            'The biggest shaft is 9.95 + 0.02 = 9.97. Subtract it from 10.00.',
          ],
          solution: 'Smallest hole 10.00. Biggest shaft 9.95 + 0.02 = 9.97. Minimum clearance = 10.00 − 9.97 = 0.03 mm. It stays positive, so the shaft always fits.',
          after: '0.03 mm. The loosest case would be 10.05 − 9.93 = 0.12 mm. Ask if that much play is OK.',
        },
      },
      {
        say: 'Now stacks. Worst case adds every tolerance, as you learned. That is safe, but on long stacks it is often far more pessimistic than reality.',
        board: {
          title: 'Two ways to stack',
          lines: [
            'Worst case: add them    ±0.1 ±0.1 ±0.2 → ±0.4',
            'RSS: √(sum of squares)  √(0.01+0.01+0.04) → ±0.245',
            'RSS assumes random, centered, independent errors',
            'Worst case for safety; RSS for high-volume parts',
          ],
        },
      },
      { say: 'RSS means root sum of squares. It works because parts are rarely all off the same way at once. But it lets a few assemblies fall outside.' },
      { say: 'Rule of thumb: if a part out of range could hurt someone or cost a fortune, use worst case. For many cheap parts, RSS with care is common.' },
      {
        check: {
          ask: 'A hole is 20.00 to 20.02 mm and a shaft is 20.03 to 20.05 mm. What kind of fit is it?',
          replies: ['Clearance: the shaft slides in', 'Interference: the shaft is always bigger, so it is pressed in', 'Transition: it could go either way'],
          right: 1,
          why: 'The smallest shaft, 20.03, is bigger than the biggest hole, 20.02. Every pair overlaps by 0.01 to 0.05 mm, so it is an interference, or press, fit.',
        },
      },
      { say: 'The mistake I see most in stacks: a dimension counted twice, or one left out. Draw the chain as arrows, part to part, before you add anything.' },
      {
        check: {
          ask: 'Five parts stack, each ±0.1 mm. What does the RSS method predict?',
          replies: ['About ±0.22 mm', '±0.5 mm', '±0.1 mm'],
          right: 0,
          why: '√(5 × 0.1²) = √0.05 ≈ 0.224. Worst case would be ±0.5. RSS is smaller because it is unlikely all five are off the same way.',
        },
      },
      { say: 'Next, measuring. A drawing is only as good as the check. Two hand tools do most shop measuring: the caliper and the micrometer.' },
      {
        say: 'A digital caliper reads to 0.01 mm and is good to about ±0.02. A micrometer reads to 0.001 mm, and is good to a few thousandths.',
        board: {
          title: 'Measuring well',
          lines: [
            'Caliper: quick, about ±0.02 mm; micrometer: finer',
            'Rule of ten: the gauge ~10× finer than the tolerance',
            'Clean the part and the jaws; zero the tool first',
            'Measure at the temperature the drawing assumes (20 °C)',
          ],
        },
      },
      {
        lab: {
          title: 'Check a turned pin against its drawing',
          at: 2,
          intro: 'Come to the machining center. Gus just turned a pin. The drawing says 11.973 to 11.984 mm. Let us check it.',
          steps: [
            {
              do: 'Measure the pin with the caliper',
              see: 'The caliper reads 11.98 mm. That looks fine, but the caliper itself is only good to about ±0.02, and the whole tolerance band is just 0.011.',
            },
            {
              do: 'Decide if the caliper is enough',
              ask: 'The band is 0.011 mm wide. Is a caliper good enough to accept this pin?',
              replies: ['No: its error is bigger than the whole band', 'Yes: it reads to 0.01 mm', 'Yes: digital tools are always exact'],
              right: 0,
              why: 'By the rule of ten you want a gauge ten times finer than the band. A caliper good to ±0.02 cannot judge a 0.011 band. Use the micrometer.',
            },
            {
              do: 'Zero the micrometer and measure',
              see: 'Gus wipes the anvils, closes them, checks zero, then measures in three places along the pin. The readings are 11.981, 11.982 and 11.986 mm.',
            },
            {
              do: 'Judge the pin',
              ask: 'Limits 11.973 to 11.984. Readings 11.981, 11.982, 11.986. What is the verdict?',
              replies: ['Reject: one end is over 11.984, so it is tapered', 'Accept: the average is inside', 'Accept: two of three are inside'],
              right: 0,
              why: 'Every point on the part must be in tolerance, not the average. 11.986 is over the limit, and the change along the pin shows taper. Gus adjusts the lathe.',
            },
          ],
          record: 'In your own words: why measure in more than one place?',
          after: 'Measure where it can be wrong, with a tool fine enough to tell. That is most of inspection.',
        },
      },
      {
        explain: {
          ask: 'Explain when you would use a worst-case stack and when RSS, and why.',
          look: ['worst case', 'RSS', 'risk', 'volume'],
          model: 'Worst case adds all tolerances and guarantees every assembly fits, so I use it when a misfit is dangerous or costly or the quantity is small. RSS assumes errors are random and rarely line up, so it gives a smaller, realistic range for high-volume parts.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Work fits from the limits: smallest hole and biggest shaft give the tightest fit.',
      'Worst case adds tolerances; RSS takes the square root of the sum of squares and is smaller.',
      'Use a gauge about ten times finer than the tolerance band.',
      'Every point on a part must be in tolerance, not the average of the readings.',
    ],
    words: [
      { term: 'limits', means: 'The largest and smallest sizes a feature may be.' },
      { term: 'RSS stack', means: 'Root sum of squares: a statistical way to add tolerances that are random.' },
      { term: 'micrometer', means: 'A screw-driven hand gauge that measures to about 0.001 mm.' },
      { term: 'rule of ten', means: 'A gauge should be about ten times finer than the tolerance it checks.' },
      { term: 'taper', means: 'A diameter that changes steadily along a part’s length.' },
    ],
    homework: {
      deed: 'Work a real fit from a real catalog page',
      how: 'Find a ball bearing listing on a free supplier site (for example the 608 skateboard bearing: 8 mm bore). Find a shaft or pin listed with its diameter tolerance. Write the hole and shaft limits, work the smallest and largest clearance or interference, and say what kind of fit it is. Save it as a page with the two sources named. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mfg301-7',
    title: 'Practice: machining time and cost',
    minutes: 13,
    goals: [
      'Turn a cutting speed into spindle speed in RPM',
      'Find the time to make a cut from feed and length',
      'Turn machine time into a cost per part',
    ],
    steps: [
      {
        say: 'A machined part costs mostly time. Today you work out how long a cut takes, and so what a part costs, from three numbers on a chart.',
        board: {
          title: 'MFG 301 · Lesson 7: Machining time',
          lines: [
            'Cutting speed: how fast the edge passes the metal',
            'Spindle speed: how fast the part or cutter turns',
            'Feed: how far the tool moves each turn',
            'Time × shop rate = cost',
          ],
        },
      },
      { say: 'Tool makers publish a cutting speed for each tool and material, in meters per minute. It is the speed the edge rubs past the metal.' },
      { say: 'Rough numbers: carbide in mild steel runs very roughly 100 to 250 m/min; aluminum much faster; a high-speed steel tool far slower. Check the chart.' },
      {
        say: 'From cutting speed you get spindle speed. A bigger diameter travels farther each turn, so it must turn slower for the same cutting speed.',
        board: {
          title: 'Spindle speed',
          lines: [
            'N = 1000 × V ÷ (π × D)',
            'N in rev/min, V in m/min, D in mm',
            'Example: V = 150 m/min, D = 50 mm',
            'N = 150,000 ÷ 157.1 = 955 rpm',
          ],
        },
      },
      { say: 'Why 1000? It turns meters into millimeters, so the units match. Mixing up units is the most common mistake here. Always write them.' },
      {
        solve: {
          title: 'Spindle speed for a bar',
          prompt: 'You turn a 25 mm aluminum bar with a cutting speed of 100 m/min. Use N = 1000 × V ÷ (π × D). What spindle speed, in rpm?',
          answer: 1273,
          tolerance: 3,
          unit: 'rpm',
          hints: [
            'π × 25 = 78.54.',
            '100,000 ÷ 78.54.',
          ],
          solution: 'N = 1000 × 100 ÷ (π × 25) = 100,000 ÷ 78.54 = 1,273 rpm.',
          after: 'About 1,270 rpm. Most machines round to what the spindle can do.',
        },
      },
      {
        say: 'Now time. Feed is how far the tool moves along the part each turn. Feed times rpm is the speed the tool travels along the part.',
        board: {
          title: 'Cutting time',
          lines: [
            'Feed rate = feed × N   (mm/rev × rev/min = mm/min)',
            'Time = length of cut ÷ feed rate',
            'Example: 0.25 mm/rev × 955 rpm = 239 mm/min',
            '200 mm cut ÷ 239 = 0.84 min, about 50 seconds',
          ],
        },
      },
      { say: 'Add the approach, a few millimeters before the tool meets the metal, and every pass. A part may take six passes, each with its own time.' },
      { say: 'Now you try two on your own. Write the units beside every number, and the answer will tell you if it makes sense.' },
      {
        check: {
          ask: 'You double the bar diameter but keep the same cutting speed. What happens to the rpm?',
          replies: ['It doubles', 'It halves', 'It stays the same'],
          right: 1,
          why: 'N = 1000V ÷ πD. D is on the bottom, so twice the diameter gives half the rpm for the same cutting speed.',
        },
      },
      {
        solve: {
          title: 'Time for one pass',
          prompt: 'The same bar turns at 1,273 rpm with a feed of 0.2 mm/rev. How long, in seconds, does a 150 mm pass take?',
          answer: 35.3,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            'Feed rate = 0.2 × 1,273 = 254.6 mm/min.',
            'Time = 150 ÷ 254.6 minutes. Multiply by 60 for seconds.',
          ],
          solution: 'Feed rate = 0.2 × 1,273 = 254.6 mm/min. Time = 150 ÷ 254.6 = 0.589 min. 0.589 × 60 = 35.3 seconds.',
          after: 'About 35 seconds of cutting. The loading, measuring and tool changes often take longer than that.',
        },
      },
      {
        say: 'Finally cost. Cutting time is only part of the cycle. Loading, tool changes and checking count too. Multiply the whole cycle by the shop rate.',
        board: {
          title: 'Machining cost per part',
          lines: [
            'Cycle = cutting + loading + tool changes + checks',
            'Machine cost = cycle (hours) × shop rate',
            'Add setup ÷ quantity, and the material',
            'Example: 6 min at $90/h = $9.00 a part',
          ],
        },
      },
      { say: 'In the U.S., CNC shop rates often run roughly $75 to $150 an hour, by machine and region. A quote will tell you the real one.' },
      { say: 'Faster cutting is not free. Push cutting speed up and the tool wears out sooner, and a tool change costs time too. Next term, MFG 302 goes deeper.' },
      { say: 'Check your own answer for size. A small part with a cutting time of three hours is probably a units mistake. Redo it slowly.' },
      {
        check: {
          ask: 'A student computes 1.3 rpm for a 25 mm bar at 100 m/min. What most likely went wrong?',
          replies: ['He left out the 1000 that turns meters into millimeters', 'Aluminum always turns that slowly', 'He used the wrong π'],
          right: 0,
          why: 'Without the 1000 you get 100 ÷ 78.5 ≈ 1.3 instead of 1,273. A result a thousand times off is nearly always a unit slip.',
        },
      },
      {
        note: {
          prompt: 'Write the two formulas, spindle speed and cutting time, with their units, and one way you will catch a unit mistake.',
          example: 'N = 1000V ÷ πD in rpm. Time = length ÷ (feed × N) in minutes. If a small part takes hours, I recheck the units.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Spindle speed N = 1000 × V ÷ (π × D): bigger diameter, slower spin.',
      'Feed rate = feed × rpm; cutting time = length ÷ feed rate.',
      'Cost = whole cycle time × shop rate, plus setup ÷ quantity, plus material.',
      'Write units at every step; an answer a thousand times off is a unit slip.',
    ],
    words: [
      { term: 'cutting speed', means: 'How fast the cutting edge passes the material, in m/min or surface feet per minute.' },
      { term: 'spindle speed', means: 'How fast the spindle turns, in revolutions per minute (rpm).' },
      { term: 'feed', means: 'How far the tool advances each revolution, in mm/rev.' },
      { term: 'cycle time', means: 'The full time to make one part, loading and checks included.' },
      { term: 'shop rate', means: 'What a shop charges per hour of a machine and its operator.' },
    ],
    homework: {
      deed: 'Build a machining time calculator in a spreadsheet',
      how: 'Open Google Sheets or Excel. Make input cells for cutting speed (m/min), diameter (mm), feed (mm/rev), length (mm) and shop rate ($/h). Add formulas for rpm, feed rate, cutting time and cost. Find a free cutting speed chart from a tool maker online, and run three cases: aluminum, mild steel and stainless. Save the file. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mfg301-8',
    title: 'Practice: catching design-for-manufacturing mistakes',
    minutes: 14,
    goals: [
      'Spot the common design mistakes that make a part hard or costly to make',
      'Compute a sheet-metal bend allowance',
      'Review a drawing with a checklist before it is sent out',
    ],
    steps: [
      {
        say: 'Today you review drawings the way an experienced engineer does before they go out for quote. The goal: find the mistakes that cost money.',
        board: {
          title: 'MFG 301 · Lesson 8: DFM review',
          lines: [
            'DFM: design for manufacturing',
            'Most of a part’s cost is fixed at the design stage',
            'Today: a checklist, a bend allowance, a real review',
          ],
        },
      },
      { say: 'Here is why it matters. Once a part is drawn, its material, shape and tolerances lock in most of its cost. The shop can only work inside that.' },
      {
        say: 'Each process has its own mistakes. These come up on real drawings constantly.',
        board: {
          title: 'The usual DFM mistakes',
          lines: [
            'Milled pocket with sharp inside corners (no tool can)',
            'Deep narrow pocket: long tools chatter and break',
            'Cast or molded walls with no draft, or uneven thickness',
            'Sheet holes too close to a bend: they stretch',
            'Tight tolerance on every dimension, not just critical ones',
          ],
        },
      },
      { say: 'A spinning end mill is round. It always leaves a radius in an inside corner at least as big as its own. Draw that radius, a bit bigger is better.' },
      { say: 'A common guide: keep a pocket no deeper than about three to four times the cutter’s diameter. Deeper is possible, but slower and riskier.' },
      { say: 'Castings and moldings have their own list, from lessons 1 and 4: draft on every wall that faces the mold, even walls, and ribs instead of thick lumps.' },
      {
        check: {
          ask: 'A drawing shows a milled pocket with perfectly sharp inside corners. What is the best fix?',
          replies: ['Add an inside corner radius a little larger than a standard cutter’s', 'Ask the shop to use a smaller drill', 'Tighten the tolerance on the pocket'],
          right: 0,
          why: 'A round cutter cannot cut a sharp inside corner. A radius slightly larger than the tool lets it sweep the corner smoothly. Sharp corners need slow extra work such as EDM.',
        },
      },
      { say: 'Now sheet metal. When a sheet is bent, the outside stretches and the inside squeezes. A line in between keeps its length: the neutral axis.' },
      {
        say: 'To cut the flat blank the right size, you need the length of that neutral line through the bend. That is the bend allowance.',
        board: {
          title: 'Bend allowance',
          lines: [
            'BA = (π ÷ 180) × A × (R + K × T)',
            'A = bend angle in degrees, R = inside radius',
            'T = thickness, K = K-factor (often about 0.3 to 0.5)',
            'A=90, R=2, T=1.5, K=0.44: BA = 1.571 × 2.66 = 4.18 mm',
          ],
        },
      },
      { say: 'The K-factor says where the neutral axis sits. It depends on material, tooling and method. Shops give their own; use theirs over a guess.' },
      {
        solve: {
          title: 'Bend allowance for a bracket',
          prompt: 'A 90° bend in steel sheet 2 mm thick with a 3 mm inside radius. The shop’s K-factor is 0.4. Use BA = (π ÷ 180) × A × (R + K × T). What is the bend allowance, in mm?',
          answer: 5.97,
          tolerance: 0.03,
          unit: 'mm',
          hints: [
            'R + K × T = 3 + 0.4 × 2 = 3.8.',
            '(π ÷ 180) × 90 = 1.5708. Multiply by 3.8.',
          ],
          solution: 'R + K × T = 3 + 0.8 = 3.8 mm. (π ÷ 180) × 90 = 1.5708. BA = 1.5708 × 3.8 = 5.97 mm.',
          after: '5.97 mm. Get that wrong and every flange comes out the wrong length.',
        },
      },
      { say: 'Two more sheet rules. Make the inside bend radius at least about the sheet thickness for most steels, and keep holes several thicknesses from a bend.' },
      {
        say: 'Before any drawing leaves your desk, run a short checklist. It takes five minutes and saves days of back and forth with the shop.',
        board: {
          title: 'Before you send a drawing',
          lines: [
            'Can each feature be reached by a tool?',
            'Are inside corners radiused and pockets shallow enough?',
            'Do castings and moldings have draft and even walls?',
            'Are tight tolerances only on features that need them?',
            'Is the material, finish and quantity stated?',
          ],
        },
      },
      { say: 'A fresh pair of eyes helps. Real teams hold a DFM review with the shop or supplier before tooling is ordered. Ask them what would make it cheaper.' },
      {
        lab: {
          title: 'Gus reviews a drawing at the mill',
          at: 2,
          intro: 'Come over to the machining center. A customer sent Gus a drawing. Help him mark it up before he quotes it.',
          steps: [
            {
              do: 'Read the drawing’s notes',
              see: 'Aluminum 6061 block. A pocket 6 mm wide and 40 mm deep with sharp inside corners. The title block says every dimension ±0.01 mm. Quantity: 20.',
            },
            {
              do: 'Judge the pocket',
              ask: 'A 6 mm wide pocket 40 mm deep needs a cutter under 6 mm. What is the problem?',
              replies: ['Depth is over six times the tool diameter: slow, and it may chatter', 'Nothing: aluminum cuts easily', 'The pocket is too wide'],
              right: 0,
              why: 'A small cutter that deep bends and chatters, so it must cut slowly in light passes. Ask if the pocket can be wider or shallower.',
            },
            {
              do: 'Judge the general tolerance',
              ask: 'Every dimension is ±0.01 mm. What should you suggest?',
              replies: ['Use a looser general tolerance and keep tight ones only where the function needs', 'Keep it: tighter is always better', 'Loosen everything to ±1 mm'],
              right: 0,
              why: 'Tight everywhere means slow cutting and inspecting every size. Only the fits and the critical features need it. The rest can use a normal general tolerance.',
            },
            {
              do: 'Write the markup',
              see: 'Gus writes three notes: add 2.5 mm inside corner radii; can the pocket be 10 mm wide or 25 mm deep; general tolerance ±0.1 except the two bores. He emails it back before quoting.',
            },
          ],
          record: 'Write the three markup notes in your own words, and why each saves money.',
          after: 'A five-minute review like this can cut a quote in half. Shops love customers who ask first.',
        },
      },
      {
        check: {
          ask: 'A sheet-metal drawing puts a hole right at the start of a bend. What will happen?',
          replies: ['The hole stretches out of shape when the part is bent', 'The bend gets stronger', 'Nothing: holes are punched after bending'],
          right: 0,
          why: 'Metal near the bend stretches and moves. A hole too close turns oval. Move it a few thicknesses away, or cut it after bending.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-line DFM checklist to run before you send any drawing out.',
          example: 'Inside corner radii. Pocket depth vs tool. Draft and even walls. Holes clear of bends. Tight tolerance only where needed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Design locks in most of a part’s cost, so review it before it goes out.',
      'Milled inside corners need a radius; deep narrow pockets are slow and risky.',
      'Bend allowance = (π ÷ 180) × A × (R + K × T), with the shop’s K-factor.',
      'Keep holes clear of bends and tight tolerances only where the function needs them.',
    ],
    words: [
      { term: 'DFM', means: 'Design for manufacturing: designing a part so it is easy and cheap to make.' },
      { term: 'bend allowance', means: 'The length of the neutral axis through a bend, used to size a flat blank.' },
      { term: 'K-factor', means: 'Where the neutral axis sits in the thickness, as a fraction of it.' },
      { term: 'neutral axis', means: 'The line in a bent sheet that neither stretches nor shrinks.' },
      { term: 'chatter', means: 'Vibration between tool and part that leaves a rough surface and breaks tools.' },
    ],
    homework: {
      deed: 'Do a DFM review of a sheet-metal part you own',
      how: 'Find a bent sheet-metal part at home: a shelf bracket, a computer case panel, a metal toolbox tray or a mailbox flag. Measure its thickness, bend angle and inside radius as best you can with a ruler. Compute its bend allowance with K = 0.4. Then list three features that show good DFM and one you would change. Photo plus notes, about 30 minutes.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mfg301-9',
    title: 'On the job: answering a request for quote',
    minutes: 14,
    goals: [
      'Read a customer’s request for quote and list what it needs',
      'Build a per-part price from material, machine time, setup and finishing',
      'Reply to the customer with a clear quote and its assumptions',
    ],
    steps: [
      {
        say: 'This unit you work as people in the trade do. First case: a customer sends a request for quote, an RFQ. You are the engineer who prices it.',
        board: {
          title: 'MFG 301 · Lesson 9: The request for quote',
          lines: [
            'An RFQ: drawing + model + quantity + due date',
            'You read it, plan the process, price it, reply',
            'Today: a bracket for a medical cart maker',
          ],
        },
      },
      { say: 'An RFQ usually comes as an email with a PDF drawing and a 3D model, often a STEP file. It names the quantity, material, finish and due date.' },
      {
        say: 'Here is ours. Read it the way a quoting engineer does: what, how many, how good, by when.',
        board: {
          title: 'RFQ from Delmar Carts',
          lines: [
            'Part: mounting bracket, drawing rev B, STEP attached',
            'Material: aluminum 6061-T6, clear anodize',
            'Quantity: 50, then about 200 a year',
            'Tolerance: ±0.1 general, two holes ±0.025',
            'Needed: four weeks',
          ],
        },
      },
      { say: 'First, check the drawing and the model agree, and that the revision letter matches. Quoting the wrong revision is a classic and costly mistake.' },
      { say: 'Next, plan the process: saw a blank from plate, mill it in two setups, deburr, send out for anodize, inspect. Each step has a cost.' },
      {
        check: {
          ask: 'The PDF drawing is rev B but the STEP model is named rev A. What should you do first?',
          replies: ['Quote from the drawing and hope', 'Ask the customer which revision is current before you quote', 'Quote from the model, since it is 3D'],
          right: 1,
          why: 'A quote on the wrong revision can mean scrapped parts and a dispute. One short email to confirm the revision costs nothing.',
        },
      },
      {
        say: 'Now build the price. Every shop does some version of this, usually in a spreadsheet or quoting software.',
        board: {
          title: 'Building the price per part (50 parts)',
          lines: [
            'Material: plate blank, $4.20',
            'Machining: 6 min at $90/h = $9.00',
            'Setup: 2 h × $90 = $180 ÷ 50 = $3.60',
            'Anodize (outside vendor): $1.50',
            'Cost $18.30; price = cost + markup',
          ],
        },
      },
      { say: 'Setup is the time to load the program, set fixtures and tools, and prove the first part. It is paid once a run, so it shrinks as quantity grows.' },
      { say: 'Markup covers overhead and profit: rent, inspection gear, quoting time, and parts that get scrapped. It varies by shop and by how busy they are.' },
      {
        solve: {
          title: 'Price per part',
          prompt: 'Material $4.20, machining $9.00, setup $180 spread over 50 parts, anodize $1.50. The shop adds a 20% markup on cost. What price per part do you quote, in dollars?',
          answer: 21.96,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'Setup per part = 180 ÷ 50 = $3.60. Add all four costs.',
            'Cost = 4.20 + 9.00 + 3.60 + 1.50 = $18.30. Multiply by 1.20.',
          ],
          solution: 'Setup per part = $3.60. Cost = 4.20 + 9.00 + 3.60 + 1.50 = $18.30. Price = 18.30 × 1.20 = $21.96 a part, $1,098 for 50.',
          after: '$21.96. At 200 a year the setup per part falls to $0.90, so quote that tier too.',
        },
      },
      { say: 'Good quotes show price breaks: 50, 200 and 500, each with its own setup share. The customer sees why more costs less each.' },
      { say: 'Now the honest part. If the two ±0.025 holes need a reamer and an extra check, price them. Never quote low and hope to make it up later.' },
      {
        say: 'Then you reply. The email is short, leads with the price, and lists every assumption so there are no surprises later.',
        board: {
          title: 'A good quote reply',
          lines: [
            'Price per part at each quantity, and lead time',
            'Revision quoted (rev B) and material, finish',
            'Assumptions: e.g. customer supplies no fixtures',
            'Any DFM suggestion that would lower the price',
            'How long the quote is good for (e.g. 30 days)',
          ],
        },
      },
      { say: 'A DFM note in a quote wins trust. “Loosening the two holes to ±0.05 would save about $2 a part” is an engineer the customer remembers.' },
      {
        check: {
          ask: 'Why does a quote say how long it is valid, such as 30 days?',
          replies: ['Material prices and shop schedules change, so the price can only be promised for a while', 'It is required by every state', 'So the customer has to order fast'],
          right: 0,
          why: 'Aluminum prices move, and the shop’s free machine time changes week to week. A validity date protects both sides from an old number.',
        },
      },
      {
        explain: {
          ask: 'Explain what goes into a machined part’s price and why it falls as the quantity rises.',
          look: ['material', 'machine time', 'setup', 'markup'],
          model: 'The price is material, machine time at the shop rate, setup spread over the run, outside work like anodize, and a markup for overhead and profit. Setup is paid once a run, so a bigger quantity spreads it thinner and each part costs less.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An RFQ gives drawing, model, quantity, material, finish and due date. Confirm the revision first.',
      'Price = material + machine time × shop rate + setup ÷ quantity + outside work, then markup.',
      'Quote several quantities, and list your assumptions and how long the price is good.',
      'A DFM suggestion in a quote shows you know the work and helps the customer.',
    ],
    words: [
      { term: 'RFQ', means: 'Request for quote: a customer asking a supplier to price a part.' },
      { term: 'revision', means: 'The version letter of a drawing; every change gets a new one.' },
      { term: 'setup', means: 'Preparing a machine for a run: program, fixtures, tools and the first part.' },
      { term: 'markup', means: 'The share added to cost to cover overhead and profit.' },
      { term: 'price break', means: 'A lower price per part offered at a larger quantity.' },
      { term: 'lead time', means: 'How long from the order until the parts ship.' },
    ],
    homework: {
      deed: 'Quote a small part in a spreadsheet and write the reply',
      how: 'Pick a simple metal part from a photo or a thing you own. Set up a sheet with material, cycle time, shop rate ($90/h), setup (2 h) and a 20% markup. Price it at 10, 50 and 200 parts. Then write the quote email you would send: price per quantity, lead time, assumptions, one DFM idea, valid 30 days. Save both. About 35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mfg301-10',
    title: 'On the job: first article and process capability',
    minutes: 14,
    goals: [
      'Describe a first article inspection and what its report holds',
      'Compute a process’s Cpk from its mean, spread and limits',
      'Read a control chart and decide when to act',
    ],
    steps: [
      {
        say: 'The bracket order came in. Now the shop has to prove it can make the part right, the first time and every time after. That is quality’s job.',
        board: {
          title: 'MFG 301 · Lesson 10: Proving the process',
          lines: [
            'First article: is the first part right?',
            'Capability: will every part be right?',
            'Control chart: is it still right today?',
          ],
        },
      },
      { say: 'A first article inspection, FAI, measures every feature on the drawing on the first good part off a new setup, and records each result.' },
      {
        say: 'Inspectors number every dimension on a copy of the drawing, a ballooned drawing. Then a report lists each balloon with its limits and result.',
        board: {
          title: 'A first article report',
          lines: [
            'Balloon #  Requirement      Measured   Tool     OK?',
            '1          25.00 ± 0.05     25.02      mic      yes',
            '2          Ø6.00 ± 0.025    6.031      pin gage NO',
            'Plus: material certificate, finish certificate',
          ],
        },
      },
      { say: 'In aerospace the FAI form follows a standard, AS9102. Automotive suppliers prove a part with a package called PPAP. Most shops follow ISO 9001.' },
      { say: 'The material and finish certificates matter. They prove the metal is really 6061-T6 and the anodize met spec. Keep them with the report.' },
      {
        check: {
          ask: 'Balloon 2 fails on the first article. What happens next?',
          replies: ['Ship the parts and note it', 'Stop, find the cause, fix the setup and inspect a new first part', 'Average it with balloon 1'],
          right: 1,
          why: 'The first article proves the setup. A failure means the setup is not right yet. Fix it and run a new first article before making the rest.',
        },
      },
      { say: 'One good part is not enough. You need to know the process will keep making good parts. For that, measure a run and look at the numbers.' },
      {
        say: 'Two numbers describe a run: its mean, where it centers, and its standard deviation, σ, how much it spreads. Nearly all parts fall within ±3σ.',
        board: {
          title: 'Process capability, Cpk',
          lines: [
            'Cpk = smaller of (USL − mean) and (mean − LSL), ÷ 3σ',
            'USL, LSL: upper and lower spec limits',
            'Spec 25.00 ± 0.05, mean 25.01, σ = 0.01',
            'Cpk = (25.05 − 25.01) ÷ 0.03 = 1.33',
          ],
        },
      },
      { say: 'Cpk uses the nearer limit, so it punishes a process that drifts off center. A Cpk of 1.33 or more is a common customer requirement.' },
      {
        solve: {
          title: 'Is the process capable?',
          prompt: 'A spec is 25.00 ± 0.05 mm. Thirty parts give a mean of 25.02 mm and a standard deviation of 0.008 mm. What is the Cpk?',
          answer: 1.25,
          tolerance: 0.01,
          hints: [
            'USL = 25.05, LSL = 24.95. Which limit is nearer the mean?',
            'The nearer is USL: 25.05 − 25.02 = 0.03. Divide by 3 × 0.008 = 0.024.',
          ],
          solution: 'Upper: (25.05 − 25.02) ÷ (3 × 0.008) = 0.03 ÷ 0.024 = 1.25. Lower: (25.02 − 24.95) ÷ 0.024 = 2.92. Cpk is the smaller: 1.25.',
          after: '1.25, under the usual 1.33. Re-center the process at 25.00 and it would be about 2.08.',
        },
      },
      { say: 'Notice the fix. The spread was fine; the process sat off center. Moving the tool offset 0.02 mm costs nothing and lifts the Cpk a lot.' },
      { say: 'If the spread itself is too wide, re-centering will not do. Then you need a steadier fixture, a better tool, a finer process, or a looser spec.' },
      {
        check: {
          ask: 'Two processes have the same σ. One is centered in its spec; the other sits near the upper limit. Which has the higher Cpk?',
          replies: ['The centered one', 'The one near the upper limit', 'They are equal, since σ is the same'],
          right: 0,
          why: 'Cpk uses the distance to the nearer limit. The off-center process is close to one limit, so its Cpk is lower even with the same spread.',
        },
      },
      {
        say: 'Last, a control chart. The operator plots a measurement every so often. Limits at ±3σ from the center show what normal variation looks like.',
        board: {
          title: 'Reading a control chart',
          lines: [
            'A point outside the control limits: act',
            'A long run of points all on one side: drift, act',
            'A steady trend up or down: tool wear, act',
            'Points bouncing inside the limits: leave it alone',
          ],
        },
      },
      { say: 'The last line matters. Adjusting a machine after every normal wiggle makes the spread worse, not better. Act on signals, not on noise.' },
      {
        lab: {
          title: 'Watch a run drift on the mill',
          at: 2,
          intro: 'Come to the machining center. Gus checks one bore every tenth part and plots it. Read the chart with him.',
          steps: [
            {
              do: 'Read the first ten points',
              see: 'The bore readings bounce between 6.003 and 6.009 mm around a center line of 6.006. The control limits are 5.998 and 6.014. All inside, no pattern.',
            },
            {
              do: 'Read the next eight points',
              see: 'Each point is a little smaller: 6.005, 6.004, 6.004, 6.003, 6.002, 6.002, 6.001, 6.000. Still inside the limits, but marching down.',
            },
            {
              do: 'Decide what the trend means',
              ask: 'The points are inside the limits but fall steadily. What is the likely cause, and should Gus act?',
              replies: ['Tool wear: act now, before parts go out of spec', 'Normal noise: leave it', 'The gauge is broken: throw it out'],
              right: 0,
              why: 'A steady trend is a signal even inside the limits. A boring tool wearing or a reamer dulling makes holes slowly smaller. Change or adjust it now.',
            },
            {
              do: 'Change the insert and measure again',
              see: 'Gus swaps the worn insert, logs the change on the chart, and the next bore reads 6.006 mm, back on center. He notes the part count so he can plan the next change.',
            },
          ],
          record: 'In your own words: why act on a trend that is still inside the limits?',
          after: 'Catch it before it is scrap. That is what statistical process control buys a shop.',
        },
      },
      {
        note: {
          prompt: 'Write the Cpk formula and the three control-chart signals that mean act, in your own words.',
          example: 'Cpk = nearer limit distance ÷ 3σ. Act on a point outside the limits, a long run on one side, or a steady trend.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A first article inspection measures every ballooned feature on the first part of a setup.',
      'Cpk = the nearer limit’s distance from the mean ÷ 3σ; 1.33 or more is a common requirement.',
      'An off-center process can often be fixed by re-centering, not by a better machine.',
      'On a control chart, act on signals (outside points, runs, trends), not on normal noise.',
    ],
    words: [
      { term: 'first article inspection', means: 'Measuring every feature on the first part of a new setup and recording it.' },
      { term: 'ballooned drawing', means: 'A drawing with each requirement numbered in a circle for inspection.' },
      { term: 'Cpk', means: 'Process capability index: how well a centered or drifting process fits inside its limits.' },
      { term: 'standard deviation', means: 'A measure of how spread out a set of readings is (σ).' },
      { term: 'control chart', means: 'A plot of measurements over time with limits that show normal variation.' },
      { term: 'SPC', means: 'Statistical process control: watching a process with data and acting on signals.' },
    ],
    homework: {
      deed: 'Measure ten of the same thing and compute its Cpk',
      how: 'Pick ten of one item and one measurement you can take: ten AA batteries’ lengths with a ruler or caliper, or ten eggs or cookies on a kitchen scale. Enter them in a spreadsheet; use AVERAGE and STDEV. Set a sensible spec (for example the stated size ± a little), compute Cpk, and plot them in order as a simple chart. Send a friend or family member two sentences on what you found: is your "process" capable? Save the file and the message. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mfg301-11',
    title: 'On the job: safety in the shop',
    minutes: 13,
    goals: [
      'Walk through lockout/tagout before working on a machine',
      'Name the main hazards of machining, welding and robot cells and their controls',
      'Use the OSHA noise rule to find a safe exposure time',
    ],
    steps: [
      {
        say: 'Today the case is a shop, not a part. Every process in this class can hurt someone. A good engineer designs the work to be safe, not just the part.',
        board: {
          title: 'MFG 301 · Lesson 11: Safety in the shop',
          lines: [
            'Hazards: moving parts, heat, fumes, noise, robots',
            'In the U.S., OSHA sets the rules for workplaces',
            'Controls: remove it, guard it, procedures, then PPE',
          ],
        },
      },
      { say: 'In the U.S. the Occupational Safety and Health Administration, OSHA, sets workplace rules. Some states run their own plans; check your state.' },
      {
        say: 'Safety people rank controls. The best removes the hazard. The weakest is protective gear. Use the strongest that is practical.',
        board: {
          title: 'The hierarchy of controls',
          lines: [
            'Elimination: get rid of the hazard',
            'Substitution: use something less dangerous',
            'Engineering: guards, interlocks, fume extraction',
            'Administrative: procedures, training, signs',
            'PPE: glasses, gloves, ear protection (last line)',
          ],
        },
      },
      { say: 'A machine guard is an engineering control. Safety glasses are PPE. Both matter, but the guard works even when someone forgets.' },
      {
        say: 'The rule that saves the most hands: lockout/tagout. Before you clear a jam or service a machine, every energy source is shut off and locked.',
        board: {
          title: 'Lockout/tagout (OSHA 29 CFR 1910.147)',
          lines: [
            '1 Tell the people affected  2 Shut the machine down',
            '3 Isolate every energy source (electric, air, hydraulic)',
            '4 Put on your own lock and tag',
            '5 Release stored energy  6 Try to start it: verify',
          ],
        },
      },
      { say: 'Stored energy is easy to forget: air in a line, a spring, a raised part that can fall, a capacitor. Release or block it before you reach in.' },
      { say: 'Your lock, your key. Nobody removes another person’s lock. Only trained, authorized workers do lockout; new hires learn it first.' },
      {
        check: {
          ask: 'A mill jams. The operator presses the stop button and reaches in to clear the chips. What is wrong?',
          replies: ['Nothing: the stop button was pressed', 'A stop button is not lockout: the energy must be isolated, locked and verified', 'He should have worn gloves'],
          right: 1,
          why: 'A stop button can be bumped, or a program can restart. Lockout isolates the power and air, locks it, and verifies it is dead. Gloves near a spindle can pull a hand in.',
        },
      },
      { say: 'Welding brings its own hazards: arc light that burns eyes and skin, hot metal, fire, and fumes. Stainless and chrome fumes carry hexavalent chromium.' },
      { say: 'The controls: welding screens, a proper helmet, fire watch, and fume extraction at the arc. OSHA has a separate standard for hexavalent chromium.' },
      { say: 'As the engineer, you choose too. A fixture that holds the part keeps hands away from the cutter. Good process design is safety design.' },
      {
        say: 'Industrial robots are fast and do not see people. The U.S. standard, ANSI/A3 R15.06, builds on ISO 10218. Its main idea: keep people out of the cell.',
        board: {
          title: 'A safe robot cell',
          lines: [
            'Fence with an interlocked gate: open it, robot stops',
            'Light curtains or scanners at open sides',
            'Teach mode at reduced speed, enabling switch in hand',
            'Lockout before anyone works inside the cell',
          ],
        },
      },
      {
        lab: {
          title: 'Enter the robot cell the safe way',
          at: 1,
          intro: 'Come to the robot arm bench. Mina needs to change the welding tip inside the cell. Walk through it with her.',
          steps: [
            {
              do: 'Watch Mina open the gate mid-cycle',
              see: 'The instant she opens the gate, the arm stops dead and the panel reads “Safety gate open.” The interlock cut the motion. That is an engineering control at work.',
            },
            {
              do: 'Decide if the gate stop is enough',
              ask: 'The arm has stopped from the interlock. Can Mina now reach in to change the tip?',
              replies: ['No: she still locks out the robot and its welder and verifies, since she will be inside', 'Yes: the gate stopped it', 'Yes, if she works quickly'],
              right: 0,
              why: 'An interlock guards normal operation. Service work inside the cell needs lockout: her lock on the disconnects, stored energy released, and a test that nothing will start.',
            },
            {
              do: 'Watch Mina lock out',
              see: 'She switches off the robot controller and the welding power source, puts her own lock and tag on each, and presses start on the pendant. Nothing moves. Only then does she step in.',
            },
            {
              do: 'Look for one more hazard',
              ask: 'The tip she is changing was welding a minute ago. What else should she watch for?',
              replies: ['A hot torch tip: let it cool or use welding gloves', 'Nothing: lockout removes every hazard', 'The fence paint'],
              right: 0,
              why: 'Lockout stops energy that moves or shocks. Heat stays. The tip can still burn, so she waits or uses the right gloves.',
            },
          ],
          record: 'In your own words: what is the difference between an interlock and a lockout?',
          after: 'Every shop has stories of people hurt by a machine that was off but not locked. Do not become one.',
        },
      },
      { say: 'Last, noise. Shops are loud. In the U.S., OSHA’s limit is 90 decibels over 8 hours, and every 5 dB louder halves the allowed time.' },
      {
        solve: {
          title: 'How long at 100 dB?',
          prompt: 'Under OSHA’s rule, 90 dBA is allowed for 8 hours, and every 5 dB more halves the time. How many hours a day is allowed at 100 dBA?',
          answer: 2,
          unit: 'hours',
          hints: [
            '100 dB is 10 dB over 90. How many 5 dB steps is that?',
            'Two steps: halve 8 hours twice.',
          ],
          solution: '100 − 90 = 10 dB = two 5 dB steps. 8 ÷ 2 ÷ 2 = 2 hours.',
          after: 'Two hours. From 85 dBA over a day, OSHA requires a hearing conservation program. Wear the plugs.',
        },
      },
      {
        check: {
          ask: 'Which is the strongest control for welding fumes in a shop?',
          replies: ['A dust mask for each welder', 'Fume extraction at the arc', 'A sign that says “ventilate”'],
          right: 1,
          why: 'Extraction is an engineering control: it removes fumes at the source for everyone. A sign is administrative; a respirator is PPE and needs fit testing.',
        },
      },
      {
        explain: {
          ask: 'Explain lockout/tagout to a new hire in your own words, and why the stop button is not enough.',
          look: ['isolate', 'lock', 'stored energy', 'verify'],
          model: 'Before you reach into a machine you shut it down, isolate every energy source, put your own lock and tag on it, release stored energy like air or springs, and try to start it to verify. A stop button can be bumped or overridden, so it is not lockout.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Use the strongest control that is practical: eliminate, substitute, engineer, administer, then PPE.',
      'Lockout/tagout: isolate every energy source, lock it, release stored energy and verify before you reach in.',
      'Robot cells keep people out with interlocks and scanners; service inside needs lockout.',
      'OSHA allows 90 dBA for 8 hours; every 5 dB more halves the time.',
    ],
    words: [
      { term: 'OSHA', means: 'The U.S. agency that sets and enforces workplace safety rules.' },
      { term: 'lockout/tagout', means: 'Isolating and locking a machine’s energy so it cannot start during service.' },
      { term: 'hierarchy of controls', means: 'Safety measures ranked from removing a hazard down to protective gear.' },
      { term: 'interlock', means: 'A switch that stops a machine when a guard or gate is opened.' },
      { term: 'PPE', means: 'Personal protective equipment: glasses, gloves, hearing protection and the like.' },
      { term: 'stored energy', means: 'Energy left in a machine after shutdown: air, springs, gravity, charge.' },
    ],
    homework: {
      deed: 'Measure the noise around you and write a safety card',
      how: 'Install the free NIOSH Sound Level Meter app (iOS) or a free sound meter app. Measure three loud things in your home, such as a vacuum or blender, from where you stand while using them. Work out OSHA’s allowed time for each. Then read OSHA’s lockout page and write the six lockout steps on an index card in your own words. Keep both. About 25 minutes.',
      link: 'https://www.osha.gov/control-hazardous-energy',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mfg301-12',
    title: 'On the job: finding the root cause of scrap',
    minutes: 14,
    goals: [
      'Rank defects with a Pareto chart to choose what to fix first',
      'Find a root cause with 5 Whys and a fishbone diagram',
      'Write a short corrective action report for a manager',
    ],
    steps: [
      {
        say: 'Last case of this unit. Your manager says scrap on the bracket line doubled last month. Find out why, fix it, and tell her in writing.',
        board: {
          title: 'MFG 301 · Lesson 12: Root cause',
          lines: [
            '1 Contain: keep bad parts from shipping',
            '2 Rank: which defect costs most? (Pareto)',
            '3 Find the root cause (5 Whys, fishbone)',
            '4 Fix it, verify it, report it',
          ],
        },
      },
      { say: 'Step one is always containment. Quarantine suspect parts and add a 100% check so nothing bad ships while you dig. Then you have time to think.' },
      {
        say: 'Next, rank the problems. A Pareto chart sorts defects from most to least. Usually a few causes make most of the scrap.',
        board: {
          title: 'Last month’s scrap: 100 brackets',
          lines: [
            'Burrs left on edges        48',
            'Oversize bore              30',
            'Scratches                  12',
            'Wrong thread                6',
            'Other                       4',
          ],
        },
      },
      {
        solve: {
          title: 'The vital few',
          prompt: 'Of 100 scrapped brackets, 48 had burrs and 30 had oversize bores. The rest were spread across three other defects. What percent of the scrap do the top two defects cause?',
          answer: 78,
          unit: '%',
          hints: [
            'Add the top two counts.',
            '48 + 30 = 78 out of 100.',
          ],
          solution: '48 + 30 = 78 of 100 scrapped parts, so 78%. Fix those two and most of the scrap goes away.',
          after: '78%. That is the Pareto idea: a few causes, most of the trouble.',
        },
      },
      { say: 'Count also matters by cost. A burr can be filed off; an oversize bore is scrap. Weigh each defect by what it costs, not just how often it happens.' },
      {
        check: {
          ask: 'Burrs are the most common defect but each costs $1 to rework. Oversize bores cost $22 each, all scrapped. Which costs more last month?',
          replies: ['Burrs: 48 × $1 = $48', 'Oversize bores: 30 × $22 = $660', 'They cost the same'],
          right: 1,
          why: 'Thirty bores at $22 is $660, against $48 for the burrs. Rank by cost as well as count before you pick what to fix first.',
        },
      },
      {
        say: 'Now find the cause of the oversize bores. A fishbone diagram lists possible causes in six groups, so you do not jump to the first idea.',
        board: {
          title: 'Fishbone: why oversize bores?',
          lines: [
            'Machine: spindle runout? Method: wrong offset?',
            'Material: harder batch? Measurement: gauge off?',
            'People: new operator? Environment: shop heat?',
            'Check each with data, not opinion',
          ],
        },
      },
      { say: 'Then ask why, again and again, until you reach something you can fix in the process. Five times is a guide, not a rule.' },
      { say: 'Data settled it. The bores were fine on first shift and the gauge checked true against a master ring. That ruled out machine and measurement.' },
      {
        say: 'Here is how the bore story went, one why at a time.',
        board: {
          title: '5 Whys',
          lines: [
            'Why oversize? The boring bar cut big on second shift.',
            'Why? Its offset had been changed by +0.03 mm.',
            'Why? The operator adjusted after one high reading.',
            'Why? No rule on when to adjust; no control chart.',
            'Root cause: no reaction plan. Fix: SPC + written rule.',
          ],
        },
      },
      { say: 'See lesson 10? Adjusting after one normal reading is acting on noise. The fix is a control chart and a written rule, not blaming the operator.' },
      { say: 'Blame is not a root cause. If one person could make the mistake, the next person can too. Fix the process so the mistake is hard to make.' },
      { say: 'Then verify. Track scrap for the next few weeks. If oversize bores drop to near zero, the fix worked. If not, you had the wrong cause.' },
      {
        say: 'Shops write this up as a corrective action report. Many use an 8D form. Your manager wants the short version in an email.',
        board: {
          title: 'The corrective action email',
          lines: [
            'Problem: what, how much, since when',
            'Containment: what you did to protect the customer',
            'Root cause, in one sentence',
            'Corrective action, and how you will verify it',
          ],
        },
      },
      {
        code: {
          title: 'Email your manager the corrective action',
          kind: 'write',
          prompt: 'Write a short email to your manager, Rosa, 5 to 8 sentences. Give the problem with numbers, the containment, the root cause and the fix, and how you will verify it worked.',
          starter: 'Rosa, the bores were bad because the operator messed up. I told him to be careful.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: 'Names the oversize bores', uses: 'bore' },
            { name: 'Says how parts were contained', uses: 'contain|quarantin|100%|sort', flags: 'i' },
            { name: 'Names the root cause', uses: 'root cause', flags: 'i' },
            { name: 'Says how the fix will be verified', uses: 'verif|track|monitor', flags: 'i' },
            { name: 'Does not blame a person', lacks: 'messed up|his fault|careless', flags: 'i' },
          ],
          hints: [
            'Lead with the problem and its numbers: 30 oversize bores, $660 of scrap last month.',
            'Then containment, then one sentence of root cause (no reaction plan), then the fix and how you will track it.',
          ],
          solution: 'Hi Rosa, last month 30 brackets were scrapped for oversize bores, about $660, mostly on second shift. To contain it, we quarantined the suspect parts and are checking 100% of bores until the fix is proven. The root cause was that we had no rule for when to adjust the boring bar, so an offset was changed after one normal high reading. We have started a control chart on the bore and a written reaction plan that says when to adjust. I will verify the fix by tracking bore scrap for the next four weeks and will report the numbers each Friday. Next I plan to look at the burrs, our most common defect.',
          review: 'Numbers first, containment named, one clear root cause in the process (not a person), a fix and a way to verify it. Short and plain.',
          after: 'Clear, blameless, and measurable. That email is how engineers earn their manager’s trust.',
        },
      },
      {
        check: {
          ask: 'After the fix, bore scrap stays the same for three weeks. What does that tell you?',
          replies: ['The root cause was wrong or incomplete: go back to the fishbone', 'The operator is not trying', 'Three weeks is too soon to ever tell'],
          right: 0,
          why: 'Verification tests your root cause. If the defect does not fall, you fixed the wrong thing. Go back to your list of causes and test the next one with data.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of solving a quality problem, and one reason “operator error” is not a root cause.',
          example: 'Contain, rank, find the root cause, fix and verify. If one person can make the mistake, so can the next, so fix the process.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Contain first, so no bad parts reach the customer while you dig.',
      'Rank defects by count and cost with a Pareto chart; fix the vital few.',
      'Use a fishbone and 5 Whys to reach a process cause, never just a person.',
      'Fix it, verify with data, and report it in a short, plain email.',
    ],
    words: [
      { term: 'containment', means: 'Quick action to stop bad parts reaching the customer while the cause is found.' },
      { term: 'Pareto chart', means: 'A bar chart of problems sorted from biggest to smallest.' },
      { term: 'fishbone diagram', means: 'A chart of possible causes grouped under machine, method, material, measurement, people and environment.' },
      { term: '5 Whys', means: 'Asking why again and again until you reach a cause you can fix.' },
      { term: 'root cause', means: 'The underlying reason a problem happens, which if fixed stops it coming back.' },
      { term: 'corrective action', means: 'A change that removes the root cause, with proof that it worked.' },
    ],
    homework: {
      deed: 'Run a root cause analysis on a real problem in your life',
      how: 'Pick a small problem that keeps coming back: being late, a printer that jams, a plant that dies. Log every time it happened in the last month you can recall, and sort the causes into a Pareto list. Draw a fishbone, then ask 5 Whys on the biggest one. Write a five-sentence corrective action note to yourself with how you will verify it. Keep the page. About 30 minutes.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mfg301-13',
    title: 'Your project: plan a part to be made',
    minutes: 13,
    goals: [
      'Choose one small real part and write down what it must do',
      'Make a dimensioned sketch with its critical features and tolerances',
      'Set the material, the quantities to quote and a plan for the next three lessons',
    ],
    steps: [
      {
        say: 'For four lessons you take one real part from idea to a costed plan for making it. It is yours, and it goes in your portfolio.',
        board: {
          title: 'MFG 301 · Your Project: Plan It',
          lines: [
            'One part, four lessons, yours to keep',
            '13 Plan: what it must do, a sketch, the numbers',
            '14 Do: model it, get real quotes',
            '15 Check and improve: DFM, re-quote',
            '16 Finish and show: process plan, portfolio page',
          ],
        },
      },
      { say: 'Pick something small you really need: a phone stand, a cable clip, a shelf bracket, a replacement knob, a mount for a bike light.' },
      { say: 'Keep it small, palm-sized, one piece, no moving parts. A simple part done well teaches more than a machine done halfway.' },
      { say: 'If it replaces a broken part, even better: you can measure the old one, and you know exactly how it failed.' },
      {
        say: 'Before any sketch, write what the part must do. That decides everything after it, from the material to the tolerances.',
        board: {
          title: 'Requirements first',
          lines: [
            'Function: what does it hold, fit or carry?',
            'Load and setting: weight, heat, outdoors, food?',
            'Fits with: which features mate with another part?',
            'Quantity: 1 for you, and what if 100 or 1,000?',
          ],
        },
      },
      { say: 'Our example all week: Leo needs a wall bracket to hold a 1.5 kg router. Two screw holes on a 60 mm spacing, a lip to hold the router.' },
      {
        check: {
          ask: 'Leo’s bracket has two screw holes on a 60 mm spacing to match wall anchors. Which feature most needs a tight tolerance?',
          replies: ['The rounded outer corners', 'The 60 mm spacing between the holes', 'The overall width of the bracket'],
          right: 1,
          why: 'The holes must line up with the anchors, so the spacing matters. The outline and corners just need to look right, so the general tolerance is fine.',
        },
      },
      {
        say: 'Next, a sketch. Paper and a ruler are fine. Draw it in two or three views and put on every size a shop would need.',
        board: {
          title: 'A good sketch',
          lines: [
            'Front, top and side views, or one clear 3D sketch',
            'Every size in mm, measured from a clear edge',
            'Circle the critical ones: those that must fit',
            'Note: material, finish, quantity',
          ],
        },
      },
      {
        lab: {
          title: 'Measure a real part for your sketch',
          at: 0,
          intro: 'Come to the demonstration table. Here is Leo’s old cracked bracket. We will measure it the right way before he redraws it.',
          steps: [
            {
              do: 'Zero the caliper and measure the thickness',
              see: 'You close the jaws, press zero, then measure the plate in three places: 6.02, 6.00 and 5.98 mm. It is 6 mm plate.',
            },
            {
              do: 'Measure the hole spacing',
              ask: 'The holes are 5.0 mm across. Outside edge to outside edge they measure 65.0 mm. What is the center-to-center spacing?',
              replies: ['60.0 mm', '65.0 mm', '70.0 mm'],
              right: 0,
              why: 'Each outer edge is one radius, 2.5 mm, past its center. 65.0 − 2.5 − 2.5 = 60.0 mm between centers. Measuring edge to edge and subtracting is easier than finding centers.',
            },
            {
              do: 'Look at the crack',
              see: 'The crack starts at the sharp inside corner where the lip meets the plate and runs toward the edge. Stress gathers at a sharp corner. The new design will get a radius there.',
            },
            {
              do: 'Write the sizes on the sketch',
              see: 'Plate 80 × 40 × 6 mm, lip 20 mm tall, two Ø5 mm holes 60 mm apart, circled as critical. A note: add a 3 mm inside radius at the lip.',
            },
          ],
          record: 'Write down one size you measured and how you made sure it was right.',
          after: 'Measure twice, from clear edges, and write the units. A sketch is only as good as its numbers.',
        },
      },
      { say: 'Pick a material from what you know: aluminum 6061 for strength and light weight, steel for stiffness and low cost.' },
      { say: 'For a printed part, a plastic like PETG or nylon. Think about the setting too: heat near a stove, sun outdoors, or contact with food.' },
      { say: 'Then estimate its mass. Volume times density. Aluminum is 2.70 grams per cubic centimeter, steel about 7.85. It is a quick check for weight and cost.' },
      {
        solve: {
          title: 'How heavy is the plate?',
          prompt: 'Leo’s bracket plate is 80 × 40 × 6 mm in aluminum 6061, density 2.70 g/cm³. Ignore the holes. What is its mass, in grams?',
          answer: 51.84,
          tolerance: 0.3,
          unit: 'g',
          hints: [
            'Volume = 80 × 40 × 6 = 19,200 mm³. There are 1,000 mm³ in a cm³.',
            '19.2 cm³ × 2.70 g/cm³.',
          ],
          solution: 'Volume = 80 × 40 × 6 = 19,200 mm³ = 19.2 cm³. Mass = 19.2 × 2.70 = 51.84 g, about 52 g.',
          after: 'About 52 grams. In steel it would weigh about 151 g.',
        },
      },
      {
        say: 'Last, choose what you will quote. Real quotes show how cost changes with process and quantity, so ask for three quantities.',
        board: {
          title: 'Your plan for the project',
          lines: [
            'Processes to quote: CNC machining and 3D printing',
            '  (and sheet metal, if your part is a bent plate)',
            'Quantities: 1, 10 and 100',
            'Material and finish chosen; critical sizes circled',
          ],
        },
      },
      { say: 'Next lesson you model the part in free CAD and upload it to online quoting services. They are free to use, and you buy nothing.' },
      {
        check: {
          ask: 'Why quote 1, 10 and 100 instead of only the 1 you need?',
          replies: ['To see how setup cost spreads out and where each process wins', 'Because shops will not quote one part', 'To get a discount on your one part'],
          right: 0,
          why: 'Comparing quantities shows the fixed cost of setup and tooling and the cost of each part, the break-even idea from lesson 4, with real numbers.',
        },
      },
      {
        note: {
          prompt: 'Write your part’s requirements: what it does, the load, what it fits, its critical sizes, material and the quantities you will quote.',
          example: 'Wall bracket for a 1.5 kg router. Two Ø5 holes 60 mm apart (critical). Aluminum 6061, 6 mm. Quote 1, 10, 100.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a small, one-piece part you really need, and write its requirements first.',
      'Sketch it with every size, circle the critical ones, and note material, finish and quantity.',
      'Mass = volume × density: a quick check on weight and cost.',
      'Plan to quote two or three processes at 1, 10 and 100 pieces.',
    ],
    words: [
      { term: 'requirements', means: 'What a part must do and the limits it must meet, written before design.' },
      { term: 'critical dimension', means: 'A size that must be held for the part to work or fit.' },
      { term: 'density', means: 'Mass per unit volume, such as 2.70 g/cm³ for aluminum.' },
      { term: 'stress concentration', means: 'Stress gathering at a sharp corner, hole or notch, where cracks start.' },
    ],
    homework: {
      deed: 'Write the requirements and a dimensioned sketch for your part',
      how: 'Choose one small part you need. Write half a page of requirements: function, load, what it fits, critical sizes, material and quantities to quote (1, 10, 100). Measure anything it must fit with a ruler or caliper. Draw a sketch on paper in two or three views with every size in mm and the critical ones circled. Photograph it and save. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mfg301-14',
    title: 'Your project: model it and get real quotes',
    minutes: 14,
    goals: [
      'Model your part in free CAD and export a STEP file',
      'Get instant quotes for two processes at three quantities',
      'Pull setup cost and part cost out of the quotes',
    ],
    steps: [
      {
        say: 'Today you build the part in CAD and ask real suppliers what it would cost. You buy nothing. The prices are the data.',
        board: {
          title: 'MFG 301 · Your Project: Do It',
          lines: [
            'Model the part from your sketch',
            'Export STEP (for machining) and STL (for printing)',
            'Upload to two instant-quote services',
            'Record every price in one table',
          ],
        },
      },
      { say: 'Free CAD works fine. Onshape has a free plan that runs in a browser; its documents are public. Fusion offers a free personal-use license.' },
      {
        say: 'Model it the way it will be made. Start with the plate as a box, cut the holes, add the lip, then round the edges last.',
        board: {
          title: 'Modeling tips',
          lines: [
            'Sketch on a plane, fully dimensioned, then extrude',
            'Use your sketch’s sizes exactly; check units are mm',
            'Holes with the hole tool, so they read as holes',
            'Fillets and chamfers last',
          ],
        },
      },
      { say: 'Check the model against your paper sketch, size by size, before you upload. A wrong unit, inches for millimeters, is the classic mistake.' },
      {
        check: {
          ask: 'You upload your bracket and the quote shows it as 2 m long. What most likely happened?',
          replies: ['The file was read in inches instead of mm, so it is 25.4 times too big', 'The service is wrong', 'Your sketch was wrong'],
          right: 0,
          why: 'An 80 mm part read as 80 inches is about 2 m. Check the unit setting on export and on upload. Most services let you pick the unit.',
        },
      },
      { say: 'Export two files. A STEP file keeps exact geometry, which machining needs. An STL is a mesh of triangles, which is what printers use.' },
      { say: 'If your part is a bent plate, a sheet-metal service wants a flat pattern or a sheet-metal model. Most CAD tools make one for you.' },
      {
        say: 'Now quote. Several online services give instant quotes from a file, such as Xometry, Protolabs, SendCutSend and Craftcloud. Most need a free account.',
        board: {
          title: 'Getting a quote',
          lines: [
            'Upload the file; set material and finish',
            'Set the quantity: 1, then 10, then 100',
            'Note the tolerance and lead time it assumes',
            'Read the DFM warnings it shows',
            'Stop before checkout: you are only collecting data',
          ],
        },
      },
      { say: 'Many quoting pages flag DFM problems: a wall too thin, a corner too sharp, a hole too deep. Screenshot every warning; you will fix them next time.' },
      { say: 'Keep the conditions the same across quotes: same material, finish and lead time. Otherwise you compare apples and oranges.' },
      { say: 'Quotes change from day to day with demand. Write the date beside each one, so you know what you compared later.' },
      {
        say: 'Put every number in one table. Leo’s first quotes look like this.',
        board: {
          title: 'Leo’s quotes (each part, standard lead time)',
          lines: [
            'Qty       CNC aluminum     3D print (nylon SLS)',
            '1         $90.00           $38.00',
            '10        $36.00           $31.00',
            '100       $14.50           $24.00',
          ],
        },
      },
      { say: 'Look at the shape of the numbers. CNC falls fast with quantity: setup is spread out. Printing barely falls: there is little setup to spread.' },
      {
        solve: {
          title: 'Pull the setup out of a quote',
          prompt: 'One CNC bracket costs $90 in total. Ten cost $360 in total. Assume total = setup + quantity × cost per part. What is the cost per part, in dollars?',
          answer: 30,
          unit: 'dollars',
          hints: [
            'The extra nine parts add 360 − 90 = $270.',
            'Each part then costs 270 ÷ 9. Setup is what is left of the $90.',
          ],
          solution: 'Nine more parts add $360 − $90 = $270, so each part costs 270 ÷ 9 = $30. Setup = 90 − 30 = $60.',
          after: 'About $30 a part and $60 of setup. Real quotes are rougher than this model, but it shows where the money goes.',
        },
      },
      {
        lab: {
          title: 'Gus reads a real quote with you',
          at: 2,
          intro: 'Bring your quote over to the machining center. Gus will tell you what a shop sees in it.',
          steps: [
            {
              do: 'Show Gus the CNC quote',
              see: 'He points at the line “standard tolerance: ±0.13 mm.” He says: “That is what they will hold unless you put a tighter tolerance on the drawing and pay for it.”',
            },
            {
              do: 'Ask about the DFM warning',
              ask: 'The quote warns: “sharp internal corner at lip, min radius 1.5 mm.” What does Gus suggest?',
              replies: ['Add a radius of at least 1.5 mm, better 3 mm', 'Ignore it: they will find a way', 'Make the corner sharper'],
              right: 0,
              why: 'A round cutter leaves its own radius. A bigger radius lets a bigger, stiffer, faster tool cut it, and a radius there also fixes the stress point where the old bracket cracked.',
            },
            {
              do: 'Ask why 100 parts cost so much less',
              see: 'Gus: “Programming, fixturing and the first-part check are the same for one part or a hundred. At a hundred, that cost is a small slice of each part.”',
            },
          ],
          record: 'Write the standard tolerance your quote assumed, and the one DFM warning you will fix next lesson.',
          after: 'A quote is a conversation. Read every line of it, and it teaches you what the shop cares about.',
        },
      },
      {
        check: {
          ask: 'Printing costs $38 for one bracket and $24 each for 100. CNC costs $90 for one and $14.50 each for 100. Which is cheaper at each quantity?',
          replies: ['Printing at 1, CNC at 100', 'CNC at both', 'Printing at both'],
          right: 0,
          why: 'At one part printing wins, $38 to $90, with no setup to pay. At 100, CNC wins, $14.50 to $24, since its setup is spread over all of them.',
        },
      },
      {
        explain: {
          ask: 'Explain what your quotes taught you about how cost changes with process and quantity.',
          look: ['setup', 'quantity', 'per part', 'process'],
          model: 'CNC has a setup cost that is the same for one part or a hundred, so its price per part falls fast as quantity grows. Printing has little setup, so its price barely falls. Printing wins for one or a few; machining wins as the quantity rises.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Model the part as it will be made; check every size and the units before upload.',
      'STEP keeps exact geometry for machining; STL is a mesh for printing.',
      'Quote two processes at 1, 10 and 100 under the same conditions, and stop before checkout.',
      'Total = setup + quantity × cost per part; two quantities let you find both.',
    ],
    words: [
      { term: 'CAD', means: 'Computer-aided design: software to model parts in 3D.' },
      { term: 'STEP file', means: 'A standard CAD file that keeps a part’s exact geometry.' },
      { term: 'STL file', means: 'A mesh of triangles describing a surface, used for 3D printing.' },
      { term: 'instant quote', means: 'An online price computed from an uploaded CAD file.' },
      { term: 'general tolerance', means: 'The tolerance that applies to every size not given its own.' },
    ],
    homework: {
      deed: 'Model your part and collect six real quotes into one table',
      how: 'Model your part in Onshape (free plan) or Fusion (free personal use). Export STEP and STL. Upload to two instant-quote services and price two processes at 1, 10 and 100 pieces, same material and lead time. Do not order. Save a table of all six prices and screenshots of every DFM warning. About 45 minutes.',
      link: 'https://www.onshape.com/en/products/free',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mfg301-15',
    title: 'Your project: check and improve the design',
    minutes: 13,
    goals: [
      'Check the model against its requirements and the quote’s DFM warnings',
      'Make design changes that lower cost without hurting function',
      'Re-quote and measure the saving in percent',
    ],
    steps: [
      {
        say: 'Today you check your part and make it better and cheaper. Then you prove it with a second round of quotes.',
        board: {
          title: 'MFG 301 · Your Project: Check and Improve',
          lines: [
            'Check: does it meet every requirement?',
            'Improve: fix every DFM warning',
            'Ask: which tolerances can loosen?',
            'Re-quote the same way and compare',
          ],
        },
      },
      { say: 'Start with function. Read each requirement from lesson 13 and check the model meets it. A cheap part that does not work is not cheaper.' },
      { say: 'Use the DFM checklist you wrote in lesson 8. Corners, pockets, walls, holes near edges, tolerances. Go line by line.' },
      {
        say: 'Here is what Leo found on his bracket.',
        board: {
          title: 'Leo’s review',
          lines: [
            'Sharp inside corner at the lip: add a 3 mm radius',
            'Plate 6 mm thick: 4 mm is plenty for 1.5 kg',
            'Tolerance ±0.05 on everything: only the hole spacing',
            'Holes 3 mm from the edge: move to 6 mm',
          ],
        },
      },
      { say: 'Each change has a reason. The radius strengthens the corner and lets a bigger tool cut. Thinner plate means less material and less cutting.' },
      { say: 'Loosening tolerance on all but the hole spacing saves inspection time. Moving holes away from the edge keeps the edge from tearing out under load.' },
      {
        check: {
          ask: 'Leo wants to thin the plate from 6 mm to 4 mm. What should he do before he trusts it?',
          replies: ['Check it can still carry the load, by a quick calculation or a test', 'Nothing: thinner is always fine', 'Ask the quote site'],
          right: 0,
          why: 'Cutting cost by cutting strength is not an improvement. A simple bending check, or a printed test part loaded with the router’s weight, shows it still works.',
        },
      },
      { say: 'A quick test is fair here. Print one cheap test bracket, or cut a cardboard mock-up, and check the fit against the real router and anchors.' },
      {
        say: 'Keep a revision log as you go. Every change gets a line, so you and anyone after you can see why the part is the way it is.',
        board: {
          title: 'Revision log',
          lines: [
            'Rev A  first model                       date',
            'Rev B  3 mm lip radius: crack and tool size',
            'Rev B  plate 6 → 4 mm: load check passed',
            'Rev B  lip 20 → 30 mm: test part rocked',
          ],
        },
      },
      {
        lab: {
          title: 'Fit-check a printed test part',
          at: 0,
          intro: 'Come to the demonstration table. Leo printed a cheap test bracket overnight. Let us check it before he pays for metal.',
          steps: [
            {
              do: 'Hold the bracket against the wall anchors',
              see: 'Both screws drop straight into the anchors. The hole spacing is right: 60 mm on both. The critical size works.',
            },
            {
              do: 'Set the router on the lip',
              ask: 'The router sits on the lip but rocks forward slightly. The lip is 20 mm tall. What is the simplest fix?',
              replies: ['Make the lip taller, about 30 mm, so it holds the router’s base', 'Tighten every tolerance', 'Switch to steel'],
              right: 0,
              why: 'The fit problem is geometry, not precision or material. A taller lip catches more of the router’s base. A test part found it for under a dollar of plastic.',
            },
            {
              do: 'Change the model and re-check',
              see: 'Leo changes the lip to 30 mm in CAD, checks the sizes again, and re-exports STEP and STL. He writes the change and its reason in his log as revision B.',
            },
          ],
          record: 'Write one thing a test part could check on your own design that a quote cannot.',
          after: 'A test part is cheap. A wrong batch of metal parts is not. Prototype early.',
        },
      },
      {
        say: 'Now re-quote. Same services, same material, same lead time, same quantities. Only the design has changed, so the price change is yours.',
        board: {
          title: 'Leo’s re-quote, CNC at 10 pieces',
          lines: [
            'Rev A: $36.00 each',
            'Rev B: $27.00 each',
            'Saving: $9.00 each',
            'Percent saving = 9 ÷ 36 = 25%',
          ],
        },
      },
      {
        solve: {
          title: 'Percent saving',
          prompt: 'At 100 pieces, rev A was quoted at $14.50 each and rev B at $11.60 each. What is the percent saving?',
          answer: 20,
          unit: '%',
          hints: [
            'The saving is 14.50 − 11.60.',
            '2.90 ÷ 14.50, times 100.',
          ],
          solution: 'Saving = 14.50 − 11.60 = $2.90. Percent = 2.90 ÷ 14.50 × 100 = 20%.',
          after: '20% at 100 pieces. Divide by the old price, always.',
        },
      },
      { say: 'Write down which change saved what, where you can. Re-quoting one change at a time tells you which ones really mattered.' },
      { say: 'A common surprise: loosening tolerances may save less than you hope on instant quotes. The site already assumed a standard tolerance.' },
      { say: 'Geometry changes, like bigger corner radii, fewer setups and less material removed, often save more.' },
      {
        check: {
          ask: 'Leo’s saving is 25%. To be fair, what must have stayed the same between the two quotes?',
          replies: ['Material, finish, quantity and lead time', 'Only the material', 'Nothing: any two quotes compare'],
          right: 0,
          why: 'If lead time or finish changed too, part of the saving would come from that, not the design. Change one thing, keep the rest equal.',
        },
      },
      {
        note: {
          prompt: 'List each change you made to your part, its reason, and the saving it gave if you know it.',
          example: 'Added 3 mm lip radius (stronger, bigger tool). Plate 6 to 4 mm (less metal). Tolerance only on hole spacing. Saved 25% at 10.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check function first: every requirement still met.',
      'Fix the DFM warnings and loosen tolerances that do not matter to the function.',
      'Prototype cheaply to catch fit problems before paying for real parts.',
      'Re-quote with everything else equal; percent saving = saving ÷ old price.',
    ],
    words: [
      { term: 'design review', means: 'A careful check of a design against its requirements and how it will be made.' },
      { term: 'prototype', means: 'An early test version of a part, used to check fit and function.' },
      { term: 'mock-up', means: 'A rough model, often cardboard or a quick print, to check size and fit.' },
      { term: 'revision log', means: 'A list of each design change, its reason and its date.' },
    ],
    homework: {
      deed: 'Improve your part and re-quote it: show the saving',
      how: 'Review your model against your requirements and lesson 8’s checklist. Make at least two changes, each with a written reason, and save it as rev B. If you can, check the fit with a cardboard mock-up. Re-quote rev B on the same services with the same material, finish, lead time and quantities. Do not order. Save a before-and-after table with the percent saving. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mfg301-16',
    title: 'Your project: the process plan and showing your work',
    minutes: 14,
    goals: [
      'Write a one-page process plan: process, steps, inspection and cost',
      'Describe the project for a résumé, a portfolio and an interview',
      'Choose what to learn next in manufacturing',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the project as a working engineer would: a process plan anyone could follow, and a page that shows it off.',
        board: {
          title: 'MFG 301 · Your Project: Finish and Show',
          lines: [
            'A one-page process plan',
            'A portfolio page: before, after, the numbers',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'First, choose. You have real quotes for two processes at three quantities. Find where they cross, as in lesson 4, and pick for each quantity.' },
      {
        solve: {
          title: 'Where CNC starts to win',
          prompt: 'Printing costs $38 a part with no setup. CNC costs $60 setup plus $30 a part. What is the smallest whole number of parts at which CNC is cheaper in total?',
          answer: 8,
          unit: 'parts',
          hints: [
            'Set them equal: 38N = 60 + 30N.',
            '8N = 60, so N = 7.5. Which whole number is the first above that?',
          ],
          solution: '38N = 60 + 30N gives 8N = 60, N = 7.5. At 7 parts printing is cheaper ($266 vs $270). At 8, CNC is cheaper ($300 vs $304). So 8 parts.',
          after: '8 parts. Below that, print; from 8 up, machine it.',
        },
      },
      {
        say: 'Now the process plan, sometimes called a routing or an operations sheet. It lists every step in order, so a shop could make the part from it.',
        board: {
          title: 'Process plan: Leo’s bracket, rev B, qty 10',
          lines: [
            'Op 10 Saw 6061-T6 block to an 85 × 45 × 35 mm blank',
            'Op 20 CNC mill: outline, lip, holes (setup 1)',
            'Op 30 Deburr all edges',
            'Op 40 Inspect: hole spacing 60 ± 0.05, all else ±0.13',
            'Op 50 Clear anodize (vendor), pack',
          ],
        },
      },
      { say: 'Ops are numbered by tens so a step can be added later, Op 25, without renumbering. That is how real routings are written.' },
      { say: 'Add the inspection plan, from lesson 10: which sizes you check, with what tool, how often. Then the cost summary from your quotes.' },
      {
        check: {
          ask: 'Why does a process plan number its operations 10, 20, 30 rather than 1, 2, 3?',
          replies: ['So a new step can be inserted later without renumbering everything', 'Because machines count in tens', 'To make the part look more complex'],
          right: 0,
          why: 'If a step is added between 20 and 30, it becomes Op 25. Every other reference to the plan, in travelers and reports, stays correct.',
        },
      },
      {
        say: 'Next, the portfolio page. One page, mostly pictures and numbers. Someone hiring should get it in thirty seconds.',
        board: {
          title: 'Your portfolio page',
          lines: [
            'The problem: what the part does, in one line',
            'Pictures: sketch, model rev A and rev B, test part',
            'Numbers: quotes, the saving, the break-even',
            'What you would do next',
          ],
        },
      },
      { say: 'Put it where people can see it: a PDF, a page on a free portfolio site, or a public Onshape document with a link. Leave out anything private.' },
      { say: 'Credit honestly. If a friend printed your test part or a shop gave advice, say so. Employers trust a clear account of what you did yourself.' },
      {
        say: 'For a résumé, one line: an action, what you did, and a number.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Weak: “Did a manufacturing project.”',
            'Strong: “Designed and costed an aluminum bracket;',
            '  DFM changes cut the CNC quote 25% at 10 pieces.”',
            'In an interview: situation, task, action, result',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the need, what you did, what you found, and what you would change. Bring the page.' },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: 'Write a project summary for your portfolio page, 4 to 7 sentences. Say what the part does, the processes you quoted, the change you made and the saving, and the process you would choose.',
          starter: 'I made a bracket. It was fun and I learned a lot.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Names a process you quoted', uses: 'CNC|machin|print|sheet metal|mold', flags: 'i' },
            { name: 'Gives a saving in percent', uses: '\\d+\\s?%|\\d+ percent' },
            { name: 'Names a design change', uses: 'radius|thick|toleranc|wall|corner|hole', flags: 'i' },
            { name: 'Says which process you would choose', uses: 'choose|chose|pick|would (use|machine|print)', flags: 'i' },
          ],
          hints: [
            'Start with the part and what it does, then the two processes and quantities you quoted.',
            'Then the changes, the percent saving, and which process you would choose at which quantity.',
          ],
          solution: 'I designed a wall bracket to hold a 1.5 kg router, and quoted it for CNC machining in aluminum and SLS printing in nylon at 1, 10 and 100 pieces. A printed test part showed the lip was too short, so I raised it to 30 mm. I also added a 3 mm inside corner radius, thinned the plate from 6 to 4 mm, and kept a tight tolerance only on the hole spacing. Those changes cut the CNC quote by 25% at 10 pieces. For fewer than 8 brackets I would choose printing, and from 8 pieces up I would machine them.',
          review: 'The part and its job, the processes and quantities, a real design change with its reason, a number for the saving, and a clear choice.',
          after: 'That paragraph, with the pictures, is a portfolio piece an employer can read in thirty seconds.',
        },
      },
      { say: 'What next? MFG 302 takes you into CNC programming and factory automation. MFG 303 goes deeper into DFM and measurement.' },
      { say: 'In the U.S., credentials help too: SME offers manufacturing technologist and engineer certifications, NIMS covers machining, AWS covers welding.' },
      {
        check: {
          ask: 'Which résumé line is strongest for this project?',
          replies: ['“Designed and costed a bracket; DFM changes cut the CNC quote 25%.”', '“Worked on a manufacturing project.”', '“Very interested in manufacturing.”'],
          right: 0,
          why: 'It has an action, a real thing you made, and a number. The others say nothing an employer can check or ask about.',
        },
      },
      {
        explain: {
          ask: 'Tell the story of your project in your own words, as you would in an interview.',
          look: ['requirement', 'quote', 'change', 'saving'],
          model: 'I needed a bracket for my router. I wrote its requirements, sketched it, modeled it and got real quotes for machining and printing. The quote flagged a sharp corner, and a test print showed a short lip, so I fixed both and re-quoted. The CNC price fell 25%, and I chose printing below eight and machining from eight up.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a process per quantity from your real quotes and their break-even.',
      'A process plan lists numbered operations, inspection and cost so a shop could make the part.',
      'Show the project on one page: pictures, numbers, and what you would do next.',
      'On a résumé: an action, the thing made, and a number.',
    ],
    words: [
      { term: 'process plan', means: 'A list of every operation, in order, to make a part, with inspection and cost.' },
      { term: 'routing', means: 'Another name for a process plan: the path a part takes through the shop.' },
      { term: 'operation', means: 'One numbered step of a process plan, such as Op 20 Mill.' },
      { term: 'portfolio', means: 'A collection of your work that shows what you can do.' },
    ],
    homework: {
      deed: 'Finish your process plan and portfolio page, and share it',
      how: 'Write a one-page process plan for your part: numbered operations, the inspection plan and the cost at 1, 10 and 100 with your break-even. Make a one-page portfolio summary: sketch, rev A and rev B models, the quote table and saving, and a résumé line. Save both as PDFs and send them to one person, a teacher, a mentor or a friend in the trade, for feedback. About 45 minutes.',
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
  {
    ask: 'A die costs $30,000 and each die-cast part then costs $2.00 to make. What is the cost per part for a run of 6,000?',
    replies: ['$2.00', '$7.00', '$5.00', '$32.00'],
    right: 1,
    why: 'Tooling per part = 30,000 ÷ 6,000 = $5.00. Add the $2.00 to make each one: $7.00. Always spread the tooling over the quantity.',
  },
  {
    ask: 'A hole is 16.000 to 16.018 mm and a shaft is 15.984 to 15.994 mm. What are the smallest and largest clearances?',
    replies: ['0.016 and 0.024 mm', '0 and 0.018 mm', '0.010 and 0.018 mm', '0.006 and 0.034 mm'],
    right: 3,
    why: 'Smallest: smallest hole minus biggest shaft, 16.000 − 15.994 = 0.006. Largest: biggest hole minus smallest shaft, 16.018 − 15.984 = 0.034 mm.',
  },
  {
    ask: 'You turn a 40 mm bar at a cutting speed of 120 m/min. Using N = 1000V ÷ (πD), the spindle speed is closest to:',
    replies: ['955 rpm', '3 rpm', '4,800 rpm', '96 rpm'],
    right: 0,
    why: 'N = 120,000 ÷ (π × 40) = 120,000 ÷ 125.7 ≈ 955 rpm. Leaving out the 1000 gives about 1, a sure sign of a unit slip.',
  },
  {
    ask: 'A drawing asks for a milled pocket with sharp inside corners. Why is that a design-for-manufacturing mistake?',
    replies: ['Sharp corners make the part heavier', 'Pockets must always be round', 'A round end mill always leaves a radius at least as big as its own', 'Aluminum cannot be milled'],
    right: 2,
    why: 'A spinning cutter is round, so it leaves its own radius in an inside corner. Draw a radius a little larger than a standard cutter, or pay for slow extra work.',
  },
  {
    ask: 'A customer’s drawing is rev C but the model sent with it is rev B. What should you do before quoting?',
    replies: ['Quote the drawing, since it is newer', 'Confirm with the customer which revision is current', 'Quote both and let them choose later', 'Quote the model, since machines use it'],
    right: 1,
    why: 'Quoting the wrong revision can lead to wrong parts and a dispute. A short email to confirm the revision costs nothing and protects both sides.',
  },
  {
    ask: 'A spec is 10.00 ± 0.03 mm. A process has a mean of 10.01 mm and σ = 0.005 mm. What is its Cpk?',
    replies: ['2.67', '2.00', '1.00', '1.33'],
    right: 3,
    why: 'The nearer limit is 10.03: (10.03 − 10.01) ÷ (3 × 0.005) = 0.02 ÷ 0.015 = 1.33. The lower side, 0.04 ÷ 0.015 = 2.67, is not the one that counts.',
  },
  {
    ask: 'A machine has stopped from a guard interlock. A technician must reach inside to change a tool. What must happen first?',
    replies: ['Nothing more: the interlock stopped it', 'Press the stop button as well', 'Lock out every energy source, release stored energy and verify it will not start', 'Wear thicker gloves'],
    right: 2,
    why: 'An interlock guards normal running. Service work needs lockout/tagout: isolate, lock and tag, release stored energy, then try to start it to verify.',
  },
  {
    ask: 'Under OSHA’s noise rule, 90 dBA is allowed for 8 hours, halving every 5 dB. How long is allowed at 95 dBA?',
    replies: ['4 hours', '2 hours', '6 hours', '1 hour'],
    right: 0,
    why: '95 is one 5 dB step above 90, so the time halves once: 8 ÷ 2 = 4 hours.',
  },
  {
    ask: 'After an oversize-bore problem, an engineer writes “root cause: operator error.” Why is that weak?',
    replies: ['Operators are never wrong', 'If one person could make the mistake, the next can too: the process cause is still unfixed', 'Root causes must name a machine', 'Reports may not mention people'],
    right: 1,
    why: 'Blame is not a root cause. Ask why the mistake was possible, such as no rule on when to adjust, and fix the process so it is hard to repeat.',
  },
  {
    ask: 'Printing costs $20 a part with no setup. CNC costs $100 setup plus $12 a part. From what quantity is CNC cheaper in total?',
    replies: ['5 parts', '8 parts', '20 parts', '13 parts'],
    right: 3,
    why: '20N = 100 + 12N gives N = 12.5. At 12 parts printing is cheaper ($240 vs $244); at 13 CNC wins ($256 vs $260). So from 13 parts.',
  },
];
