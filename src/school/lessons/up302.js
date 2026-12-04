// UP 302 — Sustainable Cities. Professor Linus Hoekstra, the Model City (the Sawtooth
// Studios). City form and carbon, green infrastructure, climate risk and who is exposed,
// and getting from plan to action. Its stations: 0 the demonstration table (infrared
// surfaces, Marco's action cards), 1 the model city (a town laid out two ways), 2 the map
// table (layers: heat, flood, who lives there; Marco). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up302-1',
    title: 'City form and carbon: density, travel and buildings',
    minutes: 13,
    goals: [
      'Explain how a city’s layout changes how much people drive',
      'Estimate the carbon from a year of driving',
      'Name the three levers a city has on emissions: travel, buildings and power',
    ],
    steps: [
      {
        say: 'Welcome to Sustainable Cities. Cities hold more than half the world’s people. That makes them the place where the fixes have to be built.',
        board: {
          title: 'UP 302 · Lesson 1: Form and carbon',
          lines: [
            'Where emissions come from in a city',
            'How layout shapes travel',
            'Buildings and the power behind them',
            'Today: count the carbon of a drive',
          ],
        },
      },
      { say: 'Start with a fact of arithmetic. Most of a city’s carbon comes from two things: moving people around, and heating, cooling and lighting buildings.' },
      { say: 'In the U.S., transportation is the largest sector for greenhouse gas emissions. Buildings, counting the electricity they use, add up to about as much.' },
      {
        say: 'Planners did not invent that. But the layout they approve decides how far people must travel. Distance is carbon.',
        board: {
          title: 'The "Ds" of urban form',
          lines: [
            'Density: homes and jobs per acre',
            'Diversity: a mix of uses close together',
            'Design: walkable streets and short blocks',
            'Destinations: how many places are within reach',
            'Distance to transit: stops near where people live',
          ],
        },
      },
      { say: 'Studies of travel find that where these Ds are strong, people drive fewer miles. Nobody forces them to. They simply have somewhere to walk.' },
      { say: 'Look at the photograph on the wall, from Münster. Seventy-two people by car, by bus, by bicycle. The same trip takes very different amounts of street.' },
      {
        check: {
          ask: 'Two areas have equal numbers of homes. One has a grocery, school and bus stop a ten-minute walk away; the other has none. Which drives fewer miles?',
          replies: ['The one with more parking', 'They drive the same, since people choose', 'The one with the shops and bus stop nearby'],
          right: 2,
          why: 'With destinations close, many trips become short walks or rides. When everything is far away, almost every errand needs a car.',
        },
      },
      {
        say: 'Now the math. Burning a gallon of gasoline puts about 8.89 kilograms of carbon dioxide into the air. That is the EPA’s figure; remember it.',
        board: {
          title: 'Carbon from driving: worked example',
          lines: [
            'CO₂ per gallon of gasoline ≈ 8.89 kg',
            'Drive 10,000 miles a year at 20 miles per gallon',
            'gallons = miles ÷ mpg = 10,000 ÷ 20 = 500',
            'CO₂ = 500 × 8.89 = 4,445 kg, about 4.4 tons (metric)',
          ],
        },
      },
      {
        solve: {
          title: 'A year of driving',
          prompt: 'A commuter drives 12,000 miles a year in a car that gets 25 miles per gallon. Gasoline puts out 8.89 kg of CO₂ a gallon. How many kilograms of CO₂ does a year of driving make?',
          answer: 4267,
          tolerance: 10,
          unit: 'kg of CO₂',
          accept: ['4,267 kg'],
          hints: [
            'First find the gallons: miles divided by miles per gallon.',
            '12,000 ÷ 25 = 480 gallons. Now multiply by 8.89.',
          ],
          solution: '12,000 miles ÷ 25 mpg = 480 gallons. 480 gallons × 8.89 kg = 4,267 kg, about 4.3 metric tons of CO₂.',
          after: 'One car, one year: about four tons. A city has hundreds of thousands of them.',
        },
      },
      {
        lab: {
          title: 'The same town, laid out two ways',
          at: 1,
          intro: 'Come to the model city. The same 100 homes, set out two ways: spread across the table, and gathered around a main street.',
          steps: [
            {
              do: 'Look at the spread-out layout',
              see: 'One hundred homes cover 50 acres. The nearest store and school are about three miles from most. Every errand needs a car.',
            },
            {
              do: 'Look at the compact layout',
              see: 'The same hundred homes sit on about 12 acres, around a street with a grocery, a school and a bus stop. Most are within a quarter mile of a store.',
            },
            {
              do: 'Compare the trips',
              ask: 'Which change cuts the most driving between the two layouts?',
              replies: ['Putting the shops and school within walking distance of the homes', 'Painting the cars a lighter color', 'Making the streets wider'],
              right: 0,
              why: 'Short distances turn car trips into walking and cycling trips. Cars of a lighter color make no difference to miles driven, and wider streets invite more traffic.',
            },
            {
              do: 'Check the objection',
              ask: 'A neighbor says compact towns only work in big cities. What is a fair answer?',
              replies: ['She is right', 'Small towns with main streets have always been compact; the pattern works at any size', 'Size has nothing to do with it'],
              right: 1,
              why: 'Old main-street towns were compact long before cars. The ingredients, mixed uses, short blocks and nearby destinations, work at any size.',
            },
          ],
          record: 'In your own words: how does the shape of a town change the carbon its people produce?',
          after: 'No one was told to drive less. The layout made the choice easy.',
        },
      },
      { say: 'Notice what this does. The car has not changed. Only the distance did. That is why planners treat the shape of a town as climate policy.' },
      { say: 'Buildings are the second lever. A home burns gas for heat, or uses electricity. Which fuel and how well insulated both decide the emissions.' },
      {
        say: 'A heat pump moves heat instead of making it. It can deliver about three units of heat per unit of electricity, which is why cities push it.',
        board: {
          title: 'Three levers',
          lines: [
            'Travel: shorter trips, more walking, biking, transit',
            'Buildings: better insulation, heat pumps, fewer old furnaces',
            'Power: cleaner electricity from the grid',
            'Electrify, and clean the grid: the two work together',
          ],
        },
      },
      { say: 'The third lever is the power grid. An electric car or heat pump is only as clean as the electricity behind it, and grids differ by region.' },
      {
        check: {
          ask: 'A city replaces gas furnaces with heat pumps on a grid that is getting cleaner each year. What happens to emissions over time?',
          replies: ['They fall, and keep falling as the grid cleans up', 'They rise, since electricity makes carbon', 'They stay the same forever'],
          right: 0,
          why: 'Heat pumps use less energy for the same heat, and the electricity gets cleaner. Both effects push emissions down, and the second one keeps working with no change to the building.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a planner cut a city’s carbon without telling anyone to give up anything?',
          look: ['layout', 'distance', 'walk', 'buildings'],
          model: 'By changing the shape of the city. If homes, shops and transit are close, people drive fewer miles with no sacrifice. Better buildings and cleaner power then cut the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, trees and water: the green side of the city, and the cooling and draining they do.' },
    ],
    recap: [
      'Travel and buildings are the biggest sources of a city’s emissions. Layout decides how far people must travel.',
      'Density, diversity, design, destinations and distance to transit all cut driving.',
      'A gallon of gasoline makes about 8.89 kg of CO₂: gallons = miles ÷ mpg, then multiply.',
      'Cities have three levers: travel, buildings and power. Heat pumps and a cleaner grid work together.',
    ],
    words: [
      { term: 'greenhouse gas', means: 'a gas, such as carbon dioxide, that traps heat in the air' },
      { term: 'density', means: 'the number of homes or people per acre' },
      { term: 'mixed use', means: 'homes, shops and offices close together in one area' },
      { term: 'heat pump', means: 'a machine that moves heat in or out of a building instead of making it' },
      { term: 'electrification', means: 'switching from burning fuel to using electricity for cars and heating' },
    ],
    homework: {
      deed: 'Work out your own driving carbon for a year',
      how: 'Estimate the miles you drive or ride in a car in a year (use an odometer or your phone’s maps history). Find your car’s miles per gallon on fueleconomy.gov. Compute gallons, then multiply by 8.89 kg. Write one trip you could replace by walking, cycling or transit, and what it would save.',
      link: 'https://www.fueleconomy.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up302-2',
    title: 'Green infrastructure: trees, rain gardens and shade',
    minutes: 13,
    goals: [
      'Explain why paved areas run hotter and shed rain faster',
      'Name four kinds of green infrastructure and what each does',
      'Size a rain garden to hold the water from a roof',
    ],
    steps: [
      {
        say: 'Cities can be built to work with weather instead of against it. Trees, soil and open ground are not decoration. They do jobs, and they can be counted.',
        board: {
          title: 'UP 302 · Lesson 2: Green infrastructure',
          lines: [
            'Hot surfaces and the heat island',
            'Rain on pavement: where the water goes',
            'Trees, rain gardens, green roofs, permeable paving',
            'Today: size a rain garden',
          ],
        },
      },
      { say: 'Two problems come with so much pavement. The city gets hotter, and when it rains, the water has nowhere to go.' },
      {
        say: 'Dark surfaces such as asphalt and roofs soak up sunlight and release it as heat. With few plants, little is cooled away. That is the heat island.',
        board: {
          title: 'The urban heat island',
          lines: [
            'Dark pavement and roofs absorb sunlight',
            'Few plants: less cooling by evaporation',
            'Buildings trap heat, and it lingers into the night',
            'The city stays warmer than the countryside around it',
          ],
        },
      },
      { say: 'Trees help two ways. Their shade keeps surfaces from heating up. And leaves release water vapor, which cools the air, like sweat on skin.' },
      {
        lab: {
          title: 'The surfaces through an infrared camera',
          at: 0,
          intro: 'Come to the demonstration table. Marco has an infrared camera, and a sunny afternoon painted on the board. Hotter shows brighter.',
          steps: [
            {
              do: 'Aim it at fresh asphalt',
              see: 'The asphalt glows brightest. On a hot sunny afternoon, dark pavement can be far hotter than the air above it.',
            },
            {
              do: 'Aim it at a white roof, then a dark roof',
              see: 'The white roof is dim: it reflects most of the sunlight. The dark roof next to it glows bright, like the asphalt.',
            },
            {
              do: 'Aim it at grass in the sun, and then under a tree',
              see: 'The grass is dimmer than the pavement, even in full sun. Under the tree it is dimmer still, and the shaded sidewalk beside it is cooler than the sunny one.',
            },
            {
              do: 'Explain the grass',
              ask: 'Why is the sunny grass cooler than the sunny pavement?',
              replies: ['Plants cool by evaporating water, and the soil stays cooler', 'Grass is greener, and green is a cold color', 'The camera is wrong'],
              right: 0,
              why: 'Plants and moist soil shed heat through evaporation, and they absorb less sunlight as heat. Color names like green or cold do not carry any temperature.',
            },
          ],
          record: 'In your own words: name two ways a street tree cools the people walking under it.',
          after: 'A shaded sidewalk and a white roof are not luxuries. They are cooling the city, for free, all summer.',
        },
      },
      { say: 'Now rain. On soil, water soaks in. On pavement and roofs, which are impervious, it runs off, fast, into the storm drains.' },
      { say: 'Fast runoff means floods in heavy storms. In older cities with combined sewers, it can overwhelm the system and push sewage into rivers.' },
      {
        say: 'Green infrastructure lets water soak in or slow down, close to where it falls. There are four common tools.',
        board: {
          title: 'Green infrastructure tools',
          lines: [
            'Street trees: shade, and roots that take up water',
            'Rain garden: a shallow planted dip that soaks up runoff',
            'Permeable paving: water passes through into the ground',
            'Green roof: a planted roof that holds water and cools',
          ],
        },
      },
      {
        check: {
          ask: 'A parking lot floods in every storm. Which fix works with the water, not against it?',
          replies: ['Make the storm drain bigger and repave with more asphalt', 'Ban rain', 'Replace some paving with a planted dip that soaks up the runoff'],
          right: 2,
          why: 'A planted dip, such as a rain garden, lets the water soak in on the spot. Bigger drains only move the flood downstream.',
        },
      },
      {
        say: 'Now size one. Rain on a flat surface is a depth over an area. One inch of rain on a thousand square feet of roof is 623 gallons.',
        board: {
          title: 'How much water a roof sheds',
          lines: [
            '1 inch of rain on 1 square foot = 0.623 gallons',
            '1,000 sq ft × 0.623 = 623 gallons per inch of rain',
            'Rain garden storage should hold the storm’s runoff',
            'Roof area × 0.623 × inches of rain = gallons',
          ],
        },
      },
      {
        solve: {
          title: 'Water from a roof',
          prompt: 'A house roof covers 1,500 square feet. In a storm that drops 1 inch of rain, one square foot sheds 0.623 gallons per inch. How many gallons of runoff does the roof send to the rain garden?',
          answer: 934.5,
          tolerance: 5,
          unit: 'gallons',
          hints: [
            'Multiply the roof area by 0.623 gallons per square foot, for 1 inch of rain.',
            '1,500 × 0.623 = ?',
          ],
          solution: '1,500 sq ft × 0.623 gallons per sq ft per inch × 1 inch = 934.5 gallons of runoff.',
          after: 'Nearly a thousand gallons from one roof in one storm. A garden sized to hold that keeps it out of the sewer.',
        },
      },
      { say: 'To size the bowl, turn gallons into cubic feet: 7.48 gallons make one. So 934.5 gallons is 125 cubic feet. At 6 inches deep: 250 square feet.' },
      { say: 'Real designs use the local storm, the soil and a safety margin. A rain garden is a shallow bowl, so the water drains away within a day or two.' },
      { say: 'Why drain within a day or two? Standing water breeds mosquitoes and kills plants that cannot live wet. The garden should be dry between storms.' },
      { say: 'Where you put them matters. Neighborhoods with the fewest trees are often the hottest and the poorest. Planting there first does the most good.' },
      {
        check: {
          ask: 'A city has money to plant 2,000 trees. Which plan does the most for heat?',
          replies: ['Plant them evenly across every neighborhood', 'Plant them first where there is the least shade and the highest heat', 'Plant them where land is cheapest'],
          right: 1,
          why: 'The people in hot, shadeless neighborhoods gain the most, and tend to have the fewest cooling choices. Targeting by need beats spreading evenly or buying cheap land.',
        },
      },
      {
        note: {
          prompt: 'Look at your street. Where does rain go when it falls, and where is the hottest surface you walk on?',
        },
      },
      { pause: PAUSE },
      { say: 'A word of warning: trees need water and care for years. Plant what the budget can keep alive. Next, climate risk: heat, flood, fire.' },
    ],
    recap: [
      'Dark pavement and few plants make the heat island. Trees cool by shade and by evaporation.',
      'Impervious surfaces send rain off fast, causing floods and sewer overflows.',
      'Street trees, rain gardens, permeable paving and green roofs slow, soak and cool.',
      'Runoff gallons = roof area × 0.623 × inches of rain. Volume ÷ depth gives a garden’s area. Plant first where shade is least.',
    ],
    words: [
      { term: 'heat island', means: 'a city area that stays warmer than its surroundings because of pavement and few plants' },
      { term: 'impervious', means: 'not letting water through, like pavement and roofs' },
      { term: 'runoff', means: 'rain that flows over the ground instead of soaking in' },
      { term: 'rain garden', means: 'a shallow planted dip that soaks up runoff from roofs and paving' },
      { term: 'permeable paving', means: 'paving that lets water pass through into the ground' },
      { term: 'canopy', means: 'the cover of tree leaves, measured as a share of the ground' },
    ],
    homework: {
      deed: 'Map the shade and the runoff on one block',
      how: 'Walk one block near you on a sunny day. Note which sidewalks are shaded and which are bare. On paper, sketch where rain would run from a roof or parking lot. Measure a roof or lot in rough square feet, multiply by 0.623, and say how many gallons one inch of rain would send down the drain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up302-3',
    title: 'Climate risk: heat, flood, fire and who is exposed',
    minutes: 13,
    goals: [
      'Break risk into hazard, exposure and vulnerability',
      'Read a flood probability across the life of a mortgage',
      'Stack maps to find who in a city is most at risk',
    ],
    steps: [
      {
        say: 'Climate planning begins with a question: what could go wrong here, and to whom? Today you learn to answer it with maps and numbers.',
        board: {
          title: 'UP 302 · Lesson 3: Climate risk',
          lines: [
            'Risk = hazard, exposure, vulnerability',
            'Heat, flood, wildfire',
            'Probabilities that add up over years',
            'Today: stack the maps',
          ],
        },
      },
      {
        say: 'Risk has three parts. The hazard is what could happen. Exposure is who and what is in its path. Vulnerability is how badly they would be hurt.',
        board: {
          title: 'The three parts of risk',
          lines: [
            'Hazard: a heat wave, a flood, a fire',
            'Exposure: the people and buildings in the way',
            'Vulnerability: age, health, income, a cool place to go',
            'Same hazard, different risk',
          ],
        },
      },
      { say: 'One heat wave is a hazard for everyone, but not the same risk. A healthy worker with air conditioning is far safer than an older person alone without.' },
      {
        say: 'Heat is one of the deadliest weather hazards in the U.S. It hits older adults, outdoor workers, and people without cooling. Hot nights are the danger.',
        board: {
          title: 'Who heat hurts most',
          lines: [
            'Older adults, especially living alone',
            'Outdoor workers and people with no shade',
            'Homes with no air conditioning',
            'Hot nights: the body cannot recover',
          ],
        },
      },
      { say: 'Why nights? A body cools down while it sleeps. If the bedroom stays hot all night, the stress builds up into the next day.' },
      { say: 'Flood is the second. Heavy rain can flood a street far from any river, and a river can rise slowly over days. Each needs its own plan.' },
      {
        say: 'Maps of flood zones show a 100-year flood. It does not mean one flood every hundred years. It means a 1 percent chance in any year.',
        board: {
          title: 'The "100-year flood"',
          lines: [
            '1% chance in any one year',
            'Chance of at least one in n years = 1 − 0.99ⁿ',
            '10 years: 1 − 0.904 = about 10%',
            'Small each year, large over a long time',
          ],
        },
      },
      {
        check: {
          ask: 'A house sits in a 100-year floodplain. The mapped flood just happened last year. Is it safe from another for 99 years?',
          replies: ['Yes, it has had its share', 'Yes, since the map would be redrawn', 'No. The chance is still 1 percent each year'],
          right: 2,
          why: 'Each year is a fresh draw with a 1 percent chance, whatever happened before. The name describes a probability, not a schedule.',
        },
      },
      {
        solve: {
          title: 'Flood over a mortgage',
          prompt: 'A home is in a 100-year floodplain: a 1% chance of flooding each year. What is the chance of at least one flood in a 30-year mortgage? Use 1 − 0.99³⁰, with 0.99³⁰ ≈ 0.740. Give the percent.',
          answer: 26,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['26%'],
          hints: [
            'The chance of NO flood in one year is 0.99. Thirty years in a row: 0.99 to the 30th power.',
            'The problem gives 0.99³⁰ ≈ 0.740. Chance of at least one flood is 1 − 0.740.',
          ],
          solution: 'Chance of no flood in 30 years = 0.99³⁰ ≈ 0.740. Chance of at least one flood = 1 − 0.740 = 0.26, which is 26 percent.',
          after: 'About one in four. A mortgage is longer than the odds sound.',
        },
      },
      { say: 'One more fact. Flood maps mostly show rivers and coasts. Heavy rain can flood places outside any mapped zone. Plan for the water, not just the map.' },
      {
        lab: {
          title: 'Stacking the risk maps',
          at: 2,
          intro: 'Back to Marco’s map table. His own words: stack the layers, and you see who is in harm’s way. Let’s do it.',
          steps: [
            {
              do: 'Switch on the summer heat layer',
              see: 'Three zones glow hot: the downtown core, the old mill district, and the east side by the rail yards. The hills to the west stay cool.',
            },
            {
              do: 'Add the flood zones',
              see: 'The river’s floodplain cuts through the mill district and the east side. Downtown is dry. The overlap of heat and flood is the mill district and the east side.',
            },
            {
              do: 'Add who lives there',
              see: 'The mill district: many adults over 75 living alone, one in three households with no air conditioning, and low incomes. Downtown: mostly newer, cooled apartments.',
            },
            {
              do: 'Pick the highest-risk tract',
              ask: 'Which tract is the highest risk of the three Marco circles?',
              replies: ['Mill district: hot, floods, many elders without cooling', 'Downtown: hot, but dry and cooled', 'West hills: cool, dry, with high incomes'],
              right: 0,
              why: 'It has the hazard twice, the people in the way, and the least ability to cope. Risk grows with all three parts, not just the hazard.',
            },
          ],
          record: 'In your own words: why is hazard alone not enough to say where risk is highest?',
          after: 'Hazard says where. Exposure and vulnerability say who. A plan needs both.',
        },
      },
      { say: 'A map of heat or flood alone can mislead. Marco’s habit is to always ask of any hazard map: and who lives there? Then he adds that layer.' },
      { say: 'Wildfire adds a third map. The wildland-urban interface is where homes meet brush and forest. Embers can blow a mile or more and ignite a house.' },
      {
        say: 'The fixes are plain: clear brush near the house, fit ember-resistant vents and a fire-resistant roof, and plan roads for evacuation.',
        board: {
          title: 'Wildfire: three fixes',
          lines: [
            'Defensible space: clear brush and dead plants near the house',
            'Home hardening: ember-resistant vents, noncombustible roof',
            'Evacuation: more than one way out of every area',
            'Smoke reaches people far from the flames',
          ],
        },
      },
      {
        check: {
          ask: 'Which one is a fix for vulnerability and not for hazard or exposure?',
          replies: ['Moving a building out of the floodplain', 'Opening cooling centers and checking on elders during heat waves', 'Building a levee'],
          right: 1,
          why: 'Cooling centers and wellness checks help people cope when the hazard comes. Moving buildings changes exposure, and a levee holds back the hazard.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the same heat wave carry different risk for different people?',
          look: ['vulnerability', 'exposure', 'cooling', 'age'],
          model: 'Risk depends on who is in the way and how well they can cope. An older person alone with no air conditioning is much more at risk than a young worker in a cooled home, though the hazard is the same.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: what to do about it. A map is not a plan, so we turn it into actions a council can pass.' },
    ],
    recap: [
      'Risk has three parts: hazard, exposure and vulnerability. Same hazard, different risk.',
      'A 100-year flood is a 1 percent chance each year. Over 30 years it is about 26 percent.',
      'Heat, flood and wildfire hit older people, outdoor workers and low-income households hardest.',
      'Stack the maps. Hazard shows where; exposure and vulnerability show who.',
    ],
    words: [
      { term: 'hazard', means: 'a harmful event such as a heat wave, flood or fire' },
      { term: 'exposure', means: 'the people and property in a hazard’s path' },
      { term: 'vulnerability', means: 'how badly someone would be hurt, and how well they can cope' },
      { term: 'floodplain', means: 'low land next to a river that floods when the river rises' },
      { term: 'wildland-urban interface', means: 'the edge where homes meet wild brush or forest' },
    ],
    homework: {
      deed: 'Look up the climate risks at your address',
      how: 'Open FEMA’s flood map service and enter your address, or a place you know. Note its flood zone. Then look up your county’s heat or wildfire risk on a federal or state site. Write which of the three parts of risk you could change, and which you could not.',
      link: 'https://msc.fema.gov/portal/home',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up302-4',
    title: 'From plan to action: codes, budgets and measuring',
    minutes: 13,
    goals: [
      'Say what a climate action plan must contain',
      'Compute the cut a target requires and the cost per ton of an action',
      'Write one action a council could adopt, with an owner, a date and a measure',
    ],
    steps: [
      {
        say: 'A plan that sits on a shelf cuts nothing. Today is the last lesson: how a city turns what we found into things it actually does.',
        board: {
          title: 'UP 302 · Lesson 4: Plan to action',
          lines: [
            'What a climate action plan holds',
            'Ways to act: codes, budgets, projects',
            'Cost per ton: comparing actions',
            'Measure what you promised',
          ],
        },
      },
      {
        say: 'A climate action plan has five parts. First you count where you are. Then you set a target and choose actions. Then you fund them and keep score.',
        board: {
          title: 'Parts of a climate action plan',
          lines: [
            '1. Inventory: tons of CO₂ now, by source',
            '2. Target: how much less, by when',
            '3. Actions: each with an owner and a date',
            '4. Funding: where the money comes from',
            '5. Monitoring: measure it and report every year',
          ],
        },
      },
      { say: 'The inventory is arithmetic: activity times emission factor. Gallons burned times kg per gallon is what you did in lesson one, for a whole city.' },
      { say: 'Careful with the word below. Forty percent below a base of 2,000,000 tons leaves 60 percent of it standing. Many students subtract the wrong thing.' },
      { say: 'Targets are written as a cut from a base year. Fifty percent below 2005 by 2030 is the sort of thing you see. Base and year both have to be named.' },
      {
        solve: {
          title: 'What the target requires',
          prompt: 'A city emitted 2,000,000 tons of CO₂ in its base year. Its target is 40% below that. Now it emits 1,640,000 tons. How many more tons must it cut to reach the target?',
          answer: 440000,
          tolerance: 1000,
          unit: 'tons',
          accept: ['440,000 tons'],
          hints: [
            'First the target level: 40% below 2,000,000 means 60% of it remains.',
            '0.60 × 2,000,000 = 1,200,000. Subtract that from today’s 1,640,000.',
          ],
          solution: 'Target = 2,000,000 × (1 − 0.40) = 1,200,000 tons. Today 1,640,000. Cut needed = 1,640,000 − 1,200,000 = 440,000 tons.',
          after: 'Now every action in the plan can be weighed against 440,000 tons.',
        },
      },
      {
        check: {
          ask: 'A plan says "reduce emissions 30% by 2030." What is missing before anyone can check it?',
          replies: ['A picture of a smokestack', 'The base year the 30 percent is measured from', 'The mayor’s name'],
          right: 1,
          why: 'Thirty percent below what? The base year fixes the starting number. Without it, the target cannot be measured or judged.',
        },
      },
      {
        say: 'Cities act in four ways: codes and zoning, the budget, how the city runs its own buildings and vehicles, and partnerships.',
        board: {
          title: 'Four ways a city acts',
          lines: [
            'Codes and zoning: energy codes, EV-ready parking, tree rules',
            'Budget: the capital plan, bonds, state and federal grants',
            'Operations: city fleet, buildings, streetlights',
            'Partners: utilities, transit agency, schools, nonprofits',
          ],
        },
      },
      { say: 'What a city can do under its own authority differs by state. Some states limit local energy rules. So always check your state before you promise it.' },
      {
        lab: {
          title: 'Marco’s action cards',
          at: 0,
          intro: 'Come to the demonstration table. Marco has cards of possible actions with made-up numbers. Let’s rank them.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Card A: efficient streetlights, $50 per ton. Card B: heat pump rebates, $200 per ton. Card C: protected bike lanes, $400 per ton, and safer streets. Card D: street trees, $300 per ton, and cooler blocks.',
            },
            {
              do: 'Rank by cost per ton alone',
              ask: 'Which action cuts the most carbon for each dollar?',
              replies: ['Card C: bike lanes', 'Card D: street trees', 'Card A: streetlights', 'Card B: heat pump rebates'],
              right: 2,
              why: 'The lowest cost per ton cuts the most carbon per dollar. Cheapest first is the starting point of any ranking.',
            },
            {
              do: 'Add what the cost per ton does not count',
              ask: 'Why might a city still fund Cards C and D first?',
              replies: ['To waste money', 'They bring safety, shade and health that cost per ton ignores', 'The numbers are always wrong'],
              right: 1,
              why: 'Bike lanes and trees save lives and cool blocks too. Cost per ton counts carbon only, so good plans weigh these benefits and who gets them.',
            },
            {
              do: 'Check the spend',
              see: 'With $1,000,000, Card A buys 20,000 tons. Card D buys 3,333 tons, plus shade where it is scarcest. The council chooses a mix, not a single card.',
            },
          ],
          record: 'In your own words: when would you pick an action that costs more per ton?',
          after: 'Cost per ton is one number. A good plan reads it with the others in view.',
        },
      },
      { say: 'Here is the cost-per-ton arithmetic. A $3 million program that saves 5,000 tons a year for 10 years saves 50,000 tons. That is $60 a ton.' },
      {
        check: {
          ask: 'An $8 million program saves 20,000 tons of CO₂ a year for 10 years. What is its cost per ton?',
          replies: ['$400', '$4,000', '$40', '$4'],
          right: 2,
          why: 'Total saved = 20,000 × 10 = 200,000 tons. $8,000,000 ÷ 200,000 = $40 a ton. Forgetting the 10 years gives $400.',
        },
      },
      { say: 'Now the part that makes plans real: every action needs an owner, a date and a measure. "The city should do more" cannot fail, so it cannot succeed.' },
      {
        code: {
          title: 'Write an action a council could adopt',
          kind: 'write',
          prompt: 'Write one action for a city climate plan on street trees. Name who does it, what they do, by what year, with what money, and how it will be measured.',
          starter: 'The city should do more about trees.',
          tests: [
            { name: '25 to 90 words', words: [25, 90] },
            { name: 'Names a year', uses: '\\b20\\d\\d\\b' },
            { name: 'Names who does it', uses: '\\b(department|office|city staff|public works|council|commission)\\b', flags: 'i' },
            { name: 'Names a number of trees or amount of money', uses: '\\d' },
            { name: 'Names the money (a dollar figure or a fund)', uses: '\\$|\\b(fund|funded|funding|paid|budget|grant|bond)', flags: 'i' },
            { name: 'Says how it will be measured or reported', uses: '\\b(measure|track|report|percent|canopy)\\b', flags: 'i' },
            { name: 'No vague words like should, hope or try', lacks: '\\b(should|hope|try|aim|encourage)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a date and an owner: "By 2030, the Public Works Department will…"',
            'Add a number, the money or source, and how you will report progress, such as canopy percent each year.',
          ],
          solution: 'By 2030, the Public Works Department will plant 5,000 street trees in the neighborhoods with the least shade, paid for with $2 million from the capital budget. The department will measure canopy cover each year and report the percent to the council.',
          review: 'Look for: an owner, a verb, a number, a year, a funding source and a measure. Avoid vague wording that cannot be checked.',
          after: 'That is an action a council can vote on and the public can check.',
        },
      },
      {
        say: 'The last step is the one cities skip: measure and report every year. Trees planted is an output. Canopy cover and cooler blocks are the outcome.',
        board: {
          title: 'Output or outcome?',
          lines: [
            'Output: what the city did (5,000 trees planted)',
            'Outcome: what changed (canopy up, blocks cooler)',
            'Report both, every year, in public',
            'If the outcome lags, change the action',
          ],
        },
      },
      { say: 'Outputs are easy to count and tempting to brag about. Outcomes are the point. A tree that dies in year two is an output and no outcome.' },
      {
        explain: {
          ask: 'In your own words: why must an action in a plan have an owner, a date and a measure?',
          look: ['owner', 'date', 'measure', 'accountable'],
          model: 'Without an owner no one is responsible, without a date nothing is due, and without a measure no one can tell whether it worked. Together they let the public hold the city to what it promised.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course. Form and carbon, green and water, risk and who bears it, and the plan that acts on it. Go and look at your own city this way.' },
    ],
    recap: [
      'A climate plan holds an inventory, a target, actions, funding and monitoring.',
      'Target level = base × (1 − cut). The needed cut is today’s emissions minus that level.',
      'Cost per ton = program cost ÷ total tons saved. Weigh it with safety, health and equity.',
      'Every action needs an owner, a date and a measure. Report outcomes, not only outputs.',
    ],
    words: [
      { term: 'inventory', means: 'a count of a city’s emissions by source in a given year' },
      { term: 'base year', means: 'the year a target’s cut is measured from' },
      { term: 'cost per ton', means: 'what an action costs for each ton of carbon dioxide it saves' },
      { term: 'capital budget', means: 'the part of a city’s budget that pays for buildings, streets and other lasting projects' },
      { term: 'output and outcome', means: 'what was done (trees planted) versus what changed (canopy, cooler blocks)' },
    ],
    homework: {
      deed: 'Read your city’s climate plan and grade one action',
      how: 'Search for your city’s or county’s climate action plan or sustainability plan. Choose one action in it. Does it name an owner, a date, a number, funding and a measure? Write what is missing, and rewrite the action so a council could vote on it and the public could check it.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Two towns have the same population. In one, homes, shops and a bus stop sit close together. Which statement best fits the evidence on driving?',
    replies: ['Residents of the compact town tend to drive fewer miles', 'Residents of both drive the same distance', 'Residents of the spread-out town drive less', 'Layout has no effect on travel'],
    right: 0,
    why: 'Short distances and nearby destinations turn car trips into walks, bikes and bus rides, so compact places usually mean fewer miles.',
  },
  {
    ask: 'A car drives 15,000 miles a year at 30 miles per gallon. At 8.89 kg of CO₂ per gallon, about how many kilograms of CO₂ a year?',
    replies: ['1,778', '2,667', '8,890', '4,445'],
    right: 3,
    why: '15,000 ÷ 30 = 500 gallons. 500 × 8.89 = 4,445 kg.',
  },
  {
    ask: 'Why can swapping a gas furnace for a heat pump cut emissions even before the grid gets cleaner?',
    replies: ['A heat pump burns gas more cleanly', 'It makes the electricity itself', 'It moves heat, so it delivers more heat per unit of energy used', 'It heats only half the house'],
    right: 2,
    why: 'A heat pump moves heat rather than making it, and so can deliver about three units of heat for each unit of electricity.',
  },
  {
    ask: 'Why does a sunny lawn stay cooler than sunny asphalt?',
    replies: ['Plants and soil cool by evaporating water and absorb less sunlight as heat', 'Grass is a cooler color', 'Asphalt is made of water', 'Lawns are never in the sun'],
    right: 0,
    why: 'Evaporation carries heat away from plants and moist soil, while dark asphalt absorbs sunlight and gives it off as heat.',
  },
  {
    ask: 'A roof of 2,000 square feet sheds 0.623 gallons per square foot per inch of rain. How much runoff from a 1-inch storm?',
    replies: ['623 gallons', '1,000 gallons', '3,210 gallons', '1,246 gallons'],
    right: 3,
    why: '2,000 × 0.623 = 1,246 gallons.',
  },
  {
    ask: 'A city can plant 1,000 trees. Which choice does the most to reduce heat risk?',
    replies: ['Spread them evenly in every neighborhood', 'Plant where shade is least and heat and vulnerability are highest', 'Plant where land is cheapest', 'Plant only in parks'],
    right: 1,
    why: 'The benefit is largest where the heat, and the people least able to cope with it, are concentrated.',
  },
  {
    ask: 'In the risk framework, an older adult living alone with no air conditioning during a heat wave illustrates which part?',
    replies: ['Hazard', 'Vulnerability', 'A base year', 'Mitigation'],
    right: 1,
    why: 'Vulnerability is how badly someone would be hurt and how well they can cope. The heat wave is the hazard.',
  },
  {
    ask: 'What does a "100-year flood" mean?',
    replies: ['A flood that happens every hundred years exactly', 'A flood that cannot happen for a hundred years after one', 'A 1 percent chance of that flood in any given year', 'A flood a hundred feet deep'],
    right: 2,
    why: 'It is a probability of 1 percent each year, with no schedule. Over a 30-year mortgage, the chance of at least one is about 26 percent.',
  },
  {
    ask: 'A city emitted 800,000 tons in its base year and targets 50% below that. It now emits 620,000 tons. How many more tons must it cut?',
    replies: ['220,000', '120,000', '180,000', '400,000'],
    right: 0,
    why: 'Target = 400,000 tons. 620,000 − 400,000 = 220,000 tons still to cut.',
  },
  {
    ask: 'Which is the best-written action for a climate plan?',
    replies: ['The city should try to cut emissions.', 'We hope to plant trees someday.', 'The council is committed to a greener future.', 'By 2030 the Transit Agency will add 40 miles of bus lanes with a $20 million bond and report yearly.'],
    right: 3,
    why: 'It names an owner, a number, a date, money and a measure. The others use vague words that cannot be checked.',
  },
];
