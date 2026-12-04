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
];
