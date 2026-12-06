// ENRG 301 — Power Generation & Energy Conversion. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Sixteen lessons in four units, and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'enrg301-1',
    title: 'Steam power plants and the Rankine cycle',
    minutes: 13,
    goals: [
      'Name the four devices of a steam plant and what each does to the water',
      'Find the net work, the heat added and the efficiency of an ideal Rankine cycle',
      'Say which changes raise a steam plant’s efficiency, and why',
    ],
    steps: [
      {
        say: 'Welcome to the Torque Room. Most of the world’s electricity still comes from a turbine spun by steam. Today we find out how efficient that can be.',
        board: {
          title: 'Steam Plants & the Rankine Cycle',
          lines: [
            'Four devices: pump, boiler, turbine, condenser',
            'Each state has an enthalpy from the steam tables',
            'Efficiency = net work ÷ heat added',
            'What raises it, and why real plants fall short',
          ],
        },
      },
      { say: 'Think of a steam plant as a loop. The same water goes round: pumped to pressure, boiled, expanded through a turbine, condensed back to liquid.' },
      {
        say: 'Four devices, four processes. Number the states 1 to 4 and write each one beside its device. Each state will have an enthalpy.',
        board: {
          title: 'The ideal Rankine cycle',
          lines: [
            '1→2 Pump: raise the liquid’s pressure (isentropic)',
            '2→3 Boiler: add heat at constant pressure → hot steam',
            '3→4 Turbine: steam expands and makes work (isentropic)',
            '4→1 Condenser: reject heat at constant pressure → liquid',
          ],
        },
      },
      {
        say: 'From the first law for steady flow, per kilogram of steam, each device is just a difference of enthalpies. Copy these down.',
        board: {
          title: 'Energy per kilogram of steam',
          lines: [
            'Turbine work: w_t = h3 − h4',
            'Pump work: w_p = h2 − h1  (= v × ΔP for a liquid)',
            'Heat added in the boiler: q_in = h3 − h2',
            'Heat rejected in the condenser: q_out = h4 − h1',
            'Efficiency: η = (w_t − w_p) ÷ q_in',
          ],
        },
      },
      { say: 'Why a pump, not a compressor? The water is a liquid there. Raising a liquid’s pressure takes very little work. Squeezing steam would take far more.' },
      {
        check: {
          ask: 'A turbine makes 1,000 kJ/kg, the pump takes 20 kJ/kg, and the boiler adds 2,400 kJ/kg. What is the cycle efficiency?',
          replies: ['41.7%', '40.8%', '98%', '2.4%'],
          right: 1,
          why: 'Net work = 1,000 − 20 = 980 kJ/kg. 980 ÷ 2,400 = 0.408. The 41.7% answer forgets that the pump takes some work.',
        },
      },
      {
        say: 'Now a real case from the steam tables: boiler at 15 megapascals and 600 degrees Celsius, condenser at 10 kilopascals.',
        board: {
          title: 'Example: 15 MPa, 600 °C, 10 kPa',
          lines: [
            'h1 = 191.8 kJ/kg (liquid at 10 kPa), v1 = 0.00101 m³/kg',
            'Pump: 0.00101 × 14,990 = 15.1 kJ/kg, so h2 ≈ 207',
            'State 3: h3 = 3583.1, s3 = 6.6796',
            'State 4: s4 = s3 → quality x = 0.804 → h4 = 2115',
            'Turbine 1468, pump 15, heat in 3376 → η = 43%',
          ],
        },
      },
      { say: 'Look at state 4. After the turbine the steam is 80 percent vapor by mass. An ideal turbine holds entropy constant, and that is how we found the mix.' },
      { say: 'Net work is 1,453 kilojoules per kilogram. Heat added is 3,376. Divide: 43 percent. The pump took only about one percent of the turbine’s work.' },
      {
        check: {
          ask: 'Which change would lower the efficiency of an ideal Rankine plant?',
          replies: ['Raising the boiler pressure', 'Making the steam hotter', 'Raising the condenser pressure', 'Reheating the steam once'],
          right: 2,
          why: 'Efficiency rises with the average temperature of heat added and falls with the average temperature of heat rejected. A higher condenser pressure means hotter rejection.',
        },
      },
      {
        say: 'So the recipe is: add heat hot, reject it cold. Engineers push on both ends, and each end has a limit.',
        board: {
          title: 'What raises efficiency',
          lines: [
            'Higher boiler pressure and temperature (limit: metal strength)',
            'Lower condenser pressure (limit: cooling water temperature)',
            'A 10 kPa condenser means water at about 46 °C',
            'Reheat: expand, heat again, expand more',
            'Real plants lose more: roughly 35–45% for good ones',
          ],
        },
      },
      { say: 'Our exhaust was only 80 percent dry. Wet steam erodes fast blades, so engineers want 85 to 90 percent. That is where reheat comes in.' },
      { pause: 'Any questions so far? The steam tables take practice, and it is much easier to ask now than to guess later.' },
      {
        lab: {
          title: 'The whole loop on a bench',
          at: 2,
          intro: 'Come over to the turbine bench. Dev has the little boiler up to pressure, and the whole Rankine loop is laid out in front of you.',
          steps: [
            {
              do: 'Open the steam valve to the turbine',
              see: 'The shaft spins up with a whine. Steam streams out of the exhaust and condenses on a cold plate, and the lamp on the small generator glows.',
            },
            {
              do: 'Feel the pipe before and after the turbine',
              ask: 'The inlet pipe is too hot to touch, but the exhaust pipe is only warm. Where did the energy go?',
              replies: ['It was destroyed', 'Into the shaft as work', 'Into the pipe wall'],
              right: 1,
              why: 'Energy is conserved. The steam’s enthalpy drops across the turbine, h3 − h4, and that difference leaves as shaft work, minus small losses.',
            },
            {
              do: 'Watch the small feed pump return water to the boiler',
              ask: 'The pump’s motor is tiny and the turbine is much larger. Why?',
              replies: ['Liquid water needs little work to pressurize', 'The pump runs more slowly', 'The pump is badly designed'],
              right: 0,
              why: 'Pumping a liquid takes work w = v × ΔP, and a liquid’s specific volume is small. For a steam plant it is about one percent of the turbine’s output.',
            },
            {
              do: 'Pack ice around the condenser plate',
              ask: 'A colder condenser lowers the exhaust pressure. What happens to the turbine’s speed?',
              replies: ['It rises: a bigger pressure drop gives more work', 'It falls', 'It stays the same'],
              right: 0,
              why: 'A lower back pressure means a bigger enthalpy drop across the turbine, so more work from the same steam. That is why plants sit by cold water.',
            },
          ],
          record: 'In your own words: what does each of the four devices do to the water?',
          after: 'That is the Rankine cycle, small enough to hold in your hands. The big plant works exactly the same way.',
        },
      },
      { say: 'Now a plain plant, lower pressure and temperature, so you can see why we push them higher. Use the table values I give you.' },
      {
        solve: {
          title: 'A simple steam plant',
          prompt: 'A plant has its boiler at 3 MPa and 350 °C and its condenser at 75 kPa. From the steam tables: h1 = 384, h2 = 387, h3 = 3116 and h4 = 2403, all in kJ/kg. What is the cycle efficiency, in percent?',
          answer: 26,
          tolerance: 0.5,
          unit: '%',
          accept: ['0.26', '0.260'],
          hints: [
            'Net work is turbine work minus pump work: (h3 − h4) − (h2 − h1).',
            'Heat added is h3 − h2 = 2729. Net work is 713 − 3 = 710.',
          ],
          solution: 'Turbine: h3 − h4 = 3116 − 2403 = 713. Pump: h2 − h1 = 387 − 384 = 3. Net = 710 kJ/kg. Heat in: h3 − h2 = 3116 − 387 = 2729. η = 710 ÷ 2729 = 0.26, or 26%.',
          after: 'Twenty-six percent, against 43 percent. Hotter, higher-pressure steam and a colder condenser are worth the steel.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name the four devices of the Rankine cycle and what each does to the water.',
          example: 'The pump raises the pressure of liquid, the boiler adds heat to make steam, the turbine expands the steam to make work, and the condenser turns it back to liquid.',
        },
      },
      { say: 'Next time we leave water behind and burn gas directly in a turbine. Keep this lesson in mind: a pump that takes one percent is a luxury.' },
    ],
    recap: [
      'A Rankine plant pumps liquid, boils it, expands the steam through a turbine and condenses it. The same water goes round and round.',
      'Each device is a difference of enthalpies: turbine h3 − h4, pump h2 − h1, boiler h3 − h2. Efficiency is net work over heat added.',
      'Adding heat hotter and rejecting it colder raises efficiency: higher boiler pressure and temperature, a lower condenser pressure, and reheat.',
      'The pump takes only about one percent of the turbine’s work because it handles a liquid.',
    ],
    words: [
      { term: 'Rankine cycle', means: 'the basic steam power cycle: pump, boiler, turbine, condenser' },
      { term: 'enthalpy', means: 'the energy a kilogram of fluid carries per unit of flow, read from tables (kJ/kg)' },
      { term: 'isentropic', means: 'at constant entropy: the ideal, loss-free version of a pump or turbine' },
      { term: 'quality', means: 'the fraction of a liquid-vapor mixture that is vapor, by mass' },
      { term: 'condenser', means: 'the heat exchanger where exhaust steam turns back to liquid water' },
      { term: 'reheat', means: 'sending partly expanded steam back to the boiler to be heated again before more expansion' },
    ],
    homework: {
      deed: 'Look up how your own electricity is made',
      how: 'Open the EPA’s Power Profiler and enter your ZIP code. Write down your region’s top three fuels. Then pick the type that uses a steam turbine and estimate its efficiency: if a plant’s heat rate is 10,000 Btu per kWh, its efficiency is 3,412 ÷ 10,000, about 34 percent.',
      link: 'https://www.epa.gov/egrid/power-profiler',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'enrg301-2',
    title: 'Gas turbines and combined cycle',
    minutes: 13,
    goals: [
      'Find the ideal efficiency of a gas turbine from its pressure ratio',
      'Explain why a gas turbine wastes so much heat and a steam cycle can use it',
      'Estimate the efficiency of a combined-cycle plant',
    ],
    steps: [
      {
        say: 'Last time, steam. Today, hot gas. A gas turbine is a relative of the jet engine, bolted to the ground and spinning a generator.',
        board: {
          title: 'Gas Turbines & Combined Cycle',
          lines: [
            'The Brayton cycle: compress, burn, expand',
            'Pressure ratio sets the ideal efficiency',
            'Why a simple gas turbine wastes so much heat',
            'Stack two cycles for 55–60%',
          ],
        },
      },
      { say: 'Air comes in. A compressor squeezes it. Fuel burns in the combustor, and the hot gas spins the turbine. No boiler, no condenser: an open loop.' },
      {
        say: 'We model it as air going round a cycle. The one number that sets the ideal efficiency is the pressure ratio, r.',
        board: {
          title: 'The Brayton cycle',
          lines: [
            '1→2 Compressor: air to high pressure',
            '2→3 Combustor: burn fuel at constant pressure',
            '3→4 Turbine: hot gas expands and makes work',
            '4→1 Exhaust: the gas leaves hot (an open loop)',
            'Ideal: η = 1 − 1 ÷ r^((k−1)/k), r = P2 ÷ P1, k = 1.4',
          ],
        },
      },
      {
        say: 'Work one by hand. Pressure ratio 8 is a mid-size machine. Copy every step.',
        board: {
          title: 'Example: pressure ratio 8',
          lines: [
            '(k − 1) ÷ k = 0.4 ÷ 1.4 = 0.2857',
            '8^0.2857 = 1.811',
            'η = 1 − 1 ÷ 1.811 = 1 − 0.552 = 0.448',
            'About 45% ideal',
            'r = 16 gives about 55%; r = 4 gives about 33%',
          ],
        },
      },
      {
        check: {
          ask: 'A designer raises an ideal Brayton cycle’s pressure ratio from 8 to 16, same gas. What happens to its ideal efficiency?',
          replies: ['It rises, from about 45% to about 55%', 'It falls', 'Nothing: only the temperature matters', 'It doubles'],
          right: 0,
          why: 'Efficiency is 1 − 1 ÷ r^0.2857, which climbs with r. r = 16 gives 1 − 1 ÷ 2.208 = 0.547. It does not double, because it can never reach 100%.',
        },
      },
      { say: 'Higher ratio is better, but the limit is the turbine inlet temperature. Compressing more heats the air, and the blades can only survive so much.' },
      { say: 'Here is the catch. The compressor eats half or more of the turbine’s work. A steam plant’s pump took one percent. That share is the back work ratio.' },
      { say: 'Real simple-cycle machines turn roughly 35 to 40 percent of the fuel into electricity. The rest leaves as exhaust, often above 500 degrees Celsius.' },
      {
        check: {
          ask: 'A gas turbine’s turbine makes 100 units of work and its compressor takes 55. What is the net work?',
          replies: ['155 units', '55 units', '100 units', '45 units'],
          right: 3,
          why: 'Net work is turbine work minus compressor work: 100 − 55 = 45. A large back work ratio means most of what the turbine makes just feeds the compressor.',
        },
      },
      { say: 'Now the good idea. That hot exhaust can boil water. Run it through a heat recovery steam generator, a tunnel of tubes, and feed a steam plant.' },
      {
        say: 'Follow 100 units of fuel energy through the whole plant.',
        board: {
          title: 'Combined cycle: an example',
          lines: [
            'Fuel in: 100 units',
            'Gas turbine: 40 units of electricity',
            'Exhaust: 60 units. The steam side captures about 50',
            'Steam turbine: 34% of 50 = 17 units',
            'Total: 40 + 17 = 57 units per 100 → 57%',
          ],
        },
      },
      { say: 'Two cycles, each doing what it does best. The gas turbine takes the very hot end of the temperature range, and the steam cycle takes the leftover.' },
      { say: 'The best modern combined-cycle plants report about 60 percent. Simple-cycle peakers cost less to build but waste more of the fuel.' },
      { pause: 'Any questions so far? Efficiency numbers can seem to come from nowhere, so ask if a step was unclear.' },
      {
        lab: {
          title: 'Waste heat spins a turbine',
          at: 2,
          intro: 'Come over to the turbine bench. Dev has a heat gun standing in for a gas turbine’s exhaust. Let us see what that heat can still do.',
          steps: [
            {
              do: 'Switch on the heat gun and hold a thermometer in the stream',
              see: 'The display climbs to about 500 °C. A gas turbine blows exhaust like this up its stack all day, only on a vastly bigger scale.',
            },
            {
              do: 'Ask where the fuel energy went',
              ask: 'In a simple-cycle gas turbine, about how much of the fuel energy leaves as hot exhaust?',
              replies: ['About 10 percent', 'About 60 percent', 'About 90 percent'],
              right: 1,
              why: 'Only 35 to 40 percent becomes electricity. Most of the remainder leaves as hot exhaust, with a small share lost to the casing and bearings.',
            },
            {
              do: 'Aim the gun at the coil of the small boiler',
              see: 'The water in the coil boils within a minute. Steam hisses along the pipe toward the turbine bench.',
            },
            {
              do: 'Open the steam valve',
              see: 'The little turbine spins up and the generator lamp lights. The same heat as before is now doing a second job.',
            },
            {
              do: 'Think about the fuel burned',
              ask: 'Running the steam turbine burned no extra fuel. What happened to the plant’s overall efficiency?',
              replies: ['It rose: more output from the same fuel', 'It fell', 'It stayed the same'],
              right: 0,
              why: 'The fuel input did not change, but the output grew by the steam turbine’s share. More electricity from the same fuel is a higher efficiency.',
            },
          ],
          record: 'In your own words: why does it make sense to put a steam plant behind a gas turbine?',
          after: 'That is combined cycle. The second turbine costs no extra fuel, only the equipment to catch the heat.',
        },
      },
      {
        solve: {
          title: 'A gas turbine’s ideal efficiency',
          prompt: 'An ideal gas turbine has a pressure ratio of 10 and k = 1.4. What is its ideal efficiency, in percent? Use η = 1 − 1 ÷ r^((k−1)/k). Note that 10^0.2857 = 1.931.',
          answer: 48.2,
          tolerance: 0.5,
          unit: '%',
          accept: ['0.482'],
          hints: [
            'The exponent is (1.4 − 1) ÷ 1.4 = 0.2857, and 10^0.2857 = 1.931.',
            'η = 1 − 1 ÷ 1.931 = 1 − 0.518.',
          ],
          solution: '(k − 1) ÷ k = 0.2857. r^0.2857 = 10^0.2857 = 1.931. η = 1 − 1 ÷ 1.931 = 1 − 0.518 = 0.482, or 48.2%.',
          after: 'About 48 percent, ideal. A real machine falls well below that, because the compressor and turbine are not perfect.',
        },
      },
      {
        solve: {
          title: 'Stacking the cycles',
          prompt: 'A gas turbine converts 38 percent of its fuel to electricity, and the exhaust carries 62 units out of every 100 of fuel. The steam side captures 50 of those units and converts 35 percent of them to electricity. What is the combined efficiency, in percent?',
          answer: 55.5,
          tolerance: 0.3,
          unit: '%',
          accept: ['0.555'],
          hints: [
            'Per 100 units of fuel, the gas turbine makes 38 units.',
            'The steam turbine makes 0.35 × 50 = 17.5 units. Add them.',
          ],
          solution: 'Gas turbine: 38 units of electricity per 100 of fuel. Steam turbine: 0.35 × 50 = 17.5 units. Total = 38 + 17.5 = 55.5 units per 100, so 55.5%.',
          after: 'Fifty-five and a half percent: better than either cycle alone. The bottom cycle is where the extra comes from.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a combined-cycle plant use less fuel for the same electricity than a gas turbine alone?',
          look: ['exhaust', 'heat', 'steam', 'waste', 'second'],
          model: 'A gas turbine throws away a lot of hot exhaust. A combined-cycle plant uses that exhaust to make steam for a second turbine, so the same fuel makes more electricity.',
        },
      },
      { say: 'Next, what comes out of the stack, and how to count it. The chemistry is simpler than you might expect.' },
    ],
    recap: [
      'A gas turbine compresses air, burns fuel in it and expands the hot gas. Its ideal efficiency, 1 − 1 ÷ r^0.2857, rises with the pressure ratio.',
      'The compressor takes a large share of the turbine’s work, and real simple-cycle machines convert roughly 35 to 40 percent of the fuel.',
      'The exhaust is hot enough to make steam, so a combined-cycle plant adds a Rankine cycle behind the gas turbine.',
      'Stacking the cycles reaches roughly 55 to 60 percent with no extra fuel.',
    ],
    words: [
      { term: 'Brayton cycle', means: 'the gas turbine cycle: compress, burn, expand' },
      { term: 'pressure ratio', means: 'the compressor’s outlet pressure divided by its inlet pressure' },
      { term: 'back work ratio', means: 'the share of the turbine’s work that the compressor uses' },
      { term: 'combined cycle', means: 'a gas turbine whose exhaust heat runs a steam plant' },
      { term: 'heat recovery steam generator', means: 'tubes in the exhaust duct that boil water using the turbine’s waste heat' },
      { term: 'peaker', means: 'a simple-cycle gas turbine used for a few hours of the highest demand' },
    ],
    homework: {
      deed: 'Find a combined-cycle plant near you and its efficiency',
      how: 'Open the EIA’s electricity data pages or search your state’s list of power plants. Find a natural gas plant, check whether it is listed as combined cycle or a gas turbine, and write down its rating in megawatts. Then explain in two sentences which one runs most of the year and which one only at peak demand.',
      link: 'https://www.eia.gov/electricity/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'enrg301-3',
    title: 'Fuels, emissions and efficiency',
    minutes: 13,
    goals: [
      'Use heating value and heat rate to link a plant’s efficiency to its fuel use',
      'Estimate the CO₂ a plant makes per kilowatt-hour from the chemistry',
      'Name the main pollutants, what makes them, and the fix for each',
    ],
    steps: [
      {
        say: 'Today the question is: what comes out of the stack? Most of the answer you can calculate with chemistry you already know.',
        board: {
          title: 'Fuels, Emissions & Efficiency',
          lines: [
            'Heating value and heat rate',
            'How much CO₂ a fuel makes',
            'The other pollutants and where they come from',
            'Efficiency is the cheapest emissions cut',
          ],
        },
      },
      { say: 'Start with the fuel. Heating value is the heat released when a kilogram burns. Natural gas is mostly methane, about 50 megajoules per kilogram.' },
      {
        say: 'Two heating values exist. The higher counts the water vapor condensing; the lower does not. The U.S. quotes the higher, much of the world the lower.',
        board: {
          title: 'Fuel numbers',
          lines: [
            'Methane (natural gas): LHV about 50 MJ/kg',
            'Coal: roughly 25–30 MJ/kg, varying with grade',
            '1 kWh = 3.6 MJ',
            'Heat rate = fuel heat per kWh of electricity',
            'Heat rate (Btu/kWh) = 3,412 ÷ efficiency',
          ],
        },
      },
      { say: 'Heat rate is efficiency turned upside down. At 6,824 Btu per kilowatt-hour, a plant is 3,412 ÷ 6,824 = 50 percent efficient.' },
      {
        say: 'Chemistry sets the CO₂. Each carbon atom that burns becomes one CO₂ molecule, and CO₂ weighs 44 where carbon weighs 12.',
        board: {
          title: 'CO₂ from burning methane',
          lines: [
            'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
            '16 g of CH₄ makes 44 g of CO₂',
            'So 1 kg of CH₄ makes 2.75 kg of CO₂',
            'Per MJ of fuel: 2.75 ÷ 50 = 0.055 kg',
            'Per kWh of heat: 0.055 × 3.6 = 0.198 kg',
          ],
        },
      },
      {
        say: 'Now bring in efficiency. Emissions per kilowatt-hour of electricity are the emissions per unit of heat, divided by the efficiency.',
        board: {
          title: 'A gas plant at 50% efficiency',
          lines: [
            'Heat for 1 kWh of electricity: 3.6 ÷ 0.50 = 7.2 MJ',
            'Fuel: 7.2 ÷ 50 = 0.144 kg of methane',
            'CO₂: 0.144 × 2.75 = 0.396 kg',
            'About 0.40 kg of CO₂ per kWh of electricity',
            'At 35% efficiency the same fuel gives 0.57 kg',
          ],
        },
      },
      {
        check: {
          ask: 'A gas plant runs at 40 percent efficiency. A retrofit lifts it to 50 percent. By about how much does CO₂ per kWh fall?',
          replies: ['10 percent', '20 percent', '25 percent', '50 percent'],
          right: 1,
          why: 'CO₂ per kWh is proportional to 1 ÷ efficiency. 0.40 ÷ 0.50 = 0.80, so emissions drop by 20 percent. The 25 percent figure is the rise in electricity, not the fall in CO₂ per kWh.',
        },
      },
      { say: 'Coal is mostly carbon, and carbon makes 3.67 kg of CO₂ per kg. A coal that is 72 percent carbon makes about 2.6 kg of CO₂ per kg burned.' },
      { say: 'Per unit of heat, coal makes about 1.7 times the CO₂ of gas, because gas has hydrogen that burns to water. Coal plants are often less efficient too.' },
      { say: 'CO₂ is not all that leaves a stack. A hot flame in air makes nitrogen oxides, because the air’s own nitrogen and oxygen combine.' },
      {
        say: 'Each pollutant has a different cause, so each needs a different fix.',
        board: {
          title: 'What else comes out of the stack',
          lines: [
            'NOx: air’s N₂ + O₂ at a high flame temperature',
            'SO₂: sulfur in the fuel (coal, oil; very little in gas)',
            'Particulates: ash and soot, mostly from coal and oil',
            'CO and unburned fuel: too little air or poor mixing',
            'CO₂ and water: from the chemistry of burning itself',
          ],
        },
      },
      {
        say: 'These fixes are real systems bolted onto real plants, and they cost some of the plant’s own power to run.',
        board: {
          title: 'The fixes',
          lines: [
            'Low-NOx burners, steam or water injection: a cooler flame',
            'SCR: ammonia over a catalyst turns NOx into N₂ and water',
            'Scrubber (FGD): a limestone slurry removes SO₂',
            'Baghouse or electrostatic precipitator: catches ash',
            'CO₂: not removed unless carbon capture is added',
          ],
        },
      },
      {
        check: {
          ask: 'A plant burns coal that contains sulfur. Which equipment removes the sulfur dioxide from its flue gas?',
          replies: ['A baghouse filter', 'An SCR catalyst', 'A scrubber with limestone slurry', 'A low-NOx burner'],
          right: 2,
          why: 'A scrubber (flue gas desulfurization) reacts SO₂ with limestone. A baghouse catches ash, SCR cuts NOx, and low-NOx burners run a cooler flame.',
        },
      },
      { say: 'Burning needs the right air. Too little makes carbon monoxide and soot. Too much carries heat up the stack. Operators watch the flue-gas oxygen.' },
      { pause: 'Any questions so far? The chemistry is short but it carries the whole argument, so ask if any step was unclear.' },
      {
        lab: {
          title: 'Tuning the air supply',
          at: 1,
          intro: 'Come over to the engine stand. Dev has a gas analyzer on the exhaust of the engine, and we are going to vary the air to see what the fuel does.',
          steps: [
            {
              do: 'Start the engine and read the analyzer at a steady setting',
              see: 'The engine idles smoothly. The display shows CO₂, a little oxygen and very little carbon monoxide: nearly all of the fuel is burning completely.',
            },
            {
              do: 'Enrich the mixture by adding fuel',
              see: 'The exhaust smells sharp. CO jumps and the oxygen reading falls close to zero: there is not enough air to finish burning the fuel.',
            },
            {
              do: 'Now lean it out by adding air',
              ask: 'With a lot of extra air, what do you expect to see on the oxygen reading?',
              replies: ['Oxygen rises and CO falls to near zero', 'Oxygen falls', 'Both stay constant'],
              right: 0,
              why: 'The extra air has nothing to burn with, so it passes straight through. Oxygen in the exhaust rises, and CO stays low because the fuel is fully burned.',
            },
            {
              do: 'Compare the exhaust temperature at the lean setting',
              ask: 'In a power-plant boiler, what does that extra air cost?',
              replies: ['Heat carried up the stack: lower efficiency', 'Nothing at all', 'More CO₂ for each kilogram of fuel'],
              right: 0,
              why: 'The extra air is heated and then thrown away with the exhaust, so some of the fuel’s heat does no work. The best setting uses only a little more air than the fuel needs.',
            },
          ],
          record: 'In your own words: what goes wrong with too little air, and what goes wrong with too much?',
          after: 'That is combustion tuning. Plant operators do this on boilers by watching the oxygen in the flue gas.',
        },
      },
      {
        solve: {
          title: 'CO₂ from a coal plant',
          prompt: 'A coal plant is 35% efficient. Its coal is 72% carbon with a heating value of 28 MJ/kg. How many kilograms of CO₂ does it emit per kWh of electricity? Use 3.67 kg of CO₂ per kg of carbon.',
          answer: 0.97,
          tolerance: 0.02,
          unit: 'kg per kWh',
          hints: [
            'Heat needed per kWh of electricity: 3.6 ÷ 0.35 = 10.29 MJ. Then divide by 28 MJ/kg to get the coal.',
            'Coal burned is about 0.367 kg. Carbon in it is 0.72 × 0.367, and then multiply by 3.67.',
          ],
          solution: 'Heat: 3.6 ÷ 0.35 = 10.29 MJ. Coal: 10.29 ÷ 28 = 0.367 kg. Carbon: 0.72 × 0.367 = 0.264 kg. CO₂: 0.264 × 3.67 = 0.97 kg per kWh.',
          after: 'About a kilogram per kilowatt-hour, against 0.40 for a good gas plant. That is the gap in a single line.',
        },
      },
      {
        solve: {
          title: 'Heat rate to efficiency',
          prompt: 'A plant’s heat rate is 7,500 Btu per kWh. What is its efficiency, in percent? One kWh equals 3,412 Btu.',
          answer: 45.5,
          tolerance: 0.3,
          unit: '%',
          accept: ['0.455'],
          hints: [
            'Efficiency is the electrical output over the fuel input: 3,412 Btu out for every 7,500 Btu in.',
            '3,412 ÷ 7,500 is a little under one half.',
          ],
          solution: 'Output per kWh is 3,412 Btu of energy. Input is 7,500 Btu. Efficiency = 3,412 ÷ 7,500 = 0.455, or 45.5%.',
          after: 'Forty-five and a half percent: a good combined-cycle plant. Heat rate is how plant operators talk about it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does improving a plant’s efficiency cut its emissions per kWh, and does it fix every pollutant?',
          example: 'Less fuel burned for each kWh means less CO₂, SO₂ and NOx per kWh from the fuel. But a cleaner stack still needs scrubbers or catalysts for NOx and SO₂.',
        },
      },
      { say: 'Next, how to compare very different power sources fairly, when each of them comes with one favorite number.' },
    ],
    recap: [
      'Heat rate is fuel heat per kWh of electricity: 3,412 Btu divided by the efficiency. Higher heating value counts condensing water, lower does not.',
      'Burning methane makes 2.75 kg of CO₂ per kg, about 0.40 kg per kWh of electricity at 50 percent efficiency; coal at 35 percent makes about 1 kg.',
      'CO₂ per kWh scales as 1 ÷ efficiency, so a more efficient plant emits less for the same power.',
      'NOx, SO₂, ash and CO each have a different cause and fix: cooler flames, catalysts, scrubbers, filters and the right amount of air.',
    ],
    words: [
      { term: 'heating value', means: 'the heat a fuel releases per kilogram when burned (higher and lower versions)' },
      { term: 'heat rate', means: 'fuel heat used per kWh of electricity; 3,412 Btu ÷ efficiency' },
      { term: 'NOx', means: 'nitrogen oxides, formed when air is heated in a flame' },
      { term: 'SCR', means: 'selective catalytic reduction: ammonia and a catalyst turn NOx into nitrogen and water' },
      { term: 'scrubber', means: 'equipment that removes sulfur dioxide from flue gas with a limestone slurry' },
      { term: 'excess air', means: 'air supplied beyond what the fuel needs for complete burning' },
    ],
    homework: {
      deed: 'Work out the CO₂ per kWh of your own electricity',
      how: 'Look up the CO₂ emission rate for your region in EPA’s Power Profiler (it lists pounds of CO₂ per MWh). Convert it to kilograms per kWh (divide pounds by 2.2 and then by 1,000 for MWh to kWh). Compare it with the 0.40 for gas and 0.97 for coal from class, and write one sentence on what that says about your region.',
      link: 'https://www.epa.gov/egrid/power-profiler',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'enrg301-4',
    title: 'Comparing energy sources fairly',
    minutes: 13,
    goals: [
      'Compute a capacity factor and the energy a plant really delivers',
      'Compute a levelized cost of energy from capital, upkeep and fuel',
      'Name what a single comparison number leaves out',
    ],
    steps: [
      {
        say: 'Every energy source has a champion who quotes one number. Our job is to ask which number, measured how, and what it leaves out.',
        board: {
          title: 'Comparing Sources Fairly',
          lines: [
            'Capacity factor: what a plant really delivers',
            'Levelized cost: one fair price per kWh',
            'Emissions over the whole life of a plant',
            'What a single number leaves out',
          ],
        },
      },
      { say: 'A plant’s rating, its nameplate capacity, is its full-power output. A 100 megawatt plant could make 100 megawatt-hours an hour. Few run flat out.' },
      {
        say: 'A year has 8,760 hours. Capacity factor is how much a plant actually made, divided by what it would have made at full power the whole time.',
        board: {
          title: 'Capacity factor',
          lines: [
            'CF = actual energy ÷ (rated power × hours)',
            '100 MW × 8,760 h = 876,000 MWh at most',
            'Makes 219,000 MWh → CF = 25%',
            'Rough U.S. figures: nuclear 90%+, wind ~35%, solar ~25%',
            'Gas combined cycle: about half, set by demand',
          ],
        },
      },
      { say: 'A low capacity factor has two causes: variable fuel, like sun and wind, or a plant that is not needed, like a peaker. They mean different things.' },
      {
        check: {
          ask: 'A 50 MW wind farm makes 150,000 MWh in a year. What is its capacity factor?',
          replies: ['17%', '68%', '34%', '50%'],
          right: 2,
          why: 'At most it could make 50 × 8,760 = 438,000 MWh. 150,000 ÷ 438,000 = 0.34. Forgetting the hours in a year is what gives the wrong answers.',
        },
      },
      { say: 'Now cost. A plant costs money up front and to run. Divide everything by every kilowatt-hour it will make: that is the levelized cost of energy.' },
      {
        say: 'The up-front cost is spread over the years like a loan payment. The capital recovery factor says what share of the cost you pay each year.',
        board: {
          title: 'Levelized cost (LCOE)',
          lines: [
            'Yearly cost = capital × CRF + fixed upkeep + fuel',
            'CRF = i(1+i)ⁿ ÷ ((1+i)ⁿ − 1); 8%, 20 years → 0.1019',
            'Solar: $1,200/kW × 0.1019 + $20 = $142 per kW-year',
            'Energy: 8,760 × 0.25 = 2,190 kWh per kW-year',
            'LCOE = 142 ÷ 2,190 = 6.5 cents per kWh',
          ],
        },
      },
      { say: 'Notice the two biggest levers: the up-front cost and the capacity factor. Wind and solar use no fuel, so nearly all of their cost is the loan.' },
      { say: 'A gas plant is the opposite: cheap to build, but it pays for fuel every hour. If gas gets pricier, its cost rises. The solar plant’s does not.' },
      {
        check: {
          ask: 'The price of natural gas doubles. Whose cost per kWh is affected most?',
          replies: ['A solar plant', 'A hydro plant', 'A wind farm', 'A gas combined-cycle plant'],
          right: 3,
          why: 'Fuel is a large part of a gas plant’s cost per kWh. Solar, wind and hydro have no fuel bill, so their costs do not move with the gas price.',
        },
      },
      { say: 'LCOE is a fair first filter, not the whole story. A kilowatt-hour at noon in summer and one at 7 PM in January are different products.' },
      {
        say: 'Here is what the single number does not say.',
        board: {
          title: 'What one number leaves out',
          lines: [
            'Dispatchable? Can it run when asked?',
            'Capacity value: how much it helps on the hardest hours',
            'Grid costs: wires, storage and backup',
            'Emissions over the whole life: mining, building, burning',
            'Land, water, waste and local effects',
          ],
        },
      },
      { say: 'Life-cycle studies count building and fueling too. Roughly, grams of CO₂ per kWh: coal 800–1,000, gas 400–500, solar 40–50, wind and nuclear 10–15.' },
      { say: 'The gas figure sits near our stack chemistry, about 400, plus producing and moving the gas. Fair means counting the whole chain.' },
      { pause: 'Any questions so far? Cost comparisons are easy to get wrong, so it is worth asking before we try the dispatch board.' },
      {
        lab: {
          title: 'Dispatching the grid',
          at: 0,
          intro: 'Come over to the demonstration table. Rosalind has her dispatch board out: four sources on cards, and a demand to meet at the lowest cost.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Wind: 200 MW available, no fuel cost. Nuclear: 400 MW, low cost. Gas combined cycle: 500 MW, medium cost. Gas peaker: 200 MW, high cost.',
            },
            {
              do: 'Meet 900 MW of demand, cheapest first',
              ask: 'After wind and nuclear, how much must the combined-cycle plant supply?',
              replies: ['300 MW', '500 MW', '100 MW'],
              right: 0,
              why: 'Wind 200 plus nuclear 400 is 600 MW. The missing 900 − 600 = 300 MW comes from the combined cycle, and the peaker stays off.',
            },
            {
              do: 'Raise demand to 1,200 MW',
              ask: 'Which source is now the most expensive one running?',
              replies: ['Nuclear', 'The gas peaker', 'The combined cycle'],
              right: 1,
              why: 'Wind 200 + nuclear 400 + combined cycle 500 = 1,100 MW. The last 100 MW comes from the peaker, the highest-cost source on the board.',
            },
            {
              do: 'Wind drops to zero on a calm afternoon; demand stays 900 MW',
              ask: 'Who covers the missing 200 MW of wind?',
              replies: ['The combined cycle, ramping up', 'The nuclear plant, ramping up', 'Nobody: the lights go out'],
              right: 0,
              why: 'Nuclear holds at 400 MW. The combined cycle goes from 300 to 500 MW to fill the gap. The plant that moved is the one with room to ramp.',
            },
          ],
          record: 'In your own words: why does the cheapest source on paper still need something else to stand behind it?',
          after: 'That is dispatch. Rosalind does this every five minutes, all day, with many more cards.',
        },
      },
      {
        solve: {
          title: 'Energy from a solar farm',
          prompt: 'A 20 MW solar farm has a capacity factor of 28%. How many megawatt-hours does it deliver in a year of 8,760 hours?',
          answer: 49056,
          tolerance: 100,
          unit: 'MWh',
          accept: ['49,056'],
          hints: [
            'At full power all year, it would make 20 × 8,760 MWh.',
            '20 × 8,760 = 175,200 MWh. Multiply by 0.28.',
          ],
          solution: 'Maximum: 20 MW × 8,760 h = 175,200 MWh. At a capacity factor of 0.28: 175,200 × 0.28 = 49,056 MWh.',
          after: 'About 49,000 megawatt-hours: roughly a quarter of what the rating suggests, which is typical for solar.',
        },
      },
      {
        solve: {
          title: 'Levelized cost of a gas plant',
          prompt: 'A gas plant costs $1,000 per kW. The capital recovery factor is 0.1019, fixed upkeep is $15 per kW-year, the capacity factor is 60%, and fuel costs 2.5 cents per kWh. What is its LCOE, in cents per kWh?',
          answer: 4.72,
          tolerance: 0.05,
          unit: 'cents per kWh',
          hints: [
            'Yearly capital and upkeep per kW: 1,000 × 0.1019 + 15 = 116.9 dollars. Energy per kW-year: 8,760 × 0.60 kWh.',
            '116.9 ÷ 5,256 = 2.22 cents per kWh. Then add the fuel cost.',
          ],
          solution: 'Capital plus upkeep: 1,000 × 0.1019 + 15 = $116.90 per kW-year. Energy: 8,760 × 0.60 = 5,256 kWh. That is 2.22 cents per kWh. Add fuel: 2.22 + 2.5 = 4.72 cents per kWh.',
          after: 'Almost five cents. More than half of it is fuel, which is why gas prices move the whole number.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name two things a levelized cost does not tell you about a power source, and why each matters.',
          example: 'It does not say whether the plant can run when needed, and it ignores the cost of wires and backup. A cheap source that cannot run at 7 PM may still need a costly partner.',
        },
      },
      { say: 'That is the course on how heat becomes power, and how to judge the plants that do it. Carry that habit of asking which number, and what it leaves out.' },
    ],
    recap: [
      'Capacity factor is actual energy divided by rated power times hours: it says what a plant really delivers, not what it could.',
      'Levelized cost spreads the up-front cost over the years with a capital recovery factor, adds upkeep and fuel, and divides by the energy made.',
      'Wind and solar cost is nearly all capital; gas cost is capital plus a large fuel share that follows the gas price.',
      'One number leaves out dispatchability, capacity value, grid costs, life-cycle emissions and local effects.',
    ],
    words: [
      { term: 'capacity factor', means: 'actual energy delivered divided by the energy at full rated power all year' },
      { term: 'nameplate capacity', means: 'a plant’s rated full-power output' },
      { term: 'LCOE', means: 'levelized cost of energy: lifetime cost divided by lifetime energy, in $ or cents per kWh' },
      { term: 'capital recovery factor', means: 'the yearly share of an up-front cost paid back over a plant’s life at a given interest rate' },
      { term: 'dispatchable', means: 'able to produce power on request, not only when the fuel is available' },
      { term: 'merit order', means: 'running the cheapest available sources first, then the next, until demand is met' },
    ],
    homework: {
      deed: 'Compute the capacity factor of a real plant',
      how: 'Pick any power plant on the EIA’s electricity data pages. Find its rated capacity in MW and its annual generation in MWh. Compute annual MWh ÷ (rated MW × 8,760) and write down the percent. Say whether the result is high or low for that type of plant, and why.',
      link: 'https://www.eia.gov/electricity/data/browser/',
    },
  },
  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'enrg301-5',
    title: 'Real turbines: isentropic efficiency and reheat',
    minutes: 13,
    goals: [
      'Use a turbine’s isentropic efficiency to find its real work and exit state',
      'Work a full Rankine cycle with a real turbine, on your own',
      'Catch the common slips: wrong state, forgotten pump, ideal drop used as real',
    ],
    steps: [
      {
        say: 'In unit one every turbine was perfect. No real one is. Today we put the losses back in and see what it costs.',
        board: {
          title: 'Real Turbines',
          lines: [
            'Isentropic efficiency: real work ÷ ideal work',
            'Real exit state is hotter and drier than ideal',
            'A full cycle with a real turbine, worked twice',
            'Reheat: why big plants heat the steam twice',
          ],
        },
      },
      { say: 'An ideal turbine holds entropy constant. A real one has friction, leaks past the blade tips and wet-steam drag, so it makes less work.' },
      {
        say: 'We measure that with one number, the turbine’s isentropic efficiency. Good large steam turbines reach about 85 to 92 percent.',
        board: {
          title: 'Isentropic efficiency',
          lines: [
            'η_t = (h3 − h4) ÷ (h3 − h4s)',
            'h4s: exit enthalpy if expansion were ideal (same s)',
            'Real work: w_t = η_t × (h3 − h4s)',
            'Real exit: h4 = h3 − w_t, always above h4s',
            'Pumps too: η_p = ideal work ÷ real work',
          ],
        },
      },
      { say: 'Notice the pump’s ratio is upside down. A real pump needs MORE work than the ideal one, so ideal goes on top.' },
      {
        say: 'A worked example first. Watch the order: ideal drop, then the real one, then the exit state.',
        board: {
          title: 'Example: η_t = 0.88',
          lines: [
            'h3 = 3,500 kJ/kg; ideal exit h4s = 2,100 kJ/kg',
            'Ideal drop: 3,500 − 2,100 = 1,400 kJ/kg',
            'Real work: 0.88 × 1,400 = 1,232 kJ/kg',
            'Real exit: h4 = 3,500 − 1,232 = 2,268 kJ/kg',
            'The lost 168 kJ/kg stays in the steam as heat',
          ],
        },
      },
      { say: 'That lost energy is not destroyed. It leaves in the exhaust, and the condenser has to throw it away. That is why the condenser works harder too.' },
      {
        check: {
          ask: 'A turbine’s ideal drop is 1,000 kJ/kg and its isentropic efficiency is 0.90. What real work does it make?',
          replies: ['1,111 kJ/kg', '900 kJ/kg', '1,000 kJ/kg', '100 kJ/kg'],
          right: 1,
          why: 'Real work = efficiency × ideal drop = 0.90 × 1,000 = 900. Dividing instead of multiplying gives 1,111, more than ideal, which is impossible for a turbine.',
        },
      },
      { say: 'Now one for you. Every number is given; the trick is to use the real turbine work, not the ideal drop, in the net work.' },
      { say: 'Write each line with its units. If you skip the units on paper, you will skip a step in your head.' },
      {
        solve: {
          title: 'A steam cycle with a real turbine',
          prompt: 'A steam plant has h1 = 190, h2 = 200, h3 = 3,400 and an ideal turbine exit h4s = 2,200, all in kJ/kg. The pump is as given. The turbine’s isentropic efficiency is 0.85. What is the cycle efficiency, in percent?',
          answer: 31.6,
          tolerance: 0.2,
          unit: '%',
          accept: ['0.316'],
          hints: [
            'Real turbine work = 0.85 × (3,400 − 2,200) = 1,020 kJ/kg. Pump work = 200 − 190 = 10.',
            'Net work = 1,010. Heat added = h3 − h2 = 3,200. Divide.',
          ],
          solution: 'Ideal drop: 3,400 − 2,200 = 1,200. Real turbine work: 0.85 × 1,200 = 1,020 kJ/kg. Pump: 200 − 190 = 10. Net: 1,010 kJ/kg. Heat in: 3,400 − 200 = 3,200. η = 1,010 ÷ 3,200 = 0.316, or 31.6%.',
          after: 'With a perfect turbine it would have been 37 percent. Fifteen points of turbine loss cost about five points of plant efficiency.',
        },
      },
      {
        say: 'Before you trust any answer, run these checks. Most wrong answers in this course fail one of them.',
        board: {
          title: 'Check your own work',
          lines: [
            'Real turbine work below ideal? Real pump work above?',
            'Efficiency between about 20% and 50% for steam?',
            'Did you subtract the pump work?',
            'Heat in is h3 − h2, not h3 − h1',
            'Units: kJ/kg throughout, MW only at the end',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate finds a steam cycle efficiency of 72 percent. What is the most likely mistake?',
          replies: ['Nothing; modern plants reach that', 'They used heat rejected in place of heat added', 'They forgot the pump work', 'They used kJ instead of MJ'],
          right: 1,
          why: 'No steam cycle reaches 72%. Dividing net work by heat rejected, h4 − h1, gives a much larger ratio. Forgetting the pump moves the answer by only about a point.',
        },
      },
      { say: 'Now reheat. Expand the steam partway, send it back to the boiler, heat it again, then expand the rest. Two gains come from one idea.' },
      { say: 'First, heat is added at a high average temperature twice, which lifts efficiency a little.' },
      { say: 'Second, the exhaust ends much drier, which saves the last blades from wear. Most large coal units use it; nuclear units reheat with steam instead.' },
      { pause: 'Any questions on real turbines or reheat? The efficiency ratio trips nearly everyone once, so ask now.' },
      {
        lab: {
          title: 'Wet steam and the last blades',
          at: 2,
          intro: 'Come to the turbine bench. Rosalind has the last row of blades from a retired turbine, and our little turbine is running.',
          steps: [
            {
              do: 'Run your thumb along the old blade’s leading edge',
              see: 'The edge near the tip is pitted and rough, like sand-blasted stone. Water droplets hit it at hundreds of meters a second for years.',
            },
            {
              do: 'Lower the bench boiler’s temperature setting',
              ask: 'Colder inlet steam at the same pressure ends the expansion wetter. What happens to the turbine’s output?',
              replies: ['It falls', 'It rises', 'It stays the same'],
              right: 0,
              why: 'Colder inlet steam carries less enthalpy, so the drop across the turbine is smaller. Wetter steam also drags on the blades, so real efficiency falls too.',
            },
            {
              do: 'Switch on the reheat coil between the two stages',
              see: 'The second stage’s inlet thermometer jumps, the exhaust sight glass clears of mist, and the generator’s meter rises a few watts.',
            },
            {
              do: 'Compare the two exhausts',
              ask: 'Why do real plants care so much that the exhaust is drier?',
              replies: ['Dry steam is cheaper to condense', 'Droplets erode the fast last blades', 'Wet steam is illegal to vent'],
              right: 1,
              why: 'The last blades are the longest and their tips move fastest. Droplets erode them, which lowers efficiency and can crack a blade. Reheat keeps exhaust quality near 90 percent.',
            },
          ],
          record: 'In your own words: what are the two benefits of reheat?',
          after: 'That pitted blade cost its owner a turbine outage. Reheat is cheaper than new blades.',
        },
      },
      {
        note: {
          prompt: 'Write the turbine and pump efficiency ratios, and a sentence on why one has ideal on the bottom and the other on top.',
          example: 'Turbine: real ÷ ideal, because a real turbine makes less. Pump: ideal ÷ real, because a real pump needs more. Either way the ratio is below one.',
        },
      },
      { say: 'Next time we do the same for the gas turbine, where the losses hurt even more, because the compressor eats so much of the work.' },
    ],
    recap: [
      'Turbine isentropic efficiency is real work over ideal work. Multiply the ideal drop by it to get the real work.',
      'A pump’s efficiency is ideal over real: a real pump takes more work than the ideal one.',
      'Lost turbine work stays in the exhaust as heat, so the real exit enthalpy is above h4s.',
      'Reheat raises efficiency a little and keeps the exhaust dry enough to protect the last blades.',
    ],
    words: [
      { term: 'isentropic efficiency', means: 'how close a turbine, pump or compressor comes to the ideal, loss-free process' },
      { term: 'ideal exit state', means: 'the state a fluid would leave in if the expansion or compression kept entropy constant' },
      { term: 'blade erosion', means: 'wear of turbine blades by water droplets in wet steam' },
      { term: 'exhaust quality', means: 'the fraction of vapor in the steam leaving the turbine; designers want 0.85 to 0.90 or more' },
    ],
    homework: {
      deed: 'Work two real-turbine steam cycles and check each one',
      how: '1. On paper, redo today’s problem with a turbine efficiency of 0.80 and then 0.92. 2. For each, write the real work, the real exit enthalpy and the cycle efficiency. 3. Run the five checks from the board against each answer and tick them. 4. Write one sentence on how much one point of turbine efficiency is worth to the plant. Photograph the page.',
      link: 'https://www.nist.gov/srd/nist-standard-reference-database-10',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'enrg301-6',
    title: 'Real gas turbines: the compressor’s heavy toll',
    minutes: 13,
    goals: [
      'Find compressor and turbine exit temperatures from the pressure ratio',
      'Work a gas turbine cycle with real compressor and turbine efficiencies',
      'Explain why component losses hurt a gas turbine more than a steam plant',
    ],
    steps: [
      {
        say: 'Last unit, the ideal Brayton cycle. Today we work a real one, step by step, with air as the working gas.',
        board: {
          title: 'Real Gas Turbines',
          lines: [
            'Temperatures from the pressure ratio',
            'Real compressor and turbine efficiencies',
            'Back work ratio: the compressor’s toll',
            'A full example, then one on your own',
          ],
        },
      },
      {
        say: 'For air treated as an ideal gas with constant specific heats, temperature and pressure are tied together in an ideal compression or expansion.',
        board: {
          title: 'Temperature from pressure ratio',
          lines: [
            'T2s = T1 × r^((k−1)/k), with k = 1.4 → exponent 0.2857',
            'T4s = T3 ÷ r^((k−1)/k)',
            'Work = cp × ΔT, cp ≈ 1.005 kJ/kg·K for air',
            'Use kelvin: K = °C + 273',
          ],
        },
      },
      { say: 'Kelvin matters. A ratio of temperatures only works on an absolute scale. Using Celsius here is the most common mistake in the whole topic.' },
      {
        check: {
          ask: 'Air enters a compressor at 27 °C. Which temperature goes into T1 × r^0.2857?',
          replies: ['27', '300', '−246', '80.6'],
          right: 1,
          why: '27 °C is 300 K. The formula is a ratio of absolute temperatures, so it must be in kelvin. Plugging in 27 would predict a far colder exit than is real.',
        },
      },
      {
        say: 'Here is a full example. Pressure ratio 10, inlet 300 K, turbine inlet 1,400 K, compressor 85 percent, turbine 90 percent.',
        board: {
          title: 'Example: r = 10, 300 K, 1,400 K',
          lines: [
            '10^0.2857 = 1.931; T2s = 579 K; ideal w_c = 281 kJ/kg',
            'Real w_c = 281 ÷ 0.85 = 330 kJ/kg → T2 = 628 K',
            'T4s = 1,400 ÷ 1.931 = 725 K; ideal w_t = 678 kJ/kg',
            'Real w_t = 0.90 × 678 = 610 kJ/kg; net = 280 kJ/kg',
            'Heat in = 1.005 × (1,400 − 628) = 775 → η = 36%',
          ],
        },
      },
      { say: 'The ideal cycle at ratio 10 gives 48 percent. The real one gives 36. Twelve points lost to two components that each look quite good on paper.' },
      { say: 'Why so much? The compressor took 330 of the turbine’s 610. That share, the back work ratio, is 54 percent. A steam plant’s pump takes about one.' },
      {
        say: 'So a small loss in either machine is a big loss in the net work. Here is the rule of thumb to remember.',
        board: {
          title: 'Why gas turbines are so sensitive',
          lines: [
            'Net = turbine − compressor, two large numbers',
            'Turbine 2 points worse: net falls about 14 kJ/kg (5%)',
            'Compressor 2 points worse: net falls about 8 kJ/kg (3%)',
            'Fix: hotter turbine inlet, cooled blades, clean compressor',
          ],
        },
      },
      {
        check: {
          ask: 'A gas turbine’s compressor gets dirty. Its isentropic efficiency falls. What happens to net work and to fuel use per kWh?',
          replies: ['Net work rises, fuel per kWh falls', 'Both stay the same', 'Net work falls, fuel per kWh rises', 'Net work falls, fuel per kWh falls'],
          right: 2,
          why: 'A dirty compressor needs more work for the same pressure, leaving less net work. Fuel burned for each kWh rises. That is why plants wash their compressors with water.',
        },
      },
      { say: 'Real machines fight this with a hotter turbine inlet. Modern blades run in gas hotter than their own metal can stand, kept alive by cooling air.' },
      { say: 'Hotter inlet gas raises the turbine’s work while the compressor’s stays the same, so the net grows faster than either.' },
      { say: 'Your turn. Just the first step, done carefully, since every other number rests on it.' },
      {
        solve: {
          title: 'Ideal compressor exit temperature',
          prompt: 'Air enters a compressor at 15 °C. The pressure ratio is 12 and k = 1.4. What is the ideal (isentropic) exit temperature, in kelvin?',
          answer: 586,
          tolerance: 2,
          unit: 'K',
          hints: [
            'Turn 15 °C into kelvin first: 288 K. The exponent is 0.4 ÷ 1.4 = 0.2857.',
            '12^0.2857 = 2.034. Multiply by 288.',
          ],
          solution: 'T1 = 15 + 273 = 288 K. 12^0.2857 = 2.034. T2s = 288 × 2.034 = 586 K, about 313 °C.',
          after: 'Air leaves the compressor at over 300 °C before a drop of fuel is burned. That is the compressor’s work showing up as heat.',
        },
      },
      {
        solve: {
          title: 'The real compressor work',
          prompt: 'For the same compressor, the ideal temperature rise is 586 − 288 = 298 K and cp = 1.005 kJ/kg·K. Its isentropic efficiency is 0.86. What real work does it take, in kJ/kg?',
          answer: 348,
          tolerance: 2,
          unit: 'kJ/kg',
          hints: [
            'Ideal work = 1.005 × 298 = 299.5 kJ/kg.',
            'A real compressor needs more: divide the ideal work by 0.86.',
          ],
          solution: 'Ideal work = 1.005 × 298 = 299.5 kJ/kg. Real work = 299.5 ÷ 0.86 = 348 kJ/kg.',
          after: 'Divide for a compressor, multiply for a turbine. Say it out loud until it sticks.',
        },
      },
      { say: 'Check it: the real work is bigger than the ideal 300. For a compressor, it must be. If yours came out smaller, you multiplied.' },
      { pause: 'Questions? The kelvin step and the divide-or-multiply step are the two places this goes wrong. Ask about either.' },
      {
        explain: {
          ask: 'Explain why a small drop in compressor or turbine efficiency hurts a gas turbine far more than a steam plant.',
          look: ['back work ratio', 'compressor', 'net work', 'pump'],
          model: 'In a gas turbine the compressor eats about half of the turbine’s work, so net work is a small difference of two big numbers. A few percent lost on either side is a big share of the net. A steam pump takes about one percent, so its losses barely show.',
        },
      },
      { say: 'Next time we bolt the two cycles together again, this time with real heat recovery, and practice the number that combined-cycle owners quote.' },
    ],
    recap: [
      'Ideal temperatures follow T2s = T1 × r^0.2857 for air, in kelvin; work is cp times the temperature change.',
      'Divide the ideal compressor work by its efficiency; multiply the ideal turbine work by its efficiency.',
      'A gas turbine’s back work ratio is around half, so small component losses cut the net work sharply.',
      'Washing the compressor and running hotter, cooled turbine blades are how real plants fight back.',
    ],
    words: [
      { term: 'back work ratio', means: 'the share of the turbine’s work used to drive the compressor' },
      { term: 'turbine inlet temperature', means: 'the hottest gas temperature in the machine, limited by blade materials and cooling' },
      { term: 'compressor wash', means: 'cleaning a gas turbine’s compressor with water to restore its efficiency' },
      { term: 'specific heat (cp)', means: 'the energy to warm one kilogram by one kelvin at constant pressure' },
    ],
    homework: {
      deed: 'Rework the gas turbine example with your own numbers',
      how: '1. Copy today’s example onto paper. 2. Change the turbine inlet to 1,600 K and work it again: T4s, real turbine work, net work, heat in, efficiency. 3. Then put it back to 1,400 K and drop the compressor efficiency to 0.80. 4. Write a two-line note saying which change mattered more and why. Photograph the page.',
      link: 'https://www.grc.nasa.gov/www/k-12/airplane/brayton.html',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'enrg301-7',
    title: 'Combined cycle in practice: the heat recovery boiler',
    minutes: 13,
    goals: [
      'Find the heat a recovery steam generator can take from turbine exhaust',
      'Compute a combined-cycle efficiency with a real heat recovery share',
      'Convert between LHV and HHV efficiencies without mixing them up',
    ],
    steps: [
      {
        say: 'In unit one we added the two cycles loosely. Today we put a real heat recovery steam generator between them and count every unit.',
        board: {
          title: 'Combined Cycle in Practice',
          lines: [
            'The HRSG: exhaust in, steam out',
            'How much heat it can really recover',
            'The combined efficiency formula',
            'LHV vs HHV: the same plant, two numbers',
          ],
        },
      },
      { say: 'A heat recovery steam generator, the HRSG, is a tall duct full of tube bundles. Exhaust flows past the tubes, and water inside turns to steam.' },
      {
        say: 'The heat it takes is a simple energy balance on the gas side. Flow times specific heat times temperature drop.',
        board: {
          title: 'HRSG energy balance',
          lines: [
            'Q = m × cp × (T_in − T_stack)',
            'Exhaust cp ≈ 1.1 kJ/kg·K (hot, with water vapor)',
            'T_in: turbine exhaust, often 550–650 °C',
            'T_stack: typically 80–100 °C, not lower',
            'kg/s × kJ/kg·K × K = kW',
          ],
        },
      },
      { say: 'Why not cool the stack further? Below roughly 80 degrees, acids can condense on the cold tubes and eat them away.' },
      { say: 'And the last tube bundles would be huge for very little heat. Engineers stop where the next dollar of steel buys too little steam.' },
      {
        solve: {
          title: 'Heat recovered in an HRSG',
          prompt: 'A gas turbine sends 600 kg/s of exhaust at 620 °C into an HRSG. The gas leaves the stack at 90 °C. Take cp = 1.1 kJ/kg·K. How much heat does the HRSG recover, in MW?',
          answer: 349.8,
          tolerance: 1,
          unit: 'MW',
          accept: ['350', '349,800 kW'],
          hints: [
            'The temperature drop is 620 − 90 = 530 K (a difference is the same in °C and K).',
            '600 × 1.1 × 530 = 349,800 kW. Turn kW into MW.',
          ],
          solution: 'ΔT = 620 − 90 = 530 K. Q = 600 × 1.1 × 530 = 349,800 kW = 349.8 MW.',
          after: 'Three hundred fifty megawatts of heat that a simple-cycle plant would send up its stack.',
        },
      },
      { say: 'Notice I let you use Celsius there. A temperature DIFFERENCE is the same in both scales. Only a RATIO of temperatures needs kelvin.' },
      {
        say: 'Now the whole plant. Not all the exhaust heat is recovered, so we add a recovery share, η_H, to the formula.',
        board: {
          title: 'Combined efficiency',
          lines: [
            'η_CC = η_G + η_H × η_S × (1 − η_G)',
            'η_G: gas turbine efficiency',
            '(1 − η_G): share of fuel energy left in the exhaust',
            'η_H: share of that the HRSG captures (0.80–0.90)',
            'η_S: steam cycle efficiency (0.30–0.38)',
          ],
        },
      },
      {
        check: {
          ask: 'A gas turbine is 40% efficient. About what share of the fuel’s energy is left for the HRSG to work with?',
          replies: ['40%', '100%', '24%', '60%'],
          right: 3,
          why: 'Whatever the gas turbine does not turn into electricity leaves mostly in the exhaust: 1 − 0.40 = 0.60. Small casing and bearing losses are ignored here.',
        },
      },
      {
        solve: {
          title: 'A combined-cycle plant’s efficiency',
          prompt: 'A gas turbine runs at 38% efficiency. The HRSG captures 85% of the exhaust heat, and the steam cycle turns 34% of what it gets into electricity. What is the combined-cycle efficiency, in percent?',
          answer: 55.9,
          tolerance: 0.2,
          unit: '%',
          accept: ['0.559'],
          hints: [
            'Exhaust share: 1 − 0.38 = 0.62.',
            'Steam side: 0.85 × 0.34 × 0.62 = 0.179. Add 0.38.',
          ],
          solution: 'Exhaust share = 1 − 0.38 = 0.62. Steam side adds 0.85 × 0.34 × 0.62 = 0.179. Combined = 0.38 + 0.179 = 0.559, or 55.9%.',
          after: 'Fifty-six percent from parts that are each well under half. That is why most new gas plants are combined cycle.',
        },
      },
      { say: 'Check the answer’s size: above the gas turbine alone, below about 64 percent (LHV), the best reported. 55.9 sits right where it should.' },
      { say: 'Real plants add duct burners too: extra gas burned in the HRSG on hot days. It adds megawatts, but at a worse heat rate than the main cycle.' },
      { say: 'Now a trap that catches working engineers. Gas turbine makers quote efficiency on the lower heating value. U.S. fuel bills are on the higher.' },
      {
        say: 'For natural gas, the higher heating value is about 1.108 times the lower. So the same plant has two honest efficiencies.',
        board: {
          title: 'LHV and HHV efficiency',
          lines: [
            'Natural gas: HHV ≈ 1.108 × LHV',
            'η_HHV = η_LHV ÷ 1.108',
            '60% (LHV) → about 54% (HHV)',
            'Always write which basis a number is on',
            'Never compare an LHV number with an HHV one',
          ],
        },
      },
      {
        check: {
          ask: 'A brochure says 62% (LHV). A U.S. report lists another plant at 55% (HHV). Which is more efficient?',
          replies: ['The brochure plant, by 7 points', 'They are about the same', 'The report plant, clearly', 'You cannot convert between them'],
          right: 1,
          why: '62 ÷ 1.108 = 56% on an HHV basis, close to the other plant’s 55%. The seven-point gap was mostly the basis, not the machinery.',
        },
      },
      { pause: 'Any questions? The basis trap is worth a minute. Ask if it is not yet clear which number is which.' },
      {
        note: {
          prompt: 'Write the combined-cycle formula and say in one line what each of its four parts means.',
          example: 'η_CC = η_G + η_H × η_S × (1 − η_G). Gas turbine share, plus the share of exhaust captured, times the steam cycle’s efficiency, times what was left in the exhaust.',
        },
      },
      { say: 'Next time we practice the last unit-one skill under pressure: emissions, units and checking our own answers before anyone else sees them.' },
    ],
    recap: [
      'An HRSG recovers Q = flow × cp × (inlet − stack temperature); stacks stay near 80–100 °C to avoid acid and huge tube bundles.',
      'Combined efficiency = η_G + η_H × η_S × (1 − η_G): the gas turbine, then the share of its exhaust the steam side turns to power.',
      'A temperature difference is the same in °C and K; only temperature ratios need kelvin.',
      'Gas efficiencies come in LHV and HHV; for natural gas divide an LHV efficiency by about 1.108 to get HHV.',
    ],
    words: [
      { term: 'HRSG', means: 'heat recovery steam generator: the boiler that makes steam from gas turbine exhaust' },
      { term: 'stack temperature', means: 'the temperature of the exhaust as it leaves the plant’s chimney' },
      { term: 'LHV basis', means: 'efficiency measured against the fuel’s lower heating value, as turbine makers quote' },
      { term: 'HHV basis', means: 'efficiency measured against the higher heating value, as U.S. fuel bills and reports use' },
      { term: 'acid dew point', means: 'the temperature below which acid condenses out of flue gas onto surfaces' },
    ],
    homework: {
      deed: 'Find a real combined-cycle plant’s efficiency and state its basis',
      how: '1. Search a turbine maker’s published combined-cycle ratings (GE Vernova, Siemens Energy or Mitsubishi Power all publish them). 2. Write down one model’s net combined-cycle efficiency and whether it is LHV or HHV. 3. Convert it to the other basis with 1.108. 4. Using the formula, find what steam-side efficiency it implies if the gas turbine alone is 42% and η_H is 0.85. Save your page.',
      link: 'https://www.eia.gov/electricity/annual/html/epa_08_01.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'enrg301-8',
    title: 'Emissions and units: checking your own numbers',
    minutes: 13,
    goals: [
      'Compute CO₂ per MWh from a heat rate and an emission factor',
      'Catch the unit mistakes engineers really make: MW vs MWh, short vs metric tons, LHV vs HHV',
      'Read flue gas oxygen to judge how much excess air a burner uses',
    ],
    steps: [
      {
        say: 'Emissions numbers end up in permits, reports and news stories. A unit slip there is not a bad grade; it is a public mistake.',
        board: {
          title: 'Emissions & Units',
          lines: [
            'CO₂ from heat rate × emission factor',
            'The five unit traps, and how to catch them',
            'Excess air from the stack’s oxygen',
            'A self-check you can do in thirty seconds',
          ],
        },
      },
      { say: 'In unit one we found CO₂ from chemistry. In practice, engineers use published emission factors: kilograms of CO₂ per million Btu of fuel.' },
      {
        say: 'The U.S. EPA publishes these. Natural gas is about 53.06 kg of CO₂ per MMBtu, on the higher heating value.',
        board: {
          title: 'CO₂ per MWh from heat rate',
          lines: [
            'CO₂ per kWh = heat rate × emission factor',
            'Gas factor (EPA): 53.06 kg CO₂ per MMBtu (HHV)',
            'MMBtu = one million Btu',
            'Heat rate 7,000 Btu/kWh = 0.007 MMBtu/kWh',
            '0.007 × 53.06 = 0.371 kg/kWh = 371 kg/MWh',
          ],
        },
      },
      { say: 'Watch the steps. Heat rate in Btu per kWh, divided by a million, gives MMBtu per kWh. Times the factor gives kilograms per kWh.' },
      { say: 'Check it against unit one. We found about 0.40 kg per kWh for a 50 percent gas plant. A 7,000 heat rate is 49 percent. Close: good sign.' },
      {
        solve: {
          title: 'CO₂ intensity of a coal unit',
          prompt: 'A coal unit has a heat rate of 10,200 Btu/kWh (HHV). Take its coal’s emission factor as 95 kg CO₂ per MMBtu. How many kilograms of CO₂ does it emit per MWh of electricity?',
          answer: 969,
          tolerance: 2,
          unit: 'kg/MWh',
          accept: ['0.969 t/MWh'],
          hints: [
            'A heat rate of 10,200 Btu/kWh is 0.0102 MMBtu per kWh.',
            '0.0102 × 95 = 0.969 kg per kWh. A MWh is 1,000 kWh.',
          ],
          solution: '10,200 Btu/kWh = 0.0102 MMBtu/kWh. × 95 = 0.969 kg/kWh. × 1,000 = 969 kg of CO₂ per MWh.',
          after: 'Nearly a metric ton for every megawatt-hour, about two and a half times the gas plant’s 371.',
        },
      },
      { say: 'Real plants measure rather than estimate. Big U.S. units have stack monitors that log CO₂ every hour. We will meet them next unit.' },
      {
        say: 'Now the five traps. Every one of them has appeared in a published report somewhere.',
        board: {
          title: 'The five unit traps',
          lines: [
            'MW is a rate; MWh is energy. MW × hours = MWh',
            'Short ton = 2,000 lb = 0.907 metric ton',
            'LHV vs HHV: say which basis, and keep to one',
            'Btu/kWh heat rate vs kWh/MMBtu: upside down',
            'Per kWh of fuel heat vs per kWh of electricity',
          ],
        },
      },
      {
        check: {
          ask: 'A report says a plant “emits 400 MW of CO₂.” What is wrong?',
          replies: ['Nothing', 'CO₂ is measured in tons or kg, not MW', 'It should say MWh of CO₂', 'It should say MMBtu of CO₂'],
          right: 1,
          why: 'MW measures power, not mass. CO₂ is a mass, in tons or kilograms, usually given per year or per MWh of electricity.',
        },
      },
      {
        check: {
          ask: 'A plant emits 1,000,000 short tons of CO₂. About how many metric tons is that?',
          replies: ['1,102,000', '907,000', '1,000,000', '453,600'],
          right: 1,
          why: 'One short ton is 0.907 metric tons, so 1,000,000 × 0.907 ≈ 907,000. Going the other way, multiplying by 1.102, gives the trap answer.',
        },
      },
      {
        say: 'And the thirty-second self-check. Do it before you hand anything in, at school or at work.',
        board: {
          title: 'The thirty-second check',
          lines: [
            'Units carried through every line, and they cancel',
            'Order of magnitude: gas ~0.4, coal ~0.9–1.0 kg/kWh',
            'Direction: a better heat rate gives less CO₂',
            'Basis stated: HHV or LHV, short or metric',
          ],
        },
      },
      { say: 'Size first. If a gas plant comes out at 4 kg per kWh, you slipped a factor of ten. Catching that takes one glance at the board above.' },
      { say: 'Direction next. Make the plant more efficient in your head. Did the CO₂ go down? If not, something is upside down.' },
      { say: 'Last, the air. A burner needs some excess air to burn the fuel fully. Too much, and you heat air for nothing and lose it up the stack.' },
      { pause: 'Questions before the lab? Any one of the five traps is fair game on the final test.' },
      {
        lab: {
          title: 'Reading the stack’s oxygen',
          at: 0,
          intro: 'Come to the demonstration table. A small gas burner heats a water coil, and a flue gas analyzer probe sits in its flue.',
          steps: [
            {
              do: 'Light the burner at its normal setting and read the analyzer',
              see: 'Oxygen reads 3.0 percent, carbon monoxide 12 parts per million, and the flue gas is 180 °C. A clean, healthy flame.',
            },
            {
              do: 'Estimate the excess air from the oxygen',
              ask: 'A common rule is excess air ≈ O₂ ÷ (20.9 − O₂). At 3.0% oxygen, about how much excess air is this burner using?',
              replies: ['About 3%', 'About 17%', 'About 50%', 'About 85%'],
              right: 1,
              why: '3.0 ÷ (20.9 − 3.0) = 3.0 ÷ 17.9 = 0.17, about 17 percent more air than the chemistry strictly needs. Typical for a well-tuned gas burner.',
            },
            {
              do: 'Open the air damper wide',
              see: 'Oxygen climbs to 8 percent and the flue temperature falls a little, but the coil’s water warms more slowly. More heat now leaves with the extra air.',
            },
            {
              do: 'Close the damper too far, then put it back',
              ask: 'With too little air, the oxygen drops below 1% and one reading shoots up. Which?',
              replies: ['Carbon monoxide', 'Nitrogen', 'Water temperature'],
              right: 0,
              why: 'Without enough oxygen the carbon does not fully burn to CO₂, and poisonous CO rises fast. This is why tuning is done with an analyzer, never by eye.',
            },
          ],
          record: 'In your own words: why is too much air wasteful, and why is too little dangerous?',
          after: 'Boiler techs do this exact tune-up every year on real burners. It is one of the cheapest efficiency gains there is.',
        },
      },
      {
        note: {
          prompt: 'List the five unit traps in your own words, with one example of each.',
          example: 'MW vs MWh: a 100 MW plant for 10 hours makes 1,000 MWh. Short vs metric: 1 short ton is 0.907 t. And so on for the other three.',
        },
      },
      { say: 'That ends Practice. Next unit, we go to work: real plants, real managers, real reports, and the safety rules that keep people alive.' },
    ],
    recap: [
      'CO₂ per kWh = heat rate in MMBtu/kWh × the fuel’s emission factor in kg/MMBtu; EPA gives 53.06 for natural gas (HHV).',
      'MW is a rate and MWh an amount; a short ton is 0.907 metric tons; always state LHV or HHV.',
      'A quick check of units, size and direction catches most mistakes before anyone else sees them.',
      'Flue gas oxygen shows excess air: too much wastes heat up the stack, too little makes carbon monoxide.',
    ],
    words: [
      { term: 'emission factor', means: 'the mass of a pollutant released per unit of fuel heat, such as kg CO₂ per MMBtu' },
      { term: 'MMBtu', means: 'one million British thermal units, the usual U.S. unit for fuel energy' },
      { term: 'excess air', means: 'air supplied beyond what the fuel’s chemistry strictly needs to burn' },
      { term: 'flue gas analyzer', means: 'an instrument that reads oxygen, CO and temperature in a burner’s exhaust' },
      { term: 'metric ton', means: '1,000 kg (also written tonne or t); a U.S. short ton is 2,000 lb, or 907 kg' },
    ],
    homework: {
      deed: 'Compute CO₂ per MWh for two real plants from published data',
      how: '1. Open EIA’s average heat rate table (the link). 2. Write the latest average heat rates for natural gas and coal plants. 3. Using EPA’s factors (53.06 kg/MMBtu for gas; for coal look up “EPA emission factors for greenhouse gas inventories”), compute kg CO₂ per MWh for each. 4. Run the thirty-second check on each line. Save the page.',
      link: 'https://www.eia.gov/electricity/annual/html/epa_08_01.html',
    },
  },
  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'enrg301-9',
    title: 'On the job: the plant whose heat rate crept up',
    minutes: 13,
    goals: [
      'Trace a rising heat rate to its likely causes using plant data',
      'Put a dollar figure on a heat rate loss',
      'Report the finding to a plant manager in a short, clear email',
    ],
    steps: [
      {
        say: 'Today you are a performance engineer at a 500 MW combined-cycle plant. Monday morning, the plant manager forwards you a chart and one line: why?',
        board: {
          title: 'The Case: Heat Rate Creep',
          lines: [
            'Net heat rate up 150 Btu/kWh over three months',
            'Same fuel, same load schedule',
            'Your tools: the plant historian and a spreadsheet',
            'Your deliverable: a short email with a cost and a fix',
          ],
        },
      },
      { say: 'Heat rate is the plant’s fuel per kWh, so a rise means burning more gas for the same power. You learned that in unit one. Now it is money.' },
      { say: 'First, the data. Plants log thousands of tags every few seconds into a historian: pressures, temperatures, flows, megawatts. You pull trends from it.' },
      {
        say: 'Before blaming a machine, correct for the weather. A gas turbine breathes air, and hot, thin air cuts its output and raises its heat rate.',
        board: {
          title: 'Rule out the weather first',
          lines: [
            'Gas turbine ratings are at ISO: 15 °C, sea level, 60% RH',
            'Hot days: less air mass, less output, higher heat rate',
            'Three months into summer can explain part of a rise',
            'Correct to standard conditions, then compare',
          ],
        },
      },
      {
        check: {
          ask: 'Heat rate rose from March to June. What should you check before calling a machine faulty?',
          replies: ['The fuel price', 'The ambient air temperature over the same months', 'The plant’s staffing', 'Nothing; heat rate never depends on weather'],
          right: 1,
          why: 'Warmer inlet air lowers a gas turbine’s air mass flow and raises heat rate. A rise that matches the weather may be normal; only what is left after correcting is degradation.',
        },
      },
      { say: 'Say the correction explains 50 of the 150. You still have 100 Btu per kWh of real loss. Now look at the machines in the order they usually drift.' },
      {
        say: 'Three places drift most in a combined-cycle plant. Each leaves a fingerprint in the data.',
        board: {
          title: 'Usual suspects and their fingerprints',
          lines: [
            'Compressor fouling: less airflow, lower discharge pressure',
            'Fix: online and offline water washes',
            'Condenser fouling: back pressure up at the same load',
            'Fix: clean the tubes, check the cooling water',
            'Also check: inlet filter pressure drop, HRSG leaks',
          ],
        },
      },
      { say: 'Here the historian shows compressor discharge pressure down two percent at full load, and the condenser normal. A dirty compressor, then.' },
      { say: 'Recall unit two: the compressor eats half the turbine’s work, so a fouled one costs dearly. An offline wash at the next outage wins most of it back.' },
      {
        check: {
          ask: 'At the same load, condenser back pressure has risen steadily. What does that point to?',
          replies: ['A dirty gas turbine compressor', 'Fouled condenser tubes or warm cooling water', 'A better steam turbine', 'Lower fuel heating value'],
          right: 1,
          why: 'A higher back pressure means hotter heat rejection, which cuts the steam turbine’s work. Fouled tubes or warmer cooling water are the usual causes.',
        },
      },
      { say: 'Formal tests follow written codes: ASME PTC 46 for a whole plant, PTC 22 for gas turbines. That is how results can be trusted in contracts.' },
      {
        say: 'A manager decides with dollars. So turn the extra heat rate into a yearly fuel bill, one line at a time.',
        board: {
          title: 'From Btu to dollars',
          lines: [
            'Yearly kWh = MW × 1,000 × 8,760 × capacity factor',
            'Extra fuel (Btu) = yearly kWh × extra heat rate',
            'MMBtu = Btu ÷ 1,000,000',
            'Cost = MMBtu × fuel price ($/MMBtu)',
          ],
        },
      },
      {
        solve: {
          title: 'What heat rate creep costs',
          prompt: 'A 500 MW plant runs at a 60% capacity factor. Its heat rate has risen by 150 Btu/kWh. Gas costs $3.50 per MMBtu. What does the rise cost in fuel per year, in dollars?',
          answer: 1379700,
          tolerance: 3000,
          unit: 'dollars per year',
          hints: [
            'Yearly energy: 500,000 kW × 8,760 h × 0.60 = 2,628,000,000 kWh.',
            'Extra fuel: 2.628 billion × 150 Btu = 394,200 MMBtu. Multiply by $3.50.',
          ],
          solution: 'Energy: 500,000 × 8,760 × 0.60 = 2.628 billion kWh. Extra heat: × 150 Btu = 394.2 billion Btu = 394,200 MMBtu. Cost: 394,200 × $3.50 = $1,379,700 a year.',
          after: 'Almost $1.4 million a year; the 100 Btu/kWh from fouling is about $920,000 of it. A wash costs a small fraction of that.',
        },
      },
      { say: 'Now write the email. A manager reads the first two lines and decides. Put the finding, the cost and the recommendation there.' },
      { pause: 'Questions on the case before you write? Ask about the data, the causes or the dollars.' },
      {
        code: {
          title: 'Email to the plant manager',
          kind: 'write',
          prompt: 'Write a short email to the plant manager explaining the heat rate rise, its yearly cost and what you recommend. Lead with the answer.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Names the heat rate', uses: 'heat rate', flags: 'i' },
            { name: 'Gives a dollar cost', uses: '\\$\\s?\\d' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Mentions the compressor', uses: 'compressor', flags: 'i' },
          ],
          hints: [
            'Start with one sentence that answers “why”: most of the rise is compressor fouling, the rest is summer weather.',
            'Then the cost: $1.4 million a year in all, about $0.9 million of it from fouling. Then the fix and when, then how you will check it.',
          ],
          solution: 'Subject: Heat rate rise: cause and fix\n\nHi Maria,\n\nMost of the 150 Btu/kWh heat rate rise since March is compressor fouling on the gas turbine. About 50 Btu/kWh is warmer weather, which is normal.\n\nIn all, the rise costs about $1.4 million a year in extra gas at $3.50 per MMBtu. The fouling share, about $0.9 million, is the part we can win back. Compressor discharge pressure is down 2% at full load; the condenser looks normal.\n\nI recommend an offline compressor wash at the outage on the 14th, and a check of the inlet filters the same day. I will rerun the corrected heat rate the week after and send you the result.\n\nThanks,\nSam',
          review: 'Does it lead with the cause, give the yearly cost with its basis, recommend a specific action and date, and say how the result will be checked?',
          after: 'Short, numbered, actionable. Managers forward emails like that up the chain.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order you would work through a heat rate rise, from first check to last.',
          example: 'Correct for weather first, then look at the compressor, the condenser and the filters in the historian, then put a dollar cost on the loss and recommend a fix.',
        },
      },
      { say: 'Next time, the most important rules on any plant floor: how not to get hurt by steam, spinning metal and stored energy.' },
    ],
    recap: [
      'A rising heat rate means more fuel per kWh; correct for ambient temperature before blaming equipment.',
      'Compressor fouling and condenser fouling are the usual drifts, each with its own fingerprint in historian data.',
      'Cost = energy per year × extra Btu/kWh × fuel price; small heat rate changes cost large plants millions.',
      'Report to managers with the answer first: the cause, the cost, the recommendation and how you will check it.',
    ],
    words: [
      { term: 'historian', means: 'the plant database that records sensor readings over time' },
      { term: 'performance engineer', means: 'the engineer who tracks and improves a plant’s efficiency and output' },
      { term: 'ISO conditions', means: 'the standard rating conditions for gas turbines: 15 °C, sea level, 60% humidity' },
      { term: 'compressor fouling', means: 'dirt building up on compressor blades, cutting airflow and efficiency' },
      { term: 'back pressure', means: 'the pressure at the steam turbine’s exhaust, set by the condenser' },
      { term: 'ASME PTC', means: 'the ASME Performance Test Codes, the standard methods for testing plant equipment' },
    ],
    homework: {
      deed: 'Cost a heat rate loss and write the email you would send',
      how: '1. Pick a real plant on EIA’s electricity data browser and note its capacity and a recent year’s generation. 2. Assume its heat rate rose 100 Btu/kWh and look up a current natural gas price on EIA’s natural gas page. 3. Compute the yearly fuel cost of the rise. 4. Write a 100–150 word email to an imaginary manager: cause, cost, recommendation, follow-up. Save it as a document.',
      link: 'https://www.eia.gov/naturalgas/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'enrg301-10',
    title: 'On the job: safety around steam and spinning metal',
    minutes: 13,
    goals: [
      'Name the main hazards in a power plant and the rule that governs each',
      'Walk through lockout/tagout before work on a turbine',
      'Explain what an overspeed trip protects and check its set point',
    ],
    steps: [
      {
        say: 'A plant turns huge energy into electricity every second. Every bit of that energy can hurt you if it is released at the wrong time.',
        board: {
          title: 'Safety on the Plant Floor',
          lines: [
            'The hazards: steam, rotating machines, electricity, spaces',
            'Lockout/tagout: making a machine safe to touch',
            'Overspeed protection on the turbine',
            'Ethics: when to stop the job',
          ],
        },
      },
      { say: 'In the U.S., OSHA sets the workplace rules. Plants also follow codes like the ASME Boiler and Pressure Vessel Code for anything under pressure.' },
      {
        say: 'Learn the four big hazards and the rules that go with them. You will hear these names on day one of any plant job.',
        board: {
          title: 'Hazards and their rules (U.S.)',
          lines: [
            'Stored energy: lockout/tagout, OSHA 29 CFR 1910.147',
            'Electrical arc flash: NFPA 70E',
            'Confined spaces: permit entry, OSHA 29 CFR 1910.146',
            'Pressure vessels: ASME Boiler & Pressure Vessel Code',
          ],
        },
      },
      { say: 'Steam deserves its own warning. Superheated steam from a pinhole leak is invisible near the hole and can cut skin. Never feel for a leak by hand.' },
      { say: 'Operators walk suspect lines holding a long stick or broom handle ahead of them. If the end gets cut or scorched, they stop and back away.' },
      {
        check: {
          ask: 'You hear a loud hiss near a steam line but see no cloud close to the pipe. What do you do?',
          replies: ['Feel along the pipe to find the leak', 'Stop, back away and report it so the line is isolated', 'Wrap the area in a rag', 'Ignore it; no cloud means no steam'],
          right: 1,
          why: 'High-pressure superheated steam is invisible until it cools a short way from the leak. Stop, get clear, warn others and report it so the line can be isolated.',
        },
      },
      {
        say: 'Lockout/tagout is how a crew makes a machine safe to work on. Every source of energy is cut off, locked, and proven off.',
        board: {
          title: 'Lockout/tagout in order',
          lines: [
            '1 Prepare: list every energy source',
            '2 Notify affected workers; shut the machine down',
            '3 Isolate: valves shut, breakers open',
            '4 Lock and tag: your own lock, your own key',
            '5 Release stored energy, then VERIFY it is dead',
          ],
        },
      },
      { say: 'Each person working on the machine hangs a lock. The machine cannot restart until the last lock comes off, and only its owner removes it.' },
      { say: 'Verify is the step people skip, and the one that saves lives. You try to start it, read the gauge, test the circuit. Only then do hands go in.' },
      { pause: 'Questions before the walk-through? Safety questions are never too basic. Plant crews ask them every morning.' },
      {
        lab: {
          title: 'A lockout on the bench turbine',
          at: 2,
          intro: 'Come to the turbine bench. Its coupling needs checking, so we will lock it out exactly as a crew would on the real thing.',
          steps: [
            {
              do: 'List the energy sources on the bench',
              ask: 'Which list is complete for the little turbine-generator?',
              replies: ['Steam only', 'Steam, the generator’s electricity, and the spinning shaft', 'Electricity only'],
              right: 1,
              why: 'Steam can turn the shaft, the generator can stay energized, and a spinning rotor stores energy. Every source must be isolated, not just the obvious one.',
            },
            {
              do: 'Close the steam valve and open the generator breaker',
              see: 'Rosalind shows you how the valve handle and breaker each take a lockout device. You hang your own padlock and a tag with your name and the date.',
            },
            {
              do: 'Open the drain to bleed the trapped steam',
              see: 'A short hiss from the drain, then nothing. The pressure gauge falls to zero. That trapped steam was stored energy waiting behind the valve.',
            },
            {
              do: 'Press the start button and read the gauges',
              ask: 'Nothing moves and every gauge reads zero. What does this step prove?',
              replies: ['That the machine is broken', 'That isolation worked before anyone touches it', 'Nothing; it is optional'],
              right: 1,
              why: 'This is the verify step. You prove the machine cannot start and holds no pressure. Only then is it safe to put hands on the coupling.',
            },
          ],
          record: 'In your own words: why does each worker hang their own lock, not one lock for the crew?',
          after: 'Own lock, own key, verify before touching. That rule has saved more lives in plants than any machine guard.',
        },
      },
      { say: 'Now the turbine’s own protection. A 60 hertz generator with two poles spins at exactly 3,600 rpm. If the load is lost, it speeds up fast.' },
      {
        say: 'An overspeed trip shuts the steam valves if the speed passes a set point. It is tested on a schedule, because it must work the one time it is needed.',
        board: {
          title: 'Overspeed protection',
          lines: [
            'Two-pole, 60 Hz: 3,600 rpm; 50 Hz: 3,000 rpm',
            'Lost load → the rotor speeds up within seconds',
            'Trip set point: commonly about 110% of rated speed',
            'Trip closes the stop valves and cuts the steam',
            'Tested on a schedule, never bypassed to keep running',
          ],
        },
      },
      {
        solve: {
          title: 'Checking an overspeed set point',
          prompt: 'A two-pole steam turbine-generator runs at 3,600 rpm on a 60 Hz grid. Its overspeed trip is set at 110% of rated speed. At what speed should it trip, in rpm?',
          answer: 3960,
          tolerance: 1,
          unit: 'rpm',
          accept: ['3,960'],
          hints: [
            '110 percent means 1.10 times the rated speed.',
            'Multiply 3,600 by 1.10.',
          ],
          solution: '3,600 rpm × 1.10 = 3,960 rpm.',
          after: 'If a test shows it tripping at 4,100, that is not a footnote. That machine stays down until the trip is fixed.',
        },
      },
      {
        check: {
          ask: 'A supervisor asks you to bypass a failing overspeed trip so the unit can meet tonight’s peak. What is the right answer?',
          replies: ['Bypass it and watch the speed closely', 'Refuse and report it; the unit runs only with working protection', 'Bypass it only for an hour', 'Ask a coworker to do it instead'],
          right: 1,
          why: 'Protection exists for the moment nobody expects. Engineers must hold public and worker safety first; stop-work authority exists for exactly this, and you put it in writing.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of lockout/tagout in your own words, and circle the one most often skipped.',
          example: 'Prepare, notify and shut down, isolate, lock and tag, release stored energy and verify. Verify is the one skipped.',
        },
      },
      { say: 'Every U.S. engineer’s code of ethics, such as the NSPE code, puts the safety of the public first. Above the schedule, above the client.' },
      { say: 'Next time we follow a plant’s emissions from the stack to the government report, and why those numbers must be honest to the last ton.' },
    ],
    recap: [
      'Plant hazards include stored energy, arc flash, confined spaces and pressure; in the U.S. OSHA rules, NFPA 70E and the ASME code govern them.',
      'Lockout/tagout: prepare, notify and shut down, isolate, lock and tag with your own lock, release stored energy, then verify.',
      'Superheated steam leaks are invisible near the hole; never feel for one by hand.',
      'An overspeed trip, often near 110% of rated speed, closes the steam valves; it is tested and never bypassed.',
    ],
    words: [
      { term: 'lockout/tagout', means: 'isolating and locking every energy source of a machine before work, then proving it is dead' },
      { term: 'stored energy', means: 'energy left in a machine after shutdown: pressure, heat, a spinning rotor, a charged circuit' },
      { term: 'arc flash', means: 'an explosive electrical fault through air, governed in the U.S. by NFPA 70E' },
      { term: 'overspeed trip', means: 'a protection that shuts off a turbine’s steam if it spins too fast' },
      { term: 'stop-work authority', means: 'the right and duty of any worker to halt a job they believe is unsafe' },
    ],
    homework: {
      deed: 'Read OSHA’s lockout/tagout page and write a one-page checklist',
      how: '1. Read OSHA’s page on the control of hazardous energy (the link). 2. Pick a machine you know that has more than one energy source, such as a lawn mower or a car. Do not open or work on it; this is paper only. 3. Write a one-page lockout checklist for it: every energy source, how it would be isolated, and how it would be verified. 4. Save the page.',
      link: 'https://www.osha.gov/control-hazardous-energy',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'enrg301-11',
    title: 'On the job: from the stack to the emissions report',
    minutes: 13,
    goals: [
      'Describe how U.S. plants measure and report their emissions',
      'Compute a unit’s yearly CO₂ from its generation and heat rate',
      'Explain why emissions data must be honest and how it is checked',
    ],
    steps: [
      {
        say: 'Today the environmental manager stops by your desk. The yearly report is due, and she wants your estimate of the unit’s CO₂ to check the monitors.',
        board: {
          title: 'The Case: The Yearly Report',
          lines: [
            'Unit: a gas-fired combined-cycle block',
            'Measured: stack monitors log every hour',
            'Your job: an independent estimate to cross-check',
            'Then: a clear note on whether the two agree',
          ],
        },
      },
      { say: 'Big U.S. power units carry continuous emissions monitoring systems, CEMS: analyzers and flow meters in the stack, logging every hour.' },
      {
        say: 'Here are the main U.S. programs you will hear named. Check your state’s rules too; some add their own.',
        board: {
          title: 'Who measures and reports (U.S.)',
          lines: [
            'CEMS for power units: EPA rules at 40 CFR Part 75',
            'Data published in EPA’s Clean Air Markets data',
            'Greenhouse Gas Reporting Program: 40 CFR Part 98',
            'Facilities over 25,000 t CO₂e a year must report',
            'eGRID: EPA’s summary of every plant’s emissions',
          ],
        },
      },
      { say: 'Monitors drift, so they are checked on a schedule against reference gases and test runs. If one fails, the rules say what value to fill in.' },
      { say: 'That fill-in value is usually a cautious high one. The plant cannot gain from a broken monitor.' },
      {
        check: {
          ask: 'Why do the rules fill missing monitor data with a cautious high value?',
          replies: ['To punish the plant', 'So a broken monitor can never make emissions look lower', 'Because high values are easier to compute', 'To make reports round numbers'],
          right: 1,
          why: 'If gaps were filled with low values, a plant could gain by letting monitors fail. A conservative fill removes that temptation and keeps the totals honest.',
        },
      },
      { say: 'Now your cross-check. You learned the method in unit two: energy times heat rate gives fuel; fuel times the emission factor gives CO₂.' },
      {
        say: 'Lay it out so a reviewer can follow each line. Here is the shape of the calculation.',
        board: {
          title: 'Yearly CO₂ from generation',
          lines: [
            'Generation (MWh) × 1,000 = kWh',
            'kWh × heat rate (Btu/kWh) ÷ 10⁶ = MMBtu of fuel',
            'MMBtu × 53.06 kg = kg CO₂ (natural gas, HHV)',
            'kg ÷ 1,000 = metric tons',
          ],
        },
      },
      {
        solve: {
          title: 'A combined-cycle block’s yearly CO₂',
          prompt: 'The block generated 2,000,000 MWh this year at an average heat rate of 7,500 Btu/kWh (HHV). Natural gas emits 53.06 kg CO₂ per MMBtu. What are its yearly CO₂ emissions, in metric tons?',
          answer: 795900,
          tolerance: 1000,
          unit: 'metric tons',
          hints: [
            'Fuel: 2,000,000,000 kWh × 7,500 Btu = 15,000,000 MMBtu.',
            '15,000,000 × 53.06 kg = 795,900,000 kg. Divide by 1,000.',
          ],
          solution: '2,000,000 MWh = 2.0 billion kWh. × 7,500 Btu/kWh = 15 trillion Btu = 15,000,000 MMBtu. × 53.06 = 795,900,000 kg = 795,900 metric tons of CO₂.',
          after: 'About 0.40 tons per MWh, which matches what we found for gas plants in unit one. The cross-check passes the size test.',
        },
      },
      {
        say: 'The monitors reported 812,000 tons. Your estimate is 795,900. That is two percent apart. Is that a problem?',
        board: {
          title: 'Monitors vs estimate',
          lines: [
            'CEMS total: 812,000 t CO₂',
            'Your estimate: 795,900 t CO₂',
            'Gap: 16,100 t, about 2%',
            'Usual causes: average heat rate, gas carbon content',
          ],
        },
      },
      {
        check: {
          ask: 'Your estimate and the monitors differ by 2%. What is the sensible next step?',
          replies: ['Change the monitor data to match yours', 'Note the gap and its likely causes; a few percent is usual', 'Report your number instead', 'Ignore the monitors'],
          right: 1,
          why: 'Two methods rarely agree exactly: the heat rate is an average and the fuel’s carbon varies. You never edit measured data; you explain the gap and flag it if it is large.',
        },
      },
      { say: 'Two percent is within what we expect. A twenty percent gap would mean a broken monitor, a wrong heat rate, or a units slip. Then you dig.' },
      { say: 'The ethics here are plain. Emissions reports are legal documents. Knowingly falsifying them is a federal crime in the U.S.' },
      { say: 'Your job is to be the person in the room who says, “the numbers are the numbers.” That is what makes an engineer worth trusting.' },
      { pause: 'Any questions about monitors, reports or the calculation? This is real work many young engineers do in their first year.' },
      {
        explain: {
          ask: 'Explain to the environmental manager, in a few sentences, how your estimate was made and why it differs a little from the monitors.',
          look: ['heat rate', 'emission factor', 'monitors', 'percent'],
          model: 'I multiplied the year’s generation by the average heat rate to get the fuel burned, then by EPA’s natural gas factor of 53.06 kg per MMBtu. That gives 795,900 tons, about 2 percent below the monitors. The gap is normal: the heat rate is a yearly average and the gas’s carbon content varies.',
        },
      },
      { say: 'Next time, the biggest decision of all: a city asks which kind of plant to build. You will use every tool from this course.' },
    ],
    recap: [
      'Large U.S. power units measure emissions hourly with CEMS under 40 CFR Part 75; greenhouse gases are reported under Part 98.',
      'Yearly CO₂ = generation × heat rate × emission factor; for gas about 0.4 t per MWh.',
      'An independent estimate cross-checks the monitors; a few percent apart is normal, a big gap means something is wrong.',
      'Emissions reports are legal documents: measured data is never edited to fit, and falsifying it is a crime.',
    ],
    words: [
      { term: 'CEMS', means: 'continuous emissions monitoring system: stack analyzers and flow meters that log emissions hourly' },
      { term: 'GHGRP', means: 'EPA’s Greenhouse Gas Reporting Program, for large emitters in the U.S.' },
      { term: 'eGRID', means: 'EPA’s database of emissions and generation for nearly every U.S. power plant' },
      { term: 'substitute data', means: 'the cautious values the rules require when a monitor’s data is missing' },
      { term: 'CO₂e', means: 'carbon dioxide equivalent: other greenhouse gases counted as the CO₂ with the same warming effect' },
    ],
    homework: {
      deed: 'Cross-check a real plant’s reported CO₂ with your own estimate',
      how: '1. Open EPA’s eGRID data (the link) and pick one gas-fired plant. 2. Write its yearly generation (MWh) and its reported CO₂. 3. Using a heat rate of 7,500 for combined cycle or 10,000 for a simple-cycle plant, estimate its CO₂ yourself. 4. Write three sentences: your number, theirs, and why they may differ. Save it.',
      link: 'https://www.epa.gov/egrid',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'enrg301-12',
    title: 'On the job: advising a city on new capacity',
    minutes: 14,
    goals: [
      'Compare options for a utility’s new need by cost, capacity factor and dispatchability',
      'Compute the cost per kWh of a peaking plant that runs rarely',
      'Write a short recommendation memo a council can act on',
    ],
    steps: [
      {
        say: 'Last case of the unit. A small city’s utility needs 100 MW more on its summer evening peak. They hire your firm to compare options.',
        board: {
          title: 'The Case: 100 MW for the Peak',
          lines: [
            'Need: 100 MW for a few hundred hours a year',
            'Option A: a simple-cycle gas peaker',
            'Option B: a four-hour battery',
            'Option C: a share of a combined-cycle plant',
            'Deliverable: a one-page memo to the council',
          ],
        },
      },
      { say: 'Utilities plan this in an integrated resource plan, an IRP: a public document forecasting demand and comparing resources. Many states require one.' },
      { say: 'The cost data comes from bids and public sources: EIA’s outlook assumptions, NREL’s Annual Technology Baseline, and Lazard’s yearly cost study.' },
      {
        say: 'Start with the need, not the technology. Peak needs run few hours. That changes everything about cost.',
        board: {
          title: 'How often a plant runs changes its cost',
          lines: [
            'Capital cost is paid every year, run or not',
            'Low capacity factor → capital spread over few kWh',
            'Peaker: cheap to build, costly fuel, runs ~5–15%',
            'Combined cycle: costly to build, cheap per kWh at 50%+',
            'Battery: no fuel, but limited hours of storage',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a peaker’s cost per kWh look so high next to a combined-cycle plant’s?',
          replies: ['Its fuel is a different gas', 'Its yearly capital cost is spread over very few kWh', 'Peakers are always badly built', 'It is paid in a different currency'],
          right: 1,
          why: 'At a 10% capacity factor, each kW makes only 876 kWh a year to pay its capital. The cost per kWh is high, but the city needs it for only a few hours.',
        },
      },
      { say: 'Recall the levelized cost from unit one. Same method, but now the low capacity factor is the whole story. Work it out.' },
      {
        solve: {
          title: 'A peaker’s cost per kWh',
          prompt: 'A peaker costs $900 per kW to build. The capital recovery factor is 0.10, fixed upkeep is $20 per kW-year, and it runs at a 10% capacity factor. Its heat rate is 10,000 Btu/kWh and gas costs $4 per MMBtu. What is its levelized cost, in cents per kWh?',
          answer: 16.56,
          tolerance: 0.1,
          unit: 'cents per kWh',
          hints: [
            'Fixed cost per kW-year: 900 × 0.10 + 20 = $110. Energy per kW-year: 8,760 × 0.10 = 876 kWh. 110 ÷ 876 = 12.56 cents.',
            'Fuel: 10,000 Btu/kWh = 0.01 MMBtu/kWh × $4 = 4.0 cents. Add the two.',
          ],
          solution: 'Capital and upkeep: 900 × 0.10 + 20 = $110 per kW-year. Energy: 8,760 × 0.10 = 876 kWh. 110 ÷ 876 = $0.1256 = 12.56 cents. Fuel: 0.01 MMBtu × $4 = 4.0 cents. Total: 16.56 cents per kWh.',
          after: 'Sixteen and a half cents, three times a combined-cycle plant’s. Yet it may still be the right answer for a rare peak.',
        },
      },
      {
        say: 'So you compare on what the city actually needs: firm megawatts at the peak hours. Lay out the trade-offs honestly.',
        board: {
          title: 'The trade-offs for this need',
          lines: [
            'Peaker: firm, starts in minutes, burns gas, emits',
            'Battery: no fuel, instant, but only ~4 hours at full power',
            'A battery fits if the peak lasts under 4 hours',
            'Combined cycle: best for steady load, oversized here',
            'Check: peak length from the city’s load data',
          ],
        },
      },
      { say: 'The deciding fact is how long the peak lasts. The load data shows the shortfall lasts about three hours on the worst days.' },
      {
        check: {
          ask: 'The shortfall lasts about three hours, a few dozen days a year. Which option fits best on these facts?',
          replies: ['A new combined-cycle plant', 'A four-hour battery, tested against the worst heat waves', 'Nothing; demand will fall', 'A new coal plant'],
          right: 1,
          why: 'A four-hour battery covers a three-hour shortfall with margin, burns no fuel, and can earn its keep shifting cheap midday power. The memo must still test the longest heat wave on record.',
        },
      },
      { say: 'Be honest about risk. A battery that is empty on day three of a heat wave is a failure. Say what would make you change the recommendation.' },
      { say: 'Ethics again: you work for the city, not for a vendor. If you hold an interest in one option, you disclose it. Engineering codes say so plainly.' },
      {
        say: 'A council member has ten minutes for your memo. Give it a shape they can read at a glance.',
        board: {
          title: 'A one-page recommendation memo',
          lines: [
            'First line: what you recommend',
            'Why: the need and one or two numbers',
            'Risk: what could make it fail, said plainly',
            'Next step: what you ask them to approve, and when',
          ],
        },
      },
      { say: 'Write for a smart reader who is not an engineer. Say “four hours of power,” not “400 MWh at a 0.25C rate.”' },
      { pause: 'Questions before you write the memo? Ask about the costs, the risks or how to word it for a council.' },
      {
        code: {
          title: 'A recommendation memo',
          kind: 'write',
          prompt: 'Write a short memo to the city council recommending one option for the 100 MW peak need. Give the recommendation first, then the main reason with a number, the main risk, and the next step.',
          starter: 'To: City Council\nFrom: \nRe: 100 MW peak capacity\n\n',
          tests: [
            { name: 'Between 90 and 190 words', words: [90, 190] },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names the battery or the peaker', uses: 'battery|peaker', flags: 'i' },
            { name: 'Names the main risk', uses: 'risk', flags: 'i' },
            { name: 'Gives a number with a unit', uses: '\\d+\\s?(MW|hours?|cents|%|percent|MWh)' },
          ],
          hints: [
            'First line after the heading: “We recommend a 100 MW, four-hour battery.”',
            'Then one paragraph on why (the three-hour shortfall, no fuel, the peaker’s 16.6 cents per kWh), one on the risk (a long heat wave) and one on the next step.',
          ],
          solution: 'To: City Council\nFrom: Okonjo Energy Advisors\nRe: 100 MW peak capacity\n\nWe recommend a 100 MW, four-hour battery to meet the summer evening peak.\n\nYour load data shows the shortfall lasts about three hours on the worst days, which a four-hour battery covers with margin. It burns no fuel and can charge on cheap midday power. A gas peaker would cost about 16.6 cents per kWh at its low run time and add emissions.\n\nThe main risk is a long heat wave that leaves too little time to recharge. Before deciding, we will test the battery against the five worst heat waves on record and price a small contract for backup power.\n\nNext step: approve that study, due in six weeks.',
          review: 'Does the memo recommend one option in its first line, support it with the need and a number, name the main risk honestly and end with a concrete next step?',
          after: 'Recommendation, reason, risk, next step. A council can vote on that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why can a source with a high cost per kWh still be the right choice for a utility?',
          example: 'Because the need may be for a few firm hours, not for lots of energy. A peaker or battery is costly per kWh but cheap per hour of peak covered.',
        },
      },
      { say: 'That ends On the Job. Next unit is yours: one real project, on the energy behind your own electricity, carried from plan to finish.' },
    ],
    recap: [
      'Utilities compare new resources in a public integrated resource plan using public cost data and bids.',
      'A plant that runs few hours spreads its capital over few kWh, so its cost per kWh is high even when it is the right fit.',
      'Match the option to the need: how many megawatts, for how many hours, and how reliably.',
      'A good memo gives the recommendation first, the reason with a number, the honest risk and the next step, and discloses any conflict.',
    ],
    words: [
      { term: 'peaker', means: 'a plant built to run only during the highest-demand hours, often a simple-cycle gas turbine' },
      { term: 'IRP', means: 'integrated resource plan: a utility’s public long-term plan for meeting demand' },
      { term: 'firm capacity', means: 'power a resource can be counted on to deliver when it is needed' },
      { term: 'storage duration', means: 'how many hours a battery can deliver its rated power before it is empty' },
      { term: 'conflict of interest', means: 'a personal stake that could bias professional advice, which must be disclosed' },
    ],
    homework: {
      deed: 'Read part of a real utility resource plan and summarize its choice',
      how: '1. Search for “integrated resource plan” and your state or utility’s name, and open the latest one (most are free PDFs). 2. Find its summary or preferred portfolio. 3. Write a half-page memo: what new resources it picks, for what need, and one risk it names. 4. Save the memo.',
      link: 'https://atb.nrel.gov/',
    },
  },
  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'enrg301-13',
    title: 'Your project: planning the power-behind-your-plug report',
    minutes: 13,
    goals: [
      'Write the question your project will answer about your own electricity',
      'List the data you need and where each piece comes from',
      'Turn a year of bills into the average power your home draws',
    ],
    steps: [
      {
        say: 'For the last four lessons you run one real project: a report on the energy behind your own electricity, from the plant’s fuel to your plug.',
        board: {
          title: 'Your Project: The Power Behind Your Plug',
          lines: [
            '13 Plan: the question, the data, the sheet',
            '14 Do: build the numbers from fuel to outlet',
            '15 Check and improve: test it, get it reviewed',
            '16 Finish and show: a one-page report you keep',
          ],
        },
      },
      { say: 'Everything you learned feeds it: heat rates, plant efficiency, emission factors, capacity factor, and the habit of checking units.' },
      {
        say: 'Start with a question, written down. A good one is answerable with public data and ends in a decision you could really make.',
        board: {
          title: 'Your project question',
          lines: [
            'How much electricity do I use in a year?',
            'Which plants and fuels make it, in my region?',
            'How much fuel and CO₂ is behind it?',
            'Which one change would cut it the most?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best project question for this report?',
          replies: ['Is energy good or bad?', 'What fuel and CO₂ are behind my home’s yearly kWh, and what change cuts it most?', 'How do all power plants work?', 'Why is my bill so high?'],
          right: 1,
          why: 'It is specific, it can be answered with your bills and public data, and it ends in a decision. The others are too broad, or are about price rather than energy.',
        },
      },
      {
        say: 'Now the data. Every number needs a source you can name, so a reader can check it. These are free.',
        board: {
          title: 'Your data and its sources',
          lines: [
            'Your kWh: 12 months of bills or the utility’s online account',
            'Your region: EPA Power Profiler (ZIP code → eGRID region)',
            'CO₂ rate: eGRID lb CO₂ per MWh for your region',
            'Fuel mix: your utility’s fuel mix or power content label',
            'Heat rates: EIA’s average heat rate table',
          ],
        },
      },
      { say: 'No bills of your own? Ask a family member for the yearly kWh. Failing that, a typical U.S. home uses about 10,000 to 11,000 kWh a year.' },
      { say: 'Safety first. Read a meter only from outside its cover, and never open an electrical panel. This project is reading and arithmetic only.' },
      { say: 'Privacy too. Keep account numbers and your address out of anything you share. A report needs your kWh and region, nothing more.' },
      {
        check: {
          ask: 'Your bill shows a meter number and your address. What goes in the shared report?',
          replies: ['Both, for honesty', 'Neither; only the kWh and your region', 'The meter number only', 'A photo of the whole bill'],
          right: 1,
          why: 'The report needs the energy numbers and the eGRID region, not personal details. Removing private data is part of a professional report.',
        },
      },
      {
        say: 'Lay out the spreadsheet before you fill it. Engineers keep inputs, calculations and results apart, with a units column.',
        board: {
          title: 'The sheet’s layout',
          lines: [
            'Tab 1 Inputs: each number, its unit, its source',
            'Tab 2 Calc: formulas only, pointing at inputs',
            'Tab 3 Results: the answers and one chart',
            'Shade inputs; never type a number into a formula',
          ],
        },
      },
      { say: 'Why a units column? Because next week you will not remember whether that cell was kWh or MWh. The sheet must remember for you.' },
      { say: 'Warm up with the first real number: your home’s average power. A year of kWh divided by the hours in a year.' },
      {
        solve: {
          title: 'Your home’s average power',
          prompt: 'A household used 10,800 kWh last year. A year has 8,760 hours. What is its average power draw, in kW?',
          answer: 1.23,
          tolerance: 0.01,
          unit: 'kW',
          accept: ['1.233'],
          hints: [
            'Energy ÷ time = average power. kWh ÷ h = kW.',
            '10,800 ÷ 8,760.',
          ],
          solution: '10,800 kWh ÷ 8,760 h = 1.23 kW.',
          after: 'About one and a quarter kilowatts, around the clock. A big power plant serves several hundred thousand homes like it.',
        },
      },
      { say: 'Keep that number. Next lesson, it travels back up the wires to the plant and becomes fuel and CO₂.' },
      { pause: 'Questions on the plan? Ask now about the data, the sources or the sheet. A clear plan saves you an hour later.' },
      {
        note: {
          prompt: 'Write your project question, then list each number you need with the place you will get it.',
          example: 'Question: what fuel and CO₂ are behind my home’s 10,800 kWh a year? Data: kWh from my bills, my eGRID region and its CO₂ rate from EPA, my utility’s fuel mix, heat rates from EIA.',
        },
      },
      { say: 'Your homework is the plan itself. Do it carefully: the next three lessons are built on it.' },
    ],
    recap: [
      'The project traces your own electricity back to the plant: kWh used, the fuel burned for it, and the CO₂ it made.',
      'Start with one answerable question that ends in a decision you could really make.',
      'Every input has a named, free source: your bills, EPA’s Power Profiler and eGRID, your utility’s fuel mix, EIA’s heat rates.',
      'Keep inputs, calculations and results on separate tabs, and keep private details out of anything shared.',
    ],
    words: [
      { term: 'eGRID subregion', means: 'one of the regions EPA uses to report the emissions of the power that serves a ZIP code' },
      { term: 'output emission rate', means: 'pounds of a pollutant per MWh of electricity generated in a region' },
      { term: 'fuel mix disclosure', means: 'a utility’s statement of the share of its power from each source' },
      { term: 'average power', means: 'energy used divided by the time it took, such as kWh ÷ hours = kW' },
    ],
    homework: {
      deed: 'Write your project plan: question, data and sources, sheet layout',
      how: '1. Write your project question. 2. Get 12 months of electricity use in kWh, from your bills, your online account, a family member, or the typical 10,000–11,000 kWh if none is available (say which). 3. Enter your ZIP code in EPA’s Power Profiler and write your eGRID region and its CO₂ rate. 4. Find your utility’s fuel mix. 5. Make the three-tab sheet and type in the inputs with units and sources. Save it as Project Plan.',
      link: 'https://www.epa.gov/egrid/power-profiler',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'enrg301-14',
    title: 'Your project: from fuel to outlet, building the numbers',
    minutes: 14,
    goals: [
      'Carry your home’s kWh back through the wires to the energy the plants must make',
      'Turn that energy into fuel burned and CO₂ released',
      'Measure one appliance yourself and add it to the model',
    ],
    steps: [
      {
        say: 'Today you build the model. Your yearly kWh goes back up the wires, into the plants, and out as fuel and CO₂.',
        board: {
          title: 'Building the Numbers',
          lines: [
            'Losses in the wires: plants make more than you use',
            'Fuel: each source’s share × its heat rate',
            'CO₂: your region’s rate × your kWh',
            'One appliance measured by hand',
          ],
        },
      },
      { say: 'Power is lost as heat in lines and transformers on the way to you. In the U.S. that is about five percent of what the plants send out.' },
      {
        say: 'So the plants must make a little more than you use. Divide by one minus the loss share.',
        board: {
          title: 'Step 1: back up the wires',
          lines: [
            'Generated = used ÷ (1 − loss share)',
            'U.S. loss share ≈ 0.05 (EIA estimate)',
            '10,800 kWh used → 10,800 ÷ 0.95',
            'Write the loss share on the Inputs tab, with source',
          ],
        },
      },
      {
        solve: {
          title: 'Energy generated for your home',
          prompt: 'A home uses 10,800 kWh a year. About 5% of the power sent out is lost on the way. How many kWh must the plants generate for it?',
          answer: 11368,
          tolerance: 10,
          unit: 'kWh',
          accept: ['11,368'],
          hints: [
            'If 5% is lost, only 95% arrives. Generated × 0.95 = used.',
            '10,800 ÷ 0.95.',
          ],
          solution: 'Generated = 10,800 ÷ (1 − 0.05) = 10,800 ÷ 0.95 = 11,368 kWh.',
          after: 'Not 11,340. Losses are a share of what is sent, so divide by 0.95 rather than multiplying by 1.05.',
        },
      },
      { say: 'Write that loss share as its own input, not buried in a formula. If you find a better figure for your state later, you change one cell.' },
      { say: 'Now fuel. Only the fossil share burns fuel. Take each fuel’s share of your utility’s mix, times the generated kWh, times that fuel’s heat rate.' },
      {
        say: 'Here is the formula for one fuel. Repeat it for each fuel in your mix and add them up.',
        board: {
          title: 'Step 2: fuel burned',
          lines: [
            'Fuel (Btu) = generated kWh × share × heat rate',
            'Gas: use EIA’s average heat rate for gas plants',
            'Coal: use EIA’s average heat rate for coal plants',
            'Wind, solar, hydro: no fuel burned',
            'Nuclear: fuel, but no CO₂ from the plant',
          ],
        },
      },
      {
        solve: {
          title: 'Gas burned for your home',
          prompt: 'The plants generate 11,368 kWh for a home. Natural gas makes 40% of the region’s power at an average heat rate of 7,500 Btu/kWh. How many MMBtu of gas are burned for this home in a year?',
          answer: 34.1,
          tolerance: 0.1,
          unit: 'MMBtu',
          accept: ['34'],
          hints: [
            'Gas share of the kWh: 11,368 × 0.40 = 4,547 kWh.',
            '4,547 × 7,500 = 34,104,000 Btu. Divide by one million.',
          ],
          solution: '11,368 × 0.40 = 4,547 kWh from gas. × 7,500 Btu/kWh = 34.1 million Btu = 34.1 MMBtu.',
          after: 'About 34 MMBtu of gas a year, just for the gas-made share of one home’s electricity.',
        },
      },
      {
        check: {
          ask: 'Your utility’s mix is 30% wind and solar. What fuel do those kWh add to your model?',
          replies: ['30% of the gas figure', 'None: wind and solar burn no fuel', 'The same as coal', 'Twice the gas figure'],
          right: 1,
          why: 'Wind and solar burn nothing, so they add zero fuel and zero stack CO₂. Their life-cycle emissions from making the equipment are small and counted differently.',
        },
      },
      {
        say: 'For CO₂, the simplest honest method uses eGRID’s rate for your region directly. It already blends all its plants.',
        board: {
          title: 'Step 3: CO₂',
          lines: [
            'CO₂ (lb) = kWh used × region rate (lb/MWh) ÷ 1,000',
            'eGRID rates are per MWh generated: losses not included',
            'So also try: generated kWh × rate, and note it',
            'Metric tons = lb ÷ 2,205',
          ],
        },
      },
      {
        check: {
          ask: 'Your region’s eGRID rate is 800 lb CO₂ per MWh. About how many pounds of CO₂ go with 10,800 kWh used?',
          replies: ['864 lb', '8,640 lb', '86,400 lb', '800 lb'],
          right: 1,
          why: '10,800 kWh is 10.8 MWh. 10.8 × 800 = 8,640 lb, or about 3.9 metric tons. Forgetting to turn kWh into MWh gives the thousand-times-too-big kind of answer.',
        },
      },
      { say: 'Write which you used, used or generated kWh, and why. Stating your method is what makes a number trustworthy.' },
      { pause: 'Questions on the three steps? Ask before the lab; the next part is hands-on.' },
      {
        lab: {
          title: 'Measuring one appliance',
          at: 0,
          intro: 'Come to the demonstration table. A plug-in power meter, the kind libraries lend, sits between the wall and a small TV and its game box.',
          steps: [
            {
              do: 'Turn the TV and game box on and read the meter',
              see: 'It reads 92 watts. The meter shows watts now and keeps a running kWh total too.',
            },
            {
              do: 'Switch them off with the remote and read it again',
              see: 'Still 8 watts. Both are in standby, waiting for the remote, the network or an update.',
            },
            {
              do: 'Work out the standby energy for a year',
              ask: '8 watts, all 8,760 hours of a year. About how much energy is that?',
              replies: ['About 7 kWh', 'About 70 kWh', 'About 700 kWh', 'About 8 kWh'],
              right: 1,
              why: '8 W × 8,760 h = 70,080 Wh = 70.08 kWh a year, for doing nothing. Multiply by the devices in a home and it adds up.',
            },
            {
              do: 'Plug them into a power strip and switch it off',
              see: 'The meter drops to 0 watts. Standby is gone, for the price of one flick of a switch.',
            },
          ],
          record: 'Write the device, its watts on and in standby, and its yearly standby kWh.',
          after: 'That is a real measurement in your model. Engineers trust one measured number over ten guesses.',
        },
      },
      { say: 'Standby is small per device but always on. That is why measuring beats guessing: the number that surprises you is usually the always-on one.' },
      { say: 'If you can borrow a meter, measure one device at home the same way, plugged into an ordinary outlet. Never open an appliance or a panel to measure it.' },
      {
        note: {
          prompt: 'Write your three steps in your own words, with the numbers you got for your own home.',
          example: 'Used 10,800 kWh; generated 11,368 kWh. Gas burned about 34 MMBtu. CO₂ at my region’s 800 lb/MWh: about 3.9 metric tons. Standby of my TV: 70 kWh a year.',
        },
      },
      { say: 'Put the measured device on its own line of the Inputs tab, with the date you measured it.' },
      { say: 'Do the homework with your own numbers. Next lesson we try hard to break your model, and then make it better.' },
    ],
    recap: [
      'About 5% of U.S. power is lost in the wires, so plants generate your use ÷ 0.95.',
      'Fuel burned = generated kWh × each fuel’s share × its heat rate; wind, solar and hydro burn none.',
      'CO₂ = kWh × your eGRID region’s rate; state whether you used kWh used or generated.',
      'One measured appliance, such as a device’s standby watts × 8,760 hours, makes the model real.',
    ],
    words: [
      { term: 'line losses', means: 'energy lost as heat in power lines and transformers between the plant and you' },
      { term: 'standby power', means: 'power a device draws while switched off but still plugged in' },
      { term: 'plug-in power meter', means: 'a device placed between an outlet and an appliance that reads watts and kWh' },
      { term: 'life-cycle emissions', means: 'emissions from making, building and disposing of a source, not just running it' },
    ],
    homework: {
      deed: 'Build your project model: wires, fuel and CO₂ for your own home',
      how: '1. Open your Project Plan sheet. 2. On the Calc tab, add formulas for generated kWh (used ÷ 0.95), fuel for each fossil source in your mix (share × heat rate), and CO₂ from your eGRID rate. 3. If you can borrow a plug-in power meter (many libraries lend them), measure one device on and in standby at an ordinary outlet and add its yearly kWh. 4. Check one formula by hand. Save a dated copy.',
      link: 'https://www.eia.gov/tools/faqs/faq.php?id=105&t=3',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'enrg301-15',
    title: 'Your project: testing and improving the model',
    minutes: 13,
    goals: [
      'Test your model by hand, against benchmarks and with a second method',
      'Tell an average emission rate from a marginal one and use each rightly',
      'Improve the model after someone else has reviewed it',
    ],
    steps: [
      {
        say: 'A model nobody has tried to break is not finished. Today you attack your own numbers, the way a reviewer at work would.',
        board: {
          title: 'Check and Improve',
          lines: [
            'Check by hand: one formula on paper',
            'Check by size: compare with benchmarks',
            'Check by method: a second way to the same answer',
            'Check by person: one reviewer, one question',
          ],
        },
      },
      { say: 'By hand first. Pick your CO₂ formula and redo it on paper with a calculator. If the sheet and the paper disagree, the sheet is usually wrong.' },
      {
        say: 'Then by size. Compare your numbers with benchmarks you already know from this course.',
        board: {
          title: 'Benchmarks for a sanity check',
          lines: [
            'U.S. home: about 10,000–11,000 kWh a year',
            'Gas power: about 0.4 kg CO₂ per kWh (unit one)',
            'Coal power: about 0.9–1.0 kg CO₂ per kWh',
            'U.S. grid: roughly 800 lb CO₂ per MWh lately',
            'Line losses: about 5%',
          ],
        },
      },
      {
        check: {
          ask: 'Your model says your home’s power made 43 metric tons of CO₂ last year. What do you suspect?',
          replies: ['A very dirty grid', 'A factor-of-ten slip, likely lb vs kg or kWh vs MWh', 'Nothing; that is normal', 'A missing month of bills'],
          right: 1,
          why: '10,800 kWh at about 0.4 kg/kWh is about 4.3 tons. Forty-three is ten times that, which points at a units slip, not at the grid.',
        },
      },
      {
        say: 'By method next. Find your CO₂ a second way and compare.',
        board: {
          title: 'Two methods, one answer',
          lines: [
            'Method A: kWh × eGRID region rate',
            'Method B: fuel by source × EPA emission factors',
            'Expect them within a few tens of percent',
            'Write the gap and the reasons beside it',
          ],
        },
      },
      { say: 'They will not match exactly. Your utility’s mix and your eGRID region are not the same thing, and eGRID’s data runs a year or two behind.' },
      {
        say: 'Now a real subtlety. The average rate says what your use is responsible for today. The marginal rate says what a change in your use would do.',
        board: {
          title: 'Average vs marginal emissions',
          lines: [
            'Average: all the region’s CO₂ ÷ all its MWh',
            'Marginal: CO₂ of the plant that ramps for a change',
            'eGRID offers a non-baseload rate as a stand-in',
            'Footprint today → average rate',
            'Savings from a change → non-baseload rate',
          ],
        },
      },
      { say: 'Why? When you save a kilowatt-hour, the wind farm keeps spinning. The plant that turns down is usually a fossil one, so the saving is worth more CO₂.' },
      {
        solve: {
          title: 'CO₂ saved by a change',
          prompt: 'You cut your use by 500 kWh a year. Your region’s average rate is 700 lb CO₂/MWh and its non-baseload rate is 1,100 lb CO₂/MWh. Using the right rate for a saving, how many pounds of CO₂ does the change avoid each year?',
          answer: 550,
          unit: 'lb',
          hints: [
            'A saving is a change, so use the non-baseload (marginal) rate.',
            '500 kWh = 0.5 MWh. Multiply by 1,100.',
          ],
          solution: 'A change in use is best judged at the non-baseload rate. 500 kWh = 0.5 MWh × 1,100 lb/MWh = 550 lb of CO₂ a year. The average rate would have said 350 lb.',
          after: 'Two hundred pounds more than the average rate suggests. Say which rate you used and why, and your report is stronger than most.',
        },
      },
      {
        check: {
          ask: 'You want to report your home’s yearly footprint, not a saving. Which rate fits?',
          replies: ['The non-baseload rate', 'The region’s average rate', 'The coal plant’s rate', 'Zero, since you pay the bill'],
          right: 1,
          why: 'A footprint shares out the region’s actual emissions over all its energy, so the average rate fits. The marginal or non-baseload rate is for judging a change.',
        },
      },
      { say: 'Neither method is wrong. Reporting both, with the gap explained, is more honest than picking the one you like.' },
      { say: 'Last, by person. Show the sheet to one person, a classmate, a parent, a coworker, and ask one question: what here would you not believe?' },
      { pause: 'Questions on testing? Ask about the benchmarks, the two methods, or average and marginal rates.' },
      {
        explain: {
          ask: 'Explain to your reviewer why you used one emission rate for your footprint and a different one for the saving.',
          look: ['average', 'marginal', 'non-baseload', 'change'],
          model: 'My footprint is my share of what the region actually emits, so I used the average rate. The saving is about what changes when I use less, and the plant that turns down is usually fossil, so I used the non-baseload rate as the marginal one.',
        },
      },
      { say: 'Listen to the reviewer’s answer without arguing. Write it down. Decide later whether to change the model, and log what you decide.' },
      { say: 'A model that has been checked four ways and reviewed is worth putting your name on. That is the standard at work.' },
      { say: 'Fix what the checks and the reviewer found, and keep a short change log. Next lesson you finish it and learn to show it off.' },
    ],
    recap: [
      'Test a model four ways: by hand, against benchmarks, by a second method, and by one outside reviewer.',
      'A result ten times off a benchmark almost always means a units slip.',
      'Use the average emission rate for a footprint and the marginal (non-baseload) rate for the effect of a change.',
      'Keep a change log: what you fixed, and why, after each check.',
    ],
    words: [
      { term: 'benchmark', means: 'a known typical value used to judge whether a result is the right size' },
      { term: 'marginal emissions', means: 'the extra emissions from the plant that ramps up or down when demand changes' },
      { term: 'non-baseload rate', means: 'eGRID’s emission rate for plants that follow demand, a stand-in for the marginal rate' },
      { term: 'change log', means: 'a dated list of what was changed in a piece of work, and why' },
    ],
    homework: {
      deed: 'Test your project model four ways and log what you fixed',
      how: '1. Redo your CO₂ line on paper. 2. Compare your kWh, CO₂ per kWh and losses with the benchmarks from the board. 3. Compute CO₂ a second way, from your fuel mix and EPA emission factors, and note the gap. 4. Look up your region’s non-baseload rate in eGRID and price one change (such as cutting standby) with it. 5. Ask one person what they would not believe, and fix it. 6. Write a five-line change log. Save the new version.',
      link: 'https://www.epa.gov/egrid/data-explorer',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'enrg301-16',
    title: 'Your project: the one-page report and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page energy report that a reader can use in two minutes',
      'Describe the project honestly on a résumé and in an interview',
      'Name the next steps toward work in power and energy engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You have a tested model. Now it becomes something you can hand to someone, and something you can talk about.',
        board: {
          title: 'Finish and Show',
          lines: [
            'One page: the answer first',
            'One recommendation, priced in kWh, dollars and CO₂',
            'A résumé line and a two-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the page. A reader should get your answer from the first three lines and your method from the last.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-line answer',
            'Key numbers: kWh, fuel, CO₂, with units',
            'Your recommendation and what it saves',
            'Method and sources, in a short box',
            'Limits: what the model leaves out',
          ],
        },
      },
      { say: 'Lead with the answer, not with how hard it was. “My home’s power made 4.3 tons of CO₂ last year; cutting standby saves the most for the least.”' },
      { say: 'Price your one recommendation three ways: kilowatt-hours, dollars at your rate, and CO₂ at the non-baseload rate. Numbers persuade; adjectives do not.' },
      {
        solve: {
          title: 'Pricing your recommendation',
          prompt: 'Your recommendation saves 600 kWh a year. Your region’s non-baseload rate is 800 lb CO₂/MWh. How many pounds of CO₂ does it avoid each year?',
          answer: 480,
          unit: 'lb',
          hints: [
            '600 kWh = 0.6 MWh.',
            '0.6 × 800.',
          ],
          solution: '600 kWh = 0.6 MWh. 0.6 × 800 lb/MWh = 480 lb of CO₂ a year.',
          after: 'Four hundred eighty pounds a year, and at 15 cents a kWh, $90 too. That is a headline a reader remembers.',
        },
      },
      {
        check: {
          ask: 'Which line belongs in the report’s Limits box?',
          replies: ['My numbers are perfect', 'eGRID data is one to two years old, and my utility’s mix differs from my region’s', 'Energy is complicated', 'I worked very hard on this'],
          right: 1,
          why: 'A limits box names the specific gaps a reader should know about. Saying so plainly makes the rest of the report more believable, not less.',
        },
      },
      {
        say: 'Now how to name it. On a résumé, one line: a verb, the tool, the method and a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Modeled a household’s electricity from fuel to outlet',
            'Used EPA eGRID and EIA data in a spreadsheet',
            'Estimated 4.3 t CO₂/yr; tested by two methods',
            'Recommended a change saving 600 kWh and 480 lb CO₂/yr',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, what you set out to do, what you did, and the result. Keep it to about two minutes.' },
      { say: 'Be honest about scale. Say it was a personal project with public data. Nobody is impressed by a household model called a utility study.' },
      { say: 'Interviewers love the part where something was wrong. Tell them about the units slip your benchmark caught. It shows you check your work.' },
      {
        check: {
          ask: 'An interviewer asks about the project. Which detail shows engineering judgment best?',
          replies: ['That you used a spreadsheet', 'That a benchmark caught a units error and you chose the marginal rate for savings', 'That it took many hours', 'That the topic is important'],
          right: 1,
          why: 'Catching your own mistake and choosing the right method for the question are exactly what an employer is hiring. Effort and topic matter less than judgment.',
        },
      },
      {
        say: 'And what next. These are real paths that people in power generation follow.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENRG 302 and 303 here: efficiency, renewables, the grid',
            'The FE exam (NCEES): first step to a PE license',
            'Certified Energy Manager (AEE) for efficiency work',
            'EIA’s Energy Explained and MIT OpenCourseWare, free',
          ],
        },
      },
      { say: 'Jobs that use this exact course: plant performance engineer, plant operator, energy analyst, resource planner, emissions compliance engineer.' },
      { pause: 'Any last questions about the report, the résumé line or the paths ahead? This is a good moment to ask.' },
      {
        note: {
          prompt: 'Write your résumé line and the four parts of your two-minute story: situation, task, action, result.',
          example: 'Situation: I wanted to know the energy behind my home’s power. Task: model it from fuel to outlet. Action: built a sheet from eGRID and EIA data and tested it two ways. Result: 4.3 t CO₂ a year and a change saving 480 lb.',
        },
      },
      { say: 'Put the PDF in a portfolio folder or link it from your profile. Show it, and your model, to anyone who asks what you can do.' },
      { say: 'That is the course: how heat becomes power, how to judge the plants that make it, and how to tell people what you found. Well done.' },
    ],
    recap: [
      'A one-page report leads with the answer, gives key numbers with units, one priced recommendation, the method and its limits.',
      'Price a recommendation in kWh, dollars and CO₂, using the marginal rate for the saving.',
      'A résumé line has a verb, the tools, the method and a number; an interview story is situation, task, action, result.',
      'Next steps: ENRG 302 and 303, the FE exam toward a PE license, and certifications such as the Certified Energy Manager.',
    ],
    words: [
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam from NCEES, the first step toward a U.S. professional engineer license' },
      { term: 'PE license', means: 'the professional engineer license that lets an engineer sign and seal work for the public' },
      { term: 'Certified Energy Manager', means: 'a credential from the Association of Energy Engineers for energy efficiency professionals' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish your project: one-page report, résumé line and spoken story',
      how: '1. Write the one-page report: answer, key numbers with units, one recommendation priced in kWh, dollars and CO₂, a method and sources box, and a limits box. 2. Remove any account numbers or address and export it to PDF. 3. Write your résumé line. 4. Record a two-minute STAR story on your phone, listen once, and fix one thing. 5. Send the PDF to one person who helped. Keep the sheet, PDF and recording in one folder.',
      link: 'https://ncees.org/exams/fe-exam/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In an ideal Rankine plant the turbine makes 1,000 kJ/kg, the pump takes 50 kJ/kg and the boiler adds 2,500 kJ/kg. What is the cycle efficiency?',
    replies: ['40%', '38%', '95%', '2.6%'],
    right: 1,
    why: 'Net work = 1,000 − 50 = 950 kJ/kg. 950 ÷ 2,500 = 0.38. Forgetting the pump’s work gives 40 percent.',
  },
  {
    ask: 'An operator lowers the condenser pressure on a Rankine plant. What happens to the cycle?',
    replies: ['Efficiency rises, and the exhaust steam gets drier', 'Efficiency falls, and the exhaust gets wetter', 'Nothing changes in the turbine', 'Efficiency rises, and the exhaust steam gets wetter'],
    right: 3,
    why: 'Heat is rejected colder, so efficiency rises. But expanding to a lower pressure leaves a lower steam quality at the exit, so the exhaust is wetter.',
  },
  {
    ask: 'What mainly sets the ideal efficiency of a simple Brayton gas turbine cycle?',
    replies: ['The generator’s size', 'The price of the fuel', 'The compressor’s pressure ratio', 'The wind speed outside'],
    right: 2,
    why: 'For ideal air, η = 1 − 1 ÷ r^((k−1)/k). Only the pressure ratio and the gas’s k appear in it.',
  },
  {
    ask: 'Compared with a steam plant’s feed pump, how much of its turbine’s work does a gas turbine’s compressor take?',
    replies: ['About 1 percent, just like the pump', 'Nothing: it runs from the exhaust heat', 'Far more, often half or more', 'The same amount, since both compress the working fluid'],
    right: 2,
    why: 'A compressor handles a gas, which needs far more work than pumping a liquid. That is why net work in a gas turbine is so much smaller than the turbine’s gross work.',
  },
  {
    ask: 'A gas turbine converts 35% of its fuel to electricity. The exhaust carries 65 units out of every 100. A steam side captures 55 of them and converts 30% of those. What is the combined efficiency?',
    replies: ['54.5%', '51.5%', '65%', '30%'],
    right: 1,
    why: 'The steam side makes 0.30 × 55 = 16.5 units. Add the gas turbine’s 35: 51.5 units per 100 of fuel. The 54.5 figure applies 30 percent to all 65 units.',
  },
  {
    ask: 'Burning 1 kg of methane (16 g per mole) gives CO₂ at 44 g per mole. About how much CO₂ does 1 kg of methane make?',
    replies: ['0.36 kg', '1.0 kg', '2.75 kg', '5.5 kg'],
    right: 2,
    why: 'Each methane molecule makes one CO₂ molecule, so the mass ratio is 44 ÷ 16 = 2.75.',
  },
  {
    ask: 'A plant’s heat rate is 9,000 Btu per kWh. Roughly what is its efficiency? (1 kWh = 3,412 Btu.)',
    replies: ['26%', '0.4%', '79%', '38%'],
    right: 3,
    why: 'Efficiency = 3,412 ÷ 9,000 = 0.379, about 38 percent. Heat rate is efficiency turned upside down.',
  },
  {
    ask: 'Which pollutant forms mainly because the air itself, nitrogen and oxygen, is heated to a high flame temperature?',
    replies: ['Nitrogen oxides (NOx)', 'Sulfur dioxide', 'Ash and soot', 'Carbon monoxide'],
    right: 0,
    why: 'Nitrogen and oxygen in the air combine in a hot flame. SO₂ comes from sulfur in the fuel, ash from the fuel’s minerals, and CO from incomplete burning.',
  },
  {
    ask: 'A 200 MW plant makes 700,000 MWh in a year of 8,760 hours. What is its capacity factor?',
    replies: ['80%', '35%', '40%', '3.5%'],
    right: 2,
    why: 'At full power all year it would make 200 × 8,760 = 1,752,000 MWh. 700,000 ÷ 1,752,000 = 0.40.',
  },
  {
    ask: 'Two plants cost the same per kW to build and use no fuel. A runs at a 90% capacity factor and B at 30%. Which has the lower cost per kWh?',
    replies: ['Plant A: the same cost is spread over three times the energy', 'Plant B: lower output means lower wear', 'They are equal, since their capital cost is equal', 'Plant B: its cost is spread over more hours'],
    right: 0,
    why: 'With no fuel, cost per kWh is the yearly cost divided by yearly energy. Plant A makes three times the energy for the same yearly cost, so each kWh costs a third as much.',
  },
  // ── units 2–4 ──
  {
    ask: 'A steam turbine’s ideal enthalpy drop is 1,200 kJ/kg and its isentropic efficiency is 0.85. What work does it really make?',
    replies: ['1,020 kJ/kg', '1,412 kJ/kg', '1,200 kJ/kg', '180 kJ/kg'],
    right: 0,
    why: 'Real turbine work = efficiency × ideal drop = 0.85 × 1,200 = 1,020 kJ/kg. Dividing gives more than ideal, which no real turbine can do.',
  },
  {
    ask: 'Ideal compressor work is 300 kJ/kg and the compressor’s isentropic efficiency is 0.85. What work does the real compressor need?',
    replies: ['255 kJ/kg', '300 kJ/kg', '353 kJ/kg', '45 kJ/kg'],
    right: 2,
    why: 'A real compressor needs more than the ideal one, so divide: 300 ÷ 0.85 = 353 kJ/kg. Multiplying gives 255, which would be better than perfect.',
  },
  {
    ask: 'Why does reheat matter so much to a large steam turbine?',
    replies: ['It removes the need for a condenser', 'It lowers the boiler pressure', 'It makes the pump unnecessary', 'It keeps the exhaust dry, protecting the last blades from erosion'],
    right: 3,
    why: 'Reheat adds heat partway through the expansion, so the steam ends drier. Wet steam’s droplets erode the long, fast last blades. It also lifts efficiency a little.',
  },
  {
    ask: 'A turbine maker quotes 60% combined-cycle efficiency on an LHV basis. About what is it on the HHV basis used in U.S. fuel reports?',
    replies: ['66%', '54%', '60%', '48%'],
    right: 1,
    why: 'For natural gas the HHV is about 1.108 times the LHV, so 60 ÷ 1.108 ≈ 54%. Comparing numbers on different bases is a common and costly mistake.',
  },
  {
    ask: 'A gas plant has a heat rate of 7,000 Btu/kWh. Natural gas emits 53.06 kg CO₂ per MMBtu. About how much CO₂ does it emit per MWh?',
    replies: ['53 kg', '3,710 kg', '371 kg', '7,000 kg'],
    right: 2,
    why: '7,000 Btu/kWh = 0.007 MMBtu/kWh. × 53.06 = 0.371 kg/kWh, or 371 kg per MWh. It agrees with the rule of thumb of about 0.4 kg per kWh for gas.',
  },
  {
    ask: 'A plant’s heat rate has risen over the summer. What should a performance engineer do first?',
    replies: ['Correct for the warmer ambient air before blaming equipment', 'Order a new compressor', 'Report the plant as failing', 'Lower the overspeed trip setting'],
    right: 0,
    why: 'Hot, thin air cuts a gas turbine’s output and raises its heat rate. Correcting to standard conditions first shows how much of the rise is real degradation.',
  },
  {
    ask: 'In lockout/tagout, which step proves a machine is truly safe before anyone touches it?',
    replies: ['Hanging the tag', 'Notifying the crew', 'Writing the work order', 'Verifying: trying to start it and checking gauges read zero'],
    right: 3,
    why: 'Isolating, locking and tagging can all be done wrong. Verifying, by trying to start the machine and confirming stored energy is gone, is what catches the mistake.',
  },
  {
    ask: 'Your CO₂ estimate for a unit is 2% below its stack monitors’ total. What is the right response?',
    replies: ['Lower the monitor data to match', 'Explain the gap; a few percent between methods is normal', 'Report only your estimate', 'Raise your estimate to match'],
    right: 1,
    why: 'An average heat rate and a fixed emission factor rarely match measured data exactly. Measured data is never edited to fit; the gap is explained and flagged if large.',
  },
  {
    ask: 'A peaker costs a lot per kWh because it runs about 10% of the year. Why might a utility still build it?',
    replies: ['It is cheaper per kWh than any other source', 'It never burns fuel', 'It supplies firm power for the few peak hours when it is needed', 'Regulators require one in every city'],
    right: 2,
    why: 'The need is firm megawatts for a few hours, not lots of energy. Cost per kWh is high at a low capacity factor, but the cost per hour of peak covered can be the lowest.',
  },
  {
    ask: 'You want to know how much CO₂ cutting your home’s use by 500 kWh would avoid. Which emission rate fits best?',
    replies: ['The region’s average rate', 'A marginal or non-baseload rate', 'The rate of the cleanest plant', 'Zero, since savings have no emissions'],
    right: 1,
    why: 'A change in use is met by the plants that ramp up and down, usually fossil ones. A marginal rate, such as eGRID’s non-baseload rate, judges a change; the average judges a footprint.',
  },
];
