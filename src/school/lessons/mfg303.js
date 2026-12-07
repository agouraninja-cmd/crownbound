// MFG 303 — Design for Manufacturing & Metrology. Professor Hiroshi Tanigawa, the
// Servo Shop (the Proving Works). Design for manufacture and assembly, GD&T
// (the language of the feature control frame), jigs, fixtures and tooling, and
// inspection: gauges, CMMs and measurement error. Its stations: 0 the
// demonstration table (the plate and the dial indicator; the gauge blocks and
// calipers), 1 the robot arm bench, 2 the machining center (Gus: how a part is
// held). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'mfg303-1',
    title: 'Design for manufacture and assembly',
    minutes: 13,
    goals: [
      'Redesign a feature so a process can make it more cheaply',
      'Apply the three questions that find parts you can merge',
      'Compute a design-for-assembly efficiency',
    ],
    steps: [
      {
        say: 'Welcome back to the Servo Shop. This class is about the part before it is made, and after. A drawing can be perfect and still be expensive.',
        board: {
          title: 'MFG 303 · Lesson 1: DFM and DFA',
          lines: [
            'DFM: design so the process makes it easily',
            'DFA: design so people and robots assemble it easily',
            'Fewer parts, simpler features, looser tolerances',
            'Most of a product’s cost is set at the drawing board',
          ],
        },
      },
      { say: 'Here is one from my drawer of broken gears. It cracked at a sharp inside corner. The drawing called for a square one, which a round cutter cannot cut.' },
      { say: 'Design for manufacture means thinking like the process. Ask what it finds easy, and draw that. The rules change; the question does not.' },
      {
        say: 'A few rules help nearly everywhere. Use standard sizes, keep shapes simple, and make tolerances as loose as the function allows.',
        board: {
          title: 'Rules that help everywhere',
          lines: [
            'Standard stock, drill sizes and fasteners',
            'Simple shapes; fewer setups',
            'Loosest tolerance that still works',
            'Generous radii on inside corners',
            'Uniform wall thickness (casting and molding)',
          ],
        },
      },
      { say: 'Machining: a rotating cutter is round, so an inside corner always has a radius. Draw one a bit bigger than the cutter and it cuts in one smooth pass.' },
      { say: 'Deep, narrow pockets need long, thin cutters that bend. Use standard drill sizes. A thread should stop short of the bottom of a blind hole.' },
      { say: 'For castings and molded parts, remember last class: even walls, draft angles, radii, and ribs rather than thick lumps.' },
      { say: 'Now assembly. Every part must be picked up, turned the right way, put in place and fastened. Each step costs time and lets a mistake in.' },
      {
        say: 'The cheapest part to assemble is the one that is not there. Boothroyd and Dewhurst gave designers three questions to find parts that could be merged.',
        board: {
          title: 'Is this part needed? (three questions)',
          lines: [
            '1. Does it move relative to its neighbors?',
            '2. Must it be a different material from them?',
            '3. Must it be separate so the product can be assembled',
            '   or taken apart for service?',
            'If all three answers are no, merge it with a neighbor.',
          ],
        },
      },
      {
        check: {
          ask: 'A plastic cover has two small plastic brackets screwed to it. Same material, nothing moves, no service needed. What do the questions say?',
          replies: ['Keep them: screws are cheap', 'Mold the brackets into the cover as one part', 'Make the brackets steel'],
          right: 1,
          why: 'All three answers are no, so there is no reason for separate parts. One molded piece removes the brackets, the screws, the picking and the fastening.',
        },
      },
      {
        say: 'They also scored it. Ideal assembly takes about 3 seconds a part, so efficiency is 3 times the minimum parts, divided by the actual time.',
        board: {
          title: 'Design-for-assembly efficiency',
          lines: [
            'Efficiency = 3 × N_min ÷ T',
            'N_min: fewest parts that meet the three questions',
            'T: total assembly time in seconds',
            'Example: N_min = 5, T = 60 s',
            'Efficiency = 3 × 5 ÷ 60 = 0.25, or 25%',
          ],
        },
      },
      { say: 'More help for assembly: chamfers that guide parts in, parts either symmetric or clearly not, and everything going in from one direction.' },
      { say: 'Snap fits can replace screws. And poka-yoke, mistake-proofing, makes a wrong assembly impossible: a notch, an offset hole, a one-way pin.' },
      {
        check: {
          ask: 'A connector can be plugged in upside down and burns out the board. Which fix follows design for assembly?',
          replies: ['Add a warning label', 'Make the connector keyed, so it only fits one way', 'Train the assemblers'],
          right: 1,
          why: 'Warnings and training rely on people never slipping. A keyed connector is poka-yoke: the wrong way simply does not fit.',
        },
      },
      {
        say: 'One warning. Merging parts can make one part so complex that its tooling costs more. Always compare the total cost, not just the part count.',
      },
      {
        solve: {
          title: 'Assembly efficiency after a redesign',
          prompt: 'A product was redesigned to 7 parts and takes 35 s to assemble. The fewest parts that pass the three questions is still 5. What is the design efficiency, in percent? Use `3 × N_min ÷ T`.',
          answer: 42.9,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.429', '43'],
          hints: [
            'Efficiency = 3 × 5 ÷ 35.',
            '15 ÷ 35 = 0.4286. Turn it into a percent.',
          ],
          solution: 'Efficiency = 3 × N_min ÷ T = 3 × 5 ÷ 35 = 15 ÷ 35 = 0.4286, or about 42.9%. Before the redesign (12 parts, 60 s) it was 25%.',
          after: 'About 43%, up from 25%. Still room: two parts above the minimum.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why fewer parts usually make a product cheaper, and when they might not.',
          look: ['assembly', 'tooling', 'cost', 'complex'],
          model: 'Each part has to be made, handled, put in place and fastened, so fewer parts save assembly time and mistakes. But merging parts can make one complicated part with costly tooling, so compare the total cost.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Design for manufacture means drawing what the process finds easy: standard sizes, simple shapes, radii, even walls, loose tolerances.',
      'Design for assembly cuts parts and steps. If a part does not move, need another material or need to be separate, merge it.',
      'Efficiency = 3 × N_min ÷ T measures how close an assembly is to ideal.',
      'Poka-yoke makes the wrong assembly impossible. Always compare total cost, not part count.',
    ],
    words: [
      { term: 'DFM', means: 'Design for manufacture: drawing parts the process can make easily.' },
      { term: 'DFA', means: 'Design for assembly: designing so it goes together easily.' },
      { term: 'poka-yoke', means: 'Mistake-proofing: a design that cannot be assembled wrong.' },
      { term: 'snap fit', means: 'A joint made by a flexing tab that clicks into place.' },
      { term: 'chamfer', means: 'A beveled edge that helps one part slide into another.' },
      { term: 'N_min', means: 'The fewest parts a design needs, found by the three questions.' },
    ],
    homework: {
      deed: 'Take apart a cheap device and count its parts',
      how: 'Pick a broken or unwanted small device: a pen, a stapler, a toy. Take it apart carefully and count the parts. For each, answer the three questions. Estimate how many parts the product really needs, and sketch one way to merge two parts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'mfg303-2',
    title: 'GD&T: dimensioning a part for its job',
    minutes: 14,
    goals: [
      'Read a feature control frame: symbol, tolerance and datums',
      'Name the families of GD&T symbols and what each controls',
      'Compute the bonus tolerance at maximum material condition',
    ],
    steps: [
      {
        say: 'A plus-minus tolerance says how big a feature may be. It does not say how flat it must be, or how square, or measured from where. GD&T does.',
        board: {
          title: 'MFG 303 · Lesson 2: GD&T',
          lines: [
            'Geometric dimensioning and tolerancing',
            'A symbolic language: ASME Y14.5 (U.S.), ISO elsewhere',
            'The feature control frame',
            'Datums, families, position and bonus tolerance',
          ],
        },
      },
      { say: 'Plus-minus has two problems. It measures from nowhere in particular, and on a hole’s position it allows a square of error, not a round one.' },
      { say: 'GD&T is a language for what a part has to do. The drawing says which surfaces matter, what they must be like and what they are measured from.' },
      {
        say: 'Everything is written in a box called the feature control frame. It reads left to right: the symbol, the tolerance, then the datums.',
        board: {
          title: 'Feature control frame',
          lines: [
            '| symbol | tolerance | datum A | datum B | datum C |',
            'Position  | ⌀0.10 (M) | A | B | C',
            '“Position of this hole: within a ⌀0.10 zone, at MMC,',
            ' measured from datums A, then B, then C.”',
          ],
        },
      },
      {
        say: 'A datum is a real surface of the part, named by a letter. The part is held against the datums in order, to say what is measured from where.',
      },
      { say: 'Datum A, the primary, is a flat face on three points. B, the secondary, touches at two. C, the tertiary, at one. Remember this for lesson three.' },
      {
        say: 'GD&T symbols come in families, by what they control. Form symbols do not need datums, since they look only at the feature itself.',
        board: {
          title: 'Families of symbols',
          lines: [
            'Form: flatness, straightness, circularity, cylindricity',
            'Orientation: perpendicularity, parallelism, angularity',
            'Location: position',
            'Profile: the shape of a surface or line',
            'Runout: wobble when the part turns on an axis',
          ],
        },
      },
      { say: 'A flatness tolerance of 0.02 means the whole surface must lie between two parallel planes 0.02 apart. The plane may tilt. It just may not be wavy.' },
      { say: 'Position works from basic dimensions, numbers in a box with no tolerance. They give the perfect location. The tolerance zone is a circle around it.' },
      {
        say: 'Why round? Plus or minus 0.10 in X and Y makes a square zone, 0.20 on a side. A hole in its corner is 0.14 off, farther than one mid-side.',
        board: {
          title: 'Square zone versus round zone',
          lines: [
            '± 0.10 in X and Y: a 0.20 × 0.20 square zone',
            'Corner distance = 0.10 × √2 = 0.141 mm from true',
            'A round zone ⌀0.283 holds the same corner points',
            'Its area is about 57% bigger than the square’s',
            'More good parts pass, and the bolt still fits',
          ],
        },
      },
      {
        check: {
          ask: 'Which symbol would you use to control how wavy a mating face is, with no reference to any other surface?',
          replies: ['Position', 'Flatness', 'Perpendicularity'],
          right: 1,
          why: 'Flatness is a form control: it looks only at the surface itself, with no datum. Position and perpendicularity relate a feature to datums.',
        },
      },
      {
        say: 'Now a modifier. Maximum material condition, MMC, is the size where the feature holds the most material: the smallest hole, or the biggest pin.',
      },
      {
        say: 'If a hole is made bigger than its smallest size, there is extra room for the bolt. The extra size is a bonus: it is added to the position tolerance.',
        board: {
          title: 'Bonus tolerance at MMC',
          lines: [
            'Hole size limits: 10.00 to 10.20 mm',
            'Position ⌀0.10 (M): MMC of a hole = the smallest = 10.00',
            'Hole made 10.15: bonus = 10.15 − 10.00 = 0.15',
            'Allowed position tolerance = 0.10 + 0.15 = ⌀0.25',
          ],
        },
      },
      {
        lab: {
          title: 'Size, flatness and a functional gauge',
          at: 0,
          intro: 'Come over to the demonstration table. I have a plate with a size, a flatness callout and two holes. Let us see how it passes.',
          steps: [
            {
              do: 'Read the drawing',
              see: 'The plate is 10.00 ± 0.05 mm thick, with a flatness of 0.02 on the top face. Two requirements: one for the size, and a separate one for the surface’s form.',
            },
            {
              do: 'Measure the thickness at four corners',
              see: 'The micrometer reads 10.01, 10.03, 9.98 and 10.00 mm. All four lie between 9.95 and 10.05, so the thickness is in tolerance.',
            },
            {
              do: 'Sweep the top face with a dial indicator',
              see: 'The plate sits on three fixed pads. As the indicator crosses the top, the needle moves from −0.01 to +0.03 mm, a total range of 0.04 mm.',
            },
            {
              do: 'Judge the plate',
              ask: 'The thickness is fine. Flatness is called out at 0.02. Does the plate pass?',
              replies: ['No: the face varies 0.04, over the 0.02 allowed', 'Yes: the thickness is within tolerance', 'Yes: flatness is only advisory'],
              right: 0,
              why: 'The size tolerance and the flatness tolerance are separate requirements, and both must pass. The surface varies 0.04 mm, twice what is allowed.',
            },
            {
              do: 'Drop the plate on the functional gauge',
              ask: 'A gauge has two pins at the exact basic spacing. The plate drops on with a loose fit. Why can a larger hole be slightly off position and still pass?',
              replies: ['Bonus tolerance: a hole bigger than MMC leaves room for the pin', 'The gauge is broken', 'Position does not matter on big holes'],
              right: 0,
              why: 'The gauge mimics the mating bolt. A hole that is larger than its smallest size has more room, so it may be farther off position. That extra room is the bonus tolerance.',
            },
          ],
          record: 'In your own words: why is a flatness callout a separate requirement from the thickness tolerance?',
          after: 'Size, form and location are three separate questions. GD&T lets the drawing ask each one.',
        },
      },
      {
        solve: {
          title: 'Bonus tolerance at MMC',
          prompt: 'A hole is toleranced at 10.00 to 10.20 mm, with a position tolerance of ⌀0.10 at MMC. A hole is made at 10.16 mm. What is the total position tolerance now allowed, as a diameter in mm?',
          answer: 0.26,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'The MMC of a hole is its smallest size, 10.00. The bonus is how far the actual hole is above that.',
            'Bonus = 10.16 − 10.00 = 0.16. Add it to 0.10.',
          ],
          solution: 'MMC of a hole is its smallest size, 10.00. Bonus = 10.16 − 10.00 = 0.16. Allowed position = 0.10 + 0.16 = ⌀0.26 mm.',
          after: '⌀0.26. The bonus is why a hole made large has a looser position, and why that is fair.',
        },
      },
      {
        check: {
          ask: 'At MMC, a hole is its smallest size. Why does a larger hole earn extra position tolerance?',
          replies: ['Larger holes are cheaper', 'A bigger hole leaves room for the pin, so it can sit farther off center and still assemble', 'The inspector rounds up'],
          right: 1,
          why: 'The tolerance protects assembly. A bigger hole means a looser fit with the same pin, so more position error can be tolerated. The bonus grows with the hole size.',
        },
      },
      {
        check: {
          ask: 'A drawing shows a position callout with datums A, B and C. What does the order A, B, C say?',
          replies: ['The order the part is held against them: A primary, then B, then C', 'The order they were designed in', 'Which is the most expensive'],
          right: 0,
          why: 'The datum letters are in order of precedence: the part contacts A first with three points, B with two, and C with one. A different order would measure a different thing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe a feature control frame, and say what a datum is for.',
          example: 'The frame has a symbol, a tolerance and datum letters. A datum is a real surface the part is measured from, in order of precedence.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'GD&T is a symbolic language that says what a feature must do, in a feature control frame: symbol, tolerance, datums.',
      'Datums A, B and C are real surfaces the part rests on, touching at three, two and one point.',
      'Families: form, orientation, location, profile and runout. Position uses a round zone, which allows about 57% more area than a square one.',
      'At MMC, a feature made away from its worst-case size earns bonus tolerance.',
    ],
    words: [
      { term: 'GD&T', means: 'Geometric dimensioning and tolerancing: a symbol language for part tolerances.' },
      { term: 'feature control frame', means: 'The box with a symbol, a tolerance and its datums.' },
      { term: 'datum', means: 'A real surface or axis that measurements are made from.' },
      { term: 'basic dimension', means: 'A boxed number giving a perfect location, with no tolerance of its own.' },
      { term: 'MMC', means: 'Maximum material condition: the size with the most material, such as the smallest hole.' },
      { term: 'bonus tolerance', means: 'Extra position tolerance gained when a feature is off its MMC size.' },
    ],
    homework: {
      deed: 'Find and decode GD&T on a real drawing',
      how: 'Search online for a free example engineering drawing with GD&T (try “GD&T drawing example PDF”). Find three feature control frames. For each, write what the symbol is, the tolerance, and the datums, in plain words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'mfg303-3',
    title: 'Jigs, fixtures and tooling',
    minutes: 14,
    goals: [
      'Say the difference between a jig and a fixture',
      'Use the 3-2-1 rule to locate a part with six contacts',
      'Compute the clamp force needed to hold a part against a cutting force',
    ],
    steps: [
      {
        say: 'Gus told you fixturing is the secret. If the part moves even slightly while it is cut, the whole program is wasted. Today is how a part is held.',
        board: {
          title: 'MFG 303 · Lesson 3: Jigs, fixtures, tooling',
          lines: [
            'Jig: guides the tool',
            'Fixture: holds and locates the part',
            'Locate with 3-2-1, then clamp',
            'Tooling is cost spread over volume',
          ],
        },
      },
      { say: 'Why bother? Lined up by eye, every part comes out different. A fixture puts every part in the same place, quickly and safely.' },
      {
        say: 'Two words often mixed up. A jig guides the tool, like a drill plate with hard bushings. A fixture holds the part while the machine guides the tool.',
        board: {
          title: 'Jig and fixture',
          lines: [
            'Jig: guides the tool (drill bushings; the tool is steered)',
            'Fixture: holds and locates the part (the machine steers)',
            'Both: put every part in the same place, quickly',
            'Both: make accuracy independent of operator skill',
          ],
        },
      },
      { say: 'To place a part you take away its freedom. A free part can slide along three axes and turn about three axes: six degrees of freedom.' },
      {
        say: 'The 3-2-1 rule takes away all six with six contact points. Three under the part, two against one side, one against the end.',
        board: {
          title: 'The 3-2-1 locating rule',
          lines: [
            'Primary plane: 3 points (stops 1 slide and 2 tilts)',
            'Secondary side: 2 points (stops 1 slide and 1 turn)',
            'Tertiary end: 1 point (stops the last slide)',
            '3 + 2 + 1 = 6 degrees of freedom removed',
          ],
        },
      },
      { say: 'Notice the match with last lesson. Datums A, B and C are exactly this: the fixture’s locators are the drawing’s datums.' },
      { say: 'Two locators for the same freedom are a problem. The part rocks, or lands in a slightly different place each time. Use only as many as you need.' },
      {
        say: 'Locating and clamping are different jobs. Locators decide where the part is. Clamps just hold it there against the locators.',
        board: {
          title: 'Clamping rules',
          lines: [
            'Clamp toward the locators, never away from them',
            'Clamp over a support, never over an empty gap',
            'Let the locators, not the clamps, take the cutting force',
            'Easy to load, easy to clear chips',
          ],
        },
      },
      {
        check: {
          ask: 'A thin plate is clamped where there is nothing under it, and faced flat. After release it is slightly curved. Why?',
          replies: ['The clamp bowed it while it was cut flat, then it sprang back', 'The cutter was dull', 'The plate expanded in the cold'],
          right: 0,
          why: 'Clamping over a gap bent the plate. The face was cut flat while bent, so when the clamp was released the plate sprang back and the cut surface curved.',
        },
      },
      { say: 'You also have to hold against the cutting force. Its direction is known, so put a stop on the side the cutter pushes toward.' },
      {
        say: 'If friction alone must resist the cut, with no stop, the clamp must squeeze hard: clamp force times friction must exceed the cutting force.',
        board: {
          title: 'Holding by friction',
          lines: [
            'F_clamp ≥ SF × F_cut ÷ μ',
            'F_cut: cutting force trying to slide the part',
            'μ: friction coefficient between clamp and part',
            'SF: safety factor (2 is common)',
            'Example: 2 × 400 ÷ 0.25 = 3,200 N',
          ],
        },
      },
      { say: 'In practice a stop takes most of that force, which is why fixtures have locators, not only clamps. The friction case is the worst case.' },
      { say: 'Fixtures fool-proof too. An offset pin only lets the part load one way. Chips fall clear, so they do not wedge under the part and tilt it.' },
      {
        say: 'Tooling is the umbrella word: fixtures, jigs, molds, dies, gauges, special cutters. They cost money up front, so volume has to pay for them.',
      },
      {
        lab: {
          title: 'How Gus holds a part',
          at: 2,
          intro: 'Come over to the machining center. Gus is fixturing a block for milling. Watch how he makes it hold, flat and square.',
          steps: [
            {
              do: 'Look at the vise and the blank',
              see: 'A machinist’s vise is bolted to the table. Two steel parallels, ground flat, sit across the bottom of the jaws and the aluminum block rests on them.',
            },
            {
              do: 'Tighten the vise and tap the part down',
              see: 'Gus snugs the jaws, then taps the top with a soft mallet until the parallels stop moving. Then he tightens fully.',
            },
            {
              do: 'Ask why he taps before tightening',
              ask: 'Why does Gus tap the part down onto the parallels?',
              replies: ['To seat it on its supports so it is not tilted when cut', 'To make the aluminum harder', 'To loosen the vise'],
              right: 0,
              why: 'A part that is not fully seated on its supports sits slightly tilted. The cut is then slightly tilted too, and it springs when released.',
            },
            {
              do: 'Clamp a thin plate over a gap',
              ask: 'A thin plate must be clamped in a fixture with a gap under part of it. Where should the clamp press?',
              replies: ['Directly over a support', 'Anywhere on the plate', 'Over the middle of the gap'],
              right: 0,
              why: 'A clamp over a support squeezes the part against it, with nothing to bend. A clamp over a gap bows the part, and the cut comes out wrong when it is released.',
            },
            {
              do: 'Count the contacts on a fixture plate',
              ask: 'There are three pads under the part, two pins on one side and one pin at the end. How many degrees of freedom do they remove?',
              replies: ['Six: three, then two, then one', 'Three', 'Twelve'],
              right: 0,
              why: '3 + 2 + 1 = 6, which is every translation and rotation a free part has. That is the 3-2-1 rule: complete location with the fewest contacts.',
            },
          ],
          record: 'In your own words: why do locators decide where the part is and clamps only hold it there?',
          after: 'Gus says it plainly: locate first, then clamp. Do it the other way and the clamp moves the part.',
        },
      },
      {
        solve: {
          title: 'Clamp force against a cutting force',
          prompt: 'A cutter pushes a part sideways with 400 N. Friction between the clamp and the part is μ = 0.25, and there is no stop. With a safety factor of 2, what clamp force is needed, in newtons? Use `F = SF × F_cut ÷ μ`.',
          answer: 3200,
          tolerance: 5,
          unit: 'newtons',
          hints: [
            'Required friction force = safety factor × cutting force = 2 × 400.',
            'Friction force = μ × clamp force, so clamp force = 800 ÷ 0.25.',
          ],
          solution: 'Friction must resist SF × F_cut = 2 × 400 = 800 N. Friction = μ × clamp force, so clamp force = 800 ÷ 0.25 = 3,200 N. A stop would cut this force by a lot.',
          after: '3,200 N, about 720 pounds. That is why good fixtures use a stop and let the clamp just hold.',
        },
      },
      {
        check: {
          ask: 'Which description is a jig, not a fixture?',
          replies: ['A vise that holds a block for milling', 'A plate with hardened bushings that guides a drill to the right spots', 'A set of pads and pins that locate a casting'],
          right: 1,
          why: 'A jig guides the tool: the drill bushings steer the bit. A fixture holds and locates the part while the machine decides where the tool goes.',
        },
      },
      {
        note: {
          prompt: 'In your own words: say what the 3-2-1 rule does, and why you clamp toward the locators.',
          example: 'Three points, then two, then one, remove all six freedoms. Clamping toward the locators holds the part against them. Clamping away would move it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A jig guides the tool. A fixture holds and locates the part so every part sits in the same place.',
      'The 3-2-1 rule uses six contacts to remove all six degrees of freedom, and it matches datums A, B and C.',
      'Clamp toward the locators and over a support. Let the locators take the cutting force.',
      'To hold by friction alone, clamp force must be at least SF × cutting force ÷ μ.',
    ],
    words: [
      { term: 'jig', means: 'A device that guides a tool, such as a drill plate with bushings.' },
      { term: 'fixture', means: 'A device that holds and locates a part while it is machined.' },
      { term: 'degrees of freedom', means: 'The six ways a free part can move: three slides and three turns.' },
      { term: '3-2-1 rule', means: 'Locating a part with three, two and one contact points.' },
      { term: 'locator', means: 'A pad or pin that fixes a part’s position.' },
      { term: 'tooling', means: 'Fixtures, jigs, molds, dies and special cutters a process needs.' },
    ],
    homework: {
      deed: 'Design a simple fixture for a part and sketch it',
      how: 'Pick a small part, such as a wooden block, a phone case or a bracket. Sketch it with pads for three points on its bottom, two on a side and one on an end, plus where you would clamp it. Label each of the six contacts. Spend about 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'mfg303-4',
    title: 'Inspection: gauges, CMMs and measurement error',
    minutes: 14,
    goals: [
      'Choose a measuring tool that is fine enough for a tolerance',
      'Tell resolution, accuracy and precision apart',
      'Estimate an error from temperature and decide whether a part passes',
    ],
    steps: [
      {
        say: 'A part is only as good as the gauge that checks it. Today is how we measure, and how we know whether to trust the number.',
        board: {
          title: 'MFG 303 · Lesson 4: Inspection and error',
          lines: [
            'Tools: calipers, micrometers, gauges, CMMs',
            'Resolution, accuracy, precision',
            'The rule of ten',
            'Temperature and other errors',
          ],
        },
      },
      { say: 'See the gauge blocks on the table? They are flat to a few millionths of an inch, and every shop gauge is checked against blocks like these.' },
      {
        say: 'Start with the everyday tools. Calipers are fast and read to about a thousandth of an inch. A micrometer reads about ten times finer.',
        board: {
          title: 'The measuring tools',
          lines: [
            'Calipers: about 0.001 in (0.02 mm). Fast, many uses.',
            'Micrometer: about 0.0001 in (0.002 mm). One size range.',
            'Dial indicator: compares a part to a reference.',
            'Gauge blocks: the reference standard for length.',
            'CMM: a probe that touches points in X, Y and Z.',
          ],
        },
      },
      { say: 'Go/no-go gauges are for production. A plug gauge has two ends: the go end must enter the hole and the no-go end must not. Just pass or fail.' },
      { say: 'A coordinate measuring machine, a CMM, moves a probe to touch the part at many points. Software turns them into holes, planes and positions.' },
      { say: 'A CMM can check dozens of features in one setup, including GD&T. It also lives in a room kept at a steady temperature. You will see why.' },
      {
        say: 'Three words people mix up. Resolution is the smallest step a gauge shows. Accuracy is closeness to the truth. Precision is how well repeats agree.',
        board: {
          title: 'Resolution, accuracy, precision',
          lines: [
            'Resolution: smallest difference it can show',
            'Accuracy: closeness to the true value',
            'Precision (repeatability): readings agree with each other',
            'Calibration: checking against a reference to fix accuracy',
          ],
        },
      },
      { say: 'A scale that always reads 0.2 g high is precise but not accurate. Calibration compares a gauge to a reference, traced back to national standards.' },
      {
        say: 'How fine a gauge do you need? By the rule of ten, its error should be about a tenth of the tolerance. Check a ±0.005 inch feature to 0.001.',
        board: {
          title: 'The rule of ten',
          lines: [
            'Gauge error ≤ 1/10 of the tolerance band',
            'Tolerance ± 0.005 in → band 0.010 in',
            'Gauge should be good to 0.001 in',
            'Tolerance ± 0.0005 in → gauge good to 0.0001 in',
          ],
        },
      },
      {
        check: {
          ask: 'A hole is toleranced at 12.00 ± 0.02 mm. Which gauge, by the rule of ten, is fine enough?',
          replies: ['Steel ruler, 0.5 mm marks', 'Calipers, 0.02 mm', 'A micrometer or bore gauge good to 0.004 mm'],
          right: 2,
          why: 'The band is 0.04 mm, so the gauge should be good to about 0.004 mm. Calipers at 0.02 mm would swallow half the tolerance, and a ruler could not see it at all.',
        },
      },
      { say: 'Error comes from five places: the instrument, the operator, the part, the method and the environment. Dirt, burrs and heavy squeeze all count.' },
      {
        say: 'The environment mostly means temperature. Parts are defined at 20 degrees C (68 F). Metal grows when warm: length times a coefficient times the rise.',
        board: {
          title: 'Thermal expansion',
          lines: [
            'ΔL = α × L × ΔT',
            'Steel: α ≈ 12 × 10⁻⁶ per °C (12 µm per m per °C)',
            'Aluminum: α ≈ 23 × 10⁻⁶ per °C',
            'Example: 200 mm steel, 10 °C too warm',
            'ΔL = 12e-6 × 200 × 10 = 0.024 mm',
          ],
        },
      },
      { say: 'That 0.024 mm is bigger than the tolerance on many precision parts. So parts and gauges are left to soak at room temperature before the final check.' },
      { say: 'Near a limit, error can flip a verdict. Some shops use a guard band: they accept a part only if it is inside the limit by the uncertainty.' },
      { say: 'To rate a gauge system, shops run a gauge R&R: several people measure the same parts repeatedly. Under 10% of the tolerance is good, over 30% is not.' },
      {
        lab: {
          title: 'Gauge blocks, calipers and a micrometer',
          at: 0,
          intro: 'Come over to the demonstration table. Gauge blocks, calipers and a micrometer. Let us see what they really tell us.',
          steps: [
            {
              do: 'Wring two gauge blocks together',
              see: 'Slide one block over another with light pressure and a twist. They cling, held by a thin film and surface attraction. You can lift both by one. Their faces are flat to a few millionths of an inch.',
            },
            {
              do: 'Build a stack for 1.350 in',
              ask: 'The set has 1.000, 0.250, 0.200, 0.100 and 0.050 in blocks. Which three make 1.350 in?',
              replies: ['1.000 + 0.250 + 0.100', '1.000 + 0.200 + 0.100', '1.000 + 0.250 + 0.050'],
              right: 0,
              why: '1.000 + 0.250 + 0.100 = 1.350. The other two come to 1.300. Metrologists build stacks from the fewest blocks, working from the last digit up.',
            },
            {
              do: 'Check the calipers on the stack',
              see: 'The calipers read 1.351 in on the 1.350 stack. They are off by 0.001: right at the edge of their resolution. Fine for a rough check, not for a ±0.0005 tolerance.',
            },
            {
              do: 'Hold the block in your fist and measure again',
              see: 'After a minute in a warm hand, a block reads slightly longer on the micrometer, by roughly a ten-thousandth of an inch. Shops let parts and gauges sit until they match the room.',
            },
            {
              do: 'Think about why',
              ask: 'Why did the block read longer after being held?',
              replies: ['The steel warmed up and expanded', 'The block wore down', 'The micrometer drifted'],
              right: 0,
              why: 'Steel grows as it warms. A ten-degree rise on a 1.35 inch block is about 0.00016 in, which is more than the micrometer’s resolution.',
            },
            {
              do: 'Measure the same standard five times',
              ask: 'Five readings: 1.0006, 1.0005, 1.0006, 1.0007, 1.0006 in. The block is certified 1.0000 in. What does this show?',
              replies: ['Precise, but not accurate: the micrometer needs calibration', 'Accurate, but not repeatable', 'Both accurate and precise'],
              right: 0,
              why: 'The readings agree within 0.0002, so the micrometer is repeatable. But they all sit about 0.0006 high, so it is not accurate. Calibration will reset it.',
            },
          ],
          record: 'In your own words: the difference between precise and accurate, using the micrometer’s readings.',
          after: 'Precise but not accurate is the dangerous kind: the numbers look trustworthy and are quietly wrong.',
        },
      },
      {
        solve: {
          title: 'A warm part',
          prompt: 'A steel part 200 mm long is measured at 30 °C. Steel expands about 12 × 10⁻⁶ per °C, and the reference temperature is 20 °C. How much longer is the part than it will be at 20 °C, in mm? Use `ΔL = α × L × ΔT`.',
          answer: 0.024,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'ΔT is the temperature above 20 °C: 30 − 20 = 10 °C.',
            'ΔL = 0.000012 × 200 × 10.',
          ],
          solution: 'ΔT = 30 − 20 = 10 °C. ΔL = α × L × ΔT = 0.000012 × 200 mm × 10 = 0.024 mm, or 24 micrometers.',
          after: '24 micrometers, from ten degrees. That is a whole tolerance band on many precision parts.',
        },
      },
      {
        check: {
          ask: 'A shop checks a ±0.01 mm bore. Its gauge, after a gauge R&R, uses 40% of the tolerance band. What is the verdict?',
          replies: ['It is fine: 40% is under half', 'It is not good enough: over 30% is unacceptable', 'It is fine, since the gauge is certified'],
          right: 1,
          why: 'Common guidance says under 10% of the tolerance is good, 10 to 30% may be acceptable, and over 30% is not. Too much of the band is used up by the gauge itself.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a part that measures right on a limit can still be a risk, and what a shop can do about it.',
          look: ['error', 'uncertainty', 'guard band', 'limit'],
          model: 'Every measurement has some error, so a reading at the limit may truly be over. A shop can use a guard band that accepts parts only inside the limit by the uncertainty, or use a better gauge.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Calipers read about a thousandth of an inch, micrometers about ten times finer, and CMMs touch points to measure features and GD&T.',
      'Resolution is the smallest step, accuracy is closeness to the truth, and precision is repeatability. Calibration fixes accuracy.',
      'By the rule of ten, a gauge should be good to about a tenth of the tolerance band.',
      'Temperature matters: ΔL = α × L × ΔT. Measure at 20 °C or let parts soak, and use guard bands near the limits.',
    ],
    words: [
      { term: 'resolution', means: 'The smallest difference a gauge can show.' },
      { term: 'accuracy', means: 'How close a reading is to the true value.' },
      { term: 'precision', means: 'How closely repeated readings agree with each other.' },
      { term: 'calibration', means: 'Checking a gauge against a reference and correcting it.' },
      { term: 'CMM', means: 'Coordinate measuring machine: a probe that measures points in 3D.' },
      { term: 'gauge R&R', means: 'A study of how much of the variation comes from the gauge and its users.' },
    ],
    homework: {
      deed: 'Measure one thing five times and judge your own gauge',
      how: 'Use any ruler, calipers or kitchen scale. Measure one object five times, putting it down and picking it up between readings. Write the numbers. Find the highest minus the lowest. Is that spread small compared with the tolerance you would need?',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'mfg303-5',
    title: 'DFA practice: scoring a real assembly',
    minutes: 13,
    goals: [
      'Fill out a full DFA worksheet, fasteners included',
      'Find the changes that save the most assembly time',
      'Catch the mistakes that make a DFA score look better than it is',
    ],
    steps: [
      {
        say: 'Welcome to unit two: practice. We use what unit one taught on harder, realistic parts, until you can do it without me.',
        board: {
          title: 'MFG 303 · Lesson 5: A full DFA worksheet',
          lines: [
            'Unit 2: Practice, until you are sure',
            'List every part: every screw, every washer',
            'Ask the three questions of each one',
            'Time each step, total it, score it',
          ],
        },
      },
      { say: 'In lesson one you met the three questions and the efficiency score. Today you use them on a real product, line by line, the way a DFA team does.' },
      {
        say: 'A DFA team works from a worksheet. One line per part. Four identical screws are four parts, each picked up and driven on its own.',
        board: {
          title: 'The worksheet',
          lines: [
            'Part | qty | handling s | insertion s | total s | needed?',
            'Each screw and washer is its own part',
            'Needed? = yes only if a question says yes',
            'N_min = count of yes; T = sum of total s',
            'Efficiency = 3 × N_min ÷ T',
          ],
        },
      },
      { say: 'Handling is picking a part up and turning it the right way. Insertion is putting it in and fastening it. Screws are slow: several seconds each.' },
      { say: 'A worked example: a desk lamp head. A housing, a reflector, a lamp socket, a lens, a bezel, and four screws holding the bezel on.' },
      {
        say: 'Here are the times and the answers. The housing is the base part, and the base part always counts once.',
        board: {
          title: 'Worked example: lamp head',
          lines: [
            'Housing 3 s · yes (base part)',
            'Reflector 4 s · no (mold it into the housing)',
            'Socket 6 s · yes (metal, electrical)',
            'Lens 4 s · yes (clear plastic, opens for service)',
            'Bezel 4 s + 4 screws × 8 s · no, no',
          ],
        },
      },
      { say: 'Total time: 3 + 4 + 6 + 4 + 4 + 32 = 53 seconds. Three parts pass. Efficiency is 3 × 3 ÷ 53, about 17 percent. Plenty of room.' },
      {
        check: {
          ask: 'In the lamp head, which change removes the most assembly time?',
          replies: ['Snap the lens in and drop the bezel and its four screws', 'Make the reflector thinner', 'Buy cheaper screws'],
          right: 0,
          why: 'The bezel and its screws take 36 of the 53 seconds. A snap-in lens removes five parts and most of the time.',
        },
      },
      {
        solve: {
          title: 'Score the redesigned lamp head',
          prompt: 'The redesign molds the reflector into the housing (3 s), keeps the socket (6 s), and snaps the lens in (3 s). No bezel, no screws. N_min is still 3. What is the new efficiency, in percent? Use `3 × N_min ÷ T`.',
          answer: 75,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.75'],
          hints: [
            'T = 3 + 6 + 3 seconds.',
            'Efficiency = 3 × 3 ÷ 12.',
          ],
          solution: 'T = 3 + 6 + 3 = 12 s. Efficiency = 3 × 3 ÷ 12 = 9 ÷ 12 = 0.75, or 75%. Up from about 17%, with three parts instead of nine.',
          after: '75 percent, from 17. Nine parts down to three. That is what a DFA review is for.',
        },
      },
      { say: 'Now the mistakes people really make. The first: leaving screws, washers and labels off the list. They are often half the time.' },
      {
        say: 'The second: answering the questions by habit. Ask what a part does, not what it is. Brackets and spacers almost always fail all three.',
        board: {
          title: 'Mistakes that fool a DFA score',
          lines: [
            'Leaving fasteners and labels off the list',
            'Calling a part needed because it was there before',
            'Counting the base part twice, or not at all',
            'Cutting parts but ignoring tooling and part cost',
            'Forgetting service: some parts must come apart',
          ],
        },
      },
      { say: 'Check your own work two ways. Add up the time column a second time. Then ask a teammate to argue against each yes. A yes must survive it.' },
      { say: 'Now one on your own, from my drawer: a stapler.' },
      {
        solve: {
          title: 'A stapler’s score',
          prompt: 'A stapler has 14 parts in all, including 4 pins, and takes 70 s to assemble. Your team agrees that 6 parts pass the three questions. What is its design efficiency, in percent?',
          answer: 25.7,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.257'],
          hints: [
            'Efficiency = 3 × N_min ÷ T, with N_min = 6 and T = 70.',
            '18 ÷ 70 = 0.257. Turn it into a percent.',
          ],
          solution: 'Efficiency = 3 × 6 ÷ 70 = 18 ÷ 70 = 0.257, or about 25.7%. The 4 pins and the other parts that failed the questions are where to look first.',
          after: 'About 26 percent. Typical for a product nobody has run through DFA yet.',
        },
      },
      {
        check: {
          ask: 'A redesign cuts 10 parts to 4 but needs a mold that costs $40,000 more. When is it worth it?',
          replies: ['Always: fewer parts is always cheaper', 'When the savings per unit times the units made beats the extra tooling', 'Never: molds cost too much'],
          right: 1,
          why: 'Fewer parts save money on every unit, but the mold is paid once. Savings per unit times the volume must pay back the $40,000, with time to spare.',
        },
      },
      { say: 'That is the total-cost habit from unit one. A good DFA report gives the new score and the payback, side by side.' },
      {
        note: {
          prompt: 'Which of today’s mistakes do you think you would make? Write it, and how you will catch it.',
          example: 'I would forget the screws. I will count every part in a photo of the teardown before I fill the sheet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we do the same with GD&T: real holes, real measurements, real verdicts.' },
    ],
    recap: [
      'A DFA worksheet has one line per part, fasteners included, with handling and insertion time and the three questions.',
      'The base part counts once. Brackets, spacers, bezels and screws are where the time hides.',
      'Check your score twice: re-add the times and have a teammate argue each yes.',
      'Fewer parts must pay back any extra tooling. Report the score and the payback together.',
    ],
    words: [
      { term: 'DFA worksheet', means: 'A table of every part with its times and the three questions, used to score an assembly.' },
      { term: 'handling time', means: 'The time to pick up a part and turn it the right way.' },
      { term: 'insertion time', means: 'The time to put a part in place and fasten it.' },
      { term: 'base part', means: 'The part the others are built onto; it always counts as needed.' },
      { term: 'payback', means: 'How many units it takes for savings per unit to cover a one-time cost.' },
    ],
    homework: {
      deed: 'Fill out a DFA worksheet for a small device you own',
      how: '1. Pick a simple mechanical item you can take apart and put back: a click pen, a stapler, a flashlight with its batteries out. Nothing that plugs into the wall and nothing with a sealed battery. 2. Take it apart and lay out every part, screws included. Photograph them. 3. On paper or in a spreadsheet, list each part with quantity, a guessed handling and insertion time, and the three questions. 4. Total the time, count N_min and compute the efficiency. 5. Mark the two changes that would save the most time. 6. Keep the photo and the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'mfg303-6',
    title: 'GD&T practice: position, bonus and the gauge pin',
    minutes: 14,
    goals: [
      'Turn measured hole locations into a position error',
      'Judge a hole with its bonus tolerance at MMC',
      'Size a functional gauge pin from the virtual condition',
    ],
    steps: [
      {
        say: 'In lesson two you read a feature control frame and found a bonus tolerance. Today you judge real holes from real measurements, start to finish.',
        board: {
          title: 'MFG 303 · Lesson 6: Position in real life',
          lines: [
            'Measured hole → position error',
            'Position error = 2 × √(Δx² + Δy²)',
            'Add the bonus at MMC',
            'Then the gauge pin: virtual condition',
          ],
        },
      },
      { say: 'A CMM reports where a hole’s center is, measured from the datums. The drawing says where it should be. The differences are Δx and Δy.' },
      {
        say: 'The distance off is the square root of Δx squared plus Δy squared. Position is a diameter, so the error is twice that distance.',
        board: {
          title: 'Position error',
          lines: [
            'Δx, Δy: measured center minus true position',
            'Distance off = √(Δx² + Δy²)',
            'Position error (a diameter) = 2 × distance',
            'Δx = 0.03, Δy = 0.04 → 2 × 0.05 = ⌀0.10',
          ],
        },
      },
      { say: 'Why twice? The tolerance zone is a circle, written as its diameter. A center 0.05 off sits on a circle whose diameter is 0.10.' },
      {
        check: {
          ask: 'A hole’s center is 0.06 mm off in x and right on in y. What is its position error?',
          replies: ['⌀0.06', '⌀0.12', '⌀0.03'],
          right: 1,
          why: 'The distance off is 0.06, and the position zone is a diameter, so the error is 2 × 0.06 = ⌀0.12.',
        },
      },
      {
        say: 'Now a worked example with the bonus. Read the board from top to bottom: frame, size, bonus, allowed, error, verdict.',
        board: {
          title: 'Worked example',
          lines: [
            'Hole ⌀10.00–10.20, position ⌀0.10 (M) to A B C',
            'Measured size 10.12 → bonus 10.12 − 10.00 = 0.12',
            'Allowed = 0.10 + 0.12 = ⌀0.22',
            'Δx 0.08, Δy 0.06 → error 2 × 0.10 = ⌀0.20',
            '0.20 ≤ 0.22: the hole is good',
          ],
        },
      },
      { say: 'Without the bonus, that hole fails: ⌀0.20 against ⌀0.10. The bonus is real. A bigger hole can sit farther off and the bolt still goes in.' },
      {
        say: 'A functional gauge checks this in seconds. Its pins are made at the holes’ virtual condition: the worst case of size and position together.',
        board: {
          title: 'Virtual condition: the gauge pin',
          lines: [
            'Hole at MMC: VC = MMC size − position tolerance',
            'Example: 10.00 − 0.10 = a ⌀9.90 pin',
            'Pin or shaft at MMC: VC = MMC size + tolerance',
            'If the part drops over the gauge, position passes',
          ],
        },
      },
      { say: 'Now the mistakes. The most common is forgetting the times two, and passing a hole that is really off by twice what you think.' },
      { say: 'Next: giving bonus where there is none. No circled M, no bonus. And bonus comes from size, so a flat face never gets one.' },
      { say: 'And measuring from the wrong datums. The order in the frame is the order of setup: A first on three points, then B on two, then C on one.' },
      {
        lab: {
          title: 'Checking holes with a functional gauge',
          at: 0,
          intro: 'Come to the demonstration table. Here is a plate with four holes, its drawing, and a gauge with four pins.',
          steps: [
            {
              do: 'Read the frame on the drawing',
              see: 'Four holes ⌀8.00–8.20, position ⌀0.20 at MMC to datums A, B and C. The gauge has a flat base for A, two rails for B and C, and four pins.',
            },
            {
              do: 'Check the pin size',
              ask: 'The holes’ MMC is ⌀8.00 and the position tolerance is ⌀0.20. What pin size is the virtual condition?',
              replies: ['⌀7.80', '⌀8.20', '⌀8.00'],
              right: 0,
              why: 'For a hole, VC = MMC − tolerance = 8.00 − 0.20 = 7.80. A hole at its smallest and farthest allowed position still clears a 7.80 pin.',
            },
            {
              do: 'Seat the plate on A and slide it to B and C',
              see: 'The plate drops over all four pins and rests flat on the base. Every hole passes position at once, in about five seconds.',
            },
            {
              do: 'Try the second plate',
              see: 'This one hangs up on the last pin. One hole is too far off for its size. The gauge cannot say by how much: that is a job for the CMM.',
            },
            {
              do: 'Decide what the gauge gives you',
              ask: 'What does a functional gauge give you that a CMM report does not?',
              replies: ['A fast pass or fail on the shop floor', 'The exact position error in millimeters', 'A record of each hole’s size'],
              right: 0,
              why: 'A functional gauge is quick and checks the part the way it will be assembled. It gives no numbers, so a failed part goes to the CMM.',
            },
          ],
          record: 'In your own words: why are the gauge pins smaller than the smallest hole allowed?',
          after: 'Go or no-go in five seconds. Most shops use both: gauges on the floor, a CMM for the numbers.',
        },
      },
      { say: 'The gauge is the drawing made solid. Now the same judgment on paper, with numbers.' },
      {
        solve: {
          title: 'Does this hole pass?',
          prompt: 'A hole is toleranced ⌀12.00–12.25 with position ⌀0.15 at MMC. It measures ⌀12.10, with Δx = 0.09 and Δy = 0.12 mm from true position. What is its position error, as a diameter in mm? Then compare it with what is allowed.',
          answer: 0.3,
          tolerance: 0.005,
          unit: 'mm',
          accept: ['0.30'],
          hints: [
            'Distance off = √(0.09² + 0.12²) = √(0.0081 + 0.0144).',
            '√0.0225 = 0.15. The error is twice that.',
          ],
          solution: 'Distance = √(0.0081 + 0.0144) = √0.0225 = 0.15 mm. Position error = 2 × 0.15 = ⌀0.30. Allowed = 0.15 + bonus (12.10 − 12.00 = 0.10) = ⌀0.25. 0.30 > 0.25, so the hole fails.',
          after: '⌀0.30 against an allowed ⌀0.25. It fails, even with its bonus.',
        },
      },
      {
        check: {
          ask: 'A frame gives position ⌀0.10 with no circled M. The hole measures 0.15 over its smallest size. How much position tolerance is allowed?',
          replies: ['⌀0.10', '⌀0.25', '⌀0.15'],
          right: 0,
          why: 'With no modifier the tolerance applies regardless of feature size: it stays ⌀0.10 whatever the hole measures. Bonus only comes with the circled M.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a bigger hole can be farther from its true position and still be good.',
          look: ['bonus', 'MMC', 'bolt', 'clearance'],
          model: 'The position tolerance is set for the hole at its smallest size, MMC. A bigger hole leaves more clearance around the bolt, so it can sit farther off and the bolt still fits. That extra is the bonus.',
        },
      },
      { pause: PAUSE },
      { say: 'For homework you write the frame yourself. Drawing it is the best way to learn to read it.' },
    ],
    recap: [
      'Position error is a diameter: 2 × √(Δx² + Δy²). Forgetting the 2 passes bad holes.',
      'At MMC, allowed position = the stated tolerance + the bonus (actual size − MMC size). No circled M, no bonus.',
      'A hole’s virtual condition is MMC size − position tolerance, and that is the size of a functional gauge pin.',
      'Gauges give a fast pass or fail; a CMM gives the numbers. Shops use both.',
    ],
    words: [
      { term: 'true position', means: 'The exact location a feature should have, set by basic dimensions from the datums.' },
      { term: 'position error', means: 'Twice the distance from a feature’s measured center to its true position.' },
      { term: 'virtual condition', means: 'The worst-case boundary of size and geometric tolerance together.' },
      { term: 'functional gauge', means: 'A fixed gauge built at virtual condition that checks parts by fit: pass or fail.' },
      { term: 'RFS', means: 'Regardless of feature size: no modifier, so the tolerance does not grow with size.' },
    ],
    homework: {
      deed: 'Dimension a two-hole plate with datums and a position frame',
      how: '1. On paper or in free CAD (FreeCAD, or Onshape’s free plan), draw a plate 100 × 60 × 6 mm with two clearance holes for M8 bolts, sized ⌀9.0–9.2 mm. 2. Mark datum A on the big face, B on a long edge and C on a short edge. 3. Locate both holes with boxed basic dimensions from B and C. 4. Add a frame: position ⌀0.2 at MMC to A, B and C. 5. Beside it, work out the gauge pin size and the allowed position for a hole that measures ⌀9.1. 6. Keep the drawing.',
      link: 'https://www.freecad.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'mfg303-7',
    title: 'Fixture practice: locate, clamp and check the error',
    minutes: 13,
    goals: [
      'Lay out locators and clamps for a real part from its datums',
      'Size clamps when friction must hold the part',
      'Work out how much a loose locating pin lets a part shift',
    ],
    steps: [
      {
        say: 'In lesson three you met 3-2-1 and the clamping rules. Today you design a fixture for a real part and size it with numbers.',
        board: {
          title: 'MFG 303 · Lesson 7: Designing a fixture',
          lines: [
            'Locate first: 3-2-1, on the datums',
            'Then clamp: toward locators, over supports',
            'Size the clamps with friction and a safety factor',
            'Count the error the locators add',
          ],
        },
      },
      { say: 'The part: an aluminum bracket, 120 by 80 by 20 mm, with two holes to drill and a pocket to mill. Three hundred a month.' },
      { say: 'It sits on its big flat face to be drilled. The drawing’s datums are that face, a long edge and a short edge.' },
      {
        say: 'Here is the layout. Notice the locators sit on the drawing’s datums. Hold the part the way it is measured, and the shop and the inspector agree.',
        board: {
          title: 'Worked example: the bracket',
          lines: [
            'Datum A (bottom face): three rest buttons',
            'Datum B (long edge): two pins',
            'Datum C (short edge): one pin',
            'A side pusher presses the part toward B and C',
            'Two clamps push down, each over a rest button',
          ],
        },
      },
      {
        check: {
          ask: 'The drawing’s datums are the bottom, the left edge and the back edge. Where should the fixture’s locators be?',
          replies: ['On the top and right edge, where they are easy to reach', 'On the bottom, left and back: the same as the datums', 'Anywhere, as long as there are six'],
          right: 1,
          why: 'Locating on the datums means the part is made from the same surfaces it is measured from. Locate anywhere else and every error between the two adds up.',
        },
      },
      { say: 'Now the clamps. Where a pin takes the cutting force, the clamps only hold. Where nothing blocks the force, friction must, and we size for it.' },
      {
        say: 'A clamped part can slip at two faces: under the clamp and on the rest buttons. Each face adds friction, so count the faces.',
        board: {
          title: 'Sizing clamps by friction',
          lines: [
            'Total clamp force = SF × F_cut ÷ (μ × faces)',
            'Faces: 2 when it can slip top and bottom',
            'Per clamp = total ÷ number of clamps',
            'Design μ, steel on aluminum: about 0.2 (low, to be safe)',
            'Safety factor: 2 to 3 is common',
          ],
        },
      },
      { say: 'Worked: 600 newtons of cut, μ of 0.2, a safety factor of 2.5, two faces. Total is 1,500 ÷ 0.4 = 3,750 newtons. Two clamps: 1,875 each.' },
      {
        solve: {
          title: 'Clamp force per clamp',
          prompt: 'A cutter pushes the bracket sideways with 500 N and no pin blocks it. μ = 0.25 at both faces (under the clamps and on the rest buttons). Safety factor 2, and two clamps share the load. What force must each clamp give, in newtons?',
          answer: 1000,
          tolerance: 5,
          unit: 'newtons',
          hints: [
            'Total = SF × F_cut ÷ (μ × faces) = 2 × 500 ÷ (0.25 × 2).',
            'Total = 1,000 ÷ 0.5 = 2,000 N. Share it between two clamps.',
          ],
          solution: 'Friction must resist 2 × 500 = 1,000 N. Two faces at μ = 0.25 give 0.5 × the clamp force, so the total clamp force = 1,000 ÷ 0.5 = 2,000 N. Two clamps: 1,000 N each.',
          after: '1,000 newtons a clamp. A stop pin on the cutter’s side would let them be far lighter.',
        },
      },
      { say: 'Next, the error your locators add. A part located on a pin through a hole can shift by the clearance between them. That shift goes into every cut.' },
      {
        say: 'Pins are usually paired: one round pin, and one relieved diamond pin. The diamond stops rotation without binding when the holes’ spacing varies.',
        board: {
          title: 'Locating on pins',
          lines: [
            'Biggest shift = largest hole − smallest pin',
            'Round pin: locates x and y',
            'Diamond pin: stops rotation only',
            'Tighter pins mean less shift, but harder loading',
          ],
        },
      },
      {
        solve: {
          title: 'How far can it shift?',
          prompt: 'A part’s locating hole is ⌀12.00–12.03 mm. The fixture pin is ⌀11.98–11.99 mm. What is the most the part can shift sideways on the pin, in mm?',
          answer: 0.05,
          tolerance: 0.002,
          unit: 'mm',
          hints: [
            'The worst case is the biggest hole on the smallest pin.',
            '12.03 − 11.98.',
          ],
          solution: 'Largest hole − smallest pin = 12.03 − 11.98 = 0.05 mm. The part can sit anywhere in that clearance, so the features cut from it can move by up to 0.05 mm.',
          after: 'Up to 0.05 mm. If the feature you cut has a band of only 0.06 mm (±0.03), that pin alone uses most of it.',
        },
      },
      { say: 'The mistakes here: clamps that push the part off its locators, chips left on the rest buttons, and pins so tight the operator forces the part.' },
      {
        lab: {
          title: 'Loading the bracket fixture',
          at: 2,
          intro: 'Come over to the machining center. Gus has the bracket fixture on the table. You load it.',
          steps: [
            {
              do: 'Blow the chips off the rest buttons',
              see: 'Gus points at a small curl of aluminum on a button. One chip like that tilts the part and every hole comes out at an angle.',
            },
            {
              do: 'Put the bracket on the buttons',
              ask: 'In what order do you tighten things?',
              replies: ['Push it against the pins with the side pusher, then clamp down', 'Clamp down hard, then tap it over to the pins', 'It does not matter'],
              right: 0,
              why: 'Locate first, then clamp. Clamping first pins it by friction in the wrong place, and tapping it over can lift it off the buttons.',
            },
            {
              do: 'Check the seat with a 0.02 mm feeler',
              see: 'The thin blade will not slide under the part at any of the three buttons. It is seated flat on datum A.',
            },
            {
              do: 'Load five parts and indicate the B edge',
              see: 'Gus runs a dial indicator along the B edge after each load. The readings stay within 0.01 mm. The fixture repeats.',
            },
          ],
          record: 'In your own words: why do you locate before you clamp?',
          after: 'Clean, locate, clamp, check. Gus does that on every load. It is why his parts match.',
        },
      },
      { say: 'A fixture that repeats to 0.01 mm is a good one. Now put what you saw into words.' },
      {
        explain: {
          ask: 'Explain in your own words why a fixture should locate on the same surfaces the drawing uses as datums.',
          look: ['datum', 'measured', 'error', 'same'],
          model: 'The drawing measures every feature from the datums. If the fixture locates on them too, the part is cut from the same surfaces it is checked from, so no extra error from other surfaces creeps in.',
        },
      },
      {
        check: {
          ask: 'Your fixture makes good parts on day shift and bad ones on night shift. What do you check first?',
          replies: ['Whether chips or loading order differ between shifts', 'The drawing', 'The aluminum supplier'],
          right: 0,
          why: 'Same fixture, same parts, different results: look at how it is used. Chips under the part and clamping before locating are the usual causes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the measuring itself. Reading gauges right, and knowing how far to trust them.' },
    ],
    recap: [
      'Put the locators on the drawing’s datums, so a part is made from the surfaces it is measured from.',
      'With friction alone, total clamp force = SF × F_cut ÷ (μ × faces); share it among the clamps. A stop pin is better.',
      'A part on a pin can shift by largest hole − smallest pin. Use a round pin and a diamond pin.',
      'Clean, locate, then clamp, then check. Chips and clamping order cause most fixture trouble.',
    ],
    words: [
      { term: 'rest button', means: 'A small hardened pad a part sits on, one of the three points on the primary datum.' },
      { term: 'side pusher', means: 'A spring or screw that pushes a part against its locating pins before clamping.' },
      { term: 'diamond pin', means: 'A relieved locating pin that stops rotation without binding.' },
      { term: 'feeler gauge', means: 'A thin blade of known thickness, used to check a gap.' },
      { term: 'locating error', means: 'How far a part can sit from its intended place in a fixture.' },
    ],
    homework: {
      deed: 'Build a paper jig and measure how much it tightens your marks',
      how: '1. Choose a repeated task: marking a hole spot on 10 index cards or envelopes. 2. Mark 5 by eye with a ruler and pencil. 3. Make a simple jig from cardboard: an L-shaped corner the card is pushed into (your datums B and C) and a small hole for the pencil. 4. Mark 5 more with the jig, pushing each card into the corner before marking. 5. Measure each mark’s distance from the two edges and write down the spread for each group. 6. Photograph the jig and the table of results.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'mfg303-8',
    title: 'Measurement practice: R&R, guard bands, calibration',
    minutes: 13,
    goals: [
      'Read an inch micrometer without the common slip',
      'Compute a gauge R&R as a share of the tolerance',
      'Set guard-banded acceptance limits from the uncertainty',
    ],
    steps: [
      {
        say: 'In lesson four you met accuracy, precision, the rule of ten and gauge R&R. Today you do the numbers yourself, the way a quality tech does.',
        board: {
          title: 'MFG 303 · Lesson 8: Trusting a measurement',
          lines: [
            'Read the gauge right',
            'Know its error: R&R as a share of tolerance',
            'Guard band the limits',
            'Keep it calibrated and traceable',
          ],
        },
      },
      {
        say: 'An inch micrometer has two scales. Add the sleeve’s numbers, its small lines, and the thimble.',
        board: {
          title: 'Reading an inch micrometer',
          lines: [
            'Sleeve: each numbered line = 0.100 in',
            'Each small line between them = 0.025 in',
            'Thimble: 25 marks, each 0.001 in',
            'Example: 0.200 + 0.075 + 0.013 = 0.288 in',
          ],
        },
      },
      { say: 'The common slip is the small lines. Count every one you can see past the last number, then add the thimble.' },
      {
        check: {
          ask: 'The sleeve shows the 3 and two small lines past it. The thimble reads 17. What is the reading?',
          replies: ['0.367 in', '0.317 in', '0.352 in'],
          right: 0,
          why: '0.300 for the 3, plus 2 × 0.025 = 0.050 for the small lines, plus 0.017 on the thimble: 0.367 in.',
        },
      },
      { say: 'Read it twice, digit by digit. Write it down before you let go of the part. Most measuring errors in a shop are reading and writing slips.' },
      {
        say: 'A gauge R&R splits the scatter into two parts: the gauge repeating itself, and different people getting different answers.',
        board: {
          title: 'A short gauge R&R',
          lines: [
            '10 parts, 3 appraisers, 2 or 3 trials each',
            'Repeatability: same person, same part, again',
            'Reproducibility: different people, same part',
            '%GRR = 6 × σ_GRR ÷ tolerance band × 100',
            'Under 10% good · 10–30% maybe · over 30% fix it',
          ],
        },
      },
      { say: 'Software does the sums, but the idea is simple. If the gauge’s own scatter eats much of the tolerance, you cannot tell good parts from bad.' },
      {
        solve: {
          title: '%GRR of tolerance',
          prompt: 'A gauge study gives σ_GRR = 0.004 mm. The part is toleranced ±0.05 mm. What is %GRR as a share of the tolerance band, in percent? Use `6 × σ ÷ band × 100`.',
          answer: 24,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.24'],
          hints: [
            'The band is 0.05 + 0.05 = 0.10 mm.',
            '6 × 0.004 = 0.024. Divide by 0.10.',
          ],
          solution: 'Band = 0.10 mm. 6 × σ = 6 × 0.004 = 0.024 mm. 0.024 ÷ 0.10 = 0.24, or 24%.',
          after: '24 percent: the gray zone. Fine for a low-risk feature, not for a critical one.',
        },
      },
      { say: 'A shop might accept 24 percent on a cosmetic size, and improve the method before trusting it on a bearing fit.' },
      {
        say: 'Near the limits, error can flip a verdict. Guard banding moves the acceptance limits inward by the measurement uncertainty.',
        board: {
          title: 'Guard banding',
          lines: [
            'Acceptance limit = spec limit moved in by U',
            'U: the expanded uncertainty of the measurement',
            'Spec 25.00 ± 0.05 → limits 24.95 to 25.05',
            'U = 0.01 → accept 24.96 to 25.04',
            'Fewer bad parts shipped, some good ones re-checked',
          ],
        },
      },
      {
        solve: {
          title: 'The upper acceptance limit',
          prompt: 'A shaft is specified 40.00 ± 0.03 mm. Your measurement uncertainty is 0.008 mm, and you guard band both limits. What is the upper acceptance limit, in mm?',
          answer: 40.022,
          tolerance: 0.0005,
          unit: 'mm',
          hints: [
            'The upper spec limit is 40.03.',
            'Move it in by the uncertainty: 40.03 − 0.008.',
          ],
          solution: 'Upper spec limit = 40.00 + 0.03 = 40.03 mm. Guard banded: 40.03 − 0.008 = 40.022 mm. The lower acceptance limit is 39.97 + 0.008 = 39.978 mm.',
          after: '40.022. A shaft reading 40.025 is re-measured with a better gauge, not shipped on hope.',
        },
      },
      { say: 'The cost: some good parts near the limits get re-measured. That is the trade, and most shops take it on tight work.' },
      { say: 'Last, calibration. Every gauge has an ID, a due date and a record, checked against standards traceable, in the U.S., to NIST.' },
      {
        check: {
          ask: 'You pick up calipers whose calibration sticker expired last month. What do you do?',
          replies: ['Use them; they are probably fine', 'Tag them out, use a calibrated gauge, and report it', 'Check them against your thumb'],
          right: 1,
          why: 'An out-of-date gauge cannot be trusted for acceptance. Set it aside for calibration, use a good one, and tell quality so they can follow up.',
        },
      },
      { say: 'If a gauge fails calibration, every part it passed since its last good check is suspect. Quality must trace those parts and review them.' },
      {
        explain: {
          ask: 'Explain in your own words why a gauge can be freshly calibrated and still not good enough for a job.',
          look: ['repeatability', 'tolerance', 'R&R', 'resolution'],
          model: 'Calibration fixes accuracy: the average reading is right. But the gauge can still scatter too much, or have too coarse a resolution, for a tight tolerance. Its R&R share of the band decides that.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit two. You can score, dimension, fixture and measure. Next unit, we take it all to work.' },
    ],
    recap: [
      'Inch micrometer: 0.100 per sleeve number, 0.025 per small line, 0.001 per thimble mark. Count the small lines.',
      '%GRR = 6 × σ_GRR ÷ tolerance band. Under 10% is good, 10–30% may do, over 30% needs fixing.',
      'Guard banding moves the acceptance limits in by the uncertainty, so near-limit parts are not shipped on hope.',
      'Gauges are calibrated on a schedule, traceable to NIST in the U.S. A failed gauge makes its past parts suspect.',
    ],
    words: [
      { term: 'repeatability', means: 'How closely one person gets the same reading on the same part with the same gauge.' },
      { term: 'reproducibility', means: 'How closely different people get the same reading on the same part.' },
      { term: 'guard band', means: 'A margin inside the spec limits, the size of the measurement uncertainty.' },
      { term: 'uncertainty', means: 'The range around a reading in which the true value is expected to lie.' },
      { term: 'traceable', means: 'Linked by an unbroken chain of calibrations to a national standard.' },
    ],
    homework: {
      deed: 'Run a mini gauge study at home and score your own gauge',
      how: '1. Pick 3 similar objects (three pencils, three books) and one gauge: a ruler, a tape or a kitchen scale. 2. Measure each object 3 times, setting it down between readings. 3. If someone is home, have them do the same without seeing your numbers. 4. In a spreadsheet, find the range for each object and person. 5. Choose a tolerance you would want (say ±1 mm) and compare your largest range with the band. 6. Write one line: is this gauge good enough? Save the sheet.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'mfg303-9',
    title: 'On the job: a DFM review for a customer',
    minutes: 14,
    goals: [
      'Review a customer’s part against a shop’s DFM checklist',
      'Put a dollar figure on a cost driver such as an extra setup',
      'Write a clear, respectful DFM feedback email',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. For four lessons you work as a manufacturing engineer at a contract machine shop.',
        board: {
          title: 'MFG 303 · Lesson 9: The DFM review',
          lines: [
            'Unit 3: On the Job',
            'The case: a request for quote (RFQ)',
            'Read the model and drawing with a checklist',
            'Price the cost drivers',
            'Write the customer a short, useful email',
          ],
        },
      },
      { say: 'A customer, a small medical device startup, sends an RFQ: a 3D model, a PDF drawing, and a request to price 500 housings in 6061 aluminum.' },
      { say: 'Before anyone quotes, you do a DFM review. Most shops keep a checklist for it, so nothing is missed when the shop is busy.' },
      {
        say: 'Here is the start of a typical machining checklist. Each line is something from lessons one and two, asked of a real part.',
        board: {
          title: 'A shop’s DFM checklist',
          lines: [
            'Inside corner radii vs. cutter sizes',
            'Pocket depth vs. width: deep and narrow is slow',
            'Standard hole sizes? Threads clear of hole bottoms?',
            'Tolerances tighter than the function needs?',
            'Setups: how many times must the part be flipped?',
          ],
        },
      },
      { say: 'You find four things. Sharp inside pocket corners. A pocket 40 mm deep and 8 mm wide. A 5.3 mm hole. And every size at ±0.01 mm.' },
      { say: 'The 8 mm pocket needs a 6 mm cutter reaching 40 mm deep. Past three or four diameters deep, cutters bend and chatter, so they must go slowly.' },
      { say: 'The blanket ±0.01 is the biggest cost. Most of this part would work at ±0.1. Only the bearing bore may truly need it.' },
      {
        check: {
          ask: 'Which question to the customer will likely save the most money?',
          replies: ['Can the outside be painted?', 'Which features need ±0.01 mm, and can the rest be ±0.1?', 'Can you send the model in another format?'],
          right: 1,
          why: 'A tight tolerance on every feature means slow cuts, more inspection and more scrap everywhere. Opening the ones that do not matter cuts cost across the whole part.',
        },
      },
      {
        say: 'Learn the cost drivers well enough to put a rough price on each. Customers listen to dollars.',
        board: {
          title: 'Cost drivers, roughly',
          lines: [
            'Tight tolerance → slower cuts, more inspection, scrap',
            'Extra setups → handling, fixtures, error between',
            'Deep pockets, small radii → small, slow tools',
            'Odd sizes → special tools',
            'Volume spreads setup and fixture costs',
          ],
        },
      },
      { say: 'The part also needs three setups: top, bottom and one side. Moving one side feature to the top would save a setup.' },
      {
        solve: {
          title: 'What one setup costs',
          prompt: 'Each setup costs $150 once per batch to set up, plus 2 minutes of machine time per part at $90 an hour. A redesign removes one setup. For a batch of 500 parts, how much does it save, in dollars?',
          answer: 1650,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$1,650'],
          hints: [
            'Machine time saved: 500 × 2 minutes = 1,000 minutes. Turn that into hours.',
            '1,000 ÷ 60 × $90 = $1,500. Add the $150 setup.',
          ],
          solution: 'Machine time: 500 × 2 = 1,000 min = 16.7 h; 16.7 × $90 = $1,500. Plus the setup itself, $150. Total saved: $1,650 per batch.',
          after: '$1,650 a batch from one fewer flip. And again on every reorder.',
        },
      },
      { say: 'Now the email. Customers are busy. Lead with the good news, list each change with its reason, and never change their part without asking.' },
      {
        say: 'Keep it to one screen. A numbered list lets the customer answer point by point.',
        board: {
          title: 'The DFM feedback email',
          lines: [
            'Subject: part number, RFQ, DFM questions',
            'One line: we can make it; here is how to cut cost',
            'Numbered suggestions: change, reason, savings',
            'Ask, do not assume: the function is theirs',
            'What happens next, and by when',
          ],
        },
      },
      { say: 'Ethics: you do not know what this part does in a patient. Only the customer may open a tolerance, and in regulated work it is their record.' },
      {
        code: {
          title: 'A DFM feedback email',
          kind: 'write',
          prompt: 'Write a short email to the customer about the housing. Suggest at least two changes with reasons, ask a question about the tolerances, and say what happens next.',
          starter: 'Hi, your part is too hard to make. Fix it.',
          tests: [
            { name: '90 to 220 words', words: [90, 220] },
            { name: 'Three paragraphs or more', paragraphs: [3, null] },
            { name: 'Mentions the tolerances', uses: 'toleranc', flags: 'i' },
            { name: 'Mentions the corner radii', uses: 'radi(us|i)', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Says what happens next', uses: 'next|by (monday|tuesday|wednesday|thursday|friday)', flags: 'i' },
            { name: 'No orders to the customer', lacks: 'fix it', flags: 'i' },
          ],
          hints: [
            'Start with one line: you can make the part, and you see ways to lower the price.',
            'Number the suggestions. For each: the change, the reason, what it saves. End with a question and a date.',
          ],
          solution: 'Hi Dana,\n\nThanks for the RFQ for housing HX-200. We can make it, and we see a few changes that would lower the price without changing how it works.\n\n1. Inside pocket corners: could they have a 3 mm radius? Sharp corners cannot be cut with a round cutter and need extra work.\n2. Tolerances: every size is ±0.01 mm. Which features need that? If the rest could be ±0.1 mm, cutting and inspection get much faster.\n3. The side hole: if it can move to the top face, we save a setup, about $1,650 on 500 parts.\n\nThese are only suggestions, since you know how the part works. We will send the quote both ways by Friday. Could you reply on the tolerances by Wednesday?\n\nBest,\nAlex',
          review: 'Polite, short and specific: a numbered change with a reason for each, questions rather than orders, and a clear next step with a date.',
          after: 'That is a DFM email a customer can answer in five minutes. That speed wins jobs.',
        },
      },
      {
        check: {
          ask: 'The customer will not loosen a tolerance you think is too tight. What do you do?',
          replies: ['Quote it as drawn, with the extra cost and inspection it needs', 'Loosen it anyway; they will never know', 'Refuse the job'],
          right: 0,
          why: 'It is their part and their call. Quote it honestly as drawn. Making it to a looser tolerance than ordered would be shipping nonconforming parts.',
        },
      },
      {
        note: {
          prompt: 'Add three lines to the checklist for a process you know: molding, sheet metal or 3D printing.',
          example: 'Molding: even walls? Draft on every vertical face? No undercuts that need a side action?',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: the drawing review, and adding up tolerances to answer "will it always fit?"' },
    ],
    recap: [
      'A DFM review runs a customer’s part through a checklist before quoting: radii, depths, sizes, tolerances, setups.',
      'Blanket tight tolerances and extra setups are big cost drivers. Price them in dollars.',
      'A DFM email is short and numbered: change, reason, savings, a question, and what happens next.',
      'The function is the customer’s to judge. Suggest; never change their part without approval.',
    ],
    words: [
      { term: 'RFQ', means: 'Request for quote: a customer asks a shop to price making a part.' },
      { term: 'setup', means: 'Mounting a part in a new position on the machine to reach other features.' },
      { term: 'DFM checklist', means: 'A shop’s list of design features that drive cost, checked on every new part.' },
      { term: 'cost driver', means: 'A feature or choice that raises the cost of making a part.' },
      { term: '6061 aluminum', means: 'A common, easily machined aluminum alloy.' },
    ],
    homework: {
      deed: 'Write a DFM review of one product you own and send it to yourself',
      how: '1. Pick a product with plastic or metal parts you can see well: a kitchen tool, a phone stand, a toy. 2. Write a five-line checklist from this lesson and lesson one. 3. Look at the product with the checklist and note three things that make it harder or more costly to make or assemble. 4. Write a short, polite email to its imagined maker: a numbered list of three suggestions, each with a reason, and one question. 5. Send it to yourself or to a friend who likes making things, and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'mfg303-10',
    title: 'On the job: a tolerance stack-up before release',
    minutes: 14,
    goals: [
      'Build a tolerance loop and find the nominal gap',
      'Compute a worst-case and an RSS stack-up',
      'Recommend which to use, and report it to a manager',
    ],
    steps: [
      {
        say: 'Your manager forwards a drawing package: a shaft, two spacers, a bearing and a housing. Release is Friday. "Will the end gap ever close?"',
        board: {
          title: 'MFG 303 · Lesson 10: Will it always fit?',
          lines: [
            'The case: a gap check before drawing release',
            'A loop of dimensions around the gap',
            'Worst case: add the tolerances',
            'RSS: the statistical case',
            'Report the gap, the risk and the fix',
          ],
        },
      },
      { say: 'That is a tolerance stack-up. Most engineering teams keep a stack-up spreadsheet for it: one row per dimension in the loop.' },
      {
        say: 'Go around the loop in one direction. Sizes that open the gap are plus, those that close it are minus. The total is the nominal gap.',
        board: {
          title: 'The stack (mm)',
          lines: [
            'Housing bore depth   +50.00 ±0.10',
            'Bearing width        −15.00 ±0.05',
            'Spacer 1             −20.00 ±0.05',
            'Spacer 2             −14.50 ±0.05',
            'Nominal gap = 50 − 15 − 20 − 14.5 = 0.50',
          ],
        },
      },
      { say: 'Check the loop: it starts and ends at the gap, and each part appears once. A dimension left out of the loop is the usual mistake.' },
      {
        say: 'Worst case adds every tolerance. RSS takes the root of the sum of the squares, because all parts at their limits at once is rare.',
        board: {
          title: 'Worst case and RSS',
          lines: [
            'Worst case: ±(0.10 + 0.05 + 0.05 + 0.05) = ±0.25',
            'Gap: 0.25 to 0.75 mm, every assembly, always',
            'RSS: ±√(0.10² + 0.05² + 0.05² + 0.05²)',
            '= ±√0.0175 = ±0.13 mm',
            'RSS assumes centered, random, independent parts',
          ],
        },
      },
      {
        check: {
          ask: 'The worst-case gap is 0.25 to 0.75 mm. The bearing needs at least 0.20 mm of end play. Does it fit?',
          replies: ['Yes, always, even in the worst case', 'Only statistically', 'No'],
          right: 0,
          why: 'The smallest possible gap, 0.25 mm, is still above 0.20 mm. Worst case guarantees it for every assembly.',
        },
      },
      { say: 'Worst case is safe and costly: on long stacks it forces tight tolerances. RSS is cheaper, but a few assemblies in many thousands may not fit.' },
      { say: 'Use worst case for safety-critical fits or small batches. Use RSS for large volumes from stable, capable processes. Write down which you used.' },
      {
        solve: {
          title: 'The worst-case gap',
          prompt: 'A bracket gap: housing +30.00 ±0.08, two plates −12.00 ±0.04 each, and a washer −5.70 ±0.03 (all mm). What is the smallest gap in the worst case, in mm?',
          answer: 0.11,
          tolerance: 0.002,
          unit: 'mm',
          hints: [
            'Nominal gap = 30.00 − 12.00 − 12.00 − 5.70 = 0.30.',
            'Sum the tolerances: 0.08 + 0.04 + 0.04 + 0.03 = 0.19. Subtract from 0.30.',
          ],
          solution: 'Nominal = 30.00 − 24.00 − 5.70 = 0.30 mm. Worst-case variation = 0.08 + 0.04 + 0.04 + 0.03 = ±0.19. Smallest gap = 0.30 − 0.19 = 0.11 mm.',
          after: '0.11 mm at worst. Now see what statistics gives back.',
        },
      },
      {
        solve: {
          title: 'The RSS gap',
          prompt: 'Same bracket: tolerances ±0.08, ±0.04, ±0.04 and ±0.03 mm on a nominal gap of 0.30 mm. What is the smallest gap by RSS, in mm, to three decimals?',
          answer: 0.198,
          tolerance: 0.003,
          unit: 'mm',
          hints: [
            'Square each: 0.0064, 0.0016, 0.0016, 0.0009. Add them.',
            '√0.0105 ≈ 0.102. Subtract from 0.30.',
          ],
          solution: 'Sum of squares = 0.0064 + 0.0016 + 0.0016 + 0.0009 = 0.0105. √0.0105 = 0.102 mm. Smallest gap by RSS = 0.30 − 0.102 = 0.198 mm.',
          after: 'About 0.20 by RSS against 0.11 worst case. On long stacks that difference is the price of the part.',
        },
      },
      { say: 'Notice how much RSS gives back. But it is a bet on the process. If the parts come from an unknown supplier, the bet is weaker.' },
      {
        check: {
          ask: 'RSS says a gap is fine, but worst case shows it can close. The part is in a brake. What do you recommend?',
          replies: ['Trust RSS; it is cheaper', 'Design to worst case or tighten tolerances: a brake is safety-critical', 'Ship and watch the returns'],
          right: 1,
          why: 'For safety-critical fits, one failure in thousands is too many. Use worst case, or change the design so the stack is shorter or the tolerances tighter.',
        },
      },
      {
        say: 'The stack-up is part of a wider drawing review. A checker goes through the package with a list like this one before anything is released.',
        board: {
          title: 'The drawing review, in brief',
          lines: [
            'Every feature fully defined, and only once',
            'Datums match how the part is held and measured',
            'Tolerances tied to function, not habit',
            'Standard: ASME Y14.5 (U.S.), ISO GPS elsewhere',
            'Title block: material, finish, revision, units',
          ],
        },
      },
      { say: 'Reviewers mark up a PDF copy: a redline. Tools differ from company to company, but a dated, signed markup is the habit everywhere.' },
      { say: 'Then the answer goes back short: the question, the method, the result, the recommendation. Put the answer in the first line.' },
      {
        explain: {
          ask: 'Explain to your manager, in two or three sentences, when you would use worst case and when RSS.',
          look: ['worst case', 'RSS', 'safety', 'volume'],
          model: 'Worst case guarantees every assembly fits, so I use it for safety-critical fits and small batches. RSS allows looser, cheaper tolerances by assuming parts vary randomly around the middle, so I use it for high volumes from capable processes.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the first part off a new job, and the inspection that proves it.' },
    ],
    recap: [
      'A stack-up adds the dimensions around a loop: plus for those that open the gap, minus for those that close it.',
      'Worst case adds the tolerances; RSS takes the root of the sum of their squares.',
      'Worst case for safety-critical fits and small batches; RSS for high volume from capable processes.',
      'Report it short: question, method, result, recommendation. The answer goes first.',
    ],
    words: [
      { term: 'tolerance stack-up', means: 'Adding the tolerances around a chain of dimensions to find a gap’s range.' },
      { term: 'worst case', means: 'A stack-up that assumes every part is at its worst limit at once.' },
      { term: 'RSS', means: 'Root sum of squares: a statistical stack-up, √(t₁² + t₂² + …).' },
      { term: 'redline', means: 'A reviewer’s marked-up copy of a drawing, with comments and corrections.' },
      { term: 'drawing release', means: 'The point a drawing is approved and can be used to make parts.' },
    ],
    homework: {
      deed: 'Stack up ten coins: predict worst case and RSS, then measure',
      how: '1. Take 10 coins of one kind. The U.S. Mint lists a quarter as 1.75 mm thick; look up your coin. 2. With calipers if you have them, or a ruler laid across a stack, estimate the spread of single coins. Pick a tolerance from it, such as ±0.05 mm each. 3. Predict the stack’s height range by worst case (10 × tolerance) and by RSS (√10 × tolerance). 4. Stack the coins and measure. 5. Write a three-line report: question, both predictions, the result. Keep it with a photo.',
      link: 'https://www.usmint.gov/learn/coins-and-medals/circulating-coins',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'mfg303-11',
    title: 'On the job: first article inspection and Cpk',
    minutes: 14,
    goals: [
      'Check a first article against a ballooned drawing',
      'Name the FAI and PPAP packages customers ask for',
      'Compute Cpk and say whether a process is capable',
    ],
    steps: [
      {
        say: 'The housings from lesson nine are in production. The first one off the mill comes to you. Nothing more is made until it is proven.',
        board: {
          title: 'MFG 303 · Lesson 11: First article inspection',
          lines: [
            'The case: the first housing off the machine',
            'A ballooned drawing: a number on every requirement',
            'CMM program, results, the FAI report',
            'Then: is the process capable? Cpk',
          ],
        },
      },
      { say: 'First article inspection means measuring every requirement on the drawing, not a sample. Every size, every frame, every note.' },
      {
        check: {
          ask: 'What does a first article inspection check?',
          replies: ['A sample of the key dimensions', 'Every requirement on the drawing, notes included', 'Only the GD&T frames'],
          right: 1,
          why: 'An FAI proves the process can make everything the drawing asks for. That includes sizes, frames, material, finish and every note.',
        },
      },
      {
        say: 'To make sure nothing is missed, each requirement gets a numbered balloon on a copy of the drawing, and a row in the report.',
        board: {
          title: 'The ballooned drawing',
          lines: [
            'Each requirement gets a numbered balloon',
            'Each balloon a row: requirement, result, gauge, pass?',
            'Notes count: material, finish, thread class',
            'Aerospace: AS9102 forms · Automotive: PPAP',
            'Signed, dated, kept with the part number',
          ],
        },
      },
      { say: 'AS9102 is the aerospace standard. Its third form lists every characteristic and its result. Car makers ask for a PPAP package instead.' },
      { say: 'PPAP has eighteen elements, from design records to a signed part submission warrant. The customer chooses which are sent.' },
      {
        lab: {
          title: 'Inspecting a first article',
          at: 0,
          intro: 'Come to the demonstration table. Here is the first housing, its ballooned drawing and the CMM report beside it.',
          steps: [
            {
              do: 'Find balloon 7 on the drawing',
              see: 'Balloon 7 is the bearing bore: ⌀32.000 +0.025/−0.000 mm. The CMM line for 7 reads ⌀32.018. Inside the limits: pass.',
            },
            {
              do: 'Hand-check balloon 7 with a bore gauge',
              see: 'A bore gauge, set on a ring gauge, reads ⌀32.017. Within 0.001 of the CMM. Two methods agree, so you trust the number.',
            },
            {
              do: 'Check balloon 12, a hole position',
              ask: 'The frame allows ⌀0.10 at MMC. The hole is exactly at its MMC size, and the CMM reports position ⌀0.13. Verdict?',
              replies: ['Fail: at MMC size there is no bonus, and 0.13 is over 0.10', 'Pass: the CMM is rounding', 'Pass, with bonus'],
              right: 0,
              why: 'Bonus is actual size minus MMC size, and here that is zero. The allowed position is ⌀0.10, and ⌀0.13 is over it.',
            },
            {
              do: 'Read balloon 15, a note',
              see: 'Note 4: anodize per MIL-A-8625 Type II. The CMM cannot check it. You check the finisher’s certificate of conformance and attach it.',
            },
            {
              do: 'Sign the report',
              ask: 'One of 40 balloons failed. What goes on the FAI?',
              replies: ['The real result, marked fail, and a nonconformance report opened', 'The nominal value, so it passes', 'Nothing: leave the line blank'],
              right: 0,
              why: 'A record must show what was measured. Writing a false result is falsifying records: grounds for firing, and in aerospace or medical work it can break federal law.',
            },
          ],
          record: 'Write how you would tell the machinist and your manager about the failed hole.',
          after: 'That is an honest FAI. One fail on a first part is normal. Hiding it is not.',
        },
      },
      { say: 'The CMM gives numbers fast. Your judgment is in reading the drawing right, and in the honesty of the report.' },
      {
        say: 'One good part proves the program can make it. It does not prove it will every time. So inspection goes on through the run.',
        board: {
          title: 'One part is not a process',
          lines: [
            'FAI: at the start, and after any change',
            'In-process checks: a few parts each hour or shift',
            'Final inspection before shipping',
            'SPC charts to see drift before it makes scrap',
          ],
        },
      },
      {
        say: 'To know if a process is capable, measure many parts and compare its spread and center with the limits. That is Cpk.',
        board: {
          title: 'Process capability',
          lines: [
            'σ: the spread of the process (standard deviation)',
            'Cpk = min(USL − mean, mean − LSL) ÷ (3σ)',
            'Cpk ≥ 1.33: a common minimum',
            'Cpk ≥ 1.67: often asked for new or critical work',
            'Only on a stable process, with a good gauge',
          ],
        },
      },
      { say: 'Cpk looks at the nearer limit. A process can be tight but off-center, and Cpk catches that.' },
      { say: 'Its cousin Cp compares only the spread with the band and ignores the center. Cpk is the one customers usually ask for.' },
      {
        solve: {
          title: 'Cpk of the bore',
          prompt: 'The bore is toleranced 32.000 to 32.025 mm. Over 50 parts the mean is 32.015 mm and σ is 0.002 mm. What is the Cpk, to two decimals?',
          answer: 1.67,
          tolerance: 0.01,
          accept: ['1.667'],
          hints: [
            'USL − mean = 32.025 − 32.015 = 0.010. Mean − LSL = 0.015. Take the smaller.',
            '3σ = 0.006. Cpk = 0.010 ÷ 0.006.',
          ],
          solution: 'USL − mean = 0.010 mm; mean − LSL = 0.015 mm. The nearer limit gives 0.010. 3σ = 3 × 0.002 = 0.006. Cpk = 0.010 ÷ 0.006 = 1.67.',
          after: '1.67. Capable, even by the stricter standard. That is a page a customer likes to read.',
        },
      },
      {
        check: {
          ask: 'A process has a Cpk of 1.0 against a customer minimum of 1.33, and its mean sits near one limit. What helps first?',
          replies: ['Center the process in the tolerance', 'Widen the tolerance yourself', 'Inspect fewer parts'],
          right: 0,
          why: 'Off-center processes lose Cpk to the nearer limit. Moving the mean to the middle raises Cpk without changing the spread. Only the customer can change the tolerance.',
        },
      },
      { say: 'The results go to the customer as one package: the FAI report, material and finish certificates, and the capability study.' },
      {
        note: {
          prompt: 'Write the columns you would put in your own inspection report, and why each matters.',
          example: 'Balloon no., requirement, result, gauge used, pass or fail, inspector and date.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the part that fails, and what a good shop does about it.' },
    ],
    recap: [
      'A first article inspection checks every requirement on a ballooned drawing, notes included.',
      'Aerospace uses AS9102 forms; automotive uses PPAP. Both are signed records kept with the part.',
      'Cpk = min(USL − mean, mean − LSL) ÷ 3σ. 1.33 is a common minimum, 1.67 for new or critical work.',
      'Report what you measured, always. Falsifying an inspection record is never acceptable.',
    ],
    words: [
      { term: 'FAI', means: 'First article inspection: a full check of every requirement on the first part made.' },
      { term: 'ballooned drawing', means: 'A drawing copy with a numbered balloon on every requirement.' },
      { term: 'AS9102', means: 'The aerospace standard for first article inspection and its forms.' },
      { term: 'PPAP', means: 'Production part approval process: the automotive approval package.' },
      { term: 'Cpk', means: 'A capability index comparing a process’s spread and center with the nearer limit.' },
      { term: 'certificate of conformance', means: 'A supplier’s signed statement that its work met the requirements.' },
    ],
    homework: {
      deed: 'Balloon a drawing of a small object, measure it and write an FAI table',
      how: '1. Pick a small rigid object: a LEGO brick, a key, a plastic bottle cap. 2. Sketch it in two views and give it 6 to 8 dimensions with tolerances you think it needs. 3. Number each requirement with a circled balloon. 4. Measure each one with what you have, and write a table: balloon, requirement, result, gauge, pass or fail. 5. Sign and date the bottom. Keep the sketch and the table together.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'mfg303-12',
    title: 'On the job: a nonconformance and its root cause',
    minutes: 14,
    goals: [
      'Contain a quality problem and write a clear NCR',
      'Choose a disposition and know who must approve it',
      'Find a root cause with the 5 whys and pick a fix that lasts',
    ],
    steps: [
      {
        say: 'Monday morning. The in-process check finds bore 7 undersize on six housings from the night shift. Your phone rings.',
        board: {
          title: 'MFG 303 · Lesson 12: When a part fails',
          lines: [
            'Contain: stop, tag and count',
            'Report: the nonconformance report (NCR)',
            'Decide: the material review board',
            'Fix the cause: 5 whys, fishbone, 8D',
          ],
        },
      },
      { say: 'First, contain. Stop the machine, tag the bad parts, put them in a locked hold area, and check every part made since the last good check.' },
      {
        check: {
          ask: 'What is the first thing to do when bad parts are found?',
          replies: ['Find out whose fault it was', 'Stop, quarantine suspect parts and find how many are affected', 'Rework them quietly'],
          right: 1,
          why: 'Containment comes first: keep bad parts from moving on or shipping. Blame helps nobody, and quiet rework hides the problem.',
        },
      },
      {
        say: 'Then the report. An NCR is read by people who were not there, so it holds facts and numbers, not opinions.',
        board: {
          title: 'The NCR',
          lines: [
            'What: part, lot, balloon, requirement vs. result',
            'How many: found, suspect, already shipped',
            'Where and when it was found',
            'Photos and measurements attached',
            'Disposition and sign-offs',
          ],
        },
      },
      {
        say: 'The disposition is what happens to the parts. Only some may be decided by the shop alone.',
        board: {
          title: 'Dispositions',
          lines: [
            'Rework: bring it back to the drawing',
            'Repair: usable but not to drawing; needs approval',
            'Use as is: needs engineering, often the customer',
            'Scrap',
            'Return to supplier (for bought parts)',
          ],
        },
      },
      { say: 'A material review board decides: quality, engineering, and often the customer. An undersize bore can be bored again to size, so these may be reworked.' },
      { say: 'Reworked parts are inspected again like new ones. Rework that is not on the record is as bad as a false result.' },
      {
        solve: {
          title: 'What is at risk between checks',
          prompt: 'Each housing costs $85 in material and machine time. The bore is checked every 4 hours, and the machine makes 6 parts an hour. If a fault starts just after a check, how much product is at risk before the next check, in dollars?',
          answer: 2040,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$2,040'],
          hints: [
            'Parts made between checks: 4 hours × 6 parts an hour.',
            '24 parts × $85.',
          ],
          solution: 'Parts between checks = 4 × 6 = 24. Value at risk = 24 × $85 = $2,040. Checking every 2 hours halves it to $1,020, at the cost of more inspection time.',
          after: '$2,040 in one gap. That is how check frequency is set: the cost of checking against the cost of not.',
        },
      },
      {
        say: 'Now the cause. Ask why, and keep asking, until you reach something a process change can fix.',
        board: {
          title: 'Root cause: 5 whys',
          lines: [
            'Why undersize? A worn insert let the boring bar push off.',
            'Why worn? It ran past its life.',
            'Why? Its tool-life count was copied from another job.',
            'Why? No one checks tool life when a program is copied.',
            'Fix: tool life set per job, on the review checklist',
          ],
        },
      },
      { say: 'Stop at a cause you can fix with a process, not a person. "Operator error" is almost never the root. Ask why the error was possible.' },
      { say: 'Bigger problems get an 8D: eight disciplines, from forming a team through containment, root cause and the fix, to preventing it elsewhere.' },
      { say: 'When the cause is unclear, a fishbone diagram helps: list causes under machine, method, material, people, measurement and environment.' },
      {
        check: {
          ask: 'Which is the stronger root cause and corrective action?',
          replies: ['Retrain the operator to be more careful', 'Tool life was not set per job; add it to the program review checklist', 'The parts were bad; scrap them'],
          right: 1,
          why: 'Retraining relies on people never slipping, and scrapping fixes nothing. Changing the review checklist stops the same cause on every future job.',
        },
      },
      {
        code: {
          title: 'Write the NCR description',
          kind: 'write',
          prompt: 'Write the description section of an NCR for the six undersize housings: what was found, how many, where, the containment, and the proposed disposition.',
          starter: 'Some parts were bad. We fixed it.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Says how many', uses: '\\b6\\b|six', flags: 'i' },
            { name: 'Names the defect', uses: 'undersize', flags: 'i' },
            { name: 'Gives a measured value', uses: '\\d+\\.\\d+' },
            { name: 'Describes containment', uses: 'quarantin|hold|contain', flags: 'i' },
            { name: 'Proposes a disposition', uses: 'rework|scrap', flags: 'i' },
            { name: 'No blame', lacks: 'fault|blame|careless|lazy', flags: 'i' },
          ],
          hints: [
            'Start with the part number, the lot and the requirement, then the measured results.',
            'Then: where and when it was found, what was held, and what you propose for the parts.',
          ],
          solution: 'Part HX-200, lot 1147, balloon 7: bearing bore, required ⌀32.000 to 32.025 mm. Six parts from the night shift measured undersize, ⌀31.988 to 31.994 mm, at the 6:00 a.m. in-process check. The machine was stopped. All 24 parts made since the last good check were placed on hold and measured; the other 18 are in tolerance. None have shipped. Proposed disposition: rework the six by re-boring to size, then inspect them again in full. Root cause investigation is open.',
          review: 'Facts and numbers only: the requirement, the results, the count, containment and a proposed disposition, with no blame.',
          after: 'Facts, numbers and actions. Anyone can act on that without calling you.',
        },
      },
      { say: 'Ethics again. Never mix bad parts in with good ones to ship. If any escaped, tell the customer early: contracts usually require it.' },
      {
        explain: {
          ask: 'Explain in your own words why "operator error" is rarely a good root cause.',
          look: ['process', 'why', 'prevent', 'system'],
          model: 'People will always slip sometimes. If the process lets one slip make a bad part, the cause is the process. Ask why the error was possible and change the system, so it cannot happen again with anyone.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit three. Next lesson your own project begins. Find a small product you can take apart.' },
    ],
    recap: [
      'Contain first: stop, tag, hold and count every suspect part, including any that shipped.',
      'An NCR holds facts and numbers. Rework and scrap are routine; repair and use-as-is need engineering and often customer approval.',
      'Ask why until you reach a process you can change. "Operator error" is rarely the root.',
      'Never hide or mix in bad parts. Tell the customer early if any escaped.',
    ],
    words: [
      { term: 'NCR', means: 'Nonconformance report: the record of a part that does not meet its requirements.' },
      { term: 'containment', means: 'The first actions that stop bad parts from moving on or shipping.' },
      { term: 'disposition', means: 'The decision on what to do with nonconforming parts.' },
      { term: 'MRB', means: 'Material review board: the group that decides dispositions.' },
      { term: '5 whys', means: 'Asking why again and again until you reach a root cause.' },
      { term: '8D', means: 'Eight disciplines: a structured, team-based problem-solving report.' },
    ],
    homework: {
      deed: 'Write an NCR and a 5 whys for a real small problem at home',
      how: '1. Pick a small, real defect you live with: a drawer that sticks, a lid that does not seal, a shelf that wobbles. Do not take apart anything electrical. 2. Write a short NCR: what, where, since when, and a measurement if you can make one. 3. Do a 5 whys until you reach something you could change. 4. Write one fix that removes the cause, not just the symptom. 5. Keep the page, with a photo of the problem.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'mfg303-13',
    title: 'Your project: plan a DFM and inspection study',
    minutes: 12,
    goals: [
      'Choose a safe, suitable product for a DFM and inspection study',
      'Pick one part to draw and inspect, and state its function',
      'Match your measuring tools to the tolerances you can judge',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For the next four lessons you run one real project: a DFM and inspection study of a small product you own.',
        board: {
          title: 'MFG 303 · Lesson 13: Plan your project',
          lines: [
            'Unit 4: Your Project',
            'One small product you own, studied like a pro',
            'Tear down · score · draw · measure · improve',
            'Plan, do, check and improve, finish and show',
          ],
        },
      },
      { say: 'By the end you will have a DFA worksheet, a drawing with GD&T, a measurement study, a redesign and a short report. All of it is yours to keep.' },
      { say: 'A real project starts with the question, not the tools. What do you want to know when it is done?' },
      {
        say: 'First, the product. It should be small, mechanical, and yours to take apart.',
        board: {
          title: 'Choosing the product',
          lines: [
            'Mechanical, 5 to 25 parts, opens with hand tools',
            'Yours to take apart: broken or cheap is fine',
            'Not: anything that plugs into the wall',
            'Not: sealed lithium batteries or strong springs',
            'Good: stapler, click pen, flashlight, kitchen gadget',
          ],
        },
      },
      { say: 'Safety first. Take out any batteries before you start, and wear safety glasses when you pry clips. Plastic snaps can fly.' },
      {
        check: {
          ask: 'Which is the best product for this project?',
          replies: ['A microwave oven', 'A hand-crank pencil sharpener you no longer need', 'A phone with a sealed battery'],
          right: 1,
          why: 'The sharpener is mechanical, safe and has a dozen or so parts. A microwave holds a high-voltage capacitor, and sealed lithium batteries can catch fire if punctured.',
        },
      },
      {
        say: 'Your plan fits on one page. Keep it short: a plan you can read in a minute is a plan you will follow.',
        board: {
          title: 'The plan, one page',
          lines: [
            'The product, and why you chose it',
            'Questions: where is the cost? what would I measure?',
            'One part to draw and inspect, and its job',
            'Tools you have: ruler, calipers, scale, phone camera',
            'Dates for the next three steps',
          ],
        },
      },
      { say: 'Pick one part to draw and inspect: one with a fit that matters. A cap that snaps on, a shaft in a hole, a slot something slides in.' },
      { say: 'Write its function in one line. Every tolerance you choose later comes from that line, so make it clear.' },
      {
        say: 'Now check your gauge, because it sets what you can judge. Use the rule of ten from lesson four.',
        board: {
          title: 'Your gauge sets your limits',
          lines: [
            'Steel ruler: reads 0.5 to 1 mm',
            'Digital calipers: show 0.01 mm; trust about ±0.02',
            'Kitchen scale: 1 g',
            'Rule of ten: gauge ≈ tolerance band ÷ 10',
          ],
        },
      },
      {
        solve: {
          title: 'Can your gauge judge it?',
          prompt: 'Your part has a slot that must be 6.0 ± 0.2 mm wide. By the rule of ten, what is the coarsest gauge resolution you should use, in mm?',
          answer: 0.04,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'The tolerance band is 0.2 + 0.2 = 0.4 mm.',
            'A tenth of 0.4.',
          ],
          solution: 'Band = 0.4 mm. Rule of ten: 0.4 ÷ 10 = 0.04 mm. A ruler (0.5 mm) is far too coarse; calipers reading 0.01 mm will do.',
          after: '0.04 mm. A ruler cannot judge that slot; calipers can.',
        },
      },
      { say: 'If you only have a ruler, pick a feature with a looser tolerance, or borrow calipers. Choosing what you can honestly measure is real engineering.' },
      {
        check: {
          ask: 'Your plan’s question is "Is this product good?" How do you sharpen it?',
          replies: ['Leave it broad', '"Which two parts could be merged, and does the cap’s fit hold its tolerance?"', '"Is it pretty?"'],
          right: 1,
          why: 'A sharp question tells you what to do and when you are done. "Good" cannot be measured; a part count and a fit can.',
        },
      },
      { say: 'Last, decide how you will show it: a PDF, a portfolio page, a few slides. Plan your photos from the start.' },
      {
        note: {
          prompt: 'Write your product, the one part you will draw, and that part’s function in one line.',
          example: 'A click pen. The cam ring. It must turn a set amount each click so the tip locks out or in.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is the plan itself, written in real life. Next lesson you open the product up.' },
    ],
    recap: [
      'Your project: a DFM and inspection study of one small mechanical product you own.',
      'Choose safely: nothing that plugs in, no sealed lithium batteries, safety glasses when prying.',
      'Pick one part with a fit that matters, and write its function in one line.',
      'Your gauge limits what you can judge: about a tenth of the tolerance band.',
    ],
    words: [
      { term: 'project plan', means: 'A short page of what you will do, why, with what, and by when.' },
      { term: 'scope', means: 'What the project covers, and just as important, what it does not.' },
      { term: 'function', means: 'The job a part or feature must do; tolerances follow from it.' },
    ],
    homework: {
      deed: 'Write a one-page plan for your DFM and inspection study',
      how: '1. Choose your product using today’s list, and photograph it whole. 2. Write the plan: the product and why, two or three sharp questions, the one part you will draw and its function, the tools you have, and dates for the next three steps. 3. Check your gauge against the tolerance you expect, using the rule of ten. 4. Save the page and the photo in a project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'mfg303-14',
    title: 'Your project: tear down, score and draw',
    minutes: 14,
    goals: [
      'Tear down your product with a photo record and a bill of materials',
      'Score it with a DFA worksheet',
      'Draw your one part with datums and tolerances from its function',
    ],
    steps: [
      {
        say: 'Today you do the study. Have your plan and your product in front of you. Start with your phone camera, not the screwdriver.',
        board: {
          title: 'MFG 303 · Lesson 14: Do the work',
          lines: [
            'Tear down with a photo at every step',
            'Bill of materials and the DFA worksheet',
            'Draw your one part: datums, sizes, frames',
            'Save everything, with dates',
          ],
        },
      },
      { say: 'Photograph the whole product, then each step of the teardown. The photos are your memory, and the first page of your report.' },
      { say: 'Lay the parts out in a tray, in the order they came out. Reassembly is easier, and the order is data.' },
      {
        say: 'As the parts come out, build a bill of materials. For each, guess how it was made. The part itself leaves clues.',
        board: {
          title: 'Bill of materials',
          lines: [
            'Item | name | qty | material | how made',
            'How made: molded, stamped, machined, bought',
            'Clues: ejector marks, parting lines, burrs',
            'Count every screw, spring and label',
          ],
        },
      },
      {
        lab: {
          title: 'Teardown of a click pen',
          at: 0,
          intro: 'Come to the demonstration table. We tear down a click pen together, the way you will your own product.',
          steps: [
            {
              do: 'Unscrew the barrel and lay out the parts',
              see: 'Barrel, grip, nose cone, refill, spring, plunger, cam ring, clip: eight parts, laid left to right in the order they came out.',
            },
            {
              do: 'Look closely at the barrel',
              ask: 'You see a small round mark at one end and a faint line along its length. How was it made?',
              replies: ['Injection molded: an ejector pin mark and a parting line', 'Machined from solid bar', '3D printed'],
              right: 0,
              why: 'Ejector pins push a molded part out of the mold and leave round marks. The parting line is where the two mold halves met.',
            },
            {
              do: 'Ask the three questions of the clip',
              ask: 'The clip is the same plastic as the barrel and does not move. What do the questions say?',
              replies: ['Merge it: mold the clip into the barrel', 'Keep it separate', 'Make it out of steel'],
              right: 0,
              why: 'All three answers are no, so it could be molded in, as many pens do. If it had to flex like spring steel, the material question would say keep it.',
            },
            {
              do: 'Time the reassembly',
              see: 'Putting it back together takes about 30 seconds. The spring and cam ring are fiddly: each must go in the right way round.',
            },
          ],
          record: 'Write which pen part you would merge, and which you would mistake-proof.',
          after: 'Eight parts, two clues, one merge. Your own product gets the same treatment.',
        },
      },
      { say: 'Clues like these tell you the process, and the process tells you much of the cost.' },
      {
        say: 'Now the worksheet from lesson five, on the pen: one line per part, times, the three questions.',
        board: {
          title: 'DFA worksheet',
          lines: [
            'One line per part, fasteners too',
            'Handling + insertion seconds: estimate or time it',
            'Three questions → yes or no',
            'Efficiency = 3 × N_min ÷ T',
          ],
        },
      },
      {
        solve: {
          title: 'The pen’s DFA score',
          prompt: 'The pen has 8 parts and took 30 s to assemble. Your count of parts that pass the three questions is 5. What is its design efficiency, in percent?',
          answer: 50,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.5'],
          hints: [
            'Efficiency = 3 × N_min ÷ T.',
            '3 × 5 ÷ 30 = 15 ÷ 30.',
          ],
          solution: 'Efficiency = 3 × 5 ÷ 30 = 15 ÷ 30 = 0.50, or 50%.',
          after: 'Fifty percent. A product sold by the billion gets studied hard. Yours may score lower, and that is fine.',
        },
      },
      { say: 'Now your own product. Expect surprises: a screw hidden under a label, or a part glued that looked snapped.' },
      {
        say: 'Then draw your one part. Pencil and paper are fine. Free CAD makes a better portfolio piece: FreeCAD is open source, and Onshape has a free plan.',
        board: {
          title: 'Draw your one part',
          lines: [
            'Two or three views, dimensioned',
            'Datums from how it sits in the product',
            '± only where it fits something',
            'One or two frames: flatness, position, perpendicularity',
            'Title block: name, units, scale, date, rev A',
          ],
        },
      },
      { say: 'Base each tolerance on function. A cap fit needs a tight size; an outside edge can be loose. Write a one-line reason beside each tight one.' },
      {
        check: {
          ask: 'Your part is a knob that slides onto a 6 mm shaft. Which feature deserves the tightest tolerance?',
          replies: ['The outside diameter of the knob', 'The bore that fits the shaft', 'The lettering on its face'],
          right: 1,
          why: 'The bore decides whether the knob fits and holds. The outside only has to feel right in the hand.',
        },
      },
      { say: 'Common mistakes: a dimension given twice, a datum nobody could hold against, and a position frame with no datums.' },
      { say: 'Give each feature one dimension, from its datums. Then ask: could a stranger make this part from the page alone?' },
      {
        check: {
          ask: 'You put a position frame on a hole but give it no datums. What is wrong?',
          replies: ['Nothing', 'Position needs datums to say where the hole is measured from', 'Position always needs MMC'],
          right: 1,
          why: 'Position locates a feature relative to something. Without datums, nobody knows where true position is.',
        },
      },
      {
        explain: {
          ask: 'Explain why you chose your datums, as you would to a machinist reading your drawing.',
          look: ['datum', 'function', 'sits', 'measured'],
          model: 'I chose the bottom face as A because the part sits on it in the product, and the bore as B because the shaft locates it there. Everything that matters is measured from those, the way the part is used.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is to finish this for your own product: photos, bill of materials, worksheet and drawing. Next lesson, you measure.' },
    ],
    recap: [
      'Photograph every step and lay parts out in order. The photos start your report.',
      'A bill of materials lists each part, its material and how it was made, judged from clues on the part.',
      'Score the product with the DFA worksheet; efficiency = 3 × N_min ÷ T.',
      'Draw your part with datums from how it sits, and tight tolerances only where its function needs them.',
    ],
    words: [
      { term: 'bill of materials', means: 'A list of every part in a product, with quantity, material and source.' },
      { term: 'teardown', means: 'Taking a product apart in order, with a record, to study it.' },
      { term: 'ejector pin mark', means: 'A small round mark left where a pin pushed a part out of its mold.' },
      { term: 'parting line', means: 'The faint line where two halves of a mold met.' },
      { term: 'title block', means: 'The box on a drawing with its name, units, scale, date and revision.' },
    ],
    homework: {
      deed: 'Tear down your product, score it and draw your one part',
      how: '1. With batteries out and safety glasses on, take your product apart, photographing each step. 2. Write a bill of materials: item, name, quantity, material, how made. 3. Fill out a DFA worksheet and compute the efficiency. 4. Draw your one part on paper or in free CAD: views, datums, sizes, one or two frames, and a title block marked rev A. 5. Save the photos, sheet and drawing in your project folder.',
      link: 'https://www.onshape.com/en/products/free',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'mfg303-15',
    title: 'Your project: measure, check and improve',
    minutes: 13,
    goals: [
      'Measure key features repeatedly and judge your own gauge',
      'Have your drawing checked by someone else and fix what they find',
      'Propose a redesign and record it as revision B',
    ],
    steps: [
      {
        say: 'Today you check your own work, the way you would check a supplier’s. Measure, judge your gauge, then let someone find what you missed.',
        board: {
          title: 'MFG 303 · Lesson 15: Check and improve',
          lines: [
            'Measure your part like an inspector',
            'Repeat it: how much is the gauge?',
            'Have someone else read your drawing',
            'Improve the drawing and the design',
          ],
        },
      },
      {
        say: 'Pick two or three features from your drawing, the ones its function depends on, and measure each five times.',
        board: {
          title: 'Your measurement study',
          lines: [
            'Two or three key features from your drawing',
            'Each measured 5 times, part set down between',
            'If you can, a second person measures too',
            'Record: mean, range, gauge, room temperature',
            'Compare the range with the tolerance band',
          ],
        },
      },
      { say: 'Note the room temperature. You saw in lesson four what warmth does to steel. Plastic grows several times more per degree.' },
      {
        solve: {
          title: 'The mean of five readings',
          prompt: 'Five readings of a bore: 6.02, 6.04, 6.01, 6.03 and 6.05 mm. What is the mean, in mm?',
          answer: 6.03,
          tolerance: 0.002,
          unit: 'mm',
          hints: [
            'Add them: 6.02 + 6.04 + 6.01 + 6.03 + 6.05.',
            '30.15 ÷ 5.',
          ],
          solution: 'Sum = 30.15 mm. Mean = 30.15 ÷ 5 = 6.03 mm.',
          after: '6.03 mm. Now the spread, which tells you more than the mean.',
        },
      },
      { say: 'Range is highest minus lowest. If it is more than about a third of the tolerance band, your gauge or method is too rough for that feature.' },
      {
        solve: {
          title: 'How much of the band?',
          prompt: 'Those readings run from 6.01 to 6.05 mm. The bore is toleranced 6.00 to 6.10 mm, a band of 0.10 mm. What percent of the band is the range?',
          answer: 40,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['0.4'],
          hints: [
            'Range = 6.05 − 6.01.',
            '0.04 ÷ 0.10, as a percent.',
          ],
          solution: 'Range = 6.05 − 6.01 = 0.04 mm. 0.04 ÷ 0.10 = 0.40, or 40% of the band.',
          after: 'Forty percent. Too rough to judge that bore with confidence.',
        },
      },
      {
        check: {
          ask: 'Your readings’ range is 40% of the band. What is a sound next step?',
          replies: ['Call the part good anyway', 'Improve the method or gauge, and note the limit in your report', 'Delete the worst reading'],
          right: 1,
          why: 'Measure more carefully (same spot, same pressure, let it settle) or borrow a better gauge, and say plainly what your gauge could and could not judge.',
        },
      },
      { say: 'Good method matters: the same spot each time, the same light pressure, the part clean and settled to room temperature.' },
      { say: 'Be honest with the data. A study that found a problem and said so is a better portfolio piece than one that hid it.' },
      {
        say: 'Now a peer check, a drawing review in small. In industry a checker signs the drawing. Here, a friend or classmate is your checker.',
        board: {
          title: 'Peer check of your drawing',
          lines: [
            'Give it to someone without explaining it',
            'Ask them to say what each frame means',
            'Ask: could you make this from the drawing alone?',
            'Every question they ask is a fix',
            'Record their questions and your changes',
          ],
        },
      },
      { say: 'Do not explain or defend while they read. Just listen, and write down every question.' },
      {
        say: 'Then improve. Pull the best ideas from your own work so far.',
        board: {
          title: 'Improve: the redesign',
          lines: [
            'From your DFA: two parts you would merge',
            'From your bill of materials: a cheaper process',
            'From your measuring: a tolerance to open or tighten',
            'Sketch the change; estimate the new efficiency',
            'Rev B of the drawing, with a change note',
          ],
        },
      },
      { say: 'A change note says what changed and why: "Rev B: slot opened to ±0.3; the function needs only ±0.3, and calipers can check it."' },
      {
        check: {
          ask: 'Your redesign merges two parts but needs a much more complex mold. What should your report say?',
          replies: ['Only the lower part count', 'The part count, the extra tooling, and the volume it would take to pay off', 'Nothing about cost'],
          right: 1,
          why: 'A redesign is judged on total cost. Give the saving per unit and the extra tooling, so a reader can see when it pays back.',
        },
      },
      { say: 'Check your numbers once more: re-add the DFA times, recompute the efficiency, and confirm every rev B dimension matches its change note.' },
      {
        note: {
          prompt: 'Write the most useful thing your checker found, and how you fixed it.',
          example: 'She could not tell which face was datum A. I added the datum symbol and a note on how the part sits.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish it, and learn how to show it.' },
    ],
    recap: [
      'Measure each key feature five times and compare the range with the tolerance band.',
      'If the range eats much of the band, improve the method or gauge, and say what you could not judge.',
      'A peer check finds what you cannot see: every question is a fix to the drawing.',
      'Record improvements as rev B with a change note, and judge a redesign on total cost.',
    ],
    words: [
      { term: 'range', means: 'The highest reading minus the lowest.' },
      { term: 'mean', means: 'The average: the sum of the readings divided by how many there are.' },
      { term: 'revision', means: 'A numbered or lettered version of a drawing, with a note of what changed.' },
      { term: 'change note', means: 'A short record of what changed in a revision and why.' },
    ],
    homework: {
      deed: 'Measure your part, get a peer check and draw revision B',
      how: '1. Measure two or three key features of your part five times each and write a table: readings, mean, range, gauge, room temperature. 2. Compare each range with its tolerance band. 3. Give your drawing to a friend or family member without explaining it, and write down every question they ask. 4. Draw rev B with the fixes and one redesign idea, and add a change note. 5. Save the table, the questions and rev B in your project folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'mfg303-16',
    title: 'Your project: finish, show it, and what comes next',
    minutes: 13,
    goals: [
      'Write a short report that leads with your finding',
      'Describe your project in a résumé line and an interview story',
      'Choose what to learn next in manufacturing and quality',
    ],
    steps: [
      {
        say: 'Last lesson. Today you turn a folder of notes into something you can hand to an employer. Short, clear and honest.',
        board: {
          title: 'MFG 303 · Lesson 16: Finish and show',
          lines: [
            'A short report anyone can follow',
            'A portfolio page with photos and the drawing',
            'One résumé line, one interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report is two pages at most. Every section is something you already made.',
        board: {
          title: 'The report, two pages',
          lines: [
            'Summary: what you studied and the top finding',
            'Teardown: photos, bill of materials, DFA score',
            'Drawing: rev B, with the reason for each change',
            'Measuring: method, results, what your gauge could judge',
            'Recommendations, and what you would do next',
          ],
        },
      },
      { say: 'Put the finding first. "Merging the clip into the barrel raises efficiency from 18 to 31 percent" beats three paragraphs of background.' },
      { say: 'A portfolio page is the report in pictures: the product, the exploded parts, the drawing, a table of readings, the redesign sketch.' },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write the summary paragraph of your project report: the product, what you did, your top finding with a number, and one recommendation.',
          starter: 'I took apart a thing and it was interesting.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'Mentions the DFA score', uses: 'DFA|efficien', flags: 'i' },
            { name: 'Mentions measuring', uses: 'measur', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Names the product, not “a thing”', lacks: '\\bthing\\b', flags: 'i' },
          ],
          hints: [
            'One sentence each: the product; what you did; the top finding with its number; the recommendation.',
            'Use your real numbers: part count, DFA efficiency before and after, and one measurement result.',
          ],
          solution: 'I studied a 14-part desktop stapler for design for manufacture and assembly. I tore it down, built a bill of materials, scored it with a DFA worksheet, drew its anvil plate with GD&T, and measured three features five times each. Its DFA efficiency was 18%. Merging the two side plates and the base into one stamped part would raise it to about 31%. My calipers were good enough for two features but too rough for the slot width, so I recommend opening that tolerance to ±0.3 mm, which the function allows.',
          review: 'A real product, a clear finding with numbers, an honest note on measuring, and one concrete recommendation.',
          after: 'That paragraph is your project in thirty seconds. It is also your interview answer.',
        },
      },
      {
        say: 'On a résumé, one or two lines: a strong verb, what you did, and a number.',
        board: {
          title: 'On a résumé',
          lines: [
            'Verb + what + number',
            'Performed DFA teardown of a 14-part stapler;',
            '  proposed redesign raising efficiency 18% → 31%',
            'Drew GD&T drawing (ASME Y14.5); measured 3',
            '  features and documented gauge limits',
          ],
        },
      },
      { say: 'Use your real numbers. Never inflate them. An interviewer may ask you to explain every number on the page, and good ones do.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Responsible for various engineering tasks', 'Measured 3 features 5 times each; found the ruler too rough for one and changed method', 'Passionate about manufacturing'],
          right: 1,
          why: 'It says what you did, with numbers, and shows judgment. The others could be written by anyone about anything.',
        },
      },
      {
        say: 'In an interview, tell it as a story. STAR is a common shape for it.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: the product and why you chose it',
            'Task: the questions you set',
            'Action: teardown, drawing, measuring',
            'Result: the numbers, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks what went wrong in your project. What is the best answer?',
          replies: ['Nothing went wrong', 'My calipers used 40% of one tolerance band, so I changed method and noted the limit', 'I do not remember'],
          right: 1,
          why: 'Interviewers ask this to see judgment. A real problem, what you did about it, and what you learned is exactly what they want to hear.',
        },
      },
      {
        say: 'And what to learn next. These are common next steps for manufacturing and quality work.',
        board: {
          title: 'What to learn next',
          lines: [
            'CAD with drawings: FreeCAD, Onshape or Fusion',
            'GD&T: ASME Y14.5 courses; ASME GDTP certification',
            'Quality: ASQ CQI, CQT or CCT certifications',
            'Shop time: a makerspace or community college lab',
            'Statistics: SPC and capability in a spreadsheet',
          ],
        },
      },
      { say: 'Certifications come after experience, and each has its own rules. Check the current requirements on ASME’s and ASQ’s own sites.' },
      { say: 'Manufacturing engineers, quality engineers, inspectors and metrology techs all do what you did here, every day.' },
      { say: 'Send your page to one person who works in the field, or to a teacher, and ask for one piece of advice. Most people are glad to give it.' },
      {
        explain: {
          ask: 'Explain your project in three sentences, as you would to a hiring manager at a machine shop.',
          look: ['DFA', 'drawing', 'measured', 'result'],
          model: 'I tore down a 14-part stapler, scored it with a DFA worksheet and found a merge that raises efficiency from 18 to 31 percent. I drew one part with GD&T and measured it, and found my gauge too rough for one feature. I changed the method and the tolerance, and documented it all.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of MFG 303. You can design a part to be made, draw it to be trusted, hold it and check it. Well done.' },
    ],
    recap: [
      'A good report is two pages and leads with the finding, with real numbers.',
      'On a résumé: verb, what, number. In an interview: situation, task, action, result.',
      'Show what went wrong and what you did. Judgment is what employers look for.',
      'Next: CAD with drawings, GD&T training, quality certifications, and time in a real shop.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your work, with pictures, that shows what you can do.' },
      { term: 'STAR', means: 'Situation, task, action, result: a shape for telling a work story.' },
      { term: 'GDTP', means: 'ASME’s certification for GD&T professionals.' },
      { term: 'CQI', means: 'Certified Quality Inspector, a certification from ASQ.' },
    ],
    homework: {
      deed: 'Finish your project report and share it with one person',
      how: '1. Write the two-page report: summary first, then teardown, drawing, measuring and recommendations, using your saved photos and tables. 2. Make one portfolio page or slide with the best photo, the rev B drawing and your top number. 3. Write one résumé line and a four-line STAR story. 4. Send the report to one person (a teacher, a friend in the field, or a family member) and ask for one piece of advice. 5. Keep the report, the page and their reply.',
      link: 'https://asq.org/cert',
    },
  },
];

export const EXAM = [
  {
    ask: 'A pocket is drawn with a perfectly square inside corner. What is the manufacturing problem?',
    replies: ['A round cutter cannot cut a sharp inside corner, so it needs a radius', 'The pocket will be too deep', 'The corner will be too strong', 'It makes the tolerance looser'],
    right: 0,
    why: 'A spinning cutter is round, so an inside corner always has at least its radius. Drawing a radius a little bigger than the cutter lets it cut in one pass. A sharp corner is also a stress point.',
  },
  {
    ask: 'An assembly needs at least 4 parts and takes 48 seconds to assemble. Its design efficiency, 3 × N_min ÷ T, is:',
    replies: ['12%', '25%', '33%', '75%'],
    right: 1,
    why: '3 × 4 ÷ 48 = 12 ÷ 48 = 0.25, or 25%. The ideal is 3 seconds a necessary part.',
  },
  {
    ask: 'Two parts of the same material are fastened together. They never move relative to each other and never need to come apart. What do the three questions suggest?',
    replies: ['Add a third part', 'Use a different material for each', 'Add a screw', 'Combine them into one part'],
    right: 3,
    why: 'All three answers are no, so the part is not needed as a separate piece. Merging them removes fasteners, handling and assembly time.',
  },
  {
    ask: 'In a feature control frame, what do the letters after the tolerance (A, B, C) stand for?',
    replies: ['The three people who inspected the part', 'The datums the feature is measured from, in order', 'The grade of metal', 'The three operations to make it'],
    right: 1,
    why: 'They are datum references, written in order of precedence: the part rests on A first, then B, then C.',
  },
  {
    ask: 'A hole is 8.00 to 8.10 mm, with a position tolerance of ⌀0.08 at MMC. It is made 8.06 mm. What total position tolerance is allowed?',
    replies: ['⌀0.14', '⌀0.08', '⌀0.06', '⌀0.18'],
    right: 0,
    why: 'MMC of a hole is its smallest size, 8.00. Bonus = 8.06 − 8.00 = 0.06. Allowed = 0.08 + 0.06 = ⌀0.14 mm.',
  },
  {
    ask: 'A square block is located with 3 points on the bottom, 2 on one side and 1 on an end. How many degrees of freedom remain?',
    replies: ['Six', 'Three', 'One', 'None'],
    right: 3,
    why: '3 + 2 + 1 = 6 contact points remove all six degrees of freedom: three slides and three turns. The part is completely located.',
  },
  {
    ask: 'Where should a clamp press on a thin plate that is supported at its ends and has a gap under the middle?',
    replies: ['Over the middle of the gap', 'Wherever is easiest to reach', 'Directly over one of the supports', 'On the cutter side'],
    right: 2,
    why: 'A clamp over a support presses the part against it. Over the gap, it bends the part, and the cut comes out wrong when it springs back.',
  },
  {
    ask: 'A part is toleranced ±0.02 mm, a band of 0.04 mm. By the rule of ten, the gauge should be good to about:',
    replies: ['0.004 mm', '0.04 mm', '0.02 mm', '0.4 mm'],
    right: 0,
    why: 'The rule of ten says gauge error should be about a tenth of the tolerance band: 0.04 ÷ 10 = 0.004 mm.',
  },
  {
    ask: 'A bathroom scale reads 70.0, 70.1, 70.0 and 70.1 kg on a certified 68.0 kg weight. What is true of it?',
    replies: ['It is accurate and precise', 'It is accurate but not precise', 'It is precise but not accurate', 'It has poor resolution'],
    right: 2,
    why: 'The readings agree with each other, so it is precise. They are about 2 kg from the true value, so it is not accurate. It needs calibration.',
  },
  {
    ask: 'A steel part is 500 mm long and is 5 °C warmer than 20 °C. With α = 12 × 10⁻⁶ per °C, about how much longer is it?',
    replies: ['0.003 mm', '0.30 mm', '0.03 mm', '3.0 mm'],
    right: 2,
    why: 'ΔL = α × L × ΔT = 0.000012 × 500 × 5 = 0.030 mm. Even five degrees matters on a precision part.',
  },
  {
    ask: 'A hole’s center is 0.03 mm off in x and 0.04 mm off in y from true position. What is its position error?',
    replies: ['⌀0.10', '⌀0.05', '⌀0.07', '⌀0.035'],
    right: 0,
    why: 'The distance off is √(0.03² + 0.04²) = 0.05 mm. Position is a diameter, so the error is 2 × 0.05 = ⌀0.10.',
  },
  {
    ask: 'A hole is toleranced ⌀8.00–8.20 with position ⌀0.20 at MMC. What size pin belongs on its functional gauge?',
    replies: ['⌀8.00', '⌀8.20', '⌀8.40', '⌀7.80'],
    right: 3,
    why: 'A gauge pin is made at the hole’s virtual condition: MMC size minus the position tolerance, 8.00 − 0.20 = ⌀7.80.',
  },
  {
    ask: 'A stack-up has four tolerances: ±0.10, ±0.05, ±0.05 and ±0.05 mm. What is the worst-case variation of the gap?',
    replies: ['±0.13 mm', '±0.25 mm', '±0.0175 mm', '±0.10 mm'],
    right: 1,
    why: 'Worst case adds the tolerances: 0.10 + 0.05 + 0.05 + 0.05 = ±0.25 mm. ±0.13 would be the RSS result.',
  },
  {
    ask: 'When is a worst-case stack-up the better choice than RSS?',
    replies: ['When volumes are huge and the process is stable', 'When you want the loosest tolerances', 'When the fit is safety-critical or only a few parts are made', 'When the parts come from a capable supplier'],
    right: 2,
    why: 'Worst case guarantees every assembly fits. That is worth its cost for safety-critical fits and small batches, where statistics give little protection.',
  },
  {
    ask: 'A process has a mean of 10.02 mm and σ of 0.01 mm. Its limits are 9.95 and 10.05 mm. What is its Cpk?',
    replies: ['1.33', '2.33', '0.67', '1.0'],
    right: 3,
    why: 'The nearer limit is the upper: 10.05 − 10.02 = 0.03. 3σ = 0.03. Cpk = 0.03 ÷ 0.03 = 1.0, below the common minimum of 1.33.',
  },
  {
    ask: 'What does a first article inspection report hold?',
    replies: ['Five sampled dimensions', 'A result for every requirement on the drawing, notes included', 'Only the GD&T frames', 'The machinist’s opinion of the part'],
    right: 1,
    why: 'An FAI checks every ballooned requirement: sizes, frames, material, finish and notes. That proves the process can make the whole part.',
  },
  {
    ask: 'Six bores came out undersize. Which is the strongest root cause?',
    replies: ['Tool life was not set for the job, so a worn insert ran too long', 'The operator was careless', 'Bad luck on the night shift', 'The CMM was having a bad day'],
    right: 0,
    why: 'A good root cause is a process you can change. Setting tool life per job stops it recurring; blaming a person or luck does not.',
  },
  {
    ask: 'An NCR’s proposed disposition is "use as is." What does that need?',
    replies: ['Nothing: anyone on the floor may decide', 'Only the machinist’s signature', 'Approval from engineering, and often the customer', 'A new part number'],
    right: 2,
    why: 'Use as is ships a part that does not meet the drawing. Only a material review board with engineering, and often the customer, may approve it.',
  },
  {
    ask: 'A spec is 40.00 ± 0.03 mm and the measurement uncertainty is 0.01 mm. With guard bands on both limits, which readings are accepted?',
    replies: ['39.97 to 40.03 mm', '39.96 to 40.04 mm', '40.00 mm only', '39.98 to 40.02 mm'],
    right: 3,
    why: 'Guard banding moves each limit inward by the uncertainty: 39.97 + 0.01 = 39.98 and 40.03 − 0.01 = 40.02.',
  },
  {
    ask: 'Calipers found overdue for calibration turn out to read 0.05 mm high. What else must happen?',
    replies: ['Nothing; recalibrate them and move on', 'Review the parts they passed since their last good calibration', 'Throw the calipers away', 'Subtract 0.05 in your head from now on'],
    right: 1,
    why: 'Every part those calipers accepted since their last good check is suspect. Quality must trace and review them, and the customer may need to know.',
  },
];
