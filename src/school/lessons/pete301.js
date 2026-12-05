// PETE 301 — Reservoir Rocks & Fluids. Professor Odalys Quintanar, the Bedrock
// Lab (the Survey Hall, Ironhold). How oil and gas form and collect; porosity,
// permeability and saturation; fluid properties and phase behavior; well logs.
// Its stations: 0 the demonstration table (the sand cylinders, the PVT cell),
// 1 the core samples (Luz: a black shale, an oil-stained sandstone under the
// ultraviolet lamp, a printed well log), 2 the drill model (Wendell). Darcy’s
// law, drive and reserves are PETE 303’s; drilling is PETE 302’s. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'pete301-1',
    title: 'How oil and gas form and collect in rock',
    minutes: 14,
    goals: [
      'Describe how buried organic matter becomes oil and gas',
      'Name the five parts of a petroleum system',
      'Say where oil and gas collect in a trap, and why',
    ],
    steps: [
      {
        say: 'Welcome to Reservoir Rocks and Fluids. Before anyone drills, a petroleum engineer has to answer one question: what is down there, and why?',
        board: {
          title: 'PETE 301 · Lesson 1: Where oil comes from',
          lines: [
            'Source rock: where oil and gas are made',
            'Migration: how they move',
            'Reservoir, seal and trap: where they stop',
            'The petroleum system as a checklist',
          ],
        },
      },
      { say: 'Oil is not an underground lake. It is thousands of tiny droplets and bubbles held in the pores of solid rock, like water in a sponge.' },
      {
        say: 'It starts as life. Algae and tiny animals die in ancient seas and lakes and settle into mud. Buried fast, their remains are not eaten.',
        board: {
          title: 'From life to oil',
          lines: [
            'Organic matter settles into mud and is buried',
            'Mud becomes organic-rich shale: the source rock',
            'Buried deeper, the organic matter turns to kerogen',
            'Heat cooks kerogen into oil (about 60–120 °C)',
            'Hotter still it cracks to gas; it takes millions of years',
          ],
        },
      },
      { say: 'Geologists hunt for basins: places where thick mud piled up and stayed buried. A source rock needs time and burial, and few places have both.' },
      { say: 'Temperature rises with depth, roughly 25 to 30 degrees Celsius for every kilometer. So the depth of the rock sets what the kerogen turns into.' },
      {
        check: {
          ask: 'A source rock sits where the rock is far hotter than the oil window for millions of years. What does it mostly hold?',
          replies: ['Heavy tar', 'Mostly gas', 'Fresh organic mud', 'Water only'],
          right: 1,
          why: 'Oil itself breaks down into smaller molecules when cooked too hot. The end product is natural gas, mostly methane. Tar and fresh mud belong to rock that was never cooked enough.',
        },
      },
      {
        say: 'Oil and gas are lighter than water, so once squeezed out of the source rock they move upward through permeable rock and cracks. That is migration.',
      },
      {
        say: 'They keep rising until something stops them. For a field to exist, five things must be there, and in the right order in time.',
        board: {
          title: 'The petroleum system',
          lines: [
            'Source: organic-rich rock, cooked enough',
            'Reservoir: porous, permeable rock to hold it',
            'Seal: tight rock above (shale, salt) so it cannot escape',
            'Trap: a shape that gathers it',
            'Timing: the trap formed before the oil moved',
          ],
        },
      },
      {
        say: 'Traps come in two families. A structural trap is a bend or break in the rock. A stratigraphic trap is a change in the rock itself.',
        board: {
          title: 'Traps',
          lines: [
            'Anticline: layers folded up like an upside-down bowl',
            'Fault trap: a fault slides a seal against the reservoir',
            'Salt dome: rising salt bends the rock above it',
            'Stratigraphic: the sand pinches out into shale',
          ],
        },
      },
      {
        check: {
          ask: 'A porous sandstone is capped by a thick shale and folded into a dome. Which part is the seal?',
          replies: ['The sandstone', 'The fold itself', 'The oil', 'The shale'],
          right: 3,
          why: 'The seal is the rock the oil cannot pass through: the tight shale. The sandstone is the reservoir and the dome is the trap.',
        },
      },
      {
        lab: {
          title: 'Reading a core, shale to sandstone',
          at: 1,
          intro: 'Come over to the core samples. Luz has a shale, a sandstone and an ultraviolet lamp. We are going to read the story in the rock.',
          steps: [
            {
              do: 'Hold up the black shale',
              see: 'It is dark gray, fine-grained and splits into thin sheets. Crack a piece and it smells faintly of tar. Luz says it is rich in organic carbon.',
            },
            {
              do: 'Decide what the shale is',
              ask: 'Which job does this dark, organic-rich shale most likely do?',
              replies: ['Reservoir', 'Seal', 'Source rock'],
              right: 2,
              why: 'The dark color and organic carbon say it was once organic mud: a source. Tight shale can also be a seal, but richness and color point to a source.',
            },
            {
              do: 'Turn the sandstone under ordinary light',
              see: 'A tan sandstone with clear grains and a brown stain between them. Water dropped on the end soaks in at once, which tells you it is porous and open.',
            },
            {
              do: 'Switch on the ultraviolet lamp',
              see: 'A band of the sandstone glows pale yellow-white. Oil fluoresces under UV. The band above it stays dark: no oil there.',
            },
            {
              do: 'Mark where oil collects in a dome',
              ask: 'In a dome of sandstone sealed by shale, where does the oil gather?',
              replies: ['At the crest, just under the seal', 'At the bottom of the sandstone', 'Inside the shale'],
              right: 0,
              why: 'Oil is lighter than the water in the pores, so it floats up until the seal stops it. It collects at the highest point under the seal.',
            },
          ],
          record: 'In your own words: how does the glow under UV help you find where the oil sits?',
          after: 'Geologists do this at the well site with every core: look, smell, wet it, and shine the lamp.',
        },
      },
      {
        say: 'Inside the trap, fluids sort by weight. Gas floats on top, oil sits below it, and water fills the rest. Water was in the rock first.',
      },
      { say: 'The boundaries have names: the gas-oil contact and the oil-water contact. Finding them tells you how thick the oil column is.' },
      {
        check: {
          ask: 'A drill hits a sandstone trap that holds gas, oil and water. Going down from the top of the trap, in what order are they met?',
          replies: ['Water, oil, gas', 'Oil, gas, water', 'Gas, oil, water', 'Gas, water, oil'],
          right: 2,
          why: 'The lightest fluid rises highest: gas, then oil, then water. The boundary between them is called a contact.',
        },
      },
      {
        say: 'One more twist. In a shale reservoir, the source rock is also the reservoir. It is so tight that it must be drilled sideways and fractured.',
      },
      {
        say: 'Numbers now. With a 15 degree surface and 30 degrees per kilometer, 60 degrees is at (60 − 15) ÷ 30 = 1.5 km.',
      },
      {
        solve: {
          title: 'Depth to the top of the oil window',
          prompt: 'The surface temperature is 15 °C and the temperature rises 25 °C for every kilometer of depth. At what depth, in kilometers, does the rock reach 60 °C, where oil begins to form?',
          answer: 1.8,
          tolerance: 0.05,
          unit: 'km',
          hints: [
            'Depth = (temperature wanted − surface temperature) ÷ gradient.',
            '(60 − 15) = 45. Divide 45 by 25.',
          ],
          solution: 'Temperature gained = 60 − 15 = 45 °C. Gradient = 25 °C per km. Depth = 45 ÷ 25 = 1.8 km. Real basins differ, so a real model uses a measured gradient.',
          after: 'About 1.8 km. The window runs on to about 120 °C, which is near 4 km down at this gradient.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a reservoir need a seal and a trap, and not just porous rock?',
          look: ['seal', 'trap', 'escape', 'lighter', 'migrate'],
          model: 'Oil and gas are lighter than water, so they keep rising through permeable rock. Without a seal on top they escape to the surface. A trap is the shape that gathers them in one place instead of spreading them out.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Buried organic-rich mud becomes source rock. Heat turns its kerogen into oil, then gas, over millions of years.',
      'A petroleum system needs a source, a reservoir, a seal, a trap and the right timing.',
      'Oil and gas are lighter than water, so they rise and collect at the crest of a trap, gas over oil over water.',
      'In shale reservoirs the source rock is also the reservoir, so it is drilled sideways and fractured.',
    ],
    words: [
      { term: 'source rock', means: 'organic-rich rock that makes oil and gas when buried and heated' },
      { term: 'kerogen', means: 'the solid organic matter in source rock that turns into oil and gas' },
      { term: 'migration', means: 'the movement of oil and gas out of the source rock and up through other rock' },
      { term: 'reservoir rock', means: 'porous, permeable rock that holds oil or gas' },
      { term: 'seal', means: 'tight rock above a reservoir that stops oil and gas escaping' },
      { term: 'trap', means: 'a shape of rock layers that gathers oil and gas in one place' },
    ],
    homework: {
      deed: 'Label a real field’s cross-section with source, reservoir, seal, trap',
      how: 'Search the web for a cross-section of a real oil or gas field, from a state geological survey, the USGS or a university site. Print it or sketch it. Label the source rock, the reservoir, the seal and the trap, and mark where the gas, oil and water sit. Write two sentences on which kind of trap it is.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'pete301-2',
    title: 'Porosity, permeability and saturation',
    minutes: 14,
    goals: [
      'Compute porosity from volumes',
      'Tell porosity from permeability, and say what controls each',
      'Use saturation to find the volume of oil or gas in the pores',
    ],
    steps: [
      {
        say: 'A reservoir rock has two jobs. It must hold fluid, and it must let the fluid move. Those two jobs have two names: porosity and permeability.',
        board: {
          title: 'PETE 301 · Lesson 2: Porosity and permeability',
          lines: [
            'Porosity: how much space the rock has',
            'Permeability: how easily fluid moves through it',
            'Saturation: how much of the space each fluid fills',
            'Hydrocarbon pore volume',
          ],
        },
      },
      {
        say: 'Porosity is the fraction of the rock that is empty space. Divide the pore volume by the bulk volume, the whole rock including the grains.',
        board: {
          title: 'Porosity (φ)',
          lines: [
            'φ = pore volume ÷ bulk volume',
            'Bulk 40 cm³, grains 32 cm³ → pores = 8 cm³',
            'φ = 8 ÷ 40 = 0.20, or 20 percent',
            'Sandstones about 10–30%; many carbonates 5–25%',
            'Tight shale reservoirs often under 10%',
          ],
        },
      },
      { say: 'The space sits between grains. Poor sorting, cement and squeezing from burial all cut it down. A rock cemented shut can have almost none.' },
      { say: 'Total porosity counts all the space. Effective porosity counts only pores that connect to others. Only the effective kind can give up fluid.' },
      {
        check: {
          ask: 'A core plug has a bulk volume of 50 cm³ and holds 9 cm³ of pore space. What is its porosity?',
          replies: ['18%', '82%', '5.6%', '9%'],
          right: 0,
          why: 'φ = pore volume ÷ bulk volume = 9 ÷ 50 = 0.18, or 18 percent. 82 percent is the share that is grain, which is the other way around.',
        },
      },
      {
        say: 'Permeability is different. It is how easily a fluid can flow through the connected pores. Its unit is the darcy, and engineers use the millidarcy, md.',
        board: {
          title: 'Permeability (k)',
          lines: [
            'k is how easily fluid moves through connected pores',
            '1 darcy = 1,000 millidarcies (md)',
            'Good sandstone: 100–1,000 md',
            'Tight rock: under about 0.1 md',
            'It depends on the pore throats, not just the volume',
          ],
        },
      },
      { say: 'Pore throats are the narrow gaps that join pores. Clay holds lots of water and passes almost none, because its throats are tiny.' },
      { say: 'Direction matters too. Layered rock usually passes fluid farther sideways along its layers than up and down across them.' },
      {
        check: {
          ask: 'Rock A: porosity 25%, k 0.001 md. Rock B: porosity 15%, k 300 md. Rock C: porosity 8%, k 0.5 md. Which is the best conventional reservoir?',
          replies: ['Rock A', 'Rock C', 'They are equal', 'Rock B'],
          right: 3,
          why: 'Rock B holds less than A but lets oil flow to the well. A is full of space that is almost sealed in. Storage and flow both matter, and flow is often the harder one to get.',
        },
      },
      {
        lab: {
          title: 'Sand, silt and water in a cylinder',
          intro: 'Come over to the demonstration table. We have clean sand, some silt and a few funnels. We will measure porosity, then watch permeability.',
          steps: [
            {
              do: 'Fill a cylinder to 200 mL with dry sand',
              see: 'The sand is clean, round and well sorted, packed to the 200 mL line. Dry, its pore space is full of air.',
            },
            {
              do: 'Add water until it reaches the sand’s surface',
              ask: 'It takes 76 mL of water to fill the pores. What is the porosity?',
              replies: ['76%', '38%', '62%'],
              right: 1,
              why: 'Pore volume is the water added, 76 mL. φ = 76 ÷ 200 = 0.38, or 38 percent. Loose well-sorted sand often reads in that range.',
            },
            {
              do: 'Mix silt into the sand and repeat',
              see: 'The silt fills the gaps between sand grains. Now only about 48 mL of water fits in 200 mL of rock: porosity near 24 percent. Poor sorting lowers porosity.',
            },
            {
              do: 'Pour water through coarse sand and through silt',
              ask: 'Both funnels hold the same volume. Which drains first, and why?',
              replies: ['The silt: it has more grains', 'Both drain together', 'The coarse sand: wide pore throats'],
              right: 2,
              why: 'Large grains leave wide gaps between them, so water slips through. Silt has fine throats, so water is held in place and moves very slowly.',
            },
            {
              do: 'Time both funnels',
              see: 'A 100 mL pour runs through the coarse sand in about 5 seconds. The silt gives a few drops a minute. Both hold water, but only one lets it move.',
            },
          ],
          record: 'In your own words: why can a rock have high porosity and low permeability?',
          after: 'Porosity is room for oil. Permeability is the road out. A reservoir needs both.',
        },
      },
      {
        solve: {
          title: 'Porosity of a core plug',
          prompt: 'A core plug has a bulk volume of 38 cm³. Its grain volume is measured at 31 cm³. What is its porosity, in percent?',
          answer: 18.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Pore volume = bulk volume − grain volume.',
            '38 − 31 = 7 cm³. Divide 7 by 38 and multiply by 100.',
          ],
          solution: 'Pore volume = 38 − 31 = 7 cm³. φ = 7 ÷ 38 = 0.184, which is 18.4 percent.',
          after: 'About 18 percent: a good sandstone.',
        },
      },
      { say: 'In practice, a lab measures both on small plugs cut from a core. Logs then estimate them everywhere else, checked against those plugs.' },
      {
        say: 'Now what fills those pores. Saturation is the fraction of the pore space that one fluid occupies. All the fluids together add to one.',
        board: {
          title: 'Saturation',
          lines: [
            'Sw + So + Sg = 1 (water, oil, gas)',
            'Sw = water volume ÷ pore volume',
            'Connate water: water that was there before the oil came',
            'Some water always stays stuck on the grains',
            'Hydrocarbon saturation = 1 − Sw',
          ],
        },
      },
      {
        say: 'Rock is usually water-wet, so a thin film of water clings to the grains even in the oil zone. That is why Sw is never zero in a real reservoir.',
      },
      { say: 'Oil sits in the middle of the larger pores and the water film coats the grain surfaces. That film is why the water never leaves.' },
      {
        say: 'To get the volume of hydrocarbons in the pores, chain it all together. Bulk volume, times porosity, times the share that is not water.',
        board: {
          title: 'Hydrocarbon pore volume',
          lines: [
            'HCPV = bulk volume × φ × (1 − Sw)',
            'Bulk 1,000 m × 1,000 m × 10 m = 10,000,000 m³',
            'φ = 0.15 → pores = 1,500,000 m³',
            'Sw = 0.40 → hydrocarbons = 1,500,000 × 0.60 = 900,000 m³',
          ],
        },
      },
      {
        solve: {
          title: 'Hydrocarbon pore volume',
          prompt: 'A sandstone reservoir covers 2,000 m by 1,500 m and is 20 m thick. Porosity is 0.20 and water saturation is 0.30. What is the hydrocarbon pore volume, in million cubic meters?',
          answer: 8.4,
          tolerance: 0.05,
          unit: 'million m³',
          hints: [
            'Bulk volume = 2,000 × 1,500 × 20 = 60 million m³.',
            'Pore volume is 60 × 0.20 = 12 million m³. Then keep the share that is not water: × 0.70.',
          ],
          solution: 'Bulk = 2,000 × 1,500 × 20 = 60,000,000 m³. Pores = 60,000,000 × 0.20 = 12,000,000 m³. Hydrocarbons = 12,000,000 × (1 − 0.30) = 8,400,000 m³, or 8.4 million.',
          after: 'That is volume in the ground. How much comes out is a different question.',
        },
      },
      {
        note: {
          prompt: 'In your own words, define porosity, permeability and saturation, each in one line.',
          example: 'Porosity: room. Permeability: how easily it flows. Saturation: share of room a fluid fills.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Porosity is pore volume divided by bulk volume. It says how much a rock can hold.',
      'Permeability says how easily fluid moves. It depends on the pore throats, so high porosity does not guarantee it.',
      'Saturations add to one. Water always stays on the grains, so Sw is never zero.',
      'Hydrocarbon pore volume = bulk volume × porosity × (1 − Sw).',
    ],
    words: [
      { term: 'porosity', means: 'the fraction of a rock’s volume that is empty pore space' },
      { term: 'permeability', means: 'how easily fluid can flow through a rock’s connected pores' },
      { term: 'millidarcy', means: 'a thousandth of a darcy: the usual unit of permeability' },
      { term: 'pore throat', means: 'the narrow gap that connects one pore to the next' },
      { term: 'saturation', means: 'the fraction of pore space filled by one fluid' },
      { term: 'connate water', means: 'the water already in the rock before oil or gas arrived' },
    ],
    homework: {
      deed: 'Measure the porosity of sand or gravel at home',
      how: 'Fill a clear measuring cup to exactly 500 mL with dry sand, aquarium gravel or cat litter. Slowly add water until it just reaches the surface and note how much you added. Porosity = water added ÷ 500. Do it again with a mix of two sizes shaken together and write down which has the higher porosity and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'pete301-3',
    title: 'Fluid properties and phase behavior',
    minutes: 14,
    goals: [
      'Convert specific gravity to API gravity and class a crude',
      'Read a phase envelope and say what type of reservoir a point is',
      'Use formation volume factors to move between reservoir and surface volumes',
    ],
    steps: [
      {
        say: 'Two miles down, oil is hot, squeezed, and full of dissolved gas. When you bring it up, it changes. We have to count on both sides.',
        board: {
          title: 'PETE 301 · Lesson 3: Fluid properties',
          lines: [
            'API gravity: how light the oil is',
            'Phase behavior: liquid, gas or both?',
            'Reservoir types',
            'Formation volume factors: down there versus up here',
          ],
        },
      },
      {
        say: 'Start with density. Oil people measure it as API gravity, a scale made by the American Petroleum Institute. Higher means lighter.',
        board: {
          title: 'API gravity',
          lines: [
            '°API = 141.5 ÷ SG − 131.5   (SG at 60 °F, water = 1)',
            'Water: SG 1.00 → 10 °API',
            'SG 0.876 → 141.5 ÷ 0.876 − 131.5 = 30 °API',
            'Light above about 31, heavy below about 22',
            'Light crude is easier to flow and to refine',
          ],
        },
      },
      {
        check: {
          ask: 'Crude A is 40 °API. Crude B is 15 °API. Which is true?',
          replies: ['A is heavier than water, B is lighter', 'Both float on water', 'A floats on water, B sinks', 'A sinks, B floats'],
          right: 1,
          why: 'Anything above 10 °API is lighter than water, so both float. A is lighter and thinner, and B is a heavy crude. Only oil below 10 °API sinks.',
        },
      },
      {
        say: 'Gas is a different animal. It squeezes. A cubic foot at high pressure expands to many cubic feet at the surface, so keep both volumes straight.',
      },
      { say: 'Real gas is not ideal. A z-factor corrects the gas law. At reservoir pressures z is often between 0.7 and 1.0.' },
      {
        say: 'Oil in the ground has gas dissolved in it, like a closed soda. The amount is the gas-oil ratio. Open the can, and the gas comes out.',
      },
      {
        say: 'The pressure where the first gas bubble leaves the oil is the bubble point. Above it the reservoir has one phase of liquid. Below it, two.',
      },
      {
        say: 'A phase envelope shows all this. It is a plot of pressure against temperature, and inside the curve gas and liquid exist together.',
        board: {
          title: 'The phase envelope',
          lines: [
            'Pressure up, temperature across',
            'Bubble-point line: liquid on the left, first gas appears',
            'Dew-point line: gas on the right, first liquid appears',
            'Inside the envelope: gas and liquid together',
            'Critical point: where the two lines meet',
          ],
        },
      },
      { say: 'Viscosity is how thick a fluid is. Hot oil, and oil with dissolved gas, is thinner. Thick oil flows slowly, so heavy crude is hard to produce.' },
      {
        say: 'Where the reservoir sits on the plot decides its type. Mostly it comes down to temperature compared with the envelope.',
        board: {
          title: 'Five reservoir types',
          lines: [
            'Black oil: well below the critical temperature',
            'Volatile oil: just below it, lots of gas dissolved',
            'Gas condensate: between critical and cricondentherm',
            'Wet gas: gas at the reservoir; liquid forms at surface',
            'Dry gas: nearly all methane, no liquid at all',
          ],
        },
      },
      {
        lab: {
          title: 'The PVT cell',
          intro: 'Come over to the demonstration table. This glass cell holds live oil at 200 °F. We will lower its pressure, in psia (pounds per square inch absolute).',
          steps: [
            {
              do: 'Load the live oil at 5,000 psia',
              see: 'The cell holds one clear amber liquid with no bubbles. Relative volume is set to 1.000. You will read relative volume as pressure falls.',
            },
            {
              do: 'Lower the pressure step by step',
              see: 'At 4,000 psia the volume reads 1.010. At 3,000 it reads 1.020, and at 2,500 it reads 1.025. Liquid is only slightly compressible, so it swells a little.',
            },
            {
              do: 'Go below 2,500 psia',
              see: 'At 2,500 psia the first bubble appears. By 2,000 psia the volume reads 1.060, and at 1,500 it reads 1.120. It now swells much faster for every psi lost.',
            },
            {
              do: 'Read the break in the curve',
              ask: 'What does the sharp change in slope at 2,500 psia tell you?',
              replies: ['Gas is coming out of solution', 'The cell leaked', 'The oil froze'],
              right: 0,
              why: 'Below the bubble point, dissolved gas leaves the oil as bubbles. Gas expands far more than liquid, so the total volume now swells fast.',
            },
            {
              do: 'Apply it to the field',
              ask: 'A field’s pressure falls from 4,000 to 2,000 psia as it is produced. What happens?',
              replies: ['Nothing changes', 'Free gas forms in the reservoir', 'The reservoir fills with water'],
              right: 1,
              why: 'The pressure passes the bubble point at 2,500, so gas comes out of the oil inside the rock. This is why engineers care about keeping pressure up.',
            },
          ],
          record: 'In your own words: what happens in the cell at the bubble point, and why does the volume swell faster after it?',
          after: 'PVT labs run this test on every new oil. Its numbers feed every later calculation.',
        },
      },
      {
        solve: {
          title: 'API gravity of a crude',
          prompt: 'A crude oil has a specific gravity of 0.85 at 60 °F. What is its API gravity, in degrees? Use °API = 141.5 ÷ SG − 131.5.',
          answer: 35,
          tolerance: 0.1,
          unit: '°API',
          hints: [
            'Divide 141.5 by the specific gravity, 0.85.',
            '141.5 ÷ 0.85 = 166.5. Now subtract 131.5.',
          ],
          solution: '141.5 ÷ 0.85 = 166.47. Subtract 131.5 to get 34.97, or about 35 °API. That is a light crude.',
          after: 'Thirty-five: light, and a good feed for refineries.',
        },
      },
      {
        say: 'Now volumes. Oil at reservoir conditions holds dissolved gas. At the surface, the gas leaves and the oil shrinks. The ratio between them is Bo.',
        board: {
          title: 'Formation volume factor of oil, Bo',
          lines: [
            'Bo = oil volume in the reservoir ÷ stock-tank volume',
            'Units: reservoir barrels per stock-tank barrel (rb/STB)',
            'Bo is above 1, because the oil shrinks as gas leaves',
            'Bo 1.25 → 1.25 rb in the ground gives 1 STB at the surface',
            'Stock-tank barrels are what gets sold',
          ],
        },
      },
      {
        solve: {
          title: 'From reservoir barrels to stock-tank barrels',
          prompt: 'A reservoir holds 2,000,000 reservoir barrels of oil. The oil’s Bo is 1.25 rb/STB. How many stock-tank barrels will it give?',
          answer: 1600000,
          unit: 'STB',
          accept: ['1.6 million'],
          hints: [
            'Stock-tank barrels = reservoir barrels ÷ Bo.',
            '2,000,000 ÷ 1.25.',
          ],
          solution: 'Stock-tank volume = reservoir volume ÷ Bo = 2,000,000 ÷ 1.25 = 1,600,000 STB. A fifth of the volume is lost as gas leaves the oil.',
          after: 'Always ask which barrel a number means.',
        },
      },
      {
        say: 'Gas has its own factor, Bg. In field units, Bg is about 0.02827 times z times temperature, over pressure, with temperature in °R and pressure in psia.',
      },
      {
        say: 'Take 3,000 psia, 200 °F, which is 660 °R, and a z-factor of 0.85. Bg is about 0.0053. One reservoir cubic foot becomes about 189 standard cubic feet.',
      },
      {
        check: {
          ask: 'A reservoir sits well below the critical temperature of its fluid. Pressure falls below the bubble point. What forms?',
          replies: ['A dry gas', 'Gas bubbles in the oil', 'Water', 'Solid wax'],
          right: 1,
          why: 'Crossing the bubble-point line means free gas leaves the oil. A reservoir that is hotter than the envelope is gas instead, and never has a bubble point.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a stock-tank barrel smaller than the same oil’s volume in the reservoir?',
          look: ['gas', 'dissolved', 'surface', 'shrinks', 'Bo'],
          model: 'In the reservoir the oil holds dissolved gas under high pressure. At the surface the pressure drops and the gas leaves, so the liquid is smaller. Bo, always above 1, is the factor that measures that shrinkage.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'API gravity = 141.5 ÷ SG − 131.5. Water is 10 °API, and higher means lighter oil.',
      'Below the bubble point, gas comes out of solution. The phase envelope shows where fluids are liquid, gas or both.',
      'The reservoir’s place on the envelope sets its type: black oil, volatile oil, condensate, wet gas or dry gas.',
      'Bo converts reservoir barrels to stock-tank barrels. Bo is above 1 because oil shrinks as gas leaves.',
    ],
    words: [
      { term: 'API gravity', means: 'a density scale for oil: higher numbers mean lighter oil' },
      { term: 'bubble point', means: 'the pressure at which the first gas leaves a liquid oil' },
      { term: 'dew point', means: 'the pressure at which the first liquid forms from a gas' },
      { term: 'phase envelope', means: 'a pressure and temperature plot showing where gas and liquid coexist' },
      { term: 'gas-oil ratio', means: 'the volume of gas that comes out with each barrel of oil' },
      { term: 'formation volume factor', means: 'the ratio of a fluid’s volume in the reservoir to its volume at the surface' },
    ],
    homework: {
      deed: 'Find the API gravity and class of three real crude oils',
      how: 'Look up the API gravity of three well-known crudes, such as West Texas Intermediate, Brent and a heavy Canadian crude, on a government energy site or a refinery assay page. Make a three-row table with the API gravity and whether it is light, medium or heavy. Then convert one of them back to a specific gravity.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'pete301-4',
    title: 'Well logs and reading a formation',
    minutes: 14,
    goals: [
      'Read gamma ray and resistivity curves to find sand and hydrocarbons',
      'Compute porosity from the density log',
      'Estimate water saturation with Archie’s equation',
    ],
    steps: [
      {
        say: 'Cores are rare and costly. Most of what we know about a formation comes from logs, readings taken by instruments run down the hole.',
        board: {
          title: 'PETE 301 · Lesson 4: Well logs',
          lines: [
            'Gamma ray: shale or clean rock?',
            'Resistivity: water or hydrocarbons?',
            'Density and neutron: how much porosity?',
            'Archie’s equation: how much water?',
          ],
        },
      },
      { say: 'Two ways to log: wireline, run on a cable once drilling stops, and logging while drilling, with tools built into the drill string.' },
      { say: 'A tool is lowered on a cable, or built into the drill string, and pulled up past the rocks. It records one reading per depth. The result is a log.' },
      {
        say: 'First, the gamma ray. Some minerals, especially clays, are slightly radioactive. A gamma ray tool counts that natural radiation.',
        board: {
          title: 'Gamma ray log',
          lines: [
            'Shale: high GR, because clay is radioactive',
            'Clean sand and limestone: low GR',
            'Units: API units',
            'IGR = (GR − GRmin) ÷ (GRmax − GRmin)',
            'GR 60, min 20, max 120 → IGR = 40 ÷ 100 = 0.40',
          ],
        },
      },
      {
        say: 'Next, resistivity. Salt water carries electricity well. Oil and gas do not. So a porous rock full of salt water has low resistivity, in ohm-meters.',
        board: {
          title: 'Resistivity log',
          lines: [
            'Salt water conducts: low resistivity (about 1–2 ohm-m)',
            'Oil and gas do not conduct: high resistivity',
            'Rt = true resistivity, read by a deep tool',
            'Low GR + high Rt = a clean rock that may hold oil or gas',
          ],
        },
      },
      {
        check: {
          ask: 'At one depth the gamma ray is low and the resistivity is 40 ohm-m. At another it is low and 1.5 ohm-m. What do they suggest?',
          replies: ['40 is shale, 1.5 is sand', 'Both are shale', 'Both hold oil', '40 may hold hydrocarbons, 1.5 is likely water'],
          right: 3,
          why: 'A low gamma ray says clean, porous rock. High resistivity there means fluids that do not conduct, like oil or gas. Low resistivity means salt water.',
        },
      },
      {
        say: 'To measure the porosity, we use the density log. Gamma rays bounce off electrons, so the tool reads the bulk density of the rock and its fluids.',
        board: {
          title: 'Porosity from density',
          lines: [
            'φ = (ρma − ρb) ÷ (ρma − ρf)',
            'ρma: matrix (sandstone 2.65, limestone 2.71 g/cm³)',
            'ρf: fluid density, about 1.0 g/cm³ for water',
            'ρb = 2.40 → φ = (2.65 − 2.40) ÷ 1.65 = 0.152',
          ],
        },
      },
      {
        say: 'The neutron log reads hydrogen, found in water and oil but little in gas. Gas makes density read too porous and neutron too low. The curves cross.',
      },
      { say: 'There are others. A sonic log times sound through the rock: fast in tight rock, slower where it is porous. Each curve answers one question.' },
      {
        lab: {
          title: 'A well log, depth by depth',
          at: 1,
          intro: 'Come over to the core samples. Luz has a printed log from a real-style well. We will read it from the top, the way a geologist does.',
          steps: [
            {
              do: 'Read the top of the log',
              see: 'From 2,410 to 2,425 m: gamma ray 110, resistivity 2 ohm-m. From 2,425 m down to 2,470 m: gamma ray about 26, resistivity 40 ohm-m until 2,452 m, then 1.4 ohm-m.',
            },
            {
              do: 'Pick out the shale',
              ask: 'Which interval is shale?',
              replies: ['2,425 to 2,452 m', '2,410 to 2,425 m', '2,452 to 2,470 m'],
              right: 1,
              why: 'A gamma ray of 110 is high, so the rock is clay-rich. The deeper rock reads about 26, which is clean sand.',
            },
            {
              do: 'Find the hydrocarbon zone',
              ask: 'Which interval is clean and most likely holds hydrocarbons?',
              replies: ['2,410 to 2,425 m', '2,452 to 2,470 m', '2,425 to 2,452 m'],
              right: 2,
              why: 'It has a low gamma ray, so it is clean, and a resistivity of 40 ohm-m, so its pores hold something that does not conduct.',
            },
            {
              do: 'Check the porosity curves at the top of the sand',
              ask: 'In the top 5 m of that sand the density porosity is 28% and the neutron reads 14%. What does the crossover suggest?',
              replies: ['Salt water', 'Gas on top of the oil', 'More shale'],
              right: 1,
              why: 'Gas has low density and little hydrogen, so density porosity reads high and neutron low. Crossover marks gas above the oil.',
            },
            {
              do: 'Look at 2,452 m',
              ask: 'At 2,452 m the resistivity drops from 40 to 1.4 ohm-m, with the gamma ray unchanged. What is it?',
              replies: ['A fault that cuts the sand', 'A change to shale', 'The oil-water contact'],
              right: 2,
              why: 'The rock is the same sand, but the fluid changed: oil above, salt water below. That surface is the oil-water contact.',
            },
          ],
          record: 'In your own words: which two curves tell you the rock is clean and carries hydrocarbons?',
          after: 'That read is what logging engineers do within minutes of a log coming out of a well.',
        },
      },
      { say: 'Logs run in tracks side by side against depth, so you can read every curve at one depth with a ruler across the page.' },
      { say: 'Notice the order of the read: first what the rock is, then how porous, then what is in the pores. Never start with the fluid.' },
      {
        solve: {
          title: 'Porosity from the density log',
          prompt: 'A clean sandstone has a bulk density of 2.30 g/cm³ on the log. Matrix density is 2.65 and the fluid density is 1.00. What is the porosity, in percent?',
          answer: 21.2,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'φ = (ρma − ρb) ÷ (ρma − ρf).',
            '(2.65 − 2.30) = 0.35, and (2.65 − 1.00) = 1.65. Divide.',
          ],
          solution: 'φ = (2.65 − 2.30) ÷ (2.65 − 1.00) = 0.35 ÷ 1.65 = 0.212, which is 21.2 percent.',
          after: 'Twenty-one percent: a strong porosity.',
        },
      },
      {
        say: 'Now we put numbers to the water. In 1942, Gus Archie found a rule linking resistivity, porosity and water. Archie’s equation gives water saturation.',
        board: {
          title: 'Archie’s equation',
          lines: [
            'Sw = [ a·Rw ÷ (φᵐ · Rt) ]^(1/n)',
            'Usual starting values: a = 1, m = 2, n = 2',
            'Rw: resistivity of the formation water (from a wet zone)',
            'Rw 0.05, φ 0.20, Rt 20 → 0.05 ÷ (0.04 × 20) = 0.0625',
            'Sw = √0.0625 = 0.25 (25% water, 75% hydrocarbons)',
          ],
        },
      },
      {
        solve: {
          title: 'Water saturation by Archie',
          prompt: 'Use a = 1, m = 2, n = 2. Formation water Rw is 0.04 ohm-m, porosity is 0.15, and the deep resistivity Rt is 16 ohm-m. What is the water saturation, in percent?',
          answer: 33.3,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Sw = √[ Rw ÷ (φ² × Rt) ].',
            'φ² = 0.0225, times 16 = 0.36. Then 0.04 ÷ 0.36 = 0.111. Take the square root.',
          ],
          solution: 'φ² = 0.15² = 0.0225. φ² × Rt = 0.0225 × 16 = 0.36. Rw ÷ 0.36 = 0.04 ÷ 0.36 = 0.1111. Sw = √0.1111 = 0.333, or 33.3 percent.',
          after: 'About a third water, two thirds hydrocarbons. Not bad.',
        },
      },
      { say: 'Archie is a starting point. The constants a, m and n change with rock type, and shaly sands need other models. Cores and tests check the logs.' },
      {
        check: {
          ask: 'In a clean sand, Archie gives Sw = 100 percent. What does that say about the zone?',
          replies: ['It holds only oil', 'It holds only gas', 'It is water-bearing', 'It is shale'],
          right: 2,
          why: 'Sw of 100 percent means water fills every pore. The zone may still be porous, but it has no hydrocarbons to produce.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does high resistivity in clean rock point to oil or gas?',
          look: ['salt water', 'conducts', 'oil', 'resistivity', 'hydrocarbons'],
          model: 'Salt water in the pores carries electric current, so a water-filled rock has low resistivity. Oil and gas do not conduct. A clean rock with high resistivity therefore has pores filled with something other than salt water.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A low gamma ray means clean rock and a high one means shale. High resistivity in clean rock suggests oil or gas.',
      'Density porosity is (ρma − ρb) ÷ (ρma − ρf). Gas makes the density and neutron curves cross.',
      'Archie’s equation with a = 1, m = 2, n = 2 is Sw = √[ Rw ÷ (φ² Rt) ].',
      'Together the curves find the sand, its porosity, its fluids and the contact between them.',
    ],
    words: [
      { term: 'well log', means: 'a record of rock properties measured by instruments lowered in a well' },
      { term: 'gamma ray log', means: 'a log of natural radioactivity, high in shale and low in clean rock' },
      { term: 'resistivity', means: 'how strongly a rock resists electric current, in ohm-meters' },
      { term: 'density log', means: 'a log of bulk density, used to find porosity' },
      { term: 'crossover', means: 'the pattern of neutron and density curves that suggests gas' },
      { term: 'Archie’s equation', means: 'a formula that finds water saturation from resistivity and porosity' },
    ],
    homework: {
      deed: 'Label the curves on a real example well log',
      how: 'Search for a public example well log, such as one from a state geological survey, a university course or a tool maker’s guide. Find the gamma ray track and the resistivity track. Mark one zone you think is shale, one that is clean water-bearing sand, and one that may hold hydrocarbons. Write one sentence on why for each.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sequence best describes how oil forms?',
    replies: ['Fossil bones are melted by volcanoes', 'Buried organic mud is heated, and its kerogen turns to oil', 'Water and sand react deep underground', 'Rain soaks into rock and ferments'],
    right: 1,
    why: 'Organic-rich mud buried deeply and heated for millions of years turns its kerogen into oil, and then gas. It is a slow cooking, not a volcano or a reaction with water.',
  },
  {
    ask: 'A fold of porous sandstone is capped by thick shale. Which part do the oil and gas rise to?',
    replies: ['The flanks of the fold', 'Inside the shale', 'The crest, just under the shale seal', 'The bottom of the sandstone'],
    right: 2,
    why: 'Oil and gas are lighter than water in the pores. They rise until the seal stops them, so they collect at the highest point under it.',
  },
  {
    ask: 'A core plug has a bulk volume of 60 cm³ and a grain volume of 48 cm³. What is its porosity?',
    replies: ['25%', '80%', '12%', '20%'],
    right: 3,
    why: 'Pore volume is 60 − 48 = 12 cm³. φ = 12 ÷ 60 = 0.20, or 20 percent. Dividing by the grain volume instead would give 25.',
  },
  {
    ask: 'A rock has 30% porosity but a permeability of 0.001 md. What is the best description of it?',
    replies: ['It holds a lot but gives it up very slowly', 'It is a perfect reservoir', 'It has no pore space', 'It flows easily'],
    right: 0,
    why: 'High porosity means room for fluid, but very low permeability means the pores are poorly connected or have tiny throats. Flow will be extremely slow.',
  },
  {
    ask: 'A reservoir has 100 million m³ of bulk volume, porosity 0.20 and water saturation 0.25. What is its hydrocarbon pore volume?',
    replies: ['20 million m³', '5 million m³', '25 million m³', '15 million m³'],
    right: 3,
    why: 'Pore volume = 100 × 0.20 = 20 million m³. Hydrocarbons fill the share that is not water: 20 × (1 − 0.25) = 15 million m³.',
  },
  {
    ask: 'A crude oil has a specific gravity of 0.93. Using °API = 141.5 ÷ SG − 131.5, about what is its API gravity?',
    replies: ['31.1', '10.0', '20.7', '152'],
    right: 2,
    why: '141.5 ÷ 0.93 = 152.2, and 152.2 − 131.5 = 20.7 °API. That is a heavy crude, below about 22.',
  },
  {
    ask: 'Pressure in an oil reservoir falls below the bubble point. What happens to the oil?',
    replies: ['It freezes', 'It turns into water', 'Gas comes out of solution', 'Nothing changes'],
    right: 2,
    why: 'Below the bubble point, dissolved gas leaves the oil. Free gas forms in the rock, and the oil left behind becomes thicker.',
  },
  {
    ask: 'The oil’s Bo is 1.40 rb/STB. How many stock-tank barrels come from 700,000 reservoir barrels?',
    replies: ['980,000 STB', '500,000 STB', '1,400,000 STB', '700,000 STB'],
    right: 1,
    why: 'Stock-tank barrels = reservoir barrels ÷ Bo = 700,000 ÷ 1.40 = 500,000 STB. Multiplying would give the wrong direction.',
  },
  {
    ask: 'On a log, one clean sand zone has a low gamma ray and a resistivity of 35 ohm-m. A second has a low gamma ray and 1.2 ohm-m. Which more likely holds oil?',
    replies: ['Neither: clean sand never holds oil', 'Both equally', 'The second zone, because water conducts', 'The first zone, with the high resistivity'],
    right: 3,
    why: 'High resistivity in clean, porous rock means the pores hold oil or gas, which do not conduct. The second zone is probably salt water.',
  },
  {
    ask: 'Rw is 0.10 ohm-m, porosity is 0.20, Rt is 25 ohm-m. With a = 1, m = 2, n = 2, what is the water saturation?',
    replies: ['32%', '10%', '45%', '100%'],
    right: 0,
    why: 'φ² = 0.04, and 0.04 × 25 = 1.0. Rw ÷ 1.0 = 0.10. Sw = √0.10 = 0.316, which is about 32 percent water.',
  },
];
