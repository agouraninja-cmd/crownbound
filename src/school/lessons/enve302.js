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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'enve302-5',
    title: 'Reading monitor data: averages and exceedances',
    minutes: 13,
    goals: [
      'Compare monitor readings with a standard using the right averaging time',
      'Work out an ozone design value from three years of data',
      'Turn a PM2.5 reading into an AQI number and spot a badly placed monitor',
    ],
    steps: [
      {
        say: 'Unit one gave you the six pollutants and their standards. Now you practice on the kind of data a real monitor sends every hour.',
        board: {
          title: 'ENVE 302 · Lesson 5: Reading monitor data',
          lines: [
            'Match the averaging time to the standard',
            'The ozone design value',
            'From µg/m³ to an AQI number',
            'Is the monitor telling the truth?',
          ],
        },
      },
      { say: 'A monitor logs a number every hour, sometimes every minute. A standard is rarely about one reading. It is about an average over a set window.' },
      {
        say: 'Here is the rule of thumb. Match the window. Short-term health effects get short windows. Long-term effects get yearly averages.',
        board: {
          title: 'Averaging times (check EPA for current values)',
          lines: [
            'SO₂: 1 hour · CO: 1 hour and 8 hours',
            'Ozone: 8-hour average',
            'PM2.5: 24 hours, and a yearly average',
            'Lead: 3-month rolling average',
          ],
        },
      },
      { say: 'The commonest beginner mistake is to see one bad hour and shout violation. One hour of smoke does not break a 24-hour standard by itself.' },
      {
        solve: {
          title: 'A 24-hour PM2.5 average',
          prompt: 'A monitor’s six four-hour PM2.5 averages for one day were 12, 18, 25, 40, 22 and 15 µg/m³. What is the 24-hour average? Compare it with the 35 µg/m³ standard.',
          answer: 22,
          tolerance: 0.2,
          unit: 'µg/m³',
          hints: [
            'Add the six numbers. Divide by six, because each block is the same length.',
            '12 + 18 + 25 + 40 + 22 + 15 = 132. Then 132 ÷ 6.',
          ],
          solution: '12 + 18 + 25 + 40 + 22 + 15 = 132. 132 ÷ 6 = 22 µg/m³. That is below 35, even though one block hit 40. The day does not exceed 35. (Even a day over 35 is not yet a violation: the standard is judged on each year’s 98th-percentile day, averaged over three years.)',
          after: 'One high block, a fine day. That is why the window matters.',
        },
      },
      {
        check: {
          ask: 'At 5 pm a monitor shows one hour of PM2.5 at 80 µg/m³, and the day’s other hours are low. Has the 24-hour standard of 35 been broken?',
          replies: ['Yes, 80 is over 35', 'Not from that alone: the 24-hour average decides it', 'Only if it happens on a weekend'],
          right: 1,
          why: 'The standard compares a 24-hour average with 35. Add the low hours in and the average may be far under 35. One high hour is worth noting, but it is not a violation by itself.',
        },
      },
      { say: 'So the habit is: find the standard’s window first, then average your data over that same window, and only then compare the two.' },
      {
        say: 'Ozone is the trickiest. The 8-hour standard is 70 ppb, but a town is judged by its design value, built from three years of the fourth-highest days.',
        board: {
          title: 'The ozone design value',
          lines: [
            'Each day: find the highest 8-hour average',
            'Each year: take the 4th-highest of those daily maxima',
            'Design value = average of three years’ 4th-highs',
            'EPA truncates to a whole ppb. Meets standard if 70 or less',
          ],
        },
      },
      { say: 'Why the fourth highest? It ignores a few freak days, like a wildfire, but still catches a place that has smog again and again.' },
      {
        check: {
          ask: 'A monitor’s highest daily 8-hour ozone readings this year were 79, 74, 72, 68 and 66 ppb. What is the 4th-highest, the number used for the year?',
          replies: ['79 ppb', '72 ppb', '68 ppb', '66 ppb'],
          right: 2,
          why: 'Count down the list: first 79, second 74, third 72, fourth 68. The year’s 4th-high is 68 ppb. People often grab the highest, which would wrongly overstate it.',
        },
      },
      {
        solve: {
          title: 'A design value',
          prompt: 'A county’s annual 4th-highest daily maximum 8-hour ozone values for three years were 74, 70 and 69 ppb. What is its design value in ppb? Does it meet the 70 ppb standard?',
          answer: 71,
          unit: 'ppb',
          hints: [
            'Average the three yearly numbers.',
            '74 + 70 + 69 = 213. Divide by 3.',
          ],
          solution: '(74 + 70 + 69) ÷ 3 = 213 ÷ 3 = 71 ppb. That is above 70, so the county does not meet the standard. It would be nonattainment.',
          after: 'Notice one clean year did not save it. The average of three years is what counts.',
        },
      },
      { say: 'A county can ask EPA to set aside days caused by something unusual, like wildfire smoke, with evidence. These are called exceptional events.' },
      {
        say: 'The AQI is a straight-line scale inside each band. The formula slides the reading between the band’s two ends. Use EPA’s table for real work.',
        board: {
          title: 'PM2.5 AQI bands (24-hour; check the current table)',
          lines: [
            '0 to 9.0 µg/m³  →  AQI 0 to 50',
            '9.1 to 35.4 µg/m³  →  AQI 51 to 100',
            '35.5 to 55.4 µg/m³  →  AQI 101 to 150',
            'I = (Ihi − Ilo) ÷ (Chi − Clo) × (C − Clo) + Ilo',
          ],
        },
      },
      {
        solve: {
          title: 'From PM2.5 to AQI',
          prompt: 'A 24-hour PM2.5 average is 28.0 µg/m³. Use the 9.1 to 35.4 band (AQI 51 to 100) to find the AQI, rounded to a whole number.',
          answer: 86,
          tolerance: 1,
          hints: [
            'C − Clo = 28.0 − 9.1. The band’s width is 35.4 − 9.1.',
            '(100 − 51) ÷ (35.4 − 9.1) = 1.863. Multiply by 18.9, then add 51.',
          ],
          solution: '(100 − 51) ÷ (35.4 − 9.1) = 49 ÷ 26.3 = 1.863. 1.863 × (28.0 − 9.1) = 35.2. Add Ilo: 35.2 + 51 = 86.2, which rounds to 86. That is moderate.',
          after: 'AQI 86 is yellow, moderate. You could now check any app’s number yourself.',
        },
      },
      { say: 'When several pollutants are measured, the day’s AQI is the highest of their separate AQIs. The pollutant that set it is the main pollutant.' },
      { say: 'Health agencies like the AQI because it puts a whole day’s air into one number and a color anyone can read.' },
      { say: 'The last skill is doubt. A bad number can come from a bad monitor or a bad spot. Always ask where the sensor stands before you trust it.' },
      {
        lab: {
          title: 'Same smoke, different places',
          at: 0,
          intro: 'Two particle counters sit on the table, one next to a smoldering incense stick and one at the far end. Let’s see what each tells you.',
          steps: [
            {
              do: 'Read the counter beside the incense',
              see: 'It reads about 250 µg/m³ and jumps around from second to second.',
            },
            {
              do: 'Read the counter at the far end',
              see: 'It reads about 25 µg/m³ and moves slowly. The smoke has spread and thinned before it gets there.',
            },
            {
              do: 'Ask which one measures the room’s air',
              ask: 'Which counter better shows what a person sitting in the middle of the room breathes?',
              replies: ['Neither alone: the middle needs its own reading', 'The one beside the smoke, because it is higher', 'Always the lowest one'],
              right: 0,
              why: 'Both are real, but each is near its own surroundings. The air in the middle is somewhere between. Real regulatory monitors follow siting rules so their readings mean something.',
            },
            {
              do: 'Average the near counter over ten minutes',
              see: 'The jumpy numbers settle to about 150 µg/m³. Averaging smooths out spikes, just like a standard’s window does.',
            },
          ],
          record: 'In your own words: name two reasons a single reading from a small sensor can mislead you.',
          after: 'A number means little until you know where, how long and with what sensor it was taken.',
        },
      },
      { say: 'That is why cheap sensors are good for spotting trends and warning you, while regulators use certified monitors for legal decisions.' },
      {
        explain: {
          ask: 'In your own words: why can’t you decide whether a standard is met by looking at one high reading?',
          look: ['average', 'window', 'hours', 'standard'],
          model: 'A standard compares an average over a set window, such as 24 hours or three years, with a limit. One high hour or one bad year may be offset by others, so you must average the right readings before you compare.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Always match the averaging time: 1 hour, 8 hours, 24 hours, a year, or three years for the ozone design value.',
      'Ozone’s design value is the average of three years’ 4th-highest daily maximum 8-hour values.',
      'AQI slides in a straight line inside each band: I = (Ihi − Ilo) ÷ (Chi − Clo) × (C − Clo) + Ilo.',
      'Before you trust a number, ask where the monitor stands and how long it averaged.',
    ],
    words: [
      { term: 'averaging time', means: 'the window of hours or years over which readings are averaged for a standard' },
      { term: 'exceedance', means: 'a reading or average above a limit' },
      { term: 'design value', means: 'the number used to decide whether an area meets a standard' },
      { term: 'AQI', means: 'Air Quality Index: a 0 to 500 scale for how unhealthy the air is' },
      { term: 'siting', means: 'where a monitor is placed, which strongly affects what it reads' },
    ],
    homework: {
      deed: 'Pull a week of real air data and find the 24-hour averages',
      how: '1. Go to AirNow.gov, open your area and find recent PM2.5 or ozone readings. 2. Copy seven days of daily values into a notebook or spreadsheet. 3. Find the highest day and the average of the week. 4. Write two sentences: did any day reach 101? Did one high day change the weekly average much? Save the page.',
      link: 'https://www.airnow.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'enve302-6',
    title: 'Emission estimates with controls and operating limits',
    minutes: 14,
    goals: [
      'Estimate emissions after a control device with the control-efficiency formula',
      'Convert hourly emissions to tons per year and compare them with a limit',
      'Calculate how many hours a source can run under a permit cap',
    ],
    steps: [
      {
        say: 'In lesson two you found what leaves a stack with no controls. Real plants install them, so today we count what is left, and what a permit allows.',
        board: {
          title: 'ENVE 302 · Lesson 6: Emissions with controls',
          lines: [
            'Emissions = activity × factor × (1 − control)',
            'Hourly to yearly: tons per year',
            'Operating-hour limits in a permit',
            'Checking removal at a scrubber',
          ],
        },
      },
      { say: 'The idea is simple. Start with what the source would emit uncontrolled. Then remove the share the control device catches.' },
      { say: 'You have met both halves already. Lesson two gave you the uncontrolled number from a mass balance. Now we add the device after it.' },
      {
        say: 'A scrubber that is 90 percent efficient catches nine tenths and lets one tenth go. The formula multiplies by the share that escapes.',
        board: {
          title: 'Emissions after control',
          lines: [
            'Uncontrolled: E0',
            'Control efficiency: η (90% = 0.90)',
            'Controlled: E = E0 × (1 − η)',
            'Example: 55.6 g/s with η = 0.90 → 5.56 g/s',
          ],
        },
      },
      { say: 'Control efficiency comes from the maker’s rating, and then from a stack test that proves it on the real plant. A permit often requires both.' },
      { say: 'The slip to avoid: a device that is 85 percent efficient leaves 15 percent, not 85. Say out loud which number you are holding.' },
      {
        check: {
          ask: 'A control device is rated 95 percent efficient. A source would send 400 kg/h of dust to the air with no control. What leaves with the control?',
          replies: ['380 kg/h', '20 kg/h', '5 kg/h', '95 kg/h'],
          right: 1,
          why: '400 × (1 − 0.95) = 400 × 0.05 = 20 kg/h. The 380 is what the device removes. A quick sanity check: removing most of it must leave only a little.',
        },
      },
      {
        solve: {
          title: 'SO₂ with a scrubber',
          prompt: 'A boiler burns 25 tonnes of coal an hour, 2% sulfur, all emitted as SO₂ before control. A scrubber removes 85%. What is the SO₂ rate leaving in g/s?',
          answer: 41.7,
          tolerance: 0.5,
          unit: 'g/s',
          hints: [
            'Uncontrolled SO₂ = 25 × 0.02 × 2 = 1 t/h. In g/s that is 1,000,000 ÷ 3,600.',
            'That is 277.8 g/s. Multiply by (1 − 0.85) = 0.15.',
          ],
          solution: 'Sulfur = 25 × 0.02 = 0.5 t/h; SO₂ = 1.0 t/h = 277.8 g/s. Leaving: 277.8 × 0.15 = 41.7 g/s.',
          after: 'Same method as lesson two, with one more multiplication. Always do uncontrolled first.',
        },
      },
      { say: 'An emissions inventory does this for every source and every pollutant, then adds them up. A plant may have dozens of small sources.' },
      {
        say: 'Permits are written per year, but plants think per hour. So you need to convert. A year has 8,760 hours and a ton is 2,000 pounds.',
        board: {
          title: 'Pounds per hour to tons per year',
          lines: [
            'tons/yr = lb/h × hours per year ÷ 2,000',
            'Full year: 8,760 hours',
            'Example: 8 lb/h × 8,760 ÷ 2,000 = 35.0 tons/yr',
            'In the U.S., 100 tons/yr is the usual major-source line',
          ],
        },
      },
      { say: 'A major source gets the full operating permit, a Title V permit, with more testing and reporting. The line is lower in some smoggy areas.' },
      {
        solve: {
          title: 'NOx in tons per year',
          prompt: 'A gas boiler is permitted at 0.1 lb of NOx per million Btu (MMBtu). It burns 80 MMBtu each hour all year, 8,760 hours. How many tons of NOx per year?',
          answer: 35,
          tolerance: 0.2,
          unit: 'tons/yr',
          hints: [
            'First the hourly rate: 0.1 lb/MMBtu × 80 MMBtu/h.',
            '8 lb/h × 8,760 h = 70,080 lb. Then divide by 2,000.',
          ],
          solution: '0.1 × 80 = 8 lb/h. 8 × 8,760 = 70,080 lb/yr. ÷ 2,000 = 35.04 tons/yr, below the 100-ton line.',
          after: 'Under 100, so it can avoid the big permit for NOx. Always check each pollutant on its own.',
        },
      },
      {
        check: {
          ask: 'A small engine emits 3 lb of a pollutant each hour and runs 5,000 hours in a year. How many tons per year is that?',
          replies: ['7.5 tons', '15,000 tons', '30 tons', '0.3 tons'],
          right: 0,
          why: '3 × 5,000 = 15,000 lb. Divide by 2,000 to get tons: 7.5. Skipping the division leaves you with pounds, not tons.',
        },
      },
      {
        say: 'Permits often cap hours instead of tons for small units. An emergency generator, for example, may be limited to a set number of hours a year.',
        board: {
          title: 'Working back from a cap',
          lines: [
            'Cap in tons × 2,000 = cap in pounds',
            'Hours allowed = cap in pounds ÷ lb per hour',
            'Compare with 8,760 hours in a year',
            'Plants keep a running total all year',
          ],
        },
      },
      {
        solve: {
          title: 'How many hours?',
          prompt: 'The same boiler emits 8 lb/h of NOx. A permit caps it at 30 tons per year. How many hours a year can it run?',
          answer: 7500,
          unit: 'hours',
          hints: [
            'Work backward. 30 tons is 30 × 2,000 pounds.',
            '60,000 lb ÷ 8 lb/h.',
          ],
          solution: '30 tons × 2,000 = 60,000 lb. 60,000 ÷ 8 lb/h = 7,500 hours. A full year is 8,760, so it must sit idle about 1,260 hours.',
          after: 'That is how a plant manager decides how many hours of boiler time are left in the year.',
        },
      },
      {
        say: 'Keep your units on the page. Write lb/h or g/s beside every number. Most mistakes in this work are unit mistakes, not hard math.',
        board: {
          title: 'Habits that prevent mistakes',
          lines: [
            'Write the unit beside every number',
            'Do uncontrolled first, then apply control',
            'Check that “after control” is smaller than “before”',
            'Check that tons per year is not bigger than 8,760 hours allows',
          ],
        },
      },
      { say: 'Calculations tell you what a device should do. A measurement tells you what it actually does. Time for a measurement at Kwame’s bench.' },
      {
        lab: {
          title: 'Checking scrubber removal',
          at: 2,
          intro: 'Kwame has the small packed scrubber column running with a test gas. We will read the gas before and after, and work out its removal.',
          steps: [
            {
              do: 'Read the inlet analyzer',
              see: 'The gas entering reads 400 ppm of the test acid gas.',
            },
            {
              do: 'Read the outlet analyzer',
              see: 'The gas leaving reads 40 ppm.',
            },
            {
              do: 'Work out the removal',
              ask: 'Removal is (inlet − outlet) ÷ inlet. What is it here?',
              replies: ['10 percent', '90 percent', '99 percent'],
              right: 1,
              why: '(400 − 40) ÷ 400 = 360 ÷ 400 = 0.90, or 90 percent. The 10 percent is what remains, not what was removed.',
            },
            {
              do: 'Cut the liquid flow in half',
              see: 'The outlet reading climbs to about 100 ppm. Less liquid means less surface to take the gas.',
            },
            {
              do: 'Decide what it means for the permit',
              ask: 'The permit needs 90 percent removal at all times. What does the new reading say?',
              replies: ['Still compliant, the column is fine', 'Out of compliance: removal is now 75 percent', 'You cannot tell without a new inlet reading'],
              right: 1,
              why: '(400 − 100) ÷ 400 = 75 percent. That is below 90, so a plant would have to fix it and report it. The inlet stayed the same, so no new inlet reading was needed.',
            },
          ],
          record: 'In your own words: how would you know a scrubber has stopped meeting its permit?',
          after: 'Measure in, measure out, and do the arithmetic. That is how compliance is shown.',
        },
      },
      {
        note: {
          prompt: 'Write the control formula in words, then write the one mistake people make with percentages.',
          example: 'Controlled = uncontrolled × (1 − efficiency). People use the efficiency instead of what is left.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Controlled emissions equal uncontrolled emissions times (1 − efficiency). The share left is what leaves.',
      'Pounds per hour become tons per year by multiplying by hours and dividing by 2,000.',
      'A permit cap in tons gives an hour limit: cap in pounds divided by the pounds per hour.',
      'Measure in and out to find removal efficiency, and keep your units written on every number.',
    ],
    words: [
      { term: 'control efficiency', means: 'the share of a pollutant a device removes, such as 90 percent' },
      { term: 'uncontrolled emissions', means: 'what a source would emit with no control device' },
      { term: 'major source', means: 'a source emitting enough, often 100 tons a year, to need the full operating permit' },
      { term: 'MMBtu', means: 'a million British thermal units, a common unit of fuel energy' },
      { term: 'operating limit', means: 'a cap in a permit on hours run, fuel used or tons emitted' },
    ],
    homework: {
      deed: 'Build a controlled-emissions and permit-cap calculator in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. Make input cells for uncontrolled lb/h, control efficiency (as a percent), hours per year and a cap in tons per year. 3. Write formulas for controlled lb/h, tons per year, and the hours allowed under the cap. 4. Test it with this lesson’s numbers: 8 lb/h gives 35.04 tons/yr at 8,760 hours, and a 30-ton cap allows 7,500 hours. 5. Try a 90 percent control on 80 lb/h and write the units beside every cell.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'enve302-7',
    title: 'Dispersion practice: what moves the number',
    minutes: 14,
    goals: [
      'Run the Gaussian plume formula by hand and check it for mistakes',
      'Say how changing stack height or emission rate changes ground-level air',
      'Estimate how much an emission must be cut to meet a standard',
    ],
    steps: [
      {
        say: 'Lesson two gave you the plume formula and one worked case. Today you push the formula hard and learn which knobs move the answer most.',
        board: {
          title: 'ENVE 302 · Lesson 7: Dispersion practice',
          lines: [
            'Hand calculation, step by step',
            'Sensitivity: stack height and emission rate',
            'Where the worst ground-level spot is',
            'Cutting emissions to meet a standard',
          ],
        },
      },
      {
        say: 'Here is the formula again. Do it in the same order every time, and write the units, and you will almost never get it wrong.',
        board: {
          title: 'Ground-level centerline concentration',
          lines: [
            'C = Q ÷ (π · u · σy · σz) × exp(−H² ÷ (2σz²))',
            '1. Bottom part: π × u × σy × σz',
            '2. Divide Q by it, in g/m³',
            '3. Multiply by exp(−H² ÷ 2σz²), then by 10⁶ for µg/m³',
          ],
        },
      },
      {
        say: 'A worked case. Q is 10 g/s, wind 2 m/s, σy is 30 m, σz is 15 m and H is 15 m. Bottom is π × 2 × 30 × 15 = 2,827.',
      },
      {
        say: 'Then 10 ÷ 2,827 is 0.003537 g/m³. The exponent is −225 ÷ 450 = −0.5, and exp(−0.5) is 0.6065. Multiply: 0.002145 g/m³, or 2,145 µg/m³.',
      },
      {
        solve: {
          title: 'Your turn: a ground-level number',
          prompt: 'Q = 50 g/s, wind u = 5 m/s, σy = 80 m, σz = 40 m, H = 60 m. Find the ground-level centerline concentration in µg/m³.',
          answer: 323,
          tolerance: 4,
          unit: 'µg/m³',
          hints: [
            'Bottom: π × 5 × 80 × 40 = 50,265. Then 50 ÷ 50,265.',
            '50 ÷ 50,265 = 0.0009947 g/m³. The exponent is −3,600 ÷ 3,200 = −1.125, so exp is about 0.325.',
          ],
          solution: 'π × 5 × 80 × 40 = 50,265. 50 ÷ 50,265 = 0.0009947 g/m³. exp(−60² ÷ (2 × 40²)) = exp(−1.125) = 0.3247. C = 0.0009947 × 0.3247 = 0.000323 g/m³ = 323 µg/m³.',
          after: 'Good. Notice the exponent term can never be more than one. If yours is, something is wrong.',
        },
      },
      { say: 'Write each step on its own line in a notebook or spreadsheet. A single long formula typed into a calculator hides mistakes.' },
      { say: 'Three checks catch most errors. The exponential must be between 0 and 1. The answer should be tiny in g/m³. And never forget the 10⁶ for micrograms.' },
      {
        check: {
          ask: 'You compute a ground-level concentration of 0.0004 and the problem asks for µg/m³. The 0.0004 came out in g/m³. What is the answer?',
          replies: ['0.0004 µg/m³', '400 µg/m³', '0.4 µg/m³', '4,000,000 µg/m³'],
          right: 1,
          why: 'One gram is a million micrograms. 0.0004 × 1,000,000 = 400 µg/m³. Forgetting this factor is the most common slip with this formula.',
        },
      },
      {
        say: 'Now sensitivity. Shorten the stack from 60 to 30 m. The exponent goes from −1.125 to −0.281, so the exp term jumps to 0.755.',
        board: {
          title: 'Stack height matters a lot',
          lines: [
            'H = 60 m: exp term 0.325, C = 323 µg/m³',
            'H = 30 m: exp term 0.755, C = 751 µg/m³',
            'Half the height: more than twice the ground level here',
            'Q is in the formula once: cut Q in half, C halves',
          ],
        },
      },
      {
        check: {
          ask: 'A plant lowers its stack from 60 m to 30 m but changes nothing else. About what happens to the ground-level peak at that distance?',
          replies: ['Stays the same', 'Falls by half', 'More than doubles', 'Falls to near zero'],
          right: 2,
          why: 'The exponential term rose from 0.325 to 0.755, so C went from 323 to 751 µg/m³, more than double. Stack height is one of the strongest levers, which is why the rules limit credit for tall stacks.',
        },
      },
      { say: 'Stability changes the σ values a lot. The same stack in a sunny, mixed afternoon and a calm, clear night gives very different numbers.' },
      { say: 'Where is the worst spot? Not at the stack. Near it the plume is still aloft. Far away it has spread thin. In between is a peak.' },
      { say: 'When σy and σz grow about together, the peak sits where σz is roughly 0.7 times H. A tall stack pushes the worst place farther away.' },
      {
        lab: {
          title: 'Three stacks in the box',
          at: 0,
          intro: 'The plume box has three stack tubes: short, medium and tall. The smoke and the fan stay the same. Let’s record the table reading.',
          steps: [
            {
              do: 'Run the short stack and read the table sensor',
              see: 'The sensor on the table, a short way downwind, reads high: about 180 on the box’s scale.',
            },
            {
              do: 'Run the medium stack',
              see: 'The reading drops to about 90. The plume is higher when it reaches the table.',
            },
            {
              do: 'Run the tall stack',
              see: 'The reading falls to about 30 at the same spot. The smoke passes overhead.',
            },
            {
              do: 'Move the sensor to the far end with the tall stack',
              ask: 'With the tall stack, the far sensor reads higher than the near one. What does that show?',
              replies: ['The worst spot moved downwind as the stack got taller', 'The tall stack makes more smoke', 'The sensor at the far end is broken'],
              right: 0,
              why: 'A taller stack lifts the plume, so ground-level air near it is cleaner, but the plume still comes down farther along. The tall stack moves the peak, and dilutes it, but does not remove anything.',
            },
          ],
          record: 'In your own words: why is a tall stack helpful, and why is it not a complete answer?',
          after: 'A tall stack dilutes and moves the problem. Control equipment removes it. Real plans usually need both.',
        },
      },
      { say: 'You can always trade a taller stack against cleaner exhaust. The regulations limit how much credit a stack gets, so dilution cannot replace controls.' },
      {
        say: 'Concentration is directly proportional to Q. That makes a standard easy to meet on paper: find the ratio and cut by that share.',
        board: {
          title: 'Cutting to meet a standard',
          lines: [
            'C is proportional to Q, so allowed Q = Q × (limit ÷ C)',
            'Example: C = 323, limit = 196.5',
            'Reduction = 1 − 196.5 ÷ 323 = 0.39, about 39%',
            'A real answer comes from a model such as AERMOD',
          ],
        },
      },
      {
        solve: {
          title: 'How much to cut?',
          prompt: 'A stack gives a ground-level SO₂ peak of 323 µg/m³, and the limit there is 196.5 µg/m³. Concentration is proportional to the emission rate. By what percent must the emission be cut?',
          answer: 39.2,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The allowed share of today’s emission is 196.5 ÷ 323.',
            '196.5 ÷ 323 = 0.608. Subtract from one, then multiply by 100.',
          ],
          solution: '196.5 ÷ 323 = 0.6084. The emission can be 60.8% of today’s, so the cut is 1 − 0.6084 = 0.3916, about 39.2%. A scrubber that is 40% or more efficient would do it.',
          after: 'In real life you would add a safety margin, since a model is only an estimate.',
        },
      },
      { say: 'A real model such as AERMOD runs hourly weather for a year or more, so the answer is the worst of thousands of hours, not one nice afternoon.' },
      { say: 'Your hand calculation is the sketch. It tells you the right size of answer and lets you catch a model run that went wrong.' },
      {
        note: {
          prompt: 'Write the three checks you run on a plume calculation before you trust its answer.',
          example: 'Exp term between 0 and 1; units in g/m³ converted to µg/m³; result about the right size.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Do the plume formula in the same order each time: the bottom, Q over it, the exponential, then ×10⁶ for µg/m³.',
      'The exponential cannot exceed one. If it does, or the units look off, recheck.',
      'Stack height is a strong lever: halving it more than doubled the ground-level peak in our case.',
      'Concentration is proportional to Q, so the cut needed is 1 − (limit ÷ current concentration).',
    ],
    words: [
      { term: 'sensitivity', means: 'how much an answer changes when one input is changed' },
      { term: 'centerline', means: 'the middle of the plume, where concentration is highest' },
      { term: 'proportional', means: 'rising and falling in step: double one and the other doubles' },
      { term: 'AERMOD', means: 'EPA’s computer model for how stack pollution spreads, used in permits' },
      { term: 'sanity check', means: 'a quick test of whether an answer is the right size and units' },
    ],
    homework: {
      deed: 'Build a plume calculator in a spreadsheet',
      how: '1. Open Excel or Google Sheets. 2. Put Q, u, σy, σz and H in five cells. 3. Write one formula: =Q/(PI()*u*σy*σz)*EXP(-H^2/(2*σz^2))*1000000 using your cell names. 4. Test it with Q 50, u 5, σy 80, σz 40, H 60 and check you get about 323. 5. Change H to 30 and note the new answer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'enve302-8',
    title: 'Sizing control equipment and proving it works',
    minutes: 14,
    goals: [
      'Correct a gas flow for temperature and size a baghouse from it',
      'Combine the efficiency of two devices in a row',
      'Name the gauge readings that show a control device is failing',
    ],
    steps: [
      {
        say: 'Sizing a device is arithmetic. Proving it works is the harder part, and a real engineer does both. Today you do both, starting with the sizing.',
        board: {
          title: 'ENVE 302 · Lesson 8: Sizing and proving',
          lines: [
            'Correcting gas flow for temperature',
            'Baghouse cloth area',
            'Two devices in series',
            'Gauges that show trouble',
          ],
        },
      },
      { say: 'Every device is sized on how much gas goes through it. So the first question is always: how much gas, and how hot is it?' },
      {
        say: 'Gas expands when it is hot. A fan’s flow in actual cubic feet a minute, acfm, is bigger than the same gas counted at standard conditions, scfm.',
        board: {
          title: 'acfm and scfm',
          lines: [
            'scfm: flow counted at standard conditions (68 °F)',
            'acfm: the real volume at the real temperature',
            'acfm = scfm × (460 + T°F) ÷ (460 + 68)',
            'Sizing uses actual flow: cloth sees the real gas',
          ],
        },
      },
      {
        solve: {
          title: 'From scfm to acfm',
          prompt: 'An exhaust flow is 20,000 scfm at standard conditions, but the gas actually leaves at 300 °F. What is the actual flow in acfm? Use acfm = scfm × (460 + 300) ÷ (460 + 68).',
          answer: 28788,
          tolerance: 50,
          unit: 'acfm',
          hints: [
            'The two temperatures in absolute units are 460 + 300 = 760 and 460 + 68 = 528.',
            '760 ÷ 528 = 1.439. Multiply by 20,000.',
          ],
          solution: '(460 + 300) ÷ (460 + 68) = 760 ÷ 528 = 1.439. 20,000 × 1.439 = 28,788 acfm. The hot gas takes up almost 44% more room.',
          after: 'If you had skipped this step the baghouse would be about 30% too small.',
        },
      },
      {
        solve: {
          title: 'Cloth area from the flow',
          prompt: 'A pulse-jet baghouse treats 28,800 acfm with an air-to-cloth ratio of 4 ft/min. How many square feet of cloth does it need?',
          answer: 7200,
          tolerance: 20,
          unit: 'ft²',
          hints: [
            'Area = flow ÷ air-to-cloth ratio, from lesson three.',
            '28,800 ÷ 4.',
          ],
          solution: 'Area = 28,800 acfm ÷ 4 ft/min = 7,200 ft². Always divide: more flow needs more cloth, and a gentler ratio needs more cloth too.',
          after: 'Real designers add a margin, because some bags are always offline for cleaning or replacement.',
        },
      },
      { say: 'The air-to-cloth ratio depends on the dust and how the bags are cleaned. Pulse-jet units can run a higher ratio than gentle shaker units.' },
      { say: 'Sometimes one device is not enough. A cheap cyclone takes out the big particles first, and a baghouse polishes the rest. They work in series.' },
      { say: 'The rough device goes first on purpose. It spares the finer, costlier one downstream from a heavy load of coarse dust.' },
      {
        say: 'Never add efficiencies. Multiply what gets through. If one lets 20 percent pass and the next lets 5 percent pass, 1 percent gets out.',
        board: {
          title: 'Devices in series',
          lines: [
            'Passing share = (1 − η1) × (1 − η2)',
            'Cyclone 80%, baghouse 95%',
            'Passing = 0.20 × 0.05 = 0.01',
            'Overall efficiency = 1 − 0.01 = 99%',
          ],
        },
      },
      {
        check: {
          ask: 'A scrubber removes 90 percent and a second device after it removes 50 percent of what is left. What is the overall removal?',
          replies: ['140 percent', '95 percent', '70 percent', '45 percent'],
          right: 1,
          why: 'Passing share is 0.10 × 0.50 = 0.05, so the overall removal is 95 percent. You can never add to more than 100, which is a quick way to spot the wrong ones.',
        },
      },
      {
        say: 'Catalysts are sized by how fast gas flows past them. Space velocity is flow divided by catalyst volume, in per hour. A manufacturer gives the number.',
        board: {
          title: 'Catalyst volume',
          lines: [
            'Space velocity = gas flow ÷ catalyst volume',
            'Volume = flow ÷ space velocity',
            'Example: 60,000 m³/h at 10,000 per hour',
            'Volume = 60,000 ÷ 10,000 = 6 m³',
          ],
        },
      },
      {
        check: {
          ask: 'A maker says its catalyst works at up to 12,000 per hour. Your exhaust flow is 36,000 m³/h. What is the smallest catalyst volume?',
          replies: ['0.33 m³', '3 m³', '12 m³', '432,000 m³'],
          right: 1,
          why: 'Volume = flow ÷ space velocity = 36,000 ÷ 12,000 = 3 m³. Multiplying would give nonsense, and dividing the other way would give a catalyst a third of what you need.',
        },
      },
      { say: 'Catalysts have a temperature window too. Too cool and they do little. Too hot and they can be damaged, so plants log the inlet temperature.' },
      { say: 'Now the proof. A device on paper is only a promise. Operators watch gauges every day, and the gauges say a lot before the stack test does.' },
      {
        lab: {
          title: 'Reading a baghouse’s gauges',
          at: 2,
          intro: 'Kwame’s small fabric filter has a pressure gauge across it and a dust counter at its outlet. Let’s run it and watch.',
          steps: [
            {
              do: 'Start with clean bags and read the pressure drop',
              see: 'The gauge across the filter reads about 2 inches of water. The outlet dust counter reads almost nothing.',
            },
            {
              do: 'Feed dusty air for ten minutes',
              see: 'The pressure drop climbs to 5 inches as a cake builds on the cloth. The outlet stays clean. The cake is helping.',
            },
            {
              do: 'Fire the cleaning pulse',
              see: 'The pressure drop falls to about 3 inches. The cake is knocked into the hopper.',
            },
            {
              do: 'Run many cleaning cycles and watch the gauge',
              ask: 'After many cleanings the pressure drop after a pulse keeps ending higher. What does that suggest?',
              replies: ['The bags are blinding with dust that will not clean off', 'The fan is too strong', 'The filter is becoming more efficient'],
              right: 0,
              why: 'A rising floor means fine dust is stuck deep in the cloth. Bags are wearing out or going damp. Operators plan to replace them.',
            },
            {
              do: 'Cut a pinhole in one bag and read the outlet counter',
              see: 'The outlet counter jumps and stays up, though the pressure gauge looks normal. A leak shows in the outlet dust, not the pressure.',
            },
          ],
          record: 'In your own words: which gauge would tell you the bags were clogged, and which a hole?',
          after: 'Pressure tells you about clogging. Outlet dust tells you about leaks. Good plants watch both.',
        },
      },
      { say: 'Back to the baghouse. A device that is sized right, cleaned on schedule and logged every shift is a device an inspector can trust.' },
      { say: 'Records matter as much as gauges. An inspector will ask for the log, so an operator writes down the readings every shift, with the date and initials.' },
      {
        explain: {
          ask: 'In your own words: how would you show an inspector that a control device is actually working, not just installed?',
          look: ['measure', 'inlet', 'outlet', 'records'],
          model: 'You measure it. Compare the pollutant going in with the pollutant coming out to show efficiency. Watch gauges such as pressure drop every day, and keep records so an inspector can see the device worked.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Size from actual flow: acfm = scfm × (460 + T°F) ÷ (460 + 68). Hot gas takes more room.',
      'Cloth area is flow divided by the air-to-cloth ratio. Catalyst volume is flow divided by space velocity.',
      'Devices in series multiply what gets through: 80% then 95% gives 99% overall.',
      'Gauges and records prove a device works: pressure drop shows clogging, and outlet readings show leaks.',
    ],
    words: [
      { term: 'acfm', means: 'actual cubic feet per minute: the gas flow at its real temperature' },
      { term: 'scfm', means: 'standard cubic feet per minute: the flow counted at standard conditions' },
      { term: 'pressure drop', means: 'the loss in gas pressure across a filter, a sign of how clogged it is' },
      { term: 'space velocity', means: 'gas flow divided by catalyst volume, in per hour' },
      { term: 'in series', means: 'one device after another, so the second sees what the first lets through' },
    ],
    homework: {
      deed: 'Check the filters that protect the air you breathe at home',
      how: '1. Find the furnace or air conditioner filter in your home or dorm, or ask the landlord where it is. 2. Read its size and its MERV rating on the frame. 3. Note when it was last changed. 4. Look at the filter against a light: is it gray with dust? 5. Write two sentences on whether it needs replacing and how you would know.',
      link: 'https://www.epa.gov/indoor-air-quality-iaq',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'enve302-9',
    title: 'A permit, a fuel log and the monthly check',
    minutes: 14,
    goals: [
      'Read the parts of an air permit and say what each one asks of the plant',
      'Keep a rolling 12-month emissions total and spot trouble early',
      'Report a number to a plant manager and handle a deviation honestly',
    ],
    steps: [
      {
        say: 'Units one and two taught the science. Now we follow a person doing the job. Meet Dana, an environmental technician at a bakery with a gas boiler.',
        board: {
          title: 'ENVE 302 · Lesson 9: Permit and monthly check',
          lines: [
            'What an air permit says',
            'The rolling 12-month total',
            'Keeping records people can trust',
            'Telling the plant manager',
          ],
        },
      },
      { say: 'Each month her manager asks one question: are we still inside the air permit? Dana’s answer must come from records, not from a guess.' },
      {
        say: 'An air permit is the plant’s rulebook. It lists what the plant may emit, how to prove it, and what to write down.',
        board: {
          title: 'What a permit says',
          lines: [
            'Emission limits: how much, in lb/h or tons per year',
            'Operating limits: hours, fuel, control device settings',
            'Monitoring: what is measured and how often',
            'Records and reports: what is kept and who gets it',
          ],
        },
      },
      { say: 'Dana’s permit says: no more than 40 tons of nitrogen oxides in any 12 months in a row. That is a rolling total, not a calendar-year total.' },
      {
        say: 'Each month she adds the newest month and drops the oldest. That way the plant is checked against the last twelve months, every month.',
        board: {
          title: 'The rolling 12-month total',
          lines: [
            'New total = old total + this month − the month that drops off',
            'One row a month: fuel burned, tons of NOx, rolling total',
            'In Excel or Sheets the total is a SUM of the last 12 rows',
            'Color the cell yellow past 90% of the cap',
          ],
        },
      },
      { say: 'She gets the fuel numbers from the plant’s gas meter, read on the first working day of each month and written in the log with the date.' },
      { say: 'The yellow warning matters. A cap can’t be fixed after the year is over. The time to act is when the total starts to climb.' },
      {
        solve: {
          title: 'Rolling the total forward',
          prompt: 'Dana’s rolling total is 39.1 tons of NOx. This month the plant emitted 3.6 tons, and the month that drops off was 2.9 tons. What is the new rolling 12-month total?',
          answer: 39.8,
          tolerance: 0.05,
          unit: 'tons',
          hints: [
            'Add this month’s tons to the old total.',
            '39.1 + 3.6 = 42.7. Then take away the month that dropped off.',
          ],
          solution: '39.1 + 3.6 − 2.9 = 39.8 tons. That is under the 40-ton cap, but only by 0.2 tons.',
          after: 'Under the cap, and it is a close one. Dana would turn that cell yellow and tell her manager.',
        },
      },
      {
        check: {
          ask: 'It is June. The permit sets a cap for any 12 months in a row. Which total does Dana compare with the cap?',
          replies: ['Only January to June of this year', 'The last 12 months, July of last year through June', 'Only last calendar year'],
          right: 1,
          why: 'A rolling cap looks at the most recent 12 months, whatever the calendar says. Using only this calendar year would hide a problem that began late last year.',
        },
      },
      {
        solve: {
          title: 'How much room is left?',
          prompt: 'The rolling total is 39.8 tons and the cap is 40. Next month the month dropping off was 3.0 tons. How many tons can the plant emit next month and stay at the cap?',
          answer: 3.2,
          tolerance: 0.05,
          unit: 'tons',
          hints: [
            'Room now is 40 − 39.8. Next month the dropped month frees more room.',
            '0.2 + 3.0 = 3.2 tons.',
          ],
          solution: 'Room now = 40 − 39.8 = 0.2 tons. Dropping the 3.0-ton month frees 3.0 more. So next month’s limit is 0.2 + 3.0 = 3.2 tons.',
          after: 'If the plant normally emits 3.5 tons that month, it is heading for a deviation. That is worth knowing now.',
        },
      },
      { say: 'Where do the monthly tons come from? Fuel meter readings times the permit’s emission factor, or the latest stack test. The permit says which.' },
      {
        say: 'If the total goes over, that is a deviation from the permit. Having one can mean a fix or a fine. Hiding one can be far worse.',
        board: {
          title: 'If the number goes over',
          lines: [
            'Tell your supervisor the same day',
            'Find the cause: fuel, hours, a failed control',
            'Report to the agency by the permit’s deadline',
            'Fix it and write down the fix',
          ],
        },
      },
      { say: 'Dana never works alone on a violation. The plant manager decides how to respond, and the environmental manager or the state agency may be called.' },
      { say: 'Records are legal documents. In the U.S., permit records are usually kept five years, and a false entry is a serious offense. Never nudge a number.' },
      {
        check: {
          ask: 'Dana finds she mistyped last month’s fuel reading, so the total looked too low. What does she do?',
          replies: ['Quietly overwrite it', 'Leave it, since nobody noticed', 'Correct it, note the date and reason, and tell her supervisor', 'Delete the month'],
          right: 2,
          why: 'A record may be corrected, but openly: the fix, the date and the reason are written down, and the supervisor knows. Quiet changes look like falsifying records.',
        },
      },
      { say: 'Now the message. Dana’s manager reads fast and decides fast. Lead with the number, then the limit, then what she recommends.' },
      {
        code: {
          title: 'Write the email to the plant manager',
          kind: 'write',
          prompt: 'Dana’s rolling total is 39.8 tons against a 40-ton cap, and next month usually runs high. In 3 to 5 sentences, write the email to the plant manager: the number, the cap and what you recommend.',
          starter: 'Hi, just a heads up about the boiler.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'States the rolling total, 39.8', uses: '39\\.8' },
            { name: 'States the 40-ton cap', uses: '\\b40\\b' },
            { name: 'Says it is a rolling 12-month total', uses: 'rolling|12 months|twelve months', flags: 'i' },
            { name: 'Recommends an action', uses: 'recommend|suggest|propose', flags: 'i' },
            { name: 'Long enough to be useful (35 words)', words: [35, 130] },
          ],
          hints: [
            'Open with the number and the cap: where the plant stands today.',
            'Then say what you would do about it and when you will check again.',
          ],
          solution: 'Hi Sam, our rolling 12-month NOx total for the boiler is 39.8 tons, just under the 40-ton cap in our permit. Next month usually runs high, so we could pass the cap. I recommend we shift some baking to the electric ovens or trim boiler hours, and I will recheck the total each week. Please tell me by Friday which option you prefer.',
          review: 'Look for the number first, the cap, a clear recommendation and a time to decide. No blame, no jargon.',
          after: 'Number, limit, recommendation, deadline. A manager can act on that in thirty seconds.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write what “rolling 12-month total” means and why a plant checks it every month.',
          example: 'It is the sum of the last twelve months, updated each month, so a problem shows up early.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A permit lists emission limits, operating limits, monitoring, and the records and reports the plant must keep.',
      'A rolling 12-month total adds the newest month and drops the oldest, so the plant is checked every month.',
      'A deviation is reported honestly and promptly. Records are corrected openly, never quietly changed.',
      'A good report leads with the number, the limit, and a clear recommendation.',
    ],
    words: [
      { term: 'permit', means: 'the legal document listing what a plant may emit and what it must record' },
      { term: 'rolling total', means: 'a total of the most recent period, such as 12 months, updated each month' },
      { term: 'deviation', means: 'a time the plant did not meet a permit condition' },
      { term: 'recordkeeping', means: 'the logs and files a permit requires a plant to keep' },
      { term: 'cap', means: 'a ceiling on total emissions or hours over a period' },
    ],
    homework: {
      deed: 'Build a rolling 12-month tracker for a bill you pay',
      how: '1. Open Excel or Google Sheets. 2. Enter your last 13 months of electric kWh or gas therms from your bills or utility account. 3. Add a column that sums the most recent 12 rows with a SUM formula. 4. Add a note: what would you do if the total passed a number you set as a cap? 5. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'enve302-10',
    title: 'A neighbor’s complaint: the site visit',
    minutes: 14,
    goals: [
      'Plan and run a fair site visit for a dust or odor complaint',
      'Work out which way the wind carries a plume and how fast it arrives',
      'Write a factual field note and suggest low-cost controls',
    ],
    steps: [
      {
        say: 'A call comes in to a county air office. Ms. Okoye says dust and a sharp smell drift from a gravel yard near her house. Let’s do this visit.',
        board: {
          title: 'ENVE 302 · Lesson 10: The site visit',
          lines: [
            'Before the visit: weather and wind',
            'On site: what to see, record and photograph',
            'Controls that cost little',
            'The field note: facts only',
          ],
        },
      },
      { say: 'Ms. Okoye is not a villain and neither is the yard. Treat both with respect, and say plainly what you will do and when.' },
      { say: 'Nobody has a number yet. The job is to gather facts fairly, for the neighbor and for the business, and let the facts speak.' },
      {
        say: 'Before leaving the office, collect what you can. The call itself, the weather, and what the site’s permit says.',
        board: {
          title: 'Before the visit',
          lines: [
            'The complaint in her own words, with date and time',
            'Wind direction and speed, and recent rain',
            'The site’s permit or dust plan, if it has one',
            'Camera, notebook, hard hat and safety shoes',
          ],
        },
      },
      { say: 'Wind direction is named for where the wind comes from. A northwest wind comes from the northwest and blows toward the southeast.' },
      { say: 'People mix this up all the time, so say it out loud: “from” names where it starts, and the dust goes to the opposite side.' },
      {
        say: 'Turn it around with a simple rule. Add or subtract 180 degrees from the direction the wind comes from to get where it blows to.',
        board: {
          title: 'From and toward',
          lines: [
            'Wind from the north (0°) blows toward the south (180°)',
            'Wind from 315° (northwest) blows toward 135° (southeast)',
            'Toward = from ± 180°',
            'Wind vanes point into the wind',
          ],
        },
      },
      {
        solve: {
          title: 'Which way is it blowing?',
          prompt: 'The wind is from 315 degrees (northwest). The yard’s dust is carried toward what compass bearing, in degrees? (Toward = from ± 180°, kept between 0 and 360.)',
          answer: 135,
          unit: 'degrees',
          hints: [
            'Subtract 180 from 315.',
            '315 − 180 = 135.',
          ],
          solution: '315 − 180 = 135 degrees, which is southeast. Dust leaves the yard heading southeast, so houses to the southeast would see it.',
          after: 'Southeast. Any house in that corner is downwind. A house to the northwest is upwind and gets nothing.',
        },
      },
      {
        check: {
          ask: 'Ms. Okoye smells the odor at 6 a.m., after a calm, clear night. Which weather fits an odor that travels far and stays strong?',
          replies: ['A strong afternoon wind', 'Calm air under a night inversion', 'Heavy rain'],
          right: 1,
          why: 'Calm air under an inversion, from lesson two, keeps pollutants from mixing upward or spreading far, so odors stay strong near the ground. Rain and strong wind dilute or wash them out.',
        },
      },
      {
        say: 'Now on site. Walk the fence line. Photograph the source and the dust from the neighbor’s side too, and let every photo show the time.',
        board: {
          title: 'On site',
          lines: [
            'Photos with the time shown, from several places',
            'Where dust rises, how high, how far it drifts',
            'Wind seen on a flag or vane, and a handheld reading',
            'Controls in use: water truck, covers, speed signs',
          ],
        },
      },
      { say: 'Visible emissions have their own method. A trained, certified observer reads a plume’s opacity by eye. Don’t guess at it without that training.' },
      {
        solve: {
          title: 'How long to arrive?',
          prompt: 'The house is 450 meters downwind of the dust source, and the wind blows at 3 m/s toward it. How many minutes does it take air leaving the yard to reach the house?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            'Time = distance ÷ speed, in seconds.',
            '450 ÷ 3 = 150 seconds. Divide by 60.',
          ],
          solution: '450 m ÷ 3 m/s = 150 s. 150 ÷ 60 = 2.5 minutes. Dust seen at the fence line reaches the house in a couple of minutes.',
          after: 'So if she reports dust at 2:30, look at what the yard was doing at 2:27.',
        },
      },
      { say: 'Write the note on the spot or in the car right after. Memory fades fast, and a note made the same hour is trusted far more.' },
      { say: 'A single visit shows one afternoon. If the complaint repeats, a second visit on a different day, and the site’s own records, give a fuller picture.' },
      { say: 'Dust has cheap fixes. Water the haul road, cover the piles, slow the trucks, pave the busiest stretch. The best controls are often the plain ones.' },
      {
        lab: {
          title: 'Which house is downwind?',
          at: 0,
          intro: 'On the table is a model yard with two small houses, a weather vane, a small fan for wind and a smoke stick. Let’s work out who gets the dust.',
          steps: [
            {
              do: 'Read the vane',
              see: 'The vane points toward the northwest. The cup anemometer spins steadily, about 3 m/s.',
            },
            {
              do: 'Work out the direction of the dust',
              ask: 'The vane points northwest. Which way does smoke from the yard blow?',
              replies: ['Toward the southeast', 'Toward the northwest', 'Toward the northeast'],
              right: 0,
              why: 'A vane points into the wind, so the wind comes from the northwest. The smoke blows the opposite way, toward the southeast.',
            },
            {
              do: 'Light the smoke stick in the yard',
              see: 'Smoke bends over and drifts southeast, passing over the model house in that corner.',
            },
            {
              do: 'Swing the fan to the opposite side',
              see: 'The vane turns to point southeast, and the smoke now drifts toward the other model house.',
            },
            {
              do: 'Decide who is affected',
              ask: 'Ms. Okoye’s house is northwest of the yard. Under which wind does her house get the yard’s dust?',
              replies: ['A wind from the southeast', 'A wind from the northwest', 'Any wind'],
              right: 0,
              why: 'Her house is northwest of the yard, so air must travel from the yard toward the northwest. That is a wind from the southeast. A northwest wind carries dust away from her.',
            },
          ],
          record: 'In your own words: why do you need the wind direction on the day of a complaint?',
          after: 'Wind is the link between a source and a complaint. Without it you only have a guess.',
        },
      },
      {
        check: {
          ask: 'A field note says: “The yard is obviously the cause. They are lying about their controls.” What is wrong with it?',
          replies: ['It is too short', 'It states conclusions and blame instead of what was seen and measured', 'It does not name a person'],
          right: 1,
          why: 'A field note may be read by the neighbor, the business, a manager or a judge. It should hold times, observations and measurements. Conclusions come later, with evidence.',
        },
      },
      {
        code: {
          title: 'Write the field note',
          kind: 'write',
          prompt: 'You visited at 2:15 pm. Wind was from the northwest at about 3 m/s, the day was dry, dust rose from the haul road, and houses lie southeast of the yard. In 4 to 6 sentences, write your field note.',
          starter: 'Went to the yard. It was dusty.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Gives a time', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Gives the wind', uses: 'wind', flags: 'i' },
            { name: 'Names a compass direction', uses: 'northwest|southeast', flags: 'i' },
            { name: 'Mentions photos taken', uses: 'photo|picture', flags: 'i' },
            { name: 'Sticks to facts: no blame words', lacks: 'obviously|definitely|their fault|lying|guilty', flags: 'i' },
            { name: 'Long enough to be useful (40 words)', words: [40, 140] },
          ],
          hints: [
            'Start with the time, place and weather, the way a log would.',
            'Then say what you saw and photographed, and one next step. Leave out opinions about who is at fault.',
          ],
          solution: 'At 2:15 pm I visited the gravel yard on Mill Road. The wind was from the northwest at about 3 m/s, and the day was dry. I saw dust rising from the haul road and drifting southeast toward the houses. I took six photographs, each with the time shown. The yard had one water truck, parked and not in use. I recommend a follow-up visit on a windy day and a check of the dust plan.',
          review: 'Look for time, weather, observations and photos, with no blame or guesses about causes.',
          after: 'That note would hold up in front of anyone. Facts first, conclusions later.',
        },
      },
      {
        note: {
          prompt: 'Write the four things you would bring or record on a complaint visit, and one thing you would never write in a field note.',
          example: 'Camera, notebook, wind reading, the permit. Never write “obviously their fault.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Wind direction names where the wind comes from. Dust blows toward that direction ± 180°.',
      'Time to arrive is distance divided by wind speed, so a complaint’s time points to what the source was doing earlier.',
      'A site visit records time, weather, photos and measurements. A field note keeps to facts, not blame.',
      'Cheap controls such as water, covers, slower trucks and paving often fix a dust problem.',
    ],
    words: [
      { term: 'fugitive dust', means: 'dust from open piles and roads rather than from a stack' },
      { term: 'downwind', means: 'in the direction the wind is blowing toward' },
      { term: 'opacity', means: 'how much a plume blocks light, read by a certified observer' },
      { term: 'field note', means: 'a dated, factual record kept during a site visit' },
      { term: 'haul road', means: 'the road trucks use to move material around a site' },
    ],
    homework: {
      deed: 'Do a 20-minute air check of one place near you and write it up',
      how: '1. Pick a safe public spot such as a street, park or parking lot. 2. Record the time, the sky, the wind direction (watch a flag or leaves) and the AQI from AirNow. 3. List any visible dust, smoke or smells, and where they come from. 4. Take two photos with the time shown. 5. Write a four-sentence field note with facts only.',
      link: 'https://www.airnow.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'enve302-11',
    title: 'Stuffy classrooms: an indoor air assessment',
    minutes: 14,
    goals: [
      'Plan a CO₂ study of a room and read its results fairly',
      'Estimate fresh air per person from a CO₂ level that has leveled off',
      'Report what you found and what to ask the building staff to check',
    ],
    steps: [
      {
        say: 'A principal asks for help. Her classrooms feel stuffy and students look sleepy after lunch. She wants to know whether the rooms get enough fresh air.',
        board: {
          title: 'ENVE 302 · Lesson 11: Indoor air assessment',
          lines: [
            'The tools: a CO₂ logger and the ventilation standard',
            'From CO₂ to fresh air per person',
            'What the numbers do and do not say',
            'What to tell the principal',
          ],
        },
      },
      { say: 'She doesn’t need a lecture. She needs a plain answer and a short list of things to ask the building crew to do.' },
      {
        say: 'Your tools are small. A CO₂ logger, a thermometer and humidity sensor, and the building’s ventilation drawings if the school has them.',
        board: {
          title: 'The tools of the job',
          lines: [
            'CO₂ logger: a reading every minute for a school day',
            'Temperature and humidity sensor',
            'HVAC drawings: where outdoor air comes in',
            'ASHRAE Standard 62.1: required ventilation rates',
          ],
        },
      },
      { say: 'ASHRAE is the engineers’ society that writes ventilation standard 62.1. It lists air per person and per floor area. Use the current edition.' },
      { say: 'Place the logger where students sit, at breathing height and away from vents, doors and windows. Write down where it stood.' },
      { say: 'Measure for a whole school day. One reading misleads, because CO₂ builds slowly and a door opening changes it. A day of data shows the pattern.' },
      {
        say: 'People breathe out CO₂ at a steady rate, and fresh air dilutes it. When it levels off, the rise above outdoor air tells you the fresh air per person.',
        board: {
          title: 'From CO₂ to fresh air per person',
          lines: [
            'Q = G ÷ (C_in − C_out) with C as a fraction (ppm × 10⁻⁶)',
            'G: CO₂ a seated person makes, about 0.0052 L/s',
            'Q: fresh air per person in L/s',
            '1 L/s = 2.12 cubic feet per minute (cfm)',
          ],
        },
      },
      { say: 'This works only when the CO₂ has leveled off, after a couple of hours with the same people and the same air flow. Don’t use it on a rising line.' },
      { say: 'G of 0.0052 is for a seated adult. Children make less, so for a class of kids this estimate runs a bit high. Treat it as a rough guide.' },
      {
        solve: {
          title: 'Fresh air from a CO₂ rise',
          prompt: 'A class’s CO₂ has leveled off 800 ppm above outdoors. Use Q = G ÷ (C_in − C_out), with G = 0.0052 L/s and the difference as 800 × 10⁻⁶. What is the fresh air per person in L/s?',
          answer: 6.5,
          tolerance: 0.1,
          unit: 'L/s per person',
          hints: [
            '800 ppm is 0.0008 as a fraction.',
            '0.0052 ÷ 0.0008.',
          ],
          solution: '800 × 10⁻⁶ = 0.0008. Q = 0.0052 ÷ 0.0008 = 6.5 L/s per person. In cfm that is 6.5 × 2.12 = 13.8.',
          after: 'About 14 cfm. Now compare with what the standard asks for.',
        },
      },
      {
        check: {
          ask: 'Why must you wait for the CO₂ level to flatten out before using this formula?',
          replies: ['The sensor warms up slowly', 'While it is still rising, the room has not reached a balance of CO₂ made and CO₂ removed', 'Flat lines are easier to read'],
          right: 1,
          why: 'The formula assumes CO₂ added by people equals CO₂ carried out by fresh air. On a rising line the room is still catching up, so the rise says little about ventilation.',
        },
      },
      {
        solve: {
          title: 'In cubic feet per minute',
          prompt: 'A crowded room levels off 1,200 ppm above outdoors. Fresh air per person is 0.0052 ÷ 0.0012 L/s. Convert to cfm using 1 L/s = 2.12 cfm. What is it, to one decimal place?',
          answer: 9.2,
          tolerance: 0.15,
          unit: 'cfm per person',
          hints: [
            '0.0052 ÷ 0.0012 = 4.33 L/s.',
            '4.33 × 2.12.',
          ],
          solution: '0.0052 ÷ 0.0012 = 4.33 L/s per person. 4.33 × 2.12 = 9.2 cfm per person.',
          after: 'About 9 cfm is on the low side for a classroom. Guidelines run roughly 10 to 15 cfm per person, so check the current standard.',
        },
      },
      { say: 'A CO₂ reading is a clue, not a poison alarm. At classroom levels it is not dangerous itself, but it shows low ventilation, and others may build too.' },
      {
        check: {
          ask: 'The principal asks: “Are my classrooms unsafe?” The CO₂ peaks at 2,000 ppm. Which reply is fairest?',
          replies: ['Yes, evacuate now', 'No, CO₂ never matters', 'The data point to low ventilation. Here are steps for the building staff to check'],
          right: 2,
          why: 'High CO₂ means little fresh air per person, which is worth fixing, but it is not a toxic emergency. Say what the data show, say what it does not, and give next steps.',
        },
      },
      { say: 'Also write down how many people were in the room. A full room and an empty room tell different stories with the same fan.' },
      {
        say: 'You are not the HVAC technician. You report numbers and options. A licensed technician changes the equipment, and the school decides what to do.',
        board: {
          title: 'What the building staff can check',
          lines: [
            'Is the outdoor-air damper open and working?',
            'Are the filters clean and the right size?',
            'Are fans running during school hours?',
            'Can windows be opened when the weather allows?',
          ],
        },
      },
      {
        lab: {
          title: 'A classroom in a box',
          at: 0,
          intro: 'A clear box stands in for a classroom. A steady CO₂ source plays the students, a small fan brings outdoor air in, and a logger reads the box.',
          steps: [
            {
              do: 'Read the logger before the source starts',
              see: 'The box reads about 450 ppm, near the outdoor level.',
            },
            {
              do: 'Switch on the CO₂ source with the fan low',
              see: 'The reading climbs for about twenty minutes, then flattens near 1,900 ppm.',
            },
            {
              do: 'Work out the rise',
              ask: 'The line has leveled at 1,900 ppm and outdoor air is 450 ppm. What rise do you use in the formula?',
              replies: ['1,450 ppm', '1,900 ppm', '450 ppm'],
              right: 0,
              why: 'The formula uses the rise above outdoors: 1,900 − 450 = 1,450 ppm. Using 1,900 would make the room look better ventilated than it is.',
            },
            {
              do: 'Turn the fan to high',
              see: 'The reading falls and levels near 1,000 ppm. More outdoor air arrives each second.',
            },
            {
              do: 'Read the meaning',
              ask: 'The level settled lower after the fan went up. What does that show?',
              replies: ['More fresh air per person', 'The students left', 'The logger is broken'],
              right: 0,
              why: 'The source made CO₂ at the same rate, so the only change was more outdoor air carrying it out. A lower level means more fresh air per person.',
            },
          ],
          record: 'In your own words: how does the CO₂ level tell you about ventilation?',
          after: 'Same source, more fresh air, lower reading. That is the whole method in a box.',
        },
      },
      {
        say: 'Last, the report. The principal reads the first lines and maybe nothing else, so put the answer there, in plain words.',
        board: {
          title: 'The report to the principal',
          lines: [
            'Bottom line first: low ventilation, or fine',
            'Numbers: peak CO₂, hours above 1,000 ppm',
            'What it means and what it does not',
            'What to ask facilities to check next',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the first two sentences of your report to the principal about a room that peaks at 2,000 ppm.',
          example: 'Room 12 gets too little fresh air when full. CO₂ stayed above 1,000 ppm for four hours.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Log CO₂ for a full school day. A single reading misleads.',
      'When CO₂ levels off, Q = 0.0052 ÷ (rise as a fraction) gives fresh air per person in L/s. Multiply by 2.12 for cfm.',
      'CO₂ is a clue about ventilation, not a poison at these levels. Say what the data show and do not show.',
      'Report numbers and options. Licensed staff change the equipment.',
    ],
    words: [
      { term: 'ASHRAE 62.1', means: 'the engineering standard that sets ventilation rates for buildings' },
      { term: 'HVAC', means: 'heating, ventilation and air conditioning: a building’s air system' },
      { term: 'outdoor-air damper', means: 'an adjustable flap that lets outdoor air into a building’s system' },
      { term: 'cfm', means: 'cubic feet per minute, a common unit of air flow in buildings' },
      { term: 'steady state', means: 'a balance where nothing is still rising or falling' },
    ],
    homework: {
      deed: 'Check the air in one room you use and write a half-page report',
      how: '1. Pick one room where people stay for hours, such as your bedroom or a study space. 2. Note its size, windows, vents, and whether a fan or filter runs. 3. If you can borrow or already own a CO₂ monitor, log it for a day. If not, write down when the room feels stuffy and what is happening then. 4. Write a half-page report: the bottom line, what you saw, and two things to try.',
      link: 'https://www.epa.gov/indoor-air-quality-iaq',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'enve302-12',
    title: 'A greenhouse gas count for a small business',
    minutes: 14,
    goals: [
      'Sort a business’s fuel and electricity use into Scope 1 and Scope 2',
      'Turn bills into tons of CO₂ using emission factors',
      'Write a short summary that names the biggest source and one next step',
    ],
    steps: [
      {
        say: 'Priya runs a small landscaping and delivery business: three trucks, one heated shop. A customer wants its carbon footprint, and she needs your help.',
        board: {
          title: 'ENVE 302 · Lesson 12: A greenhouse gas count',
          lines: [
            'Scope 1 and Scope 2',
            'Activity data from bills',
            'Emission factors',
            'Finding the biggest slice and telling the owner',
          ],
        },
      },
      { say: 'Start by agreeing on the year to count and the sites to include. Priya picks last year and the one shop.' },
      { say: 'Companies ask their suppliers for this number more and more. A clear, honest count wins trust, even when it is imperfect.' },
      {
        say: 'The standard way to count is the Greenhouse Gas Protocol. It sorts emissions into scopes by who made them, so nobody counts twice.',
        board: {
          title: 'The three scopes',
          lines: [
            'Scope 1: fuel your own equipment burns',
            'Scope 2: electricity you buy',
            'Scope 3: everything else, such as suppliers and commuting',
            'Small businesses usually start with Scopes 1 and 2',
          ],
        },
      },
      { say: 'Scopes 1 and 2 are on your own bills, so they are easy to find. Scope 3 is large and hard to measure, so be honest about leaving it out.' },
      {
        say: 'The recipe is always the same: multiply an amount of fuel or power you used by an emission factor, the kilograms of CO₂ per unit.',
        board: {
          title: 'Activity × factor',
          lines: [
            'Activity data: gallons, therms or kWh from bills',
            'Emission factor: kg CO₂ per gallon, therm or kWh',
            'Emissions = activity × factor',
            'Factors: EPA Emission Factors Hub, and eGRID for power',
          ],
        },
      },
      {
        say: 'Here are the factors we will use. Real ones change a little each year, and electricity varies a lot by region, so look yours up for real work.',
        board: {
          title: 'Factors for practice',
          lines: [
            'Gasoline: 8.89 kg CO₂ per gallon',
            'Natural gas: about 5.3 kg CO₂ per therm',
            'Electricity: 0.4 kg CO₂ per kWh (varies by grid)',
            'Divide kg by 1,000 for metric tons',
          ],
        },
      },
      { say: 'Priya’s bills give: 8,000 therms of natural gas for the shop, 1,500 gallons of gasoline for the trucks, and 90,000 kilowatt-hours of electricity.' },
      {
        solve: {
          title: 'Scope 1 in metric tons',
          prompt: 'Scope 1 is the shop’s gas (8,000 therms × 5.306 kg) plus the trucks’ gasoline (1,500 gal × 8.89 kg). What is the Scope 1 total in metric tons of CO₂?',
          answer: 55.8,
          tolerance: 0.2,
          unit: 'metric tons',
          hints: [
            'Gas: 8,000 × 5.306. Gasoline: 1,500 × 8.89. Both come out in kg.',
            '42,448 + 13,335 = 55,783 kg. Divide by 1,000.',
          ],
          solution: 'Gas: 8,000 × 5.306 = 42,448 kg. Gasoline: 1,500 × 8.89 = 13,335 kg. Together 55,783 kg = 55.8 metric tons of CO₂.',
          after: 'That is Scope 1: fuel Priya’s own equipment burns.',
        },
      },
      {
        check: {
          ask: 'Priya’s 90,000 kWh of electricity comes from the power company. Which scope does it belong to?',
          replies: ['Scope 1, because she pays the bill', 'Scope 2, purchased electricity', 'Scope 3, because it is far away'],
          right: 1,
          why: 'Scope 2 is purchased electricity, heat or steam. The power plant’s smokestack is not hers, but she causes its output by buying the power.',
        },
      },
      {
        solve: {
          title: 'The whole count',
          prompt: 'Add Scope 2 (90,000 kWh × 0.4 kg) to the Scope 1 total of 55,783 kg. What is the total in metric tons of CO₂?',
          answer: 91.8,
          tolerance: 0.2,
          unit: 'metric tons',
          hints: [
            'Electricity: 90,000 × 0.4 gives kg.',
            '36,000 + 55,783 = 91,783 kg. Divide by 1,000.',
          ],
          solution: 'Electricity: 90,000 × 0.4 = 36,000 kg. Total: 55,783 + 36,000 = 91,783 kg = 91.8 metric tons of CO₂.',
          after: 'About 92 tons for the year. Now which part of it is biggest?',
        },
      },
      {
        say: 'Always look at shares, because that tells the owner where to work. Gas heat is 42.4 tons, electricity 36.0 and gasoline 13.3.',
        board: {
          title: 'Where the tons come from',
          lines: [
            'Natural gas: 42.4 t, about 46%',
            'Electricity: 36.0 t, about 39%',
            'Gasoline: 13.3 t, about 15%',
            'Total: 91.8 t of CO₂',
          ],
        },
      },
      { say: 'Keep every bill and the factor you used. Next year you can repeat the count the same way and see whether anything changed.' },
      { say: 'We counted CO₂ only. For a business that mostly burns fuel, CO₂ is nearly all of it. Say plainly that other gases were left out.' },
      {
        check: {
          ask: 'The customer asks for “your carbon footprint.” Which answer is the most honest and useful?',
          replies: ['A single round number with no details', 'The total, with the year, the scopes counted and the factors used', 'Zero, because the business plants trees'],
          right: 1,
          why: 'A number means more when it states what it covers: the year, Scopes 1 and 2, and the factors. That lets the customer compare it fairly and check it.',
        },
      },
      { say: 'Now the summary for the owner. Lead with the total, name the biggest slice, and offer one next step that attacks it.' },
      {
        code: {
          title: 'Write the summary for the owner',
          kind: 'write',
          prompt: 'Priya found 91.8 metric tons of CO₂: natural gas 42.4, electricity 36.0, gasoline 13.3. In 4 to 6 sentences, write the summary for the owner: the total, the biggest source and one next step.',
          starter: 'Our emissions are pretty big.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States the total, 91.8', uses: '91\\.8' },
            { name: 'Names the biggest source (natural gas or heating)', uses: 'natural gas|heating|heat', flags: 'i' },
            { name: 'Uses scope language', uses: 'scope', flags: 'i' },
            { name: 'Suggests a next step', uses: 'recommend|suggest|next step|propose', flags: 'i' },
            { name: 'Long enough to be useful (45 words)', words: [45, 150] },
          ],
          hints: [
            'Start with the total and what it covers: Scope 1 and Scope 2 for the year.',
            'Then name the biggest slice and one thing to do about it. Say what you left out.',
          ],
          solution: 'Our CO₂ for the year was 91.8 metric tons, counting Scope 1 fuel and Scope 2 electricity. Natural gas for heating was the biggest source at 42.4 tons, about 46 percent. Electricity added 36.0 tons and the trucks’ gasoline 13.3 tons. We left out Scope 3, such as suppliers and commuting. As a next step I recommend a quote for shop insulation and better heating controls, since that attacks the largest slice. We can repeat this count every year to see progress.',
          review: 'Look for the total, the biggest source by name, what was left out, and one concrete next step.',
          after: 'Total, biggest slice, what is missing and one action. An owner can use that.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the three scopes and one example of each.',
          example: 'Scope 1: truck gasoline. Scope 2: purchased electricity. Scope 3: suppliers’ emissions.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Scope 1 is fuel you burn, Scope 2 is electricity you buy, and Scope 3 is everything else in the chain.',
      'Emissions equal activity (gallons, therms, kWh) times an emission factor, then divide kg by 1,000 for metric tons.',
      'Shares show where to work: the biggest slice first.',
      'Report the year, the scopes and the factors with any footprint number.',
    ],
    words: [
      { term: 'Scope 1', means: 'greenhouse gas emissions from fuel your own equipment burns' },
      { term: 'Scope 2', means: 'emissions from the electricity, heat or steam you buy' },
      { term: 'Scope 3', means: 'all other emissions in your supply chain and use of products' },
      { term: 'emission factor', means: 'kilograms of CO₂ per unit of fuel or power used' },
      { term: 'footprint', means: 'the total greenhouse gas emissions of a person or business' },
    ],
    homework: {
      deed: 'Count the CO₂ from one month of your own household energy',
      how: '1. Find one month’s electric bill (kWh) and, if you have gas, the gas bill (therms). Add gasoline gallons if you drive. 2. Multiply by 0.4 kg per kWh, 5.3 kg per therm and 8.89 kg per gallon. 3. Add them up and divide by 1,000 for tons. 4. Write which slice is biggest and one change you could make.',
      link: 'https://www.epa.gov/climateleadership/ghg-emission-factors-hub',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'enve302-13',
    title: 'Project: plan your home air audit',
    minutes: 13,
    goals: [
      'Turn a vague worry about air into one question you can answer in a week',
      'Choose free tools and a safe measuring plan, with a baseline',
      'Write a project plan someone else could follow',
    ],
    steps: [
      {
        say: 'For four lessons you will carry one real project from idea to something you can show. It is a one-week air audit of your own room or home.',
        board: {
          title: 'ENVE 302 · Lesson 13: Plan your air audit',
          lines: [
            'A question you can answer',
            'Free tools and a measuring plan',
            'Safety first',
            'Write the plan down',
          ],
        },
      },
      { say: 'An audit asks a question, collects honest data, tests one change and reports plainly. A technician does the same, at a bigger scale.' },
      {
        say: 'Here is the road map. Today you plan. Next you collect a week of data. Then you test one fix. Last you finish and show it.',
        board: {
          title: 'The project in four steps',
          lines: [
            '13: Plan it: question, tools, safety, baseline',
            '14: Do it: a week of honest logging',
            '15: Check it: test one change, compare',
            '16: Finish it: report, résumé line, interview story',
          ],
        },
      },
      { say: 'Start with a question you can answer. “Is my air good?” is too big. “When is my bedroom stuffy, and does ten minutes of open window help?” works.' },
      {
        say: 'A good project question is small enough to finish and clear enough that you will know when you have the answer.',
        board: {
          title: 'A good project question',
          lines: [
            'Specific: one room, one week',
            'Measurable: a number, a count or a score',
            'Doable: free tools, ten minutes a day',
            'Safe: nothing you should not touch',
          ],
        },
      },
      { say: 'Use what is free. AirNow gives outdoor air quality. A notebook or spreadsheet holds your log. A CO₂ monitor helps, and some libraries lend them.' },
      {
        say: 'Here is a plan that works for almost anyone. If you have no monitor, a simple 1-to-5 stuffiness score still gives you a real record.',
        board: {
          title: 'Your measuring plan',
          lines: [
            'Outdoors: AQI morning and evening from AirNow',
            'Indoors: CO₂ if you have a monitor; else a stuffiness score 1–5',
            'Sources: cooking, candles, cleaning, windows open',
            'Notes: who was home, the weather, anything odd',
          ],
        },
      },
      { say: 'Write down the room you will study and how big it is. Size matters, because the same smoke fills a small room faster than a large one.' },
      { say: 'Take a baseline first. That is how things look before you change anything. Without one, a later improvement is only a story.' },
      {
        solve: {
          title: 'How big is your room?',
          prompt: 'A bedroom is 3.6 m wide, 4.2 m long and 2.5 m high. What is its volume in cubic meters, to one decimal place?',
          answer: 37.8,
          tolerance: 0.1,
          unit: 'm³',
          hints: [
            'Volume is width × length × height.',
            '3.6 × 4.2 = 15.12. Multiply by 2.5.',
          ],
          solution: '3.6 × 4.2 × 2.5 = 37.8 m³. You will need this to turn any air flow into air changes per hour.',
          after: 'Measure your own room the same way, with a tape measure.',
        },
      },
      {
        check: {
          ask: 'Which of these is a safe step in your air audit?',
          replies: ['Opening the furnace to inspect it', 'Pressing the test button on your smoke and CO alarms', 'Switching off an alarm that chirps while you work'],
          right: 1,
          why: 'Testing an alarm with its button is safe and useful. Never take apart a heater or gas appliance, and never disable an alarm. Those jobs belong to qualified people.',
        },
      },
      {
        solve: {
          title: 'Air changes from a fan',
          prompt: 'A window fan moves 0.05 m³/s of outdoor air through that 37.8 m³ room. How many air changes per hour is that? Use ACH = Q × 3,600 ÷ V and give one decimal place.',
          answer: 4.8,
          tolerance: 0.1,
          unit: 'ACH',
          hints: [
            'Flow per hour = 0.05 × 3,600.',
            '180 ÷ 37.8.',
          ],
          solution: '0.05 × 3,600 = 180 m³/h. 180 ÷ 37.8 = 4.76, about 4.8 air changes per hour.',
          after: 'That is a lot of fresh air, and a good number to compare with your room’s everyday level.',
        },
      },
      { say: 'Safety is part of the plan. You may look, log and open a window. You may not open appliances, touch gas lines or switch off alarms.' },
      { say: 'You should also tell the people you live with. A roommate who knows what the monitor is for will not move it or unplug it.' },
      { say: 'If you ever smell gas or an alarm sounds, leave the building and call 911 or your gas company from outside. No project is worth that risk.' },
      {
        say: 'Pick the one change you will test in lesson fifteen now. It keeps the project from drifting. Choose a safe, cheap one.',
        board: {
          title: 'One change to test',
          lines: [
            'Run the range hood while you cook',
            'Open a window for ten minutes (AQI Good or Moderate only)',
            'Clean or replace a filter',
            'Pick one, and write it in your plan',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a one-week project?',
          replies: ['Is the air bad?', 'Does running the range hood while I cook lower the particle reading in my kitchen?', 'How do I fix the air in my whole city?'],
          right: 1,
          why: 'The second question names one room, one change and a number to watch. The first is too vague to answer and the third is far too big for a week.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, write your project plan: your question, the room, what you will log for a week, and the one change you will test.',
          starter: 'I want to look at the air.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States a question you want to answer', uses: '\\?|whether|question', flags: 'i' },
            { name: 'Names a room or place', uses: 'room|kitchen|bedroom|apartment|dorm|home', flags: 'i' },
            { name: 'Says it runs for a week', uses: 'week|7 days|seven days', flags: 'i' },
            { name: 'Says what will be logged', uses: 'AirNow|AQI|CO₂|CO2|log|notebook|spreadsheet', flags: 'i' },
            { name: 'Names one change to test', uses: 'change|test|try', flags: 'i' },
            { name: 'Long enough to follow (45 words)', words: [45, 150] },
          ],
          hints: [
            'Begin with the question, then the room. Someone who has never seen your home should still understand it.',
            'Then list what you will write down each day and the one change you will test after the baseline.',
          ],
          solution: 'My question is whether running the range hood while I cook lowers the particle readings in my kitchen. I will log the kitchen for one week, twice a day. Each morning and evening I will record the outdoor AQI from AirNow and notes about cooking and open windows. I will also write a stuffiness score from 1 to 5. After three days of baseline, I will test one change, the range hood, and compare. I will touch no appliance except the fan switch.',
          review: 'Look for one clear question, a named room, a week of logging, tools and one safe change.',
          after: 'That plan is something you can actually do. Tomorrow starts the real work.',
        },
      },
      {
        note: {
          prompt: 'Write your own project question in one sentence, and the safety rule you will not break.',
          example: 'Does opening my window for ten minutes lower the stuffiness in my bedroom? I will not touch any appliance.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A good project question is specific, measurable, doable and safe: one room, one week, one change.',
      'Use free tools: AirNow for outdoor air, a notebook or spreadsheet, a CO₂ monitor if you can borrow one.',
      'Take a baseline before you change anything, and put safety in the plan: never touch appliances or alarms.',
      'Write the plan so a stranger could follow it.',
    ],
    words: [
      { term: 'baseline', means: 'how things look before you change anything, for comparing later' },
      { term: 'audit', means: 'a careful, written check of how something is, against a purpose' },
      { term: 'log', means: 'a dated record of readings and notes' },
      { term: 'variable', means: 'something that can change in a test, such as hood on or off' },
    ],
    homework: {
      deed: 'Write your one-page air audit plan and show it to someone',
      how: '1. Choose your room. Measure its length, width and height and work out the volume. 2. Write your question and your one safe change to test. 3. Make a log sheet in a notebook or spreadsheet with columns for date, time, outdoor AQI, indoor reading or stuffiness score, and notes. 4. Press the test button on your smoke and CO alarms. 5. Show the plan to a friend or family member and ask what is unclear.',
      link: 'https://www.airnow.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'enve302-14',
    title: 'Project: collect a week of honest data',
    minutes: 13,
    goals: [
      'Keep a daily log that another person could trust',
      'Handle a missed reading honestly and summarize a week of data',
      'Use outdoor and indoor readings together to find where a problem starts',
    ],
    steps: [
      {
        say: 'Today is the dull, important part: collecting data well. Most real projects stand or fall on whether the log was kept honestly.',
        board: {
          title: 'ENVE 302 · Lesson 14: A week of honest data',
          lines: [
            'What goes in a log entry',
            'Honest habits: gaps stay gaps',
            'Simple summaries: average, count, completeness',
            'Reading outdoor and indoor together',
          ],
        },
      },
      {
        say: 'Every entry has the same few parts. Keep it short, so you will actually do it on a tired Tuesday.',
        board: {
          title: 'A log entry',
          lines: [
            'Date and the real time you measured',
            'Outdoor AQI and the main pollutant',
            'Indoor reading, or a stuffiness score 1 to 5',
            'What happened: cooking, windows, visitors',
          ],
        },
      },
      { say: 'Take readings at the same times each day, say 8 a.m. and 8 p.m. Same times make days comparable. Write the time you actually measured.' },
      { say: 'If you forget a reading, leave the gap and write “missed.” Never fill it in from memory. A gap costs a data point. A made-up number costs the project.' },
      {
        say: 'Honesty is a habit, and a few rules make it easy to keep. Real technicians follow the very same ones.',
        board: {
          title: 'Honest data habits',
          lines: [
            'Write it down when you measure it',
            'Missed means missed: leave it blank and say so',
            'Do not round to look better',
            'Note anything unusual, even if it spoils the picture',
          ],
        },
      },
      {
        check: {
          ask: 'It is 9 p.m. and you realize you never took the 8 p.m. reading. What do you do?',
          replies: ['Write a number you think it was', 'Copy the morning’s number', 'Write “missed” and move on'],
          right: 2,
          why: 'A gap is honest and costs little. A guess or a copy puts a false number in your data, and later analysis will trust it.',
        },
      },
      { say: 'Keep the log where you will see it: in a notebook by your bed or a spreadsheet on your phone. A habit tied to a place is easier to keep.' },
      { say: 'Tag every surprise: a candle, a visitor, wildfire smoke outside, a window open. Those notes explain the spikes when you read the log later.' },
      {
        solve: {
          title: 'The week’s outdoor average',
          prompt: 'Your seven daily outdoor AQI readings were 42, 55, 61, 38, 70, 52 and 47. What is the average for the week, to one decimal place?',
          answer: 52.1,
          tolerance: 0.2,
          unit: 'AQI',
          hints: [
            'Add all seven readings.',
            '42 + 55 + 61 + 38 + 70 + 52 + 47 = 365. Divide by 7.',
          ],
          solution: '42 + 55 + 61 + 38 + 70 + 52 + 47 = 365. 365 ÷ 7 = 52.1 AQI. That is in the “moderate” band.',
          after: 'A week at about 52 is moderate. Your own week may look different, and that is fine.',
        },
      },
      {
        check: {
          ask: 'In that week of AQI readings (42, 55, 61, 38, 70, 52, 47), how many days were above 50?',
          replies: ['3 days', '4 days', '5 days', '7 days'],
          right: 1,
          why: 'The readings above 50 are 55, 61, 70 and 52. That is 4 of the 7 days. Counting days over a line is a simple, honest way to summarize a week.',
        },
      },
      { say: 'Summaries make a week of numbers easy to talk about. An average gives the middle, and a count gives how often something happened.' },
      { say: 'Next, report how complete your data are. A summary with the gaps stated is more believable than a perfect-looking one.' },
      {
        solve: {
          title: 'How complete is the log?',
          prompt: 'You planned two readings a day for seven days, 14 in all. You took 12 and marked 2 as missed. What percent of the planned readings did you get, to one decimal place?',
          answer: 85.7,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Divide readings taken by readings planned.',
            '12 ÷ 14, then multiply by 100.',
          ],
          solution: '12 ÷ 14 = 0.857, so 85.7% of the planned readings were taken.',
          after: 'Say it in your report: “12 of 14 readings, 86 percent.” That is a strong, honest line.',
        },
      },
      {
        say: 'Now use both columns together. The outdoor number tells you what the air outside is doing. The indoor number tells you what you add.',
        board: {
          title: 'Reading outdoor and indoor together',
          lines: [
            'Outdoor bad, indoor bad: smoke or smog is coming in',
            'Outdoor good, indoor bad: the source is inside',
            'Indoor spikes after cooking: a cooking source',
            'Indoor rises all night: not enough fresh air',
          ],
        },
      },
      {
        check: {
          ask: 'Outdoor AQI is about 30 all week, but your room feels stuffy every evening. Where do you look first?',
          replies: ['At the outdoor air, for smog', 'Indoors: sources and fresh air in the evening', 'At the AirNow website for errors'],
          right: 1,
          why: 'Clean outdoor air plus a stuffy room points to something indoors: cooking, people, closed windows or a ventilation problem. That is a clue to follow.',
        },
      },
      {
        lab: {
          title: 'A log entry done well',
          at: 0,
          intro: 'The particle counter sits on the table in a quiet room. We will take three readings and write a good log entry for each.',
          steps: [
            {
              do: 'Record the quiet room',
              see: 'The counter reads about 5 µg/m³ of PM2.5 and holds steady. You log the time, 5, and “quiet, door shut.”',
            },
            {
              do: 'Toast a slice of bread near the sensor until it smokes',
              see: 'Within two minutes the counter shoots to about 90 µg/m³. You log the time, 90, and “burnt toast, 1 m from sensor.”',
            },
            {
              do: 'Decide what is worth noting',
              ask: 'Which note makes the 90 useful to someone reading the log next week?',
              replies: ['“High reading”', '“Burnt toast near the sensor, window shut”', '“Bad air today”'],
              right: 1,
              why: 'The useful note names the cause and the conditions. It lets you or a stranger tell a cooking spike from a real problem.',
            },
            {
              do: 'Open the window and log again after twenty minutes',
              see: 'The counter has fallen to about 12 µg/m³. It took a good while to come down, even with the window open.',
            },
            {
              do: 'Think about the slow fall',
              ask: 'Why did the reading fall slowly after the toast?',
              replies: ['The room’s air has to be swapped for outdoor air, which takes time', 'The sensor was lagging by a day', 'The smoke turned into oxygen'],
              right: 0,
              why: 'A room clears as fresh air replaces the old air, so it follows the air change rate. That is why a log with times shows more than a single reading.',
            },
          ],
          record: 'In your own words: what makes one log entry more useful than another?',
          after: 'Time, number, cause, conditions. Write those four every time and your log will hold up.',
        },
      },
      {
        say: 'Before you analyze anything, give the log a quick check. Two minutes a night is enough, and it keeps small mistakes from piling up.',
        board: {
          title: 'Check your log each night',
          lines: [
            'Gaps marked “missed,” not blank or guessed',
            'Units written on every column',
            'Times written, not remembered',
            'Surprises tagged with what caused them',
          ],
        },
      },
      { say: 'If an entry looks odd, say a typo or a sensor in a bad spot, fix it by adding a note. Don’t erase it. A visible correction is honest.' },
      {
        note: {
          prompt: 'Write the three rules you will keep for your log, and what you will do if you miss a reading.',
          example: 'Time every entry, tag surprises, never guess. If I miss a reading I write “missed.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A log entry holds the real time, outdoor AQI, an indoor reading or score, and what happened.',
      'A missed reading stays a gap marked “missed.” Never guess, copy or round to look better.',
      'Summarize honestly: the average, the days over a line, and how complete the data are (12 of 14 is 85.7%).',
      'Outdoor and indoor readings together show whether a problem comes from outside or in.',
    ],
    words: [
      { term: 'data point', means: 'one recorded reading, with its time and conditions' },
      { term: 'completeness', means: 'the share of planned readings that were actually taken' },
      { term: 'tagging', means: 'writing a short note beside a reading about what caused it' },
      { term: 'average', means: 'the sum of the readings divided by how many there are' },
    ],
    homework: {
      deed: 'Run your air log for a week, starting today (about 5 minutes a day)',
      how: '1. Today, do your first two readings: outdoor AQI from AirNow and your indoor reading or stuffiness score, with the real time and notes. 2. Keep doing two a day for the rest of the week, at the same times. 3. Mark any miss as “missed.” 4. At the end, work out the weekly average of the outdoor AQI and the percent of readings you actually took.',
      link: 'https://www.airnow.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'enve302-15',
    title: 'Project: test one change and compare',
    minutes: 14,
    goals: [
      'Read your own log for its biggest clue',
      'Run a fair test of one change and compare before and after',
      'State the result honestly, including when nothing changed',
    ],
    steps: [
      {
        say: 'You have a baseline. Now you read it, pick the biggest clue and test one change, the way a technician tests a fix.',
        board: {
          title: 'ENVE 302 · Lesson 15: Test one change',
          lines: [
            'Reading your log for clues',
            'One change at a time',
            'A fair test, repeated',
            'Percent change and an honest result',
          ],
        },
      },
      { say: 'Start by reading your own log like a stranger would. Find the highest point, the lowest point and what was happening at each.' },
      {
        say: 'Look for four things. They take five minutes and often answer the question before you test anything.',
        board: {
          title: 'Reading a log',
          lines: [
            'The biggest peak: when, and what was going on',
            'The quietest time: when, and what was going on',
            'A pattern: the same time or activity each day?',
            'Do outdoor and indoor readings move together?',
          ],
        },
      },
      { say: 'Now choose the change. It must be safe, cheap and likely to matter. The one you wrote in your plan is probably right.' },
      { say: 'The golden rule is one change at a time. If you change three things and the reading falls, you cannot say which one worked.' },
      {
        check: {
          ask: 'You turn on the hood, open a window and swap the filter all at once, and the reading falls. What can you honestly say?',
          replies: ['The hood did it', 'The filter did it', 'Something helped, but I cannot tell which change did it'],
          right: 2,
          why: 'With three changes at once, any of them, or all, could be responsible. Changing one thing at a time is the only way to know what worked.',
        },
      },
      {
        say: 'A test is fair when everything but the one change stays the same. Keep the room, the activity and the time of day as close as you can.',
        board: {
          title: 'A fair test',
          lines: [
            'Same room, same activity',
            'Same time of day and similar weather',
            'Windows and doors the same, except the one change',
            'Repeat at least twice',
          ],
        },
      },
      { say: 'Repeat it. One before-and-after could be luck. Two or three that agree make a pattern you can trust.' },
      {
        say: 'Report the result as a percent change. That makes it easy to compare and it is how professional reports state a result.',
        board: {
          title: 'Percent reduction',
          lines: [
            'Reduction % = (before − after) ÷ before × 100',
            'Example: before 38, after 23',
            '(38 − 23) ÷ 38 = 0.395, about 39%',
            'Always say what you measured and for how long',
          ],
        },
      },
      {
        solve: {
          title: 'Your percent reduction',
          prompt: 'While cooking, your particle reading averaged 38 µg/m³ with the hood off and 23 µg/m³ with the hood on. By what percent did it fall, to one decimal place?',
          answer: 39.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'First find the drop: 38 − 23.',
            '15 ÷ 38, then multiply by 100.',
          ],
          solution: '38 − 23 = 15. 15 ÷ 38 = 0.3947. Multiply by 100: about 39.5%.',
          after: 'About 40 percent lower. You can put that number in your report, with the conditions.',
        },
      },
      {
        check: {
          ask: 'Your baseline readings bounced between 30 and 46 from day to day. After your change you read 44. What is the fairest conclusion?',
          replies: ['The change made it much worse', 'No clear effect: 44 is within the normal day-to-day swing', 'The change worked perfectly'],
          right: 1,
          why: 'A result inside the normal spread of your baseline is not evidence of an effect. You need a clearly bigger change, or more repeats, before you claim one.',
        },
      },
      { say: 'Write down the time of every run and what the room was doing. Without the notes, two good numbers are only two numbers.' },
      { say: 'Not every test works. “No change” is a result, and a useful one. Write it down, then try a different change next time.' },
      {
        lab: {
          title: 'A fair test at the bench',
          at: 0,
          intro: 'The table has the particle counter, an incense stick and a small HEPA fan. We will test the fan fairly, with the same smoke each time.',
          steps: [
            {
              do: 'Burn incense for one minute, then put it out; fan off',
              see: 'The counter climbs to about 120 µg/m³ in five minutes. Ten minutes later it reads about 95.',
            },
            {
              do: 'Think about the comparison',
              ask: 'Why must the test with the fan use the same amount of smoke?',
              replies: ['So any difference comes from the fan alone', 'Because smoke is expensive', 'The counter only reads one level of smoke'],
              right: 0,
              why: 'If the smoke differs, you cannot tell whether the fan or the smoke caused the difference. A fair test changes one thing only.',
            },
            {
              do: 'Repeat with one minute of smoke and the fan on',
              see: 'The counter peaks near 120 again, then falls to about 30 after ten minutes.',
            },
            {
              do: 'Choose the fair comparison',
              ask: 'Which pair of numbers shows the fan’s effect?',
              replies: ['95 with no fan against 30 with the fan, both ten minutes after', '120 against 30', 'A clean room against 30'],
              right: 0,
              why: 'Compare like with like: same smoke, same room, same time after. 95 against 30 is a fair pair, a drop of about 68 percent.',
            },
            {
              do: 'Run both again',
              see: 'The repeat gives about 90 without the fan and 28 with it. The results agree, so the effect is believable.',
            },
          ],
          record: 'In your own words: what made this test fair?',
          after: 'Same smoke, same room, one change, repeated. That is a real test, on a bench or at home.',
        },
      },
      { say: 'Mind safety again. Open windows only when outdoor air is Good or Moderate on AirNow. On smoky days keep windows shut and look at filters instead.' },
      { say: 'Keep cost in view too. A free fix, like running the hood, beats a fifty-dollar one with the same effect. Say what each option cost.' },
      {
        note: {
          prompt: 'Write your result in three lines: the baseline, the change you made, and what happened.',
          example: 'Baseline 38 µg/m³ while cooking. I ran the hood. It fell to 23, about 39 percent, twice.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Read your log for the biggest peak, the quietest time, a pattern, and whether outdoor and indoor readings move together.',
      'Change one thing at a time, keep everything else the same, and repeat the test at least twice.',
      'Reduction % = (before − after) ÷ before × 100. A change inside normal day-to-day swing is not proof.',
      '“No change” is a real result. State it honestly and try something else.',
    ],
    words: [
      { term: 'fair test', means: 'a test where only one thing changes and everything else stays the same' },
      { term: 'percent reduction', means: 'how much a number fell, as a share of where it started' },
      { term: 'variation', means: 'the normal ups and downs in a reading from day to day' },
      { term: 'replicate', means: 'to repeat a test to see whether the result holds' },
    ],
    homework: {
      deed: 'Test your one change twice and compute the percent change',
      how: '1. Do your usual activity (cooking, studying with the door shut) and log the reading as before. 2. Make your one safe change, such as the hood, and do the same activity at the same time of day. Log it. 3. Repeat both once on another day. 4. Work out the percent change for each pair. 5. Write three lines: baseline, change, result. If the change was small, say so.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'enve302-16',
    title: 'Project: report it, name it, say it',
    minutes: 14,
    goals: [
      'Put your project on one honest page with a chart',
      'Write two résumé bullets with a strong verb and a number',
      'Tell the project as a thirty-second interview story and name what to learn next',
    ],
    steps: [
      {
        say: 'You have a log, a test and a result. Now you turn them into something you can keep and show. A finished project beats a perfect idea.',
        board: {
          title: 'ENVE 302 · Lesson 16: Report it, name it, say it',
          lines: [
            'The one-page report and its chart',
            'Portfolio, résumé and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report is one page. A reader should know what you asked, what you did, what you found and what you would do next, in under two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: one sentence',
            'Method: room, week, tools, how many readings',
            'Results: two or three numbers, one chart',
            'What I changed, what happened, what I would try next',
          ],
        },
      },
      { say: 'Keep every number honest. Say how many readings you took and how many you missed. Honest limits make a report more believable, not less.' },
      {
        solve: {
          title: 'Combining repeated tests',
          prompt: 'You ran the hood test three times and the reductions were 39%, 31% and 35%. What is the average reduction? Report it as a whole number.',
          answer: 35,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Add the three reductions.',
            '39 + 31 + 35 = 105. Divide by 3.',
          ],
          solution: '39 + 31 + 35 = 105. 105 ÷ 3 = 35%. You can write “about 35 percent, in three tests.”',
          after: 'Three tests that agree is much stronger than one. Say the range too: 31 to 39 percent.',
        },
      },
      { say: 'Add one chart. A simple line chart of your log, made in Sheets in a minute, says more than a paragraph. Mark the day you made the change.' },
      {
        say: 'A clear chart has four things, and each takes seconds. A reader should understand it without your help.',
        board: {
          title: 'A clear chart',
          lines: [
            'A title that says what it shows',
            'Both axes labeled, with units',
            'One line for each series (outdoor, indoor)',
            'A mark on the day of the change',
          ],
        },
      },
      { say: 'Keep it in a portfolio, a folder where finished work lives. Use the PDF or a link when you apply for internships, jobs or programs.' },
      {
        say: 'For a portfolio the essentials are few. Keep the folder tidy, so a busy reader can find the main thing in five seconds.',
        board: {
          title: 'Portfolio basics',
          lines: [
            'The one-page report, saved as a PDF',
            'Your spreadsheet, tidied, with a plain title',
            'The chart, as an image',
            'A two-line summary at the top of the folder',
          ],
        },
      },
      { say: 'On a résumé a project gets a line or two. Start with a strong verb, say what you did, and finish with a number.' },
      {
        say: 'Compare these. The weak line says nothing a reader can check. The strong line has verbs, numbers and a result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: “Worked on an air quality project”',
            'Strong: “Logged indoor and outdoor air for 7 days”',
            'Add the result: “cut cooking particles about 35%”',
            'Pattern: strong verb + what you did + a number',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest résumé bullet?',
          replies: ['Helped with an air quality thing', 'Responsible for a home air project', 'Logged air for 7 days and cut cooking particles about 35% with a range hood'],
          right: 2,
          why: 'The last has an action verb, specific details and a measured result. The others only say you were nearby. Employers like lines they can picture and check.',
        },
      },
      {
        code: {
          title: 'Write two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, each one sentence starting with a strong verb. Give at least two numbers between them, such as days logged and a percent change.',
          starter: 'I did a project about air.',
          tests: [
            { name: 'Two or three sentences (bullets)', sentences: [2, 3] },
            { name: 'At least two numbers', count: '\\d+', min: 2 },
            { name: 'Uses a strong verb', uses: 'logged|measured|tracked|compared|tested|reduced|cut|analyzed|built|designed|calculated', flags: 'i' },
            { name: 'Mentions air or ventilation', uses: 'air|ventilation|CO₂|CO2|particle|PM2\\.5', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|worked on|assisted', flags: 'i' },
            { name: 'Long enough to be useful (25 words)', words: [25, 90] },
          ],
          hints: [
            'Start each bullet with a verb in the past tense, such as Logged or Cut.',
            'Put a real number in each one: how many days, how many readings, or what percent changed.',
          ],
          solution: 'Logged indoor and outdoor air quality for 7 days in a spreadsheet and summarized the data with a chart. Cut cooking-time particle readings by about 35 percent by running a range hood, shown by repeated before-and-after measurements.',
          review: 'Look for strong verbs, specific details and numbers, with no phrases like “responsible for” or “helped with.”',
          after: 'Those two lines could sit on a résumé today, as long as every number in them is true.',
        },
      },
      { say: 'An interview asks you to tell it out loud. The shape is a short story: the situation, what you did, what happened, and what you learned.' },
      {
        check: {
          ask: 'An interviewer says, “Tell me about a project you did.” What is the best way to answer?',
          replies: ['Read every detail of the log, for ten minutes', 'A thirty-second story with your question, what you did, a number and what you learned', 'Say it was nothing special'],
          right: 1,
          why: 'A short story with a number and a lesson shows you can finish something and think about it. Too much detail loses the listener, and playing it down hides your work.',
        },
      },
      {
        explain: {
          ask: 'In your own words, tell your project as a thirty-second story: the question, what you did, the result and what you learned.',
          look: ['question', 'week', 'result', 'learned'],
          model: 'I wanted to know whether running my range hood lowers particles while I cook. I logged my kitchen for a week and tested the hood three times. The readings fell about 35 percent. I learned to change one thing at a time and to record honestly.',
        },
      },
      {
        say: 'What next? Your project used skills that carry far: units, a mass balance, a plan, honest records and a short clear report.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENVE 301: water treatment, a close cousin of air control',
            'ENVE 303: chemistry and cleanup of soil and groundwater',
            'Statistics: better ways to judge a small change',
            'Engineers: the FE exam starts the road to a PE license',
          ],
        },
      },
      { say: 'The same habits work in water, waste, safety and energy. And now you have a real, finished project to point to when someone asks what you can do.' },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page report holds the question, method, two or three numbers, one clear chart, and what you would try next.',
      'State honest limits: how many readings you took and missed. It makes the report more believable.',
      'A résumé bullet is a strong verb, what you did and a number. Never include a number that is not true.',
      'Tell the project as a thirty-second story, then keep building: ENVE 301 and 303, statistics, and the FE exam for engineers.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of finished work you can show to others' },
      { term: 'résumé bullet', means: 'one short line on a résumé starting with a strong verb and giving a result' },
      { term: 'series', means: 'one line of data on a chart, such as outdoor readings' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step toward a PE license in the U.S.' },
    ],
    homework: {
      deed: 'Finish your one-page report with a chart and write two résumé bullets',
      how: '1. Write the report on one page: question, method (room, week, how many readings), two or three results, what you changed and what you would try next. 2. In Sheets or Excel, make a line chart of your log with a title, labeled axes and a mark on the day of the change. 3. Save the page as a PDF in a folder with your spreadsheet. 4. Write two résumé bullets using true numbers. 5. Say your 30-second story aloud once and record it on your phone.',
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
  {
    ask: 'A county’s annual 4th-highest daily maximum 8-hour ozone values for three years were 75, 72 and 69 ppb. What is its ozone design value?',
    replies: ['75 ppb', '69 ppb', '72 ppb', '216 ppb'],
    right: 2,
    why: 'The design value is the average of the three yearly 4th-highs: (75 + 72 + 69) ÷ 3 = 72 ppb. It is above 70, so the area does not meet the standard. The highest year alone is not used.',
  },
  {
    ask: 'A monitor’s six four-hour PM2.5 averages for one day were 10, 14, 20, 50, 16 and 12 µg/m³. How does the day compare with the 24-hour standard of 35?',
    replies: ['The average is 20.3, under 35, so the day does not exceed it', 'The 50 is over 35, so the day exceeds it', 'The average is 122, far over 35', 'It cannot be judged without ozone data'],
    right: 0,
    why: 'The standard compares a 24-hour average, not the highest block. 10 + 14 + 20 + 50 + 16 + 12 = 122, and 122 ÷ 6 = 20.3, under 35.',
  },
  {
    ask: 'A source would emit 600 kg/h of a pollutant with no controls. A device with 92 percent control efficiency is installed. How much leaves with the control?',
    replies: ['552 kg/h', '92 kg/h', '7.7 kg/h', '48 kg/h'],
    right: 3,
    why: 'Controlled = 600 × (1 − 0.92) = 600 × 0.08 = 48 kg/h. The 552 is what the device removes, not what is left.',
  },
  {
    ask: 'You want to know whether running the range hood cuts particles while you cook. Which plan is the fairest test?',
    replies: ['Cook once with the hood off in the morning, once on in a windy afternoon', 'Cook the same meal at the same time on two days with windows closed, hood off then on, and log both', 'Run the hood for a week and compare with a friend’s kitchen', 'Run the hood, open windows and change the filter at once, then log it'],
    right: 1,
    why: 'A fair test changes one thing and holds the rest steady: same meal, same time, windows closed, hood off then on. Repeating it makes it stronger. The others change several things at once.',
  },
  {
    ask: 'A stack gives a ground-level peak of 240 µg/m³ where the limit is 150. Concentration is proportional to the emission rate. By what percent must the emission be cut?',
    replies: ['15%', '90%', '37.5%', '60%'],
    right: 2,
    why: 'The allowed share is 150 ÷ 240 = 0.625, so the cut is 1 − 0.625 = 0.375, or 37.5%. The 60 percent figure confuses the allowed share with the cut.',
  },
  {
    ask: 'A cyclone removes 70 percent of dust and a baghouse after it removes 90 percent of what is left. What is the overall removal?',
    replies: ['97%', '160%', '80%', '63%'],
    right: 0,
    why: 'The share that passes is 0.30 × 0.10 = 0.03, so 97 percent is removed. Efficiencies in series are never added, which could give more than 100 percent.',
  },
  {
    ask: 'A house lies northeast of a gravel yard. Which wind carries the yard’s dust toward it?',
    replies: ['A wind from the northeast', 'A wind from the southwest', 'A wind from the northwest', 'A wind from the southeast'],
    right: 1,
    why: 'Wind is named for where it comes from. To carry dust northeast, air must travel from the southwest toward the northeast, which is a southwest wind.',
  },
  {
    ask: 'A classroom’s CO₂ has leveled off 650 ppm above outdoors. Using Q = 0.0052 ÷ (rise as a fraction), what is the fresh air per person?',
    replies: ['0.125 L/s', '3.4 L/s', '650 L/s', '8.0 L/s'],
    right: 3,
    why: '650 ppm is 0.00065. Q = 0.0052 ÷ 0.00065 = 8.0 L/s per person. Dividing the other way gives 0.125, which would mean almost no fresh air.',
  },
  {
    ask: 'A plant’s rolling 12-month NOx total is 38.5 tons. This month it emitted 4.0 tons, and the month dropping off was 3.1 tons. What is the new rolling total?',
    replies: ['35.4 tons', '43.4 tons', '39.4 tons', '42.5 tons'],
    right: 2,
    why: 'New total = 38.5 + 4.0 − 3.1 = 39.4 tons. Forgetting to drop the oldest month gives 42.5, and a rolling cap would be misjudged.',
  },
  {
    ask: 'A shop buys 40,000 kWh of electricity. Using 0.4 kg CO₂ per kWh, what scope is it and how many metric tons?',
    replies: ['Scope 2, 16 metric tons', 'Scope 1, 16 metric tons', 'Scope 3, 1.6 metric tons', 'Scope 2, 16,000 metric tons'],
    right: 0,
    why: 'Purchased electricity is Scope 2. 40,000 × 0.4 = 16,000 kg, which is 16 metric tons. The 16,000 forgets to divide by 1,000.',
  },
];
