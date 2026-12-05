// ARCH 202 — Building Technology. Professor Meena Seshadri, the Cutaway Room
// (the Sawtooth Studios). The four control layers (water, air, vapor, heat),
// the wall section, openings and flashing, and fire, construction types and the
// building code. Its stations: 0 the demonstration table (the fire samples),
// 1 the wall section (Soren: the wall cut open layer by layer, a window
// opening to flash), 2 the mechanical bay (not used here). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arch202-1',
    title: 'The four control layers: water, air, vapor, heat',
    minutes: 14,
    goals: [
      'Name the four control layers and what each one stops',
      'Trace each layer through a wall from the outside in',
      'Say why a leak in one layer can ruin the others',
    ],
    steps: [
      {
        say: 'Welcome to the Cutaway Room. I’m Professor Seshadri. Buildings fail far more often by leaking than by falling down. Today you learn where leaks stop.',
        board: {
          title: 'ARCH 202 · Lesson 1: The four control layers',
          lines: [
            'A wall is a stack of layers, each with a job',
            'Water · air · vapor · heat',
            'Each job needs a continuous layer, with no gaps',
            'Today: what each does, and where it sits',
          ],
        },
      },
      { say: 'Think of a good rain jacket. It sheds rain, blocks wind, lets sweat out and keeps you warm. A wall is the same job, done in separate layers.' },
      {
        say: 'Engineers call them control layers. Each one controls a single thing that wants to pass through the wall. Four of them make a wall work.',
        board: {
          title: 'The four control layers',
          lines: [
            'Water control: rain stays out (WRB, flashing)',
            'Air control: air barrier, no drafts or leaks',
            'Vapor control: limits moisture creeping through',
            'Thermal control: insulation slows heat',
            'Some materials do more than one job',
          ],
        },
      },
      { say: 'Start with water, the enemy number one. Rain gets behind siding all the time. The wall must assume it will and send it back out.' },
      {
        say: 'Four forces drive water in: gravity, wind-driven momentum, capillary suction and air pressure. A good wall defends against all four.',
        board: {
          title: 'Water control',
          lines: [
            'Cladding (siding, brick) sheds most of the rain',
            'A gap behind it lets the rest drain and dry',
            'The water-resistive barrier (WRB) is the second line',
            'Housewrap or building paper, lapped like shingles',
            'Upper layer over the lower: water always runs out',
          ],
        },
      },
      { say: 'The drainage plane is the key idea. It is a surface that water runs down and out of, so it never reaches the wood.' },
      { say: 'Air is next. Air leaks move heat, and they carry moisture, which is how most wall damage happens. The air barrier is one continuous, sealed surface.' },
      { say: 'It can be taped sheathing, taped housewrap, a membrane, spray foam or even airtight drywall. The material matters less than being continuous.' },
      {
        check: {
          ask: 'Which sentence best describes an air barrier?',
          replies: ['A thick layer of insulation', 'A paint that blocks moisture', 'A continuous, sealed layer that stops air moving through the wall', 'A layer that is only needed on the north side'],
          right: 2,
          why: 'An air barrier works only if it is continuous and sealed at every seam and penetration. Insulation slows heat but fluffy insulation does not stop air.',
        },
      },
      {
        lab: {
          title: 'Peeling the wall, layer by layer',
          at: 1,
          intro: 'Come to the wall section. Soren has cut it open so each layer can be lifted away in order. Start from the outside.',
          steps: [
            {
              do: 'Lift off a piece of siding',
              see: 'Behind it is a narrow gap, and then a sheet of housewrap. Each strip of wrap laps over the one below, like the shingles on a roof.',
            },
            {
              do: 'Check which way the laps run',
              ask: 'Which way should the housewrap seams overlap?',
              replies: ['The upper strip over the lower one', 'The lower strip over the upper one', 'It makes no difference'],
              right: 0,
              why: 'Water runs down. If the upper strip lies over the lower, the water runs onto the next surface. Reverse it and the water runs into the seam.',
            },
            {
              do: 'Trace the air barrier with your finger',
              see: 'Soren runs a finger along the taped sheathing seams. At the electric box on the outside wall, the line breaks: the cable goes through a hole nobody sealed.',
            },
            {
              do: 'Pick where air barriers usually fail',
              ask: 'Where do air barriers most often fail?',
              replies: ['At penetrations and joints: outlets, window edges, wall-to-roof joints', 'In the flat middle of a sheathing panel', 'Inside the insulation'],
              right: 0,
              why: 'Flat panels are airtight already. The leaks are at the edges and holes, where one part of the building meets another.',
            },
            {
              do: 'Read the temperature behind the sheathing',
              see: 'On a 20°F day the back of the sheathing is about 25°F. Room air at 70°F and 40% humidity has a dew point near 45°F. Any room air reaching that cold surface leaves water.',
            },
          ],
          record: 'In your own words: how can one small hole in the air barrier cause damage deep inside a wall?',
          after: 'That is how rot starts. Small leak, cold surface, moist air, slow soaking over many winters.',
        },
      },
      { say: 'That brings us to the third layer: vapor. Water vapor also moves through materials by diffusion, slowly, from the moist side to the dry side.' },
      {
        say: 'We measure how easily a material lets vapor through in perms. A low perm number is a tight material. The code groups them into three classes.',
        board: {
          title: 'Vapor retarder classes (perms)',
          lines: [
            'Class I: 0.1 perm or less (polyethylene sheet, foil)',
            'Class II: 0.1 to 1 perm (kraft-faced batts)',
            'Class III: 1 to 10 perm (latex paint on drywall)',
            'Cold climate: vapor control on the warm, inside face',
            'Hot-humid climate: avoid a vapor barrier inside',
          ],
        },
      },
      { say: 'Air carries far more moisture through a hole than diffusion ever moves through solid material. Seal the air first. Choose the vapor class second.' },
      { say: 'Heat is the fourth layer: insulation. Keep it continuous, because wood and metal framing pass heat better. Those paths are called thermal bridges.' },
      {
        check: {
          ask: 'A builder covers the outside of a stud wall with taped rigid foam board. Which control layers can that board help with?',
          replies: ['Only the thermal layer', 'Only the water layer', 'Thermal, air and, if taped and lapped, water', 'None: foam does not control anything'],
          right: 2,
          why: 'Foam insulates. With its seams taped it also stops air, and lapped over like shingles it sheds water. One material can do several jobs if its seams are done right.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the order of the layers, and the continuity of each, as important as how thick the insulation is?',
          look: ['continuous', 'leak', 'moisture', 'order', 'condense'],
          model: 'Each layer controls one thing only if it has no gaps. A thick insulation layer with leaks lets moist air reach cold surfaces and condense. Where the layers sit decides which surfaces stay warm and dry.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the drawing that shows all four layers at once: the wall section.' },
    ],
    recap: [
      'A wall has four control layers: water, air, vapor and heat. Each must be continuous to work.',
      'Water: cladding, a drainage gap and a lapped water-resistive barrier. Upper layers lap over lower ones.',
      'Air leaks at joints and holes. Seal them first, because air moves far more moisture than diffusion.',
      'Vapor control sits on the warm side in a cold climate. Insulation works best when it runs unbroken.',
    ],
    words: [
      { term: 'control layer', means: 'a continuous layer in a wall that stops water, air, vapor or heat' },
      { term: 'water-resistive barrier', means: 'WRB: the layer behind the cladding that sheds water, such as housewrap' },
      { term: 'air barrier', means: 'a continuous sealed layer that stops air moving through a wall' },
      { term: 'vapor retarder', means: 'a layer that slows water vapor moving through a wall' },
      { term: 'perm', means: 'a unit of how easily a material lets water vapor through; lower is tighter' },
      { term: 'drainage plane', means: 'a surface behind the cladding that lets water run down and out' },
      { term: 'thermal bridge', means: 'a path, such as a stud, that passes heat around the insulation' },
    ],
    homework: {
      deed: 'Find the four layers in a real building’s walls',
      how: 'Look at the outside of one building (your home, a school, a shop). Name the cladding, spot where water would leave (the sill, a drip edge), and find five places where air could leak (outlets, window edges, pipes, the sill, the attic hatch). Sketch a quick wall diagram and label which layer you think does each job.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arch202-2',
    title: 'The wall section: drawing how it is built',
    minutes: 14,
    goals: [
      'Read a wall section from the footing up to the roof edge',
      'Draw the layers in order and label them with callouts',
      'Convert a real height to a length on paper with a drawing scale',
    ],
    steps: [
      {
        say: 'Last time we named the layers. Now we draw them. A wall section slices through a wall from the ground to the roof and shows how every layer is built.',
        board: {
          title: 'ARCH 202 · Lesson 2: The wall section',
          lines: [
            'A cut through the wall, from footing to roof edge',
            'Shows the materials, their order and their size',
            'Drawn to scale, with callouts that name each layer',
            'The builder builds from it; the inspector checks it',
          ],
        },
      },
      { say: 'You met plans, sections and elevations in studio. A plan is a horizontal cut. A section is a vertical cut, as if a giant knife sliced the building.' },
      {
        say: 'A wall section is a close-up of that cut through one wall. It is often drawn at three-quarters of an inch to the foot, large enough for details.',
        board: {
          title: 'Reading a wall section, bottom to top',
          lines: [
            'Footing below the frost line, and the foundation wall',
            'Sill plate on a gasket, anchor bolt, floor framing',
            'Wall studs, sheathing, WRB, cladding; insulation, drywall',
            'Top plates, then the roof framing at the eave',
            'Soffit, fascia and gutter at the roof edge',
          ],
        },
      },
      { say: 'Always start a section at the bottom. The first thing a reader needs to know is what holds the building up and how far into the ground it goes.' },
      { say: 'The footing sits below the frost line, the depth where ground freezes in your area. The code or the local building office tells you how deep.' },
      { say: 'The cut materials are drawn with heavy lines and often filled in with a pattern called poché: batts as a wavy line, concrete as dots and stones.' },
      {
        check: {
          ask: 'On a wall section, why are the cut materials drawn with the heaviest lines?',
          replies: ['They are the farthest from the viewer', 'They are the material the cutting plane passes through, so they stand out', 'They are always the strongest materials', 'To save ink on the lighter lines'],
          right: 1,
          why: 'Line weight tells the eye what was cut. Heavy lines are for the cut, medium for edges seen beyond, light for things farther behind.',
        },
      },
      {
        say: 'Sizes matter. A stud wall for an eight-foot ceiling is built from pieces whose heights add up to a known total.',
        board: {
          title: 'Wall height, framed',
          lines: [
            'Precut stud: 92⅝ in.',
            'Bottom plate: 1½ in.',
            'Double top plate: 2 × 1½ = 3 in.',
            'Total: 92⅝ + 1½ + 3 = 97⅛ in. = 8′-1⅛″',
            'Drywall then finishes the room to about 8′-0″',
          ],
        },
      },
      { say: 'And a callout is a note with a leader line pointing to a layer. A good one names the material, its size and its job. Three words can save a leak.' },
      {
        say: 'Callouts read from the outside in or the inside out, but they always follow the same order as the layers. Here is one wall, outside to inside.',
        board: {
          title: 'Callouts, one wood-frame wall',
          lines: [
            'Fiber-cement siding on furring (a drainage gap)',
            'Housewrap, lapped shingle-style, seams taped',
            '7/16 in. OSB sheathing',
            '2×6 studs at 16 in. on center, with batt insulation',
            '½ in. drywall, painted',
          ],
        },
      },
      {
        code: {
          title: 'List the layers outside to inside',
          kind: 'write',
          prompt: 'The layers of a wood-frame wall are listed below from the INSIDE out. Rewrite them from the OUTSIDE in, one layer per line, and add the drainage gap between the siding and the wrap.',
          starter: 'drywall\nstuds with insulation\nsheathing\nhousewrap\nsiding',
          tests: [
            { name: 'Five or more lines, one layer each', count: '^\\s*\\S', flags: 'm', min: 5 },
            { name: 'Siding comes first, housewrap behind it', uses: '^\\s*[^\\n]*(siding|cladding)[\\s\\S]*(housewrap|water-resistive|WRB|building paper)', flags: 'i' },
            { name: 'Then sheathing, then the studs and insulation', uses: '(housewrap|water-resistive|WRB|building paper)[\\s\\S]*sheathing[\\s\\S]*(stud|insulation)', flags: 'i' },
            { name: 'Drywall is last, on the inside', uses: '(stud|insulation)[\\s\\S]*(drywall|gypsum)[^\\n]*\\s*$', flags: 'i' },
            { name: 'The drainage gap is named', uses: 'gap|drain|rainscreen|furring|air space', flags: 'i' },
          ],
          hints: [
            'Rain meets the siding first. What does it meet next as it goes in toward the room?',
            'Order: siding, a drainage gap, housewrap, sheathing, studs with insulation, drywall.',
          ],
          solution: 'siding\ndrainage gap\nhousewrap\nsheathing\nstuds with insulation\ndrywall',
          review: 'The layers must run outside to inside, with the water-resistive barrier behind the cladding and outside the sheathing. A gap for drainage is a bonus a good answer names.',
          after: 'That order is what a builder installs from the outside, and an inspector checks in reverse.',
        },
      },
      { say: 'Now scale. A drawing is smaller than the building by a fixed ratio. At 3/4 inch to the foot, each foot of wall is 3/4 inch on paper.' },
      {
        say: 'To find a length on paper, multiply the real feet by the scale. Check the scale bar or the note under the drawing title before you measure.',
        board: {
          title: 'Drawing scales',
          lines: [
            '1/4″ = 1′-0″ (plans); 3/4″ = 1′-0″ (wall sections)',
            'Paper inches = real feet × scale',
            'At 1/4″ = 1′: a 20′ wall = 20 × 1/4 = 5 in.',
            'At 3/4″ = 1′: a 12′ wall = 12 × 3/4 = 9 in.',
          ],
        },
      },
      {
        check: {
          ask: 'On a drawing at 1/4 inch to the foot, a wall measures 3¼ inches. How long is the real wall?',
          replies: ['3¼ feet', '13 feet', '26 feet', '0.8 feet'],
          right: 1,
          why: 'Each 1/4 inch stands for one foot. 3¼ in. ÷ ¼ in. per foot = 13 feet. Multiplying instead gives 0.8 feet, the wrong direction.',
        },
      },
      {
        solve: {
          title: 'A wall on paper',
          prompt: 'On a wall section drawn at 3/4 inch = 1 foot, how many inches long is a 9-foot wall on the paper?',
          answer: 6.75,
          tolerance: 0.01,
          unit: 'inches',
          accept: ['6 3/4', '6-3/4', '6¾'],
          hints: [
            'Paper inches = real feet × scale. The scale is 3/4 = 0.75 inch per foot.',
            '9 × 0.75 = ?',
          ],
          solution: 'Paper length = 9 ft × 0.75 in. per ft = 6.75 in., which is 6¾ inches. A quarter-inch scale would shrink the same wall to 2¼ inches.',
          after: 'Architects read both directions all day: paper to building and building to paper.',
        },
      },
      { note: { prompt: 'In your own words: what does a callout tell a builder that the drawing’s lines alone cannot?', example: 'The material, its size and its job, such as 7/16 in. OSB sheathing.' } },
      { pause: PAUSE },
      { say: 'Next, the places where a wall section is not enough: the openings. Windows and doors are where buildings leak most.' },
    ],
    recap: [
      'A wall section is a vertical cut through a wall from footing to roof edge, drawn to scale with callouts naming each layer.',
      'Heavy lines show what was cut. Poché shows the material. Footings go below the frost line.',
      'A framed 8-foot wall is 92⅝ + 1½ + 3 = 97⅛ inches before the drywall finishes it.',
      'Paper inches = real feet × scale: at 3/4″ = 1′, a 9-foot wall is 6¾ inches.',
    ],
    words: [
      { term: 'wall section', means: 'a drawing of a vertical cut through a wall, showing its layers' },
      { term: 'callout', means: 'a note with a leader line that names a material and its size' },
      { term: 'poché', means: 'the fill pattern or heavy line that shows cut materials in a section' },
      { term: 'frost line', means: 'the depth to which ground freezes in winter in a place' },
      { term: 'sill plate', means: 'the wood plate bolted to the top of the foundation that the wall sits on' },
      { term: 'scale', means: 'the ratio between a length on the drawing and the real length' },
    ],
    homework: {
      deed: 'Sketch a wall section of one real wall, to scale',
      how: 'Choose a wall you can look at, such as a garage or a shed. Measure its height and the thickness at a door or window opening. On paper at 3/4 inch = 1 foot, draw the wall, floor and roof edge, then label each layer you can find or guess. Note one layer you cannot see.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arch202-3',
    title: 'Openings and flashing: where buildings leak',
    minutes: 14,
    goals: [
      'Say why windows, doors and roof joints leak more than flat wall',
      'Lay out a window flashing sequence so every lap sheds water',
      'Estimate how much rainwater a roof sends to one point',
    ],
    steps: [
      {
        say: 'Flat walls rarely leak. Openings do. Every window, door and roof edge cuts a hole in the layers, and flashing is how we stitch the hole closed.',
        board: {
          title: 'ARCH 202 · Lesson 3: Openings and flashing',
          lines: [
            'Where layers are cut, leaks begin',
            'Flashing: thin material that sends water out',
            'The shingle principle: upper over lower',
            'Today: windows, and where roof meets wall',
          ],
        },
      },
      { say: 'Flashing is thin waterproof material, in metal, plastic or sticky membrane, set so water running down is guided out and away from the wall.' },
      {
        say: 'Every flashing job follows five rules. Learn them once and you can solve almost any leak.',
        board: {
          title: 'Five rules of flashing',
          lines: [
            '1. Water runs down: slope everything outward',
            '2. Lap like shingles: upper layer over lower',
            '3. Give it a way out: drain, weep, drip',
            '4. Do not trap water behind sealant',
            '5. Protect the joint with a second layer',
          ],
        },
      },
      { say: 'A window lets water in at its corners and its bottom edge. So we put in a sill pan first. It catches whatever gets past and sends it outside.' },
      {
        say: 'The pan slopes outward and has a raised back edge, a back dam, so water cannot run inward. Then the jambs are flashed, and the head last.',
        board: {
          title: 'Window flashing sequence',
          lines: [
            '1. Sill pan: sloped out, with a back dam at the inside edge',
            '2. Set the window; fasten its flange',
            '3. Flash the jambs, lapping over the sill pan',
            '4. Head flashing over the window’s top flange',
            '5. The WRB above laps over the head flashing',
          ],
        },
      },
      {
        check: {
          ask: 'A sill pan is installed with its back edge raised and its front edge sloped down to the outside. Why is the raised back edge there?',
          replies: ['It keeps water from running into the building', 'It holds the window up', 'It looks tidier', 'It blocks insects only'],
          right: 0,
          why: 'The back dam stops water that gets into the pan from running inward. With the slope outward, the water leaves the way it should.',
        },
      },
      {
        lab: {
          title: 'Spraying two windows',
          at: 1,
          intro: 'Come to the wall section. Soren has two windows set in two frames, a hose and some blue dye in the water. Watch the inside.',
          steps: [
            {
              do: 'Spray the window with only caulk around it',
              see: 'It looks tight, and for a minute it is. Then a thin line of dye creeps into the corner and spreads along the framing below. Caulk alone cracks and fails.',
            },
            {
              do: 'Spray the window with a sill pan and lapped flashing',
              see: 'Water runs down the face, over the flashing and drips off the sill to the outside. A little dye reaches the pan and stops at its back dam. The inside stays dry.',
            },
            {
              do: 'Study the head of the second window',
              ask: 'Why does the WRB above lap over the head flashing, not under it?',
              replies: ['So water runs from the WRB onto the flashing and out, not behind it', 'It looks neater', 'To keep the window from falling out'],
              right: 0,
              why: 'The shingle rule: the upper layer goes over the lower. Water on the WRB then flows onto the flashing, over the window, and away.',
            },
            {
              do: 'Check the window’s bottom edge',
              ask: 'Where should you leave the window’s flange unsealed?',
              replies: ['Along the head', 'Along both sides', 'Along the bottom, so water that gets in can drain out'],
              right: 2,
              why: 'Water that gets behind a window needs a way out, so the bottom is left to drain. Always check the window maker’s instructions for its own detail.',
            },
          ],
          record: 'In your own words: why is sealing an opening with caulk alone a bad plan?',
          after: 'Caulk is a second line of defense. The first is the lapped flashing that sheds water.',
        },
      },
      { say: 'Doors have the same problem, only worse: the sill is where people walk and water pools. Door sills need a pan and a slope, too.' },
      { say: 'Windows are not the only place. Anywhere a roof meets a wall, a lot of water arrives in a small spot, and it is a classic leak.' },
      {
        say: 'Where a sloped roof ends against a wall, step flashing laps up the wall. At the roof’s lower end, a kickout flashing turns the water into the gutter.',
        board: {
          title: 'Where the roof meets a wall',
          lines: [
            'Step flashing: one piece per shingle course, lapped',
            'Kickout flashing: turns the water into the gutter',
            'Without a kickout, water runs down behind the siding',
            'Other trouble spots: chimneys, pipes, decks, parapets',
          ],
        },
      },
      {
        check: {
          ask: 'Rain runs down the roof edge where it meets a sidewall, and the gutter starts a foot away. What flashing is missing if the wall below it rots?',
          replies: ['A kickout flashing to send the water into the gutter', 'Another coat of paint on the siding', 'A larger window', 'A vapor retarder inside'],
          right: 0,
          why: 'Without a kickout the water has nowhere to go except behind the siding. This is among the most common causes of rot in houses.',
        },
      },
      { say: 'Roof edges, chimneys and pipes that go through the roof need flashing too. Each is a hole with a story, and each needs a lap.' },
      { say: 'Metals matter too. Copper next to aluminum or galvanized steel corrodes them, because rainwater carries copper onto the other metal.' },
      { say: 'Pick flashing that will outlast the wall: stainless steel, copper, coated aluminum, or a sticky membrane under the sheet. Keep unlike metals apart.' },
      {
        solve: {
          title: 'Rain on a small roof',
          prompt: 'A roof section covers 600 square feet measured flat, on plan, and drains to one gutter. How many gallons run off in a 1-inch rain? One inch of rain on one square foot is 0.623 gallon.',
          answer: 374,
          tolerance: 2,
          unit: 'gallons',
          hints: [
            'Gallons = area (ft²) × inches of rain × 0.623.',
            '600 × 1 × 0.623 = ?',
          ],
          solution: 'One inch on 1 ft² is 144 in³ ÷ 231 in³ per gallon = 0.623 gal. On 600 ft², that is 600 × 0.623 = 374 gallons, from one inch of rain.',
          after: 'That is roughly eight bathtubs of water. A bad flashing detail gets that load in one spot.',
        },
      },
      { note: { prompt: 'In your own words: list the five rules of flashing, and name one place on a building where you would apply them first.', example: 'Slope out, lap upper over lower, give it a way out, do not trap water, back it up. Start at the windows.' } },
      { pause: PAUSE },
      { say: 'One more danger left for this class, and it is a big one. Fire. Next time: how buildings are rated, and what the code says.' },
    ],
    recap: [
      'Openings cut the control layers. Flashing sends water out and away at windows, doors and roof-to-wall joints.',
      'Five rules: slope outward, lap upper over lower, give water a way out, do not trap it behind sealant, back every joint up.',
      'A window gets a sloped sill pan with a back dam, then jamb flashing, then head flashing, with the WRB above lapped over it.',
      'A roof sends 0.623 gallon per square foot per inch of rain to its edge. A kickout turns that water into the gutter.',
    ],
    words: [
      { term: 'flashing', means: 'thin waterproof material that guides water out and away at joints and openings' },
      { term: 'sill pan', means: 'a sloped tray under a window that catches water and sends it out' },
      { term: 'back dam', means: 'a raised edge on a sill pan that keeps water from running inward' },
      { term: 'step flashing', means: 'small stepped pieces of flashing lapped up a wall where a roof meets it' },
      { term: 'kickout flashing', means: 'a flashing at a roof’s lower edge that turns water into the gutter' },
      { term: 'weep hole', means: 'a small opening that lets trapped water drain out' },
    ],
    homework: {
      deed: 'Inspect three openings on a building for flashing',
      how: 'Walk around a building you can access and photograph a window head, a door sill and a place where a roof meets a wall. For each, note: is there flashing visible, does it lap over the layer below, and is there a gap for water to leave? If you find a spot with only caulk, write down what you would add.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arch202-4',
    title: 'Fire, construction types and the building code',
    minutes: 14,
    goals: [
      'Say what a fire-resistance rating measures',
      'Place a building in one of the five construction types',
      'Find the rule for a building in the code, and who enforces it',
    ],
    steps: [
      {
        say: 'Last of the four. A building must stand long enough in a fire for people to get out and firefighters to work. How we plan for that is in the code.',
        board: {
          title: 'ARCH 202 · Lesson 4: Fire and the code',
          lines: [
            'Fire-resistance ratings, in hours',
            'Five construction types, I through V',
            'Walls that divide a building into compartments',
            'The code: where the rules live',
          ],
        },
      },
      { say: 'Start with the rules. In the U.S. each state or city adopts a building code, usually the International Building Code, the IBC, for most buildings.' },
      { say: 'Houses use the International Residential Code, the IRC. The local building official, the “authority having jurisdiction,” can add rules. Always check.' },
      {
        say: 'The code asks two questions first. What is the building used for, and what is it built of? The answers set nearly everything else.',
        board: {
          title: 'Two questions first',
          lines: [
            'Use: occupancy group (A assembly, B business, E education)',
            '(R residential, M mercantile, S storage, I institutional …)',
            'Material: construction type I to V, A or B',
            'Then height, area and fire ratings follow in tables',
          ],
        },
      },
      { say: 'Why does a rating matter? Steel does not burn, but it loses about half its strength near 1,100°F. A building fire gets there in minutes.' },
      {
        lab: {
          title: 'Burning two steel bars',
          at: 0,
          intro: 'Come to the demonstration table. Two steel bars carry a weight each. One is bare. The other is wrapped in gypsum board. We’ll hold a torch to both.',
          steps: [
            {
              do: 'Heat the bare steel bar',
              see: 'It holds its load, glows a dull red, and then it bends and sags to the floor. The weight drops. Bare steel lost its strength in minutes.',
            },
            {
              do: 'Heat the bar wrapped in gypsum board',
              see: 'Steam rises from the board as it chalks and whitens. The bar inside stays cool enough to touch with a gloved hand, and the load holds steady.',
            },
            {
              do: 'Ask where the heat went',
              ask: 'The flame was just as hot. Why did the bar inside the gypsum stay cool?',
              replies: ['Gypsum holds a lot of chemically bound water that turns to steam and soaks up heat', 'Gypsum reflects every bit of the flame', 'Steel is never affected by heat'],
              right: 0,
              why: 'Gypsum is about a fifth water by weight. Driving that water off takes lots of heat, and the board holds back the fire until it is used up.',
            },
            {
              do: 'Read the test furnace chart',
              see: 'Rated assemblies are tested in a furnace that follows a standard curve, called ASTM E119: about 1,700°F at one hour and 1,850°F at two hours.',
            },
          ],
          record: 'In your own words: why do designers cover steel beams, and what does a 1-hour rating mean?',
          after: 'This is why firefighters trust a rated wall: it was tested, not guessed.',
        },
      },
      { say: 'A fire-resistance rating is a time in hours: one, two, three. It says an assembly survived the standard test fire for at least that long.' },
      { say: 'It is a rating of the whole assembly, not one product. A wall’s studs, boards, joints and even its screws are part of the tested design.' },
      {
        say: 'Construction types set how fireproof the frame must be. Type I is the most protected and V is ordinary wood framing. A means protected, B unprotected.',
        board: {
          title: 'Construction types (IBC)',
          lines: [
            'I: noncombustible, heavily protected (IA 3 h, IB 2 h frame)',
            'II: noncombustible: IIA 1 h frame, IIB none',
            'III: noncombustible exterior walls, wood inside',
            'IV: heavy timber, large wood members (newer: mass timber)',
            'V: wood frame: VA 1 h, VB no rating',
          ],
        },
      },
      {
        say: 'Two things buy extra height and area: a higher type, or a sprinkler system. The code’s tables trade one for the other.',
        board: {
          title: 'How tall, how big?',
          lines: [
            'IBC Chapter 5 gives height and area limits',
            'They depend on occupancy group and construction type',
            'A higher type allows more stories and more floor area',
            'Sprinklers allow more again',
          ],
        },
      },
      {
        check: {
          ask: 'A small warehouse has an unprotected steel frame with metal walls and no fire rating on its structure. Which type is it most likely?',
          replies: ['Type IA', 'Type IIB', 'Type VA', 'Type IV'],
          right: 1,
          why: 'Steel and metal do not burn, so it is a Type II. With no fire rating on the frame, it is IIB. Type IA would have a heavily protected frame.',
        },
      },
      { say: 'Large buildings are divided into compartments by rated walls and floors, so a fire stays in one part. These are fire barriers or fire walls.' },
      { say: 'Every hole in a rated wall must be sealed. A pipe or cable through it gets a listed firestop system, a sealant or collar tested for that very wall.' },
      {
        check: {
          ask: 'A plumber runs a pipe through a one-hour-rated wall and fills the gap with ordinary foam. What is wrong?',
          replies: ['Nothing: any foam fills a gap', 'The gap needs a listed firestop system tested for that wall', 'Pipes may never pass through walls', 'Only metal pipes need sealing'],
          right: 1,
          why: 'A hole in a rated wall lets fire and smoke through. The code requires a firestop system that was tested to keep the wall’s rating.',
        },
      },
      {
        solve: {
          title: 'Which construction type?',
          prompt: 'A new apartment house has wood walls, wood floors and wood roof framing. The code requires a one-hour rating on its structural frame. What construction type is it? Answer with the number and letter, like IB.',
          answer: 'VA',
          accept: ['V-A', 'Type VA', 'Type V-A', '5A'],
          hints: [
            'All-wood framing is combustible: that is Type V.',
            'A means the frame is protected, with a rating (here one hour). B means no rating.',
          ],
          solution: 'Wood framing is Type V. A one-hour rated frame is the protected kind, A. So the building is Type VA. Without the one-hour requirement it would be VB.',
          after: 'Now you know why you see sprinklers and thick gypsum in new wood apartment buildings.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a builder cover a steel frame with gypsum or spray-on material, if steel does not burn?',
          look: ['strength', 'heat', 'weakens', 'collapse', 'steel', 'time'],
          model: 'Steel does not burn, but heat makes it soften and lose about half its strength near 1,100°F. A building fire gets that hot quickly, and the frame could collapse. Covering it holds the temperature down long enough for people to leave.',
        },
      },
      { pause: PAUSE },
      { say: 'Four ideas: layers for water, air, vapor and heat; a drawing for them; flashing at openings; and fire rules. Look at every wall differently now.' },
    ],
    recap: [
      'The code starts with two questions: the use of the building (occupancy group) and what it is built of (construction type).',
      'A fire-resistance rating, in hours, says an assembly survived the standard test fire (ASTM E119) at least that long.',
      'Types I to V run from heavily protected noncombustible to wood frame. A means protected, B unprotected.',
      'Rated walls divide a building into compartments. Every pipe or cable through one needs a listed firestop.',
    ],
    words: [
      { term: 'building code', means: 'the set of safety rules for design and construction that a state or city adopts' },
      { term: 'occupancy group', means: 'the code’s label for how a building is used, such as business, school or residential' },
      { term: 'construction type', means: 'the code’s five classes, I to V, by what a building’s structure is made of and how protected it is' },
      { term: 'fire-resistance rating', means: 'the hours an assembly lasts in the standard fire test' },
      { term: 'firestop', means: 'a tested seal around a pipe or cable that keeps a rated wall rated' },
      { term: 'authority having jurisdiction', means: 'the official, such as a building inspector, who enforces the code locally' },
    ],
    homework: {
      deed: 'Find the fire rating and construction type of a real building',
      how: 'Pick a building you know: a school, an apartment block, a store. Look up its occupancy (what it is used for) and guess its construction type from what you see (steel and concrete, brick and wood inside, wood frame). Look for labeled fire doors, exit signs and sprinkler heads. Write down every sign of fire protection you can find.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Rain gets behind a building’s siding. Which layer is supposed to stop it from reaching the wood?',
    replies: ['The vapor retarder', 'The water-resistive barrier, lapped shingle-style', 'The insulation', 'The interior drywall'],
    right: 1,
    why: 'The water-resistive barrier is the drainage plane behind the cladding. Lapped upper over lower, it sends water down and out.',
  },
  {
    ask: 'A builder tests a wall with a smoke pencil and the smoke is pulled sideways into an outlet box on an outside wall. What does this show?',
    replies: ['The vapor retarder is too thick', 'The insulation is too thin', 'The wall is too warm inside', 'The air barrier is broken at the box'],
    right: 3,
    why: 'Smoke moving into a hole shows air leaking through the wall. Air barriers fail at penetrations, so the box needs sealing.',
  },
  {
    ask: 'In a cold climate, where does a vapor retarder normally go in a wall?',
    replies: ['On the inside, the warm side in winter', 'On the outside, under the siding', 'In the middle of the insulation only', 'Nowhere: vapor never matters'],
    right: 0,
    why: 'In winter, moist indoor air tries to move outward. A retarder on the warm, inside face slows it before it reaches cold surfaces.',
  },
  {
    ask: 'A material is rated at 0.05 perm. Which vapor retarder class is it?',
    replies: ['Class III', 'Class II', 'Class I', 'None; perms do not set classes'],
    right: 2,
    why: 'Class I is 0.1 perm or less, such as polyethylene sheet or foil. Class II is 0.1 to 1 perm and Class III is 1 to 10 perms.',
  },
  {
    ask: 'A wall assembly earns a 1-hour fire-resistance rating. What does that mean?',
    replies: ['The assembly will never burn', 'It survived the standard test fire for at least one hour', 'Everyone has exactly one hour to leave', 'Its materials stop burning after one hour'],
    right: 1,
    why: 'A rating is a time: the assembly as built lasted at least that long in the standard test fire (ASTM E119). It does not mean the wall cannot burn.',
  },
  {
    ask: 'On a wall section of a wood-frame wall, what layer sits just outside the wood sheathing?',
    replies: ['The drywall', 'The batt insulation', 'The vapor retarder', 'The water-resistive barrier'],
    right: 3,
    why: 'The WRB lies over the sheathing, with the drainage gap and cladding outside it. The drywall and the batt are on the inside.',
  },
  {
    ask: 'A wall is 20 feet long. At a scale of 1/4 inch = 1 foot, how long is it on the drawing?',
    replies: ['5 inches', '80 inches', '1.25 inches', '0.8 inch'],
    right: 0,
    why: 'Paper inches = real feet × scale = 20 × ¼ = 5 inches. Dividing instead gives 80, which means going the wrong way.',
  },
  {
    ask: 'When flashing a window, how must the head flashing and the WRB above it lap?',
    replies: ['The head flashing lies over the WRB', 'They must be sealed solid with caulk', 'The WRB above laps over the head flashing', 'It does not matter, if both are taped'],
    right: 2,
    why: 'The shingle rule: upper layers lap over lower ones. Water on the WRB then runs onto the flashing and out over the window.',
  },
  {
    ask: 'A 400 ft² roof (measured flat) drains to one corner in a half-inch rain. About how many gallons is that? One inch on 1 ft² is 0.623 gal.',
    replies: ['About 250 gallons', 'About 125 gallons', 'About 62 gallons', 'About 500 gallons'],
    right: 1,
    why: 'Gallons = 400 × 0.5 × 0.623 = 124.6, about 125. Forget the half-inch and you get 250, double the real flow.',
  },
  {
    ask: 'A new office building has a steel frame, wrapped and sprayed to earn a 2-hour fire rating. Which construction type is it?',
    replies: ['Type IIB', 'Type VA', 'Type IB', 'Type VB'],
    right: 2,
    why: 'Steel is noncombustible, so it is Type I or II. A 2-hour frame is Type IB (IA needs 3 hours). IIB has no rating, and the Type V buildings are wood.',
  },
];
