// NUC 303 — Nuclear Systems & Safety. Professor Anselm Vukovich, the Reactor Room
// (the Crucible Hall, Ironhold). Heat generation and removal in a core;
// reactor types and newer designs; defense in depth and accident analysis;
// waste, regulation and the NRC. Its stations: 0 the demonstration table
// (water drops on a hot pan, the loop models, the stack of cheese slices, the
// dry cask model, the dice, the cooling tower model), 1 the cloud chamber, 2 the
// treatment bench. Units 2–4 (lessons 5–16): practice, on the job, and a plant
// profile project. The shape of a lesson is in ./index.js.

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
      { say: 'More than 90% of fission energy lands in the fuel itself, as fragments stop in the pellets. The rest spreads through the coolant and structures.' },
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
          prompt: 'A PWR core makes 3,000 MW of heat. Water enters at 290 °C and leaves at 323 °C. With c_p = 5.7 kJ/kg·K (hot, pressurized water), what mass flow in kg/s carries the heat?',
          answer: 15950,
          tolerance: 100,
          unit: 'kg/s',
          hints: [
            'Q = ṁ c_p ΔT, so ṁ = Q ÷ (c_p ΔT). ΔT = 323 − 290 = 33 K. Use Q = 3,000,000 kW.',
            'c_p ΔT = 5.7 × 33 = 188.1 kJ/kg. Then ṁ = 3,000,000 ÷ 188.1.',
          ],
          solution: 'ΔT = 33 K. c_p ΔT = 5.7 × 33 = 188.1 kJ/kg. ṁ = 3,000,000 kW ÷ 188.1 kJ/kg = 15,950 kg/s. That is about 16 tonnes of water every second.',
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
            'Enough to boil away tonnes of water every hour',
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
            'DNBR = critical flux ÷ actual flux; limit about 1.2 to 1.3',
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
      { say: 'A boiling water reactor skips the second loop. Water boils in the core at about 7 MPa and the steam runs the turbine, so that hall is radioactive.' },
      { say: 'Most of the world’s power reactors are these two kinds. The PWR grew out of the Navy’s submarine reactors of the 1950s.' },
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
          title: 'Layers of defense: cards with holes',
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
        say: 'Three accidents shaped modern practice. At two of them the trouble was cooling. At Chernobyl it was the chain reaction itself.',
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
      { say: 'At Fukushima in 2011, a tsunami flooded the site and cut all power. Cooling failed in three units and cores melted. U.S. plants added backups.' },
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
            'Event: loss of grid power, once in 10 years = 0.1 a year',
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
            'No U.S. repository for spent fuel has opened yet',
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
        say: 'The U.S. sorts waste into classes by where it came from and how hazardous it is. Spent fuel is high-level waste, the hardest to dispose of.',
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
            'After roughly 10⁵ years, its hazard nears that of the ore',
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
      { say: 'One part, now the Department of Energy, promotes nuclear technology. The other, the NRC, regulates it. The two jobs were split on purpose.' },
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
      { say: 'Inspection never stops. NRC resident inspectors work at every plant, and performance is scored green, white, yellow or red. Above green draws notice.' },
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
      { say: 'That completes the foundations: the plant, its safeguards and its rules. Next unit, you practice the numbers until they are sure.' },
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nuc303-5',
    title: 'Practice: the hot channel and the thermal margin',
    minutes: 13,
    goals: [
      'Find a core’s outlet temperature from its power and flow',
      'Use a peaking factor to find the hottest rod’s heat rate',
      'Check a DNB ratio and catch the usual unit mistakes',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You met Q = ṁ c_p ΔT and DNB in lesson 1. Now you use them on harder cases, and you learn to catch your own mistakes.',
        board: {
          title: 'NUC 303 · Lesson 5: The hot channel',
          lines: [
            'Unit 2: Practice. Same tools, harder cases',
            'Outlet temperature from power and flow',
            'The average rod and the hottest rod: peaking factors',
            'DNBR: is the margin still there?',
            'Mistakes: MW and kW, average and hot spot',
          ],
        },
      },
      { say: 'A worked example first. A core makes 3,400 MW. Flow is 17,500 kg/s, inlet 292 °C, c_p 5.6 kJ/kg·K. What is the outlet temperature?' },
      {
        say: 'Rearrange first, then plug in. Keep power in kW when c_p is in kJ, so the units cancel to kelvin.',
        board: {
          title: 'Worked: outlet temperature',
          lines: [
            'ΔT = Q ÷ (ṁ c_p)',
            'Q = 3,400 MW = 3,400,000 kW',
            'ṁ c_p = 17,500 × 5.6 = 98,000 kW/K',
            'ΔT = 34.7 K, so the outlet is 292 + 34.7 = 326.7 °C',
            'Check: below boiling at 15.5 MPa (345 °C)? Yes',
          ],
        },
      },
      { say: 'Notice the last line. Every answer gets a sanity check against something you know. A PWR outlet near 325 °C is normal. 3,267 °C is not.' },
      {
        solve: {
          title: 'Your turn: outlet temperature',
          prompt: 'A core makes 3,000 MW. Coolant flow is 16,000 kg/s, the inlet is 290 °C and c_p is 5.5 kJ/kg·K. What is the outlet temperature, in °C?',
          answer: 324.1,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'ΔT = Q ÷ (ṁ c_p). Put Q in kW: 3,000,000 kW. ṁ c_p = 16,000 × 5.5 = 88,000 kW/K.',
            'ΔT = 3,000,000 ÷ 88,000 = 34.1 K. Add it to the inlet temperature.',
          ],
          solution: 'ṁ c_p = 16,000 × 5.5 = 88,000 kW/K. ΔT = 3,000,000 ÷ 88,000 = 34.1 K. Outlet = 290 + 34.1 = 324.1 °C. That is below the 345 °C boiling point at 15.5 MPa, so the answer passes its sanity check.',
          after: 'Good. Now the harder part: the hottest rod is not the average rod.',
        },
      },
      { say: 'The average rod is not the one that fails. Power is highest near the middle of the core and lower at the edges and the ends.' },
      {
        say: 'Engineers describe that with peaking factors. Multiply the average by the peaking factor to find the hottest spot.',
        board: {
          title: 'Peaking factors',
          lines: [
            'Average heat rate = core power ÷ total fuel length',
            'F_q: peak local power ÷ core average',
            'F_ΔH: hottest channel’s power ÷ average channel',
            'Typical limits: F_q about 2.5, F_ΔH about 1.65',
            'The limits are written in the plant’s technical specs',
          ],
        },
      },
      { say: 'A large PWR has about 51,000 fuel rods, each with 3.66 meters of fuel. That is the total length you divide the power by.' },
      {
        solve: {
          title: 'Peak linear heat rate',
          prompt: 'A core makes 3,400 MW in 51,000 fuel rods, each with 3.66 m of fuel. The average linear heat rate is total power ÷ total fuel length. With F_q = 2.5, what is the peak local linear heat rate, in kW/m?',
          answer: 45.5,
          tolerance: 0.3,
          unit: 'kW/m',
          hints: [
            'Total length = 51,000 × 3.66 = 186,660 m. Average = 3,400,000 kW ÷ 186,660 m.',
            'The average is 18.2 kW/m. Multiply by 2.5.',
          ],
          solution: 'Total fuel length = 51,000 × 3.66 = 186,660 m. Average = 3,400,000 ÷ 186,660 = 18.2 kW/m. Peak = 18.2 × 2.5 = 45.5 kW/m. That is close to the limits real plants run under, which is the point of the limit.',
          after: 'The hottest spot runs at two and a half times the average. That spot, not the average, decides how hard the plant may run.',
        },
      },
      {
        check: {
          ask: 'A classmate finds a peak of 455 kW/m for the same core. What most likely went wrong?',
          replies: [
            'A slipped factor of ten, from units or a decimal point',
            'The core really is overheating',
            'F_q should have been 25',
            'Nothing: peaks are often that high',
          ],
          right: 0,
          why: 'Real peaks sit near 40 to 45 kW/m. An answer ten times too big is nearly always a slip in units or a decimal. Compare with a number you know before you believe it.',
        },
      },
      { say: 'Now the margin. DNBR is the critical heat flux the surface could shed, divided by the heat flux it really carries at that spot.' },
      {
        say: 'Worked: at the hot spot the heat flux is 1.45 MW/m². The correlation gives a critical flux there of 2.2 MW/m².',
        board: {
          title: 'Worked: DNB margin',
          lines: [
            'DNBR = critical heat flux ÷ local heat flux',
            '2.2 ÷ 1.45 = 1.52',
            'Design limit: about 1.2 to 1.3, set by the correlation',
            '1.52 is above it, so the margin holds',
            'Always the hot spot, never the core average',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: DNB ratio in a transient',
          prompt: 'During a transient the hot-spot heat flux rises to 1.8 MW/m², while the critical heat flux there falls to 2.3 MW/m². What is the DNBR? (Then ask yourself: is it above a 1.3 limit?)',
          answer: 1.28,
          tolerance: 0.01,
          hints: [
            'DNBR = critical heat flux ÷ actual heat flux.',
            '2.3 ÷ 1.8 = 1.28.',
          ],
          solution: 'DNBR = 2.3 ÷ 1.8 = 1.28. That is below a 1.3 limit, so this transient would break the design margin. The protection system is set to trip the reactor before it gets there.',
          after: 'This is why trip setpoints exist. They act on the way to the limit, not after it.',
        },
      },
      {
        check: {
          ask: 'Which mistake would make a DNB check look safer than it really is?',
          replies: [
            'Using a design limit of 1.3 instead of 1.2',
            'Rounding the critical heat flux down',
            'Using the core-average heat flux instead of the hot spot',
            'Using the hot-spot heat flux',
          ],
          right: 2,
          why: 'The average flux is far below the peak, so the ratio comes out too high and looks safe. The other choices err on the careful side.',
        },
      },
      {
        say: 'Here are the mistakes graders see most. Run through this list on every answer, before anyone else sees it.',
        board: {
          title: 'Your self-check list',
          lines: [
            'Units: kW with kJ, MW with MJ; a °C difference is a K',
            'Average or hot spot? Limits are about the hot spot',
            'Size: compare with a number you know',
            'Direction: more flow means a smaller ΔT, not a larger one',
            'Write the formula before the numbers',
          ],
        },
      },
      { say: 'Writing the formula first matters most. When the answer is wrong, the formula on the page shows where, and a grader can give credit for it.' },
      {
        note: {
          prompt: 'Write your own self-check list for a heat-balance answer: three or four short lines you will really use.',
          example: 'Units match? Hot spot or average? Size sensible? Formula first?',
        },
      },
      { pause: PAUSE },
      { say: 'Good work. Next time: decay heat over hours and days, worked out with a real formula, and a pool that must not boil.' },
    ],
    recap: [
      'Rearrange Q = ṁ c_p ΔT before plugging in, keep kW with kJ, and check the answer against a number you know.',
      'Peaking factors turn the average rod into the hottest rod. F_q is about 2.5, so the peak runs far above the average.',
      'DNBR is critical heat flux over local heat flux at the hot spot. It must stay above about 1.2 to 1.3.',
      'Common mistakes: a factor of ten in units, using the average instead of the hot spot, and skipping the formula.',
    ],
    words: [
      { term: 'peaking factor', means: 'the ratio of the highest local power to the core average' },
      { term: 'hot channel', means: 'the coolant channel with the most power, which sets the thermal limits' },
      { term: 'critical heat flux', means: 'the heat flux at which a steam film forms on a surface' },
      { term: 'DNBR', means: 'departure from nucleate boiling ratio: critical heat flux divided by actual heat flux' },
      { term: 'sanity check', means: 'comparing an answer with a known value to catch a gross mistake' },
    ],
    homework: {
      deed: 'Build a heat-balance check sheet in a spreadsheet and test it',
      how: '1. Open a free spreadsheet (Google Sheets or LibreOffice Calc). 2. Make input cells for core power (MW), flow (kg/s), c_p (kJ/kg·K), inlet temperature, rod count, fuel length per rod and F_q. 3. Add formula cells for the outlet temperature, the average and the peak linear heat rate. 4. Add a cell that shows “CHECK” if the outlet is above 345 °C or the peak is above 50 kW/m. 5. Test it with this lesson’s three cases and save the file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nuc303-6',
    title: 'Practice: decay heat over hours and days',
    minutes: 13,
    goals: [
      'Use the Way–Wigner formula to estimate decay heat at any time',
      'Work out how fast water heats and when it boils with no cooling',
      'Catch the time-unit mistakes people make with decay heat',
    ],
    steps: [
      {
        say: 'In lesson 1 you used rough decay heat numbers. Today you work them out for any time, and see how long operators have to act.',
        board: {
          title: 'NUC 303 · Lesson 6: Decay heat in practice',
          lines: [
            'A formula for decay heat at any time',
            'Heat-up of water with no cooling',
            'Time to boil: the number operators plan around',
            'Mistakes: seconds and hours, MW and MWh',
          ],
        },
      },
      { say: 'A classic estimate is the Way–Wigner formula, from 1948. It is good to some tens of percent, fine for planning. Licensing uses a detailed standard.' },
      {
        say: 'That standard is ANSI/ANS-5.1. For today, the simple formula. Time must be in seconds, because that is how it was fitted.',
        board: {
          title: 'Way–Wigner decay heat',
          lines: [
            'P/P₀ = 0.066 [ t^−0.2 − (t + T)^−0.2 ]',
            't = seconds since shutdown',
            'T = seconds the reactor ran at power P₀',
            '1 hour = 3,600 s · 1 day = 86,400 s',
            '1 year = 3.15 × 10⁷ s',
          ],
        },
      },
      { say: 'Worked example: one hour after shutdown, after a year at full power. So t is 3,600 seconds and T is 3.15 × 10⁷ seconds.' },
      {
        say: 'Raise each to the power −0.2 on a calculator, take the difference, and multiply by 0.066.',
        board: {
          title: 'Worked: one hour after a year at power',
          lines: [
            '3,600^−0.2 = 0.194',
            '(3.15 × 10⁷ + 3,600)^−0.2 = 0.0316',
            'Difference = 0.163; × 0.066 = 0.0107',
            'About 1.1% of full power, as lesson 1 said',
            'For 3,000 MWt: about 32 MW',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate puts t = 1 for “one hour” and gets about 6.4%. What went wrong?',
          replies: [
            'Nothing: 6.4% is right one hour after shutdown',
            'Time must be in seconds, so one hour is t = 3,600',
            'The formula needs minutes, so t = 60',
            'T should have been zero',
          ],
          right: 1,
          why: 'The 0.066 and the −0.2 were fitted with time in seconds. t = 1 is one second after shutdown, when decay heat really is about 6%. Convert first.',
        },
      },
      {
        solve: {
          title: 'Decay heat one day later',
          prompt: 'A 3,400 MW(t) core ran for a year (3.15 × 10⁷ s) and has been shut down for one day (86,400 s). Use P/P₀ = 0.066 [t^−0.2 − (t + T)^−0.2]. What is the decay heat, in MW?',
          answer: 16.0,
          tolerance: 0.4,
          unit: 'MW',
          hints: [
            '86,400^−0.2 = 0.1030. (3.15 × 10⁷ + 86,400)^−0.2 = 0.0316.',
            'Difference = 0.0713. × 0.066 = 0.00471. Multiply by 3,400 MW.',
          ],
          solution: '86,400^−0.2 = 0.1030 and (3.159 × 10⁷)^−0.2 = 0.0316. The difference is 0.0713, and × 0.066 gives 0.00471, about 0.47%. Decay heat = 0.00471 × 3,400 = 16.0 MW.',
          after: 'A day later it is still 16 MW. That is enough to heat thousands of homes, from a reactor that is off.',
        },
      },
      { say: 'What does that heat do if cooling stops? With no heat leaving, water warms at a rate of power divided by mass times specific heat.' },
      {
        say: 'From that rate you get the time to boil, and after that, how fast water boils away.',
        board: {
          title: 'Heat-up with no cooling',
          lines: [
            'Rate = P ÷ (m c_p), in K per second',
            'Time to boil = (100 °C − T now) ÷ rate',
            'Then boil-off = P ÷ h_fg, in kg per second',
            'Ignores heat lost to air and walls: on the careful side',
          ],
        },
      },
      { say: 'Worked: a spent fuel pool holds 1,500 tonnes of water at 40 °C, with 6 MW of decay heat. Rate = 6,000 ÷ (1,500,000 × 4.18) = 0.00096 K/s.' },
      { say: 'That is 3.4 K an hour, so from 40 °C to 100 °C takes about 17 hours. Operators plan their actions around that number.' },
      {
        solve: {
          title: 'Time to boil for a pool',
          prompt: 'A spent fuel pool holds 1,200 tonnes of water at 35 °C, and its fuel gives off 4 MW of decay heat. Cooling is lost. With c_p = 4.18 kJ/kg·K, about how many hours until the water reaches 100 °C?',
          answer: 22.6,
          tolerance: 0.3,
          unit: 'hours',
          hints: [
            'Rate = 4,000 kW ÷ (1,200,000 kg × 4.18) = 0.000797 K/s. Multiply by 3,600 for K per hour.',
            'That is 2.87 K an hour. The water must rise 65 K. Divide 65 by 2.87.',
          ],
          solution: 'Rate = 4,000 ÷ 5,016,000 = 0.000797 K/s = 2.87 K/h. The rise is 100 − 35 = 65 K. Time = 65 ÷ 2.87 = 22.6 hours. That is the time crews have to restore cooling or add water.',
          after: 'Almost a day. Hours, not seconds, is what lets portable pumps and trained crews do their work.',
        },
      },
      {
        check: {
          ask: 'A second pool has twice the decay heat and twice the water, starting at the same temperature. Its time to boil is…',
          replies: ['Half as long', 'Twice as long', 'Four times as long', 'The same'],
          right: 3,
          why: 'The rate is P ÷ (m c_p). Doubling both P and m leaves the rate, and so the time, unchanged. Ratios like this are a fast way to check a result.',
        },
      },
      { say: 'After Fukushima, the NRC ordered U.S. plants in 2012 to add pool level instruments that work without normal power, and backup ways to add water.' },
      { say: 'The industry’s answer is called FLEX: portable pumps and generators stored on site, backed by two national response centers, in Memphis and Phoenix.' },
      {
        say: 'Now the mistakes. These four turn up again and again in decay heat work.',
        board: {
          title: 'Decay heat: the usual mistakes',
          lines: [
            'Hours or days put straight into the formula',
            'MW, a rate, mixed with MWh, an amount',
            'Tonnes not turned into kilograms',
            'Six figures quoted from a rough formula: give two',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do operators get hours, not seconds, after pool cooling is lost, and what would make that time shorter?',
          look: ['decay heat', 'mass', 'water', 'rate', 'boil'],
          model: 'The decay heat is a few MW, but the pool holds over a thousand tonnes of water, so it warms only a few degrees an hour. Less water, warmer water to start, or fresher fuel with more decay heat would all shorten the time to boil.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: fault trees, and why the shared weakness matters more than the strength of each part.' },
    ],
    recap: [
      'Way–Wigner: P/P₀ = 0.066 [t^−0.2 − (t + T)^−0.2], with t and T in seconds. It is rough; licensing uses ANSI/ANS-5.1.',
      'After a year at power: about 1.1% at one hour and about 0.47% at one day.',
      'With no cooling, water warms at P ÷ (m c_p). Time to boil = temperature rise ÷ that rate.',
      'After Fukushima, U.S. plants added pool level instruments and FLEX portable equipment.',
    ],
    words: [
      { term: 'Way–Wigner formula', means: 'a simple estimate of decay heat as a fraction of the power before shutdown' },
      { term: 'ANSI/ANS-5.1', means: 'the American standard used to compute decay heat for licensing' },
      { term: 'spent fuel pool', means: 'a deep pool of water at the plant that cools and shields used fuel' },
      { term: 'heat-up rate', means: 'how fast a mass of water warms, in kelvin per hour, with no cooling' },
      { term: 'time to boil', means: 'how long water takes to reach boiling after its cooling is lost' },
      { term: 'FLEX', means: 'the U.S. industry’s portable backup equipment and plans, added after Fukushima' },
    ],
    homework: {
      deed: 'Plot a decay heat curve from one second to one year in a spreadsheet',
      how: '1. In a free spreadsheet, make a column of times in seconds: 1, 10, 60, 600, 3,600, 86,400, 604,800 (a week), 2,592,000 (a month) and 31,536,000 (a year). 2. Next to it, compute P/P₀ = 0.066 × (t^−0.2 − (t + 3.15E7)^−0.2). 3. Make a chart with a log scale for time. 4. Under it, write two sentences: how much decay heat is left after a day and after a month, for a 3,000 MWt core, in MW. Save the file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nuc303-7',
    title: 'Practice: fault trees and common-cause failures',
    minutes: 14,
    goals: [
      'Combine failure chances with AND and OR gates',
      'Add a common-cause term with a beta factor',
      'Find which part of a system dominates its risk',
    ],
    steps: [
      {
        say: 'In lesson 3 you multiplied two pump failures. Real systems have many more parts, so analysts draw them as a fault tree.',
        board: {
          title: 'NUC 303 · Lesson 7: Fault trees',
          lines: [
            'AND gate: all must fail, so multiply',
            'OR gate: any one fails, so add (when small)',
            'Common cause: the beta factor',
            'Which failure dominates the risk?',
          ],
        },
      },
      { say: 'A fault tree starts at the top event, say “no cooling water reaches the core”, and branches down to every way it can happen.' },
      {
        say: 'Two kinds of gate join the branches. Learn which one you are looking at before you touch a number.',
        board: {
          title: 'Two gates',
          lines: [
            'AND: P = P₁ × P₂, for independent parts',
            'OR: P ≈ P₁ + P₂, when each is small',
            'Exact OR: 1 − (1 − P₁)(1 − P₂)',
            'A train fails if its pump OR valve OR power fails',
            'The system fails if train A AND train B fail',
          ],
        },
      },
      { say: 'The rare-event rule: adding is close enough when each chance is small, say under 0.1. Above that, use the exact form.' },
      { say: 'Worked: a cooling train fails if its pump fails (0.003), its valve fails (0.001) or its power fails (0.002). That is an OR gate.' },
      {
        say: 'Add them for one train, then multiply for two independent trains.',
        board: {
          title: 'Worked: one train, then two',
          lines: [
            'One train fails: 0.003 + 0.001 + 0.002 = 0.006',
            'Two independent trains: 0.006 × 0.006 = 3.6 × 10⁻⁵',
            'Looks very safe. Now add common cause',
          ],
        },
      },
      { say: 'Common cause: the same design flaw, the same maintenance error, the same flood. Analysts model it with a beta factor, the share that hits both.' },
      {
        say: 'Here is what the beta factor does to the worked example. Watch which term ends up on top.',
        board: {
          title: 'The beta factor',
          lines: [
            'P(common cause) = β × P(one train); β is often a few %',
            'With β = 0.05: 0.05 × 0.006 = 3 × 10⁻⁴',
            'System ≈ 3.6 × 10⁻⁵ + 3 × 10⁻⁴ ≈ 3.4 × 10⁻⁴',
            'Common cause is now about 90% of the risk',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a two-train system',
          prompt: 'Each of two cooling trains fails if its pump (0.004), its valve (0.002) or its power supply (0.004) fails. First find the chance both fail independently. Then add a common-cause term with β = 0.05. What is the system’s chance of failure on demand, as a decimal?',
          answer: 0.0006,
          tolerance: 0.00003,
          hints: [
            'One train: 0.004 + 0.002 + 0.004 = 0.01. Both independently: 0.01 × 0.01 = 0.0001.',
            'Common cause: 0.05 × 0.01 = 0.0005. Add it to 0.0001.',
          ],
          solution: 'One train = 0.004 + 0.002 + 0.004 = 0.01. Both, independently = 0.01 × 0.01 = 0.0001. Common cause = 0.05 × 0.01 = 0.0005. System ≈ 0.0001 + 0.0005 = 0.0006. The common-cause term is five sixths of the total.',
          after: 'Again the shared weakness wins. That is the usual result, and why analysts hunt for it.',
        },
      },
      {
        check: {
          ask: 'Which change lowers that system’s failure chance the most?',
          replies: [
            'A better valve for train A only',
            'A third identical train in the same room',
            'Testing the pumps less often',
            'Making the trains more different, to cut the common-cause share',
          ],
          right: 3,
          why: 'Common cause is most of the risk, so cutting β helps most: different makers, separate rooms, staggered maintenance. A third train in the same room shares the same flood.',
        },
      },
      {
        lab: {
          title: 'Rolling dice for a fault tree',
          intro: 'Come to the demonstration table. Marguerite has two dice, one red and one blue. Each die is a cooling train, and a roll of 1 means it fails.',
          steps: [
            {
              do: 'Roll both dice 36 times, count double ones',
              see: 'You get one or two double ones, sometimes none. On average it is 1 in 36: two independent chances of 1 in 6, multiplied.',
            },
            {
              do: 'Tape the dice together, ones facing the same way',
              see: 'Now the pair rolls as one. Whenever the red shows a 1, so does the blue. Taped, both trains fail together about 1 time in 6.',
            },
            {
              do: 'Compare the two runs',
              ask: 'How much more often do both fail when the dice are taped together?',
              replies: ['About six times as often', 'About the same', 'About half as often'],
              right: 0,
              why: '1 in 6 against 1 in 36 is six times as often. The tape is a common cause: a shared link that makes the trains fail together, so the second train adds little.',
            },
            {
              do: 'Find the tape in a real plant',
              ask: 'Which of these is a real-world “tape” between two cooling trains?',
              replies: [
                'Pumps made by two different companies',
                'Both pumps serviced by one crew with the same wrong procedure',
                'Pumps in separate rooms with separate power',
              ],
              right: 1,
              why: 'One wrong procedure, used on both pumps, can leave both unable to start. Different makers and separate rooms and power are how plants cut the tape.',
            },
          ],
          record: 'In your own words: why does a common cause matter more than how good each train is?',
          after: 'Analysts spend most of their time looking for the tape. Finding it is the job.',
        },
      },
      { say: 'Event trees run the other way. Start from the initiating event and branch on each safety system, success or failure, to every end state.' },
      { say: 'Multiply along a branch: the event’s frequency per year, times each system’s chance of failure on demand. That gives the frequency of that end state.' },
      {
        check: {
          ask: 'An initiating event happens 0.05 times a year. The cooling system fails 6 × 10⁻⁴ of the time on demand. What is the frequency of that path?',
          replies: ['6 × 10⁻⁴ per year', '0.05 per year', '3 × 10⁻⁵ per year', '1.2 × 10⁻² per year'],
          right: 2,
          why: '0.05 per year × 6 × 10⁻⁴ = 3 × 10⁻⁵ per year, about once in 33,000 years. A frequency times a probability is still a frequency.',
        },
      },
      { say: 'The NRC builds its models in a program called SAPHIRE, and plants use similar software. The logic inside is what you drew today.' },
      { say: 'Common mistakes: adding where you should multiply, multiplying where you should add, and assuming independence without asking what is shared.' },
      {
        explain: {
          ask: 'In your own words: why can a two-train system be less safe than its two trains look on paper?',
          look: ['common cause', 'beta', 'independent', 'shared', 'redundancy'],
          model: 'On paper two independent trains multiply to a tiny chance. But a shared cause, like one wrong procedure or one flood, can fail both at once. That common-cause term is often far larger than the independent one, so it sets the real risk.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the fuel and the waste, worked out in tonnes and years.' },
    ],
    recap: [
      'In a fault tree, an AND gate multiplies independent chances and an OR gate adds them, when each is small.',
      'A beta factor models common cause: β × one train’s failure chance. It often dominates the system’s risk.',
      'An event tree multiplies an initiating event’s frequency by each system’s chance of failure on demand.',
      'Cutting the shared weakness, with diverse and separated trains, usually helps more than improving one part.',
    ],
    words: [
      { term: 'fault tree', means: 'a diagram of every combination of failures that leads to one top event' },
      { term: 'top event', means: 'the failure a fault tree is drawn to explain' },
      { term: 'AND gate', means: 'a fault tree junction that needs every input to fail' },
      { term: 'OR gate', means: 'a fault tree junction that fails if any input fails' },
      { term: 'beta factor', means: 'the share of a part’s failures that also fail its redundant twin' },
      { term: 'event tree', means: 'a diagram that branches from an initiating event on each system’s success or failure' },
    ],
    homework: {
      deed: 'Draw a fault tree for a failure in your own life and find its common cause',
      how: '1. Pick a top event from your own life, such as “I miss my 8 a.m. class” or “no hot water this morning”. 2. On paper, draw the OR and AND gates that lead to it, with at least five basic causes. 3. Put a rough chance on each (for example 1 in 50 mornings). 4. Work out the top event’s chance. 5. Circle one common cause that could defeat two branches at once, such as a power cut killing both your alarm and your phone charger, and write one fix. Photograph the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nuc303-8',
    title: 'Practice: fuel burnup and waste decay numbers',
    minutes: 13,
    goals: [
      'Work out how much fuel a plant discharges a year from its burnup',
      'Find how long a waste nuclide takes to fall to any fraction',
      'Check fuel and waste numbers against known facts',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you the waste classes and the half-life rule of thumb. Today you put numbers on one real plant’s fuel and waste.',
        board: {
          title: 'NUC 303 · Lesson 8: Fuel and waste numbers',
          lines: [
            'Burnup: energy per tonne of fuel',
            'Fuel discharged per year',
            'Time to decay to any fraction: logarithms',
            'Sanity checks against known facts',
          ],
        },
      },
      { say: 'Burnup is the heat a tonne of uranium gives before it comes out of the core. U.S. fuel now reaches about 45,000 to 55,000 megawatt-days per tonne.' },
      {
        say: 'From burnup and power you get the fuel used each year. It is one line of arithmetic.',
        board: {
          title: 'Burnup and discharge',
          lines: [
            'Burnup in MWd/tU: megawatt-days per tonne of uranium',
            'Energy a year = MWt × 365 days × capacity factor',
            'Fuel out a year = energy ÷ burnup',
            'Long-standing U.S. limit: about 62,000 MWd/tU',
          ],
        },
      },
      { say: 'Worked: 3,000 MWt at a 92% capacity factor makes 3,000 × 365 × 0.92 = 1,007,000 megawatt-days in a year.' },
      { say: 'At 50,000 MWd per tonne, that is about 20 tonnes a year. It matches real practice: about a third of the core swapped every 18 months.' },
      {
        solve: {
          title: 'Your turn: fuel discharged a year',
          prompt: 'A 3,400 MWt plant runs at a 93% capacity factor, and its fuel reaches 48,000 MWd/tU. How many tonnes of uranium does it discharge per year?',
          answer: 24.0,
          tolerance: 0.2,
          unit: 'tonnes',
          hints: [
            'Energy a year = 3,400 × 365 × 0.93 megawatt-days.',
            'That is 1,154,000 MWd. Divide by 48,000 MWd per tonne.',
          ],
          solution: 'Energy = 3,400 × 365 × 0.93 = 1,154,130 MWd. Fuel = 1,154,130 ÷ 48,000 = 24.0 tonnes of uranium a year. Burnup is counted per tonne of uranium loaded, so this is the uranium the discharged fuel held when it went in.',
          after: 'About 24 tonnes. Remember that size; it is how you will catch a wrong answer later.',
        },
      },
      {
        check: {
          ask: 'If burnup rises from 45,000 to 60,000 MWd/tU at the same power, what happens to the fuel discharged each year?',
          replies: ['It rises by a third', 'It falls by a quarter', 'It stays the same', 'It falls by half'],
          right: 1,
          why: 'Fuel out = energy ÷ burnup. 45,000 ÷ 60,000 = 0.75, so a quarter less fuel comes out each year. Higher burnup is one reason U.S. plants make less spent fuel per MWh than in the past.',
        },
      },
      { say: 'Now the decay. In lesson 4 you counted whole half-lives. When the fraction is not a neat power of a half, use logarithms.' },
      {
        say: 'The rule is the same; you just solve it for time.',
        board: {
          title: 'Time to reach a fraction',
          lines: [
            'A/A₀ = (1/2)^(t ÷ T½)',
            't = T½ × log₂(A₀ ÷ A)',
            'log₂(x) = ln(x) ÷ ln(2) = ln(x) ÷ 0.693',
            'Cs-137: T½ = 30.1 years · Sr-90: T½ = 28.8 years',
          ],
        },
      },
      { say: 'Worked: how long for cesium-137 to fall to 1%? log₂(100) = 6.64, so t = 30.1 × 6.64 = 200 years.' },
      { say: 'Check it: 2⁶ = 64 and 2⁷ = 128, and 100 sits between them. So the answer must be between six and seven half-lives. It is.' },
      {
        solve: {
          title: 'Strontium-90 to one part in a thousand',
          prompt: 'Strontium-90 has a half-life of 28.8 years. How many years until its activity falls to 0.1% of its start, one part in a thousand?',
          answer: 287,
          tolerance: 2,
          unit: 'years',
          hints: [
            't = T½ × log₂(1,000). log₂(1,000) = ln(1,000) ÷ ln(2).',
            'ln(1,000) = 6.91 and ln(2) = 0.693, so log₂(1,000) = 9.97. Multiply by 28.8.',
          ],
          solution: 'log₂(1,000) = 6.908 ÷ 0.693 = 9.97. t = 28.8 × 9.97 = 287 years. Close to the ten-half-lives rule, as it should be, since 2¹⁰ = 1,024.',
          after: 'Check it with the rule of thumb: ten half-lives is 288 years. The two agree, so you can trust it.',
        },
      },
      {
        lab: {
          title: 'Watching decay in the cloud chamber',
          at: 1,
          intro: 'Come to the cloud chamber. Marguerite has set a small sealed check source beside it, the kind used to test instruments.',
          steps: [
            {
              do: 'Watch the chamber with no source near',
              see: 'A few thin trails appear every few seconds and vanish. That is background, from cosmic rays and radon in the air.',
            },
            {
              do: 'Bring the sealed source to the edge',
              see: 'Short, thick, bright trails burst out from one spot. Those are alpha particles, which stop within a few centimeters of air.',
            },
            {
              do: 'Think about the source in nine months',
              ask: 'The source is polonium-210, half-life 138 days. After 276 days, how busy will the chamber look near it?',
              replies: ['About as busy as now', 'About half as busy', 'About a quarter as busy'],
              right: 2,
              why: '276 days is two half-lives, so a quarter of the atoms are left to decay. A short half-life fades fast; cesium-137 barely changes in a year.',
            },
            {
              do: 'Compare with spent fuel',
              ask: 'Why does spent fuel stay hazardous for centuries when this source fades within a year or two?',
              replies: [
                'It holds long-lived nuclides such as cesium-137 and plutonium-239',
                'It holds more polonium',
                'Its alpha particles travel further',
              ],
              right: 0,
              why: 'Spent fuel is a mix. The short-lived nuclides fade fast, and the long-lived ones set how long it must be isolated: centuries for cesium and strontium, far longer for plutonium.',
            },
          ],
          record: 'In your own words: how does half-life decide how long a waste must be kept?',
          after: 'The chamber shows the same law as your logarithms. Half-life sets the clock for every waste plan.',
        },
      },
      {
        check: {
          ask: 'Why can you not use one half-life for the whole activity of a spent fuel assembly?',
          replies: [
            'Half-lives change with temperature',
            'Spent fuel does not decay',
            'Each nuclide decays at its own rate, so the mix changes over time',
            'Only plutonium matters',
          ],
          right: 2,
          why: 'Spent fuel holds hundreds of nuclides. The short ones dominate early and the long ones later, so the total falls fast at first, then slowly. Work each nuclide on its own.',
        },
      },
      { say: 'The usual mistakes: the wrong half-life, years mixed with days, and a mix of nuclides treated as if it had one half-life.' },
      {
        say: 'Keep these known numbers close. They catch most wrong answers in a second.',
        board: {
          title: 'Sanity checks for fuel and waste',
          lines: [
            'A large U.S. unit: about 20 to 30 tonnes of spent fuel a year',
            'U.S. total: over 90,000 tonnes, growing about 2,000 a year',
            'Ten half-lives: about one part in a thousand left',
            'Cs-137 and Sr-90: about 300 years to fall to 0.1%',
          ],
        },
      },
      {
        note: {
          prompt: 'Write today’s two formulas, burnup to tonnes and time to a fraction, each with one sanity check you will use.',
          example: 'Tonnes = MWt × 365 × CF ÷ burnup (about 20 to 30 t). t = T½ × log₂(A₀/A) (ten half-lives ≈ 1/1,000).',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit 2. You can work heat, decay heat, risk and waste numbers, and check them. Next unit: the jobs where people do this for pay.' },
    ],
    recap: [
      'Fuel discharged a year = MWt × 365 × capacity factor ÷ burnup. A large U.S. unit discharges about 20 to 30 tonnes.',
      'Time to fall to a fraction: t = T½ × log₂(A₀ ÷ A). Ten half-lives leave about one part in a thousand.',
      'Cesium-137 and strontium-90 take about 300 years to fall to 0.1%. Spent fuel is a mix, so no single half-life fits it.',
      'The U.S. holds over 90,000 tonnes of spent fuel, growing by about 2,000 tonnes a year.',
    ],
    words: [
      { term: 'burnup', means: 'the energy taken from fuel per tonne of uranium, in MWd/tU' },
      { term: 'MWd/tU', means: 'megawatt-days per tonne of uranium, the unit of burnup' },
      { term: 'discharge', means: 'removing used fuel from the core at a refueling outage' },
      { term: 'logarithm', means: 'the power a base must be raised to; log₂ counts halvings' },
      { term: 'check source', means: 'a small sealed radioactive source used to test that an instrument works' },
    ],
    homework: {
      deed: 'Make a one-page fuel and waste fact card for a 1,000 MWe plant',
      how: '1. Assume a 1,000 MWe plant at 33% efficiency (so about 3,000 MWt) and a 92% capacity factor. 2. Work out its spent fuel a year at 50,000 MWd/tU. 3. Work out how long cesium-137 (30.1 years) and strontium-90 (28.8 years) take to fall to 1% and to 0.1%. 4. Put all of it on one page, each number with its formula and units. 5. Check each against the sanity numbers from this lesson, and mark it with a tick.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nuc303-9',
    title: 'On the job: technical specifications on shift',
    minutes: 14,
    goals: [
      'Read a limiting condition for operation and its required actions',
      'Track a completion time and plan the work against it',
      'Write a clear shift turnover entry',
    ],
    steps: [
      {
        say: 'Welcome to unit 3. Each lesson is a real job. Today you are a licensed reactor operator on the night shift at a PWR.',
        board: {
          title: 'NUC 303 · Lesson 9: Tech specs on shift',
          lines: [
            'Unit 3: On the Job. Real cases, real tools',
            'The case: a diesel generator fails its test',
            'Technical specifications: LCOs and completion times',
            'Three-way communication',
            'Writing the turnover',
          ],
        },
      },
      { say: 'In the U.S., control room operators hold an NRC license: reactor operator, or senior reactor operator for supervisors. The rules: 10 CFR Part 55.' },
      { say: 'At 2:00 a.m. on Tuesday, emergency diesel generator B fails its monthly test. It will not come up to speed. What do you do first?' },
      {
        say: 'You open the technical specifications. They are part of the operating license, and they say exactly what must work and what to do if it does not.',
        board: {
          title: 'Technical specifications',
          lines: [
            'Part of the license: the plant’s legal operating limits',
            'LCO: limiting condition for operation, what must work',
            'Condition and required action: what to do if it does not',
            'Completion time: how long you have',
            'Surveillances: the tests that prove each LCO is met',
          ],
        },
      },
      { say: 'Diesels fall under the AC power sources LCO. In the NRC’s standard specs, one diesel out gives 72 hours to restore it. Some plants have longer times.' },
      { say: 'There are shorter actions too. Check the offsite power lines within an hour. Within 24 hours, show that diesel A does not share B’s problem.' },
      { say: 'That second check is your common-cause lesson, written into law. If B failed from bad fuel oil, A may be burning the same oil.' },
      {
        say: 'Write the clock on the board where the whole crew can see it. Every deadline, in clock time, not in hours from now.',
        board: {
          title: 'Your LCO clock',
          lines: [
            'Entered: Tuesday 02:00',
            'Check offsite power: by Tuesday 03:00',
            'Common-cause check on diesel A: by Wednesday 02:00',
            'Restore diesel B: by Friday 02:00',
            'Not restored: begin shutdown, on the specs’ timeline',
          ],
        },
      },
      {
        solve: {
          title: 'Margin on the LCO clock',
          prompt: 'The LCO was entered Tuesday at 02:00 with a 72-hour completion time. It is now Wednesday at 17:30. Mechanics say the repair and its test need 30 more hours. How many hours of margin are left once the repair is done (hours left minus 30)?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Tuesday 02:00 to Wednesday 02:00 is 24 hours; to 17:30 is 15.5 more. So 39.5 hours have passed.',
            '72 − 39.5 = 32.5 hours left. Subtract the 30 hours of work.',
          ],
          solution: 'Elapsed = 24 + 15.5 = 39.5 hours. Left = 72 − 39.5 = 32.5 hours. Margin = 32.5 − 30 = 2.5 hours. That is thin: any delay in parts or testing uses it up.',
          after: 'Two and a half hours is not a plan. It is a warning.',
        },
      },
      {
        check: {
          ask: 'With 2.5 hours of margin, what should the shift manager do now?',
          replies: [
            'Nothing yet; 2.5 hours is enough',
            'Extend the completion time by a day on her own authority',
            'Skip the post-repair test to save time',
            'Prepare for a shutdown in case the repair slips, and tell management now',
          ],
          right: 3,
          why: 'Repairs slip. A good crew plans the contingency early. The shift cannot stretch a completion time, and the diesel is not operable until its test proves it.',
        },
      },
      { say: 'Talk on the control room floor uses three-way communication. The sender gives the order, the receiver repeats it back, the sender confirms.' },
      { say: 'For example: “Start charging pump B.” “Start charging pump B, aye.” “That is correct.” It feels slow. It prevents a lot of wrong pumps.' },
      {
        check: {
          ask: 'Why is three-way communication used even for simple orders?',
          replies: [
            'The NRC records every word',
            'It catches a misheard order before anyone acts on it',
            'It makes orders sound formal',
            'It replaces written procedures',
          ],
          right: 1,
          why: 'Pump A and pump B sound alike in a noisy room. The repeat-back lets the sender hear the mistake before a hand touches a switch.',
        },
      },
      {
        say: 'Shifts change every 12 hours, and the turnover is where facts get lost. So it is written down and walked through, panel by panel.',
        board: {
          title: 'A good turnover entry',
          lines: [
            'Plant status: power, mode, anything unusual',
            'Open LCOs: which, when entered, when due',
            'Work in progress, and who owns it',
            'What the next shift must do first',
            'Plain words, exact times, no guesses stated as facts',
          ],
        },
      },
      {
        code: {
          title: 'Write the turnover entry',
          kind: 'write',
          prompt: 'Write the turnover entry for diesel generator B in three to six sentences. Give the LCO, when it was entered and when it is due, what has been done, and what the next shift must do first.',
          starter: 'DG B is broke. Mechanics are on it. Should be fine.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names the LCO', uses: 'LCO|limiting condition', flags: 'i' },
            { name: 'Gives the due time', uses: 'Friday', flags: 'i' },
            { name: 'Mentions the offsite power check', uses: 'offsite', flags: 'i' },
            { name: 'No guesses stated as facts', lacks: 'should be fine|no worries|broke', flags: 'i' },
          ],
          hints: [
            'Start with the fact: diesel B failed its surveillance at 02:00 Tuesday and the LCO was entered, due Friday at 02:00.',
            'Then say what is done (offsite power checked, diesel A checked), where the repair stands, and the first job for the next shift.',
          ],
          solution: 'Diesel generator B failed its monthly surveillance at 02:00 Tuesday and is inoperable, so we entered the AC sources LCO with a 72-hour completion time, due Friday at 02:00. Offsite power was verified at 02:40, and the common-cause check on diesel A found no shared problem. Mechanics found a failed fuel injector and expect to finish the repair and test Thursday night, which leaves little margin. The next shift must confirm the repair schedule with maintenance by 08:00 and review the shutdown procedure in case it slips.',
          review: 'The professor looks for: the LCO, exact entry and due times, what is done, the margin, and a clear first task. “Should be fine” is the thing to cut.',
          after: 'That is a turnover a tired operator at 6 a.m. can act on. That is the standard.',
        },
      },
      {
        note: {
          prompt: 'Write the three parts of three-way communication, and one time in your own life it would have saved a mistake.',
          example: 'Order, repeat-back, confirm. My friend bought the wrong size of filter because I said it once over the phone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the reactor engineer’s daily heat balance, and an email to a manager who wants the answer by noon.' },
    ],
    recap: [
      'Technical specifications are part of the license. Each LCO says what must work; its actions and completion times say what to do if not.',
      'In the standard specs, one diesel out gives 72 hours to restore it, with a 1-hour offsite power check and a 24-hour common-cause check.',
      'Three-way communication: order, repeat-back, confirm. It catches a misheard order before anyone acts.',
      'A turnover gives status, open LCOs with exact times, work in progress and the next shift’s first task.',
    ],
    words: [
      { term: 'technical specifications', means: 'the part of a plant’s license that sets its legal operating limits' },
      { term: 'LCO', means: 'limiting condition for operation: the equipment and conditions that must be met' },
      { term: 'completion time', means: 'how long a required action may take before the next action, often shutdown' },
      { term: 'surveillance', means: 'a scheduled test that proves equipment meets its LCO' },
      { term: 'inoperable', means: 'not able to do its safety job, as the tech specs define it' },
      { term: 'three-way communication', means: 'order, repeat-back and confirmation, used for every order in a control room' },
      { term: 'turnover', means: 'the handoff of plant status from one shift to the next' },
    ],
    homework: {
      deed: 'Read a real tech spec LCO and write a one-page summary of it',
      how: '1. Open the NRC’s Standard Technical Specifications for Westinghouse plants, NUREG-1431, free on the NRC site (link). 2. Find section 3.8.1, AC Sources, Operating. 3. Read its LCO, its first two Conditions and their Required Actions and Completion Times. 4. On one page, in your own words, write what must be working, what to do if one diesel fails, and every deadline. 5. Add one question you would ask a senior operator.',
      link: 'https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr1431/index.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nuc303-10',
    title: 'On the job: the daily heat balance',
    minutes: 14,
    goals: [
      'Compute reactor power from feedwater flow and enthalpy',
      'Explain how a flow-meter error changes the power a plant reports',
      'Report a result to a manager in a short, clear email',
    ],
    steps: [
      {
        say: 'Today you are the reactor engineer. Your manager writes: “Operations says we are at 100%. Confirm it. I need it by noon.”',
        board: {
          title: 'NUC 303 · Lesson 10: The heat balance',
          lines: [
            'The case: is the plant at its licensed power?',
            'The calorimetric: power from the steam side',
            'Q = ṁ_fw × (h_steam − h_fw)',
            'Flow-meter error, and what it costs',
            'The email to your manager',
          ],
        },
      },
      { say: 'The license sets a maximum thermal power, say 3,411 MWt. The nuclear instruments read neutrons, which drift, so they are checked against heat.' },
      { say: 'The best measure of heat is on the steam side. Measure the feedwater flowing into the steam generators, and the energy each kilogram picks up.' },
      {
        say: 'That is the calorimetric, done by the plant computer every few minutes and checked by an engineer.',
        board: {
          title: 'The calorimetric',
          lines: [
            'Q = ṁ_fw × (h_steam − h_fw)',
            'Enthalpy from steam tables, at the measured conditions',
            'Subtract the heat added by the reactor coolant pumps',
            'Feedwater flow is the biggest source of error',
          ],
        },
      },
      { say: 'Worked: feedwater 1,830 kg/s, steam at 2,773 kJ/kg, feedwater at 965 kJ/kg. Q = 1,830 × 1,808 = 3,309,000 kW, or 3,309 MW.' },
      { say: 'Take off about 16 MW of pump heat: the core makes about 3,293 MW, 96.5% of 3,411. The neutron instruments, reading 100%, have drifted high.' },
      { say: 'The standard specs compare the power range channels with the heat balance every 24 hours, and adjust them if they differ by more than 2%.' },
      {
        solve: {
          title: 'Your turn: core thermal power',
          prompt: 'Feedwater flow is 1,890 kg/s. Steam leaves the steam generators at 2,772 kJ/kg and feedwater enters at 970 kJ/kg. The reactor coolant pumps add 18 MW of heat. What is the core thermal power, in MW?',
          answer: 3388,
          tolerance: 3,
          unit: 'MW',
          hints: [
            'h_steam − h_fw = 2,772 − 970 = 1,802 kJ/kg. Multiply by 1,890 kg/s for kW.',
            '1,890 × 1,802 = 3,405,780 kW = 3,405.8 MW. Subtract the 18 MW of pump heat.',
          ],
          solution: 'Δh = 2,772 − 970 = 1,802 kJ/kg. Q = 1,890 × 1,802 = 3,405,780 kW = 3,405.8 MW at the steam generators. The pumps add 18 MW, so the core makes 3,405.8 − 18 = 3,388 MW.',
          after: 'Now put it beside the license. A number alone does not answer the manager’s question.',
        },
      },
      {
        check: {
          ask: 'The license is 3,411 MWt and your answer is 3,388 MW. What is that as a percent of licensed power?',
          replies: ['96.5%', '99.3%', '100.7%', '101.3%'],
          right: 1,
          why: '3,388 ÷ 3,411 = 0.993, or 99.3%. Close to full, with room under the limit. Always say the percent; that is the number people compare.',
        },
      },
      { say: 'But the heat balance is only as good as its flow meter. Feedwater flow is measured with a venturi, a narrowing in the pipe.' },
      { say: 'Over months, deposits build up inside it. A fouled venturi reads high, so the plant thinks it makes more power than it does and runs a little low.' },
      {
        say: 'Better meters have paid for themselves many times over. Here is how.',
        board: {
          title: 'Flow error and its cost',
          lines: [
            'Fouled venturi: reads high, so the plant runs under its license',
            'Many plants added ultrasonic flow meters',
            'Smaller uncertainty allowed power uprates of up to about 1.7%',
            'Called measurement uncertainty recapture (MUR) uprates',
          ],
        },
      },
      {
        solve: {
          title: 'What a 1% flow error costs',
          prompt: 'A flow meter reads 1% high, so the plant runs 1% below its licensed power. At full license it would send out 1,150 MWe. At $40 per MWh, how many dollars of electricity are lost in a year of 8,760 hours at a 92% capacity factor?',
          answer: 3707232,
          tolerance: 20000,
          unit: 'dollars',
          hints: [
            '1% of 1,150 MWe is 11.5 MW. Energy lost = 11.5 × 8,760 × 0.92 MWh.',
            'That is 92,681 MWh. Multiply by $40.',
          ],
          solution: 'Lost power = 0.01 × 1,150 = 11.5 MW. Energy = 11.5 × 8,760 × 0.92 = 92,681 MWh. Value = 92,681 × $40 = about $3.7 million a year. That is why plants fund better flow meters.',
          after: 'Three point seven million dollars, from one dirty pipe. Engineers who catch this are worth their salary.',
        },
      },
      {
        check: {
          ask: 'A fouled venturi reads high. Compared with what the plant computer shows, the real reactor power is…',
          replies: ['Higher', 'The same', 'Lower', 'Impossible to know'],
          right: 2,
          why: 'The meter overstates the flow, so the computed power is too high. The real power is lower than shown. The error is on the safe side, but it wastes output.',
        },
      },
      { say: 'Now the email. Your manager has two minutes. Put the answer first, then the number and how sure you are, then what you recommend.' },
      {
        say: 'Here is the shape. It works for almost any result you will ever report.',
        board: {
          title: 'The email to your manager',
          lines: [
            'Subject line: the answer',
            'First line: the result and how sure you are',
            'Then: how you got it, in a line or two',
            'Then: what you recommend, and by when',
            'Attach the calculation; do not paste it in',
          ],
        },
      },
      {
        code: {
          title: 'Email your manager the result',
          kind: 'write',
          prompt: 'Write a short email telling your manager the plant is at 96.5% of licensed power, not 100%. Give the number, how you got it, the likely cause (the nuclear instruments have drifted high) and your next step.',
          starter: 'Hi, so I did a bunch of calculations today and there is some stuff to look at maybe.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Between 3 and 8 sentences', sentences: [3, 8] },
            { name: 'Gives the number 96.5%', uses: '96\\.5' },
            { name: 'Names the likely cause', uses: 'nuclear instrument|neutron|power range|drift', flags: 'i' },
            { name: 'Says what you will do next', uses: 'recommend|next step|I will|I plan', flags: 'i' },
            { name: 'No vague words', lacks: 'stuff|a bunch|maybe', flags: 'i' },
          ],
          hints: [
            'Make the subject line the answer: “Unit 1 is at 96.5% of licensed power, not 100%”.',
            'Then the number with its uncertainty, one line on the method, the likely cause (instrument drift), and what you recommend with a date.',
          ],
          solution: 'Subject: Unit 1 is at 96.5% of licensed power, not 100%\n\nHi Dana,\n\nThis morning’s heat balance shows core power of 3,293 MWt, which is 96.5% of our 3,411 MWt license, within about half a percent. I used feedwater flow and steam conditions from the plant computer and took off the coolant pump heat. The likely cause is that the power range nuclear instruments have drifted about 3.5% high. I recommend that operations adjust them to the heat balance today, and I will cross-check the feedwater flow against the ultrasonic meter by Thursday.\n\nThanks,\nSam',
          review: 'The professor looks for: the answer in the subject, the number first, how sure you are, the cause, and a dated next step. A long story before the number is the thing to fix.',
          after: 'Short, honest and useful. Managers remember the engineers who write like that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why are the neutron instruments checked against a heat balance, and why does feedwater flow matter so much?',
          look: ['drift', 'heat', 'feedwater', 'flow', 'license'],
          model: 'Neutron detectors drift, so their reading is checked against the real heat carried off by the steam generators. That heat is feedwater flow times the enthalpy rise, so any error in the flow goes straight into the power the plant reports against its license.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: the chemistry lab, where a few parts per billion decide how long the plant’s pipes last.' },
    ],
    recap: [
      'The calorimetric measures reactor power from the steam side: feedwater flow times enthalpy rise, minus coolant pump heat.',
      'Neutron instruments drift, so they are checked against the heat balance. Feedwater flow is the biggest source of error.',
      'A fouled venturi reads high, so the plant runs below its license and loses output. Ultrasonic meters allowed MUR uprates.',
      'Report a result answer first: the number, how sure you are, how you got it, and a dated next step.',
    ],
    words: [
      { term: 'calorimetric', means: 'the heat balance that measures reactor power from feedwater flow and steam conditions' },
      { term: 'licensed thermal power', means: 'the maximum heat output the NRC license allows, in MWt' },
      { term: 'enthalpy', means: 'the energy carried per kilogram of water or steam, from steam tables' },
      { term: 'venturi', means: 'a narrowing in a pipe whose pressure drop measures the flow' },
      { term: 'MUR uprate', means: 'a small power increase allowed after better measurements cut the uncertainty' },
      { term: 'feedwater', means: 'the water pumped into the steam generators to be boiled' },
    ],
    homework: {
      deed: 'Run a heat balance on your kettle and report it as a short email',
      how: '1. Put exactly 1 liter of cold water in an electric kettle and measure its temperature with a kitchen thermometer. 2. Switch it on and time it for 90 seconds, then switch off, stir and measure again. Stay well short of boiling, and let the kettle cool before you touch it. 3. Power = 1 kg × 4.18 × ΔT ÷ 90 s, in kW. 4. Compare with the rating on the kettle’s label. 5. Write a five-line email to yourself, answer first: the percent of rated power, how sure you are, and one reason it might differ.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nuc303-11',
    title: 'On the job: reactor water chemistry and boron',
    minutes: 14,
    goals: [
      'Say why reactor water is kept so pure, and what is measured',
      'Compute the water needed to dilute boron by feed and bleed',
      'Take a sample and record it so someone else can check it',
    ],
    steps: [
      {
        say: 'Today you are a chemistry technician at a PWR. Operators run the reactor. You make sure the water in it is exactly what the specs require.',
        board: {
          title: 'NUC 303 · Lesson 11: Water chemistry',
          lines: [
            'The case: a chemistry technician’s day shift',
            'Why the water must be so clean',
            'Boron: a control rod dissolved in water',
            'Feed and bleed: diluting the boron',
            'The sample and the log',
          ],
        },
      },
      { say: 'Why care? Impurities corrode pipes and fuel cladding. The corrosion products travel through the core, become radioactive and settle in the loops.' },
      { say: 'The worst is cobalt from hard-wearing alloys. The core turns it into cobalt-60, a strong gamma emitter with a 5.3-year half-life.' },
      {
        say: 'So the primary water is controlled to a very tight recipe. These are the main items you will measure.',
        board: {
          title: 'What PWR chemistry controls',
          lines: [
            'Boron, for reactivity: from about 2,000 ppm down to near zero',
            'Lithium hydroxide, to keep the water slightly basic',
            'Dissolved hydrogen, to scavenge oxygen',
            'Chloride and fluoride: kept to parts per billion',
            'Many plants add a trace of zinc to cut radiation fields',
          ],
        },
      },
      {
        check: {
          ask: 'Why does cobalt in pipe and valve alloys matter to the people who work at the plant?',
          replies: [
            'Cobalt makes the coolant boil',
            'Cobalt absorbs the boron',
            'Cobalt is part of the fuel',
            'In the core it becomes cobalt-60, a strong gamma emitter',
          ],
          right: 3,
          why: 'Worn cobalt travels to the core, is activated to cobalt-60 and settles in pipes and steam generators. Its gammas are a large part of the dose workers get during outages.',
        },
      },
      { say: 'Boron-10 absorbs neutrons. Dissolved as boric acid, it acts like a control rod spread evenly through the whole core.' },
      { say: 'As the fuel burns up, operators lower the boron to keep the reactor critical. Early in a cycle it may be over 1,000 ppm; near the end, close to zero.' },
      { say: 'To lower it, they feed in pure water and bleed out borated water at the same rate. The level stays put and the boron slowly falls.' },
      {
        say: 'Because what you bleed out is already a little diluted, the boron falls along a curve, not a straight line.',
        board: {
          title: 'Feed and bleed',
          lines: [
            'Pure water in, mixed water out, at the same rate',
            'C = C₀ × e^(−V ÷ M)',
            'Water needed: V = M × ln(C₀ ÷ C)',
            'M: the mass of water in the system',
          ],
        },
      },
      {
        say: 'Worked: the system holds 250 tonnes of water at 1,200 ppm, and you want 1,100 ppm.',
        board: {
          title: 'Worked: feed and bleed',
          lines: [
            'M = 250 t, C₀ = 1,200 ppm, C = 1,100 ppm',
            'ln(1,200 ÷ 1,100) = 0.087',
            'V = 250 × 0.087 = 21.8 tonnes of pure water',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: feed and bleed',
          prompt: 'A reactor coolant system holds 260 tonnes of water at 900 ppm boron. The plan is to dilute it to 850 ppm by feed and bleed with pure water. How many tonnes of pure water are needed?',
          answer: 14.86,
          tolerance: 0.1,
          unit: 'tonnes',
          hints: [
            'V = M × ln(C₀ ÷ C) = 260 × ln(900 ÷ 850).',
            '900 ÷ 850 = 1.0588, and ln(1.0588) = 0.0572. Multiply by 260.',
          ],
          solution: 'V = 260 × ln(900 ÷ 850) = 260 × ln(1.0588) = 260 × 0.0572 = 14.86 tonnes of pure water.',
          after: 'Operators use exactly this number, from the chemistry team, to set the makeup system.',
        },
      },
      {
        check: {
          ask: 'A coworker uses a straight proportion, 260 × 50 ÷ 900, and gets 14.4 tonnes. If operators add only that, where does the boron end up?',
          replies: [
            'A little above 850 ppm',
            'A little below 850 ppm',
            'Exactly 850 ppm',
            'Higher than it started',
          ],
          right: 0,
          why: 'The straight proportion forgets that the water bled out was already diluted, so it asks for too little. The boron stops at about 851 ppm. Small here, but it grows with bigger changes.',
        },
      },
      {
        lab: {
          title: 'Taking a water sample and logging it',
          at: 2,
          intro: 'Come to the treatment bench. Kwame has a sample line, a conductivity meter and a pH meter, the same kinds a plant chemistry lab uses.',
          steps: [
            {
              do: 'Flush the sample line before filling the bottle',
              see: 'Water runs to the drain for a few minutes first. A sample from a line that has sat still shows what is in the line, not what is in the system.',
            },
            {
              do: 'Read the conductivity of the clean sample',
              see: 'The meter reads 0.08 µS/cm. Pure water is about 0.055 µS/cm at 25 °C, so this water is very clean.',
            },
            {
              do: 'Add one drop of tap water and stir',
              ask: 'What will the conductivity reading do?',
              replies: ['Stay the same', 'Rise sharply', 'Drop toward zero'],
              right: 1,
              why: 'Tap water carries dissolved salts, which conduct. One drop makes a big jump. That is why conductivity is the fastest check that something has got into the water.',
            },
            {
              do: 'Write the results in the log',
              ask: 'Which log entry is complete?',
              replies: [
                'The reading and the word “OK”',
                'The reading only',
                'Sample point, time, reading, units, meter ID and initials',
              ],
              right: 2,
              why: 'A record must let someone else check it later. Without units or the meter’s ID, a good reading cannot be trusted or traced.',
            },
          ],
          record: 'In your own words: why do you flush the sample line before you take a sample?',
          after: 'Plant chemistry runs on exactly this care. A bad sample gives an answer that is confident and wrong.',
        },
      },
      { say: 'U.S. plants follow EPRI’s water chemistry guidelines, which set action levels for each impurity. Each plant writes its own procedures from them.' },
      { say: 'If a result is out of spec, you tell the shift supervisor at once, by phone, and then in writing. A late report of a bad number helps no one.' },
      {
        explain: {
          ask: 'In your own words: how does lowering the boron keep a reactor critical through its cycle, and how is it lowered?',
          look: ['boron', 'absorb', 'neutrons', 'fuel', 'feed and bleed'],
          model: 'Boron absorbs neutrons. As the fuel is used up it gives fewer neutrons, so the boron is lowered to keep the chain steady. It is lowered by feed and bleed: pure water fed in, borated water drained out at the same rate.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: when something does go wrong. The reports, the deadlines, and finding the real cause.' },
    ],
    recap: [
      'Impurities cause corrosion. Activated corrosion products, especially cobalt-60, set much of the dose workers get.',
      'PWR water holds boron for reactivity, lithium for pH and hydrogen against oxygen. Chloride is kept to parts per billion.',
      'Feed and bleed lowers boron along a curve: water needed V = M × ln(C₀ ÷ C). A straight proportion asks for too little.',
      'Flush the sample line, then log point, time, reading, units, meter and initials. Report a bad result at once.',
    ],
    words: [
      { term: 'boric acid', means: 'the form in which boron is dissolved in PWR water to absorb neutrons' },
      { term: 'ppm', means: 'parts per million, by mass: 1 ppm is 1 gram in a tonne' },
      { term: 'feed and bleed', means: 'adding one water while draining the mix at the same rate, to change a concentration' },
      { term: 'conductivity', means: 'how well water carries current; it rises with dissolved salts' },
      { term: 'cobalt-60', means: 'a gamma emitter made from cobalt in the core; a main source of worker dose' },
      { term: 'crud', means: 'corrosion products deposited on fuel and in the loops' },
    ],
    homework: {
      deed: 'Log five results from your water utility’s yearly quality report',
      how: '1. Find your local water utility’s Consumer Confidence Report. U.S. utilities must publish one every year; the EPA page (link) explains it, and your utility’s website or bill will have it. 2. Pick five measured items, such as nitrate, lead, chlorine or total trihalomethanes. 3. Make a log table: item, value, units, legal limit, date sampled, and source page. 4. Mark any item above half its limit, and write one sentence on what the report says about it.',
      link: 'https://www.epa.gov/ccr',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nuc303-12',
    title: 'On the job: reporting an event and finding its cause',
    minutes: 14,
    goals: [
      'Name the reports the NRC requires after a scram and their deadlines',
      'Follow a cause past the first answer to something you can fix',
      'Compute a performance indicator and say what it means',
    ],
    steps: [
      {
        say: 'Today you are the licensing engineer. At 14:10 a main feedwater pump tripped, steam generator levels fell, and the reactor scrammed on its own.',
        board: {
          title: 'NUC 303 · Lesson 12: After an event',
          lines: [
            'The case: an automatic scram at 14:10',
            'The NRC phone call: 10 CFR 50.72',
            'The written report: an LER, 10 CFR 50.73',
            'Finding the root cause',
            'Performance indicators',
          ],
        },
      },
      { say: 'The plant did what it should. Rods dropped, auxiliary feedwater started, and decay heat went to the condenser. Now the paperwork, and the learning.' },
      {
        say: 'U.S. rules set the deadlines. You will know them by heart within a month on the job.',
        board: {
          title: 'Reports after a scram (U.S.)',
          lines: [
            'Automatic scram while critical: call the NRC within 4 hours',
            'Many other events: within 8 hours',
            'Declared emergencies: within 1 hour',
            'Licensee Event Report (LER): in writing, within 60 days',
            'Both become public on the NRC website',
          ],
        },
      },
      {
        check: {
          ask: 'The scram happened at 14:10. By what time must the NRC Operations Center be called?',
          replies: ['15:10 the same day', '18:10 the same day', '14:10 the next day', 'Within 60 days'],
          right: 1,
          why: 'An automatic scram while critical is a 4-hour report under 10 CFR 50.72, so 18:10. The 60 days is for the written LER that follows.',
        },
      },
      { say: 'The call goes to the NRC Operations Center, staffed around the clock. The NRC posts these as event notification reports on its website.' },
      { say: 'Both reports are public, so write them for a stranger. Plain facts, exact times, what the plant did, and no blame.' },
      { say: 'Inside the plant, anyone who sees a problem writes a condition report. That feeds the corrective action program, which every U.S. plant must have.' },
      { say: 'A scram gets a root cause evaluation. “The pump tripped” is never the cause. Ask why, again and again, until you reach something you can fix.' },
      {
        say: 'Here is a simple tool for it, the five whys. Real evaluations use more tools, but the habit is the same.',
        board: {
          title: 'Five whys, worked',
          lines: [
            'Why the scram? Steam generator level fell',
            'Why? Feedwater pump B tripped',
            'Why? Its oil pressure switch sensed low pressure',
            'Why? The switch was set wrong after maintenance',
            'Why? The procedure had the old setpoint: fix it',
          ],
        },
      },
      { say: 'Notice where it ends: at a procedure, not a person. Blaming the mechanic fixes nothing. Fixing the procedure protects every future crew.' },
      {
        check: {
          ask: 'Which corrective action best prevents this from happening again?',
          replies: [
            'Retrain the mechanic and warn him',
            'Replace the pressure switch with a new one',
            'Correct the procedure and check other procedures for the same error',
            'Add a note to the control room log',
          ],
          right: 2,
          why: 'The procedure carried the error, and others may carry it too. Fixing it, and searching for the same flaw elsewhere, removes the cause. A new switch set wrong would trip the same way.',
        },
      },
      { say: 'The NRC also watches each plant through performance indicators. One is unplanned scrams per 7,000 critical hours, about a year of running.' },
      {
        say: 'Each indicator has color thresholds. Crossing one brings more NRC inspection.',
        board: {
          title: 'The unplanned scrams indicator',
          lines: [
            'Scrams in the last 4 quarters × 7,000 ÷ critical hours',
            'Green: 3.0 or fewer',
            'Above 3.0: white, and more NRC inspection',
            'Every indicator is public, in the Reactor Oversight Process',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the scram indicator',
          prompt: 'Over the last four quarters the unit was critical for 7,950 hours and had 3 unplanned scrams, counting today’s. What is its count of unplanned scrams per 7,000 critical hours? (Then ask: is it still green, at 3.0 or fewer?)',
          answer: 2.64,
          tolerance: 0.01,
          hints: [
            'Indicator = scrams × 7,000 ÷ critical hours.',
            '3 × 7,000 = 21,000. Divide by 7,950.',
          ],
          solution: 'Indicator = 3 × 7,000 ÷ 7,950 = 21,000 ÷ 7,950 = 2.64. That is still green, but one more scram in the same window would make it 3.5, and white.',
          after: 'Green, but close. That is a good line for the plant manager’s morning meeting.',
        },
      },
      {
        code: {
          title: 'Write the event summary',
          kind: 'write',
          prompt: 'Write a plain summary of today’s event for the plant’s internal report, in four to seven sentences: what happened, what the plant did, the report made, the cause, and the fix.',
          starter: 'Operator error caused a scram.',
          tests: [
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Says the reactor scrammed', uses: 'scram|shut down|shutdown', flags: 'i' },
            { name: 'Names the NRC report', uses: 'NRC' },
            { name: 'Names the procedure as the cause', uses: 'procedure', flags: 'i' },
            { name: 'No blame', lacks: 'operator error|human error|careless|fault of', flags: 'i' },
          ],
          hints: [
            'Start with the time and the event: at 14:10 feedwater pump B tripped and the reactor scrammed automatically.',
            'Then: safety systems worked, the NRC was notified within 4 hours, the cause was a wrong setpoint in the procedure, and the fix.',
          ],
          solution: 'At 14:10 main feedwater pump B tripped, steam generator levels fell, and the reactor scrammed automatically from full power. All rods inserted, auxiliary feedwater started, and decay heat was removed to the condenser as designed. The NRC Operations Center was notified at 15:05, within the 4-hour limit. The pump tripped because its oil pressure switch had been set to an old value from the maintenance procedure. The procedure has been corrected, and other procedures are being checked for the same error.',
          review: 'The professor looks for: times, what the safety systems did, the NRC notice, a cause that is a process, and the fix. Any line that blames a person is the thing to cut.',
          after: 'That summary could go to the NRC, the plant staff or the public. That is the test of a good one.',
        },
      },
      {
        note: {
          prompt: 'Write the five whys for one problem you had this month. Where did they lead: to a person, or to something you can fix?',
          example: 'Late to work → missed the bus → left late → could not find keys → no fixed place for keys. Fix: a hook by the door.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit 3. Next unit is yours: one real project, from a plan to something you can show.' },
    ],
    recap: [
      'After an automatic scram while critical, U.S. plants call the NRC within 4 hours (10 CFR 50.72) and file an LER within 60 days.',
      'Every problem goes into a condition report and the corrective action program.',
      'A root cause ends at something you can fix, like a procedure, not at a person to blame.',
      'Unplanned scrams per 7,000 critical hours: green at 3.0 or fewer. All indicators are public.',
    ],
    words: [
      { term: '10 CFR 50.72', means: 'the U.S. rule for prompt phone reports of plant events to the NRC' },
      { term: 'Licensee Event Report', means: 'the written report to the NRC on an event, due within 60 days' },
      { term: 'condition report', means: 'a record anyone at a plant writes when they see a problem' },
      { term: 'corrective action program', means: 'the plant’s system for finding, fixing and tracking problems' },
      { term: 'root cause', means: 'the basic reason a problem happened, which, if fixed, stops it coming back' },
      { term: 'performance indicator', means: 'a number the NRC tracks for each plant, with color thresholds' },
    ],
    homework: {
      deed: 'Read a real NRC event report and write the root-cause questions for it',
      how: '1. Open the NRC’s event notification reports (link) and find a recent report of a reactor scram at a power plant. 2. Read it and note the plant, the date, the time, and the rule it was reported under, such as 50.72(b)(2)(iv)(B). 3. On one page, write in plain words what happened and what the plant did. 4. Write five “why” questions you would ask to find the root cause. You do not know the answers; good questions are the deliverable.',
      link: 'https://www.nrc.gov/reading-rm/doc-collections/event-status/event/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nuc303-13',
    title: 'Your project: plan a nuclear plant profile',
    minutes: 13,
    goals: [
      'Pick one real U.S. reactor unit and a question your profile will answer',
      'List the data, the sources and the calculations you will need',
      'Make a first estimate to check your real numbers against later',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you build a profile of one real U.S. nuclear unit, from public data, with your own calculations.',
        board: {
          title: 'NUC 303 · Lesson 13: Your project',
          lines: [
            'One real U.S. reactor unit, profiled in numbers',
            'Data: public NRC and EIA records',
            'Calculations: the tools of units 1 to 3',
            'Product: a two-page brief and a spreadsheet',
            'Lessons: plan it, do it, check it, show it',
          ],
        },
      },
      { say: 'It is the kind of brief an engineer, an NRC analyst or a utility planner writes. It shows you can find numbers, work them and say how sure you are.' },
      { say: 'Pick a plant: the nearest one, or one you are curious about. The NRC lists every operating power reactor, each with its own page.' },
      { say: 'Pick one unit, or a whole site, and say which. Mixing one unit’s power with a whole site’s output is the classic mistake in this project.' },
      {
        say: 'Then the question. It must be one your data can answer, and one a stranger could check.',
        board: {
          title: 'Your question',
          lines: [
            'Too big: “Is nuclear power good?”',
            'Good: “How well does Unit 2 run, and what does it leave behind?”',
            'Answered by: output, efficiency, waste heat, spent fuel',
            'Test: could someone check every number from your sources?',
          ],
        },
      },
      {
        check: {
          ask: 'Which question can your profile actually answer?',
          replies: [
            'Is nuclear power worth it for the country?',
            'How much electricity did this unit make last year, at what capacity factor?',
            'Will this plant ever have an accident?',
            'Should my town build a reactor?',
          ],
          right: 1,
          why: 'Only the second has numbers you can find and a friend could check. The others are big questions of policy or prediction that public data cannot settle.',
        },
      },
      {
        say: 'Now the data. A handful of numbers come from public records, and you compute the rest.',
        board: {
          title: 'The data, and where it comes from',
          lines: [
            'Reactor type, licensed thermal power (MWt): NRC page',
            'License expiry and oversight status: NRC',
            'Net generation last year (MWh): EIA',
            'Net summer capacity (MW): EIA',
            'Spent fuel storage method: NRC or the utility',
          ],
        },
      },
      { say: 'EIA is the U.S. Energy Information Administration. Its electricity data browser gives each plant’s monthly net generation, free.' },
      { say: 'Use the last full calendar year. A year still in progress, or a mix of two years, makes every number after it wrong.' },
      {
        say: 'And these are the calculations. Each one is a tool you already used in this class.',
        board: {
          title: 'The calculations',
          lines: [
            'Capacity factor (lesson 2)',
            'Efficiency and waste heat (lesson 2)',
            'Fuel discharged a year (lesson 8)',
            'Decay heat an hour and a day after a trip (lesson 6)',
            'Unplanned scram indicator, if the data are there (lesson 12)',
          ],
        },
      },
      { say: 'Before you look anything up, make an estimate. It is the number that tells you, later, whether something has gone wrong.' },
      {
        solve: {
          title: 'A first estimate for your plan',
          prompt: 'A unit of 3,400 MWt with a net capacity of 1,150 MWe runs at a 92% capacity factor. How many MWh of net electricity should it make in a 365-day year (8,760 hours)?',
          answer: 9268080,
          tolerance: 20000,
          unit: 'MWh',
          hints: [
            'Energy = capacity × hours × capacity factor.',
            '1,150 × 8,760 = 10,074,000 MWh at full power. Multiply by 0.92.',
          ],
          solution: 'Full-power energy = 1,150 MW × 8,760 h = 10,074,000 MWh. At a 92% capacity factor: 10,074,000 × 0.92 = 9,268,080 MWh, about 9.3 million MWh.',
          after: 'Write it at the top of your spreadsheet: “Estimate, before data.” You will need it in lesson 14.',
        },
      },
      {
        check: {
          ask: 'Why make an estimate before you collect the data?',
          replies: [
            'The EIA requires it',
            'So you can skip looking up the data',
            'It makes the spreadsheet faster',
            'It gives you a way to catch a wrong number or a units slip',
          ],
          right: 3,
          why: 'If the real number lands far from a sound estimate, either there is a mistake or a story, such as a long outage. Either way, you know to look.',
        },
      },
      { say: 'Keep it public and legal. Use only published data. Never go onto plant property uninvited or photograph its security. That is all you need.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to six sentences, name your plant and unit, state your question, name your sources (NRC and EIA), and say when you will finish.',
          starter: 'I will research a nuclear plant.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names the NRC as a source', uses: 'NRC' },
            { name: 'Names the EIA as a source', uses: 'EIA' },
            { name: 'Says it will find the capacity factor', uses: 'capacity factor', flags: 'i' },
            { name: 'Names a unit', uses: '\\bunit\\b', flags: 'i' },
          ],
          hints: [
            'Start with the plant and unit: “My project profiles Unit 2 of …”. Then the question.',
            'Then say where each number comes from, NRC and EIA, what you will build, and a real finish date.',
          ],
          solution: 'My project profiles Unit 2 of the Vogtle plant in Georgia. My question is how much electricity the unit made last year, at what capacity factor and efficiency, and how much waste heat and spent fuel it leaves behind. I will take the reactor type, licensed power and oversight status from the NRC, and net generation and capacity from the EIA. I will build the calculations in a spreadsheet and write a two-page brief. I will finish by the end of next week.',
          review: 'The professor looks for: one named unit, a question the data can answer, both sources, and a real finish date. “Research a nuclear plant” is the thing to sharpen.',
          after: 'A plan this clear is half the project. Put it on the first tab of your spreadsheet.',
        },
      },
      {
        note: {
          prompt: 'Write your plant, your unit and your one-line question in your notebook, with today’s date.',
          example: 'Vogtle Unit 2, Georgia. How well did it run last year, and what does it leave behind?',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan, done in real life. Next time: the data and the numbers.' },
    ],
    recap: [
      'The project: a two-page brief and a spreadsheet profiling one real U.S. reactor unit, from public NRC and EIA data.',
      'Pick one unit or a whole site, and say which. Pick a question the data can answer and a stranger could check.',
      'The calculations are ones you know: capacity factor, efficiency, waste heat, fuel discharged and decay heat.',
      'Make an estimate before you look anything up. It is your check on everything that follows.',
    ],
    words: [
      { term: 'EIA', means: 'the U.S. Energy Information Administration, which publishes energy data for free' },
      { term: 'net generation', means: 'the electricity a plant sends out, after what it uses itself' },
      { term: 'net summer capacity', means: 'the most a plant can send out on a hot summer day, in MW' },
      { term: 'unit', means: 'one reactor and its turbine at a plant; a site may have several' },
      { term: 'estimate', means: 'a careful first guess made from known numbers, before the data' },
    ],
    homework: {
      deed: 'Write your project plan: plant, unit, question, sources, finish date',
      how: '1. Use the NRC map (link) to choose a plant, and open its page. 2. Note the unit, its reactor type and its licensed thermal power in MWt. 3. Make a spreadsheet with a first tab for your plan (the three to six sentences from class) and your estimate. 4. On a second tab, make columns: quantity, value, units, source link, date found, and how sure (record, computed or assumed). 5. Save it in a project folder with today’s date.',
      link: 'https://www.nrc.gov/reactors/operating/map-power-reactors.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nuc303-14',
    title: 'Your project: gather the data and run the numbers',
    minutes: 14,
    goals: [
      'Collect your unit’s public data with a source for every number',
      'Build the calculations in a spreadsheet, with units in every row',
      'Compare your results with your estimate and explain any gap',
    ],
    steps: [
      {
        say: 'Today you do the work. Open your spreadsheet beside the NRC and EIA pages. Every number gets a row and a source.',
        board: {
          title: 'NUC 303 · Lesson 14: Do the work',
          lines: [
            'Find each number and record where it came from',
            'One row per number: value, units, source, date',
            'Calculations in their own rows, formulas visible',
            'Compare with your estimate from lesson 13',
          ],
        },
      },
      {
        say: 'Start with the NRC: the plant page for type, licensed power and license dates; the oversight page for its inspection status.',
        board: {
          title: 'Two sources, two tabs',
          lines: [
            'NRC plant page: type, licensed MWt, license dates',
            'NRC oversight page: findings and indicators',
            'EIA data browser: plant, then monthly net generation',
            'Save each link and the date you looked',
          ],
        },
      },
      { say: 'Then the EIA: net generation for each month of the last full year. Add the twelve months yourself. That sum is your annual MWh.' },
      { say: 'Watch the trap. EIA reports a plant, often with two or more units. Divide by the number of units only if they are the same size, and say so.' },
      {
        say: 'Lay the sheet out so anyone can follow it, and so a changed input flows through every result.',
        board: {
          title: 'Spreadsheet layout',
          lines: [
            'Inputs: value, units, source link, date found',
            'Formulas point to input cells, never to typed numbers',
            'Capacity factor = MWh ÷ (MW × hours in the year)',
            'Efficiency = MWe ÷ MWt; waste heat = MWt − MWe',
            'Fuel a year = MWt × 365 × CF ÷ burnup',
          ],
        },
      },
      {
        solve: {
          title: 'Capacity factor from real-looking data',
          prompt: 'A two-unit plant has a net summer capacity of 2,300 MW in all. EIA shows 18,900,000 MWh of net generation for the year (8,760 hours). What is the plant’s capacity factor, in percent?',
          answer: 93.8,
          tolerance: 0.15,
          unit: '%',
          hints: [
            'Full-power energy = 2,300 MW × 8,760 h.',
            '2,300 × 8,760 = 20,148,000 MWh. Divide 18,900,000 by that.',
          ],
          solution: 'Full-power energy = 2,300 × 8,760 = 20,148,000 MWh. Capacity factor = 18,900,000 ÷ 20,148,000 = 0.938, or 93.8%. That sits in the normal range for U.S. nuclear plants.',
          after: 'Plant output with plant capacity. Keep the two at the same level, always.',
        },
      },
      {
        check: {
          ask: 'Your sheet shows a capacity factor of 187%. What is the most likely cause?',
          replies: [
            'The plant ran extra hard that year',
            'A leap year',
            'One unit’s capacity was used with the whole plant’s output',
            'EIA reports gross output',
          ],
          right: 2,
          why: 'No plant runs at 187%. Twice the normal value points to two units’ output over one unit’s capacity. Match the levels, unit with unit or plant with plant.',
        },
      },
      { say: 'Leap years matter a little: they have 8,784 hours. Use the hours of the year your data cover.' },
      {
        check: {
          ask: 'EIA lists your two-unit plant, but your project is about Unit 1 alone. The units are the same size. What do you do?',
          replies: [
            'Use the plant total as if it were Unit 1',
            'Halve the plant’s output, and say in the brief that you did',
            'Leave the output out of the profile',
            'Double the plant’s capacity',
          ],
          right: 1,
          why: 'With equal units, half the plant output is a fair estimate of one unit. Say so, and label it computed, so a reader knows it is not a record for Unit 1 alone.',
        },
      },
      {
        lab: {
          title: 'Where the waste heat goes',
          intro: 'Come to the demonstration table. Marguerite has a working model of a cooling tower over a basin of warm water.',
          steps: [
            {
              do: 'Switch on the model’s fan and warm water',
              see: 'A white plume rises from the top. It is water droplets, not smoke. Most of the heat leaves as water evaporating, and only some as warm air.',
            },
            {
              do: 'Estimate the evaporation for a real unit',
              ask: 'A unit rejects 2,200 MW of waste heat. If all of it left by evaporation (about 2,400 kJ/kg), about how much water evaporates each second?',
              replies: ['About 9 kg', 'About 900 kg', 'About 90,000 kg'],
              right: 1,
              why: '2,200,000 kJ/s ÷ 2,400 kJ/kg is about 920 kg/s. Real towers lose a bit less, since some heat goes as warm air, but this is the right size.',
            },
            {
              do: 'Look at the basin',
              see: 'Fresh water flows in to replace what evaporated, and some is drained off so salts do not build up. Both flows are covered by the plant’s water permits.',
            },
            {
              do: 'Add it to your profile',
              ask: 'Which row belongs in your spreadsheet for this?',
              replies: [
                'Waste heat in MW, with its formula and units',
                'A photo of the tower',
                'The tower’s height only',
              ],
              right: 0,
              why: 'Waste heat = MWt − MWe is a number you can compute and a reader can check. Then a line on where it goes: a tower, a lake, a river or the sea.',
            },
          ],
          record: 'In your own words: where does your unit’s waste heat go, and how do you know?',
          after: 'Not every plant has towers. Many use a lake, a river or the sea. The NRC or the utility will say which.',
        },
      },
      { say: 'Now the fuel row. Your unit’s exact burnup is rarely public, so assume about 50,000 MWd/tU and label it as an assumption.' },
      {
        solve: {
          title: 'Fuel discharged by your unit',
          prompt: 'Using lesson 8: a unit of 3,626 MWt runs at a 94% capacity factor. Assume a burnup of 50,000 MWd/tU. About how many tonnes of uranium does it discharge a year?',
          answer: 24.9,
          tolerance: 0.2,
          unit: 'tonnes',
          hints: [
            'Energy a year = 3,626 × 365 × 0.94 megawatt-days.',
            'That is 1,244,000 MWd. Divide by 50,000.',
          ],
          solution: 'Energy = 3,626 × 365 × 0.94 = 1,244,082 MWd. Fuel = 1,244,082 ÷ 50,000 = 24.9 tonnes a year. That sits inside the 20 to 30 tonne range from lesson 8.',
          after: 'And it passes its sanity check. Write the check beside it.',
        },
      },
      { say: 'For the oversight row, the NRC page shows each unit’s inspection findings and indicators, colored green, white, yellow or red.' },
      { say: 'Then the decay heat rows: use your unit’s licensed MWt and the Way–Wigner formula from lesson 6, at one hour and at one day.' },
      {
        say: 'Mark every number by how you got it. A reader trusts a brief that says which is which.',
        board: {
          title: 'Label every number',
          lines: [
            'Record: copied from the NRC or EIA, with its link',
            'Computed: from your formulas',
            'Assumed: like burnup, with a reason',
            'Estimate: your lesson 13 guess, kept for comparison',
          ],
        },
      },
      { say: 'Then compare with your estimate. Within about 10% is good. Far off means a mistake, or a story worth telling, like a long outage.' },
      {
        explain: {
          ask: 'In your own words: why should your formulas point to input cells instead of numbers typed into them?',
          look: ['formula', 'input', 'change', 'check', 'error'],
          model: 'If a formula points to an input cell, changing or correcting the input updates every result, and a reader can see where each number came from. A typed number hides its source and stays wrong when an input is fixed.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is today’s work, done in real life on your unit. Next time: checking it all, and a reader.' },
    ],
    recap: [
      'Every number gets a row: value, units, source link and the date you found it.',
      'Keep levels matched: unit output with unit capacity, or plant with plant. A 187% capacity factor means they were mixed.',
      'Waste heat = MWt − MWe. Fuel a year = MWt × 365 × CF ÷ burnup, with burnup labeled as an assumption.',
      'Label each number as record, computed, assumed or estimate, and compare results with your first estimate.',
    ],
    words: [
      { term: 'Reactor Oversight Process', means: 'the NRC’s system of inspections and indicators for every operating plant' },
      { term: 'makeup water', means: 'fresh water added to a cooling system to replace what evaporates' },
      { term: 'blowdown', means: 'water drained from a cooling system so dissolved salts do not build up' },
      { term: 'assumption', means: 'a value you choose and label because the real one is not available' },
      { term: 'input cell', means: 'a spreadsheet cell that holds a source number, used by the formulas' },
    ],
    homework: {
      deed: 'Fill your plant spreadsheet with sourced data and every calculation',
      how: '1. From the NRC, enter your unit’s type, licensed MWt, license expiry and oversight status, each with its link. 2. From the EIA electricity data browser (link), enter the last full year’s twelve monthly net generation figures and the net summer capacity. 3. Add formula rows for capacity factor, efficiency, waste heat, fuel discharged a year and decay heat one hour and one day after a trip. 4. Label every row record, computed or assumed. 5. Compare with your lesson 13 estimate and write one line on any gap.',
      link: 'https://www.eia.gov/electricity/data/browser/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nuc303-15',
    title: 'Your project: check it, fix it and ask a reader',
    minutes: 13,
    goals: [
      'Check every result a second way or against a known range',
      'Find and fix errors in units, sources and formulas, and log each fix',
      'Draft the brief and revise it after a reader’s questions',
    ],
    steps: [
      {
        say: 'Engineers never trust their own first answer. Plants have a name for the cure: independent verification, a second person who checks the work.',
        board: {
          title: 'NUC 303 · Lesson 15: Check and improve',
          lines: [
            'Check each number a second way',
            'Compare with known ranges',
            'Fix it, and log what you fixed',
            'Draft the brief, then ask a reader',
          ],
        },
      },
      { say: 'You may not have a second engineer, so you check each result a second way. A different method that gives the same answer earns your trust.' },
      { say: 'Check in order: units first, then sources, then formulas, then the meaning. Most errors are caught in the first two.' },
      {
        say: 'First, the known ranges. Any number outside them needs a second look.',
        board: {
          title: 'Known ranges for a U.S. light-water unit',
          lines: [
            'Capacity factor: about 85 to 95% in a normal year',
            'Thermal efficiency: about 32 to 37%',
            'Licensed power: about 1,700 to 4,400 MWt per unit',
            'Spent fuel: about 20 to 30 tonnes a year for a large unit',
          ],
        },
      },
      { say: 'A number outside a range is not always wrong. A long refueling outage drops a capacity factor. But it must be explained, not just reported.' },
      {
        solve: {
          title: 'Fix the efficiency',
          prompt: 'Your sheet says a unit of 3,411 MWt has a net summer capacity of 1,140 MW, and its efficiency cell shows 3.3%. Work it correctly. What is the efficiency, in percent?',
          answer: 33.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Efficiency = MWe ÷ MWt.',
            '1,140 ÷ 3,411 = 0.334. Times 100 for percent.',
          ],
          solution: 'Efficiency = 1,140 ÷ 3,411 = 0.334 = 33.4%. The sheet was off by a factor of ten, likely a mistyped input such as 34,110 MWt, or a stray ÷ 10.',
          after: 'Now find the cell that caused it. Fixing the answer is not enough; fix the cause.',
        },
      },
      {
        check: {
          ask: 'Efficiency came out 3.3% instead of 33%. Where is the error most likely?',
          replies: [
            'The plant is very inefficient',
            'A slipped factor of ten in one input or formula',
            'The EIA rounds its numbers',
            'Leap-year hours',
          ],
          right: 1,
          why: 'No power plant runs at 3%. A clean factor of ten points to a typed digit or a stray ÷ 10. Leap years and rounding change numbers by a percent or less.',
        },
      },
      { say: 'Next, a second check on the capacity factor. The NRC publishes a daily power reactor status report, with each unit’s percent power.' },
      { say: 'Scan it for your year. If it shows a refueling outage of about five weeks, a capacity factor near 90% makes sense.' },
      {
        solve: {
          title: 'Does the outage explain it?',
          prompt: 'A unit ran at full power all year except one 35-day refueling outage at zero power. Ignoring small dips, what capacity factor would you expect, in percent? (Use 365 days.)',
          answer: 90.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'It ran 365 − 35 = 330 days at full power.',
            '330 ÷ 365 = 0.904.',
          ],
          solution: 'Days at full power = 365 − 35 = 330. Capacity factor ≈ 330 ÷ 365 = 0.904, or 90.4%. If your EIA-based number is close to that, both checks agree.',
          after: 'Two methods, one answer. That is the feeling of a number you can defend.',
        },
      },
      {
        say: 'Keep a fix log. It is part of your work, and it shows a reader you checked.',
        board: {
          title: 'The fix log',
          lines: [
            'Date · what was wrong · how you found it · what changed',
            'Example: CF 187% · plant MWh over unit MW · fixed',
            'Wrong numbers go in the log, never in the brief',
          ],
        },
      },
      { say: 'Last, open every link again. A dead link or the wrong unit’s page is an easy error to catch, and an embarrassing one to miss.' },
      {
        say: 'Now draft the brief, two pages at most, in this shape.',
        board: {
          title: 'The brief’s shape',
          lines: [
            'Top: plant, unit, type, location, licensed until (year)',
            'A table: each number, its units, how sure',
            'Three findings in plain words',
            'Sources with links and dates',
          ],
        },
      },
      { say: 'Then find a reader: a friend, a relative, a classmate. Ask for the first thing that confused them. Do not explain it aloud; fix the page.' },
      {
        check: {
          ask: 'Your reader asks, “What does capacity factor mean?” What is the best fix?',
          replies: [
            'Tell them to look it up',
            'Delete the capacity factor',
            'Add more decimal places',
            'Add a one-line plain definition where it first appears',
          ],
          right: 3,
          why: 'The brief must stand without you. A short definition at first use fixes it for every future reader, not just this one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a number be outside its usual range and still be right, and what must you do then?',
          look: ['range', 'outage', 'explain', 'check', 'source'],
          model: 'A real event can push a number outside its range, like a long outage lowering the capacity factor. Then you confirm it a second way, such as the NRC status reports, and say in the brief why it is unusual.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the checking, the fixes and the reader. Next time: the finished brief, and how to talk about it.' },
    ],
    recap: [
      'Check every result a second way or against a known range, such as 85 to 95% for a capacity factor.',
      'An unusual number needs a reason. NRC daily status reports can confirm an outage behind a low capacity factor.',
      'Keep a fix log: what was wrong, how found, what changed. Wrong numbers stay in the log, not in the brief.',
      'Draft two pages, then let a reader find what confuses them, and fix the page, not the reader.',
    ],
    words: [
      { term: 'independent verification', means: 'a check of work by a second person or a second method' },
      { term: 'known range', means: 'the span of values a quantity usually has, used to catch errors' },
      { term: 'fix log', means: 'a record of each error found, how it was found and what was changed' },
      { term: 'power reactor status report', means: 'the NRC’s daily list of each unit’s percent power' },
      { term: 'refueling outage', means: 'a planned shutdown, usually every 18 to 24 months, to replace fuel' },
    ],
    homework: {
      deed: 'Check your plant profile, keep a fix log, draft the brief and get a reader',
      how: '1. Check each result against the known ranges from class, and check the capacity factor a second way with the NRC’s daily power reactor status reports. 2. Fix every error you find, and record each in a fix log tab. 3. Draft the two-page brief in a document. 4. Give it to one reader and write down their first question. 5. Revise the brief to answer it on the page, and save both versions.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nuc303-16',
    title: 'Your project: finish, show and what comes next',
    minutes: 13,
    goals: [
      'Finish the two-page brief and show it to one person',
      'Describe the project in a résumé line and an interview answer',
      'Choose one next step toward work in nuclear engineering',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the brief, show it, and learn to talk about it the way employers listen.',
        board: {
          title: 'NUC 303 · Lesson 16: Finish and show',
          lines: [
            'Finish: the final pass on the brief',
            'Show: to one real person',
            'Name it: a résumé line and an interview story',
            'Next: where this work leads',
          ],
        },
      },
      {
        say: 'The final pass. Read the whole brief aloud, slowly. Your ear catches what your eye skips.',
        board: {
          title: 'The final pass',
          lines: [
            'Read it aloud, start to end',
            'Units on every number; a source for every fact',
            'Assumptions labeled; no claim bigger than the data',
            'One page of numbers, one page of meaning',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft says “the plant is completely safe.” What is the better line?',
          replies: [
            'The plant is totally safe forever',
            'Nuclear is safer than everything else',
            'All its NRC performance indicators were green last quarter',
            'No problem can ever happen there',
          ],
          right: 2,
          why: 'It is a checkable fact, with a date and a source. “Completely safe” claims more than any data can show, and a careful reader stops trusting the rest.',
        },
      },
      { say: 'Add one line a general reader can feel. Megawatt-hours mean little to most people; homes powered mean a lot.' },
      {
        solve: {
          title: 'How many homes?',
          prompt: 'Your unit made 9,300,000 MWh of net electricity last year. An average U.S. home uses about 10,800 kWh a year. About how many homes’ worth of electricity is that?',
          answer: 861111,
          tolerance: 5000,
          unit: 'homes',
          hints: [
            'Turn MWh into kWh first: 9,300,000 × 1,000 = 9,300,000,000 kWh.',
            'Divide by 10,800 kWh per home.',
          ],
          solution: '9,300,000 MWh = 9.3 × 10⁹ kWh. Homes = 9.3 × 10⁹ ÷ 10,800 = about 861,000 homes. In the brief, round it: “enough for about 860,000 average U.S. homes.”',
          after: 'Round it in the brief. Six figures would claim more precision than the average home number has.',
        },
      },
      { say: 'Then show it. Send it to someone who might care: a teacher, a relative who lives near the plant, a club, or your own portfolio page.' },
      { say: 'Keep the brief, the spreadsheet and the fix log together in one folder. That folder is your portfolio piece, and the proof of the work.' },
      {
        say: 'Now name it on a résumé. A good line is a verb, what you did, a number and the tools.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + a number + the tools',
            '“Profiled a 3,400 MWt U.S. reactor unit from NRC and',
            'EIA data; built a spreadsheet model of output,',
            'efficiency and spent fuel, checked two ways”',
            'Keep it true: say it was a class project if asked',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you did, one mistake you caught and fixed, and the result. About two minutes.' },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write your answer to “Tell me about a technical project you did,” in four to seven sentences: the question, what you did, one mistake you caught, and the result.',
          starter: 'I did a project on nuclear. It was good.',
          tests: [
            { name: 'Between 4 and 7 sentences', sentences: [4, 7] },
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Names a source', uses: 'NRC|EIA' },
            { name: 'Tells a mistake you caught', uses: 'caught|found|noticed|fixed', flags: 'i' },
            { name: 'Gives a real result', uses: 'capacity factor|efficiency|MWt|MWh|tonnes', flags: 'i' },
            { name: 'No claims bigger than the data', lacks: 'completely safe|perfect|totally', flags: 'i' },
          ],
          hints: [
            'Start with the question: “I wanted to know how well one U.S. reactor unit runs and what it leaves behind.”',
            'Then the sources and the spreadsheet, the 187% capacity factor you caught, and the result in numbers.',
          ],
          solution: 'In my nuclear systems class I profiled one U.S. reactor unit, to find how well it runs and what it leaves behind. I gathered its licensed power from the NRC and a year of net generation from the EIA, and built a spreadsheet that computed capacity factor, efficiency, waste heat and spent fuel. My first capacity factor came out at 187%, and I caught that I had divided the whole plant’s output by one unit’s capacity. After fixing it, the unit ran at 93% with about 34% efficiency and roughly 25 tonnes of spent fuel a year. I checked the capacity factor a second way against the NRC’s daily status reports, and the two agreed.',
          review: 'The professor looks for: a clear question, real sources, a mistake caught and fixed, and results in numbers. “It was good” is the thing to replace.',
          after: 'Interviewers remember the mistake you caught more than the answer you got. It shows how you work.',
        },
      },
      { say: 'Where does this lead? U.S. plants hire engineers, operators, and chemistry and radiation protection technicians. The NRC hires inspectors too.' },
      {
        say: 'Here are real next steps. Most are free or cheap for students.',
        board: {
          title: 'Next steps',
          lines: [
            'Join the American Nuclear Society as a student member',
            'Read NRC event reports and inspection findings each month',
            'Take the FE exam, the first step to a PE license',
            'Look at NRC and utility internships and entry jobs',
            'Later: an NRC operator license, after plant training',
          ],
        },
      },
      { say: 'Licensing for engineers differs by state, so check your state board for the PE rules. Pick one step and put a date on it.' },
      { say: 'Whatever you choose, keep the habits from this project: a source for every number, a second check, and an honest label on every guess.' },
      {
        check: {
          ask: 'An interviewer asks something about your unit you cannot answer. What is the best reply?',
          replies: [
            'Make up a likely number',
            'Say you do not know, and how you would find out',
            'Change the subject',
            'Say it was not part of the assignment',
          ],
          right: 1,
          why: 'In nuclear work, saying “I don’t know, and here is how I would find out” is a strength. A made-up number is the one thing a safety culture cannot use.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did this project teach you about working with numbers you did not measure yourself?',
          look: ['source', 'check', 'assumption', 'range', 'estimate'],
          model: 'Every number needs a source and a label, and I cannot trust one until I have checked it a second way or against a known range. Assumptions must be said out loud, and an estimate made first is how I catch my own mistakes.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes NUC 303 and the nuclear series: the nucleus, the chain, the plant and its people. Safety is the first lesson and the last. Well done.' },
    ],
    recap: [
      'The final pass: units on every number, a source for every fact, assumptions labeled, no claim bigger than the data.',
      'Put the brief, the spreadsheet and the fix log in one folder: that is your portfolio piece.',
      'A résumé line is a verb, what you did, a number and the tools. An interview answer adds the mistake you caught.',
      'Next steps: ANS student membership, NRC reports, the FE exam, and internships. Check your state for PE rules.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show an employer' },
      { term: 'résumé line', means: 'one line describing a piece of work: a verb, what, a number and the tools' },
      { term: 'ANS', means: 'the American Nuclear Society, the U.S. professional society for nuclear science and engineering' },
      { term: 'FE exam', means: 'Fundamentals of Engineering, the first exam toward a professional engineer license' },
      { term: 'safety culture', means: 'a workplace habit of raising problems and never guessing on safety' },
    ],
    homework: {
      deed: 'Finish your plant brief, show it to one person and write a résumé line',
      how: '1. Do the final pass on your brief: read it aloud and fix units, sources, labels and claims. 2. Add the homes-powered line. 3. Export it as a PDF and put it in your project folder with the spreadsheet and fix log. 4. Send it to one person and ask for one comment. 5. Write your résumé line and your interview answer, and add them to your résumé file. 6. Write down one next step with a date.',
      link: 'https://www.ans.org/',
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
    replies: ['33%', '27%', '90%', '45%'],
    right: 0,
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
  {
    ask: 'At the hot spot of a core, the critical heat flux is 2.4 MW/m² and the actual heat flux is 1.6 MW/m². What is the DNB ratio?',
    replies: ['0.67', '2.4', '1.5', '4.0'],
    right: 2,
    why: 'DNBR = critical heat flux ÷ actual heat flux = 2.4 ÷ 1.6 = 1.5. That is above a typical limit of 1.2 to 1.3, so the margin holds.',
  },
  {
    ask: 'In the Way–Wigner decay heat formula, P/P₀ = 0.066 [t^−0.2 − (t + T)^−0.2], what unit must the times be in?',
    replies: ['Hours', 'Seconds', 'Days', 'Minutes'],
    right: 1,
    why: 'The formula was fitted with time in seconds. Putting in hours or days gives a decay heat far too large, as if only seconds had passed.',
  },
  {
    ask: 'Two cooling trains each fail 0.01 of the time on demand, and the common-cause beta factor is 0.1. About what is the system’s chance of failure?',
    replies: ['0.0001', '0.02', '0.01', '0.0011'],
    right: 3,
    why: 'Independent: 0.01 × 0.01 = 0.0001. Common cause: 0.1 × 0.01 = 0.001. Total ≈ 0.0011. The common-cause term is ten times the independent one.',
  },
  {
    ask: 'A 3,000 MWt unit runs all year at a 100% capacity factor, and its fuel reaches 50,000 MWd/tU. About how much uranium does it discharge a year?',
    replies: ['About 22 tonnes', 'About 2.2 tonnes', 'About 220 tonnes', 'About 55 tonnes'],
    right: 0,
    why: '3,000 × 365 = 1,095,000 MWd a year. 1,095,000 ÷ 50,000 = 21.9 tonnes, inside the 20 to 30 tonnes a large U.S. unit discharges.',
  },
  {
    ask: 'In a plant’s technical specifications, what is a completion time?',
    replies: [
      'How long a refueling outage takes',
      'How long a shift lasts',
      'How long the plant has to finish a required action before the next one, such as shutdown',
      'How long a spent fuel pool takes to boil',
    ],
    right: 2,
    why: 'When an LCO is not met, each required action has a completion time. If the action is not done in time, the specs move on to the next action, often a shutdown.',
  },
  {
    ask: 'A plant’s feedwater venturi is fouled and reads high. What happens to the plant?',
    replies: [
      'It runs above its licensed power',
      'Nothing, since the venturi is not used for power',
      'Its core outlet water boils',
      'It computes too much power, so it runs a little below its license',
    ],
    right: 3,
    why: 'Too high a flow reading gives too high a computed power, so the plant holds back. Safe, but it loses output, which is why plants added ultrasonic flow meters.',
  },
  {
    ask: 'Why do PWR operators lower the boron in the coolant as a fuel cycle goes on?',
    replies: [
      'To raise the water’s pH',
      'To keep the reactor critical as the fuel is used up',
      'To cool the core faster',
      'To make the water conduct electricity',
    ],
    right: 1,
    why: 'Boron absorbs neutrons. As the fuel burns up it gives fewer spare neutrons, so the boron is lowered, by feed and bleed, to keep the chain steady.',
  },
  {
    ask: 'A U.S. reactor scrams automatically while critical. How soon must the NRC Operations Center be notified?',
    replies: ['Within 4 hours', 'Within 60 days', 'Within 1 week', 'Within 24 hours'],
    right: 0,
    why: 'Under 10 CFR 50.72 an automatic scram while critical is a 4-hour report. A written Licensee Event Report follows within 60 days.',
  },
  {
    ask: 'A five-whys analysis stops at “the mechanic made a mistake.” Why is that usually not the root cause?',
    replies: [
      'Mechanics never make mistakes',
      'The NRC forbids naming people',
      'Five whys must always end at the fifth question',
      'It does not reach something you can fix, such as a procedure or a check',
    ],
    right: 3,
    why: 'People make mistakes for reasons: a wrong procedure, a missing check, poor training. Fixing that reason protects every future crew; blame fixes nothing.',
  },
  {
    ask: 'A student’s plant profile shows a capacity factor of 187%. What is the most likely cause?',
    replies: [
      'The plant ran very hard that year',
      'The year was a leap year',
      'The whole plant’s output was divided by one unit’s capacity',
      'The EIA reports gross output',
    ],
    right: 2,
    why: 'No plant runs above 100%. A number near twice normal points to two units’ output over one unit’s capacity. Keep the levels matched.',
  },
];
