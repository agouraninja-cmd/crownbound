// ARCH 202 — Building Technology. Professor Meena Seshadri, the Cutaway Room
// (the Sawtooth Studios). The four control layers (water, air, vapor, heat),
// the wall section, openings and flashing, and fire, construction types and the
// building code. Its stations: 0 the demonstration table (the fire samples),
// 1 the wall section (Soren: the wall cut open layer by layer, a window
// opening to flash), 2 the mechanical bay (Pilar: the blower door, lesson 10). The shape of a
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arch202-5',
    title: 'Practice: the same wall in three climates',
    minutes: 14,
    goals: [
      'Place the vapor control layer correctly for a cold, a mixed and a hot-humid climate',
      'Find the temperature of the sheathing from the R-values on each side of it',
      'Judge whether that surface will gather water from indoor air',
    ],
    steps: [
      {
        say: 'Unit one named the four layers. Now we use them on harder cases until placing them feels routine. Today one wall goes to three different towns.',
        board: {
          title: 'ARCH 202 · Lesson 5: One wall, three climates',
          lines: [
            'A worked case, then you do one, then one more',
            'Cold: Minneapolis · Mixed: St. Louis · Hot-humid: Miami',
            'Water and air layers: the same everywhere',
            'Vapor and heat: they move with the climate',
          ],
        },
      },
      { say: 'In the U.S. the energy code splits the map into climate zones, 1 in the hot south to 8 in the far north. Look up your county before any design.' },
      { say: 'The water and air layers never change. Rain is rain and a hole is a hole. What changes is which side of the wall is warm and moist, and for how long.' },
      {
        say: 'Vapor drives from warm to cold and from moist to dry. So the warm, moist side decides where vapor control belongs.',
        board: {
          title: 'Where the vapor control goes',
          lines: [
            'Cold (zones 5–8): warm side is inside most of the year',
            '  → vapor retarder inside, Class I or II, or foam outside',
            'Hot-humid (zones 1–2): moist side is outside',
            '  → no poly inside; let the wall dry to the room',
            'Mixed (zone 4A): Class III paint, a wall that dries both ways',
          ],
        },
      },
      {
        check: {
          ask: 'A builder in Miami staples polyethylene sheet behind the drywall, as his uncle did in Minnesota. What is the risk?',
          replies: ['None: poly is always safe', 'Humid outdoor air condenses on the cold back of the poly in the air-conditioned wall', 'The poly will melt', 'The wall will lose its fire rating'],
          right: 1,
          why: 'In Miami the moist side is outdoors and the cold side is the air-conditioned room. Vapor moving inward stops at the poly, which is cool, and water collects there in the wall.',
        },
      },
      { say: 'A mixed climate sits between: cold winters, humid summers. There the safest wall can dry in both directions, so keep the inside fairly open.' },
      { say: 'The real question: how cold does the inside face of the sheathing get? Below the room air’s dew point, any air leak there makes water.' },
      {
        say: 'Here is how to find it. The temperature drops across each layer in proportion to its R-value. Most of the drop happens in the insulation.',
        board: {
          title: 'Temperature at a layer',
          lines: [
            'T = T out + (T in − T out) × R outside ÷ R total',
            'R outside: every layer outboard of the surface',
            'Include air films, cladding, sheathing and foam',
            'Compare T with the indoor dew point',
            '70°F at 40% humidity: dew point about 45°F',
          ],
        },
      },
      { say: 'Worked case. A 2x6 wall with no foam. Outboard of the sheathing’s inner face is about R-1.5. The whole wall is about R-20. Outside it is 20°F.' },
      { say: 'T = 20 + 50 × 1.5 ÷ 20 = 23.75, call it 24°F. That surface is far below a 45°F dew point. Any room air that reaches it leaves frost.' },
      {
        solve: {
          title: 'The sheathing with foam outside',
          prompt: 'Add R-5 rigid foam outside the same wall. Now everything outboard of the sheathing’s inner face totals R-6, and the whole wall R-20 (thinner cavity insulation). Inside 70°F, outside 20°F. What is the temperature at the inner face of the sheathing, in °F?',
          answer: 35,
          tolerance: 0.5,
          unit: '°F',
          hints: [
            'The difference across the wall is 70 − 20 = 50°F.',
            'T = 20 + 50 × 6 ÷ 20 = 20 + 15.',
          ],
          solution: 'ΔT = 70 − 20 = 50°F. The share outboard is 6 ÷ 20 = 0.3. T = 20 + 50 × 0.3 = 20 + 15 = 35°F. Warmer than 24°F, but still below a 45°F dew point.',
          after: 'Better, not yet safe on a 20°F day. Thicker foam, or drier room air, closes the gap.',
        },
      },
      {
        check: {
          ask: 'Same wall, but R-10 foam: R-11 outboard of the sheathing’s inner face, R-25 in all. Inside 70°F, outside 20°F. About how warm is that face?',
          replies: ['About 22°F', 'About 31°F', 'About 42°F', 'About 55°F'],
          right: 2,
          why: 'T = 20 + 50 × 11 ÷ 25 = 20 + 22 = 42°F. With room air at 35% humidity (dew point near 41°F) that surface now stays dry.',
        },
      },
      {
        say: 'That is why the code ties foam to climate. In the IRC, a cold-zone wall may use just Class III paint inside if enough foam keeps the sheathing warm.',
        board: {
          title: 'The mistakes people really make',
          lines: [
            'A vapor barrier on both faces: a wall that cannot dry',
            'Thin foam outside in a cold zone: a cold, wet sheathing',
            'Poly inside in a hot-humid zone: a wet back of the drywall',
            'Trusting the vapor layer while the air leaks run free',
            'Forgetting air films and cladding in the R outside',
          ],
        },
      },
      { say: 'The first mistake is the commonest. Every wall gets wet at some point. Ask one question of any section: which way can this wall dry?' },
      {
        note: {
          prompt: 'Write the rule you will use to place vapor control, and the one question you will ask before drawing poly into any wall.',
          example: 'Vapor control goes on the warm, moist side. Before any poly: which way will this wall dry, and is it a hot-humid zone?',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework: your own climate zone, and the same arithmetic for your own wall. Next time we put all this on paper, to scale.' },
    ],
    recap: [
      'Water and air layers are the same in every climate. Vapor control goes on the warm, moist side, which flips in hot-humid places.',
      'The temperature at a layer is T out + ΔT × (R outside ÷ R total). Compare it with the indoor dew point.',
      'Foam outside the sheathing keeps it warm, which is why the code ties foam thickness to the climate zone.',
      'Never trap a wall between two vapor barriers. Every wall must have a way to dry.',
    ],
    words: [
      { term: 'climate zone', means: 'the energy code’s map region, 1 (hot) to 8 (very cold), that sets insulation and vapor rules' },
      { term: 'dew point', means: 'the temperature at which air of a given moisture starts to drop water' },
      { term: 'condensing surface', means: 'the first surface in a wall cold enough to gather water from leaking air' },
      { term: 'continuous insulation', means: 'insulation, such as foam board, that runs unbroken over the framing' },
      { term: 'drying potential', means: 'how easily a wall can lose water it has taken on, and in which direction' },
    ],
    homework: {
      deed: 'Find your climate zone and check one wall’s sheathing temperature',
      how: '1. Look up your county’s climate zone on the U.S. Department of Energy’s climate zone map (or your country’s energy code map). 2. Write where vapor control belongs there. 3. Assume a wall in your home: guess the R outside the sheathing and the total R. 4. Work out the sheathing temperature on a typical January night and compare it with 45°F. Keep the page.',
      link: 'https://www.energycodes.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arch202-6',
    title: 'Practice: a full wall section, measured and checked',
    minutes: 14,
    goals: [
      'Add up a wall’s thickness and height from its real material sizes',
      'Turn those sizes into paper lengths at a detail scale',
      'Check a wall section for a missing or broken control layer',
    ],
    steps: [
      {
        say: 'You can read a wall section. Today you build one from real sizes, then check it the way a senior architect will check yours.',
        board: {
          title: 'ARCH 202 · Lesson 6: A section, measured and checked',
          lines: [
            'Real sizes first: what lumber actually measures',
            'Then the scale: from inches of wall to inches of paper',
            'Then the check: trace all four layers, end to end',
            'A drawing is right only when every layer is unbroken',
          ],
        },
      },
      { say: 'First trap: lumber is named bigger than it is. A 2x6 is 1½ by 5½ inches. A 2x4 is 1½ by 3½. Draw what is real, not what is named.' },
      {
        say: 'Here are the sizes you will meet in nearly every wood wall in the U.S. Copy them into your notebook; you will use them for years.',
        board: {
          title: 'Real sizes, one wood-frame wall',
          lines: [
            '½" gypsum board · 2x6 stud: 5½" deep',
            '7/16" OSB sheathing · WRB: about zero thickness',
            '1" foam · ¾" furring strips (the rainscreen gap)',
            '⅝" lap siding · plates: 1½" each',
            'Precut stud 92⅝" + 3 plates = 97⅛" of wall',
          ],
        },
      },
      { say: 'Worked case for height. One bottom plate and a doubled top plate are three plates, 4½ inches. Add the 92⅝-inch precut stud: 97⅛ inches.' },
      { say: 'That is why ceilings in American houses land a little over eight feet. The stud length was chosen so standard drywall fits.' },
      {
        say: 'Next, the scale. Pick it by what must be read. A whole wall fits at ¾ inch to the foot; a joint with tape and flashing needs 3 inches.',
        board: {
          title: 'Scales for wall drawings',
          lines: [
            '¼" = 1\'-0": building sections (1:48)',
            '¾" = 1\'-0": wall sections, footing to roof (1:16)',
            '1½" = 1\'-0": a busy joint, such as the eave (1:8)',
            '3" = 1\'-0": flashing and tape details (1:4)',
            'Paper inches = real feet × the scale’s inches',
          ],
        },
      },
      {
        solve: {
          title: 'How thick is the wall on paper?',
          prompt: 'Add up the wall on the board: ½" gypsum, 5½" stud, 7/16" OSB, 1" foam, ¾" furring and ⅝" siding. Draw it at a detail scale of 3" = 1\'-0". How many inches thick is it on the paper? Give two decimals.',
          answer: 2.2,
          tolerance: 0.02,
          unit: 'inches on paper',
          hints: [
            'Add in decimals: 0.5 + 5.5 + 0.4375 + 1 + 0.75 + 0.625 = 8.8125 inches of real wall.',
            'At 3" = 1\'-0", each real foot is 3 paper inches: 8.8125 ÷ 12 × 3.',
          ],
          solution: 'Real thickness: 0.5 + 5.5 + 0.4375 + 1 + 0.75 + 0.625 = 8.8125 in = 0.734 ft. At 3 inches per foot: 0.734 × 3 = 2.20 inches on paper.',
          after: 'About 2.2 inches. Now you know why details are drawn at a large scale: at ¼" a foot that wall is under a fifth of an inch.',
        },
      },
      {
        check: {
          ask: 'One story, floor to floor: 97⅛" of wall, 11⅞" of floor joist and ¾" of subfloor, 109¾" in all. About how tall is it drawn at ¾" = 1\'-0"?',
          replies: ['About 4.6 inches', 'About 6.9 inches', 'About 9.1 inches', 'About 82 inches'],
          right: 1,
          why: '109.75 in is 9.15 ft, and 9.15 × 0.75 = 6.86 in. Using 109.75 × 0.75 forgets to turn inches into feet first, which gives 82.',
        },
      },
      {
        say: 'Now the check. Trace the water layer in red from the roof down to the footing, then the air layer in blue. Every lift of the pencil is a flaw.',
        board: {
          title: 'The pencil test',
          lines: [
            'Red: the water layer, roof edge to foundation',
            'Blue: the air layer, around the whole building',
            'Yellow: the insulation, with no gaps at the rim or eave',
            'Lift the pencil? That is a leak in the real building',
            'Common breaks: the rim joist, the eave, the foundation top',
          ],
        },
      },
      {
        lab: {
          title: 'Checking a drawing against the real wall',
          at: 1,
          intro: 'Come to the wall section. Soren has a student’s drawing of this very wall. Hold it up beside the cut and find what the drawing missed.',
          steps: [
            {
              do: 'Compare the callouts with the cut',
              see: 'The drawing names siding, OSB, batts and drywall. The cut wall also has a housewrap and a ¾-inch gap behind the siding. Neither is on the drawing.',
            },
            {
              do: 'Trace the air layer with a blue pencil',
              ask: 'The blue line on the drawing stops at the floor framing and starts again above it. Where is the break?',
              replies: ['At the rim joist, between the two walls', 'In the middle of the stud cavity', 'At the drywall face'],
              right: 0,
              why: 'The rim joist is the band of wood at the edge of the floor. It is easy to forget, so its seams are often left unsealed. Tape or foam must carry the air layer across it.',
            },
            {
              do: 'Look at the sill plate',
              see: 'On the real wall a foam gasket lies under the sill plate on the concrete. The drawing shows the wood sitting right on the concrete, with nothing to stop air or rising damp.',
            },
            {
              do: 'Check the line weights',
              ask: 'Which lines should be the heaviest on this drawing?',
              replies: ['The outline of every cut material', 'The dimension lines', 'The leader lines of the callouts'],
              right: 0,
              why: 'Cut materials are drawn heaviest so the eye reads the section first. Leaders and dimensions are thin so they never compete with the wall.',
            },
          ],
          record: 'List the three things the drawing missed, and the callout you would add for each.',
          after: 'Three missing pieces, and each one would have been a leak or a callback. That is the value of checking a section before it goes out.',
        },
      },
      { say: 'A good section also carries dimensions: the wall’s thickness, the plate heights, the floor depth. The builder should never have to measure the paper.' },
      { say: 'Paper stretches and copies shrink. So write every size that matters as a number, and treat the scale as a picture, not a ruler.' },
      { say: 'Notice the pattern. Drawings fail where two parts meet: wall and floor, wall and roof, wall and foundation. Check the joints, not the middle.' },
      {
        check: {
          ask: 'A section shows the WRB stopping at the top of the foundation with no flashing below it. What will happen in a storm?',
          replies: ['Water running down the WRB drips out over the foundation', 'Water running down the WRB can get behind the foundation top and into the sill', 'Nothing, because the siding stops all water', 'The foam board will float away'],
          right: 1,
          why: 'Water on the WRB must be led out at the bottom. Without a flashing or a lap over the foundation, it reaches the sill plate, the wood most likely to rot.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a reviewer trace each layer with a pencil rather than just read the callouts?',
          look: ['continuous', 'joint', 'gap', 'leak', 'break'],
          model: 'Callouts only say a layer exists. Tracing shows whether it is continuous. Most gaps are at joints like the rim joist or the eave, and every break in the line is a leak in the building.',
        },
      },
      { say: 'One last habit. Before a section leaves your desk, check it once from the outside in and once from the inside out. Each pass finds different errors.' },
      { pause: PAUSE },
      { say: 'For homework you draw a full section of a wall you can measure, and check it with the pencil test yourself. Next: flashing, step by step.' },
    ],
    recap: [
      'Draw real sizes: a 2x6 is 1½ × 5½ inches, and a precut stud with three plates makes 97⅛ inches of wall.',
      'To scale: turn real inches into feet, then multiply by the scale. A detail at 3" = 1\'-0" is one quarter full size.',
      'Trace each layer with a colored pencil. Every lift of the pencil, usually at a joint, is a leak.',
    ],
    words: [
      { term: 'nominal size', means: 'the name of a piece of lumber, such as 2x6, larger than its real size' },
      { term: 'rim joist', means: 'the band of framing at the edge of a floor, where floor meets wall' },
      { term: 'sill gasket', means: 'a foam strip under the sill plate that seals it to the foundation' },
      { term: 'rainscreen gap', means: 'a small air space behind cladding that lets water drain and the wall dry' },
      { term: 'detail scale', means: 'a large drawing scale, such as 1½" or 3" to the foot, used for close-up details' },
      { term: 'line weight', means: 'how thick a line is drawn; cut materials get the heaviest' },
    ],
    homework: {
      deed: 'Draw and pencil-test a full wall section of a wall you can measure',
      how: '1. Choose an exterior wall of your home or school. 2. Measure its thickness at a window or door jamb with a tape. 3. Guess the layers inside from what you can see and the thickness (see today’s board). 4. Draw the section from the floor to the ceiling at ¾" = 1\'-0" on paper, with callouts. 5. Trace the water, air and heat layers in three colors and circle every break you find.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arch202-7',
    title: 'Practice: flashing a window opening, in order',
    minutes: 14,
    goals: [
      'Put the steps of flashing a window into the right order and say why',
      'Work out how much flashing tape a set of windows needs',
      'Spot the reverse laps and sealed bottoms that cause leaks',
    ],
    steps: [
      {
        say: 'Lesson three gave you the rules of flashing. Today your hands learn the order. A window flashed in the wrong order is a funnel into the wall.',
        board: {
          title: 'ARCH 202 · Lesson 7: Flashing, in order',
          lines: [
            'Bottom first, top last: the shingle rule in time',
            'The sill pan, the window, the jambs, the head',
            'Then the WRB flap comes down over the head',
            'Leave the bottom flange open so water can escape',
          ],
        },
      },
      { say: 'This is the common method when the housewrap is already on the wall. Always read the window maker’s instructions too; the warranty depends on them.' },
      {
        say: 'Here is the order, start to finish. Notice that each piece laps over the one before it, just as the layers of a roof do.',
        board: {
          title: 'Window flashing sequence',
          lines: [
            '1. Cut the WRB: a modified I-cut, head flap taped up',
            '2. Sill pan: membrane across the sill, 6" up each jamb',
            '3. Set the window level and plumb; flanges over the WRB',
            '4. Jamb tape over the side flanges, then head tape',
            '5. Fold the head flap down over the head tape; tape it',
          ],
        },
      },
      { say: 'Why tape the head flap up at step one? So the head flange can tuck under the WRB at the end. That is how the top piece ends up on the outside.' },
      {
        check: {
          ask: 'A crew tapes the head of the window before the jambs. What goes wrong?',
          replies: ['Nothing, if the tape is good', 'The jamb tape laps over the head tape, so water running down the head finds a seam', 'The window will not open', 'The sill pan will slide out'],
          right: 1,
          why: 'Upper pieces lap over lower ones. If the head goes on first, the jamb tape ends up on top of it at the corners, and water running off the head slips under the jamb tape.',
        },
      },
      {
        lab: {
          title: 'Flashing the rough opening at the wall',
          at: 1,
          intro: 'Come to the wall section. Soren has an open rough opening, a roll of flashing tape and a small window. You do the work; he watches the laps.',
          steps: [
            {
              do: 'Make the modified I-cut and tape the flap up',
              see: 'You slit the housewrap down the middle and across the top, fold the sides into the opening, and tape the head flap up out of the way.',
            },
            {
              do: 'Lay the sill pan',
              ask: 'Which way should the sill be sloped before the pan goes in?',
              replies: ['Slightly to the outside', 'Slightly to the inside', 'Perfectly flat'],
              right: 0,
              why: 'A sill sloped outward, often with a beveled strip, sends any water in the pan out of the wall. Flat sills hold puddles, and an inward slope sends them into the house.',
            },
            {
              do: 'Set the window and fasten the flanges',
              see: 'The window sits on shims, level, its nailing flanges lying over the housewrap and the pan. Soren nails the corners and checks it opens freely.',
            },
            {
              do: 'Seal the flanges',
              ask: 'You run sealant behind the jamb and head flanges. Where do you leave a gap?',
              replies: ['Along the bottom flange', 'Along the head flange', 'At the top corners'],
              right: 0,
              why: 'Water that gets past the window must drain out at the bottom. A sealed bottom flange traps it in the pan, so the bottom is left open, or sealed only in short, gapped beads.',
            },
            {
              do: 'Tape the jambs, the head, then drop the flap',
              see: 'You tape the jambs, then the head over them. Soren folds the housewrap flap down over the head tape and tapes its diagonal cuts. Spray from a hose runs off clean.',
            },
          ],
          record: 'Sketch the opening and number each piece in the order it went on. Mark which edge you left open and why.',
          after: 'That is a dry window. Crews who flash in this order rarely get called back for a leak.',
        },
      },
      { say: 'Older windows with no flange need a different detail: a head flashing with end dams over the trim. The rule never changes: upper over lower.' },
      { say: 'Now the quantities. Every piece of tape overlaps its neighbors, so it is longer than the opening. Estimating it is a routine job for builders.' },
      {
        solve: {
          title: 'How many windows from one roll?',
          prompt: 'Each window is 36" wide and 48" tall. Per window: a sill strip 12" longer than the width, two jamb strips each 8" longer than the height, and a head strip 8" longer than the width. How many whole windows can you flash from one 75-foot roll of tape?',
          answer: 4,
          unit: 'windows',
          hints: [
            'Sill 48", jambs 2 × 56" = 112", head 44". Add them for one window.',
            'One window is 204" = 17 feet. Divide 75 by 17 and keep only whole windows.',
          ],
          solution: 'Sill 36 + 12 = 48". Jambs 2 × (48 + 8) = 112". Head 36 + 8 = 44". Total 204" = 17 ft. 75 ÷ 17 = 4.4, so 4 whole windows per roll.',
          after: 'Four. Round down: a fifth window with half its head tape is the start of a leak.',
        },
      },
      { say: 'Doors work the same way, only harder. A door sill needs a pan with an upturned back and ends, because water pools where people walk.' },
      {
        say: 'A door under a porch roof or a deck is the hardest case of all. Give it a full pan and a sill that drains, and keep the deck a step below it.',
        board: {
          title: 'A door sill that stays dry',
          lines: [
            'A sloped pan under the whole sill, ends turned up',
            'A back dam at the inside edge',
            'The pan laps over the WRB below it',
            'The deck or landing a step below the door sill',
            'A deck ledger flashed so water cannot reach the rim',
          ],
        },
      },
      {
        say: 'When you inspect a finished window, these are the faults to look for. Each one shows from outside, before the siding goes on.',
        board: {
          title: 'Faults to catch at a window',
          lines: [
            'Housewrap tucked behind the head flange, not over it',
            'No sill pan, or a pan with no upturned ends',
            'The bottom flange caulked shut all the way across',
            'Tape on dusty or wet surfaces, or not rolled down',
            'Cuts in the WRB left open at the head corners',
          ],
        },
      },
      {
        check: {
          ask: 'An inspector finds a window with the housewrap tucked neatly behind the head flange. What should she tell the crew?',
          replies: ['It is fine because it looks tidy', 'Water on the WRB above will run behind the window; the head needs the WRB lapped over it', 'Add caulk along the bottom flange', 'Remove the sill pan'],
          right: 1,
          why: 'Water runs down the housewrap. Tucked behind the head, it pours straight into the opening. The WRB above must lap over the head flashing.',
        },
      },
      { say: 'Tape matters too. Most flashing tapes need a clean, dry surface above a minimum temperature, and they must be pressed hard with a roller.' },
      {
        explain: {
          ask: 'In your own words: why is the bottom of a window flange left open when every other edge is sealed?',
          look: ['drain', 'water', 'pan', 'escape', 'trap'],
          model: 'Some water always gets past the window. The sill pan catches it, and it must drain out at the bottom. Seal the bottom and the water is trapped in the pan, where it soaks into the wall.',
        },
      },
      { say: 'Most site mistakes are not about knowledge. They come from rushing. Check each piece before the next one covers it, because then it is gone from view.' },
      { pause: PAUSE },
      { say: 'Next time is the last practice: fire. You will check a plan the way a code reviewer does.' },
    ],
    recap: [
      'Flash bottom to top: sill pan, window, jambs, head, then the WRB flap down over the head.',
      'Slope the sill out, give the pan upturned ends, and leave the bottom flange open to drain.',
      'Tape is longer than the opening because pieces overlap. Estimate per window, then round down per roll.',
      'At inspection, look for reverse laps, a missing pan and a sealed bottom flange.',
    ],
    words: [
      { term: 'rough opening', means: 'the framed hole in a wall that a window or door is set into' },
      { term: 'sill pan', means: 'a waterproof tray under a window or door that catches water and drains it out' },
      { term: 'nailing flange', means: 'the thin fin around a window that is fastened to the wall and lapped with tape' },
      { term: 'modified I-cut', means: 'the way the WRB is slit at a window so its sides fold in and its head flap lifts' },
      { term: 'flashing tape', means: 'a sticky waterproof membrane used to seal flanges and laps' },
      { term: 'reverse lap', means: 'a lower piece lapped over an upper one, which sends water into the wall' },
    ],
    homework: {
      deed: 'Write the flashing steps for one real window and estimate its tape',
      how: '1. Find a window you can measure from inside (any window in your home). 2. Measure its width and height. 3. Write the five flashing steps for it in your own words, with a numbered sketch. 4. Work out the tape it would need using today’s rule. 5. If you can, find the installation instructions of a real window maker online and compare their order with yours.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arch202-8',
    title: 'Practice: reviewing a plan for fire',
    minutes: 13,
    goals: [
      'Follow a rated wall on a plan and list everything that passes through it',
      'Size a wall to reach a two-hour rating with layers of Type X gypsum',
      'Write a clear plan review comment about a fire-rating problem',
    ],
    steps: [
      {
        say: 'Lesson four gave you types and ratings. Today you sit in the plan reviewer’s chair and check a small building for fire, start to finish.',
        board: {
          title: 'ARCH 202 · Lesson 8: Reviewing a plan for fire',
          lines: [
            'The case: a two-story medical office, wood frame',
            'Find the rated walls: shown on the life-safety plan',
            'Follow each one: every door, duct and pipe through it',
            'Check the assembly: is it a tested design?',
            'Write comments a designer can act on',
          ],
        },
      },
      { say: 'Most drawing sets include a life-safety plan. It marks every rated wall with a hatch or a line type, and gives the hours in the legend.' },
      { say: 'In our case the stair is enclosed by a 1-hour wall. A 2-hour fire barrier walls off a storage room, a different occupancy, as the code requires.' },
      {
        say: 'A rated wall is made of parts that were tested together. In wood framing the usual part is Type X gypsum board, which has glass fibers in its core.',
        board: {
          title: 'Common wood-stud rated walls',
          lines: [
            '1 hour: one layer ⅝" Type X each side of 2x4 studs',
            '2 hours: two layers ⅝" Type X each side',
            'Each one copies a tested design (UL or Gypsum Association)',
            'Screw type, spacing and joint taping are part of it',
            'Change a part, and the rating no longer applies',
          ],
        },
      },
      {
        solve: {
          title: 'How thick is the two-hour wall?',
          prompt: 'The 2-hour wall is 2x4 studs (3½" deep) with two layers of ⅝" Type X gypsum on each side. How thick is the finished wall in inches? Write it as a decimal.',
          answer: 6,
          unit: 'inches',
          hints: [
            'There are four layers of gypsum in all, two per side.',
            '3.5 + 4 × 0.625 = 3.5 + 2.5.',
          ],
          solution: 'Four layers of ⅝" gypsum: 4 × 0.625 = 2.5". Add the 3.5" stud: 3.5 + 2.5 = 6.0 inches. The plan must show the wall at 6" thick, not 4½".',
          after: 'Six inches. Draw it at 4½ and the rooms on both sides lose an inch and a half each, which someone discovers on site.',
        },
      },
      { say: 'Check its height as well. A fire barrier runs from the floor to the underside of the floor or roof deck above, not just up to the ceiling.' },
      { say: 'Now follow the 2-hour wall across the plan with your finger, as Soren traces an air barrier. Stop at every door, duct, pipe and cable.' },
      {
        say: 'Each opening through a rated wall must be protected to match. These are the usual answers, from the code’s tables.',
        board: {
          title: 'What protects an opening',
          lines: [
            'Door in a 2-hour wall: a 90-minute fire door',
            'Door in a 1-hour corridor wall: usually 20 minutes',
            'Fire doors close and latch by themselves',
            'Duct through the wall: a fire damper, as the code requires',
            'Pipe or cable: a listed firestop system for that wall',
          ],
        },
      },
      {
        check: {
          ask: 'The plan shows an ordinary wooden door with no closer in the 2-hour wall. What should the reviewer ask for?',
          replies: ['Paint it with fire-retardant paint', 'A rated, self-closing and latching fire door of about 90 minutes', 'A larger door', 'Nothing: doors are not part of the wall'],
          right: 1,
          why: 'An opening is part of the wall’s rating. A 2-hour wall needs a door rated about 1½ hours, and it must close and latch on its own or it protects nothing.',
        },
      },
      { say: 'Fire dampers are a classic miss. The mechanical drawings come from another engineer, and their ducts cross the architect’s rated walls without a word.' },
      {
        check: {
          ask: 'Why do reviewers compare the mechanical drawings with the life-safety plan?',
          replies: ['To count the outlets', 'Because ducts drawn by the engineer often cross rated walls with no damper shown', 'To choose paint colors', 'Because the mechanical drawings set the construction type'],
          right: 1,
          why: 'Each consultant draws on their own sheets. Where a duct crosses a rated wall, someone must catch it and show a damper. Lay the sheets over each other to find them.',
        },
      },
      { say: 'Sprinklers buy size. In most cases a full sprinkler system lets a building rise one more story and 20 feet. Check the code’s tables for each case.' },
      {
        say: 'Then write the comment. A good one names the sheet and the place, the problem, the code section if you know it, and what would fix it.',
        board: {
          title: 'A plan review comment',
          lines: [
            'Where: sheet and grid, such as A-201 at grid C/4',
            'What: the problem in one plain sentence',
            'Why: the rule, with its code section if known',
            'Fix: what would satisfy you',
            'Never: “Fix fire stuff.”',
          ],
        },
      },
      {
        code: {
          title: 'A review comment on a pipe through a rated wall',
          kind: 'write',
          prompt: 'On sheet P-101, a 2-inch copper water pipe passes through the 2-hour wall at grid D/3, and no firestop is shown. Write the review comment in 3 to 6 sentences: where, what, why and the fix.',
          starter: 'Pipe in wall. Fix it.',
          tests: [
            { name: '40 to 120 words', words: [40, 120] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Names the sheet and grid', uses: 'P-101[\\s\\S]*D/3|D/3[\\s\\S]*P-101' },
            { name: 'Says the wall is rated', uses: '2-hour|two-hour|rated', flags: 'i' },
            { name: 'Asks for a firestop', uses: 'firestop|fire-stop|fire stop', flags: 'i' },
            { name: 'Asks for a listed or tested system', uses: 'listed|tested|UL', flags: 'i' },
          ],
          hints: [
            'Start with where: “Sheet P-101, grid D/3:” and then the problem in one sentence.',
            'Then why (a rated wall keeps its rating only if every penetration is sealed) and the fix (a listed firestop system for a 2-hour wood-stud wall and a 2-inch copper pipe).',
          ],
          solution: 'Sheet P-101, grid D/3: a 2-inch copper water pipe passes through the 2-hour fire barrier, and no firestop is shown. A rated wall keeps its rating only if every penetration is sealed with a tested system. Please show a listed firestop system rated for two hours, for a wood-stud gypsum wall and a 2-inch copper pipe. Note the system number on the drawings so the inspector can check it.',
          review: 'Does the comment say where, what, why and what fix would satisfy the reviewer, in plain words, without blaming anyone?',
          after: 'A designer can act on that comment in five minutes. That is the whole point.',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a good plan review comment, and the one item on a rated wall you think is easiest to miss.',
          example: 'Where, what, why, fix. Easiest to miss: a duct from the mechanical sheets with no fire damper.',
        },
      },
      { say: 'One more thing on ethics. A reviewer who spots a fire problem never lets it go because the job is late. People sleep and work behind those walls.' },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next we go on the job: a real client with a wet wall, and you are the one they called.' },
    ],
    recap: [
      'Find the rated walls on the life-safety plan and follow each one, stopping at every door, duct, pipe and cable.',
      'A rated wall copies a tested design. Two layers of ⅝" Type X each side of a 2x4 makes a 6-inch wall for 2 hours.',
      'Openings must match: self-closing fire doors, fire dampers in ducts, listed firestops at pipes and cables.',
      'Write comments with where, what, why and the fix, and never let a fire problem slide.',
    ],
    words: [
      { term: 'life-safety plan', means: 'a drawing that marks rated walls, exits and fire protection for review' },
      { term: 'Type X gypsum', means: 'gypsum board with glass fibers in its core, made to hold together in a fire' },
      { term: 'fire door', means: 'a tested door and frame that closes and latches on its own, rated in minutes or hours' },
      { term: 'fire damper', means: 'a device in a duct that shuts when heated, to keep fire from passing through a rated wall' },
      { term: 'plan review', means: 'the check of drawings against the code before a building permit is issued' },
    ],
    homework: {
      deed: 'Find three openings in a real fire-rated wall and check them',
      how: '1. In a public building (school, library, apartment hallway), find a door with a fire label on its hinge edge or frame. 2. Check whether it closes and latches by itself (do not prop or block it). 3. Where pipes or cables pass through a wall in plain view (an open ceiling, a garage, a stairwell), look for red or orange firestop sealant. Never lift ceiling tiles or open access panels. 4. Write a short review comment, with where, what, why and fix, for anything that looks wrong. Do not tamper with anything; if a door is propped open, tell the building staff.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arch202-9',
    title: 'On the job: the stain under the bedroom window',
    minutes: 14,
    goals: [
      'Investigate a leak with a moisture meter, a water test and your eyes',
      'Work out a wood’s moisture content and say what it means',
      'Report what you found to a client in plain words, with safe next steps',
    ],
    steps: [
      {
        say: 'Welcome to the job. From now on each lesson is a real kind of case. Today a homeowner has written to the firm you work for, and you are sent.',
        board: {
          title: 'ARCH 202 · Lesson 9: The stain under the window',
          lines: [
            'The email: a brown stain below a bedroom window',
            'A musty smell; the house is six years old; climate zone 5',
            'Your job: find the cause, not just the stain',
            'Tools: eyes, a moisture meter, a hose, a camera',
            'Then a report the owner can act on',
          ],
        },
      },
      { say: 'Rule one of any leak: the stain is rarely where the water got in. Water runs along framing and down laps before it shows itself.' },
      { say: 'Start outside, with the whole wall. Look above the window, at the roof edge and any roof meeting the wall. Photograph it all before you touch it.' },
      {
        say: 'Then the tools. Each one answers a different question, and each one can mislead you if you trust it alone.',
        board: {
          title: 'The investigator’s tools',
          lines: [
            'Pin moisture meter: % water in wood, at the pins',
            'Pinless meter: scans for wet spots behind a surface',
            'Infrared camera: shows cold spots, not water itself',
            'Water test: a hose on one part at a time, low to high',
            'Your notebook: time, weather, every reading and photo',
          ],
        },
      },
      { say: 'Wood’s moisture is given as a percent of its dry weight. Indoors it settles near 8 to 12 percent. Above about 20 percent, decay fungi can grow.' },
      {
        say: 'Learn these numbers. They turn a meter reading into a decision, and every inspector uses them.',
        board: {
          title: 'What wood moisture readings mean',
          lines: [
            '8–12%: normal for wood inside a heated house',
            '15–19%: damp; find out why before closing a wall',
            'Over 20%: decay fungi can grow; act now',
            'About 28–30%: as wet as the cell walls can get',
            'Compare a wet spot with dry wood in the same wall',
          ],
        },
      },
      {
        solve: {
          title: 'How wet is the stud?',
          prompt: 'You take a small sliver from a wet stud for a lab check. It weighs 58.5 g as found and 45.0 g after oven drying. Moisture content = (wet − dry) ÷ dry × 100. What is the moisture content, in percent?',
          answer: 30,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'The water in it weighs 58.5 − 45.0 = 13.5 g.',
            'Divide by the DRY weight: 13.5 ÷ 45.0, then × 100.',
          ],
          solution: 'Water: 58.5 − 45.0 = 13.5 g. MC = 13.5 ÷ 45.0 × 100 = 30%. That is about the wettest wood can hold in its cell walls, and well above the 20% where rot starts.',
          after: 'Thirty percent. That stud has been wet for a long time, not one storm.',
        },
      },
      {
        check: {
          ask: 'A common mistake is dividing the water by the WET weight. With 13.5 g of water and a 58.5 g sample, what would that wrongly give?',
          replies: ['About 23%', 'About 30%', 'About 43%', 'About 13%'],
          right: 0,
          why: '13.5 ÷ 58.5 = 23%. Wood moisture is always a share of the DRY weight, which gives 30%. The wrong base makes wet wood look safer than it is.',
        },
      },
      {
        lab: {
          title: 'Finding the leak at the wall section',
          at: 1,
          intro: 'Come to the wall section. Soren has built this case into it: a window with a stain below. Find out where the water gets in.',
          steps: [
            {
              do: 'Read the studs with the pin meter',
              see: 'Studs away from the window read 11%. Below the window’s left corner the meter reads 27%, and the sill plate under it 31%.',
            },
            {
              do: 'Look at the infrared camera',
              see: 'A cool patch spreads down from the corner of the window. Soren reminds you: cool can be wet, or it can be a draft. The meter is what confirms water.',
            },
            {
              do: 'Spray the wall below the window first',
              see: 'Ten minutes of gentle spray on the siding below the sill: no change in the readings. You move the hose up, one zone at a time.',
            },
            {
              do: 'Spray the window’s corner and head',
              ask: 'Water shows inside within five minutes of spraying the head. Soren opens the siding. What do you most expect to find?',
              replies: ['Housewrap tucked behind the head flashing and no sill pan', 'A broken pane of glass', 'Too much insulation in the wall'],
              right: 0,
              why: 'Water reached the inside only when the head was wet. The WRB above was tucked behind the head, so water ran into the opening, and with no pan nothing sent it back out.',
            },
          ],
          record: 'Write the order you tested in and why you started low and worked up.',
          after: 'Low to high, one zone at a time. Spray the top first and you never learn which part leaks.',
        },
      },
      { say: 'Notice what you have: a pattern, not a guess. Wet only below one corner, and leaking only when the head was sprayed. That is evidence.' },
      { say: 'Now the mold. An owner can clean a small patch with care. For about ten square feet or more, the EPA points to its guidance or a professional.' },
      { say: 'You are not a doctor. If the owner asks whether the mold is making the family sick, say you cannot judge that, and suggest they ask their doctor.' },
      {
        say: 'Then the report. The owner wants three things: what is wrong, why, and what to do next, in an order they can afford.',
        board: {
          title: 'The client report',
          lines: [
            'What we found: readings, photos, the test that leaked',
            'Why: the WRB tucked behind the head; no sill pan',
            'Next: open the wall, dry or replace wet wood',
            'Then: reflash the window correctly, then close up',
            'Who: a licensed contractor; mold over 10 ft²: a specialist',
          ],
        },
      },
      {
        check: {
          ask: 'The owner asks you to just caulk the outside of the window to save money. What is the honest answer?',
          replies: ['Caulk will fix it for good', 'Caulk may slow it, but the wet wood and the reversed lap remain, so the rot goes on hidden', 'Paint the stain and wait', 'Add a dehumidifier and ignore the wall'],
          right: 1,
          why: 'Caulk is a maintenance seal, not a drainage plane. The cause is a reversed lap and no pan, and the wood is already at 30%. Hidden rot gets more expensive every winter.',
        },
      },
      { say: 'Write the report so a person with no training could follow it. Number the steps. Put the photos next to the words they prove.' },
      {
        explain: {
          ask: 'In your own words: why does a leak investigator spray from the bottom of the wall up, one area at a time?',
          look: ['zone', 'bottom', 'source', 'isolate', 'runs down'],
          model: 'Water runs down, so spraying high wets everything below it and hides which part leaked. Starting low and moving up one zone at a time isolates the source: the first zone that leaks is the culprit.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: a brand-new house that must pass its air leakage test before the family can move in.' },
    ],
    recap: [
      'The stain is rarely where the water enters. Start outside, photograph first, and test from the bottom up, one zone at a time.',
      'Moisture content is water ÷ DRY weight. Wood indoors sits near 8–12%; above about 20% decay can start.',
      'An infrared camera shows temperature, not water. Confirm with a moisture meter.',
      'Report what, why and next, in plain words, and send health questions to a doctor and big mold jobs to a pro.',
    ],
    words: [
      { term: 'moisture content', means: 'the water in wood as a percent of its oven-dry weight' },
      { term: 'moisture meter', means: 'a tool that reads how wet wood or drywall is, with pins or by scanning' },
      { term: 'infrared camera', means: 'a camera that shows surface temperatures, used to find cold, wet or leaky spots' },
      { term: 'water test', means: 'spraying one part of a wall at a time to find where water gets in' },
      { term: 'decay fungi', means: 'fungi that rot wood, able to grow when it stays above about 20% moisture' },
    ],
    homework: {
      deed: 'Hunt for one sign of water at home and write a short leak report',
      how: '1. Walk around your home inside and out. Look for stains, peeling paint, soft wood or a musty smell near windows, doors, the roof edge and the bathroom. Look from the ground only: no ladders or roofs. 2. Photograph what you find. 3. Write a half-page report: what you saw, where you think the water came from, and the next step. 4. If you find something real, show it to the owner or landlord.',
      link: 'https://www.epa.gov/mold',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arch202-10',
    title: 'On the job: the new house and its blower door test',
    minutes: 14,
    goals: [
      'Explain how a blower door test measures a building’s air leakage',
      'Work out ACH50 from a test and compare it with the energy code',
      'Write a leak list a builder can use to pass on the retest',
    ],
    steps: [
      {
        say: 'Today’s case: a builder calls. A new house failed its air leakage test, the family moves in next month, and the retest is in a week.',
        board: {
          title: 'ARCH 202 · Lesson 10: The blower door test',
          lines: [
            'A fan in a doorway pulls air out of the house',
            'It holds the house at 50 pascals below outdoors',
            'The air the fan moves then = the air leaking in',
            'CFM50: cubic feet per minute at 50 pascals',
            'ACH50: how many times an hour that air fills the house',
          ],
        },
      },
      { say: 'Fifty pascals is about what a 20-mile-an-hour wind pushes on every side at once. It makes small leaks big enough to find and measure.' },
      { say: 'The energy code in most U.S. states now requires a whole-house test on new homes. The tester is often a third party the local code office approves.' },
      {
        say: 'To compare houses of different sizes we divide the leakage by the volume. Here is the arithmetic, and the usual limits.',
        board: {
          title: 'ACH50',
          lines: [
            'ACH50 = CFM50 × 60 ÷ house volume in ft³',
            'Volume = floor area × average ceiling height',
            '2021 IECC: at most 3.0 in climate zones 3–8',
            'At most 5.0 in zones 0–2',
            'Check which code edition your state adopted',
          ],
        },
      },
      {
        solve: {
          title: 'Did the house pass?',
          prompt: 'The house has 2,400 ft² of floor and 9-foot ceilings. The blower door reads 1,440 CFM50. Find ACH50 with `ACH50 = CFM50 × 60 ÷ volume`.',
          answer: 4,
          tolerance: 0.05,
          unit: 'ACH50',
          hints: [
            'Volume = 2,400 × 9 = 21,600 ft³.',
            '1,440 × 60 = 86,400. Divide by 21,600.',
          ],
          solution: 'Volume = 2,400 × 9 = 21,600 ft³. ACH50 = 1,440 × 60 ÷ 21,600 = 86,400 ÷ 21,600 = 4.0. In climate zone 5 the limit is 3.0, so the house fails.',
          after: 'Four. It fails a zone 5 limit of three. Now find out how far it has to go.',
        },
      },
      { say: 'Before blaming the crew, check your inputs. A wrong volume is the usual slip: count a heated basement, leave out the garage and the attic.' },
      {
        check: {
          ask: 'For the same house to reach 3.0 ACH50, what is the most the blower door may read?',
          replies: ['720 CFM50', '1,080 CFM50', '1,240 CFM50', '3,000 CFM50'],
          right: 1,
          why: 'CFM50 = ACH50 × volume ÷ 60 = 3 × 21,600 ÷ 60 = 1,080. The crew must seal about 360 CFM50 of leaks, a quarter of what the test found.',
        },
      },
      {
        lab: {
          title: 'Running a blower door with Pilar',
          at: 2,
          intro: 'Come to the mechanical bay. Pilar commissions buildings for a living, and she has a blower door set in the frame. Let’s find this house’s leaks.',
          steps: [
            {
              do: 'Set the house up for the test',
              see: 'Outside doors and windows shut, inside doors open, the furnace and water heater turned off, the dryer vent left as it is. Pilar notes every choice on her form.',
            },
            {
              do: 'Start the fan and bring it to −50 Pa',
              see: 'The fan ramps up. The gauge reads −50.1 Pa for the house and 1,440 CFM on the fan. Every leak in the house is now pulling air inward.',
            },
            {
              do: 'Walk the house with a smoke puffer',
              see: 'Smoke streams in at the attic hatch, around the tub drain on the outside wall, at the rim joist in the basement and through every recessed light.',
            },
            {
              do: 'Choose what to seal first',
              ask: 'Which leaks usually matter most for the retest?',
              replies: ['Big holes to the attic and basement: hatch, recessed lights, plumbing chases', 'The gaps around inside doors', 'The keyholes'],
              right: 0,
              why: 'Fix the biggest holes first. Openings to the attic and rim joists are large and add up fast. Inside doors are within the house, so they do not count at all.',
            },
          ],
          record: 'List the leaks the smoke found, biggest first, and how you would seal each.',
          after: 'That list is the builder’s whole week. A good tester always leaves one behind, not just a number.',
        },
      },
      { say: 'Safety and good practice, too. Before a depressurization test, a gas or oil appliance must be turned off, so no flue gases are pulled into the house.' },
      { say: 'And a tight house needs fresh air on purpose. The IRC requires whole-house mechanical ventilation in a home tested under 5 ACH50.' },
      {
        check: {
          ask: 'The retest reads 2.6 ACH50. The builder says, “Great, so we can skip the bathroom fans.” What do you say?',
          replies: ['Agree: tight houses need no fans', 'No: a tight house needs planned ventilation, and the code requires it below 5 ACH50', 'Open a window in winter instead', 'Turn the furnace fan on all year'],
          right: 1,
          why: 'Tightness stops random leaks; it does not remove moisture or stale air. The house needs designed ventilation, such as bath and kitchen fans or a balanced system.',
        },
      },
      {
        say: 'Where do new houses leak? Mostly where one trade cut a hole after another trade finished the air barrier.',
        board: {
          title: 'Where new houses leak most',
          lines: [
            'Top plates and the attic hatch, into the attic',
            'Recessed lights and bath fans in the top ceiling',
            'The rim joist and the sill, at the basement',
            'Pipes and wires through outside walls and floors',
            'Behind a tub or shower on an outside wall',
          ],
        },
      },
      {
        say: 'Then the deliverable. Testers hand over a short report, and the leak list is what the builder actually uses.',
        board: {
          title: 'The test report',
          lines: [
            'House volume and how it was measured',
            'Setup notes, CFM50 and ACH50, pass or fail',
            'Leak list, biggest first, each with a photo',
            'Suggested seal for each, by trade',
            'Retest date; note ventilation the code requires',
          ],
        },
      },
      { say: 'Assign each leak to a trade. The plumber seals around his pipes, the electrician around his boxes, the framer the rim. Everyone owns their holes.' },
      { say: 'And be honest. A tester who fudges the setup to pass a house is lying to the family who will pay its heating bills for thirty years.' },
      {
        note: {
          prompt: 'Write the ACH50 formula from memory, and two leaks you would look for first in a new house.',
          example: 'ACH50 = CFM50 × 60 ÷ volume. First: the attic hatch and the recessed lights in the top-floor ceiling.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the paperwork side of the job. A contractor wants to swap the housewrap, and you have to answer.' },
    ],
    recap: [
      'A blower door holds a house at 50 pascals below outdoors; the fan flow is then the leakage, CFM50.',
      'ACH50 = CFM50 × 60 ÷ volume. The 2021 IECC limit is 3.0 in climate zones 3–8 and 5.0 in zones 0–2.',
      'Shut off fuel-burning appliances before testing, seal the biggest holes first, and give the builder a leak list.',
      'A tight house needs designed ventilation; the IRC requires it under 5 ACH50.',
    ],
    words: [
      { term: 'blower door', means: 'a calibrated fan in a doorway used to measure how leaky a building is' },
      { term: 'CFM50', means: 'the air a blower door moves, in cubic feet per minute, at a 50-pascal pressure difference' },
      { term: 'ACH50', means: 'air changes per hour at 50 pascals: leakage divided by the building’s volume' },
      { term: 'pascal', means: 'a small unit of pressure; 50 Pa is used for blower door tests' },
      { term: 'mechanical ventilation', means: 'fans that bring in outdoor air or remove stale air on purpose' },
    ],
    homework: {
      deed: 'Find and list the five biggest air leaks in your home',
      how: '1. On a cold or windy day, close the windows and turn on the kitchen and bath fans (this pulls the house a little negative). Do not do this while a fireplace or wood stove is burning, and turn the fans off when you finish. 2. Hold a thin strip of tissue near the attic hatch, outlets on outside walls, window edges, the doors and pipes under sinks. No candles or open flames. 3. List the five leaks where the tissue moves most, biggest first. 4. Write which trade would normally seal each one. Keep the list for your project.',
      link: 'https://www.energy.gov/energysaver/air-sealing-your-home',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arch202-11',
    title: 'On the job: submittals, substitutions and RFIs',
    minutes: 14,
    goals: [
      'Find the envelope in a project manual and review a product submittal against it',
      'Work out a wall’s real R-value when the studs bridge the insulation',
      'Write a request for information that gets a clear answer fast',
    ],
    steps: [
      {
        say: 'Today’s case is paperwork, which is most of the job. A contractor wants to swap the housewrap your firm specified for a cheaper one. You review it.',
        board: {
          title: 'ARCH 202 · Lesson 11: Submittals and RFIs',
          lines: [
            'The drawings show where things go',
            'The specifications say what they are and how good',
            'A submittal: the contractor shows what they will buy',
            'A substitution: they ask to buy something else',
            'An RFI: they ask what the documents mean',
          ],
        },
      },
      { say: 'In the U.S. specifications are filed by CSI MasterFormat. The building envelope lives mostly in Division 07, Thermal and Moisture Protection.' },
      {
        say: 'Learn the sections you will open most. Their numbers are the same on almost every project in the country.',
        board: {
          title: 'Division 07: the envelope',
          lines: [
            '07 21 00 Thermal Insulation',
            '07 25 00 Weather Barriers (the WRB)',
            '07 27 00 Air Barriers',
            '07 62 00 Sheet Metal Flashing and Trim',
            '07 84 00 Firestopping',
          ],
        },
      },
      { say: 'Each section lists the performance a product must meet: water resistance, perm rating, air leakage, and how long it may sit in the sun uncovered.' },
      { say: 'A substitution must be equal, not just cheaper. You compare the two products line by line against the spec, using each maker’s data sheet.' },
      {
        check: {
          ask: 'The spec asks for a WRB of 10 perms or more that is also the air barrier. The swap is 5 perms and is not rated as an air barrier. Your answer?',
          replies: ['Approve: housewrap is housewrap', 'Reject or ask for more data: it misses two required properties', 'Approve, but ask for more tape', 'Approve if the price is lower'],
          right: 1,
          why: 'The spec set those numbers for a reason: a vapor-open wall that also stops air. A product that fails both changes how the wall dries and leaks. Not equal means not approved.',
        },
      },
      { say: 'Remember who must prove it. When a contractor proposes an “or equal,” the proof is theirs to bring, not yours to go and find.' },
      {
        say: 'Your stamp on a submittal is one of a few standard answers. Choose the one that matches what the contractor must do next.',
        board: {
          title: 'Typical submittal review actions',
          lines: [
            'No exceptions taken: proceed',
            'Make corrections noted: proceed, with the changes marked',
            'Revise and resubmit: fix and send it again',
            'Rejected: does not meet the documents',
            'Review checks intent; the contractor still owns the work',
          ],
        },
      },
      { say: 'The swap also changes the insulation, so you check the wall’s R-value. The studs matter: wood passes heat about three times better than batts.' },
      {
        say: 'A wall is two paths side by side: through the studs and through the cavity. You add their U-values by share of the area, not their R-values.',
        board: {
          title: 'Two paths through a wall',
          lines: [
            'U = 1 ÷ R for each path',
            'U wall = (share framing ÷ R framing) + (share cavity ÷ R cavity)',
            'Wood framing is often about 25% of a wall',
            'R wall = 1 ÷ U wall',
            'Labels name the batt; the wall does worse',
          ],
        },
      },
      {
        solve: {
          title: 'The real R-value of the wall',
          prompt: 'Through the studs the wall is R-7.0. Through the cavity it is R-15.0. Framing is 25% of the wall’s area. Find the whole wall’s R-value: `U = 0.25 ÷ 7 + 0.75 ÷ 15`, then `R = 1 ÷ U`. One decimal.',
          answer: 11.7,
          tolerance: 0.1,
          unit: 'R (ft²·°F·h/BTU)',
          hints: [
            '0.25 ÷ 7 = 0.0357 and 0.75 ÷ 15 = 0.0500.',
            'U = 0.0857. R = 1 ÷ 0.0857.',
          ],
          solution: 'Framing path: 0.25 ÷ 7.0 = 0.0357. Cavity path: 0.75 ÷ 15.0 = 0.0500. U = 0.0857. R = 1 ÷ 0.0857 = 11.7. The studs cost the wall more than three points of R.',
          after: 'Eleven point seven, from a cavity at fifteen. That gap is why codes reward continuous insulation outside the studs.',
        },
      },
      {
        check: {
          ask: 'A wall has R-15 batts and wood studs. Someone adds the two paths’ R-values by area: 0.25 × 7 + 0.75 × 15 = 13. Why is that wrong?',
          replies: ['Heat flows through both paths at once, so their U-values add by area, not their R-values', 'The batts should count twice', 'Studs do not conduct heat', 'R-values can never be averaged in any way'],
          right: 0,
          why: 'Side-by-side paths share the heat flow, like two pipes draining one tank. Their conductances, the U-values, add by area. Averaging R hides the studs’ leak and overstates the wall.',
        },
      },
      { say: 'If a swap lowers the R-value or changes how the wall dries, tell the owner plainly. They are paying for the building, so they decide.' },
      { say: 'Then the RFI. When the drawings disagree with the spec, the contractor must not guess. They send a request for information, and you must answer it.' },
      {
        code: {
          title: 'Write an RFI about a WRB conflict',
          kind: 'write',
          prompt: 'You are the contractor. Wall section A-501, detail 3, shows mechanically fastened housewrap, but spec section 07 25 00 calls for a fluid-applied WRB. Write an RFI of 3 to 7 sentences: the conflict, one clear question, your proposed answer and the date you need a reply.',
          starter: 'The drawings are wrong, please advise.',
          tests: [
            { name: '40 to 130 words', words: [40, 130] },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: 'Names the detail on A-501', uses: 'A-501' },
            { name: 'Names the spec section', uses: '07 25 00' },
            { name: 'Asks one clear question', uses: '\\?' },
            { name: 'Proposes an answer', uses: 'propose|suggest|recommend', flags: 'i' },
          ],
          hints: [
            'Open with the conflict: “Detail 3 on A-501 shows … but section 07 25 00 calls for …”',
            'Then ask one question ending in a question mark, propose an answer (“We propose …”) and give a date (“Please reply by …”).',
          ],
          solution: 'Detail 3 on sheet A-501 shows mechanically fastened housewrap behind the siding. Spec section 07 25 00 calls for a fluid-applied weather barrier on the same walls. Which product should we install? We propose the fluid-applied WRB in the spec, with its matching flashing membrane at all openings. Please reply by March 14 so the WRB can be ordered before the siding starts.',
          review: 'Is the conflict stated with both document references, is there exactly one clear question, a proposed answer, and a date? Is it neutral, with no blame?',
          after: 'That RFI can be answered in one line. Vague ones sit for a week and cost the schedule.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a substitution be judged against the spec’s properties rather than by its price or its brand?',
          look: ['perm', 'air barrier', 'equal', 'performance', 'spec'],
          model: 'The spec’s numbers were chosen so the wall works as designed: how it sheds water, stops air and dries. A cheaper product that misses them changes the wall’s behavior, so only one that meets every property is equal.',
        },
      },
      { pause: PAUSE },
      { say: 'Last case of the unit: a fire inspection on a busy site, where the pressure to sign is high.' },
    ],
    recap: [
      'Drawings show where; specifications say what and how good. The envelope is mostly in Division 07.',
      'A substitution must meet every property in the spec. Review submittals with the standard actions.',
      'Studs bridge the insulation: add U-values by area share. R-15 in the cavity can be about R-11.7 for the wall.',
      'An RFI names the documents, asks one question, proposes an answer and gives a date.',
    ],
    words: [
      { term: 'specification', means: 'the written part of the contract documents: what products and quality are required' },
      { term: 'MasterFormat', means: 'the standard numbering system for U.S. construction specifications' },
      { term: 'submittal', means: 'product data, samples or shop drawings the contractor sends for review' },
      { term: 'substitution', means: 'a request to use a product other than the one specified' },
      { term: 'RFI', means: 'request for information: a contractor’s formal question about the documents' },
      { term: 'U-value', means: 'how much heat passes through an assembly; the inverse of its R-value' },
    ],
    homework: {
      deed: 'Compare two real WRB data sheets against a short spec',
      how: '1. Find the free product data sheets of two housewraps or WRBs from different makers online. 2. Write a three-line “spec” of your own: perm rating at least 10, rated air barrier, how many days of UV exposure allowed. 3. Make a small table: each product against each line. 4. Write a one-sentence submittal action for each: no exceptions taken, revise and resubmit, or rejected, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arch202-12',
    title: 'On the job: the firestop walk before the walls close',
    minutes: 14,
    goals: [
      'Check a firestop on site against its listed system',
      'Estimate the sealant a set of penetrations needs',
      'Keep a deficiency log and hold the line when pressed to sign',
    ],
    steps: [
      {
        say: 'Last case of the unit. A four-story apartment building, wood frame. The drywall crew starts tomorrow, and you must walk the rated walls first.',
        board: {
          title: 'ARCH 202 · Lesson 12: The firestop walk',
          lines: [
            'Every pipe, cable and duct through a rated wall',
            'Each one sealed with a listed, tested system',
            'Check it before it is hidden behind drywall',
            'Log every problem with a photo and a place',
            'Sign only what you actually saw',
          ],
        },
      },
      { say: 'Through-penetration firestops are tested in the U.S. to ASTM E814 or UL 1479. Each tested design is listed with a system number.' },
      {
        say: 'A listing gives two ratings. Learn both, because the code asks for different ones in walls and in floors.',
        board: {
          title: 'Reading a firestop listing',
          lines: [
            'F rating: hours before flame gets through',
            'T rating: hours before the far side heats up too much',
            'Rated walls: an F rating at least the wall’s hours',
            'Rated floors: F and T ratings, with some exceptions',
            'System number, e.g. W-L-1001: a framed wall, a metal pipe',
          ],
        },
      },
      { say: 'The listing is a recipe. It names the wall, the pipe’s type and size, how wide the gap around it may be, and how deep the sealant must go.' },
      {
        check: {
          ask: 'A plumber sealed a 2-inch plastic pipe with the same sealant the listing allows for a 2-inch copper pipe. Is that acceptable?',
          replies: ['Yes: same size, same sealant', 'No: plastic burns away; it needs a system listed for plastic, often an intumescent collar', 'Yes, if he used extra sealant', 'Only if the pipe is painted'],
          right: 1,
          why: 'Plastic pipe melts and leaves a hole. Systems for it use intumescent material that swells to fill the gap. A listing for metal pipe does not cover plastic.',
        },
      },
      { say: 'Many projects also require a label beside each firestop naming its system, so the next trade knows not to cut into it.' },
      {
        lab: {
          title: 'Two seals in the fire at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Behind the shield are two plastic pipes through gypsum: one with a collar, one sealed with spray foam. Goggles on.',
          steps: [
            {
              do: 'Watch the torch on the foam-filled pipe',
              see: 'Within a minute the foam shrinks and chars, the pipe sags and softens, and a clear hole opens through the board. Flame licks through it.',
            },
            {
              do: 'Watch the torch on the collared pipe',
              see: 'The collar’s strip swells to several times its size, pinches the soft pipe shut and fills the hole with a hard black char.',
            },
            {
              do: 'Feel the back of each sample with the probe',
              ask: 'Which listing number tells you how long the collared seal stopped the flame?',
              replies: ['Its F rating', 'Its T rating', 'Its perm rating'],
              right: 0,
              why: 'The F rating is the time the flame was kept from passing through. The T rating is about heat on the far side. Perms are about vapor, not fire.',
            },
          ],
          record: 'Describe what happened to each pipe and say in one sentence why the foam failed.',
          after: 'Ordinary foam is not firestop. Some foams are listed, but only in the exact systems that name them.',
        },
      },
      {
        say: 'Back on site. Annular space is the gap around the pipe. The listing gives its smallest and largest widths. Too wide, and the sealant cannot hold.',
        board: {
          title: 'At each penetration, check',
          lines: [
            'The system number matches the wall and the item',
            'The annular space is within the listed range',
            'The sealant is as deep as the listing says',
            'Collars and sleeves are fixed as shown',
            'A label, where the project requires one',
          ],
        },
      },
      {
        solve: {
          title: 'How many tubes of sealant?',
          prompt: 'Twenty steel pipes, each 2.375" across, pass through 4.0" holes in the 1-hour wall. The listing calls for sealant 0.625" deep on both sides. Volume per side = `π ÷ 4 × (hole² − pipe²) × depth`. A tube holds 18.2 in³. How many whole tubes do you need?',
          answer: 12,
          unit: 'tubes',
          hints: [
            'One side of one pipe: 0.7854 × (16 − 5.64) × 0.625 = about 5.09 in³.',
            'Both sides, twenty pipes: 5.09 × 2 × 20 = about 203 in³. Divide by 18.2 and round up.',
          ],
          solution: 'Per side: 0.7854 × (4.0² − 2.375²) × 0.625 = 0.7854 × 10.36 × 0.625 = 5.09 in³. Two sides × 20 pipes = 203.4 in³. 203.4 ÷ 18.2 = 11.2, so 12 tubes (round up).',
          after: 'Twelve. Here you round UP: running out of sealant halfway is how a gap gets filled with whatever is on the truck.',
        },
      },
      { say: 'Check the depth as well as the face. A thin skin of sealant smeared over an empty gap looks finished and is a common fail.' },
      {
        say: 'Your log is the job’s memory. Each line must let someone else find the spot, see the problem and fix it, without you there.',
        board: {
          title: 'The deficiency log',
          lines: [
            'Location: floor, room, grid and wall',
            'Item: what passes through, its size and material',
            'System: the number it should match',
            'Problem: what is wrong, with a photo',
            'Action: who fixes it; reinspected on what date',
          ],
        },
      },
      { say: 'Here is the hard part. The superintendent is behind schedule and asks you to sign the whole floor today, saying he will fix the rest later.' },
      {
        check: {
          ask: 'Eleven penetrations on the floor have no firestop yet. What do you do?',
          replies: ['Sign it all: he promised', 'Sign only what you saw done right, log the eleven, and set a reinspection before drywall', 'Refuse to inspect anything', 'Fill them with caulk yourself'],
          right: 1,
          why: 'Your signature says you saw it. Log what is missing, sign what passed, and hold the drywall on those walls until they are fixed. Fixing work yourself is not an inspector’s job.',
        },
      },
      { say: 'Be firm and polite. You are not slowing the job; you are protecting the people who will sleep in those rooms, and the builder’s license too.' },
      { say: 'Write a short email with the log attached the same day: how many passed, how many failed, the date of the reinspection. Facts, not blame.' },
      {
        note: {
          prompt: 'Write in your own words what F and T ratings mean, and the one sentence you would say to a superintendent who asks you to sign early.',
          example: 'F: flame kept out. T: heat kept back on the far side. “I can sign what I’ve seen done; let’s set a reinspection for the rest.”',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the on-the-job unit. Next you start your own project: the envelope of a real building you live in.' },
    ],
    recap: [
      'Every penetration of a rated wall needs a listed firestop system that matches the wall, the item and its size.',
      'F rating: time flame is held back. T rating: time the far side stays cool. Walls need F; floors usually F and T.',
      'Estimate sealant by the annular volume on both sides, and round up.',
      'Log each problem so another person could fix it, and sign only what you saw.',
    ],
    words: [
      { term: 'through-penetration firestop', means: 'a tested seal around something that passes all the way through a rated wall or floor' },
      { term: 'F rating', means: 'how long a firestop keeps flame from passing through, in hours' },
      { term: 'T rating', means: 'how long a firestop keeps the far side from heating 325°F above the start, in hours' },
      { term: 'annular space', means: 'the ring-shaped gap between a pipe and the edge of its hole' },
      { term: 'intumescent', means: 'swelling when heated, to fill a gap left by a melting pipe' },
      { term: 'deficiency log', means: 'a list of problems found on site, each with its place, photo and fix' },
    ],
    homework: {
      deed: 'Look up one firestop system and write its plain-language summary',
      how: '1. Search the free online UL Product iQ directory (a free account) or a firestop maker’s system library for a system for a metal pipe through a gypsum wall. 2. Write down its system number, F and T ratings, the pipe sizes allowed, the annular space and the sealant depth. 3. In five sentences, explain it as you would to a new plumber. Do not touch any firestop in a real building.',
      link: 'https://productiq.ulprospector.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arch202-13',
    title: 'Your project: plan an envelope survey of your home',
    minutes: 13,
    goals: [
      'Choose one wall of a building you live in and write a project question for it',
      'Plan the measurements, photos and drawings the survey needs, and their scale',
      'Set safe limits: what you will do yourself and what you will not touch',
    ],
    steps: [
      {
        say: 'The last unit is one project, yours, done over four lessons and kept. You will survey the envelope of one wall of the place you live.',
        board: {
          title: 'ARCH 202 · Lesson 13: Plan your survey',
          lines: [
            'The project: a one-sheet envelope survey of a real wall',
            'Lesson 13: plan it. Lesson 14: survey and draw it.',
            'Lesson 15: check and improve it. Lesson 16: show it.',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'The finished sheet holds a wall section to scale, a leak map with photos, and a ranked list of fixes. Envelope consultants hand over sheets like it.' },
      { say: 'Why this project? Leaks cost owners a fortune, and a clear survey of a real wall is something a builder, an architect or a landlord grasps at once.' },
      { say: 'Choose the wall. Pick an outside wall with a window in it, in a room you can use freely. If you rent or share, ask before you photograph or measure.' },
      {
        say: 'Then write the question. A question gives the project a finish line, and it keeps you from surveying the whole house at once.',
        board: {
          title: 'A project question',
          lines: [
            'Weak: is my house any good?',
            'Strong: where does my bedroom’s north wall leak',
            '  air and water, and what are the three best fixes?',
            'It names one wall, what you look for, and a result',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question is best for a four-lesson survey?',
          replies: ['How do all buildings in my city leak?', 'Where does my kitchen’s outside wall leak air and water, and what are the best fixes?', 'Is my house built to code?', 'What is the best siding in the world?'],
          right: 1,
          why: 'It names one wall, what to look for and a result you can show. Whether a house meets code is a question for a licensed inspector, and the others are too big for one wall.',
        },
      },
      {
        say: 'Now the plan of work. Write it as a list with a time against each item. A survey without a plan turns into a heap of unlabeled photos.',
        board: {
          title: 'The survey plan',
          lines: [
            'Measure: wall length, height, thickness at a jamb',
            'Photograph: outside and inside, with a tape in the frame',
            'Look: cladding, the window’s sill and head, roof edge',
            'Test: a tissue strip for drafts on a cold or windy day',
            'Draw: section and elevation, to scale, with callouts',
          ],
        },
      },
      { say: 'Your tools are cheap: a tape measure, a phone camera, a notebook, a flashlight, a strip of tissue, colored pencils. A moisture meter is a bonus.' },
      {
        say: 'Now the safe limits. They are part of the plan, written before you start, not decided on a ladder.',
        board: {
          title: 'Safe limits for this project',
          lines: [
            'Look from the ground and from inside: no ladders, no roofs',
            'Never open outlets, switch plates or electrical panels',
            'No candles or flames for draft tests: use tissue',
            'Don’t cut, drill or pry anything to see inside a wall',
            'Mold, rot or wet wiring? Stop, photograph, tell the owner',
          ],
        },
      },
      { say: 'You will infer what is inside the wall from its thickness, its age and what you can see at the edges. That is what real surveyors do first, too.' },
      {
        check: {
          ask: 'You want to know what insulation is in the wall. Which is the safe way inside this project’s limits?',
          replies: ['Remove an outlet cover and look inside', 'Infer it from the wall’s thickness, the house’s age and any records the owner has', 'Drill a small hole in the drywall', 'Pull back the siding'],
          right: 1,
          why: 'Outlets hold live wiring, and drilling or prying damages the wall. Thickness, age and records tell you a lot. An energy auditor with the owner’s consent can do more.',
        },
      },
      { say: 'Find out the building’s age if you can. Codes have changed a lot: older walls often have no WRB, little insulation and no air barrier at all.' },
      { say: 'Last, the scale. Choose it before you draw, so the section fits the sheet. A wall section must fit between the title and the notes.' },
      {
        solve: {
          title: 'Will the section fit the sheet?',
          prompt: 'Your wall is 9 feet from floor to ceiling, plus 1¼ feet of floor framing and foundation you want to show below: 10¼ feet in all. Drawn at ¾" = 1\'-0", how many inches tall is the section on paper?',
          answer: 7.6875,
          tolerance: 0.04,
          unit: 'inches',
          accept: ['7.69', '7.7'],
          hints: [
            'Paper inches = real feet × the scale’s inches per foot.',
            '10.25 × 0.75 = ?',
          ],
          solution: '10.25 ft × 0.75 in/ft = 7.6875 in, about 7.7 inches. On a letter sheet (11 inches tall) that leaves about 3 inches for the title and notes.',
          after: 'About 7.7 inches. It fits a letter sheet with room for a title block. At 1" = 1\'-0" it would be over 10 and crowd everything out.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, the wall you chose, your three safe limits that matter most, and the day you will do the survey.',
          example: 'Where does my bedroom’s north wall leak, and what are the three best fixes? No ladders, no outlets, tissue not flame. Survey on Saturday morning.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is the plan itself, written out and agreed with whoever owns the home. Next lesson you go and do the survey.' },
    ],
    recap: [
      'One wall, one question, one sheet: a section, a leak map and a ranked list of fixes.',
      'Plan the measurements, photos, tests and drawings before you start, with a time for each.',
      'Write safe limits first: no ladders, roofs, outlets, flames or cutting; stop and report mold, rot or wet wiring.',
      'Pick the scale so the section fits the sheet: 10¼ feet at ¾" to the foot is about 7.7 inches.',
    ],
    words: [
      { term: 'envelope survey', means: 'a study of a building’s walls, windows and roof edges for leaks of water, air and heat' },
      { term: 'project question', means: 'one clear question a project sets out to answer, which marks its finish line' },
      { term: 'scope', means: 'what a project includes and, just as important, what it leaves out' },
      { term: 'elevation', means: 'a flat drawing of one face of a building, as if seen straight on' },
    ],
    homework: {
      deed: 'Write your envelope survey plan and get the owner’s OK',
      how: '1. Choose one outside wall with a window. 2. Write your project question. 3. Write the survey plan: what you will measure, photograph, look at and test, with a time for each. 4. Write your safe limits (no ladders, roofs, outlets, flames or cutting). 5. If someone else owns the home, show them the plan and get their OK. Keep the page: it is the first part of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arch202-14',
    title: 'Your project: survey the wall and draw it',
    minutes: 14,
    goals: [
      'Measure a real wall and work out its framing from the thickness at a jamb',
      'Record leaks and weak spots on a numbered leak map with photos',
      'Draw the wall section to scale with callouts for all four layers',
    ],
    steps: [
      {
        say: 'Today you do the survey. First we rehearse it here on the cutaway wall, then you do it at home. Same order, same notes.',
        board: {
          title: 'ARCH 202 · Lesson 14: Survey and draw',
          lines: [
            'Outside first: the whole wall, then the window',
            'Inside: measure, look, and the tissue test',
            'A numbered leak map on an elevation of the wall',
            'Then the section, to scale, with callouts',
          ],
        },
      },
      { say: 'Outside, stand back and photograph the whole wall square on. Then come close: the window’s head, its sill, the bottom of the siding, the roof edge.' },
      { say: 'Look for what water leaves behind: stains under the sill, peeling paint, cracked caulk, a missing drip edge, splash marks low on the wall.' },
      {
        say: 'Every photo should be useful a month from now. Follow these rules and you will never wonder what a picture shows.',
        board: {
          title: 'Survey photos that work',
          lines: [
            'A wide shot first, then the close-up of the same spot',
            'A tape measure or a coin in the frame for scale',
            'Number each photo to match a mark on your leak map',
            'Write the date, time, weather and outdoor temperature',
            'Photograph before you touch or move anything',
          ],
        },
      },
      { say: 'Inside, the window jamb is your window into the wall. Its depth from the drywall face to the window frame tells you how thick the framing is.' },
      {
        solve: {
          title: 'What studs are in the wall?',
          prompt: 'From the face of the drywall to the back of the window’s nailing flange, which sits on the sheathing, the jamb measures 6 7/16". Take off ½" of drywall and 7/16" of sheathing. How deep is the framing, in inches?',
          answer: 5.5,
          tolerance: 0.03,
          unit: 'inches',
          accept: ['5 1/2', '5½'],
          hints: [
            'In decimals: 6.4375 − 0.5 − 0.4375.',
            'That leaves 5.5 inches, which is the real depth of one common stud size.',
          ],
          solution: '6.4375 − 0.5 − 0.4375 = 5.5 inches. That is the real depth of a 2x6, so the wall is 2x6 framing with room for about R-19 to R-21 batts.',
          after: 'Five and a half: a 2x6 wall. A 4 7/16-inch jamb would have meant a 2x4.',
        },
      },
      {
        lab: {
          title: 'A rehearsal survey at the cutaway wall',
          at: 1,
          intro: 'Come to the wall section. Soren has closed it up like a real wall. Survey it as you will survey yours: photos, a measurement and the tissue test.',
          steps: [
            {
              do: 'Photograph the window with a tape in the frame',
              see: 'Wide shot, then close: the head trim, the sill, the bottom edge of the siding. You number them 1, 2 and 3 on a sketch of the wall’s face.',
            },
            {
              do: 'Run the tissue strip along the inside edges',
              see: 'Soren turns on the bay’s exhaust fan. The tissue flutters hard at the bottom corner of the window trim and at the outlet on the outside wall.',
            },
            {
              do: 'Mark the leaks on the leak map',
              ask: 'How should the outlet leak go on your leak map?',
              replies: ['A numbered mark at the outlet, its photo number and what you saw', 'A note somewhere on the page', 'Leave it off: outlets do not count'],
              right: 0,
              why: 'Each mark must be findable again: a number on the elevation, the matching photo, and what you saw. A note with no place on the drawing is lost.',
            },
            {
              do: 'Open the hatch and compare',
              see: 'Soren opens a panel. Behind the outlet the housewrap is cut and the hole around the box is bare. Your guess from outside matches what is inside.',
            },
          ],
          record: 'Write the three findings from the rehearsal and their photo numbers, as you will in your own survey.',
          after: 'That is a survey: photos, a map and notes that agree. Now go and do yours the same way.',
        },
      },
      { say: 'Your own wall will not open like Soren’s. You will rely on the outside clues and the jamb, and for a first survey that is enough.' },
      {
        check: {
          ask: 'Your tissue moves at the baseboard of an outside wall. Which layer is most likely broken there?',
          replies: ['The air barrier, at the joint between the wall and the floor', 'The vapor retarder paint', 'The siding', 'The insulation’s R-value label'],
          right: 0,
          why: 'Moving air means a hole in the air layer. The bottom plate and rim joist are where the air barrier most often breaks, which is just where the tissue moved.',
        },
      },
      {
        say: 'Then draw. Start the section at the floor and work up. Write each callout as you draw the layer, in the order the layers go.',
        board: {
          title: 'Your section, step by step',
          lines: [
            'Floor, rim and sill at the bottom; ceiling at the top',
            'The layers outside to inside, at their real sizes',
            'The window head and sill cut through, if you can',
            'Callouts: material, size and job for each layer',
            'Mark what you could see and what you inferred',
          ],
        },
      },
      { say: 'That last line is a mark of a professional. Label what you saw with your own eyes, and label what you guessed. Honesty makes the drawing useful.' },
      { say: 'Use a dashed line or the word “assumed” for layers you inferred. A reader can then trust everything that is drawn solid.' },
      {
        check: {
          ask: 'You saw the siding and the drywall but could not see whether there is housewrap. How should it go on your section?',
          replies: ['Draw it solid and say nothing', 'Draw it dashed with the note “WRB assumed, not seen”', 'Leave it off', 'Draw two of them to be safe'],
          right: 1,
          why: 'A dashed line and a note tell the reader it is an inference. Drawing it solid claims you saw it, and leaving it off hides a question someone should answer.',
        },
      },
      {
        say: 'Draw the leak map on a simple elevation of the wall: the window, the outlets, the corners. Put a numbered mark on each finding.',
        board: {
          title: 'The leak map',
          lines: [
            'A simple elevation of the wall, drawn to scale',
            'A numbered circle at each finding',
            'A key: number, what you saw, photo number',
            'Water findings in one color, air in another',
          ],
        },
      },
      { say: 'Keep it all in one folder: the plan, the photos, the drawings. Name each photo by its number so it matches the mark on the map.' },
      {
        explain: {
          ask: 'In your own words: why should a survey drawing show which layers were seen and which were assumed?',
          look: ['assumed', 'seen', 'trust', 'honest', 'evidence'],
          model: 'A reader will make decisions from the drawing. If assumed layers look like observed ones, a guess gets treated as fact. Marking them dashed and noted lets the reader trust what was seen and check the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is the survey itself. Next time we check your drawing the way a senior reviewer would, and turn the findings into fixes.' },
    ],
    recap: [
      'Photograph wide then close, with a scale in the frame, numbered to match the leak map.',
      'The jamb’s depth, less drywall and sheathing, gives the framing: 5½ inches is a 2x6.',
      'A tissue strip in a gentle draft finds air leaks without flames; mark each on a numbered leak map.',
      'Draw the section to scale and mark layers you inferred as dashed and “assumed.”',
    ],
    words: [
      { term: 'jamb', means: 'the side of a window or door opening' },
      { term: 'leak map', means: 'a drawing of a wall’s face with numbered marks where leaks were found' },
      { term: 'inferred layer', means: 'a layer you believe is in a wall but could not see, drawn dashed and noted' },
      { term: 'square on', means: 'photographed or drawn straight at a surface, without an angle' },
    ],
    homework: {
      deed: 'Survey your chosen wall: photos, a leak map and a scaled section',
      how: '1. Follow your plan from last lesson, keeping your safe limits. 2. Photograph the wall outside and inside, wide then close, with a tape in the frame, numbered. 3. Measure the jamb depth and work out the framing. 4. On a windy or cold day do the tissue test along windows, outlets and baseboards, with the bath or kitchen fan on. 5. Draw the elevation with a numbered leak map, and the section at ¾" = 1\'-0", with callouts and assumed layers dashed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arch202-15',
    title: 'Your project: check it and rank the fixes',
    minutes: 13,
    goals: [
      'Check your own section and leak map as a reviewer would',
      'Turn findings into fixes, each with who should do it and roughly what it costs',
      'Rank the fixes by how much they help, what they cost and how safe they are',
    ],
    steps: [
      {
        say: 'You have a survey. Today you check it hard, then turn what you found into a list of fixes an owner can actually act on.',
        board: {
          title: 'ARCH 202 · Lesson 15: Check and improve',
          lines: [
            'The pencil test on your own section',
            'A second pair of eyes',
            'Each finding becomes a fix: what, who, cost',
            'Rank the fixes: impact, cost, safety',
            'Then fix the drawing itself',
          ],
        },
      },
      { say: 'Start with the pencil test from lesson six. Red for water, blue for air, yellow for heat, each from the bottom of your section to the top.' },
      { say: 'Wherever the pencil lifts, ask: did my survey find a leak there? A lift with a finding is confirmed. A lift with none is a question to check.' },
      {
        say: 'Then check the drawing as a drawing. These are the faults reviewers find most often in a student’s first real section.',
        board: {
          title: 'Common faults in a first section',
          lines: [
            'Nominal sizes drawn instead of real ones',
            'No rim joist, sill gasket or bottom flashing',
            'Callouts that name a material but not its job',
            'Assumed layers drawn as if seen',
            'No scale, no title, no date',
          ],
        },
      },
      {
        check: {
          ask: 'Your blue pencil lifts at the rim joist, and your survey found a draft at the baseboard just above it. What does that tell you?',
          replies: ['The drawing is wrong', 'A real finding confirms the break in the air layer, so it goes high on the fix list', 'The draft came from the window', 'Nothing: rim joists never leak'],
          right: 1,
          why: 'Drawing and survey agree: the air layer breaks at the rim and air came in just there. A finding backed by two kinds of evidence is the one to fix first.',
        },
      },
      { say: 'Next, a second pair of eyes. Show the sheet to someone who has not seen it. If they cannot tell what a mark means, the sheet needs work, not them.' },
      {
        say: 'Now each finding becomes a fix. Write each one the same way, so the owner can compare them.',
        board: {
          title: 'One fix, written out',
          lines: [
            'Finding: draft at baseboard, mark 4, photo 7',
            'Fix: seal the baseboard gap and the rim from below',
            'Who: owner (indoor caulk) or an air-sealing contractor',
            'Cost: about $15 in materials, or a contractor’s quote',
            'Benefit: a less drafty room; less moisture in the wall',
          ],
        },
      },
      {
        say: 'Be honest about who. Some fixes are a weekend with a caulk gun. Others need a licensed pro, and your list must say so plainly.',
        board: {
          title: 'Owner or professional?',
          lines: [
            'Owner, usually: weatherstripping, door sweeps, indoor caulk',
            'Owner, usually: sealing an attic hatch from below',
            'Pro: reflashing a window, siding, anything up a ladder',
            'Pro: anything electrical; mold over about 10 ft²',
            'Renting? Every fix goes to the landlord first',
          ],
        },
      },
      { say: 'Then rank them. Impact first: a leak with water in it beats a draft, because water rots the building. Then cost, and how quickly it pays back.' },
      { say: 'Simple payback is the cost divided by the savings each year. It is rough, because savings are estimates. Say so on your sheet.' },
      {
        solve: {
          title: 'Simple payback of an attic hatch kit',
          prompt: 'An insulated, gasketed cover for the attic hatch costs $120. A rough estimate says it saves $48 a year in heating and cooling. What is its simple payback in years?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Simple payback = cost ÷ savings per year.',
            '120 ÷ 48 = ?',
          ],
          solution: 'Payback = $120 ÷ $48 a year = 2.5 years. After that the savings are free, for as long as the cover lasts.',
          after: 'Two and a half years. Anything under about five years is an easy yes for most owners.',
        },
      },
      {
        check: {
          ask: 'Fix A: reflash a leaking window, $900, stops water reaching the studs. Fix B: door sweep, $25, pays back in a year. Which ranks first?',
          replies: ['B, because it pays back fastest', 'A, because water in the wall causes rot that grows more costly every year', 'Neither: wait and see', 'Whichever the owner likes the look of'],
          right: 1,
          why: 'Payback ranks energy fixes against each other. Water damage is different: it gets worse and costs more with time. Stop water first, then do the cheap quick wins.',
        },
      },
      { say: 'Where a fix needs a pro, say what to ask for: a written quote that names the method, such as a sill pan and correct laps. Then quotes compare fairly.' },
      { say: 'Last, improve the drawing itself. Fix every fault the review found, add the scale and a title block, and redraw it clean if it is messy.' },
      {
        note: {
          prompt: 'Write your top three fixes in ranked order, each with who should do it, and one sentence on why the first is first.',
          example: '1. Window reflashing (contractor): water reaches the studs. 2. Rim joist sealing (owner). 3. Door sweep (owner). Water first, because it rots.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework: the checked, corrected sheet and the ranked fix list. Next lesson you finish it and learn to show it.' },
    ],
    recap: [
      'Pencil-test your own section; a break backed by a survey finding is confirmed, one without is a question.',
      'Write each fix the same way: finding, fix, who, cost, benefit, and say plainly when a professional is needed.',
      'Rank water before drafts. Simple payback is cost ÷ yearly savings, and it is only an estimate.',
      'Fix the drawing too: real sizes, every layer, assumed layers marked, a scale and a title.',
    ],
    words: [
      { term: 'simple payback', means: 'how many years of savings it takes to repay what a fix costs' },
      { term: 'peer review', means: 'a check of your work by someone else before it goes out' },
      { term: 'fix list', means: 'a ranked list of repairs, each with who should do it and roughly what it costs' },
      { term: 'title block', means: 'the box on a drawing sheet with its title, author, date and scale' },
    ],
    homework: {
      deed: 'Check your survey, fix the drawing and write a ranked fix list',
      how: '1. Do the pencil test on your section and mark each break as confirmed or a question. 2. Show the sheet to one person and note what confused them. 3. Correct the drawing and add a title block with the scale and date. 4. Write at least three fixes, each with finding, fix, who, rough cost and benefit. 5. Rank them, water first, and work out a simple payback for one. Prices: look them up at a hardware store’s website.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arch202-16',
    title: 'Your project: finish the sheet and show it',
    minutes: 14,
    goals: [
      'Lay out the finished survey on one clear sheet',
      'Present it to the owner in two minutes, and describe it for a portfolio and a résumé',
      'Choose what to learn next in building technology',
    ],
    steps: [
      {
        say: 'The last lesson of the class. You finish your survey, show it to the person who owns the wall, and learn to talk about it to an employer.',
        board: {
          title: 'ARCH 202 · Lesson 16: Finish and show it',
          lines: [
            'One sheet: section, leak map, fixes, notes',
            'Two minutes to tell the owner',
            'One paragraph for a portfolio, one line for a résumé',
            'Then: what to learn next',
          ],
        },
      },
      {
        say: 'Lay the sheet out so the eye moves left to right, from evidence to advice. Professionals use this order because owners read it in this order.',
        board: {
          title: 'The finished sheet',
          lines: [
            'Title block: project, address, your name, date, scale',
            'Left: the wall section, with callouts',
            'Middle: the elevation and its numbered leak map',
            'Right: the ranked fix list, who and roughly what cost',
            'Foot: limits of the survey and what was assumed',
          ],
        },
      },
      { say: 'The limits note matters. Write what you did not do: no opening of the wall, no ladder, no moisture meter. It protects you and informs the owner.' },
      {
        check: {
          ask: 'Why does a professional survey say plainly what it did not inspect?',
          replies: ['To make it look longer', 'So no one mistakes it for a guarantee, and the owner knows what is left to check', 'Because the code requires every homeowner to read it', 'To avoid drawing the section'],
          right: 1,
          why: 'A report is trusted for what it covers. Saying what was out of scope stops a reader from assuming more, and points them to the checks still needed.',
        },
      },
      {
        say: 'Then show it. Two minutes, standing beside the wall if you can. The owner needs the answer first, then the reasons, then what to do.',
        board: {
          title: 'Two minutes with the owner',
          lines: [
            'The answer: the wall’s biggest problem, in one sentence',
            'The evidence: point at the photo and the mark on the map',
            'The fixes: the top three, in order, and who does them',
            'The limits: what you could not see',
            'Then ask: what would you like to do first?',
          ],
        },
      },
      { say: 'Speak plainly. Say “air leak at the bottom of the wall,” not “discontinuity in the air control layer at the rim.” Use the trade words in writing.' },
      { say: 'If the owner is a landlord, your sheet becomes a polite request. Facts and photos make it far easier for them to say yes.' },
      { say: 'Now the portfolio. Put the sheet in with a short paragraph: what you studied, what you found, what you recommended and what you learned.' },
      {
        code: {
          title: 'The portfolio paragraph',
          kind: 'write',
          prompt: 'Write the paragraph that goes beside your survey sheet in a portfolio: the wall you studied, how, what you found (with at least one number) and what you recommended. 3 to 7 sentences.',
          starter: 'I looked at my house and found some problems.',
          tests: [
            { name: '50 to 140 words', words: [50, 140] },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: 'Mentions the wall section', uses: 'section', flags: 'i' },
            { name: 'Mentions a leak', uses: 'leak', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Says what you recommended', uses: 'recommend|proposed|suggested', flags: 'i' },
          ],
          hints: [
            'Start with what and where: “I surveyed the north wall of my bedroom, a 2x6 wall built in 1998.”',
            'Then how (photos, a tissue test, a scaled section), what you found (number the leaks) and what you recommended, in ranked order.',
          ],
          solution: 'I surveyed the north wall of my bedroom, a 2x6 wood-frame wall built in 1998. I photographed it inside and out, tested for drafts with a tissue strip, and drew a wall section at ¾" to the foot. I found 4 air leaks, the worst at the rim joist, and signs that water was getting in under the window. I recommended reflashing the window first, then sealing the rim joist and adding a door sweep. The owner had the window reflashed the next month.',
          review: 'Is it concrete — a real wall, real methods, a number, a ranked recommendation — and written plainly, without overstating what was found?',
          after: 'That paragraph shows real skill, with evidence. It is the kind of thing that gets a student an interview.',
        },
      },
      {
        say: 'For a résumé, one line: an action verb, what you did, and a result. Keep it true and modest: it was a survey, not a certified audit.',
        board: {
          title: 'One line for a résumé',
          lines: [
            'Surveyed a wood-frame wall for air and water leaks;',
            '  drew a scaled wall section and leak map;',
            '  ranked 5 repairs by impact and cost for the owner',
            'In an interview: the problem, what you did, what you found',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Certified energy auditor for residential buildings', 'Surveyed a home’s wall for leaks, drew a scaled section and ranked 5 fixes for the owner', 'Expert in all building codes', 'Fixed my house'],
          right: 1,
          why: 'It says exactly what you did, with a number. Claiming a certification you do not hold is false, and vague lines tell an employer nothing.',
        },
      },
      { say: 'In an interview, tell it as a story: the wall, your question, what you did, what you found, what happened after. Practice it aloud once.' },
      {
        say: 'And next? This class leads straight on. Here are the paths people take from here, in school and in work.',
        board: {
          title: 'What to learn next',
          lines: [
            'ARCH 301 Environmental Systems: heat, air and light',
            'ARCH 203 Structures: how the frame stands up',
            'Certificates: BPI Building Analyst Technician, HERS Rater',
            'ICC certifications for building inspectors',
            'Jobs: envelope consultant, energy auditor, project engineer',
          ],
        },
      },
      { say: 'You started this class seeing a wall as a flat surface. Now you see four layers, every joint and every hole. That never switches off.' },
      {
        explain: {
          ask: 'In your own words: what is the most important thing your survey taught you about how real walls fail?',
          look: ['joint', 'layer', 'continuous', 'water', 'air'],
          model: 'Walls rarely fail in the middle. They fail at joints and holes, where one layer stops and another starts. Keep each layer continuous, lap water layers the right way, and seal every hole, and most failures never happen.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ARCH 202. Finish your sheet, show it, and then the final test. Thank you for looking so closely at walls. I’ll see you in the Cutaway Room.' },
    ],
    recap: [
      'One sheet, left to right: the section, the leak map, the ranked fixes, and the survey’s limits.',
      'Tell the owner the answer first, then the evidence, the fixes and the limits, in plain words.',
      'Describe it honestly: a portfolio paragraph with a number, and one true résumé line.',
      'Next: ARCH 301 and ARCH 203, and certificates such as BPI Building Analyst or a HERS rater.',
    ],
    words: [
      { term: 'limits of the survey', means: 'a note of what a report did not inspect or could not see' },
      { term: 'portfolio', means: 'a collection of your work, with short descriptions, shown to schools or employers' },
      { term: 'HERS rater', means: 'a certified person who rates a home’s energy performance under the RESNET system' },
      { term: 'building envelope consultant', means: 'a specialist who designs, reviews and tests walls, roofs and windows' },
    ],
    homework: {
      deed: 'Finish your survey sheet and present it to the owner',
      how: '1. Lay out your final sheet: title block, section, leak map, ranked fixes and a limits note. 2. Present it to the owner or whoever you live with, in about two minutes, and write down their questions. 3. Write your portfolio paragraph and one résumé line. 4. Save a photo or scan of the sheet in your portfolio folder. If you rent, send the landlord a polite note with the sheet attached.',
      link: 'https://www.resnet.us/',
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
  {
    ask: 'In a cold climate, a wall has R-6 outboard of the sheathing’s inner face and R-20 in all. Inside is 70°F and outside 20°F. About how warm is that face?',
    replies: ['24°F', '45°F', '50°F', '35°F'],
    right: 3,
    why: 'T = T out + ΔT × R outside ÷ R total = 20 + 50 × 6 ÷ 20 = 35°F. Most of the temperature drop happens across the insulation inside it.',
  },
  {
    ask: 'A builder in a hot-humid climate, such as Miami, plans polyethylene sheet behind the drywall. What is the best advice?',
    replies: ['Leave the poly out, so the wall can dry toward the air-conditioned room', 'Add a second poly sheet outside too', 'Use thicker poly', 'Poly is correct in every climate'],
    right: 0,
    why: 'In a hot-humid climate the moist side is outdoors. Poly inside the cool, air-conditioned wall stops inward vapor where it can condense, so the wall must be left open to dry inward.',
  },
  {
    ask: 'A wall section shows 2x6 studs drawn 6 inches deep and 2 inches thick. What is wrong?',
    replies: ['Nothing: that is what 2x6 means', 'Nominal sizes were drawn; a 2x6 is really 1½ × 5½ inches', 'Studs are never shown in a section', 'The studs should be drawn dashed'],
    right: 1,
    why: 'Lumber is named by its rough size. A finished 2x6 measures 1½ by 5½ inches, and a section must show real sizes or every dimension down the line is off.',
  },
  {
    ask: 'When flashing a window over housewrap, which order is right?',
    replies: ['Head, jambs, sill pan, then the window', 'Window, head, jambs, then the sill pan', 'Sill pan, window, jamb tape, head tape, then the WRB flap down over the head', 'Jambs, head, window, then caulk all four flanges'],
    right: 2,
    why: 'Flashing goes on bottom to top so each piece laps over the one below: sill pan, window, jambs, head, and the WRB flap last. The bottom flange is left open to drain.',
  },
  {
    ask: 'A plan shows a 2-hour wall of 2x4 studs with two layers of ⅝" Type X gypsum on each side. How thick is the finished wall?',
    replies: ['4.75 inches', '5.25 inches', '7 inches', '6 inches'],
    right: 3,
    why: 'Four layers of ⅝" gypsum make 2.5 inches. Add the 3.5-inch stud: 6 inches. Drawing it thinner steals the space from the rooms on either side.',
  },
  {
    ask: 'A sliver of wet stud weighs 58.5 g, and 45.0 g after oven drying. What is its moisture content, and what does it mean?',
    replies: ['30%: well past the roughly 20% where decay can start', '23%: just about normal for indoor wood', '13.5%: dry and safe', '77%: soaking, so the reading is wrong'],
    right: 0,
    why: 'MC = water ÷ dry weight = 13.5 ÷ 45 × 100 = 30%. Indoor wood sits near 8–12%; above about 20% decay fungi can grow.',
  },
  {
    ask: 'A house of 21,600 ft³ reads 1,440 CFM50 on a blower door. What is its ACH50, and does it meet a 3.0 limit?',
    replies: ['2.0, it passes', '4.0, it fails', '3.0, exactly at the limit', '6.7, it fails badly'],
    right: 1,
    why: 'ACH50 = CFM50 × 60 ÷ volume = 1,440 × 60 ÷ 21,600 = 4.0. That is above 3.0, so the crew must seal about a quarter of the leakage before the retest.',
  },
  {
    ask: 'Through the studs a wall is R-7; through the cavity R-15. Framing is 25% of the area. About what is the whole wall’s R-value?',
    replies: ['R-15', 'R-13', 'R-11.7', 'R-22'],
    right: 2,
    why: 'Add U-values by area: 0.25 ÷ 7 + 0.75 ÷ 15 = 0.0857, and R = 1 ÷ 0.0857 = 11.7. Averaging the R-values (R-13) hides the heat lost through the studs.',
  },
  {
    ask: 'A plumber seals a 2-inch plastic pipe through a 1-hour wall using a system listed only for metal pipe. What should the inspector do?',
    replies: ['Log it: plastic needs a system listed for plastic pipe, such as an intumescent collar', 'Accept it, because the pipe size matches', 'Ask for more sealant on top', 'Paint the sealant red so it is easy to see'],
    right: 0,
    why: 'Plastic pipe melts in a fire and leaves a hole. Only a system tested for plastic, usually with intumescent material that swells shut, keeps the wall’s rating.',
  },
  {
    ask: 'In your home survey you could not see whether the wall has housewrap. How should the section show it?',
    replies: ['Drawn solid, as if seen', 'Left off the drawing', 'Two layers drawn, to be safe', 'Dashed, with a note such as “WRB assumed, not seen”'],
    right: 3,
    why: 'Marking an inferred layer as assumed keeps the drawing honest: a reader can trust what is drawn solid and knows exactly what still needs checking.',
  },
];
