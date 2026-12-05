// ENRG 303 — Renewables, Storage & the Grid. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works. Four lessons and the final test; the shape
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
];
