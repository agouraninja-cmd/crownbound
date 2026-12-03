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
];
