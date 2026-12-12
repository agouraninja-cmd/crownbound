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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'envs201-5',
    title: 'Practice: the energy balance on three worlds',
    minutes: 14,
    goals: [
      'Work the energy balance for any planet from its sunlight and albedo',
      'Catch the four classic slips in a radiation calculation',
      'Use the gap between calculated and real temperature as evidence of a greenhouse effect',
    ],
    steps: [
      {
        say: 'Welcome back to the Compass Room. Unit one taught you the balance once, on Earth. Today we run it until the steps are automatic.',
        board: {
          title: 'ENVS 201 · Lesson 5: Three worlds',
          lines: [
            'Absorbed = (S ÷ 4)(1 − α)',
            'Emitted = σT⁴, with T in kelvin',
            'Set them equal and solve: T = (absorbed ÷ σ)^¼',
            'Compare with the real surface temperature',
          ],
        },
      },
      { say: 'In my old job I checked fish counts the same way every season. Same method, new river. Mastery comes from repeating a method on new cases.' },
      { say: 'Our new cases are Mars and Venus. They sit at different distances from the Sun, so S changes. Sunlight falls off with the square of the distance.' },
      { say: 'Before the worked case, one fact to carry. S for each planet is Earth’s 1,361 divided by its distance squared, with distance in Earth units.' },
      {
        say: 'Here is Mars, worked in full. Watch each line. I will leave Venus for you.',
        board: {
          title: 'Mars: worked case',
          lines: [
            'S = 1,361 ÷ 1.52² ≈ 590 W/m²   (1.52 × Earth’s distance)',
            'Albedo α ≈ 0.25',
            'Absorbed = (590 ÷ 4)(0.75) ≈ 111 W/m²',
            'T = (111 ÷ 5.67×10⁻⁸)^¼ ≈ 210 K, about −63 °C',
          ],
        },
      },
      { say: 'Mars’s real surface averages about 210 K too, within a few degrees. Its air is thin, so it has almost no greenhouse effect to add.' },
      {
        say: 'Before you try Venus, here are the four slips I see most. Every one of them gives an answer that looks like a number but is wrong.',
        board: {
          title: 'Four classic slips',
          lines: [
            'Forgetting the ÷ 4',
            'Using α where (1 − α) belongs',
            'Putting °C into σT⁴ instead of kelvin',
            'Taking the square root once, not twice',
          ],
        },
      },
      {
        check: {
          ask: 'A student plugs T = 15 (°C) straight into σT⁴ and gets about 0.003 W/m². Which slip is that?',
          replies: [
            'Forgot the ÷ 4',
            'Used °C where kelvin is needed',
            'Used α instead of 1 − α',
            'Took the fourth root once',
          ],
          right: 1,
          why: 'σT⁴ needs kelvin: 15 °C is 288 K, which gives about 390 W/m². Using 15 gives a tiny number, a clear sign the units were wrong.',
        },
      },
      {
        lab: {
          title: 'How far from the lamp?',
          at: 0,
          intro: 'At the demonstration table, a lamp and a light meter sit on a rail marked in centimeters. We will test the square-of-distance rule you just used.',
          steps: [
            {
              do: 'Set the lamp 40 cm from the meter',
              see: 'The meter reads 1,600 lux. This is our Earth-like reference.',
            },
            {
              do: 'Slide the lamp out to 80 cm',
              ask: 'The distance doubled. What do you expect the meter to read?',
              replies: ['800 lux', '400 lux', '200 lux'],
              right: 1,
              why: 'Light spreads over a sphere whose area grows as distance squared. Twice the distance means four times the area, so a quarter of the light: 400 lux.',
            },
            {
              do: 'Read the meter at 80 cm',
              see: 'It reads 400 lux, a quarter of 1,600. Doubling the distance did not halve the light. It quartered it.',
            },
            {
              do: 'Apply it to Mars',
              ask: 'Mars is 1.52 times as far from the Sun as Earth. About what share of Earth’s sunlight does it get?',
              replies: ['66%', '43%', '22%'],
              right: 1,
              why: '1 ÷ 1.52² = 1 ÷ 2.31 ≈ 0.43, so Mars gets about 43% of Earth’s sunlight per square meter.',
            },
          ],
          record: 'In your own words: why does sunlight fall off with the square of the distance, not with the distance itself?',
          after: 'Good. That one rule, the inverse square, explains why the outer planets are so cold.',
        },
      },
      {
        solve: {
          title: 'Venus’s bare temperature',
          prompt: 'Venus gets S ≈ 2,600 W/m² and has an albedo of about 0.77 (thick bright cloud). Find the temperature in kelvin at which it would radiate what it absorbs. Use σ = 5.67×10⁻⁸ and the four steps.',
          answer: 227,
          tolerance: 2,
          unit: 'K',
          hints: [
            'Absorbed = (2,600 ÷ 4)(1 − 0.77) = 650 × 0.23.',
            'That is about 150 W/m². Now T = (150 ÷ 5.67×10⁻⁸)^¼, two square roots in a row.',
          ],
          solution: 'Absorbed = 650 × 0.23 = 149.5 W/m². T⁴ = 149.5 ÷ 5.67×10⁻⁸ = 2.64×10⁹. T ≈ 227 K, about −46 °C. Venus is nearer the Sun, but its bright clouds reflect most of the light.',
          after: 'Surprising, right? Venus absorbs less sunlight than Earth does. Hold on to that for a moment.',
        },
      },
      { say: 'Notice the oddity. Venus absorbs about 150 W/m², far less than Earth’s 238, yet it is the hottest planet. Absorbed sunlight is not the whole story.' },
      { say: 'Venus’s real surface is about 737 K, hot enough to melt lead. The gap is over 500 K. Its air is mostly CO₂, at about 90 times Earth’s pressure.' },
      {
        say: 'So the gap is information. Read it off like a table. Mars, almost none. Earth, about 33 K. Venus, over 500 K. The air decides.',
        board: {
          title: 'Calculated vs real surface temperature',
          lines: [
            'Mars:  210 K calculated,  about 210 K real',
            'Earth: 255 K calculated,  about 288 K real (gap ≈ 33 K)',
            'Venus: 227 K calculated,  about 737 K real (gap ≈ 510 K)',
            'The thicker the heat-trapping air, the bigger the gap',
          ],
        },
      },
      {
        check: {
          ask: 'Why is Venus’s real surface far hotter than its calculated 227 K?',
          replies: [
            'It is much closer to the Sun than we assumed',
            'Its thick CO₂ air traps outgoing infrared',
            'Its clouds absorb all sunlight',
            'The formula does not work for other planets',
          ],
          right: 1,
          why: 'The formula held up: it fits Mars and Earth. Venus’s dense CO₂ atmosphere holds back so much outgoing heat that the surface must be far hotter to shed what it takes in.',
        },
      },
      { say: 'Here is a habit that protects you. Test your method on a known case first. If it cannot reproduce Earth’s 255 K, it is wrong on every planet.' },
      { say: 'Other habits: write units on every line, and ask if the answer is plausible. A bare-planet temperature of 2,000 K or 5 K should stop you cold.' },
      { say: 'One more use of the method: sensitivity tests. Change one input a little and see how much the answer moves. That tells you which inputs matter most.' },
      {
        solve: {
          title: 'A brighter Sun',
          prompt: 'Suppose the Sun’s output rose by 1%, so Earth absorbs 1% more than 238.2 W/m² (about 240.6). By how many kelvin does the bare-Earth temperature, 254.6 K before, rise? Use T = (E ÷ σ)^¼ for the new value, then subtract.',
          answer: 0.6,
          tolerance: 0.1,
          unit: 'K',
          hints: [
            'New E = 238.2 × 1.01 ≈ 240.6 W/m². Find T for that, then subtract 254.6.',
            'Shortcut: T goes as E to the one-fourth power, so a 1% rise in E gives about a 0.25% rise in T. Take 0.25% of 254.6.',
          ],
          solution: 'T = (240.6 ÷ 5.67×10⁻⁸)^¼ ≈ 255.2 K. The rise is about 0.6 K. Quick check: 0.25% of 254.6 K is 0.64 K.',
          after: 'Because of the fourth power, the planet is a stiff thermostat. A 1% change in sunlight is only a fraction of a degree.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of the energy balance method, then name the slip you are most likely to make and how you will catch it.',
          example: 'Mine: 1. Absorbed = (S ÷ 4)(1 − α). 2. Set equal to σT⁴. 3. Fourth root. 4. Compare with the real temperature. I might forget the ÷ 4, so I will check Earth first.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The method never changes: absorbed (S ÷ 4)(1 − α), set equal to σT⁴, solve for T in kelvin, compare with reality.',
      'Sunlight falls with the square of the distance. Mars gets about 43% of Earth’s per square meter.',
      'The usual slips are the ÷ 4, α for 1 − α, °C for kelvin, and one square root instead of two.',
      'The gap between calculated and real temperature measures the greenhouse effect: about 0 on Mars, 33 K on Earth, over 500 K on Venus.',
    ],
    words: [
      { term: 'inverse-square law', means: 'intensity of light or radiation falls with the square of the distance from its source' },
      { term: 'effective temperature', means: 'the temperature at which a planet would radiate the energy it absorbs, ignoring greenhouse effects' },
      { term: 'sanity check', means: 'a quick test that an answer is plausible, such as right units and a sensible size' },
      { term: 'kelvin', means: 'the absolute temperature scale, °C + 273, required in σT⁴' },
    ],
    homework: {
      deed: 'Build a three-planet energy balance spreadsheet',
      how: '1. Open a spreadsheet (Google Sheets or Excel). 2. Make columns: planet, S, albedo, absorbed, T in kelvin. 3. Enter Mars, Earth and Venus from today. 4. Use the formulas =S/4*(1-albedo) and =(absorbed/5.67E-8)^0.25. 5. Check that Earth gives about 255 K. 6. Add Mercury (S ≈ 9,100 W/m², albedo ≈ 0.09) and note its answer. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'envs201-6',
    title: 'Practice: carbon and sea-level arithmetic',
    minutes: 14,
    goals: [
      'Convert between gigatons of carbon, gigatons of CO₂ and ppm without mixing units',
      'Turn a mass of melting ice into millimeters of sea level',
      'Explain why cutting emissions slows the rise in CO₂ but does not stop it',
    ],
    steps: [
      {
        say: 'Today is bookkeeping. Climate numbers arrive in different units and are easy to get wrong. We will practice switching between them safely.',
        board: {
          title: 'ENVS 201 · Lesson 6: Carbon and sea-level arithmetic',
          lines: [
            '1 GtC = 3.67 GtCO₂   (44 ÷ 12)',
            '1 ppm of CO₂ ≈ 2.13 GtC in the air',
            'Ocean area ≈ 3.6 × 10¹⁴ m²',
            '1 mm of sea level ≈ 360 Gt of water',
          ],
        },
      },
      { say: 'In salmon work, mixing up fish counted with fish tagged ruins a season of data. In climate work, the usual mix-up is carbon versus carbon dioxide.' },
      { say: 'A CO₂ molecule weighs 44 units, but only 12 of them are the carbon atom. So a ton of carbon becomes 44 ÷ 12 = 3.67 tons of CO₂.' },
      {
        say: 'Reports use both. Some say GtC, gigatons of carbon. Others say GtCO₂. Always find the unit before you compare two numbers.',
        board: {
          title: 'Which unit is it?',
          lines: [
            'GtC → GtCO₂: multiply by 3.67',
            'GtCO₂ → GtC: divide by 3.67',
            'Fossil CO₂ emissions today: about 37 GtCO₂ a year',
            'The same thing, as carbon: about 10 GtC a year',
          ],
        },
      },
      {
        check: {
          ask: 'A report says emissions were 44 GtCO₂ and another says 12 GtC for the same source. Are they consistent?',
          replies: [
            'No, 44 and 12 are very different',
            'Yes, 12 GtC × 3.67 = 44 GtCO₂',
            'Yes, but only if you divide 44 by 2',
            'No, the unit GtC is not real',
          ],
          right: 1,
          why: '12 × 3.67 ≈ 44. They describe the same amount of carbon, once counted as carbon alone and once with its two oxygen atoms.',
        },
      },
      {
        solve: {
          title: 'From CO₂ to carbon',
          prompt: 'A country’s inventory reports 40 GtCO₂ of emissions for the world in a year. How many gigatons of carbon (GtC) is that? Divide by 3.67 and give one decimal.',
          answer: 10.9,
          tolerance: 0.1,
          unit: 'GtC',
          hints: [
            'You are going from the bigger unit, CO₂, to the smaller one, carbon.',
            '40 ÷ 3.67 is a little under 11.',
          ],
          solution: '40 ÷ 3.67 = 10.9 GtC. Carbon is the smaller unit because it leaves out the oxygen. A number in GtCO₂ is always larger than the same thing in GtC.',
          after: 'Nice. A good sanity check: converting to carbon should make the number smaller.',
        },
      },
      { say: 'Only about 45% of what we emit stays in the air. Oceans and land plants take up the rest. Without them, the yearly rise would roughly double.' },
      {
        say: 'Now the chain from emissions to ppm. Take the amount emitted, keep the airborne share, then divide by the GtC that make one ppm.',
        board: {
          title: 'Emissions → ppm',
          lines: [
            '1. Put the emissions in GtC',
            '2. Multiply by the airborne fraction (about 0.45)',
            '3. Divide by 2.13 GtC per ppm',
            'Remember the rest goes into oceans and land',
          ],
        },
      },
      {
        solve: {
          title: 'The yearly rise in CO₂',
          prompt: 'Emissions are 36 GtCO₂ in a year. About 45% stays in the air. Using 3.67 GtCO₂ per GtC and 2.13 GtC per ppm, how many ppm does CO₂ rise? Give one decimal.',
          answer: 2.1,
          tolerance: 0.1,
          unit: 'ppm',
          hints: [
            '36 ÷ 3.67 is about 9.8 GtC. Now keep 45% of that.',
            '9.8 × 0.45 is about 4.4 GtC. Divide by 2.13.',
          ],
          solution: '36 ÷ 3.67 = 9.8 GtC. × 0.45 = 4.4 GtC in the air. ÷ 2.13 = 2.1 ppm. That is close to the real yearly rise of about 2 to 3 ppm.',
          after: 'And you landed near the measured rise. A model is working when its answer matches the world.',
        },
      },
      {
        say: 'Sea level has its own bookkeeping. Know how much ice is stored on land, and what share of it has moved so far. Both ice sheets are huge.',
        board: {
          title: 'Ice stored on land, as meters of sea level',
          lines: [
            'Greenland ice sheet: about 7 m if all melted',
            'Antarctic ice sheet: about 58 m if all melted',
            'Mountain glaciers: about 0.3 m',
            'Sea level has risen about 0.2 m since 1901',
          ],
        },
      },
      { say: 'Now sea level. Ice on land that melts runs into the sea. To convert, divide the mass of water by the ocean’s area. The handy result: 360 Gt is 1 mm.' },
      {
        solve: {
          title: 'Greenland in millimeters',
          prompt: 'Greenland’s ice sheet has lost roughly 270 Gt of ice in a typical recent year. Using 360 Gt of water per millimeter of sea level, how many millimeters is that? Give two decimals.',
          answer: 0.75,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'Each 360 Gt raises the sea by 1 mm.',
            'So divide 270 by 360.',
          ],
          solution: '270 ÷ 360 = 0.75 mm. Total sea level is rising about 4 mm a year lately, so Greenland alone is a sizable share. The rest comes from other ice and from warming water.',
          after: 'Less than a millimeter sounds tiny. But it repeats every year, and the rate is growing.',
        },
      },
      { say: 'Those ice sheets will not vanish in a century. The question is how fast they lose mass, and satellites now weigh them from orbit to track it.' },
      { say: 'Ice is not the only source. Warm water expands, and that has supplied about half of the rise since 1970. The rest is mostly melting land ice.' },
      {
        lab: {
          title: 'The bathtub model',
          at: 1,
          intro: 'At the stream table, a tank has a tap and a drain. The level stands for CO₂ in the air, the tap for emissions and the drain for natural sinks.',
          steps: [
            {
              do: 'Open the tap to 4 units and the drain to 2',
              see: 'The tank level climbs steadily, since more flows in than out.',
            },
            {
              do: 'Cut the tap by a quarter, to 3 units',
              ask: 'The drain is still at 2. What does the level do now?',
              replies: ['It falls', 'It still rises, but more slowly', 'It stays level'],
              right: 1,
              why: 'Three units in and two out is still a net gain of one. Cutting the inflow slows the rise, but the level keeps rising until inflow no longer exceeds outflow.',
            },
            {
              do: 'Cut the tap to 2 units',
              see: 'The level holds steady. Inflow and outflow match, so there is no net change.',
            },
            {
              do: 'Cut the tap to 1 unit',
              ask: 'What happens to the level?',
              replies: ['It falls slowly', 'It keeps rising', 'Nothing at all'],
              right: 0,
              why: 'With less coming in than draining out, the level falls. CO₂ stops rising only when emissions fall to what the sinks can take, and falls when they go lower.',
            },
          ],
          record: 'In your own words: why does a country that cuts its emissions in half still add CO₂ to the air?',
          after: 'That is a stock and a flow. Emissions are the flow. The CO₂ already in the air is the stock, and it responds slowly.',
        },
      },
      { say: 'Keep the bathtub in mind whenever a headline says emissions fell. The question is always whether the tap is still above the drain.' },
      {
        check: {
          ask: 'A news item says, "Emissions fell 2% this year, so the amount of CO₂ in the air fell." What is wrong with it?',
          replies: [
            'Nothing, the claim is correct',
            'Emissions fell, but they were still positive, so atmospheric CO₂ still rose',
            'CO₂ never changes from year to year',
            'The ocean releases all human CO₂ at once',
          ],
          right: 1,
          why: 'The flow shrank a little, but it was still pouring in, so the stock kept growing. The air’s CO₂ falls only if emissions drop below what the sinks absorb.',
        },
      },
      { say: 'Everything today follows one rule. Write the unit next to every number, and make sure the units cancel to give the one you want.' },
      {
        explain: {
          ask: 'In your own words: how do you convert emissions in GtCO₂ into a rise in ppm, and why is it not 1 to 1?',
          look: ['carbon', '3.67', 'airborne', '2.13', 'ocean'],
          model: 'Divide GtCO₂ by 3.67 to get GtC, keep about 45% that stays in the air since oceans and land take the rest, then divide by 2.13 GtC per ppm. It is not 1 to 1 because the sinks absorb a large share.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A GtC is 3.67 GtCO₂. Check which one a report uses before you compare numbers.',
      'Emissions → ppm: convert to GtC, keep the airborne 45%, divide by 2.13 GtC per ppm.',
      'About 360 Gt of melted land ice raises the ocean 1 mm. Warming water, which expands, supplies about half of the rise since 1970.',
      'CO₂ is a stock and emissions are a flow, so CO₂ rises until emissions fall to the level of the sinks.',
    ],
    words: [
      { term: 'GtC', means: 'gigatons of carbon, one billion metric tons of carbon, the unit of carbon-cycle budgets' },
      { term: 'GtCO₂', means: 'gigatons of carbon dioxide, 3.67 times the same carbon counted as GtC' },
      { term: 'airborne fraction', means: 'the share of emitted CO₂ that stays in the air, about 45%' },
      { term: 'stock and flow', means: 'a stock is an amount held (CO₂ in the air), a flow is the rate it enters or leaves (emissions)' },
      { term: 'thermal expansion', means: 'the rise in sea level as ocean water warms and takes up more space' },
    ],
    homework: {
      deed: 'Convert three climate numbers and check them',
      how: '1. Find three numbers in recent news or a report: one in GtCO₂, one of ice lost in Gt (for example from Greenland), and one more of your choice, such as a CO₂ level in ppm. 2. Write each with its unit. 3. Convert the GtCO₂ number to GtC and the ice number to mm of sea level using today’s factors (3.67 and 360 Gt per mm). 4. Write one line saying whether each conversion made the number bigger or smaller, and why. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'envs201-7',
    title: 'Practice: trends, rates and cross-dating',
    minutes: 14,
    goals: [
      'Calculate a rate of change from two averages and compare it with another record',
      'Tell a trend from year-to-year noise and avoid cherry-picked start years',
      'Cross-date a tree core against a dated one',
    ],
    steps: [
      {
        say: 'Evidence from the past needs careful numbers. Today we practice finding a rate, separating a trend from noise, and cross-dating.',
        board: {
          title: 'ENVS 201 · Lesson 7: Trends, rates, cross-dating',
          lines: [
            'Rate = change ÷ time between the midpoints',
            'Noise: years bounce. The trend is the slow drift.',
            'Start-year trap: where you begin changes the answer',
            'Cross-dating: match patterns to fix the years',
          ],
        },
      },
      { say: 'A rate is a change divided by the time it took. Put both numbers on paper with units, like degrees per decade. A bare number is not a rate.' },
      { say: 'Take two averages: 1991–2000 and 2011–2020. Use the middle of each period, not the end. Those middles are 1995.5 and 2015.5, so twenty years apart.' },
      {
        solve: {
          title: 'A temperature trend at one station',
          prompt: 'A weather station averaged 9.8 °C over 1991–2000 and 10.6 °C over 2011–2020. The two periods’ midpoints are 20 years apart. What is the warming trend in °C per decade?',
          answer: 0.4,
          tolerance: 0.05,
          unit: '°C per decade',
          hints: [
            'The change is 10.6 − 9.8 = 0.8 °C, over 20 years.',
            'Per decade means per 10 years. Divide 0.8 by 2 decades.',
          ],
          solution: 'Change = 0.8 °C over 20 years = 2 decades. 0.8 ÷ 2 = 0.4 °C per decade. Comparing averages smooths out the single hot or cold years.',
          after: 'Good. Comparing decade averages is the most basic and most honest way to report a trend.',
        },
      },
      {
        say: 'Here is the method on one page. It works for temperature, ring widths, sea level or anything else you track over time.',
        board: {
          title: 'Finding a trend from two periods',
          lines: [
            '1. Pick two periods of equal length, ten years or more',
            '2. Average each one',
            '3. Subtract: later average minus earlier average',
            '4. Divide by the years between the midpoints',
          ],
        },
      },
      { say: 'Any one year can mislead. A cold winter is weather. It does not erase a trend, any more than a cold week cancels a warm month.' },
      {
        check: {
          ask: 'Last winter was the coldest in eight years. A friend says this disproves a trend of 0.3 °C of warming per decade. What is the best reply?',
          replies: [
            'He is right, one cold winter ends the trend',
            'A trend is judged over many years. One year barely moves it',
            'Winters have nothing to do with climate',
            'Trends only exist in summer',
          ],
          right: 1,
          why: 'Year-to-year swings of a degree or more are normal. A trend of 0.3 °C a decade is a small slow drift under that noise, so one cold year proves nothing.',
        },
      },
      {
        say: 'The start-year trap is worse. If you begin a chart on an unusually hot year, a flat line follows. Begin on a cold year, and the line leaps.',
        board: {
          title: 'Choosing the window honestly',
          lines: [
            'Use the longest record you can, 30 years or more',
            'Never start on a record high or low without saying so',
            'Try several start years. A real trend survives.',
            'State the years used in the caption',
          ],
        },
      },
      { say: 'Here is a test you can use on anyone, yourself included. Move the start year a few years either way. If the story flips, the story was the start year.' },
      { say: 'Now cross-dating. In dry years a tree grows a thin ring, and every tree in a region records the same dry years. That shared pattern is a fingerprint.' },
      {
        say: 'To date an unknown piece of wood, you slide it along a dated record until the pattern fits. Here is the procedure.',
        board: {
          title: 'Cross-dating a core',
          lines: [
            'Mark the thin and thick rings on both cores',
            'Slide the undated core until the marks line up',
            'Check a second mark, not just the first',
            'Then count off the other rings by years',
          ],
        },
      },
      {
        lab: {
          title: 'Matching two tree cores',
          at: 2,
          intro: 'At the sample shelf are two cores. Core A is a living pine with every year dated. Core B is an old beam with no dates. We will fit B onto A.',
          steps: [
            {
              do: 'Read Core A’s thin rings',
              see: 'Core A shows two thin rings, in 2002 and in 2012, ten years apart. Both were drought summers.',
            },
            {
              do: 'Look at Core B from its inner end',
              see: 'Core B has thin rings at its 12th and 22nd rings counted from the inside, again ten apart. No other pair is spaced like that.',
            },
            {
              do: 'Slide Core B along until the thin rings line up',
              ask: 'B’s 12th ring now lines up with 2002. What year is B’s innermost ring, ring 1?',
              replies: ['1990', '1991', '1992', '2003'],
              right: 1,
              why: 'Ring 12 is 2002, so ring 1 is eleven rings earlier: 2002 − 11 = 1991. Counting fence posts: 12 rings span 11 steps.',
            },
            {
              do: 'Check the other thin ring',
              see: 'B’s 22nd ring should be 2002 + 10 = 2012, matching A’s second thin ring. It does. One fit is a guess, two fits are evidence.',
            },
          ],
          record: 'In your own words: why is matching two thin rings stronger than counting rings on a single tree?',
          after: 'That is cross-dating. It lets researchers date beams from old buildings and trees that died long ago.',
        },
      },
      {
        solve: {
          title: 'Which year is this ring?',
          prompt: 'A core is taken in winter 2020 from a living tree. Its outermost ring is the growing season of 2019. Counting inward, which calendar year is the 47th ring, counting the outermost as ring 1?',
          answer: 1973,
          unit: 'year',
          hints: [
            'Ring 1 is 2019. Ring 2 is 2018. Each step inward is one year earlier.',
            'Ring 47 is 46 steps from ring 1, not 47. So subtract 46 from 2019.',
          ],
          solution: '2019 − 46 = 1973. Ring 1 is 2019, so ring n is 2019 − (n − 1). Counting the rings and not the gaps is the classic off-by-one slip.',
          after: 'Off by one is the commonest slip in dating. Always do a fence-post check.',
        },
      },
      { say: 'Counting has a trap. Ring 12 minus ring 1 is eleven steps, not twelve. Whenever you count items and gaps, ask which one you need.' },
      { say: 'One more check on records: compare rates, not just totals. A shift that took 6,000 years in the ice cores happening in 150 years is a different thing.' },
      {
        check: {
          ask: 'Two records: one shows 80 ppm of CO₂ rising over 6,000 years, another shows 80 ppm over 130 years. What does comparing them show?',
          replies: [
            'They are the same, since both rose 80 ppm',
            'The recent rise was far faster, about 45 times the rate',
            'The older rise was faster',
            'Nothing, since totals are all that matter',
          ],
          right: 1,
          why: '6,000 ÷ 130 is about 46. Same total, but crammed into a far shorter time. How fast a change happens often matters as much as how big it is.',
        },
      },
      { say: 'A last habit: write down the uncertainty. A trend of 0.4 plus or minus 0.1 per decade is honest. A bare 0.4 hides what you do not know.' },
      {
        explain: {
          ask: 'In your own words: how would you check whether a claimed trend is real or just an effect of the start year?',
          look: ['start', 'year', 'longer', 'record', 'several'],
          model: 'I would try several start and end years and use the longest record available. If the trend appears under every sensible window, it is real. If it appears only when I start in one particular year, the start year created it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A rate is a change divided by the time between the midpoints of the periods, with units like °C per decade.',
      'One year is noise. Judge a trend over many years, and move the start year to see whether it survives.',
      'Cross-dating matches a dated pattern to an undated one. Two matching marks are far stronger than one.',
      'Count rings with a fence-post check, and compare rates of change as well as totals.',
    ],
    words: [
      { term: 'rate of change', means: 'the change in a quantity divided by the time it took, such as °C per decade' },
      { term: 'noise', means: 'year-to-year random variation that hides a slow underlying trend' },
      { term: 'cherry-picking', means: 'choosing only the start year or data that supports a conclusion' },
      { term: 'cross-dating', means: 'matching ring patterns between samples to give every ring its exact year' },
      { term: 'off-by-one error', means: 'counting the wrong number of steps, such as rings instead of the gaps between them' },
    ],
    homework: {
      deed: 'Find a local trend and test its start year',
      how: '1. Go to NOAA Climate at a Glance and pick your state (or county or city if listed). 2. Download or read the yearly average temperature for the last 30 to 50 years. 3. Compare the first ten years’ average with the last ten, divide the difference by the years between the two midpoints, and write the trend in °C or °F per decade. 4. Redo it starting five years later. 5. Write two sentences on whether the answer changed. Save the table.',
      link: 'https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'envs201-8',
    title: 'Practice: forcing, sensitivity and checking a claim',
    minutes: 14,
    goals: [
      'Compute forcing and eventual warming for any CO₂ concentration and sensitivity',
      'Judge how the answer changes across the likely sensitivity range',
      'Test a graph or claim for truncated axes and cherry-picked windows',
    ],
    steps: [
      {
        say: 'Last lesson of the practice unit. We run the model formulas on new numbers, then turn the same skepticism on claims in the news.',
        board: {
          title: 'ENVS 201 · Lesson 8: Forcing, sensitivity, claims',
          lines: [
            'Forcing: ΔF = 5.35 × ln(C ÷ C₀)  W/m²',
            'Warming: ΔT = S × log₂(C ÷ C₀)',
            'S is sensitivity: likely 2.5–4 °C per doubling',
            'Then check the claim: axes, window, source',
          ],
        },
      },
      {
        say: 'Before the arithmetic, a reminder about the natural log. ln(2) is 0.693, so a doubling gives 5.35 × 0.693, which is 3.7 W/m².',
        board: {
          title: 'Log reminders',
          lines: [
            'ln(2) = 0.693     ln(1.5) = 0.405',
            'log₂(x) = ln(x) ÷ ln(2)',
            'log₂(2) = 1      log₂(4) = 2      log₂(1.5) = 0.585',
            'Doubling CO₂: ΔF = 5.35 × 0.693 = 3.7 W/m²',
          ],
        },
      },
      { say: 'Two formulas, both from unit one. Today you will use them as an engineer would, with a range of inputs, not a single hopeful number.' },
      {
        solve: {
          title: 'Forcing from a rise to 500 ppm',
          prompt: 'CO₂ goes from 420 ppm to 500 ppm. Using ΔF = 5.35 × ln(C ÷ C₀), what is the added forcing in W/m²? Give two decimals. The natural log is the ln button on a calculator.',
          answer: 0.93,
          tolerance: 0.02,
          unit: 'W/m²',
          hints: [
            'C ÷ C₀ = 500 ÷ 420 = 1.19.',
            'ln(1.19) = 0.174. Multiply by 5.35.',
          ],
          solution: '500 ÷ 420 = 1.190. ln(1.190) = 0.1744. 5.35 × 0.1744 = 0.93 W/m². A doubling gives 3.7, so this is about a quarter of a doubling.',
          after: 'Good. The log means each added ppm matters a little less than the one before, but never stops mattering.',
        },
      },
      { say: 'Next, the warming formula uses log base 2, which counts doublings. On a calculator, log₂(x) is ln(x) divided by ln(2). Keep both steps in view.' },
      { say: 'Now warming. Sensitivity is uncertain, so scientists give a range. The likely range is 2.5 to 4 °C per doubling, with 3 as the central estimate.' },
      {
        solve: {
          title: 'The high end of sensitivity',
          prompt: 'CO₂ stabilizes at 700 ppm, from 280 before industry. Using ΔT = S × log₂(C ÷ C₀) with a high sensitivity S = 4 °C per doubling, what is the eventual warming? One decimal.',
          answer: 5.3,
          tolerance: 0.1,
          unit: '°C',
          hints: [
            '700 ÷ 280 = 2.5. log₂(2.5) = ln(2.5) ÷ ln(2) = 1.32 doublings.',
            'Multiply 1.32 by 4.',
          ],
          solution: '700 ÷ 280 = 2.5. log₂(2.5) = 1.32. ΔT = 4 × 1.32 = 5.3 °C. With S = 2.5 the same CO₂ gives 3.3 °C, and with S = 3, 4.0 °C.',
          after: 'The same concentration gives 3.3 to 5.3 °C, depending on sensitivity. That range is real, and honest reports show it.',
        },
      },
      { say: 'Why does the range exist? Clouds, ice and water vapor respond in ways that are hard to pin down, and feedbacks multiply small differences.' },
      {
        say: 'Notice what the range tells you. Even the low end is a lot of warming. When uncertainty is on one side of a risk, it is not a reason to relax.',
        board: {
          title: '700 ppm, three sensitivities',
          lines: [
            'S = 2.5 °C per doubling → about 3.3 °C',
            'S = 3 °C per doubling → about 4.0 °C',
            'S = 4 °C per doubling → about 5.3 °C',
            'Uncertain does not mean harmless',
          ],
        },
      },
      {
        check: {
          ask: 'A speaker says, "Scientists are unsure about sensitivity, so we can ignore the problem." What does the 2.5–4 °C range actually show?',
          replies: [
            'That warming may be zero',
            'That even the low end of the likely range means serious warming at 700 ppm',
            'That models are random',
            'That sensitivity is exactly 3',
          ],
          right: 1,
          why: 'The uncertainty is about how much, not whether. The low end of the likely range still gives over 3 °C at 700 ppm, a very different world from today.',
        },
      },
      { say: 'Charts persuade quickly. Before you share or cite one, take it apart, the way a field biologist checks a count before it goes in the report.' },
      { say: 'Now claims. In my field a bad survey can shut a fishery. In climate, the same care protects you from charts built to persuade, not inform.' },
      {
        lab: {
          title: 'Same data, two charts',
          at: 0,
          intro: 'At the demonstration table, two charts of one temperature record lie side by side. One looks calm, the other alarming. Let us find out why.',
          steps: [
            {
              do: 'Read the axis of the flat chart',
              see: 'Its vertical axis runs from 0 to 100 °C, so a 1 °C rise looks like a hairline.',
            },
            {
              do: 'Read the axis of the steep chart',
              see: 'Its axis runs from 13.5 to 15.0 °C. The same data now climbs the whole chart.',
            },
            {
              do: 'Decide which is misleading',
              ask: 'Which choice of axis is the fair one for temperature change?',
              replies: [
                'Either can mislead, so label the axis and show the data’s true range',
                'Only the 0 to 100 axis is honest',
                'Only the zoomed axis is honest',
              ],
              right: 0,
              why: 'Zero is not special for temperature in °C. A fair chart uses a range that shows the data clearly, labels the axis and reports the change in numbers as well.',
            },
            {
              do: 'Look at a window that starts on a record hot year',
              see: 'A third chart starts at a spike year and shows a flat line for 12 years. The full 40 years behind it climbs steadily.',
            },
            {
              do: 'Name the trick',
              ask: 'What did the third chart do?',
              replies: ['Used a different thermometer', 'Cherry-picked the start year', 'Averaged too many years'],
              right: 1,
              why: 'Starting on an unusually hot year makes the next years look flat. The full record, or several different windows, shows the real trend.',
            },
          ],
          record: 'In your own words: what are two questions you will ask about any chart before you trust it?',
          after: 'Axes, windows, and sources. Those three questions catch most bad charts, whichever way they lean.',
        },
      },
      {
        say: 'Here is my short list for any claim. Where does the number come from? What is the time window? Is the source an agency or a person selling something?',
        board: {
          title: 'The claim checklist',
          lines: [
            'Source: who measured it, and can I find the data?',
            'Window: is the period long enough and fairly chosen?',
            'Axis: does the chart show the data’s real range?',
            'Match: does the claim say what the data says?',
          ],
        },
      },
      { say: 'Take a popular claim: "It was the Sun." Test it. Satellites have measured the Sun’s output since 1978, and it has not risen. It cycles by about 0.1%.' },
      { say: 'A claim like that has a form: this other thing caused it. Ask what that thing did over the same years, and whether it moved the right way.' },
      {
        check: {
          ask: 'Satellites show the Sun’s output has not trended up since 1978, while Earth has warmed. What follows for the claim that the Sun caused it?',
          replies: [
            'It is supported, since the Sun is the main energy source',
            'It does not fit the data, since the Sun did not trend up',
            'It proves the satellites were wrong',
            'It shows the warming is not real',
          ],
          right: 1,
          why: 'A cause must change the right way at the right time. The Sun is vital, but its output did not rise as temperatures did, so it cannot explain the recent warming.',
        },
      },
      {
        note: {
          prompt: 'Write your own claim checklist in four questions you will ask before believing a climate chart or headline.',
          example: 'Who made the data? How long is the window and who chose it? Is the axis fair? Does the headline say what the numbers say?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Forcing is 5.35 × ln(C ÷ C₀), and warming is S × log₂(C ÷ C₀), where S is sensitivity.',
      'Run formulas over a range. At 700 ppm, S from 2.5 to 4 gives about 3.3 to 5.3 °C. Uncertainty is about how much, not whether.',
      'Check any chart for its axis, its window and its source before you trust it.',
      'A cause must move the right way at the right time. The Sun’s output has not trended up since 1978.',
    ],
    words: [
      { term: 'natural logarithm', means: 'the ln function, the power to which e is raised to give a number, used in the forcing formula' },
      { term: 'truncated axis', means: 'a chart axis that starts above zero, which can exaggerate or hide a change if unlabeled' },
      { term: 'source', means: 'who produced a number or chart and where its data can be found' },
      { term: 'likely range', means: 'in IPCC language, the range with at least a two-in-three chance of containing the true value' },
    ],
    homework: {
      deed: 'Fact-check one climate chart or headline',
      how: '1. Find one climate chart or headline from news, social media or a report. 2. Write its source, time window and axis range. 3. Look for the original data at NOAA, NASA or another agency. 4. Redraw or describe it with a fair window. 5. Write four sentences: what it claims, what the data shows, what is fair, what is missing. Save the page.',
      link: 'https://climate.nasa.gov/vital-signs/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'envs201-9',
    title: 'On the job: a grower asks about frost dates',
    minutes: 14,
    goals: [
      'Pull frost dates and growing degree days from official climate data',
      'Compute growing degree days and the frost-free season for a farm',
      'Write a short, honest note to a grower that gives a trend and its limits',
    ],
    steps: [
      {
        say: 'Welcome to the working half of the class. Today a grower asks whether spring frosts are ending earlier. Climate becomes a job here.',
        board: {
          title: 'ENVS 201 · Lesson 9: The grower’s question',
          lines: [
            'The case: an apple orchard and its last spring frost',
            'Tools: NOAA Climate Normals, a spreadsheet, USDA zones',
            'The numbers: frost dates and growing degree days',
            'The result: a short note to the grower',
          ],
        },
      },
      { say: 'Meet Dana, who manages a small apple orchard. She emails you: "Are my frosts getting earlier? Should I plant a variety that blooms sooner?"' },
      { say: 'Why does she care? Apple trees bloom once warmth arrives. A frost after the blossoms open can kill the crop, so the last frost date drives real money.' },
      { say: 'Your tools are free. NOAA publishes climate normals, thirty-year averages. The current set covers 1991 to 2020 and includes frost probability dates.' },
      {
        say: 'Daily records come from NOAA’s Climate Data Online. A spreadsheet such as Excel or Google Sheets does the arithmetic. Pull the data, then check it.',
        board: {
          title: 'Where the numbers come from',
          lines: [
            'NOAA Climate Normals: 30-year averages, frost dates',
            'NOAA Climate Data Online: daily highs and lows by station',
            'USDA Plant Hardiness Zone Map: coldest winter nights',
            'Your county extension office: advice for local crops',
          ],
        },
      },
      { say: 'A frost, for planning, is a low of 32 °F or 0 °C. A hard freeze, often 28 °F, kills far more. Always say which one you counted, and which station.' },
      {
        say: 'Growers also track heat. A growing degree day counts how much warmth a day offered a crop. Fruit and insects both develop by accumulated heat.',
        board: {
          title: 'Growing degree days (GDD)',
          lines: [
            'GDD = (high + low) ÷ 2 − base temperature',
            'A common base is 50 °F. Below the base, count 0.',
            'Add the daily GDD from a start date',
            'Crops and pests reach stages at known GDD totals',
          ],
        },
      },
      {
        solve: {
          title: 'One day’s growing degree days',
          prompt: 'On a spring day the high was 74 °F and the low was 52 °F. Using a base of 50 °F, how many growing degree days did the day add? Use (high + low) ÷ 2 − base.',
          answer: 13,
          unit: 'GDD',
          hints: [
            'The average of 74 and 52 is (74 + 52) ÷ 2.',
            'That average is 63. Now subtract the base, 50.',
          ],
          solution: '(74 + 52) ÷ 2 = 63. 63 − 50 = 13 growing degree days. If the day’s average had been under 50, the day would count 0, not a negative number.',
          after: 'Add those up through spring and you can see when bloom is coming, in heat rather than calendar days.',
        },
      },
      { say: 'Before any averaging, look at the raw data. Gaps, a station that moved, or a new instrument can fake a trend. Scan the notes that come with it.' },
      { say: 'Now the trend. Dana’s question is about the last spring frost each year. You need a list of those dates, one per year, from a station near her.' },
      {
        lab: {
          title: 'Dana’s frost record',
          at: 0,
          intro: 'At the demonstration table, a long printout shows forty years of Dana’s nearest station: one row per year, with the date of the last spring frost.',
          steps: [
            {
              do: 'Skim the forty rows',
              see: 'Dates bounce around, from about April 10 to May 12. Single years are scattered, so you cannot see the trend by eye.',
            },
            {
              do: 'Average the first twenty years and the last twenty',
              see: 'The first twenty average about April 30. The last twenty average about April 24.',
            },
            {
              do: 'Work out the shift',
              ask: 'How much earlier is the last frost in the recent twenty years, on average?',
              replies: ['About 6 days', 'About 16 days', 'About 60 days'],
              right: 0,
              why: 'April 30 to April 24 is six days. Averaging twenty years each smooths the single-year swings, which is exactly why you compare averages.',
            },
            {
              do: 'Look at the latest frost in the recent twenty years',
              see: 'Even in the recent period, one year had a frost on May 6. The averages moved, but late frosts still happen.',
            },
            {
              do: 'Decide what to tell Dana',
              ask: 'Which statement is honest and useful?',
              replies: [
                'Frosts now end by April 24, so plant early',
                'On average the last frost is about six days earlier, but late frosts still occur',
                'Nothing has changed',
              ],
              right: 1,
              why: 'The average has shifted, but individual years still vary by weeks. Plan around the late frost, not the average. A grower loses a crop on the one bad night.',
            },
          ],
          record: 'In your own words: why should Dana plan for the latest frost she has seen and not the average one?',
          after: 'That is the core of consulting. Give the trend, give the spread, and say what it means for the decision.',
        },
      },
      {
        check: {
          ask: 'Dana’s station is 40 miles away and 1,500 feet lower than her orchard. What is the right way to use its frost dates?',
          replies: [
            'Use them as exact dates for her orchard',
            'Treat them as a guide, and expect her higher site to differ',
            'Ignore them completely',
            'Add exactly 40 days',
          ],
          right: 1,
          why: 'Cold air and elevation change frost timing. A station is a stand-in, so say so, and suggest she check her own thermometer or the county extension office.',
        },
      },
      {
        solve: {
          title: 'The frost-free season',
          prompt: 'The last spring frost averages April 22 (day 112 of the year) and the first fall frost averages October 20 (day 293). How many days lie between them, the frost-free season?',
          answer: 181,
          unit: 'days',
          hints: [
            'Subtract the earlier day number from the later one.',
            '293 − 112.',
          ],
          solution: '293 − 112 = 181 frost-free days. Growers compare this number with a variety’s needs. A variety that needs 190 days will not reliably ripen.',
          after: 'Seasons that are longer by a few days can change which varieties are safe. Not every change is a loss.',
        },
      },
      { say: 'A longer season is not all good news. Warmer winters can let some pests survive, and earlier bloom raises the risk of a frost catching open blossoms.' },
      { say: 'Ethics matter here. Dana may spend thousands on trees based on your note. Never say more than the data supports, and say where the data came from.' },
      {
        say: 'A good note has four parts, in this order. Short, since she is busy and will decide on the first lines.',
        board: {
          title: 'The four-part note',
          lines: [
            '1. The answer, in one sentence',
            '2. The number behind it, with units and its source',
            '3. The limit: what the number cannot tell her',
            '4. A suggested next step',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line best fits a note to a busy grower?',
          replies: [
            'Climate is a complex system with many variables',
            'Short answer: last frosts are about 6 days earlier, though late frosts still happen',
            'I have attached 40 spreadsheets',
            'It depends',
          ],
          right: 1,
          why: 'Lead with the answer, include the number and the caution, and leave the details for below. A busy reader decides on the first two lines.',
        },
      },
      {
        note: {
          prompt: 'Write the four-part note to Dana in your own words: answer, number, limit, suggestion. Two to four sentences.',
          example: 'Frosts end about 6 days earlier than 20 years ago at the nearest station. Late frosts still occur, so plan for early May. The station is lower than your farm. Consider a thermometer on site.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Free official data (NOAA Normals and Climate Data Online) answers real questions about frost and heat.',
      'Growing degree days are (high + low) ÷ 2 − base, never below 0, added up through the season.',
      'Compare averages of equal periods, report the spread, and note that a station is only a stand-in for a site.',
      'A good note leads with the answer and the number, gives the limit and ends with a suggestion.',
    ],
    words: [
      { term: 'last spring frost', means: 'the final day of spring on which the low reaches freezing, 32 °F or 0 °C' },
      { term: 'growing degree day', means: 'a measure of daily warmth for crops, (high + low) ÷ 2 minus a base temperature' },
      { term: 'climate normal', means: 'a 30-year average of a climate measure, updated every ten years by NOAA' },
      { term: 'hardiness zone', means: 'a USDA band of average coldest winter night, used to choose plants' },
      { term: 'frost-free season', means: 'the number of days between the last spring frost and the first fall frost' },
    ],
    homework: {
      deed: 'Find your frost dates and write a gardener’s note',
      how: '1. Look up your USDA hardiness zone by ZIP code. 2. Find your area’s typical last spring and first fall frost dates from NOAA’s Climate Normals or your county extension office. 3. Count the frost-free days between them. 4. Write a four-part note (answer, number, limit, suggestion) for a friend or family member who gardens, and send or read it to them.',
      link: 'https://planthardiness.ars.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'envs201-10',
    title: 'On the job: flood risk and sea level for a city',
    minutes: 14,
    goals: [
      'Find a flood zone and a local sea-level trend from official sources',
      'Turn a 1% annual chance into the chance over a mortgage or a building’s life',
      'Write a one-page recommendation that states its range and its assumptions',
    ],
    steps: [
      {
        say: 'Today you work for a city. The question is whether a building near the water should be raised. It joins sea level, flood maps and arithmetic.',
        board: {
          title: 'ENVS 201 · Lesson 10: Flood risk for a city',
          lines: [
            'The case: a library on Harbor Street',
            'Tools: FEMA flood maps, NOAA tide gauges, sea-level viewer',
            'The numbers: the 1% flood, base elevation, allowance',
            'The result: a one-page recommendation',
          ],
        },
      },
      { say: 'Your manager, Luis, plans for a small coastal city. He says: "The library floods now and then. Should we raise it in the remodel, and by how much?"' },
      {
        say: 'Start with the flood map. FEMA publishes Flood Insurance Rate Maps online. They mark zones by risk and give a base flood elevation, or BFE.',
        board: {
          title: 'Reading a FEMA flood map',
          lines: [
            'Zone AE: high-risk area with a base flood elevation',
            'Zone X: lower risk (shaded X means moderate)',
            'BFE: height the 1% annual chance flood reaches',
            'Find yours at the FEMA Map Service Center',
          ],
        },
      },
      { say: 'The 1% flood is often called the 100-year flood. That name misleads people. It does not come once a century. It has a 1% chance in any one year.' },
      { say: 'And chances add up. A building lasts decades. The right question is the chance of at least one such flood over its life, not in a single year.' },
      {
        solve: {
          title: 'The odds over a mortgage',
          prompt: 'A home has a 1% chance of a flood each year. What is the chance of at least one such flood over a 30-year mortgage? Use 1 − 0.99^30, and give a percent.',
          answer: 26,
          tolerance: 1,
          unit: '%',
          hints: [
            'Chance of no flood in one year is 0.99. In 30 years, 0.99 multiplied 30 times.',
            '0.99^30 is about 0.74. The chance of at least one flood is 1 − 0.74.',
          ],
          solution: '0.99^30 = 0.740. 1 − 0.740 = 0.26, about 26%. One in four, not one in a hundred, over a typical mortgage. Many people are shocked by that number.',
          after: 'That is why planners talk about lifetime risk. A 1% yearly chance is not small over a long loan.',
        },
      },
      { say: 'A caution first: FEMA maps describe flood risk as it is now. Most do not include the future sea-level rise your building will live through.' },
      {
        say: 'Next, how high the sea is. NOAA runs tide gauges around the coast. They measure the water’s height against the land it stands on.',
        board: {
          title: 'Two kinds of sea level',
          lines: [
            'Global mean sea level: the average over the whole ocean',
            'Relative sea level: water height against the local land',
            'Where land sinks, the local rise is larger',
            'Use the nearest tide gauge for local planning',
          ],
        },
      },
      { say: 'Land can sink from groundwater pumping or from old sediments settling. So a gauge on a sinking coast shows more rise than the global average.' },
      { say: 'NOAA’s Sea Level Rise Viewer maps which land floods at one to ten feet of rise. Think of it as a what-if map, not a forecast for a year.' },
      {
        lab: {
          title: 'Raising the sea in a model town',
          at: 1,
          intro: 'At the stream table, a model town stands on a sand delta: a low house, a middle house and a high house. Water comes in from a tank at the far end.',
          steps: [
            {
              do: 'Raise the water by 2 cm, a modest storm surge',
              see: 'The water laps the low house’s yard. The middle and high houses stay dry.',
            },
            {
              do: 'Raise the baseline by 3 cm, then repeat the same surge',
              see: 'The same surge now floods the low house and reaches the middle house’s yard. Nothing about the storm changed, only the starting level.',
            },
            {
              do: 'Think about frequency',
              ask: 'What does a higher baseline do to how often a given flood height is reached?',
              replies: [
                'It makes that flood happen more often',
                'It makes that flood happen less often',
                'It makes no difference to frequency',
              ],
              right: 0,
              why: 'The same storm now starts from a higher level, so more storms push water over the line. A flood that was rare becomes common, even if storms stay the same.',
            },
            {
              do: 'Build a small sand berm in front of the middle house',
              see: 'The berm turns water aside for the 2 cm surge but it overtops at 5 cm. It buys time and does not end the risk.',
            },
          ],
          record: 'In your own words: why does a small rise in sea level make a once-rare flood much more common?',
          after: 'Cities see this as nuisance flooding: streets that flood at high tide on sunny days. It is the first sign.',
        },
      },
      {
        say: 'Planners then add an allowance for the future. They take the base flood elevation and add the sea-level rise expected over the building’s life.',
        board: {
          title: 'Design flood elevation',
          lines: [
            'Start with the base flood elevation (BFE)',
            'Add expected sea-level rise over the building’s life',
            'Add any freeboard your local code requires',
            'Compare with the building’s floor height',
          ],
        },
      },
      {
        solve: {
          title: 'How much to raise the library',
          prompt: 'The library floor stands 9.5 ft above datum. The BFE there is 9.0 ft. Planners add 2.0 ft for sea-level rise by 2060 (no extra freeboard). How many feet must the floor rise to reach that design elevation?',
          answer: 1.5,
          tolerance: 0.05,
          unit: 'ft',
          hints: [
            'Design elevation = BFE + allowance = 9.0 + 2.0.',
            'That is 11.0 ft. Subtract the floor’s 9.5.',
          ],
          solution: 'Design elevation = 9.0 + 2.0 = 11.0 ft. The floor is 9.5 ft, so it must rise 11.0 − 9.5 = 1.5 ft. The allowance is a planning range, so also show Luis a low and a high case.',
          after: 'Notice the allowance is a choice, not a fact. Show your assumptions so Luis can see what drives the answer.',
        },
      },
      {
        check: {
          ask: 'A tide gauge near the city shows sea level rising 2 times faster than the global average. What is the most likely reason?',
          replies: [
            'The gauge is broken',
            'The land there is sinking, so water is rising against it',
            'The ocean is deeper there',
            'Global rise does not apply to cities',
          ],
          right: 1,
          why: 'A gauge measures sea level relative to land. Where land subsides, local relative rise exceeds the global rate, so local planning should use local data.',
        },
      },
      { say: 'Sea-level scenarios run from low to high, like the climate ones. Show Luis at least a low case and a high case, and say which assumptions drive each.' },
      { say: 'Ethics again. Low areas often hold people with fewer resources. A good brief says who is exposed, not only what, and gives options at different costs.' },
      {
        check: {
          ask: 'Which belongs in the one-page recommendation to Luis?',
          replies: [
            'One confident number and nothing else',
            'A recommended height, a low and high case, and the assumptions behind them',
            'Only the flood map',
            'A list of every storm since 1900',
          ],
          right: 1,
          why: 'A decision-maker needs a clear recommendation and the range around it. Assumptions let others check your work and update it when the data change.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a 1% flood and a "100-year flood," and why does it matter for a building?',
          look: ['1%', 'each year', 'chance', 'lifetime', 'mortgage'],
          model: 'A 1% flood has a one in a hundred chance every single year. It is not a flood due once a century. Over a 30-year mortgage the chance of at least one is about 26%, so a building should be planned for it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'FEMA flood maps give a zone and a base flood elevation. NOAA tide gauges give local relative sea level.',
      'A 1% annual chance is not once in a century. Over 30 years it is about a 26% chance of at least one flood.',
      'A higher baseline sea level makes a once-rare flood happen far more often, even with the same storms.',
      'Design elevation is base flood elevation plus a sea-level allowance. State the range, the assumptions and who is exposed.',
    ],
    words: [
      { term: 'base flood elevation', means: 'the height the 1% annual chance flood is expected to reach, shown on FEMA maps' },
      { term: 'relative sea level', means: 'the height of the sea measured against the land at one spot, including land that rises or sinks' },
      { term: 'nuisance flooding', means: 'minor but frequent flooding at high tide, a sign of rising sea level' },
      { term: 'freeboard', means: 'extra height above the base flood elevation that a building code requires as a safety margin' },
      { term: 'lifetime risk', means: 'the chance an event happens at least once over a long period such as a mortgage' },
    ],
    homework: {
      deed: 'Check the flood zone and sea-level trend near your home',
      how: '1. Enter your address in the FEMA Map Service Center and write down the flood zone. 2. Open the NOAA Sea Level Rise Viewer, move to your area and note which places flood at 1, 2 and 3 feet. 3. Find the nearest NOAA tide gauge’s trend in mm per year (NOAA Tides & Currents has a sea level trends page for each gauge). 4. Write a half-page note with your zone, the feet at which your block floods, the gauge trend and one question for a local official. Do not give anyone insurance advice; ask a licensed agent for that.',
      link: 'https://coast.noaa.gov/slr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'envs201-11',
    title: 'On the job: counting an organization’s carbon',
    minutes: 14,
    goals: [
      'Sort emissions into scopes 1, 2 and 3 using the GHG Protocol’s plain definitions',
      'Compute emissions from utility bills with emission factors',
      'Report a footprint with its method and without overclaiming',
    ],
    steps: [
      {
        say: 'Today the job is accounting, but for carbon. Companies, schools and cities count emissions the way they count money, and they need people who can.',
        board: {
          title: 'ENVS 201 · Lesson 11: Counting carbon',
          lines: [
            'The case: a bakery owner asks for her footprint',
            'Tools: utility bills, a spreadsheet, emission factors',
            'The standard: the GHG Protocol and its three scopes',
            'The result: a short summary with the method',
          ],
        },
      },
      { say: 'Maria owns a bakery with a delivery van. Customers ask about her footprint. She hands you a folder of bills: "Tell me where it comes from."' },
      {
        say: 'Carbon accounting uses a standard, the Greenhouse Gas Protocol. It sorts emissions into three scopes by who controls the source.',
        board: {
          title: 'The three scopes',
          lines: [
            'Scope 1: fuel the organization burns itself',
            'Scope 2: emissions from the electricity it buys',
            'Scope 3: everything else in its supply chain and use',
            'Examples: gas oven, power bill, flour and staff commutes',
          ],
        },
      },
      { say: 'First, decide the boundary: which sites and vehicles are in. Keep it the same every year, or the numbers cannot be compared.' },
      { say: 'Scope 1 is direct, like gas for the ovens and gasoline in the van. Scope 2 is indirect, from the power plant that makes the electricity she buys.' },
      { say: 'Scope 3 is the large, messy rest: flour production, packaging, waste and staff commutes. It is often the biggest part and the hardest to measure.' },
      {
        lab: {
          title: 'Sorting the bakery’s bills',
          at: 0,
          intro: 'At the demonstration table, a folder of the bakery’s bills and receipts lies in a heap. We will sort each into its scope.',
          steps: [
            {
              do: 'Pick up the natural gas bill for the ovens',
              ask: 'Which scope is gas burned in the bakery’s own ovens?',
              replies: ['Scope 1', 'Scope 2', 'Scope 3'],
              right: 0,
              why: 'The bakery burns the gas itself, so the emissions are direct: Scope 1. Anything the organization burns on site or in its own vehicles is Scope 1.',
            },
            {
              do: 'Pick up the electric bill',
              ask: 'Which scope is the electricity the bakery buys from the grid?',
              replies: ['Scope 1', 'Scope 2', 'Scope 3'],
              right: 1,
              why: 'The emissions happen at a power plant, but they come from energy the bakery bought. That is the definition of Scope 2.',
            },
            {
              do: 'Pick up the flour invoice',
              ask: 'Which scope is the growing and milling of the flour she buys?',
              replies: ['Scope 1', 'Scope 2', 'Scope 3'],
              right: 2,
              why: 'Flour is a purchased good. Its farming, milling and trucking happen outside her business, so it falls in Scope 3.',
            },
            {
              do: 'Pick up the receipt for the van’s gasoline',
              see: 'This one is Scope 1, like the ovens. Together, gas and gasoline are the bakery’s direct emissions.',
            },
          ],
          record: 'In your own words: what is the difference between Scope 1 and Scope 2?',
          after: 'Sorted. Now each pile gets multiplied by its emission factor to become tons of CO₂.',
        },
      },
      { say: 'Use real activity data: bills, fuel receipts, odometer readings. If you must estimate, say so in the report. A guess labeled as a guess is honest.' },
      {
        say: 'An emission factor converts an activity into carbon dioxide. You multiply the activity by the factor. The EPA publishes the common ones for the U.S.',
        board: {
          title: 'Typical U.S. emission factors',
          lines: [
            'Gasoline: about 8.9 kg CO₂ per gallon',
            'Natural gas: about 5.3 kg CO₂ per therm',
            'Electricity: about 0.37 kg CO₂ per kWh (U.S. average)',
            'Grid factors vary by region. Use your utility’s or EPA’s.',
          ],
        },
      },
      {
        solve: {
          title: 'Scope 2: the electric bill',
          prompt: 'The bakery used 3,000 kWh of electricity in a month. Using 0.37 kg of CO₂ per kWh, how many kilograms of CO₂ is that? Use activity × factor.',
          answer: 1110,
          unit: 'kg CO₂',
          hints: [
            'Multiply the activity, 3,000 kWh, by the factor, 0.37.',
            '3,000 × 0.37.',
          ],
          solution: '3,000 kWh × 0.37 kg/kWh = 1,110 kg of CO₂. Check the units: kWh cancels, leaving kg. Using a cleaner regional factor would give a smaller number.',
          after: 'Always write units on the line. Check that the activity’s unit cancels the factor’s.',
        },
      },
      {
        solve: {
          title: 'The month’s total',
          prompt: 'Add the bakery’s other sources: 400 therms of natural gas at 5.3 kg per therm, and 80 gallons of gasoline at 8.89 kg per gallon. With the 1,110 kg from electricity, what is the month’s total in metric tons of CO₂? One decimal.',
          answer: 3.9,
          tolerance: 0.1,
          unit: 'metric tons',
          hints: [
            'Gas: 400 × 5.3 = 2,120 kg. Gasoline: 80 × 8.89 = about 711 kg.',
            'Add 2,120 + 711 + 1,110 = about 3,941 kg. Divide by 1,000 for tons.',
          ],
          solution: '400 × 5.3 = 2,120 kg. 80 × 8.89 = 711 kg. Total = 2,120 + 711 + 1,110 = 3,941 kg, which is 3.9 metric tons. The ovens are the largest piece, the gas at 54%.',
          after: 'Now you can tell Maria where it comes from: more than half is the ovens. That is the useful answer.',
        },
      },
      {
        say: 'Lay the work out in a spreadsheet so anyone can check it. One row per source, with the unit and the factor visible, never buried in a formula.',
        board: {
          title: 'A footprint spreadsheet',
          lines: [
            'Columns: source | scope | amount | unit | factor',
            'Then: kg CO₂ = amount × factor',
            'Totals by scope, and a grand total in tons',
            'A notes column: where each number came from',
          ],
        },
      },
      { say: 'Watch units before you multiply. Gas bills may come in ccf, not therms, and one ccf is about 1.04 therms. Convert first, then apply the factor.' },
      { say: 'Finding the biggest source tells her where to act. Switching van fuel matters less than the ovens here. Good accounting points to the right fix.' },
      {
        check: {
          ask: 'Her twelve months of bills, worked the same way, add up to about 47 tons. Which statement is honest in a report?',
          replies: [
            'The bakery is carbon neutral',
            'Scopes 1 and 2 were about 47 tons of CO₂ a year (EPA factors); Scope 3 not counted',
            'The bakery’s total footprint is exactly 47.0 tons',
            'We have no emissions',
          ],
          right: 1,
          why: 'An honest report names what was counted, the method and what was left out. Calling the business neutral or giving false precision is greenwashing. The FTC has guidelines on environmental claims.',
        },
      },
      { say: 'Record your method: the year, the sources, the factors with where you found them. If someone repeats it next year, they must get comparable numbers.' },
      {
        check: {
          ask: 'Next year the bakery’s electricity use is the same, but the grid got cleaner. What happens to the Scope 2 number?',
          replies: [
            'It rises',
            'It falls, because the emission factor per kWh fell',
            'It stays exactly the same',
            'It becomes Scope 1',
          ],
          right: 1,
          why: 'Emissions are activity times factor. Same kWh, lower factor, lower result. That is why you record which year’s factor you used.',
        },
      },
      {
        note: {
          prompt: 'Write the three-line summary you would email Maria: the total, the biggest source, and one action to cut it.',
          example: 'About 47 tons of CO₂ a year from ovens, power and the van. The ovens are 54%. Next step: check oven efficiency and ask about heat recovery.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The GHG Protocol sorts emissions into Scope 1 (burned directly), Scope 2 (bought electricity) and Scope 3 (the supply chain and use).',
      'Emissions = activity × emission factor. Write the units and check that they cancel to kg or tons of CO₂.',
      'Rank the sources to find where to act. Direct heat or fuel is often the largest piece for a small business.',
      'Report the method, the factors, the year, and what was left out. Do not claim neutrality or false precision.',
    ],
    words: [
      { term: 'emission factor', means: 'the amount of CO₂ released per unit of an activity, such as kg per gallon or kg per kWh' },
      { term: 'Scope 1', means: 'direct emissions from fuel an organization burns itself' },
      { term: 'Scope 2', means: 'indirect emissions from electricity or heat that an organization buys' },
      { term: 'Scope 3', means: 'all other indirect emissions in an organization’s supply chain and the use of its products' },
      { term: 'greenwashing', means: 'making an environmental claim that is misleading or cannot be backed up' },
    ],
    homework: {
      deed: 'Work out one month of your household’s carbon',
      how: '1. Gather one month’s electric bill (kWh), gas bill (therms, or ccf, where 1 ccf is about 1.04 therms) and your gasoline use (miles ÷ miles per gallon). If you share a home, use your share. 2. Multiply each by its factor: 0.37 kg per kWh, 5.3 kg per therm, 8.9 kg per gallon. 3. Add them in kg and convert to tons. 4. Note which is largest and one action that would cut it. Save the table.',
      link: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'envs201-12',
    title: 'On the job: briefing a decision-maker on climate',
    minutes: 14,
    goals: [
      'Answer "is it real, is it us, what do we do" with evidence a skeptic can check',
      'Use the IPCC’s calibrated words for confidence and likelihood correctly',
      'Write a short brief that leads with the answer and states its uncertainty',
    ],
    steps: [
      {
        say: 'Last lesson on the job: the talk itself. Knowing the science is half the work. The other half is explaining it to a busy person who must decide.',
        board: {
          title: 'ENVS 201 · Lesson 12: The briefing',
          lines: [
            'The case: a council member asks three questions',
            'Tools: IPCC and NOAA summaries, your own checked numbers',
            'The craft: answer first, evidence, uncertainty, options',
            'The result: a one-page brief or an email',
          ],
        },
      },
      { say: 'Say a council member, Ms. Reyes, asks: "Is the climate really changing? Is it us? What should the town do?" You have five minutes and one page.' },
      { say: 'People argue before they define terms. So start with agreed facts anyone can check, and build from there, beginning where the evidence is strongest.' },
      {
        say: 'Is it changing? Yes. The IPCC, the UN’s panel of scientists, says it is unequivocal that human influence has warmed the air, ocean and land.',
        board: {
          title: 'Is it real? Measured facts',
          lines: [
            'Thermometers on land and sea show warming since 1850',
            'The decade 2011–2020 was about 1.1 °C above 1850–1900',
            'Sea level, ocean heat and glaciers all point the same way',
            'Independent groups (NOAA, NASA, others) agree',
          ],
        },
      },
      {
        say: 'Is it us? Several fingerprints point our way. Carbon from fossil fuels has a distinct chemical signature, and the air now carries it.',
        board: {
          title: 'Is it us? Fingerprints',
          lines: [
            'CO₂ rose by about the amount we emitted, roughly half stayed',
            'Fossil carbon: no carbon-14, less carbon-13. The air shows it',
            'The upper atmosphere cooled while the lower warmed',
            'The Sun’s output has not risen since satellites began',
          ],
        },
      },
      { say: 'The cooling high in the air is the neat one. A brighter Sun would warm every layer. Trapped heat warms the lower air and cools the upper.' },
      {
        check: {
          ask: 'Why does a stratosphere that cools while the surface warms argue against the Sun as the cause?',
          replies: [
            'A brighter Sun would warm every layer, including the upper air',
            'The Sun only heats the ocean',
            'Cooling shows the thermometers are wrong',
            'The upper air is not affected by anything',
          ],
          right: 0,
          why: 'More sunlight would heat the whole column. Greenhouse gases hold heat in the lower air and let the upper air lose more, so the split pattern points to them.',
        },
      },
      { say: 'Listen for the question behind the question. "Is it real?" often means "will this cost me?" Answer the stated question, then speak to the real one.' },
      { say: 'Now the words you choose. The IPCC uses calibrated language, each word tied to a probability. Use them as they do, and you will be believed.' },
      {
        say: 'Likelihood words are numbers in disguise. "Very likely" is not a mood. It means a 90 to 100% chance. Used carefully, these words make you credible.',
        board: {
          title: 'IPCC likelihood language',
          lines: [
            'Virtually certain: 99–100%',
            'Very likely: 90–100%',
            'Likely: 66–100%',
            'About as likely as not: 33–66%',
            'Unlikely: 0–33%',
          ],
        },
      },
      {
        check: {
          ask: 'A report says an outcome is "likely." In the IPCC’s calibrated language, what does that mean?',
          replies: [
            'At least a 66% chance',
            'Exactly 50%',
            'Just a hunch',
            'A 5% chance',
          ],
          right: 0,
          why: '"Likely" means 66 to 100%. Keeping the words tied to numbers stops a reader from hearing more or less certainty than the scientists meant.',
        },
      },
      { say: 'A brief has a shape. The bottom line goes first. Then one or two numbers you checked, with units and source. Then what you do not know. Then options.' },
      {
        say: 'On "what should the town do," separate facts from values. You can say what an option costs and prevents. Which risks to accept is the council’s call.',
        board: {
          title: 'Shape of a one-page brief',
          lines: [
            '1. Bottom line, in one or two sentences',
            '2. Evidence: one or two numbers with units and sources',
            '3. Uncertainty: what is not known, in plain words',
            '4. Options: cost, benefit, and a recommended next step',
          ],
        },
      },
      { say: 'Ethics of the job: do not overstate, do not hide bad news, cite sources, and correct a wrong number in public. Trust is your product.' },
      {
        code: {
          title: 'Write the brief to Ms. Reyes',
          kind: 'write',
          prompt: 'Write a short email to Ms. Reyes (90–170 words). Put the bottom line first. Include one number with its unit and source, one honest uncertainty, and one recommended next step for the town.',
          starter: 'Hi Council, climate change is complicated and scary but we should maybe do something about it. Thanks for asking!',
          tests: [
            { name: '90 to 170 words', words: [90, 170] },
            { name: 'Names a unit (°C, °F, ppm, %, feet or inches)', uses: '(°C|°F|\\bppm\\b|%|\\bpercent\\b|\\bfeet\\b|\\binches\\b|\\bmm\\b|\\bdays\\b)' },
            { name: 'Names a source (NOAA, NASA, IPCC, FEMA or EPA)', uses: '\\b(NOAA|NASA|IPCC|FEMA|EPA)\\b' },
            { name: 'States an uncertainty', uses: '\\b(uncertain|uncertainty|range|not sure|unknown|do not know|don.t know|depends on)\\b', flags: 'i' },
            { name: 'Recommends a next step', uses: '\\b(recommend|next step|suggest|propose)\\w*', flags: 'i' },
          ],
          hints: [
            'Open with the answer in one sentence, such as "Yes, local warming is measurable, and it affects our flood and heat planning."',
            'Add a checked number with its unit and source, for example "NOAA shows our region about 1.5 °F warmer than 1970."',
            'Say what is uncertain (how much more by 2050 depends on emissions), then end with "I recommend we ask the planner for a heat and flood risk map as a next step."',
          ],
          solution: 'Ms. Reyes, short answer: yes, our climate is changing, and human activity is the main cause. Our region is about 1.5 °F warmer than in 1970, according to NOAA. The same pattern shows up in sea level, glaciers and ocean heat across the world, and the IPCC calls human influence on warming unequivocal. What we do not know is how much more we will see by 2050. That depends on future emissions, so the likely range is wide. For the town, the useful question is risk, not belief. I recommend that the planning office map heat and flood exposure as the next step, with costs for two or three options, so the council can decide what to protect first.',
          review: 'The professor looks for the bottom line first, one checked number with a unit and a named source, one honest uncertainty, and a clear recommended next step, written plainly for a busy non-scientist.',
          after: 'That is a brief an employer would recognize: answer, evidence, uncertainty, action. Keep that shape for any report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a brief to a decision-maker trustworthy and not just persuasive?',
          look: ['answer', 'source', 'uncertainty', 'options', 'honest'],
          model: 'It leads with a clear answer, uses numbers that can be checked with a named source, says plainly what is not known and keeps facts apart from values by giving options and costs. It does not overstate or hide bad news.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Answer the three questions in order: it is changing (measured), it is us (fingerprints), and what to do (options and costs).',
      'Fingerprints of human cause include fossil carbon in the air, a cooling upper atmosphere and a Sun that has not brightened.',
      'IPCC words tie to numbers: likely is 66–100%, very likely is 90–100%. Use them as they do.',
      'A brief leads with the answer, adds a checked number with its source, states the uncertainty and recommends a next step.',
    ],
    words: [
      { term: 'IPCC', means: 'the Intergovernmental Panel on Climate Change, the UN body that assesses climate science' },
      { term: 'fingerprint', means: 'a pattern in the data that points to one cause and not another' },
      { term: 'calibrated language', means: 'words like likely and very likely that are tied to stated probabilities' },
      { term: 'bottom line up front', means: 'a writing habit of placing the answer in the first line of a brief' },
      { term: 'uncertainty', means: 'the honest statement of what is not yet known or how large the range is' },
    ],
    homework: {
      deed: 'Write and send a one-page climate brief to a real person',
      how: '1. Pick a real person who might ask: a relative, a neighbor, a classmate or a local official. 2. Write a one-page brief in four parts: bottom line, one or two numbers with units and sources, what is uncertain, and one recommended next step. 3. Check each number against NOAA, NASA or the IPCC. 4. Send or hand it to them and note any question they asked back.',
      link: 'https://www.ipcc.ch/report/ar6/wg1/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'envs201-13',
    title: 'Project: plan your local climate brief',
    minutes: 14,
    goals: [
      'Turn a vague worry about climate into one question that data can answer',
      'Choose a variable, a place and a period, and count the values you will need',
      'Write a one-page project plan with its likely problems named in advance',
    ],
    steps: [
      {
        say: 'This is the last unit, and it is yours. Over four lessons you will build one real thing, in your own life, that you can keep and show to anyone.',
        board: {
          title: 'ENVS 201 · Lesson 13: Plan your climate brief',
          lines: [
            'The project: a one-page climate brief for your own area',
            'Real data, a real chart and one real trend',
            'Then what it means for one thing you care about',
            'Today: the plan',
          ],
        },
      },
      { say: 'I do not want a school report that gets thrown away. I want something a town board, a farmer or an employer would read, made by you.' },
      {
        say: 'Four lessons, four sittings. Each lesson teaches a step, and your homework is that step, done in real life. Skip one and the next gets harder.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: question, data, plan page',
            '14 Do: spreadsheet, chart, trend',
            '15 Check and improve: test your own result',
            '16 Finish and show: the brief, a résumé line, a story',
          ],
        },
      },
      { say: 'Step one is the question. Most failed projects fail here. "Is climate change real?" is too big to answer in a week, and no single chart settles it.' },
      {
        say: 'A good project question is narrow. It names a place, a measurable thing and a span of years, so the answer can be a number.',
        board: {
          title: 'A good project question',
          lines: [
            'One place: your county, city or state',
            'One measurable thing: like annual average temperature',
            'A span of years: 30 or more',
            'An answer in numbers: change per decade',
            'Doable in four short sittings with free data',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting draft questions',
          at: 0,
          intro: 'At the demonstration table are index cards with draft questions from past students. We will sort the workable ones from the ones that will stall.',
          steps: [
            {
              do: 'Read the card: "Is climate change real?"',
              see: 'Too wide. It has no place, no measure and no end. A student with this card spends a week and answers nothing.',
            },
            {
              do: 'Read the card: "Will my town be okay?"',
              see: 'This is a worry, not a question. "Okay" has no measure, and no data can answer it directly.',
            },
            {
              do: 'Read the third card and pick the best question',
              ask: 'Which is the best project question?',
              replies: [
                'Has my county’s average temperature risen since 1970, and how much per decade?',
                'What is the meaning of climate?',
                'Is the weather worse than it used to be?',
              ],
              right: 0,
              why: 'It has a place, a measure, a span and a numeric answer. A student can finish it with free data. The others are too vague to settle with a chart.',
            },
            {
              do: 'Check the data for the best question',
              ask: 'Where would you find yearly county temperatures free of charge?',
              replies: [
                'NOAA Climate at a Glance',
                'A social media thread',
                'A company’s sales report',
              ],
              right: 0,
              why: 'NOAA’s Climate at a Glance gives yearly averages for states, counties and some cities, free, with a download button. Always use the agency that measured it.',
            },
          ],
          record: 'In your own words: write your own project question in one sentence, with a place, a measure and a span of years.',
          after: 'A question that names its data is half answered. Keep yours that narrow.',
        },
      },
      { say: 'Choose a place you know. A project on your own county or hometown is easier to finish, since you can picture what the data describes.' },
      { say: 'For your variable, use annual average temperature. It is simple, it has a long record, and it is what everyone asks about. You can add rain later.' },
      { say: 'For the period, use at least thirty years, and fifty if the record allows. Short records are mostly noise, as you saw in unit two.' },
      {
        solve: {
          title: 'How many values will you have?',
          prompt: 'Your county’s yearly record runs from 1970 through 2023, both years included. How many yearly values will your spreadsheet hold?',
          answer: 54,
          unit: 'values',
          hints: [
            'Do not just subtract. 2023 − 1970 counts the gaps between years.',
            'Add one for the first year: 2023 − 1970 + 1.',
          ],
          solution: '2023 − 1970 = 53 gaps. With both end years, there are 53 + 1 = 54 values. Knowing the expected count lets you spot missing rows later.',
          after: 'Good. That expected count is a check you will use again in lesson 15.',
        },
      },
      {
        say: 'Plan how you will compare. A fair way is the first fifteen years’ average against the last fifteen’s, with the gap measured between midpoints.',
        board: {
          title: 'Comparing two windows',
          lines: [
            'Early window: the first 15 years of the record',
            'Late window: the last 15 years',
            'Trend = late average − early average',
            'Divide by the years between the two midpoints',
          ],
        },
      },
      {
        solve: {
          title: 'The gap between midpoints',
          prompt: 'The early window is 1970–1984 and the late window is 2009–2023. The midpoints are 1977 and 2016. How many years apart are they?',
          answer: 39,
          unit: 'years',
          hints: [
            'Subtract the earlier midpoint from the later one.',
            '2016 − 1977.',
          ],
          solution: '2016 − 1977 = 39 years. If the late average were 1.2 °F higher, the trend would be 1.2 ÷ 3.9 decades, about 0.31 °F per decade.',
          after: 'You now have the whole method on paper, before touching any data. That is what planning means.',
        },
      },
      {
        check: {
          ask: 'Which item belongs on a one-page project plan?',
          replies: [
            'The question, the data source, the period and the steps with dates',
            'Only the title',
            'The final conclusion, written in advance',
            'A list of every climate fact you know',
          ],
          right: 0,
          why: 'A plan names the question, where the data comes from, the span, and when each step will be done. The conclusion must wait for the data.',
        },
      },
      {
        say: 'Write your plan on one page. It keeps you honest, because you decided how to measure before you saw whether the answer flatters your guess.',
        board: {
          title: 'The plan page',
          lines: [
            'Question (one sentence)',
            'Place, variable, years, and where the data comes from',
            'How you will measure the change',
            'Four sittings, each with a date',
            'What could go wrong',
          ],
        },
      },
      { say: 'Set dates, not intentions. "Chart done by Thursday" gets done. "Work on it this week" quietly slips. Put the four sittings on a real calendar.' },
      { say: 'Name your likely problems now. Missing years, a changed file format, a county too small for good data, or running out of time are all common.' },
      {
        check: {
          ask: 'Why should you decide how to measure the trend before you look at the data?',
          replies: [
            'So you cannot pick whichever method gives the answer you like',
            'Because data changes if you look at it',
            'It saves electricity',
            'Rules say so',
          ],
          right: 0,
          why: 'If you try many methods and keep the nicest one, you are cherry-picking. Fixing the method first, and reporting any later change, keeps the result honest.',
        },
      },
      {
        note: {
          prompt: 'Write your project question, your place, the span of years and the one problem you think is most likely to slow you down.',
          example: 'Has Lane County’s average temperature risen from 1970 to 2023, and how fast? My risk: the CSV may have extra header rows.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a one-page local climate brief built from real data in four sittings: plan, do, check, show.',
      'A good question names a place, a measure and 30 or more years, and its answer is a number.',
      'Count the expected values (54 for 1970–2023) and plan a fair comparison of early and late windows.',
      'Write the plan first, with a date for each step and the likely problems. Fix the method before seeing the data.',
    ],
    words: [
      { term: 'project question', means: 'a narrow question naming a place, a measure and a span, answerable with data in a short time' },
      { term: 'variable', means: 'the thing you measure and track, such as annual average temperature' },
      { term: 'baseline window', means: 'the early period against which a later period is compared' },
      { term: 'project plan', means: 'a one-page statement of the question, data, method, dates and risks' },
    ],
    homework: {
      deed: 'Write your one-page project plan and download your data',
      how: '1. Write your project question: a place, a measure and a span of at least 30 years. 2. Open NOAA Climate at a Glance and choose your county, city or state. 3. Choose average temperature, annual, and the longest span offered. 4. Download the data as a file (CSV) and save it. 5. On one page write the question, the data source, the years, how you will measure change, a date for each step and one thing that could go wrong.',
      link: 'https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'envs201-14',
    title: 'Project: build the spreadsheet, chart and trend',
    minutes: 14,
    goals: [
      'Clean a downloaded climate file and lay it out in a spreadsheet',
      'Compute a trend with a formula and convert it to per decade and total change',
      'Make a clear chart with a title, labeled axes and a source',
    ],
    steps: [
      {
        say: 'Now you do it. Your plan is written and your file is downloaded. Today we turn the raw numbers into a clean table, a trend and a chart.',
        board: {
          title: 'ENVS 201 · Lesson 14: Do it',
          lines: [
            'Clean the file: year in one column, value in another',
            'Compute the trend with a formula',
            'Convert units carefully',
            'Chart it, with a title, labeled axes and a source',
          ],
        },
      },
      { say: 'Real data files are never tidy. NOAA downloads often start with a few lines of notes before the table. Delete them or move the table to the top.' },
      { say: 'Open the file in a spreadsheet, either Google Sheets or Excel. Both open a CSV directly. Save a copy under a new name before you change anything.' },
      { say: 'Make two columns, Year and Value, with a header on each in row one. Check the units in the notes. Climate at a Glance usually gives °F.' },
      {
        say: 'Look before you calculate. Sort by year, scroll down, and see that nothing is blank or oddly large. A minute of looking saves an hour of confusion.',
        board: {
          title: 'Cleaning checklist',
          lines: [
            'Notes rows removed; header in row 1',
            'Years in order, no gaps, no duplicates',
            'Values are numbers, not text',
            'Units written on the sheet',
          ],
        },
      },
      {
        say: 'Spreadsheets have a function for this. SLOPE takes the values and the years and gives the best-fit change per year. It is one line.',
        board: {
          title: 'The formulas',
          lines: [
            'Average of a block:  =AVERAGE(B2:B16)',
            'Trend per year:  =SLOPE(B2:B55, A2:A55)',
            'Per decade:  = slope × 10',
            'Total change:  = slope × (years in the record − 1)',
          ],
        },
      },
      {
        say: 'One more word on the line. A trendline is a summary of the points. It describes the long drift and does not predict next year’s weather.',
        board: {
          title: 'What a trendline is and is not',
          lines: [
            'It is: the best-fit straight line through every point',
            'It is: a summary of the long-term drift',
            'It is not: a forecast for any one year',
            'It is not: proof of cause, only of change',
          ],
        },
      },
      { say: 'SLOPE fits a straight line through every point, not just two averages, so it uses the whole record. I like to compute both and check that they agree.' },
      {
        solve: {
          title: 'Per year to per decade',
          prompt: 'Your spreadsheet’s SLOPE gives 0.031 °F per year. What is that per decade? Give two decimals.',
          answer: 0.31,
          tolerance: 0.005,
          unit: '°F per decade',
          hints: [
            'A decade is ten years.',
            'Multiply 0.031 by 10.',
          ],
          solution: '0.031 × 10 = 0.31 °F per decade. People understand "per decade" better than a tiny yearly number, so always convert before you report.',
          after: 'Per decade is the usual way to say it. Per year looks too small to matter, though it adds up.',
        },
      },
      {
        solve: {
          title: 'The total change over the record',
          prompt: 'The slope is 0.031 °F per year and the record has 54 yearly values, from 1970 to 2023. About how many degrees F did the fitted line rise over the record? One decimal.',
          answer: 1.7,
          tolerance: 0.1,
          unit: '°F',
          hints: [
            'The line rises between the first and last year, a span of 53 years.',
            '0.031 × 53 is about 1.6, and using 54 gives 1.7. Either is fine to a tenth.',
          ],
          solution: '0.031 × 53 = 1.64, or 0.031 × 54 = 1.67. Both round close to 1.7 °F. It does not matter at this precision, but remember the gaps are one fewer than the values.',
          after: 'You now have the headline: warming of about 1.7 °F over the record, or 0.31 °F per decade.',
        },
      },
      {
        lab: {
          title: 'Making the chart honest',
          at: 0,
          intro: 'At the demonstration table, a projector shows a practice chart being built from a county’s yearly temperatures. We will decide each choice.',
          steps: [
            {
              do: 'Choose the chart type for yearly values',
              ask: 'Which chart fits one value per year over many years?',
              replies: ['A line chart', 'A pie chart', 'A scatter of month names'],
              right: 0,
              why: 'A line over time shows direction and bounce at once. A pie chart shows shares of a whole, which temperatures are not.',
            },
            {
              do: 'Write the chart title',
              ask: 'Which title is best?',
              replies: [
                'Warming!',
                'Annual average temperature, Lane County, 1970–2023 (NOAA)',
                'Chart 1',
              ],
              right: 1,
              why: 'A good title names the thing, the place, the years and the source. A reader should understand the chart without anyone explaining it.',
            },
            {
              do: 'Label the axes',
              see: 'The vertical axis reads "Average temperature (°F)" and the horizontal reads "Year". Without units, a number on a chart is meaningless.',
            },
            {
              do: 'Add a trendline and show its equation',
              see: 'A straight line crosses the points with the slope shown: about 0.031 °F per year. The points bounce around it.',
            },
            {
              do: 'Read the trendline',
              ask: 'The points scatter about 1 °F above and below the line. What does that tell a reader?',
              replies: [
                'Single years vary a lot, but the line shows the long-term drift',
                'The trendline is wrong',
                'The data is useless',
              ],
              right: 0,
              why: 'Year-to-year weather swings are larger than the slow trend. Showing the points and the line together tells the truth about both.',
            },
          ],
          record: 'In your own words: write a good title for your own chart, with the place, the years and the source.',
          after: 'That is a chart a reader can trust in ten seconds. Do the same with yours.',
        },
      },
      {
        check: {
          ask: 'Your slope is in °F per year. A friend asks how much it is in °C per decade. What is the correct way to convert a change?',
          replies: [
            'Multiply by 10, then divide by 1.8 (no 32 offset for a change)',
            'Subtract 32, then divide by 1.8',
            'Add 32, then multiply by 1.8',
            'Multiply by 1.8 only',
          ],
          right: 0,
          why: 'The 32 offset converts a temperature reading. A change in temperature only needs the factor of 1.8, since one °C is 1.8 °F. 0.31 °F per decade is about 0.17 °C per decade.',
        },
      },
      {
        solve: {
          title: 'The same warming in °C',
          prompt: 'The county warmed 1.7 °F over the record. Convert that change to °C. A change converts by dividing by 1.8, with no 32 subtracted. One decimal.',
          answer: 0.9,
          tolerance: 0.05,
          unit: '°C',
          hints: [
            'You are converting a change, not a reading. No 32.',
            '1.7 ÷ 1.8.',
          ],
          solution: '1.7 ÷ 1.8 = 0.94, about 0.9 °C. If you wrongly subtracted 32 first, you would get a negative number, a clear sign of the slip.',
          after: 'Report in the units your audience uses and give the conversion if you mix the two.',
        },
      },
      { say: 'Rounding: keep extra digits while you calculate, then round at the end. A trend of 0.31 °F per decade is plenty to report. 0.3127 claims too much.' },
      { say: 'If the spreadsheet shows an error like #VALUE!, a cell probably holds text instead of a number. Check the column’s format before blaming the formula.' },
      { say: 'Colors and clutter matter too. Use one line color, a light grid, and no 3D effects. Every extra decoration pulls the eye from the data.' },
      { say: 'Keep your work visible. Name the file, leave your formulas in the cells, and add a notes cell with the source and the date you downloaded it.' },
      {
        check: {
          ask: 'Your spreadsheet reports a county trend of 3.1 °F per year, when you expected about 0.3 per decade. What is the likeliest cause?',
          replies: [
            'The climate truly changed that fast',
            'A slip in units or decimal, such as mixing per decade with per year',
            'Spreadsheets cannot do slopes',
            'The data is too accurate',
          ],
          right: 1,
          why: 'A county does not warm 3 °F a year. When a result is wildly out of range, look for a unit or decimal slip before believing it. That is a sanity check.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a chart need a title with the place, years and source, and axes with units?',
          look: ['reader', 'units', 'source', 'years', 'trust'],
          model: 'A reader should be able to understand the chart alone. The title says what it shows and where, the axes with units say what the numbers mean, and the source lets them check it. Without those, the chart cannot be trusted.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Clean the file first: notes removed, a header row, years in order, numbers stored as numbers, units written down.',
      'SLOPE gives the trend per year. Multiply by 10 for per decade and by the span for the total change.',
      'Convert a temperature change by dividing by 1.8 for °C, with no 32 offset.',
      'A good chart is a line over time with a title naming place, years and source, labeled axes and a trendline.',
    ],
    words: [
      { term: 'SLOPE', means: 'a spreadsheet function giving the best-fit change in a value for each step along the x column' },
      { term: 'trendline', means: 'a straight line fitted through points on a chart to show the long-term direction' },
      { term: 'CSV', means: 'a plain text file of comma-separated values that any spreadsheet can open' },
      { term: 'sanity check', means: 'a quick test that a result is plausible in size and units' },
    ],
    homework: {
      deed: 'Build your spreadsheet, trend and chart',
      how: '1. Open your downloaded file in Google Sheets or Excel and clean it (header row, one table). 2. Compute AVERAGE for the first 15 and last 15 years and the SLOPE of value against year. 3. Convert to °F per decade and total change, and to °C. 4. Make a line chart with a trendline, a title naming place, years and source, and labeled axes. 5. Save the sheet and a picture or PDF of the chart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'envs201-15',
    title: 'Project: check, stress-test and improve it',
    minutes: 14,
    goals: [
      'Check a downloaded record for missing or odd values',
      'Test whether your trend survives different start years and a second place',
      'Improve the chart and wording so a skeptical reader can follow it',
    ],
    steps: [
      {
        say: 'You have a trend and a chart. Now be your own harshest reviewer. Scientists spend more time trying to break a result than making it.',
        board: {
          title: 'ENVS 201 · Lesson 15: Check and improve',
          lines: [
            'Is the data complete and sensible?',
            'Does the trend survive other start years?',
            'Do other places tell the same story?',
            'Then improve the chart and the words',
          ],
        },
      },
      { say: 'Keep a short log as you test: what you changed, what you saw. A log lets you repeat the work and lets someone else check it.' },
      { say: 'Think of it as peer review in miniature. In science, other experts try to find holes before anything is believed. You are playing that expert today.' },
      { say: 'Why bother? Because your chart might be wrong in a way you cannot see. A review now costs ten minutes. A correction later costs your credibility.' },
      {
        say: 'Start with completeness. You know how many values you should have. Count what you have, and if the numbers differ, find out which rows are missing.',
        board: {
          title: 'Check the data',
          lines: [
            'Expected count = last year − first year + 1',
            'Actual count: =COUNT(B2:B55)',
            'Any value far from its neighbors? Look at it.',
            'A missing year: note it; do not fill it in silently',
          ],
        },
      },
      {
        solve: {
          title: 'Missing rows',
          prompt: 'A monthly record for January 1970 through December 2023 should have 54 years × 12 months rows. Your downloaded file holds 640 data rows. How many are missing?',
          answer: 8,
          unit: 'rows',
          hints: [
            'First find the expected number: 54 × 12.',
            '54 × 12 = 648. Subtract the 640 you have.',
          ],
          solution: '54 × 12 = 648 expected. 648 − 640 = 8 missing rows. Find which months are absent, and say so in your notes. A few gaps rarely change a 54-year trend, but a reader should know.',
          after: 'Whenever you can compute what you should have, do it. It is the fastest check there is.',
        },
      },
      { say: 'Odd values deserve a look, not a deletion. A real extreme, like a very cold year, belongs in the data. Only a clear typo justifies a correction.' },
      { say: 'NOAA fixes known problems in its series, like moved stations and changed instruments, but not every one. Read the notes that come with your series.' },
      {
        say: 'Run the three tests in a fixed order, and write down each result as you go, including the ones that look bad for your story.',
        board: {
          title: 'Three stress tests',
          lines: [
            '1. Window test: move the start year; recompute the slope',
            '2. Place test: do a neighbor county and the state agree?',
            '3. Claim test: does each sentence stay within the data?',
            'Write down every result, good or bad',
          ],
        },
      },
      { say: 'Next the start year, which you met in unit two. Move your first year later by five and ten years and recompute the slope. Does the story hold?' },
      {
        lab: {
          title: 'Stress-testing a trend',
          at: 0,
          intro: 'At the demonstration table, one practice record is laid out as a table: its slope from different start years, and the slopes of two nearby places.',
          steps: [
            {
              do: 'Read the slopes for four start years',
              see: 'Starting 1970 gives 0.31 °F per decade. Starting 1980 gives 0.33, 1988 gives 0.29 and 1998 gives 0.35.',
            },
            {
              do: 'Judge the spread',
              ask: 'What do slopes of 0.29 to 0.35 across start years suggest?',
              replies: [
                'The trend is robust, about 0.3 °F per decade',
                'The trend is fake',
                'The data is random',
              ],
              right: 0,
              why: 'A real trend survives any sensible start year, giving similar answers. A narrow spread means you can say "about 0.3" and mean it.',
            },
            {
              do: 'Read the neighboring county’s slope',
              see: 'The neighbor’s slope is 0.28 °F per decade over the same years, and the state’s is 0.30. All three tell nearly the same story.',
            },
            {
              do: 'Decide what agreement means',
              ask: 'Three nearby records agree within 0.03 °F per decade. What does that add?',
              replies: [
                'Confidence that the trend is real and regional, not a quirk of one record',
                'Proof that every town warms equally',
                'Nothing',
              ],
              right: 0,
              why: 'Agreement across nearby records is good support, though they are not fully independent, since they share weather. It does not mean every town is identical, only that the regional trend looks real.',
            },
          ],
          record: 'In your own words: write one sentence on what your own start-year test and second-place test showed.',
          after: 'A result that holds up under attack is one you can stand behind. That is what checking is for.',
        },
      },
      {
        solve: {
          title: 'The spread across start years',
          prompt: 'Your slopes for different start years (°F per decade) are 0.31, 0.33, 0.29 and 0.35. How big is the spread, the largest minus the smallest? Two decimals.',
          answer: 0.06,
          tolerance: 0.005,
          unit: '°F per decade',
          hints: [
            'Find the largest and the smallest of the four.',
            '0.35 − 0.29.',
          ],
          solution: '0.35 − 0.29 = 0.06 °F per decade. You can report the trend as 0.3 plus or minus about 0.03, a fair statement of what you know.',
          after: 'Reporting a range is more honest than quoting one number as if it were exact.',
        },
      },
      {
        check: {
          ask: 'Starting your chart at 1998 gives a slope of 0.05 °F per decade, but every other start year gives 0.3. What should you do?',
          replies: [
            'Report only the 1998 result',
            'Use the longer record and mention that the 1998 start gives a flatter result',
            'Delete the 1998 data',
            'Average 0.05 and 0.3',
          ],
          right: 1,
          why: 'One start year that disagrees with all the others is the odd one out, so use the long record. Mentioning the exception shows the reader you tested it.',
        },
      },
      { say: 'Be willing to be wrong. If a test shows your trend is weaker than you thought, say so. A reader trusts the person who reports the weak spot.' },
      { say: 'Also ask whether your data says what your sentence says. A county’s average temperature does not tell you about rain, storms or a single heat wave.' },
      {
        check: {
          ask: 'Your data is annual average temperature. Which sentence overreaches?',
          replies: [
            'The county warmed about 1.7 °F from 1970 to 2023',
            'Heat waves in the county have become twice as deadly',
            'Warming of about 0.3 °F per decade fits the long record',
            'The trend holds across several start years',
          ],
          right: 1,
          why: 'Annual average temperature says nothing about heat waves or deaths. Keep every claim inside what your data can show, and cite other sources for the rest.',
        },
      },
      {
        say: 'Now improve it. Show your work to someone who has not seen it and watch where they get confused. Those are the trouble spots. Fix them first.',
        board: {
          title: 'Improving the brief',
          lines: [
            'Test it on one real person; watch where they stall',
            'Cut anything the chart does not need',
            'Write the trend with a range, in plain units',
            'Add one limit: what the data cannot show',
          ],
        },
      },
      {
        note: {
          prompt: 'Write what your checks found: the count, the start-year spread, and whether a second place agreed. Add one thing you will fix before you finish.',
          example: 'I had 54 of 54 years. Slopes ran from 0.29 to 0.35 depending on start year. The next county agrees. I will add units to my axis.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Compute the count you expect and compare it with what you have. Note any missing rows, and never fill gaps silently.',
      'Move the start year and check the spread. A real trend survives; report it as a range, such as 0.3 plus or minus 0.03.',
      'A second nearby record that agrees supports a regional trend, though not that every place is identical.',
      'Keep claims inside what the data shows, and test the brief on a real reader to find where they stall.',
    ],
    words: [
      { term: 'robust', means: 'describes a result that holds up when the method or the window is changed a little' },
      { term: 'stress test', means: 'deliberately trying to break a result by changing its inputs' },
      { term: 'missing data', means: 'values that should be in a record but are absent' },
      { term: 'overreach', means: 'claiming more than the data can show' },
      { term: 'range', means: 'the span from the lowest to the highest estimate, used to state uncertainty' },
    ],
    homework: {
      deed: 'Stress-test your trend and fix what you find',
      how: '1. Count your values and compare with the expected number; note any gaps. 2. Recompute the slope from three later start years (change the first row in your SLOPE formula) and write all four slopes with the range. 3. Download the same series for a neighboring county or the state and compare slopes. 4. Show your chart to one person who has not seen it and write down one thing they did not understand. 5. Fix that and any units or title problems, then save the improved version.',
      link: 'https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'envs201-16',
    title: 'Project: finish it, show it and use it',
    minutes: 14,
    goals: [
      'Assemble a one-page brief with a bottom line, chart, uncertainty and next step',
      'Describe the project on a résumé, in a portfolio and in a short interview story',
      'Name what to learn next in earth and environmental science',
    ],
    steps: [
      {
        say: 'You have a checked result. Today you turn it into something other people can use: a one-page brief, a résumé line and a story you can tell.',
        board: {
          title: 'ENVS 201 · Lesson 16: Finish and show',
          lines: [
            'The one-page brief: bottom line, chart, limits, next step',
            'Where the projection comes from',
            'The résumé line and the portfolio',
            'The interview story, and what to learn next',
          ],
        },
      },
      { say: 'Before you start the page, reread your plan from lesson 13. Did you answer the question you asked? If you changed it, say so on the page.' },
      { say: 'A finished project is one a stranger can read in two minutes and understand. Everything we practiced goes onto one page.' },
      {
        say: 'Lay the page out in order: the answer on top, the chart under it, then the limits and a suggestion. Cut anything that does not serve them.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Title: place, measure, years',
            'Bottom line: one sentence with the trend and its range',
            'Your chart, with its source under it',
            'Limits: what the data cannot show',
            'Next step: one action for your area',
          ],
        },
      },
      { say: 'Keep the brief to one page. A short document gets read to the end. If something must go, it is usually a second chart or extra background.' },
      { say: 'Add a look ahead. Your data is the past. For the future, cite a published projection, such as your state’s climate assessment, and name its scenario.' },
      {
        check: {
          ask: 'Your brief gives a past trend. Where should its look at the future come from?',
          replies: [
            'A published projection, such as a state climate assessment, naming the scenario',
            'Extending your own trendline for 100 years',
            'A guess about the weather next week',
            'Your opinion',
          ],
          right: 0,
          why: 'Projections come from models that include the physics and a stated emissions scenario. A straight line drawn forward ignores both and can mislead.',
        },
      },
      { say: 'End with one concrete action tied to your place. Not "we should care." Think of a cooling-center list, a flood map check or shade trees by a school.' },
      {
        check: {
          ask: 'Which closing line is best for a local climate brief?',
          replies: [
            'We must act now before it is too late',
            'Next step: ask the town planner whether a heat plan covers older, unshaded neighborhoods',
            'Climate change is bad',
            'Further study is needed',
          ],
          right: 1,
          why: 'A specific, checkable action that names who and what is useful. Slogans and vague calls for study give the reader nothing to do.',
        },
      },
      {
        say: 'Now show it. Give it to someone real: a family member, a teacher, a town board. Real readers ask questions you did not expect. Write them down.',
        board: {
          title: 'Putting it to use',
          lines: [
            'Portfolio: a PDF or a shared link, with the spreadsheet',
            'Résumé: one line, verb first, tool and number',
            'Interview: a 60-second story (what, how, result)',
            'Keep the data and your notes so you can repeat it',
          ],
        },
      },
      { say: 'For a résumé, write one line. Start with a strong verb, name the tool and the data, and give a number. Do not claim more than you did.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet (14–35 words) about your project. Start with a verb like Analyzed or Built. Name your tool or data source, and include a number.',
          starter: 'Responsible for looking at climate stuff.',
          tests: [
            { name: '14 to 35 words', words: [14, 35] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Analyzed|Built|Charted|Compiled|Calculated|Wrote|Researched|Presented|Created|Produced)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool or data source', uses: '(Sheets|Excel|spreadsheet|NOAA)', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Begin with a verb: "Analyzed 54 years of …" or "Charted …".',
            'Add the source and tool: "… of NOAA county temperature data in Google Sheets".',
            'Finish with the result and the product: "… found about 0.3 °F of warming per decade and wrote a one-page brief for a neighbor."',
          ],
          solution: 'Analyzed 54 years of NOAA county temperature data in Google Sheets, found warming of about 0.3 °F per decade, and wrote a one-page brief with one adaptation step for a neighbor.',
          review: 'The professor looks for a strong opening verb, the tool and data source, a real number, and no claims beyond what the student actually did.',
          after: 'That line is true, specific and checkable. An interviewer can ask about every part of it, and you can answer.',
        },
      },
      { say: 'In an interview, tell it in sixty seconds: the question, what you did, what you found, and what you would improve. Practice it aloud once.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about this project." Which answer is strongest?',
          replies: [
            'I looked at some climate stuff',
            'I asked if my county warmed since 1970, used NOAA data, found 0.3 °F a decade, tested it',
            'It was assigned in class',
            'I cannot remember the details',
          ],
          right: 1,
          why: 'It names the question, method, result and the check, in a few sentences. Specifics make it believable, and the check shows you test your own work.',
        },
      },
      { say: 'Where does this lead? Reading data, checking it and telling it plainly are used in planning, insurance, farming, energy and public health.' },
      {
        say: 'Next in this hall: ENVS 202 teaches field methods and mapping with GIS. ENVS 301 covers environmental policy and law. ENVS 302 covers water and soil.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENVS 202 Field Methods & GIS: map your own data',
            'ENVS 301 Policy & Law: how decisions get made',
            'ENVS 302 Water & Soil Resources',
            'A statistics course: the math behind your trend and its range',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the four parts of your one-page brief, and why does each one matter to the reader?',
          look: ['answer', 'chart', 'limits', 'next step', 'source'],
          model: 'The bottom line tells the reader the answer first. The chart with its source lets them see and check it. The limits keep me honest about what the data cannot show. The next step gives them something concrete to do.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page brief runs: title, bottom line with a range, chart with its source, limits, and one concrete next step.',
      'Use a published projection for the future and name the scenario. Never extend a trendline for decades.',
      'A résumé line starts with a verb, names the tool and the data, includes a number and claims only what you did.',
      'Tell the project in 60 seconds: question, method, result, check. Then learn field methods, policy or statistics next.',
    ],
    words: [
      { term: 'brief', means: 'a short document that leads with the answer, for a reader who must decide something' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to teachers or employers' },
      { term: 'projection', means: 'a model-based estimate of future conditions under a stated scenario' },
      { term: 'résumé bullet', means: 'one line describing a task you did, starting with a verb and giving a result' },
      { term: 'interview story', means: 'a short account of a project covering the question, method, result and check' },
    ],
    homework: {
      deed: 'Finish and share your one-page climate brief',
      how: '1. Search for your state’s climate assessment or the U.S. National Climate Assessment chapter for your region, and note one projected number for your area and the emissions scenario it uses. 2. Assemble the one page: title, bottom line with range, your chart and source, limits, one next step. 3. Save it as a PDF with your spreadsheet in a folder. 4. Write one résumé line and practice a 60-second spoken version. 5. Share the page with one real person and write down what they said.',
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
  {
    ask: 'A planet receives S = 1,200 W/m² of sunlight and has an albedo of 0.50. How much sunlight does it absorb per square meter, averaged over the globe?',
    replies: ['600 W/m²', '300 W/m²', '150 W/m²', '75 W/m²'],
    right: 2,
    why: 'Absorbed = (S ÷ 4)(1 − α) = 300 × 0.50 = 150 W/m². 300 skips the albedo, and 600 skips the division by four.',
  },
  {
    ask: 'A planet’s bare-rock temperature works out to about 230 K, yet its real surface is near 735 K. What is the best explanation?',
    replies: [
      'The formula only works for Earth',
      'The planet is closer to the Sun than its data says',
      'Sunlight is reflected more than absorbed',
      'A thick atmosphere of heat-trapping gas holds in outgoing infrared',
    ],
    right: 3,
    why: 'A large gap between calculated and real temperature measures the greenhouse effect. It is the Venus case: a dense CO₂ atmosphere traps heat.',
  },
  {
    ask: 'A report gives emissions of 22 GtC. About how many GtCO₂ is that?',
    replies: ['6 GtCO₂', '81 GtCO₂', '22 GtCO₂', '8 GtCO₂'],
    right: 1,
    why: 'Multiply carbon by 44 ÷ 12, about 3.67: 22 × 3.67 = 81 GtCO₂. Going from carbon to CO₂ always makes the number larger.',
  },
  {
    ask: 'Emissions fall from 10 GtC a year to 8 GtC a year, while the oceans and land take up about 5 GtC a year. What happens to CO₂ in the air?',
    replies: [
      'It keeps rising, but more slowly',
      'It starts falling',
      'It stays exactly level',
      'It rises faster than before',
    ],
    right: 0,
    why: 'Eight units in and five out still leaves a net gain of three, so the stock keeps growing, more slowly than before. It falls only when emissions drop below the sinks.',
  },
  {
    ask: 'A station averaged 12.0 °C in 1981–1990 and 12.9 °C in 2001–2010. The midpoints of those periods are 20 years apart. What is the trend?',
    replies: ['0.09 °C per decade', '0.45 °C per decade', '0.9 °C per decade', '4.5 °C per decade'],
    right: 1,
    why: 'The change is 0.9 °C over 20 years, which is two decades. 0.9 ÷ 2 = 0.45 °C per decade. 0.9 alone forgets to divide by time.',
  },
  {
    ask: 'A chart that starts on the unusually hot year 1998 shows a flat line, but a 45-year record shows steady warming. What is the best response?',
    replies: [
      'Show the longer record and try several start years, noting the 1998 start gives a flat stretch',
      'Trust the flat chart, since it is the newest',
      'Delete the years before 1998',
      'Average the two charts together',
    ],
    right: 0,
    why: 'Starting on a spike makes the following years look flat. Using the longest record and testing several start years shows whether the trend is real.',
  },
  {
    ask: 'A home has a 1% chance of a flood each year. About what is the chance of at least one such flood over a 20-year period?',
    replies: ['1%', '20%', '50%', '18%'],
    right: 3,
    why: '1 − 0.99^20 ≈ 0.18, or about 18%. Adding 1% twenty times gives 20%, which ignores that the chances overlap. The right way is 1 − 0.99^20.',
  },
  {
    ask: 'A delivery fleet burns 500 gallons of gasoline in a month, at about 8.9 kg of CO₂ per gallon. What is the emission, and in which scope does it fall?',
    replies: [
      '4.5 tons of CO₂, Scope 2',
      '4.5 tons of CO₂, Scope 3',
      '4.5 tons of CO₂, Scope 1',
      '45 tons of CO₂, Scope 1',
    ],
    right: 2,
    why: '500 × 8.9 = 4,450 kg, which is about 4.5 metric tons. Fuel the organization burns in its own vehicles is direct, so it is Scope 1.',
  },
  {
    ask: 'A report says an outcome is "very likely." In the IPCC’s calibrated language, what does that mean?',
    replies: [
      'A 90–100% probability',
      'About a 50% probability',
      'A 66% probability at most',
      'A hunch with no probability',
    ],
    right: 0,
    why: '"Very likely" means 90 to 100%. "Likely" means 66 to 100%. Tying words to numbers keeps readers from hearing more or less certainty than intended.',
  },
  {
    ask: 'Your spreadsheet’s SLOPE for yearly temperature over 1970–2023 gives 0.04 °F per year. Which statement reports it best?',
    replies: [
      'About 0.04 °F per year, which is tiny and does not matter',
      'About 40 °F of warming in total',
      'About 4 °F per decade',
      'About 0.4 °F per decade, or roughly 2 °F over the record',
    ],
    right: 3,
    why: '0.04 × 10 = 0.4 °F per decade, and 0.04 × 53 or 54 is about 2 °F in total. Converting to decades and to a total makes a small yearly number meaningful.',
  },
];
