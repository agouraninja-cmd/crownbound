// ENRG 301 — Power Generation & Energy Conversion. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Four lessons and the final test; the shape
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
];
