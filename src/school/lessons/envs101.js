// ENVS 101 — Environmental Science. Professor Wendell Pickersgill, the Fern Room (the
// Hall of Natural Sciences). Earth's systems and the cycles of matter, energy
// sources and their trade-offs, pollution, water and waste, and climate change and
// what can be done — a first, broad look, written for any major. Its stations: 0 the
// demonstration table (the solar panel, the carbon dioxide graph), 1 the microscopes
// (pond water; Lucia), 2 the glasshouse door (the bagged leaf; Hassan). The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'envs101-1',
    title: 'Earth systems and the cycles of matter',
    minutes: 13,
    goals: [
      'Describe Earth as a set of linked systems that recycle matter',
      'Trace water, carbon and nitrogen through their cycles',
      'Work out how long matter stays in a reservoir',
    ],
    steps: [
      {
        say: 'Welcome. I am Professor Pickersgill, and this class is for everyone, whatever you plan to study. You live on this planet, so it is your subject.',
        board: {
          title: 'ENVS 101 · Lesson 1: Earth systems and cycles',
          lines: [
            'Earth as a system: four spheres',
            'Matter cycles; energy flows through',
            'The water cycle',
            'The carbon and nitrogen cycles',
          ],
        },
      },
      { say: 'A system is parts that affect each other. Change one part and the others respond. Environmental science is mostly about following those responses.' },
      {
        say: 'We split Earth into four spheres. They overlap everywhere: a tree is in the biosphere, drinks from the hydrosphere and stands in the geosphere.',
        board: {
          title: 'The four spheres',
          lines: [
            'Atmosphere: the air, a thin layer of gas',
            'Hydrosphere: all the water, liquid, ice and vapor',
            'Geosphere: rock, soil and the deep Earth',
            'Biosphere: all living things',
          ],
        },
      },
      { say: 'Energy and matter differ here. Sunlight comes in and heat goes out, so energy flows through. Matter hardly leaves or arrives. It is reused.' },
      { say: 'So every atom in your body has been in something else before. Your carbon may have been in air, a leaf, a cow, a rock. That reuse is a cycle.' },
      {
        say: 'Start with water. The sun drives it. Heat lifts water as vapor, it cools into clouds, falls as rain or snow, and runs back down.',
        board: {
          title: 'The water cycle',
          lines: [
            'Evaporation: liquid to vapor, driven by the sun',
            'Transpiration: plants release water vapor from leaves',
            'Condensation: vapor cools into cloud droplets',
            'Precipitation: rain, snow; then runoff or infiltration',
            'About 97% of Earth’s water is salt water in the oceans',
          ],
        },
      },
      { say: 'Of the fresh water, which is the other 3%, most is frozen in ice sheets and glaciers or deep in the ground. Rivers and lakes hold a tiny share.' },
      {
        check: {
          ask: 'Rain soaks into a field. Which word names water moving down into the soil, not across the surface?',
          replies: ['Runoff', 'Infiltration', 'Transpiration'],
          right: 1,
          why: 'Infiltration is water entering the soil. Runoff flows over the surface to streams. Transpiration is plants releasing water vapor back to the air.',
        },
      },
      {
        lab: {
          title: 'A leaf that makes rain',
          at: 2,
          intro: 'Come to the glasshouse door. Hassan tied a clear bag over one leaf of a potted geranium a few hours ago. Let’s see.',
          steps: [
            {
              do: 'Look at the bagged leaf',
              see: 'The inside of the bag is misted, with droplets running down. The soil is covered so nothing evaporates from it, and nobody sprayed the leaf.',
            },
            {
              do: 'Trace the water',
              ask: 'Where did the droplets come from?',
              replies: ['From the soil, up through the roots and out of the leaf as vapor', 'From the air, through the plastic', 'The plant makes water from sunlight'],
              right: 0,
              why: 'Roots take up soil water, and it leaves through tiny pores in the leaf as vapor. That is transpiration, and the cool bag condensed it. A big tree moves hundreds of liters on a hot day.',
            },
            {
              do: 'Look at the pitcher plant',
              see: 'The pitcher plant grows in poor soil, and its tall pitcher holds fluid with a few drowned flies at the bottom. Hassan feeds it flies on purpose.',
            },
            {
              do: 'Ask why it eats flies',
              ask: 'What is the plant getting from the flies?',
              replies: ['Water', 'Nitrogen, which the soil here lacks', 'Carbon dioxide'],
              right: 1,
              why: 'Proteins and DNA contain nitrogen, and poor soil has little the plant can use. The flies bring it into the plant. That is a piece of the nitrogen cycle on a small scale.',
            },
            {
              do: 'Look at the patch of dwarf wheat',
              ask: 'Where does most of a wheat plant’s carbon come from?',
              replies: ['The soil', 'Carbon dioxide in the air', 'The water it drinks'],
              right: 1,
              why: 'Photosynthesis pulls carbon dioxide from the air and builds it into sugar. Roughly half of a plant’s dry weight is carbon that started as air. That surprises most people.',
            },
          ],
          record: 'In your own words: name one cycle you saw a piece of, and say what moved from where to where.',
          after: 'Three cycles in one glass room: water, nitrogen and carbon. Now we will give each its own diagram.',
        },
      },
      {
        say: 'Carbon cycles between air, living things, oceans and rock. Plants take it in. Respiration, decay and burning put it back.',
        board: {
          title: 'The carbon cycle',
          lines: [
            'Photosynthesis: CO₂ in the air → sugar in plants',
            'Respiration and decay: carbon back to CO₂',
            'Oceans absorb and release CO₂ at the surface',
            'Fossil fuels: carbon buried for millions of years',
            'Burning them returns that carbon to the air in a blink',
          ],
        },
      },
      {
        check: {
          ask: 'Burning coal moves carbon from where to where?',
          replies: ['From the atmosphere to the geosphere', 'From the biosphere to the ocean', 'From the geosphere to the atmosphere'],
          right: 2,
          why: 'Coal is ancient plant carbon locked in rock. Burning releases it as CO₂ into the air. It is a slow reservoir emptied into a fast one, which is why it matters.',
        },
      },
      {
        say: 'Nitrogen is trickier. Nearly four-fifths of air is nitrogen gas, N₂, but most living things cannot use it. Its two atoms are bound too tightly.',
        board: {
          title: 'The nitrogen cycle',
          lines: [
            'Fixation: bacteria (and lightning) turn N₂ into usable forms',
            'Nitrification: other bacteria turn ammonia into nitrate',
            'Assimilation: plants take up nitrate and build protein',
            'Ammonification: decomposers return ammonia from waste',
            'Denitrification: bacteria turn nitrate back to N₂',
          ],
        },
      },
      { say: 'People joined the cycle. Since the early 1900s, factories fix nitrogen as fertilizer. It feeds billions, and it runs off into waterways: lesson three.' },
      {
        check: {
          ask: 'Air is mostly nitrogen. So why do farmers still need to add nitrogen fertilizer?',
          replies: [
            'Plants cannot use N₂ from the air, only fixed forms like nitrate and ammonia',
            'Air nitrogen is poisonous to plants',
            'Fertilizer is the only way nitrogen gets fixed',
          ],
          right: 0,
          why: 'The N₂ triple bond is too strong for plants to break. Soil bacteria, lightning and factories fix it into usable forms. Crops remove nitrate from soil, so it must be restored.',
        },
      },
      {
        say: 'One tool ties these together. A reservoir is a stock of something, and a flow is how fast it moves. How long a molecule stays depends on both.',
        board: {
          title: 'Residence time',
          lines: [
            'residence time = amount in the reservoir ÷ flow rate',
            'Example: a lake holds 90 million m³',
            'A river carries 30 million m³ through each year',
            '90 ÷ 30 = 3 years',
          ],
        },
      },
      {
        solve: {
          title: 'How long does water stay in the reservoir?',
          prompt: 'A reservoir holds 600 million m³ of water. Rivers feed it and drain it at a steady 30 million m³ per year. What is the average residence time, in years?',
          answer: 20,
          unit: 'years',
          hints: [
            'Residence time = stock ÷ flow. What is the stock, and what is the flow per year?',
            '600 million ÷ 30 million = ?',
          ],
          solution: 'Residence time = amount ÷ flow = 600,000,000 m³ ÷ 30,000,000 m³/yr = 20 years. On average, a water molecule spends about two decades in this reservoir.',
          after: 'Slow reservoirs, such as deep groundwater, are the ones that are hard to clean. Pollution lingers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is matter described as cycling on Earth while energy is described as flowing through?',
          look: ['sun', 'heat', 'reused', 'atoms', 'cycle'],
          model: 'The same atoms are used over and over: carbon, water and nitrogen move among air, water, soil and life. Energy comes in as sunlight, does its work and leaves as heat to space, so it passes through once.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask what happens when people burn, dam and harvest at scale. We begin with energy.' },
    ],
    recap: [
      'Earth’s four spheres (atmosphere, hydrosphere, geosphere, biosphere) interact. Matter cycles; energy flows through and leaves as heat.',
      'Water: evaporation, transpiration, condensation, precipitation, runoff or infiltration. About 97% of Earth’s water is salty.',
      'Carbon moves by photosynthesis, respiration and burning; nitrogen needs fixing by bacteria or factories before most life can use it.',
      'Residence time = reservoir amount ÷ flow rate.',
    ],
    words: [
      { term: 'system', means: 'a set of parts that affect one another' },
      { term: 'transpiration', means: 'the release of water vapor from plant leaves' },
      { term: 'infiltration', means: 'water soaking down into soil' },
      { term: 'reservoir', means: 'a stock of matter in the cycle, such as the oceans or the atmosphere' },
      { term: 'nitrogen fixation', means: 'turning nitrogen gas into ammonia or nitrate that living things can use' },
      { term: 'fossil fuel', means: 'coal, oil or natural gas, formed from ancient life buried for millions of years' },
      { term: 'residence time', means: 'the average time matter stays in a reservoir: amount ÷ flow' },
    ],
    homework: {
      deed: 'Trace one meal through the carbon and nitrogen cycles',
      how: 'Pick one thing you ate today. On paper, draw where its carbon came from (the air, through a plant), where its nitrogen came from (soil bacteria or fertilizer), and where its carbon goes when you breathe out. Label each arrow with one of this lesson’s cycle words.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'envs101-2',
    title: 'Energy sources and their trade-offs',
    minutes: 13,
    goals: [
      'Separate power from energy and use kilowatt-hours',
      'Compare the main energy sources on supply, cost and effects',
      'Judge a source by the same yardstick as the others',
    ],
    steps: [
      {
        say: 'Everything people do uses energy: light, food, travel, steel. Today we compare where it comes from, and what each way costs.',
        board: {
          title: 'ENVS 101 · Lesson 2: Energy sources',
          lines: [
            'Power versus energy: watts and kilowatt-hours',
            'Fossil fuels, nuclear, hydro, wind, solar',
            'Cost, supply, and effects',
            'A fair comparison, not a favorite',
          ],
        },
      },
      {
        say: 'First, a distinction that trips up almost everyone. Power is how fast energy is used. Energy is the total used over time.',
        board: {
          title: 'Power and energy',
          lines: [
            'Power: watts (W) or kilowatts (kW), a rate',
            'Energy: watt-hours or kilowatt-hours (kWh), a total',
            'energy = power × time',
            '100 W bulb for 10 hours = 1,000 Wh = 1 kWh',
            'Your electric bill charges by the kWh',
          ],
        },
      },
      { say: 'Think of a car. Speed is power. Distance traveled is energy. A fast car for a short time can go less far than a slow one for a day.' },
      {
        check: {
          ask: 'A 2,000 W hair dryer runs for 15 minutes (0.25 hour). How much energy did it use?',
          replies: ['0.5 kWh', '2 kWh', '8 kWh'],
          right: 0,
          why: 'Energy = power × time: 2 kW × 0.25 h = 0.5 kWh. If you chose 2 kWh, you used the power and forgot the time.',
        },
      },
      {
        say: 'Now sources. Fossil fuels, coal, oil and natural gas, supply roughly 80% of the world’s energy. They are dense, easy to store and cheap.',
        board: {
          title: 'Fossil fuels',
          lines: [
            'Coal, oil, natural gas: ancient life, finite',
            'Dense, storable, reliable, usually cheap',
            'Burning gives CO₂ plus air pollution (soot, SO₂, NOₓ)',
            'Gas burns cleaner than coal; both are fossil carbon',
            'Mining and drilling disturb land and water',
          ],
        },
      },
      { say: 'They are nonrenewable, because they form over millions of years and we use them in a few centuries. And a thermal power plant wastes heat.' },
      { say: 'A typical coal or gas steam plant turns only about a third of its fuel’s energy into electricity. The rest leaves as heat to the air or a river.' },
      {
        lab: {
          title: 'A solar panel under a lamp',
          at: 0,
          intro: 'Come to the demonstration table. We have a small solar panel, a bright lamp and a meter that reads panel output out of 100.',
          steps: [
            {
              do: 'Face the panel square to the lamp',
              see: 'The meter reads 100, full output for this lamp. Fix it there as your baseline.',
            },
            {
              do: 'Tilt the panel 60° away',
              ask: 'About what will the meter read now?',
              replies: ['About 50', 'About 86', 'About 10'],
              right: 0,
              why: 'Slanting light spreads over more area, so the panel catches less. Output follows the cosine of the angle off square-on, and cos 60° is 0.5. That is why panels are tilted toward the sun.',
            },
            {
              do: 'Switch the lamp off',
              see: 'The meter drops to zero at once. Solar panels make power only when light hits them.',
            },
            {
              do: 'Think about night and clouds',
              ask: 'What does a solar-heavy grid need for the hours when the sun is down?',
              replies: ['Storage or other sources to fill in', 'Nothing; panels store sunlight', 'Brighter panels'],
              right: 0,
              why: 'Panels do not store energy. A grid with lots of solar relies on batteries or other power plants at night and in storms. Matching supply to demand is the central challenge of renewables.',
            },
          ],
          record: 'In your own words: what is one thing a solar panel does well, and one limit this demonstration showed?',
          after: 'Sun, wind and rain make renewables clean to run but variable. The question is how to make that work.',
        },
      },
      {
        say: 'A useful figure is capacity factor: the energy a plant makes in a year, divided by what it would make running at full power the whole time.',
        board: {
          title: 'Capacity factor',
          lines: [
            'CF = actual energy ÷ (rated power × hours)',
            '100 MW plant × 8,760 hours = 876,000 MWh at best',
            'It actually made 262,800 MWh → 30%',
            'Nuclear plants often run above 90%; wind and solar less',
          ],
        },
      },
      {
        say: 'Others have trade-offs too. Nuclear makes no CO₂ while running and runs nearly nonstop, but plants cost a lot to build and the waste needs storage.',
        board: {
          title: 'Other sources, in brief',
          lines: [
            'Nuclear: low carbon, steady; costly build, spent fuel',
            'Hydro: steady, storable; dams change rivers and fish runs',
            'Wind and solar: cheap to run, no fuel; variable output',
            'Biomass: wood, crops; not carbon-free if grown slowly',
            'Geothermal: steady heat from underground; few good sites',
          ],
        },
      },
      {
        check: {
          ask: 'A plant is rated at 50 MW but made energy equal to running at 25 MW all year. What is its capacity factor?',
          replies: ['25%', '50%', '75%'],
          right: 1,
          why: 'CF = actual ÷ possible = 25 MW ÷ 50 MW = 0.5, or 50%. Rated power is the most a plant can do, not what it does on average.',
        },
      },
      { say: 'Low capacity factor is not a flaw to hide. A wind farm burns no fuel, so its variable output has to be planned around, not ignored.' },
      { say: 'To compare fairly, use one yardstick. One is lifecycle emissions: grams of CO₂-equivalent per kilowatt-hour, counting building and fuel too.' },
      {
        say: 'These are rough medians from the IPCC’s review of many studies. The point is the scale: coal and gas are far above the rest.',
        board: {
          title: 'Lifecycle emissions, g CO₂-eq per kWh (about)',
          lines: [
            'Coal: about 820',
            'Natural gas: about 490',
            'Solar PV: about 45 · Hydro: about 25',
            'Nuclear: about 12 · Wind: about 11',
            'But emissions are only one yardstick: land, waste, cost too',
          ],
        },
      },
      {
        solve: {
          title: 'What a space heater costs',
          prompt: 'A 1,500 W space heater runs 4 hours a day for 30 days. Electricity costs $0.16 per kWh. What is the cost, in dollars?',
          answer: 28.8,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'First, energy per day in kWh: 1.5 kW × 4 hours.',
            '6 kWh a day × 30 days = 180 kWh. Multiply by $0.16.',
          ],
          solution: '1,500 W = 1.5 kW. Per day: 1.5 × 4 = 6 kWh. Over 30 days: 180 kWh. Cost = 180 × $0.16 = $28.80.',
          after: 'Heating is where home energy goes. A small saving there beats a big saving on a phone charger.',
        },
      },
      {
        note: {
          prompt: 'Pick any two energy sources. Write one advantage and one drawback of each in your own words.',
          example: 'Wind: no fuel, but output varies with weather. Coal: reliable and cheap, but heavy CO₂ and air pollution.',
        },
      },
      { pause: PAUSE },
      { say: 'No source is free of effects. The skill is naming them honestly and comparing them on the same scale. Next, what we put into the air and water.' },
    ],
    recap: [
      'Power is a rate (W, kW); energy is a total (kWh) = power × time.',
      'Fossil fuels give about 80% of the world’s energy: dense and cheap, but they emit CO₂ and are finite.',
      'Capacity factor = actual energy ÷ (rated power × hours). Nuclear is high, wind and solar are lower because the wind and sun vary.',
      'Compare sources on the same yardstick, such as lifecycle g CO₂ per kWh, and also on land, waste, cost and reliability.',
    ],
    words: [
      { term: 'kilowatt-hour', means: 'a unit of energy: using 1,000 watts for one hour' },
      { term: 'renewable', means: 'an energy source that is replaced naturally on a human timescale, such as sun, wind, or flowing water' },
      { term: 'nonrenewable', means: 'an energy source that forms far slower than we use it, such as coal, oil, gas or uranium' },
      { term: 'capacity factor', means: 'actual energy made divided by what a plant would make at full power all year' },
      { term: 'lifecycle emissions', means: 'greenhouse gases from building, fueling and running a source, per unit of energy' },
      { term: 'intermittent', means: 'available only some of the time, as sun and wind are' },
    ],
    homework: {
      deed: 'Read your electric bill and find your kWh and price',
      how: 'Find a recent electric bill (yours or your family’s, on paper or in an app). Write down the kWh used in the month and the price per kWh. Divide the month’s kWh by the days in it to find your daily energy. Pick one appliance, find its watts on its label, and work out its share of a day.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'envs101-3',
    title: 'Pollution, water and waste',
    minutes: 13,
    goals: [
      'Sort pollution by kind and by point or nonpoint source',
      'Explain how nutrients cause dead zones in water',
      'Rank waste choices and read a concentration in parts per million',
    ],
    steps: [
      {
        say: 'Pollution is anything added to air, water or soil at a level that harms living things or their use. Whether something harms depends on how much.',
        board: {
          title: 'ENVS 101 · Lesson 3: Pollution, water, waste',
          lines: [
            'Pollutants: kinds and sources',
            'Air pollution you can name',
            'Water: nutrients, treatment, dead zones',
            'Waste: the order of choices',
          ],
        },
      },
      { say: 'Two ways to sort it. By what it is: chemical, particle, nutrient, heat, noise. And by where it enters: a pipe or a whole landscape.' },
      {
        say: 'A point source is one identifiable place, like a factory pipe. A nonpoint source is spread out, like fertilizer washing off thousands of fields.',
        board: {
          title: 'Point and nonpoint',
          lines: [
            'Point: a smokestack, a factory or sewage outfall pipe',
            'Nonpoint: farm runoff, road salt, lawn chemicals',
            'Point sources are easier to find and regulate',
            'Nonpoint sources are the hard ones to fix',
          ],
        },
      },
      {
        check: {
          ask: 'Oil washes off a city’s streets into a creek after every rain. Which kind of source is that?',
          replies: ['A nonpoint source, since it comes from the whole area', 'A point source, since it ends at one creek', 'Neither; oil is not a pollutant'],
          right: 0,
          why: 'The oil comes off thousands of surfaces, not one pipe, so it is nonpoint. The creek is where it ends up, not where it enters.',
        },
      },
      {
        say: 'In the air, a few pollutants do most of the harm. In the U.S. six common ones are tracked by name, such as ozone, fine particles and sulfur dioxide.',
        board: {
          title: 'Air pollutants to know',
          lines: [
            'Particles (PM2.5): under 2.5 µm; deep in the lungs',
            'Ground-level ozone: smog, made from NOₓ and fumes in sunlight',
            'SO₂ and NOₓ: from burning fuel; they form acid rain',
            'Carbon monoxide: from incomplete burning',
            'Lead: banned from U.S. gasoline; air levels fell sharply',
          ],
        },
      },
      { say: 'Do not confuse ozone’s two roles. High in the sky it shields us from ultraviolet light. Near the ground it is a harmful pollutant.' },
      { say: 'Some pollutants build up along food chains: biomagnification. DDT, a pesticide, thinned eagle eggshells. The U.S. banned it in 1972; eagles recovered.' },
      { say: 'Water brings in a different problem. Rain on a farm carries fertilizer, mostly nitrogen and phosphorus, to streams, and then to a lake or the sea.' },
      {
        say: 'Those nutrients feed algae. When algae die, bacteria decompose them and use up oxygen. The chain has a name: eutrophication.',
        board: {
          title: 'Eutrophication',
          lines: [
            '1. Nitrogen and phosphorus run off fields and lawns',
            '2. Algae bloom, covering the surface',
            '3. The algae die; bacteria decompose them',
            '4. Decomposers use up the dissolved oxygen',
            '5. Fish and shellfish die: a dead zone',
          ],
        },
      },
      {
        lab: {
          title: 'Two jars of pond water',
          at: 1,
          intro: 'Back to the microscopes. Lucia set up two jars of the same pond water two weeks ago, and slides are ready.',
          steps: [
            {
              do: 'Look at jar A, plain pond water',
              see: 'A few small green cells float in the field, with an occasional tiny swimmer darting through. Mostly clear water.',
            },
            {
              do: 'Look at jar B, with fertilizer added',
              see: 'The slide is crowded: dense green cells and threads fill every part of the view. Lucia says the jar was a bright green soup.',
            },
            {
              do: 'Read the difference',
              ask: 'What explains jar B?',
              replies: ['Extra nitrogen and phosphorus let the algae boom', 'The fertilizer killed the algae', 'The jar had more oxygen'],
              right: 0,
              why: 'The only thing that changed was added nutrients, so a shortage of them had been holding algae back. Add them and the population booms.',
            },
            {
              do: 'Predict what comes next in jar B',
              ask: 'The algae in jar B are now dying off. What happens to the jar’s oxygen?',
              replies: ['It drops, as bacteria decompose the dead algae', 'It rises, because algae make oxygen', 'It stays the same'],
              right: 0,
              why: 'Living algae make oxygen, but dead ones feed bacteria, which use oxygen faster than it can be replaced. That is how a bloom ends in a dead zone.',
            },
          ],
          record: 'In your own words: name two places in your own life where fertilizer or sewage could reach a stream.',
          after: 'The Gulf of Mexico has a large dead zone each summer, fed largely by farmland drained by the Mississippi.',
        },
      },
      {
        say: 'Drinking water is cleaned in steps. Chemicals make particles clump, the clumps settle, a filter removes the rest, and chlorine kills germs.',
        board: {
          title: 'Treating drinking water',
          lines: [
            'Coagulation: a chemical clumps fine particles together',
            'Sedimentation: the clumps settle',
            'Filtration: sand and other filters trap the rest',
            'Disinfection: chlorine or UV light kills germs',
          ],
        },
      },
      { say: 'Concentrations are tiny, so we use parts per million, ppm. In water, 1 mg per liter is 1 ppm. Parts per billion, ppb, is a thousand times smaller.' },
      {
        solve: {
          title: 'Reading a concentration',
          prompt: 'A tank holds 40,000 liters of water. 2 kg of a contaminant is mixed through it evenly. What is the concentration in mg/L? (1 kg = 1,000,000 mg.)',
          answer: 50,
          unit: 'mg/L',
          accept: ['50 ppm', '50ppm'],
          hints: [
            'Change kilograms to milligrams first: 2 kg × 1,000,000.',
            '2,000,000 mg ÷ 40,000 L = ?',
          ],
          solution: '2 kg = 2,000,000 mg. Concentration = 2,000,000 mg ÷ 40,000 L = 50 mg/L, which is 50 ppm.',
          after: 'Whether 50 ppm is dangerous depends on the substance. Salt in this tank would be harmless, and some poisons are harmful at a tiny fraction of that.',
        },
      },
      {
        say: 'Last, waste. In the U.S. the average person makes about 5 pounds of trash a day. The smartest choice is the one that avoids it.',
        board: {
          title: 'The waste hierarchy',
          lines: [
            '1. Reduce: make less in the first place',
            '2. Reuse: use it again before it becomes waste',
            '3. Recycle or compost: turn it into new material',
            '4. Recover energy: burn it for heat or power',
            '5. Landfill: the last choice',
          ],
        },
      },
      { say: 'Landfills are not harmless. Buried food and paper rot without air and make methane, a strong greenhouse gas. Compost rots with air and makes far less.' },
      {
        check: {
          ask: 'A friend says, “I recycle everything, so my waste is no problem.” What does the hierarchy suggest?',
          replies: [
            'Recycling is the very best choice',
            'Reducing and reusing come first, since they avoid making the waste at all',
            'Burning is better than recycling',
          ],
          right: 1,
          why: 'Recycling still takes energy and some of it is lost. Reduce and reuse stop the waste before it starts, so they sit at the top of the ladder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can fertilizer on a farm end up killing fish in the sea hundreds of miles away?',
          look: ['runoff', 'nitrogen', 'algae', 'oxygen', 'decompose'],
          model: 'Rain washes nitrogen and phosphorus off fields into streams and then the sea. They feed algae blooms. When the algae die, bacteria decompose them and use up the oxygen, so fish and other animals suffocate in a dead zone.',
        },
      },
      { pause: PAUSE },
      { say: 'Pollution is mostly something in the wrong place, in the wrong amount. Next, the largest case of that, climate.' },
    ],
    recap: [
      'A point source is one place, like a pipe; a nonpoint source is spread out, like farm runoff, and harder to control.',
      'Eutrophication: nutrients, algae bloom, decomposition, low oxygen, dead zone.',
      'Concentration in water: 1 mg/L is 1 ppm. Whether a dose harms depends on the substance and the amount.',
      'The waste ladder runs reduce, reuse, recycle or compost, recover energy, landfill.',
    ],
    words: [
      { term: 'point source', means: 'pollution entering from one identifiable place, like a pipe' },
      { term: 'nonpoint source', means: 'pollution from many scattered places, like runoff from fields or streets' },
      { term: 'particulate matter', means: 'tiny solid or liquid particles in the air; PM2.5 is smaller than 2.5 micrometers' },
      { term: 'eutrophication', means: 'a water body overloaded with nutrients, causing algae blooms and low oxygen' },
      { term: 'parts per million', means: 'ppm: in water, one milligram of a substance per liter' },
      { term: 'waste hierarchy', means: 'the ranking of waste choices from reduce and reuse down to landfill' },
      { term: 'biomagnification', means: 'a pollutant getting more concentrated at each level up a food chain' },
    ],
    homework: {
      deed: 'Find where your tap water comes from and read its report',
      how: 'In the U.S., water utilities publish a yearly water quality report, often called a Consumer Confidence Report. Search your utility’s name and “water quality report.” Write down your water’s source (river, lake or groundwater), one thing they test for, and whether it is within the limit.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'envs101-4',
    title: 'Climate change and what can be done',
    minutes: 14,
    goals: [
      'Explain the greenhouse effect and how people strengthen it',
      'Read evidence for warming and tell weather from climate',
      'Compare ways to cut emissions and to adapt',
    ],
    steps: [
      {
        say: 'Last lesson of the term, and the biggest topic: climate change. I will give you the science plainly, then how to weigh claims and what can be done.',
        board: {
          title: 'ENVS 101 · Lesson 4: Climate change',
          lines: [
            'The greenhouse effect, natural and enhanced',
            'The evidence, and weather versus climate',
            'Effects, mitigation and adaptation',
            'Judging a claim for yourself',
          ],
        },
      },
      {
        say: 'Earth gets sunlight, warms, and sends heat back to space as infrared. Some gases absorb that infrared and re-emit it, which keeps the lower air warm.',
        board: {
          title: 'The greenhouse effect',
          lines: [
            'Sunlight passes through the air and warms the surface',
            'The surface radiates infrared heat upward',
            'Greenhouse gases absorb it and send some back down',
            'CO₂, methane (CH₄), nitrous oxide (N₂O), water vapor',
            'Without it, Earth would average about −18 °C, not +15 °C',
          ],
        },
      },
      { say: 'This is a good thing. The natural effect is why life is possible. Hassan is right that a glasshouse works differently, but the name stuck.' },
      { say: 'The problem is more of it. Burning fossil fuels and clearing forests add CO₂. Farming and gas leaks add methane. More gas traps more heat.' },
      {
        say: 'We can measure this. Since 1958 scientists have recorded CO₂ at Mauna Loa in Hawaii, far from any city. It is called the Keeling curve.',
        board: {
          title: 'The numbers',
          lines: [
            'CO₂ before industry: about 280 ppm',
            'CO₂ in 1958: about 315 ppm; today: over 420 ppm',
            'Earth’s average is about 1.2 °C (2 °F) above the late 1800s',
            'Nearly all the rise in CO₂ is from human activity',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the Keeling curve',
          at: 0,
          intro: 'Come to the demonstration table. A big printed graph of Mauna Loa’s CO₂ record is pinned up. Let’s read it carefully.',
          steps: [
            {
              do: 'Trace the overall line',
              see: 'It climbs from about 315 ppm in 1958 to well over 420 ppm now, rising faster in recent decades, a few ppm every year.',
            },
            {
              do: 'Look at the zigzag on it',
              see: 'The line wiggles up and down every year, like a saw, peaking in spring and falling to a low in early autumn. The wiggle is about 6 ppm tall.',
            },
            {
              do: 'Explain the wiggle',
              ask: 'Why does CO₂ fall every northern summer?',
              replies: ['Northern plants and trees grow and take up CO₂', 'People burn less fuel in summer', 'The ocean freezes'],
              right: 0,
              why: 'The Northern Hemisphere has most of the world’s land and so most of its plants. In the growing season they take in CO₂, and in autumn decay returns it. It is a planet breathing once a year.',
            },
            {
              do: 'Compare emissions and the rise',
              ask: 'People add about 40 billion tonnes of CO₂ a year, but the air gains only about half. Where is the rest?',
              replies: ['Destroyed by sunlight', 'Taken up by the oceans and by plants and soils', 'Lost to space'],
              right: 1,
              why: 'Oceans and land together absorb roughly half of what we emit. The ocean’s share makes seawater more acidic, which is a separate problem for shellfish and corals.',
            },
          ],
          record: 'In your own words: what are the two patterns on the graph, and what causes each?',
          after: 'The yearly wiggle is the natural cycle. The climb under it is the part we added.',
        },
      },
      {
        check: {
          ask: 'The Keeling curve rises a few ppm every year but falls each northern summer. Which is the long-term trend?',
          replies: ['The yearly summer fall', 'The steady rise over many years', 'Neither; it is random'],
          right: 1,
          why: 'Seasonal ups and downs ride on top of a long upward trend. Always separate a cycle from a trend before you draw a conclusion.',
        },
      },
      { say: 'Many lines of evidence agree. Glaciers and sea ice are shrinking, sea level is rising, and the oceans are storing heat.' },
      { say: 'Here is a skill. Weather is what the air does today or this week. Climate is the pattern averaged over decades, usually 30 years or more.' },
      {
        code: {
          title: 'Answering a claim',
          kind: 'write',
          prompt: 'A friend says, “It snowed in April, so global warming is fake.” Answer them kindly in three to six sentences. Use the words weather and climate, and say what an average over many years shows. Aim for at least 35 words.',
          starter: 'It snowed once, so it is fake.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Uses the word weather', uses: '\\bweather\\b', flags: 'i' },
            { name: 'Uses the word climate', uses: '\\bclimate\\b', flags: 'i' },
            { name: 'Mentions an average, trend, decades or years', uses: '\\b(average|averages|trend|decades|years)\\b', flags: 'i' },
            { name: 'At least 35 words', words: [35, null] },
          ],
          hints: [
            'Start by granting something true: yes, it did snow. Then say what a single snowfall is.',
            'A snowfall is weather. Climate is the average over many years. Say what the long-term average shows.',
          ],
          solution: 'You are right that it snowed in April, and I can see why that feels like a puzzle. But one snowfall is weather, which changes day to day. Climate is the average over decades, and that long-term trend shows the planet warming. A cold week sits inside a warming trend, much as one cool summer day does not end summer.',
          review: 'Look for a fair opening, a clear split between weather and climate, the idea of an average over long periods, and a respectful tone.',
          after: 'That is the single most useful move in any climate conversation: keep the day and the decades apart.',
        },
      },
      {
        say: 'What follows from warming? More heat waves, heavier downpours in many places, drought in others, melting ice, and higher seas from expansion and melt.',
        board: {
          title: 'Responses: cut it, or cope with it',
          lines: [
            'Mitigation: cut greenhouse gases (cleaner power, efficiency)',
            'Electrify cars and heating; stop methane leaks; protect forests',
            'Adaptation: sea walls, heat plans, drought-tolerant crops',
            'The sooner emissions fall, the less adapting is needed',
          ],
        },
      },
      { say: 'Cuts come from many places: electricity, transport, buildings, industry, farming, forests. Policy sets the pace, and so do cities and companies.' },
      { say: 'Most U.S. emissions come from burning fuel. A typical American emits about three times the world average CO₂, so home, car and food choices matter.' },
      {
        say: 'Let us see a personal number. Gasoline is a good case: burning one gallon puts out about 8.89 kilograms of CO₂, the figure the U.S. EPA uses.',
        board: {
          title: 'Car emissions',
          lines: [
            '1 gallon of gasoline → about 8.89 kg CO₂',
            'gallons per year = miles per year ÷ miles per gallon',
            'kg CO₂ = gallons × 8.89',
            '1 metric ton = 1,000 kg',
          ],
        },
      },
      {
        solve: {
          title: 'A car’s year of carbon',
          prompt: 'A car is driven 12,000 miles a year and gets 30 miles per gallon. Gasoline puts out 8.89 kg of CO₂ per gallon. How many metric tons of CO₂ does the car emit in a year?',
          answer: 3.56,
          tolerance: 0.05,
          unit: 'metric tons',
          hints: [
            'Gallons per year = 12,000 ÷ 30.',
            '400 gallons × 8.89 kg = 3,556 kg. Convert to metric tons.',
          ],
          solution: 'Gallons: 12,000 ÷ 30 = 400. CO₂: 400 × 8.89 = 3,556 kg = 3.56 metric tons.',
          after: 'Raise the mpg to 45 and it drops to about 2.4 tons. Go electric on a clean grid and the tailpipe part disappears.',
        },
      },
      {
        check: {
          ask: 'A town puts up sea walls because the sea is rising and flooding streets. Is that mitigation or adaptation?',
          replies: ['Mitigation, since it fights climate change', 'Adaptation, since it copes with a change already under way', 'Neither'],
          right: 1,
          why: 'Mitigation cuts greenhouse gases so there is less warming. Adaptation lives with the change that is coming or here already. Sea walls do not lower emissions at all.',
        },
      },
      {
        note: {
          prompt: 'Write one action for your own life and one for your community that would cut emissions, with a number if you can.',
          example: 'Me: bike the 2 miles to class instead of driving. Community: ask the city for a bus route to campus.',
        },
      },
      { pause: PAUSE },
      { say: 'Environmental science ends in choices, and you will make them as voter, buyer and neighbor. Use numbers, one yardstick, and a fair weighing.' },
    ],
    recap: [
      'Greenhouse gases (CO₂, CH₄, N₂O, water vapor) absorb heat; the natural effect keeps Earth habitable, and added gas strengthens it.',
      'CO₂ rose from about 280 ppm to over 420 ppm. The Keeling curve shows a yearly wiggle (plants) on a long rise (human emissions).',
      'Weather is the short term; climate is the average over decades. A single cold day does not refute a warming trend.',
      'Mitigation cuts emissions; adaptation copes with change. Both are needed, and the sooner emissions fall the better.',
    ],
    words: [
      { term: 'greenhouse gas', means: 'a gas, such as CO₂ or methane, that absorbs heat radiated from Earth and warms the air' },
      { term: 'climate', means: 'the average pattern of weather over decades' },
      { term: 'weather', means: 'what the air is doing at a place over hours or days' },
      { term: 'ppm', means: 'parts per million; CO₂ at 420 ppm is 420 molecules in every million of air' },
      { term: 'mitigation', means: 'actions that reduce greenhouse gas emissions' },
      { term: 'adaptation', means: 'changes that help people and nature cope with a changed climate' },
      { term: 'metric ton', means: '1,000 kilograms' },
    ],
    homework: {
      deed: 'Look up today’s CO₂ and write a fair answer to a claim',
      how: 'Open NOAA’s Global Monitoring Laboratory page for Mauna Loa CO₂ and write down today’s monthly value in ppm. Then find one claim about climate or pollution you have heard from a person or post. Write three sentences: the claim, what the evidence says, and one source you would check next.',
      link: 'https://gml.noaa.gov/ccgg/trends/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'envs101-5',
    title: 'Unit conversions and sanity checks',
    minutes: 13,
    goals: [
      'Convert units by multiplying by factors that equal one',
      'Turn a home’s energy use into tons of CO₂',
      'Catch a wrong answer with a quick estimate',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you ideas and formulas. Now you practice, because in this field most mistakes are not ideas. They are units.',
        board: {
          title: 'ENVS 101 · Lesson 5: Units and sanity checks',
          lines: [
            'Convert units without losing track',
            'From kWh to kilograms of CO₂',
            'Estimate first, then calculate',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'Scientists and engineers carry units through every step of a calculation, like a label on a box. If the labels come out wrong, the answer is wrong.' },
      {
        say: 'The trick is to multiply by a fraction that equals one. A top and bottom that are the same amount in different units change the units, not the amount.',
        board: {
          title: 'Multiply by one',
          lines: [
            '1 hour = 60 minutes, so 60 min / 1 h = 1',
            '1 kg = 1,000 g, so 1,000 g / 1 kg = 1',
            '2.5 h × 60 min / 1 h = 150 min',
            'The unit you want goes on top; the one to cancel goes below',
          ],
        },
      },
      { say: 'Here is a case. A 2.5 kW heater runs 3 hours. Energy is power times time, so 2.5 kW × 3 h gives 7.5 kWh.' },
      { say: 'The hours stay in the answer, because kWh has them.' },
      {
        say: 'Keep a short list of conversions where you can find them. These are the ones this class uses most.',
        board: {
          title: 'Conversions to keep handy',
          lines: [
            '1 kWh = 3.6 million joules · 1 kW = 1,000 W',
            '1 kg = 2.2 lb · 1 metric ton = 1,000 kg',
            '1 gallon = 3.785 liters · 1 m³ = 1,000 liters',
            '1 mile = 1.609 km · 1 acre = 43,560 square feet',
          ],
        },
      },
      {
        check: {
          ask: 'A kettle draws 1,500 W and runs for 6 minutes. Which setup gives its energy in kWh?',
          replies: [
            '1,500 W × 6 min',
            '1.5 kW × 0.1 h',
            '1.5 kW × 6 h',
          ],
          right: 1,
          why: 'Change watts to kilowatts (1.5) and minutes to hours (6 ÷ 60 = 0.1). That gives 0.15 kWh. The other setups leave a unit in the wrong size.',
        },
      },
      {
        say: 'Now a chain. Your electric bill gives kWh. The grid that makes your power gives off CO₂ for each kWh, a number called an emission factor.',
        board: {
          title: 'From kWh to CO₂',
          lines: [
            'CO₂ = energy used × emission factor',
            'Example factor: 0.4 kg CO₂ per kWh (varies by grid)',
            '900 kWh × 0.4 kg/kWh = 360 kg CO₂',
            'kWh cancels, kg CO₂ is left',
          ],
        },
      },
      { say: 'The factor depends on where you live. A grid with a lot of hydro or wind has a low factor.' },
      { say: 'One that burns mostly coal has a high one. Use your own grid’s number.' },
      {
        lab: {
          title: 'Estimate before you calculate',
          at: 0,
          intro: 'Come to the demonstration table. A plug-in watt meter is connected to a kettle, and a notebook sits beside it.',
          steps: [
            {
              do: 'Read the meter while the kettle heats',
              see: 'The display reads about 1,200 W. The kettle is boiling a liter of water and will take about five minutes.',
            },
            {
              do: 'Estimate the energy',
              ask: 'Roughly how much energy is that, without a calculator?',
              replies: ['About 0.1 kWh', 'About 1 kWh', 'About 6 kWh'],
              right: 0,
              why: '1.2 kW for a twelfth of an hour is about a tenth of a kWh. Five minutes is a small fraction of an hour, so an answer near a full kWh must be wrong.',
            },
            {
              do: 'Check the meter’s energy reading',
              see: 'After five minutes the meter shows 0.10 kWh. Your estimate was right. The quick check took ten seconds.',
            },
            {
              do: 'Do the cost',
              ask: 'At $0.16 per kWh, what does that boil cost?',
              replies: ['About 1.6 cents', 'About 16 cents', 'About $1.60'],
              right: 0,
              why: '0.10 kWh × $0.16 = $0.016, or about 1.6 cents. Many people guess a boil costs far more than it does. A kettle is not where a bill comes from.',
            },
          ],
          record: 'In your own words: how did estimating first help you trust the meter’s number?',
          after: 'That is the habit: guess the size of the answer first, then calculate. If they disagree, one of them has a mistake.',
        },
      },
      {
        say: 'Three habits catch most errors. Estimate the size first. Write the units on every number. Compare the result with something you know.',
        board: {
          title: 'Three habits for sanity checks',
          lines: [
            '1. Estimate first: roughly how big should it be?',
            '2. Write the unit on every number, every line',
            '3. Compare with a known size (a home, a car, a person)',
            'If it is off by 10× or 1,000×, suspect a unit',
          ],
        },
      },
      { say: 'A known size helps. A typical U.S. home uses roughly 10,000 kWh of electricity a year, which is about 850 to 900 kWh a month.' },
      { say: 'A result of 90 kWh or 9,000 a month needs a second look.' },
      {
        check: {
          ask: 'You calculate that one apartment uses 45,000 kWh in a month. What is the best next move?',
          replies: [
            'Report it; math does not lie',
            'Check the units and the arithmetic, since that is about fifty times a typical home',
            'Divide by 1,000 and move on',
          ],
          right: 1,
          why: 'An answer far from a known size is a flag. Look for a wrong unit (Wh against kWh) or a slipped decimal. Do not just divide by 1,000 to make it look right.',
        },
      },
      {
        solve: {
          title: 'A year of home electricity in tons of CO₂',
          prompt: 'A home uses 10,800 kWh in a year. Its grid gives off 0.4 kg of CO₂ per kWh. How many metric tons of CO₂ does that electricity cause in a year?',
          answer: 4.32,
          tolerance: 0.03,
          unit: 'metric tons',
          hints: [
            'Multiply kWh by kg per kWh. The kWh cancels.',
            '10,800 × 0.4 = 4,320 kg. A metric ton is 1,000 kg.',
          ],
          solution: '10,800 kWh × 0.4 kg/kWh = 4,320 kg CO₂. Divide by 1,000 kg per metric ton to get 4.32 metric tons.',
          after: 'You carried the units through and they cancelled to what you wanted. That is how you know the chain is right.',
        },
      },
      {
        say: 'Know the common slips: mixing watts with kilowatts, milligrams with kilograms, or forgetting the time when turning power into energy.',
      },
      {
        solve: {
          title: 'A year of showers',
          prompt: 'A shower head flows at 2.1 gallons per minute. A person showers 8 minutes a day, every day. How many gallons is that in a 365-day year?',
          answer: 6132,
          tolerance: 10,
          unit: 'gallons',
          hints: [
            'Gallons per day = 2.1 gallons per minute × 8 minutes. The minutes cancel.',
            '16.8 gallons a day × 365 days = ?',
          ],
          solution: '2.1 gal/min × 8 min = 16.8 gallons a day. 16.8 × 365 = 6,132 gallons a year.',
          after: 'Is about six thousand gallons plausible? Yes: 16.8 gallons a day is under half a bathtub. A figure of 60 or 600,000 would not be.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of two or three steps you will use before trusting any number you calculate.',
          example: 'Guess the size. Write units on every line. Compare to a home or a person.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a tool that scientists use for everything from lakes to the atmosphere: stocks and flows, and the balance between them.' },
    ],
    recap: [
      'Multiply by a fraction that equals one to change units, and carry units through every step so they cancel.',
      'CO₂ = energy used × an emission factor (kg CO₂ per kWh); the factor depends on the local grid.',
      'Estimate first, write units on every number, and compare with a known size such as a typical home’s 10,000 kWh a year.',
      'An answer off by 10× or 1,000× usually means a unit slip: W against kW, mg against kg, or a missing time.',
    ],
    words: [
      { term: 'emission factor', means: 'the amount of a pollutant or greenhouse gas released per unit of activity, such as kg CO₂ per kWh' },
      { term: 'sanity check', means: 'a quick estimate used to see whether an answer is the right size' },
      { term: 'unit conversion', means: 'changing a quantity from one unit to another without changing its amount' },
      { term: 'significant figures', means: 'the digits of a number that are known with some confidence' },
    ],
    homework: {
      deed: 'Turn one real month of electricity use into kg of CO₂',
      how: '1. Find one month of your or your family’s electric use in kWh, from a bill or the utility’s app. 2. Use 0.4 kg CO₂ per kWh unless your utility publishes its own number. 3. Multiply and write the unit on every line. 4. Do a sanity check: is it near 850 to 900 kWh? 5. Photograph or save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'envs101-6',
    title: 'Stocks, flows and balances',
    minutes: 13,
    goals: [
      'Predict whether a stock rises or falls from its inflow and outflow',
      'Use the rule of 70 for growth that compounds',
      'Explain why CO₂ keeps rising even as some is absorbed',
    ],
    steps: [
      {
        say: 'Last time was units. Today is the idea behind most environmental numbers: a stock, and the flows that fill and drain it.',
        board: {
          title: 'ENVS 101 · Lesson 6: Stocks and flows',
          lines: [
            'The bathtub: stock, inflow, outflow',
            'Balance, and steady state',
            'Growth that compounds: the rule of 70',
            'Why CO₂ keeps climbing',
          ],
        },
      },
      { say: 'Picture a bathtub. The water in it is the stock. The tap is an inflow. The drain is an outflow. The level depends only on the two flows.' },
      {
        say: 'That one picture covers lakes, aquifers, soil carbon, money in a bank and CO₂ in the air. The rules are the same each time.',
        board: {
          title: 'The bathtub rules',
          lines: [
            'Inflow > outflow: the stock rises',
            'Inflow < outflow: the stock falls',
            'Inflow = outflow: steady state, level holds',
            'change in stock = inflow − outflow, per unit of time',
          ],
        },
      },
      { say: 'Notice what the rules say. To stop a stock from rising, you do not need zero inflow.' },
      { say: 'You need inflow to match outflow. That surprises people in the climate case.' },
      {
        check: {
          ask: 'A town pumps 12 million m³ a year from an aquifer, and rain refills 9 million m³ a year. What happens to the aquifer?',
          replies: [
            'It rises by 3 million m³ a year',
            'It stays level',
            'It falls by 3 million m³ a year',
          ],
          right: 2,
          why: 'Change = inflow − outflow = 9 − 12 = −3 million m³ per year. Pumping out more than refills it means the stock shrinks.',
        },
      },
      {
        solve: {
          title: 'How long will the aquifer last?',
          prompt: 'The aquifer holds 90 million m³ of usable water and loses a net 3 million m³ per year. If nothing changes, in how many years is it used up?',
          answer: 30,
          unit: 'years',
          hints: [
            'The net loss is the difference between pumping and recharge: 3 million m³ a year.',
            '90 million ÷ 3 million per year = ?',
          ],
          solution: 'Years left = stock ÷ net loss rate = 90,000,000 m³ ÷ 3,000,000 m³/yr = 30 years. Real wells often fail sooner, as the water table drops and pumping gets harder.',
          after: 'That is a planner’s first estimate. Then comes the real question: cut pumping, or add recharge?',
        },
      },
      {
        say: 'Now the climate case. People emit roughly 40 billion tonnes of CO₂ a year. Oceans and plants absorb about half. The rest stays in the air.',
        board: {
          title: 'CO₂ in the air as a bathtub',
          lines: [
            'Inflow: about 40 billion tonnes CO₂ a year from people',
            'Outflow: about half, absorbed by oceans and plants',
            'Net: about 20 billion tonnes added a year',
            'About 7.8 billion tonnes of CO₂ raises the air by 1 ppm',
          ],
        },
      },
      { say: 'So the net gain, around 20 billion tonnes, divided by 7.8 billion per ppm is about 2.5 ppm a year.' },
      { say: 'That matches the rise the Keeling curve shows, which is the check.' },
      { say: 'To hold CO₂ steady, outflow has to match inflow.' },
      { say: 'Today the oceans and land take up about half. So cutting emissions by half would roughly level off CO₂, though the sinks may weaken.' },
      {
        lab: {
          title: 'Pond algae doubling',
          at: 1,
          intro: 'Come to the microscopes. Lucia has a slide of pond water with a fast-growing green alga, and her notebook of daily counts.',
          steps: [
            {
              do: 'Count the cells on Monday’s slide',
              see: 'In one field of view you count 40 cells. Lucia says that in warm, fertilized water this alga doubles every day.',
            },
            {
              do: 'Predict Thursday',
              ask: 'If it doubles each day, how many cells will that field show on Thursday?',
              replies: ['160 cells', '320 cells', '120 cells'],
              right: 1,
              why: 'Monday 40, Tuesday 80, Wednesday 160, Thursday 320. Doubling three times is multiplying by 8, not adding 40 three times.',
            },
            {
              do: 'Think about the whole pond',
              ask: 'The pond is half covered on day 29 and doubles daily. When is it fully covered?',
              replies: ['Day 30', 'Day 58', 'Day 45'],
              right: 0,
              why: 'Half covered doubles to fully covered in one more day. Compounding growth looks harmless until the last few steps, which is why early warnings matter.',
            },
          ],
          record: 'In your own words: why does compounding growth feel slow at first and then sudden?',
          after: 'That feeling is why growth in population, demand or pollution is often underestimated.',
        },
      },
      {
        say: 'For steady percent growth there is a shortcut. Divide 70 by the percent to get the doubling time in years: the rule of 70.',
        board: {
          title: 'The rule of 70',
          lines: [
            'doubling time ≈ 70 ÷ growth rate in % per year',
            '1% a year → 70 years to double',
            '2% a year → 35 years',
            '7% a year → 10 years',
          ],
        },
      },
      {
        check: {
          ask: 'A city’s water demand grows 3.5% a year. About how long until demand doubles?',
          replies: ['About 10 years', 'About 20 years', 'About 35 years'],
          right: 1,
          why: '70 ÷ 3.5 = 20. The rule is an approximation that works best for modest growth rates, and it is enough for a first estimate.',
        },
      },
      {
        solve: {
          title: 'Doubling on your own',
          prompt: 'A region’s electricity use grows 2.5% a year. Using the rule of 70, about how many years until its use doubles?',
          answer: 28,
          tolerance: 1,
          unit: 'years',
          hints: [
            'Divide 70 by the growth rate as a plain number: 2.5.',
            '70 ÷ 2.5 = ?',
          ],
          solution: 'Doubling time ≈ 70 ÷ 2.5 = 28 years. The exact figure is about 28.1 years, so the shortcut is close.',
          after: 'In 28 years twice the supply would be needed. Planners must decide whether to build it or to slow the growth.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does CO₂ keep rising even though oceans and plants absorb about half of what we emit?',
          look: ['inflow', 'outflow', 'stock', 'half', 'rise'],
          model: 'Think of the air as a bathtub. People add more CO₂ than oceans and plants take out, so the stock rises. It would only level off if inflow dropped to match outflow.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, decisions. When there are several options and no perfect one, how do you weigh them honestly?' },
    ],
    recap: [
      'A stock changes by inflow minus outflow. Inflow above outflow raises it, below lowers it, equal holds it steady.',
      'Time left = stock ÷ net loss rate. It is a first estimate, and real systems often fail sooner.',
      'Rule of 70: doubling time ≈ 70 ÷ the growth percent per year.',
      'CO₂ rises because emissions exceed what oceans and plants absorb; holding it steady needs inflow to match outflow.',
    ],
    words: [
      { term: 'stock', means: 'an amount of something stored at one moment, such as water in a lake' },
      { term: 'flow', means: 'how fast something moves in or out of a stock, per unit of time' },
      { term: 'steady state', means: 'a condition where inflow equals outflow, so the stock holds level' },
      { term: 'compounding', means: 'growth by a percent of the current amount, so it speeds up' },
      { term: 'doubling time', means: 'how long a growing quantity takes to double' },
    ],
    homework: {
      deed: 'Draw a bathtub model for something in your own life',
      how: '1. Pick one stock you can measure: money in an account, gas in your car, full trash bags in a week, your phone battery. 2. List its inflows and outflows with a number each, per day or week. 3. Work out whether it rises or falls and by how much. 4. Say how long until it hits zero or a limit. 5. Keep the sketch.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'envs101-7',
    title: 'Weighing options: payback and trade-offs',
    minutes: 13,
    goals: [
      'Compute a simple payback and a lifetime cost',
      'Build a weighted decision table and read it honestly',
      'Spot when a choice depends on an assumption',
    ],
    steps: [
      {
        say: 'Environmental choices are almost always trade-offs. Today you weigh options with numbers, and stay honest about what the numbers leave out.',
        board: {
          title: 'ENVS 101 · Lesson 7: Weighing options',
          lines: [
            'Simple payback',
            'Lifetime cost: price plus running cost',
            'A weighted decision table',
            'What the table hides',
          ],
        },
      },
      { say: 'Start with money, since money decides many green choices.' },
      { say: 'A better device often costs more now and saves later. Payback says how long until it breaks even.' },
      {
        say: 'Payback is cost divided by yearly savings. It is simple and easy to explain, which is why people use it, and it has a weakness we will name.',
        board: {
          title: 'Simple payback',
          lines: [
            'payback (years) = extra cost ÷ savings per year',
            'LED bulb: $4, replaces a 60 W bulb with 9 W',
            'Saved power: 51 W; used 3 h a day',
            'Daily savings: 0.051 kW × 3 h = 0.153 kWh',
          ],
        },
      },
      {
        solve: {
          title: 'Payback of an LED bulb',
          prompt: 'The LED costs $4 and saves 0.153 kWh a day. Electricity costs $0.16 per kWh. In how many days does it pay for itself?',
          answer: 163,
          tolerance: 3,
          unit: 'days',
          hints: [
            'Daily savings in dollars: 0.153 kWh × $0.16.',
            'That is about $0.0245 a day. Divide $4 by it.',
          ],
          solution: 'Daily savings = 0.153 × $0.16 = $0.02448. Payback = $4 ÷ $0.02448 ≈ 163 days, about five and a half months. After that the bulb saves money.',
          after: 'A payback this short is unusual, which is why lighting was the first upgrade for many households. Most upgrades take years.',
        },
      },
      { say: 'Payback has a weakness. It ignores what happens after it breaks even.' },
      { say: 'A fix that pays back in two years and lasts 30 beats one that pays back in one and lasts three.' },
      {
        say: 'For devices that run for years, compare the lifetime cost. That is the price plus the running cost over the whole life.',
        board: {
          title: 'Lifetime cost',
          lines: [
            'lifetime cost = price + (yearly energy cost × years)',
            'Fridge A: $900, uses 400 kWh a year',
            'Fridge B: $1,100, uses 250 kWh a year',
            'Both last 12 years; electricity is $0.16 per kWh',
          ],
        },
      },
      {
        solve: {
          title: 'Which fridge costs less over its life?',
          prompt: 'Fridge A costs $900 and uses 400 kWh a year. Fridge B costs $1,100 and uses 250 kWh a year. Both last 12 years at $0.16 per kWh. How many dollars cheaper is the better one over its life?',
          answer: 88,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Fridge A: 400 kWh × $0.16 = $64 a year, times 12 years, plus $900.',
            'A: $900 + $768 = $1,668. Now find B and subtract.',
          ],
          solution: 'A: 900 + 400 × 0.16 × 12 = 900 + 768 = $1,668. B: 1,100 + 250 × 0.16 × 12 = 1,100 + 480 = $1,580. B is cheaper by $88 over 12 years.',
          after: 'B costs more at the register and less over its life. Notice how close it is, so a change in the electric rate could flip it.',
        },
      },
      {
        check: {
          ask: 'Which choice is the best use of lifetime cost?',
          replies: [
            'Buy whichever is cheapest to purchase',
            'Add the price and the running cost over the device’s whole life, then compare',
            'Pick the one with the longest warranty',
          ],
          right: 1,
          why: 'Lifetime cost counts what you pay at the start and every year after. The cheapest sticker often costs more in the long run for things that run all the time.',
        },
      },
      {
        say: 'Not everything has a dollar figure. A decision table scores options on several things you care about, weighted by how much each matters.',
        board: {
          title: 'A weighted decision table',
          lines: [
            'List options and criteria (cost, emissions, reliability)',
            'Weight each criterion (the weights add to 100)',
            'Score each option 1–5 on each criterion',
            'Total = sum of weight × score; compare totals',
          ],
        },
      },
      { say: 'Here is an example. Cost weighs 50 and emissions 50.' },
      { say: 'Option X scores cost 4 and emissions 2, so it totals 50 × 4 + 50 × 2 = 300. Option Y scores 3 and 4, so 350. Y wins.' },
      { say: 'But if you weigh cost 80 and emissions 20, X totals 360 and Y totals 320, and X wins. The same scores gave a different winner. The weights decided.' },
      {
        check: {
          ask: 'Two options score the same on every criterion, yet a table picks a different winner after you change the weights. What does that tell you?',
          replies: [
            'The scores were wrong',
            'The decision depends on what you value, so the weights should be stated openly',
            'The table is useless',
          ],
          right: 1,
          why: 'Weights are values, not facts. A good table shows them, so a reader can see that someone who cares more about cost might choose differently.',
        },
      },
      {
        note: {
          prompt: 'Pick a real choice you face (a bike, a lamp, a phone plan). Write two criteria, a weight for each, and which option wins.',
          example: 'Used bike: cost 60, emissions 40. Used bike scores 5 and 5. New bike scores 2 and 3. Used bike wins.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, claims. Before you weigh anything, you need to know whether the numbers someone gave you are fair.' },
    ],
    recap: [
      'Simple payback = extra cost ÷ savings per year. It is easy but ignores what happens after break-even.',
      'Lifetime cost = price + yearly running cost × years. It often beats the sticker price as a comparison.',
      'A weighted decision table multiplies each score by its weight and totals them. The weights carry the values.',
      'Say the assumptions out loud: the electric rate, the lifetime and the weights can flip a close result.',
    ],
    words: [
      { term: 'payback period', means: 'the time for savings to repay the extra cost of an upgrade' },
      { term: 'lifetime cost', means: 'the price plus the cost of running something over its whole life' },
      { term: 'trade-off', means: 'a gain in one thing that costs something in another' },
      { term: 'criterion', means: 'a thing you judge options by, such as cost or emissions' },
      { term: 'assumption', means: 'something taken as true to make a calculation possible' },
    ],
    homework: {
      deed: 'Work out the payback or lifetime cost of one real upgrade',
      how: '1. Choose one thing you could replace: a bulb, a showerhead, a fridge or a power strip. 2. Find the price and the watts or gallons each way, from labels or a store page. 3. Use your electricity or water price from a bill. 4. Work out payback or lifetime cost, with units. 5. Write one assumption that could change the answer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'envs101-8',
    title: 'Judging a claim: totals, rates and sources',
    minutes: 13,
    goals: [
      'Turn a total into a rate so two places can be compared',
      'Ask the five questions that test a statistic',
      'Write a short, fair reply to a misleading claim',
    ],
    steps: [
      {
        say: 'You will hear environmental claims all your life, in ads, posts and meetings. Today you practice testing them with questions and arithmetic.',
        board: {
          title: 'ENVS 101 · Lesson 8: Judging a claim',
          lines: [
            'Totals against rates',
            'Five questions for any statistic',
            'Primary sources and who to trust',
            'Writing a fair reply',
          ],
        },
      },
      { say: 'Here is a claim. Town A recycled 900 tons last year. Town B recycled 600 tons. So Town A is greener. Does that follow? Not yet. We left something out.' },
      {
        say: 'A total depends on how big the place is. To compare fairly, divide by the number of people, or the area, or the time. That turns a total into a rate.',
        board: {
          title: 'Total against rate',
          lines: [
            'Total: 900 tons (Town A)    600 tons (Town B)',
            'Town A has 30,000 residents; Town B has 10,000',
            'Per person: 900 ÷ 30,000 = 0.03 tons = 30 kg',
            'Town B: 600 ÷ 10,000 = 0.06 tons = 60 kg',
          ],
        },
      },
      {
        solve: {
          title: 'Recycling per person',
          prompt: 'Town B recycled 600 metric tons and has 10,000 residents. How many kilograms is that per person? (1 metric ton = 1,000 kg.)',
          answer: 60,
          unit: 'kg per person',
          hints: [
            'Change tons to kilograms first: 600 × 1,000.',
            '600,000 kg ÷ 10,000 people = ?',
          ],
          solution: '600 t × 1,000 = 600,000 kg. Divided among 10,000 people that is 60 kg each. Town A: 900,000 kg ÷ 30,000 = 30 kg each. Town B recycles twice as much per person.',
          after: 'The bigger total came from the bigger town. Per person, the smaller town does better.',
        },
      },
      { say: 'Rates are not always the answer either.' },
      { say: 'A total can be the right measure when the question is about the whole planet’s CO₂, for example. Ask which one fits the question.' },
      {
        say: 'Here are five questions to put to any statistic. They take a minute, and they stop most bad arguments.',
        board: {
          title: 'Five questions for a statistic',
          lines: [
            '1. Compared with what? (a total, a rate, a baseline year)',
            '2. Who measured it, and how?',
            '3. How big is the effect, and how sure are they?',
            '4. Does the graph start at zero, or is the scale stretched?',
            '5. Does it show cause, or only two things moving together?',
          ],
        },
      },
      {
        check: {
          ask: 'A chart shows the sea level rising a few millimeters a year, drawn with a vertical axis from 100 mm to 110 mm. What should you check first?',
          replies: [
            'Whether the axis range makes a small change look huge',
            'Whether the chart has bright colors',
            'Whether the chart is from a long time ago',
          ],
          right: 0,
          why: 'A chopped axis makes small changes look steep. Look at the axis labels before the shape of the line, and ask what the change means in units.',
        },
      },
      { say: 'Question five is the famous one. Ice cream sales and sunburns both rise in summer. One does not cause the other. Heat and sunshine cause both.' },
      {
        say: 'Next, sources. Not every source is the same, and a good reader knows the difference. Closer to the data is better.',
        board: {
          title: 'Where a claim comes from',
          lines: [
            'Primary data: NOAA, NASA, EPA, EIA, USGS, a lab’s own paper',
            'Peer-reviewed journals: checked by other scientists',
            'Summaries by experts: IPCC reports, National Academies',
            'News and posts: useful, but find the source they cite',
          ],
        },
      },
      { say: 'A habit worth building is to follow the claim one step back.' },
      { say: 'A post quotes a news story, which quotes a study. Read the study’s summary, or at least the agency’s page.' },
      {
        check: {
          ask: 'A post says “scientists found that plastic in the ocean is up 300%.” What is your best first step?',
          replies: [
            'Share it, since scientists said it',
            'Find the study or agency page it came from and read what was actually measured',
            'Assume it is false',
          ],
          right: 1,
          why: 'The claim may be right, partly right or garbled. Go to the source and see what was measured, where, when and compared with what. Then decide.',
        },
      },
      { say: 'Be fair, too. When you reply to someone, start with what is right in what they said. People listen when they are not attacked first.' },
      {
        code: {
          title: 'A fair reply',
          kind: 'write',
          prompt: 'A friend says: “Town A recycled 900 tons and Town B only 600, so Town A is greener.” Write a short, friendly reply of 3 to 5 sentences, using the town populations (30,000 and 10,000) and a rate.',
          starter: 'Town A is greener.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: 'Uses a rate: per person, per resident or per capita', uses: 'per (person|resident|capita)', flags: 'i' },
            { name: 'Mentions the populations (30,000 and 10,000)', uses: '30,000[\\s\\S]*10,000|10,000[\\s\\S]*30,000' },
            { name: 'Does not call the friend wrong or silly', lacks: '\\b(wrong|stupid|silly|dumb)\\b', flags: 'i' },
          ],
          hints: [
            'Open with something true in what they said: Town A did recycle more in total.',
            'Divide each total by its population, and say the result per person.',
            'End by saying what the rate shows, and keep it friendly.',
          ],
          solution: 'You are right that Town A recycled more in total, and that is worth noting. The two towns are different sizes, though. Town A has 30,000 residents and Town B has 10,000. Per person, Town A recycled about 30 kg and Town B about 60 kg. So Town B recycles twice as much per resident.',
          review: 'Look for a fair opening, a clear move from total to a per-person rate, correct arithmetic, and a respectful tone.',
          after: 'That is the whole move: grant what is true, switch to a fair measure, show the number, stay kind.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a bigger total hide a smaller rate, and what do you do about it?',
          look: ['total', 'rate', 'per person', 'size', 'divide'],
          model: 'A bigger place makes a bigger total, even if each person does less. Divide by people, area or time to get a rate, then compare the rates.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes practice. Next unit is the work itself: how people paid to do environmental jobs use these skills, starting with a home energy audit.' },
    ],
    recap: [
      'A total depends on size; divide by people, area or time to get a rate before comparing places.',
      'Five questions for any statistic: compared with what, who measured it, how big and how sure, what the axis shows, and cause or just company.',
      'Prefer primary data (NOAA, NASA, EPA, EIA, USGS) and expert summaries; follow a quoted claim back to its source.',
      'A fair reply grants what is true, shows the fair comparison with numbers, and stays kind.',
    ],
    words: [
      { term: 'per capita', means: 'for each person, found by dividing a total by the number of people' },
      { term: 'rate', means: 'an amount compared with a size or a time, such as kg per person or tons per year' },
      { term: 'baseline', means: 'the starting amount or year that a change is measured from' },
      { term: 'correlation', means: 'two things changing together, which does not by itself show that one causes the other' },
      { term: 'primary source', means: 'the original data or study, not someone’s summary of it' },
    ],
    homework: {
      deed: 'Test one real environmental claim with the five questions',
      how: '1. Find a claim with a number in it (a news item, an ad, a post). 2. Answer the five questions on paper. 3. If it gives a total, find a population or area and compute a rate. 4. Find the original source (an agency page or study summary). 5. Write a 3-sentence fair reply you could send, and keep the page.',
      link: 'https://www.epa.gov/climate-indicators',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'envs101-9',
    title: 'The home energy audit',
    minutes: 14,
    goals: [
      'Read twelve months of bills to find where a home’s energy goes',
      'Rank fixes by size, cost and safety',
      'Tell the owner what to do, in an email',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work itself. Each lesson is one real case, handled as paid people handle it today. First: a home energy audit.',
        board: {
          title: 'ENVS 101 · Lesson 9: The home energy audit',
          lines: [
            'The client and the question',
            'Start with twelve months of bills',
            'Where the energy goes; what to fix first',
            'Safety, and the email to the owner',
          ],
        },
      },
      { say: 'Your client is Dana. She owns an older house, and her winter electric bills have climbed.' },
      { say: 'She asks: where is the energy going, and what should I fix first?' },
      { say: 'A good auditor never starts with a gadget. The first tool is paper: twelve months of electric and gas bills, laid side by side.' },
      {
        say: 'The bills show a pattern. Months with no heating or cooling show the base load: lights, fridge, devices. Anything above that is heating or cooling.',
        board: {
          title: 'Reading twelve months of bills',
          lines: [
            'Base load: the lowest months (no heating or cooling)',
            'Heating or cooling use = a month’s kWh − base load',
            'A winter spike points to heating and the building shell',
            'A summer spike points to cooling',
            'Weather matters: compare to the same month last year',
          ],
        },
      },
      { say: 'Dana heats with electric baseboards. Her base load is about 600 kWh a month, and in the five coldest months she uses about 1,400.' },
      { say: 'So heating, in a house with electric heat, is about 800 kWh a month.' },
      {
        check: {
          ask: 'Dana’s summer months are around 600 kWh with no air conditioning. In January she used 1,400 kWh. What is the best reading?',
          replies: [
            'About 800 kWh of January’s use is probably heating',
            'Her fridge is broken',
            'January’s bill must be an error',
          ],
          right: 0,
          why: 'Subtracting the base load (1,400 − 600) estimates the heating, here 800 kWh. It is a rough estimate, since the weather and habits vary, but it points to where the energy goes.',
        },
      },
      { say: 'Next comes the walk-through. You look at the building from outside to inside, with a flashlight and a notepad, and the owner beside you.' },
      {
        say: 'Here is the order of fixes that auditors recommend, and the reason for it. Reduce the loss first, then upgrade the equipment that meets what is left.',
        board: {
          title: 'The usual order of fixes',
          lines: [
            '1. Seal air leaks (gaps, attic hatch, around pipes)',
            '2. Add insulation (attic first, then walls and floors)',
            '3. Upgrade windows and doors only if the money is there',
            '4. Replace heating and cooling equipment',
            '5. Lights and appliances, and then the habits',
          ],
        },
      },
      { say: 'Why this order? A new furnace sized for a leaky house is too big once the leaks are sealed. And windows are costly to replace and slow to pay back.' },
      {
        lab: {
          title: 'Reading a heat-loss picture',
          at: 0,
          intro: 'Come to the demonstration table. An auditor’s infrared photo of a house wall is pinned up, with a temperature scale beside it.',
          steps: [
            {
              do: 'Look at the picture',
              see: 'Most of the wall is dark purple. A bright yellow stripe runs along the top and around one window. The photo was taken on a cold evening from outside.',
            },
            {
              do: 'Read the bright stripe',
              ask: 'On a cold evening, what does a bright, warm patch on the outside wall usually mean?',
              replies: ['Heat is escaping through that spot', 'The paint is a different color', 'Sunlight hit the wall'],
              right: 0,
              why: 'A camera sees surface temperature. A warm patch on a cold wall means heat from inside is leaking out there, often a gap, missing insulation or a thermal bridge.',
            },
            {
              do: 'Decide the first fix',
              ask: 'The stripe runs along the top of the wall, where it meets the attic. What is the likely first fix?',
              replies: ['Replace the whole furnace', 'Seal the gap and add attic insulation', 'Repaint the wall'],
              right: 1,
              why: 'A leak at the top of the wall is a classic attic problem. Sealing and insulating there is cheap and gives a big return, so it comes before any equipment.',
            },
          ],
          record: 'In your own words: why do auditors seal and insulate before buying new equipment?',
          after: 'The picture does not fix anything, but it shows where to look. A good audit points to a few cheap, large fixes.',
        },
      },
      {
        solve: {
          title: 'What air sealing saves',
          prompt: 'Dana’s heating uses about 800 kWh a month above her 600 kWh base, for the 5 heating months. Sealing and insulating cuts heating use by 15%. At $0.16 per kWh, how many dollars a year does she save?',
          answer: 96,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Heating per year = 800 kWh × 5 months.',
            '4,000 kWh × 0.15 = 600 kWh saved. Multiply by $0.16.',
          ],
          solution: 'Heating: 800 × 5 = 4,000 kWh a year. Savings: 15% × 4,000 = 600 kWh. At $0.16 that is $96 a year.',
          after: 'Ninety-six dollars a year. If the job costs $200, payback is two years. Say that plainly, because an honest figure is better than a hopeful one.',
        },
      },
      {
        say: 'Safety is part of the job. Combustion appliances (gas furnaces, water heaters, wood stoves) can make carbon monoxide if the air is sealed badly.',
        board: {
          title: 'Safety in an audit',
          lines: [
            'Sealing a house can starve a gas or wood appliance of air',
            'Check for working CO and smoke alarms',
            'Never block a flue or vent; never touch gas lines',
            'If you smell gas: leave, call the gas company',
            'Combustion safety tests are for trained, certified people',
          ],
        },
      },
      { say: 'In the U.S., certified energy auditors, for example those with a BPI credential, test combustion safety and measure leakage with a blower door.' },
      { say: 'A student does not do that.' },
      {
        check: {
          ask: 'Dana wants to seal every gap in her house tightly, and her water heater burns gas. What should you advise?',
          replies: [
            'Seal everything; tighter is always better',
            'Have a certified pro test combustion safety and ventilation before and after',
            'Seal around the water heater’s flue first',
          ],
          right: 1,
          why: 'A tighter house can pull exhaust back into the living space. A pro tests for it. Never seal around a flue or vent yourself.',
        },
      },
      {
        note: {
          prompt: 'Write the three fixes you would list first for Dana, in order, each with a few words on why it comes there.',
          example: '1. Seal the attic gaps: cheap, large loss. 2. Add attic insulation: slows the rest. 3. Look at the heating equipment last, once the house is tighter.',
        },
      },
      { say: 'Last piece: telling the client. A good result is short and plain, with the biggest fix first, a number for each, and what she should do next.' },
      {
        code: {
          title: 'The email to Dana',
          kind: 'write',
          prompt: 'Write a short email to Dana (60 to 180 words). Recommend air sealing and attic insulation first, give the $96 a year figure, and say a certified auditor should check her gas water heater.',
          starter: 'Hi Dana, you should fix your house.',
          tests: [
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'Recommends sealing or insulating', uses: 'air.?seal|seal|insulat', flags: 'i' },
            { name: 'Gives the dollar figure ($96)', uses: '\\$\\s?96' },
            { name: 'Mentions a certified professional or auditor', uses: 'certified|professional|auditor|BPI', flags: 'i' },
            { name: 'Does not promise results', lacks: 'guarantee', flags: 'i' },
          ],
          hints: [
            'Open by answering her question: heating is the biggest part, and the house leaks heat.',
            'Name the first fix and its yearly saving as an estimate.',
            'Add the safety step for the gas water heater, then end with a next step.',
          ],
          solution: 'Hi Dana, thank you for the bills. Your base use is about 600 kWh a month, and about 800 kWh more in winter goes to heating. The best first step is to seal air leaks and add attic insulation. I estimate that cuts heating by about 15%, which is around $96 a year. That is an estimate, since weather varies. Because your water heater burns gas, please have a certified energy auditor check combustion safety before and after the work. If you like, I can list the sealing jobs in order.',
          review: 'Look for the answer first, one clear priority with a figure given as an estimate, the safety step, and a plain, friendly tone.',
          after: 'That is a result an owner can act on: one priority, one number, one safety step.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: water. A neighbor has a test result in hand and asks whether it is safe.' },
    ],
    recap: [
      'An audit starts with twelve months of bills: the lowest months show the base load, and use above it is heating or cooling.',
      'Fix in order: seal leaks, add insulation, then windows, then equipment, then lights and habits.',
      'Safety first: sealing can starve combustion appliances of air. Combustion testing is for certified professionals.',
      'Tell the client the biggest fix first, with an honest estimate and a next step.',
    ],
    words: [
      { term: 'base load', means: 'the energy a home uses all year for lights, fridge and devices, apart from heating and cooling' },
      { term: 'air sealing', means: 'closing gaps and cracks that let heated or cooled air leak out' },
      { term: 'blower door', means: 'a fan fitted to a door frame that measures how leaky a house is' },
      { term: 'insulation', means: 'material that slows heat moving through a wall, roof or floor' },
      { term: 'carbon monoxide', means: 'a deadly, odorless gas made by burning fuel without enough air' },
    ],
    homework: {
      deed: 'Run a paper audit on your own home’s electric bills',
      how: '1. Collect 12 months of electric bills or the app’s history (ask a parent or landlord if needed). 2. List the kWh per month. 3. Find your base load (lowest months) and your biggest month above it. 4. Write the three fixes you would try first, using the order from this lesson. 5. Do not touch any gas, wiring or vents; note anything that needs a professional.',
      link: 'https://www.energy.gov/energysaver/home-energy-audits',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'envs101-10',
    title: 'Testing water and reporting results',
    minutes: 14,
    goals: [
      'Compare a water result with its legal limit, units included',
      'Describe how a sample must be taken and handled',
      'Report a result honestly to a resident',
    ],
    steps: [
      {
        say: 'Second case. A resident named Marcus has a test report from his private well and asks the question everyone asks: is my water safe?',
        board: {
          title: 'ENVS 101 · Lesson 10: Testing water',
          lines: [
            'The case: a resident’s well',
            'Limits, units, and a common trap',
            'Samples, labs and chain of custody',
            'Reporting a result honestly',
          ],
        },
      },
      { say: 'Start with who sets the rules. In the U.S., the EPA sets legal limits for public water systems under the Safe Drinking Water Act.' },
      { say: 'They are called maximum contaminant levels, or MCLs.' },
      { say: 'Private wells are different.' },
      { say: 'The Safe Drinking Water Act does not cover them, so the owner is responsible for testing, and the limits are used as a guide.' },
      {
        say: 'Here are two limits that come up a lot. Both are real EPA limits, and they show two different units on the same page.',
        board: {
          title: 'Two limits to know',
          lines: [
            'Nitrate: 10 mg/L measured as nitrogen (nitrate-N)',
            'Arsenic: 10 µg/L, also written 10 ppb',
            '1 mg/L = 1 ppm, and 1 µg/L = 1 ppb',
            '1 mg = 1,000 µg, so 1 ppm = 1,000 ppb',
          ],
        },
      },
      { say: 'Nitrate matters most for babies under six months, since it can reduce the oxygen their blood carries.' },
      { say: 'Heavy fertilizer and septic systems are common sources.' },
      {
        say: 'Here is the trap in Marcus’s report. Nitrate can be written two ways: as nitrate itself, or as the nitrogen in it. The limit is stated as nitrogen.',
        board: {
          title: 'The nitrate trap',
          lines: [
            'Report A: “nitrate as NO₃” in mg/L',
            'Report B: “nitrate as N” (nitrate-N) in mg/L',
            'The limit is 10 mg/L as N',
            'mg/L as NO₃ ÷ 4.43 = mg/L as N',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a nitrate test strip',
          at: 0,
          intro: 'Come to the demonstration table. A nitrate test strip has been dipped in a sample, with its color chart beside it.',
          steps: [
            {
              do: 'Match the strip to the chart',
              see: 'The pad turns a medium pink that matches the box labeled 20 mg/L. The chart’s fine print says: nitrate, as NO₃.',
            },
            {
              do: 'Convert the reading',
              ask: 'Divide 20 by 4.43. About what is the result as nitrogen?',
              replies: ['About 4.5 mg/L as N', 'About 88 mg/L as N', 'About 20 mg/L as N'],
              right: 0,
              why: 'The limit is stated as nitrogen, and 20 ÷ 4.43 ≈ 4.5 mg/L as N. Comparing 20 straight to 10 would wrongly flag a sample that is under the limit.',
            },
            {
              do: 'Decide what the strip can tell you',
              ask: 'The strip says about 4.5 mg/L as N, under the 10 limit. What is the sound conclusion?',
              replies: ['The water is certified safe', 'It looks under the limit; a lab test confirms it, and other contaminants need other tests', 'The well is polluted'],
              right: 1,
              why: 'Strips are rough screens. They cover one contaminant and are not exact. A certified lab gives a legal, reliable number, and nitrate says nothing of bacteria or metals.',
            },
          ],
          record: 'In your own words: what two things must you check before comparing a nitrate number to the limit?',
          after: 'The unit is part of the result. A number without “as N” or “as NO₃” is half a result.',
        },
      },
      {
        check: {
          ask: 'A lab report says 31 mg/L nitrate (as NO₃). The limit is 10 mg/L as N. Is it over?',
          replies: [
            'Yes, 31 is more than 10',
            'About 7 mg/L as N, which is under the limit',
            'Not enough information',
          ],
          right: 1,
          why: '31 ÷ 4.43 ≈ 7.0 mg/L as N, under the 10 limit. Always match the units of the number and the limit before you compare them.',
        },
      },
      { say: 'Now collecting a sample. For a result that matters, you use a lab certified by your state, and you use the bottles and instructions the lab gives you.' },
      {
        say: 'Bacteria samples have rules too, because a sample can change in the bottle. Follow the lab’s instructions exactly, and log who did what and when.',
        board: {
          title: 'Getting a trustworthy sample',
          lines: [
            'Use the lab’s sterile bottle; do not rinse it',
            'Wash hands, run the tap a few minutes, fill, cap',
            'Label it: name, place, date, time',
            'Keep it cold, deliver within the hold time',
            'Chain of custody: a log of who held it and when',
          ],
        },
      },
      {
        solve: {
          title: 'Parts per billion',
          prompt: 'Marcus’s lab report lists arsenic at 0.012 mg/L. The legal limit is 10 µg/L, which is 10 ppb. What is his result in ppb?',
          answer: 12,
          unit: 'ppb',
          accept: ['12 ppb', '12 µg/L'],
          hints: [
            '1 mg/L equals 1,000 µg/L, so convert before you compare.',
            '0.012 × 1,000 = ?',
          ],
          solution: '0.012 mg/L × 1,000 µg per mg = 12 µg/L, which is 12 ppb. That is above the 10 ppb limit, by 20%.',
          after: 'Over the limit. What you say next matters more than the arithmetic.',
        },
      },
      {
        check: {
          ask: 'Marcus’s arsenic result is over the limit. What should you tell him?',
          replies: [
            'Do not worry; it is only a little over',
            'Do not drink or cook with it until retested, and call the health department',
            'Boil it, because that removes arsenic',
          ],
          right: 1,
          why: 'Report an exceedance plainly and point to the health department. Boiling does not remove arsenic, and may concentrate it. Never guess; a professional will advise.',
        },
      },
      {
        note: {
          prompt: 'Write two or three sentences telling Marcus his arsenic result, in plain words, without alarming him or brushing it off.',
          example: 'Your lab reports 12 ppb of arsenic, above the 10 ppb limit. Please use bottled water for drinking and cooking, retest, and call the county health department.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: a developer wants to pave a lot beside a creek, and someone has to say what that does.' },
    ],
    recap: [
      'Public systems must meet EPA limits (MCLs); private wells are the owner’s job to test, using the limits as a guide.',
      'Match units before comparing: nitrate’s limit is 10 mg/L as N, and mg/L as NO₃ ÷ 4.43 gives mg/L as N. 1 mg/L = 1 ppm; 1 µg/L = 1 ppb.',
      'A trustworthy sample uses a certified lab, its bottles and instructions, a label and a chain of custody.',
      'Report an exceedance plainly, point to the health department, and never guess or reassure beyond the data.',
    ],
    words: [
      { term: 'maximum contaminant level', means: 'the legal limit for a contaminant in public drinking water, also called an MCL' },
      { term: 'chain of custody', means: 'a written record of who handled a sample and when' },
      { term: 'ppb', means: 'parts per billion; for water, micrograms per liter' },
      { term: 'exceedance', means: 'a test result above its legal or safe limit' },
      { term: 'hold time', means: 'how long a sample can wait before the lab must test it' },
    ],
    homework: {
      deed: 'Read your water system’s annual quality report',
      how: '1. Search for your water utility’s annual water quality report (a Consumer Confidence Report), or ask your landlord or school for it. 2. Find two contaminants and their detected levels and limits. 3. Check that each pair uses the same unit. 4. Write three plain sentences you could say to a neighbor about it. 5. If you are on a private well, note the name of a certified lab in your state; do not test any water you are unsure of yourself.',
      link: 'https://www.epa.gov/ccr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'envs101-11',
    title: 'Reviewing a project’s environmental effects',
    minutes: 14,
    goals: [
      'Walk through the steps of an environmental review',
      'Estimate stormwater from a paved surface',
      'Explain avoid, minimize and compensate to an owner',
    ],
    steps: [
      {
        say: 'Third case. A company wants to build a warehouse with a 20,000 square foot paved lot beside a creek. You work for the consultant hired to review it.',
        board: {
          title: 'ENVS 101 · Lesson 11: Environmental review',
          lines: [
            'The case: a lot beside a creek',
            'The steps of a review',
            'Stormwater and wetlands',
            'Avoid, minimize, compensate',
          ],
        },
      },
      { say: 'An environmental review asks a plain question: what will this project change, and what can be done about it? It happens before the digging starts.' },
      {
        say: 'In the U.S., a federal law called NEPA requires review when a federal agency funds or permits a project. Many states have their own laws; check yours.',
        board: {
          title: 'The steps of a review',
          lines: [
            '1. Scoping: what is proposed, and what could it affect?',
            '2. Baseline: describe the site as it is today',
            '3. Impacts: water, soil, wildlife, air, noise, traffic',
            '4. Alternatives: other sites, sizes and designs',
            '5. Mitigation, a public comment period, then a decision',
          ],
        },
      },
      { say: 'The baseline is where the field work goes. You walk the site and write down what is there before anyone changes it.' },
      {
        say: 'You also work from public maps. Many are free. Each one answers a question about the site before you ever set foot on it.',
        board: {
          title: 'Free maps and records to check',
          lines: [
            'National Wetlands Inventory: where wetlands are mapped',
            'FEMA flood maps: is the site in a floodplain?',
            'USDA Web Soil Survey: soil type and drainage',
            'State lists of rare or protected species',
            'Aerial photos: what the site looked like years ago',
          ],
        },
      },
      {
        check: {
          ask: 'You want to know whether the lot beside the creek floods. Which record should you check first?',
          replies: ['An aerial photo from last year', 'The FEMA flood map for the site', 'The county tax bill'],
          right: 1,
          why: 'FEMA flood maps show mapped floodplains and flood zones. An aerial photo can hint at a past flood, and a tax bill says nothing about water.',
        },
      },
      { say: 'Wetlands matter for a legal reason as well.' },
      { say: 'In the U.S., putting fill into wetlands or waters often needs a permit from the Army Corps of Engineers under the Clean Water Act.' },
      { say: 'A student never decides whether a wetland is regulated. A trained wetland delineator makes that call.' },
      { say: 'Your job is to flag it early, so nobody breaks the law by accident.' },
      {
        say: 'Now the big change a paved lot makes. Rain used to soak in. On pavement it runs off, carrying oil and dirt to the creek, all at once.',
        board: {
          title: 'Stormwater from pavement',
          lines: [
            'Rain on pavement becomes runoff, with little soaking in',
            'volume = area × depth of rain (same units!)',
            '1 inch of rain = 1/12 foot',
            '1 cubic foot of water = 7.48 gallons',
          ],
        },
      },
      {
        solve: {
          title: 'Runoff from one inch of rain',
          prompt: 'The warehouse lot is 20,000 square feet of pavement, and all the rain runs off. How many gallons run off in a storm that drops 1 inch? (1 foot³ = 7.48 gallons.)',
          answer: 12468,
          tolerance: 100,
          unit: 'gallons',
          hints: [
            'Change 1 inch to feet first: 1/12 of a foot.',
            '20,000 ft² × (1/12) ft = 1,667 ft³. Multiply by 7.48.',
          ],
          solution: 'Depth = 1/12 ft. Volume = 20,000 × 1/12 ≈ 1,666.7 ft³. Gallons = 1,666.7 × 7.48 ≈ 12,468 gallons from a single inch of rain.',
          after: 'More than twelve thousand gallons in one storm, sent straight to the creek. That is why sites must plan for stormwater.',
        },
      },
      {
        check: {
          ask: 'The lot’s area doubles to 40,000 ft², with the same 1-inch storm. What happens to the runoff volume?',
          replies: ['It stays the same', 'It doubles', 'It quadruples'],
          right: 1,
          why: 'Volume = area × depth. Doubling the area with the same depth doubles the volume, so a bigger lot needs a bigger stormwater plan.',
        },
      },
      {
        say: 'A fix at small scale is a rain garden: a shallow planted dip that catches runoff and lets it soak in. It is sized to hold a certain depth of rain.',
        board: {
          title: 'Sizing a rain garden',
          lines: [
            'Capture the first inch of rain from the roof or lot',
            'storage volume needed = area × depth (in feet)',
            'Put it downhill of the pavement, away from foundations',
            'Plants and soil filter oil and dirt as it soaks in',
          ],
        },
      },
      {
        solve: {
          title: 'A rain garden for a roof',
          prompt: 'A small office has a 4,000 square foot roof. A rain garden should hold the first 1 inch of rain from it. How many cubic feet of storage does it need?',
          answer: 333,
          tolerance: 2,
          unit: 'cubic feet',
          hints: [
            'Depth is 1 inch, which is 1/12 foot.',
            '4,000 × 1/12 = ?',
          ],
          solution: 'Volume = 4,000 ft² × 1/12 ft = 333.3 ft³. That is a garden roughly 10 feet by 33 feet, with 1 foot of storage depth.',
          after: 'Real designs adjust for soil and slope, and an engineer signs them. The first estimate is what you just did.',
        },
      },
      {
        say: 'When a project will cause harm, reviewers use an order of three moves. Avoid it first, then minimize it, and only then compensate for what is left.',
        board: {
          title: 'The mitigation order',
          lines: [
            'Avoid: move the lot away from the creek and wetland',
            'Minimize: smaller lot, porous paving, a rain garden',
            'Compensate: restore or protect land elsewhere',
            'Compensation is the last resort, not the first',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, explain to the warehouse owner why moving the lot back from the creek beats paying for restoration elsewhere.',
          look: ['avoid', 'minimize', 'compensate', 'creek', 'first'],
          model: 'The best harm is the harm that never happens. Moving the lot back avoids hurting the creek at all. Paying for restoration elsewhere only repays some of the damage, so it comes last.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last case in this unit: an office manager asks, how big is our carbon footprint? Counting it takes a method.' },
    ],
    recap: [
      'A review scopes the project, describes the baseline, estimates impacts, weighs alternatives and proposes mitigation, with public comment.',
      'Check free records early: wetlands, FEMA flood maps, soil surveys and rare-species lists. Flag wetlands for a trained delineator.',
      'Runoff volume = area × rain depth (same units); 1 ft³ = 7.48 gallons. A rain garden captures the first inch.',
      'Mitigate in order: avoid, then minimize, then compensate.',
    ],
    words: [
      { term: 'NEPA', means: 'the U.S. National Environmental Policy Act, which requires review of federal projects' },
      { term: 'baseline', means: 'the condition of a site before a project changes it' },
      { term: 'stormwater', means: 'rain that runs off roofs, roads and lots instead of soaking into the ground' },
      { term: 'wetland', means: 'land soaked or flooded often enough to support water-loving plants, often protected by law' },
      { term: 'mitigation', means: 'steps to avoid, reduce or make up for harm from a project' },
      { term: 'floodplain', means: 'low land next to a river or creek that floods in big storms' },
    ],
    homework: {
      deed: 'Do a desk review of a real spot near you with free maps',
      how: '1. Pick a place near you, such as your school, a park or a lot. 2. Look it up on the FEMA Flood Map Service Center and the National Wetlands Inventory mapper (both free online). 3. Note whether it shows a flood zone or mapped wetland. 4. Estimate the roof or lot area and the runoff from 1 inch of rain, as you did in class. 5. Save screenshots and your three lines of findings.',
      link: 'https://www.epa.gov/nepa',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'envs101-12',
    title: 'Counting an organization’s carbon',
    minutes: 14,
    goals: [
      'Sort emissions into scopes 1, 2 and 3',
      'Compute a footprint from activity data and emission factors',
      'Summarize it for a manager in a short memo',
    ],
    steps: [
      {
        say: 'Fourth case. A manager at a small office says: our board wants to know how big our carbon footprint is. Can you count it? Yes, with a method.',
        board: {
          title: 'ENVS 101 · Lesson 12: Counting carbon',
          lines: [
            'The case: a small office',
            'Scopes 1, 2 and 3',
            'Activity data × emission factor',
            'A memo the board can use',
          ],
        },
      },
      { say: 'The standard method is the Greenhouse Gas Protocol.' },
      { say: 'Almost every company and city that counts emissions uses it, so learning it is learning a common language.' },
      {
        say: 'It sorts emissions into three scopes, by who controls the source. Sorting first keeps you from missing things or counting twice.',
        board: {
          title: 'The three scopes',
          lines: [
            'Scope 1: fuel the organization burns (boiler, vehicles)',
            'Scope 2: electricity, heat or steam it buys',
            'Scope 3: everything else in its chain',
            'Scope 3: commuting, travel, purchases, waste, shipping',
          ],
        },
      },
      { say: 'Scope 3 is usually the biggest, and the hardest to measure. Many small organizations start with scopes 1 and 2, and then add commuting and travel.' },
      {
        check: {
          ask: 'The office buys electricity from the grid. In which scope does that electricity’s CO₂ fall?',
          replies: ['Scope 1', 'Scope 2', 'Scope 3'],
          right: 1,
          why: 'Scope 2 is purchased electricity, heat or steam. Scope 1 is fuel the organization burns itself, such as a gas boiler. Scope 3 covers the rest of the chain.',
        },
      },
      {
        say: 'Every line of the count works the same way. You collect the activity, such as kWh or therms or miles. Then you multiply by an emission factor.',
        board: {
          title: 'The basic formula',
          lines: [
            'emissions = activity data × emission factor',
            'Electricity: kWh × kg CO₂ per kWh (about 0.4, varies)',
            'Natural gas: therms × about 5.3 kg CO₂ per therm',
            'Car travel: miles × about 0.4 kg CO₂ per mile',
          ],
        },
      },
      { say: 'Why the scopes? An organization controls its own boiler but not its supplier, and the scopes keep those two apart so nothing is counted twice.' },
      { say: 'Factors come from published tables.' },
      { say: 'In the U.S., the EPA’s Emission Factors Hub and its eGRID data are the usual source. Write down which year you used.' },
      {
        solve: {
          title: 'Scopes 1 and 2 for the office',
          prompt: 'In a year the office buys 30,000 kWh of electricity (0.4 kg CO₂ per kWh) and burns 2,000 therms of natural gas (5.3 kg CO₂ per therm). What are its scope 1 plus scope 2 emissions, in metric tons of CO₂?',
          answer: 22.6,
          tolerance: 0.2,
          unit: 'metric tons',
          hints: [
            'Scope 2 is the electricity: 30,000 × 0.4. Scope 1 is the gas: 2,000 × 5.3.',
            '12,000 kg plus 10,600 kg, then divide by 1,000.',
          ],
          solution: 'Scope 2: 30,000 × 0.4 = 12,000 kg. Scope 1: 2,000 × 5.3 = 10,600 kg. Total 22,600 kg = 22.6 metric tons.',
          after: 'That is the core of an inventory. Now look at which piece is biggest, because that is where effort pays.',
        },
      },
      {
        solve: {
          title: 'The biggest slice',
          prompt: 'In the same office, what percent of scope 1 plus 2 comes from electricity? Electricity was 12,000 kg of the 22,600 kg total.',
          answer: 53,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Share = part ÷ total.',
            '12,000 ÷ 22,600 = 0.53 …',
          ],
          solution: '12,000 ÷ 22,600 ≈ 0.531, so about 53%. Electricity is a little over half, which makes efficiency and a cleaner electricity supply the biggest levers.',
          after: 'Telling a board the biggest slice, not just the total, is what turns a count into a plan.',
        },
      },
      {
        lab: {
          title: 'A waste audit at the bin',
          at: 0,
          intro: 'Come to the demonstration table. A mixed office bin has been sorted into piles on a scale. We will see what is in it.',
          steps: [
            {
              do: 'Read the sorted piles',
              see: 'The 10 kg bin splits into paper 4 kg, food scraps 3 kg, plastics 2 kg, and glass and metal 1 kg. A card says the office has no compost pickup.',
            },
            {
              do: 'Find the biggest chance',
              ask: 'Which pile offers the largest reduction if the office starts something new?',
              replies: ['Glass and metal', 'Food scraps, through composting', 'Plastic, through a better bin'],
              right: 1,
              why: 'Paper is mostly recyclable already. Food scraps are 30% of the bin and rot into methane in a landfill, so composting them is a big, practical change.',
            },
            {
              do: 'Work out the share',
              ask: 'What share of the bin do paper and food scraps make up together?',
              replies: ['70% of the bin', '40% of the bin', '30% of the bin'],
              right: 0,
              why: '(4 + 3) kg out of 10 kg is 70%. Auditors sort and weigh because guesses about waste are usually off.',
            },
          ],
          record: 'In your own words: why weigh a waste sort instead of guessing?',
          after: 'A scale turns an opinion into a fact. Most real audits begin by weighing what is actually there.',
        },
      },
      {
        say: 'Be honest about limits. Say which scopes you counted, which you left out, and which factors you used. A clear boundary is a mark of good work.',
        board: {
          title: 'What a good memo contains',
          lines: [
            'The total, with the unit and the year',
            'The biggest slice, and what it suggests',
            'What is counted, and what is left out',
            'The factors used and their source',
            'One or two next steps',
          ],
        },
      },
      {
        check: {
          ask: 'Which memo line is the most honest?',
          replies: [
            'Our footprint is 22.6 tons.',
            'Scopes 1 and 2: 22.6 metric tons CO₂ last year, EPA factors; travel not counted.',
            'Our footprint is small.',
          ],
          right: 1,
          why: 'It gives the number, unit, year and source, and says what is missing. The first hides what is counted, and the third gives no number at all.',
        },
      },
      { say: 'Round honestly. A factor good to two digits does not support an answer to six, so give 22.6 tons, not 22.6004.' },
      {
        note: {
          prompt: 'Write the two-sentence summary you would give the office manager: the number, the biggest slice, and one next step.',
          example: 'Scopes 1 and 2 came to 22.6 metric tons CO₂ last year, with electricity just over half. The best first step is an efficiency check on lights and heating.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the job in four cases. Unit four is yours: one real project, done in your own life, carried through four lessons.' },
    ],
    recap: [
      'The Greenhouse Gas Protocol sorts emissions into scope 1 (fuel burned), scope 2 (purchased electricity) and scope 3 (everything else in the chain).',
      'Emissions = activity data × emission factor; use a published source for the factor and name its year.',
      'Find the biggest slice, because that is where effort pays most.',
      'A good memo gives the number with unit and year, what is counted and left out, the factors’ source and a next step.',
    ],
    words: [
      { term: 'carbon footprint', means: 'the greenhouse gases an organization or person causes, expressed in tons of CO₂-equivalent' },
      { term: 'scope 1', means: 'emissions from fuel an organization burns itself' },
      { term: 'scope 2', means: 'emissions from electricity, heat or steam an organization buys' },
      { term: 'scope 3', means: 'all other emissions in an organization’s chain, such as travel, commuting and purchases' },
      { term: 'activity data', means: 'the amount of an activity, such as kWh, therms or miles' },
      { term: 'inventory', means: 'a full count of an organization’s emissions for one period' },
    ],
    homework: {
      deed: 'Make a one-page carbon count for a place you know',
      how: '1. Choose a small place: your home, a club, a job or a classroom. 2. Collect one month of electricity (kWh) and any fuel use, or estimate from a bill. 3. Multiply by the factors in this lesson (0.4 kg/kWh, 5.3 kg/therm). 4. Mark which parts are scope 1, 2 and 3 and which you left out. 5. Write the memo lines from the board, in about six sentences.',
      link: 'https://www.epa.gov/climateleadership/ghg-emission-factors-hub',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'envs101-13',
    title: 'Plan your household footprint audit',
    minutes: 13,
    goals: [
      'Choose a question and a boundary for your own audit',
      'Pick measures, units and a schedule',
      'Build a data sheet before you collect anything',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. Over four lessons you will audit your own household’s footprint, cut it, and have something real to show for it.',
        board: {
          title: 'ENVS 101 · Lesson 13: Plan the audit',
          lines: [
            'The project: a household footprint audit',
            'A question and a boundary',
            'What to measure, in what units',
            'The data sheet and the schedule',
          ],
        },
      },
      { say: 'Here is the shape. In this lesson you plan. In lesson 14 you collect data. In 15 you check it and make a change. In 16 you finish and present it.' },
      { say: 'Why a household? Because it is a place you control, it needs no permission, and everything in the class applies: energy, water, waste and carbon.' },
      {
        say: 'Every good project starts with a question you can answer with numbers. A vague goal like “be greener” cannot be checked.',
        board: {
          title: 'Turn a goal into a question',
          lines: [
            'Vague: “I want to use less energy.”',
            'Better: “Where does my household’s electricity go?”',
            'Better still: “Can I cut it 10% in two weeks?”',
            'A good question names a thing, a unit and a time',
          ],
        },
      },
      { say: 'Next, the boundary. Decide exactly what is counted. Your room, or the whole home? Only you, or everyone who lives there? Write it down.' },
      {
        check: {
          ask: 'Which project question is best for a four-week household audit?',
          replies: [
            'How can I save the planet?',
            'How many kWh does my home use each day, and which habit could cut it 10%?',
            'Is my family green?',
          ],
          right: 1,
          why: 'It names a unit (kWh per day), a time, and a target you can test. The other two cannot be measured, so you could never tell if you succeeded.',
        },
      },
      {
        say: 'Choose two or three things to measure, not ten. Pick those you can really get numbers for without any special tools.',
        board: {
          title: 'Good first measures',
          lines: [
            'Electricity: kWh from the bill or meter (daily is best)',
            'Water: gallons, from the bill or a bucket test',
            'Waste: bags or weight of trash and recycling a week',
            'Gas or heating fuel: therms or gallons from the bill',
            'Transport: miles driven or biked, and the car’s mpg',
          ],
        },
      },
      { say: 'You may only read a meter, never open or touch one. Read the display from where it is meant to be read.' },
      { say: 'Gas or electrical work belongs to the utility and licensed pros.' },
      { say: 'Next: schedule. Take readings at the same time each day, for example when you wake up, so every reading covers a full day.' },
      {
        solve: {
          title: 'How many meter readings do you need?',
          prompt: 'You want to know electricity use for 14 full days, reading the meter once a day at 8 AM. How many readings do you need to take in all?',
          answer: 15,
          hints: [
            'Each day’s use is the difference between two readings.',
            'Fourteen differences need one more reading than fourteen.',
          ],
          solution: 'Fourteen days of use are fourteen differences, and that takes 15 readings: one at the start and one at the end of each day.',
          after: 'This is the classic fence-post error. Fourteen gaps need fifteen posts. Many logs are one reading short.',
        },
      },
      {
        say: 'Now the data sheet. Build it before you collect anything, so every reading has a place. A simple table on paper or a spreadsheet is enough.',
        board: {
          title: 'A data sheet',
          lines: [
            'Columns: date, time, reading, unit, notes',
            'One row for each reading; never erase, only add',
            'Notes: guests, weather, travel, anything unusual',
            'A second sheet for daily use = today − yesterday',
          ],
        },
      },
      { say: 'The notes column matters more than it seems. A cold snap, a party or a trip explains a jump, and without a note you will not remember why.' },
      {
        check: {
          ask: 'Why record the unit with every reading?',
          replies: [
            'To make the sheet look neat',
            'So a number cannot be misread later, such as kWh against Wh or gallons against liters',
            'Because the utility requires it',
          ],
          right: 1,
          why: 'A bare number is half a result. Units prevent the slips from lesson 5 and make your data usable by someone else, or by you next month.',
        },
      },
      {
        say: 'Last, a baseline. Before you change anything, collect a stretch of ordinary days. Without a baseline you cannot say whether a change worked.',
        board: {
          title: 'Baseline first, then change',
          lines: [
            'Phase 1 (days 1–14): measure, change nothing',
            'Phase 2 (days 15–28): one change at a time',
            'Compare phase 2 with the baseline',
            'Keep conditions as similar as you can',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your project plan: your question, what is counted, the two or three things you will measure, and the days you will start and finish.',
          example: 'Question: how many kWh does my apartment use a day, and can I cut 10%? Counted: just my apartment. Measures: electricity and water. Baseline Mon–Sun twice, then change.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework builds the plan and the sheet. Next lesson you begin to collect, and that is where the project becomes real.' },
    ],
    recap: [
      'A good project question names a thing, a unit and a time, and can be answered with numbers.',
      'Set a boundary, choose two or three measures you can really get, and record units and notes with every reading.',
      'Read meters from where they are meant to be read; never open them, and leave gas and electrical work to pros.',
      'Collect a baseline of ordinary days before changing anything, so you can tell whether a change worked.',
    ],
    words: [
      { term: 'baseline', means: 'ordinary measurements taken before any change, used as the comparison' },
      { term: 'boundary', means: 'the line that says exactly what a project counts and what it leaves out' },
      { term: 'data sheet', means: 'a table prepared in advance where each reading is recorded with its date, unit and notes' },
      { term: 'metric', means: 'a measure chosen to track one thing, such as kWh per day' },
    ],
    homework: {
      deed: 'Write your audit plan and set up the data sheet',
      how: '1. Write your project question, with a unit and a time. 2. Write your boundary: whose home, which parts. 3. Pick two or three measures you can really get. 4. Make a data sheet (paper or a spreadsheet) with columns for date, time, reading, unit and notes. 5. Choose your start date and your baseline length. Save the plan and an empty sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'envs101-14',
    title: 'Collect your data',
    minutes: 13,
    goals: [
      'Collect readings the same way every time',
      'Estimate water use with a bucket test',
      'Turn raw readings into a daily figure',
    ],
    steps: [
      {
        say: 'This is the do-it lesson. Your plan is made. Now you collect, which is mostly about doing the same thing the same way, day after day.',
        board: {
          title: 'ENVS 101 · Lesson 14: Collect your data',
          lines: [
            'Same time, same way, every time',
            'Water with a bucket and a clock',
            'From readings to daily use',
            'When data goes missing',
          ],
        },
      },
      { say: 'Real field scientists have one rule that beats all others: write it down at once. A reading kept in your head by evening is already a little wrong.' },
      {
        say: 'Consistency is the whole game. If you read the meter at 8 AM on Monday and 6 PM on Tuesday, the gap between them is not a day.',
        board: {
          title: 'Rules for collecting',
          lines: [
            'Same time of day, as near as you can',
            'Write the reading and unit at once; never from memory',
            'Take a quick photo of a meter as a backup',
            'Add a note when something unusual happens',
            'If you miss a day, leave a gap; do not guess',
          ],
        },
      },
      {
        solve: {
          title: 'From two readings to a daily figure',
          prompt: 'Monday at 8 AM your meter read 41,230.4 kWh. The next Monday at 8 AM it read 41,448.6 kWh. What is the average use per day, in kWh?',
          answer: 31.2,
          tolerance: 0.1,
          unit: 'kWh per day',
          hints: [
            'Use for the week = the later reading minus the earlier one.',
            '41,448.6 − 41,230.4 = 218.2 kWh over 7 days. Divide.',
          ],
          solution: '41,448.6 − 41,230.4 = 218.2 kWh over 7 days. 218.2 ÷ 7 ≈ 31.2 kWh per day, a bit over a typical home’s average.',
          after: 'Differences, not the raw readings, are the data. A reading is a position, and use is the distance between two.',
        },
      },
      {
        say: 'For electricity, a smart meter or an app may give you daily numbers already. Use them if you have them, and note the source on your sheet.',
        board: {
          title: 'Where daily numbers come from',
          lines: [
            'Smart meter or utility app: daily kWh, if offered',
            'Meter display: read it yourself each day',
            'A plug-in watt meter, if you can borrow one: one appliance',
            'Bills: one number a month, good for the long view',
          ],
        },
      },
      { say: 'Each source has a strength. The bill is accurate but slow. The meter is quick but needs you. A watt meter shows one device, such as a fridge.' },
      { say: 'A plug-in watt meter sits between a wall outlet and one appliance’s plug. Libraries sometimes lend them. Never open the meter or the appliance.' },
      {
        say: 'Water is harder to read, but a bucket and a clock work. Fill a bucket from the shower or tap, time it, and measure the water: that gives a flow rate.',
        board: {
          title: 'A bucket test',
          lines: [
            'Hold a bucket under the shower or tap, start the clock',
            'Stop at a known amount (a gallon jug helps)',
            'flow = gallons ÷ minutes',
            'use = flow × minutes you run it',
          ],
        },
      },
      {
        lab: {
          title: 'A bucket and a stopwatch',
          at: 0,
          intro: 'Come to the demonstration table. A stopwatch, an older shower head on a pipe stand and a marked bucket are set out.',
          steps: [
            {
              do: 'Run the flow into the bucket for 30 seconds',
              see: 'The stopwatch reads 0:30. The bucket’s mark shows 1.5 gallons of water.',
            },
            {
              do: 'Work out the flow rate',
              ask: 'What is the flow in gallons per minute?',
              replies: ['0.75 gallons per minute', '3 gallons per minute', '45 gallons per minute'],
              right: 1,
              why: '1.5 gallons in half a minute is 3 gallons in a whole minute. A common error is to forget that 30 seconds is half a minute.',
            },
            {
              do: 'Estimate a shower',
              ask: 'A 7-minute shower at 3 gallons per minute uses about how much water?',
              replies: ['About 10 gallons', 'About 21 gallons', 'About 210 gallons'],
              right: 1,
              why: '3 gal/min × 7 min = 21 gallons. Check it against a bathtub, which holds roughly 40 gallons: a shower of 21 gallons is half a tub. It is the right size.',
            },
          ],
          record: 'In your own words: why is a bucket test better than guessing how much water a shower uses?',
          after: 'Two simple tools gave you a real figure. That is field work: simple, repeatable and honest about its limits.',
        },
      },
      {
        solve: {
          title: 'A shower you measured',
          prompt: 'Your bucket test gave 3 gallons per minute. You shower 7 minutes. How many gallons is one shower?',
          answer: 21,
          unit: 'gallons',
          hints: [
            'Use = flow × time.',
            '3 gallons per minute × 7 minutes = ?',
          ],
          solution: '3 gal/min × 7 min = 21 gallons. The minutes cancel, leaving gallons.',
          after: 'Do your own bucket test for homework. Your number will differ, and your number is the one that counts.',
        },
      },
      { say: 'Some things go wrong in every project. A meter is missed, a reading is blurry, a guest stays the week.' },
      { say: 'That is not failure. It is data, if you note it.' },
      {
        check: {
          ask: 'You forgot to read the meter on Thursday. What do you do?',
          replies: [
            'Make up a number near Wednesday’s',
            'Leave a gap, note why, and compute Wednesday-to-Friday as a two-day average',
            'Start the whole project over',
          ],
          right: 1,
          why: 'Never invent data. A gap with a note is honest, and the readings on either side still give you the average over the two days.',
        },
      },
      { say: 'Gaps will happen, so plan for them. A baseline of fourteen days with two missed still beats a baseline of three perfect days.' },
      { say: 'Do not change your habits during the baseline, even if you want to. It feels odd, but the baseline must show how you really live.' },
      {
        check: {
          ask: 'A friend says, “I started turning lights off during my baseline week.” What is the problem?',
          replies: [
            'None; saving energy is always good',
            'The baseline no longer shows ordinary use, so a later change cannot be compared fairly',
            'Lights use too little energy to matter',
          ],
          right: 1,
          why: 'The baseline is the “before.” If you change habits during it, the “before” is already partly “after,” and you cannot tell what your change did.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we note unusual events and leave gaps instead of guessing a missing reading?',
          look: ['honest', 'gap', 'note', 'guess', 'data'],
          model: 'A guessed number looks like data but is not, and it can mislead you later. A gap with a note is honest, and a note about a guest or a cold snap explains a jump instead of leaving a mystery.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Collect for a full baseline stretch, then bring it back. Next lesson we check the data and find the biggest place to make a change.' },
    ],
    recap: [
      'Collect at the same time, the same way, every time; write readings and units at once, photograph meters, and add notes.',
      'Use is the difference between two readings: (later − earlier) ÷ days gives a daily figure.',
      'A bucket test gives flow (gallons ÷ minutes), and flow × time gives water used.',
      'Never invent a missing reading, and keep habits ordinary during the baseline.',
    ],
    words: [
      { term: 'reading', means: 'one recorded value from a meter or instrument at one moment' },
      { term: 'flow rate', means: 'how much of something passes per unit of time, such as gallons per minute' },
      { term: 'consistency', means: 'doing a measurement the same way each time so results can be compared' },
      { term: 'outlier', means: 'a value far from the others, which needs checking or a note' },
    ],
    homework: {
      deed: 'Start collecting: at least 7 days of readings on your sheet',
      how: '1. Do a bucket test of one shower or tap and record gallons per minute. 2. Take your first meter or app reading at your chosen time. 3. Keep reading once a day on your sheet, with units and a note for anything unusual. 4. Keep your habits ordinary. 5. Keep the sheet going toward a full baseline, and save a photo of it after the first week. Only read meters; do not open or touch them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'envs101-15',
    title: 'Check it and find the biggest lever',
    minutes: 13,
    goals: [
      'Check your data for gaps, outliers and unit slips',
      'Find the biggest slice and choose changes',
      'Test a change fairly and report the result honestly',
    ],
    steps: [
      {
        say: 'You have a baseline. Now the interesting part: check it, find where the biggest savings are, make a change, and see whether it worked.',
        board: {
          title: 'ENVS 101 · Lesson 15: Check and improve',
          lines: [
            'Check the data first',
            'Find the biggest slice',
            'Change one thing at a time',
            'Judge the result fairly',
          ],
        },
      },
      { say: 'Always check before you conclude. A pretty chart of bad data is worse than none, because it looks trustworthy.' },
      {
        say: 'Here is a short checklist, the same one every analyst runs. It takes ten minutes and catches most problems.',
        board: {
          title: 'A data check',
          lines: [
            'Units: is every number in the same unit?',
            'Gaps: any missing days, and are they noted?',
            'Outliers: any reading far from the rest, and why?',
            'Size: compare with a known size (about 30 kWh a day)',
            'Arithmetic: recompute two daily values by hand',
          ],
        },
      },
      {
        check: {
          ask: 'Your daily kWh are 28, 31, 29, 30, 280, 32. What should you do about 280?',
          replies: [
            'Delete it, since it is clearly wrong',
            'Check the sheet and meter photo: a slip or a real event? Note what you find',
            'Leave it in without a note',
          ],
          right: 1,
          why: 'An outlier needs investigating, not deleting. Often it is a typing slip (28.0 as 280), but if it is real, such as a heater left on, that is a finding.',
        },
      },
      { say: 'Next, find the biggest slice. Put your measures in common units, here kilograms of CO₂, so electricity, gas and driving can be compared directly.' },
      {
        say: 'Then rank them. Effort should go where the largest piece is, since a 20% cut of a big slice beats a 50% cut of a tiny one.',
        board: {
          title: 'Rank by slice, not by habit',
          lines: [
            'Convert each measure to kg CO₂ (or dollars)',
            'List them largest to smallest',
            'Ask what drives the top one',
            'Choose a change aimed at the top, not the easy one',
          ],
        },
      },
      {
        say: 'Choose one change at a time. If you change three things at once and use drops, you will not know which one did it.',
      },
      { say: 'Do not fix something just because it is easy. Lights are easy and visible, but heating or a water heater may be five times the size.' },
      { say: 'Predict first. Before you start, write down what you expect to save. That keeps you honest, and you learn how good your estimates are.' },
      {
        solve: {
          title: 'The size of a change',
          prompt: 'Your baseline is 30 kWh a day. After one change, a week of readings averages 24 kWh a day. By what percent did your use fall?',
          answer: 20,
          unit: 'percent',
          hints: [
            'Change = 30 − 24 = 6 kWh a day.',
            'Percent = 6 ÷ 30 × 100.',
          ],
          solution: '30 − 24 = 6 kWh a day. 6 ÷ 30 = 0.20, so a 20% drop.',
          after: 'A twenty percent drop is large, so ask: did the change cause it, or did something else shift?',
        },
      },
      {
        check: {
          ask: 'The week of your change was a mild week, and the baseline week was cold. Your use fell 20%. What can you honestly say?',
          replies: [
            'My change cut use by 20%',
            'Use fell 20%, but the weather differed, so some or all of the drop may be the weather',
            'The change did nothing',
          ],
          right: 1,
          why: 'Unequal conditions blur the result. A fair claim names the confound. To be surer, repeat the test in similar weather or compare against a week with the same temperatures.',
        },
      },
      { say: 'This is the hardest idea in the whole project: a result is only as strong as the fairness of the comparison.' },
      { say: 'A small honest result beats a big shaky one.' },
      {
        solve: {
          title: 'What a change is worth',
          prompt: 'The change saves 6 kWh a day, every day for a year. Electricity costs $0.16 per kWh. How many dollars a year is that?',
          answer: 350.4,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Savings per year = 6 kWh × 365 days.',
            '2,190 kWh × $0.16 = ?',
          ],
          solution: '6 × 365 = 2,190 kWh a year. 2,190 × $0.16 = $350.40 a year.',
          after: 'That assumes the saving lasts all year, which a winter heater may not. Say how far your result can be stretched.',
        },
      },
      {
        say: 'Report with ranges and caveats. Honest wording is not weak wording. It tells a reader exactly how much to trust each number.',
        board: {
          title: 'Honest wording',
          lines: [
            'Say “about” and give the unit and the period',
            'Name what differed (weather, guests, travel)',
            'Say how many days the result rests on',
            'Say what you would test next',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your top slice, the one change you will try, and your predicted saving, with a number, before you test it.',
          example: 'Top slice: electric heat, about half my use. Change: lower the thermostat 2 degrees at night. Prediction: about 3 kWh a day saved.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Test the change for a week, and compare with the baseline. Last lesson: finishing and showing the work, so it can open doors.' },
    ],
    recap: [
      'Check data for units, gaps, outliers, size and arithmetic before concluding; investigate an outlier, never just delete it.',
      'Put measures in a common unit, rank them, and aim the change at the biggest slice.',
      'Change one thing at a time and predict the result before testing it.',
      'A result is only as strong as the fairness of the comparison; name differences like weather, and report with honest caveats.',
    ],
    words: [
      { term: 'outlier', means: 'a value far from the rest, to be checked and explained' },
      { term: 'confound', means: 'another factor, such as weather, that could explain a change you attribute to something else' },
      { term: 'lever', means: 'the thing that, if changed, has the biggest effect on the result' },
      { term: 'prediction', means: 'what you expect to find, written down before the test' },
    ],
    homework: {
      deed: 'Check your data, pick one change, and test it for a week',
      how: '1. Run the five-point data check on your sheet and note what you fixed or flagged. 2. Convert your measures to a common unit (kg CO₂ or dollars) and rank them. 3. Write your prediction for one change aimed at the top slice. 4. Make that one change safely (a habit, a setting you own; nothing electrical, gas or heavy). 5. Record a week of readings and compare with the baseline, naming anything that differed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'envs101-16',
    title: 'Finish it, show it, name it',
    minutes: 13,
    goals: [
      'Write a one-page report that a stranger can follow',
      'Turn the project into a résumé line and an interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'You have a question, data, a change and a result. Today you finish. Finished work is what gets noticed, and an unfinished project helps no one.',
        board: {
          title: 'ENVS 101 · Lesson 16: Finish and show it',
          lines: [
            'The one-page report',
            'A résumé line with numbers',
            'The story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the one-page report. Write it for someone who knows nothing about your project and has two minutes. If they get it, any employer will too.' },
      {
        say: 'Use the same order that scientists and consultants use. It is plain on purpose, so a reader can find each part quickly.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: what you set out to find',
            'Method: what you measured, how, and for how long',
            'Results: a small chart or table, with units',
            'Meaning: what you found and how sure you are',
            'Next steps: what you will do or test next',
          ],
        },
      },
      { say: 'Put one chart in the report. A simple bar chart of baseline against change, labeled with units and a title, says more than a paragraph.' },
      {
        check: {
          ask: 'Which chart label makes a bar chart honest and readable?',
          replies: [
            'A bar chart with no axis labels, to keep it clean',
            'A title, axis labels with units, and the number of days behind each bar',
            'A 3D chart with a bright background',
          ],
          right: 1,
          why: 'A reader should see what is measured, in what unit, and over how long. Decoration does not help, and unlabeled axes hide what the numbers mean.',
        },
      },
      {
        say: 'Next, a résumé line. A good one starts with a strong verb, says what you did, and gives a number. Vague lines like “responsible for” say nothing.',
        board: {
          title: 'A résumé line',
          lines: [
            'Start with a verb: measured, analyzed, reduced, built',
            'Say what you did and over what period',
            'Include at least one number (a percent, dollars, days)',
            'One or two lines; true, and checkable',
          ],
        },
      },
      { say: 'Where do you put it? On your résumé under Projects, in an online portfolio or folder, and in a cover letter as one sentence about initiative.' },
      { say: 'Keep it true. Never round a 20% saving up to 25%. If an interviewer asks how you measured it, you will have the sheet to show them.' },
      {
        solve: {
          title: 'Scaling the result, carefully',
          prompt: 'Your change saved 6 kWh a day. Over a full year that is 2,190 kWh. At 0.4 kg CO₂ per kWh, how many kilograms of CO₂ is that?',
          answer: 876,
          tolerance: 2,
          unit: 'kg CO₂',
          hints: [
            'Multiply kWh by kg per kWh.',
            '2,190 × 0.4 = ?',
          ],
          solution: '2,190 kWh × 0.4 kg/kWh = 876 kg CO₂, about 0.88 metric tons a year.',
          after: 'You may say “if it lasts a year.” You may not say it did, because your data covered only the weeks you measured.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé sentences (20 to 45 words) about a household audit: you measured energy, found the largest source and cut use by 20%, saving about $29 a month.',
          starter: 'Responsible for helping the environment at home.',
          tests: [
            { name: 'Between 20 and 45 words', words: [20, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Includes a percent', uses: '\\d+\\s?%' },
            { name: 'Includes a dollar figure', uses: '\\$\\s?\\d' },
            { name: 'Avoids vague phrases like “responsible for”', lacks: 'responsible for|helped with|worked on', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Measured or Analyzed.',
            'Say what you measured and for how long, then the result as a percent.',
            'End with the dollars saved a month.',
          ],
          solution: 'Measured my household’s electricity, gas and water use for four weeks, identified heating as the largest source, and cut electricity use 20% with two habit changes, saving about $29 a month.',
          review: 'Look for an opening verb, what was measured and for how long, a percent and a dollar figure, and no vague phrases.',
          after: 'That one line tells an employer you can plan, measure, analyze and act. Keep the sheet behind it.',
        },
      },
      {
        say: 'Interviews turn a project into a short story. Many interviewers use a simple frame: situation, task, action, result. Practice it out loud.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: my home’s bills were rising',
            'Task: find the biggest source and cut it',
            'Action: measured two weeks, then changed one thing',
            'Result: 20% less, with the caveats stated',
          ],
        },
      },
      { say: 'Keep the story under two minutes. Lead with the result, then fill in how. Most interviewers care about what you decided and why.' },
      { say: 'Close with what you would do differently. “I would repeat it in a different season” shows judgment. An interviewer remembers that.' },
      {
        say: 'Where could this go next? This class leads to others. Pick what interests you, since you will learn it faster.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENVS 201: climate, oceans, ice and the carbon cycle',
            'ENVS 202: field methods and mapping with GIS',
            'ENVS 301: environmental policy and law',
            'ENVS 302: water and soil resources',
          ],
        },
      },
      {
        check: {
          ask: 'Which next class fits best if you liked collecting and mapping real data?',
          replies: ['ENVS 301, Policy & Law', 'ENVS 202, Field Methods & GIS', 'ENVS 302, Water & Soil Resources'],
          right: 1,
          why: 'Field Methods & GIS builds exactly what you practiced: sampling, measuring and presenting data, with maps added. Policy and water resources are good too, but they weigh other skills.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did your project show about how to find where an environmental problem really comes from?',
          look: ['measure', 'baseline', 'biggest', 'compare', 'evidence'],
          model: 'Measure first, so you are not guessing. Take a baseline, find the biggest slice, change one thing and compare fairly. The evidence, not a hunch, tells you where the problem really is.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Share your report with someone: a teacher, a family member, a friend. A project nobody sees is half done. You have earned the finish.' },
    ],
    recap: [
      'A one-page report has a question, method, results with one labeled chart, meaning with caveats, and next steps.',
      'A résumé line starts with a verb, says what and over what period, and includes a true number.',
      'In an interview, tell it as situation, task, action and result, and say what you would do differently.',
      'Next classes: ENVS 201 for climate, 202 for field methods and GIS, 301 for policy and law, 302 for water and soil.',
    ],
    words: [
      { term: 'résumé', means: 'a one- or two-page summary of your work, education and skills' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'caveat', means: 'a stated limit on how far a result can be trusted or stretched' },
      { term: 'GIS', means: 'geographic information system: software for mapping and analyzing place-based data' },
    ],
    homework: {
      deed: 'Finish the audit: one-page report, résumé line, 2-minute talk',
      how: '1. Write the one-page report using the five parts from the board, with one labeled chart. 2. Write your résumé line with a verb, a period and true numbers. 3. Practice the situation-task-action-result story aloud and time it at two minutes. 4. Show the report to one real person and ask what was unclear. 5. Save everything in one folder with your data sheet.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A water molecule rises from a leaf into the air as vapor. Which step of the water cycle is this?',
    replies: ['Infiltration', 'Condensation', 'Transpiration', 'Runoff'],
    right: 2,
    why: 'Transpiration is plants releasing water vapor through their leaves. Condensation would be the vapor cooling into droplets, and infiltration and runoff are water on the ground.',
  },
  {
    ask: 'A lake holds 150 million m³ of water, and 50 million m³ flows through it each year. What is the average residence time?',
    replies: ['3 years', '0.33 years', '200 million years', '100 years'],
    right: 0,
    why: 'Residence time = amount ÷ flow = 150 ÷ 50 = 3 years. Dividing the other way gives a third of a year, which is not what stays.',
  },
  {
    ask: 'Why can plants not use the nitrogen gas that makes up most of the air directly?',
    replies: [
      'There is too little of it in the air',
      'It is poisonous to plant cells',
      'The two atoms are bound too tightly, and bacteria or factories must fix it first',
      'Plants only use nitrogen from rain',
    ],
    right: 2,
    why: 'N₂ has a strong triple bond. Nitrogen-fixing bacteria, lightning and fertilizer plants turn it into ammonia or nitrate, which plants can take up.',
  },
  {
    ask: 'A 1,000 W microwave runs for 6 minutes (0.1 hour). How much energy does it use?',
    replies: ['1 kWh', '6 kWh', '10 kWh', '0.1 kWh'],
    right: 3,
    why: 'Energy = power × time = 1 kW × 0.1 h = 0.1 kWh. Power is a rate, so you must multiply by the time.',
  },
  {
    ask: 'A wind farm rated at 200 MW makes 525,600 MWh in a year (there are 8,760 hours in a year). What is its capacity factor?',
    replies: ['About 15%', 'About 80%', 'About 30%', 'About 60%'],
    right: 2,
    why: 'Most it could make is 200 × 8,760 = 1,752,000 MWh. Actual ÷ possible = 525,600 ÷ 1,752,000 = 0.30, or 30%.',
  },
  {
    ask: 'You want to compare coal, gas, nuclear and solar fairly on climate effects. Which yardstick is the best fit?',
    replies: [
      'Which one has the biggest power plants',
      'Lifecycle grams of CO₂-equivalent per kWh',
      'Which one is oldest',
      'Total money spent on each',
    ],
    right: 1,
    why: 'To compare, use one common unit across sources. Lifecycle g CO₂-eq per kWh counts building and fuel as well as running, so it compares like with like. Land, waste and cost are separate yardsticks.',
  },
  {
    ask: 'Fertilizer runs off a farm into a lake. Algae bloom, die and decay, and fish die. What killed them?',
    replies: [
      'Low oxygen, since decomposers used it up',
      'Too much oxygen from the algae',
      'Heat from the fertilizer',
      'Chlorine from treatment plants',
    ],
    right: 0,
    why: 'Dead algae feed decomposers that use up the dissolved oxygen, and fish cannot breathe in it. This is eutrophication ending in a dead zone.',
  },
  {
    ask: 'A water test shows 3 mg of a pollutant in every liter. What is that concentration in ppm?',
    replies: ['0.003 ppm', '300 ppm', '3,000 ppm', '3 ppm'],
    right: 3,
    why: 'In water, 1 mg per liter equals 1 ppm, so 3 mg/L is 3 ppm. It is a convenient fact because a liter of water weighs about a million milligrams.',
  },
  {
    ask: 'Which of these best matches the top of the waste hierarchy?',
    replies: [
      'Use a refillable bottle so none is thrown away',
      'Send everything to a modern landfill',
      'Burn the trash for power',
      'Recycle the bottle after one use',
    ],
    right: 0,
    why: 'Reduce and reuse avoid making waste at all, so they top the ladder. Recycling is next, then energy recovery, and landfill is last.',
  },
  {
    ask: 'It is an unusually cold week, and a friend says it disproves climate change. What is the best reply?',
    replies: [
      'You are right; cold weeks are proof',
      'Climate is the average over decades, so one cold week does not change the long-term trend',
      'Weather and climate are the same thing',
      'Warming means every day gets hotter',
    ],
    right: 1,
    why: 'Weather varies day to day. Climate is the long-run average, and the long-run average is warming. A cold spell is expected within a warming trend, since warming does not mean every day is hotter.',
  },
  {
    ask: 'A 500 W heater runs for 8 hours. How much energy does it use?',
    replies: ['0.5 kWh', '8 kWh', '4 kWh', '4,000 kWh'],
    right: 2,
    why: 'Energy = power × time = 0.5 kW × 8 h = 4 kWh. Change watts to kilowatts first, or the answer is off by a factor of 1,000.',
  },
  {
    ask: 'Your calculation says an apartment uses 90,000 kWh in a month, and a typical home uses about 900. What is the best next step?',
    replies: [
      'Check units and arithmetic, since the answer is about 100 times a typical home’s',
      'Report it as a surprising finding',
      'Round it to 100,000 so it looks neat',
      'Assume the utility made a mistake',
    ],
    right: 0,
    why: 'A result far from a known size is a flag. Look for a wrong unit (Wh against kWh) or a slipped decimal before you report anything.',
  },
  {
    ask: 'A reservoir gains 8 million m³ a year from rivers and loses 11 million m³ a year to use and evaporation. What happens to its level?',
    replies: [
      'It rises by 3 million m³ a year',
      'It stays level',
      'It rises by 19 million m³ a year',
      'It falls by 3 million m³ a year',
    ],
    right: 3,
    why: 'Change in stock = inflow − outflow = 8 − 11 = −3 million m³ per year, so the level falls.',
  },
  {
    ask: 'A city’s electricity use grows 5% a year. By the rule of 70, about how long until its use doubles?',
    replies: ['About 7 years', 'About 14 years', 'About 35 years', 'About 70 years'],
    right: 1,
    why: 'Doubling time ≈ 70 ÷ 5 = 14 years. The rule works well for modest growth rates.',
  },
  {
    ask: 'A $120 water-saving device cuts a family’s bill by $40 a year. What is the simple payback?',
    replies: ['1 year', '3 months', '3 years', '12 years'],
    right: 2,
    why: 'Payback = cost ÷ savings per year = $120 ÷ $40 = 3 years. It ignores what happens after break-even, which matters if the device lasts much longer.',
  },
  {
    ask: 'City X recycles 4,000 tons from 200,000 people. City Y recycles 1,200 tons from 40,000 people. Which recycles more per person?',
    replies: [
      'City Y, with 30 kg per person against 20 kg',
      'City X, since its total is larger',
      'They are equal',
      'It cannot be told without more data',
    ],
    right: 0,
    why: 'X: 4,000,000 kg ÷ 200,000 = 20 kg each. Y: 1,200,000 ÷ 40,000 = 30 kg each. A bigger total can come from a bigger population, so compare rates.',
  },
  {
    ask: 'An auditor’s usual order of fixes for a leaky older house starts with which step?',
    replies: [
      'Replace the furnace with a larger one',
      'Replace all the windows',
      'Buy new appliances',
      'Seal air leaks and add insulation',
    ],
    right: 3,
    why: 'Reducing the loss comes first, because new equipment is then sized for the smaller need. Windows and equipment cost more and pay back more slowly.',
  },
  {
    ask: 'A lab reports 53 mg/L nitrate (as NO₃). The limit is 10 mg/L as nitrate-nitrogen. About how does the result compare? (Divide by 4.43.)',
    replies: [
      'Well under the limit, since 53 is less than 100',
      'Over the limit, about 12 mg/L as N',
      'Exactly at the limit',
      'It cannot be compared with a limit in another unit',
    ],
    right: 1,
    why: '53 ÷ 4.43 ≈ 12 mg/L as N, above the limit of 10. Convert to the unit the limit uses before comparing.',
  },
  {
    ask: 'A company buys electricity from the grid for its offices. Under the Greenhouse Gas Protocol, the CO₂ from that electricity is which scope?',
    replies: ['Scope 2', 'Scope 1', 'Scope 3', 'It is not counted'],
    right: 0,
    why: 'Scope 2 is purchased electricity, heat or steam. Scope 1 is fuel the organization burns itself, and scope 3 is everything else in its chain.',
  },
  {
    ask: 'Your baseline week was cold and your test week was mild. Use fell 20% after your change. What is the fairest statement?',
    replies: [
      'My change cut use by exactly 20%',
      'The change did nothing',
      'Use fell 20%, but the weather differed, so the change may account for only part of it',
      'Weather never affects home energy',
    ],
    right: 2,
    why: 'Unequal conditions confound the result. State the drop, name the difference in weather, and repeat the test in similar conditions to be surer.',
  },
];
