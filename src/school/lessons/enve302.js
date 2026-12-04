// ENVE 302 — Air Quality & Pollution Control. Professor Anselm Vukovich, the Reactor
// Room (the Crucible Hall, Ironhold). The criteria pollutants and the Clean Air Act,
// emissions and how a plume spreads, the equipment that cleans exhaust, and indoor
// air, climate and a control plan. Its stations: 0 the demonstration table (the
// particle counter, the smoke box), 1 the cloud chamber (Marguerite: radon indoors),
// 2 the treatment bench (Kwame: a small packed scrubber column and a fabric filter).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'enve302-1',
    title: 'Pollutants, standards and the Clean Air Act',
    minutes: 13,
    goals: [
      'Name the six criteria air pollutants and say where each comes from',
      'Explain what a national air quality standard is and who must meet it',
      'Convert a concentration between ppb and µg/m³',
    ],
    steps: [
      {
        say: 'Welcome back to the Reactor Room. Today we look at the air, the one thing nobody can choose to stop breathing.',
        board: {
          title: 'ENVE 302 · Lesson 1: Pollutants and standards',
          lines: [
            'The six criteria pollutants',
            'Primary and secondary pollutants',
            'The Clean Air Act and the national standards',
            'Units: ppm, ppb and µg/m³',
          ],
        },
      },
      { say: 'A clean street today would have shocked a person from the 1960s. Smog, smoke and lead made air a daily risk. Engineers and law changed that.' },
      {
        say: 'Under the Clean Air Act, EPA tracks six common pollutants, called criteria pollutants. They are the ones with national health-based standards.',
        board: {
          title: 'The six criteria pollutants',
          lines: [
            'Particulate matter (PM10, PM2.5): smoke, dust, soot',
            'Ozone (O₃): ground-level smog',
            'Carbon monoxide (CO): incomplete burning',
            'Sulfur dioxide (SO₂): burning coal and oil',
            'NO₂: vehicles, boilers · Lead: smelters, piston-plane fuel',
          ],
        },
      },
      { say: 'Carbon monoxide has no smell and binds hemoglobin hundreds of times more strongly than oxygen, so a little keeps blood from carrying oxygen.' },
      { say: 'Primary pollutants come straight out of a source. Secondary pollutants form later, in the air, when primary ones react.' },
      {
        say: 'Ozone is the famous secondary pollutant. Nothing emits it. Sunlight cooks nitrogen oxides and vapors from fuel and paint, and ozone forms.',
        board: {
          title: 'Primary vs secondary',
          lines: [
            'Primary: emitted directly (CO, SO₂, soot, lead)',
            'Secondary: formed in the air (ozone, some fine PM)',
            'Ozone recipe: NOx + VOCs + sunlight',
            'That is why smog peaks on hot sunny afternoons',
          ],
        },
      },
      {
        check: {
          ask: 'A tailpipe emits nitrogen oxides and fuel vapors. On a hot sunny day ozone builds up downwind. How is that ozone classified?',
          replies: ['A secondary pollutant, formed in the air', 'A primary pollutant, emitted by the car', 'A natural background gas only'],
          right: 0,
          why: 'The car emitted the ingredients, not the ozone. Ozone formed from them in the air by sunlight, so it is a secondary pollutant. That is why smog can be worst far downwind.',
        },
      },
      {
        say: 'Size matters for particles. PM10 is particles under 10 micrometers wide. PM2.5 is under 2.5, about thirty times thinner than a human hair.',
        board: {
          title: 'Particulate matter',
          lines: [
            'A human hair is about 70 µm wide',
            'PM10: 10 µm or smaller · reaches the lungs',
            'PM2.5: 2.5 µm or smaller · reaches deep lungs, blood',
            'Sources: engines, power plants, wood fires, wildfires',
          ],
        },
      },
      { say: 'The finest particles do the most harm because they travel deepest. Heart disease and asthma both rise on smoky days.' },
      {
        say: 'The Clean Air Act of 1970 has EPA set a standard, a NAAQS, for each one. Primary standards protect health. Secondary ones protect crops and views.',
        board: {
          title: 'Some NAAQS (check EPA for current values)',
          lines: [
            'Ozone: 70 ppb, 8-hour average',
            'Carbon monoxide: 9 ppm, 8-hour average',
            'Sulfur dioxide: 75 ppb, 1-hour',
            'PM2.5: 35 µg/m³, 24-hour',
          ],
        },
      },
      { say: 'Standards are reviewed about every five years, so the numbers can change. When you work on a real project, always read EPA’s current table.' },
      { say: 'An area that breaks a standard is called nonattainment. Its state must write a plan, the State Implementation Plan, to get back under it.' },
      {
        say: 'The Act also set rules for new sources and took lead out of gasoline. In 1990 it added the acid rain program, a cap on power plants’ SO₂.',
      },
      { say: 'The Air Quality Index turns concentrations into a 0 to 500 scale. 0–50 is good, 51–100 moderate, 101–150 unhealthy for sensitive groups.' },
      { say: 'Above that: 151–200 unhealthy, 201–300 very unhealthy, 301 and up hazardous. The colors run green, yellow, orange, red, purple, maroon.' },
      {
        check: {
          ask: 'The air quality index in your town reads 120. What does the scale say?',
          replies: ['Good, so everyone can play outside', 'Unhealthy for sensitive groups, like people with asthma', 'Hazardous, so the whole town should leave'],
          right: 1,
          why: 'An index of 101 to 150 is orange: unhealthy for sensitive groups such as children, older adults and people with asthma or heart disease. Others are less affected.',
        },
      },
      {
        say: 'Concentrations come in two kinds of units: parts per million or billion by volume, and mass per volume. At 25 °C, one mole of gas fills 24.45 liters.',
        board: {
          title: 'ppb to µg/m³ (25 °C, 1 atm)',
          lines: [
            'µg/m³ = ppb × molar mass ÷ 24.45',
            'CO (28.01 g/mol): 9 ppm = 10.3 mg/m³',
            'Check: 28.01 ÷ 24.45 = 1.146 mg/m³ per ppm',
            'Always say which temperature the conversion used',
          ],
        },
      },
      {
        solve: {
          title: 'Sulfur dioxide, ppb to µg/m³',
          prompt: 'The one-hour sulfur dioxide standard is 75 ppb. SO₂ has a molar mass of 64.07 g/mol. At 25 °C and 1 atm, what is 75 ppb in µg/m³? Use µg/m³ = ppb × molar mass ÷ 24.45.',
          answer: 196.5,
          tolerance: 1,
          unit: 'µg/m³',
          hints: [
            'First 64.07 ÷ 24.45, which gives µg/m³ for each 1 ppb.',
            '64.07 ÷ 24.45 = 2.62. Multiply by 75.',
          ],
          solution: '64.07 ÷ 24.45 = 2.620 µg/m³ per ppb. 2.620 × 75 = 196.5 µg/m³. So 75 ppb of SO₂ is about 196 µg/m³.',
          after: 'That is the same number EPA quotes. You can check any monitor’s units this way.',
        },
      },
      { say: 'Come to the demonstration table. We have a small laser particle counter, the same kind of sensor inside many home air monitors.' },
      {
        lab: {
          title: 'Watching particles rise',
          at: 0,
          intro: 'A little laser particle counter sits on the table, with an incense stick and a small HEPA fan. Let’s watch PM2.5 move in real time.',
          steps: [
            {
              do: 'Read the room air',
              see: 'The counter reads about 6 µg/m³ of PM2.5. The screen shows green: air quality “Good.”',
            },
            {
              do: 'Light the incense stick near the sensor',
              see: 'Smoke curls up. Within a minute the reading climbs past 100, then to about 300 µg/m³. The screen goes maroon: hazardous.',
            },
            {
              do: 'Compare with the 24-hour standard',
              ask: 'The reading is about 300 µg/m³. The 24-hour PM2.5 standard is 35 µg/m³. How does it compare?',
              replies: ['About nine times higher', 'About the same', 'Below the standard'],
              right: 0,
              why: '300 ÷ 35 is about 8.6, so roughly nine times higher. A standard uses a 24-hour average, so a short peak is not a violation, but it shows how fast indoor air can change.',
            },
            {
              do: 'Put out the incense and switch on the HEPA fan',
              see: 'Over several minutes the numbers fall steadily, toward 10 and then single digits. The room air turns green again.',
            },
            {
              do: 'Think about the filter',
              ask: 'A true HEPA filter is rated to catch at least 99.97 percent of particles of 0.3 µm. Why does the reading fall instead of dropping at once?',
              replies: ['The fan has to cycle the whole room’s air through the filter', 'The sensor is slow to read', 'The smoke turned into gas'],
              right: 0,
              why: 'A filter only cleans the air that passes through it. The fan has to move the room’s air through it again and again, so the concentration falls gradually.',
            },
          ],
          record: 'In your own words: why is a sensor reading in µg/m³ more useful than just saying the air smells smoky?',
          after: 'Measuring is where air quality work begins. You can’t control what you haven’t counted.',
        },
      },
      {
        note: {
          prompt: 'List the six criteria pollutants. Mark each one primary (P) or secondary (S), and name one source.',
          example: 'Ozone (S): formed from NOx and vapors in sunlight.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The six criteria pollutants are PM, ozone, CO, SO₂, NO₂ and lead. Each has a national health-based standard.',
      'Primary pollutants are emitted directly; secondary ones, like ozone, form in the air from reactions.',
      'The Clean Air Act (1970; amended 1990) sets NAAQS. Nonattainment areas must write a plan to meet them.',
      'µg/m³ = ppb × molar mass ÷ 24.45 at 25 °C and 1 atm.',
    ],
    words: [
      { term: 'criteria pollutant', means: 'one of six common air pollutants with a national health-based standard' },
      { term: 'NAAQS', means: 'National Ambient Air Quality Standards, set by EPA under the Clean Air Act' },
      { term: 'primary pollutant', means: 'a pollutant emitted directly from a source' },
      { term: 'secondary pollutant', means: 'a pollutant formed in the air by reactions, such as ozone' },
      { term: 'nonattainment', means: 'an area where a national air quality standard is not met' },
      { term: 'PM2.5', means: 'particles 2.5 micrometers or smaller, which can reach deep into the lungs' },
    ],
    homework: {
      deed: 'Look up today’s air quality for your zip code and one pollutant',
      how: 'Go to AirNow.gov and enter your zip code. Write down today’s AQI, the main pollutant and its category. Then check which pollutant has caused your area’s worst days over the past month. Write two sentences on what you would do on a day above 100.',
      link: 'https://www.airnow.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'enve302-2',
    title: 'Emissions and how a plume spreads',
    minutes: 14,
    goals: [
      'Estimate an emission rate from fuel burned using a mass balance',
      'Explain how wind, stability and stack height change a plume',
      'Use the Gaussian plume formula to estimate a ground-level concentration',
    ],
    steps: [
      {
        say: 'A smokestack is a way to put a pollutant where it will be thinned out before anyone breathes it. Today we learn how much, and how thin.',
        board: {
          title: 'ENVE 302 · Lesson 2: Emissions and plumes',
          lines: [
            'How much is emitted? Mass balance, emission factors',
            'Where does it go? Wind and stability',
            'How thick is it downwind? The Gaussian plume',
          ],
        },
      },
      { say: 'Step one is the source. If you can’t say how much leaves the stack in grams per second, you can’t predict anything downwind.' },
      {
        say: 'For sulfur it is a simple balance. Burn a pound of sulfur and it leaves as two pounds of SO₂, because oxygen adds its own mass.',
        board: {
          title: 'Mass balance for SO₂',
          lines: [
            'S + O₂ → SO₂',
            '32 g of S makes 64 g of SO₂, so SO₂ = 2 × S',
            'Coal 50 t/h × 2% sulfur = 1 t/h of sulfur',
            'SO₂ out = 2 t/h = 2,000,000 g ÷ 3,600 s = 556 g/s',
          ],
        },
      },
      { say: 'Real engineers also use emission factors, measured averages for each kind of source, published by EPA in a document called AP-42.' },
      { say: 'Keep your units straight. Tonnes per hour must become grams per second before they go into a plume formula. Divide by 3,600 and multiply by a million.' },
      {
        solve: {
          title: 'SO₂ from a coal boiler',
          prompt: 'A boiler burns 30 tonnes of coal an hour. The coal is 1.5% sulfur and all of it leaves as SO₂. What is the SO₂ emission rate in g/s? (1 tonne = 1,000,000 g)',
          answer: 250,
          tolerance: 1,
          unit: 'g/s',
          hints: [
            'Sulfur burned per hour = 30 t × 0.015. Then SO₂ is twice that mass.',
            '0.45 t/h of sulfur makes 0.90 t/h of SO₂ = 900,000 g/h. Divide by 3,600 s.',
          ],
          solution: 'Sulfur: 30 × 0.015 = 0.45 t/h. SO₂ = 2 × 0.45 = 0.90 t/h = 900,000 g/h. 900,000 ÷ 3,600 = 250 g/s.',
          after: 'That 250 g/s is a big source. Next we see how a plume thins it out before it reaches the ground.',
        },
      },
      {
        say: 'Now where it goes. Once out of the stack, the plume is carried by wind and spread by turbulence, growing wider and thinner as it travels.',
      },
      { say: 'A hot plume also rises. Its buoyancy lifts it above the stack top, so the plume acts as if it came from a taller stack, the effective height H.' },
      {
        say: 'Stability is the air’s mood. A sunny, heated day churns the air and the plume spreads fast. A clear, still night is stable and the plume stays narrow.',
        board: {
          title: 'Atmospheric stability',
          lines: [
            'A: very unstable (sunny, light wind): fast spreading',
            'D: neutral (overcast or windy)',
            'F: stable (clear night, light wind): slow spreading',
            'Inversion: warm air above cool air, a lid on mixing',
          ],
        },
      },
      { say: 'An inversion is the worst case for ground-level air. The warm layer caps the air like a lid, and pollution collects in the cool air below.' },
      { say: 'Famous episodes, such as the smog that killed thousands in London in 1952, happened under an inversion with a lot of coal smoke and little wind.' },
      {
        lab: {
          title: 'A plume in a box',
          at: 0,
          intro: 'On the table is a clear box with a small stack, a fan for wind, a smoke stick and a heater for the lid. Let’s watch a plume behave.',
          steps: [
            {
              do: 'Light the smoke stick at the stack, fan on low',
              see: 'The smoke rises a little, then bends over and drifts downwind, widening into a cone as it goes.',
            },
            {
              do: 'Turn the fan up to double the wind',
              see: 'The smoke bends over sooner and the cone looks thinner and paler. The same smoke is spread through twice as much air.',
            },
            {
              do: 'Predict the concentration',
              ask: 'The wind speed doubled, but the same amount of smoke comes out each second. What happens to the concentration downwind?',
              replies: ['It drops to about half', 'It doubles', 'It stays the same'],
              right: 0,
              why: 'Concentration is emission rate divided by the air that carries it. Double the wind, double the air per second, so about half the concentration. In the plume formula, u is in the denominator.',
            },
            {
              do: 'Warm a lid above the box and let cool air sit below it',
              see: 'Smoke rises, hits the invisible warm layer and spreads flat underneath it. The lower box fills with smoke.',
            },
            {
              do: 'Explain what happened',
              ask: 'Why does an inversion make ground-level pollution worse?',
              replies: ['The warm layer caps the mixing, so the smoke has nowhere to go but sideways', 'The lid destroys the pollutants', 'Warm air pulls the smoke downward'],
              right: 0,
              why: 'Under an inversion, air above the cool layer is too warm to rise into. The pollution can’t mix upward, so it piles up near the ground until the lid breaks.',
            },
            {
              do: 'Swap in the taller stack tube',
              see: 'The smoke leaves higher, travels farther before the cone reaches the table, and the reading at the table drops.',
            },
          ],
          record: 'In your own words: name two things that make a plume thinner downwind and one that makes it worse.',
          after: 'Taller stack, more wind, more mixing: good. An inversion lid: bad. That is most of plume meteorology.',
        },
      },
      {
        say: 'Now put numbers on it. The Gaussian plume model says the concentration is a bell-shaped curve across and down the plume.',
        board: {
          title: 'Ground-level centerline concentration',
          lines: [
            'C = Q ÷ (π · u · σy · σz) × exp(−H² ÷ (2σz²))',
            'Q: emission rate (g/s) · u: wind speed (m/s)',
            'σy, σz: plume spread sideways and up (m), from charts',
            'H: effective stack height (m) · C in g/m³; × 10⁶ for µg/m³',
          ],
        },
      },
      { say: 'The σ values grow with distance and instability, and charts give them by class. We will be handed them. Real work uses EPA’s AERMOD model.' },
      {
        solve: {
          title: 'Concentration downwind',
          prompt: 'A stack emits Q = 20 g/s. Wind is u = 4 m/s. At a spot downwind, σy = 50 m and σz = 25 m. The effective stack height H = 25 m. Find C in µg/m³ at ground level on the centerline.',
          answer: 772,
          tolerance: 5,
          unit: 'µg/m³',
          hints: [
            'First π · u · σy · σz = π × 4 × 50 × 25. Then Q divided by that.',
            'Q ÷ (π u σy σz) = 20 ÷ 15,708 = 0.001273 g/m³. The exp term is exp(−625 ÷ 1,250) = exp(−0.5) = 0.6065.',
          ],
          solution: 'π × 4 × 50 × 25 = 15,708. 20 ÷ 15,708 = 0.001273 g/m³. exp(−25² ÷ (2 × 25²)) = exp(−0.5) = 0.6065. C = 0.001273 × 0.6065 = 0.000772 g/m³ = 772 µg/m³.',
          after: 'If this were SO₂, 772 µg/m³ would be about four times the 196 µg/m³ one-hour standard you converted. That source would need controls.',
        },
      },
      {
        check: {
          ask: 'Everything else being equal, what does raising H (a taller or hotter stack) do to the ground-level concentration near the stack?',
          replies: ['Lowers it, because the exp term gets smaller', 'Raises it', 'Changes nothing'],
          right: 0,
          why: 'A larger H makes the exponent more negative, so exp(−H²/2σz²) is smaller. Tall stacks dilute pollution before it reaches the ground, though they send it farther away, so they are not a cure.',
        },
      },
      {
        check: {
          ask: 'Which situation produces the highest ground-level concentration from the same stack?',
          replies: ['Strong wind, a sunny day', 'Light wind and a strong inversion lid', 'Strong wind, cloudy'],
          right: 1,
          why: 'Low wind (small u) and trapped, poorly mixed air (small σ) both raise C. Strong wind and good mixing dilute the plume.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do wind speed, stability and stack height each change how much pollution reaches the ground?',
          look: ['wind', 'stability', 'dilute', 'height'],
          model: 'More wind spreads the same emission through more air, so concentration falls. Unstable mixing spreads the plume fast, while a stable inversion traps it. A taller stack puts the plume higher, so it spreads before it reaches the ground.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Emission rate comes from a mass balance (S burned becomes 2 × S as SO₂) or from published emission factors.',
      'Wind dilutes a plume, stability controls how fast it spreads, and an inversion traps it near the ground.',
      'The Gaussian formula: C = Q ÷ (π u σy σz) × exp(−H² ÷ 2σz²).',
      'Taller stacks lower the ground-level peak nearby, but they move the pollution rather than removing it.',
    ],
    words: [
      { term: 'emission factor', means: 'a published average amount of pollutant released per unit of fuel or activity' },
      { term: 'plume', means: 'the visible or invisible trail of pollution carried away from a stack' },
      { term: 'effective stack height', means: 'stack height plus the plume rise from buoyancy, H' },
      { term: 'stability class', means: 'a letter A to F describing how strongly the air mixes' },
      { term: 'inversion', means: 'a layer of warm air over cool air that blocks vertical mixing' },
      { term: 'Gaussian plume', means: 'a model where concentration follows a bell curve across a plume' },
    ],
    homework: {
      deed: 'Watch a real smoke plume for 10 minutes and sketch it',
      how: 'Find a chimney, factory stack or even a campfire. Watch the smoke for ten minutes. Sketch what the plume does: how fast it rises, which way it bends and how it widens. Note the wind and the sky. Then write two sentences guessing the stability class (unstable, neutral or stable) and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'enve302-3',
    title: 'Scrubbers, filters and catalytic converters',
    minutes: 14,
    goals: [
      'Match a pollutant to a control device that removes it',
      'Size a fabric filter and compute removal efficiencies',
      'Explain how a wet scrubber and a three-way catalytic converter work',
    ],
    steps: [
      {
        say: 'Dilution is not a solution if the amount is too large. Then we must catch the pollutant before it leaves. Today: the equipment that does.',
        board: {
          title: 'ENVE 302 · Lesson 3: Control equipment',
          lines: [
            'Particles: cyclone, baghouse, electrostatic precipitator',
            'Gases: wet scrubber, adsorber, oxidizer',
            'Engines: the catalytic converter',
            'Efficiency = (in − out) ÷ in',
          ],
        },
      },
      { say: 'The right device depends on what you are catching. A particle and a gas behave very differently, so the tools are different too.' },
      {
        say: 'Particles first. A cyclone spins gas so heavy particles hit the wall. A baghouse is a big filter. An ESP charges particles and pulls them to plates.',
        board: {
          title: 'Particle controls',
          lines: [
            'Cyclone: cheap, catches big particles (not fine ones)',
            'Baghouse: fabric filter, 99%+ even for fine dust',
            'Electrostatic precipitator: charged plates, 99%+',
            'Wet scrubber (venturi): water droplets catch dust',
          ],
        },
      },
      { say: 'An ESP runs a high-voltage wire past grounded plates. Particles pick up charge, stick to a plate, and a rapper shakes them loose.' },
      { say: 'A baghouse is a filter. Dust builds a cake on the cloth, and a pulse of air knocks it off into a hopper. The cake does most of the catching.' },
      {
        say: 'Sizing a baghouse comes down to one ratio: how much gas goes through each square foot of cloth, called the air-to-cloth ratio.',
        board: {
          title: 'Sizing a baghouse',
          lines: [
            'Cloth area = gas flow ÷ air-to-cloth ratio',
            'Q in acfm (actual cubic feet per minute)',
            'A/C in ft/min; pulse-jet bags often run 2–8, by dust type',
            'Example: 30,000 acfm ÷ 5 ft/min = 6,000 ft²',
          ],
        },
      },
      {
        solve: {
          title: 'How much cloth?',
          prompt: 'A pulse-jet baghouse must handle 45,000 acfm of exhaust at an air-to-cloth ratio of 5 ft/min. How many square feet of fabric are needed?',
          answer: 9000,
          unit: 'ft²',
          hints: [
            'Area = Q ÷ (A/C ratio).',
            '45,000 ÷ 5.',
          ],
          solution: 'Area = flow ÷ air-to-cloth = 45,000 acfm ÷ 5 ft/min = 9,000 ft² of cloth. A higher ratio would use less cloth but wear it faster.',
          after: 'That is a lot of fabric, spread over hundreds of bags standing in rows.',
        },
      },
      {
        check: {
          ask: 'A cyclone removes 70% of dust, then a baghouse removes 99% of what remains. What is the total removal?',
          replies: ['69.3%', '85%', '99.7%', '169%'],
          right: 2,
          why: 'After the cyclone 30% is left. The baghouse takes out 99% of it, so 0.30 × 0.01 = 0.3% escapes. Total removal is 99.7%. Efficiencies in series are never just added.',
        },
      },
      { say: 'Other gases are caught by adsorption, sticking to a surface. Activated carbon holds solvent vapors in its pores, much as a kitchen filter holds odors.' },
      { say: 'Or you burn them. A thermal oxidizer heats vapors to destroy them, and a catalyst lets that happen at a lower temperature and uses less fuel.' },
      {
        say: 'Gases need chemistry. The workhorse is the wet scrubber: gas rises through a tower of plastic rings while water trickles down and takes the pollutant.',
      },
      {
        say: 'To scrub sulfur dioxide at power plants, the water carries limestone. SO₂ reacts with it and turns into gypsum, the stuff in drywall.',
        board: {
          title: 'Flue gas desulfurization (FGD)',
          lines: [
            'SO₂ + CaCO₃ + ½ O₂ + 2 H₂O → CaSO₄·2H₂O + CO₂',
            'Molar masses: SO₂ 64 · CaCO₃ 100',
            '1 mol limestone per mol SO₂ removed',
            'Typical removal: 90–98%',
          ],
        },
      },
      {
        lab: {
          title: 'A small scrubber',
          at: 2,
          intro: 'Kwame has a small packed column, a fan and a dish of vinegar for the gas. The vinegar is our stand-in for an acid pollutant.',
          steps: [
            {
              do: 'Blow air over the vinegar and up the dry column',
              see: 'The sharp smell of vinegar comes out of the top. A strip of pH paper held at the outlet turns red.',
            },
            {
              do: 'Start plain water trickling down the packing and blow again',
              see: 'The smell at the top drops to a faint trace. The pH paper at the outlet barely changes. The water in the bottom tray now tests acidic.',
            },
            {
              do: 'Explain where the vinegar went',
              ask: 'Where did most of the vinegar vapor go?',
              replies: ['It dissolved into the water as it passed', 'It was destroyed by the packing', 'It sank to the bottom as a solid'],
              right: 0,
              why: 'Acid gas dissolves in the water trickling over the packing. That is absorption. The pollutant moves from the gas into the liquid, not into nothing.',
            },
            {
              do: 'Switch the water to baking soda solution and blow again',
              see: 'The smell is gone. The bottom tray fizzes faintly as the baking soda reacts with the acid and gives off carbon dioxide.',
            },
            {
              do: 'Compare the two runs',
              ask: 'Why does a base in the liquid scrub an acid gas better than plain water?',
              replies: ['It reacts with the dissolved acid, so the liquid can keep absorbing more', 'It makes the gas heavier', 'It cools the gas'],
              right: 0,
              why: 'The base neutralizes the acid as it dissolves, keeping the liquid ready to take up more. That is why FGD towers use limestone slurry rather than plain water.',
            },
            {
              do: 'Pull smoke through the fabric filter sleeve',
              see: 'Clean air comes out. A dark dust cake builds on the cloth, and the fan starts to strain. A burst of air cleans the sleeve and the airflow recovers.',
            },
          ],
          record: 'In your own words: why does the fan strain harder as the dust cake builds, and what fixes it?',
          after: 'Absorb it, neutralize it, filter it, clean the filter. That is most of what a stack’s control train does.',
        },
      },
      {
        solve: {
          title: 'Limestone for a scrubber',
          prompt: 'A scrubber removes 95% of 2,000 kg/h of SO₂. The reaction uses 1 mol of CaCO₃ (100 g/mol) per mol of SO₂ (64 g/mol). How many kg/h of limestone does it need at exactly 1:1?',
          answer: 2969,
          tolerance: 10,
          unit: 'kg/h',
          hints: [
            'SO₂ removed = 0.95 × 2,000 kg/h. Then use the mass ratio 100 ÷ 64.',
            '1,900 kg/h × 100 ÷ 64.',
          ],
          solution: 'SO₂ removed = 0.95 × 2,000 = 1,900 kg/h. Limestone = 1,900 × (100 ÷ 64) = 2,969 kg/h. Plants add a bit more than this to stay safely on the right side of 1:1.',
          after: 'Almost three tonnes an hour of limestone, and a similar amount of gypsum comes out.',
        },
      },
      {
        say: 'A car carries a small chemical plant. A three-way converter has platinum, palladium and rhodium on a ceramic honeycomb, and cleans three pollutants.',
        board: {
          title: 'Three-way catalytic converter',
          lines: [
            'CO → CO₂ (oxidized)',
            'Unburned fuel (HC) → CO₂ + H₂O (oxidized)',
            'NOx → N₂ (reduced)',
            'Needs: warm (about 250 °C+), air-fuel ratio near 14.7:1',
          ],
        },
      },
      { say: 'An exhaust oxygen sensor tells the engine computer to hold the mixture at the balanced point. Too rich or too lean and the converter works poorly.' },
      {
        say: 'Diesels burn lean, so they add a urea solution, diesel exhaust fluid. Over a catalyst it turns NOx into nitrogen and water. Power plants use ammonia.',
      },
      {
        check: {
          ask: 'A car’s check engine light shows a bad oxygen sensor, and soon after the converter works poorly. What is the most likely link?',
          replies: ['The sensor kept the air-fuel mixture off balance', 'The converter ran out of platinum', 'The tires were low on air'],
          right: 0,
          why: 'A three-way converter only cleans well when the mixture is near the balanced point, which the oxygen sensor helps hold. A bad sensor lets the mixture drift and the converter underperforms.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a wet scrubber with limestone better than plain water for removing SO₂, and what does the plant get at the end?',
          look: ['react', 'absorb', 'gypsum', 'acid'],
          model: 'SO₂ dissolves into the liquid as an acid. Limestone neutralizes it as it dissolves, so the liquid keeps absorbing more gas. The end product is gypsum, a solid that can be used in drywall.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Particles are caught by cyclones, baghouses, ESPs or wet scrubbers. Baghouse area = flow ÷ air-to-cloth ratio.',
      'Efficiencies in series multiply what escapes: 70% then 99% leaves 0.3%, so 99.7% removal.',
      'Wet scrubbers absorb gases into liquid. Limestone in the liquid turns SO₂ into gypsum.',
      'A three-way catalyst oxidizes CO and fuel and reduces NOx, but only near the right air-fuel ratio and temperature.',
    ],
    words: [
      { term: 'baghouse', means: 'a fabric filter that removes dust from exhaust gas' },
      { term: 'air-to-cloth ratio', means: 'gas flow per square foot of filter fabric, in ft/min' },
      { term: 'electrostatic precipitator', means: 'a device that charges particles and collects them on plates' },
      { term: 'absorption', means: 'a gas dissolving into a liquid, as in a wet scrubber' },
      { term: 'FGD', means: 'flue gas desulfurization, removing SO₂ from power plant exhaust' },
      { term: 'catalyst', means: 'a material that speeds a reaction without being used up' },
      { term: 'SCR', means: 'selective catalytic reduction, using ammonia or urea to turn NOx into nitrogen' },
    ],
    homework: {
      deed: 'Find the emissions equipment on one real source near you',
      how: 'Pick a power plant, factory or large boiler near you. Search for its air permit or its page on EPA’s Enforcement and Compliance History Online (ECHO). Note what pollutants it emits and what control equipment it lists. Write which device you would expect for each pollutant and why.',
      link: 'https://echo.epa.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'enve302-4',
    title: 'Indoor air, climate and a control plan',
    minutes: 14,
    goals: [
      'Name the main indoor air pollutants and how ventilation controls them',
      'Calculate air changes per hour and the CO₂ from burning a fuel',
      'Write a short control plan for a real source of pollution',
    ],
    steps: [
      {
        say: 'We spend about 90 percent of our time indoors, so indoor air matters as much as the city’s. Then we pull it together into a plan.',
        board: {
          title: 'ENVE 302 · Lesson 4: Indoor air and a plan',
          lines: [
            'Indoor pollutants and ventilation',
            'Radon: a gas that comes up from the ground',
            'Greenhouse gases and climate',
            'A control plan: source, goal, device, monitoring',
          ],
        },
      },
      {
        say: 'Indoors, pollution comes from what we do. Cooking, gas stoves, candles, cleaning sprays, paint, new furniture and sometimes the ground itself.',
        board: {
          title: 'Indoor sources',
          lines: [
            'Combustion: CO, NO₂, fine particles (stoves, heaters)',
            'VOCs and formaldehyde: paint, glue, new furniture',
            'Biological: mold, dust mites, pollen',
            'Radon: radioactive gas from soil and rock',
          ],
        },
      },
      { say: 'You cannot see most indoor pollutants, so measuring them is half the work. Cheap CO₂, particle and radon monitors now exist for any home.' },
      { say: 'The simplest control is ventilation: bring in outdoor air and push stale air out. We measure it in air changes per hour, ACH.' },
      {
        say: 'One air change means a room’s whole volume of air is replaced once. Homes often run near 0.5 ACH. Schools and offices are designed for more.',
        board: {
          title: 'Air changes per hour',
          lines: [
            'ACH = Q × 3,600 ÷ V  (Q in m³/s, V in m³)',
            'Or ACH = Q (m³/h) ÷ V (m³)',
            'Example: 0.1 m³/s into a 200 m³ room',
            '0.1 × 3,600 ÷ 200 = 1.8 ACH',
          ],
        },
      },
      {
        solve: {
          title: 'Ventilating a classroom',
          prompt: 'A classroom is 10 m × 8 m × 3 m. Its ventilation system brings in 0.2 m³/s of outdoor air. How many air changes per hour is that?',
          answer: 3,
          tolerance: 0.05,
          unit: 'ACH',
          hints: [
            'Room volume V = 10 × 8 × 3 = 240 m³.',
            'Flow per hour = 0.2 × 3,600 = 720 m³/h. Divide by the volume.',
          ],
          solution: 'V = 10 × 8 × 3 = 240 m³. Q = 0.2 m³/s × 3,600 = 720 m³/h. ACH = 720 ÷ 240 = 3.0.',
          after: 'Three air changes an hour is a healthy classroom number.',
        },
      },
      { say: 'People exhale CO₂, so it is a handy ventilation gauge. Outdoors it is about 420 ppm. Over 1,000 ppm indoors usually means a stuffy room.' },
      {
        check: {
          ask: 'A meeting room’s CO₂ climbs from 500 to 1,800 ppm with 12 people and the door shut. What is the most likely reason?',
          replies: ['Too little fresh air for that many people', 'The room has too much oxygen', 'The CO₂ sensor is cold'],
          right: 0,
          why: 'People add CO₂ at a steady rate, and fresh air dilutes it. When too little air comes in for the crowd, CO₂ builds up. It signals low ventilation, not a danger at that level.',
        },
      },
      { say: 'Radon is different. It is a radioactive gas made as uranium in rock and soil slowly decays. It seeps up through floor cracks into basements.' },
      { say: 'In the U.S., radon is a leading cause of lung cancer after smoking. Cloud chamber, next. Marguerite will show you what radon’s decay looks like.' },
      {
        lab: {
          title: 'Tracks in the cloud chamber',
          at: 1,
          intro: 'Come to the cloud chamber. Marguerite has it cooled and running. We’re going to watch radiation that people also breathe in their basements.',
          steps: [
            {
              do: 'Look into the chamber after a minute of cooling',
              see: 'Thin white trails appear and fade, like tiny jet contrails. Most are long and straight. Now and then a short, fat, bright one shoots out near the bottom.',
            },
            {
              do: 'Ask Marguerite about the fat tracks',
              ask: 'Marguerite says the short, fat tracks are alpha particles, the kind radon gives off. What does a short track say about them?',
              replies: ['They lose their energy in a short distance, leaving a dense trail', 'They are too weak to hurt anything', 'They travel as far as cosmic rays'],
              right: 0,
              why: 'Alpha particles are heavy and highly charged, so they stop within centimeters of air. They can’t pass skin, but a decay inside the lung dumps all its energy in a tiny spot.',
            },
            {
              do: 'Read a home radon test kit result',
              see: 'The lab report from a kit left in a basement for three days shows 5.2 picocuries per liter, pCi/L, of air.',
            },
            {
              do: 'Decide what the result means',
              ask: 'EPA’s action level for homes is 4 pCi/L. A second test confirms the basement at 5.2. What does EPA recommend?',
              replies: ['Fix the home to lower radon', 'Nothing, it’s natural', 'Move out immediately'],
              right: 0,
              why: 'EPA recommends fixing a home at or above 4 pCi/L (after a follow-up test confirms it) and says to consider it between 2 and 4. Radon is natural, but a known risk that is cheap to reduce.',
            },
            {
              do: 'Study the mitigation drawing',
              see: 'A pipe runs from beneath the basement slab up through the roof, with a small fan in it. It pulls soil gas from under the house and vents it above the roofline.',
            },
          ],
          record: 'In your own words: why is radon a problem indoors but rarely outdoors?',
          after: 'Outdoors, radon thins out in the open air. Indoors, it collects. A fan on a pipe is usually all the fix needs.',
        },
      },
      {
        say: 'Now climate. Burning a carbon fuel makes carbon dioxide, a greenhouse gas that traps heat. Methane and nitrous oxide are stronger per molecule.',
        board: {
          title: 'Greenhouse gases',
          lines: [
            'CO₂: burning fuel (gasoline ≈ 8.89 kg CO₂ per gallon)',
            'CH₄ methane: about 28–30 times CO₂ over 100 years',
            'N₂O: about 265–273 times CO₂ over 100 years',
            'CO₂e: everything expressed as CO₂-equivalent',
          ],
        },
      },
      {
        check: {
          ask: 'A car drives 12,000 miles a year at 25 miles per gallon. Using 8.89 kg CO₂ per gallon, about how much CO₂ does it emit?',
          replies: ['About 107 kg', 'About 4,270 kg', 'About 42,700 kg', 'About 53 kg'],
          right: 1,
          why: '12,000 ÷ 25 = 480 gallons. 480 × 8.89 = 4,267 kg, about 4.3 metric tons. Check the units: gallons times kg per gallon gives kg.',
        },
      },
      {
        say: 'A control plan puts it all on one page. You name the source, the pollutant, the goal, the device and how you will prove it works.',
        board: {
          title: 'The parts of a control plan',
          lines: [
            '1. Source and pollutant: what leaves, how much',
            '2. Goal: the limit or reduction to reach',
            '3. Control: prevent first, then capture, then treat',
            '4. Monitoring and records: how you prove it',
          ],
        },
      },
      { say: 'Real plans are tied to a permit. In the U.S., large sources get an operating permit listing limits, equipment, tests and the records to keep.' },
      { say: 'Prevent first. Swapping a solvent paint for a water-based one is usually cheaper than building a scrubber for the solvent.' },
      {
        code: {
          title: 'Write a short control plan',
          kind: 'write',
          prompt: 'A small furniture shop sprays solvent-based lacquer and vents the vapors outdoors. In four to six sentences, write a control plan: the pollutant, how to cut it, a device, and how to monitor it.',
          starter: 'We should do something about the fumes.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the pollutant (VOCs, solvent or vapors)', uses: 'VOC|solvent|vapou?r|fumes' },
            { name: 'Prevents or substitutes first', uses: 'water-based|low-VOC|switch|substitut|replace|less solvent' },
            { name: 'Names a control device or capture method', uses: 'carbon|adsorb|oxidiz|booth|capture|filter|scrubber' },
            { name: 'Says how it will be monitored', uses: 'monitor|measure|test|record|log|inspect' },
            { name: 'Long enough to be useful (45 words)', words: [45, 160] },
          ],
          hints: [
            'Start with prevention: what could the shop switch to, so less solvent is emitted in the first place?',
            'Then name a way to capture what remains, such as a spray booth with activated carbon, and say what you would measure or record.',
          ],
          solution: 'The shop emits solvent vapors, a type of VOC, whenever it sprays lacquer. The first step is to switch to a water-based or low-VOC finish so less solvent is released at all. The spraying should happen in a booth that captures the air. Any remaining vapors go through an activated carbon adsorber before leaving the building. The shop should record how much finish it uses each month and have the carbon bed tested on a schedule. Those records prove the reduction to the permit authority.',
          review: 'Look for a named pollutant, a prevention step before a capture device, a specific device, and monitoring or records.',
          after: 'Prevent, capture, treat, and prove it. That is the order every good plan follows.',
        },
      },
      {
        note: {
          prompt: 'Write one pollutant, one source of it, one device that controls it and how you would know it works.',
          example: 'SO₂ from a coal boiler; a limestone scrubber; test the stack’s SO₂ with a continuous monitor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Indoor air problems come from combustion, VOCs, biology and radon. Ventilation, measured in ACH, is the first control.',
      'CO₂ is a ventilation gauge. Radon is a natural radioactive gas, and EPA’s action level is 4 pCi/L.',
      'Gasoline makes about 8.89 kg of CO₂ per gallon. Methane and nitrous oxide are stronger greenhouse gases per molecule.',
      'A control plan names source, goal, control and monitoring, and it prevents first, then captures, then treats.',
    ],
    words: [
      { term: 'ACH', means: 'air changes per hour: how many times a room’s air is replaced in an hour' },
      { term: 'VOC', means: 'volatile organic compound: a carbon vapor from solvents, paints and fuels' },
      { term: 'radon', means: 'a radioactive gas from decaying uranium in soil and rock' },
      { term: 'pCi/L', means: 'picocuries per liter, the unit of radon in air' },
      { term: 'CO₂e', means: 'carbon dioxide equivalent: greenhouse gases expressed in CO₂ terms' },
      { term: 'continuous monitor', means: 'an instrument that measures a stack’s emissions all the time' },
    ],
    homework: {
      deed: 'Check your home or dorm for three indoor air risks',
      how: 'Walk through your home or dorm. Note whether you have a working smoke and carbon monoxide alarm, whether the stove has a vent fan that goes outside, and whether the place has ever been tested for radon. Order or look up a radon test kit and note its price. Write three sentences on what you would improve first.',
      link: 'https://www.epa.gov/radon',
    },
  },
];

export const EXAM = [
  {
    ask: 'Nothing emits ozone directly, yet it builds up on hot sunny afternoons downwind of a city. How is ozone best described?',
    replies: ['A primary pollutant from tailpipes', 'A secondary pollutant formed from NOx and vapors in sunlight', 'A heavy metal', 'A natural gas only found indoors'],
    right: 1,
    why: 'Ozone forms in the air when sunlight drives reactions between nitrogen oxides and volatile organic compounds. Because it forms downwind, it is a secondary pollutant.',
  },
  {
    ask: 'A town’s air regularly breaks a national standard for ozone. What does the Clean Air Act require of its state?',
    replies: ['Nothing until it has broken the limit for a year', 'Closing all factories in the town', 'A plan, a State Implementation Plan, to get back under the standard', 'A new standard just for that town'],
    right: 2,
    why: 'An area over a standard is called nonattainment, and its state must write and carry out a State Implementation Plan to meet the standard.',
  },
  {
    ask: 'A coal boiler burns 20 tonnes of coal an hour containing 2% sulfur, all emitted as SO₂. What is the SO₂ emission rate?',
    replies: ['222 g/s', '111 g/s', '1,600 g/s', '0.8 g/s'],
    right: 0,
    why: 'Sulfur: 20 × 0.02 = 0.4 t/h. SO₂ is twice that: 0.8 t/h = 800,000 g/h, which divided by 3,600 s is 222 g/s. Forgetting the factor of 2 gives 111.',
  },
  {
    ask: 'Winds die down on a clear night and a warm layer settles over a valley. Why does ground-level pollution get worse?',
    replies: ['Warm air pulls pollution down', 'Pollutants are made faster at night', 'The plume gets taller', 'The inversion caps mixing and the wind carries less away'],
    right: 3,
    why: 'Low wind means less dilution, and a stable inversion layer blocks vertical mixing. Both raise the concentration near the ground.',
  },
  {
    ask: 'In the Gaussian plume formula, doubling the wind speed u while everything else stays the same will do what to ground-level concentration?',
    replies: ['Halve it', 'Double it', 'Leave it unchanged', 'Quadruple it'],
    right: 0,
    why: 'C is proportional to Q ÷ u. Twice the wind carries the same emission in twice the air, so the concentration is about half.',
  },
  {
    ask: 'A baghouse must handle 24,000 acfm with an air-to-cloth ratio of 4 ft/min. How much cloth does it need?',
    replies: ['96,000 ft²', '6 ft²', '600 ft²', '6,000 ft²'],
    right: 3,
    why: 'Area = flow ÷ air-to-cloth ratio = 24,000 ÷ 4 = 6,000 ft². Multiplying by the ratio would give 96,000, an enormous and wrong answer.',
  },
  {
    ask: 'Why do power plants spray limestone slurry into an SO₂ scrubber instead of plain water?',
    replies: ['Limestone cools the gas', 'The carbonate reacts with dissolved SO₂, so the liquid keeps absorbing', 'Water cannot touch gases', 'Limestone makes the exhaust invisible'],
    right: 1,
    why: 'The carbonate neutralizes the acid SO₂ forms in the liquid, keeping the liquid able to absorb more. The product, gypsum, can even be sold for drywall.',
  },
  {
    ask: 'A three-way catalytic converter on a gasoline car does which set of jobs?',
    replies: [
      'It oxidizes CO and unburned fuel and reduces NOx',
      'It filters soot and removes lead',
      'It adds ammonia and removes sulfur',
      'It cools exhaust and stores carbon',
    ],
    right: 0,
    why: 'It turns CO and hydrocarbons to CO₂ and water and NOx to nitrogen gas, all at once, as long as the engine keeps the air-fuel mixture near balance.',
  },
  {
    ask: 'A room is 5 m × 6 m × 3 m (90 m³) and gets 0.05 m³/s of outdoor air. How many air changes per hour is that?',
    replies: ['0.5 ACH', '1.0 ACH', '2.0 ACH', '3.6 ACH'],
    right: 2,
    why: '0.05 × 3,600 = 180 m³/h. 180 ÷ 90 = 2.0 ACH. Forgetting to convert seconds to hours gives a tiny number.',
  },
  {
    ask: 'A follow-up test confirms a home’s radon level at 6.5 pCi/L. What is the most reasonable next step?',
    replies: ['Ignore it, radon is natural', 'Install a sub-slab system with a fan to lower it', 'Seal the windows shut', 'Burn candles to purify the air'],
    right: 1,
    why: 'EPA recommends fixing at 4 pCi/L or above. A pipe and fan that draws soil gas from under the slab to above the roof is the standard fix.',
  },
];
