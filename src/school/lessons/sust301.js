// SUST 301 — Water, Climate & Conservation. Professor Kekoa Alapai, the Hayloft in the
// Great Barn (Greenmantle). Watersheds, runoff and water quality; conservation practices
// (buffers, terraces, waterways); agriculture and climate (emissions and carbon); and a
// conservation plan for a real farm. U.S. practice (NRCS, EPA). Stations: 0 the
// demonstration table, 1 the farm map, 2 the watershed model; Leilani the extension
// educator. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sust301-1',
    title: 'Watersheds, runoff and water quality',
    minutes: 13,
    goals: [
      'Explain what a watershed is and how rain on a field reaches a stream',
      'Name what runoff carries and how extra nutrients harm water downstream',
      'Work out how much water a rainstorm sends off a field',
    ],
    steps: [
      {
        say: 'Welcome to the Hayloft. I am Professor Alapai. Before I was a professor, I was the person farmers phoned when a creek ran brown.',
        board: {
          title: 'SUST 301 · Lesson 1: Watersheds and water quality',
          lines: [
            'What a watershed is',
            'What runoff carries',
            'Why it matters downstream',
            'How much water a storm moves',
          ],
        },
      },
      { say: 'Picture a raindrop landing on a cornfield. It can do only three things: soak in, evaporate, or run off across the surface.' },
      { say: 'Soaking in is usually good. Water that runs off is the one that carries things with it. That is where water quality problems begin.' },
      {
        say: 'Now widen the view. Every drop that runs off goes downhill. Where it all ends up depends on the shape of the land.',
        board: {
          title: 'The watershed',
          lines: [
            'Watershed: all the land that drains to one point',
            'A ridge is the edge; a stream is the middle',
            'Big ones hold small ones: creek, river, bay',
            'Everyone upstream shares water with everyone below',
          ],
        },
      },
      { say: 'A watershed is the land that drains to one place, like a creek or a lake. Draw the ridge lines and you have drawn its border.' },
      { say: 'So a farmer upstream and a town downstream are in the same watershed. What one does to the land, the other drinks.' },
      {
        lab: {
          title: 'Rain on the watershed model',
          at: 2,
          intro: 'Come to the watershed model. Leilani set it up this morning. Watch what the rain does to bare ground and to grass.',
          steps: [
            {
              do: 'Tilt the model and look at the lines',
              see: 'The model has two ridges and a valley, with one narrow stream along the bottom. Leilani traces the ridges: everything inside them drains to that stream.',
            },
            {
              do: 'Sprinkle rain on the bare-soil slope',
              see: 'Water beads, then runs in thin sheets. Within seconds it is brown with soil, and a little fan of mud builds where it reaches the stream.',
            },
            {
              do: 'Sprinkle the same rain on the grassy slope',
              ask: 'How does the water behave on the grass?',
              replies: ['Runs faster and clearer', 'Slower and clearer, with much of it soaking in', 'It runs the same as on bare soil'],
              right: 1,
              why: 'Plant cover and roots slow the water and open the soil, so more soaks in and less carries soil. Bare ground sheds water fast.',
            },
            {
              do: 'Drop blue dye on a field at the top, then rain on it',
              ask: 'Where will the blue show up?',
              replies: ['Only on that field', 'In the stream at the bottom', 'Nowhere, because the dye soaks away'],
              right: 1,
              why: 'Anything on the land that dissolves or rides on the water can end up in the one stream. The dye stands in for fertilizer or manure.',
            },
          ],
          record: 'In your own words: why does a farmer upstream affect a town downstream?',
          after: 'That is the whole idea of a watershed in one tray: what goes on the land is what reaches the water.',
        },
      },
      {
        say: 'So what is in runoff? Four things to know. Each one hurts water in its own way.',
        board: {
          title: 'What runoff carries',
          lines: [
            'Sediment: soil that clouds water and buries stream beds',
            'Nutrients: nitrogen and phosphorus from fertilizer, manure',
            'Pathogens: germs from manure',
            'Pesticides: carried dissolved or on soil',
          ],
        },
      },
      { say: 'Phosphorus mostly rides on soil particles, so when soil washes away, phosphorus goes with it. Stopping erosion stops much of it.' },
      { say: 'Nitrogen is different. Nitrate dissolves, so it can leave with runoff and also soak down through the soil, sometimes into a drainage tile.' },
      {
        check: {
          ask: 'A field loses lots of soil in a storm, and the creek turns muddy brown. Which nutrient is most likely riding along on that soil?',
          replies: ['Nitrate', 'Phosphorus', 'Carbon dioxide', 'Chloride'],
          right: 1,
          why: 'Phosphorus clings to soil particles, so erosion carries it off. Nitrate is dissolved and moves more with water than with mud.',
        },
      },
      {
        say: 'Why do nutrients matter in a stream? Too much of them feeds algae. That is called eutrophication.',
        board: {
          title: 'Too many nutrients: eutrophication',
          lines: [
            '1. Nutrients reach the water',
            '2. Algae boom (a bloom)',
            '3. Algae die and bacteria eat them, using up oxygen',
            '4. Low oxygen (hypoxia): fish cannot live there',
            'Example: the Gulf of Mexico’s seasonal dead zone',
          ],
        },
      },
      { say: 'The Gulf’s dead zone is fed by nutrients from the whole Mississippi River basin. A field in Iowa is part of a story that ends in Louisiana.' },
      { say: 'Nitrate also matters in drinking water. The U.S. EPA limit is 10 milligrams per liter, measured as nitrogen. Above that, infants are at risk.' },
      {
        say: 'One more word. Under the Clean Water Act, a factory pipe is a point source and needs a permit. Runoff from fields is nonpoint.',
        board: {
          title: 'Point and nonpoint sources',
          lines: [
            'Point source: one pipe, one place — permitted',
            'Nonpoint: spread over land, rain-driven',
            'Most farm runoff is nonpoint',
            'So fixes are mostly voluntary, often cost-shared',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a nonpoint source of pollution?',
          replies: ['A wastewater plant’s outfall pipe', 'Rain washing fertilizer off many fields into a creek', 'A factory drain permitted by the state'],
          right: 1,
          why: 'Nonpoint pollution comes from many places over the land, with no single pipe. Farm runoff is the classic example.',
        },
      },
      {
        say: 'Now numbers. One inch of rain on one acre is about 27,154 gallons of water. Memorize that, or keep it on the board.',
        board: {
          title: 'How much water falls',
          lines: [
            '1 acre × 1 inch of rain ≈ 27,154 gallons',
            'Runoff = acres × inches × 27,154 × share that runs off',
            'Example: 10 acres, 1 inch, half runs off',
            '10 × 27,154 × 0.5 = 135,770 gallons',
          ],
        },
      },
      {
        solve: {
          title: 'A storm on one field',
          prompt: 'A 20-acre field gets 1 inch of rain. About 30% of it runs off. Use 27,154 gallons per acre-inch. How many gallons run off the field?',
          answer: 162924,
          tolerance: 800,
          unit: 'gallons',
          accept: ['162,924', '163000'],
          hints: [
            'First find all the water that fell: 20 acres × 27,154 gallons.',
            'That is 543,080 gallons. Now take 30% of it.',
          ],
          solution: 'Rain that fell: 20 × 27,154 = 543,080 gallons. Share that runs off: 0.30 × 543,080 = 162,924 gallons.',
          after: 'More than 160,000 gallons from one storm on one field. Practices that cut that share are the subject of the next lesson.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A neighbor says, “The creek is not my problem; it is not on my land.” Explain why it still is his business.',
          look: ['watershed', 'runoff', 'downstream', 'nutrients'],
          model: 'Rain on his field runs off downhill and carries soil, nutrients and other things into the creek. Everyone in the same watershed shares that water, so what leaves his land affects people and wildlife downstream.',
        },
      },
    ],
    recap: [
      'A watershed is all the land that drains to one point; what runs off any field in it can reach the same water.',
      'Runoff carries sediment, nutrients, pathogens and pesticides. Phosphorus rides on soil; nitrate dissolves.',
      'Extra nutrients feed algae, and the decay drains oxygen. Farm runoff is nonpoint pollution, so fixes are mostly voluntary.',
      'One acre-inch of rain is about 27,154 gallons. Multiply by acres and the share that runs off.',
    ],
    words: [
      { term: 'watershed', means: 'all the land that drains to a single stream, lake or outlet' },
      { term: 'runoff', means: 'rain or melt that flows over the land instead of soaking in' },
      { term: 'sediment', means: 'soil and particles carried by water' },
      { term: 'eutrophication', means: 'a water body overfed with nutrients, causing algae blooms and low oxygen' },
      { term: 'hypoxia', means: 'very low oxygen in water' },
      { term: 'point source', means: 'pollution from one identifiable place, such as a pipe' },
      { term: 'nonpoint source', means: 'pollution from many diffuse places, such as runoff from land' },
    ],
    homework: {
      deed: 'Find your watershed and name the water your own street drains to',
      how: 'Search “Surf Your Watershed” or the EPA’s “How’s My Waterway” and enter your address. Write down your watershed’s name and one stream or lake it feeds, and whether that water body is listed as impaired.',
      link: 'https://mywaterway.epa.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sust301-2',
    title: 'Conservation practices: buffers, terraces, waterways',
    minutes: 13,
    goals: [
      'Match a conservation practice to the problem it solves',
      'Say how buffers, terraces and waterways each change the way water moves',
      'Work out how much land a buffer strip takes out of production',
    ],
    steps: [
      {
        say: 'Last time you saw how water carries soil and nutrients. Now the good news: farmers have well-tested ways to slow it down.',
        board: {
          title: 'SUST 301 · Lesson 2: Conservation practices',
          lines: [
            'Match practice to problem',
            'Buffers, terraces, waterways',
            'What each one does to water',
            'What a buffer costs in land',
          ],
        },
      },
      { say: 'The trick is fit. A practice that works on a steep slope may be pointless on flat ground. Diagnose first, then pick.' },
      {
        say: 'Start at the creek. A buffer is a strip of permanent vegetation between a field and the water.',
        board: {
          title: 'Buffers',
          lines: [
            'Grass filter strip: slows and filters sheet runoff',
            'Riparian forest buffer: trees and shrubs along a stream',
            'Roots hold the bank; shade keeps water cooler',
            'Works best on water that spreads out, not on a gully',
          ],
        },
      },
      { say: 'A buffer does three jobs. It slows water so soil drops out, it soaks some of it in, and its roots take up nutrients.' },
      { say: 'But it only works on water that moves in a thin sheet. Once runoff gathers into a channel, it rushes through a buffer like a hose.' },
      {
        say: 'That brings us to the gully. When water concentrates in a low line across a field, it cuts a channel that deepens every storm.',
        board: {
          title: 'Grassed waterway',
          lines: [
            'A shaped, wide, shallow channel seeded to grass',
            'Carries concentrated water off the field safely',
            'The grass holds the soil; no gully can form',
            'Machines can still cross it',
          ],
        },
      },
      {
        check: {
          ask: 'After each heavy rain a deep ditch cuts down the low line of a field. Which practice fits best?',
          replies: ['A grass filter strip at the field’s edge', 'A grassed waterway shaped along that low line', 'A rain barrel at the house'],
          right: 1,
          why: 'The water is concentrated, so it needs a channel that handles it: a shaped, grassed waterway. A filter strip handles sheet flow.',
        },
      },
      {
        say: 'Next, steep ground. The longer and steeper a slope, the faster water runs and the more soil it takes.',
        board: {
          title: 'Working with slope',
          lines: [
            'Contour farming: plant across the slope, not down it',
            'Terrace: an earthen ridge and channel across a slope',
            'It cuts the slope into shorter, gentler runs',
            'Water is slowed and led off the side',
          ],
        },
      },
      { say: 'Rows planted straight downhill are channels for water. Rows across the slope are tiny dams. Terraces are bigger, built versions of that idea.' },
      {
        lab: {
          title: 'Matching practices to the farm map',
          at: 1,
          intro: 'Step over to the farm map. Leilani has marked four trouble spots on one real-style farm. Choose a practice for each.',
          steps: [
            {
              do: 'Look at Field A on the map',
              ask: 'Field A has long rows running straight down a steep slope, and soil is washing off the bottom. What fits?',
              replies: ['Contour farming or terraces', 'A grass filter strip at the top', 'Deeper tillage'],
              right: 0,
              why: 'The slope is long and steep, so shorten it: plant across it or build terraces. A strip at the top does nothing for water that starts mid-slope.',
            },
            {
              do: 'Look at the low line through Field B',
              ask: 'A map line shows water gathering in the middle of Field B and cutting a gully. What fits?',
              replies: ['A grassed waterway', 'A riparian forest buffer', 'More fertilizer'],
              right: 0,
              why: 'Concentrated flow in the middle of a field calls for a shaped, grassed channel. Planting trees at the creek will not stop a gully upstream.',
            },
            {
              do: 'Look at the creek bank by the pasture',
              ask: 'Cattle walk to the water, and the bank is bare and eroding. What helps most?',
              replies: ['Terraces on the pasture', 'Fence the animals off the bank and plant a buffer', 'Deeper tillage'],
              right: 1,
              why: 'Cattle in the stream break the bank and drop manure right in the water. Fencing them out and planting a buffer protects both.',
            },
            {
              do: 'Look at the flat field beside the creek',
              ask: 'Field C is flat, with sheet runoff drifting toward the creek. What fits?',
              replies: ['A grass filter strip along the creek edge', 'Terraces', 'A grassed waterway'],
              right: 0,
              why: 'Flat ground and spread-out flow is exactly what a buffer handles. Terraces and waterways are for slope and concentrated flow.',
            },
          ],
          record: 'In your own words: why does the same field sometimes need two or three practices?',
          after: 'Notice the pattern. You never started with the practice; you started with the water and where it goes.',
        },
      },
      { say: 'Many practices aim at the same goal and work best together: cover crops and residue protect the soil, and buffers catch what still moves.' },
      {
        say: 'Conservation costs money and sometimes land. In the U.S., USDA’s NRCS shares costs with farmers under programs like EQIP.',
        board: {
          title: 'Paying for practices',
          lines: [
            'NRCS: technical help plus cost-share (EQIP and others)',
            'The Conservation Reserve Program: yearly rent to retire land',
            'Your local conservation district can help you apply',
            'The Farm Bill pays for these; see AGSC 302',
          ],
        },
      },
      {
        say: 'A buffer takes land out of crop production, so a farmer needs to know how much. Acres equal square feet divided by 43,560.',
        board: {
          title: 'Land in a buffer',
          lines: [
            'Area (sq ft) = width × length',
            '1 acre = 43,560 square feet',
            'Example: 30 ft wide × 1,000 ft long = 30,000 sq ft',
            '30,000 ÷ 43,560 = 0.69 acre',
          ],
        },
      },
      {
        solve: {
          title: 'How much land does the buffer use?',
          prompt: 'A farmer plants a buffer 25 feet wide along 1,800 feet of creek, on one side. How many acres is it? Round to two decimals.',
          answer: 1.03,
          tolerance: 0.01,
          unit: 'acres',
          hints: [
            'Area = 25 ft × 1,800 ft. That is 45,000 square feet.',
            'Divide 45,000 by 43,560.',
          ],
          solution: 'Area = 25 × 1,800 = 45,000 sq ft. Acres = 45,000 ÷ 43,560 = 1.033, about 1.03 acres.',
          after: 'About one acre off a farm of dozens. Many farmers find the cost-share and the cleaner creek make that an easy trade.',
        },
      },
      {
        check: {
          ask: 'A farmer says a buffer is a waste because it grows nothing. What is the best honest reply?',
          replies: ['He is right; buffers only help wildlife', 'It costs some land, but holds the bank, catches soil and nutrients, and gets cost-share', 'Buffers raise crop yield on the rest of the field'],
          right: 1,
          why: 'Be honest about the cost, then name the benefits. Buffers do not raise yields next to them, and they do far more than help wildlife.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick one practice from today and write when you would use it and when you would not.',
          example: 'Grassed waterway: use where water gathers in a low line across a field. Do not use on a flat field with no channel.',
        },
      },
      { say: 'Next time we leave water for a minute and look at the sky: what farms put in the air, and what the soil can hold back.' },
    ],
    recap: [
      'Buffers slow, soak and filter sheet runoff and hold stream banks; a waterway safely carries concentrated flow.',
      'Contour farming and terraces break up a long slope so water runs slower and carries less soil.',
      'Match the practice to the water: sheet flow, concentrated flow, steep slope, stream bank.',
      'NRCS and conservation districts help with design and cost-share. Acres equal square feet divided by 43,560.',
    ],
    words: [
      { term: 'buffer', means: 'a strip of permanent vegetation between a field and a stream' },
      { term: 'riparian', means: 'beside a stream or river' },
      { term: 'grassed waterway', means: 'a shaped channel seeded to grass that carries concentrated runoff' },
      { term: 'contour farming', means: 'planting across a slope along its level lines' },
      { term: 'terrace', means: 'an earthen ridge and channel across a slope that shortens the run of water' },
      { term: 'cost-share', means: 'a program that pays part of the cost of a practice' },
    ],
    homework: {
      deed: 'Find out which conservation practices your county’s farms use',
      how: 'Look up your county’s soil and water conservation district online. Read its list of programs or practices. Write down three practices they promote and which of today’s problems each one fixes.',
      link: 'https://www.nrcs.usda.gov/programs-initiatives',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sust301-3',
    title: 'Agriculture and climate: emissions and carbon',
    minutes: 13,
    goals: [
      'Name farming’s main greenhouse gases and where each comes from',
      'Convert methane and carbon to carbon dioxide equivalents',
      'Explain how farms can store carbon, and the limits of that',
    ],
    steps: [
      {
        say: 'Welcome back. Farming depends on the climate, and farming also changes it. Both sides are true, and a good planner holds both.',
        board: {
          title: 'SUST 301 · Lesson 3: Farming and climate',
          lines: [
            'Three gases from farms',
            'Where they come from',
            'Counting them: CO2 equivalent',
            'Storing carbon, and its limits',
          ],
        },
      },
      { say: 'Greenhouse gases trap heat. Three matter most on a farm: carbon dioxide, methane and nitrous oxide. Each has a different farm source.' },
      {
        say: 'Here is where each comes from.',
        board: {
          title: 'The farm’s three gases',
          lines: [
            'CO2: fuel burned, and soil carbon lost when soil is plowed',
            'Methane (CH4): cattle digestion, manure, flooded rice',
            'Nitrous oxide (N2O): soil microbes acting on nitrogen',
            'More fertilizer and manure can mean more N2O',
          ],
        },
      },
      { say: 'Cattle and sheep digest grass in a stomach chamber that makes methane, which they release mostly by belching. That is called enteric methane.' },
      { say: 'Nitrous oxide is the quiet one. When soil bacteria process nitrogen, some escapes as N2O, especially when fields are wet and fertilized.' },
      { say: 'Overall, agriculture accounts for roughly a tenth of U.S. greenhouse gas emissions. Large, but not the biggest sector.' },
      {
        check: {
          ask: 'Which gas is most connected to nitrogen fertilizer and wet soils?',
          replies: ['Methane', 'Carbon monoxide', 'Nitrous oxide', 'Ozone'],
          right: 2,
          why: 'Soil microbes turn some of the nitrogen into nitrous oxide, N2O. More nitrogen applied than the crop uses means more of it can escape.',
        },
      },
      {
        say: 'Gases differ in strength. To add them up we convert each to CO2 equivalent, using its global warming potential over 100 years.',
        board: {
          title: 'CO2 equivalent (CO2e)',
          lines: [
            'CO2 = 1, by definition',
            'Methane ≈ 28 (reports give about 27 to 30)',
            'Nitrous oxide ≈ 265 to 273',
            'CO2e = mass of gas × its factor',
          ],
        },
      },
      { say: 'Methane warms far more per pound than CO2 but breaks down in about a dozen years. Nitrous oxide is stronger and lingers for over a century.' },
      {
        say: 'Let us count one. A manure lagoon gives off 500 kilograms of methane in a year. Use the factor 28.',
        board: {
          title: 'Worked example',
          lines: [
            '500 kg CH4 × 28 = 14,000 kg CO2e',
            '14,000 kg = 14 metric tons',
            'A lot of warming from one lagoon',
          ],
        },
      },
      {
        solve: {
          title: 'Counting methane',
          prompt: 'A covered manure digester will stop 800 kilograms of methane a year from escaping. Using a factor of 28, how many metric tons of CO2e does that avoid? (1 metric ton = 1,000 kg)',
          answer: 22.4,
          tolerance: 0.1,
          unit: 'metric tons CO2e',
          hints: [
            'Multiply 800 kg by 28 to get kilograms of CO2e.',
            '22,400 kg. Divide by 1,000 to get metric tons.',
          ],
          solution: '800 kg × 28 = 22,400 kg CO2e. Divide by 1,000: 22.4 metric tons of CO2e avoided each year.',
          after: 'Methane is the lever here. Cutting a small mass of it counts for a lot of CO2e.',
        },
      },
      {
        say: 'Now the other side. Plants pull CO2 from the air. Some of that carbon ends up in roots and soil. Holding it there is called sequestration.',
        board: {
          title: 'Storing carbon',
          lines: [
            'Soil organic matter: carbon held in the ground',
            'Cover crops, perennials, less tillage can add to it',
            'Trees on farms (agroforestry, hedgerows) hold carbon',
            'Conversions: 1 ton of carbon = 3.67 tons of CO2',
          ],
        },
      },
      { say: 'That 3.67 comes from the molecules: CO2 weighs 44 for every 12 of carbon in it. So a ton of stored carbon removes 3.67 tons of CO2.' },
      {
        solve: {
          title: 'Soil carbon to CO2',
          prompt: 'Suppose a farm’s 50 acres each gain 0.3 tons of soil carbon in a year. How many tons of CO2 does that remove from the air? Use 3.67 tons CO2 per ton of carbon. Round to a whole number.',
          answer: 55,
          tolerance: 1,
          unit: 'tons CO2',
          hints: [
            'Total carbon gained: 50 acres × 0.3 tons.',
            '15 tons of carbon. Multiply by 3.67.',
          ],
          solution: 'Carbon gained = 50 × 0.3 = 15 tons. CO2 removed = 15 × 3.67 = 55.05, about 55 tons of CO2.',
          after: 'A hypothetical, but the arithmetic is the real kind. Always say which gas or which carbon your ton refers to.',
        },
      },
      { say: 'There are limits. Soil can only hold so much; gains slow down over years. And the carbon is reversible: plow it up and much can escape again.' },
      { say: 'So carbon storage is a useful partner to cutting emissions, never a substitute. Measuring it also takes careful sampling, not a guess.' },
      {
        check: {
          ask: 'A farmer says, “I put cover crops in, so I can ignore my methane.” What is wrong with that?',
          replies: ['Cover crops never store any carbon', 'Stored soil carbon is limited and reversible, so it does not cancel ongoing emissions', 'Methane is not a greenhouse gas'],
          right: 1,
          why: 'Cover crops can add soil carbon, but the amount levels off and can be lost. Emissions keep adding every year, so the two are separate jobs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain why a ton of methane counts for more than a ton of carbon dioxide.',
          look: ['equivalent', 'warming', '28', 'heat'],
          model: 'Methane traps much more heat per ton than CO2, about 28 times over 100 years. So we multiply methane’s mass by 28 to express it as CO2 equivalent and compare gases fairly.',
        },
      },
    ],
    recap: [
      'Farms emit CO2 (fuel, plowed-up soil carbon), methane (cattle, manure, rice) and nitrous oxide (soil nitrogen).',
      'CO2e puts them on one scale: methane about 28, nitrous oxide about 265 to 273, CO2 equals 1.',
      'Soil and trees can store carbon; 1 ton of carbon is 3.67 tons of CO2.',
      'Storage is limited and reversible, so it works beside emission cuts, not in place of them.',
    ],
    words: [
      { term: 'greenhouse gas', means: 'a gas, such as CO2, methane or nitrous oxide, that traps heat' },
      { term: 'enteric methane', means: 'methane released by the digestion of cattle and other ruminants' },
      { term: 'nitrous oxide', means: 'a strong greenhouse gas made by soil microbes working on nitrogen' },
      { term: 'CO2 equivalent', means: 'the warming effect of any gas expressed as the amount of CO2 that would do the same' },
      { term: 'sequestration', means: 'taking carbon from the air and holding it in soil or plants' },
      { term: 'soil organic matter', means: 'the living and decaying material in soil, which holds carbon' },
    ],
    homework: {
      deed: 'Use a free farm carbon calculator or read one farm’s numbers',
      how: 'Search for a free tool such as the USDA’s COMET-Farm or a university greenhouse gas calculator, or read an extension fact sheet on farm emissions. Write down three sources of emissions it lists and one practice it says reduces them.',
      link: 'https://comet-farm.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sust301-4',
    title: 'Conservation planning for a real farm',
    minutes: 14,
    goals: [
      'Walk through the steps of a conservation plan in order',
      'Pick practices for a farm’s specific resource concerns',
      'Write a short plan a real farmer could act on',
    ],
    steps: [
      {
        say: 'Now we put it all together. A plan is what turns good ideas into something a farmer can actually do next spring.',
        board: {
          title: 'SUST 301 · Lesson 4: Conservation planning',
          lines: [
            'The steps of a plan',
            'Reading the farm',
            'Choosing practices that fit',
            'Writing it down and checking back',
          ],
        },
      },
      { say: 'I have watched plans fail. The usual reason is not bad science. The plan did not fit the farmer’s money, machines, time or goals.' },
      { say: 'Every farm is different: its soil, its slopes, its owner, its bank balance. A plan copied from the next farm over almost never fits.' },
      {
        say: 'So planning starts with the farmer, not the practice. Here is the short version of the steps NRCS conservation planners follow.',
        board: {
          title: 'The planning steps',
          lines: [
            '1. Goals: what does the farmer want?',
            '2. Inventory: map, soils, slopes, water, records',
            '3. Concerns: erosion, water quality, soil health…',
            '4. Options: practices, with costs and trade-offs',
            '5. Decide, apply, then check and adjust',
          ],
        },
      },
      { say: 'NRCS describes nine steps; these five cover the same ground. The point is the order: goals first, then facts, then problems, then fixes.' },
      {
        say: 'A resource concern is simply a problem to fix. Name the concern before you name a cure.',
        board: {
          title: 'Resource concerns, and a fit for each',
          lines: [
            'Soil erosion: contour rows, terraces, cover crops, no-till',
            'Gully: grassed waterway',
            'Dirty runoff to a creek: buffers, nutrient planning',
            'Livestock in water: fencing, a crossing, a buffer',
          ],
        },
      },
      { say: 'The inventory uses real tools. The Web Soil Survey, free from USDA, shows the soil types and slopes of any field. Aerial photos show water paths.' },
      { say: 'A planner also walks the land after a hard rain. Where does water gather? Where is soil moving? A map shows the shape; a rainstorm shows the truth.' },
      {
        check: {
          ask: 'A planner arrives and starts drawing buffers on the map before saying a word to the farmer. What did she skip?',
          replies: ['The inventory of soils', 'The farmer’s goals and limits', 'The cost-share rules'],
          right: 1,
          why: 'Goals come first. A plan that ignores the farmer’s money, machines and aims will sit in a drawer.',
        },
      },
      {
        lab: {
          title: 'Reading the farm map',
          at: 1,
          intro: 'Come to the farm map. This is Meadowbrook Farm, 120 acres. Leilani will walk you through the inventory.',
          steps: [
            {
              do: 'Ask the farmer his goals',
              see: 'Mr. Okoye wants to keep corn and soybeans, cut his fertilizer bill, and keep the creek clean for his grandchildren. He has little money, and one tractor and a no-till planter.',
            },
            {
              do: 'Check the soil map and slopes',
              see: 'Field 1 is flat and drains well. Field 2 is a long, steep slope of thin soil. A low line runs across Field 3. The creek runs along Fields 1 and 3.',
            },
            {
              do: 'Walk the land after a storm',
              ask: 'Muddy water pours off Field 2 and a new gully cut across Field 3. Which concern is the biggest?',
              replies: ['Soil erosion and sediment reaching the creek', 'Too little irrigation', 'Pollinator habitat'],
              right: 0,
              why: 'Both signs are soil moving with water. That is the resource concern to fix first, since it also carries phosphorus to the creek.',
            },
            {
              do: 'Choose a first practice for Field 3',
              ask: 'Which practice fits the gully on Field 3 and the farmer’s tight budget?',
              replies: ['Terracing the whole farm', 'A grassed waterway along the low line, with cost-share', 'Buying tile drainage'],
              right: 1,
              why: 'A waterway targets the exact problem at modest cost, and NRCS cost-share may pay part. Terracing everything is too much for his budget.',
            },
          ],
          record: 'In your own words: why does Mr. Okoye’s plan start with his goals and his budget?',
          after: 'Now you have the facts for a plan. The writing comes next, and that is a real skill of its own.',
        },
      },
      {
        say: 'A plan is judged by whether a person can use it. Here is what a one-page plan holds.',
        board: {
          title: 'What a plan states',
          lines: [
            'The concern and where it is (field, spot)',
            'The practice chosen, and why it fits',
            'Who does what, and when (season, year)',
            'Rough cost and who helps pay',
            'How and when you will check that it worked',
          ],
        },
      },
      { say: 'Cost matters as much as science. A farmer with one tractor and a thin margin needs a first step that is small, cheap and sure to work.' },
      { say: 'Notice the last line. A plan with no check never learns. Maybe the waterway washes out. Maybe the creek clears. You adjust either way.' },
      {
        code: {
          title: 'Draft the Meadowbrook plan',
          kind: 'write',
          prompt: 'Write a short plan for Meadowbrook Farm. Pick one concern, name a practice and the field it goes in, say why it fits the farmer, and say when you will check that it worked.',
          starter: '',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Names a practice (waterway, buffer, terrace, contour, cover crop, no-till)', uses: '\\b(waterway|buffer|terrace|terraces|contour|cover crop|no-till)\\b', flags: 'i' },
            { name: 'Says where (a field)', uses: '\\bfield\\s*[1-3]\\b', flags: 'i' },
            { name: 'Gives a reason (because or so that)', uses: '\\b(because|so that|since)\\b', flags: 'i' },
            { name: 'Says when you will check it (after a storm, next spring, each year…)', uses: '\\b(after|next|each|every|spring|fall|year|months?)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: the concern and where it is, such as “Field 3 has a gully where water gathers.”',
            'Then the practice, then “because” it fits his budget or goals, then when you will check.',
          ],
          solution: 'The biggest concern at Meadowbrook is the gully across Field 3, which sends soil and phosphorus into the creek. I recommend a grassed waterway along that low line. It fits Mr. Okoye because it targets the exact problem, costs little, and his tractor can still cross it. We will apply for NRCS cost-share this winter and seed the grass next spring. Each year after a heavy storm, we will walk Field 3 to see whether any new gully has started, and we will check the creek water for clouding.',
          review: 'The professor looks for one concern tied to a place, a practice that fits that concern and the farmer, a reason, a timeline, and a way to check the result.',
          after: 'That is a real plan: a place, a practice, a reason, a time and a check. Take it to an extension office and it would be welcome.',
        },
      },
      {
        check: {
          ask: 'Next spring a heavy storm washes out part of the new waterway. What should the planner do?',
          replies: ['Declare conservation planning a failure', 'Look at why it failed, repair or redesign it, and adjust the plan', 'Do nothing; waterways always wash out'],
          right: 1,
          why: 'That is why plans include a check. A washout is information: maybe the grass was not established or the channel was too small. Fix and learn.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Name a farm or garden you know. In two lines, write its biggest water concern and one practice that would fit.',
          example: 'My uncle’s hay field slopes to a pond. Concern: soil washing into the pond. Practice: a grass buffer around the pond’s edge.',
        },
      },
      { say: 'Whatever career you choose, remember this order: people and goals first, land second, practices third, checks always.' },
    ],
    recap: [
      'A conservation plan runs goals, inventory, concerns, options, then decide, apply and check.',
      'Tools: soil maps and slopes, aerial photos, and a walk after a rainstorm; the farmer’s goals and budget set the limits.',
      'Choose practices that target the specific concern and fit the farm’s machines, money and time.',
      'A good plan names the place, the practice, the reason, the time and a check, and gets adjusted when the check says so.',
    ],
    words: [
      { term: 'conservation plan', means: 'a written plan of practices that protects a farm’s soil, water and other resources' },
      { term: 'resource concern', means: 'a specific problem to fix, such as erosion or poor water quality' },
      { term: 'inventory', means: 'a survey of the farm’s soils, slopes, water and records' },
      { term: 'Web Soil Survey', means: 'USDA’s free online soil maps for any field' },
      { term: 'conservation district', means: 'a local agency that helps landowners plan and pay for conservation' },
      { term: 'NRCS', means: 'USDA’s Natural Resources Conservation Service, the main conservation helper for farmers' },
    ],
    homework: {
      deed: 'Sketch a one-page conservation plan for a real place you know',
      how: 'Choose a farm, garden, school yard or park you know. Use the free Web Soil Survey to see its soils. Write the biggest concern, one practice that fits, why, when, and how you would check it worked. One page.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ═════════════════════════════════════════════ UNIT 2 · PRACTICE (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sust301-5',
    title: 'Practice: runoff volumes and pollutant loads',
    minutes: 13,
    goals: [
      'Turn rain on a field or roof into gallons of runoff',
      'Turn a concentration in mg/L into pounds of pollutant',
      'Catch the unit mistakes people really make with these numbers',
    ],
    steps: [
      {
        say: 'Welcome to unit two. You know the ideas now. This unit is practice: the same numbers on harder cases, until you trust your own work.',
        board: {
          title: 'SUST 301 · Lesson 5: Runoff and loads',
          lines: [
            'Unit 2: Practice',
            'Rain to gallons of runoff',
            'Gallons and mg/L to pounds',
            'The mistakes to catch',
          ],
        },
      },
      { say: 'A lab report tells you how strong the water is, in milligrams per liter. A farmer or a regulator wants to know how much left the field.' },
      { say: 'That total amount is called a load: pounds per storm, or pounds per year. Strength times volume gives it.' },
      {
        say: 'Here is the whole recipe. Two steps, one number to remember for each.',
        board: {
          title: 'From rain to load',
          lines: [
            'Volume = acres × inches × 27,154 × runoff share',
            'Load (lb) = mg/L × million gallons × 8.34',
            'Roof: 0.623 gallons per sq ft per inch',
            'Write the unit on every line',
          ],
        },
      },
      { say: 'Where does 8.34 come from? A gallon of water weighs about 8.34 pounds. So 1 mg/L in a million gallons is 8.34 pounds of the stuff.' },
      {
        say: 'Watch me do one. Forty acres, an inch and a half of rain, a quarter runs off, and the runoff carries 8 mg/L of nitrate-nitrogen.',
        board: {
          title: 'Worked example',
          lines: [
            '40 × 1.5 × 27,154 = 1,629,240 gallons fell',
            '× 0.25 = 407,310 gallons ran off',
            '= 0.407 million gallons',
            '0.407 × 8 × 8.34 ≈ 27 lb of nitrogen',
          ],
        },
      },
      { say: 'Twenty-seven pounds of nitrogen from one storm. That is fertilizer the farmer paid for, now headed downstream.' },
      {
        solve: {
          title: 'A phosphorus load',
          prompt: 'A 30-acre field gets 2 inches of rain and 20% runs off. The runoff carries 0.6 mg/L of total phosphorus. How many pounds of phosphorus leave the field? Use 27,154 gallons per acre-inch and 8.34. Round to two decimals.',
          answer: 1.63,
          tolerance: 0.03,
          unit: 'pounds',
          hints: [
            'Volume: 30 × 2 × 27,154 × 0.20 = 325,848 gallons, or 0.326 million gallons.',
            'Load: 0.326 × 0.6 × 8.34.',
          ],
          solution: 'Rain: 30 × 2 × 27,154 = 1,629,240 gallons. Runoff: × 0.20 = 325,848 gallons = 0.3258 million gallons. Load: 0.3258 × 0.6 × 8.34 = 1.63 pounds of phosphorus.',
          after: 'Under two pounds sounds small. But a little phosphorus feeds a lot of algae, which is why lakes are judged in fractions of a milligram.',
        },
      },
      {
        say: 'Now the mistakes. I have made some of these myself, in front of farmers. Learn them here instead.',
        board: {
          title: 'The mistakes people really make',
          lines: [
            'Forgetting the runoff share: all rain is not runoff',
            'Typing 30 for 30% instead of 0.30',
            'Gallons where the formula wants million gallons',
            'Nitrate as NO3 read as nitrate-N (4.43 times apart)',
          ],
        },
      },
      { say: 'That last one fools people. Labs report nitrate either as nitrogen or as the whole nitrate ion. Divide by 4.43 to turn NO3 into nitrate-N.' },
      {
        check: {
          ask: 'A well test says nitrate is 22 mg/L “as NO3.” The EPA limit is 10 mg/L as nitrogen. Is the well over the limit?',
          replies: ['Yes, 22 is more than 10', 'No: 22 ÷ 4.43 is about 5 mg/L as nitrogen', 'You cannot tell from a lab report'],
          right: 1,
          why: 'The limit is written as nitrate-nitrogen. 22 mg/L as NO3 is about 5 mg/L as N, under the limit. Read the units before you sound an alarm.',
        },
      },
      {
        say: 'How do you check your own work? Four habits, and they take a minute.',
        board: {
          title: 'Check your own work',
          lines: [
            'Estimate first with round numbers',
            'Carry units through every line',
            'Ask: is the size believable?',
            'Do it a second way if you can',
          ],
        },
      },
      {
        check: {
          ask: 'You work out that a 5-acre field lost 4,000 pounds of phosphorus in one storm. What should you do first?',
          replies: ['Report it right away', 'Suspect a unit slip, since that is far too much, and recheck', 'Round it to 4 tons'],
          right: 1,
          why: 'Field losses are usually a few pounds per acre at most. A result a thousand times too big almost always means gallons where million gallons belonged.',
        },
      },
      { say: 'Now a roof, which you can check at home. One inch on one square foot is 0.623 gallons. That is just 27,154 divided by 43,560.' },
      {
        solve: {
          title: 'Rain off a roof',
          prompt: 'A house roof covers 1,500 square feet. A storm drops 1.2 inches of rain and nearly all of it runs off the roof. How many gallons is that? Use 0.623 gallons per square foot per inch.',
          answer: 1121,
          tolerance: 6,
          unit: 'gallons',
          accept: ['1,121'],
          hints: [
            'Multiply the area by the inches first: 1,500 × 1.2.',
            '1,800 square-foot-inches. Multiply by 0.623.',
          ],
          solution: '1,500 sq ft × 1.2 in = 1,800. 1,800 × 0.623 = 1,121.4, about 1,121 gallons.',
          after: 'More than twenty bathtubs from one house in one storm. Hard surfaces are why towns get runoff problems too.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two-step recipe for a load in your own words, with the units on each step.',
          example: 'Gallons = acres × inches × 27,154 × share. Pounds = mg/L × million gallons × 8.34.',
        },
      },
      { say: 'Next time, the soil itself: how many tons a field loses in a year, worked out the way NRCS planners do it.' },
    ],
    recap: [
      'Runoff volume = acres × inches × 27,154 × runoff share; a roof sheds 0.623 gallons per square foot per inch.',
      'Load in pounds = mg/L × million gallons × 8.34.',
      'Watch for percent as a whole number, gallons for million gallons, and nitrate as NO3 versus nitrate-N.',
      'Estimate first, carry units, and ask whether the size is believable.',
    ],
    words: [
      { term: 'load', means: 'the total amount of a pollutant carried, such as pounds per storm or per year' },
      { term: 'concentration', means: 'how much of a substance is in each liter of water, often in mg/L' },
      { term: 'runoff share', means: 'the part of the rain that runs off instead of soaking in, also called a runoff coefficient' },
      { term: 'nitrate-N', means: 'nitrate reported as the weight of its nitrogen only' },
      { term: 'acre-inch', means: 'one inch of water over one acre, about 27,154 gallons' },
    ],
    homework: {
      deed: 'Work out how many gallons your home’s roof sheds in a storm',
      how: '1. Measure the outside of your home on the ground with a tape or by pacing, or use a free online map’s measure tool. Do not climb on the roof. 2. Multiply length × width for the roof’s footprint in square feet. 3. Multiply by 0.623 for gallons per inch of rain. 4. Look up your area’s biggest one-day rain last year in NOAA’s NOWData and work out that storm’s gallons. 5. Write it in your notebook or a spreadsheet, units on every line.',
      link: 'https://www.weather.gov/wrh/climate',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sust301-6',
    title: 'Practice: estimating soil loss with RUSLE',
    minutes: 14,
    goals: [
      'Use the soil loss equation A = R × K × LS × C × P',
      'Compare a field’s soil loss with its tolerable limit, T',
      'Show how a practice change lowers the estimate',
    ],
    steps: [
      {
        say: 'Today you estimate soil loss the way conservation planners do. Farmers ask, “How bad is it?” This is how you answer with a number.',
        board: {
          title: 'SUST 301 · Lesson 6: Estimating soil loss',
          lines: [
            'The soil loss equation',
            'Where each factor comes from',
            'Comparing with T, the tolerable loss',
            'What a practice change does',
          ],
        },
      },
      {
        say: 'The tool is the Revised Universal Soil Loss Equation, RUSLE. It estimates average yearly sheet and rill erosion, in tons per acre.',
        board: {
          title: 'A = R × K × LS × C × P',
          lines: [
            'R: rain’s erosive force where you are',
            'K: how easily this soil erodes',
            'LS: slope length and steepness',
            'C: cover and management (crops, residue)',
            'P: support practice (contour, terraces); 1 = none',
          ],
        },
      },
      { say: 'R comes from the climate, K from the soil survey, and LS from the slope. A farmer cannot change those much. C and P are what the farmer controls.' },
      { say: 'Every factor is a multiplier. Halve any one of them and the soil loss halves. That makes the equation easy to reason with.' },
      { say: 'NRCS runs a computer version called RUSLE2 with detailed data. The hand version uses the same idea and is how you learn to think about it.' },
      {
        say: 'A worked one. R is 150, K is 0.32, LS is 1.5, C is 0.25 for corn with the residue plowed under, and P is 1.',
        board: {
          title: 'Worked example',
          lines: [
            '150 × 0.32 = 48',
            '48 × 1.5 = 72',
            '72 × 0.25 = 18',
            '18 × 1 = 18 tons per acre per year',
          ],
        },
      },
      { say: 'Is 18 a lot? Compare it with T, the tolerable soil loss for that soil. T runs from 1 to 5 tons per acre per year. This field is far over.' },
      { say: 'Deep soils usually get a T of 5; thin soils over rock get less, because they have less to lose. The soil survey lists T for each soil.' },
      { say: 'Your turn. Keep the land the same and change only what the farmer controls.' },
      {
        solve: {
          title: 'No-till and contour rows',
          prompt: 'Same field: R = 150, K = 0.32, LS = 1.5. The farmer switches to no-till, so C drops to 0.06, and plants on the contour, so P = 0.6. What is the new A in tons per acre per year? Round to one decimal.',
          answer: 2.6,
          tolerance: 0.06,
          unit: 'tons per acre per year',
          hints: [
            'R × K × LS is still 72 from the worked example.',
            '72 × 0.06 = 4.32. Now multiply by 0.6.',
          ],
          solution: 'R × K × LS = 150 × 0.32 × 1.5 = 72. × C 0.06 = 4.32. × P 0.6 = 2.59, about 2.6 tons per acre per year.',
          after: 'From 18 to 2.6, under a T of 5. Two practices the farmer controls did that.',
        },
      },
      {
        lab: {
          title: 'Which factor does it change?',
          at: 1,
          intro: 'Come to the farm map. Leilani has three fields and a list of fixes. For each one, say which factor of the equation it changes.',
          steps: [
            {
              do: 'Read the soil label on Field 1',
              ask: 'The soil survey lists this silt loam’s erodibility. Which factor is that?',
              replies: ['K', 'C', 'P'],
              right: 0,
              why: 'K is the soil’s own erodibility, read from the soil survey. The farmer does not choose it.',
            },
            {
              do: 'Add a cover crop to Field 2',
              ask: 'A rye cover crop keeps the ground covered over winter. Which factor drops?',
              replies: ['R', 'C', 'LS'],
              right: 1,
              why: 'Cover and management is C. Living cover and residue shield the soil from raindrops and slow the water.',
            },
            {
              do: 'Build terraces on Field 3',
              ask: 'Terraces break a 600-foot slope into 150-foot runs. Which factors change?',
              replies: ['K only', 'LS, and P for the terrace', 'R and K'],
              right: 1,
              why: 'Shorter runs lower the LS factor, and the terrace also counts as a support practice in P.',
            },
            {
              do: 'Look at the gully in Field 3',
              see: 'Leilani points to the gully. “RUSLE does not count this. It estimates sheet and rill erosion only. A gully needs its own look.”',
            },
          ],
          record: 'In your own words: which factors can a farmer change, and which come with the land?',
          after: 'Good. When you know which factor a practice moves, you can predict what it will do before anyone spends a dollar.',
        },
      },
      {
        say: 'Now the mistakes to avoid with this equation.',
        board: {
          title: 'RUSLE mistakes',
          lines: [
            'Using it for gullies: it covers sheet and rill only',
            'Borrowing R or K from another place',
            'Forgetting it is a long-run yearly average',
            'Per acre: multiply by acres for the whole field',
          ],
        },
      },
      {
        check: {
          ask: 'A field has a deep gully, and RUSLE gives it only 3 tons per acre. What is the right reading?',
          replies: ['The field is fine, since 3 is under T', 'RUSLE leaves out gully erosion, so the gully needs its own fix', 'The equation is broken'],
          right: 1,
          why: 'RUSLE estimates sheet and rill erosion. A gully is concentrated flow, and calls for a grassed waterway or similar, whatever the RUSLE number says.',
        },
      },
      {
        solve: {
          title: 'Tons saved on the whole field',
          prompt: 'The field is 45 acres. Soil loss falls from 18 to 2.6 tons per acre per year. How many tons of soil a year stay on the field?',
          answer: 693,
          tolerance: 2,
          unit: 'tons per year',
          hints: [
            'Tons saved per acre: 18 − 2.6.',
            '15.4 tons per acre. Multiply by 45 acres.',
          ],
          solution: 'Saved per acre: 18 − 2.6 = 15.4. Whole field: 15.4 × 45 = 693 tons a year.',
          after: 'Nearly 700 tons a year. Soil forms at a fraction of a ton per acre a year, so that is soil the farm cannot quickly get back.',
        },
      },
      {
        check: {
          ask: 'Which change can lower the R factor?',
          replies: ['Planting a cover crop', 'None a farmer makes: R is set by the local climate', 'Plowing in the fall'],
          right: 1,
          why: 'R measures the erosive power of the rain where the farm is. Farmers work on C and P, and sometimes LS, instead.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A farmer asks why you want to change his tillage when his soil “is what it is.” Explain using the equation.',
          look: ['K', 'C', 'P', 'cover'],
          model: 'The soil’s erodibility, K, and the rain, R, come with the land. But soil loss also depends on cover and practices, C and P. Leaving residue or using no-till lowers C, and contour rows lower P, so the same soil loses far less.',
        },
      },
      { say: 'One more habit: when you report a RUSLE number, give the factors you used. Then anyone can check it, or redo it with better data.' },
      { say: 'Next time, nutrients: how much nitrogen a crop really needs, and how to spot a budget with too much in it.' },
    ],
    recap: [
      'RUSLE: A = R × K × LS × C × P gives average yearly sheet and rill erosion in tons per acre.',
      'R, K and LS mostly come with the place; C and P are what the farmer changes.',
      'Compare A with T, the tolerable loss of 1 to 5 tons per acre per year for that soil.',
      'RUSLE leaves out gullies, and its answer is per acre: multiply by acres for the field.',
    ],
    words: [
      { term: 'RUSLE', means: 'the Revised Universal Soil Loss Equation, which estimates yearly sheet and rill erosion' },
      { term: 'K factor', means: 'a soil’s erodibility, read from the soil survey' },
      { term: 'C factor', means: 'the effect of crops, cover and residue on soil loss' },
      { term: 'P factor', means: 'the effect of support practices such as contour farming and terraces' },
      { term: 'T factor', means: 'the tolerable soil loss for a soil, from 1 to 5 tons per acre per year' },
      { term: 'rill', means: 'a small channel cut by runoff that tillage can smooth out' },
    ],
    homework: {
      deed: 'Look up K and T for a real field and estimate its soil loss',
      how: '1. Open the Web Soil Survey and draw an area of interest around a farm field or park you know. 2. Under Soil Data Explorer, find the erosion factors: the K factor and T factor of its main soil, and its slope. 3. Using R = 150 (say so if you could not find your own), LS = 1.0, C = 0.25 and P = 1, work out A. 4. Then try C = 0.06. 5. Write both results and how each compares with T.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sust301-7',
    title: 'Practice: nutrient budgets and the 4Rs',
    minutes: 13,
    goals: [
      'Build a simple nitrogen balance for a field',
      'Use the 4Rs to judge a nutrient plan',
      'Work out pounds of nutrient from a fertilizer’s numbers',
    ],
    steps: [
      {
        say: 'The cleanest water comes from fields that get the nutrients the crop needs, and not much more. Today you check whether a plan does that.',
        board: {
          title: 'SUST 301 · Lesson 7: Nutrient budgets',
          lines: [
            'A nitrogen balance',
            'The 4Rs',
            'Reading a fertilizer label',
            'The mistakes that leave extra',
          ],
        },
      },
      {
        say: 'The guide most U.S. planners use is the 4Rs of nutrient stewardship. NRCS builds its nutrient management standard, code 590, on them.',
        board: {
          title: 'The 4Rs',
          lines: [
            'Right source: the form that fits the crop and soil',
            'Right rate: what the crop needs, by soil test',
            'Right time: close to when the crop takes it up',
            'Right place: where roots reach it, not on the surface',
          ],
        },
      },
      { say: 'A balance is the simplest test of rate. Add up what goes onto the field, subtract what the harvest carries away, and look at what is left.' },
      {
        say: 'An example. Corn grain carries off roughly 0.67 pounds of nitrogen a bushel. Extension figures run about 0.6 to 0.7.',
        board: {
          title: 'A nitrogen balance, per acre',
          lines: [
            'In: 180 lb N of fertilizer',
            'Out: 190 bu × 0.67 = 127 lb N in the grain',
            'Left over: 180 − 127 = 53 lb N',
            'Leftover N can leach as nitrate or become N2O',
          ],
        },
      },
      { say: 'A balance is not a full model. Some leftover nitrogen stays in the soil. But a big surplus year after year is a red flag for water and for air.' },
      { say: 'Your turn now. This field also gets manure, so count it on the “in” side.' },
      {
        solve: {
          title: 'A balance with manure',
          prompt: 'A field gets 150 lb of nitrogen per acre as fertilizer, plus manure that supplies 40 lb of available nitrogen per acre this year. It yields 200 bushels of corn. Using 0.67 lb N per bushel, what is the surplus per acre?',
          answer: 56,
          tolerance: 1,
          unit: 'lb N per acre',
          hints: [
            'In: 150 + 40 = 190 lb N.',
            'Out: 200 × 0.67 = 134 lb N. Subtract.',
          ],
          solution: 'In: 150 + 40 = 190 lb N. Out: 200 × 0.67 = 134 lb N. Surplus: 190 − 134 = 56 lb N per acre.',
          after: 'Fifty-six pounds a surplus. A planner would ask whether the fertilizer rate could come down now that the manure is counted.',
        },
      },
      {
        say: 'Here are the mistakes that put extra nitrogen on fields, year after year.',
        board: {
          title: 'Where budgets go wrong',
          lines: [
            'Forgetting to credit manure or last year’s soybeans',
            'Counting all manure N as available this year',
            'A yield goal far above the field’s real record',
            'Skipping the soil test',
          ],
        },
      },
      { say: 'Only part of manure’s nitrogen is available in the first year; the rest releases slowly. Your state’s extension tables give the share to use.' },
      { say: 'Soybeans and alfalfa leave nitrogen for the next crop. Your state’s guide gives that credit too. Skip it and you pay twice for the same nitrogen.' },
      {
        check: {
          ask: 'A plan uses a yield goal of 250 bushels on a field that has never topped 190. What is the risk?',
          replies: ['None; aiming high is good', 'The nitrogen rate is set too high, so the extra is likely lost to water or air', 'The crop will be too tall'],
          right: 1,
          why: 'Rates built on an unreal yield goal add nitrogen the crop cannot use. Use the field’s real records, which is what the 590 standard expects.',
        },
      },
      {
        say: 'Last skill: the label. The three numbers are percent by weight of N, P2O5 and K2O. So 46-0-0 urea is 46% nitrogen.',
        board: {
          title: 'Reading the bag',
          lines: [
            '46-0-0: 46% N, 0% P2O5, 0% K2O',
            'A 50 lb bag of 46-0-0 holds 23 lb of N',
            'Product needed = N needed ÷ percent N',
            '100 lb N ÷ 0.46 = 217 lb of urea',
          ],
        },
      },
      {
        solve: {
          title: 'How much urea to buy',
          prompt: 'A 12-acre field needs 100 lb of nitrogen per acre, all from urea, 46-0-0. How many pounds of urea are needed for the whole field? Round to the nearest pound.',
          answer: 2609,
          tolerance: 3,
          unit: 'pounds of urea',
          accept: ['2,609'],
          hints: [
            'Nitrogen for the field: 12 × 100 = 1,200 lb N.',
            'Divide 1,200 by 0.46.',
          ],
          solution: 'N needed: 12 × 100 = 1,200 lb. Urea: 1,200 ÷ 0.46 = 2,608.7, about 2,609 lb.',
          after: 'Dividing by the percent is the step people flip. If your answer is smaller than the nitrogen needed, you multiplied instead.',
        },
      },
      {
        check: {
          ask: 'A farmer spreads fertilizer on frozen ground in February, and a thaw rain washes much of it off. Which R was missed most?',
          replies: ['Right source', 'Right time', 'Right rate'],
          right: 1,
          why: 'Nutrients on frozen ground cannot soak in, so the next thaw carries them off. Timing close to crop uptake is the fix. Many states restrict winter spreading.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the 4Rs, each with one example of getting it right.',
          example: 'Right place: inject or work fertilizer into the soil instead of leaving it on the surface before rain.',
        },
      },
      { say: 'Phosphorus is managed the same way, by soil test, with one more question: where on the farm is it most likely to reach water?' },
      { say: 'Next time, the air again: you will build a small greenhouse gas inventory for a farm, and catch the slips that make such reports wrong.' },
    ],
    recap: [
      'The 4Rs: right source, rate, time and place. NRCS code 590 builds on them.',
      'A nitrogen balance is what goes on minus what the harvest takes off; a big surplus is a warning sign.',
      'Credit manure and legumes, use real yield records and a soil test.',
      'Product needed = nutrient needed ÷ its percent on the label.',
    ],
    words: [
      { term: '4Rs', means: 'right source, rate, time and place for nutrients' },
      { term: 'nutrient budget', means: 'a count of nutrients put on a field against those carried off' },
      { term: 'surplus', means: 'nutrient left over after the harvest, at risk of loss' },
      { term: 'yield goal', means: 'the harvest a nutrient plan is built for' },
      { term: 'fertilizer grade', means: 'the three numbers on a label: percent N, P2O5 and K2O' },
      { term: 'legume credit', means: 'nitrogen a crop like soybeans or alfalfa leaves for the next crop' },
    ],
    homework: {
      deed: 'Do the math on a real lawn or garden fertilizer label',
      how: 'Read a fertilizer bag at home, in a store or on a product page. Do not apply any for this. 1. Write its three numbers, its weight and the area the label says it covers. 2. Work out pounds of N in the bag. 3. Divide by the area in thousands of square feet to get lb N per 1,000 sq ft. 4. Compare with your state extension’s lawn advice, and write one sentence on whether the label rate fits it.',
      link: 'https://extension.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sust301-8',
    title: 'Practice: a farm’s greenhouse gas inventory',
    minutes: 13,
    goals: [
      'Build an inventory from activity data and emission factors',
      'Work out nitrous oxide from fertilizer in CO2e',
      'Catch the unit and gas slips that spoil a report',
    ],
    steps: [
      {
        say: 'Last unit you converted one gas at a time. Now you build a whole inventory for a farm, the way consultants and agencies do.',
        board: {
          title: 'SUST 301 · Lesson 8: A farm inventory',
          lines: [
            'Activity data × emission factor',
            'Fuel, fertilizer, animals',
            'Nitrous oxide, worked out',
            'Slips that spoil a report',
          ],
        },
      },
      {
        say: 'Every line of an inventory is built the same way.',
        board: {
          title: 'Building an inventory',
          lines: [
            '1. List the sources',
            '2. Activity data: gallons, pounds, head of cattle',
            '3. × emission factor = mass of gas',
            '4. × GWP = CO2e',
            '5. Add up, then rank the biggest',
          ],
        },
      },
      { say: 'Start with fuel, the easiest. The U.S. EPA factor for diesel is about 10.21 kilograms of CO2 per gallon burned.' },
      { say: 'A farm burns 3,000 gallons of diesel a year. 3,000 × 10.21 is 30,630 kilograms, or about 30.6 metric tons of CO2.' },
      { say: 'Notice the pattern: gallons is the activity data, 10.21 is the emission factor. CO2 has a GWP of 1, so this line is done.' },
      {
        say: 'Nitrous oxide takes two more steps. The common IPCC default: about 1% of the nitrogen applied leaves the soil as N2O-nitrogen.',
        board: {
          title: 'N2O from fertilizer',
          lines: [
            'N2O-N = N applied × 0.01',
            'N2O = N2O-N × 44/28',
            'CO2e = N2O × 273 (AR6; AR5 used 265)',
            'Then kg ÷ 1,000 = metric tons',
          ],
        },
      },
      { say: 'Why 44 over 28? A molecule of N2O weighs 44, and 28 of that is its two nitrogens. It is the same idea as 3.67 for carbon.' },
      { say: 'The 1% is a default. Real fields vary with rain, soil and timing, so careful inventories use better local factors when they have them.' },
      { say: 'Now you do one, start to finish.' },
      {
        solve: {
          title: 'Nitrous oxide from a farm’s fertilizer',
          prompt: 'A farm applies 9,000 kg of nitrogen in a year. Use 1% as N2O-N, the 44/28 conversion, and a GWP of 273. How many metric tons of CO2e is that? Round to one decimal.',
          answer: 38.6,
          tolerance: 0.2,
          unit: 'metric tons CO2e',
          hints: [
            'N2O-N = 9,000 × 0.01 = 90 kg. N2O = 90 × 44 ÷ 28.',
            '141.4 kg of N2O. Multiply by 273, then divide by 1,000.',
          ],
          solution: 'N2O-N: 9,000 × 0.01 = 90 kg. N2O: 90 × 44/28 = 141.4 kg. CO2e: 141.4 × 273 = 38,610 kg = 38.6 metric tons.',
          after: 'Only 141 kilograms of gas, and it counts for more than the farm’s diesel. That is why nitrogen rate matters for climate too.',
        },
      },
      {
        say: 'Now the slips. A report with one of these can be wrong by a factor of three or a thousand.',
        board: {
          title: 'Slips that spoil an inventory',
          lines: [
            'Carbon written as CO2, or back (× or ÷ 3.67)',
            'N2O-N written as N2O (× 44/28)',
            'Pounds, short tons and metric tons mixed',
            'GWP version not stated (AR5 or AR6)',
          ],
        },
      },
      {
        check: {
          ask: 'One report says a farm stored 10 tons of carbon. Another says 36.7 tons of CO2. What is true?',
          replies: ['They disagree by a factor of 3.67', 'They describe the same amount', 'The second is a typo'],
          right: 1,
          why: '10 tons of carbon × 3.67 = 36.7 tons of CO2. Same amount, two units. Always say which one your ton means.',
        },
      },
      {
        lab: {
          title: 'Ranking a dairy farm’s sources',
          intro: 'Come to the demonstration table. Leilani has laid out cards for a 200-cow dairy’s yearly inventory. Help her sort them.',
          steps: [
            {
              do: 'Turn over the enteric methane card',
              see: 'Cows belching: about 1,700 tons CO2e a year. It is the biggest card on the table.',
            },
            {
              do: 'Turn over the manure, fertilizer and fuel cards',
              see: 'Manure storage: about 900 tons CO2e. Fertilizer N2O: about 150. Diesel and electricity together: about 120.',
            },
            {
              do: 'Rank the cards',
              ask: 'Which two sources together make up most of this dairy’s total?',
              replies: ['Fuel and electricity', 'Enteric methane and manure', 'Fertilizer and fuel'],
              right: 1,
              why: 'About 2,600 of roughly 2,870 tons, or nine-tenths, is cows and manure. That matches what U.S. dairy inventories usually show.',
            },
            {
              do: 'Pick the first project',
              ask: 'Where would you look first for a large cut?',
              replies: ['Switching the farm truck to a smaller one', 'Manure storage, such as a cover and flare or a digester', 'Turning off barn lights'],
              right: 1,
              why: 'Rank before you act. Covering manure storage targets a big source with proven tools. Small cuts are fine, but they do not move the total much.',
            },
          ],
          record: 'In your own words: why do you rank the sources before choosing what to cut?',
          after: 'Rank first, act second. That one habit keeps a climate plan from spending its money on the smallest line.',
        },
      },
      {
        check: {
          ask: 'Why should an inventory say whether it used AR5 or AR6 factors?',
          replies: ['Because the factors differ a little, so totals differ too', 'Because AR6 is illegal in the U.S.', 'It does not matter at all'],
          right: 0,
          why: 'Methane is 28 in AR5 and about 27 in AR6; N2O is 265 or 273. Totals change a little, so a reader must know which you used to compare fairly.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says the farm’s diesel must be its biggest climate problem, because you can see the smoke. Explain how you would find out.',
          look: ['inventory', 'emission factor', 'CO2e', 'rank'],
          model: 'I would list every source, take the activity data like gallons and pounds of nitrogen, multiply by emission factors and GWPs to get CO2e, and rank them. On many livestock farms methane and nitrous oxide outrank the diesel.',
        },
      },
      { say: 'Free tools such as USDA’s COMET-Farm and COMET-Planner do this arithmetic for you. Knowing the steps is how you spot when a tool’s answer is off.' },
      { say: 'That ends Practice. Next unit you go to work: real cases, real tools and real people waiting on your answer.' },
    ],
    recap: [
      'Every inventory line is activity data × emission factor × GWP, then the lines are added and ranked.',
      'Diesel: about 10.21 kg CO2 a gallon. Fertilizer: about 1% of N as N2O-N, × 44/28, × 273.',
      'Watch carbon versus CO2, N2O-N versus N2O, mixed tons, and an unstated GWP version.',
      'Rank before you act: on livestock farms methane often leads.',
    ],
    words: [
      { term: 'inventory', means: 'here, a list of a farm’s greenhouse gas sources and their amounts in CO2e' },
      { term: 'activity data', means: 'the measured amount of an activity, such as gallons burned or pounds of N applied' },
      { term: 'emission factor', means: 'the amount of gas given off for each unit of an activity' },
      { term: 'GWP', means: 'global warming potential: a gas’s warming compared with CO2 over 100 years' },
      { term: 'N2O-N', means: 'nitrous oxide counted as the weight of its nitrogen only' },
    ],
    homework: {
      deed: 'Work out a month of CO2 from your own car or household fuel',
      how: '1. Gather a month of fuel receipts, or take miles driven ÷ your car’s miles per gallon. 2. Multiply gallons of gasoline by 8.89 kg CO2 (EPA’s factor; diesel is 10.21). 3. Write the activity data, factor and result as one inventory line, units on each. 4. If you do not drive, do the same for a utility bill using the factor your utility or the EPA calculator gives. 5. Add one sentence on the change that would cut it most.',
      link: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator',
    },
  },

  // ═════════════════════════════════════════════ UNIT 3 · ON THE JOB (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sust301-9',
    title: 'On the job: a farmer calls the conservation office',
    minutes: 14,
    goals: [
      'Follow a real request from first call to a written follow-up',
      'Use the tools of the trade: soil survey, practice standards, cost-share',
      'Keep the ethics of the job: privacy, honesty about money, your limits',
    ],
    steps: [
      {
        say: 'Welcome to unit three. From now on each lesson is a real case, the way it comes to people paid to do this work. Today the phone rings.',
        board: {
          title: 'SUST 301 · Lesson 9: The first call',
          lines: [
            'Unit 3: On the Job',
            'The case: a gully at the Ruiz farm',
            'The tools of the office',
            'The follow-up email',
          ],
        },
      },
      { say: 'Who answers? In the U.S., usually a soil conservationist at the local USDA Service Center, or a technician at the county conservation district.' },
      { say: 'The caller is Ana Ruiz. She farms 80 acres of corn and soybeans. A gully is cutting across her east field, and she wants to know if anyone can help.' },
      {
        say: 'Here is how the case moves through the office.',
        board: {
          title: 'How a request moves',
          lines: [
            '1. Listen: her goals, her worries, her budget',
            '2. Look up: maps and soils before the visit',
            '3. Visit: walk the field with her',
            '4. Plan: practice, standard, rough cost',
            '5. Follow up in writing, with next steps',
          ],
        },
      },
      { say: 'Before the visit you open the Web Soil Survey and aerial photos. You note the soils, the slope, and where the low line runs to the creek.' },
      {
        say: 'The practices are defined by standards. NRCS keeps them in the Field Office Technical Guide, each with a number called a practice code.',
        board: {
          title: 'Practice standards, by code',
          lines: [
            '412 Grassed Waterway · 393 Filter Strip',
            '391 Riparian Forest Buffer · 340 Cover Crop',
            '330 Contour Farming · 600 Terrace',
            '329 No-Till · 590 Nutrient Management',
            'Each says: purpose, where it fits, criteria, upkeep',
          ],
        },
      },
      { say: 'A standard is not a suggestion. If cost-share pays for a waterway, it must be built to code 412, with its size, grass and upkeep.' },
      {
        check: {
          ask: 'On the visit you find water gathering down a low line and cutting a gully. Which standard do you open first?',
          replies: ['393 Filter Strip', '412 Grassed Waterway', '590 Nutrient Management'],
          right: 1,
          why: 'Concentrated flow in a low line is what a grassed waterway handles. A filter strip is for sheet flow at a field edge.',
        },
      },
      { say: 'Money comes next. EQIP, USDA’s main cost-share program, often pays about 75% of a practice’s typical cost, and more for some groups of farmers.' },
      {
        solve: {
          title: 'Her share of the waterway',
          prompt: 'The waterway will be 1,200 feet long. The typical cost is $5.50 a foot. If EQIP pays 75%, how many dollars does Ms. Ruiz pay herself?',
          answer: 1650,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,650'],
          hints: [
            'Total cost: 1,200 × $5.50 = $6,600.',
            'Her share is the other 25% of $6,600.',
          ],
          solution: 'Total: 1,200 × 5.50 = $6,600. EQIP pays 75%, so she pays 25%: 0.25 × 6,600 = $1,650.',
          after: 'Say it as an estimate. Real payment rates are set each year in your state’s payment schedule.',
        },
      },
      {
        say: 'Now the ethics. Three rules keep you trusted in a farm county.',
        board: {
          title: 'The ethics of the job',
          lines: [
            'Her records are private: federal law protects them',
            'Never promise money: applications are ranked',
            'Stay within your training: engineers sign off designs',
            'Write down what you said and when',
          ],
        },
      },
      { say: 'Farm data you collect is protected by Section 1619 of the 2008 Farm Bill. You do not tell the neighbor what Ms. Ruiz farms or earns.' },
      {
        check: {
          ask: 'Ms. Ruiz asks, “So the government will pay for it, right?” What is the honest answer?',
          replies: ['Yes, it is guaranteed', 'It may: applications are ranked, and funding depends on the score and the budget', 'No, EQIP never pays for waterways'],
          right: 1,
          why: 'EQIP applications are scored and ranked, and each year’s money runs out. Promise help applying, never the payment itself.',
        },
      },
      { say: 'Last, the follow-up. A short email the same week turns a nice visit into a plan. Write it so she could forward it to her husband or her banker.' },
      {
        code: {
          title: 'The follow-up email',
          kind: 'write',
          prompt: 'Write a short email to Ms. Ruiz after the visit. Name the problem and where it is, the practice and its code, a rough cost and her share, and one clear next step with a date.',
          starter: 'Hi, thanks for having me out. Let me know.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Greets her by name', uses: 'Ruiz|Ana', flags: 'i' },
            { name: 'Names the practice (waterway)', uses: 'waterway', flags: 'i' },
            { name: 'Gives the practice code 412', uses: '412' },
            { name: 'Gives a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Is honest that funding is not guaranteed', uses: 'not guaranteed|ranked|no guarantee|cannot promise|can’t promise|can\'t promise', flags: 'i' },
            { name: 'Gives a next step with a date or day', uses: 'by |deadline|Monday|Tuesday|Wednesday|Thursday|Friday|January|February|March|April|May|June|July|August|September|October|November|December', flags: 'i' },
          ],
          hints: [
            'Open with thanks and one line on the problem: the gully across the east field.',
            'Then the practice (grassed waterway, code 412), the cost and her share, that EQIP applications are ranked, and what she should do by when.',
          ],
          solution: 'Dear Ms. Ruiz,\n\nThank you for walking the east field with me on Tuesday. The gully forms where runoff gathers along the low line and runs to the creek.\n\nI recommend a grassed waterway, built to NRCS practice standard 412, about 1,200 feet long. The typical cost is about $6,600. If your EQIP application is funded at 75%, your share would be about $1,650. Applications are ranked against others, so funding is not guaranteed.\n\nNext step: please sign the application form I left with you and return it by Friday, March 6, so it makes this year’s ranking.\n\nBest regards,\nJordan Lee, Soil Conservationist',
          review: 'The professor looks for the problem and its place, the practice with its code, a cost and her share, honesty that funding is ranked, and one dated next step. Plain words; no jargon without explaining it.',
          after: 'That is the email a good office sends. She knows the problem, the fix, the money and what to do by Friday.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the five steps of a request, from the first call to the follow-up, in your own words.',
          example: 'Listen to her goals; look up soils and maps; walk the field; pick a practice to standard with a cost; write it up with a next step.',
        },
      },
      { say: 'Next time you leave the office for the creek itself, with sample bottles, a meter and a field sheet.' },
    ],
    recap: [
      'A request runs: listen, look up maps and soils, visit, plan to a standard with a cost, then follow up in writing.',
      'NRCS practice standards have codes, such as 412 Grassed Waterway; cost-shared work must meet them.',
      'Keep records private, never promise cost-share money, and stay inside your training.',
      'A follow-up email names the problem, practice, cost and share, and one dated next step.',
    ],
    words: [
      { term: 'soil conservationist', means: 'a professional who helps landowners plan and apply conservation practices' },
      { term: 'practice standard', means: 'the official rules for where and how a conservation practice is built and kept up' },
      { term: 'practice code', means: 'the number NRCS gives each practice standard, such as 412 for a grassed waterway' },
      { term: 'FOTG', means: 'the Field Office Technical Guide, where NRCS keeps its standards for each state' },
      { term: 'EQIP', means: 'the Environmental Quality Incentives Program, USDA’s main cost-share program for practices' },
      { term: 'ranking', means: 'scoring applications against each other to decide which get funded' },
    ],
    homework: {
      deed: 'Read one NRCS practice standard and sum it up on one page',
      how: '1. Open the NRCS conservation practice standards page. 2. Choose one practice from this class, such as 412 Grassed Waterway or 393 Filter Strip. 3. Read its purpose, where it applies, and its operation and maintenance part. 4. Write one page: what it is for, two criteria it sets, and two upkeep jobs the owner must do. 5. Save it with the code in the file name.',
      link: 'https://www.nrcs.usda.gov/resources/guides-and-instructions/conservation-practice-standards',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sust301-10',
    title: 'On the job: sampling a stream and reading the data',
    minutes: 14,
    goals: [
      'Take a stream sample the way a monitoring program does, safely',
      'Compare results with water quality standards',
      'Report what the data say, and what they do not',
    ],
    steps: [
      {
        say: 'Today you work for a watershed group. The coordinator, Dana, has a manager’s request: is Mill Creek getting better since the buffers went in?',
        board: {
          title: 'SUST 301 · Lesson 10: Sampling a stream',
          lines: [
            'The case: is Mill Creek improving?',
            'Safety first at the water',
            'Taking a good sample',
            'Comparing with standards',
          ],
        },
      },
      { say: 'Data are only worth something if they are collected the same way every time. That is why programs write a QAPP, a quality assurance project plan.' },
      { say: 'The QAPP says which sites, which tests, what equipment, how bottles are handled and how results are checked. You follow it to the letter.' },
      { say: 'Many programs use trained volunteers. Your state’s water agency or a university extension program often runs the training.' },
      {
        say: 'Safety before anything else. Streams drown people every year, often in water that looked easy.',
        board: {
          title: 'Safety at the water',
          lines: [
            'Work in pairs; tell someone your route and return time',
            'Never wade fast or high water; sample from the bank',
            'Leave at the first thunder',
            'Gloves on, hands washed: the water may carry germs',
            'Have permission to cross private land',
          ],
        },
      },
      {
        check: {
          ask: 'You reach your site after a storm. The water is fast, brown and up to the top of the bank. What do you do?',
          replies: ['Wade in carefully to the usual spot', 'Skip the site or sample from a safe spot on the bank, and note why', 'Sample tomorrow and write today’s date'],
          right: 1,
          why: 'No sample is worth a life. Note the high water on the field sheet. Writing a false date would make the data dishonest.',
        },
      },
      {
        lab: {
          title: 'A sample at the watershed model',
          at: 2,
          intro: 'Come to the watershed model. Dana’s kit is laid out. We will run one site visit, step by step, as the QAPP says.',
          steps: [
            {
              do: 'Fill in the field sheet first',
              see: 'Site MC-2, the date, the time 9:40, the weather, “rained 0.4 inch two days ago,” and both samplers’ names.',
            },
            {
              do: 'Fill the transparency tube and read it',
              see: 'Looking down the tube, you lose sight of the black-and-white disk at 48 centimeters. You write 48 cm.',
            },
            {
              do: 'Fill the sterile bacteria bottle',
              ask: 'Where do you fill the sterile bottle?',
              replies: ['At the edge, in the still water', 'Facing upstream, below the surface, without touching the inside', 'From the bucket used for the other tests'],
              right: 1,
              why: 'Facing upstream keeps your hands and boots from contaminating it. A shared bucket or a still edge gives a sample that is not the stream’s.',
            },
            {
              do: 'Put the bottle on ice and sign the form',
              see: 'The bottle goes in the cooler on ice. You sign the chain-of-custody form, which follows the sample to the lab within its holding time.',
            },
          ],
          record: 'In your own words: why does every visit follow the same steps and fill in the same sheet?',
          after: 'That is a real site visit. The paper matters as much as the bottle: without it, a lab result cannot be trusted.',
        },
      },
      {
        say: 'The results come back. Now you compare them with standards. Here are three you will meet often.',
        board: {
          title: 'Common comparisons',
          lines: [
            'Nitrate-N in drinking water: EPA limit 10 mg/L',
            'E. coli for swimming: EPA geometric mean 126 per 100 mL',
            'States set their own standards for each water body',
            'Waters that fail go on the state’s 303(d) list',
          ],
        },
      },
      { say: 'Bacteria counts jump around from day to day. So the standard uses a geometric mean of several samples, not one reading.' },
      {
        say: 'Here is the method, in three lines.',
        board: {
          title: 'Geometric mean',
          lines: [
            'Multiply the n results together',
            'Take the nth root (three results: the cube root)',
            'Example: 10 and 1,000 give 100, not 505',
          ],
        },
      },
      { say: 'A geometric mean of three numbers is the cube root of their product. It keeps one huge count from swamping the rest.' },
      {
        solve: {
          title: 'A geometric mean of E. coli',
          prompt: 'Three summer samples at site MC-2 found 100, 200 and 400 E. coli per 100 mL. What is their geometric mean? Is it above 126?',
          answer: 200,
          tolerance: 1,
          unit: 'per 100 mL',
          hints: [
            'Multiply them: 100 × 200 × 400 = 8,000,000.',
            'Take the cube root of 8,000,000. What number times itself three times gives it?',
          ],
          solution: 'Product: 100 × 200 × 400 = 8,000,000. Cube root: 200, since 200 × 200 × 200 = 8,000,000. That is above 126, so the site does not meet the swimming criterion.',
          after: 'The plain average would be 233. The geometric mean is the one the standard uses, so use it.',
        },
      },
      { say: 'A creek that fails its standard goes on the 303(d) list, named after the Clean Water Act section. Then the state writes a TMDL: a pollution budget.' },
      {
        check: {
          ask: 'Dana’s manager asks, “So the buffers worked?” You have one year of data after the buffers and none from before. What is honest?',
          replies: ['Yes, the numbers look fine', 'We cannot tell yet: we need data from before, or from a similar creek, and more years', 'No, buffers never work'],
          right: 1,
          why: 'Without a before or a comparison site, you cannot credit a change. Weather alone moves the numbers a lot from year to year.',
        },
      },
      { say: 'Your report to the manager should say what the data show, how sure you are, and what would make you surer. That is a good report in any science job.' },
      { say: 'Send it with the data sheet attached, so anyone can check your math. Never round a number to make the story neater.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to Dana’s manager, in plain words, what this year’s E. coli results mean and what more you need.',
          look: ['geometric mean', '126', 'before', 'more years'],
          model: 'At MC-2 the geometric mean was 200 E. coli per 100 mL, above the 126 criterion for swimming. We have no data from before the buffers, so we cannot yet say whether they helped. Two or three more years, or a comparison creek, would tell us.',
        },
      },
      { say: 'Next time, a newer kind of job: helping a farmer judge a carbon program’s offer.' },
    ],
    recap: [
      'Monitoring follows a QAPP so every sample is taken and handled the same way.',
      'Safety first: pairs, no wading in fast or high water, leave at thunder, gloves and permission.',
      'E. coli is judged by a geometric mean (EPA criterion 126 per 100 mL); nitrate-N by 10 mg/L.',
      'Report what the data show, how sure you are, and what more data would settle it.',
    ],
    words: [
      { term: 'QAPP', means: 'a quality assurance project plan: how a monitoring program collects and checks its data' },
      { term: 'chain of custody', means: 'a signed record of who held a sample from the field to the lab' },
      { term: 'geometric mean', means: 'the nth root of the product of n numbers, used for bacteria counts' },
      { term: '303(d) list', means: 'a state’s list of waters that fail their water quality standards' },
      { term: 'TMDL', means: 'total maximum daily load: a pollution budget for an impaired water body' },
      { term: 'transparency tube', means: 'a clear tube used to measure how cloudy water is' },
    ],
    homework: {
      deed: 'Pull real water data for a stream near you and chart it',
      how: '1. Open How’s My Waterway and find a stream or lake near you. 2. Follow its monitoring link, or use the Water Quality Portal, to find at least five results for one test, such as E. coli or nitrate. 3. Put the dates and values in a spreadsheet and make a simple chart. 4. Mark any result above the standard. 5. Write two sentences: what the data show, and what they cannot tell you.',
      link: 'https://mywaterway.epa.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sust301-11',
    title: 'On the job: weighing a carbon program offer',
    minutes: 14,
    goals: [
      'Read a carbon program offer using its key terms',
      'Work out what a contract would really pay',
      'Answer a farmer honestly and within your role',
    ],
    steps: [
      {
        say: 'Today’s case is Mr. Haas. A company offered to pay him for carbon credits if he adopts cover crops and no-till. He asks what you think.',
        board: {
          title: 'SUST 301 · Lesson 11: A carbon offer',
          lines: [
            'The case: Mr. Haas’s offer',
            'The words in every contract',
            'What it really pays',
            'An honest answer, in your role',
          ],
        },
      },
      { say: 'One carbon credit stands for one metric ton of CO2e kept out of the air or taken from it. Companies buy credits to balance their own emissions.' },
      { say: 'For a buyer to trust a credit, the reduction has to be real, extra, lasting and checked. Each of those has a name.' },
      {
        say: 'These words are in every serious program. Read the contract with them in mind.',
        board: {
          title: 'The words in every contract',
          lines: [
            'Additionality: it would not have happened anyway',
            'Permanence: the carbon stays stored for years',
            'Leakage: the problem just moves somewhere else',
            'MRV: measurement, reporting and verification',
            'Buffer pool: credits held back against losses',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Haas has used no-till on all his fields for ten years. Why might a program refuse to pay him for that no-till?',
          replies: ['No-till stores no carbon', 'It fails additionality: the practice was already happening', 'Programs only pay for trees'],
          right: 1,
          why: 'Credits pay for change. A practice already in place does not add a new ton. Many programs pay only for new practices.',
        },
      },
      { say: 'Permanence means the contract may bind him for years, sometimes ten or more, and may hold him to it if he sells or plows. Read that part twice.' },
      { say: 'Most programs hold back part of each year’s credits in a buffer pool, in case stored carbon is lost later. That cuts what he is paid now.' },
      { say: 'MRV is how the tons are counted: soil samples, models, or both, then a third party checks. Ask who pays for it and whether it comes out of his share.' },
      {
        say: 'Now the money. Work it out before anyone gets excited.',
        board: {
          title: 'What the offer pays',
          lines: [
            'Acres × tons CO2e per acre = credits',
            'Minus the buffer pool share',
            '× price per credit = gross payment',
            'Compare with the cost of the new practice',
          ],
        },
      },
      {
        solve: {
          title: 'One year’s carbon payment',
          prompt: 'Mr. Haas enrolls 400 acres. The program estimates 0.35 metric tons CO2e per acre a year, holds back 20% in a buffer pool, and pays $25 a credit. What is his payment for the year, in dollars?',
          answer: 2800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$2,800'],
          hints: [
            'Credits: 400 × 0.35 = 140. Take away 20%.',
            '112 credits after the buffer. Multiply by $25.',
          ],
          solution: 'Credits: 400 × 0.35 = 140. After the 20% buffer: 140 × 0.8 = 112. Payment: 112 × $25 = $2,800.',
          after: 'About $7 an acre. If cover crop seed and planting cost $40 an acre, the credit alone will not pay for it. Other benefits might.',
        },
      },
      {
        check: {
          ask: 'Cover crops cost Mr. Haas about $40 an acre and the carbon payment is about $7 an acre. What is the fair way to say it?',
          replies: ['The program is a scam', 'The payment helps but does not cover the cost; other benefits must carry the rest', 'He will make $33 an acre'],
          right: 1,
          why: 'Give the numbers straight. Cover crops can also bring soil benefits, and EQIP or state programs may cost-share them. Check whether the program allows stacking.',
        },
      },
      {
        say: 'Know your role. You can explain terms and numbers. You are not his lawyer or his financial adviser.',
        board: {
          title: 'Staying in your role',
          lines: [
            'Explain terms and work the numbers',
            'Point out what to ask the company',
            'Contracts: he should have an attorney read it',
            'No claim of “carbon neutral” without proof',
          ],
        },
      },
      { say: 'Claims matter too. The FTC’s Green Guides warn against vague green claims. A farm or a buyer must be able to back up any claim it makes.' },
      { say: 'Now write him back. Numbers first, questions second, and the attorney last.' },
      {
        code: {
          title: 'Reply to Mr. Haas',
          kind: 'write',
          prompt: 'Write a short, honest reply to Mr. Haas. Give the estimated yearly payment, compare it with the cost of cover crops, name two questions to ask the company, and suggest an attorney read the contract.',
          starter: 'Sounds like a great deal, sign it!',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Gives the payment estimate', uses: '2,?800|\\$7', flags: 'i' },
            { name: 'Compares with the cost', uses: 'cost|\\$40', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Suggests an attorney or lawyer', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Does not tell him to sign', lacks: '\\bsign it\\b|great deal', flags: 'i' },
          ],
          hints: [
            'Open with the estimate: about $2,800 a year, or $7 an acre, against about $40 an acre for cover crops.',
            'Then two questions, such as “How long does the contract last?” and “What happens if I sell the land?”, and the attorney.',
          ],
          solution: 'Dear Mr. Haas,\n\nI worked through the offer. On 400 acres at 0.35 tons an acre, after the 20% buffer, it would pay about $2,800 a year, or about $7 an acre. Cover crops cost you about $40 an acre, so the payment helps but does not cover the cost on its own.\n\nBefore you decide, ask the company: How many years does the contract bind the land? What happens if you sell or need to till? Can you also take EQIP cost-share for the same fields?\n\nPlease have an attorney read the contract before you sign anything.\n\nBest,\nJordan',
          review: 'The professor looks for the real numbers, a fair comparison with cost, specific questions about length, sale and stacking, and a clear line that contract advice comes from an attorney.',
          after: 'Clear numbers, good questions, and you stayed in your role. That is how a farmer learns to trust an adviser.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write each of the five contract words with a one-line meaning you could say to a farmer.',
          example: 'Leakage: the cut here is undone by more emissions somewhere else.',
        },
      },
      { say: 'Next time, the office again: too many good projects, too little money, and a board that wants a ranked list by Friday.' },
    ],
    recap: [
      'A carbon credit is one metric ton of CO2e reduced or removed; buyers want it additional, lasting, without leakage and verified.',
      'Payment = acres × tons per acre, minus the buffer pool, × price. Compare it with the real cost of the practice.',
      'Explain terms and numbers; send contract questions to an attorney.',
      'Back up every green claim; the FTC’s Green Guides warn against vague ones.',
    ],
    words: [
      { term: 'carbon credit', means: 'a certificate for one metric ton of CO2e reduced or removed' },
      { term: 'additionality', means: 'a reduction that would not have happened without the program' },
      { term: 'permanence', means: 'how long stored carbon must stay stored' },
      { term: 'leakage', means: 'when a cut in one place causes more emissions somewhere else' },
      { term: 'MRV', means: 'measurement, reporting and verification of a claimed reduction' },
      { term: 'buffer pool', means: 'credits held back by a program to cover stored carbon that is later lost' },
    ],
    homework: {
      deed: 'Read a real carbon program’s public terms and sum them up',
      how: '1. Find the public FAQ or terms page of a farm carbon or ecosystem services program. 2. Write down its contract length, how it pays, how it measures carbon, and its rule on practices already in place. 3. Note one thing a farmer should ask about before signing. 4. Keep it to a half page. This is a summary for learning, not advice to anyone.',
      link: 'https://www.ftc.gov/news-events/topics/truth-advertising/green-guides',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sust301-12',
    title: 'On the job: ranking projects and reporting to a board',
    minutes: 14,
    goals: [
      'Compare projects by cost per ton of soil saved',
      'Rank applications with a fair, written method',
      'Report the ranking to a board in plain words',
    ],
    steps: [
      {
        say: 'Last case of the unit. The district manager has $20,000 of state cost-share and three applications asking for more than that. She wants a ranked list.',
        board: {
          title: 'SUST 301 · Lesson 12: Ranking and reporting',
          lines: [
            'The case: three applications, one budget',
            'Cost per ton of soil saved',
            'A fair, written ranking',
            'The report to the board',
          ],
        },
      },
      { say: 'A ranking has to be fair, and it has to look fair. Use the same method for everyone, write it down before you score, and keep the scores.' },
      { say: 'NRCS ranks its own applications with a written ranking tool for the same reason. Your district’s method will be simpler, but the idea is the same.' },
      { say: 'One common yardstick is cost-effectiveness: dollars spent for each ton of soil kept on the land each year.' },
      {
        say: 'Here is how you turn a one-time cost into a yearly one, so long-lived and yearly practices compare fairly.',
        board: {
          title: 'Cost per ton saved',
          lines: [
            'Yearly cost = cost ÷ years it lasts (+ upkeep)',
            'Tons saved a year = (A before − A after) × acres',
            'Cost per ton = yearly cost ÷ tons saved a year',
            'Lower is better value',
          ],
        },
      },
      {
        say: 'The waterway at the Ruiz farm costs $6,600, lasts about 10 years, and keeps about 60 tons a year in place. That is $660 a year ÷ 60, or $11 a ton.',
        board: {
          title: 'Worked example: the waterway',
          lines: [
            '$6,600 ÷ 10 years = $660 a year',
            'Saves about 60 tons a year',
            '$660 ÷ 60 = $11 per ton',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per ton for cover crops',
          prompt: 'A second farmer will plant cover crops on 40 acres at $50 an acre each year. Soil loss falls by 3 tons per acre a year. What is the cost per ton of soil saved? Round to the nearest cent.',
          answer: 16.67,
          tolerance: 0.05,
          unit: 'dollars per ton',
          accept: ['$16.67'],
          hints: [
            'Yearly cost: 40 × $50 = $2,000. Tons saved a year: 40 × 3 = 120.',
            'Divide $2,000 by 120.',
          ],
          solution: 'Yearly cost: 40 × 50 = $2,000. Tons saved: 40 × 3 = 120 a year. Cost per ton: 2,000 ÷ 120 = $16.67.',
          after: 'So the waterway is better value per ton. That does not end the decision, but it is a fact the board should see.',
        },
      },
      {
        check: {
          ask: 'Why divide the waterway’s cost by the years it lasts?',
          replies: ['To make it look cheaper', 'So a one-time project and a yearly practice can be compared on the same yearly basis', 'Because the law says ten years'],
          right: 1,
          why: 'A waterway is paid once and works for years; cover crops are paid every year. Putting both on a yearly basis is the fair comparison.',
        },
      },
      { say: 'Cost per ton is one score, not the whole story. Boards also weigh water quality, how close a field is to the creek, and whether it will last.' },
      { say: 'Build it in a spreadsheet: one row per application, one column per criterion, and a total. Then anyone can see how each score was made.' },
      {
        lab: {
          title: 'Ranking three applications',
          at: 1,
          intro: 'Come to the farm map. Leilani has pinned the three applications where their fields are. Rank them with me.',
          steps: [
            {
              do: 'Read the three pins',
              see: 'Ruiz waterway: $6,600, $11 a ton, 200 feet from the creek. Cover crops: $2,000 a year, $16.67 a ton, half a mile away. Fencing cattle out of the creek: $9,000, soil saved is small.',
            },
            {
              do: 'Look at the fencing project again',
              ask: 'The fencing saves few tons, but cattle now stand in the creek every day. How should it score?',
              replies: ['Last, because its cost per ton is worst', 'High on water quality, since it stops manure and bank damage right in the stream', 'It should be thrown out'],
              right: 1,
              why: 'Cost per ton of soil misses manure and bacteria in the water. That is why rankings use more than one written criterion.',
            },
            {
              do: 'Check the budget',
              ask: 'Ruiz ($6,600) plus fencing ($9,000) is $15,600. Can the first year of cover crops ($2,000) also fit in $20,000?',
              replies: ['Yes: $17,600 is under $20,000', 'No, it goes over', 'Only if Ruiz pays more'],
              right: 0,
              why: '$6,600 + $9,000 + $2,000 = $17,600, leaving $2,400. All three fit this year; next year’s cover crop payment needs its own funding.',
            },
          ],
          record: 'In your own words: why did the ranking need more than cost per ton?',
          after: 'You ranked with numbers and judgment, and wrote both down. That is exactly what a board needs to trust a list.',
        },
      },
      {
        say: 'Now the report. Boards are busy volunteers. Give them one page.',
        board: {
          title: 'A one-page staff report',
          lines: [
            'The question and the budget, first line',
            'The ranked list, with each score',
            'The method, in two sentences',
            'Your recommendation, and what it leaves out',
          ],
        },
      },
      { say: 'Say what you left out. If next year’s cover crop money is not secured, the board must hear it from you, not discover it later.' },
      { say: 'Board meetings of public districts are usually open to the public, and your report becomes a public record. Write as if anyone may read it.' },
      {
        check: {
          ask: 'A board member’s cousin applied but scored lowest. He asks you to move it up. What do you do?',
          replies: ['Move it up quietly', 'Keep the written scores, and note that he should step aside from voting on it', 'Drop the whole ranking'],
          right: 1,
          why: 'That is a conflict of interest. The method and scores stand, and the member should recuse himself. Fair process protects everyone.',
        },
      },
      { say: 'That closes the unit. You have taken a call, sampled a creek, read a contract and ranked a budget. Next unit, the work is yours: one real project.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain to the board, in plain words, why you ranked the fencing project high even though it saves little soil.',
          look: ['water quality', 'manure', 'criteria', 'creek'],
          model: 'Our method scores more than soil. The cattle stand in the creek daily, adding manure and bacteria and breaking down the bank. Fencing them out fixes a water quality problem right at the stream, which the other two projects cannot.',
        },
      },
    ],
    recap: [
      'Cost per ton = yearly cost ÷ tons saved a year; spread one-time costs over the years a practice lasts.',
      'Rank with a written method used for everyone, and more than one criterion: soil, water, distance to the creek.',
      'A board report is one page: question, ranked list, method, recommendation and what it leaves out.',
      'Handle conflicts of interest in the open; the member steps aside.',
    ],
    words: [
      { term: 'cost-effectiveness', means: 'the cost for each unit of result, such as dollars per ton of soil saved' },
      { term: 'criteria', means: 'the written standards used to score and rank' },
      { term: 'staff report', means: 'a short written summary and recommendation for a board' },
      { term: 'conflict of interest', means: 'when a person’s private ties could sway an official decision' },
      { term: 'recuse', means: 'to step aside from a decision because of a conflict of interest' },
    ],
    homework: {
      deed: 'Rank two practices by cost per ton using your state’s real numbers',
      how: '1. Find your state’s EQIP payment schedule on the NRCS site. 2. Pick two practices, such as 340 Cover Crop and 412 Grassed Waterway, and write down their listed rates. 3. For a made-up 40-acre field, choose a soil saving for each and work out cost per ton a year. 4. Write a half-page staff report: the ranking, the method and one thing the numbers leave out.',
      link: 'https://www.nrcs.usda.gov/getting-assistance/payment-schedules',
    },
  },

  // ═════════════════════════════════════════════ UNIT 4 · YOUR PROJECT (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sust301-13',
    title: 'Your project: plan a water and climate fix',
    minutes: 14,
    goals: [
      'Choose a real place you may work on, with its owner’s permission',
      'Set one water goal and one climate action for it',
      'Write a project plan with an inventory, a schedule and safety rules',
    ],
    steps: [
      {
        say: 'For the last four lessons you carry one real project: a small conservation plan for a place you know, done for real and yours to keep.',
        board: {
          title: 'SUST 301 · Lesson 13: Plan your project',
          lines: [
            'Unit 4: Your Project',
            '13 plan · 14 do · 15 check · 16 finish and show',
            'One place, one water goal, one climate action',
            'Today: the plan',
          ],
        },
      },
      { say: 'It is the same work as Meadowbrook and the Ruiz farm, at a size you can do: goals, inventory, concerns, a practice, a check.' },
      {
        say: 'First choose the place. It must be one you can visit often and work on with permission.',
        board: {
          title: 'Choosing the place',
          lines: [
            'Your home lot or yard',
            'A school, church or community garden',
            'A relative’s farm or field, with their say-so',
            'Ask the owner or manager first, in writing',
          ],
        },
      },
      { say: 'If you rent, your landlord decides what changes on the ground. A plan you hand to the owner still counts. So does one that changes only a downspout.' },
      { say: 'Next the goals. One water goal: where does rain go, and what should it do instead? One climate action: something that cuts emissions or stores carbon.' },
      {
        check: {
          ask: 'Which is the best water goal for a home project?',
          replies: ['Save the planet’s water', 'Keep the runoff from the back roof on my lot instead of the street in a 1-inch storm', 'Use less water somehow'],
          right: 1,
          why: 'It names a place, a source and a size you can measure. The others are too broad to plan or check.',
        },
      },
      {
        say: 'Then the inventory, just as on a farm. You already have the tools.',
        board: {
          title: 'Your inventory',
          lines: [
            'A sketch map: buildings, downspouts, slopes, drains',
            'Roof and paved areas, in square feet',
            'Soil type from the Web Soil Survey',
            'Your area’s rainfall from NOAA',
            'Photos of where water goes now',
          ],
        },
      },
      { say: 'On the map, draw arrows for the way water flows. Note where it pools, where soil is bare, and where it leaves the property.' },
      { say: 'Most home roofs drain through downspouts, so each one is a small watershed. Measure the roof section that feeds the downspout you care about.' },
      {
        solve: {
          title: 'One downspout’s storm',
          prompt: 'The back downspout drains a roof section 20 feet by 20 feet. How many gallons does it carry in a 1-inch storm? Use 0.623 gallons per square foot per inch, and round to a whole number.',
          answer: 249,
          tolerance: 1,
          unit: 'gallons',
          hints: [
            'Area: 20 × 20 = 400 square feet.',
            '400 × 1 × 0.623.',
          ],
          solution: 'Area: 20 × 20 = 400 sq ft. Gallons: 400 × 1 × 0.623 = 249.2, about 249 gallons.',
          after: 'About five rain barrels’ worth from one downspout in an ordinary storm. That number will shape your choice of practice.',
        },
      },
      { say: 'Choose practices that fit a home: send a downspout onto lawn, a rain barrel, a rain garden, mulch or plants on bare soil.' },
      { say: 'For the climate action, keep it real and countable: a tree planted, a compost bin instead of trash bags of yard waste, or fewer car trips.' },
      {
        say: 'Now safety and rules. These are part of the plan, not an afterthought.',
        board: {
          title: 'Safety and rules',
          lines: [
            'In the U.S., call 811 before digging, even a small hole',
            'Never climb on the roof; measure from the ground',
            'Keep water at least 10 feet from the foundation',
            'Rainwater rules vary: check your state and HOA',
          ],
        },
      },
      {
        check: {
          ask: 'Your plan includes digging a small test hole by hand. What do you do first?',
          replies: ['Dig where the grass is softest', 'Call or click 811 and wait the days it requires so buried lines are marked', 'Ask a neighbor if they have ever hit a pipe'],
          right: 1,
          why: '811 is free, and most states require it before any digging. Buried gas and power lines can be inches down.',
        },
      },
      { say: 'Last, the schedule. You have four sittings, and the weather gets a vote. Plan the field work for a rainy week if you can.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the place you chose and the one question its owner would most want answered.',
          example: 'My aunt’s garden: “Why does the bottom bed flood every spring?”',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan: the place and whose permission you have, your water goal, your climate action, what your inventory will include, one safety step, and the date you will finish.',
          starter: 'I will help the environment at my house.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: 'Names permission or the owner', uses: 'permission|owner|landlord|my own|agreed|said yes', flags: 'i' },
            { name: 'States a water goal', uses: 'runoff|downspout|rain|water', flags: 'i' },
            { name: 'Names a climate action', uses: 'tree|compost|carbon|emission|trips|mulch', flags: 'i' },
            { name: 'Names a safety step', uses: '811|foundation|roof|safety', flags: 'i' },
            { name: 'Gives a finish date', uses: 'by |deadline|week|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday', flags: 'i' },
          ],
          hints: [
            'Start with the place and the permission in one sentence, then the water goal with a size.',
            'Then the climate action, the inventory items, one safety rule such as calling 811, and the finish date.',
          ],
          solution: 'My project is my parents’ house, and they gave me permission to work on the backyard. My water goal is to keep the runoff from the back downspout, about 249 gallons in a 1-inch storm, on our lot instead of in the street. My climate action is to start a compost bin for yard waste. My inventory will include a sketch map, roof areas, our soil type from the Web Soil Survey and photos of runoff. Before I dig any test hole I will call 811. I will finish by Sunday in three weeks.',
          review: 'The professor looks for a real place with permission, a measurable water goal, a countable climate action, a concrete inventory, a safety step and a date.',
          after: 'That plan can be carried out and checked. Every vague word became a choice.',
        },
      },
      { say: 'Next time you go outside: the storm walk, a test of how fast your soil drinks, and the size of your fix.' },
    ],
    recap: [
      'One place with permission, one measurable water goal, one countable climate action.',
      'Inventory: sketch map, roof and paved areas, soil type, rainfall and photos of water now.',
      'A downspout is a small watershed: area × inches × 0.623 gives gallons.',
      'Call 811 before digging, stay off the roof, keep water 10 feet from the foundation, check local rules.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'downspout', means: 'the pipe that carries water from a roof gutter to the ground' },
      { term: 'rain garden', means: 'a shallow planted basin that catches runoff and lets it soak in' },
      { term: '811', means: 'the free U.S. number to have buried utility lines marked before digging' },
      { term: 'sketch map', means: 'a simple drawn map of a site showing buildings, slopes and water paths' },
    ],
    homework: {
      deed: 'Write your project plan and draw a sketch map of your site',
      how: '1. Get the owner’s permission, in a text or note you can keep. 2. Write your plan: place, water goal, climate action, inventory and a finish date. 3. Draw a sketch map with buildings, downspouts, paved areas and arrows for water flow. 4. Measure the roof section that feeds your chosen downspout, from the ground. 5. Look up your soil on the Web Soil Survey and add it to the plan.',
      link: 'https://websoilsurvey.nrcs.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sust301-14',
    title: 'Your project: measure the site and size the fix',
    minutes: 14,
    goals: [
      'Watch and record where water goes on your site in rain',
      'Run a simple infiltration test and work out its rate',
      'Size your practice from your own numbers',
    ],
    steps: [
      {
        say: 'Today is field work. You will see your site in the rain, measure how fast the soil drinks, and size your fix from your own numbers.',
        board: {
          title: 'SUST 301 · Lesson 14: Measure and size',
          lines: [
            'The storm walk',
            'The infiltration test',
            'Sizing the practice',
            'Keeping a field log',
          ],
        },
      },
      { say: 'Remember the planner who walks the field after a hard rain? You do the same, on a smaller scale.' },
      {
        say: 'The storm walk is simple, but do it safely.',
        board: {
          title: 'The storm walk',
          lines: [
            'Go out in steady rain, never in lightning',
            'Follow the water from each downspout',
            'Photo every spot where it pools or carries soil',
            'Note where it leaves the property',
          ],
        },
      },
      { say: 'If it does not rain this week, a garden hose run onto the roof’s outflow area from the ground shows the same paths. Keep it gentle and brief.' },
      { say: 'Next, how fast does your soil drink? A rain garden only works if water soaks in within a day or two.' },
      {
        lab: {
          title: 'An infiltration test, step by step',
          intro: 'Come to the demonstration table. Leilani has a tub of soil to show you the test you will do at home, once 811 has cleared the spot.',
          steps: [
            {
              do: 'Dig a hole about 8 inches deep with a trowel',
              see: 'The hole is about the width of a coffee can, in the spot you picked for the garden, well away from the house.',
            },
            {
              do: 'Fill it with water and let it drain once',
              see: 'The first fill wets the soil around the hole. Leilani says, “Skip this and you measure dry soil, which drinks too fast at first.”',
            },
            {
              do: 'Refill it and stand a ruler in the hole',
              see: 'She marks the water level on the ruler and notes the time: 2:00.',
            },
            {
              do: 'Read the ruler two hours later',
              ask: 'The water dropped 3 inches in 2 hours. What is the infiltration rate?',
              replies: ['6 inches per hour', '1.5 inches per hour', '0.67 inches per hour'],
              right: 1,
              why: 'Rate = drop ÷ time = 3 ÷ 2 = 1.5 inches per hour. Many extension guides want at least about half an inch an hour for a rain garden.',
            },
          ],
          record: 'In your own words: why do you wet the hole once before you time it?',
          after: 'That is the test extension guides use. Your numbers from home will decide where the garden goes and how deep it should be.',
        },
      },
      { say: 'If the water barely drops, you have heavy clay or a high water table. A rain garden there may stay wet. Choose a barrel or a downspout change instead.' },
      { say: 'Now you try one with numbers from a home test.' },
      {
        solve: {
          title: 'How fast does it drain?',
          prompt: 'At home your refilled test hole drops 2 inches in 4 hours. What is the infiltration rate in inches per hour?',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'inches per hour',
          hints: [
            'Rate = drop ÷ time.',
            '2 inches ÷ 4 hours.',
          ],
          solution: 'Rate = 2 in ÷ 4 h = 0.5 inches per hour.',
          after: 'Half an inch an hour is right at the usual lower limit. A shallow garden would still drain in time.',
        },
      },
      {
        say: 'Now size the fix. A rain garden must hold the storm you chose. Volume in cubic feet is area times rain depth in feet.',
        board: {
          title: 'Sizing a rain garden',
          lines: [
            'Volume = roof area × rain (in) ÷ 12, in cubic feet',
            'Garden area = volume ÷ ponding depth (ft)',
            'Example: 400 sq ft, 1 in: 33.3 cu ft',
            'At 6 in deep (0.5 ft): 33.3 ÷ 0.5 = 67 sq ft',
          ],
        },
      },
      { say: 'This simple method ignores the water that soaks in during the storm, so it errs toward a garden a little too big. That is the safe side.' },
      {
        solve: {
          title: 'Size your rain garden',
          prompt: 'A downspout drains 600 square feet of roof. You want to hold a 1-inch storm in a garden 6 inches deep. How many square feet should the garden be?',
          answer: 100,
          tolerance: 1,
          unit: 'square feet',
          hints: [
            'Volume: 600 × 1 ÷ 12 = 50 cubic feet.',
            'Area: 50 ÷ 0.5 foot.',
          ],
          solution: 'Volume: 600 sq ft × (1 ÷ 12) ft = 50 cu ft. Area: 50 ÷ 0.5 = 100 square feet, say 8 by 12.5 feet.',
          after: 'A hundred square feet is a good weekend’s dig with help. If that is too much for you, a smaller garden plus a barrel is fine.',
        },
      },
      {
        check: {
          ask: 'Your site’s soil drinks only 0.1 inch an hour. What is the wise choice?',
          replies: ['Build the rain garden anyway, but deeper', 'Choose a rain barrel or move the downspout onto a wide lawn instead', 'Skip the project'],
          right: 1,
          why: 'Deeper makes it worse: it would stay wet for days. Fit the practice to the soil, as you did on every farm in this class.',
        },
      },
      {
        say: 'Keep a field log the whole time. It is what makes your project checkable next lesson.',
        board: {
          title: 'The field log',
          lines: [
            'Date and weather',
            'What you did',
            'Numbers, with units',
            'Photos, named by date',
          ],
        },
      },
      { say: 'And the climate action starts now too. Plant the tree, set up the compost bin, or start logging your trips. Write the first entry today.' },
      {
        check: {
          ask: 'Why keep a dated field log with photos?',
          replies: ['It is only for decoration', 'So you and others can check the work and see before and after', 'Because the law requires it'],
          right: 1,
          why: 'A log turns “I think it worked” into evidence. It is also what you will show at the end.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own site’s numbers: roof area, storm size, infiltration rate and the practice size they lead to.',
          example: 'Back roof 400 sq ft, 1-inch storm, 0.8 in/hr soil: rain garden 67 sq ft, 6 inches deep.',
        },
      },
      { say: 'Next time you check everything: your numbers, your plan, and what someone who knows more says about it.' },
    ],
    recap: [
      'Walk the site in steady rain, never in lightning, and photo where water goes.',
      'Infiltration test: wet the hole once, refill, time the drop; rate = drop ÷ hours.',
      'Rain garden area = roof area × rain inches ÷ 12 ÷ ponding depth in feet.',
      'Fit the practice to the soil, and keep a dated field log with photos.',
    ],
    words: [
      { term: 'infiltration', means: 'water soaking into the soil' },
      { term: 'infiltration rate', means: 'how fast water soaks in, in inches per hour' },
      { term: 'ponding depth', means: 'how deep water may stand in a rain garden before it soaks in' },
      { term: 'field log', means: 'a dated record of work, weather, measurements and photos' },
      { term: 'design storm', means: 'the size of rain a practice is built to handle' },
    ],
    homework: {
      deed: 'Do your storm walk and infiltration test, and size your practice',
      how: '1. In steady rain, with no lightning, follow the water from your downspout and take photos. 2. After 811 has marked the lines, dig an 8-inch test hole by hand, at least 10 feet from the house; wet it, refill it and time the drop. 3. Work out the rate. 4. Size your practice from your own numbers, or choose a barrel or downspout change if the soil is slow. 5. Start your climate action and log it.',
      link: 'https://call811.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sust301-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check your numbers a second way',
      'Test your plan against a guide and a list of risks',
      'Get feedback from someone who knows, and log what you change',
    ],
    steps: [
      {
        say: 'Every plan in this class ended with a check. Today it is your turn to check yours, and then make it better.',
        board: {
          title: 'SUST 301 · Lesson 15: Check and improve',
          lines: [
            'Check the numbers a second way',
            'Check against a guide',
            'Check the risks',
            'Get feedback; keep a change log',
          ],
        },
      },
      { say: 'Start with the math. Redo each number a different way. If you used gallons, redo it in cubic feet: one cubic foot is about 7.48 gallons.' },
      {
        solve: {
          title: 'The same storm, a second way',
          prompt: 'Your 600 sq ft roof in a 1-inch storm made 50 cubic feet of water. Using 7.48 gallons per cubic foot, how many gallons is that? It should match 600 × 0.623 closely.',
          answer: 374,
          tolerance: 2,
          unit: 'gallons',
          hints: [
            'Gallons = cubic feet × 7.48.',
            '50 × 7.48.',
          ],
          solution: '50 × 7.48 = 374 gallons. The other way: 600 × 0.623 = 373.8. They agree, so the volume is right.',
          after: 'Two methods, one answer. When they do not agree, you have found your mistake before anyone else did.',
        },
      },
      { say: 'Next, will your garden drain in time? Mosquitoes need standing water for about a week, so a rain garden should empty within 24 to 48 hours.' },
      {
        say: 'Drain time is easy to check.',
        board: {
          title: 'Will it drain in time?',
          lines: [
            'Drain time = ponding depth (in) ÷ rate (in/hr)',
            'Example: 6 in ÷ 0.5 in/hr = 12 hours',
            'Aim: empty within 24 to 48 hours',
            'Too slow? Make it shallower or choose another practice',
          ],
        },
      },
      {
        check: {
          ask: 'Your garden is 6 inches deep and your soil drinks 0.1 inch an hour. Will it drain in time?',
          replies: ['Yes, in 6 hours', 'No: 60 hours is too long, so make it shallower or change the practice', 'Yes, in 0.6 hours'],
          right: 1,
          why: '6 ÷ 0.1 = 60 hours, beyond the 48-hour limit. That is a design change, found on paper instead of in a mosquito season.',
        },
      },
      { say: 'Then the guide. Your state’s extension service almost certainly has a free rain garden or rain barrel guide. Compare your design line by line.' },
      {
        say: 'Now the risks. Walk through each one and write what you will do about it.',
        board: {
          title: 'The risk list',
          lines: [
            'Overflow: where does water go in a bigger storm?',
            'Foundation and neighbors: keep water away from both',
            'Mosquitoes: drain in 48 hours; screen any barrel',
            'Barrel water is not for drinking',
            'Rules: rainwater limits vary; check your state',
          ],
        },
      },
      { say: 'Every rain garden needs an overflow: a low spot on its edge where water leaves safely in a big storm, onto lawn, not toward a house.' },
      { say: 'Collecting rainwater is legal in every state, but a few limit it. Colorado, for one, allows two barrels holding 110 gallons in all at a home.' },
      {
        check: {
          ask: 'Your design sends the garden’s overflow toward the neighbor’s back door. What do you change?',
          replies: ['Nothing, since big storms are rare', 'Move the overflow so it leaves onto lawn or a safe path, away from any building', 'Make the garden deeper so it never overflows'],
          right: 1,
          why: 'Every garden overflows sometimes. Plan where that water goes, and never toward a building, yours or a neighbor’s.',
        },
      },
      { say: 'Last, feedback. Show the plan to someone who knows: an extension office, a Master Gardener help line, a conservation district, or the site’s owner.' },
      { say: 'Ask two questions: what would you change, and what worries you? Write down the answers, even the ones you do not like.' },
      {
        say: 'Then keep a change log. It is a professional habit, and a strong thing to show.',
        board: {
          title: 'The change log',
          lines: [
            'Date',
            'What changed',
            'Why: the check or the person that showed it',
            'What it changed in your numbers',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you know your project will drain in time and where its overflow will go.',
          look: ['drain time', 'depth', 'rate', 'overflow'],
          model: 'My garden is 6 inches deep and my soil drinks 0.8 inches an hour, so it empties in about 7.5 hours, well under 48. In a bigger storm, water leaves through a low notch on the south edge onto the lawn, away from both houses.',
        },
      },
      { say: 'Next time you finish it, show it, and learn to name it on a résumé.' },
    ],
    recap: [
      'Check each number a second way: 1 cubic foot is about 7.48 gallons.',
      'Drain time = depth ÷ rate; aim for 24 to 48 hours.',
      'Plan the overflow, keep water from buildings, screen barrels, and check your state’s rules.',
      'Get feedback from someone who knows and keep a change log of what you changed and why.',
    ],
    words: [
      { term: 'drain time', means: 'how long ponded water takes to soak in' },
      { term: 'overflow', means: 'the planned path for water when a storm is bigger than the design' },
      { term: 'change log', means: 'a dated list of changes to a plan, with the reason for each' },
      { term: 'Master Gardener', means: 'a trained extension volunteer who answers home garden questions' },
      { term: 'peer review', means: 'having someone knowledgeable check your work before it is final' },
    ],
    homework: {
      deed: 'Check your plan, get one person’s feedback and keep a change log',
      how: '1. Redo your volume and size a second way. 2. Work out drain time and fix the design if it is over 48 hours. 3. Find your state extension’s rain garden or rain barrel guide and compare. 4. Write your risk list, with an overflow path. 5. Show the plan to someone who knows, such as an extension office or Master Gardener line, and ask two questions. 6. Write a change log.',
      link: 'https://extension.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sust301-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Finish your project as a one-page plan with numbers and photos',
      'Show it to the person it serves and tell its result',
      'Name it on a résumé and in an interview, and pick what to learn next',
    ],
    steps: [
      {
        say: 'The last lesson. Today you finish the project, show it to a real person, and learn to name it so it helps you get work.',
        board: {
          title: 'SUST 301 · Lesson 16: Finish and show',
          lines: [
            'The finished page',
            'The result, in numbers',
            'Showing it to the owner',
            'Your résumé line and what comes next',
          ],
        },
      },
      {
        say: 'The finished page looks like the plans you wrote for farmers. One page, no more.',
        board: {
          title: 'The finished page',
          lines: [
            'The place, the goal and the owner',
            'Sketch map with before and after photos',
            'Your numbers: area, storm, rate, size',
            'What you did, and your change log in brief',
            'Upkeep: who does what, and when',
          ],
        },
      },
      { say: 'Do not skip upkeep. A rain garden needs weeding and mulch; a barrel needs emptying before a freeze. A plan with no owner for upkeep fades in a year.' },
      { say: 'Next the result, as a number. The best one is what your fix does in a whole year, not just one storm.' },
      {
        solve: {
          title: 'A year of rain kept on site',
          prompt: 'Your downspout drains 400 sq ft of roof. Your area gets about 35 inches of rain a year, and your fix captures about 80% of it. How many gallons a year stay on your lot? Use 0.623 gallons per sq ft per inch.',
          answer: 6978,
          tolerance: 30,
          unit: 'gallons a year',
          accept: ['6,978'],
          hints: [
            'Rain off the roof in a year: 400 × 35 × 0.623.',
            '8,722 gallons. Take 80% of it.',
          ],
          solution: 'Yearly runoff: 400 × 35 × 0.623 = 8,722 gallons. Captured: 0.80 × 8,722 = 6,978 gallons a year.',
          after: 'Nearly 7,000 gallons a year that soak in instead of running to the street. That is a line worth putting on the page.',
        },
      },
      { say: 'Be honest about the estimate. Say “about,” say what you assumed, and say how you would measure it better, as you did for Mill Creek.' },
      { say: 'Count your climate action the same way: trees planted, pounds of yard waste composted, or miles not driven, with the date you started.' },
      {
        check: {
          ask: 'Which is the stronger way to state your result?',
          replies: ['It helps the environment a lot', 'About 7,000 gallons a year kept on site, from roof area, rainfall and 80% capture', 'Millions of gallons saved'],
          right: 1,
          why: 'A real number, with how you got it, is believable and checkable. Vague or inflated claims make people stop trusting the rest.',
        },
      },
      { say: 'Now show it. Sit down with the owner for ten minutes. Walk them through the page and the upkeep, and ask if anything is unclear.' },
      {
        say: 'Then name it for work. A résumé line says what you did, with what, and the result.',
        board: {
          title: 'Naming it',
          lines: [
            'Verb + what + how + result',
            'Designed a rain garden for a home roof using',
            'soil tests and runoff math; keeps ~7,000 gal/yr on site',
            'In interviews: situation, task, action, result',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, your task, what you did, and the result, including what you changed after feedback.' },
      {
        code: {
          title: 'Your résumé line and project summary',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short paragraph you could say in an interview: the situation, what you did, the result in numbers, and one thing you changed after checking.',
          starter: 'Did a project about water.',
          tests: [
            { name: 'Two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Planned|Built|Installed|Led|Created|Measured|Mapped)\\b' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Mentions a change after checking or feedback', uses: 'changed|revised|moved|adjusted|feedback|improved', flags: 'i' },
          ],
          hints: [
            'Line one: a verb, what you built, how, and the result, such as “Designed a rain garden … keeps about 7,000 gallons a year on site.”',
            'Then a blank line, and the story: the situation, your steps, the number, and the change you made after feedback.',
          ],
          solution: 'Designed a 67 sq ft rain garden for a home roof using soil infiltration tests and runoff math; keeps about 7,000 gallons a year on site.\n\nRain from our back roof was running across the yard into the street. I mapped the water, measured the roof and ran an infiltration test, then sized a rain garden to hold a 1-inch storm. After an extension volunteer reviewed it, I moved the overflow away from the neighbor’s house and made it shallower so it drains in about 8 hours. It now keeps about 7,000 gallons a year on our lot.',
          review: 'The professor looks for a strong verb, a real result in numbers, a clear method, and an honest change made after checking.',
          after: 'That is a line and a story an employer remembers. It shows you can plan, measure, take feedback and finish.',
        },
      },
      {
        say: 'Where next? Here are real paths from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'Volunteer: NRCS Earth Team or a watershed group',
            'Jobs: soil conservationist, district technician',
            'Certifications: CPESC, Certified Crop Adviser',
            'Classes: soil science, GIS, hydrology',
          ],
        },
      },
      { say: 'Federal soil conservationist jobs are posted on USAJOBS. Conservation districts and watershed groups hire technicians and often take volunteers.' },
      {
        check: {
          ask: 'You want to grow from this project toward a conservation job. What is a strong next step?',
          replies: ['Wait until someone notices your rain garden', 'Volunteer with a conservation district or watershed group, and add it to your portfolio', 'Buy expensive software first'],
          right: 1,
          why: 'Volunteering builds real experience and references, and the people there know who is hiring. Your project page is the start of the portfolio.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the one thing from this class you will use first, and the next step you will take, with a date.',
          example: 'I will use the runoff math to check our church’s parking lot, and email the conservation district about volunteering by the 15th.',
        },
      },
      { say: 'You started this class with a raindrop on a cornfield. You end it with a plan you built, checked and finished. Thank you. Go keep some water clean.' },
    ],
    recap: [
      'The finished page holds the place, goal, map, photos, numbers, what you did, the change log and upkeep.',
      'State the result as an honest yearly number, with how you estimated it.',
      'A résumé line is verb + what + how + result; an interview story adds situation, task and what you changed.',
      'Next steps: volunteer, look at district and NRCS jobs, and build skills such as GIS and soil science.',
    ],
    words: [
      { term: 'upkeep', means: 'the regular care a practice needs to keep working' },
      { term: 'portfolio', means: 'a collection of your finished work to show employers' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'Earth Team', means: 'the NRCS volunteer program' },
      { term: 'CPESC', means: 'Certified Professional in Erosion and Sediment Control, a professional credential' },
    ],
    homework: {
      deed: 'Finish your project page, show it to the owner and write your résumé line',
      how: '1. Make your one-page project page: place, goal, sketch map, before and after photos, numbers, what you did, change log and upkeep. 2. Work out a yearly result and state how you estimated it. 3. Sit down with the owner for ten minutes and walk them through it. 4. Write your résumé line and interview story. 5. Save it all in one folder as your portfolio piece.',
      link: 'https://www.usajobs.gov',
    },
  },
];

export const EXAM = [
  {
    ask: 'Rain falls on three neighboring farms that all slope toward the same creek. Together, the land that drains to that creek is called',
    replies: ['A floodplain', 'An aquifer', 'A watershed', 'A conservation district'],
    right: 2,
    why: 'A watershed is all the land that drains to one outlet. Farms inside it share the water, so what leaves one affects those below.',
  },
  {
    ask: 'After a storm, a creek turns muddy and later grows a thick algae bloom. Which pair of pollutants most likely explains both?',
    replies: ['Sediment and nutrients such as phosphorus', 'Pathogens and salt', 'Pesticides and oil', 'Nitrate and carbon monoxide'],
    right: 0,
    why: 'Mud is sediment. Phosphorus and nitrogen feed algae. Phosphorus rides on the soil that made the water muddy.',
  },
  {
    ask: 'A fertilizer plant’s drain pipe and a thousand fields’ runoff both reach a river. Which statement is right?',
    replies: ['Both are point sources', 'Both are nonpoint sources', 'The pipe is a point source; the fields are nonpoint', 'The fields are point; the pipe is nonpoint'],
    right: 2,
    why: 'A pipe is one place, so it is a point source and needs a permit. Runoff from many fields is nonpoint, which is why fixes are mostly voluntary.',
  },
  {
    ask: 'A grass filter strip is put at the edge of a field where runoff already pours in a concentrated stream from a gully. What happens?',
    replies: ['It stops all the flow', 'It makes the gully worse by trapping soil', 'Nothing; filter strips only work on flat ground', 'The water rushes through; a grassed waterway is needed first'],
    right: 3,
    why: 'Buffers work on spread-out flow. Concentrated water needs a shaped, grassed channel to carry it safely.',
  },
  {
    ask: 'A 15-acre field gets 2 inches of rain and 20% runs off. One acre-inch is about 27,154 gallons. About how much water runs off?',
    replies: ['40,700 gallons', '163,000 gallons', '543,000 gallons', '814,600 gallons'],
    right: 1,
    why: '15 × 2 = 30 acre-inches. 30 × 27,154 = 814,620 gallons fell. Twenty percent of that is about 162,900, so roughly 163,000.',
  },
  {
    ask: 'Which pairing of problem and fix is best matched?',
    replies: ['A long, steep slope: a pond', 'Cattle trampling a stream bank: more fertilizer', 'A gully in the middle of a field: a rain barrel', 'A long, steep slope: contour farming or terraces'],
    right: 3,
    why: 'Shortening the run of water on a long slope is what contour farming and terraces do. Match the practice to how the water moves.',
  },
  {
    ask: 'A farm digester prevents 300 kilograms of methane from escaping. Using a factor of 28, how many metric tons of CO2e is that?',
    replies: ['0.3', '8.4', '84', '840'],
    right: 1,
    why: '300 × 28 = 8,400 kg CO2e, which is 8.4 metric tons. Mind the kilograms-to-tons step.',
  },
  {
    ask: 'Soil gains 10 tons of carbon over a few years. About how many tons of CO2 were taken from the air (1 ton C = 3.67 tons CO2)?',
    replies: ['36.7', '2.7', '12', '3.7'],
    right: 0,
    why: '10 × 3.67 = 36.7 tons of CO2. The factor comes from CO2 weighing 44 for every 12 of carbon.',
  },
  {
    ask: 'Why is soil carbon storage no excuse to ignore a farm’s other emissions?',
    replies: ['Soil never stores carbon', 'Methane is a harmless gas', 'Storage levels off and can be lost again, while emissions keep adding', 'Carbon in soil makes nitrous oxide'],
    right: 2,
    why: 'Soil can hold only so much and releases carbon if disturbed. Emissions repeat every year, so both jobs matter.',
  },
  {
    ask: 'In what order does a good conservation planner work?',
    replies: ['Practices, then the map, then goals', 'Cost-share, then goals, then the soil survey', 'Soil survey, then practices, then the farmer’s goals', 'The farmer’s goals, then an inventory of the land, then concerns and practices, then checks'],
    right: 3,
    why: 'Goals first, then facts about the land, then the problems and the practices that fit, then a check afterward. Plans that start with practices often do not fit the farmer.',
  },
  {
    ask: 'Runoff from a field totals 0.5 million gallons and carries 4 mg/L of nitrate-N. About how many pounds of nitrogen left the field (1 mg/L in a million gallons = 8.34 lb)?',
    replies: ['16.7', '2', '33.4', '4,170'],
    right: 0,
    why: 'Load = 0.5 × 4 × 8.34 = 16.7 pounds. An answer in the thousands usually means gallons were used where million gallons belonged.',
  },
  {
    ask: 'In the soil loss equation A = R × K × LS × C × P, which two factors does a farmer change by adopting no-till and contour rows?',
    replies: ['R and K', 'C and P', 'K and LS', 'R and P'],
    right: 1,
    why: 'No-till changes cover and management, C; contour rows are a support practice, P. R comes from the climate and K from the soil.',
  },
  {
    ask: 'A field gets 160 lb of nitrogen per acre and yields 180 bushels of corn. Using 0.67 lb N per bushel removed, about what is the surplus per acre?',
    replies: ['120 lb', '0 lb', '39 lb', '80 lb'],
    right: 2,
    why: 'Removed: 180 × 0.67 = 121 lb. Surplus: 160 − 121 = 39 lb per acre, nitrogen at risk of loss to water or air.',
  },
  {
    ask: 'A report lists a farm’s fertilizer emissions as 50 kg of N2O-N. Before multiplying by the GWP, what must you do?',
    replies: ['Multiply by 3.67', 'Divide by 1,000', 'Nothing, it is ready', 'Multiply by 44/28 to get kilograms of N2O'],
    right: 3,
    why: 'N2O-N counts only the nitrogen. Multiply by 44/28 to get the mass of N2O, then by its GWP. The 3.67 factor is for carbon to CO2.',
  },
  {
    ask: 'A farmer asks a soil conservationist whether EQIP will pay for her new grassed waterway. What is the honest answer?',
    replies: ['Applications are ranked against others, so funding is possible but not promised', 'Yes, every application is paid', 'No, EQIP pays only for buildings', 'Only if she skips the practice standard'],
    right: 0,
    why: 'EQIP applications are scored and ranked within a yearly budget. A good office helps her apply and never promises the payment.',
  },
  {
    ask: 'Three E. coli samples at a swimming spot read 100, 200 and 400 per 100 mL. What should be compared with EPA’s criterion of 126?',
    replies: ['The highest reading, 400', 'The lowest reading, 100', 'Their geometric mean, 200', 'The first reading only'],
    right: 2,
    why: 'Bacteria counts swing a lot, so the criterion uses a geometric mean: the cube root of 100 × 200 × 400 = 200, which is above 126.',
  },
  {
    ask: 'A carbon program will not pay a farmer for no-till he has used for ten years. Which principle is it applying?',
    replies: ['Additionality', 'Leakage', 'Permanence', 'Verification'],
    right: 0,
    why: 'Credits pay for reductions that would not have happened anyway. A practice already in place adds no new ton.',
  },
  {
    ask: 'A waterway costs $8,000 and lasts 10 years, saving 50 tons of soil a year. What is its cost per ton saved?',
    replies: ['$160', '$16', '$1.60', '$800'],
    right: 1,
    why: 'Yearly cost: $8,000 ÷ 10 = $800. Per ton: $800 ÷ 50 = $16. Spreading one-time costs over the years lets you compare them with yearly practices.',
  },
  {
    ask: 'A rain garden will be 6 inches deep, and the soil drinks 0.25 inch an hour. Is the design sound?',
    replies: ['Yes, it drains in 1.5 hours', 'Yes, depth does not matter', 'No, rain gardens must be at least 2 feet deep', 'Yes: 6 ÷ 0.25 = 24 hours, within the 24 to 48 hour aim'],
    right: 3,
    why: 'Drain time = depth ÷ rate = 24 hours. Emptying within 24 to 48 hours keeps mosquitoes from breeding.',
  },
  {
    ask: 'You plan to dig a test hole by hand for a rain garden in the U.S. What comes first?',
    replies: ['Dig near the foundation, where water collects', 'Contact 811 so buried utility lines are marked', 'Wait for a thunderstorm to see the flow', 'Fill the spot with gravel'],
    right: 1,
    why: '811 is free and required in most states before digging. Keep the garden at least 10 feet from the house, and never work in lightning.',
  },
];
