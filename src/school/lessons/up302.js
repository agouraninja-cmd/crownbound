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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'up302-5',
    title: 'A city’s carbon count, worked',
    minutes: 13,
    goals: [
      'Read a city’s emissions table by sector and per person',
      'Compute the carbon from a city’s total miles driven',
      'Catch the unit and comparison mistakes that spoil a count',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now you work with real-looking numbers until you trust yourself. Bring a pencil and a calculator.',
        board: {
          title: 'UP 302 · Lesson 5: The carbon count, worked',
          lines: [
            'Case: the city of Riverton, 80,000 people',
            'Read the table by sector',
            'Compute driving carbon from miles',
            'Catch the common mistakes',
          ],
        },
      },
      { say: 'Riverton is made up, but its table looks like the ones real cities publish. The count is called an inventory, and it covers one year.' },
      {
        say: 'Here is Riverton’s inventory for last year, in metric tons of carbon dioxide equivalent. Read it from the top.',
        board: {
          title: 'Riverton inventory (metric tons CO₂e)',
          lines: [
            'Transportation: 420,000',
            'Homes: 260,000 · Businesses: 220,000',
            'Waste: 40,000 · Other: 60,000',
            'Total: 1,000,000 · People: 80,000',
          ],
        },
      },
      { say: 'First reading: the share. Transportation is 420,000 of 1,000,000, so 42 percent. That tells you where the biggest lever is.' },
      { say: 'Second reading: per person. 1,000,000 tons divided by 80,000 people is 12.5 tons each. Per person lets you compare a growing city fairly.' },
      {
        check: {
          ask: 'Homes and businesses together make 480,000 of Riverton’s 1,000,000 tons. What share is that?',
          replies: ['4.8 percent', '48 percent', '52 percent'],
          right: 1,
          why: '480,000 ÷ 1,000,000 = 0.48, which is 48 percent. Buildings are close behind travel, just as in unit one.',
        },
      },
      {
        say: 'Now build the transportation line yourself. Planners start with vehicle miles traveled, called VMT, from the state or the regional planning agency.',
        board: {
          title: 'From miles to tons',
          lines: [
            'gallons = VMT ÷ average miles per gallon',
            'kg CO₂ = gallons × 8.89',
            'metric tons = kg ÷ 1,000',
            'Write the source and the year beside each number',
          ],
        },
      },
      {
        solve: {
          title: 'Riverton’s driving, in tons',
          prompt: 'Cars in Riverton drive 500,000,000 miles a year. The average car gets 25 miles per gallon. Gasoline makes 8.89 kg of CO₂ a gallon. How many metric tons of CO₂ is that?',
          answer: 177800,
          tolerance: 200,
          unit: 'metric tons',
          accept: ['177,800 tons'],
          hints: [
            'Gallons first: 500,000,000 ÷ 25.',
            '20,000,000 gallons × 8.89 kg = 177,800,000 kg. Divide by 1,000 for metric tons.',
          ],
          solution: '500,000,000 ÷ 25 = 20,000,000 gallons. 20,000,000 × 8.89 = 177,800,000 kg. ÷ 1,000 = 177,800 metric tons of CO₂.',
          after: 'That is one line of a real inventory, done by hand. The software does the same arithmetic.',
        },
      },
      { say: 'Now the mistakes. The first is mixing tons. A metric ton is 1,000 kilograms, about 2,205 pounds. A U.S. short ton is 2,000 pounds.' },
      { say: 'Cities report in metric tons. If one table is in short tons and another in metric, your comparison is off by about ten percent.' },
      {
        say: 'Keep this list beside you whenever you check a count, yours or anyone else’s.',
        board: {
          title: 'Four mistakes to catch',
          lines: [
            'Short tons mixed with metric tons',
            'The same electricity counted twice',
            'Two years compared with different methods',
            'Totals compared when the population grew',
          ],
        },
      },
      { say: 'A changed method is the sneaky one. If the state revised its miles-driven model, last year and this year are not measured with the same ruler.' },
      { say: 'Good inventories recalculate the base year with the new method, and say so in a footnote. Look for that footnote.' },
      { say: 'Double counting happens with electricity. If a power plant sits inside the city, count its fuel or the power used, never both.' },
      {
        solve: {
          title: 'Did Riverton really improve?',
          prompt: 'In its base year Riverton had 70,000 people and emitted 1,100,000 tons. Now it has 80,000 people and emits 1,000,000 tons. By what percent did emissions per person fall? Round to one decimal.',
          answer: 20.5,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Per person then: 1,100,000 ÷ 70,000. Per person now: 1,000,000 ÷ 80,000.',
            'Then 15.71 and 12.5. The fall is (15.71 − 12.5) ÷ 15.71.',
          ],
          solution: 'Then: 1,100,000 ÷ 70,000 = 15.71 tons each. Now: 12.5 tons each. Fall = (15.71 − 12.5) ÷ 15.71 = 0.205, about 20.5 percent. The total fell only 9 percent.',
          after: 'Say both numbers in a report: the total, which the climate cares about, and per person, which shows the effort.',
        },
      },
      {
        check: {
          ask: 'A city’s total emissions stayed flat while its population grew 15 percent. What is the honest summary?',
          replies: ['Nothing changed', 'Emissions per person fell, but the total did not', 'Emissions doubled'],
          right: 1,
          why: 'More people made the same total, so each person emits less. But the air only feels the total, so a target still needs real cuts.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a report give both total emissions and emissions per person?',
          look: ['total', 'per person', 'population', 'compare'],
          model: 'The total is what the climate feels and what targets are set on. Per person shows whether each resident is emitting less, which is fair when the city grows.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we practice with trees: how much shade a neighborhood has, and how many trees it would take to close the gap.' },
    ],
    recap: [
      'An inventory counts one year of emissions by sector. Read it by share and by person.',
      'Driving carbon: VMT ÷ miles per gallon × 8.89 kg, then ÷ 1,000 for metric tons.',
      'Catch mixed tons, double-counted power, changed methods and population growth.',
      'Report both the total and the amount per person, and name every source.',
    ],
    words: [
      { term: 'CO₂e', means: 'carbon dioxide equivalent: all greenhouse gases counted as the CO₂ that would warm as much' },
      { term: 'VMT', means: 'vehicle miles traveled: the total miles driven in an area in a year' },
      { term: 'metric ton', means: '1,000 kilograms, about 2,205 pounds' },
      { term: 'per capita', means: 'per person: a total divided by the population' },
      { term: 'double counting', means: 'counting the same emissions twice, under two headings' },
    ],
    homework: {
      deed: 'Read a real city’s emissions inventory and check one number',
      how: '1. Search for "greenhouse gas inventory" and the name of your city, county or a large city near you.\n2. Find the table by sector. Write the year, the total, the largest sector and its share.\n3. Divide the total by the population to get tons per person.\n4. Write whether it is in metric or short tons, and one thing you would ask the authors.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'up302-6',
    title: 'Closing the shade gap: tree canopy, worked',
    minutes: 13,
    goals: [
      'Compute a neighborhood’s tree canopy cover',
      'Estimate how many trees it takes to reach a canopy goal',
      'Choose where to plant first, and avoid the usual planting mistakes',
    ],
    steps: [
      {
        say: 'In lesson two you saw why shade matters. Today you put numbers on it, the way a city forester or planner does for a canopy plan.',
        board: {
          title: 'UP 302 · Lesson 6: The shade gap',
          lines: [
            'Canopy cover: what share is shaded by trees',
            'The gap to a goal, in acres',
            'How many trees close it',
            'Where to plant first',
          ],
        },
      },
      { say: 'Why bother? The EPA says shaded surfaces can be 20 to 45 degrees Fahrenheit cooler than the peak of the same surface in sun.' },
      {
        say: 'Canopy cover is the share of the land, seen from above, that is under tree leaves. It is measured from aerial photos.',
        board: {
          title: 'Canopy cover, worked',
          lines: [
            'canopy % = canopy area ÷ land area',
            'Eastside: 30 acres of canopy on 200 acres = 15%',
            'Goal 30%: needs 60 acres, so the gap is 30 acres',
            '1 acre = 43,560 square feet',
          ],
        },
      },
      { say: 'Many U.S. cities set canopy goals between 30 and 40 percent. The right number depends on climate. A desert city will not match a forest city.' },
      {
        say: 'Now trees. A medium tree at maturity has a crown about 30 feet across. That shades about 700 square feet: pi times 15 squared.',
        board: {
          title: 'Trees to close a gap',
          lines: [
            'gap in sq ft = gap in acres × 43,560',
            'trees = gap ÷ crown area of one mature tree',
            'Medium tree: about 700 sq ft of crown',
            'Round up: you cannot plant part of a tree',
          ],
        },
      },
      {
        solve: {
          title: 'How many trees?',
          prompt: 'Northside covers 100 acres and has 12 acres of canopy. The goal is 25%. Each mature tree will shade about 700 square feet. How many trees must grow to maturity to reach the goal? (1 acre = 43,560 sq ft.)',
          answer: 809,
          unit: 'trees',
          hints: [
            'The goal is 25 acres of canopy, so the gap is 25 − 12 = 13 acres.',
            '13 × 43,560 = 566,280 sq ft. Divide by 700 and round up.',
          ],
          solution: 'Goal: 25% of 100 acres = 25 acres. Gap: 13 acres × 43,560 = 566,280 sq ft. 566,280 ÷ 700 = 808.97, so 809 trees.',
          after: 'And that is trees that live to maturity. The planting number is higher.',
        },
      },
      { say: 'Check the answer by sense. Northside is 100 acres. About eight trees an acre at maturity is a lot, but streets, yards and parks can hold it.' },
      { say: 'Here is the first mistake. Young trees die. Many programs plan for losses, so they plant more than the math says, and they water for the first years.' },
      {
        check: {
          ask: 'You need 800 mature trees and expect 20 percent of new plantings to die. About how many should you plant?',
          replies: ['640', '800', '1,000'],
          right: 2,
          why: 'If 20 percent die, 80 percent survive. 800 ÷ 0.8 = 1,000 trees planted to get 800 that live.',
        },
      },
      { say: 'The second mistake is counting a sapling as canopy. A new street tree shades almost nothing for years. Report planted and grown apart.' },
      { say: 'Trees also need soil. A large tree in a city sidewalk needs far more rooting room than a small square pit gives it.' },
      { say: 'The third is the wrong spot. A big tree under power lines will be cut back hard. A tree in a tiny pit with poor soil stays small and dies young.' },
      {
        lab: {
          title: 'Where to plant first',
          at: 2,
          intro: 'Come to the map table. Marco has the canopy layer of Northside, and the layers of income and age. Let’s choose where trees go first.',
          steps: [
            {
              do: 'Show the canopy layer',
              see: 'The north end, with large lots, is green. The south end, with apartments and a wide road, is mostly gray pavement.',
            },
            {
              do: 'Add the layers of income and age',
              see: 'The south end has lower incomes and more residents over 65. It is the hottest part of the map at 4 PM.',
            },
            {
              do: 'Choose the first planting area',
              ask: 'Where should the first 300 trees go?',
              replies: ['The north end, where trees grow well already', 'The south end, where heat and need are highest', 'Spread evenly everywhere'],
              right: 1,
              why: 'Trees do the most good where heat is worst and people are least able to cope. In many U.S. cities, canopy follows income, so this also fixes an old unfairness.',
            },
            {
              do: 'Check the street before planting',
              ask: 'A planting spot sits under power lines. What do you do?',
              replies: ['Plant a large oak anyway', 'Plant a small species suited to space under wires', 'Skip trees on that street'],
              right: 1,
              why: 'Utilities publish lists of small trees for spots under wires. The right tree there lives long without heavy pruning.',
            },
          ],
          record: 'In your own words: why did we plant first where the canopy was lowest and the need highest?',
          after: 'That is how many city canopy plans now choose: by heat and need, not by who asks first.',
        },
      },
      {
        say: 'Tell the result in a short note to your boss: the gap, the number of trees, where first, and why.',
        board: {
          title: 'The note, in four lines',
          lines: [
            'Northside canopy 12%; goal 25%; gap 13 acres',
            'About 809 mature trees; plant about 1,000',
            'Start in the south end: hottest, highest need',
            'Small species under wires; water for 3 years',
          ],
        },
      },
      {
        check: {
          ask: 'A year after planting 1,000 trees, a press release says canopy rose to 25 percent. What is wrong?',
          replies: ['Nothing; the trees are in the ground', 'New trees shade almost nothing yet; canopy grows over many years', 'Canopy cannot be measured'],
          right: 1,
          why: 'Planting is an output; canopy is the outcome, and it takes years of growth. Say how many were planted and when the shade will come.',
        },
      },
      {
        note: {
          prompt: 'Write the three planting mistakes from today, and how you would catch each one.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, water. You will size a real rain garden, and learn where not to put one.' },
      { say: 'Before then, notice the trees on your way home. Which streets have them, and which do not? That pattern is the map you just read.' },
    ],
    recap: [
      'Canopy cover = canopy area ÷ land area. The gap is the goal minus what is there now.',
      'Trees needed = gap in square feet ÷ one mature crown, rounded up. Plant extra for losses.',
      'Planted trees are an output; canopy is the outcome, and it takes years.',
      'Plant first where heat and need are highest, with the right tree for the spot.',
    ],
    words: [
      { term: 'canopy cover', means: 'the share of land, seen from above, that lies under tree leaves' },
      { term: 'canopy goal', means: 'the canopy cover a city aims to reach by a set year' },
      { term: 'crown', means: 'the leafy top of a tree' },
      { term: 'survival rate', means: 'the share of planted trees still alive after a set time' },
    ],
    homework: {
      deed: 'Estimate the trees your own street would need',
      how: '1. Choose one block of your street. Pace or map its length and the sidewalk strips where a tree could stand.\n2. Count the street trees there now and note which are under wires.\n3. Count the open spots at least about 30 feet apart, and decide which need a small species.\n4. Write a four-line note like today’s: trees now, spots open, small or large, and who in your city plants street trees (search your city’s forestry or public works page).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'up302-7',
    title: 'Sizing a rain garden, and siting it safely',
    minutes: 13,
    goals: [
      'Compute the volume of runoff from a roof in a storm',
      'Size a rain garden’s area from that volume and its depth',
      'Check a site: soil, distance from the house, slope and buried lines',
    ],
    steps: [
      {
        say: 'In lesson two you found how many gallons a roof sheds. Today you turn that into a garden you could really dig, the right size and in the right place.',
        board: {
          title: 'UP 302 · Lesson 7: A rain garden, sized',
          lines: [
            'Volume of water from the roof',
            'Area of the garden from its depth',
            'Test the soil',
            'Check the site before you dig',
          ],
        },
      },
      { say: 'Real programs often size for a one-inch storm. Many storms in much of the U.S. are smaller, so a garden sized this way catches most rain over a year.' },
      {
        say: 'Work in cubic feet this time. Rain in inches becomes feet when you divide by 12. Then the water simply fills a shallow bowl.',
        board: {
          title: 'Sizing, worked',
          lines: [
            'volume (cu ft) = roof area × rain (in) ÷ 12',
            '1,200 sq ft × 1 ÷ 12 = 100 cu ft (about 748 gallons)',
            'area = volume ÷ ponding depth (ft)',
            'At 6 inches deep: 100 ÷ 0.5 = 200 sq ft',
          ],
        },
      },
      { say: 'Ponding depth is how deep water stands before it soaks in. Home rain gardens are usually shallow, about 4 to 8 inches, so they drain in a day or so.' },
      {
        check: {
          ask: 'You make the same garden 12 inches deep instead of 6 to save space. What is the risk?',
          replies: ['None; deeper holds more', 'Water stands too long, plants drown and mosquitoes can breed', 'The garden will be too dry'],
          right: 1,
          why: 'Deep water takes longer to soak in. Most guides want a rain garden empty within about a day or two, so keep it shallow and wide.',
        },
      },
      {
        solve: {
          title: 'Your turn: roof and driveway',
          prompt: 'A roof and driveway together drain 1,800 square feet toward the yard. Size for a 1-inch storm and a ponding depth of 6 inches. How many square feet should the rain garden be?',
          answer: 300,
          unit: 'square feet',
          hints: [
            'Volume = 1,800 × 1 ÷ 12 cubic feet.',
            '150 cubic feet ÷ 0.5 feet of depth.',
          ],
          solution: 'Volume = 1,800 × 1 ÷ 12 = 150 cubic feet. Area = 150 ÷ 0.5 = 300 square feet, for example 10 feet by 30 feet.',
          after: 'Right. Shape it long and across the slope, so water spreads out.',
        },
      },
      {
        say: 'Now the soil. Water must soak in. A simple test: dig a hole about a foot deep, fill it with water, and time how fast it drains.',
        board: {
          title: 'The soak test',
          lines: [
            'Dig a hole about 1 foot deep where the garden will go',
            'Fill with water; let it drain; fill again',
            'Measure the drop after an hour, then after a day',
            'Still standing after a day? Pick another spot',
          ],
        },
      },
      { say: 'Do the soak test on a dry day, not right after rain, or the soil is already full and the test reads too slow.' },
      { say: 'Heavy clay drains slowly. Extension guides then suggest a larger, shallower garden, better soil mixed in, or another spot.' },
      {
        say: 'Last, the site checklist. Every item is about safety or the house. Get one wrong and the garden causes harm.',
        board: {
          title: 'Before you dig',
          lines: [
            'Call 811 a few days ahead: buried lines get marked free',
            'At least 10 feet from the house foundation',
            'Not over a septic system or its drain field',
            'Gentle slope, and water never sent onto a neighbor',
          ],
        },
      },
      { say: '811 is the national call-before-you-dig number in the U.S. Gas and power lines can sit a foot under a lawn. Never dig without the marks.' },
      { say: 'The foundation rule protects the basement. Water held against a wall finds its way in. Ten feet away, it soaks into the ground instead.' },
      {
        check: {
          ask: 'A friend wants to put a rain garden right beside the house, where the downspout empties. What do you say?',
          replies: ['Good idea; that is where the water is', 'Move it at least 10 feet away and carry the water there with a pipe or swale', 'Rain gardens must be next to the house'],
          right: 1,
          why: 'Water pooled beside a foundation can leak into a basement. A pipe or a shallow swale carries the water to a safe spot.',
        },
      },
      {
        lab: {
          title: 'Placing the garden on a model lot',
          at: 1,
          intro: 'Come to the model city. Marco has one house lot built at large scale, with its downspouts, driveway and the buried lines drawn on top.',
          steps: [
            {
              do: 'Pour a measured storm on the roof',
              see: 'Water runs down two downspouts, across the lawn and into the street gutter in seconds.',
            },
            {
              do: 'Show the marked utility lines',
              see: 'A gas line runs from the street to the house along the left side. A water line runs down the middle of the front lawn.',
            },
            {
              do: 'Pick the spot',
              ask: 'Where should the 300-square-foot garden go?',
              replies: ['Against the foundation, by the downspout', 'On the right side of the yard, 12 feet from the house, clear of the lines', 'Right over the gas line, where the lawn dips'],
              right: 1,
              why: 'It is far enough from the foundation, off the buried lines, and on the downhill path of the water. A pipe or swale can carry the downspout to it.',
            },
            {
              do: 'Pour the storm again',
              see: 'Water runs to the garden, stands a few inches deep, and the street gutter stays nearly dry.',
            },
          ],
          record: 'In your own words: what three things decided where the garden went?',
          after: 'That is the whole craft: right size, right soil, right spot. The plants are the easy part.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you size a rain garden for a roof?',
          look: ['area', 'inch', 'volume', 'depth'],
          model: 'Multiply the roof area by the rain in inches and divide by 12 to get cubic feet. Divide that by the ponding depth in feet to get the garden’s area.',
        },
      },
      { pause: PAUSE },
      { say: 'For plants, ask your county’s extension office for a native plant list. Natives that handle both wet and dry spells do best in a rain garden.' },
      { say: 'One last thing: many cities and water utilities offer rebates or free classes for rain gardens. Check your city’s stormwater page.' },
      { say: 'Next, risk again: the chance of a flood over years, what it costs, and how to rank which blocks face the most heat.' },
    ],
    recap: [
      'Runoff volume in cubic feet = area × rain in inches ÷ 12.',
      'Garden area = volume ÷ ponding depth in feet. Keep it shallow, about 4 to 8 inches.',
      'Test the soil: water should be gone within about a day.',
      'Call 811 first; stay 10 feet from the foundation, off the septic and away from neighbors.',
    ],
    words: [
      { term: 'ponding depth', means: 'how deep water stands in a rain garden before it soaks in' },
      { term: 'design storm', means: 'the size of storm a project is built to handle, such as one inch of rain' },
      { term: 'soak test', means: 'a hole filled with water and timed, to see how fast soil drains' },
      { term: '811', means: 'the free U.S. number to call before digging, so buried lines are marked' },
      { term: 'swale', means: 'a shallow, planted channel that carries water slowly' },
    ],
    homework: {
      deed: 'Size a rain garden for a real roof, on paper',
      how: '1. Pick a building you know: your home, or one you can see from a public sidewalk. Estimate its roof area from a free online map’s measuring tool, or by pacing its sides.\n2. Compute the volume for a 1-inch storm and the garden area at 6 inches deep.\n3. Sketch the lot and mark a spot that is 10 feet from the foundation and not over a septic system.\n4. Write the steps you would take before digging, starting with calling 811. Do not dig for this homework.',
      link: 'https://call811.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'up302-8',
    title: 'Ranking risk: flood odds, losses and heat',
    minutes: 14,
    goals: [
      'Compute the chance of a flood over many years from its yearly odds',
      'Estimate a home’s expected yearly flood loss',
      'Build a simple heat vulnerability score and check it for errors',
    ],
    steps: [
      {
        say: 'In lesson three you met hazard, exposure and vulnerability. Today you put numbers on them, so you can rank places and defend your ranking.',
        board: {
          title: 'UP 302 · Lesson 8: Ranking risk',
          lines: [
            'Odds over many years',
            'The expected yearly loss',
            'A simple heat score by block',
            'The mistakes people make with maps',
          ],
        },
      },
      { say: 'Start with floods. You know the 100-year flood has a 1 percent chance each year. The 500-year flood has a 0.2 percent chance each year.' },
      {
        say: 'The rule from lesson three works for any yearly chance. Find the chance of no flood in each year, raise it to the years, and take it from one.',
        board: {
          title: 'Odds over many years',
          lines: [
            'chance of at least one = 1 − (1 − p)ⁿ',
            'p = yearly chance; n = years',
            '1% for 30 years: 1 − 0.99³⁰ ≈ 26%',
            'Use a calculator’s power key (^ or xʸ)',
          ],
        },
      },
      {
        solve: {
          title: 'The 500-year flood over a mortgage',
          prompt: 'A home sits in a 500-year floodplain: a 0.2% chance of flooding each year. What is the chance of at least one such flood during a 30-year mortgage? Use 1 − 0.998³⁰. Give the percent, to one decimal.',
          answer: 5.8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            '0.998 raised to the 30th power is about 0.942.',
            '1 − 0.942 = 0.058. Turn that into a percent.',
          ],
          solution: '0.998³⁰ ≈ 0.9417. 1 − 0.9417 = 0.0583, about 5.8 percent. Small, but about 1 in 17 over the loan.',
          after: 'Not zero. That is why FEMA urges people outside the high-risk zones to consider flood insurance too.',
        },
      },
      { say: 'Odds alone do not say how much is at stake. For that, multiply the chance by the damage. The result is the expected annual loss.' },
      {
        say: 'It is an average over many years. Most years nothing happens. In a flood year the loss is large. The average tells you what risk costs per year.',
        board: {
          title: 'Expected annual loss',
          lines: [
            'expected annual loss = yearly chance × damage',
            '1% × $60,000 of damage = $600 a year',
            'Compare it with what a fix or insurance costs',
            'Most years: nothing. Some year: all of it',
          ],
        },
      },
      {
        solve: {
          title: 'What the risk costs a year',
          prompt: 'A home in a 100-year floodplain (1% a year) would suffer $85,000 of damage in that flood. What is its expected annual loss in dollars?',
          answer: 850,
          unit: 'dollars a year',
          accept: ['$850'],
          hints: [
            '1 percent as a decimal is 0.01.',
            '0.01 × 85,000.',
          ],
          solution: 'Expected annual loss = 0.01 × $85,000 = $850 a year. Over 30 years that averages $25,500, though the real loss would come all at once.',
          after: 'Numbers like this help a family or a city decide if raising a home or buying out a block makes sense.',
        },
      },
      { say: 'In the U.S., standard homeowners policies do not cover flood damage.' },
      { say: 'Flood insurance is bought separately, through the National Flood Insurance Program, which FEMA runs, or from private insurers.' },
      { say: 'And a loan from a federally regulated lender on a home in a high-risk zone requires flood insurance. Buyers are often surprised by that.' },
      {
        check: {
          ask: 'A homeowner says: "My house is outside the high-risk flood zone, so I cannot flood." What is the best reply?',
          replies: ['That is right; the map is exact', 'Lower risk is not no risk; over 20% of flood claims come from outside high-risk zones', 'Only coastal homes flood'],
          right: 1,
          why: 'Flood maps show where risk is highest, not the only places it exists. Heavy rain, blocked drains and old maps all cause floods outside the lines.',
        },
      },
      {
        say: 'Now heat. To rank blocks, many cities build a heat vulnerability score. Pick a few measures, score each block on each, and add.',
        board: {
          title: 'A simple heat score',
          lines: [
            'Tree canopy: low 2 · medium 1 · high 0',
            'Residents 65 and older: high 2 · medium 1 · low 0',
            'Homes without air conditioning: high 2 · medium 1 · low 0',
            'Add them: 0 to 6. Highest scores first',
          ],
        },
      },
      {
        lab: {
          title: 'Scoring three blocks',
          at: 2,
          intro: 'Come to the map table. Marco has three blocks lit up, with the canopy, age and air conditioning layers ready. Let’s score them.',
          steps: [
            {
              do: 'Read the three layers for each block',
              see: 'Block A: low canopy, many seniors, many homes without AC. Block B: medium canopy, few seniors, few without AC. Block C: high canopy, many seniors, medium AC.',
            },
            {
              do: 'Score Block A',
              ask: 'What is Block A’s score?',
              replies: ['2', '4', '6'],
              right: 2,
              why: 'Low canopy 2, many seniors 2, many without AC 2. Six is the top of the scale: this block goes first.',
            },
            {
              do: 'Score Block C',
              ask: 'Block C has high canopy, many seniors and a medium share without AC. Its score?',
              replies: ['3', '5', '1'],
              right: 0,
              why: 'High canopy 0, many seniors 2, medium AC 1. That makes 3: in the middle, but its seniors still need outreach in a heat wave.',
            },
            {
              do: 'Check the data dates',
              see: 'The AC layer is from a survey eight years old. Marco writes the year on the map and a note to update it.',
            },
          ],
          record: 'In your own words: what does a simple score hide, and how would you show it?',
          after: 'A score is a starting point for a conversation, not a verdict. Always show the layers behind it.',
        },
      },
      { say: 'Notice what the score left out: renters who cannot plant trees, people who live alone. Talk to people too, and add what they tell you.' },
      { say: 'Two mistakes with scores. Old data, like that AC layer. And false precision: a 4 and a 5 may not differ much, so rank in groups, not decimals.' },
      {
        check: {
          ask: 'Your heat score ranks Block D at 4.2 and Block E at 4.1. A council member asks which is worse. The honest answer?',
          replies: ['Block D, clearly', 'They are about the same; both are in the high group', 'Block E, since the order is random'],
          right: 1,
          why: 'A tenth of a point is within the error of the data. Group them as high need, and use what neighbors and staff know to decide the order.',
        },
      },
      {
        note: {
          prompt: 'Write the formula for expected annual loss and one decision a family or a city could use it for.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit, you go to work: the real tools, documents and people of the job, starting with a city’s inventory.' },
    ],
    recap: [
      'The chance of at least one flood in n years is 1 − (1 − p)ⁿ.',
      'Expected annual loss = yearly chance × damage. It shows what a risk costs each year.',
      'Outside the high-risk zone is not no risk; standard homeowners policies do not cover flood.',
      'A heat score adds simple measures by block. Show its layers, its data dates and rank in groups.',
    ],
    words: [
      { term: 'annual chance', means: 'the probability that an event happens in any one year' },
      { term: 'expected annual loss', means: 'the yearly chance of a loss times its cost: what a risk costs on average per year' },
      { term: 'heat vulnerability index', means: 'a score that combines measures like canopy, age and air conditioning to rank places by heat risk' },
      { term: 'National Flood Insurance Program', means: 'the U.S. federal program, run by FEMA, that sells flood insurance' },
      { term: 'false precision', means: 'giving numbers more exactly than the data can support' },
    ],
    homework: {
      deed: 'Compute flood odds and expected loss for a place you know',
      how: '1. Look up an address you know on FEMA’s Flood Map Service Center and note its zone.\n2. If it is in the 1% zone, compute the chance of a flood over 30 years. If it is in the 0.2% zone, use 0.2%. If it is in a minimal-risk zone, write why that is not zero.\n3. Choose a made-up damage figure, such as $50,000, and compute the expected annual loss.\n4. Write two sentences on what you would tell a friend buying a home there. This is a study, not advice: point them to an insurance agent for a real quote.',
      link: 'https://msc.fema.gov/portal/home',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'up302-9',
    title: 'On the job: updating a city’s emissions inventory',
    minutes: 14,
    goals: [
      'Name the standard protocols and free tools cities use to count emissions',
      'Turn utility data into tons with an emission factor',
      'Write a clear data request to a utility',
    ],
    steps: [
      {
        say: 'Welcome to unit three: the work as people are paid to do it. Each lesson is a case from a real kind of job, with the tools of the trade.',
        board: {
          title: 'UP 302 · Lesson 9: The inventory, on the job',
          lines: [
            'Case: Riverton’s inventory update is due',
            'The protocols and the tools',
            'Energy data into tons',
            'The data request email',
          ],
        },
      },
      { say: 'You are a planner in Riverton’s sustainability office. Your manager, Dana, writes: "Council wants last year’s inventory by March. Start with energy."' },
      {
        say: 'Nobody invents the method. U.S. cities follow a published protocol, so their counts can be checked and compared.',
        board: {
          title: 'The rulebooks and the tools',
          lines: [
            'GPC: the Global Protocol for community inventories',
            'U.S. Community Protocol, from ICLEI USA',
            'ClearPath: ICLEI’s inventory software',
            'EPA’s free Local Greenhouse Gas Inventory Tool',
          ],
        },
      },
      { say: 'The GPC was written by the World Resources Institute, C40 Cities and ICLEI. Many large cities use it.' },
      { say: 'Your city’s last inventory report will say which protocol it used. Read that page first.' },
      { say: 'Rule one of the job: use the same protocol as last time, or recalculate the old years. Otherwise your trend line is a lie.' },
      {
        say: 'The protocols sort emissions by where they happen, in three scopes.',
        board: {
          title: 'Scopes, for a city',
          lines: [
            'Scope 1: inside the city (tailpipes, furnaces)',
            'Scope 2: grid electricity used inside the city',
            'Scope 3: outside, caused by the city (a far landfill)',
            'Report each one; never add a line to two scopes',
          ],
        },
      },
      {
        check: {
          ask: 'Riverton’s trash goes to a landfill in the next county. Which scope are the landfill’s emissions for Riverton?',
          replies: ['Scope 1', 'Scope 2', 'Scope 3'],
          right: 2,
          why: 'The emissions happen outside the city boundary but are caused by its trash. That is scope 3, which the protocols ask cities to report for waste.',
        },
      },
      {
        say: 'Now the data. The utility knows how much electricity and gas the city used. You turn that into tons with an emission factor.',
        board: {
          title: 'Energy into tons',
          lines: [
            'Electricity: kWh × your grid’s factor (EPA eGRID)',
            'Natural gas: therms × 5.3 kg CO₂ per therm',
            'kg ÷ 1,000 = metric tons',
            'Write the factor, its source and its year',
          ],
        },
      },
      { say: 'The electricity factor changes by region and by year, because grids use different mixes of coal, gas, wind, sun and nuclear.' },
      { say: 'The EPA publishes those factors in a database called eGRID. Use your region’s, from the most recent year.' },
      {
        solve: {
          title: 'Electricity into tons',
          prompt: 'Riverton used 300,000,000 kWh of electricity last year. Its grid region’s factor is 0.40 kg of CO₂ per kWh. How many metric tons of CO₂ is that?',
          answer: 120000,
          tolerance: 100,
          unit: 'metric tons',
          accept: ['120,000 tons'],
          hints: [
            '300,000,000 × 0.40 gives kilograms.',
            '120,000,000 kg ÷ 1,000.',
          ],
          solution: '300,000,000 kWh × 0.40 kg = 120,000,000 kg. ÷ 1,000 = 120,000 metric tons of CO₂.',
          after: 'Same electricity, cleaner grid next year: a smaller number, with no change in the city.',
        },
      },
      {
        check: {
          ask: 'Riverton used 20,000,000 therms of natural gas. At 5.3 kg of CO₂ a therm, about how many metric tons is that?',
          replies: ['10,600', '106,000', '1,060,000'],
          right: 1,
          why: '20,000,000 × 5.3 = 106,000,000 kg, and ÷ 1,000 that is 106,000 metric tons.',
        },
      },
      { say: 'A word on privacy. Many utilities share only totals that combine many customers, so no one household’s use can be seen.' },
      { say: 'Respect that. Ask for totals by sector, never for named customers.' },
      { say: 'Your request should be specific: what data, which years, which units, split how, by what date, and why. A vague request gets a slow answer.' },
      {
        code: {
          title: 'The data request email',
          kind: 'write',
          prompt: 'Write a short email to the utility’s community data contact asking for last year’s electricity and natural gas use in Riverton, by sector, with units and a date you need it by.',
          starter: 'Hi, can you send us the energy data? Thanks.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Asks for electricity in kWh', uses: 'kWh|kilowatt', flags: 'i' },
            { name: 'Asks for natural gas in therms', uses: 'therm', flags: 'i' },
            { name: 'Asks for a split by sector', uses: 'residential|commercial|sector', flags: 'i' },
            { name: 'Gives a date', uses: '\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b' },
            { name: 'Says what it is for', uses: 'inventory', flags: 'i' },
          ],
          hints: [
            'Say who you are and that the data is for the city’s greenhouse gas inventory.',
            'List exactly what you need: electricity in kWh and natural gas in therms, for last year, split into residential, commercial and industrial.',
            'Give a date you need it by, offer to accept totals that protect customer privacy, and thank them.',
          ],
          solution: 'Hello Ms. Lopez,\n\nI am a planner in Riverton’s sustainability office, preparing the city’s greenhouse gas inventory for last year. Could you send the total electricity use in kWh and natural gas use in therms for all customers in the city limits, split into residential, commercial and industrial sectors? Totals that combine many customers are fine, to protect privacy. We need the data by February 14 to brief the council in March. Thank you, and please call me with any questions.\n\nAlex Rivera, Riverton Sustainability Office',
          review: 'The professor looks for a clear purpose, exact data with units and years, a split by sector, a deadline, and respect for customer privacy.',
          after: 'That email gets answered. Save it as a template; you will send it every year.',
        },
      },
      {
        note: {
          prompt: 'List the data you would need for a city inventory, and who you would ask for each piece.',
          example: 'Electricity and gas: the utility. Miles driven: the state DOT or regional planning agency. Trash: the landfill or hauler.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, buildings: how cities measure the energy of big buildings, and what they ask owners to do about it.' },
    ],
    recap: [
      'Cities follow a protocol, such as the GPC or the U.S. Community Protocol, with tools like ClearPath or EPA’s free tool.',
      'Scope 1 is inside the city, scope 2 is grid electricity, scope 3 is outside but caused by the city.',
      'Electricity: kWh × the eGRID factor. Natural gas: therms × 5.3 kg. Divide by 1,000 for tons.',
      'Ask for data clearly: what, which year, which units, by sector, by when and why.',
    ],
    words: [
      { term: 'GPC', means: 'the Global Protocol for Community-Scale Greenhouse Gas Emission Inventories' },
      { term: 'emission factor', means: 'how much CO₂ a unit of fuel or electricity produces, such as kg per kWh' },
      { term: 'eGRID', means: 'EPA’s published data on the emissions of U.S. power grids by region' },
      { term: 'scope', means: 'a category of emissions by where they happen: inside, from grid power, or outside the city' },
      { term: 'therm', means: 'a unit of natural gas energy, equal to 100,000 Btu' },
    ],
    homework: {
      deed: 'Find your grid’s emission factor and compute your home’s electric carbon',
      how: '1. Find your home’s electricity use for a month or a year on a bill or your utility’s website.\n2. Use EPA’s Power Profiler with your ZIP code to find your grid region and its emission rate (it is given in pounds per MWh; divide by 1,000 for pounds per kWh, then by 2.205 for kg).\n3. Multiply to get kg of CO₂, and write the factor, its source and its year beside your answer.\n4. Save it as a one-page note.',
      link: 'https://www.epa.gov/egrid/power-profiler',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'up302-10',
    title: 'On the job: benchmarking big buildings',
    minutes: 13,
    goals: [
      'Compute a building’s energy use intensity from its bills',
      'Explain what benchmarking laws and building performance standards ask of owners',
      'Brief a council member on the trade-offs, including who pays',
    ],
    steps: [
      {
        say: 'Today’s case comes from a council member. She asks: "Other cities make big buildings report their energy. Should we?" You will answer.',
        board: {
          title: 'UP 302 · Lesson 10: Benchmarking buildings',
          lines: [
            'Case: should Riverton adopt benchmarking?',
            'The yardstick: energy use intensity',
            'The tool: ENERGY STAR Portfolio Manager',
            'From reporting to performance standards',
          ],
        },
      },
      { say: 'Benchmarking means measuring a building’s energy every year and comparing it with similar buildings. You cannot manage what you never measure.' },
      {
        say: 'The yardstick is energy use intensity, EUI: a year of energy divided by floor area. It lets you compare a small office with a large one.',
        board: {
          title: 'Energy use intensity (EUI)',
          lines: [
            'EUI = energy per year (kBtu) ÷ floor area (sq ft)',
            'Electricity: 1 kWh = 3.412 kBtu',
            'Natural gas: 1 therm = 100 kBtu',
            'Lower EUI: less energy for the same space',
          ],
        },
      },
      {
        solve: {
          title: 'An office’s EUI',
          prompt: 'A 40,000-square-foot office used 600,000 kWh of electricity and 10,000 therms of natural gas last year. Using 1 kWh = 3.412 kBtu and 1 therm = 100 kBtu, what is its EUI in kBtu per square foot? Round to one decimal.',
          answer: 76.2,
          tolerance: 0.2,
          unit: 'kBtu per sq ft',
          hints: [
            'Electricity: 600,000 × 3.412. Gas: 10,000 × 100.',
            '2,047,200 + 1,000,000 = 3,047,200 kBtu. Now divide by 40,000.',
          ],
          solution: 'Electricity: 600,000 × 3.412 = 2,047,200 kBtu. Gas: 10,000 × 100 = 1,000,000 kBtu. Total 3,047,200 ÷ 40,000 sq ft = 76.2 kBtu per sq ft.',
          after: 'Now compare it with offices like it. That is the job of the free federal tool.',
        },
      },
      {
        say: 'The tool everyone uses is ENERGY STAR Portfolio Manager. It is free from the EPA. Owners type in their bills and floor area.',
        board: {
          title: 'Portfolio Manager',
          lines: [
            'Free online tool from the U.S. EPA',
            'Gives an EUI and, for many types, a 1–100 score',
            '50 is the national middle; 75 or more can earn ENERGY STAR',
            'Cities with benchmarking laws collect its reports',
          ],
        },
      },
      {
        check: {
          ask: 'An office scores 35 in Portfolio Manager. What does that tell the owner?',
          replies: ['It uses more energy than most similar offices', 'It is better than most offices', 'It has earned the ENERGY STAR label'],
          right: 0,
          why: 'The score compares with similar buildings nationwide, with 50 the middle. A 35 means most similar buildings use less: there is room to improve.',
        },
      },
      { say: 'Dozens of U.S. cities and several states require big buildings to benchmark and report their energy every year.' },
      { say: 'Usually the law covers only buildings over a size, such as 50,000 square feet. Small buildings are left out.' },
      { say: 'Some go further, with building performance standards: limits on energy or emissions that tighten over time.' },
      { say: 'New York City’s Local Law 97 is the best known. It caps emissions for most buildings over 25,000 square feet.' },
      {
        say: 'Codes cover new buildings. Most states adopt a version of the International Energy Conservation Code. Check your state’s version.',
        board: {
          title: 'Three tools for buildings',
          lines: [
            'Energy code: rules for new buildings and big renovations',
            'Benchmarking: measure and report every year',
            'Performance standard: limits that tighten over time',
            'Plus help: audits, rebates, low-cost loans',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a building’s heat leaks',
          at: 0,
          intro: 'Come to the demonstration table. Marco has infrared photos of an older office on a winter night. Bright means warm, and warm outside means lost heat.',
          steps: [
            {
              do: 'Look at the whole wall',
              see: 'The brick is dark and even. The window frames glow bright, and a bright stripe runs along the roof edge.',
            },
            {
              do: 'Look at the windows up close',
              see: 'Old single-pane windows glow brightest. One newer window on the ground floor is almost as dark as the brick.',
            },
            {
              do: 'Decide the first fix',
              ask: 'The owner has a small budget. What is usually a cheap first step?',
              replies: ['Replace the whole building', 'Seal air leaks and add attic insulation', 'Paint the walls a darker color'],
              right: 1,
              why: 'Air sealing and insulation are often among the cheapest savings. An energy audit confirms which fixes pay back first.',
            },
          ],
          record: 'In your own words: what does an infrared photo show that a bill cannot?',
          after: 'The bill says how much. The audit and the camera say where. Both go in the owner’s plan.',
        },
      },
      { say: 'Now the hard part, the one you must tell the council member. In rented buildings the tenant often pays the bills, and the owner pays for upgrades.' },
      { say: 'That is the split incentive. The owner gains little from saving the tenant’s money, so nothing happens. Laws and rebates try to fix that.' },
      {
        check: {
          ask: 'An owner upgrades an apartment building and then raises rents sharply to pay for it. What should a good policy include?',
          replies: ['Nothing; that is the market', 'Ways to protect tenants, such as subsidies or limits on pass-through costs', 'A ban on all upgrades'],
          right: 1,
          why: 'Cleaner buildings should not push out the people in them. Many programs pair upgrade money with protections for renters.',
        },
      },
      {
        say: 'So your briefing to the council member has four parts. Keep each one short.',
        board: {
          title: 'Briefing the council member',
          lines: [
            'What it is: yearly reporting by big buildings',
            'What it costs owners: little; the tool is free',
            'What it gains: data, then targeted help',
            'Watch out for: renters and small owners',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between benchmarking and a building performance standard?',
          look: ['measure', 'report', 'limit', 'tighten'],
          model: 'Benchmarking only asks owners to measure and report energy each year. A performance standard sets limits on energy or emissions that tighten over time, with penalties if a building misses them.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a site: a green street on paper, and the checklist that keeps it from failing in the ground.' },
    ],
    recap: [
      'EUI = a year of energy in kBtu ÷ floor area. 1 kWh = 3.412 kBtu; 1 therm = 100 kBtu.',
      'ENERGY STAR Portfolio Manager is free; its 1–100 score has 50 as the middle and 75 for the label.',
      'Energy codes cover new buildings; benchmarking measures; performance standards set limits that tighten.',
      'Watch the split incentive and protect renters when upgrades are paid for.',
    ],
    words: [
      { term: 'benchmarking', means: 'measuring a building’s energy each year and comparing it with similar buildings' },
      { term: 'EUI', means: 'energy use intensity: yearly energy divided by floor area' },
      { term: 'kBtu', means: 'a thousand British thermal units, a common unit for all building energy' },
      { term: 'building performance standard', means: 'a law that sets energy or emission limits for existing buildings, tightening over time' },
      { term: 'split incentive', means: 'when the one who pays for an upgrade is not the one who saves from it' },
      { term: 'energy audit', means: 'a study of a building that finds where energy is lost and which fixes pay' },
    ],
    homework: {
      deed: 'Compute your home’s energy intensity and compare it',
      how: '1. Gather a year of electricity (kWh) and, if you have it, gas (therms) from your bills or utility account.\n2. Convert to kBtu (kWh × 3.412, therms × 100), add, and divide by your home’s floor area.\n3. Find whether your city or state has a building benchmarking law, and write who it covers.\n4. Write one cheap fix for your home, such as sealing a drafty door, and how you would check it worked. If you rent, write what you would ask your landlord.',
      link: 'https://www.energystar.gov/buildings/benchmark',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'up302-11',
    title: 'On the job: reviewing a green street plan',
    minutes: 14,
    goals: [
      'Review a green street concept against a site checklist',
      'Check whether a street tree has enough soil to grow',
      'Write review comments an engineer can act on',
    ],
    steps: [
      {
        say: 'Today an engineer in Public Works, Aisha, sends you a concept plan for Elm Street and asks for comments by Friday. This is a design review.',
        board: {
          title: 'UP 302 · Lesson 11: A green street review',
          lines: [
            'Case: Elm Street, one block',
            'Plan: 12 trees, 2 bioswales, 1 curb extension',
            'Your job: review it against the checklist',
            'Then: comments Aisha can use',
          ],
        },
      },
      { say: 'A bioswale is a planted channel along the curb that catches street runoff, slows it and lets it soak in.' },
      { say: 'A curb extension widens the sidewalk at a corner. It shortens the crossing and gives room for plants.' },
      { say: 'Concept plans look lovely. Your job is to find what will fail in the ground: before the contractor digs, when changes are cheap.' },
      {
        say: 'Reviewers work from a checklist. Here are the items that most often sink a green street.',
        board: {
          title: 'Green street checklist',
          lines: [
            'Utilities: what is buried and what is overhead?',
            'Soil: enough rooting room for each tree?',
            'Walking: a clear path at least 4 feet wide',
            'Sight lines: low plants near corners and crosswalks',
            'Care: who waters, weeds and clears the inlets?',
          ],
        },
      },
      { say: 'Utilities first. The plan should show lines from the city’s records, and the contractor must call 811 before digging. Records are often wrong.' },
      { say: 'The walking path matters for law and for people. U.S. Access Board rules call for a clear route at least 4 feet wide, free of trunks and poles.' },
      {
        say: 'Now soil. Many guides aim for about 1,000 cubic feet of good soil for a large tree. A small sidewalk pit holds a tiny part of that.',
        board: {
          title: 'Soil volume, worked',
          lines: [
            'volume = length × width × depth',
            'A 4 × 6 ft pit, 3 ft deep = 72 cubic feet',
            'Far short of about 1,000 for a large tree',
            'Fix: shared trenches or soil cells under the walk',
          ],
        },
      },
      {
        solve: {
          title: 'How long a shared trench?',
          prompt: 'Aisha could give the trees a shared soil trench 5 feet wide and 3 feet deep under the sidewalk. How many feet long must it be to give one large tree 1,000 cubic feet of soil? Round to one decimal.',
          answer: 66.7,
          tolerance: 0.2,
          unit: 'feet',
          hints: [
            'Each foot of trench holds 5 × 3 cubic feet.',
            '1,000 ÷ 15.',
          ],
          solution: 'Each foot of trench holds 5 × 3 = 15 cubic feet. 1,000 ÷ 15 = 66.7 feet of trench for one large tree. Medium trees need less, so two may share it.',
          after: 'That number goes straight into your comments. It changes the design.',
        },
      },
      {
        check: {
          ask: 'The plan shows 12 large trees, each in a 72-cubic-foot pit. What is the best comment?',
          replies: ['Looks good; trees grow anywhere', 'Pits are far too small; use shared trenches or soil cells, or fewer, smaller trees', 'Remove all the trees'],
          right: 1,
          why: 'Trees in tiny pits stay small and die young, wasting the money. Give them connected soil, or pick species that fit the space.',
        },
      },
      {
        lab: {
          title: 'Walking Elm Street',
          at: 1,
          intro: 'Come to the model city. Marco has built Elm Street with the concept plan laid on top and the utility lines drawn in. Let’s walk it.',
          steps: [
            {
              do: 'Lay the overhead lines on the block',
              see: 'Power lines run along the north side. The plan puts six large oaks right under them.',
            },
            {
              do: 'Look at the corner by the school',
              see: 'The curb extension has tall grasses planted at the crosswalk. Standing at the curb at a child’s height, you cannot see cars coming.',
            },
            {
              do: 'Decide the comment for the corner',
              ask: 'What should you ask for at the crosswalk?',
              replies: ['Taller plants, for shade', 'Low plants near the crossing so drivers and children see each other', 'No change'],
              right: 1,
              why: 'Sight lines at a crossing are a safety rule. Keep plants low within the corner so a child and a driver can see each other.',
            },
            {
              do: 'Check the bioswale’s overflow',
              see: 'The swale has no overflow to the storm drain. In a big storm the water would spill onto the sidewalk.',
            },
          ],
          record: 'List the three problems you found on Elm Street, and the fix for each.',
          after: 'Three findings, each with a fix. That is a review an engineer will thank you for.',
        },
      },
      { say: 'Last on the checklist: care. Young street trees need regular water for about their first two or three years.' },
      { say: 'Bioswales need weeding, and their inlets cleared of leaves and trash, especially in the fall.' },
      { say: 'Many green streets fail not in design, but because no budget line or crew was named to look after them. Ask: who, and with what money?' },
      {
        say: 'Now write your comments. Engineers like them numbered, each tied to a place on the plan, each with a fix.',
        board: {
          title: 'Good review comments',
          lines: [
            '1. Where on the plan',
            '2. What the problem is, in one sentence',
            '3. Why it matters: safety, law, cost or survival',
            '4. A suggested fix',
          ],
        },
      },
      {
        check: {
          ask: 'Which review comment is most useful to Aisha?',
          replies: ['"Trees look bad."', '"North side, trees 1–6: under power lines. Use a small species from the utility’s list."', '"Please redo the plan."'],
          right: 1,
          why: 'It names the place, the problem and a fix. Aisha can act on it at once. The others give her nothing to do.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a planner review a green street before it is built?',
          look: ['utilities', 'soil', 'safety', 'maintenance', 'cheap'],
          model: 'To catch what would fail in the ground, like buried lines, tiny tree pits, blocked sight lines or no one to maintain it, while changes are still cheap on paper.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, summer: a heat plan for the city, and the briefing you give the mayor’s office.' },
    ],
    recap: [
      'Review a green street for utilities, soil, walking room, sight lines and care.',
      'Soil volume = length × width × depth; a large tree wants about 1,000 cubic feet.',
      'Small trees under wires; low plants near crossings; an overflow for every swale.',
      'Write numbered comments: where, what, why it matters and a fix.',
    ],
    words: [
      { term: 'bioswale', means: 'a planted channel that catches runoff from a street and lets it soak in' },
      { term: 'curb extension', means: 'a widening of the sidewalk at a corner that shortens the crossing' },
      { term: 'soil volume', means: 'the amount of rooting soil a tree has, in cubic feet' },
      { term: 'sight line', means: 'the clear view drivers and walkers need of each other at a corner' },
      { term: 'design review', means: 'checking a plan against standards before it is built' },
    ],
    homework: {
      deed: 'Review one real street against the green street checklist',
      how: '1. Walk one block of a street near you, on the public sidewalk, in daylight.\n2. Go through the checklist: overhead lines, tree pits and their size, the clear walking width (measure with your stride or a tape), sight lines at the corner, and signs of care.\n3. Write three numbered comments, each with where, what, why and a fix.\n4. Optional: look up whether your city has a green street or complete streets guide, and note one rule from it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'up302-12',
    title: 'On the job: the summer heat briefing',
    minutes: 14,
    goals: [
      'Use public heat tools to tell when and where heat is dangerous',
      'Check whether cooling centers are within reach of the people who need them',
      'Write a short, plain briefing for a decision-maker, with its fairness risks',
    ],
    steps: [
      {
        say: 'It is April. The mayor’s chief of staff writes: "Give me one page on our heat plan before summer. What should we change?" Today you write it.',
        board: {
          title: 'UP 302 · Lesson 12: The heat briefing',
          lines: [
            'Case: one page for the mayor’s office',
            'The tools: forecasts and trackers',
            'Can people reach a cooling center?',
            'Fairness, and the briefing itself',
          ],
        },
      },
      { say: 'Extreme heat kills more people in the U.S. than most other weather. Most deaths can be prevented with warning, cooling and someone checking in.' },
      {
        say: 'Start with the public tools. They are free, and your emergency managers already use them.',
        board: {
          title: 'Heat tools of the trade',
          lines: [
            'NWS HeatRisk: a 0–4 color scale, a week ahead',
            'NWS heat advisories and extreme heat warnings',
            'CDC Heat & Health Tracker: heat and ER visits',
            'Your own canopy and heat score maps (lesson 8)',
          ],
        },
      },
      { say: 'HeatRisk is the National Weather Service’s guide to how dangerous the coming heat is for health. It runs from 0, little risk, to 4, extreme.' },
      {
        check: {
          ask: 'HeatRisk shows level 3 for Thursday. What does a city do in its heat plan?',
          replies: ['Nothing until people get sick', 'Open cooling centers, extend hours and start check-ins on isolated residents', 'Close all parks'],
          right: 1,
          why: 'A heat plan ties actions to warning levels, so they start before the worst day. Early cooling and check-ins save lives.',
        },
      },
      {
        say: 'Cooling centers, usually libraries and community centers, only help if people can reach them. Planners check walking distance and transit.',
        board: {
          title: 'Can they reach it?',
          lines: [
            'Draw a half-mile walk around each center',
            'Count residents 65 and older inside',
            'Check the hours: open in the late afternoon?',
            'On a bus line? Accessible? Pets allowed?',
          ],
        },
      },
      {
        lab: {
          title: 'Mapping the cooling centers',
          at: 2,
          intro: 'Come to the map table. Marco has Riverton’s two cooling centers, the half-mile walks around them, and the layer of residents 65 and older.',
          steps: [
            {
              do: 'Show the walking areas',
              see: 'The two circles cover downtown. Of 4,800 residents 65 and older, 2,400 live inside them.',
            },
            {
              do: 'Read the coverage',
              ask: 'What share of older residents can walk to a center now?',
              replies: ['25 percent', '50 percent', '75 percent'],
              right: 1,
              why: '2,400 ÷ 4,800 = 0.5, so half. The other half, many in the hot south end, have no center within walking distance.',
            },
            {
              do: 'Add the south end library as a center',
              see: 'A third circle appears. 1,200 more older residents are now inside a half-mile walk.',
            },
            {
              do: 'Read the new coverage',
              ask: 'What share is covered now?',
              replies: ['60 percent', '75 percent', '90 percent'],
              right: 1,
              why: '2,400 + 1,200 = 3,600. 3,600 ÷ 4,800 = 0.75, so 75 percent. One library changed the picture.',
            },
          ],
          record: 'In your own words: why measure walking distance, not just count centers?',
          after: 'Now you have a number for the briefing: 50 to 75 percent, with one library.',
        },
      },
      { say: 'Notice the library must be open when heat peaks, usually late afternoon. A center that closes at 5 PM misses the worst hours.' },
      { say: 'Now fairness. Planners have a written code: the AICP Code of Ethics, from the American Institute of Certified Planners.' },
      {
        say: 'That code asks planners to serve the public interest and plan for people with the fewest choices.',
        board: {
          title: 'Fairness questions to ask',
          lines: [
            'Who is most exposed, and do they know the plan?',
            'Are notices in the languages people speak?',
            'Do outdoor workers and unhoused people have help?',
            'Could new green projects push renters out?',
          ],
        },
      },
      { say: 'That last one has a name: green gentrification. A new park or tree program can raise rents, so cities pair it with steps to keep homes affordable.' },
      {
        check: {
          ask: 'The heat notice goes out in English only, in a city where many residents speak Spanish or Vietnamese. What is the problem?',
          replies: ['None; English is enough', 'The people most at risk may never get the warning', 'It costs too much to fix'],
          right: 1,
          why: 'A warning that cannot be read does not protect anyone. Translate the key steps, and use trusted local groups, radio and texts to spread them.',
        },
      },
      { say: 'Now the page itself. Decision-makers read the top and skim the rest. Put the request first, then the facts, then the cost.' },
      {
        say: 'Here is a shape that works for any briefing.',
        board: {
          title: 'One-page briefing',
          lines: [
            'The ask: what you want decided',
            'Why: the facts, with numbers',
            'Cost and who does it',
            'Fairness risk and how you handle it',
          ],
        },
      },
      {
        code: {
          title: 'The heat briefing summary',
          kind: 'write',
          prompt: 'Write the top paragraph of the briefing: what you ask the mayor’s office to approve, the coverage numbers from the map, the cost and who does it, and one fairness step.',
          starter: 'Heat is bad and we should do more about it.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Asks for something to be approved', uses: 'approve|recommend|request|ask', flags: 'i' },
            { name: 'Gives a coverage percent', uses: '\\d+ ?(%|percent)', flags: 'i' },
            { name: 'Names a cost', uses: '\\$\\s?\\d' },
            { name: 'Names a fairness step', uses: 'language|Spanish|Vietnamese|translat|renter|outdoor worker|unhoused|check-in', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
          ],
          hints: [
            'Open with the ask: approve the south end library as a cooling center, open until 8 PM on HeatRisk 3 and 4 days.',
            'Then the numbers: coverage of older residents rises from 50 to 75 percent.',
            'Then the cost and who does it, and end with one fairness step, such as notices in Spanish and Vietnamese.',
          ],
          solution: 'I recommend that the mayor’s office approve the South End Library as a third cooling center, open until 8 PM on days of HeatRisk level 3 or 4. Today only 50 percent of residents 65 and older live within a half-mile walk of a center; with the library, 75 percent will. Extra staff hours will cost about $18,000 a summer, paid from the emergency management budget. Heat notices will go out in English, Spanish and Vietnamese, with check-in calls to older residents who live alone.',
          review: 'The professor looks for the ask first, real numbers, a cost and an owner, and one concrete step for the people most at risk.',
          after: 'Short, specific, fundable. The chief of staff can say yes to that in one meeting.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a heat plan measure who can walk to a cooling center, and not just how many centers there are?',
          look: ['walk', 'distance', 'older', 'reach'],
          model: 'A center only helps if people can get there in the heat. Older residents without cars may not walk far, so you measure the share living within a short walk and add centers where the gap is.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, your own project: a climate snapshot of a place you know, with one action for a real decision-maker.' },
    ],
    recap: [
      'Use NWS HeatRisk and heat warnings to trigger actions, and the CDC tracker to watch the health effects.',
      'Measure who can walk to a cooling center, and check that its hours cover the late afternoon.',
      'Ask the fairness questions: languages, outdoor workers, unhoused people, and green gentrification.',
      'A briefing puts the ask first, then numbers, cost and owner, then fairness.',
    ],
    words: [
      { term: 'HeatRisk', means: 'the National Weather Service’s 0–4 scale of how dangerous coming heat is for health' },
      { term: 'cooling center', means: 'an air-conditioned public place opened for people to escape the heat' },
      { term: 'coverage', means: 'the share of people within reach of a service, such as a half-mile walk' },
      { term: 'green gentrification', means: 'rising rents that push residents out after green improvements' },
      { term: 'briefing', means: 'a short document that tells a decision-maker what to decide and why' },
    ],
    homework: {
      deed: 'Check your area’s heat tools and cooling centers, and write a briefing',
      how: '1. Look up your area on the National Weather Service HeatRisk page and note what the colors mean.\n2. Search for your city’s or county’s cooling centers, or its heat plan. Note where they are and their hours.\n3. On a free online map, see whether a center is within a half-mile walk of your home.\n4. Write a five-sentence briefing to your city: the ask, a number, a cost or owner, and one fairness step. Keep it; you may send it in unit 4.',
      link: 'https://www.wpc.ncep.noaa.gov/heatrisk/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'up302-13',
    title: 'Your project: plan a climate snapshot',
    minutes: 13,
    goals: [
      'Choose a real study area and the three measures you will take',
      'Pick free, public data sources and a safe way to collect your own',
      'Write a project brief with a date and a reader',
    ],
    steps: [
      {
        say: 'Now it is yours. Over four lessons you will do what a sustainability planner does, at your own size: a climate snapshot of a real place.',
        board: {
          title: 'UP 302 · Lesson 13: Plan your project',
          lines: [
            'The project: a climate snapshot of a place you know',
            '13 plan · 14 measure · 15 check · 16 finish and show',
            'Each homework is that step, done in real life',
            'The result is yours to keep and to send',
          ],
        },
      },
      { say: 'The product is a short brief of one or two pages, with a map. It shows three measures of the place, what they mean, and one action you propose.' },
      {
        say: 'Step one: choose the study area. Pick a place you can walk around in an hour: your neighborhood, a campus, or a few blocks around a school.',
        board: {
          title: 'A good study area',
          lines: [
            'Walkable: about a quarter of a square mile or less',
            'Clear edges: streets, a creek, a campus line',
            'Public places you can see from the sidewalk',
            'Someone decides things there: a city, a campus, an HOA',
          ],
        },
      },
      {
        solve: {
          title: 'How big is your study area?',
          prompt: 'Your study area is a square half a mile on each side. One square mile is 640 acres. How many acres is your study area?',
          answer: 160,
          unit: 'acres',
          hints: [
            'Half a mile times half a mile is a quarter of a square mile.',
            '0.25 × 640.',
          ],
          solution: '0.5 mi × 0.5 mi = 0.25 square miles. 0.25 × 640 = 160 acres. That is walkable in about an hour.',
          after: 'Write that area on your brief. Every canopy and pavement share you find is a share of it.',
        },
      },
      {
        say: 'Step two: choose your three measures, one from each part of this class. Use what you learned; do not invent new methods.',
        board: {
          title: 'Three measures',
          lines: [
            'Heat: tree canopy %, from i-Tree Canopy (lesson 6)',
            'Water: flood zone from FEMA, plus where rain pools',
            'Reach: share within a half-mile walk of a cooling center',
            'Optional: what daily errands are a 10-minute walk away',
          ],
        },
      },
      { say: 'i-Tree Canopy is a free tool from the U.S. Forest Service. You draw your area on an aerial photo, and it drops random points for you to label.' },
      { say: 'FEMA’s Flood Map Service Center gives the official flood zone. Your own walk after a rain shows the puddles the map misses.' },
      { say: 'For reach, your city or county lists its cooling centers each summer. A free online map can measure a half-mile walk from each.' },
      {
        check: {
          ask: 'Which study area is best for this project?',
          replies: ['Your whole state', 'The six blocks around your home, bounded by two main streets', 'One tree in your yard'],
          right: 1,
          why: 'It is small enough to walk and measure well, has clear edges, and has a city that decides about its streets and trees.',
        },
      },
      {
        say: 'Step three: the ground rules for collecting data. They keep you safe, legal and welcome.',
        board: {
          title: 'Ground rules',
          lines: [
            'Stay on public sidewalks and paths; no private yards',
            'Daylight, and tell someone where you are',
            'Photograph places, not people’s faces or license plates',
            'If anyone asks: a student doing a class project',
          ],
        },
      },
      { say: 'Do not climb, dig, open drains or step into flowing water. On a hot day, carry water and walk in the morning. Your health comes first.' },
      {
        check: {
          ask: 'You want to know if a backyard floods. The owner is not home. What do you do?',
          replies: ['Walk into the yard and look', 'Note what you can see from the sidewalk, or ask the owner another time', 'Climb the fence for a better view'],
          right: 1,
          why: 'Private property is off limits without permission. What you can see from public space, plus a polite question, is enough.',
        },
      },
      { say: 'Step four: the reader. A brief should go to someone who can act: a council member, a neighborhood association, or a campus sustainability office.' },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write one paragraph: your study area and its size, your three measures and their sources, the days you will collect data, and who will receive the finished brief.',
          starter: 'I will study the climate of my town.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Gives the area’s size', uses: 'acre|square mile|blocks', flags: 'i' },
            { name: 'Names canopy or trees', uses: 'canopy|tree', flags: 'i' },
            { name: 'Names flood or rain', uses: 'flood|rain|FEMA', flags: 'i' },
            { name: 'Names cooling or heat', uses: 'cooling|heat', flags: 'i' },
            { name: 'Names a day or week', uses: '\\b(week|weekend|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)\\b', flags: 'i' },
            { name: 'Names a reader', uses: 'council|association|office|board|committee', flags: 'i' },
          ],
          hints: [
            'Open with the place: its edges and about how many acres.',
            'Then the three measures: canopy from i-Tree Canopy, the FEMA flood zone and where rain pools, and the walk to a cooling center.',
            'End with the days you will do it and who will receive it.',
          ],
          solution: 'My study area is the Maple Park neighborhood, between Fifth Street, Oak Avenue, the creek and the rail line, about 150 acres. I will measure three things: tree canopy with i-Tree Canopy, the FEMA flood zone plus where rain pools on a walk after a storm, and the share of homes within a half-mile walk of a cooling center. I will do the map work on Saturday and the walk on Sunday morning this week. I will send the finished brief to my council member and the Maple Park neighborhood association.',
          review: 'The professor looks for a real, walkable place with a size, the three measures with sources, a time, and a reader who can act.',
          after: 'That is a plan you can finish. Put the dates on your calendar now.',
        },
      },
      {
        note: {
          prompt: 'Name the person or group who will read your brief, and why they can act on it.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan time honestly: about an hour for the map work, an hour for the walk, and an hour to write. Three short sittings, spread over a week.' },
      { say: 'Next lesson you measure. Bring your study area drawn on a map, and charge your phone.' },
    ],
    recap: [
      'Choose a walkable study area with clear edges and someone who decides about it.',
      'Take three measures: canopy, flood and pooling, and reach to a cooling center.',
      'Stay on public ground, in daylight; photograph places, not people.',
      'Write a brief with the place, the measures, the dates and the reader.',
    ],
    words: [
      { term: 'study area', means: 'the place a project measures, with clear edges' },
      { term: 'i-Tree Canopy', means: 'a free U.S. Forest Service tool that estimates tree cover from random points on aerial photos' },
      { term: 'climate snapshot', means: 'a short report of a place’s heat, water and access measures at one time' },
      { term: 'project brief', means: 'a short written plan of what you will do, how and for whom' },
    ],
    homework: {
      deed: 'Choose your study area and write your climate snapshot brief',
      how: '1. Choose a walkable area you know. Draw its edges on a free online map and estimate its size in acres.\n2. Write down your three measures and where each will come from.\n3. Write the one-paragraph brief with dates and a reader, as in class.\n4. Put the dates on your calendar, and tell one person when and where you will walk.',
      link: 'https://canopy.itreetools.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'up302-14',
    title: 'Your project: take the measures',
    minutes: 14,
    goals: [
      'Estimate your area’s tree canopy with random point sampling',
      'Record a field walk in a clear, dated log',
      'Find your area’s flood zone and its cooling center reach',
    ],
    steps: [
      {
        say: 'Today you measure. Three measures, done the way a professional would, so that anyone could repeat them and get close to your answer.',
        board: {
          title: 'UP 302 · Lesson 14: Take the measures',
          lines: [
            'Canopy: random points in i-Tree Canopy',
            'Flood: the FEMA zone, and pooling on your walk',
            'Reach: the half-mile walk to a cooling center',
            'Log everything: date, source, method',
          ],
        },
      },
      { say: 'Start with canopy. Measuring every leaf from a photo is slow. Instead you label random points, and the share of tree points estimates the cover.' },
      {
        say: 'Here is how the tool works. It is the same method many cities used for their first canopy studies.',
        board: {
          title: 'Point sampling, step by step',
          lines: [
            'Draw your study area’s edge on the map',
            'The tool drops one random point at a time',
            'Label each: tree, or not tree (grass, roof, paved)',
            'canopy % = tree points ÷ all points',
          ],
        },
      },
      { say: 'The points must be random, chosen by the tool, not by you. If you pick where to look, your eye drifts to the trees, and the number comes out too high.' },
      { say: 'More points give a steadier answer. A few hundred points take about twenty minutes, and you will check the precision next lesson.' },
      {
        lab: {
          title: 'Labeling sample points',
          at: 2,
          intro: 'Come to the map table. Marco has an aerial photo of Maple Park, with random points dropping one at a time. You label them.',
          steps: [
            {
              do: 'Label the first point',
              see: 'It lands on a round, bumpy green shape with a shadow on one side: a tree crown. You mark it tree.',
            },
            {
              do: 'Label the second point',
              ask: 'The point sits on smooth, even green with no shadow. What is it?',
              replies: ['Tree', 'Not tree: it is grass', 'Skip it'],
              right: 1,
              why: 'Grass is flat and even, with no shadow. Tree crowns are bumpy and cast shadows. Do not skip points: that would bias the sample.',
            },
            {
              do: 'Label a point on a crown over a street',
              ask: 'The point is on leaves that hang over the road. Tree or not?',
              replies: ['Tree: canopy counts wherever the leaves are', 'Not tree: it is over a road'],
              right: 0,
              why: 'Canopy is what you see from above. Leaves over a street shade the street, which is exactly what you want to count.',
            },
            {
              do: 'Finish 500 points',
              see: 'The tool reports 115 tree points out of 500, with its own estimate of the error.',
            },
          ],
          record: 'Write the rules you used to tell a tree from grass or a shadow.',
          after: 'Write your labeling rules into your method. Someone else can now repeat your work.',
        },
      },
      {
        solve: {
          title: 'Your canopy estimate',
          prompt: 'In i-Tree Canopy you labeled 500 random points in your study area, and 115 of them were trees. What is the estimated canopy cover in percent?',
          answer: 23,
          unit: 'percent',
          hints: [
            'Canopy share = tree points ÷ all points.',
            '115 ÷ 500, then times 100.',
          ],
          solution: '115 ÷ 500 = 0.23, so about 23 percent canopy cover.',
          after: 'Compare it with a goal of 30 to 40 percent. You now know the size of the gap.',
        },
      },
      {
        check: {
          ask: 'You skip every point that is hard to label. What happens to your result?',
          replies: ['Nothing changes', 'It may be biased, since hard points are often of one kind', 'It becomes more exact'],
          right: 1,
          why: 'Hard points are often tree edges or shadows. Skipping them shifts the share. Label every point with your rules and note the hard ones.',
        },
      },
      {
        say: 'Next, flood. Enter a central address in FEMA’s Flood Map Service Center. Write the zone and the date of the map. Some maps are decades old.',
        board: {
          title: 'Reading the flood map',
          lines: [
            'Zone A or AE: the 1% yearly chance area',
            'Shaded zone X: the 0.2% yearly chance area',
            'Unshaded zone X: minimal risk, not no risk',
            'Write the map’s effective date',
          ],
        },
      },
      { say: 'If your area crosses two zones, write both, and mark on your map roughly where the line falls.' },
      { say: 'Then the walk. After a rain, walk your area on the sidewalks and mark where water pools or runs fast. Those spots are where rain gardens help most.' },
      {
        say: 'Keep a field log. One line for each thing you note. A log is what turns a walk into data.',
        board: {
          title: 'A field log line',
          lines: [
            'Date and time · temperature from a weather app',
            'Place: the nearest address or corner',
            'What you saw: pooling, bare pavement, shade',
            'Photo number, if you took one',
          ],
        },
      },
      { say: 'Last, reach. Find the nearest cooling centers on your city or county site. On a map, see which parts of your area are within a half-mile walk.' },
      {
        check: {
          ask: 'Your log says "lots of water on a street." What makes it a useful log line?',
          replies: ['Nothing more is needed', 'Adding the date, the nearest corner, how deep and a photo number', 'Adding how you felt about it'],
          right: 1,
          why: 'Date, place and a measure let someone check it and find the spot. A photo number ties it to evidence.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does labeling random points estimate a neighborhood’s tree canopy?',
          look: ['random', 'points', 'share', 'tree'],
          model: 'Each random point is equally likely to land anywhere. So the share of points that land on trees is close to the share of the area covered by trees. More points make the estimate steadier.',
        },
      },
      { pause: PAUSE },
      { say: 'Save everything as you go: the i-Tree report, a screenshot of the flood map, your log and photos, in one folder with the date in its name.' },
      { say: 'Next lesson you check your numbers: how sure you can be, what a second source says, and how to sharpen your action.' },
    ],
    recap: [
      'Canopy % = tree points ÷ all points in i-Tree Canopy. Label every point with clear rules.',
      'Write the FEMA zone and the map’s date; walk after rain to find the pooling the map misses.',
      'Keep a dated field log: time, place, what you saw, photo number.',
      'Check which parts of your area are within a half-mile walk of a cooling center.',
    ],
    words: [
      { term: 'random sample', means: 'points or people chosen by chance, so each is equally likely' },
      { term: 'point sampling', means: 'estimating an area’s cover by labeling random points' },
      { term: 'field log', means: 'a dated record of what you saw, where and when' },
      { term: 'effective date', means: 'the date a flood map took legal effect' },
    ],
    homework: {
      deed: 'Measure your study area’s canopy, flood zone and cooling reach',
      how: '1. In i-Tree Canopy, draw your area and label at least 200 random points (500 if you have time). Save the report.\n2. Look up the FEMA flood zone for a central address and write the map’s effective date.\n3. Walk your area on the sidewalks in daylight, ideally after a rain. Keep a field log with at least eight lines.\n4. Find the nearest cooling center and mark what part of your area is within a half-mile walk.',
      link: 'https://canopy.itreetools.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'up302-15',
    title: 'Your project: check your numbers and sharpen the action',
    minutes: 14,
    goals: [
      'Compute the standard error of your canopy estimate',
      'Check your results against a second source and explain any gap',
      'Rewrite your action so a decision-maker could adopt it',
    ],
    steps: [
      {
        say: 'You have numbers. Before anyone sees them, you check them. A planner who checks first is a planner people believe.',
        board: {
          title: 'UP 302 · Lesson 15: Check and improve',
          lines: [
            'How sure is your canopy number?',
            'What does a second source say?',
            'Is your action specific enough?',
            'A fresh reader’s eyes',
          ],
        },
      },
      { say: 'A sample is never exact. Its standard error says how far it may be from the truth. For a share from random points, the formula is short.' },
      {
        say: 'Here it is, with your numbers from last lesson.',
        board: {
          title: 'Standard error of a share',
          lines: [
            'SE = √( p × (1 − p) ÷ n )',
            'p = the share (0.23); n = points (500)',
            'Report: estimate ± about 2 × SE',
            'More points: smaller SE',
          ],
        },
      },
      {
        solve: {
          title: 'How sure is your canopy?',
          prompt: 'Your canopy estimate is p = 0.23 from n = 500 random points. Compute the standard error with SE = √(p × (1 − p) ÷ n). Give it in percentage points, to one decimal.',
          answer: 1.9,
          tolerance: 0.05,
          unit: 'percentage points',
          hints: [
            '0.23 × 0.77 = 0.1771. Divide by 500.',
            '0.1771 ÷ 500 = 0.000354. Its square root is about 0.0188. Times 100.',
          ],
          solution: '0.23 × 0.77 = 0.1771. ÷ 500 = 0.000354. √0.000354 ≈ 0.0188, or 1.9 percentage points. So canopy is about 23% ± 3.8, roughly 19% to 27%.',
          after: 'Now you can say how sure you are. That one line makes the whole brief more believable.',
        },
      },
      {
        check: {
          ask: 'You used only 100 points instead of 500. What happens to the standard error?',
          replies: ['It shrinks', 'It grows, so the estimate is less sure', 'It stays the same'],
          right: 1,
          why: 'n is under the square root at the bottom of the formula. Fewer points make the error larger: with a fifth of the points it is a bit more than twice as big.',
        },
      },
      { say: 'Next, a second source. Many cities have published a canopy study. Search for yours by name.' },
      { say: 'American Forests’ free Tree Equity Score map also shows canopy for neighborhoods across the U.S.' },
      { say: 'If the numbers differ, look for why before you decide who is wrong. Different years, different edges, or different photos all change a canopy number.' },
      {
        say: 'Use this list when your number and another source disagree.',
        board: {
          title: 'When two sources differ',
          lines: [
            'Same area? Check the edges',
            'Same year? Trees grow and are cut down',
            'Same method? Points, satellite or laser scans',
            'Within the error? Then they may agree',
          ],
        },
      },
      {
        check: {
          ask: 'Your estimate is 23% ± 3.8. The city’s study says 25%. What do you conclude?',
          replies: ['Your work is wrong', 'They agree within your error; say so in the brief', 'The city is wrong'],
          right: 1,
          why: '25 percent falls inside your range of about 19 to 27 percent. Two methods landing close together is good news for both.',
        },
      },
      { say: 'Now the action. In lesson four you learned what a council can adopt: an owner, an action, a number, a date, money and a measure.' },
      {
        say: 'Check your draft action against those six. Most first drafts miss two or three.',
        board: {
          title: 'The six parts of an action',
          lines: [
            'Who does it (an office or group)',
            'What, with a number',
            'By when',
            'With what money · and how it is measured',
          ],
        },
      },
      {
        code: {
          title: 'Sharpen your action',
          kind: 'write',
          prompt: 'Rewrite this draft action so it names who, what with a number, by when, with what money, and how it will be measured. Base it on your own findings if you like.',
          starter: 'The city should plant more trees in Maple Park because it is hot.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Names who does it', uses: 'Department|Office|Division|Agency|association|Public Works|Forestry', flags: 'i' },
            { name: 'Gives a year', uses: '\\b20[2-9]\\d\\b' },
            { name: 'Names the money', uses: '\\$\\s?\\d|budget|grant|fund', flags: 'i' },
            { name: 'Says how it is measured', uses: 'measure|report|track', flags: 'i' },
            { name: 'Drops the vague "should"', lacks: '\\bshould\\b', flags: 'i' },
          ],
          hints: [
            'Start with the year and the office: "By 2029, the Forestry Division will…"',
            'Add a number and a place: how many trees, on which streets.',
            'End with the money and the measure: who pays, and what is reported each year.',
          ],
          solution: 'By 2029, the city’s Forestry Division will plant 400 street trees on the south side of Maple Park, where canopy is lowest, paid for with a $300,000 state urban forestry grant and the capital budget. It will water each tree for three years, measure canopy cover every two years and report survival and canopy to the council.',
          review: 'The professor looks for an owner, a number, a date, money and a measure, and for the action to follow from the student’s own findings.',
          after: 'That action can be voted on and checked. It is the heart of your brief.',
        },
      },
      { say: 'Last, a fresh reader. Ask a friend or family member to read your findings for two minutes and tell you what they think you are asking for.' },
      { say: 'If they cannot say it back in one sentence, your brief is not yet clear. Fix the first paragraph until they can.' },
      {
        note: {
          prompt: 'Write your canopy result with its range, what the second source said, and the one change you made after checking.',
          example: 'Canopy 23% ± 3.8 (500 points). City study 2022: 25%, within my range. I added the map date and fixed my area’s edge.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you finish it, send it, and learn how to talk about it in an interview.' },
    ],
    recap: [
      'Standard error of a share: √(p × (1 − p) ÷ n). Report your estimate ± about 2 × SE.',
      'Compare with a second source, such as a city study or the Tree Equity Score map, and explain any gap.',
      'A strong action names who, what with a number, by when, with what money and how it is measured.',
      'Have a fresh reader say your ask back in one sentence before you send it.',
    ],
    words: [
      { term: 'standard error', means: 'how far a sample’s estimate is likely to be from the true value' },
      { term: 'margin of error', means: 'the range around an estimate, often about two standard errors' },
      { term: 'second source', means: 'independent data used to check your own result' },
      { term: 'Tree Equity Score', means: 'a free American Forests map that rates neighborhoods on tree cover and need' },
    ],
    homework: {
      deed: 'Check your measures and rewrite your action to the six-part standard',
      how: '1. Compute the standard error of your canopy estimate and write the range.\n2. Find one second source, such as your city’s canopy study or the Tree Equity Score map, and compare. Write why they might differ.\n3. Rewrite your action with who, what, a number, a date, money and a measure.\n4. Ask one person to read your findings and say your ask back in one sentence. Write what they said and what you changed.',
      link: 'https://www.treeequityscore.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'up302-16',
    title: 'Your project: finish, send and show it',
    minutes: 14,
    goals: [
      'Assemble your climate snapshot into a clear brief of one or two pages',
      'Send it to a real decision-maker, or say it in public comment',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Today your work leaves your desk. A brief that sits in a drawer changes nothing. A brief that reaches the right person might.',
        board: {
          title: 'UP 302 · Lesson 16: Finish and show',
          lines: [
            'Put the brief together',
            'Send it, or say it at a meeting',
            'Put it on your résumé',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A brief has the same shape whether a student or a city writes it. Busy readers read the top, so the ask goes near the top.',
        board: {
          title: 'The brief, in order',
          lines: [
            'Title, your name, the date, the study area',
            'The ask: your one action, in two sentences',
            'Three findings, each with a number and source',
            'A map · limits of the data · how to reach you',
          ],
        },
      },
      { say: 'The map matters. Show the edge of your area, the pooling spots from your log, and the cooling center with its half-mile walk.' },
      { say: 'Limits matter too. Say how many points you used, your margin of error, and the date of the flood map. Honesty about limits builds trust.' },
      {
        check: {
          ask: 'Where should your proposed action go in the brief?',
          replies: ['At the very end, after all the data', 'Near the top, right after the title', 'Left out, to stay neutral'],
          right: 1,
          why: 'Decision-makers often read only the first part. Put the ask first, then the findings that support it.',
        },
      },
      {
        say: 'Now send it. A short email with the brief attached works. Say who you are, what you found in one line, and what you ask.',
        board: {
          title: 'Where to send it',
          lines: [
            'Your council member’s office (city website)',
            'A neighborhood association or campus office',
            'Public comment at a council or commission meeting',
            'Keep it polite, short and about the place',
          ],
        },
      },
      { say: 'Public comment is the time at a public meeting when anyone may speak. Many cities give each speaker two or three minutes. Check the rules first.' },
      {
        solve: {
          title: 'Fitting the comment in the time',
          prompt: 'Your city gives each public comment speaker 2 minutes. You speak at about 130 words a minute. What is the most words your spoken comment should be?',
          answer: 260,
          unit: 'words',
          hints: [
            'Words = minutes × words per minute.',
            '2 × 130.',
          ],
          solution: '2 minutes × 130 words a minute = 260 words. Aim a little under, about 230, so you never get cut off before your ask.',
          after: 'Practice it aloud with a timer. Say your ask in the first thirty seconds.',
        },
      },
      { say: 'Then the résumé. Write it as an accomplishment: what you did, with what tools, and the result. Numbers make it real.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé bullet points for your project. Start with a strong verb, name the tools, and include at least one number.',
          starter: 'Did a project about climate.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Starts with an action verb', uses: '^\\s*(Assessed|Measured|Mapped|Analyzed|Led|Produced|Conducted|Completed|Estimated|Surveyed|Prepared|Wrote)' },
            { name: 'Names a tool', uses: 'i-Tree|FEMA|map|GIS|Census|Tree Equity', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Says who received it', uses: 'council|association|office|commission|board', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like "Assessed" or "Mapped".',
            'Name the tools: i-Tree Canopy and FEMA flood maps.',
            'Add numbers (acres, points, the canopy percent) and who received the brief.',
          ],
          solution: 'Assessed heat, flood and cooling access for a 150-acre neighborhood using i-Tree Canopy (500-point sample, 23% ± 3.8 canopy) and FEMA flood maps. Wrote a two-page climate brief with a costed tree-planting action and sent it to the city council member’s office.',
          review: 'The professor looks for a strong verb, real tools, numbers and a real reader, all of it true to what the student did.',
          after: 'That line tells an employer you can measure, write and deliver. Keep it true; you may be asked about every word.',
        },
      },
      {
        say: 'In an interview, tell it as a short story: the situation, what you did, and the result. Then say what you would do differently.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Situation: the place and the question',
            'Action: your three measures and the checks',
            'Result: the brief, who got it, what happened',
            'Lesson: what you would do differently',
          ],
        },
      },
      { say: 'A result can be small. "The council office thanked me and passed it to the forester" is a real result. Never claim more than happened.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is strongest?',
          replies: ['"I care a lot about the climate."', '"I measured an area’s canopy at 23% and sent a costed action to my council member."', '"I solved my city’s heat problem."'],
          right: 1,
          why: 'It is specific and true: a place, a method, a number and a result. The first is vague, and the third claims far more than one student project can do.',
        },
      },
      { say: 'What next? GIS is the core tool of this work, and UP 201 teaches it.' },
      { say: 'Many planners later earn the AICP credential. It takes a degree, years of planning experience and an exam.' },
      { say: 'For green building, the LEED Green Associate exam from the U.S. Green Building Council is a common first credential. Keep adding projects too.' },
      {
        explain: {
          ask: 'In your own words: what did your project show, and what would you do next with it?',
          look: ['canopy', 'flood', 'action', 'sent'],
          model: 'It showed my area’s canopy is below a common goal, where rain pools, and who is far from a cooling center. I proposed one specific action, sent it to my council member, and next I would follow up and learn GIS.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You can count a city’s carbon, cool and drain it, weigh its risks and turn a plan into action. Go build something that lasts.' },
    ],
    recap: [
      'A brief puts the ask near the top, then three findings with numbers and sources, a map and its limits.',
      'Send it to someone who can act, or speak in public comment, short and polite, ask first.',
      'Write the résumé line with a strong verb, real tools, numbers and a real reader, and keep it true.',
      'Next: GIS, then credentials such as LEED Green Associate and, with experience, AICP.',
    ],
    words: [
      { term: 'public comment', means: 'time at a public meeting when anyone may speak to the officials' },
      { term: 'limitations', means: 'what your data cannot show, said plainly in a report' },
      { term: 'AICP', means: 'the American Institute of Certified Planners and its professional credential' },
      { term: 'LEED Green Associate', means: 'an entry credential in green building from the U.S. Green Building Council' },
    ],
    homework: {
      deed: 'Finish your climate snapshot brief and send it to a real decision-maker',
      how: '1. Put the brief together: title and date, your action near the top, three findings with numbers and sources, a simple map and the limits.\n2. Keep it to one or two pages, and read it aloud once to catch errors.\n3. Email it to your council member, neighborhood association or campus office, with a three-sentence note. Save the sent email.\n4. Add the résumé bullet to your résumé and write the four-part interview story on one page.',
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
  {
    ask: 'A city’s emissions stayed flat while its population grew 20 percent. What is the honest way to report this?',
    replies: ['Emissions fell sharply', 'Emissions per person fell, but the total did not', 'Emissions per person rose', 'Nothing can be said without new data'],
    right: 1,
    why: 'The same total shared by more people means less per person. But the climate feels the total, so the target still needs real cuts.',
  },
  {
    ask: 'A neighborhood of 100 acres has 15 acres of tree canopy and a goal of 25 percent. A mature tree shades about 700 square feet. About how many mature trees close the gap?',
    replies: ['About 62', 'About 140', 'About 622', 'About 3,600'],
    right: 2,
    why: 'The gap is 10 acres × 43,560 = 435,600 sq ft. 435,600 ÷ 700 ≈ 622 trees, and more must be planted to allow for losses.',
  },
  {
    ask: 'A roof of 1,200 square feet drains to a rain garden sized for a 1-inch storm, 6 inches deep. How big should the garden be?',
    replies: ['200 square feet', '100 square feet', '600 square feet', '1,200 square feet'],
    right: 0,
    why: 'Volume = 1,200 × 1 ÷ 12 = 100 cubic feet. Area = 100 ÷ 0.5 ft of depth = 200 square feet.',
  },
  {
    ask: 'Before digging a rain garden in the U.S., what must you do first?',
    replies: ['Water the lawn', 'Buy the plants', 'Dig a test hole right by the foundation', 'Call 811 so buried utility lines are marked'],
    right: 3,
    why: 'Gas, power and water lines can lie just under a lawn. The free 811 service has them marked before you dig.',
  },
  {
    ask: 'A home has a 1 percent yearly chance of a flood that would cause $40,000 of damage. What is its expected annual loss?',
    replies: ['$40', '$400', '$4,000', '$40,000'],
    right: 1,
    why: 'Expected annual loss = yearly chance × damage = 0.01 × $40,000 = $400 a year on average.',
  },
  {
    ask: 'A city used 100,000,000 kWh of electricity on a grid that emits 0.5 kg of CO₂ per kWh. How many metric tons of CO₂ is that?',
    replies: ['500 tons', '5,000 tons', '50,000 tons', '500,000 tons'],
    right: 2,
    why: '100,000,000 × 0.5 = 50,000,000 kg, and ÷ 1,000 that is 50,000 metric tons.',
  },
  {
    ask: 'An office of 20,000 square feet used 1,200,000 kBtu of energy last year. What is its energy use intensity?',
    replies: ['6 kBtu per sq ft', '600 kBtu per sq ft', '24 kBtu per sq ft', '60 kBtu per sq ft'],
    right: 3,
    why: 'EUI = energy ÷ floor area = 1,200,000 ÷ 20,000 = 60 kBtu per square foot per year.',
  },
  {
    ask: 'A green street plan puts large oak trees in small pits right under power lines. What is the best review comment?',
    replies: ['Choose small species suited to space under wires, and give trees more soil', 'Approve it as drawn', 'Remove every tree from the street', 'Ask for taller trees'],
    right: 0,
    why: 'Large trees under wires get cut back hard, and tiny pits stunt them. The right species with enough soil lives long and shades well.',
  },
  {
    ask: 'Two cooling centers reach 2,000 of a city’s 5,000 residents aged 65 and older within a half-mile walk. A new one reaches 1,000 more. What is the coverage now?',
    replies: ['40 percent', '50 percent', '60 percent', '80 percent'],
    right: 2,
    why: '2,000 + 1,000 = 3,000 of 5,000 is 0.6, or 60 percent, up from 40 percent.',
  },
  {
    ask: 'Your canopy estimate is 0.20 from 400 random points. Using SE = √(p(1 − p) ÷ n), what is the standard error?',
    replies: ['0.4 percentage points', '2 percentage points', '8 percentage points', '20 percentage points'],
    right: 1,
    why: '0.20 × 0.80 = 0.16. 0.16 ÷ 400 = 0.0004. √0.0004 = 0.02, which is 2 percentage points.',
  },
];
