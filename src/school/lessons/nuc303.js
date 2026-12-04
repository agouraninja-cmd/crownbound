// NUC 303 — Nuclear Systems & Safety. Professor Anselm Vukovich, the Reactor Room
// (the Crucible Hall, Ironhold). Heat generation and removal in a core;
// reactor types and newer designs; defense in depth and accident analysis;
// waste, regulation and the NRC. Its stations: 0 the demonstration table
// (water drops on a hot pan, the loop models, the stack of cheese slices, the
// dry cask model). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nuc303-1',
    title: 'Heat generation and removal in a core',
    minutes: 14,
    goals: [
      'Compute the coolant flow that carries a core’s heat away',
      'Explain why heat from decay continues after a shutdown',
      'Say why boiling too hard at a fuel surface is dangerous',
    ],
    steps: [
      {
        say: 'Welcome to the last class of the series. A reactor is a heat source with a very serious cooling problem. Everything else in a plant serves that.',
        board: {
          title: 'NUC 303 · Lesson 1: Heat in a core',
          lines: [
            'Where the heat is made, and how it gets out',
            'Flow needed: Q = ṁ c_p ΔT',
            'Decay heat: it never fully stops',
            'The limit: boiling crisis at the fuel surface',
          ],
        },
      },
      { say: 'You have the thermodynamics from ENGR 203. I will use it freely. Today’s core is a typical large PWR making 3,000 megawatts of heat.' },
      { say: 'About 90% of fission energy lands in the fuel itself, as fragments stop in the pellets. The rest spreads through the coolant and structures.' },
      {
        say: 'So the heat path begins inside a pellet and runs outward, through each layer, to the water.',
        board: {
          title: 'The heat path',
          lines: [
            'Fission heat made inside the UO₂ pellet',
            'Conducts outward: the pellet center is the hottest',
            'Crosses the thin gap to the cladding',
            'Conducts through the zirconium wall',
            'Carried off by the flowing coolant',
          ],
        },
      },
      { say: 'Uranium dioxide is a poor conductor, about 3 W/m·K. A typical rod makes about 18 kilowatts per meter, so heat piles up in the pellet’s center.' },
      { say: 'Think of a thick, hot loaf of bread: the crust is cool, the middle scalding. A pellet is the same, and the middle is where the limit lies.' },
      {
        say: 'For a solid pellet, the center is hotter than its surface by q′ ÷ (4πk), whatever the pellet’s width. A neat result, and it has real consequences.',
        board: {
          title: 'Temperature drop in a pellet',
          lines: [
            'ΔT = q′ / (4π k)',
            'q′ = 18,000 W/m, k = 3.0 W/m·K',
            'ΔT = 18,000 / 37.7 = about 480 K',
            'Centerline can reach well over 1,000 °C',
            'UO₂ melts near 2,850 °C: the margin is the design',
          ],
        },
      },
      { say: 'Now the coolant. The heat the water carries is its mass flow times its specific heat times its temperature rise. That is just Q = ṁ c_p ΔT.' },
      {
        solve: {
          title: 'Coolant flow for a core',
          prompt: 'A PWR core makes 3,000 MW of heat. Water enters at 290 °C and leaves at 323 °C. With c_p = 5.5 kJ/kg·K, what mass flow in kg/s carries the heat?',
          answer: 16500,
          tolerance: 100,
          unit: 'kg/s',
          hints: [
            'Q = ṁ c_p ΔT, so ṁ = Q ÷ (c_p ΔT). ΔT = 323 − 290 = 33 K. Use Q = 3,000,000 kW.',
            'c_p ΔT = 5.5 × 33 = 181.5 kJ/kg. Then ṁ = 3,000,000 ÷ 181.5.',
          ],
          solution: 'ΔT = 33 K. c_p ΔT = 5.5 × 33 = 181.5 kJ/kg. ṁ = 3,000,000 kW ÷ 181.5 kJ/kg = 16,500 kg/s. That is about 16 tonnes of water every second.',
          after: 'A real plant pumps about this much, through four loops. Lose that flow and the core heats very quickly.',
        },
      },
      {
        check: {
          ask: 'The same core is run so that the water’s temperature rise is 66 K, double the design. What would the flow be?',
          replies: ['Half as much', 'The same', 'Twice as much', 'Four times as much'],
          right: 0,
          why: 'Q = ṁ c_p ΔT, so for the same Q, doubling ΔT halves ṁ. The cost is a hotter coolant and less margin to boiling, which is why designers choose ΔT with care.',
        },
      },
      {
        check: {
          ask: 'A pellet’s surface is at 400 °C and it makes 18 kW/m. Another pellet of twice the width makes the same 18 kW/m. Its center-to-surface ΔT is…',
          replies: ['The same, about 480 K', 'Twice as large', 'Half as large', 'Four times larger'],
          right: 0,
          why: 'ΔT = q′ ÷ (4πk) has no radius in it. For the same heat per meter and the same conductivity, a wider pellet has the same temperature drop.',
        },
      },
      { say: 'Now the part that never switches off. When the chain stops, the fission fragments are still radioactive and keep decaying, and that makes heat.' },
      {
        say: 'Decay heat starts at about 6 to 7% of full power and falls fast at first, then slowly. It must be cooled for days, not minutes.',
        board: {
          title: 'Decay heat after shutdown (rough)',
          lines: [
            'At shutdown: about 6 to 7% of full power',
            'After 1 hour: about 1%',
            'After 1 day: about 0.5%',
            'For 3,000 MWt, 1% is 30 MW of heat',
            'Enough to boil off a swimming pool’s worth of water in hours',
          ],
        },
      },
      {
        solve: {
          title: 'Boil-off from decay heat',
          prompt: 'A 3,000 MW(t) core, one hour after shutdown, gives off 1% of full power. If all of it boils water at atmospheric pressure (2,257 kJ/kg), how many kg of water boil away each second?',
          answer: 13.3,
          tolerance: 0.2,
          unit: 'kg/s',
          hints: [
            '1% of 3,000 MW is 30 MW, which is 30,000 kJ/s.',
            'Divide by the heat of vaporization: 30,000 ÷ 2,257.',
          ],
          solution: '1% of 3,000 MW = 30 MW = 30,000 kJ/s. Mass boiled per second = 30,000 ÷ 2,257 = 13.3 kg/s, or 48 tonnes an hour. That is why cooling must go on after shutdown.',
          after: 'This is why every accident analysis starts with decay heat. The reactor may be off; the heat is not.',
        },
      },
      {
        lab: {
          title: 'Why boiling can turn dangerous',
          intro: 'Come to the demonstration table. Marguerite has a hot plate with a steel pan and a bowl of water at hand.',
          steps: [
            {
              do: 'Set the pan just above boiling and add water',
              see: 'Drops sizzle and vanish in a moment, with small bubbles forming on the metal. Heat flows into the water very quickly.',
            },
            {
              do: 'Raise the pan to a much hotter setting',
              see: 'Now a drop does not spread. It balls up and skates across the pan, lasting many seconds. A film of steam holds it just above the metal.',
            },
            {
              do: 'Compare the two',
              ask: 'The pan is hotter, yet the drop lasts longer. Why?',
              replies: [
                'A steam film insulates the drop and slows heat transfer',
                'Hot metal repels water because it is hotter',
                'The water evaporates more slowly when heated more',
              ],
              right: 0,
              why: 'A layer of steam is a poor conductor, so it blocks heat from reaching the water. Past a certain temperature the surface insulates itself. Engineers call it film boiling.',
            },
            {
              do: 'Apply it to a fuel rod',
              ask: 'If steam blankets a fuel rod’s surface, what happens to the cladding temperature?',
              replies: ['It rises sharply', 'It drops', 'It stays the same'],
              right: 0,
              why: 'The heat is still made in the fuel, but the steam film blocks its way out, so the surface temperature jumps by hundreds of degrees. This is the boiling crisis, DNB.',
            },
          ],
          record: 'In your own words: why do designers keep a margin to the departure from nucleate boiling?',
          after: 'Plants are limited by this margin, the DNB ratio. Staying well on the safe side of the pan’s first setting is the design rule.',
        },
      },
      {
        say: 'Departure from nucleate boiling, DNB, is the limit on how much heat a surface can shed to boiling water. Design keeps the ratio well above 1.',
        board: {
          title: 'The limit: DNB',
          lines: [
            'Nucleate boiling: bubbles leave, heat transfer is excellent',
            'Critical heat flux: too many bubbles join into a film',
            'DNBR = critical flux ÷ actual flux; keep it above 1.3',
            'Hot spots in the core set the limit, not the average',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a reactor still be cooled after the chain reaction has stopped?',
          look: ['decay', 'fragments', 'heat', 'radioactive', 'cooling'],
          model: 'The fission fragments are radioactive and keep decaying after the chain stops, making a few percent of full power in heat at first. Without cooling that heat would raise the fuel’s temperature, so cooling must continue for days.',
        },
      },
      { pause: PAUSE },
      { say: 'Make the heat, move the heat, and never forget the heat that stays. Next, the machines that do all of this.' },
    ],
    recap: [
      'Fission heat is made in the fuel and flows through pellet, gap and cladding into the coolant. The pellet center is hottest.',
      'Coolant flow follows Q = ṁ c_p ΔT. A 3,000 MW core needs about 16 tonnes of water a second.',
      'Decay heat is about 6 to 7% of full power at shutdown, about 1% after an hour, and keeps needing cooling for days.',
      'Boiling too hard makes a steam film, DNB, that insulates the surface. Designs keep a margin from it.',
    ],
    words: [
      { term: 'decay heat', means: 'the heat from radioactive decay of fission products, which continues after shutdown' },
      { term: 'specific heat', means: 'the energy needed to raise one kilogram of a substance by one kelvin' },
      { term: 'nucleate boiling', means: 'boiling with separate bubbles that leave the surface and carry heat well' },
      { term: 'departure from nucleate boiling', means: 'the point where a steam film forms and the surface stops shedding heat well' },
      { term: 'linear heat rate', means: 'the heat made per meter of a fuel rod, in kW/m' },
      { term: 'thermal power', means: 'the rate heat is made in the core, in MW(t), as opposed to electric power' },
    ],
    homework: {
      deed: 'Do the heat balance of a kettle and compare with a reactor',
      how: 'Work out the power needed to bring 1 liter of water from 20 °C to 100 °C in 3 minutes (m c_p ΔT ÷ time, with c_p = 4.18 kJ/kg·K). Compare with your kettle’s wattage. Then scale up: how many liters per second would carry 3,000 MW if heated by 33 K?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nuc303-2',
    title: 'Reactor types and newer designs',
    minutes: 13,
    goals: [
      'Compare PWR, BWR, CANDU, gas-cooled and fast reactors',
      'Compute thermal efficiency and capacity factor',
      'Say what makes small modular and passive designs different',
    ],
    steps: [
      {
        say: 'There is more than one way to build a reactor. They differ in coolant, moderator and fuel, and each choice trades one thing for another.',
        board: {
          title: 'NUC 303 · Lesson 2: Reactor types',
          lines: [
            'Light-water reactors: PWR and BWR',
            'CANDU, gas-cooled and fast reactors',
            'Efficiency and capacity factor',
            'Small modular reactors and passive safety',
          ],
        },
      },
      { say: 'The pressurized water reactor is the most common kind in the U.S., about two thirds of the fleet. Its water stays liquid at about 15.5 MPa.' },
      {
        say: 'The hot primary water never boils. It passes through a steam generator, which boils a separate loop. That second loop drives the turbine.',
        board: {
          title: 'Pressurized water reactor',
          lines: [
            'Primary loop: about 15.5 MPa, 290 to 325 °C, no boiling',
            'Steam generator: transfers heat to the secondary loop',
            'Secondary loop: boils and drives the turbine',
            'Pressurizer: holds the pressure',
            'Radioactive water stays in the primary side',
          ],
        },
      },
      { say: 'The boiling water reactor skips the second loop. Water boils in the core at about 7 MPa and the steam goes to the turbine. Simpler, but the turbine hall is radioactive.' },
      { say: 'Most of the world’s power reactors are these two kinds, and the first U.S. plants of the 1950s and 1960s led to both.' },
      { say: 'Both PWR and BWR use ordinary water as coolant and moderator, so both need enriched fuel. That is why they are called light-water reactors.' },
      {
        check: {
          ask: 'In a PWR, is the water that passes over the fuel the same water that turns the turbine?',
          replies: ['No, heat crosses through steam generator tubes', 'Yes, the same water', 'Yes, but only at low power', 'No, the turbine runs on air'],
          right: 0,
          why: 'In a PWR, the primary loop carries heat to a steam generator and stays in the containment. Only the secondary loop’s clean steam reaches the turbine. A BWR has just one loop.',
        },
      },
      {
        say: 'Other designs make other choices. CANDU, from Canada, uses heavy water and natural uranium, in pressure tubes, and can refuel while running.',
        board: {
          title: 'Other reactor types',
          lines: [
            'CANDU: heavy water, natural uranium, refuels online',
            'High-temperature gas reactor: helium coolant, graphite',
            'Fuel in coated TRISO particles, runs very hot',
            'Sodium-cooled fast reactor: no moderator, liquid metal',
            'Fast reactors can breed fuel from U-238',
          ],
        },
      },
      { say: 'Fast reactors use no moderator. Neutrons stay fast, so they need more concentrated fuel and a coolant that does not slow them, like liquid sodium.' },
      {
        lab: {
          title: 'Following the water through the loops',
          intro: 'Come to the demonstration table. Marguerite has two cutaway loop models, one PWR and one BWR, with colored water in each.',
          steps: [
            {
              do: 'Trace the PWR’s primary loop in red',
              see: 'Red water leaves the vessel, passes through a steam generator with thousands of tubes, and returns by a big pump. The pressurizer sits off to one side.',
            },
            {
              do: 'Look at the pressure',
              ask: 'The hot leg is about 325 °C. At 15.5 MPa water boils at about 345 °C. What does that tell you?',
              replies: ['The water stays liquid, just below boiling', 'The water boils in the core', 'The water is already steam'],
              right: 0,
              why: 'At 325 °C it is 20 degrees under the boiling point at that pressure, so it stays liquid. The pressurizer’s job is to keep the pressure that high.',
            },
            {
              do: 'Trace the BWR’s single loop',
              see: 'In the BWR model the water boils in the core and a steam line runs straight to the turbine. Condensed water returns by a feed pump. There is no steam generator.',
            },
            {
              do: 'Compare the two',
              ask: 'Which design has water that touched the fuel running through the turbine?',
              replies: ['The BWR', 'The PWR', 'Both do', 'Neither'],
              right: 0,
              why: 'A BWR’s steam comes straight off the core, so the turbine hall needs shielding. A PWR’s secondary loop stays clean, at the cost of the steam generator.',
            },
          ],
          record: 'In your own words: what does a PWR get from its extra loop, and what does it pay?',
          after: 'Each choice has a price. The PWR pays in equipment, the BWR in a radioactive turbine hall.',
        },
      },
      { say: 'All these plants are heat engines, limited by the second law. Thermal efficiency is the electricity out divided by the heat made in the core.' },
      {
        solve: {
          title: 'Thermal efficiency',
          prompt: 'A plant makes 3,000 MW of heat in its core and sends 1,000 MW of electricity to the grid. What is its thermal efficiency, in percent?',
          answer: 33.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Efficiency = electric power out ÷ thermal power in.',
            '1,000 ÷ 3,000 = 0.333. Multiply by 100 for percent.',
          ],
          solution: 'η = 1,000 MW ÷ 3,000 MW = 0.333 = 33.3%. The other 2,000 MW leaves as waste heat in the cooling water or air. Light-water plants run near one third because their steam is not very hot.',
          after: 'Hotter coolants, like gas or liquid metal, can reach 40% and more. The heat you throw away is the price of the second law.',
        },
      },
      { say: 'Waste heat has to go somewhere: a river, a lake, the sea or cooling towers. A 1,000 MW(e) plant rejects about 2,000 MW of it.' },
      { say: 'Capacity factor is another number to know: the energy a plant really made over a year, divided by what it would make at full power every hour.' },
      {
        solve: {
          title: 'Capacity factor',
          prompt: 'A 1,000 MW(e) plant makes 8,100,000 MWh in a year of 8,760 hours. What is its capacity factor, in percent?',
          answer: 92.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Full-power energy for a year is 1,000 MW × 8,760 h = 8,760,000 MWh.',
            'Divide what it made by that: 8,100,000 ÷ 8,760,000.',
          ],
          solution: 'Full-power energy = 1,000 × 8,760 = 8,760,000 MWh. Capacity factor = 8,100,000 ÷ 8,760,000 = 0.925 = 92.5%. U.S. nuclear plants run at about 90% or more, higher than any other source.',
          after: 'Nuclear plants run nearly all the time, stopping mainly to refuel. That is why a fifth of U.S. electricity comes from a smaller share of the capacity.',
        },
      },
      {
        say: 'Newer designs follow two ideas. Small modular reactors, under about 300 MW(e), are built in a factory. Passive safety uses physics, not pumps.',
        board: {
          title: 'Newer designs',
          lines: [
            'SMR: under about 300 MW(e) per unit, factory-built',
            'Passive safety: gravity, natural circulation, stored pressure',
            'AP1000: large passive PWR, running at Vogtle in Georgia',
            'Microreactors: a few MW, for remote sites',
            'Advanced designs: HTGR, molten salt, sodium-cooled fast',
          ],
        },
      },
      {
        check: {
          ask: 'What is the main idea of a passive safety system?',
          replies: [
            'It cools the core using gravity or natural circulation with no pumps or power',
            'It needs more operators on duty',
            'It switches off the reactor after a year',
            'It replaces the containment building',
          ],
          right: 0,
          why: 'Passive systems rely on laws that cannot fail to act, like water running downhill or hot water rising, so they work even if all electric power is gone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the main difference between a PWR and a BWR, and what does each design gain?',
          look: ['steam', 'generator', 'boil', 'loop', 'pressure'],
          model: 'A PWR keeps its primary water under high pressure so it does not boil, and passes heat to a second loop through a steam generator. A BWR boils the water in the core and sends that steam to the turbine, which is simpler but makes the turbine hall radioactive.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A PWR keeps its primary water liquid at about 15.5 MPa and boils a separate secondary loop. A BWR boils water in the core at about 7 MPa.',
      'CANDU uses heavy water and natural uranium. Gas-cooled and fast reactors run hotter, and fast ones use no moderator.',
      'Thermal efficiency is electric out divided by heat in, about one third. Capacity factor is real energy divided by full-power energy.',
      'Small modular and passive designs aim at factory building and at safety that works without power.',
    ],
    words: [
      { term: 'PWR', means: 'pressurized water reactor: liquid water under high pressure, a separate steam loop' },
      { term: 'BWR', means: 'boiling water reactor: water boils in the core and the steam drives the turbine' },
      { term: 'steam generator', means: 'a heat exchanger that boils the secondary loop with the primary loop’s heat' },
      { term: 'thermal efficiency', means: 'electric power out divided by the heat made in the core' },
      { term: 'capacity factor', means: 'the energy a plant really made divided by what full power would give' },
      { term: 'passive safety', means: 'safety that works through gravity or natural circulation, with no pumps or power' },
    ],
    homework: {
      deed: 'Compare two reactor designs in a one-page table',
      how: 'Pick two designs from this lesson (for example PWR and CANDU, or a PWR and a small modular design). In a table, compare coolant, moderator, fuel, pressure, and one advantage and one drawback of each. Use the U.S. Department of Energy’s pages on advanced reactors as a source.',
      link: 'https://www.energy.gov/ne/advanced-small-modular-reactors-smrs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nuc303-3',
    title: 'Defense in depth and accident analysis',
    minutes: 14,
    goals: [
      'Name the layers and barriers of defense in depth',
      'Describe what went wrong at TMI, Chernobyl and Fukushima',
      'Use simple probabilities to estimate a core damage frequency',
    ],
    steps: [
      {
        say: 'No single safeguard is ever trusted. Nuclear safety rests on many independent ones, so if one fails another is there: defense in depth.',
        board: {
          title: 'NUC 303 · Lesson 3: Defense in depth',
          lines: [
            'Three safety jobs: control, cool, contain',
            'Barriers: fuel, cladding, coolant boundary, containment',
            'Levels: prevent, protect, mitigate, respond',
            'Probability: how safe is safe enough',
          ],
        },
      },
      { say: 'Three jobs matter above all. Control the reactivity, cool the fuel, and contain the radioactivity. Every system on the plant serves one of these.' },
      {
        say: 'Physical barriers come first. A radioactive atom must get past all four of them to reach a person.',
        board: {
          title: 'Four physical barriers',
          lines: [
            '1. The fuel itself: the ceramic holds most fission products',
            '2. The cladding: a sealed zirconium tube',
            '3. The reactor coolant pressure boundary: vessel and piping',
            '4. The containment: a steel and concrete building',
            'Each is meant to hold even if the one before fails',
          ],
        },
      },
      { say: 'Beyond the barriers are levels of defense: design that prevents trouble, systems that catch it, systems that limit damage and an off-site plan.' },
      { say: 'Safety systems follow three rules. Redundancy: more than one. Diversity: not all alike. Independence: one failure must not take out the rest.' },
      {
        check: {
          ask: 'A plant has two backup pumps in the same room. A flood fills the room and both fail. Which principle was weak?',
          replies: ['Independence', 'Redundancy', 'Capacity', 'Efficiency'],
          right: 0,
          why: 'Two pumps are redundant, but one flood took out both, so they were not independent. A failure that disables several trains at once is called a common-cause failure.',
        },
      },
      { say: 'Systems are built to fail safe. In a PWR, the scram rods hang on magnets and drop on their own. Losing power shuts the reactor down.' },
      { say: 'Engineers group accidents in two. Design basis accidents, like a pipe break, are handled by systems built for them. Beyond those are severe accidents.' },
      {
        lab: {
          title: 'The stack of cheese slices',
          intro: 'Come to the demonstration table. Marguerite has a stack of clear cards, each with a few holes cut in it. Each card is a layer of defense.',
          steps: [
            {
              do: 'Hold up one card to the light',
              see: 'Light shines through several holes. One layer on its own has gaps, as every safeguard does, in design, in people and in equipment.',
            },
            {
              do: 'Stack four cards and look through',
              see: 'Almost no light gets through. The holes sit in different places, so a path through all four cards is rare.',
            },
            {
              do: 'Slide the cards until the holes line up',
              ask: 'When the holes in every card line up, what happens?',
              replies: ['A straight path opens through all the layers', 'The cards become stronger', 'Light stops entirely'],
              right: 0,
              why: 'Accidents happen when failures line up. Defense in depth makes that very unlikely, but one event that fails several layers at once, a common cause, can line them up.',
            },
            {
              do: 'Decide what to improve',
              ask: 'Which change makes the stack safest?',
              replies: [
                'Add layers and make their holes independent of each other',
                'Cut larger holes in the first card',
                'Glue the cards together so they move as one',
              ],
              right: 0,
              why: 'More layers help only if they fail independently. Gluing the cards, or putting them in the same flood zone, makes them fail together.',
            },
          ],
          record: 'In your own words: why is independence between safety layers as important as how many there are?',
          after: 'This is James Reason’s “Swiss cheese” picture from safety science, and the nuclear industry has used it for decades.',
        },
      },
      {
        say: 'Three accidents shaped modern practice, and each taught something different. In all three, the chain reaction was not the problem. Cooling was.',
        board: {
          title: 'Three accidents',
          lines: [
            'Three Mile Island, 1979: PWR, partial core melt',
            'A stuck-open valve and misread gauges; little release',
            'Chernobyl, 1986: RBMK, no pressure containment',
            'Positive void coefficient and a power surge; large release',
            'Fukushima Daiichi, 2011: tsunami, lost power and cooling',
          ],
        },
      },
      { say: 'At Three Mile Island, a relief valve stuck open and operators misread the gauges. The core partly melted, but containment held and little got out.' },
      { say: 'The lessons: better instruments, far better operator training, and INPO, set up by the industry so plants share what they learn.' },
      { say: 'Chernobyl was a different design, with no strong containment, and its power rose as the water boiled. A test and a surge led to an explosion and fire.' },
      { say: 'At Fukushima in 2011, a tsunami flooded the site and cut all power. Cooling failed in three units and the cores melted. U.S. plants added portable backups.' },
      {
        check: {
          ask: 'At TMI and Fukushima the chain reaction stopped as designed. What still melted the fuel?',
          replies: [
            'Decay heat, when cooling was lost',
            'A bomb-like chain reaction',
            'Heat from the turbines',
            'Fresh fuel catching fire',
          ],
          right: 0,
          why: 'The chain reaction was off, but decay heat remained, and without cooling it melted fuel. That is why decay heat sits at the center of every accident analysis.',
        },
      },
      { say: 'To compare risks, engineers use probabilistic risk assessment, PRA. Chain the chances of the failures that must all happen for an accident.' },
      {
        say: 'Independent failure chances multiply. The result is a core damage frequency per reactor-year. The NRC’s goal is below one in ten thousand.',
        board: {
          title: 'A simple risk calculation',
          lines: [
            'Event: pipe break, once in 10 years = 0.1 per year',
            'Two independent pump trains, each fails 0.01 on demand',
            'Both fail: 0.01 × 0.01 = 0.0001',
            'Core damage frequency = 0.1 × 0.0001 = 10⁻⁵ per year',
            'The catch: independence must be true',
          ],
        },
      },
      {
        solve: {
          title: 'Core damage frequency',
          prompt: 'An initiating event happens once every 10 years. The cooling needs one of two independent pumps, and each fails 1 time in 100 when called. On average, one core damage event happens once every how many reactor-years?',
          answer: 100000,
          unit: 'years',
          accept: ['100,000', '1e5'],
          hints: [
            'Chance both pumps fail: 0.01 × 0.01 = 0.0001. The event happens 0.1 times a year.',
            'Frequency = 0.1 × 0.0001 = 0.00001 per year. Take 1 divided by that.',
          ],
          solution: 'P(both pumps fail) = 0.01 × 0.01 = 10⁻⁴. Frequency = 0.1 per year × 10⁻⁴ = 10⁻⁵ per year, which is once in 100,000 years. A common-cause failure that takes out both pumps would make it far worse.',
          after: 'That answer is only as good as the independence assumption. PRA analysts spend most of their time hunting for the shared weakness.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does defense in depth make a severe accident unlikely, and what can still defeat it?',
          look: ['barriers', 'layers', 'independent', 'common cause', 'redundant'],
          model: 'Many independent layers and barriers must all fail together, so the chance is the product of small chances. A common-cause failure, like a flood that disables every pump, can defeat several layers at once, which is why independence matters.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Defense in depth: four physical barriers and several levels of safeguards, so no single failure causes harm.',
      'Safety systems are redundant, diverse, independent and fail-safe. A common-cause failure defeats redundancy.',
      'TMI, Chernobyl and Fukushima each exposed a weakness: instruments and training, design and containment, and loss of all power.',
      'Probabilities of independent failures multiply. The NRC’s goal for core damage is below 1 in 10,000 per reactor-year.',
    ],
    words: [
      { term: 'defense in depth', means: 'many independent layers of safeguards, so that no single failure causes harm' },
      { term: 'containment', means: 'the strong steel and concrete building around the reactor that holds in radioactivity' },
      { term: 'common-cause failure', means: 'one event that disables several safety systems at once' },
      { term: 'scram', means: 'rapid insertion of all control rods to shut the chain reaction down' },
      { term: 'design basis accident', means: 'an accident that the plant’s safety systems are built to handle' },
      { term: 'core damage frequency', means: 'how often, per reactor-year, a core is expected to be damaged' },
    ],
    homework: {
      deed: 'Write a defense-in-depth plan for something at home',
      how: 'Pick a hazard at home or school, such as a house fire or a lost laptop. List four independent layers of protection (prevention, detection, mitigation, response), and for each ask: what single event could defeat two layers at once? Fix one weak point you find.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nuc303-4',
    title: 'Waste, regulation and the NRC',
    minutes: 13,
    goals: [
      'Describe how spent fuel is handled and the classes of nuclear waste',
      'Use half-lives to say how long waste stays hazardous',
      'Explain what the NRC does and how a plant is licensed',
    ],
    steps: [
      {
        say: 'The last lesson. A plant makes electricity and also a little dangerous waste. How we handle it, and the rules around it, keep society’s trust.',
        board: {
          title: 'NUC 303 · Lesson 4: Waste and regulation',
          lines: [
            'Spent fuel: pool, then dry cask',
            'Classes of waste, and the disposal question',
            'Half-lives: how long waste stays hot',
            'The NRC and how a plant is licensed',
          ],
        },
      },
      { say: 'Fresh fuel is only mildly radioactive. Spent fuel is intensely so, from fission products and heavy elements made in the core, and needs care.' },
      { say: 'A discharged assembly goes straight into a deep pool at the plant. The water cools it and shields workers. It stays there for several years at least.' },
      {
        say: 'After that, decay heat is low enough for air to cool it. The fuel moves into a dry cask: a welded steel canister inside a thick concrete shield.',
        board: {
          title: 'Spent fuel storage',
          lines: [
            'Pool: water cools and shields; several years at least',
            'Dry cask: steel canister, inert helium, concrete overpack',
            'Air flows past it by natural convection, no pumps',
            'More than 80,000 tonnes is stored at U.S. sites',
            'No permanent U.S. repository has opened yet',
          ],
        },
      },
      {
        lab: {
          title: 'Inside a dry storage cask',
          intro: 'Come to the demonstration table. Marguerite has a cutaway cask model: the canister, the basket and the concrete outer shell, with its vents.',
          steps: [
            {
              do: 'Open the model and look at the basket',
              see: 'A steel basket holds a square grid of spent assemblies, each in its own slot, separated by neutron-absorbing plates of boron. The canister is welded shut.',
            },
            {
              do: 'Look at the gas inside the canister',
              ask: 'The canister is filled with helium and welded. Why helium?',
              replies: [
                'It is inert and conducts heat well to the canister wall',
                'It makes the fuel less radioactive',
                'It is a good neutron absorber',
              ],
              right: 0,
              why: 'Helium reacts with nothing, so it will not corrode the fuel, and it carries decay heat out to the canister wall better than most gases.',
            },
            {
              do: 'Trace the air path through the concrete shell',
              see: 'Cool air enters low vents, rises past the hot steel canister, and leaves by high vents. Marguerite holds a hand over the top: warm air drifts out.',
            },
            {
              do: 'Think about the cooling',
              ask: 'There are no fans or pumps. What drives the air through?',
              replies: [
                'Warm air rises, pulling cool air in below',
                'An electric blower in the lid',
                'Water poured on top',
              ],
              right: 0,
              why: 'Natural convection. Heated air is lighter and rises, drawing fresh air in at the bottom. It works with no power, which makes dry casks passively safe.',
            },
          ],
          record: 'In your own words: which parts of the cask shield against radiation and which remove heat?',
          after: 'Concrete and steel shield. Air removes heat. Neither needs anyone to switch anything on.',
        },
      },
      {
        say: 'The U.S. sorts waste into classes by hazard, not by where it came from. Spent fuel is high-level waste, and it is the hardest to dispose of.',
        board: {
          title: 'Classes of waste',
          lines: [
            'High-level: spent fuel and reprocessing waste',
            'Transuranic: plutonium-bearing waste, WIPP in New Mexico',
            'Low-level: gloves, filters, tools; classes A, B, C, GTCC',
            'Low-level waste goes to licensed near-surface disposal',
            'Mill tailings: a separate category, from uranium mining',
          ],
        },
      },
      { say: 'The 1982 Nuclear Waste Policy Act planned deep geologic disposal. Yucca Mountain in Nevada was chosen, but the project stalled and never opened.' },
      { say: 'Finland has gone further. It built a deep repository for spent fuel in granite at Onkalo and has begun trial runs. Deep burial is well studied.' },
      {
        check: {
          ask: 'Which is the best description of a dry cask?',
          replies: [
            'A sealed canister in a concrete shield, cooled by air without pumps',
            'A deep underground repository',
            'A water pool at the plant',
            'A container used only for gloves and tools',
          ],
          right: 0,
          why: 'Dry casks sit on pads at the plant. Pools hold fresh spent fuel, and a repository would be deep underground. Gloves and tools are low-level waste.',
        },
      },
      { say: 'How long does waste stay dangerous? It depends on the isotope. Short half-lives decay fast. Long ones decay slowly but give off radiation slowly too.' },
      {
        say: 'Cesium-137 and strontium-90 have half-lives near 30 years and make most of the heat for the first few centuries. Plutonium-239 has 24,100 years.',
        board: {
          title: 'Half-lives in spent fuel',
          lines: [
            'Iodine-131: 8 days (gone within months)',
            'Strontium-90: 29 years · Cesium-137: 30 years',
            'Plutonium-239: 24,100 years',
            'Rule of thumb: 10 half-lives leave under 0.1%',
            'After about 10⁵ years, the waste is near the ore it came from',
          ],
        },
      },
      {
        solve: {
          title: 'Waiting for cesium-137',
          prompt: 'Cesium-137 has a half-life of 30 years. About how many years must pass until less than a thousandth of it remains? (Use 2¹⁰ = 1,024.)',
          answer: 300,
          tolerance: 5,
          unit: 'years',
          hints: [
            'Each half-life halves it. How many halvings leave under 1/1,000? 2¹⁰ = 1,024.',
            'Ten half-lives. At 30 years each, that is 10 × 30.',
          ],
          solution: 'After n half-lives a fraction (1/2)ⁿ remains. 2¹⁰ = 1,024, so 10 half-lives leave under 1/1,000. 10 × 30 y = 300 years.',
          after: 'Three centuries is long, but it is a span we can plan for, with engineered and monitored storage. The long-lived isotopes are a different problem.',
        },
      },
      { say: 'Now regulation. The Atomic Energy Act of 1954 opened nuclear power to private industry. In 1974 Congress split the Atomic Energy Commission.' },
      { say: 'One part, now the Department of Energy, promotes nuclear technology. The other, the Nuclear Regulatory Commission, regulates it. The jobs were split on purpose.' },
      {
        say: 'The NRC has five commissioners appointed by the President and confirmed by the Senate, on staggered five-year terms. Its staff licenses and inspects.',
        board: {
          title: 'The NRC and licensing',
          lines: [
            'Five commissioners, staggered five-year terms',
            'Rules are in Title 10 of the Code of Federal Regulations',
            'Part 50: construction permit, then operating license',
            'Part 52: combined license from a certified design',
            'Initial license 40 years; renewals of 20 years each',
          ],
        },
      },
      { say: 'Inspection never stops. NRC resident inspectors work at every plant, and performance is scored green, white, yellow or red. Above green draws more attention.' },
      {
        check: {
          ask: 'Why did Congress split the Atomic Energy Commission in 1974?',
          replies: [
            'So the regulator is separate from the promoter of nuclear power',
            'Because the commission had run out of money',
            'To end all nuclear research',
            'So the military could take control',
          ],
          right: 0,
          why: 'One agency that both promotes and regulates a technology has a built-in conflict. The NRC was set up to regulate only, and the Department of Energy took on promotion and research.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the main ways the U.S. handles spent fuel today, and what is still undecided?',
          look: ['pool', 'dry cask', 'repository', 'Yucca', 'permanent'],
          model: 'Spent fuel sits in a cooling pool for years, then moves to dry casks at the plant. Casks are safe for decades, but the U.S. has no permanent repository: Yucca Mountain was chosen and then stalled, so the long-term question is still open.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes the series: the nucleus, the chain, the plant, its safeguards and its rules. Safety is the first lesson and the last. Well done.' },
    ],
    recap: [
      'Spent fuel cools in a pool for years, then moves to dry casks: steel canisters in concrete, cooled by natural air flow.',
      'Waste is sorted into high-level, transuranic and low-level classes. The U.S. has no permanent repository for spent fuel yet.',
      'Ten half-lives leave under 0.1%. Cesium-137 and strontium-90 fade in centuries, plutonium-239 takes tens of thousands of years.',
      'The NRC, created in 1974, regulates safety under Title 10: construction permits, operating licenses, inspections and renewals.',
    ],
    words: [
      { term: 'spent fuel', means: 'fuel removed from a reactor after use, still highly radioactive' },
      { term: 'dry cask', means: 'a sealed steel canister in a concrete shield, cooled by air' },
      { term: 'high-level waste', means: 'spent fuel and the waste from reprocessing it, the most hazardous class' },
      { term: 'geologic repository', means: 'a deep underground facility for permanent waste disposal' },
      { term: 'NRC', means: 'the Nuclear Regulatory Commission, the U.S. regulator of civilian nuclear safety' },
      { term: 'operating license', means: 'the NRC’s permission for a plant to run, issued for a set period' },
    ],
    homework: {
      deed: 'Look up your nearest nuclear plant and its spent fuel',
      how: 'Find the closest U.S. nuclear plant on the NRC’s map (or, if far, any plant). Note its type, its license expiry date and how it stores spent fuel. Write one paragraph on what you learned and one question you still have. If you have no plant near you, pick one by name.',
      link: 'https://www.nrc.gov/reactors/operating/map-power-reactors.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A core makes 2,400 MW of heat. The coolant’s c_p is 5.0 kJ/kg·K and it warms by 30 K. What mass flow carries the heat away?',
    replies: ['16,000 kg/s', '8,000 kg/s', '4,000 kg/s', '480 kg/s'],
    right: 0,
    why: 'ṁ = Q ÷ (c_p ΔT) = 2,400,000 kW ÷ (5.0 × 30 kJ/kg) = 2,400,000 ÷ 150 = 16,000 kg/s.',
  },
  {
    ask: 'A reactor has been shut down for an hour and its decay heat is 1% of 2,000 MW(t). How much heat is that?',
    replies: ['2 MW', '200 MW', '0.2 MW', '20 MW'],
    right: 3,
    why: '1% of 2,000 MW is 20 MW. That is still enough to boil away tonnes of water an hour, so cooling must go on.',
  },
  {
    ask: 'Why is a fuel rod at risk if steam forms a film over its surface?',
    replies: [
      'The film makes the fuel critical',
      'The steam dissolves the zirconium',
      'The film blocks heat transfer, so the cladding temperature jumps',
      'The film absorbs all the neutrons',
    ],
    right: 2,
    why: 'Steam is a poor conductor. Heat is still made in the fuel but cannot leave, so the surface temperature rises sharply. That is departure from nucleate boiling.',
  },
  {
    ask: 'Which reactor keeps its coolant liquid at about 15.5 MPa and boils a separate loop to drive the turbine?',
    replies: ['A BWR', 'A PWR', 'A CANDU reactor', 'A sodium-cooled fast reactor'],
    right: 1,
    why: 'That is the PWR. The primary loop is held under high pressure so it does not boil, and the steam generator boils the secondary loop.',
  },
  {
    ask: 'A plant makes 2,700 MW of heat and 900 MW of electricity. What is its thermal efficiency?',
    replies: ['27%', '90%', '45%', '33%'],
    right: 3,
    why: 'Efficiency = 900 ÷ 2,700 = 0.333, or 33%. The other 1,800 MW is rejected as waste heat.',
  },
  {
    ask: 'What does a passive safety system rely on?',
    replies: [
      'Operators starting pumps by hand',
      'Natural laws such as gravity and convection, working without power',
      'A backup diesel generator',
      'A second containment building',
    ],
    right: 1,
    why: 'Passive systems use gravity, natural circulation or stored pressure, so they still work if all power is lost.',
  },
  {
    ask: 'Two backup pumps share one room and both fail when it floods. What kind of failure is that?',
    replies: ['A scram', 'A design basis accident', 'A single-failure test', 'A common-cause failure'],
    right: 3,
    why: 'One event took out both pumps at once, so they were not independent. That is a common-cause failure, and it defeats redundancy.',
  },
  {
    ask: 'An event happens once in 5 years (0.2 per year). Two independent trains each fail 1 time in 10. What is the frequency of both failing after the event?',
    replies: ['0.002 per year', '0.02 per year', '0.2 per year', '0.0002 per year'],
    right: 0,
    why: 'P(both fail) = 0.1 × 0.1 = 0.01. Frequency = 0.2 × 0.01 = 0.002 per year. Independent failure chances multiply.',
  },
  {
    ask: 'Strontium-90 has a half-life of about 29 years. About what fraction of it is left after 87 years?',
    replies: ['1/4', '1/16', '1/2', '1/8'],
    right: 3,
    why: '87 years is three half-lives, and (1/2)³ = 1/8, so 12.5% remains.',
  },
  {
    ask: 'Which pair is correct for the U.S. regulatory system?',
    replies: [
      'The NRC promotes and the Department of Energy regulates',
      'The NRC both promotes and regulates',
      'The NRC regulates and the Department of Energy promotes',
      'The Senate licenses each plant',
    ],
    right: 2,
    why: 'Congress split the old Atomic Energy Commission in 1974 so that regulation, the NRC, is separate from promotion and research, which went to the Department of Energy.',
  },
];
