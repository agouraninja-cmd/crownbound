// ENRG 303 — Renewables, Storage & the Grid. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Sixteen lessons in four units and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'enrg303-1',
    title: 'Solar panels and array design',
    minutes: 13,
    goals: [
      'Estimate a panel’s power from its area, efficiency and the sunlight',
      'Size a solar array for a daily load using peak sun hours and losses',
      'Choose how many panels go in a string so the inverter is safe',
    ],
    steps: [
      {
        say: 'Sunlight at the ground peaks near 1,000 watts per square meter. A good panel turns about a fifth into electricity. Today we turn that into a design.',
        board: {
          title: 'Solar Panels & Array Design',
          lines: [
            'How a cell makes current from light',
            'Power = efficiency × area × sunlight',
            'Peak sun hours and system losses',
            'Sizing an array and wiring it in strings',
          ],
        },
      },
      { say: 'A solar cell is a silicon diode that makes current in light. One cell gives about half a volt, so a panel wires dozens of cells in series.' },
      {
        say: 'A panel’s rating is measured under standard test conditions. Copy those down, because they are a lab day, not a real one.',
        board: {
          title: 'Rating a panel (STC)',
          lines: [
            'STC: 1,000 W/m², cell at 25 °C, standard spectrum',
            'Power = efficiency × area × 1,000 W/m²',
            '2.0 m² × 20% × 1,000 = 400 W (the “peak watts”)',
            'Hot cells lose about 0.3–0.4% of power per °C above 25',
            'A cell 25 °C hotter loses about 9%',
          ],
        },
      },
      { say: 'The rating is cold, bright, perfectly angled light. Real days differ, so we need a way to count real sunshine.' },
      { say: 'Peak sun hours do that: the day’s sunlight in kWh per m², equal to hours of full 1,000 watt sun. Across the U.S. it runs about 3.5 to 6.5.' },
      {
        say: 'Now the sizing rule. The derate lumps together wiring, inverter, heat, dust and mismatch. Eighty percent is a safe rule of thumb.',
        board: {
          title: 'Sizing for a load',
          lines: [
            'kW of panels = daily kWh ÷ (peak sun hours × derate)',
            'Derate ≈ 0.80',
            'Load 30 kWh/day, 5 peak sun hours',
            '30 ÷ (5 × 0.80) = 7.5 kW of panels',
            '7.5 kW ÷ 0.4 kW per panel = 18.75, so 19 panels',
          ],
        },
      },
      {
        check: {
          ask: 'A home uses 24 kWh a day. The site gets 4 peak sun hours, and the derate is 0.80. About what array size does it need?',
          replies: ['6.0 kW', '9.6 kW', '7.5 kW', '3.0 kW'],
          right: 2,
          why: '24 ÷ (4 × 0.80) = 24 ÷ 3.2 = 7.5 kW. The 6.0 kW answer forgets the losses, so the array would fall about a fifth short.',
        },
      },
      { say: 'Wiring next. Panels in series add voltage with the same current. Panels in parallel add current at the same voltage. An inverter has a voltage window.' },
      {
        say: 'You build strings to fit the window. The U.S. electrical code makes you correct open-circuit voltage for the coldest day: voltage rises in the cold.',
        board: {
          title: 'Strings',
          lines: [
            'Panel: 400 W, Voc = 40 V, Vmp = 33 V, Imp = 12.1 A',
            'Inverter maximum input: 600 V',
            'Coldest day raises Voc about 12%: 44.8 V per panel',
            'Most in series: 600 ÷ 44.8 = 13.4, so 13 panels',
            '13 × 33 V = 429 V at the power point on a normal day',
          ],
        },
      },
      { say: 'Shade is the next problem. The weakest cell limits the whole string, like a kink in a hose. Bypass diodes route current around a shaded group.' },
      { say: 'Aim matters too. In the northern hemisphere, face south and tilt about equal to your latitude for the most energy over a year.' },
      {
        check: {
          ask: 'One panel in a string of ten is half in shade, and there are no bypass diodes. What limits the current of the whole string?',
          replies: ['The shaded panel’s lower current', 'The average of all ten panels', 'The brightest panel', 'Nothing: each panel works alone'],
          right: 0,
          why: 'Panels in series carry the same current, so the one passing the least sets it for all. Bypass diodes exist to limit that damage.',
        },
      },
      { say: 'Designers often install about 1.2 times the inverter’s rating in panels. It clips on the few peak hours but runs fuller the rest of the day.' },
      { pause: 'Any questions so far? Sizing is mostly dividing and multiplying, but the assumptions behind it are worth asking about.' },
      {
        lab: {
          title: 'Testing a small panel',
          at: 0,
          intro: 'Come over to the demonstration table. A small solar panel under a bright lamp, a multimeter and a variable resistor. Dev has a log sheet ready.',
          steps: [
            {
              do: 'Measure the open-circuit voltage with nothing connected',
              see: 'The meter reads 6.0 V and no current flows. That is Voc: the most voltage the panel can make, at zero power.',
            },
            {
              do: 'Short the leads through the ammeter',
              see: 'The current reads 0.50 A at almost no voltage. That is Isc: the most current, and again zero power, since P = V × I.',
            },
            {
              do: 'Turn the resistor through its range and log volts and amps',
              see: 'At 4.8 V the panel gives 0.46 A, or 2.2 W. Move either way and the power falls. That peak is the maximum power point.',
            },
            {
              do: 'Compare the peak with Voc × Isc',
              ask: 'Voc × Isc is 3.0 W, but the best the panel delivers is 2.2 W. That ratio, about 0.74, is called what?',
              replies: ['Fill factor', 'Efficiency', 'Capacity factor'],
              right: 0,
              why: 'Fill factor is maximum power divided by Voc × Isc. It says how square the panel’s current-voltage curve is. Good cells reach 0.7 to 0.8.',
            },
            {
              do: 'Cover half of every cell with a card',
              ask: 'Half the light reaches each cell. What happens to the short-circuit current?',
              replies: ['It drops to about half; voltage barely changes', 'Voltage halves; current is unchanged', 'Both drop to zero'],
              right: 0,
              why: 'Current is proportional to light, so it halves. Voltage depends on the light only logarithmically, so it barely moves.',
            },
            {
              do: 'Tilt the panel away from the lamp',
              see: 'The current falls as the panel turns away, following the cosine of the angle. At 60 degrees off, it gives about half.',
            },
          ],
          record: 'In your own words: why is a panel’s power zero at both open circuit and short circuit?',
          after: 'That curve is the panel’s fingerprint. An inverter hunts for its peak all day long.',
        },
      },
      {
        solve: {
          title: 'Size an array',
          prompt: 'A cabin uses 20 kWh a day. The site has 4.5 peak sun hours, and the system derate is 0.80. How many kW of panels does it need?',
          answer: 5.56,
          tolerance: 0.05,
          unit: 'kW',
          hints: [
            'kW of panels = daily kWh ÷ (peak sun hours × derate).',
            '4.5 × 0.80 = 3.6. Divide 20 by 3.6.',
          ],
          solution: 'Usable output per kW of panels per day = 4.5 × 0.80 = 3.6 kWh. Array = 20 ÷ 3.6 = 5.56 kW.',
          after: 'About 5.6 kilowatts, or fourteen 400 watt panels. That is a real cabin system.',
        },
      },
      {
        solve: {
          title: 'How many panels in a string',
          prompt: 'Each panel has Voc = 37 V. On the coldest day, Voc is 12% higher. The inverter’s maximum input is 600 V. What is the greatest number of panels in one string?',
          answer: 14,
          unit: 'panels',
          hints: [
            'Cold-day Voc = 37 × 1.12 per panel.',
            '37 × 1.12 = 41.4 V. Divide 600 by that and round down.',
          ],
          solution: 'Cold Voc = 37 × 1.12 = 41.44 V. 600 ÷ 41.44 = 14.5. You must round down to stay under 600 V: 14 panels.',
          after: 'Fourteen. Fifteen panels would put about 620 volts on the inverter on the coldest morning, so you always round down.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do we size a solar array with peak sun hours and a derate, instead of just dividing the load by the panel rating?',
          look: ['sun', 'hours', 'loss', 'derate', 'rating'],
          model: 'A panel’s rating is for full sun for an instant. Over a day it gets only the equivalent of a few peak sun hours, and wiring, heat and the inverter lose some more. So I need more panels than load ÷ rating.',
        },
      },
      { say: 'Next, the wind. The big idea there is just one exponent, and it explains almost everything about how turbines are built.' },
    ],
    recap: [
      'A panel’s power is efficiency × area × sunlight, rated at 1,000 W/m² and 25 °C. Hot cells lose roughly a third of a percent per degree.',
      'Array size in kW = daily kWh ÷ (peak sun hours × derate), with a derate near 0.80 for the real losses.',
      'Series strings add voltage and parallel strings add current. Cold weather raises Voc, so correct it before checking the inverter’s limit.',
      'Shade on one panel limits a whole series string unless bypass diodes route around it.',
    ],
    words: [
      { term: 'peak sun hours', means: 'a day’s sunlight in kWh per m², equal to hours of 1,000 W/m² sun' },
      { term: 'standard test conditions', means: 'the lab rating: 1,000 W/m², 25 °C cells, a standard spectrum' },
      { term: 'derate', means: 'the fraction of rated output a real system delivers after losses' },
      { term: 'Voc and Isc', means: 'open-circuit voltage and short-circuit current: a panel’s two extremes' },
      { term: 'string', means: 'panels wired in series to add voltage' },
      { term: 'bypass diode', means: 'a diode that lets current skirt a shaded group of cells' },
    ],
    homework: {
      deed: 'Size a solar system for a real home with PVWatts',
      how: 'Find a month of electric bills for your home or a relative’s and compute kWh per day. Open the PVWatts calculator, enter the address, and try a system size. Compare its output with your own sizing formula (daily kWh ÷ (peak sun hours × derate)). Write down both numbers and what differs.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'enrg303-2',
    title: 'Wind turbines and wind resource',
    minutes: 13,
    goals: [
      'Compute the power in the wind and the power a turbine can take from it',
      'Read a turbine’s power curve and say why it flattens',
      'Estimate wind speed at hub height from a measurement near the ground',
    ],
    steps: [
      {
        say: 'Wind power looks simple and hides one huge fact: the speed is cubed. That one exponent explains how tall, how big and where we build.',
        board: {
          title: 'Wind Turbines & the Wind Resource',
          lines: [
            'Power in the wind: ½ρAv³',
            'The Betz limit and real turbines',
            'The power curve: cut-in, rated, cut-out',
            'Wind shear and why turbines are tall',
          ],
        },
      },
      { say: 'Moving air has kinetic energy. Each second, a column of air as long as the wind speed and as wide as the rotor passes. That gives half rho A v cubed.' },
      {
        say: 'Rho is air density, A is the swept area, and v is the speed. Work one with a modern rotor.',
        board: {
          title: 'Power in the wind',
          lines: [
            'P = ½ × ρ × A × v³',
            'ρ = 1.225 kg/m³ at sea level, less at altitude',
            'A = π D² ÷ 4, the area the blades sweep',
            'D = 100 m, v = 10 m/s: A = 7,854 m²',
            'P = ½ × 1.225 × 7,854 × 1,000 = 4.81 MW in the wind',
          ],
        },
      },
      { say: 'Double the wind speed and the power rises eight times. Ten percent more wind gives 33 percent more power. Small speed gaps mean big money gaps.' },
      {
        check: {
          ask: 'One site’s wind is 20% faster than another’s. About how much more power is in the wind there?',
          replies: ['20%', '44%', '73%', '120%'],
          right: 2,
          why: 'Power goes with the cube of the speed: 1.2³ = 1.73, so 73 percent more. Squaring gives 44 percent, the common slip.',
        },
      },
      { say: 'A turbine cannot take it all. If it stopped the air, the air would pile up and flow around. Betz showed the limit is 16/27, or 59 percent.' },
      {
        say: 'The fraction a turbine really takes is its power coefficient, Cp.',
        board: {
          title: 'What a turbine really delivers',
          lines: [
            'Betz limit: Cp max = 16/27 = 0.593',
            'Good modern turbines reach about 0.45 at best',
            'Output = Cp × ½ρAv³ (before generator losses)',
            'Example: 0.45 × 4.81 MW = 2.2 MW',
            'Generator and gearbox take a few percent more',
          ],
        },
      },
      { say: 'The cube law does not hold everywhere. A turbine starts at cut-in, about 3 m/s, climbs steeply, then flattens at rated power, often near 12.' },
      {
        say: 'Why flat? The generator and gearbox are sized for a limit. Pitching the blades spills extra wind. In a storm the machine shuts down.',
        board: {
          title: 'The power curve',
          lines: [
            'Below cut-in (~3 m/s): idle, no output',
            'Cut-in to rated (~12 m/s): output rises about as v³',
            'Rated to cut-out: pitch blades to hold rated power',
            'Above cut-out (~25 m/s): blades feathered, rotor stopped',
            'Energy = rated power × capacity factor × 8,760 h',
          ],
        },
      },
      { say: 'A site’s wind varies hour to hour, often fit with a Weibull curve. Gusty hours count most, so the average of v³ beats the cube of the average.' },
      { say: 'Capacity factors for modern onshore wind in the U.S. are often 30 to 45 percent. Offshore is higher, because the wind is stronger and steadier.' },
      { say: 'Friction slows wind near the ground, so speed rises with height. A common estimate raises the height ratio to a power, alpha, about 0.14 on open land.' },
      {
        say: 'Copy this. It is why hubs are 80 to 120 meters up and rising.',
        board: {
          title: 'Wind shear',
          lines: [
            'v(h) = v_ref × (h ÷ h_ref)^α, with α ≈ 0.14 (open land)',
            '5 m/s at 10 m. At 100 m: 5 × 10^0.14 = 5 × 1.38 = 6.9 m/s',
            'Power ratio: 1.38³ = 2.6 times more',
          ],
        },
      },
      {
        check: {
          ask: 'Why can you not estimate a site’s wind energy by cubing its average wind speed?',
          replies: ['Cubing always makes the number smaller', 'Air density changes with the wind', 'The average of the cubes is larger than the cube of the average', 'Turbines only work at the average speed'],
          right: 2,
          why: 'Fast hours contribute far more than slow hours lose, because of the cube. The mean of v³ is bigger than the mean of v, cubed.',
        },
      },
      { pause: 'Any questions so far? The cube law and the power curve are the heart of wind, and it is worth getting both clear before the bench.' },
      {
        lab: {
          title: 'A model rotor in front of a fan',
          at: 0,
          intro: 'Come to the demonstration table. A model wind turbine in front of a fan, with a speed meter and a power meter. Dev set the fan to slowest.',
          steps: [
            {
              do: 'Run the fan at 3 m/s and read the power meter',
              see: 'The little rotor turns slowly and the meter shows 0.4 W.',
            },
            {
              do: 'Double the fan speed to 6 m/s',
              ask: 'Using the cube law, what power do you expect at 6 m/s?',
              replies: ['About 3.2 W', 'About 0.8 W', 'About 1.6 W'],
              right: 0,
              why: 'Doubling the speed multiplies the power by 2³ = 8. Eight times 0.4 W is 3.2 W.',
            },
            {
              do: 'Read the meter at 6 m/s',
              see: 'The meter shows 3.1 W, close to eight times. Real rotors track the cube law between cut-in and rated speed.',
            },
            {
              do: 'Place a second rotor one diameter behind the first',
              see: 'The rear rotor sees slower, choppier air, and its power falls to a fraction. Real wind farms space turbines out for this reason.',
            },
            {
              do: 'Pitch the blades flat to the wind',
              see: 'The rotor slows and stops, even with the fan at full speed. Pitching is the control that holds rated power in high wind, or stops the machine in a storm.',
            },
          ],
          record: 'In your own words: what happened to the power when the wind speed doubled, and why?',
          after: 'The cube law, live. A wind farm’s siting choice comes down to it.',
        },
      },
      {
        solve: {
          title: 'Output of a turbine',
          prompt: 'A turbine has a rotor diameter of 80 m. The wind is 10 m/s and the air density is 1.225 kg/m³. If Cp = 0.40, what power does it deliver, in megawatts? Use P = Cp × ½ρAv³ and A = πD²/4.',
          answer: 1.23,
          tolerance: 0.02,
          unit: 'MW',
          hints: [
            'A = π × 80² ÷ 4 = 5,027 m². Then ½ρAv³ is the power in the wind.',
            '½ × 1.225 × 5,027 × 1,000 = 3.08 MW in the wind. Multiply by 0.40.',
          ],
          solution: 'A = π × 80² ÷ 4 = 5,027 m². Wind power = ½ × 1.225 × 5,027 × 10³ = 3.08 × 10⁶ W. Output = 0.40 × 3.08 = 1.23 MW.',
          after: 'About 1.2 megawatts. Lift the wind to 12 m/s and you would have 1.7 times as much.',
        },
      },
      {
        solve: {
          title: 'Wind at hub height',
          prompt: 'A mast measures 5 m/s at 10 m. A turbine hub is 80 m high. With α = 0.14, how fast is the wind at the hub, in m/s? Use 8^0.14 = 1.338.',
          answer: 6.7,
          tolerance: 0.1,
          unit: 'm/s',
          hints: [
            'v(80) = 5 × (80 ÷ 10)^0.14.',
            '(8)^0.14 = 1.338, so 5 × 1.338.',
          ],
          solution: 'v(80) = 5 × (80 ÷ 10)^0.14 = 5 × 8^0.14 = 5 × 1.338 = 6.7 m/s. The power in the wind rises by 1.338³ = 2.4 times.',
          after: 'Six point seven. A faster wind in the sky, and 2.4 times the power for the cost of a taller tower.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a small increase in average wind speed matter so much for a wind farm’s output?',
          example: 'Power goes with the cube of the speed, so a 10 percent faster site gives 33 percent more power in the wind. That swings the whole farm’s income.',
        },
      },
      { say: 'Next: how to store the energy of a sunny noon or a windy night for use later, and what each way costs.' },
    ],
    recap: [
      'The wind’s power is ½ρAv³, rising with the cube of the speed. A turbine takes a fraction Cp, never more than the Betz limit of 59 percent.',
      'A turbine’s power curve has a cut-in near 3 m/s, a rise as v³, a flat rated power near 12 m/s, and a cut-out near 25 m/s.',
      'Wind speed rises with height as (h ÷ h_ref)^α, with α about 0.14 on open land, which is why hubs are tall.',
      'Gusty hours matter most: average the cubes, not cube the average. Farms space turbines out to limit wakes.',
    ],
    words: [
      { term: 'power coefficient (Cp)', means: 'the fraction of the wind’s power a turbine captures' },
      { term: 'Betz limit', means: 'the maximum Cp any turbine can have: 16/27, about 0.593' },
      { term: 'power curve', means: 'a turbine’s output against wind speed: cut-in, rated, cut-out' },
      { term: 'wind shear', means: 'the increase of wind speed with height above the ground' },
      { term: 'pitch', means: 'turning the blades about their axis to catch or spill wind' },
      { term: 'wake', means: 'the slower, turbulent air behind a turbine' },
    ],
    homework: {
      deed: 'Check the wind at a place you know',
      how: 'Open the Global Wind Atlas and click on your home, or a farm or coast near you. Write down the mean wind speed at 100 m. Use P = ½ρAv³ for a 100 m rotor to compute the power in the wind at that speed, and say whether you think a turbine there would be worth building.',
      link: 'https://globalwindatlas.info/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'enrg303-3',
    title: 'Energy storage technologies',
    minutes: 13,
    goals: [
      'Tell power from energy and compute a store’s duration and round-trip efficiency',
      'Compute the energy in a pumped-hydro reservoir',
      'Match a storage technology to the job it suits',
    ],
    steps: [
      {
        say: 'Sun and wind do not follow demand. Storage moves energy from when it is plentiful to when it is needed. Two questions: how fast, and how long?',
        board: {
          title: 'Energy Storage Technologies',
          lines: [
            'Power (MW) versus energy (MWh)',
            'Batteries, pumped water, hydrogen',
            'Round-trip efficiency and duration',
            'Which store fits which job',
          ],
        },
      },
      {
        say: 'Power is how fast you can charge or discharge, in megawatts. Energy is how much it holds, in megawatt-hours. Energy divided by power is the duration.',
        board: {
          title: 'Power, energy, duration',
          lines: [
            'A battery: 100 MW / 400 MWh',
            'Duration = 400 ÷ 100 = 4 hours at full power',
            'Round-trip efficiency = energy out ÷ energy in',
            'Charge 100 MWh, get back 88 MWh → 88%',
            'The loss is heat, in wiring and chemistry',
          ],
        },
      },
      { say: 'Lithium-ion dominates new grid storage. It reacts in milliseconds, returns roughly 85 to 90 percent, and usually holds two to four hours.' },
      { say: 'Its limits are cost per kilowatt-hour, wear from cycles and heat, and safety. A battery management system watches every cell group.' },
      {
        check: {
          ask: 'A battery is rated 50 MW and 200 MWh. How long can it deliver full power?',
          replies: ['0.25 hours', '4 hours', '150 hours', '10,000 hours'],
          right: 1,
          why: 'Duration = energy ÷ power = 200 ÷ 50 = 4 hours. Dividing the other way gives 0.25, which is the share of an hour per MWh, not a duration.',
        },
      },
      { say: 'Pumped storage is two reservoirs at different heights. Pump water up when power is cheap, let it fall through a turbine when it is dear.' },
      {
        say: 'The energy in lifted water is just potential energy: mass times g times height.',
        board: {
          title: 'Energy in lifted water',
          lines: [
            'E = ρ × g × h × V',
            '1 m³ lifted 100 m: 1,000 × 9.81 × 100 = 981 kJ',
            '= 0.27 kWh per m³',
            '1,000,000 m³ lifted 300 m: 2.94 × 10¹² J = 818 MWh',
            'Round trip about 70–80% (pump and turbine losses)',
          ],
        },
      },
      { say: 'Water is cheap and the plants last many decades. But they need the geography: two reservoirs and a hill between them. They store for many hours.' },
      { say: 'Hydrogen is storage in chemistry. Electrolysis splits water with electricity. Store the gas in a tank or cavern, then use a fuel cell for power.' },
      {
        say: 'The catch is the round trip. Every step loses some, and the losses multiply.',
        board: {
          title: 'Hydrogen’s round trip',
          lines: [
            'Electrolyzer: about 70% efficient',
            'Fuel cell or turbine: about 50–60% efficient',
            '0.70 × 0.50 = 0.35, so 35% of the electricity returns',
            'Costly per kWh back, but it keeps for months',
            'Fits days to seasons, not hours',
          ],
        },
      },
      { say: 'Heat can be stored too: molten salt at solar thermal plants, hot water tanks, ice for cooling. It is cheap per kWh, but you only get heat back.' },
      { say: 'Choose by duty. Seconds to minutes: flywheels. Hours: batteries. Many hours to days: pumped water. Weeks to seasons: hydrogen.' },
      {
        check: {
          ask: 'A grid wants to cover a calm, cloudy week that happens once each winter. Which store fits best?',
          replies: ['A flywheel', 'A supercapacitor', 'A 4-hour battery', 'Hydrogen stored in a cavern'],
          right: 3,
          why: 'A week is far beyond a flywheel’s minutes or a battery’s hours. Hydrogen is costly to cycle but cheap to keep, so it suits rare, long gaps.',
        },
      },
      { pause: 'Any questions so far? Power versus energy trips up almost everyone at first, so it is good to ask.' },
      {
        lab: {
          title: 'Building a battery module',
          at: 0,
          intro: 'Come over to the demonstration table. A battery module: lithium iron phosphate cells, each 3.2 V and 10 Ah, and a meter that logs energy in and out.',
          steps: [
            {
              do: 'Wire four cells in series',
              ask: 'What is the voltage of four 3.2 V cells in series?',
              replies: ['12.8 V', '3.2 V', '0.8 V'],
              right: 0,
              why: 'Series connection adds voltage: 4 × 3.2 = 12.8 V. The capacity stays at 10 Ah, because the same current flows through every cell.',
            },
            {
              do: 'Wire a second string of four in parallel with the first',
              ask: 'What are the pack’s voltage and capacity now?',
              replies: ['12.8 V and 20 Ah', '25.6 V and 10 Ah', '12.8 V and 10 Ah'],
              right: 0,
              why: 'Parallel connection adds capacity and keeps the voltage. 12.8 V × 20 Ah = 256 Wh of energy.',
            },
            {
              do: 'Charge it fully, then discharge to the cut-off',
              see: 'The meter logs 275 Wh in and 250 Wh out. About 25 Wh was lost as heat, and the pack feels slightly warm.',
            },
            {
              do: 'Work out the round trip',
              ask: 'From those readings, what is the round-trip efficiency?',
              replies: ['91%', '100%', '50%'],
              right: 0,
              why: 'Energy out ÷ energy in = 250 ÷ 275 = 0.91. The difference is heat in the cells and wiring.',
            },
            {
              do: 'Swap one cell in a series string for a weak 6 Ah cell',
              ask: 'What does that series string deliver now?',
              replies: ['6 Ah: the weakest cell ends the discharge', '10 Ah: the average', '8 Ah'],
              right: 0,
              why: 'The same current passes every cell in series, so the weak cell empties first, and the battery management system stops the discharge there.',
            },
          ],
          record: 'In your own words: what do cells in series add, and what do cells in parallel add?',
          after: 'That is how every pack is built, from a laptop to a grid battery. One weak cell limits the whole group.',
        },
      },
      {
        solve: {
          title: 'Energy stored in a reservoir',
          prompt: 'A pumped-storage plant lifts 1,000,000 m³ of water 300 m. How many MWh of energy does that store? Use E = ρ g h V, with ρ = 1,000 kg/m³ and g = 9.81 m/s², and 1 MWh = 3.6 × 10⁹ J.',
          answer: 818,
          tolerance: 3,
          unit: 'MWh',
          hints: [
            'E = 1,000 × 9.81 × 300 × 1,000,000 joules.',
            'That is 2.943 × 10¹² J. Divide by 3.6 × 10⁹.',
          ],
          solution: 'E = 1,000 × 9.81 × 300 × 10⁶ = 2.943 × 10¹² J. In MWh: 2.943 × 10¹² ÷ 3.6 × 10⁹ = 817.5, about 818 MWh.',
          after: 'About 818 megawatt-hours stored, minus the round-trip losses. That is about what 25,000 homes use in a day.',
        },
      },
      {
        solve: {
          title: 'Hydrogen’s round trip',
          prompt: 'An electrolyzer is 70% efficient and a fuel cell is 50% efficient. If 100 kWh of electricity goes in, how many kWh come back out? Ignore storage losses.',
          answer: 35,
          tolerance: 0.5,
          unit: 'kWh',
          hints: [
            'The two efficiencies multiply: 0.70 × 0.50.',
            '100 × 0.35.',
          ],
          solution: 'Round-trip efficiency = 0.70 × 0.50 = 0.35. Out = 100 × 0.35 = 35 kWh.',
          after: 'Only 35 kilowatt-hours come back. That is the price for being able to store energy for months.',
        },
      },
      {
        note: {
          prompt: 'In your own words: describe the difference between a store’s power and its energy, and give one job where each matters more.',
          example: 'Power is how fast it can charge or discharge; energy is how much it holds. Smoothing a gust needs power. Covering a calm night needs energy.',
        },
      },
      { say: 'Last lesson: how a grid takes variable power, and which tools it uses to keep the lights steady.' },
    ],
    recap: [
      'Power is in MW and energy is in MWh. Duration is energy ÷ power, and round-trip efficiency is energy out ÷ energy in.',
      'Batteries respond in milliseconds and suit hours; pumped hydro stores energy as lifted water, E = ρghV; hydrogen suits days to seasons.',
      'Round-trip efficiencies multiply: electrolyzer 70% × fuel cell 50% returns only about 35% of the electricity.',
      'Match the store to the job: seconds for flywheels, hours for batteries, many hours for pumped water, seasons for hydrogen.',
    ],
    words: [
      { term: 'round-trip efficiency', means: 'energy out of a store divided by the energy put in' },
      { term: 'duration', means: 'how many hours a store can deliver full power: energy ÷ power' },
      { term: 'pumped storage', means: 'storage by pumping water to a high reservoir and releasing it through turbines later' },
      { term: 'electrolyzer', means: 'a machine that splits water into hydrogen and oxygen using electricity' },
      { term: 'battery management system', means: 'electronics that watch each group of cells for voltage, heat and balance' },
    ],
    homework: {
      deed: 'Watch your grid’s batteries or storage at work',
      how: 'Open the EIA Hourly Electric Grid Monitor or your grid operator’s live page. Find the region with the most storage (California’s CAISO is a good one). Look at when batteries charge and discharge across a day. Write down the hours of charge and discharge and what was happening on the grid then.',
      link: 'https://www.eia.gov/electricity/gridmonitor/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'enrg303-4',
    title: 'Putting renewables on the grid',
    minutes: 13,
    goals: [
      'Compute net load and the ramp it asks of the rest of the grid',
      'Explain how inertia affects how fast frequency falls',
      'Name the tools a grid with lots of wind and solar relies on',
    ],
    steps: [
      {
        say: 'The grid has one rule that never bends: what is made must equal what is used, every second. Wind and solar follow the weather. How is that managed?',
        board: {
          title: 'Putting Renewables on the Grid',
          lines: [
            'Supply must equal demand every second',
            'Net load and the duck curve',
            'Inertia and inverter-based power',
            'The tools: storage, flexibility, wires, demand',
          ],
        },
      },
      { say: 'Variable does not mean random. Sunrise is exact. Clouds are not. Engineers separate the predictable swing from the surprise and plan for each.' },
      {
        say: 'The other plants cover what is left after wind and solar. That leftover has a name.',
        board: {
          title: 'Net load',
          lines: [
            'Net load = demand − wind − solar',
            'Other plants must cover the net load',
            'Example: demand 40 GW, wind 6 GW, solar 2 GW',
            'Net load = 40 − 6 − 2 = 32 GW',
            'The ramp: how fast net load changes, in GW per hour',
          ],
        },
      },
      {
        say: 'In sunny places solar floods the grid at midday and net load dips. At sunset solar fades as people come home and net load climbs. The duck curve.',
        board: {
          title: 'The duck curve (a sunny grid)',
          lines: [
            'Morning: demand rises, solar starts',
            'Midday: solar floods in, net load dips',
            'Sunset: solar fades, demand peaks, net load climbs fast',
            'The steep climb is the ramp other plants must meet',
          ],
        },
      },
      {
        check: {
          ask: 'At 4 PM net load is 28 GW. At 7 PM it is 40 GW. What is the average ramp?',
          replies: ['12 GW per hour', '4 GW per hour', '3 GW per hour', '68 GW per hour'],
          right: 1,
          why: 'The change is 40 − 28 = 12 GW over 3 hours, so 4 GW per hour. The 12 figure is the total change, not the rate.',
        },
      },
      { say: 'Meeting that ramp needs flexible supply: fast gas turbines, hydro, batteries, and demand that moves. Shifting car charging to midday is cheap.' },
      { say: 'When there is more wind and solar than the grid can use or move, operators curtail it: a polite word for wasting it. Storage and wires cut that waste.' },
      { say: 'Now a subtle point. Big spinning generators store energy in their mass. That inertia slows frequency changes and buys seconds when a plant trips.' },
      {
        say: 'Here is the rule of thumb for how fast frequency starts to fall. It is the swing equation, simplified.',
        board: {
          title: 'Inertia and frequency',
          lines: [
            'df/dt = f₀ × ΔP ÷ (2 × H × S)',
            'f₀ = 60 Hz; ΔP lost power; S system size; H inertia, s',
            'Lose 1,000 MW; S = 100,000 MW; H = 5 s',
            'df/dt = 60 × 1,000 ÷ (2 × 5 × 100,000) = 0.06 Hz/s',
            'With H = 3 s: 0.10 Hz/s. It falls faster',
          ],
        },
      },
      { say: 'Solar panels and batteries connect through inverters, with no spinning mass. A grid full of them has less inertia, so needs faster controls.' },
      { say: 'Modern inverters can help. They can respond to frequency in a fraction of a second, and grid-forming ones can act like a voltage source.' },
      {
        check: {
          ask: 'A large plant trips off. Which grid sees its frequency fall faster?',
          replies: ['One with high inertia', 'Both fall at the same rate', 'One with a long transmission line', 'One with low inertia'],
          right: 3,
          why: 'df/dt = f₀ ΔP ÷ (2 H S). A smaller H means a bigger rate of fall. Inertia is the grid’s shock absorber.',
        },
      },
      { say: 'Capacity credit is how much a plant helps on the hardest hours. Gas counts for most of its rating. Wind and solar count for less as more are added.' },
      { say: 'Diversity helps. Wind in several regions, solar spread east and west, and wires to share between them. A bigger area smooths out the weather.' },
      { say: 'So there is no single fix. A grid with lots of renewables uses wires, flexible plants, storage, flexible demand and good forecasts together.' },
      { pause: 'Any questions so far? Grid balance is a lot to take in at once, so it is worth asking about whichever piece is least clear.' },
      {
        lab: {
          title: 'A cloud crosses the solar bank',
          at: 0,
          intro: 'Come to the demonstration table. Rosalind has a bench grid model: solar, a battery, a gas generator and a load bank on one frequency display.',
          steps: [
            {
              do: 'Set the load to 5 kW with the solar bank making 5 kW',
              see: 'The frequency display sits steady at 60.00 Hz. Solar covers the load and the battery idles.',
            },
            {
              do: 'Pull a cloud across the solar bank',
              ask: 'Solar falls from 5 kW to 1 kW in seconds. If nothing responds, what does the frequency do?',
              replies: ['It sags below 60 Hz', 'It rises', 'It stays exactly at 60 Hz'],
              right: 0,
              why: 'Supply is below demand, so the spinning generators give up energy and slow down. Frequency tracks their speed, so it falls.',
            },
            {
              do: 'Let the battery respond',
              see: 'Within a fraction of a second the battery picks up the 4 kW gap. Frequency dips only slightly and returns toward 60 Hz.',
            },
            {
              do: 'Let the cloud pass while the battery is still discharging',
              ask: 'Solar is back to 5 kW. Supply now exceeds demand. What should the battery do?',
              replies: ['Keep discharging', 'Recharge by absorbing the surplus', 'Switch off the solar'],
              right: 1,
              why: 'The battery should soak up the surplus. A surplus would push frequency above 60 Hz, and the battery’s absorbing keeps it level.',
            },
            {
              do: 'Compare the response times',
              see: 'Rosalind: the battery reacts in milliseconds. The gas generator needs minutes to ramp. A cloud edge moves in seconds. The battery covers the gap until the gas is up.',
            },
          ],
          record: 'In your own words: why is a battery good at covering a cloud, and what covers the longer gap?',
          after: 'Cloud edges move in seconds, and gas turbines take minutes. Rosalind’s whole job is covering that gap.',
        },
      },
      {
        solve: {
          title: 'The evening ramp',
          prompt: 'At 4 PM a grid’s net load is 30 GW. By 7 PM, after the sun sets, it is 39 GW. What is the average ramp rate, in GW per hour?',
          answer: 3,
          tolerance: 0.05,
          unit: 'GW per hour',
          hints: [
            'The change in net load is 39 − 30.',
            'The time is 3 hours. Divide the change by the time.',
          ],
          solution: 'Change = 39 − 30 = 9 GW. Time = 3 hours. Ramp = 9 ÷ 3 = 3 GW per hour.',
          after: 'Three gigawatts an hour, every evening. Several large gas plants have to move that fast.',
        },
      },
      {
        solve: {
          title: 'How fast frequency falls',
          prompt: 'A grid of S = 50,000 MW has H = 4 s of inertia and f₀ = 60 Hz. A 500 MW plant trips. What is the starting rate of fall of frequency, in Hz per second? Use df/dt = f₀ ΔP ÷ (2 H S).',
          answer: 0.075,
          tolerance: 0.003,
          unit: 'Hz per second',
          hints: [
            'Top: f₀ × ΔP = 60 × 500. Bottom: 2 × H × S = 2 × 4 × 50,000.',
            '30,000 ÷ 400,000.',
          ],
          solution: 'df/dt = 60 × 500 ÷ (2 × 4 × 50,000) = 30,000 ÷ 400,000 = 0.075 Hz per second.',
          after: 'Frequency would be down almost half a hertz in six seconds if nothing responded. Fast controls must act inside a few seconds.',
        },
      },
      {
        note: {
          prompt: 'In your own words: name three tools a grid with lots of wind and solar can use to stay balanced, and what each does.',
          example: 'Batteries respond in milliseconds. Flexible gas plants ramp in minutes. Demand response moves loads to when the sun is up.',
        },
      },
      { say: 'That is the whole course: how the sun and wind become power, how it is stored, and how the grid keeps pace. The work now is yours.' },
    ],
    recap: [
      'Net load is demand minus wind and solar. The rest of the grid must cover it, including its ramp: the change in GW per hour.',
      'Inertia from spinning generators slows frequency changes: df/dt = f₀ ΔP ÷ (2 H S). Less inertia means a faster fall.',
      'Inverter-based resources have no natural inertia, but modern inverters and batteries can respond to frequency in milliseconds.',
      'A high-renewable grid uses wires, flexible plants, storage, flexible demand and forecasts together, and curtails what it cannot use.',
    ],
    words: [
      { term: 'net load', means: 'demand minus wind and solar: what other plants must supply' },
      { term: 'ramp', means: 'how fast net load changes, in GW per hour' },
      { term: 'duck curve', means: 'the net load shape in a solar-rich grid: a midday dip and a steep evening rise' },
      { term: 'inertia', means: 'energy stored in spinning generators that resists changes in grid frequency' },
      { term: 'curtailment', means: 'deliberately turning down wind or solar that the grid cannot use' },
      { term: 'capacity credit', means: 'how much a plant helps meet demand in the hardest hours' },
    ],
    homework: {
      deed: 'Plot a real day on a solar-heavy grid',
      how: 'Open California ISO’s Today’s Outlook, or the EIA Hourly Electric Grid Monitor for a region with a lot of solar. Write down the demand and the solar output at 12 noon and at 7 PM. Compute the net load at each time and the average ramp between them in GW per hour.',
      link: 'https://www.caiso.com/todays-outlook',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'enrg303-5',
    title: 'Practice: sizing solar for real loads',
    minutes: 13,
    goals: [
      'Build a load list and turn it into kWh a day',
      'Size a grid-tied array for the year and an off-grid one for the worst month',
      'Correct a panel’s output for heat and catch the common sizing slips',
    ],
    steps: [
      {
        say: 'Unit two is practice. You already have the sizing rule from lesson one. Today we use it on messy, real loads until it is second nature.',
        board: {
          title: 'Practice: Sizing Solar for Real Loads',
          lines: [
            'Start from a load list, not a guess',
            'Grid-tied: size for the year',
            'Off-grid: size for the worst month',
            'Hot panels make less; check your own work',
          ],
        },
      },
      { say: 'Every design starts with the load. For a home with a bill, the bill gives kWh. For a cabin with no bill, you build a load list by hand.' },
      { say: 'Use a full year of bills if you can. One summer month with the air conditioner on can be twice a spring month, and the array must cover the year.' },
      {
        say: 'Here is a worked load list for a small off-grid cabin. Watts times hours gives watt-hours. Add them up.',
        board: {
          title: 'Worked example: a cabin’s load list',
          lines: [
            'Fridge: 1,200 Wh a day (from its yellow label)',
            'LED lights: 60 W × 6 h = 360 Wh',
            'Laptop and phones: 80 W × 4 h = 320 Wh',
            'Water pump: 600 W × 1 h = 600 Wh',
            'Total ≈ 2,500 Wh = 2.5 kWh a day',
          ],
        },
      },
      { say: 'A grid-tied home can bank summer surplus with the utility, so you size it on the yearly average of peak sun hours.' },
      { say: 'An off-grid cabin has no bank. It must get through December on December’s sun. So you size it on the worst month, not the average.' },
      { say: 'PVWatts gives you the sun for every month at your address. Read the monthly table, not only the yearly total, and note the lowest month.' },
      {
        say: 'Same cabin, two answers. The winter design is almost twice the size, and that is correct, not a mistake.',
        board: {
          title: 'Year versus worst month',
          lines: [
            'Yearly average 4.5 peak sun hours, December 2.5',
            'Grid-tied: 2.5 ÷ (4.5 × 0.80) = 0.69 kW',
            'Off-grid: 2.5 ÷ (2.5 × 0.80) = 1.25 kW',
            'Yearly output = kW × sun hours × 365 × derate',
            '7 kW × 4.8 × 365 × 0.80 ≈ 9,800 kWh a year',
          ],
        },
      },
      {
        check: {
          ask: 'An off-grid cabin gets 5.5 peak sun hours in June and 2.0 in December. Which figure should you size the array on?',
          replies: ['June’s 5.5', 'The average, about 3.8', 'December’s 2.0', 'Whichever gives the smaller array'],
          right: 2,
          why: 'With no grid to fall back on, the array must cover the darkest month. Sizing on June leaves the cabin dark all winter.',
        },
      },
      { say: 'Next, heat. In lesson one you saw hot cells lose about a third of a percent per degree. On a summer roof, cells run 30 to 40 degrees above air.' },
      {
        say: 'Here is the heat correction worked once. Watch the order: find the rise above 25, then the loss, then the watts.',
        board: {
          title: 'Correcting for heat',
          lines: [
            'Panel: 400 W, temperature coefficient −0.35% per °C',
            'Cell at 60 °C: 60 − 25 = 35 °C above STC',
            'Loss: 35 × 0.35% = 12.25%',
            'Output: 400 × (1 − 0.1225) ≈ 351 W',
          ],
        },
      },
      { say: 'Now the slips engineers really make. Mixing kW and kWh. Forgetting the derate. Rounding panels down. Using June sun for an off-grid winter.' },
      { say: 'And one check that catches most of them: a 1 kW array in the U.S. makes roughly 1,100 to 1,800 kWh a year. Far outside that, look again.' },
      { say: 'Seattle sits near the bottom of that range and Phoenix near the top. Know roughly where your site falls before you trust a number.' },
      {
        check: {
          ask: 'A classmate says a 6 kW array will make 60,000 kWh a year. What is the quickest sign something is wrong?',
          replies: ['Nothing, it sounds fine', 'It is 10,000 kWh per kW, far above about 1,100 to 1,800', 'Arrays are never measured in kW', 'It should be 600 kWh'],
          right: 1,
          why: '60,000 ÷ 6 = 10,000 kWh per kW a year, five or more times what any U.S. site gives. A slipped decimal or a missing derate is the usual cause.',
        },
      },
      {
        lab: {
          title: 'A panel in the heat',
          at: 0,
          intro: 'Come to the demonstration table. The small panel from lesson one, a thermocouple taped to its back, and the lamp. Let it warm up.',
          steps: [
            { do: 'Log power at the maximum power point, cold', see: 'With the panel at 25 °C the peak is 2.2 W at 4.8 V, as before.' },
            { do: 'Leave the lamp on for twenty minutes', see: 'The back of the panel reads 55 °C. It is warm to the touch, like a roof in summer.' },
            {
              do: 'Find the new peak',
              ask: 'The coefficient is −0.35% per °C. About what peak power do you expect at 55 °C?',
              replies: ['About 2.0 W', 'About 2.2 W', 'About 1.1 W'],
              right: 0,
              why: '55 − 25 = 30 degrees. 30 × 0.35% = 10.5% less, and 2.2 × 0.895 ≈ 1.97 W. The meter reads 1.97 W.',
            },
            {
              do: 'Compare Voc and Isc, hot and cold',
              ask: 'Voc fell from 6.0 V to 5.4 V. Isc rose from 0.50 A to 0.51 A. Which one causes most of the loss?',
              replies: ['The voltage drop', 'The current rise', 'Neither; the meter is wrong'],
              right: 0,
              why: 'Heat lowers a cell’s voltage much more than it raises its current, so the power falls. That is why hot climates want well-vented racks.',
            },
          ],
          record: 'In your own words: why does an array in a hot desert need a heat correction that one in a cool place may not?',
          after: 'Real installers mount panels with an air gap behind them for exactly this reason.',
        },
      },
      { pause: 'Any questions so far? Ask about any step of the cabin example, because next you work two on your own.' },
      {
        solve: {
          title: 'A grid-tied array’s yearly output',
          prompt: 'A grid-tied home has a 6 kW array. The site averages 5 peak sun hours, and the derate is 0.80. About how many kWh does it make in a year?',
          answer: 8760,
          tolerance: 20,
          unit: 'kWh',
          hints: [
            'Yearly output = kW × peak sun hours × 365 × derate.',
            '6 × 5 = 30 kWh a day at full rating. Multiply by 0.80, then by 365.',
          ],
          solution: '6 × 5 × 0.80 = 24 kWh a day. 24 × 365 = 8,760 kWh a year. That is 1,460 kWh per kW, inside the usual range.',
          after: 'And 8,760 kWh is 1,460 per kilowatt, so it passes the sanity check too.',
        },
      },
      {
        solve: {
          title: 'A hot panel',
          prompt: 'A 400 W panel has a temperature coefficient of −0.35% per °C. On a summer afternoon its cells reach 65 °C. About how many watts does it make in full sun?',
          answer: 344,
          tolerance: 1,
          unit: 'W',
          hints: [
            'Find the rise above 25 °C first: 65 − 25.',
            '40 × 0.35% = 14% loss. Take 14% off 400 W.',
          ],
          solution: 'Rise = 65 − 25 = 40 °C. Loss = 40 × 0.35% = 14%. Output = 400 × 0.86 = 344 W.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the four sizing slips from today and one way to catch each.',
          example: 'kW versus kWh: say the units aloud. No derate: look for the 0.80. Panels rounded down: always round up. June sun off-grid: use the worst month.',
        },
      },
    ],
    recap: [
      'Start from the load: a bill for a home, a load list (watts × hours) for anything without one.',
      'Grid-tied arrays are sized on the yearly sun; off-grid arrays on the worst month, which can double the size.',
      'Heat costs power: loss = (cell °C − 25) × the coefficient. Summer cells can lose 10 to 15 percent.',
      'Check your answer: a U.S. array makes roughly 1,100 to 1,800 kWh per kW a year.',
    ],
    words: [
      { term: 'load list', means: 'every appliance with its watts and hours a day, added up to kWh a day' },
      { term: 'worst month', means: 'the month with the least sun, used to size an off-grid array' },
      { term: 'temperature coefficient', means: 'how much a panel’s power changes per °C, about −0.35% for silicon' },
      { term: 'specific yield', means: 'yearly kWh per kW of panels, a quick check on any solar estimate' },
      { term: 'off-grid', means: 'a system with no connection to the utility, so it must store its own energy' },
    ],
    homework: {
      deed: 'Make a load list for your room or home and size an off-grid array',
      how: '1. List ten devices you use: read the watts from each label or charger (do not open anything).\n2. Estimate hours a day for each and compute Wh a day; add them up.\n3. In PVWatts, enter your address and read the monthly results to find your worst month’s sun hours (kWh/m²/day).\n4. Size an off-grid array for that month with a 0.80 derate, and a grid-tied one for the yearly average.\n5. Save the list and both sizes in a page or spreadsheet.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'enrg303-6',
    title: 'Practice: wind energy you can bank on',
    minutes: 13,
    goals: [
      'Estimate a turbine’s yearly energy from its rating and capacity factor',
      'Carry a measured wind speed up to hub height and correct for air density',
      'Catch the wind slips: cubing the average, radius for diameter, beating Betz',
    ],
    steps: [
      {
        say: 'You know the cube law from lesson two. Today we turn it into the number a project lives on: megawatt-hours a year.',
        board: {
          title: 'Practice: Wind Energy You Can Bank On',
          lines: [
            'Yearly energy from capacity factor',
            'Hub height and air density corrections',
            'Why the average wind is not enough',
            'Sanity checks that catch the usual slips',
          ],
        },
      },
      { say: 'The quick estimate uses capacity factor: the share of the year’s hours the turbine would need at full power to make what it really makes.' },
      { say: 'A year has 8,760 hours, 8,784 in a leap year. Capacity factor folds the calm hours, the rated hours and the stopped hours into one number.' },
      {
        say: 'Here it is worked. U.S. land wind farms built lately run about 35 to 40 percent; offshore can pass 45.',
        board: {
          title: 'Worked example: yearly energy',
          lines: [
            'Energy = rated power × capacity factor × 8,760 h',
            '3 MW turbine, capacity factor 35%',
            '3 × 0.35 × 8,760 = 9,198 MWh a year',
            'Ten turbines ≈ 92,000 MWh a year',
          ],
        },
      },
      { say: 'Wind is usually measured low, at 10 meters, but hubs sit near 100. In lesson two you met the shear law. Here is one worked both ways.' },
      {
        say: 'The exponent alpha is about 0.14 over open grass. Over trees or towns it rises to 0.2 or 0.3. Watch what the cube does to the gain.',
        board: {
          title: 'Hub height and density',
          lines: [
            'v_hub = v_low × (h_hub ÷ h_low)^α, α ≈ 0.14 on open land',
            '5 m/s at 10 m → 5 × 10^0.14 = 6.9 m/s at 100 m',
            'Power gain: (6.9 ÷ 5)³ ≈ 2.6 times',
            'Air at 1,500 m: ρ ≈ 1.06, not 1.225 kg/m³',
            'Power falls with density: 1.06 ÷ 1.225 = 0.87',
          ],
        },
      },
      { say: 'Density falls with height above sea level and with heat. A turbine on a high, hot plain makes noticeably less than the same one at the coast.' },
      { say: 'Now the trap of the average. Gusty hours carry far more energy. You must cube each hour’s speed first, then average.' },
      {
        say: 'Two hours, worked. Same average speed, a third more energy, all from the spread.',
        board: {
          title: 'Cube first, then average',
          lines: [
            'One hour at 4 m/s, one hour at 8 m/s',
            'Average speed 6 m/s → 6³ = 216',
            'Average of cubes: (64 + 512) ÷ 2 = 288',
            '288 ÷ 216 = 1.33: a third more energy',
          ],
        },
      },
      {
        check: {
          ask: 'A site averages 6 m/s. A second site also averages 6 m/s but is much gustier. Which has more energy in its wind?',
          replies: ['The steady site', 'The gustier site', 'They are the same', 'You cannot tell from speeds'],
          right: 1,
          why: 'Power goes with v³, and the cube rewards the high hours more than the low hours lose. More spread at the same mean means more energy.',
        },
      },
      { say: 'Other slips. Mixing up radius and diameter, which is off by four times in area. Forgetting density at altitude. Squaring instead of cubing.' },
      { say: 'Your safety net is Betz. If your numbers give a power coefficient above 0.593, something is wrong. Above about 0.5 is already suspect.' },
      { say: 'Real estimates read the power curve hour by hour against a year of measured wind. Capacity factor is a first sketch, not the bank’s number.' },
      {
        check: {
          ask: 'Your calculation says a turbine delivers 70% of the power in the wind. What should you conclude?',
          replies: ['It is a record turbine', 'It is normal for big rotors', 'There is an error: Betz caps it at 59%', 'The wind was very steady'],
          right: 2,
          why: 'No rotor can exceed 16/27, about 59 percent. A result above it means a slip, often the area from the radius or a speed not cubed.',
        },
      },
      {
        lab: {
          title: 'A small rotor in front of the fan',
          at: 2,
          intro: 'Come to the turbine bench. Rosalind has a small rotor, half a square meter swept, in front of a fan with a wind meter.',
          steps: [
            { do: 'Set the fan to 4 m/s and read the output', see: 'The rotor turns slowly. The meter reads 2.0 W into the load.' },
            {
              do: 'Predict the output at 8 m/s',
              ask: 'The speed doubles. About what output do you expect if the cube law holds?',
              replies: ['About 4 W', 'About 16 W', 'About 8 W'],
              right: 1,
              why: 'Twice the speed is 2³ = 8 times the power: 8 × 2.0 = 16 W. The meter reads 15 W, close enough on a small machine.',
            },
            {
              do: 'Work out its power coefficient at 8 m/s',
              ask: 'The wind carries ½ × 1.225 × 0.5 × 8³ ≈ 157 W through the rotor. It delivers 15 W. What is Cp?',
              replies: ['About 0.10', 'About 0.59', 'About 0.96'],
              right: 0,
              why: '15 ÷ 157 = 0.10. Small rotors and their little generators are far less efficient than big turbines near 0.45.',
            },
            { do: 'Turn the fan up to 12 m/s', see: 'Output climbs to 30 W, then stays there as the controller holds it. The curve has flattened: the rotor is at its rated power.' },
          ],
          record: 'In your own words: how did you check that the rotor’s output was believable?',
          after: 'Predict, measure, then compare with Betz. That habit catches most wind mistakes.',
        },
      },
      { pause: 'Any questions so far? Shear, density and the cube are where most estimates go wrong, so ask now.' },
      {
        solve: {
          title: 'Carry the wind up to the hub',
          prompt: 'A mast measures 6 m/s at 10 m over open land (α = 0.14). What is the wind speed at an 80 m hub, in m/s?',
          answer: 8.03,
          tolerance: 0.05,
          unit: 'm/s',
          hints: [
            'v_hub = 6 × (80 ÷ 10)^0.14.',
            '8^0.14 is about 1.338. Multiply by 6.',
          ],
          solution: '80 ÷ 10 = 8. 8^0.14 = 1.338. v_hub = 6 × 1.338 = 8.03 m/s.',
          after: 'A third faster at the hub, which is more than twice the power. That is why towers are tall.',
        },
      },
      {
        solve: {
          title: 'A turbine’s year',
          prompt: 'A 2.5 MW turbine runs at a 38% capacity factor. About how many MWh does it make in a year?',
          answer: 8322,
          tolerance: 10,
          unit: 'MWh',
          hints: [
            'Energy = rated MW × capacity factor × 8,760 hours.',
            '2.5 × 0.38 = 0.95 MW on average. Multiply by 8,760.',
          ],
          solution: '2.5 × 0.38 = 0.95 MW average. 0.95 × 8,760 = 8,322 MWh a year.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why must you cube each hour’s wind speed before averaging, instead of cubing the average speed?',
          look: ['cube', 'average', 'gust', 'energy', 'hours'],
          model: 'Power goes with the cube of speed, so a fast hour adds far more energy than a slow hour takes away. Cubing the average hides that spread and underestimates the energy.',
        },
      },
    ],
    recap: [
      'Yearly energy = rated power × capacity factor × 8,760 hours; recent U.S. land wind runs about 35 to 40 percent.',
      'Carry low measurements up with v × (h ratio)^α, and scale power by air density at altitude.',
      'Cube each hour’s speed, then average: gusty sites hold more energy than their mean suggests.',
      'A power coefficient above 0.593 is impossible, so it flags an error.',
    ],
    words: [
      { term: 'capacity factor', means: 'actual yearly energy ÷ (rated power × 8,760 h)' },
      { term: 'wind shear', means: 'wind speed growing with height above the ground' },
      { term: 'shear exponent', means: 'α in the power law for shear: about 0.14 over open land' },
      { term: 'air density', means: 'mass of air per m³: 1.225 kg/m³ at sea level, less up high and in heat' },
      { term: 'power coefficient', means: 'Cp, the share of the wind’s power a rotor takes, capped at 0.593' },
    ],
    homework: {
      deed: 'Estimate a real wind farm’s year and check it against reported data',
      how: '1. Open the U.S. Wind Turbine Database viewer and pick a wind project near you or in your state.\n2. Write down its turbine model, rated power, hub height, rotor diameter and number of turbines.\n3. Estimate its yearly MWh with a 35% capacity factor.\n4. Find the plant in the EIA Electricity Data Browser (search its name) and note its reported yearly generation.\n5. Write three lines: your estimate, the reported number, and the capacity factor that would make them match.',
      link: 'https://energy.usgs.gov/uswtdb/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'enrg303-7',
    title: 'Practice: sizing a battery for backup',
    minutes: 13,
    goals: [
      'Size a backup battery from critical loads, depth of discharge and inverter losses',
      'Check that the battery’s power and surge can start the loads',
      'Work out a battery’s cost per kWh delivered over its life',
    ],
    steps: [
      {
        say: 'Lesson three gave you power, energy and round trip. Now you size a real home battery to ride through an outage.',
        board: {
          title: 'Practice: Sizing a Battery for Backup',
          lines: [
            'Energy: critical loads through the outage',
            'Usable is less than nameplate',
            'Power and surge: can it start the pump?',
            'Cost per kWh over the battery’s life',
          ],
        },
      },
      { say: 'Start by choosing critical loads: what must run when the grid is down. Usually the fridge, some lights, the internet, the furnace fan, a well pump.' },
      {
        say: 'Then the energy over the outage. Here is a worked twelve-hour night.',
        board: {
          title: 'Worked example: a 12-hour outage',
          lines: [
            'Fridge 0.6 kWh · lights 0.5 · router 0.2',
            'Furnace fan 1.2 kWh · well pump 1.0 · phones 0.1',
            'Critical energy ≈ 3.6 kWh',
            'Nameplate = critical ÷ (depth of discharge × inverter eff.)',
            '3.6 ÷ (0.90 × 0.95) = 4.2 kWh → pick 5 kWh or more',
          ],
        },
      },
      { say: 'Depth of discharge is how far the maker lets you drain it. Many lithium iron phosphate home batteries allow about 90 to 100 percent.' },
      { say: 'The inverter turns the battery’s DC into the home’s AC and loses a few percent doing it. That loss comes out of every hour of the outage.' },
      {
        check: {
          ask: 'A battery is labeled 10 kWh. It allows 90% depth of discharge and the inverter is 95% efficient. About how much reaches your loads?',
          replies: ['10 kWh', '9.5 kWh', '8.6 kWh', '5 kWh'],
          right: 2,
          why: '10 × 0.90 × 0.95 = 8.55 kWh. Spec sheets often list usable energy too. Read which number you are comparing.',
        },
      },
      { say: 'Now power. Energy says how long; power says how much at once. Add up the loads that run together and compare with the inverter’s continuous kW.' },
      {
        say: 'Motors need more to start. A well pump or a compressor can draw three to five times its running power for a second. Check surge.',
        board: {
          title: 'Power and surge',
          lines: [
            'Running together: fridge 0.2 + fan 0.6 + pump 1.0 kW',
            'Continuous need ≈ 1.8 kW + margin',
            'Pump starting: about 3 × 1.0 = 3 kW for a moment',
            'Battery inverter: 5 kW continuous, 7 kW surge: OK',
            'C-rate: 5 kW from 10 kWh = 0.5 C',
          ],
        },
      },
      {
        check: {
          ask: 'A 1.2 kW pump starts at about 4 times that. The inverter gives 5 kW continuous, 5.5 kW surge, and 0.8 kW of loads are already on. Will the pump start?',
          replies: ['No: 4.8 kW to start plus 0.8 kW running is 5.6 kW, over the surge', 'Yes, with plenty to spare', 'Only the running power matters', 'It depends on the kWh only'],
          right: 0,
          why: '1.2 × 4 = 4.8 kW to start, plus 0.8 kW already running, is 5.6 kW: just over 5.5. A soft starter or a larger inverter fixes it.',
        },
      },
      { say: 'Cold matters too. Lithium cells give less below freezing, and most must not be charged below 0 °C. A garage in Minnesota needs a heated unit.' },
      { say: 'Outages also run long. A storm can cut power for days. Then solar recharging the battery each morning matters more than the battery’s size.' },
      {
        say: 'Last, money. A battery’s cost spread over everything it will ever deliver is its cost per kWh cycled.',
        board: {
          title: 'Cost per kWh over its life',
          lines: [
            'Lifetime throughput = cycles × usable kWh',
            '$8,000, 10 kWh usable, 4,000 cycles',
            '4,000 × 10 = 40,000 kWh delivered',
            '$8,000 ÷ 40,000 = $0.20 per kWh',
          ],
        },
      },
      { say: 'Slips to watch: nameplate taken as usable, kWh confused with kW, surge forgotten, and the battery placed somewhere it freezes or bakes.' },
      { say: 'Safety: home batteries are installed by licensed electricians, to the fire code, as listed systems. Your job here is the sizing, not the wiring.' },
      {
        lab: {
          title: 'Discharge rate and temperature',
          at: 0,
          intro: 'Back to the demonstration table. The same 256 Wh module from lesson three, a programmable load and a cold box.',
          steps: [
            { do: 'Discharge at 0.5 C at room temperature', see: 'The meter logs 250 Wh out before the cut-off. The cells end barely warm.' },
            {
              do: 'Recharge, then discharge at 2 C',
              ask: 'Four times the current. What do you expect?',
              replies: ['Somewhat less energy out, and warmer cells', 'Exactly the same energy and temperature', 'Twice the energy'],
              right: 0,
              why: 'More current means more loss in the cells’ resistance, so more heat and less energy out. The meter logs 236 Wh, and the cells reach 38 °C.',
            },
            {
              do: 'Cool the module to 0 °C and discharge at 0.5 C',
              ask: 'The log reads 215 Wh. What share of the room-temperature 250 Wh is that?',
              replies: ['About 86%', 'About 50%', 'About 100%'],
              right: 0,
              why: '215 ÷ 250 = 0.86. Cold slows the chemistry. In a cold garage, plan on less, and keep the battery warm before charging.',
            },
          ],
          record: 'In your own words: name two conditions that make a battery deliver less than its label.',
          after: 'Labels are measured kindly. A careful designer leaves margin for cold and for high currents.',
        },
      },
      { pause: 'Any questions so far? Energy, power, surge and cost are four separate checks; a battery must pass all four.' },
      {
        solve: {
          title: 'Size the nameplate',
          prompt: 'Critical loads need 6 kWh through an outage. The battery allows 90% depth of discharge and the inverter is 95% efficient. What nameplate kWh is needed at least?',
          answer: 7.02,
          tolerance: 0.05,
          unit: 'kWh',
          hints: [
            'Nameplate = critical kWh ÷ (depth of discharge × inverter efficiency).',
            '0.90 × 0.95 = 0.855. Divide 6 by 0.855.',
          ],
          solution: '0.90 × 0.95 = 0.855. 6 ÷ 0.855 = 7.02 kWh. You would buy the next size up.',
        },
      },
      {
        solve: {
          title: 'Cost per kWh delivered',
          prompt: 'A home battery costs $12,150 installed, has 13.5 kWh usable and is warranted for 5,000 full cycles. What is its cost per kWh delivered over those cycles, in dollars?',
          answer: 0.18,
          tolerance: 0.004,
          unit: '$ per kWh',
          hints: [
            'Lifetime throughput = 5,000 × 13.5 kWh.',
            '67,500 kWh. Divide $12,150 by it.',
          ],
          solution: 'Throughput = 5,000 × 13.5 = 67,500 kWh. $12,150 ÷ 67,500 = $0.18 per kWh.',
          after: 'About 18 cents for every kilowatt-hour it ever delivers, before the cost of the energy put in.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four checks a backup battery must pass, with the number you compare for each.',
          example: 'Energy: usable kWh against the outage’s kWh. Power: continuous kW against loads running together. Surge: against motor starts. Cost: dollars per kWh delivered.',
        },
      },
    ],
    recap: [
      'Size from critical loads: nameplate = critical kWh ÷ (depth of discharge × inverter efficiency).',
      'Check power as well as energy: continuous kW for loads together, surge kW for motors starting.',
      'Cold and high current both cut what a battery delivers; most lithium cells must not charge below 0 °C.',
      'Cost per kWh delivered = price ÷ (cycles × usable kWh).',
    ],
    words: [
      { term: 'critical loads', means: 'the circuits that must keep running in an outage' },
      { term: 'depth of discharge', means: 'how much of a battery’s capacity may be used, as a share' },
      { term: 'usable energy', means: 'the kWh a battery may actually deliver, less than its nameplate' },
      { term: 'surge rating', means: 'the power an inverter can give for a moment to start motors' },
      { term: 'C-rate', means: 'current or power relative to capacity: 5 kW from 10 kWh is 0.5 C' },
      { term: 'throughput', means: 'all the energy a battery delivers over its life' },
    ],
    homework: {
      deed: 'List your home’s critical loads and size a backup battery for them',
      how: '1. Choose the things you would want in a 12-hour outage. Read each one’s watts from its label (do not open or rewire anything).\n2. Estimate the hours each runs in those 12 hours and add up the kWh.\n3. Size the nameplate with 90% depth of discharge and a 95% inverter.\n4. Find a real home battery’s spec sheet and compare its usable kWh, continuous kW and surge kW with your needs.\n5. Save your list, your sizing and the comparison in one page.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'enrg303-8',
    title: 'Practice: reading the grid hour by hour',
    minutes: 13,
    goals: [
      'Fill an hour-by-hour net load table and find its steepest ramp',
      'Compute curtailment when solar outruns what the grid can take',
      'Size a battery’s power and energy to shave an evening peak',
    ],
    steps: [
      {
        say: 'Lesson four gave you net load, the duck and the ramp. Today you work them as grid planners do: an hour at a time, in a table.',
        board: {
          title: 'Practice: Reading the Grid Hour by Hour',
          lines: [
            'Net load, hour by hour',
            'The steepest ramp',
            'Curtailment when solar overflows',
            'A battery to shave the evening peak',
          ],
        },
      },
      {
        say: 'Here is a worked afternoon on a sunny grid. Demand minus solar, every hour. Ignore wind today; it is calm.',
        board: {
          title: 'Worked example: an afternoon (GW)',
          lines: [
            '3 PM: demand 32, solar 10 → net 22',
            '4 PM: demand 33, solar 7 → net 26',
            '5 PM: demand 35, solar 3 → net 32',
            '6 PM: demand 37, solar 0.5 → net 36.5',
            'Steepest hour: 4 to 5 PM, +6 GW',
          ],
        },
      },
      { say: 'The steepest single hour matters more than the average ramp. That hour sets how much fast plant or storage must be ready to rise.' },
      {
        check: {
          ask: 'Net load is 20, 23, 30 and 34 GW over four hours. What is the steepest one-hour ramp?',
          replies: ['3 GW', '4 GW', '14 GW', '7 GW'],
          right: 3,
          why: 'The steps are +3, +7 and +4 GW. The largest is 7 GW, from 23 to 30. The 14 GW figure is the total climb, not a one-hour ramp.',
        },
      },
      { say: 'Now midday. Solar can exceed what the grid can use, store or send away. The rest must be curtailed. Account for every gigawatt.' },
      {
        say: 'Curtailment is what is left after demand, exports and storage have taken their share. Watch the subtraction.',
        board: {
          title: 'Curtailment',
          lines: [
            'Curtailed = supply − demand − exports − charging',
            'Solar 14, other plants that must run 2: supply 16 GW',
            'Demand 11, exports 2, batteries charging 1.5',
            'Curtailed = 16 − 11 − 2 − 1.5 = 1.5 GW',
          ],
        },
      },
      { say: 'Some plants cannot turn off at noon: nuclear, plants needed for voltage, and hydro that must release water. They count as supply too.' },
      { say: 'Exports are capped by the tie lines to neighbors, and the neighbors may be sunny at the same hour. Do not assume they will take everything.' },
      { say: 'Curtailment is not a disaster. A little is cheaper than building storage for every last sunny hour. Planners aim to keep it small, not zero.' },
      { say: 'Evening next. A battery charged with midday solar can shave the peak. You need its power and its energy, worked separately.' },
      { say: 'The curtailed noon energy is the cheapest charge there is. Moving it to the evening is the whole business case for grid batteries in sunny places.' },
      {
        say: 'Pick a target, then add up what sits above it. The largest excess is the power. The sum of the excesses is the energy.',
        board: {
          title: 'Shaving a peak to 36 GW',
          lines: [
            'Net load: 6 PM 39, 7 PM 40, 8 PM 38, 9 PM 35',
            'Above 36: 3, 4, 2, 0 GW',
            'Power needed: the largest, 4 GW',
            'Energy needed: 3 + 4 + 2 = 9 GWh',
            'So about a 4 GW, 9 GWh battery fleet (plus losses)',
          ],
        },
      },
      { say: 'Check your own table the way planners do. Units on every column. Signs on every ramp. And one row worked twice, by a second method.' },
      { say: 'And sanity bounds. Solar capacity factor runs about 15 to 30 percent, wind 25 to 45. A fleet outside those has a typo in it.' },
      {
        check: {
          ask: 'A spreadsheet says a region’s solar fleet ran at a 60% capacity factor last year. What is the best first step?',
          replies: ['Report it as a record', 'Look for an error: solar runs about 15 to 30 percent', 'Assume it was a sunny year', 'Average it with wind'],
          right: 1,
          why: 'Solar makes nothing at night, so it cannot run near 60 percent of the year’s hours. A doubled column or wrong hours is likely.',
        },
      },
      {
        lab: {
          title: 'Dispatching a battery through the evening',
          at: 2,
          intro: 'Come to the turbine bench. Rosalind runs a bench grid: a solar simulator, a battery, a gas generator and a load bank on one display.',
          steps: [
            { do: 'Run a noon hour with the battery charging', see: 'Solar gives 6 kW, the load takes 4 kW and the battery charges at 1.5 kW. The display shows 0.5 kW curtailed.' },
            {
              do: 'Read the battery’s state of charge at sundown',
              ask: 'It charged at 1.5 kW for 4 hours with 90% round trip. About how much can it give back?',
              replies: ['About 5.4 kWh', 'About 6 kWh', 'About 1.5 kWh'],
              right: 0,
              why: '1.5 × 4 = 6 kWh in. With a 90% round trip, about 5.4 kWh come out. Rosalind’s display agrees.',
            },
            {
              do: 'Set the shave target and run the evening',
              ask: 'The evening load is 5, 6 and 5 kW over three hours, and the target is 4 kW. Does the battery last?',
              replies: ['Yes: it needs 4 kWh and has 5.4', 'No: it needs 16 kWh', 'No: it needs 6 kW of power'],
              right: 0,
              why: 'Above 4 kW the excess is 1 + 2 + 1 = 4 kWh, at most 2 kW at once. The battery has 5.4 kWh, so the gas generator never starts.',
            },
          ],
          record: 'In your own words: how did you decide the battery’s power and its energy separately?',
          after: 'That is a dispatch schedule. Real operators plan one like it every day.',
        },
      },
      { pause: 'Any questions so far? A table done carefully is most of grid planning. Ask about any column.' },
      {
        solve: {
          title: 'How much is curtailed',
          prompt: 'At noon, solar gives 18 GW and must-run plants 3 GW. Demand is 15 GW, exports are capped at 2.5 GW, and batteries can charge at 2 GW. How many GW are curtailed?',
          answer: 1.5,
          tolerance: 0.05,
          unit: 'GW',
          hints: [
            'Supply = 18 + 3 = 21 GW.',
            'Curtailed = 21 − 15 − 2.5 − 2.',
          ],
          solution: 'Supply = 18 + 3 = 21 GW. Used, sent or stored = 15 + 2.5 + 2 = 19.5 GW. Curtailed = 21 − 19.5 = 1.5 GW.',
        },
      },
      {
        solve: {
          title: 'Energy to shave a peak',
          prompt: 'Net load over four evening hours is 41, 44, 43 and 39 GW. To hold it to 40 GW, how many GWh must batteries deliver?',
          answer: 8,
          unit: 'GWh',
          hints: [
            'Subtract 40 from each hour; ignore any hour at or below 40.',
            '1 + 4 + 3 + 0. Add them.',
          ],
          solution: 'Excess above 40: 1, 4, 3 and 0 GW, each for one hour. Energy = 1 + 4 + 3 = 8 GWh. The power needed is the largest, 4 GW.',
          after: 'Eight gigawatt-hours at up to four gigawatts: two batteries of two hours each could do it.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why do a battery’s power and energy have to be sized separately when shaving a peak?',
          look: ['power', 'energy', 'largest', 'sum', 'hours'],
          model: 'Power must cover the largest excess in any hour, while energy must cover the sum of all the excess hours. A tall, short peak needs power; a long, low one needs energy.',
        },
      },
    ],
    recap: [
      'Work net load hour by hour; the steepest single-hour ramp sets how fast other supply must rise.',
      'Curtailed = supply − demand − exports − charging, counting must-run plants as supply.',
      'To shave a peak, power = the largest excess and energy = the sum of the excesses.',
      'Check tables with units, signs, a second method and sanity bounds: solar about 15–30%, wind 25–45%.',
    ],
    words: [
      { term: 'must-run', means: 'a plant that cannot be turned off at a given hour, for technical or water reasons' },
      { term: 'exports', means: 'power sent to neighboring grids over the tie lines' },
      { term: 'peak shaving', means: 'using storage to hold net load under a target at its highest hours' },
      { term: 'state of charge', means: 'how full a battery is, as a share of its capacity' },
      { term: 'dispatch', means: 'deciding which plants and batteries run, and how much, each hour' },
    ],
    homework: {
      deed: 'Size a battery fleet to shave your region’s evening peak from real data',
      how: '1. Open the EIA Hourly Electric Grid Monitor and choose your region (or one with lots of solar).\n2. Download or copy one day’s hourly demand and solar into a spreadsheet.\n3. Compute net load for each hour and the steepest one-hour ramp.\n4. Choose a target a little below the evening peak, then compute the power and the energy batteries would need to hold it.\n5. Save the sheet with a two-line note of your results.',
      link: 'https://www.eia.gov/electricity/gridmonitor/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'enrg303-9',
    title: 'On the job: a homeowner’s solar proposal',
    minutes: 14,
    goals: [
      'Turn a client’s bills and roof into a sized, costed solar proposal',
      'Explain net metering, payback and incentives honestly, with the assumptions shown',
      'Name the codes and licensed people a real installation needs',
    ],
    steps: [
      {
        say: 'Unit three is the job. Maria, a homeowner, asks a solar company for a proposal. You are the design engineer who prepares it.',
        board: {
          title: 'On the Job: A Homeowner’s Solar Proposal',
          lines: [
            'The client: Maria, with a year of bills and a roof',
            'Your tools: bills, a satellite view, PVWatts, a spreadsheet',
            'The rules: the electrical code, permits, interconnection',
            'The result: a short, honest proposal email',
          ],
        },
      },
      { say: 'First, the data. Twelve months of bills give kWh and the rate. Many utilities let customers download usage as a Green Button file.' },
      { say: 'Then the roof, from satellite images and a site visit: which way it faces, its pitch, its free area, and what shades it through the year.' },
      {
        say: 'Here is Maria’s design, worked with your unit-two rules. It overshoots her use a little, which is normal with whole panels.',
        board: {
          title: 'Maria’s array',
          lines: [
            'Use: 10,800 kWh a year = 29.6 kWh a day',
            'South roof, 5.7 peak sun hours, derate 0.80',
            '29.6 ÷ (5.7 × 0.80) = 6.5 kW → 17 panels × 400 W = 6.8 kW',
            'Yearly output ≈ 6.8 × 5.7 × 0.80 × 365 ≈ 11,300 kWh',
            'Specific yield ≈ 1,660 kWh per kW: in range',
          ],
        },
      },
      { say: 'Before trusting it, model the exact roof in a tool: PVWatts for a quick check, or design software installers use, with real shade.' },
      { say: 'Now money. U.S. home systems often cost about $2.50 to $3.50 a watt installed before incentives. Local quotes are the only real price.' },
      {
        say: 'Simple payback is the first money number a client asks for. Show every assumption beside it.',
        board: {
          title: 'Simple payback',
          lines: [
            'Cost: 6.8 kW × $3.00 per W = $20,400',
            'Savings: 10,800 kWh × $0.17 = $1,836 a year',
            'Payback = net cost ÷ yearly savings',
            '$20,400 ÷ $1,836 ≈ 11.1 years, before incentives',
            'Assumes exports credited at the full retail rate',
          ],
        },
      },
      { say: 'That last line matters. Under net metering, exported kWh earn the retail rate. Under net billing, like California’s current rules, they earn less.' },
      {
        check: {
          ask: 'Maria’s utility pays exports a much lower rate than it charges for imports. What happens to her payback?',
          replies: ['It gets shorter', 'It gets longer, unless she uses more of the solar herself', 'Nothing changes', 'It no longer matters'],
          right: 1,
          why: 'Each exported kWh is worth less, so yearly savings fall and payback stretches. Using solar at home, or adding a battery, recovers some of the value.',
        },
      },
      { say: 'Incentives change often, by law and by state. Check DSIRE and the IRS for what applies this year, and never promise one you have not confirmed.' },
      {
        say: 'Then the rules of the trade. You design; licensed people build. Name these in the proposal so she knows what to expect.',
        board: {
          title: 'Codes, permits and people',
          lines: [
            'NEC Article 690: solar wiring; 690.12: rapid shutdown',
            'Inverters listed to UL 1741 and IEEE 1547',
            'A building permit, an inspection, utility approval',
            'Licensed electricians and installers do the work',
            'NABCEP: the common U.S. solar certification',
          ],
        },
      },
      { say: 'Ethics is part of the job. Never promise “free electricity.” Show the assumptions, the range of outcomes and the financing terms plainly.' },
      {
        check: {
          ask: 'A salesperson wants the proposal to say “zero electric bills forever.” What should the engineer do?',
          replies: ['Agree; it helps close the sale', 'Leave it to the client to find out', 'Refuse, and state the estimate and its assumptions', 'Double the array to make it true'],
          right: 2,
          why: 'Bills keep fixed charges, rates change and panels age about half a percent a year. An honest estimate with its assumptions protects the client and the company.',
        },
      },
      { say: 'Panels slowly lose output, about half a percent a year, and inverters may need replacing in ten to fifteen years. Put both in the long view.' },
      { pause: 'Any questions so far? A proposal is a promise, so ask about any number you would not want to defend to Maria.' },
      {
        solve: {
          title: 'Size the client’s array',
          prompt: 'A client uses 9,000 kWh a year. The roof gets 5.0 peak sun hours, and the derate is 0.80. How many kW of panels match her yearly use?',
          answer: 6.16,
          tolerance: 0.05,
          unit: 'kW',
          hints: [
            'Daily use = 9,000 ÷ 365.',
            '24.66 kWh a day ÷ (5.0 × 0.80).',
          ],
          solution: '9,000 ÷ 365 = 24.66 kWh a day. 5.0 × 0.80 = 4.0. 24.66 ÷ 4.0 = 6.16 kW, so sixteen 400 W panels (6.4 kW).',
        },
      },
      {
        solve: {
          title: 'Simple payback',
          prompt: 'After confirmed incentives, a system costs the client $18,000. It saves her $1,350 a year. What is the simple payback, in years?',
          answer: 13.33,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Payback = net cost ÷ yearly savings.',
            '18,000 ÷ 1,350.',
          ],
          solution: '$18,000 ÷ $1,350 = 13.3 years. Simple payback ignores rate rises and panel aging, which the proposal should say.',
        },
      },
      {
        code: {
          title: 'The proposal email',
          kind: 'write',
          prompt: 'Write the email to Maria in 80 to 170 words. Give the system size, the yearly output, the payback with its key assumption, and who will do the work.',
          starter: 'Hi Maria, solar will pay for itself fast!',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'Gives the system size in kW', uses: '\\d+(\\.\\d+)?\\s?kW\\b' },
            { name: 'Gives the yearly output in kWh', uses: 'kWh' },
            { name: 'Gives a payback in years', uses: 'payback|years', flags: 'i' },
            { name: 'States an assumption', uses: 'assum|based on|estimate', flags: 'i' },
            { name: 'Names licensed people or a permit', uses: 'licensed|permit|inspect', flags: 'i' },
          ],
          hints: [
            'Lead with the system: 17 panels, 6.8 kW, about 11,300 kWh a year against your 10,800.',
            'Then the money with its assumption, then the process: permit, licensed installers, inspection, utility approval.',
          ],
          solution: 'Hi Maria, thank you for sending your bills. We propose a 6.8 kW system of 17 panels on your south roof. We estimate it will make about 11,300 kWh a year, a little more than the 10,800 kWh you used last year. At $3.00 a watt it costs about $20,400 before incentives, and saves about $1,836 a year at your rate of $0.17 per kWh, a simple payback near 11 years. That estimate assumes your utility credits exports at the full retail rate; if it pays less, the payback is longer. Licensed installers would do the work under a city permit, followed by an inspection and utility approval. I am glad to walk you through any of these numbers.',
          review: 'Look for the size, output and payback with numbers, the export-credit assumption stated plainly, and the permit and licensed installers named. No promise of free power.',
          after: 'Clear, honest and checkable. That is the proposal clients trust and sign.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the assumptions behind a payback number that you would always tell a client.',
          example: 'The price per watt, the electricity rate, how exports are credited, any incentives, panel aging and whether shade was modeled.',
        },
      },
    ],
    recap: [
      'A proposal starts from a year of bills and a surveyed roof, sized with the unit-two rules and checked by specific yield.',
      'Simple payback = net cost ÷ yearly savings; it depends on how exports are credited, so say which rule applies.',
      'Real installations follow NEC Article 690 and need permits, inspection, utility approval and licensed installers.',
      'Never promise free power: confirm incentives and show every assumption.',
    ],
    words: [
      { term: 'net metering', means: 'exported solar credited at the full retail rate' },
      { term: 'net billing', means: 'exported solar credited at a lower rate than imported power costs' },
      { term: 'simple payback', means: 'net cost ÷ yearly savings, in years' },
      { term: 'rapid shutdown', means: 'the code rule that a roof array can be de-energized quickly for firefighters' },
      { term: 'interconnection agreement', means: 'the utility’s approval to connect a system to its grid' },
      { term: 'Green Button', means: 'a standard file of a customer’s usage data, downloadable from many utilities' },
    ],
    homework: {
      deed: 'Find the real solar rules and incentives for a home and write a client email',
      how: '1. From a recent bill (yours or a relative’s, with permission) note the yearly kWh, the rate per kWh and the utility’s name.\n2. On DSIRE, look up your state and utility: is it net metering or net billing, and what incentives exist this year?\n3. Size an array with your unit-two rule and estimate a simple payback at $3.00 a watt.\n4. Write a 150-word proposal email stating every assumption, and save it.',
      link: 'https://www.dsireusa.org/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'enrg303-10',
    title: 'On the job: a wind resource assessment',
    minutes: 14,
    goals: [
      'Turn a site’s measured wind into gross and net yearly energy',
      'Explain P50 and P90 estimates and why lenders use P90',
      'Name the permits, standards and safety rules a wind project faces',
    ],
    steps: [
      {
        say: 'A developer, Tom, has a ridge leased for ten turbines. Before anyone invests, he asks you for an energy assessment. Lenders will read it too.',
        board: {
          title: 'On the Job: A Wind Resource Assessment',
          lines: [
            'The client: a developer, and the bank behind him',
            'The data: a met mast, lidar, a long-term reference',
            'The answer: net energy, with P50 and P90',
            'The rules: permits, wildlife, aviation, safety',
          ],
        },
      },
      { say: 'The measurements come first. A met mast with anemometers at several heights, often a lidar beside it, logging for at least a year.' },
      { say: 'One year may be windy or calm. So you correlate it with a long-term reference, such as reanalysis data like ERA5 or MERRA-2, to get a typical year.' },
      { say: 'Then the model. Software like WAsP or windPRO spreads the wind over the terrain, places turbines and reads each one’s power curve.' },
      {
        say: 'The model gives gross energy. Then come the losses, and they multiply, not add.',
        board: {
          title: 'Gross to net',
          lines: [
            'Wakes (turbines shading each other): 8% → × 0.92',
            'Availability (turbines down for repair): 3% → × 0.97',
            'Electrical losses to the meter: 2% → × 0.98',
            'Icing, curtailment, other: 2% → × 0.98',
            'Net = gross × 0.857: about a seventh lost',
          ],
        },
      },
      {
        check: {
          ask: 'Two losses are 10% and 5%. What share of gross energy is left?',
          replies: ['85.0%', '85.5%', '95.0%', '90.0%'],
          right: 1,
          why: 'Losses multiply: 0.90 × 0.95 = 0.855, so 85.5% remains. Adding them to 15% slightly overstates the loss, and the error grows with more losses.',
        },
      },
      { say: 'Every number carries uncertainty: the measurements, the long-term correction, the model, the future climate. Together often 10 to 15 percent.' },
      {
        say: 'So you give a range. P50 is the middle estimate. P90 is the energy you expect to beat in nine years out of ten.',
        board: {
          title: 'P50 and P90',
          lines: [
            'P50: half the years above, half below',
            'P90 = P50 × (1 − 1.282 × uncertainty)',
            'P50 85,000 MWh, uncertainty 12%',
            'P90 = 85,000 × (1 − 0.154) ≈ 71,900 MWh',
            'Lenders size the loan on P90 or P99',
          ],
        },
      },
      { say: 'Lenders care about bad years, because the loan is paid every year. A project that works only at P50 may not get financed.' },
      { say: 'More data shrinks the uncertainty and lifts the P90. A second year of lidar can cost far less than the financing it unlocks.' },
      {
        check: {
          ask: 'Why does a bank usually look at P90 rather than P50?',
          replies: ['P90 is always the larger number', 'P90 counts only the windiest years', 'Loan payments must be met even in weak years', 'Banks ignore uncertainty'],
          right: 2,
          why: 'P90 is a level the project should beat nine years in ten. Sizing debt on it means the payments can usually be made even when the wind is weak.',
        },
      },
      {
        say: 'Then the rules. A good assessment flags these early, because any one can stop a project.',
        board: {
          title: 'Permits, standards, safety',
          lines: [
            'FAA notice for structures over 200 ft (Form 7460-1)',
            'Wildlife: birds and bats; federal wind guidelines',
            'Setbacks, noise and shadow flicker for neighbors',
            'IEC 61400 standards; 61400-12-1 tests power curves',
            'Tower climbs: trained climbers with fall protection',
          ],
        },
      },
      { say: 'Ethics again. An optimistic estimate wins the deal and then fails the lenders and the town. Report the losses and the uncertainty you found.' },
      { say: 'After the farm is built, the power curves are tested against the standard, and the real output is compared with your P50. Your work gets checked.' },
      { say: 'Wind engineers often start as analysts in these assessment teams, cleaning mast data and running the models. It is a real and growing job.' },
      {
        lab: {
          title: 'Reading a met-mast record',
          at: 2,
          intro: 'Come to the turbine bench. Rosalind has a met-mast data logger and a year of ten-minute records on her screen.',
          steps: [
            {
              do: 'Scroll to a January night',
              ask: 'The 60 m cup reads exactly 0.0 m/s for nine hours while the 40 m cup reads 7 m/s. What is likely happening?',
              replies: ['The top cup iced up; flag and fill the gap', 'The wind truly stopped at 60 m', 'The 40 m cup is broken'],
              right: 0,
              why: 'Wind rarely stops above while blowing below. Iced cups freeze at zero. You flag the hours and fill them from the other heights, and say so.',
            },
            {
              do: 'Compare the 40 m and 60 m averages',
              see: 'The year averages 6.6 m/s at 40 m and 7.0 m/s at 60 m. Rosalind fits a shear exponent: ln(7.0 ÷ 6.6) ÷ ln(60 ÷ 40) ≈ 0.145.',
            },
            {
              do: 'Check the data recovery',
              ask: 'Of 52,560 ten-minute records, 50,400 are good. Is the year usable?',
              replies: ['Yes: about 96% recovered', 'No: anything below 100% is useless', 'Only if the missing ones were calm'],
              right: 0,
              why: '50,400 ÷ 52,560 = 0.96. Assessments usually want above about 90%. Note where the gaps fall, since winter gaps bias the result.',
            },
          ],
          record: 'In your own words: how did you tell bad data from real calm wind?',
          after: 'Cleaning the data honestly is half of an assessment. The model is only as good as what went in.',
        },
      },
      { pause: 'Any questions so far? Uncertainty is the hardest idea here, so ask if P90 is not yet clear.' },
      {
        solve: {
          title: 'Gross to net energy',
          prompt: 'A farm’s gross energy is 120,000 MWh a year. Losses are wakes 8%, availability 3%, electrical 2% and other 2%. What is the net energy, in MWh?',
          answer: 102847,
          tolerance: 150,
          unit: 'MWh',
          hints: [
            'Multiply the factors: 0.92 × 0.97 × 0.98 × 0.98.',
            'That is 0.857. Multiply by 120,000.',
          ],
          solution: '0.92 × 0.97 × 0.98 × 0.98 = 0.8571. Net = 120,000 × 0.8571 = 102,847 MWh.',
        },
      },
      {
        solve: {
          title: 'The lender’s number',
          prompt: 'The P50 is 85,000 MWh a year and the total uncertainty is 12%. Using P90 = P50 × (1 − 1.282 × uncertainty), what is the P90, in MWh?',
          answer: 71924,
          tolerance: 100,
          unit: 'MWh',
          hints: [
            '1.282 × 0.12 = 0.154.',
            '85,000 × (1 − 0.154) = 85,000 × 0.846.',
          ],
          solution: '1.282 × 0.12 = 0.1538. 1 − 0.1538 = 0.8462. P90 = 85,000 × 0.8462 = 71,924 MWh.',
          after: 'About fifteen percent below the P50. That gap is the price of uncertainty, and better measurements shrink it.',
        },
      },
      {
        code: {
          title: 'The summary for the developer',
          kind: 'write',
          prompt: 'Write Tom a summary in 80 to 160 words: the net P50 and P90, the largest loss, one permitting risk and your recommendation.',
          starter: 'Tom, the ridge is great, build it.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Gives a P50', uses: 'P50' },
            { name: 'Gives a P90', uses: 'P90' },
            { name: 'Names a loss', uses: 'wake|availability|loss', flags: 'i' },
            { name: 'Names a permit or a risk', uses: 'FAA|wildlife|bird|bat|permit|setback|noise', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend|suggest|advise', flags: 'i' },
          ],
          hints: [
            'Lead with the two numbers: net P50 85,000 MWh a year, P90 about 71,900.',
            'Then the biggest loss (wakes, 8%), one risk (bats, or the FAA notice), and what you recommend doing next.',
          ],
          solution: 'Tom, our assessment gives a net P50 of 85,000 MWh a year for the ten turbines, and a P90 of about 71,900 MWh, based on a year of mast data corrected to the long term. The largest loss is wakes, about 8%, because the ridge forces a tight row. Total uncertainty is about 12%. One permitting risk stands out: the site lies near known bat roosts, so a wildlife study should start this season. We also need FAA notice for every tower. I recommend a second year of lidar data to cut the uncertainty before you approach lenders.',
          review: 'Look for the P50 and P90 with numbers, a named loss, a real permitting risk, and a clear next step. The tone should be honest, not salesy.',
          after: 'That is the paragraph a lender reads first. Numbers, risk, next step.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain the difference between a P50 and a P90 estimate to a developer who has never heard of them.',
          look: ['half', 'nine', 'years', 'uncertainty', 'lender'],
          model: 'P50 is the middle guess: half the years should make more and half less. P90 is lower: we expect to beat it nine years in ten. Lenders use P90 so the loan is paid even in weak years.',
        },
      },
    ],
    recap: [
      'An assessment measures a year or more, corrects it to the long term, models the farm and reads each power curve.',
      'Losses multiply: wakes, availability, electrical and other often leave about 85% of gross.',
      'P90 = P50 × (1 − 1.282 × uncertainty); lenders size loans on P90 or P99.',
      'Flag permits early (FAA, wildlife, setbacks, noise) and report losses and uncertainty honestly.',
    ],
    words: [
      { term: 'met mast', means: 'a tower with wind instruments at several heights' },
      { term: 'lidar', means: 'a laser instrument that measures wind speeds high above the ground' },
      { term: 'wake loss', means: 'energy lost when turbines sit in each other’s slowed, stirred air' },
      { term: 'availability', means: 'the share of time turbines are ready to run' },
      { term: 'P50 and P90', means: 'yearly energy beaten in half, or nine in ten, of years' },
      { term: 'data recovery', means: 'the share of logged records that are good' },
    ],
    homework: {
      deed: 'Assess a real windy site with the Global Wind Atlas and write a short note',
      how: '1. Open the Global Wind Atlas and click an open, windy spot in your state.\n2. Note the mean wind speed at 50 m and at 100 m, and fit a shear exponent: ln(v100 ÷ v50) ÷ ln 2.\n3. Read the site’s capacity factor for a turbine class, and estimate gross yearly MWh for ten 3 MW turbines.\n4. Apply 8%, 3%, 2% and 2% losses, then compute a P90 with 12% uncertainty.\n5. Find a real wind project near that spot (news or a permit record) and note one wildlife or neighbor issue it faced.\n6. Write a half-page note to an imaginary developer with your numbers and save it.',
      link: 'https://globalwindatlas.info/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'enrg303-11',
    title: 'On the job: a battery to cut demand charges',
    minutes: 14,
    goals: [
      'Read a commercial bill’s energy and demand charges',
      'Size a battery from interval data to shave a building’s peak',
      'Name the fire codes and listings a stationary battery must meet',
    ],
    steps: [
      {
        say: 'Dana manages a grocery store. Her bill has a line she hates: the demand charge. She asks whether a battery could cut it. You find out.',
        board: {
          title: 'On the Job: A Battery to Cut Demand Charges',
          lines: [
            'The client: a facilities manager and her bill',
            'The data: 15-minute interval readings for a year',
            'The design: a battery that shaves the peak',
            'The rules: fire codes and listed equipment',
          ],
        },
      },
      { say: 'Commercial bills usually have two parts. Energy, in dollars per kWh. And demand, in dollars per kW, set by the highest 15-minute average in the month.' },
      {
        say: 'Here is Dana’s bill, worked. The demand charge alone is a big share, set by a few minutes a month.',
        board: {
          title: 'Dana’s bill',
          lines: [
            'Energy: 120,000 kWh × $0.11 = $13,200 a month',
            'Demand: peak 400 kW × $15 per kW = $6,000 a month',
            'Shave the peak to 300 kW: save 100 × $15 = $1,500',
            'A year: $1,500 × 12 = $18,000',
          ],
        },
      },
      {
        check: {
          ask: 'The battery holds the peak at 300 kW all month, except one 15-minute spike to 390 kW. What is the month’s billed demand?',
          replies: ['300 kW', 'The average, about 302 kW', '390 kW', 'Nothing; one spike does not count'],
          right: 2,
          why: 'Demand is billed on the single highest 15-minute interval. One miss sets the whole month, which is why the battery’s controls and reserve matter.',
        },
      },
      { say: 'Your data is the interval file from the utility: a reading every 15 minutes for a year. That is 35,040 rows in a spreadsheet.' },
      {
        say: 'Find the worst day, then add up everything above the target. That is your energy; the largest excess is your power.',
        board: {
          title: 'Sizing from the worst day',
          lines: [
            'Hourly load above 300 kW: 30, 80, 100, 50 kW',
            'Power: the largest excess, 100 kW',
            'Energy: 30 + 80 + 100 + 50 = 260 kWh',
            'Nameplate = 260 ÷ (0.90 × 0.95) ≈ 304 kWh',
            'Keep a reserve for spikes the forecast missed',
          ],
        },
      },
      { say: 'This is unit two’s peak shaving, at a building’s scale. The new part is the money: one missed spike costs the month’s savings.' },
      { say: 'A battery can stack value too: shifting energy to cheaper hours, backup for the freezers, or payments from the utility for grid help.' },
      { say: 'Money for the client: simple payback again. A $250,000 installed system saving $18,000 a year pays back in about 14 years, before incentives.' },
      { say: 'Now safety, which is serious here. A lithium cell that overheats can enter thermal runaway: it heats itself, vents flammable gas and spreads.' },
      {
        say: 'So stationary batteries are built to codes and tested systems. Your design must name them.',
        board: {
          title: 'Codes and listings',
          lines: [
            'NFPA 855: installing stationary energy storage',
            'UL 9540: the listed energy storage system',
            'UL 9540A: the test of how thermal runaway spreads',
            'Fire department review, spacing, ventilation, signs',
            'Lithium iron phosphate chosen often for safety',
          ],
        },
      },
      { say: 'The local fire official has the final word. Plan for clearances, a detection system and an emergency plan before the purchase order, not after.' },
      { say: 'Outdoor cabinets set apart from the store are often simpler to approve than a battery room inside it. Ask the fire official early.' },
      {
        check: {
          ask: 'What does a UL 9540A test tell the fire official?',
          replies: ['The battery’s price per kWh', 'How a thermal runaway in one cell spreads, and the gases released', 'The battery’s round-trip efficiency', 'How many cycles it lasts'],
          right: 1,
          why: 'UL 9540A forces a cell into runaway and measures heat, gas and spread to the module, unit and room. Officials use it to set spacing and protection.',
        },
      },
      {
        lab: {
          title: 'Watching the battery management system',
          at: 0,
          intro: 'Come to the demonstration table. The module is under load, and the battery management system’s screen shows every cell group.',
          steps: [
            { do: 'Run the module at 1 C for ten minutes', see: 'All eight groups read 3.28 to 3.30 V and 31 to 33 °C. The system reports normal.' },
            {
              do: 'Look again after twenty minutes',
              ask: 'Group 5 reads 41 °C while the rest are at 34 °C. What should a good system do?',
              replies: ['Reduce the current and raise an alarm', 'Ignore it; one group is too small to matter', 'Charge faster to finish sooner'],
              right: 0,
              why: 'A hot group can be a weak or failing cell. Systems derate the current, alarm and log it, and stop entirely if it keeps rising.',
            },
            {
              do: 'Let the module rest and read the voltages',
              ask: 'Group 2 rests at 3.35 V, the others at 3.30 V. What is the system’s balancing for?',
              replies: ['To bring the groups back to the same charge', 'To raise the pack voltage', 'To cool the cells'],
              right: 0,
              why: 'Groups drift apart in charge over time. Balancing bleeds or shuttles a little energy so no group is overcharged or emptied first.',
            },
          ],
          record: 'In your own words: what are the two things a battery management system watches most closely, and why?',
          after: 'Every grid battery has thousands of these readings, watched every second. That is the first line of fire safety.',
        },
      },
      { pause: 'Any questions so far? Demand charges confuse most clients too, so ask until you could explain them to Dana.' },
      {
        solve: {
          title: 'A year of demand savings',
          prompt: 'A battery lowers a building’s monthly peak by 80 kW. The demand charge is $18 per kW each month. How many dollars does it save in a year, if it never misses?',
          answer: 17280,
          tolerance: 20,
          unit: 'dollars',
          hints: [
            'Monthly savings = 80 × $18.',
            '$1,440 a month. Multiply by 12.',
          ],
          solution: '80 kW × $18 = $1,440 a month. × 12 = $17,280 a year.',
        },
      },
      {
        solve: {
          title: 'Battery energy for the worst day',
          prompt: 'On the worst day, the load above the target adds up to 180 kWh. The battery allows 90% depth of discharge and the inverter is 95% efficient. What nameplate kWh is needed at least?',
          answer: 210.5,
          tolerance: 1,
          unit: 'kWh',
          hints: [
            'Nameplate = needed kWh ÷ (depth of discharge × inverter efficiency).',
            '180 ÷ 0.855.',
          ],
          solution: '0.90 × 0.95 = 0.855. 180 ÷ 0.855 = 210.5 kWh, before any reserve for missed spikes.',
        },
      },
      {
        code: {
          title: 'The answer to Dana',
          kind: 'write',
          prompt: 'Write Dana an email of 80 to 160 words: the battery size, the yearly savings, one risk and the safety steps it needs.',
          starter: 'Dana, a battery will fix your bill.',
          tests: [
            { name: 'Between 80 and 160 words', words: [80, 160] },
            { name: 'Gives power and energy', uses: 'kW.*kWh|kWh.*kW' },
            { name: 'Gives yearly savings in dollars', uses: '\\$\\s?\\d' },
            { name: 'Names a risk', uses: 'risk|miss|spike|assum', flags: 'i' },
            { name: 'Names a code or a fire review', uses: 'NFPA|UL 9540|fire', flags: 'i' },
          ],
          hints: [
            'Lead with the design: about 100 kW and 300 kWh, shaving the peak from 400 to 300 kW.',
            'Then $18,000 a year, the risk of one missed spike, and NFPA 855, a UL 9540 listing and the fire department’s review.',
          ],
          solution: 'Dana, your year of interval data shows the store peaks near 400 kW. A battery of about 100 kW and 300 kWh could hold the peak at 300 kW, saving about $1,500 a month, or $18,000 a year, at your current demand rate. The main risk is a spike the controls miss: one 15-minute peak sets the whole month’s charge, so we would keep a reserve. The system must be a UL 9540 listed unit installed under NFPA 855, with the fire department reviewing the location, spacing and detection before anything is ordered. I suggest getting two installer quotes next.',
          review: 'Look for the power and energy, the savings with its basis, the missed-spike risk, and the codes and the fire review named. No overselling.',
          after: 'A manager can act on that. Savings, risk and safety, all in one screen.',
        },
      },
      {
        note: {
          prompt: 'In your own words: explain a demand charge so that someone who has never seen one would understand it.',
          example: 'Besides the energy used, the business pays for its single highest 15-minute burst of power each month, as if paying for the size of the pipe it needed.',
        },
      },
    ],
    recap: [
      'Commercial bills charge for energy (kWh) and for demand (kW), the highest 15-minute average in the month.',
      'Size from interval data: power = the largest excess over the target, energy = the sum of the excesses, plus a reserve.',
      'One missed spike sets the month’s demand, so controls and reserve matter.',
      'Stationary batteries follow NFPA 855, are listed to UL 9540, are tested to UL 9540A, and pass fire review.',
    ],
    words: [
      { term: 'demand charge', means: 'a monthly charge per kW of the highest 15-minute average power' },
      { term: 'interval data', means: 'meter readings every 15 minutes, from the utility' },
      { term: 'thermal runaway', means: 'a cell heating itself out of control, venting gas and spreading heat' },
      { term: 'NFPA 855', means: 'the U.S. standard for installing stationary energy storage' },
      { term: 'UL 9540', means: 'the safety listing for an energy storage system' },
      { term: 'balancing', means: 'evening out the charge between a battery’s cell groups' },
    ],
    homework: {
      deed: 'Read a real commercial tariff and work out a battery’s demand savings',
      how: '1. Search your electric utility’s website for its commercial rate schedules (tariffs) and open one for a small or medium business.\n2. Note the energy charge per kWh and the demand charge per kW, and how demand is measured.\n3. For a store peaking at 250 kW, work out the yearly savings if a battery held the peak at 200 kW.\n4. Write a five-line note with the tariff’s name, the two charges, your savings and one safety step the battery would need.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'enrg303-12',
    title: 'On the job: interconnection and the control room',
    minutes: 14,
    goals: [
      'Describe how a new plant is studied and approved to connect',
      'Apply a hosting-capacity screen to a distribution feeder',
      'Set reserves for a shift and write a clear handoff note',
    ],
    steps: [
      {
        say: 'Last case of the unit: two desks at a utility. The interconnection engineer approves new plants; the operator keeps the grid steady each shift.',
        board: {
          title: 'On the Job: Interconnection & the Control Room',
          lines: [
            'The interconnection queue and its studies',
            'A feeder screen for rooftop and small solar',
            'Reserves for a shift with lots of wind',
            'The result: a handoff note for the next operator',
          ],
        },
      },
      { say: 'Every new plant joins a queue and is studied before it connects. U.S. queues have held well over 2,000 GW, most of it solar, storage and wind.' },
      {
        say: 'The studies ask one question: what does this plant do to the grid, and what upgrades does it need?',
        board: {
          title: 'The interconnection studies',
          lines: [
            'Feasibility: a first look at the point of connection',
            'System impact: power flows, voltage, faults, stability',
            'Facilities: the upgrades needed, and their cost',
            'FERC Order 2023: cluster studies, first-ready first-served',
            'Then the agreement, the build and the tests',
          ],
        },
      },
      { say: 'Small systems on local lines follow simpler rules. Inverters must meet IEEE 1547: ride through brief disturbances and help with voltage.' },
      { say: 'Studies take time and cost money, and many projects drop out when they learn their upgrade costs. Speeding queues is a big policy fight today.' },
      {
        say: 'A classic quick screen on a feeder: all the generation on a line section should not pass 15% of that section’s yearly peak load.',
        board: {
          title: 'The 15% screen',
          lines: [
            'Feeder peak: 8.4 MW → screen limit 1.26 MW',
            'Solar already connected: 0.9 MW',
            'Room left under the screen: 0.36 MW',
            'A 0.5 MW request fails the screen',
            'Failing means a closer study, not a flat no',
          ],
        },
      },
      {
        check: {
          ask: 'A project fails the 15% screen. What usually happens next?',
          replies: ['It is refused forever', 'It connects anyway', 'It goes to a more detailed study', 'The feeder is torn down'],
          right: 2,
          why: 'Screens are quick and cautious. Failing one sends the project to supplemental review, which may find it fine, or name an upgrade.',
        },
      },
      { say: 'Now the control room. The operator balances supply and demand every second, with forecasts for wind, solar and load, and plants held in reserve.' },
      { say: 'Reserves cover two things: the largest single loss, a big plant or line tripping, and the forecast being wrong. Both must be on hand.' },
      {
        say: 'Here is a simple reserve rule worked for an evening shift.',
        board: {
          title: 'Reserves for a shift',
          lines: [
            'Largest single unit: 1,100 MW',
            'Wind forecast 5,000 MW, error allowance 8%: 400 MW',
            'Reserve ≈ 1,100 + 400 = 1,500 MW',
            'Part must respond in seconds, part in minutes',
            'Batteries now carry much of the fastest part',
          ],
        },
      },
      { say: 'Reliability is not optional. In the U.S., NERC standards are mandatory for the bulk grid, and a violation brings fines and a review.' },
      { say: 'Operators talk in three-part communication: give an order, hear it repeated back, confirm it. Mistakes on a phone line can trip a city.' },
      { say: 'The shift ends with a handoff. The next operator must know at a glance what is unusual: outages, forecasts, limits, anything promised.' },
      {
        check: {
          ask: 'What belongs first in a shift handoff note?',
          replies: ['A full log of every reading', 'Anything abnormal or still in progress', 'The weather at the operator’s home', 'Only the things that went well'],
          right: 1,
          why: 'The next operator needs what is unusual and unfinished first: an outage, a tight reserve, a forecast that is drifting. The routine can follow.',
        },
      },
      {
        lab: {
          title: 'Ride-through and droop on the bench grid',
          at: 2,
          intro: 'Come to the turbine bench. Rosalind’s bench grid has a solar inverter set to IEEE 1547 and a generator with droop control.',
          steps: [
            {
              do: 'Make the voltage sag to 70% for half a second',
              ask: 'An old inverter tripped off at any sag. What does the 1547 inverter do?',
              replies: ['Rides through, then keeps supplying', 'Trips off for five minutes', 'Doubles its output'],
              right: 0,
              why: 'Modern rules want small generators to stay on through short sags. Thousands tripping at once would turn a small fault into a blackout.',
            },
            {
              do: 'Drop the frequency by 0.1 Hz',
              ask: 'A 100 MW generator has 5% droop on a 60 Hz grid. About how much does it add?',
              replies: ['About 3.3 MW', 'About 0.1 MW', 'About 50 MW'],
              right: 0,
              why: '0.1 ÷ 60 = 0.167% of nominal. With 5% droop it adds 0.167 ÷ 5 = 3.3% of its rating: 3.3 MW. Many units sharing that steadies the grid.',
            },
            { do: 'Restore the frequency', see: 'The generator eases back to its schedule, and the inverter’s output never stopped. Rosalind logs the event with its time.' },
          ],
          record: 'In your own words: why does it matter that small inverters ride through a short sag?',
          after: 'That is a grid code at work. Each rule exists because of a real event that went badly.',
        },
      },
      { pause: 'Any questions so far? These two desks are where most energy engineers end up working, so ask about either.' },
      {
        solve: {
          title: 'Room on the feeder',
          prompt: 'A feeder section peaks at 6.0 MW a year. Solar already on it totals 0.55 MW. Under the 15% screen, how many more MW may connect?',
          answer: 0.35,
          tolerance: 0.01,
          unit: 'MW',
          hints: [
            'Screen limit = 15% of 6.0 MW.',
            '0.90 MW limit, minus the 0.55 MW already there.',
          ],
          solution: 'Limit = 0.15 × 6.0 = 0.90 MW. Room = 0.90 − 0.55 = 0.35 MW. A larger request goes to a closer study.',
        },
      },
      {
        solve: {
          title: 'Reserves for tonight',
          prompt: 'The largest unit tonight is 900 MW. Wind is forecast at 6,000 MW with an 8% error allowance. Using the rule from the board, how many MW of reserve are needed?',
          answer: 1380,
          tolerance: 5,
          unit: 'MW',
          hints: [
            'Forecast allowance = 8% of 6,000 MW.',
            '480 MW. Add the 900 MW unit.',
          ],
          solution: 'Allowance = 0.08 × 6,000 = 480 MW. Reserve = 900 + 480 = 1,380 MW.',
        },
      },
      {
        code: {
          title: 'The shift handoff',
          kind: 'write',
          prompt: 'Write a handoff note of 60 to 140 words for the next operator: what is abnormal first, then the reserve and wind forecast, then anything pending.',
          starter: 'All good tonight.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names something abnormal or out of service', uses: 'out of service|outage|tripped|abnormal|derated', flags: 'i' },
            { name: 'Gives the reserve in MW', uses: 'reserve[^.]*\\d+\\s?MW|\\d+\\s?MW[^.]*reserve', flags: 'i' },
            { name: 'Mentions the wind forecast', uses: 'wind', flags: 'i' },
            { name: 'Names something pending', uses: 'pending|follow|expected|due|waiting', flags: 'i' },
          ],
          hints: [
            'Start with what is out of the ordinary: a line out of service, a unit derated.',
            'Then the reserve against the requirement, the wind forecast and its trend, and what the next shift must follow up.',
          ],
          solution: 'Abnormal first: the North 230 kV line is out of service for repair until 06:00, so the eastern tie is limited to 600 MW. Unit 3 tripped at 21:40 and is back at reduced output. Reserve stands at 1,450 MW against a requirement of 1,380 MW. The wind forecast is 6,000 MW but has been reading high since 20:00, so watch the next update. Pending: the crew is due to call before returning the North line; the battery fleet is at 70% charge and expected to discharge for the morning ramp.',
          review: 'Look for the abnormal items first, numbers for reserve, a word on the forecast trend, and the pending items the next operator must follow.',
          after: 'Short, ordered and specific. That is how control rooms keep the lights on across shifts.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain why a grid with lots of wind needs more reserve than the same grid without it.',
          look: ['forecast', 'error', 'reserve', 'largest', 'wind'],
          model: 'Reserve must cover the largest plant tripping and the forecast being wrong. Wind forecasts can miss by hundreds of megawatts, so more must be held ready to fill the gap.',
        },
      },
    ],
    recap: [
      'New plants join a queue and pass feasibility, system impact and facilities studies before they connect.',
      'Small systems meet IEEE 1547; a quick feeder screen keeps generation under 15% of the section’s peak load.',
      'Reserves cover the largest single loss plus forecast error; NERC standards are mandatory on the bulk grid.',
      'A handoff note puts the abnormal and unfinished first, with numbers.',
    ],
    words: [
      { term: 'interconnection queue', means: 'the list of plants waiting to be studied and connected' },
      { term: 'system impact study', means: 'the study of power flows, voltage, faults and stability a new plant causes' },
      { term: 'IEEE 1547', means: 'the U.S. standard for connecting inverters and small generators' },
      { term: 'hosting capacity', means: 'how much generation a feeder can take without upgrades' },
      { term: 'operating reserve', means: 'capacity held ready to cover a trip or a forecast miss' },
      { term: 'droop', means: 'a generator raising output in proportion to a fall in frequency' },
      { term: 'ride-through', means: 'staying connected through a brief voltage or frequency disturbance' },
    ],
    homework: {
      deed: 'Read your region’s interconnection queue and write a handoff-style summary',
      how: '1. Open Berkeley Lab’s “Queued Up” page and read the latest summary of U.S. queues.\n2. Find your grid operator or utility’s public queue and note how many projects of each kind (solar, storage, wind, gas) are waiting.\n3. Note one reason projects drop out.\n4. Write a 120-word note in handoff style: the unusual first, then the numbers, then what to watch next. Save it.',
      link: 'https://emp.lbl.gov/queues',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'enrg303-13',
    title: 'Your project: plan a home solar and storage study',
    minutes: 13,
    goals: [
      'Frame one real question about solar and a battery for a home you can get data for',
      'List the data the study needs and where each piece comes from',
      'Write a project brief with scope, success measures and risks',
    ],
    steps: [
      {
        say: 'Unit four is yours. For four lessons you carry one real project: a solar and storage study of your own home, or one whose owner says yes.',
        board: {
          title: 'Your Project: A Home Solar & Storage Study',
          lines: [
            '13: plan it, a question and a brief',
            '14: do it, the data and the model',
            '15: check and improve it',
            '16: finish and show it',
          ],
        },
      },
      { say: 'The question: would solar make sense for this home, how big, and would a battery be worth adding? It is the study a real client pays for.' },
      { say: 'This project is analysis only. You never climb a roof, open a panel or touch wiring. A real system is designed and built by licensed people.' },
      { say: 'And the data is personal. Use your own household’s bills, or ask the owner first, and keep their address and account number out of what you show.' },
      {
        say: 'Here is the data list. Each item has a free source.',
        board: {
          title: 'The data you need',
          lines: [
            'Twelve months of kWh and the rate: bills or Green Button',
            'Roof direction, pitch and free area: a satellite map',
            'Sun by month at the address: PVWatts',
            'Export rules and incentives: the utility and DSIRE',
            'Critical loads for backup: labels and a plug-in meter',
          ],
        },
      },
      { say: 'Twelve months matter, as you learned in unit two. If you have fewer, say so, and mark the missing months as estimates in your sheet.' },
      {
        say: 'The roof can be measured from a satellite view. Most map tools let you draw a shape and read its area. Leave room at the edges.',
        board: {
          title: 'Worked example: what the roof holds',
          lines: [
            'South roof face: 7.5 m × 4.6 m = 34.5 m²',
            'Fire setbacks and vents: count about 28 m² usable',
            'Panel: 1.95 m², 400 W',
            '28 ÷ 1.95 = 14.4 → 14 panels (round DOWN for space)',
            '14 × 0.4 kW = 5.6 kW fits',
          ],
        },
      },
      {
        check: {
          ask: 'Sizing to the load, you round panels up. Fitting panels on a roof, which way do you round?',
          replies: ['Up, always', 'Down: you cannot mount part of a panel past the edge', 'To the nearest', 'It never matters'],
          right: 1,
          why: 'Load sizing rounds up so the energy is covered. Space rounds down because a panel that does not fit cannot go up. Whichever is smaller sets the design.',
        },
      },
      { say: 'Now the brief. One page that a teacher, a parent or an employer could read and know exactly what you will do and how you will know it worked.' },
      {
        say: 'A brief has five parts. Write them before you open a spreadsheet; it saves hours.',
        board: {
          title: 'The project brief',
          lines: [
            'The question, in one sentence',
            'Scope: what is in, and what is out',
            'Data and tools, with their sources',
            'Success: the numbers you will deliver',
            'Risks and limits, and a timeline',
          ],
        },
      },
      { say: 'Success measures should be numbers: array size in kW, yearly kWh, share of use covered, battery kWh for a 12-hour outage, simple payback.' },
      { say: 'Name what is out of scope too. For example: no roof structural check, no quotes from installers, no tax advice. That keeps the study honest.' },
      {
        check: {
          ask: 'Which is the best success measure for the brief?',
          replies: ['“Learn a lot about solar”', '“Make a nice chart”', '“Deliver array kW, yearly kWh, payback and battery kWh with assumptions”', '“Finish quickly”'],
          right: 2,
          why: 'A measurable deliverable can be checked at the end. Vague aims cannot tell you whether the project worked.',
        },
      },
      { say: 'Risks are what could go wrong in the study: missing bills, a shaded roof you cannot judge, a utility rule you cannot find. Write each with a fallback.' },
      { pause: 'Any questions so far? A clear question and a clear scope are most of a good project, so take your time on them.' },
      {
        solve: {
          title: 'A day’s use from a year of bills',
          prompt: 'Twelve monthly bills add up to 9,490 kWh. What is the average use per day, in kWh?',
          answer: 26,
          tolerance: 0.1,
          unit: 'kWh a day',
          hints: [
            'A year has 365 days.',
            '9,490 ÷ 365.',
          ],
          solution: '9,490 ÷ 365 = 26.0 kWh a day.',
        },
      },
      {
        solve: {
          title: 'What fits on the roof',
          prompt: 'A roof has 31 m² usable. Each 400 W panel takes 1.95 m². How many kW of panels fit?',
          answer: 6,
          tolerance: 0.05,
          unit: 'kW',
          hints: [
            '31 ÷ 1.95 = 15.9 panels. Round down.',
            '15 panels × 0.4 kW.',
          ],
          solution: '31 ÷ 1.95 = 15.9, so 15 whole panels fit. 15 × 0.4 = 6.0 kW.',
        },
      },
      {
        code: {
          title: 'Your project brief',
          kind: 'write',
          prompt: 'Write your brief in 90 to 180 words: the question, the scope (with one thing out of scope), the data sources, the success measures and one risk with its fallback.',
          starter: 'I will look at solar for my house.',
          tests: [
            { name: 'Between 90 and 180 words', words: [90, 180] },
            { name: 'States a question', uses: '\\?|question', flags: 'i' },
            { name: 'Says what is out of scope', uses: 'out of scope|not include|will not|won’t|exclud', flags: 'i' },
            { name: 'Names a data source', uses: 'bill|PVWatts|Green Button|DSIRE', flags: 'i' },
            { name: 'Gives measurable deliverables', uses: 'kWh', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
          ],
          hints: [
            'Start with the question: Would a solar array, and a battery, make sense for our home, and what size?',
            'Then scope, sources (bills, PVWatts, DSIRE), deliverables (kW, kWh a year, battery kWh, payback) and one risk with its fallback.',
          ],
          solution: 'Question: would a solar array and a backup battery make sense for our home, and what size? Scope: I will size an array, estimate its yearly output and simple payback, and size a battery for a 12-hour outage. I will not check the roof structure, get installer quotes or give tax advice. Data: twelve months of bills, a satellite view of the roof, PVWatts for monthly sun, and DSIRE and the utility for export rules. Deliverables: array kW, yearly kWh, the share of our use it covers, battery kWh and payback, each with its assumptions. Risk: two bills are missing; if I cannot download them, I will estimate those months from the same months nearby and mark them.',
          review: 'Look for a real question, a clear scope with exclusions, sources for every input, numeric deliverables and a risk with a fallback.',
          after: 'That brief would pass in an engineering office. Now you know exactly what to build next time.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: write your project’s question in one sentence, and the three numbers you most want to know by the end.',
          example: 'Would solar pay off for our home? I want the array size, the yearly kWh, and how many years it takes to pay back.',
        },
      },
    ],
    recap: [
      'Your project is a solar and storage study of a real home: analysis only, with the owner’s permission and their details kept private.',
      'Gather twelve months of use, the roof’s free area, monthly sun, export rules and the critical loads.',
      'Round panels up for the load and down for the roof; the smaller result sets the design.',
      'A brief states the question, scope, sources, numeric success measures and risks before any modeling.',
    ],
    words: [
      { term: 'project brief', means: 'a one-page plan: question, scope, data, success measures, risks' },
      { term: 'scope', means: 'what a project will and will not do' },
      { term: 'deliverable', means: 'a specific result the project promises to hand over' },
      { term: 'setback', means: 'roof space kept clear of panels at edges and ridges for firefighters' },
    ],
    homework: {
      deed: 'Write your project brief and collect twelve months of electricity use',
      how: '1. Choose the home: yours, or a relative’s with their permission.\n2. Collect twelve months of kWh and the rate from bills or the utility’s download (Green Button if offered). Put them in a spreadsheet tab called Usage.\n3. Measure the south- (or west-) facing roof area on a satellite map and estimate the usable area.\n4. Write your brief (question, scope, data, success measures, risks) and save it. Do not climb onto the roof.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'enrg303-14',
    title: 'Your project: build the model',
    minutes: 14,
    goals: [
      'Build a monthly spreadsheet of use, solar output and the balance between them',
      'Measure a real load and size a backup battery from it',
      'Estimate yearly savings under your utility’s export rule',
    ],
    steps: [
      {
        say: 'Today you build the model, one tab at a time. Each tab answers one question, and each number in it has a source beside it.',
        board: {
          title: 'Your Project: Build the Model',
          lines: [
            'Usage: twelve months of kWh',
            'Solar: PVWatts monthly output for your array',
            'Balance: what you use, what you export',
            'Battery: critical loads for an outage',
            'Money: savings and payback',
          ],
        },
      },
      { say: 'Usage you filled last time. Now run PVWatts at the address with your array’s size, direction and tilt. Copy its twelve monthly kWh into the Solar tab.' },
      { say: 'PVWatts asks for system losses; its default of about 14 percent is a fair start. Note every setting you chose in a cell beside the numbers.' },
      {
        say: 'The Balance tab compares the two month by month. Watch summer and winter swap places.',
        board: {
          title: 'Worked example: the balance',
          lines: [
            'April: use 650, solar 780 → export 130 kWh',
            'July: use 1,050, solar 820 → import 230 kWh',
            'December: use 900, solar 380 → import 520 kWh',
            'Import = use − solar when positive; else export',
            'Year: add the imports and the exports separately',
          ],
        },
      },
      { say: 'Even monthly totals hide the day. Solar comes at noon and use peaks in the evening, so some solar is exported even in a month you import.' },
      { say: 'A fair rule of thumb with no battery: a home uses about a third to a half of its solar directly. Write the share you assume, and why.' },
      {
        check: {
          ask: 'In March the home uses 700 kWh and the array makes 760 kWh. What does the Balance tab show?',
          replies: ['Import 60 kWh', 'Export 60 kWh', 'Import 760 kWh', 'Zero, so ignore it'],
          right: 1,
          why: 'Solar exceeds use by 760 − 700 = 60 kWh, so the month exports 60. Keeping the sign straight is the most common slip in this tab.',
        },
      },
      {
        say: 'Money next. Under net billing, used solar is worth the full rate and exported solar less. Work the two apart.',
        board: {
          title: 'Savings under net billing',
          lines: [
            'Solar used at home: 5,000 kWh × $0.16 = $800',
            'Solar exported: 2,000 kWh × $0.06 = $120',
            'Yearly savings: $920',
            'Under net metering both earn $0.16: $1,120',
            'Use your own utility’s rule from DSIRE',
          ],
        },
      },
      { say: 'Then the Battery tab, with your unit-two method. But you need real numbers for the critical loads, and the best are measured.' },
      {
        say: 'The Battery tab, worked from measured loads. Same rule as unit two, real numbers this time.',
        board: {
          title: 'Worked example: the Battery tab',
          lines: [
            'Fridge 0.56 · lights 0.4 · router 0.15 kWh in 12 hours',
            'Furnace fan 1.0 · phones 0.05 kWh',
            'Critical energy ≈ 2.2 kWh, plus 25% margin = 2.7',
            '2.7 ÷ (0.90 × 0.95) ≈ 3.2 kWh nameplate',
            'Surge: the fridge starts near 0.5 kW',
          ],
        },
      },
      {
        lab: {
          title: 'Measuring a real load',
          at: 0,
          intro: 'Come to the demonstration table. A small fridge, a lamp, a laptop charger and a plug-in energy meter, the kind many libraries lend.',
          steps: [
            { do: 'Plug the lamp in through the meter', see: 'It reads 9.5 W, close to the 10 W on its label. Simple loads usually match their labels.' },
            {
              do: 'Read the fridge after a full day',
              ask: 'The label says 1.5 kWh a day. The meter logged 1.12 kWh over 24 hours. Which do you put in the Battery tab?',
              replies: ['1.12 kWh: measured in real use', '1.5 kWh: labels are always right', 'The average, 1.31 kWh'],
              right: 0,
              why: 'A label is a test figure. A day of measurement in your kitchen is your real load, though a hot week or a full fridge may run higher, so add a margin.',
            },
            {
              do: 'Read the laptop charger with the laptop unplugged',
              ask: 'It reads 0.3 W with nothing attached. Over a year, about how much is that?',
              replies: ['About 2.6 kWh', 'About 26 kWh', 'About 0.3 kWh'],
              right: 0,
              why: '0.3 W × 8,760 h = 2,628 Wh, about 2.6 kWh. Small, but a home has dozens of standby loads, and they add up.',
            },
            { do: 'Watch the fridge start', see: 'The meter jumps to 480 W for a second as the compressor starts, then settles near 90 W. That is the surge you check against the battery inverter.' },
          ],
          record: 'Write down one load in your own home you would measure for your Battery tab, and why.',
          after: 'Measured numbers beat guessed ones. Your study is better already.',
        },
      },
      { say: 'Last, payback in the Money tab: an installed cost from the cost per watt, minus only the incentives you confirmed, divided by yearly savings.' },
      { say: 'Keep inputs in one place, colored, and formulas everywhere else. Then a change to one input flows through the whole model next lesson.' },
      { say: 'Save a dated copy at the end of each session. If a change breaks the model tomorrow, you can always go back to one that worked.' },
      {
        check: {
          ask: 'Where should the electricity rate live in your spreadsheet?',
          replies: ['Typed into every formula that uses it', 'In one labeled input cell that the formulas point to', 'Only in your head', 'In the chart title'],
          right: 1,
          why: 'One input cell, referenced everywhere, means a single change updates the model and nothing is missed. Numbers typed into formulas hide and go stale.',
        },
      },
      { pause: 'Any questions so far? Building the model is the longest step, so ask about any tab that is not yet clear.' },
      {
        solve: {
          title: 'A month’s balance',
          prompt: 'In November the home uses 810 kWh and the array makes 640 kWh. How many kWh must it import that month?',
          answer: 170,
          unit: 'kWh',
          hints: [
            'Import = use − solar, when use is larger.',
            '810 − 640.',
          ],
          solution: '810 − 640 = 170 kWh imported.',
        },
      },
      {
        solve: {
          title: 'Savings under net billing',
          prompt: 'A home uses 4,200 kWh of its solar directly at $0.18 a kWh, and exports 3,100 kWh at $0.05. What are its yearly savings, in dollars?',
          answer: 911,
          unit: 'dollars',
          hints: [
            'Used: 4,200 × $0.18. Exported: 3,100 × $0.05.',
            '$756 + $155.',
          ],
          solution: 'Used: 4,200 × 0.18 = $756. Exported: 3,100 × 0.05 = $155. Savings = $756 + $155 = $911 a year.',
          after: 'Notice how little the exports earn. That is why batteries and daytime use matter under net billing.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why can a home export solar in a month when it imports more than it exports overall?',
          look: ['noon', 'evening', 'day', 'export', 'battery'],
          model: 'Solar peaks at midday while the home uses most in the evening. So even in a month that needs imports, some noon solar is more than the home uses then and flows out to the grid.',
        },
      },
    ],
    recap: [
      'Build the model in tabs: Usage, Solar (PVWatts monthly), Balance, Battery, Money, with a source beside every number.',
      'Import = use − solar when positive, else export; daily timing means some solar is exported even in import months.',
      'Under net billing, used solar earns the full rate and exports less: work the two apart.',
      'Measure critical loads with a plug-in meter, and keep each input in one labeled cell.',
    ],
    words: [
      { term: 'self-consumption', means: 'the share of solar output used in the home as it is made' },
      { term: 'plug-in energy meter', means: 'a meter between outlet and appliance that logs watts and kWh' },
      { term: 'standby load', means: 'power drawn by a device that is plugged in but not in use' },
      { term: 'input cell', means: 'one labeled spreadsheet cell holding an assumption the formulas refer to' },
      { term: 'system losses', means: 'PVWatts’ name for the derate, about 14% by default' },
    ],
    homework: {
      deed: 'Build your home solar spreadsheet with PVWatts and one measured load',
      how: '1. Run PVWatts for the home with your array size, its direction and tilt; copy the monthly kWh into a Solar tab.\n2. Make a Balance tab (imports and exports by month) and a Money tab using your utility’s export rule.\n3. Measure one critical load for a day with a plug-in energy meter (many libraries lend them), or use its label and say so.\n4. Size a backup battery in a Battery tab.\n5. Save the file with every input in a colored cell.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'enrg303-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Run sanity checks and one hand calculation against your model',
      'Test how the answer moves when the uncertain inputs change',
      'Get a review from another person and fix what they find',
    ],
    steps: [
      {
        say: 'A model that has not been checked is only a guess with decimals. Today you check yours, stress it, and have someone else look.',
        board: {
          title: 'Your Project: Check It & Improve It',
          lines: [
            'Sanity checks against known ranges',
            'One month worked by hand',
            'Sensitivity: change one input at a time',
            'A review by another person, then fixes',
          ],
        },
      },
      { say: 'Start with the bounds you already know. Specific yield, kWh per kW a year, roughly 1,100 to 1,800 across the U.S. Where does yours fall?' },
      {
        say: 'Then check a handful of numbers against their known ranges. Anything outside needs a reason or a fix.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Specific yield: about 1,100 to 1,800 kWh per kW-year',
            'Summer months well above winter, never the reverse',
            'Cost per watt near local quotes, about $2.50–3.50',
            'Payback longer under net billing than net metering',
            'Battery usable kWh below its nameplate',
          ],
        },
      },
      { say: 'Next, work one month by hand with your unit-one formula, kW × sun hours × days × derate, and compare it with the PVWatts month.' },
      {
        check: {
          ask: 'Your model shows December solar higher than June’s for a home in Ohio. What is the most likely cause?',
          replies: ['Ohio has sunny winters', 'Months were pasted out of order, or the hemisphere is wrong', 'Snow reflects extra light', 'It is normal'],
          right: 1,
          why: 'In the northern U.S., December has far less sun than June. A shifted column or a wrong location in the tool is the usual cause.',
        },
      },
      { say: 'Now sensitivity. Your inputs are uncertain: the price, the rate, the shade, the export credit. Move each by a fair amount and watch the payback.' },
      {
        say: 'Change one input at a time, and record the result. Here is a worked table.',
        board: {
          title: 'Worked example: sensitivity of payback',
          lines: [
            'Base: cost $18,000, savings $1,200 → 15.0 years',
            'Rate +20%: savings $1,440 → 12.5 years',
            'Cost −20%: $14,400 ÷ $1,200 → 12.0 years',
            'Shade −10% output: savings $1,080 → 16.7 years',
            'The longest bar is the input to pin down',
          ],
        },
      },
      { say: 'Drawn as bars, longest at the top, that is a tornado chart. It tells you which input deserves a better number before you trust the answer.' },
      {
        check: {
          ask: 'In a sensitivity test, why change only one input at a time?',
          replies: ['It is faster to type', 'So you can see how much each input alone moves the result', 'Because spreadsheets allow only one change', 'So the result never changes'],
          right: 1,
          why: 'Changing one at a time isolates its effect. Change two together and you cannot tell which one moved the answer.',
        },
      },
      { say: 'Then the review. Give the file and the brief to someone you trust, with three questions: is anything unclear, missing, or hard to believe?' },
      { say: 'A reviewer does not need to know energy. A friend who asks “where does this number come from?” finds the same holes an engineer would.' },
      { say: 'Keep a short change log: what was found, what you changed, and the date. Engineers call it a revision history, and it shows your care.' },
      {
        say: 'Here is how a short change log reads. Each line is a finding, a fix and a date.',
        board: {
          title: 'Worked example: a change log',
          lines: [
            'Dec 3: reviewer asked where the rate came from → added bill',
            'Dec 3: December solar above June → months re-pasted',
            'Dec 4: exports priced at retail → switched to net billing',
            'Dec 4: payback 15.0 → 17.2 years after the fixes',
          ],
        },
      },
      { say: 'Notice the last line. Honest fixes often make the answer less rosy. That is the point of checking, and it is what makes the study worth trusting.' },
      { say: 'If a number cannot be checked, say so in the study. “Shade not modeled; real output may be lower” is better than false precision.' },
      { pause: 'Any questions so far? Checking is where good engineers spend more time than you expect, so ask about any check that seems unclear.' },
      {
        solve: {
          title: 'Specific yield',
          prompt: 'Your model says a 6.0 kW array makes 8,400 kWh a year. What is its specific yield, in kWh per kW?',
          answer: 1400,
          tolerance: 5,
          unit: 'kWh per kW',
          hints: [
            'Specific yield = yearly kWh ÷ kW of panels.',
            '8,400 ÷ 6.0.',
          ],
          solution: '8,400 ÷ 6.0 = 1,400 kWh per kW a year, inside the usual U.S. range.',
        },
      },
      {
        solve: {
          title: 'A sensitivity case',
          prompt: 'A system costs $21,000 and saves $1,400 a year. If the electricity rate rises 25%, the savings rise 25% too. What is the new simple payback, in years?',
          answer: 12,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'New savings = $1,400 × 1.25.',
            '$1,750. Divide $21,000 by it.',
          ],
          solution: 'Savings = 1,400 × 1.25 = $1,750. Payback = 21,000 ÷ 1,750 = 12.0 years, against 15.0 at the base rate.',
        },
      },
      {
        explain: {
          ask: 'In your own words, explain to your reviewer what your tornado chart shows and what you will do about its longest bar.',
          look: ['input', 'payback', 'longest', 'uncertain', 'change'],
          model: 'Each bar shows how much the payback moves when one input changes. The longest bar is the input that matters most, so I will find a better number for it, like a real installer quote.',
        },
      },
    ],
    recap: [
      'Check the model against known ranges and one month worked by hand before trusting it.',
      'Change one uncertain input at a time; the tornado chart’s longest bar is the input to pin down.',
      'Get a review from another person and keep a change log of what you fixed.',
      'Say plainly what was not modeled rather than hide it.',
    ],
    words: [
      { term: 'sanity check', means: 'comparing a result with a known range to catch errors' },
      { term: 'sensitivity analysis', means: 'changing one input at a time to see how much the result moves' },
      { term: 'tornado chart', means: 'bars of each input’s effect, longest at the top' },
      { term: 'revision history', means: 'a log of what changed in a document or model, and when' },
    ],
    homework: {
      deed: 'Stress-test your solar model, get it reviewed and log your fixes',
      how: '1. Check your specific yield, the summer-winter pattern and your cost per watt against the ranges from class.\n2. Work one month by hand and compare it with PVWatts.\n3. Change four inputs by ±20% one at a time (rate, cost, output, export credit) and record the payback for each; draw the tornado chart.\n4. Ask one person to review the file and brief with three questions: unclear, missing, hard to believe?\n5. Fix what they find and save a short change log.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'enrg303-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page study with a chart, the answer and its assumptions',
      'Describe the project in a résumé line and a one-minute interview story',
      'Choose what to learn next toward an energy career',
    ],
    steps: [
      {
        say: 'Last lesson. You have a checked model. Now you turn it into something another person can read in two minutes and you can show for years.',
        board: {
          title: 'Your Project: Finish It & Show It',
          lines: [
            'One page: the answer first',
            'One chart: use against solar, month by month',
            'A résumé line and a one-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The one-page study has a fixed order. A busy reader stops after the first paragraph, so the answer goes there.',
        board: {
          title: 'The one-page study',
          lines: [
            'The answer: size, output, payback, battery',
            'The chart: monthly use and solar as bars',
            'Assumptions: rate, export rule, cost, losses',
            'Limits: what was not modeled',
            'Next steps: quotes, a site visit by a licensed installer',
          ],
        },
      },
      { say: 'One chart beats five. Twelve months of use and solar as side-by-side bars shows the whole story: summer surplus, winter gap.' },
      { say: 'Label the axes with units, title the chart with its message, like “Solar covers summer; winter still needs the grid.”' },
      {
        check: {
          ask: 'What should the first paragraph of your one-page study contain?',
          replies: ['How you learned about solar', 'The answer: size, output, payback and battery', 'A list of every tool you used', 'The weather on the day you started'],
          right: 1,
          why: 'Lead with the result. Method and detail come after, for the reader who wants them.',
        },
      },
      { say: 'You can add the climate side honestly. Multiply the yearly kWh by an emissions factor. The U.S. grid average is about 0.37 kg of CO₂ per kWh.' },
      { say: 'Say that it is an average. The plant your solar really displaces may be cleaner or dirtier, and your local grid differs from the national mix.' },
      {
        say: 'Now the résumé line. Action, what you did, and a number. Here is one worked.',
        board: {
          title: 'Worked example: the résumé line',
          lines: [
            'Modeled a 6 kW home solar and battery system',
            'from 12 months of usage data and NREL PVWatts;',
            'estimated 8,400 kWh a year and a 12–15 year payback',
            'with a four-input sensitivity analysis',
          ],
        },
      },
      { say: 'For an interview, tell it as a story in a minute: the situation, your task, what you did, and the result. Then one thing you would do differently.' },
      { say: 'Put the study, the spreadsheet and the chart in a portfolio folder, with the owner’s details removed. Interviewers love a real file to look at.' },
      { say: 'If the owner wants a real system, your study is the start, not the end. A licensed installer must visit, quote and design it to code.' },
      {
        say: 'And what next. Here are real paths people take from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'NABCEP PV Associate: an entry solar credential',
            'NREL’s SAM, and HOMER: solar, storage, microgrid tools',
            'Python with pandas: real grid and meter data',
            'The FE exam, then the PE in Power',
            'Jobs: solar designer, energy analyst, grid operator',
          ],
        },
      },
      { say: 'Whatever you choose, keep the habits: start from real data, check your numbers, state your assumptions, and write the answer first.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Interested in renewable energy', 'Did a solar project', 'Modeled a 6 kW solar system from 12 months of data; estimated a 12–15 year payback', 'Good with spreadsheets and the sun'],
          right: 2,
          why: 'It starts with an action, names the tool and data, and gives numbers. A reader sees exactly what you can do.',
        },
      },
      { pause: 'Any questions? This is the end of the class. Ask about the project, the next steps, or anything from the four units.' },
      {
        solve: {
          title: 'CO₂ avoided',
          prompt: 'An array makes 8,400 kWh a year. Using a grid average of 0.37 kg of CO₂ per kWh, about how many kg of CO₂ does it avoid each year?',
          answer: 3108,
          tolerance: 10,
          unit: 'kg',
          hints: [
            'Avoided CO₂ = kWh × emissions factor.',
            '8,400 × 0.37.',
          ],
          solution: '8,400 × 0.37 = 3,108 kg, about 3.1 tonnes a year, at the national average factor.',
        },
      },
      {
        solve: {
          title: 'How much of the home solar covers',
          prompt: 'A home uses 9,500 kWh a year. Of the solar it makes, 5,000 kWh are used in the home as they are made. What percent of the home’s use comes straight from solar?',
          answer: 52.6,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Share = solar used at home ÷ total use.',
            '5,000 ÷ 9,500, times 100.',
          ],
          solution: '5,000 ÷ 9,500 = 0.526, so about 52.6% of the home’s use comes straight from solar.',
        },
      },
      {
        code: {
          title: 'The answer paragraph and the résumé line',
          kind: 'write',
          prompt: 'Write your study’s first paragraph (the answer, with numbers and one assumption), then a blank line, then your résumé line. 70 to 160 words in all.',
          starter: 'Solar is good for the house.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Gives the array in kW', uses: '\\d+(\\.\\d+)?\\s?kW\\b' },
            { name: 'Gives the yearly output in kWh', uses: 'kWh' },
            { name: 'States an assumption', uses: 'assum|based on|if the', flags: 'i' },
            { name: 'The résumé line starts with an action word', uses: '\\n\\s*\\n\\s*(Modeled|Designed|Built|Sized|Analyzed|Estimated|Led|Created)' },
          ],
          hints: [
            'Paragraph one: A 6 kW array would make about 8,400 kWh a year, covering most of our use; payback is 12 to 15 years, assuming …',
            'Paragraph two: Modeled a 6 kW home solar and battery system from 12 months of usage data …',
          ],
          solution: 'A 6 kW array of 15 panels on our south roof would make about 8,400 kWh a year, close to our yearly use of 9,500 kWh. About half would be used as it is made. Simple payback is 12 to 15 years, assuming $3.00 a watt installed and our utility’s current net billing rates. A 10 kWh battery would carry the fridge, lights, internet and furnace fan through a 12-hour outage.\n\nModeled a 6 kW home solar and battery system from 12 months of usage data and NREL PVWatts, estimating 8,400 kWh a year and a 12–15 year payback with a four-input sensitivity analysis.',
          review: 'Look for the answer first with real numbers, one stated assumption, and a résumé line that starts with an action and carries numbers.',
          after: 'That is a finished study. You can hand it to an employer or a family member tomorrow.',
        },
      },
      {
        note: {
          prompt: 'In your notebook: write your one-minute interview story about this project, and the one next step you will take in energy.',
          example: 'My family wondered about solar, so I modeled our home from a year of bills and PVWatts, tested four inputs and found a 12–15 year payback. Next I will try the NABCEP PV Associate exam.',
        },
      },
    ],
    recap: [
      'A one-page study leads with the answer, shows one labeled chart, then states assumptions, limits and next steps.',
      'Avoided CO₂ ≈ kWh × an emissions factor (U.S. average about 0.37 kg per kWh), stated as an average.',
      'A résumé line is an action, the tools and data, and a number; an interview story is situation, task, action, result.',
      'Next steps: NABCEP PV Associate, SAM or HOMER, Python for energy data, the FE and PE exams.',
    ],
    words: [
      { term: 'emissions factor', means: 'kg of CO₂ released per kWh generated, on average or at the margin' },
      { term: 'one-page study', means: 'a short report that leads with the answer and its key numbers' },
      { term: 'portfolio', means: 'a collection of your real work to show employers' },
      { term: 'NABCEP', means: 'the North American Board of Certified Energy Practitioners, which certifies solar workers' },
    ],
    homework: {
      deed: 'Finish your home solar study: one page, one chart, a résumé line and a story',
      how: '1. Write the one-page study: the answer first, a chart of monthly use and solar, assumptions, limits and next steps.\n2. Remove the address and account numbers, then save it as a PDF with your spreadsheet in a portfolio folder.\n3. Write your résumé line and practice your one-minute story aloud; record it on your phone.\n4. Show the study to the home’s owner and note one question they asked.\n5. Look up the NABCEP PV Associate exam or NREL’s SAM and write down one next step.',
      link: 'https://sam.nrel.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A cabin uses 18 kWh a day. The site gets 4.5 peak sun hours, and the system derate is 0.80. About what array size is needed?',
    replies: ['4.0 kW', '5.0 kW', '6.3 kW', '81 kW'],
    right: 1,
    why: '18 ÷ (4.5 × 0.80) = 18 ÷ 3.6 = 5.0 kW. Leaving out the derate gives 4.0 kW, which would fall short on a real day.',
  },
  {
    ask: 'A panel’s Voc is 40 V. On the coldest day it is 20% higher. The inverter accepts at most 600 V. What is the largest string of panels?',
    replies: ['10', '15', '12', '13'],
    right: 2,
    why: 'Cold-day Voc = 40 × 1.2 = 48 V. 600 ÷ 48 = 12.5, and you must round down to 12. Using the nameplate 40 V gives 15, which could damage the inverter.',
  },
  {
    ask: 'A site’s wind speed drops to half. What happens to the power in the wind?',
    replies: ['It drops to one half', 'It drops to one quarter', 'It drops to one sixteenth', 'It drops to one eighth'],
    right: 3,
    why: 'Power goes with v³. (1/2)³ = 1/8. Many people square instead of cubing and answer one quarter.',
  },
  {
    ask: 'A turbine has a 60 m rotor, the wind is 8 m/s, density is 1.225 kg/m³, and Cp = 0.40. About how much power does it deliver?',
    replies: ['355 kW', '887 kW', '44 kW', '2.8 MW'],
    right: 0,
    why: 'A = π × 60² ÷ 4 = 2,827 m². Wind power = ½ × 1.225 × 2,827 × 512 = 887 kW. Times Cp 0.40 gives 355 kW. The 887 kW figure forgets Cp.',
  },
  {
    ask: 'A pumped-storage plant lifts 500,000 m³ of water 200 m. About how much energy does it store? (1 MWh = 3.6 × 10⁹ J.)',
    replies: ['About 27 MWh', 'About 980 MWh', 'About 270 MWh', 'About 2,700 MWh'],
    right: 2,
    why: 'E = ρ g h V = 1,000 × 9.81 × 200 × 500,000 = 9.81 × 10¹¹ J. Divide by 3.6 × 10⁹ to get about 272 MWh, before round-trip losses.',
  },
  {
    ask: 'An electrolyzer is 65% efficient and a fuel cell is 50% efficient. About how much of 100 kWh put in comes back?',
    replies: ['50 kWh', '33 kWh', '115 kWh', '65 kWh'],
    right: 1,
    why: 'Efficiencies multiply: 0.65 × 0.50 = 0.325, so about 33 kWh. Each step loses energy, and the losses compound.',
  },
  {
    ask: 'A grid wants to cover a rare, calm, cloudy week. Which storage fits best?',
    replies: ['A flywheel', 'A supercapacitor', 'A 4-hour battery', 'Hydrogen stored in a cavern'],
    right: 3,
    why: 'A flywheel or supercapacitor holds minutes, and a four-hour battery holds hours. Hydrogen is costly to cycle but cheap to keep, so it suits long, rare gaps.',
  },
  {
    ask: 'Net load is 30 GW at 4 PM and 39 GW at 7 PM. What is the average ramp?',
    replies: ['3 GW per hour', '9 GW per hour', '13 GW per hour', '0.33 GW per hour'],
    right: 0,
    why: 'The change is 9 GW over 3 hours, which is 3 GW per hour. The 9 figure is the total change, not the rate.',
  },
  {
    ask: 'A big plant trips off the grid. Which grid’s frequency falls fastest at first?',
    replies: ['One with a lot of spinning inertia', 'Both fall at the same rate', 'One with little inertia', 'One with a long transmission line'],
    right: 2,
    why: 'df/dt = f₀ ΔP ÷ (2 H S). Lower inertia H means a faster fall, which is why high-renewable grids need fast controls.',
  },
  {
    ask: 'Demand is 50 GW, wind makes 8 GW and solar makes 12 GW. What is the net load?',
    replies: ['70 GW', '30 GW', '42 GW', '20 GW'],
    right: 1,
    why: 'Net load = demand − wind − solar = 50 − 8 − 12 = 30 GW. That is what other plants, storage or imports must cover.',
  },
  {
    ask: 'An off-grid cabin uses 3 kWh a day. Its worst month gets 2.0 peak sun hours, and the derate is 0.80. About what array size does it need?',
    replies: ['0.75 kW', '1.5 kW', '3.75 kW', '1.9 kW'],
    right: 3,
    why: '3 ÷ (2.0 × 0.80) = 3 ÷ 1.6 = 1.875 kW. Off-grid arrays are sized on the worst month, since there is no grid to bank summer surplus.',
  },
  {
    ask: 'A 400 W panel has a temperature coefficient of −0.4% per °C. Its cells reach 50 °C in full sun. About what does it make?',
    replies: ['360 W', '380 W', '400 W', '300 W'],
    right: 0,
    why: '50 − 25 = 25 °C above test conditions. 25 × 0.4% = 10% less, so 400 × 0.90 = 360 W.',
  },
  {
    ask: 'Two sites both average 6 m/s. One is steady; the other swings between 3 and 9 m/s. Which has more energy in its wind?',
    replies: ['The steady site', 'The swinging site', 'They are equal', 'It cannot be known from speeds'],
    right: 1,
    why: 'Power goes with v³. Cubing each hour first, the fast hours add far more than the slow hours take away, so the gusty site holds more energy.',
  },
  {
    ask: 'A 4 MW turbine runs at a 40% capacity factor. About how much energy does it make in a year?',
    replies: ['1,600 MWh', '35,040 MWh', '14,016 MWh', '5,606 MWh'],
    right: 2,
    why: 'Energy = 4 × 0.40 × 8,760 = 14,016 MWh. The 35,040 figure leaves out the capacity factor; full output all year never happens.',
  },
  {
    ask: 'Critical loads need 8 kWh through an outage. The battery allows 90% depth of discharge and the inverter is 95% efficient. What nameplate is needed at least?',
    replies: ['7.2 kWh', '8.0 kWh', '8.4 kWh', '9.4 kWh'],
    right: 3,
    why: '8 ÷ (0.90 × 0.95) = 8 ÷ 0.855 = 9.36 kWh. Taking the nameplate as usable would leave the home dark before the outage ends.',
  },
  {
    ask: 'Supply at noon is 20 GW. Demand is 14 GW, exports are capped at 3 GW and batteries can charge at 2 GW. How much is curtailed?',
    replies: ['1 GW', '3 GW', '5 GW', '6 GW'],
    right: 0,
    why: 'Curtailed = 20 − 14 − 3 − 2 = 1 GW. Six GW is the surplus before exports and storage take their share.',
  },
  {
    ask: 'A wind farm’s P50 is 100,000 MWh a year with 10% total uncertainty. Using P90 = P50 × (1 − 1.282 × uncertainty), what is the P90?',
    replies: ['90,000 MWh', 'About 87,200 MWh', '100,000 MWh', 'About 112,800 MWh'],
    right: 1,
    why: '1.282 × 0.10 = 0.128, so P90 = 100,000 × 0.872 ≈ 87,200 MWh. Lenders size loans on it because it is beaten nine years in ten.',
  },
  {
    ask: 'A store’s battery holds its load to 300 kW all month except one 15-minute spike to 380 kW. What demand is the store billed for?',
    replies: ['300 kW', 'About 301 kW, the average', '380 kW', 'Nothing extra'],
    right: 2,
    why: 'The demand charge is set by the single highest 15-minute interval of the month, so one missed spike sets the whole month’s charge.',
  },
  {
    ask: 'A feeder section peaks at 10 MW a year. Under the common 15% screen, how much generation in all may it hold before a closer study?',
    replies: ['0.15 MW', '10 MW', '15 MW', '1.5 MW'],
    right: 3,
    why: '15% of 10 MW is 1.5 MW. A project that would pass that total is not refused; it goes to a more detailed study.',
  },
  {
    ask: 'Which U.S. standard covers how a stationary battery system is installed, including spacing and fire protection?',
    replies: ['NFPA 855', 'IEEE 1547', 'IEC 61400', 'NEC Article 690'],
    right: 0,
    why: 'NFPA 855 covers installing stationary energy storage. IEEE 1547 covers connecting inverters, IEC 61400 wind turbines, and NEC 690 solar wiring.',
  },
];
