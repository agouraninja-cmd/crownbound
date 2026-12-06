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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'pete301-5',
    title: 'Practice: porosity and saturation from core data',
    minutes: 13,
    goals: [
      'Work porosity and fluid saturations from a core plug’s lab data',
      'Average porosity over layers the right way, by thickness',
      'Catch the common slips: grain volume, percent and fraction, odd grain density',
    ],
    steps: [
      {
        say: 'Unit two is practice. You learned porosity and saturation in lessons two and four. Now you work real lab numbers until you are sure of them.',
        board: {
          title: 'PETE 301 · Lesson 5: Core data, worked',
          lines: [
            'Porosity from a plug: bulk, grain and pore volume',
            'Saturations from the Dean-Stark test',
            'Averaging porosity over layers',
            'Checking your own numbers',
          ],
        },
      },
      { say: 'A core lab cuts small plugs from the core, often one inch across, every foot or so. Each plug gets the same set of measurements.' },
      {
        say: 'Bulk volume comes from calipers or from how much liquid the plug pushes aside. Grain volume comes from a helium porosimeter, which uses Boyle’s law.',
        board: {
          title: 'One plug, three volumes',
          lines: [
            'Bulk volume Vb: the whole plug (calipers)',
            'Grain volume Vg: helium porosimeter (Boyle’s law)',
            'Pore volume Vp = Vb − Vg',
            'Porosity φ = Vp ÷ Vb   (never ÷ Vg)',
            'Grain density = dry weight ÷ Vg',
          ],
        },
      },
      { say: 'Porosity divides by bulk volume, the whole plug. Dividing by grain volume is the most common slip, and it always reads too high.' },
      { say: 'Grain density is a free check. Quartz sand is about 2.65 grams per cubic centimeter, calcite 2.71 and dolomite 2.87.' },
      {
        check: {
          ask: 'A sandstone plug reports a grain density of 3.10 g/cm³. What should you do first?',
          replies: ['Accept it: all rock is different', 'Flag it: look for heavy minerals or a measuring error', 'Change it to 2.65 yourself', 'Delete the plug from the table'],
          right: 1,
          why: 'Quartz sand should be near 2.65. A value of 3.10 means heavy minerals such as pyrite, or a bad weight or volume. Flag it and ask. Never change or drop data quietly.',
        },
      },
      {
        say: 'Saturations come from a Dean-Stark test. Hot solvent vapor washes the plug. Water boils off and is caught in a graduated tube. Oil is found by weight.',
        board: {
          title: 'Dean-Stark saturations',
          lines: [
            'Sw = water collected ÷ pore volume',
            'So = oil volume ÷ pore volume (from the weight lost)',
            'Sg = 1 − Sw − So',
            'Work in fractions; turn to percent only at the end',
          ],
        },
      },
      { say: 'The test uses toluene, a flammable solvent, so trained staff run it under a fume hood. You read their numbers. You do not run it at home.' },
      {
        solve: {
          title: 'Oil saturation from Dean-Stark',
          prompt: 'A plug has a bulk volume of 40.0 cm³ and a grain volume of 32.0 cm³. The Dean-Stark test collects 2.0 cm³ of water, and the weight lost shows 5.2 cm³ of oil. What is the oil saturation, in percent?',
          answer: 65,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'First the pore volume: bulk minus grain.',
            'Pore volume is 8.0 cm³. So = 5.2 ÷ 8.0.',
          ],
          solution: 'Vp = 40.0 − 32.0 = 8.0 cm³. So = 5.2 ÷ 8.0 = 0.65, or 65 percent. For a full check: Sw = 2.0 ÷ 8.0 = 25 percent, so Sg = 100 − 65 − 25 = 10 percent.',
          after: 'Right. And the three saturations add to one hundred, which is your check.',
        },
      },
      { say: 'Notice the order: pore volume first, then each fluid. Every saturation shares the same bottom number, the pore volume.' },
      { say: 'Plugs often lose some gas and oil as the core comes up and the pressure drops. So core saturations are a guide, not the last word.' },
      {
        say: 'Now layers. A reservoir is built of beds with different porosity. To average them, weight each by its thickness, not by how many beds there are.',
        board: {
          title: 'Average porosity over layers',
          lines: [
            'φ avg = Σ(φ × h) ÷ Σh',
            'h is each layer’s thickness, in one unit throughout',
            'A thin bed with high porosity counts for little',
            'A plain average of the layers is a common mistake',
          ],
        },
      },
      {
        solve: {
          title: 'Thickness-weighted porosity',
          prompt: 'Three layers: 4 m at porosity 0.22, 10 m at 0.15 and 6 m at 0.10. What is the thickness-weighted average porosity, in percent?',
          answer: 14.9,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Multiply each porosity by its thickness, add them, then divide by the total thickness.',
            '0.88 + 1.50 + 0.60 = 2.98. Divide by 20 m.',
          ],
          solution: 'Σφh = 4 × 0.22 + 10 × 0.15 + 6 × 0.10 = 0.88 + 1.50 + 0.60 = 2.98 m. Σh = 20 m. φ avg = 2.98 ÷ 20 = 0.149, or 14.9 percent. A plain average would give 15.7 percent, too high.',
          after: 'Good. The thick middle layer rightly pulls the average toward 15.',
        },
      },
      {
        lab: {
          title: 'Measuring a core plug',
          at: 1,
          intro: 'Come over to the core samples. Luz has a fresh sandstone plug, calipers, a balance and the porosimeter readout. You measure it yourself.',
          steps: [
            {
              do: 'Measure the plug with calipers',
              see: 'It is 2.54 cm across and 5.00 cm long. Luz works out the bulk volume of the cylinder: 25.3 cm³.',
            },
            {
              do: 'Read the porosimeter',
              see: 'The helium porosimeter reads a grain volume of 20.5 cm³. The balance shows a dry weight of 54.4 g.',
            },
            {
              do: 'Work out the porosity',
              ask: 'Bulk 25.3 cm³, grain 20.5 cm³. What is the porosity?',
              replies: ['About 23%', 'About 19%', 'About 81%'],
              right: 1,
              why: 'Pore volume = 25.3 − 20.5 = 4.8 cm³. φ = 4.8 ÷ 25.3 = 0.19. Dividing by the grain volume gives 23, and 81 is the grain share.',
            },
            {
              do: 'Check the grain density',
              ask: 'Dry weight 54.4 g over grain volume 20.5 cm³. Does the plug look like quartz sand?',
              replies: ['Yes, about 2.65 g/cm³', 'No, it is far too light', 'No, it is far too heavy'],
              right: 0,
              why: '54.4 ÷ 20.5 = 2.65 g/cm³, just what quartz should be. The measurements agree with each other.',
            },
          ],
          record: 'In your own words: how does the grain density tell you the other numbers are probably right?',
          after: 'That is routine core analysis, one plug at a time. A lab does hundreds a week.',
        },
      },
      { say: 'Real tables hold dozens of plugs. A spreadsheet does the sums, but you choose the formulas, so check one row by hand.' },
      { say: 'Porosity of 0.149 and 14.9 percent are the same number. Mixing the two in one formula is the slip that wrecks a volume.' },
      { say: 'Keep three habits. Write units on every number. Keep fractions until the end. And check that your saturations add to one.' },
      {
        check: {
          ask: 'You get Sw = 0.30 and So = 0.80 for one plug. What does that tell you?',
          replies: ['There is a mistake: the saturations add to more than one', 'The plug is very rich in oil', 'The plug holds gas too', 'Nothing: saturations never add up'],
          right: 0,
          why: 'All the fluids together fill the pores, so they cannot add past one. Look for a wrong pore volume or a slip in the oil volume.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for core numbers: three checks you will make every time.',
          example: 'Divide by bulk volume, not grain. Grain density near 2.65 for sand. Sw + So + Sg = 1.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Porosity is pore volume over bulk volume. Pore volume is bulk minus grain.',
      'Dean-Stark gives water directly and oil by weight. Saturations must add to one.',
      'Average porosity over layers by thickness: Σ(φh) ÷ Σh.',
      'Grain density near 2.65 g/cm³ for sand checks that the plug’s numbers agree.',
    ],
    words: [
      { term: 'core plug', means: 'a small cylinder cut from a core for lab tests' },
      { term: 'bulk volume', means: 'the whole volume of a rock sample, grains and pores together' },
      { term: 'grain volume', means: 'the volume of the solid grains alone, without the pores' },
      { term: 'grain density', means: 'the dry weight of a sample divided by its grain volume' },
      { term: 'Dean-Stark test', means: 'a lab test that finds water and oil saturation by distilling the fluids out of a plug' },
      { term: 'thickness-weighted average', means: 'an average in which each layer counts in proportion to its thickness' },
    ],
    homework: {
      deed: 'Measure the porosity of sand or gravel at home, three times',
      how: '1. Fill a measuring cup to the 1-cup (or 250 mL) line with dry sand, gravel or aquarium pebbles. Tap it level.\n2. From a second measuring cup, pour water in slowly until it just reaches the top of the sand. Note how much water you used.\n3. Porosity = water added ÷ volume of sand. Repeat with fresh dry sand two more times.\n4. Write the three results in a table, their average, and one sentence on why they differ. Take a photo of your setup.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'pete301-6',
    title: 'Practice: layered permeability and net pay',
    minutes: 13,
    goals: [
      'Average permeability along layers and across them, and say which to use',
      'Work out flow capacity, kh, for a layered zone',
      'Pick out net pay from gross thickness with cutoffs',
    ],
    steps: [
      {
        say: 'Permeability is harder to average than porosity. It depends on which way the fluid flows through the layers. Today you practice both ways.',
        board: {
          title: 'PETE 301 · Lesson 6: Layers and net pay',
          lines: [
            'Flow along the layers: arithmetic average',
            'Flow across the layers: harmonic average',
            'Flow capacity, kh',
            'Net pay and cutoffs',
          ],
        },
      },
      { say: 'Picture a stack of beds, each with its own permeability. Fluid flowing sideways to a well travels along every bed at once, side by side.' },
      {
        say: 'Side by side, each bed adds its own share of flow. So weight each permeability by its thickness and add. The best bed dominates.',
        board: {
          title: 'Along the layers (parallel)',
          lines: [
            'k avg = Σ(k × h) ÷ Σh',
            'kh = Σ(k × h): flow capacity, in md-ft',
            'One good bed can carry most of the flow',
          ],
        },
      },
      {
        solve: {
          title: 'Permeability along three layers',
          prompt: 'Three beds: 10 ft at 200 md, 5 ft at 20 md and 15 ft at 2 md. Flow runs along the beds. What is the average permeability, in md?',
          answer: 71,
          tolerance: 0.5,
          unit: 'md',
          hints: [
            'Multiply each k by its h and add. Then divide by the total thickness.',
            'Σkh = 2,000 + 100 + 30 = 2,130 md-ft. Total h = 30 ft.',
          ],
          solution: 'Σkh = 10 × 200 + 5 × 20 + 15 × 2 = 2,000 + 100 + 30 = 2,130 md-ft. Σh = 30 ft. k avg = 2,130 ÷ 30 = 71 md.',
          after: 'Right. And notice the top bed carries 2,000 of the 2,130 md-ft: almost all the flow.',
        },
      },
      {
        say: 'Now flow across the beds, straight up or down through them, one after another. Every drop must pass the tightest bed, so that bed controls it all.',
        board: {
          title: 'Across the layers (series)',
          lines: [
            'k avg = Σh ÷ Σ(h ÷ k)',
            'The harmonic average: the tight bed dominates',
            'Used for vertical flow, and for beds in line',
            'Always lower than the arithmetic average',
          ],
        },
      },
      {
        solve: {
          title: 'Permeability across the same layers',
          prompt: 'The same beds: 10 ft at 200 md, 5 ft at 20 md and 15 ft at 2 md. Now flow crosses them, top to bottom. What is the average permeability, in md?',
          answer: 3.85,
          tolerance: 0.03,
          unit: 'md',
          hints: [
            'Divide each thickness by its permeability, and add.',
            '0.05 + 0.25 + 7.5 = 7.8. Then 30 ÷ 7.8.',
          ],
          solution: 'Σ(h ÷ k) = 10 ÷ 200 + 5 ÷ 20 + 15 ÷ 2 = 0.05 + 0.25 + 7.5 = 7.8. k avg = 30 ÷ 7.8 = 3.85 md. Across the beds, the 2 md layer controls the flow.',
          after: 'Seventy-one one way, under four the other. Same rock. Direction is everything.',
        },
      },
      {
        check: {
          ask: 'A thin, tight shale bed lies inside a thick, good sand. Which flow does the shale hurt most?',
          replies: ['Flow along the beds to the well', 'Neither: it is too thin to matter', 'Vertical flow across the beds', 'Both exactly the same'],
          right: 2,
          why: 'Across the beds, every drop must pass the shale, so the harmonic average drops sharply. Along the beds the sand still carries the flow beside it.',
        },
      },
      { say: 'So the arithmetic average is always the higher of the two, and the harmonic the lower. Sideways flow to a well follows the first.' },
      { say: 'Real rock is rarely neat layers. For patchy, random rock, engineers often use a third one, the geometric average, which lies between.' },
      { say: 'Mistakes people really make: using the arithmetic average for vertical flow, mixing feet and meters, and leaving out a zero-permeability bed.' },
      {
        say: 'Now net pay. The gross interval is everything from the top of the zone to the bottom. Net pay is only the rock good enough to produce.',
        board: {
          title: 'Net pay',
          lines: [
            'Gross: the whole interval, top to base',
            'Net: passes cutoffs for porosity, shale and saturation',
            'e.g. φ ≥ 8%, shale volume ≤ 40%, Sw ≤ 50%',
            'Net-to-gross (N/G) = net ÷ gross',
            'Cutoffs belong to a field; do not borrow them blindly',
          ],
        },
      },
      { say: 'Each cutoff asks one question. Is there room for fluid? Is the rock clean? Is it oil and not water? Fail one and that foot is not pay.' },
      { say: 'The cutoffs come from that field’s own core and test data. A cutoff from a different rock can count the wrong feet as pay.' },
      {
        check: {
          ask: 'A 50 ft interval has 32 ft that passes every cutoff. What is the net-to-gross?',
          replies: ['0.64', '0.36', '1.56', '32'],
          right: 0,
          why: 'N/G = net ÷ gross = 32 ÷ 50 = 0.64. It is a fraction, so it can never be above one.',
        },
      },
      { say: 'Report both numbers, gross and net. A manager who reads only the gross thickness would think the zone is bigger than it is.' },
      { say: 'Core permeability is often measured with gas, which slips past the grains and reads high at low pressure. Labs correct it: the Klinkenberg correction.' },
      { say: 'Flow capacity, kh, is what a well test sees. If your core kh and a test’s kh disagree badly, one of them needs another look.' },
      {
        lab: {
          title: 'Layered sand in a tube',
          at: 0,
          intro: 'Over to the demonstration table. Luz has two clear tubes, each packed with coarse sand and a thin band of fine silt.',
          steps: [
            {
              do: 'Pour water down the upright tube',
              see: 'Water races through the coarse sand, then stalls at the silt band and seeps through it slowly. The whole tube drains at the pace of the silt.',
            },
            {
              do: 'Tip the second tube on its side',
              see: 'Here the layers run along the tube. Water streams through the coarse sand beside the silt and comes out the far end fast.',
            },
            {
              do: 'Choose the right average',
              ask: 'Which tube behaves like the harmonic average?',
              replies: ['The one on its side', 'The upright one, flow across the silt', 'Both the same'],
              right: 1,
              why: 'In the upright tube the water must cross the silt, one layer after another: flow in series. The tight layer controls it, as the harmonic average says.',
            },
          ],
          after: 'Same sand, same silt, a different direction of flow. That is why we ask which way the fluid moves.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is permeability across the layers so much lower than along them?',
          look: ['series', 'tight', 'every', 'harmonic', 'along'],
          model: 'Across the layers the fluid must pass through every bed in turn, so the tightest bed slows all of it: the harmonic average. Along the layers each bed carries flow side by side, so the best bed carries most of it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Along the layers, average permeability by thickness: Σ(kh) ÷ Σh. The best bed dominates.',
      'Across the layers, use the harmonic average: Σh ÷ Σ(h ÷ k). The tightest bed dominates.',
      'Flow capacity kh, in md-ft, is what a well test measures.',
      'Net pay passes the field’s cutoffs. Net-to-gross is net ÷ gross.',
    ],
    words: [
      { term: 'arithmetic average', means: 'for permeability, the thickness-weighted mean used for flow along layers' },
      { term: 'harmonic average', means: 'the mean used for flow across layers in series, controlled by the tightest bed' },
      { term: 'flow capacity (kh)', means: 'permeability times thickness, in md-ft' },
      { term: 'gross interval', means: 'the whole thickness of a zone from top to base' },
      { term: 'net pay', means: 'the part of a zone that passes the cutoffs and can produce' },
      { term: 'cutoff', means: 'a limit, such as a minimum porosity, that rock must pass to count as pay' },
    ],
    homework: {
      deed: 'Build a spreadsheet that averages layered permeability both ways',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice Calc), make columns: thickness h, permeability k, k × h, h ÷ k.\n2. Enter these five beds: 8 ft 150 md, 3 ft 0.5 md, 12 ft 40 md, 6 ft 5 md, 10 ft 90 md.\n3. Add formulas for total kh, the arithmetic average and the harmonic average.\n4. Test the sheet first on the class example’s three beds: it must give 71 md and 3.85 md. Then enter the five beds, and save the sheet with a one-line note on which bed controls each average.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'pete301-7',
    title: 'Practice: fluid numbers without unit slips',
    minutes: 13,
    goals: [
      'Convert gauge to absolute pressure and °F to °R before any gas sum',
      'Work Bg and gas expansion, and API to specific gravity, without slips',
      'Read a bubble point from a pressure-volume test',
    ],
    steps: [
      {
        say: 'Lesson three gave you API gravity, Bo and Bg. Most wrong answers with them are not hard math. They are units. Today we hunt those slips.',
        board: {
          title: 'PETE 301 · Lesson 7: Fluid numbers, carefully',
          lines: [
            'Absolute pressure, not gauge',
            'Absolute temperature, not °F',
            'Bg and gas expansion',
            'API gravity both ways',
          ],
        },
      },
      {
        say: 'Gauges read pressure above the air around them: psig. Gas laws need absolute pressure: psia. Add the air’s pressure, about 14.7 psi at sea level.',
        board: {
          title: 'The two conversions',
          lines: [
            'psia = psig + 14.7',
            '°R = °F + 460 (459.67 exactly)',
            'Gas laws use psia and °R, always',
            'Write the unit beside every number',
          ],
        },
      },
      { say: 'The 14.7 is for sea level. Higher up the air pressure is lower, so use the local value if the gauge was read at altitude.' },
      { say: 'At reservoir pressure, 14.7 psi is a small slip. Near the surface, in a separator at 100 psig, it is a big one. Make the habit either way.' },
      {
        check: {
          ask: 'A gas sum uses 200 °F straight in the formula. What is wrong?',
          replies: ['Nothing, °F is fine', 'It should be in °C', 'It must be absolute: 660 °R', 'It should be in kelvin and psig'],
          right: 2,
          why: 'Gas laws use absolute temperature. 200 °F + 460 = 660 °R. Using 200 makes Bg about three times too small.',
        },
      },
      {
        say: 'Recall Bg, in cubic feet of reservoir space per standard cubic foot: 0.02827 times z times T, over p. Its inverse is how much the gas expands.',
        board: {
          title: 'Gas formation volume factor',
          lines: [
            'Bg = 0.02827 × z × T ÷ p   (ft³ per scf)',
            'T in °R, p in psia',
            '1 ÷ Bg = scf you get from one reservoir ft³',
            'Bg grows as pressure falls',
          ],
        },
      },
      {
        solve: {
          title: 'Gas expansion from a gauge reading',
          prompt: 'A gas reservoir is at 2,485 psig and 180 °F, with z = 0.88. Use Bg = 0.02827 × z × T ÷ p. How many standard cubic feet come from one reservoir cubic foot? Round to the nearest whole number.',
          answer: 157,
          tolerance: 1,
          unit: 'scf',
          hints: [
            'First convert: p = 2,485 + 14.7 ≈ 2,500 psia, and T = 180 + 460 = 640 °R.',
            'Bg = 0.02827 × 0.88 × 640 ÷ 2,500 = 0.00637. Now take 1 ÷ Bg.',
          ],
          solution: 'p = 2,485 + 14.7 ≈ 2,500 psia. T = 180 + 460 = 640 °R. Bg = 0.02827 × 0.88 × 640 ÷ 2,500 = 0.00637 ft³/scf. Expansion = 1 ÷ 0.00637 ≈ 157 scf per reservoir ft³.',
          after: 'Right. Leave the temperature in °F and you would get about 560, which is badly wrong.',
        },
      },
      {
        say: 'Now API gravity the other way. Labs often report specific gravity, and buyers price oil by API. Turn the formula around.',
        board: {
          title: 'API gravity both ways',
          lines: [
            '°API = 141.5 ÷ SG − 131.5',
            'SG = 141.5 ÷ (°API + 131.5)',
            'SG is at 60 °F, against water',
            'Check: water is SG 1.0 and 10 °API',
          ],
        },
      },
      {
        solve: {
          title: 'Specific gravity of a 40 °API crude',
          prompt: 'A light crude is reported as 40 °API. What is its specific gravity? Give three decimals.',
          answer: 0.825,
          tolerance: 0.002,
          hints: [
            'SG = 141.5 ÷ (°API + 131.5).',
            '40 + 131.5 = 171.5. Then 141.5 ÷ 171.5.',
          ],
          solution: 'SG = 141.5 ÷ (40 + 131.5) = 141.5 ÷ 171.5 = 0.825. Check: it is lighter than water (below 1), as a 40 °API oil must be.',
          after: 'Good. A quick check against water catches most slips with this formula.',
        },
      },
      { say: 'SG and API run opposite ways. A higher API means a lower specific gravity: lighter oil. Heavy crude sits near 10 to 20 °API.' },
      { say: 'Prices follow this too. Lighter crude usually sells for more, because it yields more gasoline and diesel per barrel.' },
      { say: 'Now the bubble point. A lab finds it with a constant composition expansion: a sealed cell of oil, its pressure lowered step by step.' },
      { say: 'Above the bubble point the oil is one liquid and barely grows. Below it, gas comes out and the volume grows fast.' },
      { say: 'Plot volume against pressure and you get two lines. The bend where they meet is the bubble point.' },
      {
        lab: {
          title: 'Finding the bubble point in the PVT cell',
          at: 0,
          intro: 'Come to the demonstration table. Luz has the PVT cell, a sealed window cell of live oil at reservoir temperature, and a pump that lowers its pressure.',
          steps: [
            {
              do: 'Lower the pressure from 4,000 psia',
              see: 'At 4,000, 3,600 and 3,200 psia the oil stays clear. The volume gauge creeps up only a little each step: the liquid is barely compressible.',
            },
            {
              do: 'Keep lowering in 100 psi steps',
              see: 'At 2,900 psia a few tiny bubbles appear at the top of the window. At 2,800 and 2,700 the volume jumps up much faster than before.',
            },
            {
              do: 'Read the bubble point',
              ask: 'Clear at 3,000 psia, bubbles at 2,900 psia. Where is the bubble point?',
              replies: ['Above 4,000 psia', 'Between 2,900 and 3,000 psia', 'Below 2,700 psia'],
              right: 1,
              why: 'It lies where the first bubble appears and the slope of volume against pressure bends: between the last clear step and the first with bubbles.',
            },
            {
              do: 'Plot volume against pressure',
              see: 'Two nearly straight lines with different slopes. Luz draws both and marks where they cross: about 2,950 psia. That is how a lab reports it.',
            },
          ],
          record: 'In your own words: why does the volume grow faster below the bubble point?',
          after: 'Every oil PVT report starts with this test. The bubble point anchors everything after it.',
        },
      },
      {
        check: {
          ask: 'The reservoir pressure is 3,400 psia and the bubble point is 2,950 psia. What is in the pores?',
          replies: ['Oil with free gas', 'Only gas', 'Only water', 'One-phase oil with its gas still dissolved'],
          right: 3,
          why: 'Above the bubble point all the gas stays dissolved, so the oil is a single liquid phase. Free gas forms only once pressure falls below 2,950 psia.',
        },
      },
      { say: 'In the field, the bubble point tells you when gas will start to come out in the rock, and when the gas-oil ratio will begin to climb.' },
      { say: 'So if a well’s gas-oil ratio rises, one early question is simple: has the pressure near the well fallen below the bubble point?' },
      { say: 'Last habit: a sanity check. Bo is a bit over one for oil with gas in it, Bg is a small number, and API for most crude lies between 10 and 50.' },
      {
        note: {
          prompt: 'Write the two unit conversions you must do before any gas sum, and one example of each.',
          example: 'psia = psig + 14.7: 1,000 psig is 1,014.7 psia. °R = °F + 460: 150 °F is 610 °R.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Gas laws use absolute units: psia = psig + 14.7, and °R = °F + 460.',
      'Bg = 0.02827 zT ÷ p in ft³ per scf. Its inverse is how much the gas expands.',
      'SG = 141.5 ÷ (°API + 131.5); water is SG 1.0 and 10 °API.',
      'The bubble point is where the volume-pressure line bends in a constant composition expansion.',
    ],
    words: [
      { term: 'psig', means: 'pounds per square inch gauge: pressure above the air around' },
      { term: 'psia', means: 'pounds per square inch absolute: gauge pressure plus the air’s pressure' },
      { term: 'degrees Rankine', means: 'absolute temperature in Fahrenheit steps: °F plus about 460' },
      { term: 'specific gravity', means: 'a liquid’s density compared with water’s, both at 60 °F' },
      { term: 'constant composition expansion', means: 'a lab test that lowers the pressure on a sealed sample to find its bubble point' },
    ],
    homework: {
      deed: 'Build a fluid-units calculator sheet and test it on class examples',
      how: '1. In a free spreadsheet, make one small block for each conversion: psig to psia, °F to °R, °API to SG, SG to °API, and Bg from z, T and p.\n2. Put the inputs in colored cells and the formulas beside them, with the unit in every label.\n3. Test each block on an example from lessons 3 and 7 (35 °API from SG 0.85; 157 scf per ft³). Fix any block that disagrees.\n4. Save the sheet. You will use it for the rest of the class.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'pete301-8',
    title: 'Practice: a full log interpretation, step by step',
    minutes: 14,
    goals: [
      'Work a zone from gamma ray to shale index, porosity and water saturation',
      'Find Rw from a clean water zone with the apparent Rw method',
      'Check your answer for signs of a wrong parameter or a bad hole',
    ],
    steps: [
      {
        say: 'Lesson four taught each log curve on its own. Today you chain them into one workflow, the order a petrophysicist follows on every well.',
        board: {
          title: 'PETE 301 · Lesson 8: One zone, start to finish',
          lines: [
            '1. Gamma ray: how shaly is it?',
            '2. Density: how porous is it?',
            '3. A water zone: what is Rw?',
            '4. Archie: what is Sw?',
            '5. Check it all',
          ],
        },
      },
      {
        say: 'Step one. Pick the cleanest sand reading and the shale reading on the gamma ray. Then place each depth between them as a fraction.',
        board: {
          title: 'Gamma ray index',
          lines: [
            'IGR = (GR − GR clean) ÷ (GR shale − GR clean)',
            '0 means clean sand, 1 means shale',
            'A first guess at shale volume, Vsh',
            'Other formulas (e.g. Larionov) give a lower Vsh',
          ],
        },
      },
      {
        solve: {
          title: 'Gamma ray index',
          prompt: 'On a gamma ray log, the clean sand reads 20 API units and the shale reads 120. Your zone reads 60. What is the gamma ray index, in percent?',
          answer: 40,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'IGR = (GR − GR clean) ÷ (GR shale − GR clean).',
            '(60 − 20) ÷ (120 − 20) = 40 ÷ 100.',
          ],
          solution: 'IGR = (60 − 20) ÷ (120 − 20) = 40 ÷ 100 = 0.40, or 40 percent. As a linear estimate of shale volume it is on the high side, which is the safe side.',
          after: 'Good. Forty percent shale is at the edge of many cutoffs. Note it.',
        },
      },
      { say: 'Choose GR clean and GR shale in the same well, near your zone. Readings differ from well to well, so never borrow them.' },
      { say: 'Step two is density porosity from lesson four. Pick the matrix density to fit the rock: 2.65 for sandstone, 2.71 for limestone, 2.87 for dolomite.' },
      {
        check: {
          ask: 'You use a sandstone matrix of 2.65 g/cm³ on a limestone. Which way does your porosity go wrong?',
          replies: ['It reads too low', 'It reads too high', 'It is not affected', 'It turns negative every time'],
          right: 0,
          why: 'Density porosity is (ρma − ρb) ÷ (ρma − ρf). A matrix of 2.65 instead of 2.71 takes 0.06 off both, a bigger share of the smaller top, so the porosity comes out too low.',
        },
      },
      {
        say: 'Step three, Rw. Find a clean, porous zone that is surely all water. Set Sw to one in Archie and solve for the water resistivity. That is apparent Rw.',
        board: {
          title: 'Rw from a water zone (apparent Rw)',
          lines: [
            'In a clean water zone, Sw = 1',
            'Archie (a = 1, m = 2, n = 2): Rwa = φ² × Rt',
            'Use the same formation, near the same depth',
            'Compare with any measured water sample',
          ],
        },
      },
      { say: 'Archie’s m and n are not always 2. Carbonates with odd pore shapes can have m from about 1.8 to over 2.5, measured on core.' },
      { say: 'Rw can also come from water samples, or from regional catalogs of produced water. Two sources that agree build trust.' },
      { say: 'Use water from the same formation if you can. Water gets saltier and hotter with depth, and both lower its resistivity.' },
      {
        solve: {
          title: 'From the water zone to the oil zone',
          prompt: 'A clean water zone has φ = 0.25 and Rt = 0.8 ohm-m. Below the seal, the same sand has φ = 0.25 and Rt = 20 ohm-m. Use a = 1, m = 2, n = 2. Find Rw from the water zone, then Sw in the oil zone, in percent.',
          answer: 20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Rw = φ² × Rt in the water zone = 0.0625 × 0.8.',
            'Rw = 0.05. Then Sw = √[0.05 ÷ (0.0625 × 20)] = √0.04.',
          ],
          solution: 'Water zone: Rw = φ² × Rt = 0.0625 × 0.8 = 0.05 ohm-m. Oil zone: φ² × Rt = 0.0625 × 20 = 1.25. Sw = √(0.05 ÷ 1.25) = √0.04 = 0.20, or 20 percent water and 80 percent oil.',
          after: 'Twenty percent water. A strong oil zone, if the rock is clean.',
        },
      },
      { say: 'Step four you know: Archie with your Rw. Use the deep resistivity, which reads beyond the mud filtrate that soaked in near the hole.' },
      {
        say: 'Step five, check it all. Petrophysicists ask the same questions of every answer before anyone sees it.',
        board: {
          title: 'Checking your own answer',
          lines: [
            'Sw over 100%? Rw or the zone is wrong',
            'Porosity over about 40%? Look at the caliper',
            'Shaly zone? Archie reads Sw too high',
            'Resistivity scale is logarithmic: read it right',
          ],
        },
      },
      { say: 'Shale holds water that conducts through the clay. That lowers Rt, so Archie reads too wet in shaly sand. Shaly-sand models correct it.' },
      { say: 'Write every parameter down: GR picks, matrix, Rw, a, m and n. Anyone checking your work needs them to repeat it.' },
      { say: 'A caliper log measures the hole’s width. Where the hole has washed out, the density tool reads mud instead of rock, and porosity looks too high.' },
      {
        lab: {
          title: 'Working a printed log, zone by zone',
          at: 1,
          intro: 'Over to the core samples. Luz has laid out the printed well log next to its core. You work it the way you will at a desk.',
          steps: [
            {
              do: 'Read the gamma ray track',
              see: 'From 6,100 to 6,160 ft the gamma ray drops to about 25 API, a clean sand. Above and below it reads about 110: shale.',
            },
            {
              do: 'Read the resistivity in the sand',
              see: 'On the log scale, the upper sand reads 18 ohm-m down to 6,140 ft. Below 6,140 it falls to 0.9 ohm-m and stays there.',
            },
            {
              do: 'Name what changes at 6,140 ft',
              ask: 'Same clean sand, resistivity falls from 18 to 0.9 ohm-m at 6,140 ft. What is it?',
              replies: ['A shale bed', 'The oil-water contact', 'A washout in the hole'],
              right: 1,
              why: 'The gamma ray stays clean, so the rock does not change. The fluid does: oil above, salt water below. That is the oil-water contact.',
            },
            {
              do: 'Check the caliper near 6,150 ft',
              see: 'The caliper bulges from 8.5 to 12 inches across. Luz circles it: the density porosity there reads 38 percent, and you should not trust it.',
            },
          ],
          record: 'In your own words: how did you know 6,140 ft was a fluid change and not a rock change?',
          after: 'Rock from the gamma ray, fluid from the resistivity, trust from the caliper. That is the workflow.',
        },
      },
      {
        check: {
          ask: 'Your Archie answer for a clean sand is Sw = 140 percent. What is the most likely cause?',
          replies: ['The zone is full of gas', 'Water can fill more than the pores', 'The Rw you used is too high', 'The porosity is too high'],
          right: 2,
          why: 'Sw cannot pass 100 percent. Too high an Rw inflates Sw, as does too low a porosity. Recheck Rw against a water zone or a sample.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you find Rw from a water zone in the same sand, and not from a table?',
          look: ['salt', 'temperature', 'same formation', 'Rw', 'water zone'],
          model: 'Formation water’s resistivity depends on how salty and how hot it is, and both change from place to place and with depth. A clean water zone in the same sand has the same water, so setting Sw to one there gives an Rw that fits.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The workflow: gamma ray for shale, density for porosity, a water zone for Rw, then Archie for Sw.',
      'IGR = (GR − clean) ÷ (shale − clean). Match the matrix density to the rock.',
      'In a clean water zone, Rw = φ² × Rt (a = 1, m = 2, n = 2).',
      'Check every answer: Sw over one, porosity over 40 percent and washouts all mean something is wrong.',
    ],
    words: [
      { term: 'gamma ray index', means: 'where a gamma ray reading sits between clean sand and shale, from 0 to 1' },
      { term: 'shale volume (Vsh)', means: 'the fraction of a rock that is shale' },
      { term: 'matrix density', means: 'the density of the rock’s solid grains, used for density porosity' },
      { term: 'apparent Rw', means: 'water resistivity found from a clean water zone by setting Sw to one' },
      { term: 'caliper log', means: 'a log of the width of the hole, used to spot washouts' },
      { term: 'washout', means: 'a part of the hole worn wider than the bit, where logs may read badly' },
    ],
    homework: {
      deed: 'Work one zone of a public well log through all five steps',
      how: '1. Find a public well log image with gamma ray, resistivity and density curves (a state geological survey, a university course page or a log tool maker’s guide).\n2. Pick a clean sand. Read GR clean, GR shale and GR in your zone; work out the IGR.\n3. Read the bulk density and work out porosity with the right matrix density.\n4. Find a water zone, work out Rw, then Sw in your zone with Archie.\n5. Write each step and number on one page, and note one check you made.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'pete301-9',
    title: 'On the job: reviewing a core analysis report',
    minutes: 14,
    goals: [
      'Read a routine core analysis report and check its quality',
      'Use a porosity-permeability trend to estimate permeability',
      'Write a short, honest summary of the core for your team',
    ],
    steps: [
      {
        say: 'Unit three is the job. Here is your first case. You are a junior engineer at an oil company. A new well was cored, and the lab report just came in.',
        board: {
          title: 'PETE 301 · Lesson 9: The core report',
          lines: [
            'The case: 60 plugs from a new well',
            'Your manager wants a summary by Friday',
            'Check the data before you trust it',
            'Then tell the team what the core says',
          ],
        },
      },
      { say: 'The report follows a standard: API RP 40, the American Petroleum Institute’s recommended practices for core analysis. Most labs work to it.' },
      {
        say: 'A routine core analysis report has a familiar shape. Learn where things are, and you can read any lab’s version in minutes.',
        board: {
          title: 'Inside a routine core analysis report',
          lines: [
            'Well, cored interval, dates, and the lab’s methods',
            'A table: depth, porosity, permeability, grain density',
            'Saturations (Dean-Stark) where measured',
            'Remarks: fractured plug, shaly, vuggy',
            'A core gamma ray and core photos',
          ],
        },
      },
      { say: 'First check: depth. The driller measures core depth by pipe, and the logs measure by cable. The two often differ by a few feet.' },
      {
        say: 'So you depth-match. Line up the core gamma ray with the log gamma ray, find the shift, and move every plug by it before you compare.',
        board: {
          title: 'Quality checks, before any average',
          lines: [
            'Depth: shift core to log with the gamma rays',
            'Grain density: near 2.65 for sand, else ask why',
            'Remarks: fractured plugs read permeability too high',
            'Units: md, fraction or percent, as stated',
            'Never drop a plug quietly: flag it',
          ],
        },
      },
      {
        check: {
          ask: 'Core gamma peaks at 8,412 ft; the same peak on the log is at 8,418 ft. A plug is at 8,430 ft core depth. Its log depth?',
          replies: ['8,424 ft', '8,430 ft', '8,436 ft', '8,418 ft'],
          right: 2,
          why: 'The log reads 6 ft deeper than the core, so add 6 ft to every core depth: 8,430 + 6 = 8,436 ft. Then compare the plug with the logs there.',
        },
      },
      { say: 'A plug with a crack through it lets gas rush along the crack. Its permeability can read ten times too high. The remarks column tells you which.' },
      {
        say: 'Next, the cross-plot. Plot permeability on a log scale against porosity. In one rock type the points fall along a rough straight line.',
        board: {
          title: 'The poro-perm trend',
          lines: [
            'log10(k) against φ: roughly a straight line',
            'Fit it for one rock type at a time',
            'Use it to estimate k where only logs exist',
            'Scatter is real: give a range, not one number',
          ],
        },
      },
      {
        solve: {
          title: 'Permeability from a poro-perm trend',
          prompt: 'The core trend for this sand is log10(k) = 0.2 × φ − 2, with φ in percent and k in md. A log shows porosity of 17.5 percent at a depth with no core. What permeability does the trend give, in md?',
          answer: 31.6,
          tolerance: 0.3,
          unit: 'md',
          hints: [
            'Put 17.5 into the trend: 0.2 × 17.5 − 2.',
            'log10(k) = 1.5. So k = 10 to the power 1.5.',
          ],
          solution: 'log10(k) = 0.2 × 17.5 − 2 = 3.5 − 2 = 1.5. k = 10^1.5 = 31.6 md. Real plugs around this porosity will scatter, perhaps from 10 to 100 md.',
          after: 'Right. About 32 md, and say the range with it.',
        },
      },
      { say: 'Two more points on safety. Core boxes are heavy, often over 50 pounds. Lift them with a partner or a cart, and keep your back straight.' },
      { say: 'Plugs are cut with a water-cooled diamond saw and the lab’s solvents run in fume hoods. That is trained lab staff’s work, with eye protection.' },
      {
        lab: {
          title: 'Checking a core box against its report',
          at: 1,
          intro: 'Come to the core samples. Luz has a box of core and its report. Find what the report alone would not tell you.',
          steps: [
            {
              do: 'Open the core box',
              see: 'Three feet of tan sandstone in order, depths marked in black on the box. At one plug hole you see a thin crack running through the rock.',
            },
            {
              do: 'Read that plug’s row',
              see: 'The row reads porosity 16 percent and permeability 850 md. The plugs on either side read about 15 percent and 25 md.',
            },
            {
              do: 'Decide what to do with it',
              ask: 'One plug reads 850 md beside plugs near 25 md, and the core is cracked there. What do you do?',
              replies: ['Average it in with the others', 'Flag it as a fractured plug and leave it out of the matrix average', 'Delete it from the report'],
              right: 1,
              why: 'The crack, not the rock, made the high reading. Keep it in the data with a flag, and leave it out of the rock’s average. Deleting it hides a fact.',
            },
            {
              do: 'Check a bright speck under the lamp',
              see: 'A heavy, shiny gold nodule sits in one plug: pyrite. Its grain density reads 2.81 g/cm³. Now you know why, and you note it.',
            },
          ],
          record: 'In your own words: why do you flag an odd plug instead of deleting it?',
          after: 'Look at the rock, not only the table. The rock explains the odd numbers.',
        },
      },
      { say: 'Now the summary. Your manager does not want sixty rows. They want what the core says, how sure you are, and what is next.' },
      {
        say: 'A good summary email fits on one screen. Numbers with units, ranges, and the flags you found, stated plainly.',
        board: {
          title: 'The summary email',
          lines: [
            'One line: what the core shows',
            'Key numbers: φ, k, Sw ranges, net sand',
            'Flags: fractured plugs, depth shift',
            'Next step: e.g. special core tests',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for your summary email?',
          replies: ['Attached is the data.', 'The cored sand is good reservoir: φ 14–19%, k 10–80 md, 42 ft of net sand.', 'The core looks amazing!', 'Please see the 60 rows below and let me know.'],
          right: 1,
          why: 'It says what matters first, with numbers and units, in one line. The others make the reader do your work or tell them nothing they can use.',
        },
      },
      {
        note: {
          prompt: 'Write the four checks you will make on any core report before you average it.',
          example: 'Depth shift to logs. Grain density near 2.65. Fractured or shaly plugs flagged. Units stated.',
        },
      },
      { say: 'Being honest with data is part of the job. If a number is odd, say so. Engineers’ codes of ethics require it, and so do your colleagues.' },
      { pause: PAUSE },
    ],
    recap: [
      'Core reports follow API RP 40: a table of depth, porosity, permeability and grain density, with remarks.',
      'Depth-match core to logs with the gamma rays before you compare them.',
      'Flag fractured or odd plugs; never delete them quietly.',
      'A poro-perm trend estimates permeability from log porosity, with a range.',
    ],
    words: [
      { term: 'routine core analysis', means: 'the standard lab tests on core plugs: porosity, permeability, grain density, saturations' },
      { term: 'API RP 40', means: 'the American Petroleum Institute’s recommended practices for core analysis' },
      { term: 'depth matching', means: 'shifting core depths to line up with log depths' },
      { term: 'core gamma', means: 'a gamma ray log measured on the core itself, used for depth matching' },
      { term: 'poro-perm trend', means: 'a fitted line of log permeability against porosity for one rock type' },
    ],
    homework: {
      deed: 'Write a one-screen core summary email from a small plug table',
      how: 'Use these six plugs (depth ft, φ %, k md, grain density g/cm³): 5,210, 18, 60, 2.65 · 5,211, 17, 45, 2.66 · 5,212, 19, 900, 2.65 (remark: fractured) · 5,213, 15, 20, 2.64 · 5,214, 8, 0.3, 2.67 · 5,215, 16, 30, 2.92.\n1. Mark the plugs you would flag, and why.\n2. Give the porosity and permeability ranges without the flagged plugs.\n3. Write a summary email of under 150 words: one opening line, key numbers, flags, next step. Send it to yourself or a study partner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'pete301-10',
    title: 'On the job: sampling reservoir fluid for a PVT study',
    minutes: 14,
    goals: [
      'Say how reservoir oil is sampled, and when a sample is valid',
      'Read what a PVT report holds and check its samples against each other',
      'Name the hazards of fluid sampling, hydrogen sulfide first',
    ],
    steps: [
      {
        say: 'A new case. An exploration well has found oil. The reservoir engineer asks you to plan fluid sampling, because every later number depends on it.',
        board: {
          title: 'PETE 301 · Lesson 10: Getting a good sample',
          lines: [
            'The case: a discovery well, one chance to sample',
            'Where to sample: downhole or at the surface',
            'When a sample is valid',
            'The PVT report, and the hazards',
          ],
        },
      },
      { say: 'The goal is a sample that is exactly the fluid in the rock: the oil with all its dissolved gas, nothing lost and nothing added.' },
      {
        say: 'There are two main ways. Take it downhole, at reservoir pressure, or take oil and gas at the surface separator and recombine them in the lab.',
        board: {
          title: 'Two ways to sample',
          lines: [
            'Downhole: a formation tester or bottomhole sampler',
            'Surface: separator oil and gas, recombined',
            'Recombine at the measured gas-oil ratio',
            'Take several bottles, not one',
          ],
        },
      },
      {
        say: 'The rule that matters most: sample while the pressure at the sampler is above the bubble point. Below it, gas has already left the oil.',
        board: {
          title: 'Is the sample valid?',
          lines: [
            'Pressure at sampling above the bubble point',
            'Little mud filtrate mixed in (pump out first)',
            'Bottles agree on saturation pressure',
            'Opening pressures match: no leaks in transit',
          ],
        },
      },
      {
        check: {
          ask: 'The flowing pressure at the sampler is 3,100 psia. The lab later finds a bubble point of 3,350 psia. Is the downhole sample valid?',
          replies: ['Yes, any downhole sample is valid', 'Yes, the pressure is high enough', 'No, it was taken below the bubble point, so gas had split off', 'No, downhole samples never are'],
          right: 2,
          why: 'At 3,100 psia, below the 3,350 bubble point, free gas formed near the sampler. The bottle may catch too little or too much gas, so the sample is not the true oil.',
        },
      },
      { say: 'Drilling mud can spoil a sample. Its filtrate soaks into the rock near the well and mixes with the oil there.' },
      { say: 'So a formation tester pumps that fluid out first, and its sensors watch until the oil runs clean. Only then does it fill the bottles.' },
      { say: 'For a surface sample you must know the gas-oil ratio well. The lab mixes the separator gas back into the oil at exactly that ratio.' },
      {
        solve: {
          title: 'Gas from a test at the separator',
          prompt: 'During a well test the separator makes 1,200 stock-tank barrels of oil a day, and the gas-oil ratio is 650 scf/STB. How much gas does the well make, in million standard cubic feet a day (MMscf/d)?',
          answer: 0.78,
          tolerance: 0.005,
          unit: 'MMscf/d',
          hints: [
            'Gas = oil rate × gas-oil ratio.',
            '1,200 × 650 = 780,000 scf/d. One MMscf is 1,000,000 scf.',
          ],
          solution: 'Gas = 1,200 STB/d × 650 scf/STB = 780,000 scf/d = 0.78 MMscf/d. The lab will recombine the separator samples at 650 scf/STB, corrected to separator conditions.',
          after: 'Right. Get this ratio wrong and the recombined sample has the wrong bubble point.',
        },
      },
      {
        say: 'The PVT report then gives the fluid’s whole story. Its tests have standard names, and you will see them on every report.',
        board: {
          title: 'Inside a PVT report',
          lines: [
            'Sample checks: opening and saturation pressures',
            'Constant composition expansion: the bubble point',
            'Differential liberation: Bo and Rs as pressure falls',
            'Separator test: Bo and GOR at the real separator',
            'Viscosity and composition',
          ],
        },
      },
      {
        lab: {
          title: 'Checking sample bottles in the PVT cell',
          at: 0,
          intro: 'Come to the demonstration table. Three sample bottles from one well came in. Luz has run each one’s saturation pressure in the PVT cell.',
          steps: [
            {
              do: 'Read bottle A',
              see: 'Bottle A: bubble point 3,340 psia at reservoir temperature. Its opening pressure matches what the field recorded.',
            },
            {
              do: 'Read bottles B and C',
              see: 'Bottle B: 3,355 psia. Bottle C: 2,910 psia, and its opening pressure is 400 psi below the field’s record.',
            },
            {
              do: 'Choose which to trust',
              ask: 'Which bottle should not be used for the PVT study?',
              replies: ['Bottle A', 'Bottle B', 'Bottle C'],
              right: 2,
              why: 'A and B agree within 15 psi. C is far lower and its opening pressure dropped: it likely leaked gas in transit. Reject it, and say why in the report.',
            },
          ],
          record: 'In your own words: why do labs ask for more than one bottle?',
          after: 'That is why we take several. Agreement between bottles is your proof.',
        },
      },
      { say: 'Now safety, and it comes first in the field. Many reservoirs hold hydrogen sulfide, H2S: a gas that is poisonous at low levels.' },
      {
        say: 'H2S smells of rotten eggs at first. At higher levels it numbs the sense of smell, so you cannot trust your nose. Workers wear monitors.',
        board: {
          title: 'Hydrogen sulfide (H2S)',
          lines: [
            'Poisonous, heavier than air, and flammable',
            'Kills the sense of smell at higher levels',
            'Personal monitors; alarms often set at 10 ppm',
            '100 ppm is immediately dangerous to life (NIOSH)',
            'Training and breathing air before any sour work',
          ],
        },
      },
      { say: 'Sample bottles hold oil at thousands of psi. Only trained crews handle them, and in the U.S. shipping them falls under DOT hazardous-materials rules.' },
      {
        check: {
          ask: 'At a well site, your personal H2S monitor alarms. What do you do?',
          replies: ['Leave upwind or crosswind to the safe briefing area', 'Sniff to see if it is real', 'Finish the task quickly first', 'Lie down so you breathe less'],
          right: 0,
          why: 'Leave at once, upwind or crosswind, to the muster point set in your briefing. Never trust your nose, and never stay. H2S is heavier than air, so low spots are worst.',
        },
      },
      { say: 'Your own part is not in the field yet. It is the plan: how many bottles, which method, at what pressure, and the checks. Then the report review.' },
      {
        explain: {
          ask: 'In your own words: why must an oil sample be taken above the bubble point?',
          look: ['bubble point', 'gas', 'dissolved', 'separate', 'representative'],
          model: 'Above the bubble point all the gas is still dissolved in the oil, so one phase flows into the sampler. Below it, gas has split off in the rock, and the bottle gets the wrong mix of oil and gas, so the lab measures a different fluid.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sample downhole or at the separator; recombine surface samples at the measured gas-oil ratio.',
      'A valid sample is taken above the bubble point, clean of mud filtrate, and the bottles agree.',
      'A PVT report holds the CCE, differential liberation, separator test and viscosity.',
      'H2S is deadly and numbs the sense of smell: monitors, training, and leave upwind if one alarms.',
    ],
    words: [
      { term: 'PVT report', means: 'the lab report of a fluid’s pressure, volume and temperature behavior' },
      { term: 'formation tester', means: 'a tool run in the well that measures pressure and draws fluid samples from the rock' },
      { term: 'recombination', means: 'mixing separator oil and gas in the lab at the field gas-oil ratio' },
      { term: 'differential liberation', means: 'a PVT test that removes gas step by step to find Bo and Rs as pressure falls' },
      { term: 'mud filtrate', means: 'the liquid from drilling mud that soaks into the rock near the well' },
      { term: 'hydrogen sulfide (H2S)', means: 'a poisonous, flammable gas found in some reservoirs, also called sour gas' },
    ],
    homework: {
      deed: 'Write a one-page fluid sampling plan for a discovery well',
      how: 'The well: oil at 4,200 psia and 190 °F, bubble point expected near 3,000 psia, H2S possible.\n1. Choose downhole or surface sampling, and say why in two sentences.\n2. List how many bottles and the checks you will ask the lab for (opening pressure, saturation pressure, contamination).\n3. Add a safety section: H2S monitors, training, briefing, muster point.\n4. Keep it to one page and save it. You may read OSHA’s hydrogen sulfide page for the safety part.',
      link: 'https://www.osha.gov/hydrogen-sulfide',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'pete301-11',
    title: 'On the job: is it pay? A log recommendation',
    minutes: 14,
    goals: [
      'Count net pay from a log table with the team’s cutoffs',
      'Name the tools and files petrophysicists use today',
      'Write a clear recommendation that states its uncertainty',
    ],
    steps: [
      {
        say: 'Today’s case. The asset manager asks: the new well shows two sands; should we complete the upper one? She needs your answer by tomorrow morning.',
        board: {
          title: 'PETE 301 · Lesson 11: Is it pay?',
          lines: [
            'The case: two sands, one completion decision',
            'The data: an LAS file and the team’s cutoffs',
            'The work: net pay, porosity, Sw',
            'The result: a recommendation, with its risk',
          ],
        },
      },
      {
        say: 'Logs arrive as LAS files: Log ASCII Standard, from the Canadian Well Logging Society. It is plain text you can open in any editor.',
        board: {
          title: 'The tools of the trade',
          lines: [
            'LAS: plain text, a header, then columns of depth and curves',
            'Null readings are often written −999.25',
            'Commercial software: Techlog, Petrel, IP',
            'Free: a spreadsheet, or Python with lasio',
          ],
        },
      },
      { say: 'The software does not decide. You choose the parameters: GR picks, matrix, Rw, Archie’s a, m and n, and the cutoffs. You answer for them.' },
      { say: 'The team agreed its cutoffs from the field’s core and tests. Use them as given, and write them in your note so anyone can check.' },
      {
        say: 'Each depth either passes every cutoff or does not. Count the passing samples, times the sample step, and you have net pay.',
        board: {
          title: 'This field’s cutoffs',
          lines: [
            'Porosity φ ≥ 0.08',
            'Shale volume Vsh ≤ 0.40',
            'Water saturation Sw ≤ 0.50',
            'A depth must pass all three to count',
          ],
        },
      },
      {
        solve: {
          title: 'Net pay from a log table',
          prompt: 'Six samples, each 2 ft apart (φ, Vsh, Sw): A 0.15, 0.10, 0.30 · B 0.12, 0.35, 0.45 · C 0.06, 0.20, 0.40 · D 0.18, 0.15, 0.62 · E 0.14, 0.25, 0.35 · F 0.10, 0.45, 0.30. Cutoffs: φ ≥ 0.08, Vsh ≤ 0.40, Sw ≤ 0.50. How many feet of net pay?',
          answer: 6,
          unit: 'ft',
          hints: [
            'Check each sample against all three cutoffs. C fails porosity.',
            'D fails Sw and F fails Vsh. Count those left, times 2 ft.',
          ],
          solution: 'A passes. B passes. C fails φ (0.06). D fails Sw (0.62). E passes. F fails Vsh (0.45). Three samples pass: 3 × 2 ft = 6 ft of net pay out of 12 ft gross, a net-to-gross of 0.5.',
          after: 'Right: six feet. Now the question is whether six feet is worth a completion.',
        },
      },
      {
        check: {
          ask: 'A colleague says sample D has the best porosity, so count it as pay anyway. What do you say?',
          replies: ['Agree: porosity matters most', 'Count half of it', 'Lower the Sw cutoff for this well', 'No: with Sw of 0.62 it fails the cutoff and likely makes mostly water'],
          right: 3,
          why: 'A depth must pass every cutoff. Good porosity full of water makes water. Bending the cutoffs for one well to get a nicer answer is how bad decisions are made.',
        },
      },
      { say: 'No answer from logs is certain. Rw might be off. The shale might hide pay. So give a low, best and high case, not one number.' },
      {
        say: 'A recommendation has a shape. Busy people read the first line and decide whether to read the rest.',
        board: {
          title: 'The recommendation',
          lines: [
            'First line: what you recommend',
            'Why: net pay, porosity, Sw, with units',
            'Uncertainty: the range, and what drives it',
            'Next step: what would settle the doubt',
          ],
        },
      },
      { say: 'Write it so the manager can act, and so another engineer could repeat it. Short sentences, real numbers, no hype.' },
      {
        check: {
          ask: 'An LAS file shows −999.25 for the density curve over 20 ft. What does that mean for your porosity there?',
          replies: ['The rock has negative density', 'Porosity is 100 percent', 'There is no reading: leave those depths out, and say so', 'Use −999.25 in the formula'],
          right: 2,
          why: 'It is the null value: the tool gave no reading there. Put it in a formula and you get nonsense. Leave those depths out of the count and note the gap.',
        },
      },
      { say: 'Gaps matter. If the density is missing over part of a sand, your net pay is a minimum, and the note should say so.' },
      { say: 'A next step could be a formation pressure test or a fluid sample from the zone. Both reduce the risk before money is spent on a completion.' },
      {
        code: {
          title: 'The recommendation email',
          kind: 'write',
          prompt: 'Rewrite the email so it opens with a recommendation, gives net pay, porosity and water saturation with numbers, states the uncertainty, and names a next step. 60 to 160 words, no hype.',
          starter: 'Hi! The upper sand looks amazing, definitely a winner. Logs are great. We should go for it.',
          tests: [
            { name: '60 to 160 words', words: [60, 160] },
            { name: 'Recommends something', uses: 'recommend', flags: 'i' },
            { name: 'Gives net pay in feet', uses: '\\d+\\s*(ft|feet)', flags: 'i' },
            { name: 'Gives porosity', uses: 'porosity', flags: 'i' },
            { name: 'Gives water saturation', uses: 'saturation|Sw', flags: 'i' },
            { name: 'States the uncertainty', uses: 'uncertain|range|risk|low case|high case', flags: 'i' },
            { name: 'Names a next step', uses: 'next step|pressure test|sample', flags: 'i' },
            { name: 'No hype words', lacks: 'amazing|definitely|guaranteed|winner', flags: 'i' },
          ],
          hints: [
            'Start with: "I recommend…" and say what to do with the upper sand.',
            'Then give the numbers: net pay in feet, average porosity and Sw. Then a range and a next step.',
          ],
          solution: 'I recommend completing the upper sand, after one formation pressure test.\n\nThe upper sand has 18 ft of net pay out of 30 ft gross, using the team cutoffs. Average porosity is 16 percent and water saturation is 35 percent.\n\nThe main uncertainty is Rw. If it is 20 percent higher, Sw rises to about 38 percent and net pay falls to 14 ft; the range is 14 to 20 ft. A pressure test and a fluid sample from the zone would confirm it is oil and connected. I can send the full workings and parameters today.',
          review: 'A recommendation first, numbers with units, an honest range and its cause, and a next step that reduces the risk.',
          after: 'That is an email a manager can act on, and one you can stand behind later.',
        },
      },
      { say: 'One more thing about ethics. Pressure to make a zone look good is real. Your name is on the numbers, so report what the data shows.' },
      { say: 'For public companies in the U.S., reported reserves fall under SEC rules. Numbers that start in your log work can end up in front of investors.' },
      {
        explain: {
          ask: 'In your own words: why give a range of net pay instead of one number?',
          look: ['uncertain', 'Rw', 'range', 'decision', 'risk'],
          model: 'The inputs, such as Rw, m and the shale picks, are not known exactly, so the answer could be higher or lower. A range shows the manager how much risk there is and what a test could settle before money is spent.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Logs come as LAS text files; null readings are often −999.25.',
      'Net pay counts depths that pass every cutoff, times the sample step.',
      'Give a low, best and high case, and say what drives the range.',
      'A recommendation opens with what to do, then the numbers, the uncertainty and the next step.',
    ],
    words: [
      { term: 'LAS file', means: 'Log ASCII Standard: a plain text file of well log curves' },
      { term: 'petrophysicist', means: 'a specialist who works out rock and fluid properties from logs and core' },
      { term: 'completion', means: 'the work that makes a drilled well ready to produce from a chosen zone' },
      { term: 'null value', means: 'a placeholder, such as −999.25, where a log has no reading' },
      { term: 'low, best and high case', means: 'three answers that show the likely range of a result' },
    ],
    homework: {
      deed: 'Open a real LAS file and write a mock recommendation on one zone',
      how: '1. Download a free LAS file from a state survey, such as the Kansas Geological Survey’s online log library, or a sample LAS file from the lasio documentation.\n2. Open it in a text editor. Write down the curves listed in the ~C section and the null value in the ~W section.\n3. Pick one zone and read its GR, resistivity and density at a few depths.\n4. Write a 100-word mock recommendation email for it, in the shape from class, and save it.',
      link: 'https://lasio.readthedocs.io/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'pete301-12',
    title: 'On the job: the rock and fluid handoff',
    minutes: 14,
    goals: [
      'Work out original oil in place from rock and fluid properties',
      'Say why oil in place is not the same as reserves',
      'Hand off a property table another engineer can use and trust',
    ],
    steps: [
      {
        say: 'Last case of the unit. The reservoir engineer is building the field’s model and asks you for the rock and fluid numbers, in one table, by Monday.',
        board: {
          title: 'PETE 301 · Lesson 12: The handoff',
          lines: [
            'The case: the model needs your numbers',
            'Oil in place: what all your work adds up to',
            'In place is not reserves',
            'A property table someone can trust',
          ],
        },
      },
      { say: 'Everything in this class meets in one formula. Area and thickness give the rock. Porosity and saturation give the oil in it.' },
      { say: 'And Bo, from the PVT report, shrinks that reservoir oil to the stock-tank barrels that are sold at the surface.' },
      {
        say: 'In U.S. field units it looks like this. The 7,758 is barrels in one acre-foot: an acre of land, one foot deep.',
        board: {
          title: 'Original oil in place (volumetric)',
          lines: [
            'N = 7,758 × A × h × φ × (1 − Sw) ÷ Bo',
            'N in stock-tank barrels (STB)',
            'A in acres, h net pay in feet',
            'φ and Sw as fractions; Bo in rb/STB',
          ],
        },
      },
      {
        solve: {
          title: 'Oil in place for one section',
          prompt: 'A reservoir covers 640 acres with 25 ft of net pay. Porosity is 0.18, water saturation 0.30, and Bo is 1.25 rb/STB. Using N = 7,758 × A × h × φ × (1 − Sw) ÷ Bo, what is the original oil in place, in millions of STB?',
          answer: 12.51,
          tolerance: 0.05,
          unit: 'million STB',
          hints: [
            '7,758 × 640 × 25 = 124,128,000 barrels of rock volume.',
            'Times 0.18, times 0.70, then divide by 1.25.',
          ],
          solution: '7,758 × 640 × 25 = 124,128,000 bbl of rock. × 0.18 = 22,343,040 bbl of pores. × 0.70 = 15,640,128 bbl of oil in the reservoir. ÷ 1.25 = 12,512,102 STB, about 12.5 million STB.',
          after: 'Right: 12.5 million stock-tank barrels in place. Now, how much of it comes out?',
        },
      },
      { say: 'Notice the net pay goes in, not the gross. Use gross thickness and you count barren rock as if it held oil.' },
      {
        say: 'Here is the line people blur. Oil in place is what the rock holds. Reserves are only what can be produced at a profit under today’s plan.',
        board: {
          title: 'In place is not reserves',
          lines: [
            'In place: all the oil in the rock',
            'Recovery factor: the share that can be produced',
            'Reserves: recoverable, commercial, with a plan',
            'The SPE-PRMS system sets the definitions',
          ],
        },
      },
      { say: 'Often only 20 to 40 percent of the oil in place is recovered, sometimes far less. Working that out is reservoir engineering, the work of PETE 303.' },
      {
        check: {
          ask: 'A report says a field holds “12.5 million barrels of reserves”. Your number is 12.5 million STB of oil in place. What is wrong?',
          replies: ['Nothing, they are the same', 'Oil in place is not reserves; only the recoverable part counts', 'Reserves are always larger than oil in place', 'It should say gas'],
          right: 1,
          why: 'Reserves are the commercial, recoverable part of what is in place. Calling oil in place “reserves” can overstate a field several times over.',
        },
      },
      {
        say: 'Now the table itself. It is what you hand over, so it must stand on its own after you leave the room.',
        board: {
          title: 'A property table to hand off',
          lines: [
            'Each property: low, best, high, with units',
            'Its source: core, log, PVT report, or assumed',
            'Parameters: Rw, a, m, n, cutoffs, matrix',
            'Date, version, and your name',
            'Notes: flags, gaps, what to update first',
          ],
        },
      },
      { say: 'Mark which numbers were measured and which were assumed. An assumed Bo looks like a measured one in a cell, so say it in words.' },
      {
        solve: {
          title: 'Hydrocarbon pore thickness',
          prompt: 'A quick check many teams use is the hydrocarbon pore thickness: φ × (1 − Sw) × h. For net pay of 25 ft, φ = 0.18 and Sw = 0.30, what is it, in feet?',
          answer: 3.15,
          tolerance: 0.02,
          unit: 'ft',
          hints: [
            'Multiply the three: 0.18 × 0.70 × 25.',
            '0.18 × 0.70 = 0.126. Times 25.',
          ],
          solution: 'φ × (1 − Sw) × h = 0.18 × 0.70 × 25 = 3.15 ft. If you squeezed all the oil in the pores into one layer, it would be 3.15 ft thick.',
          after: 'Good. It lets a map of one number compare wells at a glance.',
        },
      },
      { say: 'Data belongs to your employer and often to partners too. Share it only through the company’s systems, never by personal email or a public drive.' },
      { say: 'Then talk. A ten-minute call to walk the reservoir engineer through the table saves days of guessing at what a column means.' },
      {
        check: {
          ask: 'Which is the best handoff of your properties to the reservoir engineer?',
          replies: ['A spreadsheet with no units, sent from your personal email', 'Only the best case, to keep it simple', 'A dated table with low, best and high values, sources and parameters, plus a short call', 'A screenshot of your log plot'],
          right: 2,
          why: 'It can be checked, repeated and updated, and the range carries the uncertainty into the model. The call clears up what a table cannot.',
        },
      },
      { say: 'This is how your work in this class reaches a decision worth millions: a careful number, honestly ranged, handed on clearly.' },
      {
        note: {
          prompt: 'Write the five things every property table you hand off will include.',
          example: 'Low, best, high with units. The source of each. The parameters. The date and version. Notes on flags and gaps.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Oil in place: N = 7,758 × A × h × φ × (1 − Sw) ÷ Bo, in STB, with net pay for h.',
      'Oil in place is not reserves; reserves are the commercial, recoverable part (SPE-PRMS).',
      'Hand off a dated table with ranges, units, sources and parameters, and talk it through.',
      'Keep company data in company systems.',
    ],
    words: [
      { term: 'original oil in place', means: 'all the oil in a reservoir before production, in stock-tank barrels' },
      { term: 'acre-foot', means: 'the volume of one acre one foot deep: 7,758 barrels' },
      { term: 'recovery factor', means: 'the fraction of the oil in place that can be produced' },
      { term: 'reserves', means: 'the oil or gas that can be produced commercially under a defined plan' },
      { term: 'SPE-PRMS', means: 'the Petroleum Resources Management System, the industry’s standard for classifying resources and reserves' },
      { term: 'hydrocarbon pore thickness', means: 'porosity times hydrocarbon saturation times net pay, in feet' },
    ],
    homework: {
      deed: 'Build a property table and an oil-in-place sheet with low, best, high',
      how: '1. In a spreadsheet, list A, h, φ, Sw and Bo in rows, with low, best and high columns and a units column. Use: A 500/640/800 acres, h 18/25/30 ft, φ 0.15/0.18/0.20, Sw 0.38/0.30/0.25, Bo 1.30/1.25/1.20.\n2. Add a source column (core, log, PVT, assumed) and mark each.\n3. Compute oil in place for each case with the formula from class. Check the best case gives about 12.5 million STB.\n4. Add a date, a version and three lines of notes. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'pete301-13',
    title: 'Your project: plan a one-zone study of a real well',
    minutes: 13,
    goals: [
      'Choose a real public well with free log data and one zone to study',
      'Check that its LAS file holds the curves you need',
      'Write a one-page plan: question, data, method, checks, deliverable',
    ],
    steps: [
      {
        say: 'Unit four is yours. One project, four lessons: you will evaluate one zone in a real well from its raw log data, and keep the result.',
        board: {
          title: 'PETE 301 · Lesson 13: Plan the study',
          lines: [
            'The project: one zone, one real well, public data',
            'Lesson 13: the plan',
            'Lesson 14: the work, in a spreadsheet',
            'Lesson 15: check and improve',
            'Lesson 16: the two-page summary, and showing it',
          ],
        },
      },
      { say: 'The finished piece is a two-page petrophysical summary with one log plot: the kind of page a junior engineer writes in a first year on the job.' },
      {
        say: 'First, the data. Many U.S. state surveys and oil and gas regulators share well logs free online. The Kansas Geological Survey has a large LAS library.',
        board: {
          title: 'Where to find a well',
          lines: [
            'Your state geological survey or oil and gas agency',
            'The Kansas Geological Survey: free LAS files',
            'Teaching data sets from universities',
            'Check the terms: public data, cite the source',
          ],
        },
      },
      { say: 'Regulators collect logs because operators must file them. After a confidential period, many become public records anyone may read.' },
      { say: 'All of this is public data, free to use and cite. It is work on a computer and on paper only. You never need to go near a real well site.' },
      {
        say: 'Next, check the file. Open the LAS in a text editor and read the ~C section. These are the curves the project needs.',
        board: {
          title: 'Does the well have what you need?',
          lines: [
            'GR: gamma ray, for shale',
            'A deep resistivity, for Archie',
            'RHOB: bulk density, for porosity',
            'Helpful: caliper and neutron',
            'A clean water zone in the same formation, for Rw',
          ],
        },
      },
      {
        check: {
          ask: 'A well’s LAS has gamma ray and a deep resistivity but no density or sonic curve. What is the problem for your study?',
          replies: ['None at all', 'You cannot find porosity from the logs, so Archie has no φ', 'You cannot find the shale', 'The file is not a real LAS'],
          right: 1,
          why: 'Archie needs porosity, and porosity comes from density, neutron or sonic. Without one you can find shale and resistivity but not Sw. Pick another well.',
        },
      },
      { say: 'Then choose the zone. Pick one sand or limestone, 20 to 100 feet thick, with clear shale above and below, and if you can, a water zone below it.' },
      { say: 'Avoid a zone where the hole washed out badly or a curve is missing. You cannot fix bad data with good formulas.' },
      { say: 'Now your question. Keep it small: does this zone hold hydrocarbons, and how many feet of it would count as pay under sensible cutoffs?' },
      {
        check: {
          ask: 'Which project question is the best size for this study?',
          replies: ['How much oil is left in Kansas?', 'Does this zone hold hydrocarbons, and how many feet are pay?', 'Should my state drill more wells?', 'What is the best reservoir on Earth?'],
          right: 1,
          why: 'One zone, one well, an answer your log data can give in four sittings. The others need data and judgment far beyond one well’s logs.',
        },
      },
      { say: 'Write down what you expect before you compute. If the resistivity is high in a clean zone, you might expect oil. Later you will see if you were right.' },
      {
        say: 'A spreadsheet will hold one row for each depth sample. Most LAS files step every half foot, so count your rows before you start.',
        board: {
          title: 'Your plan, on one page',
          lines: [
            'Well: name, API number, location, data source',
            'Zone: top and base depths; the question',
            'Method: IGR, density φ, Rw from a water zone, Archie',
            'Checks: caliper, ranges, a second look',
            'Deliverable: two pages and a log plot, by lesson 16',
          ],
        },
      },
      {
        solve: {
          title: 'How many rows?',
          prompt: 'Your zone runs from 4,500.0 ft to 4,560.0 ft, and the LAS file has a reading every 0.5 ft, including both ends. How many rows of data will the zone have?',
          answer: 121,
          unit: 'rows',
          hints: [
            'The interval is 60 ft. How many half-foot steps is that?',
            '60 ÷ 0.5 = 120 steps. Count the fence posts, not the gaps: add one.',
          ],
          solution: '(4,560 − 4,500) ÷ 0.5 = 120 steps. With both ends counted there are 120 + 1 = 121 readings.',
          after: 'Right. Off-by-one slips like this break formulas, so count first.',
        },
      },
      { say: 'Set a timeline too: the plan today, the sheet next, checks after that, and the summary at the end. Each step is a sitting of under an hour.' },
      { say: 'Every U.S. well has an API number, a unique code for that hole. Put it at the top of your plan, so anyone can find the same data.' },
      {
        lab: {
          title: 'Choosing a zone on a printed log',
          at: 1,
          intro: 'Come over to the core samples. Luz has a printed log of a practice well. Choose a zone as you will for your own.',
          steps: [
            {
              do: 'Scan the gamma ray from top to bottom',
              see: 'Three low-gamma intervals stand out: 3,210–3,218 ft, 3,480–3,540 ft and 3,700–3,705 ft. Shale lies between them.',
            },
            {
              do: 'Check resistivity and density in each',
              see: 'The middle sand reads 25 ohm-m at the top and 1 ohm-m below 3,525 ft. The density curve is present through all of it. The caliper is steady.',
            },
            {
              do: 'Choose the zone',
              ask: 'Which interval makes the best project zone?',
              replies: ['3,210–3,218 ft: thin and clean', '3,480–3,540 ft: thick, with a water leg below', '3,700–3,705 ft: the deepest'],
              right: 1,
              why: 'It is thick enough to study, the curves are good, and its own water zone below 3,525 ft gives you Rw from the same sand. The others are only a few feet thick.',
            },
          ],
          record: 'In your own words: why does a water zone in the same sand make the project stronger?',
          after: 'Good choice. That is exactly what to look for in your own well.',
        },
      },
      {
        note: {
          prompt: 'Write your well, your zone’s top and base, and your question in two lines.',
          example: 'Well: a public Kansas well, API number on file. Zone: 3,480–3,540 ft. Does it hold oil, and how many feet are pay?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project: one zone in a real public well, studied from its raw LAS data.',
      'Check the LAS has GR, deep resistivity and density, and find a water zone for Rw.',
      'Write the plan on one page: well and API number, zone, question, method, checks, deliverable.',
      'Count your rows first: interval ÷ step + 1.',
    ],
    words: [
      { term: 'API number', means: 'the unique identifying code given to every oil and gas well in the U.S.' },
      { term: 'project zone', means: 'the one interval of rock chosen for your study' },
      { term: 'petrophysical summary', means: 'a short report of a zone’s shale, porosity, saturation and net pay' },
      { term: 'sample step', means: 'the depth between one log reading and the next, often 0.5 ft' },
    ],
    homework: {
      deed: 'Find your public well, download its LAS file and write a one-page plan',
      how: '1. Search your state geological survey or the Kansas Geological Survey for a well with a free LAS file.\n2. Open it in a text editor. Confirm it has GR, a deep resistivity and bulk density (RHOB). If not, pick another well.\n3. Look at a plot or the numbers and choose one zone, 20 to 100 ft thick, ideally with a water zone below.\n4. Write a one-page plan: well name and API number, source, zone top and base, your question, your method, your checks, what you expect. Save it with the LAS file in one project folder.',
      link: 'https://www.kgs.ku.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'pete301-14',
    title: 'Your project: compute the zone in a spreadsheet',
    minutes: 14,
    goals: [
      'Bring an LAS file’s data into a spreadsheet and handle its null values',
      'Build columns for shale index, density porosity and water saturation',
      'Flag net pay with your cutoffs and total it',
    ],
    steps: [
      {
        say: 'Today you do the work. You will turn your LAS file into a spreadsheet that computes every depth in your zone, the same way a petrophysicist does.',
        board: {
          title: 'PETE 301 · Lesson 14: Do the work',
          lines: [
            'Bring the data in',
            'A parameter block at the top',
            'Columns: IGR, φD, Sw, pay flag',
            'Total the net pay',
          ],
        },
      },
      { say: 'An LAS file has sections, each starting with a tilde. The ~A section is the data: one line per depth, columns in the order of the ~C list.' },
      {
        say: 'Copy the ~A lines for your zone into a text file, then import it into the spreadsheet with spaces as the separator. Name each column.',
        board: {
          title: 'From LAS to spreadsheet',
          lines: [
            '~V version, ~W well, ~C curves, ~A data',
            'Import ~A rows, split on spaces',
            'Name the columns: DEPT, GR, ILD, RHOB …',
            'Treat −999.25 as blank, not as a number',
          ],
        },
      },
      { say: 'Python users can read it with the free lasio library in a few lines. A spreadsheet is fine too. The thinking is the same.' },
      {
        say: 'Put every parameter in one block at the top, in its own cell. Formulas point to those cells. Then a change in Rw updates the whole sheet.',
        board: {
          title: 'The parameter block',
          lines: [
            'GR clean, GR shale (from your zone’s log)',
            'Matrix density, fluid density',
            'Rw (from the water zone), a, m, n',
            'Cutoffs: φ, Vsh, Sw',
          ],
        },
      },
      {
        check: {
          ask: 'Why put Rw in one cell at the top instead of typing 0.06 into every formula?',
          replies: ['It makes the file smaller', 'Spreadsheets cannot multiply by typed numbers', 'It hides the value from readers', 'One change updates every row, and anyone can see what you assumed'],
          right: 3,
          why: 'A parameter in one named cell is easy to change, easy to check and easy to report. Numbers buried in formulas are where errors hide.',
        },
      },
      { say: 'Now the columns. First IGR from the gamma ray. Then density porosity. Then Sw from Archie. Each uses the row’s own readings and the parameter block.' },
      {
        say: 'In a spreadsheet the formulas look like this, with the parameter cells fixed by dollar signs so they do not shift as you fill down.',
        board: {
          title: 'The columns',
          lines: [
            'IGR = (GR − $GRclean) ÷ ($GRshale − $GRclean)',
            'φD = ($ρma − RHOB) ÷ ($ρma − $ρf)',
            'Sw = SQRT($a × $Rw ÷ (φD^$m × ILD)), with n = 2',
            'Pay = 1 if all cutoffs pass, else 0',
            'Net pay = sum of Pay × step',
          ],
        },
      },
      { say: 'Before filling down, work one row by hand. If your hand answer and the cell agree, the formula is right, and it will be right on every row.' },
      {
        solve: {
          title: 'One row by hand: porosity',
          prompt: 'At 4,523.5 ft your file reads RHOB = 2.32 g/cm³. With a sandstone matrix of 2.65 and a fluid density of 1.0, what is the density porosity, as a fraction?',
          answer: 0.2,
          tolerance: 0.002,
          hints: [
            'φD = (ρma − ρb) ÷ (ρma − ρf).',
            '(2.65 − 2.32) ÷ (2.65 − 1.0) = 0.33 ÷ 1.65.',
          ],
          solution: 'φD = (2.65 − 2.32) ÷ (2.65 − 1.0) = 0.33 ÷ 1.65 = 0.20.',
          after: 'Good. Now the same row’s water saturation.',
        },
      },
      {
        solve: {
          title: 'The same row: water saturation',
          prompt: 'The same depth reads a deep resistivity of 15 ohm-m. Your water zone gave Rw = 0.06 ohm-m. With φ = 0.20 and a = 1, m = 2, n = 2, what is Sw, in percent?',
          answer: 31.6,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Sw = √[Rw ÷ (φ² × Rt)].',
            'φ² × Rt = 0.04 × 15 = 0.6. Then 0.06 ÷ 0.6 = 0.1. Take the square root.',
          ],
          solution: 'φ² × Rt = 0.04 × 15 = 0.60. Rw ÷ 0.60 = 0.06 ÷ 0.60 = 0.10. Sw = √0.10 = 0.316, or 31.6 percent.',
          after: 'Right. If your cell shows 0.316 for that row, fill it down with confidence.',
        },
      },
      { say: 'If your well has no density but has a neutron or sonic curve, say so in the plan. You can use it, but note the method you chose.' },
      { say: 'Blank rows will break the formulas. Wrap them so a blank input gives a blank answer, and those depths are left out of the pay count.' },
      { say: 'Now the pay flag. A row is pay only if all three pass: φ at or above the cutoff, Vsh at or below, Sw at or below. Sum the flags, times the step.' },
      {
        check: {
          ask: 'Your zone has 121 rows, a 0.5 ft step, and 46 rows flagged as pay. What is the net pay?',
          replies: ['46 ft', '23 ft', '60.5 ft', '92 ft'],
          right: 1,
          why: 'Each flagged row stands for 0.5 ft of rock, so 46 × 0.5 = 23 ft. Counting rows as feet would double it.',
        },
      },
      { say: 'Then plot Sw and φD against depth. A quick chart shows a spike or a wrong sign faster than reading a column ever will.' },
      { say: 'Save a copy now with the date in the file name. Tomorrow’s checks may change a parameter, and you want to see what moved.' },
      {
        explain: {
          ask: 'In your own words: why work one row by hand before you fill a formula down the whole column?',
          look: ['check', 'formula', 'every row', 'mistake', 'hand'],
          model: 'If the formula is wrong, it is wrong in every row at once, and a column of numbers looks fine at a glance. Working one row by hand and matching the cell proves the formula before I trust hundreds of rows.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'An LAS file’s ~A section is the data; treat −999.25 as blank.',
      'Keep every parameter in one block at the top and point formulas to it.',
      'Columns: IGR, density porosity, Archie Sw, and a pay flag that needs all three cutoffs.',
      'Check one row by hand before you fill down; net pay is flagged rows × step.',
    ],
    words: [
      { term: '~A section', means: 'the part of an LAS file that holds the data, one line per depth' },
      { term: 'parameter block', means: 'a group of cells holding the assumptions every formula uses' },
      { term: 'pay flag', means: 'a column set to 1 where a depth passes every cutoff, else 0' },
      { term: 'absolute reference', means: 'a spreadsheet cell reference fixed with $ so it does not shift when filled' },
    ],
    homework: {
      deed: 'Compute IGR, porosity, Sw and net pay for every depth in your zone',
      how: '1. Import the ~A data for your zone into a spreadsheet. Name the columns and blank out −999.25.\n2. Make a parameter block: GR clean and shale from your log, matrix and fluid density, Rw from your water zone (Rw = φ² × Rt there), a = 1, m = 2, n = 2, and cutoffs.\n3. Build IGR, φD, Sw and pay-flag columns. Check one row by hand first.\n4. Total the net pay. Save the file with today’s date in its name.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'pete301-15',
    title: 'Your project: check, test and improve your results',
    minutes: 14,
    goals: [
      'Run the sanity checks on every column of your project sheet',
      'Test how much your answer moves when Rw or m changes',
      'Turn the checks into a low, best and high case for net pay',
    ],
    steps: [
      {
        say: 'Your sheet has answers. Today you find out how far to trust them. This is the step that makes a student’s work look like a professional’s.',
        board: {
          title: 'PETE 301 · Lesson 15: Check and improve',
          lines: [
            'Sanity checks on every column',
            'Compare with anything measured',
            'Sensitivity: what if Rw or m is off?',
            'A low, best and high case',
          ],
        },
      },
      {
        say: 'Start with ranges. Sort or filter each column, and look at the smallest and largest values. Anything outside these is a question.',
        board: {
          title: 'Sanity checks',
          lines: [
            'IGR between 0 and 1',
            'φD between 0 and about 0.40',
            'Sw between 0 and 1',
            'Caliper steady where you trust density',
            'Water zone: Sw near 1, as it should be',
          ],
        },
      },
      { say: 'Your own water zone is a strong test. Run your formulas there too. If they do not give Sw near one in water, something is off.' },
      {
        check: {
          ask: 'In your known water zone, your sheet gives Sw of 0.55. What does it most likely mean?',
          replies: ['The water zone holds oil after all', 'Rw is set too low, or the water zone is not the same water', 'Spreadsheets cannot do square roots', 'Nothing: 0.55 is close to one'],
          right: 1,
          why: 'In water, Sw should be near one. Too low an Rw pushes Sw down everywhere, which also makes your pay look better than it is. Recheck how you found Rw.',
        },
      },
      { say: 'Check the caliper rows too. Where the hole is wide, density porosity reads high, so do not count those rows as pay without a note.' },
      { say: 'Next, compare with anything measured. A core report, a drill-stem test or a production record for that well can confirm or challenge your numbers.' },
      {
        lab: {
          title: 'Log porosity against core porosity',
          at: 1,
          intro: 'Over to the core samples. Luz has core plugs from a practice well and your style of log sheet for the same depths. Compare them.',
          steps: [
            {
              do: 'Lay the plug porosities beside the log',
              see: 'At five depths the log reads 0.20, 0.18, 0.22, 0.19 and 0.21. The plugs read 0.18, 0.16, 0.20, 0.17 and 0.19: always two points lower.',
            },
            {
              do: 'Decide what a steady offset means',
              ask: 'The log is two porosity points high at every depth. What should you check first?',
              replies: ['A parameter, such as the matrix density', 'Nothing: the log is always right', 'Random noise in the plugs'],
              right: 0,
              why: 'Random error scatters both ways. A steady offset points to a parameter applied to every row. Matrix density is the first suspect.',
            },
            {
              do: 'Read the plugs’ grain density',
              see: 'The plugs average 2.61 g/cm³, not 2.65: this sand holds feldspar, which is lighter than quartz. With 2.61 in your parameter cell, the log falls in line.',
            },
          ],
          record: 'In your own words: how does a steady offset differ from scatter, and what does each tell you?',
          after: 'Core is the ground truth for logs. When the two disagree, it is usually a parameter.',
        },
      },
      {
        say: 'Now sensitivity. Change one parameter at a time, watch net pay, and put it back. That tells you which number matters most.',
        board: {
          title: 'Sensitivity, one at a time',
          lines: [
            'Rw up and down 20 percent',
            'm from 2.0 to 2.2 (and 1.8)',
            'Sw cutoff 0.50 to 0.45 and 0.55',
            'Record net pay for each run in a small table',
          ],
        },
      },
      { say: 'Archie has square roots in it, so a change in Rw moves Sw less than you might fear. Rw up 21 percent moves Sw up 10 percent.' },
      { say: 'Work it out: Sw scales with the square root of Rw, and √1.21 = 1.1. So an Sw of 30 percent becomes 33 percent.' },
      { say: 'The cementation exponent m is a power, so it bites harder at low porosity. Try it and see.' },
      {
        solve: {
          title: 'What if m is 2.2?',
          prompt: 'At one depth: φ = 0.20, Rt = 20 ohm-m, Rw = 0.05 ohm-m, a = 1, n = 2. With m = 2, Sw is 25 percent. What is Sw with m = 2.2, in percent? (0.20^2.2 ≈ 0.0290.)',
          answer: 29.4,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Sw = √[Rw ÷ (φ^m × Rt)]. Use φ^m = 0.0290.',
            '0.0290 × 20 = 0.580. Then 0.05 ÷ 0.580 = 0.0862. Take the square root.',
          ],
          solution: 'φ^m × Rt = 0.0290 × 20 = 0.580. Rw ÷ 0.580 = 0.05 ÷ 0.580 = 0.0862. Sw = √0.0862 = 0.294, or 29.4 percent, up from 25.',
          after: 'Right. A small change in m moved Sw by over four points. That belongs in your range.',
        },
      },
      {
        say: 'Now put it together. Your best case uses your best parameters. Your low and high cases use the less and more hopeful ones.',
        board: {
          title: 'Low, best and high',
          lines: [
            'Low: higher Rw, higher m, stricter cutoffs',
            'Best: your best estimate of each',
            'High: lower Rw, lower m, looser cutoffs',
            'Report all three, and the biggest driver',
          ],
        },
      },
      { say: 'Last, a second pair of eyes. Ask a classmate, a friend in engineering or an online study group to look at your parameters and one row.' },
      { say: 'When they find a mistake, thank them. Finding it now, in a class project, is far cheaper than finding it after a well is completed.' },
      { say: 'Write down what you changed and why. A short change log in the sheet shows a reviewer how the answer got better, and it shows you too.' },
      {
        check: {
          ask: 'Net pay is 20 ft with Rw = 0.05, 17 ft with Rw = 0.06, and 22 ft with Rw = 0.04. Which is the honest way to report it?',
          replies: ['22 ft, the best-looking one', 'Only 20 ft, so it is simple', '17 ft, to be safe, without saying why', 'About 20 ft, range 17–22 ft, mostly driven by Rw'],
          right: 3,
          why: 'A best value with its range and its main driver tells the reader what you know and what you do not. Picking one end hides the uncertainty either way.',
        },
      },
      {
        note: {
          prompt: 'Write which parameter moved your net pay the most, and your low, best and high values.',
          example: 'Rw moved it most. Net pay: 17 ft low, 20 ft best, 22 ft high.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check every column’s range, and test your formulas on the water zone: Sw should be near one.',
      'Compare with core or tests. A steady offset points to a parameter such as matrix density.',
      'Change one parameter at a time to see what drives the answer; m and Rw are the usual suspects.',
      'Report net pay as low, best and high, with its biggest driver.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that a result is in a believable range' },
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'cementation exponent (m)', means: 'the power on porosity in Archie’s equation, often near 2' },
      { term: 'systematic offset', means: 'an error of the same size and direction everywhere, often from a parameter' },
      { term: 'change log', means: 'a short record of what was changed in a piece of work, and why' },
    ],
    homework: {
      deed: 'Run sanity and sensitivity checks on your zone; record low, best, high',
      how: '1. Filter each column of your project sheet and note the minimum and maximum. Fix or explain anything out of range.\n2. Run your formulas on the water zone and check Sw is near one; adjust Rw if not, and say why.\n3. Make a small table: net pay with Rw ±20 percent, m 1.8 and 2.2, and the Sw cutoff ±0.05.\n4. Write your low, best and high net pay and the biggest driver. Add a short change log tab. Ask one person to check a row.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'pete301-16',
    title: 'Your project: finish the summary and show it',
    minutes: 14,
    goals: [
      'Finish a two-page petrophysical summary with one clear log plot',
      'Describe the project in a résumé line and in an interview',
      'Choose what to learn next in petroleum engineering',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish your project and learn how to show it. A piece of work nobody sees does not help you get the next job.',
        board: {
          title: 'PETE 301 · Lesson 16: Finish and show it',
          lines: [
            'The two-page summary',
            'One clear log plot',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the shape of the summary. Two pages, plain headings, and every number with its unit.',
        board: {
          title: 'The two-page summary',
          lines: [
            'Title, your name, date; well, API number, source',
            'The question and a one-paragraph answer up front',
            'Method and parameters, in a table',
            'Results: low, best, high; checks you made',
            'Limits, and what data would improve it',
          ],
        },
      },
      { say: 'Put the answer at the top. A reader should know what you found from the first paragraph, and read on only for how.' },
      {
        say: 'Then the plot. Depth runs down the page. Tracks side by side, like a real log, with your computed curves beside the raw ones.',
        board: {
          title: 'The log plot',
          lines: [
            'Track 1: GR, with your IGR',
            'Track 2: deep resistivity, on a log scale',
            'Track 3: φD; Track 4: Sw',
            'Shade the net pay; mark the oil-water contact',
          ],
        },
      },
      { say: 'A spreadsheet chart with depth on a reversed vertical axis works. Python with matplotlib does it well too. Label every axis with its unit.' },
      {
        check: {
          ask: 'Where should your main answer, such as “about 21 ft of net pay, range 17–23 ft”, appear in the summary?',
          replies: ['In the first paragraph', 'Only in the last line', 'Only in the spreadsheet', 'In a footnote'],
          right: 0,
          why: 'Busy readers start at the top and may stop there. Lead with the answer and its range; the method and checks follow for those who want them.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: ['Discovered a new oil field in Kansas', 'Did some log stuff', 'Evaluated a zone in a public well from raw LAS data (class project): 21 ft net pay', 'Senior petrophysicist on a major field study'],
          right: 2,
          why: 'It says exactly what you did, with a number, and calls it a class project. Overstating a project is found out in the first interview question.',
        },
      },
      { say: 'Cite your data: the agency, the well, the date you downloaded it. It is good practice, and it lets anyone repeat your work.' },
      { say: 'Write a limits section. Say what you could not know: no core, Archie in a shaly zone, Rw from a log. Naming limits makes readers trust you more.' },
      {
        solve: {
          title: 'Net-to-gross for the summary',
          prompt: 'Your zone is 60 ft gross, with a best case of 21 ft of net pay. What net-to-gross goes in your results table, as a fraction?',
          answer: 0.35,
          tolerance: 0.005,
          hints: [
            'N/G = net ÷ gross.',
            '21 ÷ 60.',
          ],
          solution: 'N/G = 21 ÷ 60 = 0.35. Give the low and high cases the same way.',
          after: 'Good. One line in the table, and a reader sees how much of the zone counts.',
        },
      },
      {
        say: 'Now show it. Save the summary as a PDF. Put it with the sheet in a portfolio: a personal site, a GitHub page, or a folder you can share.',
        board: {
          title: 'Showing your work',
          lines: [
            'Portfolio: PDF summary, plot, and the sheet',
            'Résumé: one or two lines with a number',
            'Interview: the question, what you did, the result',
            'Be honest: a class project on public data',
          ],
        },
      },
      { say: 'A good résumé line starts with a verb, names what you did and the tools, and ends with a number. Call it what it was: a class project.' },
      { say: 'In an interview, tell it as a short story: the question, what you did, what went wrong and how you caught it, and what you found.' },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Rewrite this as two résumé lines, each on its own line and each starting with an action verb. Name the data (a well log or LAS file), porosity and water saturation, your tool, and at least one number.',
          starter: 'Responsible for looking at some logs for a class project.',
          tests: [
            { name: '20 to 70 words', words: [20, 70] },
            { name: 'Two lines starting with an action verb', count: '^(Evaluated|Built|Computed|Calculated|Wrote|Analyzed|Estimated|Interpreted|Presented|Created|Tested)\\b', min: 2, flags: 'm' },
            { name: 'Names the data', uses: 'LAS|well log', flags: 'i' },
            { name: 'Mentions porosity', uses: 'porosity', flags: 'i' },
            { name: 'Mentions water saturation', uses: 'saturation', flags: 'i' },
            { name: 'Names a tool', uses: 'spreadsheet|Excel|Google Sheets|Python|LibreOffice', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'No "responsible for"', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start the first line with "Evaluated" and say what: a zone in a public well, from its LAS file.',
            'Start the second with "Built" or "Computed": the spreadsheet, porosity and water saturation, and your net pay number.',
          ],
          solution: 'Evaluated a 60 ft sandstone in a public Kansas well from its raw LAS file (class project), finding about 21 ft of net pay.\nBuilt a spreadsheet to compute shale volume, porosity and water saturation, tested it on the well’s water zone and reported a low, best and high case.',
          review: 'Action verbs, real numbers, the tools named, and honest about it being a class project on public data.',
          after: 'That is a line an engineering recruiter will stop on. Be ready to explain every word of it.',
        },
      },
      { say: 'What next? PETE 302 takes you down the well, and PETE 303 turns your oil in place into flow and reserves. Both build on this class.' },
      { say: 'Outside class: join a student chapter of SPE, the Society of Petroleum Engineers, and learn Python’s lasio library.' },
      { say: 'In the U.S., the FE exam starts the road to a Professional Engineer license. Rules differ, so check your state’s board.' },
      {
        explain: {
          ask: 'In your own words: tell the story of your project as you would in an interview, in four or five sentences.',
          look: ['question', 'LAS', 'porosity', 'checked', 'range'],
          model: 'I wanted to know whether one sand in a public Kansas well held oil. I pulled its LAS file and built a spreadsheet for shale, porosity and water saturation. My first water saturation in the water zone was too low, so I rechecked Rw. I found about 21 ft of net pay, range 17 to 23, and wrote a two-page summary.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your summary leads with the answer and its range, then method, parameters, checks and limits.',
      'One clear log plot: depth down, tracks side by side, net pay shaded.',
      'A résumé line starts with a verb, names the tools and gives a number, and is honest about the project.',
      'Next: PETE 302 and 303, an SPE student chapter, Python’s lasio, and in the U.S. the FE exam.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'log plot', means: 'a chart of log curves in tracks side by side, depth running down' },
      { term: 'net-to-gross', means: 'net pay divided by the gross thickness of a zone' },
      { term: 'SPE', means: 'the Society of Petroleum Engineers, the main professional body of the field' },
      { term: 'FE exam', means: 'the Fundamentals of Engineering exam, the first step to a U.S. engineering license' },
    ],
    homework: {
      deed: 'Finish your two-page summary and log plot, and share them with one person',
      how: '1. Make the log plot: depth down a reversed axis, tracks for GR, resistivity (log scale), φD and Sw, net pay shaded.\n2. Write the two pages: answer first, then data source and API number, method and parameter table, results (low, best, high), checks and limits.\n3. Save it as a PDF with the sheet in one portfolio folder or page.\n4. Add your two résumé lines to your résumé, and send the PDF to one person (a classmate, mentor or friend) with a two-line note asking for one comment.',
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
  {
    ask: 'Three beds: 10 ft at 200 md, 5 ft at 20 md and 15 ft at 2 md. Flow runs along the beds to a well. What is the average permeability?',
    replies: ['71 md', '3.85 md', '74 md', '222 md'],
    right: 0,
    why: 'Along the beds, weight by thickness: (2,000 + 100 + 30) ÷ 30 = 71 md. 3.85 md is the harmonic average, which is for flow across the beds.',
  },
  {
    ask: 'A core plug has a pore volume of 8.0 cm³. Dean-Stark collects 2.0 cm³ of water, and the oil is 5.2 cm³. What is the gas saturation?',
    replies: ['25%', '10%', '65%', '0%'],
    right: 1,
    why: 'Sw = 2.0 ÷ 8.0 = 25% and So = 5.2 ÷ 8.0 = 65%. The saturations add to one, so Sg = 100 − 25 − 65 = 10%.',
  },
  {
    ask: 'A gas sum needs the pressure from a gauge reading 985 psig. What pressure goes into Bg?',
    replies: ['985 psia', '970.3 psia', 'About 1,000 psia', '985 °R'],
    right: 2,
    why: 'Gas laws use absolute pressure: psia = psig + 14.7, so 985 + 14.7 ≈ 1,000 psia. Subtracting gets it backward.',
  },
  {
    ask: 'A clean water zone has porosity 0.20 and a deep resistivity of 1.5 ohm-m. With a = 1, m = 2, n = 2, what is the apparent Rw?',
    replies: ['0.30 ohm-m', '7.5 ohm-m', '0.75 ohm-m', '0.06 ohm-m'],
    right: 3,
    why: 'In water Sw = 1, so Rw = φ² × Rt = 0.04 × 1.5 = 0.06 ohm-m. Dividing instead of multiplying gives the wrong answers.',
  },
  {
    ask: 'A plug reads 850 md beside plugs near 25 md, and the core is visibly cracked through it. What should the core summary do with it?',
    replies: ['Flag it as fractured and leave it out of the rock’s average', 'Average it in like any other plug', 'Delete it from the report', 'Change it to 25 md'],
    right: 0,
    why: 'The crack, not the rock, made the high reading. Keep it in the data with a flag and leave it out of the matrix average. Deleting or changing it hides a fact.',
  },
  {
    ask: 'A downhole oil sample was taken at 3,100 psia. The lab finds a bubble point of 3,350 psia. What does that mean?',
    replies: ['The sample is perfect', 'Gas had already split off near the sampler, so the sample may not be the true oil', 'The bubble point must be wrong', 'The oil holds no gas'],
    right: 1,
    why: 'A valid sample is taken above the bubble point. At 3,100 psia, below 3,350, free gas formed and the bottle may hold the wrong mix of oil and gas.',
  },
  {
    ask: 'At a well site your personal hydrogen sulfide monitor alarms. What is the right action?',
    replies: ['Sniff the air to confirm it', 'Finish the job quickly, then leave', 'Leave upwind or crosswind to the muster point at once', 'Go to the lowest ground nearby'],
    right: 2,
    why: 'H2S numbs the sense of smell and is heavier than air, so low spots are worst. Leave at once, upwind or crosswind, to the briefed muster point.',
  },
  {
    ask: 'A reservoir covers 640 acres with 25 ft of net pay, φ = 0.18, Sw = 0.30 and Bo = 1.25. About how much oil is in place?',
    replies: ['15.6 million STB', '22.3 million STB', '17.9 million STB', '12.5 million STB'],
    right: 3,
    why: 'N = 7,758 × 640 × 25 × 0.18 × 0.70 ÷ 1.25 ≈ 12.5 million STB. 15.6 forgets to divide by Bo; 22.3 also forgets the water.',
  },
  {
    ask: 'A colleague calls your 12.5 million STB of oil in place “the field’s reserves”. What is the correction?',
    replies: ['Reserves are only the part that can be produced commercially, often a fraction of oil in place', 'Reserves are always larger than oil in place', 'They are the same thing', 'Reserves count only gas'],
    right: 0,
    why: 'Under SPE-PRMS, reserves are recoverable and commercial under a defined plan. Calling oil in place reserves can overstate a field several times over.',
  },
  {
    ask: 'In your known water zone, your project sheet gives Sw = 0.55. What is the most likely cause?',
    replies: ['The zone is full of oil', 'Rw is set too low, or the water is not the same as in your zone', 'Water saturation can never reach one', 'The gamma ray is wrong'],
    right: 1,
    why: 'In water, Sw should be near one. Too low an Rw lowers Sw everywhere and makes pay look better than it is. Recheck how you found Rw.',
  },
];
