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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ag102-5',
    title: 'Practice: calling a texture and checking your call',
    minutes: 13,
    goals: [
      'Run a jar test with the right waiting times and turn the layers into percentages',
      'Find a missing layer by subtraction and check that the three add to 100',
      'Spot the usual mistakes in a feel test and a jar test',
    ],
    steps: [
      {
        say: 'Unit one taught you what texture is. Now you do it until you are sure. Texture is the first call a soil person makes, so it has to be right.',
        board: {
          title: 'AG 102 · Lesson 5: Texture, with checks',
          lines: [
            'Today: jar test numbers, feel test calls, mistakes',
            'Rule 1: percent = layer height ÷ total height × 100',
            'Rule 2: sand + silt + clay must add to 100',
            'Rule 3: if it does not add up, find the error first',
          ],
        },
      },
      { say: 'Here is a worked case first. Watch every step, because in a minute you will do the same thing on your own.' },
      {
        say: 'A jar test has a clock. Sand drops out of the water in about a minute, silt in a few hours, and clay takes a day or two. You measure at each point.',
        board: {
          title: 'The jar test, with its clock',
          lines: [
            'Shake hard with water and a little dish soap',
            'At 1 minute: mark the top of the sand layer',
            'At 2 hours: mark the top of the silt layer',
            'At 24 to 48 hours: mark the top of the clay',
            'Bits floating on the water are organic matter. Leave them out.',
          ],
        },
      },
      { say: 'Why mark them as you go? The layers are hard to tell apart later. Clay settles on top of silt, and the line between them blurs.' },
      {
        say: 'Worked case. A jar holds 12.0 cm of settled soil. Sand is the bottom 4.8 cm, silt is the next 5.4 cm and the clay on top is 1.8 cm.',
        board: {
          title: 'Worked case: one jar',
          lines: [
            'Total: 12.0 cm',
            'Sand 4.8 ÷ 12.0 = 0.40 → 40%',
            'Silt 5.4 ÷ 12.0 = 0.45 → 45%',
            'Clay 1.8 ÷ 12.0 = 0.15 → 15%',
            '40 + 45 + 15 = 100. The check passes.',
          ],
        },
      },
      { say: 'That check at the bottom is not decoration. If your three numbers add to 92 or 108, something went wrong, and you must find it before you tell anyone.' },
      {
        solve: {
          title: 'Percent clay from a jar',
          prompt: 'Your jar holds 12.5 cm of settled soil in all. The clay layer on top is 2.5 cm thick. What percent of the soil is clay?',
          answer: 20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Clay layer height divided by the total height of everything in the jar.',
            '2.5 ÷ 12.5 = 0.20. Turn that into a percent.',
          ],
          solution: 'Percent clay = 2.5 ÷ 12.5 × 100 = 20%.',
          after: 'Twenty percent clay. A common amount in a good loam.',
        },
      },
      {
        check: {
          ask: 'You read your jar after only ten minutes and see a thin layer on the bottom and cloudy water above. What is the right move?',
          replies: ['Record the clay now; the water is clear enough', 'Wait for the 2-hour and 24-hour readings; clay is still in the water', 'Add more soap and shake again to speed it up'],
          right: 1,
          why: 'Silt and clay are still hanging in the water at ten minutes. Clay needs a day or two to settle, so you cannot read it yet.',
        },
      },
      {
        say: 'Even careful people slip. Here are the mistakes I see most often, on the jar and in the hand.',
        board: {
          title: 'Common texture mistakes',
          lines: [
            'Reading the jar too soon, before the clay settles',
            'Counting floating plant bits as a layer',
            'Feel test with soil too dry: it will not ribbon',
            'Feel test with soil too wet: it feels like clay',
            'Testing one spot or one depth only',
          ],
        },
      },
      { say: 'The last one matters most. Texture can change between the topsoil and the subsoil, so test each horizon you care about and write down the depth.' },
      {
        check: {
          ask: 'A wet handful forms a ribbon about an inch and a half long. Another person says it is a sandy loam. Who is right?',
          replies: ['The other person; sand always makes a ribbon', 'You; a ribbon that long points to a clay loam', 'Neither; ribbons say nothing about texture'],
          right: 1,
          why: 'A ribbon of about one to two inches points to a clay loam. A sandy loam makes little or no ribbon, since sand grains do not stick together.',
        },
      },
      {
        lab: {
          title: 'Three handfuls, three calls',
          at: 1,
          intro: 'Come to the soil pit. Bram has three labelled bags from three fields. Wet each to putty and make the feel-test call.',
          steps: [
            {
              do: 'Work bag A between finger and thumb',
              see: 'It feels gritty and falls apart when you squeeze. It will not hold a ball for more than a second.',
            },
            {
              do: 'Work bag B and push out a ribbon',
              see: 'It holds a ball well and pushes out a ribbon that breaks at about an inch and a half. It feels slightly sticky.',
            },
            {
              do: 'Work bag C and push out a ribbon',
              see: 'The ribbon runs past three inches before it breaks. The soil feels smooth, shiny and very sticky.',
            },
            {
              do: 'Make the calls',
              ask: 'Which set of calls matches bags A, B and C?',
              replies: ['A sand, B clay loam, C clay', 'A clay, B loam, C sand', 'A sand, B clay, C clay loam', 'A loam, B sand, C silt'],
              right: 0,
              why: 'No ball and gritty is sand. A one-and-a-half-inch ribbon is a clay loam. A ribbon over two or three inches, sticky and shiny, is clay.',
            },
          ],
          record: 'In your own words: what did you feel and see that made you call bag B a clay loam?',
          after: 'That is the whole method: ball, ribbon, feel. With practice you can make that call in under a minute.',
        },
      },
      {
        solve: {
          title: 'The missing layer',
          prompt: 'A jar test gives 55% sand and 15% clay. The silt layer was smeared and could not be measured. What percent is silt?',
          answer: 30,
          unit: '%',
          hints: [
            'The three percentages must add to 100.',
            '100 − 55 − 15.',
          ],
          solution: 'Silt = 100 − 55 − 15 = 30%. When one layer cannot be read, subtract the other two from 100.',
          after: 'Subtraction is a fair shortcut, but if you can measure all three, do, and check that they add up.',
        },
      },
      { say: 'Practice makes the ribbon feel obvious. Bram does this fifty times a week, and he can call a bag blind in under a minute.' },
      { say: 'One more habit. If you can, do the feel test on the same soil and compare it with the jar. The two methods should agree within a class or so.' },
      { say: 'When they disagree, trust neither yet. Redo the one that seems off, and look for the cause: a dry sample, a floating layer, a jar read too early.' },
      {
        note: {
          prompt: 'Write your own checklist for calling a texture, in the order you would do it.',
          example: 'Sample each horizon, wet to putty, ball and ribbon, then a jar; percents add to 100; the two methods agree.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: percentages from heights, always add them to 100, and when two methods disagree, hunt for the mistake before you trust either.' },
    ],
    recap: [
      'Read a jar at the right times: sand at 1 minute, silt at about 2 hours, clay at 1 to 2 days. Leave floating bits out.',
      'Percent = layer height ÷ total height × 100, and sand + silt + clay must add up to 100.',
      'Common slips: a jar read too early, a feel test too dry or too wet, and one depth only.',
      'Cross-check the feel test against the jar. If they disagree, find the cause before you trust either.',
    ],
    words: [
      { term: 'settling time', means: 'how long a particle size takes to sink: minutes for sand, hours for silt, days for clay' },
      { term: 'texture call', means: 'the name you give a soil’s texture after checking it two ways' },
      { term: 'ribbon length', means: 'how far wet soil pushes out before it breaks, a clue to how much clay it holds' },
      { term: 'floaters', means: 'bits of plant matter that float in a jar test and are left out of the layers' },
      { term: 'cross-check', means: 'testing something a second way to see whether the answers agree' },
    ],
    homework: {
      deed: 'Texture one soil twice: by feel and by jar, and compare',
      how: '1. Dig a few spoonfuls from 3 to 6 inches deep in one spot. 2. Do the feel test on a wet handful and write the ribbon length. 3. Put a cup of the same soil in a tall jar with water and a spoonful of dish soap, shake, and mark the sand at 1 minute, the silt at 2 hours and the clay at 24 to 48 hours. 4. Work out the three percentages and check they add to 100. 5. Write down whether the two methods agree and why or why not.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ag102-6',
    title: 'Practice: pH numbers, lime rates and a calibrated meter',
    minutes: 13,
    goals: [
      'Work out how many times more acid one soil is than another from their pH',
      'Turn a lime recommendation into an amount for a small area',
      'Calibrate a pH meter and name the mistakes that spoil a reading',
    ],
    steps: [
      {
        say: 'You know pH is a tenfold scale. Today you use it: ratios, lime amounts, and keeping your own meter honest. These are the numbers people act on.',
        board: {
          title: 'AG 102 · Lesson 6: pH in practice',
          lines: [
            'Ratio: 10 raised to the number of pH units apart',
            'Lime rate: a lab gives tons per acre',
            'Scale the rate to your area before you buy',
            'A meter is only as good as its last calibration',
          ],
        },
      },
      { say: 'People argue about soil by feel. A number ends the argument, and the number you can trust is one you measured the same way every time.' },
      { say: 'First a worked ratio. A field tests at pH 4.8 and a well-limed one next door tests at 6.8. How much more acid is the first?' },
      {
        say: 'They are two units apart. Each unit is a factor of ten, so ten times ten. The first field is a hundred times more acid.',
        board: {
          title: 'Worked case: pH ratio',
          lines: [
            'pH 4.8 and pH 6.8: apart by 6.8 − 4.8 = 2 units',
            '10 × 10 = 100',
            'The pH 4.8 soil is 100 times more acid',
            'Three units apart would be 1,000 times',
          ],
        },
      },
      {
        solve: {
          title: 'How much more acid?',
          prompt: 'Soil X has a pH of 5.0 and soil Y has a pH of 8.0. How many times more acid is soil X than soil Y? Answer with a whole number.',
          answer: 1000,
          hints: [
            'Subtract the two pH values to see how many units apart they are.',
            'They are 3 units apart. Multiply ten by itself three times.',
          ],
          solution: '8.0 − 5.0 = 3 units. 10 × 10 × 10 = 1,000. Soil X is 1,000 times more acid.',
          after: 'A thousandfold. That is why a pH of 5 and a pH of 8 are different worlds for a plant.',
        },
      },
      { say: 'Why does this matter in money? Lime is sold by the ton. Mistake the arithmetic and you pay for lime that does harm, or you under-treat a whole field.' },
      {
        say: 'Now lime. A soil lab does not say "add some lime." It gives a rate in tons per acre, and that rate assumes a lime of a stated strength.',
        board: {
          title: 'From the lab to the field',
          lines: [
            'Lab rate: for example 2 tons of lime per acre',
            'Your area in acres: square feet ÷ 43,560',
            'Rate × area = amount to spread',
            '1 ton = 2,000 pounds',
            'Lime is slow: months to move the pH, so test again later',
          ],
        },
      },
      {
        solve: {
          title: 'Lime for a garden bed',
          prompt: 'A lab recommends 2 tons of lime per acre. Your garden is 200 square feet. An acre is 43,560 square feet and a ton is 2,000 pounds. About how many pounds of lime does the garden need?',
          answer: 18.4,
          tolerance: 1,
          unit: 'pounds',
          hints: [
            'Two tons is 4,000 pounds per acre. Find the garden as a fraction of an acre: 200 ÷ 43,560.',
            '4,000 × (200 ÷ 43,560).',
          ],
          solution: '2 tons = 4,000 lb per acre. The garden is 200 ÷ 43,560 = 0.0046 acre. 4,000 × 0.0046 is about 18.4 lb.',
          after: 'About eighteen pounds. Scaling down is the step beginners skip. Without it, a garden gets an acre-sized dose.',
        },
      },
      {
        check: {
          ask: 'Your soil test says pH 6.9 and you want blueberries, which like about 4.5 to 5.5. What is the sound plan?',
          replies: ['Add lime to help the roots', 'Add elemental sulfur slowly, retest, and consider a raised bed with acid mix', 'Add more compost and ignore the pH'],
          right: 1,
          why: 'Blueberries need acid soil, so you must lower the pH, which means sulfur, applied slowly with retesting. Lime would push it the wrong way.',
        },
      },
      { say: 'Before you trust a reading you need to trust the meter. So let us watch a meter being calibrated, step by step, at the table.' },
      {
        lab: {
          title: 'Calibrating a pH meter',
          at: 0,
          intro: 'Come to the demonstration table. A meter drifts, so we calibrate it with two buffer solutions, pH 4.00 and pH 7.00.',
          steps: [
            {
              do: 'Rinse the probe with distilled water',
              see: 'You rinse it and blot it with a clean tissue. Never wipe hard; the glass bulb is delicate.',
            },
            {
              do: 'Dip the probe in the pH 7.00 buffer',
              see: 'The meter reads 7.28. It is 0.28 too high, so it needs adjusting, not just remembering.',
            },
            {
              do: 'Set it to 7.00, rinse, and dip in the pH 4.00 buffer',
              see: 'It now reads 4.03. Close enough. It is calibrated across the range a soil will fall in.',
            },
            {
              do: 'Read a soil in water',
              ask: 'A soil that reads 4.8 on this meter before calibration could be wrong by about how much?',
              replies: ['A few tenths of a unit, enough to change the lime advice', 'Nothing; meters never drift', 'A whole 10 units'],
              right: 0,
              why: 'The meter was off by 0.28 on the buffer. A few tenths can matter, since each tenth of a unit changes how much lime or sulfur is advised.',
            },
          ],
          record: 'In your own words: why do you calibrate with two buffers and not one?',
          after: 'Calibrate before each session, use fresh buffer, and rinse between samples. That is what a good tester does.',
        },
      },
      {
        say: 'The meter is one source of error. Here is the longer list of things that spoil a pH reading, or the decision you make from it.',
        board: {
          title: 'How pH work goes wrong',
          lines: [
            'An uncalibrated meter, or old buffer solution',
            'Soil right after fertilizer or lime, still reacting',
            'One spot instead of a mixed sample',
            'Overliming: above about pH 7.5, iron and zinc lock up',
            'Retesting too soon. Lime takes months.',
          ],
        },
      },
      { say: 'Overliming is the quiet one. People figure if some lime helps, more helps. It does not. They swap an acid problem for an iron-shortage problem.' },
      {
        check: {
          ask: 'You limed in March and retest in April; the pH has barely moved. What does that tell you?',
          replies: ['The lime failed and you should apply twice as much', 'Nothing yet; lime works over months and you should retest later', 'The soil is too buffered to ever change'],
          right: 1,
          why: 'Lime dissolves slowly. A month is too soon to judge. Retest after a few months before adding more, so you do not overlime.',
        },
      },
      { say: 'A reading without a record is half a measurement. In a conservation office, every sample has a date, a depth and a method written next to it.' },
      { say: 'Whenever you do pH work, write down: the date, the depth, the method and the reading. A number with no context is just a number.' },
      {
        explain: {
          ask: 'In your own words: why scale the lab’s lime rate to your own area, and what could go wrong if you do not?',
          look: ['acre', 'rate', 'area', 'overlime', 'pounds'],
          model: 'The lab’s rate is per acre. A small garden is a tiny fraction of an acre, so you scale it down. If you skip that, you spread far too much lime and may push the pH too high, locking up nutrients like iron.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: pH ratios are powers of ten, lime rates scale to your area, and a calibrated meter plus patience keep you from guessing.' },
    ],
    recap: [
      'Whole pH units apart: multiply ten by itself that many times. Three units apart is 1,000 times.',
      'Lab lime rates come per acre. Scale to your area: square feet ÷ 43,560, then × the rate (2,000 pounds a ton).',
      'Calibrate a meter with two buffers (4 and 7) before each session. Never trust an uncalibrated reading.',
      'Avoid overliming and retesting too soon. Lime takes months, and above about 7.5 some nutrients lock up.',
    ],
    words: [
      { term: 'calibrate', means: 'to check and adjust a meter against a known standard so it reads true' },
      { term: 'buffer solution', means: 'a liquid of known pH used to calibrate a meter' },
      { term: 'overliming', means: 'adding so much lime that the pH rises too high and nutrients lock up' },
      { term: 'elemental sulfur', means: 'sulfur applied to lower the pH of an alkaline soil; it works slowly' },
      { term: 'tons per acre', means: 'how a lab states a lime or fertilizer rate' },
    ],
    homework: {
      deed: 'Work out a lime or sulfur amount for a real patch of ground',
      how: '1. Pick a garden bed, lawn patch or plot you know, and measure its length and width in feet. 2. Multiply to get square feet and divide by 43,560 to get acres. 3. Pretend a lab recommends 2 tons of lime per acre and work out the pounds your patch would need. 4. Write down the date, the area and your arithmetic on one page. 5. Look up your state extension service’s page on soil testing and note one place you could send a real sample.',
      link: 'https://www.nifa.usda.gov/land-grant-colleges-and-universities-partner-website-directory',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ag102-7',
    title: 'Practice: organic matter, bulk density and soil loss',
    minutes: 14,
    goals: [
      'Work out the tons of organic matter in the top six inches of a field',
      'Find bulk density and water content from a wet and a dry core',
      'Estimate soil loss from a field and compare it with a tolerable rate',
    ],
    steps: [
      {
        say: 'Last lesson was pH. Today we put numbers on three things: the organic matter in a field, how tight the soil is packed, and how much is washing away.',
        board: {
          title: 'AG 102 · Lesson 7: Soil numbers',
          lines: [
            'An acre’s top inch weighs about 150 tons',
            'So the top 6 inches weigh about 900 tons',
            'Tons of OM = soil tons × percent OM ÷ 100',
            'Bulk density = dry mass ÷ core volume',
            'Soil loss = tons per acre per year × acres × years',
          ],
        },
      },
      { say: 'These numbers are rough, and I will tell you where. But rough numbers beat feelings, and they show you how big the job is before you start.' },
      { say: 'Why 150 tons? An acre is 43,560 square feet. An inch of soil over that, at its usual weight, comes to roughly 150 tons. Remember it as a round figure.' },
      {
        say: 'Start with organic matter. A field has 3% OM in its top six inches. How many tons of organic matter is that on one acre?',
        board: {
          title: 'Worked case: tons of organic matter',
          lines: [
            'Top 6 inches: 6 × 150 = 900 tons of soil',
            '3% of 900 tons = 0.03 × 900',
            '= 27 tons of organic matter per acre',
            'Raising it by 1 point means 9 more tons',
          ],
        },
      },
      { say: 'Nine tons for one percentage point. Most of what you add decays away, and only a small share becomes lasting humus. That is why it is slow.' },
      {
        solve: {
          title: 'Tons of organic matter',
          prompt: 'A field has 2.5% organic matter in its top 6 inches. Use 900 tons of soil per acre in that layer. How many tons of organic matter per acre is that?',
          answer: 22.5,
          tolerance: 0.3,
          unit: 'tons',
          hints: [
            'Turn 2.5% into 0.025, then multiply by the weight of the soil layer.',
            '0.025 × 900.',
          ],
          solution: '2.5% of 900 tons = 0.025 × 900 = 22.5 tons of organic matter per acre.',
          after: 'About twenty-two tons, locked up in the top six inches. It is a bank account, and you want it growing.',
        },
      },
      {
        check: {
          ask: 'A farmer wants to raise organic matter from 2% to 3% on one acre, top 6 inches. About how much extra OM must stay in the soil?',
          replies: ['About 1 ton', 'About 9 tons', 'About 90 tons', 'About 900 tons'],
          right: 1,
          why: 'One percent of 900 tons is 9 tons. That has to stay in the soil, after the decay that eats most of what is added. That is why gains take years.',
        },
      },
      { say: 'That is the first number: how much living material is in the ground. Now the second, which tells you how tightly that ground is packed.' },
      {
        say: 'Next, compaction. You take a core of a known volume, dry it in an oven, and weigh it. Notice the wet weight is not the dry weight.',
        board: {
          title: 'Bulk density from a core',
          lines: [
            'Core volume: for example 100 cm³',
            'Dry mass: dry the soil, then weigh it',
            'Bulk density = dry mass ÷ volume (g/cm³)',
            'Water content = (wet − dry) ÷ dry × 100',
            'Rough guide for a loam: under 1.4 is easy, 1.6 hard',
          ],
        },
      },
      {
        solve: {
          title: 'Bulk density from a wet core',
          prompt: 'A core of 100 cm³ weighs 165 g when you dig it. After drying in an oven it weighs 140 g. What is the bulk density? Use dry mass, in g/cm³.',
          answer: 1.4,
          tolerance: 0.02,
          unit: 'g/cm³',
          hints: [
            'Bulk density uses the DRY mass, not the weight when you dug it.',
            '140 g ÷ 100 cm³.',
          ],
          solution: 'Bulk density = dry mass ÷ volume = 140 ÷ 100 = 1.4 g/cm³. (The wet weight, 165, would give 1.65, a false and too-high answer.)',
          after: 'Exactly 1.4, at the easy end for a loam. A common beginner mistake is to weigh the wet soil.',
        },
      },
      { say: 'Roots need pores. A bulk density that is too high means few pores, and roots stay shallow. That is how a dense layer costs yield, year after year.' },
      { say: 'Same core, a bonus: water content. The soil lost 25 grams in the oven. That is 25 over 140, or about 18% water by weight.' },
      {
        check: {
          ask: 'Two cores both weigh 150 g as dug. Core A dries to 130 g and core B dries to 120 g, each from 100 cm³. Which is denser soil?',
          replies: ['Core A, bulk density 1.30', 'Core B, bulk density 1.20', 'Both are equal because they weighed the same wet', 'Core B, because it lost more water'],
          right: 0,
          why: 'Bulk density uses dry mass: A is 1.30 and B is 1.20. B simply held more water. The wet weights hide that, which is why you dry the core.',
        },
      },
      {
        lab: {
          title: 'Infiltration through a ring',
          at: 1,
          intro: 'Come to the soil pit. We will time how fast water soaks in through a ring pressed into two spots: a hay field and a path where a tractor drives.',
          steps: [
            {
              do: 'Ring into the hay field, fill it with an inch of water',
              see: 'The water sinks in about three minutes. You refill, and the second inch takes a little longer, about five minutes.',
            },
            {
              do: 'Press a ring into the tractor path and fill it',
              see: 'The water sits. After half an hour a good part of it is still there, and the soil under it looks smooth and shiny.',
            },
            {
              do: 'Pop a core from each spot and weigh it after drying',
              see: 'The hay field core comes to 1.25 g/cm³. The tractor-path core comes to 1.70 g/cm³.',
            },
            {
              do: 'Read the two cores',
              ask: 'What do the two bulk densities and the water test say together?',
              replies: ['The path is compacted: denser, with far less room for water to enter', 'The field is compacted and the path is loose', 'Both soils are identical in structure'],
              right: 0,
              why: 'A higher bulk density means the pores are squeezed shut, which is why water enters slowly. Two tests agreeing is a stronger case than either alone.',
            },
          ],
          record: 'In your own words: how do two different tests together make a stronger case than one?',
          after: 'Measure, compare, agree. Whenever two measurements point the same way, you can trust the finding more.',
        },
      },
      { say: 'The third number is the one the whole field pays. Loss rates look tiny per acre, so you must scale them to the field and to the years.' },
      {
        say: 'Last number: soil loss. A farmer loses 6 tons per acre per year from a slope. The soil’s tolerable loss, T, is 4. Is that a problem?',
        board: {
          title: 'Worked case: soil loss',
          lines: [
            'Loss 6 tons per acre per year, T = 4',
            'Excess = 6 − 4 = 2 tons per acre per year',
            'A 20-acre field loses 6 × 20 = 120 tons a year',
            'Over 5 years: 600 tons from the field',
            'Losing faster than T slowly wears the field out',
          ],
        },
      },
      {
        solve: {
          title: 'Soil lost from a field',
          prompt: 'A 5-acre field loses 8 tons of soil per acre per year. How many tons does the whole field lose in 3 years?',
          answer: 120,
          unit: 'tons',
          hints: [
            'Loss per year for the whole field is tons per acre times acres. Then multiply by years.',
            '8 × 5 × 3.',
          ],
          solution: '8 tons × 5 acres = 40 tons a year. 40 × 3 years = 120 tons.',
          after: '120 tons, about a dozen dump-truck loads, gone downstream in three years.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you weigh the dried soil, not the wet soil, to find bulk density?',
          look: ['dry', 'water', 'weight', 'volume', 'solid'],
          model: 'Bulk density describes the solid soil per volume. Water in the pores adds weight but is not soil, so a wet core would read too dense. Drying the core removes the water and leaves only the solids to weigh.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: 150 tons an acre-inch, dry mass for bulk density, and always multiply loss by acres and years before you decide it is small.' },
    ],
    recap: [
      'An acre’s top 6 inches weigh about 900 tons. Tons of OM = 900 × percent OM ÷ 100; one point of OM is about 9 tons.',
      'Bulk density = dry mass ÷ core volume. Use the dried weight, never the weight as dug.',
      'Roughly: loam under 1.4 g/cm³ is easy for roots, and 1.6 or more is hard. Sands run denser and clays looser.',
      'Soil loss = tons per acre per year × acres × years. Compare it with T before calling it small.',
    ],
    words: [
      { term: 'acre-inch', means: 'one acre of soil one inch deep, which weighs roughly 150 tons' },
      { term: 'water content', means: 'the share of a soil’s weight that is water, found by weighing before and after drying' },
      { term: 'infiltration', means: 'the entry of water into the soil surface' },
      { term: 'core', means: 'a cylinder of soil of known volume taken for measuring' },
      { term: 'compacted layer', means: 'a dense layer where the pores have been squeezed shut' },
    ],
    homework: {
      deed: 'Time how fast water soaks into the ground in two places',
      how: '1. Ask an adult to help cut both ends off a clean tin can (wear gloves and bend any sharp edge flat, or use a length of plastic pipe instead), so you have a ring, and press it about 2 inches into the ground. 2. Pour in one inch of water and time how long it takes to soak in. 3. Refill and time it again; the second time is the true rate. 4. Repeat in a second place, such as a path versus a flower bed or lawn. 5. Write down both second-fill times and which spot you think is more compacted, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ag102-8',
    title: 'Practice: diagnosing a problem soil from the clues',
    minutes: 13,
    goals: [
      'Work through a field problem in order: look, feel, measure, decide',
      'Match common symptoms to likely soil causes and a second explanation',
      'Choose the cheapest test that would settle a question',
    ],
    steps: [
      {
        say: 'A farmer says "my corn is yellow in the low spot." Your job is to find out, not guess. Today we practice the method on four cases.',
        board: {
          title: 'AG 102 · Lesson 8: Diagnosing soil',
          lines: [
            '1. Look: where, when, what pattern',
            '2. Feel and dig: texture, layers, roots, smell',
            '3. Measure: pH, compaction, infiltration',
            '4. Decide, then check the second explanation',
          ],
        },
      },
      { say: 'The last step is the one beginners drop. A single clue fits many causes, so name at least two before you commit to one.' },
      { say: 'Four cases, one method. For each, I will give you the clues the way a farmer would. You tell me what the soil says.' },
      {
        say: 'Case one. Corn is yellow and stunted in a low corner that stays wet after rain. The rest of the field looks fine. Where do you start?',
        board: {
          title: 'Case 1: yellow corn in the low corner',
          lines: [
            'Pattern: only the low spot, only after wet weather',
            'Dig: grey, mottled soil, a sour smell',
            'Likely cause: waterlogging, no air for roots',
            'Second explanation: compaction or a hard layer',
            'Cheapest test: dig a pit after rain and look',
          ],
        },
      },
      { say: 'Grey, mottled soil with a sour smell is classic. It means water has sat there long enough that roots had no air. Colour carries a lot of information.' },
      {
        check: {
          ask: 'The yellow patch follows the low ground exactly and the soil pit shows grey, sour, mottled soil. What is the most likely cause?',
          replies: ['Too little water', 'A pH of 9', 'Poor drainage: the soil is waterlogged', 'Too much organic matter'],
          right: 2,
          why: 'A pattern that follows low ground, with grey sour soil, points to standing water. Roots there lacked air. Drainage, not fertilizer, is the lead question.',
        },
      },
      {
        say: 'Case two. Hilltops look pale and thin, while the flat ground below grows lush crops. Why would the hills be worse?',
        board: {
          title: 'Case 2: pale hilltops',
          lines: [
            'Pattern: hill crests, never the flats',
            'Dig: the dark A horizon is thin; lighter clay shows',
            'Likely cause: erosion has stripped the topsoil',
            'Second explanation: the hills are drier',
            'Where did it go? Look at the bottom of the slope.',
          ],
        },
      },
      { say: 'Topsoil moves downhill. The lush ground below is partly built from what the hills lost. Erosion robs one place to feed another.' },
      {
        solve: {
          title: 'How much topsoil is gone',
          prompt: 'On the flat the dark topsoil is 9 inches deep. On the eroded crest it is 3 inches. Using 150 tons per acre for each inch, how many tons per acre have been lost from the crest?',
          answer: 900,
          unit: 'tons',
          hints: [
            'First find how many inches are missing: 9 minus 3.',
            '6 inches × 150 tons per inch.',
          ],
          solution: '9 − 3 = 6 inches lost. 6 × 150 = 900 tons per acre.',
          after: '900 tons an acre. At 5 tons a year that would be 180 years of erosion, or a few violent storms and decades of bare plowing.',
        },
      },
      {
        say: 'Case three. A new lawn on a housing lot is dead in patches though it was watered. The builders scraped the topsoil off and drove trucks everywhere.',
        board: {
          title: 'Case 3: the dead new lawn',
          lines: [
            'Pattern: patches along truck routes',
            'Dig: a thin layer over a hard, pale subsoil',
            'Likely causes: topsoil removed, subsoil compacted',
            'Test: pencil or screwdriver push, infiltration ring',
            'Fix: loosen, add compost, replace topsoil, reseed',
          ],
        },
      },
      {
        lab: {
          title: 'Same seeds, four soils',
          at: 2,
          intro: 'Come to the seed trays. Zuri has planted the same seeds in four trays: sand, clay, loam and loam with compost. A week has passed.',
          steps: [
            {
              do: 'Look at the sand tray',
              see: 'Most seeds sprouted, but the soil surface is dry and powdery and a few seedlings are drooping.',
            },
            {
              do: 'Look at the clay tray',
              see: 'Only a few sprouts broke through. The surface has formed a hard, cracked crust.',
            },
            {
              do: 'Look at the loam and the compost loam trays',
              see: 'Nearly every seed has sprouted in both. The compost loam is slightly darker, damp and crumbly, with the strongest seedlings.',
            },
            {
              do: 'Decide what the crust did',
              ask: 'Why did so few seeds come up through the clay?',
              replies: ['The crust is hard for seedlings to push through, and the clay holds little air', 'Clay is poison to seeds', 'Clay has too many pores'],
              right: 0,
              why: 'A crust forms when rain beats a bare clay surface smooth, and it dries hard. Seedlings must push through it, and tight pores hold little air.',
            },
          ],
          record: 'In your own words: which tray would you have planted in, and what would you have done to help the worst one?',
          after: 'Same seeds, same water; only the soil differed. That is what it means to diagnose a soil, not a seed.',
        },
      },
      {
        say: 'Case four. A gardener says her plants wilt every afternoon, though she waters. You know from unit one this might be sand. But what else?',
        board: {
          title: 'Case 4: afternoon wilt',
          lines: [
            'Pattern: wilts by afternoon, perks up at night',
            'First guess: sandy soil that cannot hold water',
            'Second guess: compaction, so roots stay shallow',
            'Third guess: shallow daily watering, not deep',
            'Test: dig down and feel how far the water went',
          ],
        },
      },
      {
        check: {
          ask: 'The gardener digs six inches down and finds the soil bone dry beneath a damp surface. What is the best conclusion?',
          replies: ['The soil is perfect and the plants are sick', 'Her watering is too shallow; water must reach the roots, not just the top', 'The pH is too low'],
          right: 1,
          why: 'Water that wets only the top inch never reaches roots. Watering more deeply and less often is a fix to try before changing anything about the soil.',
        },
      },
      { say: 'Notice what we did: we asked what tests are cheapest. A shovel and your hands answered three of the four cases before any lab would have.' },
      { say: 'Labs are for what hands cannot tell you: exact pH, nutrient levels. Do the cheap checks first, and spend money on tests only when a question is left.' },
      {
        note: {
          prompt: 'Pick one of the four cases and write the clues, your first cause, a second explanation and the test you would run.',
          example: 'Case 2: pale crests, thin topsoil → erosion. Second: drier hills. Test: dig on crest and flat, compare A horizon depth.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: look, feel, measure, decide; name a second explanation; and run the cheapest test first.' },
    ],
    recap: [
      'Diagnose in order: look at the pattern, dig and feel, measure, then decide, and always name a second explanation.',
      'Low spots with grey, mottled, sour soil mean waterlogging. Pale hill crests with a thin A horizon mean erosion.',
      'Dead patches after building point to removed topsoil and compacted subsoil.',
      'Do the cheap tests (a shovel, your hands, a ring) first. Pay for a lab only when a question remains.',
    ],
    words: [
      { term: 'diagnose', means: 'to work out the cause of a problem from its signs' },
      { term: 'mottled', means: 'spotted or streaked with grey, orange or rust, a sign of a soil that is often wet' },
      { term: 'crusting', means: 'a hard skin that forms on bare soil after rain and dries, blocking seedlings' },
      { term: 'symptom', means: 'the visible sign of a problem, which may have more than one cause' },
      { term: 'waterlogged', means: 'a soil so full of water that roots have no air' },
    ],
    homework: {
      deed: 'Diagnose one problem spot in a garden, lawn or field near you',
      how: '1. Find a spot on ground that is yours, or where you have the owner’s permission, where plants or grass struggle, such as a bare patch, a yellow patch or a place that stays wet. 2. Write down the pattern: where it is, when it looks worst, what is around it. 3. Dig a small hole and note the colours, smell, feel and any hard layer. 4. List two possible causes and the cheapest test for each. 5. Do one of the tests, such as the ring test or the pencil test, and write what you found.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ag102-9',
    title: 'On the job: taking a soil sample for a client',
    minutes: 13,
    goals: [
      'Split a property into sampling areas and take a proper composite sample',
      'Fill in a soil-lab submission form with the details the lab needs',
      'Write a short handoff telling a client what you did and what comes next',
    ],
    steps: [
      {
        say: 'Unit three is the job. Your first client is Dana, starting a two-acre market garden. She asks: do I need lime? We begin with a sample.',
        board: {
          title: 'AG 102 · Lesson 9: Sampling for a client',
          lines: [
            'Case: Dana, a two-acre market garden',
            'A lab can only report on what you send it',
            'So the sample must stand for the whole area',
            'Then the form, then a note to Dana',
          ],
        },
      },
      { say: 'You will not be writing a report for a grade. You will be handing something to a person who will spend real money on what you say.' },
      { say: 'This is real work. Conservation districts, extension offices, crop advisers and landscapers all take soil samples every week.' },
      { say: 'The lab tests a few tablespoons. Dana’s garden is hundreds of tons. So the sample has to be a fair picture, and that is a skill.' },
      {
        say: 'First, divide by differences. Anything that looks, feels or has been treated differently becomes its own sampling area, with its own sample.',
        board: {
          title: 'Split the property into areas',
          lines: [
            'Different soil: a sandy rise, a wet low corner',
            'Different past: the old burn pile, a former barn',
            'Different use: vegetable beds, orchard, lawn',
            'One sample per area, never one for everything',
          ],
        },
      },
      { say: 'Dana’s garden has three areas: the main beds, a low corner that stays wet, and a patch where the owner before her burned brush for years.' },
      {
        say: 'Then, for each area, take many small cores and mix them. Walk a zigzag, and take about fifteen to twenty cores, each at the same depth.',
        board: {
          title: 'How to take a composite sample',
          lines: [
            'Zigzag across the area. Skip odd spots.',
            '15 to 20 cores, same depth each time',
            'Cultivated ground: about 6 to 8 inches (follow your lab)',
            'Lawn or pasture: about 3 to 4 inches',
            'Mix in a clean plastic bucket. Send about a cupful.',
          ],
        },
      },
      { say: 'Write down where each area is, with a sketch if you can. In two years you will want to sample the same ground, and you will not remember.' },
      { say: 'Skip the odd spots: a manure pile, a fence row, a spot where fertilizer spilled. They are not the field. Sample them separately if they matter.' },
      {
        check: {
          ask: 'Dana wants to save money and send one mixed sample for the beds, the wet corner and the burn pile. What do you tell her?',
          replies: ['Fine; the lab will average them out', 'No; they differ, so each needs its own sample or the numbers describe none of them', 'Send only the burn pile, since it is the worst'],
          right: 1,
          why: 'Mixing unlike areas gives a number that matches none of them. A few extra samples cost far less than a wrong lime or fertilizer decision.',
        },
      },
      {
        lab: {
          title: 'Walking the field for a composite',
          at: 1,
          intro: 'Come to the soil pit. Bram has laid out a model of Dana’s main beds. You are going to walk it with a probe and decide where to take cores.',
          steps: [
            {
              do: 'Start at one corner and zigzag across the beds',
              see: 'You take a core every few paces. Each is the same depth, and you drop it in a clean plastic bucket, not a metal one.',
            },
            {
              do: 'Notice a pile of old lime sacks at the edge',
              see: 'White powder is spilled on the ground there. Bram nods: this is a spot that does not stand for the beds.',
            },
            {
              do: 'Decide on that spot',
              ask: 'What should you do about the spilled-lime spot?',
              replies: ['Leave it out of the beds’ sample, and sample it separately if it matters', 'Take extra cores there so it is well represented', 'Cover it and sample right on top of it'],
              right: 0,
              why: 'A spill is not typical of the whole area, and it would push the average the wrong way. Leave it out, or treat it as its own area if the client plans to use it.',
            },
            {
              do: 'Mix the cores and fill the sample bag',
              see: 'You crumble the cores together, remove stones and roots, and fill the bag about two-thirds, then label it in marker.',
            },
          ],
          record: 'In your own words: why do we take many cores and mix them instead of one big scoop?',
          after: 'One scoop could lie about the field. Fifteen cores tell the truth. That is what Bram told you on the first day.',
        },
      },
      { say: 'Metal matters for some tests. Brass or galvanized tools can add zinc or copper. A stainless probe and a plastic bucket are the safe choice.' },
      {
        say: 'Then the form. A lab cannot recommend lime or fertilizer without knowing what Dana will grow and what she has done before.',
        board: {
          title: 'What the lab form asks',
          lines: [
            'Your name, contact and sample label',
            'The crop to be grown (vegetables, lawn, orchard)',
            'The past: last crop, lime, manure, fertilizer',
            'Which tests: usually pH, nutrients, organic matter',
            'Lab fees are paid per sample',
          ],
        },
      },
      { say: 'Timing helps too. Sample about the same time each year, every two to three years, and not right after lime or fertilizer.' },
      {
        solve: {
          title: 'Cores and cost',
          prompt: 'Dana’s garden has three sampling areas. You take 15 cores in each. A lab charges $12 per sample (a made-up price). How many cores will you take in all?',
          answer: 45,
          unit: 'cores',
          hints: [
            'Cores per area times the number of areas.',
            '15 × 3.',
          ],
          solution: '15 cores × 3 areas = 45 cores. Three samples at $12 each would cost $36.',
          after: '45 cores, three samples, $36. Cheap next to a field of crop planted on a wrong guess.',
        },
      },
      {
        check: {
          ask: 'Dana plans to add compost next week and then sample. What advice do you give?',
          replies: ['Sample after the compost goes on, so the lab sees it', 'Sample before the compost, because added material changes the numbers', 'Skip sampling, since compost fixes everything'],
          right: 1,
          why: 'You want a baseline of the soil as it is. Testing after added compost, lime or fertilizer mixes in their effects and muddies what you learn.',
        },
      },
      {
        code: {
          title: 'A handoff note for Dana',
          kind: 'write',
          prompt: 'Write a short note to Dana, in your own words. Say what you did, how many cores you took and how you mixed them, what you will send to the lab, and what happens next.',
          starter: '',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Says how many cores', uses: '\\b(fifteen|15|twenty|20|cores)\\b' },
            { name: 'Mentions the mixing', uses: 'mix|composite|bucket' },
            { name: 'Says what happens next', uses: 'lab|results|report' },
          ],
          hints: [
            'Start with what you did: how many areas and how many cores in each.',
            'End with the next step: the lab sends results, and you will go over them together.',
          ],
          solution: 'Hi Dana, I sampled your garden today. I split it into three areas: the main beds, the wet corner and the old burn pile. In each area I took about fifteen cores, six inches deep, and mixed them in a clean plastic bucket. I sent a cupful from each to the lab, labelled by area. The lab will measure the pH, organic matter and nutrients. When the results come back in about a week, I will go through them with you and tell you whether you need lime.',
          review: 'Is it plain and friendly, and does it tell Dana what was done and what comes next? Does it name the areas and the number of cores?',
          after: 'That is a real handoff. A client knows what you did and when she will hear from you.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write the steps of a sampling visit in order, from walking the property to labelling the bag.',
          example: 'Split into areas, zigzag 15 cores each, mix in a plastic bucket, bag a cupful, label, fill the form.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: divide by differences, mix many cores, send a clean form, and tell your client what happens next.' },
    ],
    recap: [
      'Sample each area that differs in soil, history or use, separately. One mixed sample for unlike areas describes none of them.',
      'Walk a zigzag, take 15 to 20 cores at the same depth, mix in a clean plastic bucket, and send about a cupful.',
      'Skip odd spots, avoid brass and galvanized tools, and sample before liming or fertilizing, not right after.',
      'The lab form needs the crop and the past: last crop, lime, manure, fertilizer. Then tell the client what comes next.',
    ],
    words: [
      { term: 'composite sample', means: 'many small cores mixed together so that one sample stands for a whole area' },
      { term: 'core', means: 'one small plug of soil taken with a probe or spade' },
      { term: 'sampling area', means: 'a part of a property that is alike in soil, use and history' },
      { term: 'baseline', means: 'a first measurement to compare later results against' },
      { term: 'submission form', means: 'the sheet that goes to the lab with the sample and says what is wanted' },
      { term: 'extension office', means: 'a state university service that gives farmers and gardeners advice, often with soil testing' },
    ],
    homework: {
      deed: 'Take a composite soil sample from your own yard or garden',
      how: '1. Pick one area of your own yard or a garden bed that is alike all over. 2. Walk a zigzag and take 10 to 15 small cores 4 to 6 inches deep with a clean trowel or spade, into a plastic bucket. 3. Crumble and mix them, remove stones, and put about a cupful in a labelled bag. 4. Look up your state extension service’s soil test form and fill in what you can: crop, past use, area. 5. Keep the bag and the form to show, or send them in if you want the real result.',
      link: 'https://www.nifa.usda.gov/land-grant-colleges-and-universities-partner-website-directory',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ag102-10',
    title: 'On the job: Web Soil Survey and a land buyer’s question',
    minutes: 13,
    goals: [
      'Use the idea of a soil map unit and read its drainage, slope and ratings',
      'Say what a soil survey can and cannot tell a buyer',
      'Write a plain-language summary of a soil report for a client',
    ],
    steps: [
      {
        say: 'Today’s client is Marcus. He is buying five acres for a house, a septic system and a garden. Before he pays, he wants to know about the ground.',
        board: {
          title: 'AG 102 · Lesson 10: Web Soil Survey',
          lines: [
            'Case: Marcus, five acres, house + septic + garden',
            'Tool: the USDA Web Soil Survey, free online',
            'Read: map unit, slope, drainage, wetness',
            'Then tell Marcus what it means, and its limits',
          ],
        },
      },
      { say: 'Soil scientists have mapped most of the U.S. The maps are free, and they are one of the first things a professional checks.' },
      {
        say: 'You draw a box around your land, called the area of interest. The site then shows each soil type inside it, as colored shapes called map units.',
        board: {
          title: 'Using Web Soil Survey',
          lines: [
            '1. Find the address, then mark an Area of Interest',
            '2. Open the Soil Map tab: see each map unit',
            '3. Open Soil Data Explorer: ratings for building,',
            '    septic, farmland, drainage, water table',
            '4. Make a report you can print or save',
          ],
        },
      },
      { say: 'Before you open the site, ask the client one question: what will you do on this land? A garden and a septic field need different things from the soil.' },
      { say: 'Each shape has a name like "Elmwood silt loam, 2 to 6 percent slopes." The first words are the soil series. The numbers are the slope.' },
      {
        solve: {
          title: 'Percent slope',
          prompt: 'A map unit says "6 percent slope." On Marcus’s land, how many feet does the ground drop over 100 feet of horizontal distance on a 6 percent slope?',
          answer: 6,
          unit: 'feet',
          hints: [
            'Percent slope is the drop divided by the horizontal distance, times 100.',
            '6% of 100 feet.',
          ],
          solution: 'Percent slope = drop ÷ run × 100. A 6 percent slope drops 6 feet in every 100 feet.',
          after: 'Six feet in a hundred. That is gentle, good for a garden, but runoff still matters.',
        },
      },
      {
        say: 'Now the ratings. For each map unit the survey rates the soil for building, septic fields and crops, in plain words like "very limited."',
        board: {
          title: 'Ratings you will read',
          lines: [
            'Drainage class: from very poorly to well drained',
            'Depth to water table: how wet it gets, and when',
            'Hydrologic group A to D: A soaks water fast, D slowly',
            'Septic and building: not limited … very limited',
            'Farmland class: prime, of statewide importance, etc.',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a map unit report',
          at: 0,
          intro: 'Come to the demonstration table. I have printed Web Soil Survey sheets for the three map units on Marcus’s land. Read them with me.',
          steps: [
            {
              do: 'Read map unit 1: a hillside, drained well',
              see: 'Drainage: well drained. Water table: more than 80 inches down. Hydrologic group B. Septic: somewhat limited because of slope.',
            },
            {
              do: 'Read map unit 2: a flat in the middle',
              see: 'Drainage: somewhat poorly drained. Water table: 12 to 24 inches in spring. Hydrologic group C. Septic: very limited, wetness.',
            },
            {
              do: 'Read map unit 3: a ridge at the back',
              see: 'Drainage: well drained. Slope 2 to 6 percent. Hydrologic group B. Building: not limited. Farmland: prime if not built on.',
            },
            {
              do: 'Choose a spot for the house and garden',
              ask: 'Which unit is the best bet for the septic field?',
              replies: ['Map unit 2, because it is flat', 'Map unit 3 or 1, which drain well, after an on-site check', 'Any of them; the survey does not matter'],
              right: 1,
              why: 'A wet, poorly drained flat is rated very limited for septic. The better-drained units look more promising, but only an on-site evaluation can confirm.',
            },
          ],
          record: 'In your own words: why does a seasonal water table matter for a septic system?',
          after: 'A survey is a good first screen. It tells you where to look hard and where trouble is likely.',
        },
      },
      {
        check: {
          ask: 'Map unit 3 is well drained and "not limited" for building. Marcus asks if he can skip testing before putting in a septic system. What do you say?',
          replies: ['Yes; the survey is a legal guarantee', 'No; the survey is a general map, and a local professional must evaluate the exact spot', 'Yes, but only if he digs a hole himself'],
          right: 1,
          why: 'The survey is made at a broad scale, and small patches inside a unit can differ. Septic placement needs an on-site soil evaluation by a licensed professional.',
        },
      },
      {
        say: 'Know what the survey cannot do. It is a map made at a broad scale, so small patches of different soil can hide inside a unit.',
        board: {
          title: 'Limits of a soil survey',
          lines: [
            'Broad scale: small patches may differ from the unit',
            'Does not replace digging at the exact spot',
            'Does not see fill, buried trash or contamination',
            'Ratings are general, not a permit or a guarantee',
            'Local rules decide septic and building',
          ],
        },
      },
      { say: 'Soil surveys also carry a warning label in their own pages: the maps are not for site-specific design. Read that line before you quote anything.' },
      { say: 'This is an honesty point. A good adviser says what the map shows, and also where the map stops and a licensed professional must take over.' },
      { say: 'Marcus will never open the survey himself. He will read what you write, so your summary is the product, and the map is only how you made it.' },
      { say: 'So what do you tell Marcus? In plain words, with the two or three facts that matter, the risk, and the next step. No jargon he cannot use.' },
      {
        check: {
          ask: 'Which sentence is the better summary for Marcus, who is not a soil scientist?',
          replies: ['The Ap horizon is a silt loam with a mollic epipedon and a hydrologic group of C.', 'The ridge drains well; the flat is wet in spring. Have an evaluator test first.', 'The soil is fine.'],
          right: 1,
          why: 'It uses plain words, names the useful facts and the risk, and says what to do next. The first is jargon and the third gives him nothing to act on.',
        },
      },
      {
        code: {
          title: 'A soil summary for Marcus',
          kind: 'write',
          prompt: 'Write a short summary for Marcus using what you read: where drainage is good, where it is wet, where to put the septic field and the garden, and what he must do before building.',
          starter: '',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Mentions drainage or wetness', uses: 'drain|wet' },
            { name: 'Mentions the septic system', uses: 'septic' },
            { name: 'Says a licensed professional or an on-site check is needed', uses: 'licensed|on-site|professional|evaluat' },
          ],
          hints: [
            'Name the good spot and the wet spot first, in plain words.',
            'End by telling him what to do before he builds: an on-site test by a licensed professional.',
          ],
          solution: 'Marcus, here is what the soil survey shows. The back ridge drains well and is the best place for your house and, once it is tested, your septic field. The hillside drains well too, but its slope limits a septic field. The flat in the middle is wet in spring, with water close to the surface, so I would not build or put a septic field there. The ridge also has good soil for a garden. A survey is only a general map, so before you build, hire a licensed professional to test the exact spot. If you want, I can mark these areas on a map for you.',
          review: 'Is it in plain words and useful to a buyer? Does it separate good and wet areas and name the next step?',
          after: 'Plain words and a next step. That is how an adviser earns trust.',
        },
      },
      {
        note: {
          prompt: 'Write three things a soil survey tells a land buyer, and two things it cannot.',
          example: 'Tells: slope, drainage, wetness. Cannot: exact spot conditions, buried trash, a guarantee.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: read the map unit, trust it as a screen and not a guarantee, and tell the client in plain words what to do next.' },
    ],
    recap: [
      'Web Soil Survey is a free USDA tool: mark an area of interest and read each map unit’s slope, drainage and ratings.',
      'Percent slope = drop ÷ run × 100. A 6 percent slope drops 6 feet in 100.',
      'Seasonal wetness makes a soil very limited for septic. Hydrologic groups run from A (soaks fast) to D (slow).',
      'A survey is a broad screen, not a guarantee. A licensed professional must check the exact spot, and the client gets plain words.',
    ],
    words: [
      { term: 'Web Soil Survey', means: 'the free USDA website that maps soils across most of the U.S.' },
      { term: 'map unit', means: 'one colored shape on a soil map, a soil or group of soils with a name' },
      { term: 'area of interest', means: 'the outline you draw on the map around the land you want to study' },
      { term: 'drainage class', means: 'a rating of how quickly water leaves a soil, from very poorly to excessively drained' },
      { term: 'water table', means: 'the level below which the ground is full of water' },
      { term: 'hydrologic group', means: 'a letter A to D for how fast a soil takes in water, A fastest' },
    ],
    homework: {
      deed: 'Look up your own address on Web Soil Survey and summarize it',
      how: '1. Go to the Web Soil Survey site and use the address search for your home or a place you know. 2. Mark a small area of interest on it. 3. Open the Soil Map tab and write the name of each map unit. 4. In the Soil Data Explorer, look up the drainage class and the hydrologic group of one unit. 5. Write 4 sentences on what you found, in plain words, as if telling a neighbor.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ag102-11',
    title: 'On the job: an erosion control plan for a bare slope',
    minutes: 13,
    goals: [
      'Pick erosion and sediment controls to match a site and its slope',
      'Work out the size of a disturbed area and what rules that may trigger',
      'Write a short plan a contractor could follow',
    ],
    steps: [
      {
        say: 'Today’s client, Priya, is adding a room to her house. The builder will strip a slope above a creek. Her neighbor worries about mud. Your job: a plan.',
        board: {
          title: 'AG 102 · Lesson 11: Erosion control plan',
          lines: [
            'Case: Priya, a bare slope above a creek',
            'Goal 1: keep soil on site (erosion control)',
            'Goal 2: catch what moves anyway (sediment control)',
            'Goal 3: stabilize quickly, inspect after storms',
          ],
        },
      },
      { say: 'Soil that leaves a site muddies creeks, buries fish eggs, and clogs storm drains. In the U.S. it is also regulated, and builders get fined for it.' },
      {
        say: 'There are two kinds of control, and people confuse them. Erosion control stops soil from moving. Sediment control catches soil that already has.',
        board: {
          title: 'Two kinds of control',
          lines: [
            'Erosion control: cover. Seed, mulch, blankets.',
            'Sediment control: catch. Silt fence, basins, inlet guards.',
            'Cover first. Catching is the backup.',
            'Divert clean water away from the bare ground',
          ],
        },
      },
      { say: 'The neighbor’s worry is fair. A creek below a bare slope is exactly where this goes wrong, so the plan has to be written before the first shovel.' },
      { say: 'Cover is the better one. A silt fence is a net under a falling bucket. Cover keeps the bucket from tipping in the first place.' },
      {
        say: 'Here is a basic kit for a small residential site, in the order a good plan thinks about it.',
        board: {
          title: 'A basic plan for a small site',
          lines: [
            'Limit the cleared area to what the work needs',
            'Divert runoff from above around the bare slope',
            'Silt fence across the slope’s foot, trenched in',
            'Seed and straw mulch bare ground fast; blankets on steep ground',
            'Stone entrance so trucks do not track mud out',
          ],
        },
      },
      { say: 'Stone is one more tool: a pad of coarse gravel at the drive shakes mud off tires. It is cheap, and neighbors notice when it is missing.' },
      { say: 'A silt fence follows a contour, not up and down the slope, and its bottom edge is buried in a trench. Water under it carries soil with it.' },
      {
        check: {
          ask: 'A silt fence is stretched straight down the slope, with its bottom laid on the ground. What is wrong?',
          replies: ['Nothing; it works any way you lay it', 'It should follow the contour, with its base trenched in', 'It should be taller'],
          right: 1,
          why: 'A fence down the slope sends water along it, and one not trenched lets runoff slip under. Along the contour and buried at the base is the standard way.',
        },
      },
      {
        lab: {
          title: 'Rain on a bare slope and a covered one',
          at: 0,
          intro: 'Come to the demonstration table. Two sloped trays of the same soil sit under a sprinkler: one bare, one covered with straw mulch.',
          steps: [
            {
              do: 'Start the sprinkler on the bare tray',
              see: 'Drops splash soil up. Brown muddy water pours off the lower end within a minute and collects in a jar.',
            },
            {
              do: 'Start the sprinkler on the mulched tray',
              see: 'The straw takes the drops. Water runs off slowly and the jar collects water that is nearly clear.',
            },
            {
              do: 'Compare the two jars',
              see: 'The bare tray’s jar has a layer of silt a quarter inch thick. The mulched tray’s jar has barely a film.',
            },
            {
              do: 'Think about what you saw',
              ask: 'What is the main lesson of the two jars?',
              replies: ['Ground cover keeps soil from being splashed and washed away', 'Straw is magic', 'Sprinklers cause erosion'],
              right: 0,
              why: 'Raindrops and flowing water move bare soil. Cover absorbs the drops’ energy and slows the runoff, so far less soil leaves the slope.',
            },
          ],
          record: 'In your own words: why should the bare soil be covered quickly after grading, not weeks later?',
          after: 'The first storm after clearing does the most damage. Cover goes on as soon as the work in that spot is done.',
        },
      },
      {
        say: 'Now the rules. In the U.S., a site that disturbs an acre or more generally needs a stormwater permit. Smaller sites often have local rules.',
      },
      {
        solve: {
          title: 'How big is the disturbed area?',
          prompt: 'The builder will clear a strip 120 feet long and 200 feet wide for Priya’s addition and the access. An acre is 43,560 square feet. How many acres is that, to two decimals?',
          answer: 0.55,
          tolerance: 0.01,
          unit: 'acres',
          hints: [
            'Area in square feet is length times width. Then divide by 43,560.',
            '120 × 200 = 24,000. Divide that by 43,560.',
          ],
          solution: '120 × 200 = 24,000 square feet. 24,000 ÷ 43,560 = 0.55 acre.',
          after: 'Just over half an acre. Under a one-acre trigger, but local rules may still apply, so you check with the county.',
        },
      },
      {
        check: {
          ask: 'The site is 0.55 acre. Priya says she needs no controls because it is under an acre. What is the best reply?',
          replies: ['Right; under an acre means no rules and no need', 'The permit may not apply, but local rules might and mud still harms the creek', 'She needs a permit for sure'],
          right: 1,
          why: 'The federal one-acre trigger is a threshold for a permit, not a license to pollute. Counties often have their own rules, and the soil still ends up in the creek.',
        },
      },
      { say: 'Controls need care. A fence full of silt stops working. Inspect after storms, repair breaks and clean out sediment before it fills half the fence.' },
      {
        say: 'Here is the order of work on the day, so the plan reads like a schedule and not a wish.',
        board: {
          title: 'Order of work',
          lines: [
            'Before digging: fence, stone entrance, diversion',
            'While working: clear only what you need',
            'After each area: seed and mulch right away',
            'After storms: inspect, repair, clean out',
            'At the end: grass up, then remove the fence',
          ],
        },
      },
      { say: 'Then stabilize for good. Bare ground left too long is the biggest failure on small sites. Seed, mulch and water until the grass is established.' },
      {
        code: {
          title: 'An erosion control plan',
          kind: 'write',
          prompt: 'Write a short plan for Priya’s builder. Include cover for the bare soil, a silt fence at the foot of the slope, something to keep trucks from tracking mud, and when to inspect.',
          starter: '',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Mentions a silt fence', uses: 'silt fence' },
            { name: 'Mentions seed, mulch or cover', uses: 'mulch|seed|cover|blanket' },
            { name: 'Mentions inspecting after rain', uses: 'inspect', flags: 'i' },
          ],
          hints: [
            'List the controls in order: limit clearing, silt fence, cover, stone entrance.',
            'Finish with an inspection rule: after rain, and repair what failed.',
          ],
          solution: 'Plan for Priya’s addition. Clear only the area the work needs and leave the rest of the slope covered with grass. Install a silt fence along the contour at the foot of the slope, with its bottom buried in a trench, before any digging starts. Seed and straw mulch the bare ground as soon as work in each area is done, and use erosion blankets on the steepest part. Put a gravel entrance at the drive so trucks do not track mud onto the road. Inspect the fence and the cover after every storm, repair damage and clear built-up sediment.',
          review: 'Does the plan cover bare soil first, then catch what moves, and say when to inspect? Could a builder follow it?',
          after: 'A builder could follow that. Clear, ordered and specific is what a good plan looks like.',
        },
      },
      {
        note: {
          prompt: 'In your own words, explain the difference between erosion control and sediment control, with one example of each.',
          example: 'Erosion control: straw mulch keeps soil in place. Sediment control: a silt fence catches soil that moved.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: cover first, catch second, stabilize fast, inspect after storms, and check the rules that apply to your site.' },
    ],
    recap: [
      'Erosion control keeps soil from moving (cover); sediment control catches soil that has moved (silt fence, basins). Cover comes first.',
      'A silt fence follows the contour and is trenched in at its base. Divert clean water around bare ground.',
      'Disturbed area = length × width ÷ 43,560 for acres. The federal permit trigger is one acre, but local rules may be stricter.',
      'Stabilize bare soil quickly and inspect after storms. A control that is full or broken does nothing.',
    ],
    words: [
      { term: 'erosion control', means: 'practices that keep soil in place, mainly cover such as seed, mulch and blankets' },
      { term: 'sediment control', means: 'practices that catch soil that has already moved, such as silt fences and basins' },
      { term: 'silt fence', means: 'a fabric fence along a contour that holds back muddy runoff' },
      { term: 'contour', means: 'a line across a slope at the same height all along it' },
      { term: 'stabilize', means: 'to cover bare soil with plants or mulch so it stays in place' },
      { term: 'stormwater permit', means: 'a government permit, in the U.S. often required for large construction sites' },
    ],
    homework: {
      deed: 'Write an erosion control plan for a real bare spot near you',
      how: '1. Find a real bare slope, a ditch bank or a bare yard patch you can see from public ground or that is yours (stay out of active construction sites). 2. Take a photo and measure or pace its length and width in feet to find the area in acres. 3. Write a plan of five lines: cover, a silt fence or other catch, a stone entrance if trucks go in, where to divert water, and when to inspect. 4. Check your county’s website for its rule on small sites and write one line on what it says. 5. Keep the photo and plan.',
      link: 'https://www.epa.gov/npdes/stormwater-discharges-construction-activities',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ag102-12',
    title: 'On the job: advising a garden client on soil and safety',
    minutes: 13,
    goals: [
      'Run a simple drainage test and judge what the result means',
      'Work out how much soil or compost a bed needs by volume',
      'Say when a client needs a lab test or a professional, and put it in an email',
    ],
    steps: [
      {
        say: 'Last case: Lena just bought an old house and wants vegetable beds in a wet, heavy yard. Gardening advisers get this call every spring.',
        board: {
          title: 'AG 102 · Lesson 12: Advising a garden client',
          lines: [
            'Case: Lena, a 1950s house, a wet clay yard',
            'Question 1: does water drain?',
            'Question 2: what goes in the beds?',
            'Question 3: is the soil safe to grow food in?',
          ],
        },
      },
      { say: 'Notice the order. Lena asked for beds. But a good adviser asks about water and safety before anyone buys a truckload of anything.' },
      {
        say: 'First, drainage. You can test it with a hole, a hose and a clock. No equipment, and the result tells you a lot.',
        board: {
          title: 'The drainage hole test',
          lines: [
            'Dig a hole about 12 inches deep and 12 wide',
            'Fill with water and let it drain away. This wets the soil.',
            'Fill again and time how far it drops in an hour',
            'Rule of thumb: 1 to 6 inches an hour is fine',
            'Under an inch an hour: slow. Standing after a day: poor.',
          ],
        },
      },
      { say: 'Do the test in more than one spot if the yard looks varied. A yard can drain well by the fence and badly by the downspout.' },
      { say: 'The first filling soaks the soil, so the second one is the true rate. Dry soil takes up water fast at first, and that would fool you.' },
      {
        lab: {
          title: 'The drainage hole test',
          at: 1,
          intro: 'Come to the soil pit. Bram dug a test hole at the model of Lena’s yard and a second in a well-drained spot. You will time both.',
          steps: [
            {
              do: 'Fill Lena’s hole to the top, let it drain, and refill it',
              see: 'The first filling takes hours. The second, which you time for one hour, drops only half an inch.',
            },
            {
              do: 'Time the second hole in the well-drained spot',
              see: 'The second fill drops about three inches in the hour. The soil under it is crumbly and brown.',
            },
            {
              do: 'Look at the wall of Lena’s hole',
              see: 'Below 8 inches the soil is grey and sticky, with orange streaks. The top is dark but tight.',
            },
            {
              do: 'Judge Lena’s yard',
              ask: 'What does half an inch an hour tell you about growing vegetables directly in the ground?',
              replies: ['Drainage is slow, so raised beds or drainage work will help', 'Drainage is excellent', 'Nothing; the test is not reliable'],
              right: 0,
              why: 'Half an inch an hour is under the one-inch mark, so water will stand. Raised beds lift the roots above the wet layer and are a common fix.',
            },
          ],
          record: 'In your own words: why do you fill the hole twice before timing it?',
          after: 'Slow drainage is a fact about the site. Now we can plan around it, not guess.',
        },
      },
      { say: 'Whatever the result, tell Lena the number you measured. “It drains badly” is an opinion, and “half an inch an hour” is something she can check.' },
      {
        say: 'Next, what goes in the beds. Raised beds fix drainage, but only if you fill them with a good mix. Not straight sand and not bagged clay.',
        board: {
          title: 'Filling beds, in plain advice',
          lines: [
            'Raised bed height: about 8 to 12 inches',
            'Fill with a loam or topsoil blend plus compost',
            'Top-dress with 1 to 2 inches of compost each year',
            'Do not add sand to clay: it can set like concrete',
            'Buy by volume: cubic yards (27 cubic feet each)',
          ],
        },
      },
      {
        solve: {
          title: 'Soil for a raised bed',
          prompt: 'Lena’s bed is 4 feet wide, 8 feet long and 1 foot deep. A cubic yard is 27 cubic feet. How many cubic yards of fill does it take? Answer to one decimal place.',
          answer: 1.2,
          tolerance: 0.06,
          unit: 'cubic yards',
          hints: [
            'Volume in cubic feet is length times width times depth.',
            '4 × 8 × 1 = 32 cubic feet. Divide by 27.',
          ],
          solution: '4 × 8 × 1 = 32 cubic feet. 32 ÷ 27 is about 1.2 cubic yards.',
          after: 'About one and a fifth cubic yards. Order a little extra, since fill settles.',
        },
      },
      {
        check: {
          ask: 'Lena’s clay is heavy, so she plans to mix in lots of builder’s sand to loosen it. What do you advise?',
          replies: ['Good idea; sand always loosens clay', 'Do not; sand in clay can set hard. Add compost or build raised beds', 'Add only sand, never compost'],
          right: 1,
          why: 'Unless the sand is a very large share, it just fills the gaps between clay particles and hardens. Compost, which builds crumbs, is the standard fix.',
        },
      },
      { say: 'Compost earns its place beyond the first year. It feeds soil life, holds water in sandy spots and loosens clay by building crumbs.' },
      {
        say: 'Last, and the one that matters most to a person’s health. Old houses may have lead paint, and soil near them, or near a busy road, can carry lead.',
        board: {
          title: 'Is the soil safe for food?',
          lines: [
            'Higher risk: old painted houses, old roads, old orchards',
            'Lead does not wash away. It stays in soil for ages.',
            'Test the soil at a lab before growing food',
            'If high: raised beds with clean fill, a barrier below',
            'Wash produce, wash hands, ask the health department',
          ],
        },
      },
      { say: 'A lab report for lead comes with a number and the lab’s own guidance. If it is high, the health department or extension office can advise.' },
      { say: 'This is where your limits matter. You can say that lead is a possibility and tell her to test. You cannot say it is safe or unsafe yourself.' },
      {
        check: {
          ask: 'Lena asks, "Is my soil safe to eat from?" What is the honest answer?',
          replies: ['Yes, it looks healthy so it is fine', 'I cannot tell by looking; for an older house, send a sample to a lab and follow the result', 'No, never grow food near a house'],
          right: 1,
          why: 'Lead cannot be seen. Only a lab test can say how much is there. A responsible adviser sends the client to one rather than guessing either way.',
        },
      },
      {
        code: {
          title: 'An email to Lena',
          kind: 'write',
          prompt: 'Write Lena a short email: what the drainage test showed, what you suggest for the beds, and that she should have the soil tested for lead before she grows food.',
          starter: '',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Mentions drainage', uses: 'drain' },
            { name: 'Mentions raised beds or compost', uses: 'raised|compost' },
            { name: 'Says to test for lead', uses: 'lead' },
            { name: 'Mentions a lab or a test', uses: 'lab|test' },
          ],
          hints: [
            'Say what you found, then what you suggest, then what she should do first.',
            'Make the lead test a clear step: send a sample to a lab before planting food.',
          ],
          solution: 'Hi Lena, thanks for having me over. The drainage test showed that water drops only half an inch an hour, which is slow, so water will stand in your yard after rain. I suggest raised beds about ten inches tall, filled with a topsoil blend and compost, rather than planting straight into the clay. Please do not add sand to the clay, since it can set hard. Because your house is from the 1950s, please send a soil sample to a lab to test for lead before you grow food. I can show you how to take the sample.',
          review: 'Is it clear and kind? Does it report the test, give the advice, and send her to a lab for lead without claiming the soil is safe or unsafe?',
          after: 'That is an adviser who knows both the answers and the limits.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask any new garden client before telling them what to plant or build.',
          example: 'Does water drain? What will fill the beds? Is the soil safe to grow food in?',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: test drainage, fill beds by volume with a good mix, and send the client to a lab for what you cannot see.' },
    ],
    recap: [
      'The drainage hole test: dig 12 inches, fill and let drain, refill and time it. Under an inch an hour is slow.',
      'Raised beds 8 to 12 inches tall, filled with topsoil and compost, fix poor drainage. Do not mix sand into clay.',
      'Volume = length × width × depth in feet; divide cubic feet by 27 for cubic yards. Order a little extra.',
      'Near older houses or roads, test for lead at a lab before growing food. Say what you do not know, and refer.',
    ],
    words: [
      { term: 'drainage test', means: 'a hole filled with water and timed to see how fast the soil lets water go' },
      { term: 'raised bed', means: 'a garden bed built up above the ground in a frame, filled with good soil' },
      { term: 'top-dress', means: 'to spread compost or fertilizer on the surface instead of digging it in' },
      { term: 'cubic yard', means: 'a volume of 27 cubic feet, how soil and compost are sold' },
      { term: 'lead', means: 'a toxic metal that can remain in soil near old paint and old roads' },
      { term: 'referral', means: 'sending a client to a lab or professional for something you cannot judge yourself' },
    ],
    homework: {
      deed: 'Run the drainage hole test on a real spot and write it up',
      how: '1. Pick a spot on your own ground (or with the owner’s permission) where you might plant or build, and call 811 first if you are unsure about buried lines. Dig a hole about 12 inches deep and wide. 2. Fill it with water from a hose or bucket and let it drain away. 3. Fill it again, then measure with a ruler how far the water drops in one hour. 4. Write down the number and say whether it is slow, fine or fast. 5. Fill the hole back in, and keep your notes and a photo.',
      link: 'https://www.epa.gov/lead',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ag102-13',
    title: 'Your project: plan a soil report on a plot of your own',
    minutes: 12,
    goals: [
      'Choose a plot and write the question your soil report will answer',
      'List the measurements you will take and the tools each one needs',
      'Lay out a four-sitting schedule and a data sheet before you dig',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you will make one real thing: a soil report on a patch of ground you can reach. You finish it, and you keep it.',
        board: {
          title: 'AG 102 · Lesson 13: Plan the soil report',
          lines: [
            'The project: a one-to-two page soil report on your plot',
            'Lesson 13: plan it. Lesson 14: take the data.',
            'Lesson 15: check and improve. Lesson 16: finish and show.',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why a report? Because it is what a soil person hands to a client. You have built every piece in units one to three. Now you put them together.' },
      {
        say: 'Start by choosing the plot. It should be small, near you, and yours to dig in, or somewhere you have permission.',
        board: {
          title: 'Choosing a plot',
          lines: [
            'Your yard, a garden bed, a school field, a park edge',
            'Get permission if it is not yours',
            'A small area: about 500 to 2,000 square feet',
            'Something you care about: a bed, a lawn, a slope',
            'Easy to return to four times',
          ],
        },
      },
      { say: 'Safety first. For a trowel or hand probe in a garden you are fine. For anything deeper, in the U.S. call 811 first, free, so buried lines are marked.' },
      {
        check: {
          ask: 'Which plot is the best choice for this project?',
          replies: ['A 50-acre farm you have never visited', 'The back garden you can reach every day and have permission to dig', 'A roadside ditch you have never been to'],
          right: 1,
          why: 'A plot you can return to, dig in and get to know is the best one. A report needs repeat visits and honest details, which a far place cannot give.',
        },
      },
      {
        say: 'Then write the question. A report with no question rambles. A good question is specific and has a use for you.',
        board: {
          title: 'Good questions for a soil report',
          lines: [
            'Will vegetables grow well in this bed? What is missing?',
            'Why does this corner of the lawn stay wet?',
            'Is this slope losing soil, and how can I slow it?',
            'Should I lime this plot, and about how much?',
          ],
        },
      },
      { say: 'Do not pick a question that needs a lab and a month. Pick one a ring, a jar and a notebook can start to answer in an afternoon.' },
      { say: 'Pick one. The question decides which measurements matter, so choose the one you most want answered.' },
      {
        say: 'Now the measurements. From units one to three, here is your menu. You will not need all of them, but a good report has at least four.',
        board: {
          title: 'The measurement menu',
          lines: [
            'Site: map unit on Web Soil Survey, slope, cover',
            'Texture: feel test and a jar test',
            'Infiltration: the ring or drainage hole test',
            'pH: a kit, a meter, or a lab sample',
            'Compaction: pencil or probe push, bulk density if you can',
          ],
        },
      },
      { say: 'Match each measurement to your question and write down the tool it needs. Most cost nothing: a jar, a tin can, a ruler, a trowel, a notebook.' },
      {
        solve: {
          title: 'Sample points on a grid',
          prompt: 'Your plot is 40 feet by 30 feet. You will take a core at the corners and every 10 feet along each side and across, so points sit at 0, 10, 20, 30 and 40 feet one way and 0, 10, 20 and 30 the other. How many points is that?',
          answer: 20,
          unit: 'points',
          hints: [
            'Count the points along the long side, then along the short side, and multiply.',
            '5 points along 40 feet, and 4 across 30 feet: 5 × 4.',
          ],
          solution: 'Along 40 feet: points at 0, 10, 20, 30 and 40, so 5. Along 30 feet: 0, 10, 20 and 30, so 4. 5 × 4 = 20 points.',
          after: 'Twenty points is more than you need for one composite. A zigzag of 12 to 15 cores does the same job with less work.',
        },
      },
      {
        say: 'Next the schedule. You have four sittings, and the hard rule is: take the data in sitting two, check it in three, write in four.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1 (today): choose, plan, make a data sheet',
            'Sitting 2: take the measurements, with photos',
            'Sitting 3: check, redo what looks wrong, compare',
            'Sitting 4: write the report and show it',
          ],
        },
      },
      { say: 'Make a data sheet now: a table with a row for each measurement and columns for the date, depth, method and result. Empty is fine. It keeps you honest.' },
      {
        check: {
          ask: 'Your question is "Why does the corner of my lawn stay wet?" Which measurement would help most?',
          replies: ['A jar test for sand, silt and clay', 'The drainage hole test, in the corner and in a dry spot for comparison', 'The pH of your tap water'],
          right: 1,
          why: 'The question is about water, so test how fast water moves, and compare the corner with a spot that drains. Texture helps too, but the drainage test answers it directly.',
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan: what plot you chose, the one question your report will answer, and at least four measurements you will take. Keep it to a short paragraph.',
          starter: '',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Names a question', uses: '\\?|question|whether|why' },
            { name: 'Mentions a measurement', uses: 'texture|jar|pH|infiltrat|drain|compact|ring' },
            { name: 'Names the plot', uses: 'plot|bed|yard|garden|lawn|field|slope|park' },
          ],
          hints: [
            'Start with the plot and where it is. Then state the question in one sentence.',
            'Then list the measurements: for example texture, infiltration, pH and compaction.',
          ],
          solution: 'I chose the vegetable bed behind my house, about 600 square feet. My question is whether it needs lime, and why part of it stays wet after rain. I will look up its map unit on Web Soil Survey, test the texture by feel and with a jar, time the infiltration with a ring in the wet corner and a dry spot, and check the pH with a kit. I will also push a pencil in to check for compaction and photograph the plot each visit. I will take the data in sitting two.',
          review: 'Does the plan name a plot, ask one clear question, and choose measurements that could answer it?',
          after: 'A plan with a question and the tools to answer it. That is half of the work done.',
        },
      },
      {
        note: {
          prompt: 'Write your question in one sentence, and the single measurement you think will tell you most.',
          example: 'Why does the corner stay wet? The drainage hole test, in the corner and in a dry spot.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: a plot you can reach, one clear question, measurements matched to it, and a four-sitting schedule.' },
    ],
    recap: [
      'Choose a small plot you can return to and may dig in. For anything deeper than a trowel, call 811 first in the U.S.',
      'Write one clear question: it decides which measurements matter.',
      'A good report has at least four measurements: site and map unit, texture, infiltration, pH or compaction.',
      'Plan four sittings: plan, take data, check and improve, write and show. Make a data sheet before you dig.',
    ],
    words: [
      { term: 'plot', means: 'the patch of ground your report is about' },
      { term: 'data sheet', means: 'a table where you record each measurement with its date, depth and method' },
      { term: 'baseline', means: 'the first reading of your plot, to compare with later ones' },
      { term: 'replicate', means: 'a repeat of the same measurement to see whether the answer holds' },
      { term: '811', means: 'the U.S. number to call before digging so buried utility lines are marked' },
    ],
    homework: {
      deed: 'Choose your plot, write your question and make a data sheet',
      how: '1. Pick a small plot you can dig in and return to, and get permission if it is not yours. 2. Write one question your report will answer. 3. Choose at least four measurements and the tool for each. 4. Make a table with columns for measurement, date, depth, method and result, and leave the results blank. 5. Take a photo of the plot and sketch it with its size, slope and anything unusual, and keep it with the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ag102-14',
    title: 'Your project: take the measurements on your plot',
    minutes: 13,
    goals: [
      'Take each measurement the same careful way and record it at once',
      'Turn a timed water test into a rate you can compare',
      'Write notes that someone else could follow and repeat',
    ],
    steps: [
      {
        say: 'Today you collect the data. Take your plan, your data sheet, and a bucket. Nothing in a report is worth more than the notes you make while you work.',
        board: {
          title: 'AG 102 · Lesson 14: Taking the data',
          lines: [
            'Do the same thing the same way each time',
            'Write each number the moment you get it',
            'Note the date, depth and method beside it',
            'Take a photo at each step',
          ],
        },
      },
      { say: 'Bring a phone for photos and a ruler or tape. A photo with a ruler in it is a measurement you can check later.' },
      { say: 'Why write at once? Memory lies. By the evening you will remember "about ten minutes," and the real number was fourteen.' },
      {
        say: 'Start with the site. Photograph the whole plot, mark the slope with a level or phone app, and note what covers the ground.',
        board: {
          title: 'Site notes to take first',
          lines: [
            'Date, weather, and whether it rained in the last 2 days',
            'Slope: uphill, downhill, and where water goes',
            'Cover: bare, grass, mulch, crops',
            'Anything odd: a pile, a drain, an old fire spot',
          ],
        },
      },
      { say: 'The rain note matters. A soil right after rain tests differently from a dry one for texture feel, infiltration and compaction.' },
      {
        say: 'Then the digging. Dig one hole about 12 inches deep and photograph the wall. Note each layer’s color, thickness and how it feels.',
        board: {
          title: 'Reading the hole',
          lines: [
            'Measure the depth of the dark topsoil in inches',
            'Note the color and feel of each layer',
            'Look for roots, worms and where roots stop',
            'Note a hard layer, or grey and orange streaks',
            'Photograph with a ruler beside the wall',
          ],
        },
      },
      {
        lab: {
          title: 'Recording a measurement properly',
          at: 1,
          intro: 'Come to the soil pit. Bram dug a test hole and has a field notebook. You will take readings and record each as you would for your own plot.',
          steps: [
            {
              do: 'Measure the topsoil depth with a ruler',
              see: 'The dark layer runs from the surface down to 7 inches, then changes to a paler, firmer layer.',
            },
            {
              do: 'Feel the soil at 4 inches and at 10 inches',
              see: 'At 4 inches it is crumbly and makes no ribbon. At 10 inches it forms a ribbon about 1.5 inches long and is stickier.',
            },
            {
              do: 'Push a pencil into the ground in three places',
              see: 'It goes in about 5 inches at the first spot, 4 at the second and only 1 inch at the third, which is a worn footpath.',
            },
            {
              do: 'Choose how to write it down',
              ask: 'Which notebook entry is the best record?',
              replies: ['Soil is okay.', 'Oct 3, dry 2 days: topsoil 7 in; ribbon 0 at 4 in, 1.5 in at 10; pencil 5, 4, 1 (path)', 'Topsoil is deep and the soil is good.'],
              right: 1,
              why: 'It has the date, the conditions, numbers with units, the depths, and a note about the odd spot. Someone else could repeat it. The others record only an opinion.',
            },
          ],
          record: 'In your own words: what makes a field note good enough for someone else to repeat your work?',
          after: 'Numbers, units, depths, conditions. That is a note a professional would sign.',
        },
      },
      {
        say: 'Now infiltration. Press your can ring in about two inches, fill it with an inch of water, and let it soak away. Then fill and time again.',
        board: {
          title: 'Turning a timing into a rate',
          lines: [
            'First fill wets the soil. Do not time it.',
            'Second fill: 1 inch of water, time how long it takes',
            'Rate in inches per hour = 60 ÷ minutes taken',
            'Example: 12 minutes → 60 ÷ 12 = 5 inches per hour',
            'Test two or three spots and write each one down',
          ],
        },
      },
      {
        solve: {
          title: 'Infiltration rate',
          prompt: 'On the second fill, one inch of water took 15 minutes to soak in. What is the infiltration rate in inches per hour?',
          answer: 4,
          unit: 'inches per hour',
          hints: [
            'There are 60 minutes in an hour. How many 15-minute periods fit?',
            '60 ÷ 15.',
          ],
          solution: 'Rate = 60 ÷ 15 minutes = 4 inches per hour. One inch every 15 minutes means four inches in an hour.',
          after: 'Four inches an hour is a fine rate for a garden. Now you can compare this spot with any other.',
        },
      },
      { say: 'Use the same can ring, the same cup of water and the same watch at every spot, so that the spots can be compared fairly.' },
      { say: 'Then the jar and the feel test from lesson five. Take your sample as you learned: a zigzag, a plastic bucket, the same depth.' },
      {
        check: {
          ask: 'You time the first fill at 40 minutes and the second at 25. Which do you record as the infiltration time?',
          replies: ['The first, because it is longer and safer', 'The second, because the first fill only wetted the soil', 'The average of the two'],
          right: 1,
          why: 'The first fill wets dry soil and is not the true rate. The second fill tells you how the soil behaves once it is wet, which is what plants meet.',
        },
      },
      {
        say: 'For pH, use the kit as directed or take a sample for your state’s lab. With a kit, note its brand and the date, and read the color in good light.',
      },
      { say: 'Do not let a single reading decide anything. Take pH from two spots, so you can see whether the plot is even or varies.' },
      {
        check: {
          ask: 'Why take a pH sample from two spots on the plot?',
          replies: ['One spot is always wrong', 'To see whether the plot is even, or differs from place to place', 'To use up the test kit'],
          right: 1,
          why: 'Two readings that agree suggest an even plot. Two that differ tell you that the plot has more than one story, and you should note it in the report.',
        },
      },
      {
        note: {
          prompt: 'Describe one thing that went differently from your plan today, and what you did about it.',
          example: 'The ring would not go in at the path, so I tapped it with a block and added a note that it was hard to place.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: same method every time, record at once with units and depth, and treat a surprise as a thing to write down.' },
    ],
    recap: [
      'Record every number the moment you get it, with the date, depth, method and the weather of the last two days.',
      'Never time the first fill of an infiltration test. Time the second; the rate is 60 ÷ minutes in inches per hour.',
      'Describe the hole: topsoil depth, each layer’s color and feel, roots, hard layers, and take a photo with a ruler.',
      'Test pH in two spots and note the kit and the date. A single reading does not decide anything.',
    ],
    words: [
      { term: 'field note', means: 'a written record made at the time of a measurement, with its date and conditions' },
      { term: 'infiltration rate', means: 'how fast water enters the soil, in inches per hour' },
      { term: 'depth of topsoil', means: 'how far the dark top layer reaches before the lighter layer begins' },
      { term: 'conditions', means: 'the weather, moisture and other things that may affect a reading' },
      { term: 'reading', means: 'one recorded measurement' },
    ],
    homework: {
      deed: 'Take at least four measurements on your plot and record them',
      how: '1. Fill in the site notes on your data sheet: date, weather, slope and cover, with a photo. 2. Dig one hole about 12 inches deep, measure the topsoil depth and describe each layer. 3. Run the infiltration ring test in two spots, timing the second fill (use a ring with its edges made safe, as in lesson 7). 4. Take a sample, do the feel test and set up a jar test. 5. Test pH with a kit in two spots (follow the kit’s safety directions), or collect a sample for your state lab. Write every number in your data sheet as you go.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ag102-15',
    title: 'Your project: check your data and improve it',
    minutes: 12,
    goals: [
      'Run simple sanity checks on your own numbers',
      'Spot an outlier and decide whether to redo it or explain it',
      'Compare your findings with the Web Soil Survey and say what you are unsure of',
    ],
    steps: [
      {
        say: 'You have data. Now do what every good scientist does: try to prove yourself wrong. A report you have checked is worth far more than one you have not.',
        board: {
          title: 'AG 102 · Lesson 15: Check and improve',
          lines: [
            'Check 1: do the numbers make sense?',
            'Check 2: do repeat readings agree?',
            'Check 3: does it match an outside source?',
            'Then redo what is weak, and say what is unsure',
          ],
        },
      },
      { say: 'Ask yourself at each number: would I bet a friend’s garden on this? If not, repeat it, or say in the report how unsure it is.' },
      { say: 'This lesson is not about perfect data. It is about knowing how good yours is, and saying so honestly in the report.' },
      {
        say: 'Check one: sanity. Some numbers have rules. If they break the rule, something is wrong before you even look at the soil.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Sand + silt + clay = 100%',
            'pH between 3 and 10 for ordinary soil',
            'Bulk density between about 0.8 and 1.8 g/cm³',
            'Topsoil depth is less than the hole depth',
            'Units written on every number',
          ],
        },
      },
      {
        check: {
          ask: 'Your jar gives 45% sand, 35% silt and 30% clay. What do you do?',
          replies: ['Report it; the jar must be right', 'Notice they add to 110, so recheck the layer heights before you report', 'Drop the clay number'],
          right: 1,
          why: 'The three must add to 100. A total of 110 means a measuring mistake, probably layers read at the wrong height. Fix it before it goes in a report.',
        },
      },
      {
        say: 'Check two: replicates. Measure the same thing more than once and look at the spread. A wide spread means the measurement, or the plot, varies.',
        board: {
          title: 'Replicates and outliers',
          lines: [
            'Three timings: 9, 10 and 11 minutes. Tight. Good.',
            'Three timings: 9, 10 and 25 minutes. Something is odd.',
            'Odd one out = outlier. Look for a reason.',
            'Reason found: note it, maybe redo. No reason: keep it.',
            'Never delete a number just because you dislike it',
          ],
        },
      },
      {
        solve: {
          title: 'Average of replicates',
          prompt: 'Three second-fill timings for one inch of water were 9, 10 and 11 minutes. What is the mean time in minutes?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Add the three times, then divide by three.',
            '(9 + 10 + 11) ÷ 3.',
          ],
          solution: '9 + 10 + 11 = 30. 30 ÷ 3 = 10 minutes. Then the rate is 60 ÷ 10 = 6 inches an hour.',
          after: 'Ten minutes, six inches an hour. Because the three agree closely, you can trust the mean.',
        },
      },
      {
        check: {
          ask: 'Your three timings are 9, 10 and 25 minutes. You remember the 25-minute spot was where a root crossed the ring. What now?',
          replies: ['Delete it, and report only 9 and 10', 'Report all three, note the root, and redo that spot with the ring moved', 'Take the average of all three and say nothing'],
          right: 1,
          why: 'You have a reason, so you note it and repeat the test. Silently deleting data is bad practice, and an average that hides the outlier is misleading.',
        },
      },
      {
        say: 'Check three: an outside source. Compare your plot with Web Soil Survey, and with a lab pH if you sent one, to see whether your findings fit.',
        board: {
          title: 'Comparing with outside sources',
          lines: [
            'Survey says silt loam, drained well? Your jar agrees?',
            'Kit reads 6.5, lab reads 6.9: within 0.5, close',
            'Big gap? Recheck the method, then say why',
            'Agreement builds trust. Disagreement is a clue.',
          ],
        },
      },
      { say: 'If your lab pH and your kit disagree by a tenth or two, that is normal. A kit has a coarse color scale, so trust the lab for the exact figure.' },
      { say: 'A mismatch is not a failure. The survey is broad and your plot is small, so you may have found a patch the map cannot see. Say so.' },
      {
        lab: {
          title: 'A quick growing test',
          at: 2,
          intro: 'Come to the seed trays. Zuri set up a test: radish seeds in potting mix and in soil from a garden, ten seeds each. Count the sprouts.',
          steps: [
            {
              do: 'Count the sprouts in the potting mix tray',
              see: 'Nine of ten seeds sprouted, and the seedlings are green and upright.',
            },
            {
              do: 'Count the sprouts in the garden soil tray',
              see: 'Six of ten seeds sprouted. The soil has a crust, and the seedlings are smaller and paler.',
            },
            {
              do: 'Check the labels and notes',
              see: 'Both trays had the same seed, water and light. The garden soil was packed down before planting.',
            },
            {
              do: 'Read the result',
              ask: 'What can you honestly say from this test?',
              replies: ['The garden soil is poisoned', 'Packed, crusted soil gave fewer sprouts; a retest with looser soil would tell more', 'Radishes cannot grow in garden soil'],
              right: 1,
              why: 'The test shows a difference but cannot say why. Crusting and packing were involved. An honest conclusion says what was seen and what would test the cause.',
            },
          ],
          record: 'In your own words: what is one thing the test showed, and one thing it could not show?',
          after: 'Good science says what was seen and what is unknown. A growing test is cheap and anyone can do it.',
        },
      },
      { say: 'You can do it too: ten seeds in your soil, ten in potting mix, same water and light. It proves little alone, but it adds a line to your report.' },
      { say: 'Do these checks on your own data before you show it to anyone. It is far better to find the slip yourself than for a reader to find it.' },
      {
        say: 'Last, write down what you are unsure of. Every real report has a limits line, and it makes the rest more believable.',
        board: {
          title: 'Say what you are unsure of',
          lines: [
            'One sampling date, one season',
            'A kit, not a lab, for pH',
            'Only a few spots on the plot',
            'A survey map is broad; yours is a small patch',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to report an odd measurement with a note than to delete it?',
          look: ['outlier', 'reason', 'delete', 'honest', 'redo'],
          model: 'An odd reading may point to a real patch in the plot or a mistake I can fix. If I delete it silently, my report looks cleaner but is less honest, and I lose the clue. I note it and redo the test if I can.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: check that numbers make sense, repeat the ones that matter, compare with an outside source, and write down your doubts.' },
    ],
    recap: [
      'Sanity-check: sand + silt + clay = 100, pH between about 3 and 10, bulk density about 0.8 to 1.8, units on every number.',
      'Repeat key measurements. A wide spread means a mistake or a varied plot. Look for a reason, note it, and redo it if you can.',
      'Never delete an odd number silently. Compare your plot with Web Soil Survey and any lab result.',
      'Write a limits line: one date, a kit not a lab, few spots, a broad survey map. Honesty makes a report believable.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test of whether a number can possibly be right' },
      { term: 'outlier', means: 'a reading far from the others that needs an explanation' },
      { term: 'mean', means: 'the average, the sum of the readings divided by how many there are' },
      { term: 'spread', means: 'how far apart repeated readings are' },
      { term: 'limits line', means: 'a sentence in a report saying what the work could not show' },
    ],
    homework: {
      deed: 'Check your plot data and repeat anything that looks off',
      how: '1. Look at your data sheet. Check that sand, silt and clay add to 100 and that every number has units. 2. Repeat the infiltration test in one spot twice more and work out the mean and the spread. 3. Look up your plot’s map unit on Web Soil Survey and compare its texture and drainage with yours. 4. Optional: plant ten radish seeds in your soil and ten in potting mix and count sprouts after a week. 5. Write three sentences on what agreed, what did not, and what you are unsure of.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ag102-16',
    title: 'Your project: write, show and use your soil report',
    minutes: 13,
    goals: [
      'Write a clear one-page soil report with results, meaning, advice and limits',
      'Put the project on a résumé or in a portfolio in one strong line',
      'Say what to learn next and where this work leads',
    ],
    steps: [
      {
        say: 'Last lesson of the course. You have a plan, data and checks. Now you tell the story, so that someone who was not there can use what you found.',
        board: {
          title: 'AG 102 · Lesson 16: Finish and show',
          lines: [
            'The report: one to two pages, plain words',
            'Then: how to put it on a résumé or portfolio',
            'And: say it in an interview in 30 seconds',
            'Then: what to learn next',
          ],
        },
      },
      { say: 'A report is not a diary of what you did. It is an answer. The reader wants the question, what you found, what it means and what to do.' },
      {
        say: 'Here is a layout that works for any plot. Follow it and your report will look like the ones professionals hand to clients.',
        board: {
          title: 'One-page soil report layout',
          lines: [
            'Title, your name, date, and the plot with a photo',
            'Question: one sentence',
            'Results: a small table with units and methods',
            'What it means: three or four plain sentences',
            'Advice and limits: two or three steps; what you are unsure of',
          ],
        },
      },
      { say: 'Put the table of results near the top. People look at numbers first, so make them easy to find: measurement, result with units, and method.' },
      {
        check: {
          ask: 'Which "What it means" sentence is best for a report on a wet lawn corner?',
          replies: ['The infiltration test was done with a ring.', 'The corner soaks 0.5 inch an hour, the lawn 4, so it drains slowly and stays wet.', 'Soil science is a very interesting subject.'],
          right: 1,
          why: 'It uses your numbers, compares the two spots and states the result in plain words. The first describes the method, and the third says nothing about the plot.',
        },
      },
      {
        say: 'The advice must match the data. If infiltration was slow, advise compost, raised beds or drainage. If pH was low, advise a test and then lime.',
        board: {
          title: 'Advice that follows from the data',
          lines: [
            'Slow drainage → raised bed, compost, no sand in clay',
            'Low pH → send a lab sample first, then lime by its rate',
            'Compacted → keep off when wet, add organic matter',
            'Bare slope → cover, mulch, cover crop',
            'Old house or road → test for lead before food crops',
          ],
        },
      },
      { say: 'Keep the limits line. "One sampling in spring, pH by kit, six spots" tells the reader exactly how far to trust the findings.' },
      {
        code: {
          title: 'The "what it means" paragraph',
          kind: 'write',
          prompt: 'Write the "What it means and what to do" part of your report: at least two of your findings in plain words, two pieces of advice, and one limit. Invent plausible numbers if your data is not yet in.',
          starter: '',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'Four to ten sentences', sentences: [4, 10] },
            { name: 'Uses at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
            { name: 'Gives advice', uses: 'should|recommend|suggest|advise|add|test|cover|mulch|compost' },
            { name: 'States a limit', uses: 'limit|unsure|only|one sampling|cannot|not sure|kit' },
          ],
          hints: [
            'State two findings with numbers and units, then say what they mean for plants or water.',
            'Give two steps, and end with one sentence about what the report cannot show.',
          ],
          solution: 'My plot is a silt loam with a topsoil 7 inches deep. Water soaks in at 4 inches an hour in the lawn but only 0.5 inch an hour in the wet corner, so the corner drains slowly and is probably compacted. The pH is 5.8 by kit, a little acid for most vegetables. I suggest adding compost to the corner and keeping off it when wet. I also recommend sending a sample to a lab before I add any lime. These results are limited: I sampled once in spring, used a kit for pH, and tested only six spots.',
          review: 'Does it state findings with numbers and units, give advice that follows from them, and include an honest limit?',
          after: 'Findings, meaning, advice and a limit. That paragraph is the heart of a soil report.',
        },
      },
      {
        say: 'Now show it. A project nobody sees is wasted. Here is how to name this work for an employer, in one line a person can read in five seconds.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: Tested, Mapped, Measured, Wrote',
            'Say what and how much: 4 measurements, 6 spots',
            'Say the result or use: advised compost and a lab test',
            'Weak: Did a soil project for class',
            'Strong: Measured soil on a 600 sq ft plot; advised compost',
          ],
        },
      },
      { say: 'Put the full report in a portfolio: a folder or a page with the report, the photos and the data sheet. An employer likes to see the raw numbers.' },
      {
        check: {
          ask: 'Which is the strongest résumé line for this project?',
          replies: ['Interested in soil', 'Completed a project in soil science', 'Measured texture, infiltration and pH on a 600 sq ft plot; advised compost', 'Dug in the dirt'],
          right: 2,
          why: 'It starts with a verb, says what was measured and how big the plot was, names the result and gives the advice. The others say nothing a reader can check.',
        },
      },
      {
        say: 'In an interview, say it in about thirty seconds: the question, what you did, what you found, and what you learned. Practice it aloud once.',
        board: {
          title: 'Thirty seconds in an interview',
          lines: [
            'The question: why a corner of my lawn stayed wet',
            'What I did: texture, infiltration, pH, and a survey lookup',
            'What I found: it drains eight times slower than the lawn',
            'What I learned: check the data twice, say what I do not know',
          ],
        },
      },
      {
        say: 'What next? You have the base. The next steps go deeper: Plant Science, then Soil Fertility and Plant Nutrition, where you will read a full lab report.',
      },
      {
        say: 'Outside the game, try a local conservation district or extension office. Many welcome volunteers and run programs such as Master Gardener.',
      },
      {
        explain: {
          ask: 'In your own words: describe your project in thirty seconds as if answering "tell me about a project you have done."',
          look: ['question', 'measured', 'found', 'learned', 'soil'],
          model: 'I wanted to know why part of my lawn stayed wet. I tested texture, timed how fast water soaks in at two spots, checked pH and looked up the plot on the soil survey. I found the wet corner drains far slower, and I advised compost and a lab test. I also learned to check my numbers twice.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: a report is an answer, advice must follow from data, say your limits, and describe the work in one verb-led line. Well done.' },
    ],
    recap: [
      'A soil report: title and plot, one question, a results table with units and methods, what it means, advice, and limits.',
      'Advice must follow from the data: slow drainage, low pH, compaction or a bare slope each point to different steps.',
      'A strong résumé line starts with a verb and names what you measured, how much, and the advice you gave.',
      'Keep a portfolio with the report, photos and data sheet. Next: AG 103, then CROP 202, and a local conservation district or extension office.',
    ],
    words: [
      { term: 'soil report', means: 'a short document giving a plot’s soil measurements, what they mean and what to do' },
      { term: 'portfolio', means: 'a collection of your work, with photos and data, that you can show an employer' },
      { term: 'résumé line', means: 'a one-sentence description of work you have done, starting with a verb' },
      { term: 'conservation district', means: 'a local U.S. agency that helps landowners protect soil and water' },
      { term: 'Master Gardener', means: 'a volunteer training program run by state extension offices' },
    ],
    homework: {
      deed: 'Finish your soil report and show it to one real person',
      how: '1. Write the report on one or two pages: title and photo, your question, a results table with units and methods, what it means, your advice and a limits line. 2. Write one résumé line for it, starting with a verb. 3. Put the report, the data sheet and your photos in one folder, on paper or on your computer. 4. Show the report to a real person, such as a family member, a gardener, or an extension office, and ask what was unclear. 5. Write down one change you would make and one thing you want to learn next.',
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
  {
    ask: 'A jar test settles to 12.0 cm of soil. The bottom sand layer is 3.6 cm. What percent of the soil is sand?',
    replies: ['15%', '30%', '36%', '70%'],
    right: 1,
    why: 'Percent sand is the sand layer over the total: 3.6 ÷ 12.0 = 0.30, which is 30%. Remember to check that all three layers add up to 100.',
  },
  {
    ask: 'A 100 cm³ core weighs 150 g as dug and 125 g after drying in an oven. What is its bulk density?',
    replies: ['1.50 g/cm³', '0.80 g/cm³', '1.65 g/cm³', '1.25 g/cm³'],
    right: 3,
    why: 'Bulk density uses the dry mass: 125 ÷ 100 = 1.25 g/cm³. Using the wet weight would give 1.50, which wrongly counts the water.',
  },
  {
    ask: 'A lab recommends 3 tons of lime per acre. Your garden is 400 square feet (an acre is 43,560). About how much lime does it need?',
    replies: ['28 pounds', '110 pounds', '55 pounds', '550 pounds'],
    right: 2,
    why: '3 tons is 6,000 pounds per acre. The garden is 400 ÷ 43,560 of an acre, so 6,000 × 0.0092 is about 55 pounds.',
  },
  {
    ask: 'A property has a sandy rise, a wet low corner and an old burn pile. How should you sample it for a lab?',
    replies: ['One sample for each of the three areas, each from many mixed cores', 'One mixed sample for the whole property to save money', 'One deep core from the middle', 'Only the burn pile, since it is the worst'],
    right: 0,
    why: 'Areas that differ in soil or history need their own samples, each a composite of many cores. One mixed sample describes none of them.',
  },
  {
    ask: 'Web Soil Survey rates one map unit "very limited" for septic because of seasonal wetness. A buyer asks what that means for his plan.',
    replies: ['Nothing; the rating is only a color', 'That area is a poor bet for septic, and a licensed professional must still test any spot he chooses', 'A septic field is forbidden everywhere on the property', 'The soil is contaminated'],
    right: 1,
    why: 'The rating is a screen: wet soil handles septic poorly. It is not a ban or a guarantee, so a licensed professional must evaluate the actual site.',
  },
  {
    ask: 'A builder lays a silt fence and plans to leave the soil uphill bare for a month. What is the best correction?',
    replies: ['Lay a second silt fence below the first', 'Bury the fence deeper', 'Do nothing; fences prevent erosion', 'Seed and mulch the bare ground quickly, since cover stops erosion and the fence only catches sediment'],
    right: 3,
    why: 'A silt fence is sediment control, a backup that catches soil already moving. Cover is erosion control and keeps the soil from moving in the first place.',
  },
  {
    ask: 'In the drainage hole test, the second fill drops 3 inches in an hour. What does that say about the spot?',
    replies: ['Drainage is fine for most gardens', 'Drainage is very poor', 'The test is wasted, since the first fill was not timed', 'The soil is compacted'],
    right: 0,
    why: 'Roughly one to six inches an hour is fine for most gardens, so 3 inches an hour is good. You time the second fill because the first only wets the soil.',
  },
  {
    ask: 'A client with a 1950s house wants vegetable beds in her yard. What is the right advice about lead?',
    replies: ['The soil looks healthy, so it is safe', 'Never grow food anywhere near a house', 'You cannot tell by looking, so send a soil sample to a lab before growing food', 'Add lime and the lead will go away'],
    right: 2,
    why: 'Lead cannot be seen, and it stays in soil near older homes and roads. A lab test says how much is there. Lime does not remove lead.',
  },
  {
    ask: 'Your three infiltration timings for one inch are 9, 10 and 25 minutes. You see no reason for the 25. What is the best next step?',
    replies: ['Delete the 25 and report 9 and 10 only', 'Repeat the test at that spot and report all the readings with a note about the odd one', 'Report an average of 15 and say nothing else', 'Change the 25 to 11 so it fits'],
    right: 1,
    why: 'An outlier without an obvious cause should be repeated and reported, not deleted or hidden. Quietly changing a number is dishonest.',
  },
  {
    ask: 'Which is the strongest sentence for the advice part of a soil report on a plot that drains at half an inch an hour?',
    replies: ['The soil is bad.', 'More tests are always good.', 'Soil is very complicated.', 'Drainage is slow, so build a raised bed filled with topsoil and compost, and do not mix sand into the clay.'],
    right: 3,
    why: 'Good advice follows from the data: slow drainage points to a raised bed and compost. It is specific, and it warns against the sand-in-clay mistake.',
  },
];
