// ENVS 201 — Earth Systems & Climate. Professor Bram Haverkamp, the Compass Room
// (the Hall of Natural Sciences). The atmosphere and Earth's energy balance
// (albedo, Stefan-Boltzmann, the greenhouse effect), oceans, ice and the carbon
// cycle (sea level, the carbon budget, ocean acidification), evidence from the
// past (ice cores, tree rings, Milankovitch cycles) and models, projections and
// adaptation (forcing, climate sensitivity, scenarios). Its stations: 0 the
// demonstration table (albedo under a lamp; the scenario printouts), 1 the
// stream table (ice on land and at sea), 2 the sample shelf (the tree-ring
// cross-section). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'envs201-1',
    title: 'The atmosphere and the energy balance',
    minutes: 14,
    goals: [
      'Describe the atmosphere’s composition and layers',
      'Calculate the sunlight Earth absorbs and the temperature it must radiate at',
      'Explain how greenhouse gases warm the surface by about 33 °C',
    ],
    steps: [
      {
        say: 'Welcome to the Compass Room. I’m Professor Haverkamp. This class is about how the whole Earth works as one system. We start with energy.',
        board: {
          title: 'ENVS 201 · Lesson 1: The energy balance',
          lines: [
            'Weather vs climate, and what the air is made of',
            'Energy in: sunlight, and the albedo',
            'Energy out: heat radiated to space',
            'The greenhouse effect, and feedbacks',
          ],
        },
      },
      { say: 'I worked on cold rivers for years. A degree or two of summer warming can stress the fish. Climate is not abstract when you stand in the water.' },
      { say: 'Two words people mix up. Weather is what the air does today. Climate is the average pattern of weather over many years, usually thirty or more.' },
      {
        say: 'The air itself is mostly two gases that do not trap heat. The gases that do are a tiny fraction.',
        board: {
          title: 'What the air is made of (dry air)',
          lines: [
            'Nitrogen (N₂): 78%',
            'Oxygen (O₂): 21%',
            'Argon: 0.9%',
            'Carbon dioxide (CO₂): about 0.04%, or just over 420 ppm',
            'Water vapor: 0–4%, varies; methane, ozone: trace',
          ],
        },
      },
      { say: 'The lowest layer, the troposphere, holds most of the air and all our weather, up to 8 to 16 km. Above it is the stratosphere, with the ozone layer.' },
      {
        say: 'Now the energy budget. Sunlight brings about 1,361 watts per square meter to a surface facing the Sun. But half of Earth is always in night.',
        board: {
          title: 'Energy in',
          lines: [
            'Solar constant S ≈ 1,361 W/m² (facing the Sun)',
            'A disc catches πR². A sphere has area 4πR².',
            'Average over the globe: S ÷ 4 = 340 W/m²',
            'Albedo α: the fraction reflected (Earth ≈ 0.30)',
            'Absorbed = (S ÷ 4)(1 − α) = 340 × 0.70 ≈ 238 W/m²',
          ],
        },
      },
      { say: 'Why divide by four? The Earth catches sunlight on a disc, but spreads it over a sphere. The sphere’s surface is four times the disc’s area.' },
      {
        say: 'Albedo is how reflective a surface is. Fresh snow bounces most light back, the dark ocean absorbs almost all of it. Earth’s average is about 0.30.',
        board: {
          title: 'Albedo of some surfaces (approximate)',
          lines: [
            'Fresh snow: 0.8–0.9',
            'Clouds: 0.4–0.8 depending on type',
            'Desert sand: 0.3–0.4',
            'Grass and cropland: 0.15–0.25',
            'Forest: 0.1–0.2     Open ocean: about 0.06',
          ],
        },
      },
      {
        lab: {
          title: 'Three cards under a heat lamp',
          at: 0,
          intro: 'Come to the demonstration table. A lamp stands over three cards: black, white and foil. A thermometer lies on each. Room temperature is 22 °C.',
          steps: [
            {
              do: 'Switch on the lamp and wait ten minutes',
              see: 'The lamp shines evenly on all three cards. You wait. The room stays at 22 °C.',
            },
            {
              do: 'Read the thermometers',
              ask: 'Which card do you expect to read the warmest?',
              replies: ['The black card', 'The white card', 'The foil card'],
              right: 0,
              why: 'The black card absorbs most of the light, so most of it becomes heat. White and shiny foil reflect much of it away. Same light in, different heat stored.',
            },
            {
              do: 'Check the numbers',
              see: 'Black reads about 41 °C, white about 30 °C, foil about 27 °C. Same lamp, same minutes, different reflectivity.',
            },
            {
              do: 'Lay white paper over half the black card, like snow',
              see: 'After a few minutes the covered half reads about 31 °C, and the bare half about 41 °C. The snow-like cover keeps its half cool.',
            },
            {
              do: 'Predict the snow-and-ice effect',
              ask: 'Warming melts snow and exposes dark ground. What does that do next?',
              replies: [
                'More sunlight is absorbed, so more warming',
                'Less sunlight is absorbed, so cooling',
                'Nothing, since ground and snow absorb the same',
              ],
              right: 0,
              why: 'Bare ground has a lower albedo than snow, so it absorbs more. That extra heat melts more snow. A change that amplifies itself is a positive feedback.',
            },
          ],
          record: 'In your own words: what is albedo, and why would losing snow and ice change how much sunlight Earth absorbs?',
          after: 'Albedo is the reason Arctic sea ice matters beyond polar bears. It is part of Earth’s thermostat.',
        },
      },
      {
        solve: {
          title: 'A planet with a brighter surface',
          prompt: 'Suppose Earth’s albedo were 0.5 instead of 0.3, and the Sun’s output stayed at S = 1,361 W/m². How much sunlight would it absorb per square meter, averaged over the globe? Use (S ÷ 4)(1 − α).',
          answer: 170,
          tolerance: 1,
          unit: 'W/m²',
          hints: [
            'S ÷ 4 = 1,361 ÷ 4 = about 340 W/m².',
            'Then multiply by (1 − 0.5) = 0.5.',
          ],
          solution: 'S ÷ 4 = 340.25 W/m². With α = 0.5, absorbed = 340.25 × 0.5 = 170 W/m². Earth now absorbs 238, so a much brighter planet takes in nearly a third less sunlight.',
          after: 'A brighter planet absorbs less and runs colder. It is why ice ages and snowball events can reinforce themselves.',
        },
      },
      {
        say: 'Earth must send out as much energy as it takes in, as infrared heat. Hotter objects radiate far more: that is the Stefan–Boltzmann law.',
        board: {
          title: 'Energy out: Stefan–Boltzmann',
          lines: [
            'Emitted power per m²:  E = σ T⁴   (T in kelvin)',
            'σ = 5.67 × 10⁻⁸ W/m²/K⁴      K = °C + 273',
            'Example: the surface at 288 K (15 °C)',
            'E = 5.67×10⁻⁸ × 288⁴ ≈ 390 W/m²',
          ],
        },
      },
      {
        solve: {
          title: 'Earth’s temperature with no greenhouse gases',
          prompt: 'In balance, Earth radiates the 238 W/m² it absorbs. What temperature T, in kelvin, gives E = σT⁴ = 238? Use σ = 5.67×10⁻⁸. Hint: T = (E ÷ σ)^(1/4), the fourth root.',
          answer: 255,
          tolerance: 1,
          unit: 'K',
          hints: [
            'E ÷ σ = 238 ÷ (5.67×10⁻⁸) = about 4.2 × 10⁹.',
            'Take the square root twice: √(4.2×10⁹) ≈ 64,800, and √64,800 ≈ 255.',
          ],
          solution: 'T⁴ = 238 ÷ 5.67×10⁻⁸ = 4.2×10⁹. T = (4.2×10⁹)^¼ ≈ 255 K, which is about −18 °C. That is the temperature of a bare Earth with an albedo of 0.30.',
          after: 'Minus 18 °C. The real average is about +15 °C. The 33-degree gap is the natural greenhouse effect.',
        },
      },
      { say: 'Greenhouse gases do the work. Water vapor, CO₂, methane and nitrous oxide absorb outgoing infrared, then re-emit it every way, some back down.' },
      { say: 'Nitrogen and oxygen are 99% of the air, but they barely touch infrared. The few gases that do absorb it are what keep the surface warm.' },
      {
        check: {
          ask: 'Which statement about the atmosphere is right?',
          replies: [
            'Nitrogen and oxygen, 99% of air, are the main greenhouse gases',
            'Greenhouse gases, a tiny share of air, absorb heat radiated from the surface',
            'Greenhouse gases reflect sunlight back to space',
          ],
          right: 1,
          why: 'Greenhouse gases are a trace but absorb infrared leaving the surface. Nitrogen and oxygen let it pass. Reflecting sunlight is albedo, a different effect.',
        },
      },
      { say: 'The natural greenhouse effect keeps us from freezing. The concern is that we strengthen it: CO₂ was about 280 ppm before industry. It is over 420 now.' },
      { say: 'Feedbacks amplify change. Air holds about 7% more water vapor per degree of warming, and vapor is a greenhouse gas. That is a positive feedback.' },
      {
        check: {
          ask: 'As the Arctic warms, sea ice melts and open dark water takes its place. Which describes the effect on warming?',
          replies: ['Positive feedback: more sunlight absorbed', 'Negative feedback: more sunlight reflected', 'No feedback at all'],
          right: 0,
          why: 'Ice reflects most sunlight and open water absorbs most of it. More melting means more absorption, more warming, more melting. That is the ice-albedo feedback.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is Earth about 33 °C warmer than the no-greenhouse temperature of −18 °C?',
          look: ['greenhouse', 'infrared', 'absorb', 'radiate', 'back'],
          model: 'Greenhouse gases absorb the infrared that the surface radiates and send part of it back down. To get rid of the energy it takes in, the surface has to warm until enough heat escapes. That brings the average from −18 °C to about +15 °C.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Weather is today’s air, and climate is its long-run average. Air is mostly nitrogen and oxygen, with over 420 ppm of CO₂.',
      'Earth absorbs (S ÷ 4)(1 − albedo) ≈ 238 W/m², and must radiate the same, which at E = σT⁴ means about 255 K.',
      'Greenhouse gases absorb outgoing infrared and warm the surface from −18 °C to about +15 °C.',
      'Feedbacks amplify warming. Melting ice (albedo) and water vapor are two positive ones.',
    ],
    words: [
      { term: 'climate', means: 'the average pattern of weather in a place over many years, typically 30 or more' },
      { term: 'albedo', means: 'the fraction of incoming sunlight that a surface reflects' },
      { term: 'greenhouse gas', means: 'a gas, like CO₂ or methane, that absorbs infrared radiation and warms the surface' },
      { term: 'infrared', means: 'heat radiation, the form in which Earth sheds energy to space' },
      { term: 'feedback', means: 'a change that triggers further change in the same direction (positive) or the opposite one (negative)' },
      { term: 'troposphere', means: 'the lowest layer of the atmosphere, where weather happens' },
    ],
    homework: {
      deed: 'Find your own albedo effect on a sunny day',
      how: 'On a sunny day, put one thermometer on a dark surface like asphalt or a dark shirt in the sun, and another on a light one, like a white sheet of paper. Wait 15 minutes. Write both readings and the air temperature in the shade. Explain the gap in two sentences using the word albedo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'envs201-2',
    title: 'Oceans, ice and the carbon cycle',
    minutes: 14,
    goals: [
      'Explain why oceans and ice matter to the climate and to sea level',
      'Describe the carbon cycle and what happens to carbon dioxide from fuel',
      'Calculate a rise in CO₂ and explain ocean acidification',
    ],
    steps: [
      {
        say: 'The atmosphere is the quick part of the climate system. Oceans, ice and the carbon cycle are the slow parts. They set the pace and the stakes.',
        board: {
          title: 'ENVS 201 · Lesson 2: Oceans, ice, carbon',
          lines: [
            'The ocean as a heat store and a conveyor',
            'Ice, and what raises sea level',
            'The carbon cycle and the human budget',
            'Ocean acidification',
          ],
        },
      },
      { say: 'Salmon spend years in the open ocean. If the water shifts a few degrees, the food web they depend on moves. The ocean is part of the climate.' },
      { say: 'Oceans cover about 71% of Earth. Water takes a lot of heat to warm up, so the ocean is a huge heat store. Over 90% of the extra heat is in it.' },
      { say: 'Currents move that heat. Winds drive surface currents like the Gulf Stream. Near the poles, cold salty water sinks and creeps deep toward the equator.' },
      {
        say: 'Sea level is rising for two reasons. Scientists track both, and they are the same order of size.',
        board: {
          title: 'Why sea level rises',
          lines: [
            'Thermal expansion: warmer water takes up more room',
            'Added water: melting glaciers and ice sheets on LAND',
            'Since 1900: about 20 cm (8 inches) of rise',
            'Now: a few millimeters a year, and speeding up',
          ],
        },
      },
      { say: 'Not all ice is equal. Sea ice floats, already displacing its own weight in water. Ice on land is different: when it melts, new water reaches the sea.' },
      { say: 'Greenland’s ice holds enough water for about seven meters of sea level. Antarctica’s, over fifty. Melting them would take centuries to millennia.' },
      {
        lab: {
          title: 'Sea ice vs land ice, in a tank',
          at: 1,
          intro: 'Come to the stream table. Two clear tanks sit on it. One has ice floating in water, the other has ice on a brick that stands above the water.',
          steps: [
            {
              do: 'Mark the water level in both tanks',
              see: 'You mark each water level with tape. In Tank A the cubes float. In Tank B the ice sits on a brick that stands above the water.',
            },
            {
              do: 'Predict the floating ice',
              ask: 'When the floating ice in Tank A melts, what will the water level do?',
              replies: ['Rise a lot', 'Stay about the same', 'Fall a lot'],
              right: 1,
              why: 'Floating ice already pushes aside its own weight in water. When it melts, it fills the space it was taking up. This is Archimedes’ principle.',
            },
            {
              do: 'Wait for both to melt',
              see: 'Tank A’s water level stays at the tape mark. In Tank B, the melted ice runs off the brick and the level climbs above the tape.',
            },
            {
              do: 'Connect it to the real world',
              ask: 'Which melting adds the most to sea level rise?',
              replies: [
                'Arctic sea ice, which floats',
                'Ice sheets and glaciers on land, like Greenland',
                'Neither adds anything',
              ],
              right: 1,
              why: 'Ice on land adds new water to the ocean. Melting Arctic sea ice does not change sea level much, though it does change albedo and ecosystems.',
            },
          ],
          record: 'In your own words: why does melting sea ice not raise sea level much, while melting land ice does?',
          after: 'Sea level is the ocean’s part of the story that people feel most. Coastal cities plan around the land ice numbers.',
        },
      },
      {
        say: 'Now carbon. It moves among reservoirs: air, ocean, plants, soil, rock. Rock holds the most but moves slowly. In the fast cycle, the ocean holds most.',
        board: {
          title: 'Carbon reservoirs (gigatons of carbon, approximate)',
          lines: [
            'Rocks: tens of millions (the slow cycle)',
            'Ocean (dissolved): about 38,000',
            'Soils: about 1,500–2,400     Plants: about 450–650',
            'Atmosphere: about 900 (now)',
            'Fossil fuel reserves: roughly 1,000–2,000',
          ],
        },
      },
      {
        check: {
          ask: 'Burning coal, oil and gas raises atmospheric CO₂ mainly because it…',
          replies: [
            'Moves carbon that was stored underground for millions of years into the air',
            'Creates new carbon that did not exist before',
            'Destroys the plants that absorb CO₂',
          ],
          right: 0,
          why: 'Carbon is not created. Fossil fuels are old plant and animal carbon locked away for millions of years. Burning moves it into the air within decades.',
        },
      },
      { say: 'Plants take CO₂ in through photosynthesis, and plants, animals and microbes release it by respiration. That fast cycle balances over a year or so.' },
      { say: 'A slow cycle: rock weathering pulls carbon from the air and volcanoes return it, over hundreds of thousands of years. It is the long-term thermostat.' },
      {
        say: 'Burning fuel moves carbon stored for millions of years into the air in decades. With land clearing, we now add about 11 gigatons of carbon a year.',
        board: {
          title: 'Where the carbon we emit goes',
          lines: [
            'Emissions: about 11 GtC a year (10 from fuel, 1 from land)',
            'About 45% stays in the air (the airborne fraction)',
            'The rest goes into the ocean and into land plants and soils',
            'Conversion: 1 ppm of CO₂ ≈ 2.13 GtC',
            '  so 213 GtC would raise CO₂ by 100 ppm',
          ],
        },
      },
      {
        solve: {
          title: 'How fast CO₂ rises',
          prompt: 'Humans emit about 11 GtC a year, and 45% stays in the atmosphere. If 1 ppm of CO₂ equals 2.13 GtC, by how many ppm does atmospheric CO₂ rise in a year? Give one decimal place.',
          answer: 2.3,
          tolerance: 0.1,
          unit: 'ppm per year',
          hints: [
            'First find the carbon that stays in the air: 11 × 0.45.',
            '4.95 GtC stays. Divide by 2.13 GtC per ppm.',
          ],
          solution: '11 GtC × 0.45 = 4.95 GtC stays in the air. 4.95 ÷ 2.13 = 2.3 ppm per year. That is close to the roughly 2.4 ppm a year that observatories measured over the past decade.',
          after: 'A calculation from emissions matches the measured rise. That agreement is one of the strongest facts in climate science.',
        },
      },
      { say: 'The ocean takes in about a quarter of the CO₂ we emit. That slows warming. But it has a price: CO₂ reacts with seawater and makes it more acidic.' },
      {
        say: 'Here is the chemistry. Dissolved CO₂ makes carbonic acid, which releases hydrogen ions. More hydrogen ions mean a lower pH.',
        board: {
          title: 'Ocean acidification',
          lines: [
            'CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻',
            'pH = −log₁₀[H⁺]: each 1 pH unit is a factor of 10',
            'Surface ocean pH: about 8.2 before industry, about 8.1 now',
            'A drop of 0.1 pH = 10^0.1 = 1.26 times the H⁺',
          ],
        },
      },
      {
        check: {
          ask: 'Ocean surface pH fell from about 8.2 to about 8.1. What happened to the hydrogen ion concentration?',
          replies: ['It rose by about 26%', 'It fell by about 0.1%', 'It doubled', 'It stayed the same, since 0.1 is small'],
          right: 0,
          why: 'pH is a log scale. A drop of 0.1 means the hydrogen ions are 10^0.1 = 1.26 times as many, a 26% rise. That is why a small pH change is a big chemical one.',
        },
      },
      { say: 'Corals, oysters and some plankton build shells and skeletons of calcium carbonate. Acidic water makes that cost more, and can dissolve thin shells.' },
      {
        explain: {
          ask: 'In your own words: the ocean absorbs CO₂ from the air. Why is that both helpful and a problem?',
          look: ['absorbs', 'warming', 'acid', 'pH', 'shells'],
          model: 'Taking up CO₂ keeps more of it out of the air, which slows warming. But the dissolved CO₂ forms carbonic acid and lowers the pH, which makes it harder for shell-building animals like corals and oysters to build.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Oceans store most of the extra heat. Sea level rises from thermal expansion and from melting ice on land, not from floating sea ice.',
      'Carbon moves among air, ocean, plants, soil and rock. Fossil fuels move ancient carbon into the air in decades.',
      'Just under half of emitted CO₂ stays in the air. 11 GtC × 0.45 ÷ 2.13 GtC per ppm ≈ 2.3 ppm a year.',
      'Dissolved CO₂ makes the ocean more acidic. A 0.1 pH drop means 26% more hydrogen ions.',
    ],
    words: [
      { term: 'thermal expansion', means: 'the rise in water’s volume as it warms' },
      { term: 'carbon cycle', means: 'the movement of carbon among air, ocean, living things, soil and rock' },
      { term: 'reservoir', means: 'a place where carbon is stored, such as the ocean or soil' },
      { term: 'airborne fraction', means: 'the share of emitted CO₂ that remains in the atmosphere' },
      { term: 'ocean acidification', means: 'the fall in seawater pH caused by the ocean absorbing CO₂' },
      { term: 'pH', means: 'a log scale of acidity: each unit down means ten times more hydrogen ions' },
    ],
    homework: {
      deed: 'Do the ice-melt test in a glass at home',
      how: 'Fill a glass with water and ice cubes to the brim, so the ice floats. Set it in a dish and let it melt. Watch whether it overflows. Then put an ice cube on a small upturned bowl in a larger bowl of water, let it melt, and see if the water level rises. Write two sentences on what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'envs201-3',
    title: 'Evidence from the past: cores and rings',
    minutes: 14,
    goals: [
      'Explain how ice cores and tree rings record past climate',
      'Describe what the 800,000-year record shows about CO₂ and temperature',
      'Compare the speed of today’s CO₂ rise with natural changes',
    ],
    steps: [
      {
        say: 'Global thermometer records begin about 1850. To know what climate did before that, scientists read natural archives. Today we read two of the best.',
        board: {
          title: 'ENVS 201 · Lesson 3: Evidence from the past',
          lines: [
            'Proxies: nature’s recorders',
            'Ice cores: air, bubbles and isotopes',
            'Ice ages and orbital cycles',
            'Tree rings: one year at a time',
          ],
        },
      },
      { say: 'A fish scale has rings, and so does a fish’s ear bone. I used them to age salmon. The same idea, read over centuries, is how climate scientists work.' },
      { say: 'A proxy is something shaped by climate that kept a record. We cannot measure past temperature directly, so we read the proxy and calibrate it.' },
      {
        say: 'Start with ice. High on the ice sheets of Greenland and Antarctica, snow never melts. It piles up, is squeezed into ice and seals in bubbles of air.',
        board: {
          title: 'What an ice core holds',
          lines: [
            'Annual layers: counted like rings, back thousands of years',
            'Trapped air bubbles: ancient air, measured directly',
            'Water isotopes (oxygen, hydrogen): track the temperature',
            'Dust and ash: volcanic eruptions, windy periods',
          ],
        },
      },
      { say: 'Ice cores come up kilometers long. One from Antarctica, EPICA Dome C, reaches back about 800,000 years. Its bubbles are samples of ancient air.' },
      {
        say: 'Lab measurements of that air show CO₂ swinging between about 180 and 300 ppm over 800,000 years. It tracks temperature through each ice age cycle.',
        board: {
          title: 'The 800,000-year record',
          lines: [
            'Ice ages (glacial): CO₂ about 180 ppm',
            'Warm spells between ice ages: about 280–300 ppm',
            'Never above about 300 ppm in 800,000 years',
            'Today: over 420 ppm',
          ],
        },
      },
      { say: 'What paces the ice ages? Regular wobbles in Earth’s orbit shift where sunlight falls, in cycles of 23,000, 41,000 and about 100,000 years.' },
      { say: 'Those wobbles are the pacemaker. But the swings are too big for the sunlight change alone. CO₂ and the ice-albedo feedback amplify them.' },
      {
        check: {
          ask: 'In the ice-core record, orbital changes started the warming that ended ice ages, and CO₂ then rose and added to it. This shows CO₂ is…',
          replies: [
            'Not important, since it came second',
            'A feedback that amplifies warming, and a driver of it today',
            'Unrelated to temperature',
          ],
          right: 1,
          why: 'In the past, warming released CO₂ and the CO₂ amplified the warming. Today we are putting CO₂ in first, by burning fuel, so it acts as the driver. Both are consistent with the same physics.',
        },
      },
      {
        lab: {
          title: 'Reading a cross-section of a tree',
          at: 2,
          intro: 'Come to the sample shelf. Marisol cut a slice from a ponderosa pine on a dry slope. Every ring is a year. Let us read it.',
          steps: [
            {
              do: 'Count the rings from the center to the bark',
              see: 'You count 24 ring pairs: a pale band of fast spring growth and a thin dark band of late growth, each pair one year. The tree was cut in 2020.',
            },
            {
              do: 'Check the width of rings 9 and 10',
              see: 'Rings 9 and 10 are thin, a fraction as wide as the ones on either side of them. Marisol’s notes mark them as the years 2005 and 2006.',
            },
            {
              do: 'Interpret the thin rings',
              ask: 'On a dry slope, what most likely caused two thin rings in a row?',
              replies: ['Two years of drought stress', 'Two years of very wet weather', 'A broken calendar'],
              right: 0,
              why: 'A tree on a dry slope is limited by water. In dry years it grows little and lays down a thin ring. Wide rings mean good growth.',
            },
            {
              do: 'Compare it with a second tree from a nearby slope',
              see: 'The second tree shows thin rings in the same two calendar years, 2005 and 2006, with the same ups and downs through the rest of the slice.',
            },
            {
              do: 'Think about what the match means',
              ask: 'Why does matching patterns between two trees make the record stronger?',
              replies: [
                'It shows a shared climate signal, not a quirk of one tree',
                'It proves both trees were the same age',
                'It does not add anything',
              ],
              right: 0,
              why: 'One tree can have a bad year for its own reasons: an insect, a rockslide. When many trees show the same pattern, the cause is the shared climate. That matching is called cross-dating.',
            },
          ],
          record: 'In your own words: how can a tree’s rings tell you about the weather of years you never lived through?',
          after: 'Cross-dating lets scientists link living trees to old beams and logs, and build ring records thousands of years long.',
        },
      },
      { say: 'Some bristlecone pines are over 4,800 years old. Ring records from the Southwest show decades-long droughts, long before weather stations.' },
      { say: 'Ring width is a proxy, not a thermometer. Trees record whatever limits them: drought on a dry slope, summer cold near the treeline.' },
      { say: 'Other archives help too: corals, lake mud with pollen layers, cave stalagmites, and written records. Each has limits, so scientists compare many.' },
      {
        say: 'Now put today next to the past. The speed matters as much as the level. At the end of the last ice age, CO₂ climbed over thousands of years.',
        board: {
          title: 'Comparing rates of change',
          lines: [
            'End of the last ice age: CO₂ rose roughly 90 ppm in 9,000 years',
            'Rate = 90 ÷ 9,000 = 0.01 ppm per year',
            'Recent years: about 2.4 ppm per year',
            'Ratio: 2.4 ÷ 0.01 = 240 times faster',
          ],
        },
      },
      {
        solve: {
          title: 'How much faster is the rise today?',
          prompt: 'Suppose CO₂ rose 60 ppm over 10,000 years at the end of an ice age (a slower, simpler case). Today it rises about 2.4 ppm a year. How many times faster is today’s rate?',
          answer: 400,
          tolerance: 5,
          unit: 'times',
          hints: [
            'Past rate = 60 ppm ÷ 10,000 years = ? ppm per year.',
            '0.006 ppm a year. Now divide 2.4 by 0.006.',
          ],
          solution: 'Past rate: 60 ÷ 10,000 = 0.006 ppm per year. Today’s: 2.4 ppm per year. 2.4 ÷ 0.006 = 400 times faster. The real deglacial figure on the board gives 240.',
          after: 'Core air blurs over decades to centuries, so this compares averages. Even so, today’s rise is far faster than the natural changes in the ice record.',
        },
      },
      {
        check: {
          ask: 'Why do scientists use several proxies, such as ice, rings and corals, rather than just one?',
          replies: [
            'To cross-check each proxy’s limits, since each has its own errors',
            'Because one proxy is always enough',
            'So that they can avoid dating any of them',
          ],
          right: 0,
          why: 'Each proxy has its own blind spots, like the season it records. If independent archives agree, the finding is much more reliable.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how an ice core and a tree ring each record the past, and one limit of each.',
          example: 'An ice core traps ancient air bubbles in layered snow, but it only exists where ice has built up. A tree ring records growth each year, but it mostly reflects the one factor that limits that tree.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Proxies like ice cores and tree rings record past climate. They are calibrated against modern measurements and checked against each other.',
      'Ice-core bubbles hold ancient air. For 800,000 years CO₂ stayed between about 180 and 300 ppm. It is over 420 ppm now.',
      'Orbital cycles pace the ice ages. CO₂ and the ice-albedo feedback amplify them.',
      'Wide tree rings mean good growth and thin rings mean stress. Matching patterns across trees, cross-dating, make the record dependable.',
    ],
    words: [
      { term: 'proxy', means: 'a natural record, such as an ice core or tree ring, that preserves information about past climate' },
      { term: 'ice core', means: 'a long cylinder of ice drilled from an ice sheet, holding layers and trapped air from the past' },
      { term: 'dendrochronology', means: 'the science of dating and reading tree rings' },
      { term: 'cross-dating', means: 'matching ring patterns between trees to fix each ring to an exact year' },
      { term: 'glacial', means: 'a cold period of an ice age, when large ice sheets cover land' },
      { term: 'orbital cycles', means: 'regular changes in Earth’s orbit and tilt that pace the ice ages' },
    ],
    homework: {
      deed: 'Read the rings of a stump or a log',
      how: 'Find a cut stump, log or firewood end. Photograph it. Count the rings from the center, mark every tenth ring with a dot, and note two thick and two thin ones. Guess what a thin ring might mean. If you know the year it was cut, work out which years the thin rings were.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'envs201-4',
    title: 'Models, projections and adaptation',
    minutes: 14,
    goals: [
      'Explain what a climate model is and how it is tested',
      'Calculate equilibrium warming from a CO₂ concentration and a climate sensitivity',
      'Distinguish mitigation from adaptation and read scenario projections honestly',
    ],
    steps: [
      {
        say: 'We know how the system works and what it did. The last question is what comes next. No one can be sure, but models give us a disciplined way to ask.',
        board: {
          title: 'ENVS 201 · Lesson 4: Models and the future',
          lines: [
            'What a model is, and how it is tested',
            'Forcing and climate sensitivity',
            'Scenarios: what depends on our choices',
            'Mitigation and adaptation',
          ],
        },
      },
      { say: 'In my field we plan around models all the time. How many salmon can be taken this year? A model answers it, with a margin for error stated up front.' },
      { say: 'A model is a simplified, working copy of something real. It is not the truth. It is a tool for a particular question, judged by how well it answers.' },
      { say: 'A climate model splits air, ocean, ice and land into boxes, often 100 km or so across. In each box it solves the physics of energy, motion and water.' },
      {
        say: 'Start simple. Add greenhouse gas and the planet takes in more than it sends out. That imbalance is a forcing, in watts per square meter.',
        board: {
          title: 'Forcing and climate sensitivity',
          lines: [
            'CO₂ forcing: ΔF = 5.35 × ln(C ÷ C₀)  W/m²',
            'Doubling CO₂: 5.35 × ln 2 = 3.7 W/m²',
            'Climate sensitivity: warming for each doubling of CO₂',
            'Best estimate: about 3 °C per doubling (likely 2.5–4)',
            'ΔT = 3 °C × log₂(C ÷ C₀)',
          ],
        },
      },
      { say: 'CO₂’s effect is logarithmic: each doubling adds about the same warming. 280 to 560 ppm gives about 3 °C. 560 to 1,120 adds about 3 more.' },
      {
        solve: {
          title: 'Warming from today’s CO₂',
          prompt: 'CO₂ was about 280 ppm before industry and is now over 420 ppm; use 420. With a climate sensitivity of 3 °C per doubling, find the eventual warming: ΔT = 3 × log₂(420 ÷ 280). Give it to one decimal.',
          answer: 1.8,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            '420 ÷ 280 = 1.5. How many doublings is that? log₂(1.5).',
            'log₂(1.5) = ln(1.5) ÷ ln(2) = 0.585. Multiply by 3.',
          ],
          solution: '420 ÷ 280 = 1.5. log₂(1.5) = 0.585 doublings. ΔT = 3 × 0.585 = 1.75, about 1.8 °C once the climate has fully adjusted.',
          after: 'The world has warmed about 1.3 °C so far. The oceans are still catching up, and some sunlight-blocking air pollution holds back the rest.',
        },
      },
      { say: 'That gap matters. The climate does not respond at once. The ocean takes decades to warm, so today’s warming lags the CO₂ already added.' },
      {
        check: {
          ask: 'Models cannot say whether it will rain on a given day next month, yet scientists trust them for the average climate in 2050. Why?',
          replies: [
            'Averages over many years are far more predictable than single days',
            'Because the models are perfect',
            'Because weather has no connection to climate',
          ],
          right: 0,
          why: 'Like a coin: you cannot call one flip, but you can say a thousand will come out near half heads. Weather is chaotic day to day, while climate is a long-run average.',
        },
      },
      { say: 'How do we know models work? We run them on the past, a hindcast, and see if they match what happened. Projections from the 1970s and 80s held up well.' },
      {
        say: 'The biggest unknown is not the physics. It is what we will emit. So projections come as scenarios, from low to high emissions.',
        board: {
          title: 'Warming by 2081–2100 vs 1850–1900 (IPCC 2021)',
          lines: [
            'SSP1-2.6, strong cuts: about 1.8 °C (1.3–2.4)',
            'SSP2-4.5, middle road: about 2.7 °C (2.1–3.5)',
            'SSP5-8.5, very high emissions: about 4.4 °C (3.3–5.7)',
            'Ranges show uncertainty. The scenarios show our choices.',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the scenario printouts',
          at: 0,
          intro: 'At the demonstration table, three printed curves lie side by side: warming since 1850–1900 out to 2100 under low, middle and very high emissions.',
          steps: [
            {
              do: 'Read the three curves over 2081–2100',
              see: 'Averaged over those years, the low line sits near 1.8 °C, the middle near 2.7 °C and the high near 4.4 °C, each with a shaded band around it.',
            },
            {
              do: 'Ask why the lines differ',
              ask: 'What mainly makes the lines end in different places?',
              replies: [
                'Different assumptions about how much we emit',
                'The model changed its physics on each line',
                'Random errors',
              ],
              right: 0,
              why: 'The same physics ran all three. The scenarios differ in the greenhouse gases fed in, which depend on human choices about energy, land and policy.',
            },
            {
              do: 'Look at the first twenty years',
              see: 'Near the start, the three curves almost overlap. They fan out only in the second half of the century.',
            },
            {
              do: 'Explain the overlap',
              ask: 'Why are the near-term projections so similar?',
              replies: [
                'Emissions do not matter until after 2050',
                'The ocean and gases already in the air lock in the next few decades',
                'The graph is wrong',
              ],
              right: 1,
              why: 'Today’s CO₂ is already in the air and the oceans are slow to respond, so the next decades are mostly set. Our choices matter most for the second half of the century.',
            },
          ],
          record: 'In your own words: which part of a projection comes from the physics, and which part from human choices?',
          after: 'A scenario is not a prediction of what will happen. It is an if-then: if we emit this much, here is the world that results.',
        },
      },
      { say: 'Real uncertainty remains, and honest scientists say so. Clouds, ice sheets and tipping points are hard to model. The range is wide, not a coin toss.' },
      {
        say: 'There are two ways to respond to a changing climate. Mitigation cuts the cause. Adaptation prepares for the effects. We need both.',
        board: {
          title: 'Mitigation and adaptation',
          lines: [
            'Mitigation: cut greenhouse gases or take them out of the air',
            '  clean power, efficiency, less forest loss',
            'Adaptation: reduce harm from the changes already coming',
            '  sea walls, heat plans, drought-tolerant crops, flood maps',
          ],
        },
      },
      {
        check: {
          ask: 'A city plants shade trees, sets up cooling centers and updates its flood maps. These are examples of…',
          replies: ['Mitigation', 'Adaptation', 'Cross-dating', 'Albedo'],
          right: 1,
          why: 'They reduce harm from changes already underway, so they are adaptation. Mitigation would cut the emissions that cause the change in the first place.',
        },
      },
      { say: 'Farmers, insurers and planners already use projections: what to plant, where to build, what to charge. Adaptation has limits, and costs fall unevenly.' },
      {
        explain: {
          ask: 'In your own words: why does a projection come as several scenarios instead of one number?',
          look: ['scenario', 'emissions', 'choices', 'uncertainty', 'physics'],
          model: 'The physics is the same in each run, but we do not know how much greenhouse gas people will emit. Scenarios show the results of different choices, and the ranges show the remaining scientific uncertainty.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A climate model solves the physics of air, ocean, ice and land on a grid. It is tested by hindcasts and against measurements.',
      'CO₂’s effect is logarithmic: about 3 °C for each doubling, best estimate, so ΔT = 3 × log₂(C ÷ C₀).',
      'Scenarios are if-then paths set by human emissions. The next decades are mostly locked in, and later ones depend on our choices.',
      'Mitigation cuts the cause and adaptation reduces harm. Both are needed.',
    ],
    words: [
      { term: 'climate model', means: 'a computer program that solves the physics of the atmosphere, oceans, ice and land to simulate climate' },
      { term: 'forcing', means: 'a change in the energy balance of Earth, in watts per square meter, such as from added CO₂' },
      { term: 'climate sensitivity', means: 'the eventual warming for each doubling of atmospheric CO₂' },
      { term: 'scenario', means: 'an assumed path of future emissions and society, used as an input to projections' },
      { term: 'mitigation', means: 'actions that reduce greenhouse gas emissions or remove them from the air' },
      { term: 'adaptation', means: 'actions that reduce harm from climate changes that are happening or expected' },
    ],
    homework: {
      deed: 'Look up your own area’s climate projection',
      how: 'Search for your county or state’s climate projection. The free NOAA Climate Explorer works well. Look at one number, like extra hot days by 2050 under a low and a high emissions scenario. Write what changes and one adaptation your town could use.',
      link: 'https://crt-climate-explorer.nemac.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'How much sunlight does a planet absorb per square meter, averaged over the globe, if S = 1,361 W/m² and its albedo is 0.30?',
    replies: ['1,361 W/m²', '340 W/m²', '954 W/m²', '238 W/m²'],
    right: 3,
    why: 'Divide by 4 for the sphere, then multiply by (1 − 0.30): 1,361 ÷ 4 × 0.70 = 238 W/m². 340 is the average before reflection.',
  },
  {
    ask: 'Without greenhouse gases, Earth’s surface would average about −18 °C. The actual average is about +15 °C. What explains the difference?',
    replies: [
      'The Sun is brighter than we calculate',
      'The ozone layer traps heat',
      'Greenhouse gases absorb outgoing infrared and send part of it back',
      'The oceans make heat',
    ],
    right: 2,
    why: 'Greenhouse gases hold back infrared leaving the surface, so the surface has to be warmer to shed the same energy. That adds about 33 °C.',
  },
  {
    ask: 'In which case does melting ice raise sea level?',
    replies: ['Ice on top of Greenland', 'Ice floating in the Arctic Ocean', 'Ice floating in a glass', 'None of them'],
    right: 0,
    why: 'Land ice adds new water to the sea. Floating ice already displaces its own weight, so melting it changes the level very little.',
  },
  {
    ask: 'Humans emit about 11 GtC a year and about 45% stays in the air. With 2.13 GtC per ppm, about how many ppm does CO₂ rise per year?',
    replies: ['5.2 ppm', '11 ppm', '2.3 ppm', '0.2 ppm'],
    right: 2,
    why: '11 × 0.45 = 4.95 GtC stays in the air. 4.95 ÷ 2.13 ≈ 2.3 ppm. If all of it stayed, the rise would be about 5.2 ppm.',
  },
  {
    ask: 'Ocean pH falls from 8.2 to 8.1. By what factor does the hydrogen ion concentration change?',
    replies: ['It falls by 10%', 'It is multiplied by about 1.26', 'It is multiplied by 10', 'It does not change'],
    right: 1,
    why: 'pH is logarithmic: a drop of 0.1 multiplies [H⁺] by 10^0.1 ≈ 1.26, a rise of about 26%. A full unit would multiply it by 10.',
  },
  {
    ask: 'A tree-ring series from one dry-slope pine shows a thin ring in 2012. Ten other pines nearby show the same thin ring. What is the best conclusion?',
    replies: [
      'That tree had an insect problem',
      'A shared stress, like drought, hit that year',
      'Rings do not show years',
      'It was a very wet year',
    ],
    right: 1,
    why: 'When many trees on similar sites show the same pattern, the cause is shared climate rather than something specific to one tree. Thin rings mean stress on a water-limited slope.',
  },
  {
    ask: 'In ice-core records over 800,000 years, CO₂ never went above about 300 ppm. What does today’s level of over 420 ppm tell us?',
    replies: [
      'It is within the natural range',
      'It is a measurement error',
      'It only applies to cities',
      'It is higher than anything in that whole record',
    ],
    right: 3,
    why: 'Bubbles in the ice show ancient air. Today’s CO₂ is well above the whole range in that record, and it rose far faster than any natural change in it.',
  },
  {
    ask: 'Using ΔT = 3 °C × log₂(C ÷ C₀), what is the eventual warming if CO₂ rises from 280 ppm to 560 ppm?',
    replies: ['3 °C', '1.5 °C', '6 °C', '0.5 °C'],
    right: 0,
    why: '560 ÷ 280 = 2, which is one doubling, so ΔT = 3 × 1 = 3 °C. Each further doubling would add about another 3 °C.',
  },
  {
    ask: 'Two projections for late this century differ by about 2.6 °C: one shows about 1.8 °C of warming and the other about 4.4 °C. What mainly explains the gap?',
    replies: [
      'Different assumptions about future emissions',
      'The models disagree on basic physics',
      'One was run on a faster computer',
      'Random errors that cannot be reduced',
    ],
    right: 0,
    why: 'These are the low and very high emissions scenarios. The physics is the same in both, but they assume very different amounts of greenhouse gas.',
  },
  {
    ask: 'Which pair correctly matches an action with its type?',
    replies: [
      'Building a sea wall: mitigation',
      'Switching a power plant to solar: adaptation',
      'Planting drought-tolerant crops: mitigation',
      'Building a sea wall: adaptation',
    ],
    right: 3,
    why: 'A sea wall reduces harm from rising seas, so it is adaptation. Switching power to solar cuts emissions, so it is mitigation. Drought-tolerant crops are adaptation.',
  },
];
