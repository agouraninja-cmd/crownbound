// AG 102 — Soil Science. Professor Adaeze Obiora, the Soil & Seed Room (the Glasshouse,
// Greenmantle). What soil is made of (minerals, organic matter, water, air; sand, silt
// and clay), reading a profile and finding texture, pH and organic matter, and erosion
// and compaction. Its stations: 0 the demonstration table, 1 the soil pit (Bram, the
// soil technician: the profile and the feel test), 2 the seed trays (Zuri). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ag102-1',
    title: 'What soil is made of: sand, silt, clay, air, water',
    minutes: 12,
    goals: [
      'Name the four parts of a soil and roughly how much of each a good topsoil holds',
      'Tell sand, silt and clay apart by size and by how each behaves',
      'Work out the pore space of a soil from its densities',
    ],
    steps: [
      {
        say: "Welcome to the Soil & Seed Room. I'm Professor Obiora. Don't mind the dirt on the floor. It is the whole subject.",
        board: {
          title: 'AG 102 · Lesson 1: What soil is made of',
          lines: [
            'Soil is a mixture, not just dirt',
            'Four parts: minerals, organic matter, water, air',
            'Three sizes of mineral: sand, silt, clay',
            'Today: why size and space decide everything',
          ],
        },
      },
      { say: 'I dug soil pits for a conservation district for years. The first thing I learned is that soil is mostly empty space.' },
      {
        say: 'A good topsoil is about half solid and half empty. The solid half is rock particles and a little decayed plant and animal matter.',
        board: {
          title: 'A good topsoil, by volume',
          lines: [
            'Minerals (broken rock): about 45%',
            'Organic matter (decayed life): about 5%',
            'Water, in the small pores: about 25%',
            'Air, in the large pores: about 25%',
            'Water and air share the pore space, so they trade places',
          ],
        },
      },
      { say: 'Those shares move. After rain, water rises and air falls. A soil that stays full of water has no air, and roots need air to breathe.' },
      { say: 'That is why a plant in a pot with no drain hole dies. It is not thirst. The roots drown, because every pore is full of water.' },
      {
        say: 'The mineral part comes from rock, broken down over thousands of years by weather and by roots. The pieces come in three size classes.',
        board: {
          title: 'The three mineral sizes (USDA)',
          lines: [
            'Sand: 2.0 to 0.05 mm. Gritty. You can see single grains.',
            'Silt: 0.05 to 0.002 mm. Smooth, like flour.',
            'Clay: under 0.002 mm. Sticky when wet, hard when dry.',
            'Clay is too small to see without a microscope',
          ],
        },
      },
      {
        check: {
          ask: 'A field in a wet spring has water standing on it for days after every storm. Which soil is it most likely to be?',
          replies: ['Mostly sand', 'Mostly clay', 'Mostly coarse gravel'],
          right: 1,
          why: 'Clay has tiny pores and drains slowly, so the rain has nowhere to go. Sand and gravel have big pores and let water through quickly.',
        },
      },
      { say: 'Size matters because of surface area. Cut a block in half and you make new faces. Grind rock to clay and you make an enormous amount of surface.' },
      { say: 'Clay particles are flat plates with an electric charge. That charge holds water and nutrients. Sand has little surface and holds almost nothing.' },
      {
        say: 'Each size has a trade. Neither extreme is perfect, which is why farmers love the middle.',
        board: {
          title: 'The trade-offs',
          lines: [
            'Sand: big pores, drains fast, dries out, holds few nutrients',
            'Clay: tiny pores, drains slowly, holds water and nutrients',
            'Clay can also waterlog, crust and set hard',
            'Silt: in between, smooth, erodes easily',
            'Loam: a balanced mix of all three, what most crops like',
          ],
        },
      },
      {
        lab: {
          title: 'Water through sand and clay',
          at: 0,
          intro: 'Come over to the demonstration table. I have two clear tubes, one packed with sand and one with clay, and a beaker of water for each.',
          steps: [
            {
              do: 'Pour a cup of water on the sand',
              see: 'It vanishes into the top and drips out the bottom in seconds. The sand is left damp, never muddy.',
            },
            {
              do: 'Pour a cup of water on the clay',
              see: 'It sits on top. A few slow drops form at the bottom after several minutes, and the clay is slick and sticky.',
            },
            {
              do: 'Drop a dry clod in a glass of water',
              see: 'Tiny bubbles stream out of the clod and rise to the surface. The water is pushing the air out of its pores.',
            },
            {
              do: 'Think about the bubbles',
              ask: 'What do the bubbles in the clod tell you?',
              replies: ['The clod was holding air in its pore spaces', 'The clod was a living animal', 'The clod was made of gas'],
              right: 0,
              why: 'Soil is full of pores, and a dry soil has air in them. Water entering a pore forces the air out as bubbles. It is a direct look at pore space.',
            },
          ],
          record: 'In your own words: which soil would you rather farm in a drought, sand or clay, and why?',
          after: 'Sand lets water go and clay holds on to it. A farmer reads a field by how it behaves with water.',
        },
      },
      {
        check: {
          ask: 'A gardener has a raised bed of almost pure sand. The plants wilt every afternoon even though she waters daily. What is the problem?',
          replies: ['Sand holds so little water that it drains away before roots can use it', 'Sand holds so much water that the roots drown', 'Sand is made of living organisms that eat the roots'],
          right: 0,
          why: 'Big pores and little surface mean sand cannot store water. Mixing in compost, which holds water, is the usual cure. Drowning is the clay problem.',
        },
      },
      {
        say: 'You can put a number on pore space. Soil scientists weigh a known volume of dried soil. Dry mass divided by volume is the bulk density.',
        board: {
          title: 'Bulk density and pore space',
          lines: [
            'Bulk density (BD) = dry soil mass ÷ total volume, in g/cm³',
            'Mineral particles themselves: about 2.65 g/cm³',
            'Pore space = 1 − (BD ÷ 2.65), as a percent',
            'Example: BD 1.325 → 1 − 0.5 = 50% pore space',
          ],
        },
      },
      { say: 'Notice the logic. If the soil weighs half of what solid rock would in that same volume, then half of the volume must be empty.' },
      {
        solve: {
          title: 'Pore space of a field soil',
          prompt: 'You take a 100 cm³ core of dry field soil and it weighs 130 g, so its bulk density is 1.30 g/cm³. Particle density is 2.65 g/cm³. What percent of the volume is pore space?',
          answer: 51,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'The fraction that is solid is bulk density ÷ particle density: 1.30 ÷ 2.65.',
            '1.30 ÷ 2.65 is about 0.49 solid. The rest is pores, so subtract from 1 and turn it into a percent.',
          ],
          solution: 'Solid fraction = 1.30 ÷ 2.65 = 0.491. Pore fraction = 1 − 0.491 = 0.509, which is about 51% pore space.',
          after: 'About half pores, just as the board said a good topsoil should be.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a clay soil stay wet longer than a sandy soil?',
          look: ['clay', 'pores', 'surface', 'water', 'sand'],
          model: 'Clay particles are tiny, so the pores between them are tiny and they have huge surface area that holds water. Water drains slowly out of a clay soil. Sand has big pores and little surface, so water runs straight through.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: soil is half solid and half pores, the solid part comes in three sizes, and the size decides how it handles water and air.' },
    ],
    recap: [
      'A good topsoil is about 45% minerals, 5% organic matter and 50% pore space shared by air and water.',
      'Sand is gritty and drains fast, silt is smooth like flour, and clay is tiny, sticky and holds water and nutrients.',
      'Loam, a balanced mix of the three, is the texture most crops like best.',
      'Pore space = 1 − (bulk density ÷ 2.65). A bulk density of 1.3 means about 51% pores.',
    ],
    words: [
      { term: 'soil', means: 'a living mixture of mineral particles, organic matter, water and air that supports plants' },
      { term: 'pore space', means: 'the empty gaps between soil particles, filled by air and water' },
      { term: 'sand', means: 'the largest mineral particles in soil, from 2.0 to 0.05 mm' },
      { term: 'silt', means: 'mineral particles of middle size, from 0.05 to 0.002 mm, smooth like flour' },
      { term: 'clay', means: 'the smallest mineral particles, under 0.002 mm, that hold water and nutrients' },
      { term: 'loam', means: 'a soil with a balanced mix of sand, silt and clay' },
      { term: 'bulk density', means: 'the dry mass of soil per volume of soil, in g/cm³' },
    ],
    homework: {
      deed: 'Compare how fast water soaks into two different soils',
      how: 'Find two soils, such as a garden bed and a spot of bare ground or a lawn edge. Press a can with both ends cut off, about 3 inches deep, into each. Pour in a cup of water and time how long it takes to disappear. Write down both times and which soil you think has more sand or clay, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ag102-2',
    title: 'Reading a soil profile and finding its texture',
    minutes: 13,
    goals: [
      'Name the main horizons of a soil profile and what each holds',
      'Find a soil texture with the feel test and the jar test',
      'Work out percent sand, silt and clay and name the texture class',
    ],
    steps: [
      {
        say: "Today we read a soil the way a doctor reads a chart. Come to the pit when I say. First the story, then the shovel.",
        board: {
          title: 'AG 102 · Lesson 2: The profile and texture',
          lines: [
            'A profile is a vertical slice of soil',
            'Layers are called horizons',
            'Texture = the mix of sand, silt and clay',
            'Two ways to find it: by feel and by jar',
          ],
        },
      },
      { say: 'Dig a hole and look at the wall. You will see bands of different color and texture. Each band is a horizon, and each tells part of the soil’s history.' },
      {
        say: 'Soil scientists name horizons with capital letters. You need only the main ones.',
        board: {
          title: 'The main horizons',
          lines: [
            'O: surface litter, leaves and plant remains (not in every soil)',
            'A: topsoil. Dark with organic matter. Roots and life.',
            'B: subsoil. Lighter. Clay and minerals washed down.',
            'C: broken parent rock, little changed',
            'R: solid bedrock',
          ],
        },
      },
      { say: 'The A horizon is the working layer, dark with organic matter. In a prairie soil it can be a foot thick. In a worn-out field, an inch or two.' },
      { say: 'The B horizon is where water carries clay down from above. Roots go through it, and a hard or very clayey B can stop water.' },
      {
        lab: {
          title: 'Reading the soil pit',
          at: 1,
          intro: 'Come over to the soil pit. Bram has cut a clean wall, three feet deep. Look at it as if you had never seen soil before.',
          steps: [
            {
              do: 'Look at the top 8 inches',
              see: 'A dark brown band, crumbly, full of fine roots. Bram points out a worm and a few dark crumbs of worm castings.',
            },
            {
              do: 'Look below it, 8 to 24 inches',
              see: 'The color shifts to a lighter, yellowish brown. The soil is firmer, with fewer roots and a clear boundary above.',
            },
            {
              do: 'Pick up a pinch from each layer',
              see: 'The top pinch is dark and loose and stains your fingers. The lower one is lighter, stiffer and feels stickier when Bram wets it.',
            },
            {
              do: 'Identify the horizons',
              ask: 'Which layer is the A horizon, and what makes it dark?',
              replies: ['The top band, dark from organic matter', 'The lighter lower band, dark from iron', 'The bottom band, dark from bedrock'],
              right: 0,
              why: 'The A horizon is topsoil. Decayed plants and roots, organic matter, stain it dark. The lower B horizon is lighter because it has less of that.',
            },
          ],
          record: 'In your own words: why is topsoil darker than subsoil, and why does that matter to a farmer?',
          after: 'That is a profile. A soil scientist can tell you a lot about a field from one clean wall like this.',
        },
      },
      {
        say: 'Now texture. Texture is the share of sand, silt and clay. It does not change in your lifetime, so it is the first thing to know about a field.',
        board: {
          title: 'Texture classes (some of the 12 USDA classes)',
          lines: [
            'Sand and loamy sand: mostly sand',
            'Loam: roughly 40 sand · 40 silt · 20 clay',
            'Silt loam: lots of silt, smooth like flour',
            'Clay loam and clay: heavy, sticky, slow to drain',
            'Sandy clay loam: more sand with a good dose of clay',
          ],
        },
      },
      { say: 'Texture decides how fast water moves, how much a soil holds and how easily it works. A farmer who knows it knows how to water, till and plant.' },
      { say: 'You find it two ways. The feel test is quick and done in the field. Take a handful, wet it like putty, and work it between your thumb and finger.' },
      {
        say: 'Squeeze a ball first. Then push it out into a ribbon between thumb and finger. How long the ribbon gets before it breaks is a clue to clay.',
        board: {
          title: 'The feel test',
          lines: [
            'Won’t hold a ball, gritty: sand',
            'Holds a ball, no ribbon or a very short one: sandy loam',
            'Ribbon under 1 inch: loam, or silt loam if it feels smooth',
            'Ribbon 1 to 2 inches: clay loam',
            'Ribbon over 2 inches, sticky and shiny: clay',
          ],
        },
      },
      {
        check: {
          ask: 'You wet a handful of soil and roll it. It forms a ribbon three inches long and feels slick and sticky. What is it mostly?',
          replies: ['Sand', 'Silt', 'Clay', 'Loam with very little clay'],
          right: 2,
          why: 'A long ribbon means a lot of clay. Clay particles are plates that stick together, so the soil can be pushed out in a long strip. Sand cannot form a ribbon at all.',
        },
      },
      {
        check: {
          ask: 'You dig a pit and find the top 10 inches dark and crumbly, and a lighter, stickier layer below. What is the lower layer called?',
          replies: ['The A horizon', 'The B horizon', 'The C horizon', 'The O horizon'],
          right: 1,
          why: 'Under the dark A topsoil comes the B horizon, the subsoil, lighter and often richer in clay washed down from above. The C is broken rock below it.',
        },
      },
      { say: 'The jar test is slower but gives numbers. Put a cup of soil in a tall jar, add water and a spoonful of dish soap to break clumps, and shake hard.' },
      {
        say: 'Then leave it alone. Each size sinks at its own speed, so the layers sort themselves out and you can measure them.',
        board: {
          title: 'The jar test',
          lines: [
            'Sand settles first: about a minute',
            'Silt settles in the next few hours',
            'Clay settles last: a day or two, water stays cloudy',
            '% sand = sand layer height ÷ total height × 100',
          ],
        },
      },
      {
        solve: {
          title: 'Percent sand from a jar',
          prompt: 'After a day, a jar shows 8.0 cm of soil in total. The bottom sand layer is 2.4 cm high. What percent of the soil is sand?',
          answer: 30,
          tolerance: 0.6,
          unit: '%',
          hints: [
            'Use the board: sand layer height divided by total height.',
            '2.4 ÷ 8.0 = 0.30. Turn that fraction into a percent.',
          ],
          solution: '% sand = 2.4 ÷ 8.0 × 100 = 30%.',
          after: 'Do the same with the silt and clay layers and the three percentages add up to 100.',
        },
      },
      {
        solve: {
          title: 'Which class is it?',
          prompt: 'A second jar gives 40% sand, 40% silt and 20% clay. Using this lesson’s board, what texture class is it? Answer with one word.',
          answer: 'loam',
          hints: [
            'Look at the texture board. One class is described as roughly 40 sand, 40 silt and 20 clay.',
            'It is the balanced mix, the one most crops like.',
          ],
          solution: 'Roughly equal sand and silt with about 20% clay is the balanced class called loam.',
          after: 'Loam. Not a bad soil to have in your garden.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you find a soil’s texture with no equipment but your hands? Write the steps.',
          example: 'Wet a handful, roll it into a ball, try to push out a ribbon, note how long it is and how it feels.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: a profile is read in layers, topsoil on top, and texture is the sand, silt and clay mix, found by feel or by jar.' },
    ],
    recap: [
      'A profile is a slice of soil in layers called horizons: O litter, A topsoil, B subsoil, C parent rock, R bedrock.',
      'The A horizon is dark because of organic matter and is where most roots and life are.',
      'Texture is the share of sand, silt and clay. It does not change, so know it first.',
      'Find texture by feel (ball and ribbon) or by the jar test: sand settles first, clay last.',
    ],
    words: [
      { term: 'horizon', means: 'one layer of a soil profile, different from the layers above and below' },
      { term: 'profile', means: 'a vertical cut through the soil from the surface down to the parent rock' },
      { term: 'topsoil', means: 'the A horizon, the dark upper layer rich in organic matter and roots' },
      { term: 'subsoil', means: 'the B horizon below the topsoil, lighter and usually higher in clay' },
      { term: 'texture', means: 'the proportion of sand, silt and clay in a soil' },
      { term: 'ribbon test', means: 'a feel test that pushes wet soil into a strip; a longer ribbon means more clay' },
    ],
    homework: {
      deed: 'Do a jar test on soil from your own yard or a park',
      how: 'Dig a few spoonfuls from 3 to 6 inches deep, from three spots, and mix. Fill a tall clear jar a third with soil, add water to near the top and a teaspoon of dish soap, and shake for a few minutes. Mark the sand layer after 1 minute and the total after 24 hours. Work out percent sand and write it down.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ag102-3',
    title: 'Soil pH, nutrients and organic matter',
    minutes: 13,
    goals: [
      'Explain what pH measures and why one pH unit is a tenfold change',
      'Say how a farmer raises or lowers soil pH',
      'Describe what organic matter does for a soil',
    ],
    steps: [
      {
        say: "Two things I check in every soil: how acid it is, and how much it holds of what used to be alive. Both can be fixed, but only if you can read them.",
        board: {
          title: 'AG 102 · Lesson 3: pH and organic matter',
          lines: [
            'pH tells you if a soil is acid, neutral or alkaline',
            'It decides which nutrients a plant can reach',
            'Organic matter holds water, nutrients and structure',
            'Both are read in a lab and managed on the farm',
          ],
        },
      },
      {
        say: 'pH is a scale for acidity, 0 to 14. Below 7 is acid, 7 is neutral, above 7 is alkaline. Most farm soils run from about 4.5 to 8.5.',
        board: {
          title: 'The pH scale',
          lines: [
            'Under 7: acid.  7: neutral.  Over 7: alkaline',
            'Most crops grow best at pH 6.0 to 7.0',
            'Blueberries prefer acid, about 4.5 to 5.5',
            'Each whole pH step = 10 times more or less acid',
            'pH 5 is 10 times more acid than 6, and 100 times more than 7',
          ],
        },
      },
      { say: 'A strip of pH paper or a probe in muddy soil water gives you the number. Labs do the same thing, only more carefully.' },
      { say: 'The scale is logarithmic. A soil at pH 5 is not a little more acid than one at pH 6. It is ten times more acid. At pH 4 it would be a hundred times.' },
      { say: 'Why care? Because pH controls which nutrients a plant can reach. In very acid soil, aluminum can poison roots and phosphorus gets locked up.' },
      { say: 'In strongly alkaline soil, iron and zinc get tied up, and plants can go yellow even though the nutrient is in the soil.' },
      {
        check: {
          ask: 'Soil A has a pH of 5.5. Soil B has a pH of 6.5. How do they compare?',
          replies: ['A is 10 times more acid than B', 'A is 1.5 times more acid than B', 'B is 10 times more acid than A', 'They are about the same'],
          right: 0,
          why: 'One pH unit is a factor of ten, and a lower number is more acid. So pH 5.5 has ten times the acidity of 6.5.',
        },
      },
      {
        say: 'Acid soils are common in wet regions, where rain washes basic minerals away. The fix is lime: crushed limestone, calcium carbonate.',
        board: {
          title: 'Fixing pH',
          lines: [
            'Too acid: add ground limestone (lime). It works slowly.',
            'Too alkaline: add elemental sulfur, or acidifying fertilizer',
            'Amount needed depends on texture and organic matter',
            'Clay and organic soils resist change: they need more',
            'Always base the rate on a lab soil test',
          ],
        },
      },
      { say: 'Clay and organic soils are buffered: they hold acid in reserve, so it takes more lime to move their pH. That is why a test gives a lime rate.' },
      {
        lab: {
          title: 'Testing soil pH',
          at: 0,
          intro: 'Come over to the demonstration table. We are going to test soil from two fields with a pH meter, and check one for lime.',
          steps: [
            {
              do: 'Mix soil 1:1 with distilled water',
              see: 'You stir a scoop of soil into an equal volume of distilled water and let it settle for a few minutes. Then you dip the probe into the muddy water.',
            },
            {
              do: 'Read soil from the wet field',
              see: 'The meter reads 5.2. This is a field that gets heavy rain and has not been limed for years.',
            },
            {
              do: 'Read soil from the dry plains',
              see: 'The meter reads 8.1. Rain is scarce there, so basic minerals stay in the soil.',
            },
            {
              do: 'Drop vinegar on the dry-plains soil',
              see: 'It fizzes at once. Free limestone in the soil is reacting with acid and giving off carbon dioxide.',
            },
            {
              do: 'Decide what to do',
              ask: 'A farmer wants to grow soybeans on the pH 5.2 field. What is the right step?',
              replies: ['Apply lime, based on a lab soil test', 'Apply sulfur to bring it down', 'Do nothing; 5.2 is perfect for soybeans'],
              right: 0,
              why: 'Soybeans want roughly 6.0 to 7.0. A pH of 5.2 is too acid, so lime raises it. The test sets the rate. Sulfur would make it worse.',
            },
          ],
          record: 'In your own words: why does the fizz of vinegar on a soil tell you the soil is probably alkaline?',
          after: 'The vinegar fizz is an old field trick for finding limestone in the soil. Wet fields lose it, dry fields keep it.',
        },
      },
      {
        say: 'Now organic matter, or OM. It is the part of soil that was once alive: roots, leaves, microbes and animal remains, in every stage of decay.',
        board: {
          title: 'Organic matter',
          lines: [
            'Most farm soils hold 1% to 5% by weight',
            'Humus: the dark, stable end product of decay',
            'Holds water like a sponge',
            'Holds nutrients on its charged surfaces',
            'Glues particles into crumbs, so roots and air move freely',
          ],
        },
      },
      { say: 'Microbes do the work. They eat residue, release nutrients like nitrogen as it breaks down, and leave sticky compounds that bind soil into crumbs.' },
      { say: 'Organic matter builds slowly and burns fast. Tilling lets in air, microbes speed up and OM falls. Cover, residue and manure raise it over years.' },
      {
        check: {
          ask: 'Which change to a field will most likely raise its organic matter over several years?',
          replies: ['Leaving crop residue and adding manure or cover crops', 'Plowing it more often and leaving it bare', 'Removing all the plant residue after harvest'],
          right: 0,
          why: 'OM comes from plant and animal material added to the soil. More residue, roots and manure feed it. Frequent tillage and bare soil speed its loss.',
        },
      },
      {
        solve: {
          title: 'How much more acid?',
          prompt: 'A farmer’s soil tests at pH 4.5. She limes it to pH 6.5. How many times less acid is the soil now? Answer with a whole number.',
          answer: 100,
          hints: [
            'Subtract the two pH values to find how many units the soil rose.',
            'It rose 2 units. Each unit is a factor of 10, so multiply 10 by itself that many times.',
          ],
          solution: 'The pH rose 6.5 − 4.5 = 2 units. Each unit is a tenfold change, so 10 × 10 = 100 times less acid.',
          after: 'Two small pH steps is a hundredfold change. That is why liming takes years and real tons.',
        },
      },
      {
        note: {
          prompt: 'Write one thing a farmer can do to raise organic matter, and one reason it helps the crop.',
          example: 'Plant a cover crop. Its roots feed the soil and it will hold more water.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: pH steps are tens, lime lifts a low pH, and organic matter is the slow-built sponge, bank and glue of a good soil.' },
    ],
    recap: [
      'pH below 7 is acid, above 7 is alkaline. Each whole unit is a tenfold change in acidity.',
      'Most crops grow best at pH 6.0 to 7.0. Lime raises a too-acid soil; sulfur lowers a too-alkaline one.',
      'pH controls which nutrients a plant can reach. Buy a lab test before you buy lime.',
      'Organic matter holds water and nutrients and builds crumbs. It builds slowly and is lost fast.',
    ],
    words: [
      { term: 'pH', means: 'a scale from 0 to 14 for how acid or alkaline a soil is; each unit is a factor of ten' },
      { term: 'lime', means: 'crushed limestone (calcium carbonate) spread on acid soil to raise its pH' },
      { term: 'alkaline', means: 'having a pH above 7; also called basic' },
      { term: 'buffering', means: 'the soil’s resistance to a change in pH; clay and organic soils buffer strongly' },
      { term: 'organic matter', means: 'material in soil that was once alive, from fresh residue to humus' },
      { term: 'humus', means: 'the dark, stable organic material left after most decay is finished' },
    ],
    homework: {
      deed: 'Test the pH of a soil with a kit, or look up a local soil test',
      how: 'Buy an inexpensive pH test kit or use a meter, or find the soil-testing service your state’s extension office runs. Test a sample of soil from a yard or garden, following the kit’s directions. Write down the pH and name one crop or plant that would like it and one that would not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ag102-4',
    title: 'Erosion, compaction and keeping soil alive',
    minutes: 13,
    goals: [
      'Describe how water and wind erode soil, and name three ways to stop it',
      'Explain what compaction is and how it hurts a crop',
      'Work out how long a given loss rate takes to strip an inch of topsoil',
    ],
    steps: [
      {
        say: "Everything so far was about what soil is. Today it's about keeping it. Topsoil takes centuries to build and one bad storm can move it.",
        board: {
          title: 'AG 102 · Lesson 4: Keeping soil',
          lines: [
            'Erosion: soil carried away by water or wind',
            'Compaction: soil squeezed until the pores close',
            'Both damage the pores and the topsoil',
            'Good management keeps soil covered and alive',
          ],
        },
      },
      { say: 'In the 1930s, drought and plowing let dust storms strip topsoil from the central U.S. That disaster led to the national soil conservation service.' },
      {
        say: 'Water erosion starts with a raindrop. A drop on bare soil breaks crumbs apart and seals the surface. Runoff then carries soil away in stages.',
        board: {
          title: 'Three stages of water erosion',
          lines: [
            'Sheet: a thin layer removed evenly. Hard to see.',
            'Rill: small channels, a finger deep, that a plow can erase',
            'Gully: deep channels that a plow cannot erase',
            'Gullies form where rills are left to grow',
          ],
        },
      },
      { say: 'Sheet erosion is the sneaky one. A farmer does not see a hole, only a field that grows lighter and yields a little less each year.' },
      { say: 'Wind does the same on dry, bare, loose soil. Silt and fine sand fly, and in a dust storm they can drift for miles.' },
      {
        check: {
          ask: 'After a storm you see a few finger-deep channels running down a slope that a plow could smooth out. What stage is this?',
          replies: ['Sheet erosion', 'Rill erosion', 'Gully erosion', 'Wind erosion'],
          right: 1,
          why: 'Small channels that tillage can erase are rills. Sheet erosion leaves no channels, and a gully is deeper than a plow can fix.',
        },
      },
      {
        say: 'The best defense is cover. Rain hits leaves or residue, not bare soil, and roots hold soil together. Every practice below keeps cover.',
        board: {
          title: 'Ways to keep soil in place',
          lines: [
            'No-till: plant into last year’s residue, no plowing',
            'Cover crops: living roots in the off-season',
            'Contour farming: rows across the slope, not down it',
            'Buffer strips and waterways: grass that slows runoff',
            'Terraces: flat steps cut into a hillside',
          ],
        },
      },
      {
        say: 'There is a number for how much loss a soil can stand: tolerable soil loss, or T. It is set for each soil, usually 1 to 5 tons per acre a year.',
      },
      { say: 'Lose soil faster than T and the field slowly loses its ability to produce. For scale, an acre’s top inch of soil weighs roughly 150 tons.' },
      {
        solve: {
          title: 'Years to lose an inch',
          prompt: 'An acre’s top inch of soil weighs about 150 tons. A bare slope loses 5 tons per acre per year. How many years until one inch is gone?',
          answer: 30,
          unit: 'years',
          hints: [
            'You want years, so divide the total tons of soil by the tons lost each year.',
            '150 tons ÷ 5 tons per year.',
          ],
          solution: '150 tons ÷ 5 tons per year = 30 years to lose one inch.',
          after: 'Thirty years to lose what nature may need hundreds of years to make. That is the whole case for conservation.',
        },
      },
      {
        say: 'Now compaction. Soil is half pores, and compaction squeezes them shut. Heavy tractors and wagons do it, and wet soil is the most vulnerable.',
        board: {
          title: 'Compaction',
          lines: [
            'Cause: heavy loads, especially on wet soil',
            'Bulk density rises, pore space falls',
            'Roots cannot push through; water stands or runs off',
            'Worst in clay soils. Often a hard layer under the plow depth.',
            'Cure: stay off wet fields, spread loads, grow deep roots',
          ],
        },
      },
      {
        lab: {
          title: 'Loose soil versus packed soil',
          at: 1,
          intro: 'Come over to the soil pit. Bram has two trays of the same soil. One is loose. The other he has packed down with a heavy tamper.',
          steps: [
            {
              do: 'Push a pencil into the loose tray',
              see: 'It slides in nearly to the eraser with just a push, and a little crumbly soil comes up with it.',
            },
            {
              do: 'Push the pencil into the packed tray',
              see: 'It stops after an inch or so. You have to lean on it hard, and it leaves a smooth, tight hole.',
            },
            {
              do: 'Pour a cup of water on each tray',
              see: 'It soaks into the loose soil in seconds. On the packed soil it pools and runs off the edge, carrying some soil with it.',
            },
            {
              do: 'Think about the roots',
              ask: 'A corn root meets the packed layer. What most likely happens?',
              replies: ['It stays shallow or turns sideways, so the plant has less water to reach', 'It breaks through easily and goes deeper than before', 'It makes a hole for water and air to enter'],
              right: 0,
              why: 'Roots cannot push through tight soil, so they stay shallow and meet little water and nutrient. The crop then suffers in the first dry spell.',
            },
          ],
          record: 'In your own words: how could a farmer avoid compacting a field in a wet spring?',
          after: 'Compaction can take years to repair, and deep tillage is costly and often short-lived. Prevention is best: stay off wet soil.',
        },
      },
      {
        check: {
          ask: 'A farmer must haul grain across a field in early spring. The soil is wet. What is the smartest move?',
          replies: ['Wait until the soil is drier, or use the headland', 'Drive faster so the load presses less', 'Go now; the soil is softer and easier on tires'],
          right: 0,
          why: 'Wet soil has weak structure and compacts easily under weight. Waiting for it to dry avoids damage that can last for years. Speed does not cut the load on the soil.',
        },
      },
      { say: 'Last piece: soil is alive. A handful holds billions of microbes, plus worms and fungi. They break down residue and build crumbs.' },
      { say: 'Heavy tillage and bare ground hurt them. Residue, roots and a rotation feed them. A farm that looks after soil life gets free work.' },
      {
        explain: {
          ask: 'In your own words: name two practices that protect soil from erosion and say how each one works.',
          look: ['cover', 'roots', 'residue', 'runoff', 'no-till', 'contour'],
          model: 'A cover crop keeps living roots and leaves on the field so raindrops hit plants and not bare soil, and the roots bind it. No-till leaves residue on the surface that shields the soil and slows runoff.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: cover protects the soil, wet soil must be left alone, and the soil life is a partner, not a thing to mine.' },
    ],
    recap: [
      'Water erodes in stages: sheet, rill, gully. Wind erodes dry, bare, loose soil.',
      'Cover is the best defense: no-till, cover crops, contour rows, buffer strips and terraces.',
      'Tolerable soil loss (T) is 1 to 5 tons per acre per year. An inch of topsoil weighs roughly 150 tons per acre.',
      'Compaction squeezes the pores shut and stops roots and water. Stay off wet fields; it is easier to prevent than cure.',
    ],
    words: [
      { term: 'erosion', means: 'soil detached and carried away by water or wind' },
      { term: 'sheet erosion', means: 'an even thin layer of soil removed by runoff, hard to notice' },
      { term: 'gully', means: 'a deep erosion channel that tillage cannot smooth out' },
      { term: 'compaction', means: 'soil pressed so tightly that its pores close, blocking roots, water and air' },
      { term: 'no-till', means: 'planting a crop without plowing, leaving the old residue on the surface' },
      { term: 'cover crop', means: 'a crop grown to protect and feed the soil, not to be harvested' },
      { term: 'tolerable soil loss (T)', means: 'the most erosion a soil can suffer each year without losing its productivity' },
    ],
    homework: {
      deed: 'Look for erosion and soil cover where you live',
      how: 'Walk a hill, a garden, a field edge or a construction site near you after rain, or look at one on satellite imagery. Find bare soil and covered soil. Note any rills, gullies or muddy runoff, and where soil piles up at the bottom. Write down two things that would reduce the loss.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A good topsoil is roughly what share pore space, filled by air and water?',
    replies: ['About 5%', 'About 25%', 'About 50%', 'About 90%'],
    right: 2,
    why: 'Roughly 45% minerals and 5% organic matter make up the solid half. The other half, about 50%, is pore space shared by air and water.',
  },
  {
    ask: 'After heavy rain, a field has water standing for days and its crop yellows. Which pair best explains it?',
    replies: ['Sandy soil; the roots are dry', 'Clay-rich soil with slow drainage; the roots lack air', 'High organic matter; the roots are overfed', 'A pH of 7; the roots cannot use nutrients'],
    right: 1,
    why: 'Clay has tiny pores that drain slowly. The pores stay full of water, so roots get no air and the plants suffer.',
  },
  {
    ask: 'A core of dry soil has a bulk density of 1.06 g/cm³. Particle density is 2.65 g/cm³. About what percent is pore space?',
    replies: ['40%', '60%', '80%', '106%'],
    right: 1,
    why: 'The solid fraction is 1.06 ÷ 2.65 = 0.40, so the pore fraction is 1 − 0.40 = 0.60, or 60%.',
  },
  {
    ask: 'In which horizon do you find most organic matter and roots, giving it a dark color?',
    replies: ['R, the bedrock', 'C, the parent material', 'B, the subsoil', 'A, the topsoil'],
    right: 3,
    why: 'The A horizon is topsoil, where plant residue decays into organic matter and where roots and soil life are concentrated.',
  },
  {
    ask: 'In a jar test, 10 cm of soil settled. The sand layer is 4 cm, the silt layer is 4 cm and the clay layer is 2 cm. What is the percent clay?',
    replies: ['10%', '20%', '40%', '2%'],
    right: 1,
    why: 'Percent clay is the clay layer over the total height: 2 ÷ 10 = 0.20, or 20%. Sand and silt are each 40%, so the soil is a loam.',
  },
  {
    ask: 'Soil A has pH 4.0 and soil B has pH 6.0. How much more acid is soil A?',
    replies: ['2 times', '10 times', '100 times', '1,000 times'],
    right: 2,
    why: 'The scale is logarithmic. Two pH units is 10 × 10, so soil A has 100 times the acidity of soil B.',
  },
  {
    ask: 'A soil test shows a pH of 5.4 on a field you want to plant to alfalfa, which likes a neutral pH. What should you do?',
    replies: ['Add elemental sulfur', 'Add more nitrogen fertilizer', 'Plow it deeper', 'Apply lime at the rate the lab recommends'],
    right: 3,
    why: 'Lime is the cure for acid soil. Sulfur would make it more acid, and fertilizer or deep plowing does not fix pH. The soil test sets the lime rate.',
  },
  {
    ask: 'Which pair of changes will raise a field’s organic matter most over many years?',
    replies: ['Frequent tillage and burning the residue', 'Leaving the field bare in winter', 'Cover crops and returning residue and manure', 'Removing all residue for bedding'],
    right: 2,
    why: 'Organic matter comes from added plant and animal material. Cover crops, residue and manure feed it. Tillage, bare soil and removed residue run it down.',
  },
  {
    ask: 'A farmer finds small finger-deep channels on a slope after rain. She smooths them out with her tillage tool. What stage of erosion were they?',
    replies: ['Rills', 'Sheet erosion', 'Wind erosion', 'Gullies'],
    right: 0,
    why: 'Rills are small channels that ordinary tillage can erase. A gully is too deep for that, and sheet erosion leaves no channels.',
  },
  {
    ask: 'A bare slope loses 3 tons of soil per acre per year, and an inch of topsoil weighs about 150 tons per acre. How long to lose an inch?',
    replies: ['5 years', '20 years', '50 years', '450 years'],
    right: 2,
    why: '150 tons ÷ 3 tons per year is 50 years. Even a small yearly loss adds up to a lot of topsoil over a farmer’s lifetime.',
  },
];
