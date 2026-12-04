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
      'Name what runoff carries and what each pollutant does downstream',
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
          after: 'More than 160,000 gallons from one storm on one field. Cover crops and residue cut that share, which is why they come up next.',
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
            'The same as burning a lot of fuel, from one pond',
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
    replies: ['It stops all the flow', 'The water rushes through; a grassed waterway is needed first', 'It makes the gully worse by trapping soil', 'Nothing; filter strips only work on flat ground'],
    right: 1,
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
    replies: ['Practices, then the map, then goals', 'The farmer’s goals, then an inventory of the land, then concerns and practices, then checks', 'Cost-share, then goals, then the soil survey', 'Soil survey, then practices, then the farmer’s goals'],
    right: 1,
    why: 'Goals first, then facts about the land, then the problems and the practices that fit, then a check afterward. Plans that start with practices often do not fit the farmer.',
  },
];
