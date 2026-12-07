// AGEN 302 — Farm Structures & Energy. Professor Henrik Eidsvaag, the Machine Shed
// (the Mill & Machine Shed). How a farm building carries its loads and is laid out,
// how it is ventilated and how stored grain is kept, how a farm can use sun, wind and
// manure for power, and how to stay safe around farm electricity and budget its energy.
// Its stations: 0 the demonstration table (a model roof truss; three jars of corn with
// a moisture meter; a small solar panel under a lamp), 1 the engine frame (Ruth; a
// portable generator on the floor beside the cutaway engine, used in lesson 4),
// 2 the irrigation model (Arjun; AGEN 202's ground, not used here). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agen302-1',
    title: 'Barns, shops and storage: loads and layouts',
    minutes: 13,
    goals: [
      'Name the loads a building carries and trace them to the ground',
      'Size a footing from a post load and the soil',
      'Lay out a shop or barn for doors, drainage, hay and fuel',
    ],
    steps: [
      {
        say: 'Welcome to the structures half of the class. A building is a long argument with gravity, wind and snow, and it has to win every winter.',
        board: {
          title: 'AGEN 302 · Lesson 1: Loads and layouts',
          lines: [
            'Dead, live, snow and wind loads, in pounds per square foot',
            'The load path: roof to truss to post to footing to soil',
            'Footing area = load ÷ soil bearing',
            'Layout: doors, drainage, hay and fuel kept apart',
          ],
        },
      },
      {
        say: 'Dead load is the building’s own weight. Live load comes and goes: people, equipment, hay. Snow sits on the roof; wind pushes walls and lifts roofs.',
        board: {
          title: 'The loads',
          lines: [
            'Dead: trusses, roofing, the structure itself',
            'Live: people, equipment, stored goods',
            'Snow: its own load in the code, often the biggest',
            'Wind: pushes walls, lifts the roof (uplift)',
            'Measured in pounds per square foot (psf)',
          ],
        },
      },
      { say: 'Design snow loads run from zero on the Gulf coast to heavy in the north. Design winds are highest on the hurricane coasts.' },
      { say: 'They come from your local building code, so look yours up.' },
      { say: 'Some states exempt farm buildings from permits. The exemption does not exempt the roof from gravity, so design it as if the inspector were coming.' },
      {
        say: 'Every load follows a path to the ground, and the weakest link on that path sets the limit. A barn is only as strong as its weakest piece.',
        board: {
          title: 'The load path',
          lines: [
            'Roof covering → purlins → trusses',
            'Trusses → posts or walls',
            'Posts → footings',
            'Footings → soil',
          ],
        },
      },
      { say: 'A common farm building is post-frame, the pole barn. Big posts hold the trusses and the girts, the sideways boards that carry the siding.' },
      { say: 'It is fast, cheap per square foot, and good for shops and machine sheds.' },
      { say: 'Each post carries the roof area halfway to the next support in each direction. That is its tributary area.' },
      { say: 'Load on the post equals that area times the load in psf.' },
      {
        solve: {
          title: 'Load on one sidewall post',
          prompt: 'A pole barn is 40 ft wide. Trusses span the width and rest on posts in the two sidewalls, 8 ft apart. Each post carries half the width. The roof design load is 40 psf. What load does one post carry?',
          answer: 6400,
          unit: 'lb',
          hints: [
            'Tributary area = half the width times the post spacing: 20 ft × 8 ft = ?',
            '160 sq ft. Multiply by 40 pounds per square foot.',
          ],
          solution: 'Tributary area = 20 ft × 8 ft = 160 sq ft. Load = 160 × 40 psf = 6,400 lb on each post.',
          after: 'That is three tons on one post. The footing has to spread it over enough soil.',
        },
      },
      {
        say: 'A footing spreads the load. Soil can carry only so many pounds per square foot. Divide the load by that, and you have the area.',
        board: {
          title: 'Sizing a footing',
          lines: [
            'Area (sq ft) = load (lb) ÷ allowable soil bearing (psf)',
            '5,000 lb on 2,000 psf soil: 5,000 ÷ 2,000 = 2.5 sq ft',
            '2.5 sq ft is a pad about 19 in square',
            'Model codes assume about 1,500 psf for clay; check yours',
          ],
        },
      },
      {
        check: {
          ask: 'A post carries 6,400 lb on clay rated at 1,500 psf. Which square pad is big enough?',
          replies: ['18 in square (2.25 sq ft)', '24 in square (4 sq ft)', '30 in square (6.25 sq ft)', '12 in square (1 sq ft)'],
          right: 2,
          why: '6,400 ÷ 1,500 = 4.27 sq ft. A 24 in pad is 4 sq ft, just short. The 30 in pad is 6.25 sq ft, enough. In cold country the footing must also sit below the frost depth.',
        },
      },
      {
        lab: {
          title: 'Loading a model roof truss',
          at: 0,
          intro: 'Come to the demonstration table. I built a model roof truss from wood strips with a string for the bottom chord. We will load it.',
          steps: [
            {
              do: 'Rest the truss on two smooth blocks',
              see: 'The two sloping top strips lean together at the peak. The bottom string is pulled snug between the two ends.',
            },
            {
              do: 'Hang a weight at the peak',
              see: 'The peak dips a hair. The top strips are pushed together, in compression, and the string is pulled tight, in tension.',
            },
            {
              do: 'Predict, then cut the bottom string',
              ask: 'What happens when you cut the string?',
              replies: ['Nothing; the top strips hold it up', 'The ends slide apart and the truss folds flat', 'The peak jumps upward'],
              right: 1,
              why: 'Without the bottom chord, nothing holds the ends together. The sloping top strips push the ends outward, and the truss folds. The chord is a tie, not a decoration.',
            },
            {
              do: 'Move the weight beside the left support',
              ask: 'Which support carries more of the weight now?',
              replies: ['The left one', 'The right one', 'Both exactly the same'],
              right: 0,
              why: 'A load close to a support goes mostly to that support. Centered, they share it. This is why a post carries its tributary area, and why concentrated loads need extra posts.',
            },
            {
              do: 'Read the card on the table',
              see: 'It says: every piece of a truss is mostly pushed or pulled in a straight line. That is how small lumber spans a wide barn.',
            },
          ],
          record: 'In your own words: what job does the bottom chord of a truss do?',
          after: 'Trusses are triangles, and a triangle does not change shape unless a piece breaks.',
        },
      },
      {
        say: 'Layout is half of design. Size doors for your biggest machine plus a safe margin, and slope the ground so water runs away from the walls.',
        board: {
          title: 'Layout checklist',
          lines: [
            'Door: your biggest machine plus a safe margin',
            'Ground sloped away from the walls',
            'Hay and fuel kept apart from the shop and animals',
            'Room to turn around and to add on later',
          ],
        },
      },
      { say: 'Keep hay in its own shed.' },
      { say: 'Bales baled too wet heat up and can catch fire, and a hay fire in the barn that houses your animals and tractors costs everything.' },
      {
        check: {
          ask: 'You plan to store 400 round bales. Where is the best place for them?',
          replies: ['Inside the shop, near the tractors', 'In a separate shed away from other buildings', 'Along the wall of the animal barn', 'Under the same roof as the fuel tank'],
          right: 1,
          why: 'Hay can overheat and ignite, and a fire spreads fast. A separate shed some distance from the barn, shop and fuel keeps one failure from becoming all of them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does the weight of snow on a roof get to the ground?',
          look: ['truss', 'post', 'footing', 'soil', 'load'],
          model: 'The snow loads the roof covering, which passes it to the purlins and trusses. The trusses pass it to the posts, the posts to the footings, and the footings spread it over the soil. Every link has to be strong enough.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: air and heat in the building, and how to keep grain from spoiling.' },
    ],
    recap: [
      'Dead load is the building’s weight, live load is people and contents, snow sits on the roof, wind pushes and lifts; all in psf, from local code.',
      'Loads follow a path: roof, purlins, trusses, posts, footings, soil. The weakest link sets the limit.',
      'A post carries its tributary area times the psf; a footing’s area is the load ÷ the soil’s allowable bearing.',
      'Lay out for the biggest door, water running away, hay and fuel kept apart, and room to grow.',
    ],
    words: [
      { term: 'dead load', means: 'the weight of the building itself' },
      { term: 'live load', means: 'weight that comes and goes, like people, equipment and stored goods' },
      { term: 'tributary area', means: 'the part of a roof or floor that one post or wall carries' },
      { term: 'footing', means: 'the base that spreads a post’s load over the soil' },
      { term: 'post-frame', means: 'a building held by large posts, also called a pole barn' },
      { term: 'bottom chord', means: 'the lower member of a truss, which ties its ends together' },
      { term: 'purlin', means: 'a horizontal roof beam that carries the roof covering to the trusses' },
      { term: 'girt', means: 'a horizontal wall board between posts that carries the siding' },
    ],
    homework: {
      deed: 'Look up the design snow and wind loads for your address',
      how: 'Open the free ATC Hazards by Location tool, enter an address you know, and find the ground snow load and the design wind speed. Write them down. Then look at one building near you and note how its roof is shaped and whether you think it was built for those loads.',
      link: 'https://hazards.atcouncil.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agen302-2',
    title: 'Ventilation, heating and grain bin management',
    minutes: 14,
    goals: [
      'Work out an airflow from a building’s volume and its air changes',
      'Find the heat needed to warm incoming air and the fuel it takes',
      'Judge whether stored grain is dry and cool enough, and enter a bin safely',
    ],
    steps: [
      {
        say: 'Animals give off moisture, heat and carbon dioxide, and manure gives off ammonia. Without fresh air a barn gets damp, hot and unhealthy.',
        board: {
          title: 'AGEN 302 · Lesson 2: Air, heat and grain',
          lines: [
            'Ventilation removes moisture, heat and gas',
            'Air changes: cfm = volume × changes per hour ÷ 60',
            'Heat to warm air: Q = 1.08 × cfm × ΔT',
            'Grain: dry, cool, clean, checked',
          ],
        },
      },
      { say: 'Ventilation has three jobs. In winter, a small steady flow removes moisture. In mild weather, more flow holds the temperature.' },
      { say: 'In heat, a high flow takes heat out.' },
      {
        say: 'Barns use natural ventilation, with open sidewalls and a ridge vent, or fans with inlets. Inlets decide where air goes; fans decide how much.',
      },
      {
        say: 'Airflow is cfm, cubic feet per minute. Animals have set rates, so use your extension service’s numbers. For a shop, think in air changes per hour.',
        board: {
          title: 'Air changes',
          lines: [
            'cfm = volume (cu ft) × air changes per hour ÷ 60',
            'Shed 30 × 24 × 10 ft = 7,200 cu ft',
            '5 changes an hour: 7,200 × 5 ÷ 60 = 600 cfm',
          ],
        },
      },
      {
        solve: {
          title: 'Fan size for a shop',
          prompt: 'A machine shop is 50 ft by 40 ft with a 14 ft ceiling. You want 6 air changes an hour. What fan capacity do you need, in cfm?',
          answer: 2800,
          unit: 'cfm',
          hints: [
            'Volume = 50 × 40 × 14 = ? cubic feet.',
            '28,000 cu ft. Multiply by 6 changes an hour, then divide by 60 minutes.',
          ],
          solution: 'Volume = 50 × 40 × 14 = 28,000 cu ft. 28,000 × 6 = 168,000 cu ft an hour. 168,000 ÷ 60 = 2,800 cfm.',
          after: 'In winter, every cubic foot you push out is warm air you paid for.',
        },
      },
      {
        say: 'Every cubic foot of cold air coming in must be warmed. The heat it takes is Q equals 1.08 times cfm times the temperature rise, in BTU an hour.',
        board: {
          title: 'Heat to warm incoming air',
          lines: [
            'Q (BTU/hr) = 1.08 × cfm × ΔT (°F)',
            '1,000 cfm warmed by 30°F: 32,400 BTU/hr',
            'Propane holds about 91,500 BTU a gallon',
            'A heater that is 80% efficient burns 25% extra',
          ],
        },
      },
      {
        check: {
          ask: 'A shop exhausts 500 cfm. It is 10°F outside and 50°F inside. How much heat does warming that air take?',
          replies: ['27,000 BTU/hr', '43,200 BTU/hr', '2,000 BTU/hr', '21,600 BTU/hr'],
          right: 3,
          why: 'ΔT is 50 − 10 = 40°F. Q = 1.08 × 500 × 40 = 21,600 BTU/hr. Using 50°F as the rise instead of 40 gives 27,000, which is the usual slip.',
        },
      },
      {
        solve: {
          title: 'Propane for the vent air',
          prompt: 'A heater warms 1,000 cfm of incoming air from 10°F to 50°F. It is 80% efficient. Propane holds 91,500 BTU a gallon. How many gallons per hour?',
          answer: 0.59,
          tolerance: 0.02,
          unit: 'gallons per hour',
          hints: [
            'Heat needed: 1.08 × 1,000 × 40 = 43,200 BTU/hr.',
            'Fuel input = 43,200 ÷ 0.80 = 54,000 BTU/hr. Divide by 91,500.',
          ],
          solution: 'Heat = 1.08 × 1,000 × 40 = 43,200 BTU/hr. Input = 43,200 ÷ 0.80 = 54,000 BTU/hr. Propane = 54,000 ÷ 91,500 = 0.59 gal/hr.',
          after: 'About 14 gallons a day running steadily. That is why barns ventilate no more than they must.',
        },
      },
      {
        say: 'Now grain. Molds and insects need moisture and warmth, so keep it dry, cool, clean and checked. Safe moisture depends on how long you store it.',
        board: {
          title: 'Safe storage moisture (typical)',
          lines: [
            'Corn: 15% to spring, 13–14% over the summer',
            'Soybeans: 13% to spring, 11–12% over the summer',
            'Wheat: about 13% or less',
            'Check your state extension table',
          ],
        },
      },
      {
        lab: {
          title: 'Checking three jars of corn',
          at: 0,
          intro: 'Come to the demonstration table. Three jars of this fall’s shelled corn sit beside a moisture meter. Let us check each one.',
          steps: [
            {
              do: 'Meter jar A',
              see: 'The meter reads 13.4 percent. The kernels rattle dry in the jar and smell clean.',
            },
            {
              do: 'Meter jar B',
              see: 'The meter reads 14.9 percent. The kernels feel cool and a little heavier in the hand.',
            },
            {
              do: 'Meter jar C',
              see: 'The meter reads 18.2 percent. The inside of the glass is fogged and the corn smells damp.',
            },
            {
              do: 'Choose what can stay until next July',
              ask: 'Which jars are safe to hold in a bin through the summer?',
              replies: ['A and B', 'Only A', 'All three if the bin has a fan'],
              right: 1,
              why: 'Summer storage needs about 13 to 14 percent. B would keep to spring but not through a warm summer. C is far too wet, and a fan does not fix that.',
            },
            {
              do: 'Decide about jar C',
              ask: 'What should you do with jar C?',
              replies: ['Dry it down or sell it soon', 'Mix it into the dry corn to average it out', 'Put it on top and run the fan harder'],
              right: 0,
              why: 'Mixing makes a damp pocket that molds, and moisture moves through a bin. Wet grain needs drying or quick sale, not hiding in a bigger pile.',
            },
          ],
          record: 'In your own words: why will corn at 15 percent last until spring but not through summer?',
          after: 'Moisture and temperature decide how long grain keeps. Check both, and write the numbers down.',
        },
      },
      {
        say: 'Aeration fans push a little air through the grain to cool it evenly: about 0.1 cfm per bushel. Natural-air drying needs about 1 cfm per bushel.',
        board: {
          title: 'Aeration',
          lines: [
            'Cool the grain as the weather cools; keep it cool into summer',
            'About 0.1 cfm per bushel to cool',
            'Natural-air drying: about 1 cfm per bushel or more',
            'Goal: the whole bin at one temperature',
          ],
        },
      },
      { say: 'Why? Warm grain in the middle sends moist air rising to a cold top, where it condenses and forms a crust.' },
      { say: 'Checking the bin on a schedule catches that early.' },
      {
        say: 'Bin safety is life safety. Flowing grain can bury a person in seconds. Never walk on grain that is moving or crusted. Lock out the power first.',
        board: {
          title: 'Grain bin safety',
          lines: [
            'Never enter while the unload auger runs',
            'Lock out and tag the power before going in',
            'Wear a harness, with a watcher outside',
            'A crust or bridge: stay out and get help',
          ],
        },
      },
      {
        check: {
          ask: 'The top of the bin has crusted and the grain below will not flow. A helper offers to walk in with a pole. What is right?',
          replies: ['Walk in; the pole will test the footing', 'Stay out, lock out the power and get proper help', 'Run the auger harder and wait', 'Send him in quickly before it gets worse'],
          right: 1,
          why: 'A crust can hide a hollow below it, and the grain can swallow a person in seconds. Do not enter. Lock out the power and call someone trained, or use remote tools.',
        },
      },
      {
        note: {
          prompt: 'Write the three moisture numbers you would use for your own farm’s corn, and what each is for.',
          example: 'Corn at 15 percent is for use before spring; 13 to 14 for summer; anything wetter gets dried first.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: sun, wind and manure as farm energy.' },
    ],
    recap: [
      'cfm = volume × air changes per hour ÷ 60; the barn’s ventilation moves moisture and heat out.',
      'Heat to warm incoming air: Q = 1.08 × cfm × ΔT BTU/hr; a heater’s input is the heat divided by its efficiency.',
      'Corn keeps at about 15 percent to spring and 13–14 over the summer; wetter grain must be dried.',
      'Never enter a bin with moving or crusted grain; lock out the power and get a watcher.',
    ],
    words: [
      { term: 'cfm', means: 'cubic feet per minute, a measure of airflow' },
      { term: 'air changes per hour', means: 'how many times the building’s air is replaced in an hour' },
      { term: 'BTU', means: 'British thermal unit, a unit of heat energy' },
      { term: 'aeration', means: 'pushing a small amount of air through stored grain to cool it' },
      { term: 'crust', means: 'a hard layer on top of stored grain from condensation and mold' },
      { term: 'moisture content', means: 'the share of grain’s weight that is water' },
    ],
    homework: {
      deed: 'Find your state’s safe storage moisture table for three grains',
      how: 'Search for your state’s land-grant university extension guide to safe grain storage moisture. Find the numbers for shelled corn, soybeans and wheat, for storage through spring and through summer. Write them in a small table and compare with the numbers on the board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agen302-3',
    title: 'Solar, wind and biogas on the farm',
    minutes: 14,
    goals: [
      'Tell power (kW) from energy (kWh) and size a solar array',
      'Say why wind power depends on the cube of wind speed',
      'Estimate the electricity from a manure digester',
    ],
    steps: [
      {
        say: 'A farm has sunny roofs, open land, wind, and manure. Today we decide which of them can pay, starting with the vocabulary.',
        board: {
          title: 'AGEN 302 · Lesson 3: Farm energy',
          lines: [
            'kW is a rate; kWh is an amount',
            'Solar: size by yearly kWh per kW',
            'Wind: power grows with speed cubed',
            'Biogas: manure to methane to power',
          ],
        },
      },
      {
        say: 'Power is a rate, in watts or kilowatts. Energy is power over time, in kilowatt-hours. A 100 watt bulb for 10 hours is 1 kWh. Your bill is mostly kWh.',
        board: {
          title: 'Power and energy',
          lines: [
            'kW = power (a rate)',
            'kWh = kW × hours (an amount)',
            '100 W × 10 h = 1 kWh',
            '1 kWh = 3,412 BTU',
          ],
        },
      },
      { say: 'Solar panels turn light straight into DC electricity, and an inverter makes it AC. Output depends on sun, tilt, shade, dirt and temperature.' },
      { say: 'Hot panels make a little less.' },
      {
        say: 'A panel’s rating is for lab conditions. A kilowatt of panels makes about 1,000 to 1,800 kWh a year, depending on where you live.',
        board: {
          title: 'Sizing a solar array',
          lines: [
            'System kW = yearly kWh used ÷ yearly kWh per kW',
            '24,000 kWh ÷ 1,200 = 20 kW',
            'Find your kWh per kW in the free PVWatts tool',
            'Shade and tilt change the number',
          ],
        },
      },
      {
        solve: {
          title: 'Size a farm array',
          prompt: 'A farm uses 36,000 kWh a year. At its site, a kilowatt of panels makes about 1,400 kWh a year. How many kilowatts of panels would cover the year’s use?',
          answer: 25.7,
          tolerance: 0.3,
          unit: 'kW',
          hints: [
            'Divide the yearly use by what one kW makes in a year.',
            '36,000 ÷ 1,400 = ?',
          ],
          solution: 'System size = 36,000 kWh ÷ 1,400 kWh per kW = 25.7 kW. In practice you also check roof or ground space, and the utility’s rules.',
          after: 'A calculator like PVWatts uses your actual address and tilt. Treat this as a first look.',
        },
      },
      { say: 'Many utilities credit you for extra power, called net metering. Rules differ by state and utility, so ask before you buy.' },
      { say: 'Programs like USDA’s REAP have helped farms with costs, so check what is open.' },
      {
        check: {
          ask: 'A pasture has water in a well but no power line. A solar pump fills a tank. Why does this work well without batteries?',
          replies: ['Solar panels work best at night', 'The tank stores water, so the pump only needs the sun to run', 'Batteries are illegal on farms', 'A pump uses no energy at all'],
          right: 1,
          why: 'The water goes into a tank, and the tank is the storage. The pump runs while the sun shines, and animals drink from the tank all day. A battery would add cost and trouble.',
        },
      },
      {
        lab: {
          title: 'What changes a solar panel’s output',
          at: 0,
          intro: 'Come to the demonstration table. A small solar panel sits under a lamp, wired to a meter. We will see what changes its output.',
          steps: [
            {
              do: 'Face the panel straight at the lamp',
              see: 'The meter settles near three watts. Call that full output for this lamp.',
            },
            {
              do: 'Tilt the panel 60 degrees away',
              ask: 'About what share of full output do you expect?',
              replies: ['About half', 'About 90 percent', 'About a tenth'],
              right: 0,
              why: 'Light on a flat surface falls off with the cosine of the angle from straight on. The cosine of 60 degrees is 0.5. Tilt matters, which is why arrays face the sun.',
            },
            {
              do: 'Shade one cell with a card',
              see: 'The output falls by far more than one cell’s share. Cells are wired in a string, and a shaded one chokes the current. Bypass diodes soften it, but shade costs a lot.',
            },
            {
              do: 'Let the lamp warm the panel a minute',
              see: 'The reading creeps down a little as the panel heats. Panels like cool, bright days.',
            },
            {
              do: 'Read the card on the table',
              see: 'It says panel ratings assume 1,000 watts per square meter of sun at 25°C, a lab condition a roof seldom sees. Expect less on a real day.',
            },
          ],
          record: 'In your own words: name three things that lower a solar array’s output on a real farm.',
          after: 'Sun, angle, shade and heat. Those four decide what the meter says on your roof.',
        },
      },
      {
        say: 'Wind is different, because the power in the wind grows with the cube of its speed. Double the speed and you get eight times the power.',
        board: {
          title: 'Power in the wind',
          lines: [
            'P = ½ × air density × rotor area × speed³',
            'Air density about 1.225 kg/m³ at sea level',
            '10 m² at 5 m/s: 0.5 × 1.225 × 10 × 125 = 766 W',
            'Double the speed: 8 times the power',
          ],
        },
      },
      { say: 'No turbine takes all of it. The Betz limit says the most any turbine can capture is about 59 percent, and real ones get less.' },
      { say: 'Small turbines need steady wind well above treetops.' },
      {
        solve: {
          title: 'Power in the wind',
          prompt: 'A rotor sweeps 20 square meters. The wind blows at 8 m/s and air density is 1.225 kg/m³. How many watts of power are in the wind passing through it? Use P = ½ × density × area × speed³.',
          answer: 6272,
          tolerance: 5,
          unit: 'watts',
          hints: [
            'Speed cubed first: 8 × 8 × 8 = ?',
            '512. Then 0.5 × 1.225 × 20 × 512.',
          ],
          solution: 'Speed cubed = 512. P = 0.5 × 1.225 × 20 × 512 = 6,272 W. A real turbine would capture only part of this.',
          after: 'At 4 m/s the same rotor would see only 784 W. That is why tower height matters so much.',
        },
      },
      {
        say: 'Biogas starts with manure. In a sealed, warm tank without air, bacteria make biogas: about 55 to 65 percent methane, the rest mostly carbon dioxide.',
        board: {
          title: 'Biogas',
          lines: [
            'Manure + bacteria + no air + warmth = biogas',
            'About 55–65% methane, the rest mostly CO2',
            'About 600 BTU per cubic foot',
            'Engine-generator: 30–40% efficient, plus recoverable heat',
          ],
        },
      },
      {
        solve: {
          title: 'Electricity from biogas',
          prompt: 'A digester makes 10,000 cu ft of biogas a day at 600 BTU per cu ft. An engine-generator turns 30% of that into electricity. How many kWh a day? (1 kWh = 3,412 BTU.)',
          answer: 527.6,
          tolerance: 2,
          unit: 'kWh per day',
          hints: [
            'Energy in the gas: 10,000 × 600 = 6,000,000 BTU a day.',
            '30 percent is 1,800,000 BTU. Divide by 3,412 BTU per kWh.',
          ],
          solution: 'Gas energy = 10,000 × 600 = 6,000,000 BTU. Electric = 0.30 × 6,000,000 = 1,800,000 BTU. 1,800,000 ÷ 3,412 = 527.6 kWh a day.',
          after: 'About 22 kW round the clock. And the engine’s heat can warm the digester or a barn.',
        },
      },
      { say: 'Digesters fit where manure is collected in one place every day: large dairies, hog farms, big layer houses.' },
      { say: 'They are costly, need permits and a skilled operator, and make hazardous gas.' },
      {
        check: {
          ask: 'Biogas contains hydrogen sulfide as well as methane. What does that mean for the farm?',
          replies: ['It makes the gas safer to burn', 'It is harmless and can be ignored', 'It needs ventilation, gas monitoring and cleaning, since it is toxic and corrosive', 'It only matters for solar panels'],
          right: 2,
          why: 'Hydrogen sulfide is toxic and corrodes engines and pipes. Methane is flammable and can explode. A digester needs leak detection, ventilation and trained operators.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which source, solar, wind or biogas, would you look at first for a small livestock farm, and why?',
          look: ['sun', 'wind', 'manure', 'cost', 'site'],
          model: 'It depends on the site. Solar suits most farms and has no moving parts. Wind needs steady, strong wind and a tall tower. Biogas needs lots of manure in one place. For a small farm, solar is usually the first to price.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson: keeping all of this safe, and adding up what it costs.' },
    ],
    recap: [
      'kW is a rate and kWh is an amount; system kW = yearly kWh used ÷ yearly kWh per kW.',
      'Solar output falls with tilt, shade and heat; a solar pump into a tank needs no battery.',
      'Wind power is ½ × density × area × speed³: double the speed, eight times the power; no turbine beats about 59 percent.',
      'Biogas is mostly methane; 10,000 cu ft a day at 600 BTU and 30 percent efficiency is about 528 kWh a day.',
    ],
    words: [
      { term: 'kilowatt-hour', means: 'the energy of 1,000 watts used for an hour; the unit on an electric bill' },
      { term: 'inverter', means: 'a device that turns solar DC into AC' },
      { term: 'Betz limit', means: 'the most a wind turbine can take from the wind, about 59 percent' },
      { term: 'anaerobic digestion', means: 'bacteria breaking down manure without air to make biogas' },
      { term: 'methane', means: 'the main fuel gas in biogas and natural gas' },
      { term: 'net metering', means: 'a utility credit for power a farm sends to the grid' },
    ],
    homework: {
      deed: 'Estimate the yearly output of a 10 kW solar array at your address',
      how: 'Open PVWatts, the free solar calculator from the U.S. Department of Energy’s national lab, enter an address you know, set system size to 10 kW, and accept the default tilt. Write down the yearly kWh it predicts and the kWh per kW. Then change the tilt or add some shading loss and see how the number moves.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agen302-4',
    title: 'Electrical safety and farm energy budgets',
    minutes: 14,
    goals: [
      'Use watts = volts × amps and know what protects a circuit',
      'Name the basic farm electrical hazards and the safe response',
      'Work out the electricity a motor or lighting load uses and costs',
    ],
    steps: [
      {
        say: 'Electricity is the quiet hazard on a farm. Wet floors, dust, rodents and old wire make it worse. Today we learn the basics, then budget what we use.',
        board: {
          title: 'AGEN 302 · Lesson 4: Safety and budgets',
          lines: [
            'Watts = volts × amps',
            'Breakers protect wire; GFCIs protect people',
            'Lock out, look up, keep generators outside',
            'kWh = kW × hours; cost = kWh × rate',
          ],
        },
      },
      {
        say: 'Voltage is the push, current in amps is the flow, and watts are the two multiplied. Farms use 120 and 240 volts; big motors often use three-phase.',
        board: {
          title: 'Volts, amps and watts',
          lines: [
            'Watts = volts × amps, so amps = watts ÷ volts',
            '1,500 W at 120 V: 12.5 A',
            'A steady load should stay under 80% of the breaker size',
            '20 A breaker: 16 A steady at most',
          ],
        },
      },
      { say: 'Too much current heats the wire. A breaker trips to protect the wire from overheating.' },
      { say: 'It does not protect you, and overloaded cords and wire cause fires.' },
      {
        solve: {
          title: 'Three tank heaters on one circuit',
          prompt: 'Three 1,000 W stock-tank heaters share one 120 V circuit with a 20 A breaker. How many amps do they draw together?',
          answer: 25,
          unit: 'amps',
          hints: [
            'Total watts first: 3 × 1,000 = 3,000 W.',
            'Amps = watts ÷ volts = 3,000 ÷ 120.',
          ],
          solution: 'Total = 3,000 W. Current = 3,000 ÷ 120 = 25 A. That is above the 20 A breaker, and well above the 16 A steady limit.',
          after: 'It trips on a cold night, when the animals need the water most. Use more circuits.',
        },
      },
      { say: 'A GFCI protects people. It compares the current going out and coming back.' },
      { say: 'If they differ by about five thousandths of an amp, it cuts power in a fraction of a second.' },
      { say: 'Use GFCIs in wet places like milking areas, wash bays and outdoor outlets, and press the test button every month.' },
      { say: 'If cows shy from a waterer or the milking stall, suspect stray voltage, a small shock animals feel, and call an electrician.' },
      {
        say: 'Before you work on anything electrical, switch it off at the disconnect, lock it, tag it and test that it is dead. Keep the key in your pocket.',
        board: {
          title: 'Lockout before you touch it',
          lines: [
            'Switch it off at the disconnect',
            'Lock it and tag it',
            'Test that it is dead',
            'Keep the key in your pocket',
          ],
        },
      },
      {
        say: 'Overhead lines kill farmers every year when augers, ladders and pipe go up under them. Look up before you lift anything, and stay ten feet away.',
        board: {
          title: 'Power lines',
          lines: [
            'Stay at least 10 ft away; more for big lines',
            'Look up before raising an auger or a ladder',
            'In contact: stay in the cab, call 911',
            'Only if fire: jump clear, feet together, hop away',
          ],
        },
      },
      {
        check: {
          ask: 'Your grain auger touches a power line while you are in the tractor cab, and nothing is on fire. What do you do?',
          replies: ['Jump out and run for help', 'Climb out and pull the auger free', 'Stay in the cab, warn others away and call 911', 'Drive away fast and ignore it'],
          right: 2,
          why: 'The ground near the machine can be energized. Stepping out can complete the circuit through you. Stay put, keep others away and wait for the utility. Jump clear only if the machine is on fire.',
        },
      },
      {
        lab: {
          title: 'A generator for a winter outage',
          at: 1,
          intro: 'Come over to the engine frame. Ruth has a portable generator on the floor, nameplate facing you. Picture an outage in January.',
          steps: [
            {
              do: 'Read the nameplate',
              see: 'It reads 7,500 running watts and 9,375 starting watts at 120 and 240 volts. Motors need extra power for a second when they start.',
            },
            {
              do: 'Add up the barn’s loads',
              ask: 'A 1,500 W heater, 1,200 W of lights and a 2,400 W fan. What is the running total?',
              replies: ['5,100 W', '4,500 W', '9,375 W'],
              right: 0,
              why: '1,500 + 1,200 + 2,400 = 5,100 W. That is under 7,500, but add the extra a fan motor draws at start-up and check the margin.',
            },
            {
              do: 'Choose where to run it',
              ask: 'Where does the generator go?',
              replies: ['Outdoors, well away from doors and vents', 'In the barn doorway with the door cracked open', 'In the shop with the exhaust fan on'],
              right: 0,
              why: 'Engines make carbon monoxide, which you cannot smell. Run them outdoors, well away from windows, doors and vents, and keep animals out of the exhaust.',
            },
            {
              do: 'Find the transfer switch',
              see: 'Beside the panel is a box with a lever marked LINE and GENERATOR. It cannot connect both at once.',
            },
            {
              do: 'Think about the utility’s lines',
              ask: 'What if you plug a generator into an outlet with no transfer switch?',
              replies: ['Power can flow backward onto the utility lines and hurt a lineworker', 'Nothing; the main breaker stops it', 'It makes the farm run more efficiently'],
              right: 0,
              why: 'Power can back-feed up the line to a transformer and raise it to lethal voltage, while crews think the line is dead. A transfer switch isolates your wiring from the grid.',
            },
          ],
          record: 'In your own words: list three rules for using a generator safely.',
          after: 'Size it, put it outside, and use a transfer switch. Those three keep you and the lineworkers safe.',
        },
      },
      {
        say: 'Now the energy budget. List every load, multiply its kilowatts by its hours for kWh, then by your rate for dollars. Start with the biggest loads.',
        board: {
          title: 'The energy budget',
          lines: [
            'kWh = kW × hours; cost = kWh × rate',
            'Motor input kW = 0.746 × hp ÷ efficiency',
            '5 hp at 85%: 0.746 × 5 ÷ 0.85 = 4.39 kW',
            '4.39 kW × 1,000 h = 4,388 kWh',
          ],
        },
      },
      {
        solve: {
          title: 'A ventilation fan for a season',
          prompt: 'A 10 hp fan motor is 90% efficient and runs 1,000 hours a season. Electricity costs $0.12 per kWh. What does it cost? Use input kW = 0.746 × hp ÷ efficiency.',
          answer: 994.67,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Input power: 0.746 × 10 ÷ 0.90 = ? kW.',
            'About 8.29 kW. Multiply by 1,000 hours, then by $0.12.',
          ],
          solution: 'Input = 0.746 × 10 ÷ 0.90 = 8.289 kW. Energy = 8.289 × 1,000 = 8,289 kWh. Cost = 8,289 × 0.12 = $994.67.',
          after: 'A motor’s efficiency matters. At 85 percent the same fan would use nearly 500 kWh more.',
        },
      },
      {
        solve: {
          title: 'Barn lights for a month',
          prompt: 'A barn has 24 LED fixtures of 40 W each, on 12 hours a day for 30 days. Electricity is $0.13 per kWh. What is the monthly cost?',
          answer: 44.93,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Total power: 24 × 40 W = 960 W = 0.96 kW. Hours: 12 × 30 = 360.',
            'Energy = 0.96 × 360 = 345.6 kWh. Multiply by $0.13.',
          ],
          solution: 'Power = 24 × 40 = 960 W = 0.96 kW. Hours = 12 × 30 = 360. Energy = 0.96 × 360 = 345.6 kWh. Cost = 345.6 × 0.13 = $44.93.',
          after: 'Old 100 W bulbs in the same fixtures would draw two and a half times the power.',
        },
      },
      {
        check: {
          ask: 'You can trim only one load. A 10 hp fan (8 kW) runs 3,000 hours a year. A set of lights (1 kW) runs 500. Where do you look first?',
          replies: ['The lights, since they are easy', 'Both are equal, so it does not matter', 'The fan, since its power and its hours are far larger', 'Neither; budgets do not change anything'],
          right: 2,
          why: 'A budget points to the big numbers. The fan uses about 24,000 kWh a year and the lights 500, so a better motor or a speed control saves far more. Start with the biggest loads.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what three safety habits would you teach a new hand about electricity on the farm?',
          look: ['lock', 'power line', 'GFCI', 'generator', 'breaker'],
          model: 'Lock out and tag the power before working on anything. Look up and stay away from overhead lines. Use GFCIs in wet places and test them. Run generators outdoors and only through a transfer switch.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Buildings that hold, air that moves, power that is safe. Keep asking what the load is and where it goes.' },
    ],
    recap: [
      'Watts = volts × amps; keep steady loads to 80 percent of the breaker, and breakers protect wire while GFCIs protect people.',
      'Lock out and tag before working; stay at least 10 ft from lines, and if a machine touches one, stay in the cab and call 911.',
      'Generators go outdoors, sized for the load, and connect only through a transfer switch.',
      'kWh = kW × hours; motor input kW = 0.746 × hp ÷ efficiency; budget the biggest loads first.',
    ],
    words: [
      { term: 'breaker', means: 'a switch that trips to protect wire from too much current' },
      { term: 'GFCI', means: 'a device that cuts power when current leaks, to protect people' },
      { term: 'lockout', means: 'switching a circuit off and locking the switch so no one turns it on' },
      { term: 'transfer switch', means: 'a switch that connects a generator while isolating the utility line' },
      { term: 'back-feed', means: 'power flowing from a generator out onto the utility’s lines' },
      { term: 'stray voltage', means: 'small voltage between metal surfaces that animals can feel' },
    ],
    homework: {
      deed: 'Do a safety walk-through of a shop or garage and budget three loads',
      how: 'In a garage or shop, press the test button on any GFCI outlet, look for frayed cords and overloaded power strips, and read the panel labels without opening it. Then find the watt rating on three appliances, and work out the kWh they use in a month and the cost at your rate.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agen302-5',
    title: 'Practice: loads, posts and footings on a real barn',
    minutes: 13,
    goals: [
      'Combine dead and snow load and find a sidewall post’s load',
      'Size a footing and set it below the frost depth',
      'Catch the common slips by checking units and common sense',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Same ideas as lesson 1, harder barns. I work one, you work one, then one on your own, and we check every answer.',
        board: {
          title: 'AGEN 302 · Lesson 5: Loads in practice',
          lines: [
            'Design load = dead + snow, in psf',
            'Post load = tributary area × design load',
            'Footing area = post load ÷ soil bearing',
            'Bottom of the footing below the frost depth',
            'Check: units, size and common sense',
          ],
        },
      },
      { say: 'First the design load. Dead load is real weight: metal roofing, purlins and trusses often come to about 5 to 7 psf on a post-frame roof.' },
      { say: 'Add the roof snow load from your code. For a simple shed roof, dead plus snow is usually the case that sets the size of posts and footings.' },
      {
        say: 'Here is a worked example: a machine shed 48 ft wide, posts 10 ft apart, dead load 6 psf, roof snow 30 psf.',
        board: {
          title: 'Worked example',
          lines: [
            'Design load = 6 + 30 = 36 psf',
            'Tributary area = 24 ft × 10 ft = 240 sq ft',
            'Post load = 240 × 36 = 8,640 lb',
            'Soil 2,000 psf: 8,640 ÷ 2,000 = 4.32 sq ft',
            'A 27 in square pad is 5.06 sq ft: enough',
          ],
        },
      },
      { say: 'Notice the half width. A sidewall post carries the roof halfway to the far wall, not all of it. Using the full width doubles the load.' },
      {
        solve: {
          title: 'Your turn: one sidewall post',
          prompt: 'A shed is 60 ft wide with sidewall posts 8 ft apart. The dead load is 5 psf and the roof snow load is 25 psf. What load does one sidewall post carry?',
          answer: 7200,
          unit: 'lb',
          hints: [
            'Design load = 5 + 25 = 30 psf. Tributary area = half the width × spacing.',
            'Tributary area = 30 ft × 8 ft = 240 sq ft. Multiply by 30 psf.',
          ],
          solution: 'Design load = 5 + 25 = 30 psf. Tributary area = 30 × 8 = 240 sq ft. Post load = 240 × 30 = 7,200 lb.',
          after: 'Right. Half the width, both loads, and pounds at the end.',
        },
      },
      {
        say: 'Now the slips I see most from new designers. Each gives an answer that looks fine and is wrong.',
        board: {
          title: 'Common slips',
          lines: [
            'Full width instead of half the width',
            'Snow alone, the dead load forgotten',
            'Soil bearing ÷ load: upside down',
            'Inches and feet mixed in the pad size',
            'A footing above the frost line',
          ],
        },
      },
      { say: 'Check units every time. Psf times square feet gives pounds. Pounds divided by psf gives square feet. If the units fail, the math failed.' },
      {
        check: {
          ask: 'A classmate gets a footing area of 0.23 sq ft for an 8,640 lb post on 2,000 psf soil. What went wrong?',
          replies: ['He divided bearing by load, upside down', 'He forgot the snow', 'Nothing; that is right', 'He used the full width'],
          right: 0,
          why: '2,000 ÷ 8,640 = 0.23. The right way is 8,640 ÷ 2,000 = 4.32 sq ft. A pad the size of a paperback under four tons should look wrong at once.',
        },
      },
      { say: 'Frost is the other test. Wet soil that freezes swells and lifts a footing, so its bottom must sit below your local frost depth.' },
      { say: 'In the U.S., frost depth runs from a few inches in the Deep South to four feet or more up north. Your county building office has the number.' },
      {
        check: {
          ask: 'Your county lists a 42 in frost depth. Where should the bottom of the post footing sit?',
          replies: ['18 in down, to save concrete', 'Right at the surface', 'At least 42 in down', 'Anywhere; the post holds it'],
          right: 2,
          why: 'Below the frost depth, the soil under the footing does not freeze, so it cannot heave the post up. A shallow footing can lift a corner of the barn a little each winter.',
        },
      },
      {
        lab: {
          title: 'Footing pads in a sand box',
          at: 0,
          intro: 'Come to the demonstration table. A box of damp sand, two wooden pads and a stack of iron weights. Same load, two pad sizes.',
          steps: [
            {
              do: 'Set the small pad and stack five weights',
              see: 'The small pad, 2 in square, sinks almost a quarter inch into the sand and tilts a little.',
            },
            {
              do: 'Set the large pad with the same weights',
              see: 'The large pad, 4 in square, barely marks the sand. Same weight, four times the area.',
            },
            {
              do: 'Compare the pressures',
              ask: 'The large pad has four times the area. What pressure does it put on the sand?',
              replies: ['A quarter of the small pad’s', 'The same', 'Four times as much'],
              right: 0,
              why: 'Pressure is load divided by area. Four times the area under the same load means a quarter of the pressure. That is all a footing does.',
            },
            {
              do: 'Pour water on the sand by the small pad',
              see: 'The wet sand slumps and the small pad sinks further. Water near a footing weakens the soil under it.',
            },
            {
              do: 'Choose the fix for a real barn',
              ask: 'What would you change on a real barn?',
              replies: ['Slope the ground away and size the pad for wet soil', 'Use the small pad and hope it stays dry', 'Add more weight to settle it'],
              right: 0,
              why: 'Drain water away from the walls and design for the soil you have, wet season included. More load only makes a weak soil worse.',
            },
          ],
          record: 'In your own words: why does doubling a pad’s width cut the pressure on the soil to a quarter?',
          after: 'Same load, more area, less pressure. Every footing in the world is this sand box.',
        },
      },
      {
        solve: {
          title: 'On your own: the pad’s side',
          prompt: 'A post carries 9,000 lb on soil rated at 1,500 psf. What is the smallest square pad that works? Give its side in inches.',
          answer: 29.4,
          tolerance: 0.3,
          unit: 'inches',
          hints: [
            'Area = 9,000 ÷ 1,500 = 6 sq ft.',
            'The side is the square root of 6, in feet. Multiply by 12 for inches.',
          ],
          solution: 'Area = 9,000 ÷ 1,500 = 6 sq ft. Side = √6 = 2.45 ft. 2.45 × 12 = 29.4 in. Round up: a 30 in pad.',
          after: 'Always round a footing up, never down.',
        },
      },
      {
        say: 'Last, check your own work before anyone else sees it. Three quick tests catch most mistakes.',
        board: {
          title: 'Check your work',
          lines: [
            'Units: do they come out right?',
            'Size: is it near what similar barns use?',
            'Redo it a second way, or with round numbers',
            'Write the assumptions next to the answer',
          ],
        },
      },
      { say: 'Round numbers are a fast check: 9,000 on 1,500 is six square feet, and a 30 inch pad is a little more than six. It agrees.' },
      { say: 'Pole barns are often engineered by the kit supplier. Your numbers let you ask good questions and catch a quote that looks thin.' },
      {
        explain: {
          ask: 'In your own words: how do you find a sidewall post’s footing size, from the snow on the roof down to the soil?',
          look: ['dead', 'snow', 'tributary', 'bearing', 'frost'],
          model: 'Add the dead load and the snow load in psf. Multiply by the post’s tributary area, half the width times the spacing, to get pounds. Divide by the soil’s bearing for the pad area, and set it below the frost depth.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: air for a real dairy barn, in winter and in summer.' },
    ],
    recap: [
      'Design load = dead + snow in psf; a sidewall post carries half the width times the spacing.',
      'Footing area = post load ÷ soil bearing; round the pad up and set its bottom below the frost depth.',
      'The common slips: full width, snow alone, dividing upside down, feet and inches mixed.',
      'Check every answer by its units, by round numbers and against similar barns.',
    ],
    words: [
      { term: 'design load', means: 'the total load a part is sized for, such as dead plus snow, in psf' },
      { term: 'frost depth', means: 'how deep the ground freezes in winter where you build' },
      { term: 'frost heave', means: 'freezing soil swelling and lifting a footing or post' },
      { term: 'allowable bearing', means: 'the pressure a soil can safely carry, in pounds per square foot' },
    ],
    homework: {
      deed: 'Find your county’s frost depth and size a shed post’s footing',
      how: '1) Find your county’s frost depth on its building department page, or call and ask. 2) Get your ground snow load from the ATC Hazards by Location tool. 3) For practice only, take the roof snow as 70% of the ground snow (a real design uses the code’s factors). 4) For a 40 ft shed with posts 8 ft apart and a dead load of 6 psf, find the post load and the square pad size on 1,500 psf soil. 5) Sketch the footing with its depth, units on every line, and keep the page.',
      link: 'https://hazards.atcouncil.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agen302-6',
    title: 'Practice: ventilating a dairy barn in every season',
    minutes: 13,
    goals: [
      'Set winter, mild and summer airflows from rates per animal',
      'Size fans by their rating at working pressure',
      'Size inlets and catch the common ventilation mistakes',
    ],
    steps: [
      {
        say: 'Today you ventilate a real barn, a 60-cow tie-stall dairy, through the whole year. The rates come per animal, by season.',
        board: {
          title: 'AGEN 302 · Lesson 6: Air in practice',
          lines: [
            'Rates per animal: winter, mild, summer',
            'Total cfm = animals × rate',
            'Fans: use the rating at working pressure',
            'Inlet area = cfm ÷ inlet speed',
            'Stage the fans as the weather changes',
          ],
        },
      },
      { say: 'Winter air is for moisture, so it is small. Summer air is for heat, so it is large. The jump from winter to summer is nearly tenfold.' },
      {
        say: 'A common extension table for a mature dairy cow of about 1,400 pounds looks like this. Use your own state’s guide for your herd.',
        board: {
          title: 'Typical rates for one dairy cow',
          lines: [
            'Winter: about 50 cfm',
            'Mild weather: about 170 cfm',
            'Summer: about 470 cfm',
            'From MidWest Plan Service style tables',
          ],
        },
      },
      { say: 'Worked example: 60 cows in winter need 60 × 50 = 3,000 cfm. In mild weather, 60 × 170 = 10,200 cfm.' },
      { say: 'Heat stress costs milk long before a cow looks sick, so summer air is money.' },
      {
        solve: {
          title: 'Summer airflow for the barn',
          prompt: 'The barn holds 60 cows, and the summer rate is 470 cfm per cow. What total airflow does the barn need in summer?',
          answer: 28200,
          unit: 'cfm',
          hints: [
            'Total = number of cows × the rate per cow.',
            '60 × 470 = ?',
          ],
          solution: 'Total = 60 × 470 = 28,200 cfm.',
          after: 'Nearly ten times the winter rate, as promised.',
        },
      },
      {
        say: 'A fan’s label gives its cfm at several static pressures. Static pressure is the small push a fan works against, in inches of water.',
        board: {
          title: 'Reading a fan rating',
          lines: [
            'Rated cfm falls as static pressure rises',
            'Barns often run near 0.05 to 0.10 in of water',
            'Size with the cfm at 0.10 in, not at 0 in',
            'Independent tests also list cfm per watt',
          ],
        },
      },
      { say: 'A 36 inch fan might move 11,000 cfm at zero pressure but only about 9,500 at a tenth of an inch. Size with the lower number.' },
      {
        solve: {
          title: 'How many fans?',
          prompt: 'The barn needs 28,200 cfm in summer. Each fan moves 9,500 cfm at 0.10 in of static pressure. How many fans do you install?',
          answer: 3,
          unit: 'fans',
          hints: [
            'Divide the airflow needed by one fan’s airflow at working pressure.',
            '28,200 ÷ 9,500 = 2.97. You cannot buy part of a fan.',
          ],
          solution: '28,200 ÷ 9,500 = 2.97, rounded up to 3 fans.',
          after: 'Always round fans up. Then stage them so one runs in winter and more come on as it warms.',
        },
      },
      { say: 'Staging matters. One small fan runs all winter, more come on as it warms, so the barn never swings cold and wet.' },
      {
        say: 'Fans decide how much air; inlets decide where it goes. Too much inlet and the air drops on the cows; too little and the fans starve.',
        board: {
          title: 'Sizing inlets',
          lines: [
            'Inlet area (sq ft) = cfm ÷ inlet speed (fpm)',
            'A common winter design speed is about 800 fpm',
            '3,000 cfm ÷ 800 fpm = 3.75 sq ft',
            'Adjustable inlets follow the fans',
          ],
        },
      },
      {
        check: {
          ask: 'The winter fan pulls 3,000 cfm, but the barn has 20 sq ft of open inlet. What happens?',
          replies: ['Air enters slowly and drops onto the cows', 'Nothing; more inlet is always better', 'The fan moves twice as much air', 'The barn gets warmer'],
          right: 0,
          why: '3,000 ÷ 20 = 150 fpm. Cold air that slow falls near the inlet instead of mixing, so cows get drafts and the far end stays stale. Close the inlets to about 3.75 sq ft.',
        },
      },
      {
        lab: {
          title: 'Smoke in a model barn',
          at: 0,
          intro: 'Come to the demonstration table. A clear model barn has a small exhaust fan at one end and a slot inlet along the eave. Here is a smoke pencil.',
          steps: [
            {
              do: 'Open the inlet wide and run the fan',
              see: 'Smoke at the eave slips in lazily and sinks to the floor near the wall. The far end of the barn barely moves.',
            },
            {
              do: 'Close the inlet to a narrow slot',
              see: 'Smoke shoots along the ceiling in a jet, curls down across the barn and mixes before it reaches the floor.',
            },
            {
              do: 'Open the big door at the far end',
              ask: 'With the far door open, where does most of the air come in?',
              replies: ['The open door, so the eave inlet goes dead', 'Still the eave inlet', 'Nowhere; the fan stops'],
              right: 0,
              why: 'Air takes the easiest way in. An open door short-circuits the inlets, and the rest of the barn goes stale. Keep doors shut when the fans run.',
            },
            {
              do: 'Read the pressure gauge on the wall',
              see: 'It reads 0.06 in of water with the slot set and the door shut, and almost zero with the door open. Pressure shows the inlets are working.',
            },
          ],
          record: 'In your own words: why does a narrow inlet mix the air better than a wide one?',
          after: 'A cheap pressure gauge tells you from the doorway whether the inlets are set right.',
        },
      },
      { say: 'Mistakes I find on farm visits: summer fans run in January, dirty blades and shutters, doors propped open, and nobody reading the gauge.' },
      { say: 'A fan with dirty blades and a sticky shutter can lose a third of its air. Clean fans and check belts before every summer.' },
      {
        check: {
          ask: 'It is January. The barn walls drip and the air smells of ammonia. What is most likely?',
          replies: ['Too much air for the season', 'Too little winter airflow to carry the moisture out', 'The fans are too big for summer', 'The cows are too cold'],
          right: 1,
          why: 'Condensation and ammonia in cold weather mean moisture is not leaving. Check that the minimum fan runs and the inlets are set for it before adding heat.',
        },
      },
      {
        say: 'Check your own design the same way every time.',
        board: {
          title: 'Check your ventilation plan',
          lines: [
            'Three seasons, three airflows',
            'Fans counted at working pressure, rounded up',
            'Inlets sized for the winter fan',
            'Doors and a pressure gauge in the plan',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three airflows for a barn you might design, and what each one is for.',
          example: 'Winter, 3,000 cfm for moisture. Mild, 10,200 cfm to hold temperature. Summer, 28,200 cfm to take heat out.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a full grain bin, and what it takes to cool it and dry it.' },
    ],
    recap: [
      'Airflow is set by season: winter for moisture, mild for temperature, summer for heat; total = animals × rate.',
      'Size fans by their cfm at working pressure, about 0.10 in of water, and round up; stage them.',
      'Inlet area = cfm ÷ inlet speed; too much inlet drops cold air on the animals.',
      'Dripping walls and ammonia in winter mean too little air; open doors short-circuit the inlets.',
    ],
    words: [
      { term: 'static pressure', means: 'the small pressure difference a fan works against, in inches of water' },
      { term: 'inlet', means: 'an opening that sets where fresh air enters a fan-ventilated building' },
      { term: 'staging', means: 'adding fans one step at a time as the weather warms' },
      { term: 'minimum ventilation', means: 'the small winter airflow that removes moisture and gases' },
    ],
    homework: {
      deed: 'Read a real fan’s rating and size fans for a 40-cow barn on paper',
      how: '1) Find a test report for a barn exhaust fan, from a maker’s spec sheet or the BESS Lab at the University of Illinois. 2) Write down its cfm at 0.05 and 0.10 in of static pressure, and its cfm per watt. 3) For 40 cows at 50, 170 and 470 cfm, work out each season’s airflow, how many of that fan you need, and the winter inlet area at 800 fpm. 4) Keep the page with every step shown.',
      link: 'https://bess.illinois.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agen302-7',
    title: 'Practice: bushels, aeration and drying shrink',
    minutes: 14,
    goals: [
      'Find the bushels in a round bin',
      'Size an aeration fan and estimate a cooling cycle',
      'Work out the water removed when grain is dried',
    ],
    steps: [
      {
        say: 'Today: one bin, start to finish. How much is in it, how to cool it, and what drying it costs in weight.',
        board: {
          title: 'AGEN 302 · Lesson 7: A bin in practice',
          lines: [
            'Bushels = π × r² × grain depth × 0.8',
            'Aeration cfm = bushels × cfm per bushel',
            'Cooling hours ≈ 15 ÷ cfm per bushel',
            'Dried = wet × (100 − M wet) ÷ (100 − M dry)',
          ],
        },
      },
      { say: 'A bushel takes about 1.25 cubic feet, so a cubic foot holds about 0.8 bushel. That factor turns a bin’s volume into bushels.' },
      { say: 'Grain is sold by the bushel and by weight, and moisture changes both. Know which one your buyer pays on.' },
      {
        say: 'Worked example: a bin 30 ft across, filled level to 20 ft.',
        board: {
          title: 'Worked example',
          lines: [
            'Radius = 15 ft',
            'Volume = 3.1416 × 15² × 20 = 14,137 cu ft',
            'Bushels = 14,137 × 0.8 = 11,310 bu',
            'Aeration at 0.1 cfm/bu: about 1,131 cfm',
          ],
        },
      },
      { say: 'Use the grain depth, not the eave height, and level the top first. A peaked pile holds more, and the peak is where trouble starts.' },
      {
        solve: {
          title: 'Bushels in your bin',
          prompt: 'A bin is 36 ft across and the grain is level at 24 ft deep. Using 0.8 bushel per cubic foot, about how many bushels does it hold?',
          answer: 19543,
          tolerance: 60,
          unit: 'bushels',
          hints: [
            'Radius = 18 ft. Volume = 3.1416 × 18 × 18 × 24.',
            'About 24,429 cu ft. Multiply by 0.8.',
          ],
          solution: 'Radius = 18 ft. Volume = 3.1416 × 324 × 24 = 24,429 cu ft. Bushels = 24,429 × 0.8 = 19,543 bu.',
          after: 'Using the diameter as the radius would give four times too much. Watch for it.',
        },
      },
      {
        say: 'Aeration moves a cooling front through the bin. A handy extension rule gives how long one cycle takes.',
        board: {
          title: 'Cooling time',
          lines: [
            'Hours ≈ 15 ÷ airflow in cfm per bushel',
            '0.1 cfm/bu: about 150 hours',
            '0.2 cfm/bu: about 75 hours',
            'Run until the whole bin reaches the new temperature',
          ],
        },
      },
      {
        check: {
          ask: 'A bin’s fan gives 0.15 cfm per bushel. About how long does one cooling cycle take?',
          replies: ['About 15 hours', 'About 100 hours', 'About 225 hours', 'About 1.5 hours'],
          right: 1,
          why: '15 ÷ 0.15 = 100 hours. Check the temperature at the top of the grain before you shut the fan off; that is the last place the front reaches.',
        },
      },
      { say: 'Most aeration fans give 0.1 to 0.25 cfm per bushel. Drying fans give ten times that or more. Aeration cools; it does not dry.' },
      { say: 'Run aeration when outside air is about 10 to 15 degrees cooler than the grain, and avoid long runs in fog or rain, which can rewet the top.' },
      {
        check: {
          ask: 'Your corn is at 50°F. Tonight the air is 35°F and dry. Should the aeration fan run?',
          replies: ['No, never in the fall', 'Yes: the air is about 15 degrees cooler and dry', 'Only if it rains', 'Only in summer'],
          right: 1,
          why: 'Fall aeration steps the grain down as the weather cools. Air 10 to 15 degrees cooler, and not foggy, is a good time to run a cycle.',
        },
      },
      {
        say: 'Drying removes water, and water has weight. The dry matter stays the same, so you work from that.',
        board: {
          title: 'Water removed by drying',
          lines: [
            'Dry matter stays the same',
            'Dried = wet × (100 − M wet) ÷ (100 − M dry)',
            '50,000 lb at 20% to 15%: 50,000 × 80 ÷ 85',
            '= 47,059 lb; water removed: 2,941 lb',
          ],
        },
      },
      {
        solve: {
          title: 'Shrink on your own',
          prompt: '60,000 lb of corn at 22% moisture is dried to 15%. How many pounds of water are removed?',
          answer: 4941,
          tolerance: 5,
          unit: 'pounds',
          hints: [
            'Dried weight = 60,000 × (100 − 22) ÷ (100 − 15) = 60,000 × 78 ÷ 85.',
            'That is about 55,059 lb. Subtract it from 60,000.',
          ],
          solution: 'Dried = 60,000 × 78 ÷ 85 = 55,059 lb. Water removed = 60,000 − 55,059 = 4,941 lb.',
          after: 'About 8.2 percent of the wet weight, more than the 7 points of moisture. That is shrink.',
        },
      },
      { say: 'A common slip is to subtract the points: 22 minus 15 is 7 percent of 60,000, or 4,200 pounds. That ignores that the base shrinks too.' },
      {
        lab: {
          title: 'Temperature cables in a bin model',
          at: 0,
          intro: 'Come to the demonstration table. A model bin has three hanging temperature cables, and the reader prints every sensor.',
          steps: [
            {
              do: 'Print the readings',
              see: 'Most sensors read 38 to 41°F. One sensor on the middle cable, eight feet below the top of the grain, reads 58°F.',
            },
            {
              do: 'Name the problem',
              ask: 'What does one warm sensor in a cool bin most likely mean?',
              replies: ['A hot spot from mold or insects', 'A broken fan', 'Normal; bins are always uneven'],
              right: 0,
              why: 'Grain cooled evenly stays even. A warm spot in a cool bin is usually wet grain or fines where mold or insects are working, and it will spread.',
            },
            {
              do: 'Print again three days later',
              see: 'The same sensor now reads 64°F, and the one above it has risen from 40 to 46°F.',
            },
            {
              do: 'Decide what to do',
              ask: 'The spot is growing. What is the best first step?',
              replies: ['Run the fan and unload the center from the bottom', 'Wait a month and print again', 'Climb in and dig it out now'],
              right: 0,
              why: 'Move air through it and draw the bad grain out from below by unloading the center, with everyone out of the bin. Never go in to dig at it; that is how people are buried.',
            },
          ],
          record: 'In your own words: why do you read a sensor’s trend, not just one reading?',
          after: 'Cables, a log and a habit of reading them weekly save more grain than any fan.',
        },
      },
      {
        say: 'Check your bin numbers before you act on them.',
        board: {
          title: 'Check your bin numbers',
          lines: [
            'Depth is the grain, not the wall',
            'Bushels near what the scale tickets say',
            'Shrink: water removed is a bit more than the points',
            'Cooling: lower airflow, longer cycle',
          ],
        },
      },
      { say: 'Scale tickets are the best check. If your bushels and the tickets disagree by more than a few percent, find out why.' },
      {
        explain: {
          ask: 'In your own words: why does drying grain from 22 to 15 percent remove more than 7 percent of its weight?',
          look: ['dry matter', 'base', 'weight', 'water', 'percent'],
          model: 'Moisture percent is a share of the wet weight. As water leaves, the total shrinks, so the dry matter becomes a bigger share. Working from the dry matter, which stays the same, gives the true water removed, a bit more than 7 percent.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: an energy budget for a whole shop and barn, and when an upgrade pays.' },
    ],
    recap: [
      'Bushels = π × r² × grain depth × 0.8; use the radius and the grain’s depth, leveled.',
      'Aeration runs 0.1 to 0.25 cfm per bushel; one cooling cycle takes about 15 ÷ cfm per bushel hours.',
      'Dried weight = wet × (100 − M wet) ÷ (100 − M dry); the water removed is more than the points.',
      'A rising sensor is a hot spot: move air and unload from below, never enter to dig.',
    ],
    words: [
      { term: 'bushel', means: 'a unit of grain volume, about 1.25 cubic feet' },
      { term: 'cooling front', means: 'the boundary between cooled and warm grain that aeration moves through a bin' },
      { term: 'shrink', means: 'the weight lost when grain is dried, mostly water' },
      { term: 'dry matter', means: 'the part of grain that is not water, which stays the same as it dries' },
      { term: 'temperature cable', means: 'a cable of sensors hung in a bin to read grain temperatures' },
    ],
    homework: {
      deed: 'Check two rows of a real bin capacity chart with your own math',
      how: '1) Find a grain bin maker’s capacity chart online (any major brand publishes one). 2) Pick two bins from it and work out their bushels with π × r² × depth × 0.8. 3) Compare with the chart and explain any difference (the peak, compaction, the factor used). 4) Work the shrink for 40,000 lb of corn dried from 20% to 15%. 5) Keep the page with every step.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agen302-8',
    title: 'Practice: a shop and barn energy budget, and payback',
    minutes: 14,
    goals: [
      'Build an energy budget from watts and real hours',
      'Find amps for 120 V and 240 V loads and stay under 80 percent',
      'Work out a simple payback for an efficiency upgrade',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you the tools. Today you build a real budget for a farm shop and barn, then decide which upgrade pays.',
        board: {
          title: 'AGEN 302 · Lesson 8: A budget in practice',
          lines: [
            'List every load: watts and hours',
            'kWh = kW × hours; cost = kWh × rate',
            'Amps = watts ÷ volts; steady load ≤ 80% of breaker',
            'Payback = installed cost ÷ yearly saving',
          ],
        },
      },
      { say: 'Start with a table: one row a load, with its watts, hours a day and days a year. A spreadsheet does the multiplying.' },
      { say: 'Hours matter as much as watts. A small load that never stops can cost more than a big one that runs an hour.' },
      {
        say: 'Worked example: three loads of a small dairy barn, for one year.',
        board: {
          title: 'Worked example, one year',
          lines: [
            'Vacuum pump: 5 kW × 4 h × 365 = 7,300 kWh',
            'Water heater: 4.5 kW × 3 h × 365 = 4,928 kWh',
            'Lights: 1 kW × 12 h × 365 = 4,380 kWh',
            'Total 16,608 kWh × $0.12 = $1,993',
          ],
        },
      },
      { say: 'Nameplate watts are the most a load can draw. Many motors run below it, so a plug-in meter or the utility’s data gives a truer number.' },
      {
        solve: {
          title: 'A stock tank heater for a winter',
          prompt: 'A 1,500 W stock tank heater runs 10 hours a day for 120 winter days. Power costs $0.14 per kWh. What does it cost for the winter?',
          answer: 252,
          unit: 'dollars',
          hints: [
            'kWh = 1.5 kW × 10 h × 120 days.',
            '1,800 kWh. Multiply by $0.14.',
          ],
          solution: 'kWh = 1.5 × 10 × 120 = 1,800 kWh. Cost = 1,800 × $0.14 = $252.',
          after: 'Remember that number. We will cut it later with a thermostat plug.',
        },
      },
      {
        say: 'Bigger loads run at 240 volts. Same watts at twice the volts means half the amps, so smaller wire and breakers.',
        board: {
          title: 'Amps at 120 and 240 volts',
          lines: [
            'Amps = watts ÷ volts',
            '4,800 W at 240 V = 20 A',
            'The same at 120 V would be 40 A',
            'Steady load at most 80% of the breaker',
          ],
        },
      },
      {
        check: {
          ask: 'A 5,760 W water heater runs at 240 V on a 30 A breaker. Is the steady load within 80 percent?',
          replies: ['No, it draws 48 A', 'Yes, it draws 24 A, exactly 80% of 30', 'No, it draws 30 A', 'Yes, it draws 12 A'],
          right: 1,
          why: '5,760 ÷ 240 = 24 A, and 80 percent of 30 A is 24 A, so it just fits. Choosing or changing breakers and wire is a licensed electrician’s job.',
        },
      },
      { say: 'Do not touch the panel yourself. Your job here is the numbers, so you can talk to an electrician and the utility with facts.' },
      {
        say: 'Now upgrades. Simple payback says how many years an upgrade takes to pay for itself from what it saves.',
        board: {
          title: 'Simple payback',
          lines: [
            'Yearly saving = kWh saved × rate',
            'Payback (years) = installed cost ÷ yearly saving',
            '20 fixtures, 200 W down to 70 W, 4,000 h a year',
            'Saved: 20 × 0.13 kW × 4,000 h = 10,400 kWh',
          ],
        },
      },
      {
        solve: {
          title: 'Payback on LED barn lights',
          prompt: 'From the board: the LED fixtures save 10,400 kWh a year at $0.12 per kWh. They cost $3,000 installed. What is the simple payback, in years?',
          answer: 2.4,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Yearly saving = 10,400 × $0.12 = $1,248.',
            'Payback = $3,000 ÷ $1,248.',
          ],
          solution: 'Saving = 10,400 × 0.12 = $1,248 a year. Payback = 3,000 ÷ 1,248 = 2.4 years.',
          after: 'Under three years. Most farm managers would say yes to that.',
        },
      },
      { say: 'Under three years is a strong upgrade. Ten years is weak, unless it also fixes safety, comfort or a part that is failing anyway.' },
      { say: 'Simple payback ignores interest and rising prices, so it is a first screen, not the whole decision.' },
      {
        lab: {
          title: 'A plug-in meter on two heat sources',
          at: 0,
          intro: 'Come to the demonstration table. A plug-in watt meter, a 250 W heat lamp and a 100 W heat mat for young animals.',
          steps: [
            {
              do: 'Plug the heat lamp into the meter',
              see: 'The meter reads 249 W, steady. The air under the lamp is hot; the table edge beside it stays cool.',
            },
            {
              do: 'Swap in the heat mat',
              see: 'The meter reads 98 W. The mat is warm to the hand where an animal would lie, and the air around it barely changes.',
            },
            {
              do: 'Work out the daily difference',
              ask: 'Both run 24 hours a day. About how many kWh a day does the mat save?',
              replies: ['About 3.6 kWh', 'About 151 kWh', 'About 0.15 kWh'],
              right: 0,
              why: '249 − 98 = 151 W, or 0.151 kW. × 24 h = 3.6 kWh a day. Forgetting to change watts to kilowatts gives 151, a thousand times too big.',
            },
            {
              do: 'Look at the lamp’s cord and guard',
              see: 'The lamp hangs by its own cord, with no guard. A card says heat lamps that fall into bedding are a known cause of barn fires.',
            },
            {
              do: 'Choose the safer setup',
              ask: 'If a heat lamp is still used, how should it hang?',
              replies: ['By a chain, with a guard, well clear of bedding', 'By its own cord over the straw', 'Lying in the bedding for warmth'],
              right: 0,
              why: 'Hang it by a chain, never its cord, with a guard, at the height its maker says, away from bedding and dust. Or use a mat: cooler, safer and cheaper.',
            },
          ],
          record: 'In your own words: how did the meter change your estimate compared with the labels?',
          after: 'Measure when you can. Labels are a start; meters are the truth.',
        },
      },
      {
        check: {
          ask: 'Two upgrades cost $3,000 each. One saves $1,200 a year, the other $300. Which pays back sooner?',
          replies: ['The $300 one', 'They are the same', 'The $1,200 one, in 2.5 years', 'Neither ever pays'],
          right: 2,
          why: '3,000 ÷ 1,200 = 2.5 years; 3,000 ÷ 300 = 10 years. Same price, four times the saving, a quarter of the payback.',
        },
      },
      {
        say: 'Check your budget the same way you check a bin.',
        board: {
          title: 'Check your budget',
          lines: [
            'Watts changed to kW before multiplying by hours',
            'Hours real: a load on a timer is not 24 hours',
            'Total near the utility bill for the same months',
            'Payback uses installed cost, not just parts',
          ],
        },
      },
      { say: 'The bill is the final check. If your budget is far under it, a load is missing, or something runs more than you think.' },
      {
        note: {
          prompt: 'Write the three biggest loads you would expect on a farm you know, and your guess at their hours.',
          example: 'Milk vacuum pump 4 hours a day, water heater 3 hours, barn fans all summer long.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit: real clients and real jobs, starting with a machine shed.' },
    ],
    recap: [
      'A budget is a table: watts × hours × days ÷ 1,000 = kWh, × the rate = dollars; start with the biggest loads.',
      'Amps = watts ÷ volts; 240 V halves the amps of the same load; steady loads stay at 80% of the breaker.',
      'Simple payback = installed cost ÷ yearly saving; under three years is strong.',
      'Check against the bill; a big gap means a missing load.',
    ],
    words: [
      { term: 'energy budget', means: 'a table of every load’s watts, hours, kWh and cost' },
      { term: 'nameplate rating', means: 'the most power or current a device is built to draw, printed on it' },
      { term: 'simple payback', means: 'installed cost divided by yearly saving, in years' },
      { term: 'plug-in watt meter', means: 'a meter that plugs into an outlet and reads a device’s watts and kWh' },
    ],
    homework: {
      deed: 'Build a one-year energy budget for five appliances in a spreadsheet',
      how: '1) Pick five appliances at home: read each label’s watts, or measure with a plug-in meter if you have one. 2) Estimate honest hours a day and days a year. 3) In a spreadsheet, work out kWh and cost a year at your rate from your bill. 4) Pick one to replace or put on a timer, look up a real price, and work out the simple payback. 5) Save the file. Do not open any wiring.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agen302-9',
    title: 'On the job: a machine shed for a client',
    minutes: 13,
    goals: [
      'Gather what a shed project needs: use, site, loads, permits and drawings',
      'Check a quote’s footing concrete in a minute',
      'Write a clear, honest reply to the client',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. A client, Tom, farms 800 acres and wants a 48 by 72 ft machine shed by fall. He asks you what he needs to know.',
        board: {
          title: 'AGEN 302 · Lesson 9: A shed for a client',
          lines: [
            'What it is for: the biggest machine',
            'The site: loads, soil, drainage, frost, lines',
            'The paperwork: permit, drawings, quotes',
            'The reply: the answer, the numbers, the next step',
          ],
        },
      },
      { say: 'Start with questions, not drawings. What goes in it? How tall is his combine with the cab and the auger folded? Does he want a heated shop corner?' },
      { say: 'Measure the biggest machine yourself, folded for transport. The door is the hardest thing to change once the shed stands.' },
      { say: 'Add a safe margin on the door’s height and width, and ask what he may buy in the next ten years. Machines only get bigger.' },
      {
        say: 'Then the documents. These are the real paperwork of a farm building job.',
        board: {
          title: 'The paperwork',
          lines: [
            'Site plan: where it sits, setbacks, drainage, lines',
            'Loads: ground snow and wind from the ATC tool',
            'Truss drawings sealed by the supplier’s engineer',
            'County permit, or the ag exemption in writing',
            'Three written quotes for the same scope',
          ],
        },
      },
      { say: 'Truss makers design trusses to the loads you give them, and their drawings are sealed by an engineer. Give them real loads, not guesses.' },
      { say: 'Ask the county building office in writing. Some states exempt farm buildings, but zoning setbacks and electrical permits often still apply.' },
      { say: 'Look up and look down. Never site a shed under overhead lines, and call 811 before any post hole is dug, so buried lines are marked free.' },
      {
        check: {
          ask: 'Tom says the shed can go under the power line, since that spot is close to the yard. What do you advise?',
          replies: ['Fine; the line is high', 'Site it away from the line, and ask the utility for clearances', 'Raise the roof to clear it', 'Only the posts matter, not the line'],
          right: 1,
          why: 'A building under a line is a hazard while it is built and roofed, and every time an auger or sprayer is raised near it. Keep well clear and ask the utility what it requires.',
        },
      },
      {
        say: 'Now a bid check. Quotes list concrete for the footings, and you can check it in a minute.',
        board: {
          title: 'Concrete for round pads',
          lines: [
            'One pad: π × r² × thickness, in cu ft',
            '24 in pad, 8 in thick: 3.1416 × 1² × 0.667 = 2.09',
            'Cubic yards = cubic feet ÷ 27',
            'Order 5 to 10 percent extra for waste',
          ],
        },
      },
      {
        solve: {
          title: 'Concrete for Tom’s footings',
          prompt: 'Tom’s shed has 24 posts, each on a round pad 24 in across and 12 in thick. How many cubic yards of concrete is that, before any extra?',
          answer: 2.79,
          tolerance: 0.02,
          unit: 'cubic yards',
          hints: [
            'One pad: radius 1 ft, thickness 1 ft, so 3.1416 × 1 × 1 = 3.14 cu ft.',
            '24 pads × 3.1416 = 75.4 cu ft. Divide by 27.',
          ],
          solution: 'One pad = 3.1416 × 1² × 1 = 3.14 cu ft. 24 pads = 75.4 cu ft. 75.4 ÷ 27 = 2.79 cubic yards. With 10% extra, order about 3.1.',
          after: 'If a quote says 8 yards for these pads, ask why. If it says 1, ask too.',
        },
      },
      {
        lab: {
          title: 'Reading a truss drawing',
          at: 0,
          intro: 'Come to the demonstration table. Here is a supplier’s truss drawing sheet, the kind that comes with a shed quote.',
          steps: [
            {
              do: 'Find the loads box',
              see: 'In the corner: top chord live 30 psf, top chord dead 5, bottom chord dead 2, design wind 115 mph, trusses 8 ft on center.',
            },
            {
              do: 'Compare it to the site',
              ask: 'The ATC tool gave Tom’s site a ground snow load of 40 psf. What do you do?',
              replies: ['Ask the supplier in writing to confirm it covers that', 'Nothing; 30 is close enough', 'Space the trusses wider to save money'],
              right: 0,
              why: 'Roof snow comes from the ground snow with the code’s factors, and the sheet’s 30 psf may or may not cover it. Ask before you sign. Wider spacing adds load to every truss.',
            },
            {
              do: 'Find the bracing note',
              see: 'A note says permanent bracing must be installed as the bracing plan shows, and temporary bracing used while the trusses are set.',
            },
            {
              do: 'Ask why bracing matters',
              ask: 'Why does the sheet insist on bracing?',
              replies: ['Trusses stand on edge and buckle sideways without it', 'It is only for looks', 'It keeps birds out'],
              right: 0,
              why: 'A truss is strong in its own plane but weak sideways. Missing bracing is a leading cause of trusses falling while a building goes up, and of roofs failing under snow.',
            },
            {
              do: 'Find the seal',
              see: 'A stamped seal with an engineer’s name, license number and state. A note says it covers the truss design only, not the posts, footings or building.',
            },
          ],
          record: 'In your own words: what does the truss engineer’s seal cover, and what does it not?',
          after: 'Read every box on that sheet. It is the truss’s promise, and only under the loads printed there.',
        },
      },
      {
        say: 'Tom wants an answer, not a lecture. Lead with what he must decide and what you will check.',
        board: {
          title: 'The reply to Tom',
          lines: [
            'Lead: a 48 × 72 shed fits that site',
            'His decision now: the door size',
            'The site’s loads and where they came from',
            'What he must get: permit answer, drawings, quotes',
            'The next step, with a date',
          ],
        },
      },
      {
        check: {
          ask: 'Which line opens the reply to Tom best?',
          replies: ['Here are 14 pages on structural loads.', 'It depends on many things.', 'The shed fits that site. First, measure the combine so we size the door.', 'Call me sometime.'],
          right: 2,
          why: 'It answers his question and names the one decision that cannot wait. The others make him do the work, or say nothing.',
        },
      },
      { say: 'Be honest about your role. You gather loads and check quotes. A licensed engineer or the supplier’s engineer designs the structure.' },
      { say: 'And keep his figures private. A farm’s plans and finances are the owner’s business, not a story for anyone else.' },
      {
        explain: {
          ask: 'In your own words: what would you ask Tom before anyone draws his shed?',
          look: ['machine', 'door', 'site', 'snow', 'permit'],
          model: 'What it will hold, and the biggest machine’s height and width, so the door fits. Where it goes, with drainage and power lines in mind. Whether he needs heat or power. Then the site’s loads and the county’s permit answer.',
        },
      },
      { pause: PAUSE },
      { say: 'Next job: a farm manager’s grain bins, through a whole season.' },
    ],
    recap: [
      'Start a shed job with its use: the biggest machine sets the door, plus a margin for the future.',
      'The paperwork: site plan, loads from the ATC tool, sealed truss drawings, a permit answer in writing, three quotes.',
      'Call 811 before digging and keep buildings well clear of power lines.',
      'Concrete for a round pad = π × r² × thickness ÷ 27 in cubic yards; reply with the answer first.',
    ],
    words: [
      { term: 'site plan', means: 'a drawing of where a building sits, with setbacks, drainage and utilities' },
      { term: 'setback', means: 'the least distance a building must stand from a property line or road' },
      { term: 'sealed drawing', means: 'a drawing stamped by a licensed engineer, who takes responsibility for it' },
      { term: '811', means: 'the U.S. call-before-you-dig number that has buried lines marked for free' },
      { term: 'scope', means: 'exactly what a job or a quote includes' },
    ],
    homework: {
      deed: 'Draft a client email for a shed at a site you know',
      how: '1) Pick a real site you know (a yard, a farm, an empty lot). 2) Look up its ground snow load and wind speed in the ATC Hazards tool. 3) Choose the largest thing that would go in the shed, and look up or measure its size; size the door with a margin. 4) Work out the concrete for 20 round pads, 24 in across and 12 in thick. 5) Write a short email to a pretend client: the answer first, the numbers, and what still needs a permit, an engineer and 811. Keep a copy.',
      link: 'https://hazards.atcouncil.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agen302-10',
    title: 'On the job: a grain season and the bin entry rule',
    minutes: 14,
    goals: [
      'Run a monitoring log and an aeration plan for a farm’s bins',
      'Follow the grain handling rules for entering a bin',
      'Report to a manager in a short memo with costs',
    ],
    steps: [
      {
        say: 'A farm manager, Lena, has six bins and a new hand. She wants a plan for the season and a safe way to handle problems.',
        board: {
          title: 'AGEN 302 · Lesson 10: A season of grain',
          lines: [
            'A weekly log: temperature, moisture, smell, crust',
            'An aeration plan by the weather',
            'The grain handling rules for entry',
            'A memo to the manager',
          ],
        },
      },
      {
        say: 'The log is the tool: one line a bin a week. A spreadsheet or a clipboard on the bin door both work.',
        board: {
          title: 'The bin log',
          lines: [
            'Date, bin, who checked',
            'Cable temperatures: high, low, any rising',
            'Moisture from a sample; smell; insects',
            'Top of the grain: dry, damp or crusted',
            'Fan hours and the action taken',
          ],
        },
      },
      { say: 'Check weekly in fall and spring, when the weather swings, and at least every two weeks in winter. Three readings in a row tell the story.' },
      { say: 'Keep the log where the next person will see it. A log nobody reads is just paper.' },
      { say: 'In the U.S., commercial grain sites follow OSHA’s grain handling standard, 29 CFR 1910.272. Many farms are not covered, but it is the rule to follow.' },
      {
        say: 'Here is what it requires before anyone enters a bin. Follow it on the farm too.',
        board: {
          title: 'Before entering a bin',
          lines: [
            'A written entry permit, signed',
            'Augers, fans and sweeps locked out and tagged',
            'Body harness and lifeline when entering from the top',
            'An observer outside, with rescue gear ready',
            'Test the air if it may be bad; never walk down grain',
          ],
        },
      },
      { say: 'Walking down grain means walking on it to make it flow. It is banned for good reason: flowing grain pulls a person under in seconds.' },
      { say: 'Many people trapped in grain went in to rescue someone. Call 911, shut the power off, and keep others out unless they are trained.' },
      {
        check: {
          ask: 'The new hand wants to go in alone to break a crust while the unload auger runs. What does the rule say?',
          replies: ['Fine if he is quick', 'No: lock out the auger, then a permit, harness, lifeline and an observer', 'Fine if he holds a pole', 'Fine at night when it is cool'],
          right: 1,
          why: 'Never enter with equipment running, and never alone. Lock out the auger, write the permit, wear a harness on a lifeline, and keep an observer outside with rescue gear.',
        },
      },
      {
        lab: {
          title: 'A lockout drill on an auger',
          at: 1,
          intro: 'Come to the engine frame. Ruth has wired a practice disconnect to a small auger motor, with locks and tags on the board.',
          steps: [
            {
              do: 'Tell everyone first',
              see: 'Ruth nods. Lockout starts by telling everyone the auger affects that it is going down.',
            },
            {
              do: 'Stop the auger at its switch',
              see: 'The motor spins down and stops. The switch at the auger is off, but the disconnect that feeds it is still on.',
            },
            {
              do: 'Choose the next step',
              ask: 'The auger is stopped at its own switch. What comes next?',
              replies: ['Open the disconnect and put on your own lock and tag', 'Go in; it is off', 'Tape over the switch'],
              right: 0,
              why: 'Anyone can flip a local switch. Open the disconnect that feeds it, then put your own padlock on it and a tag with your name.',
            },
            {
              do: 'Lock and tag the disconnect',
              see: 'Your padlock goes through the handle. Your tag shows your name and the date. The key goes in your pocket.',
            },
            {
              do: 'Prove it is dead',
              ask: 'How do you know the auger cannot start?',
              replies: ['Press its start button and see that nothing moves', 'Trust the lock', 'Ask someone'],
              right: 0,
              why: 'Try to start it; nothing should move. That catches the wrong disconnect, a second power source or a failed switch. Then set the switch back to off.',
            },
          ],
          record: 'In your own words: why does each person who goes in put on his own lock?',
          after: 'One lock a person, each key in its owner’s pocket. Nobody can start it while you are inside.',
        },
      },
      {
        say: 'Lena also asks what the aeration fans cost. That is lesson 4’s budget and lesson 7’s cooling time, on her bins.',
        board: {
          title: 'Fan cost for one cooling cycle',
          lines: [
            'Input kW = 0.746 × hp ÷ efficiency',
            'Hours ≈ 15 ÷ cfm per bushel',
            'Cost = kW × hours × rate',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of one cooling cycle',
          prompt: 'A bin of 11,000 bushels has a 3 hp fan, 85% efficient, giving 0.1 cfm per bushel. Power costs $0.12 per kWh. What does one cooling cycle cost?',
          answer: 47.39,
          tolerance: 0.3,
          unit: 'dollars',
          hints: [
            'Input kW = 0.746 × 3 ÷ 0.85 = 2.63 kW. Hours = 15 ÷ 0.1 = 150.',
            'kWh = 2.63 × 150 = 395. Multiply by $0.12.',
          ],
          solution: 'Input = 0.746 × 3 ÷ 0.85 = 2.633 kW. Hours = 15 ÷ 0.1 = 150. Energy = 2.633 × 150 = 395 kWh. Cost = 395 × 0.12 = $47.39.',
          after: 'About fifty dollars a cycle. Now see what one neglected hot spot costs.',
        },
      },
      {
        solve: {
          title: 'What a hot spot costs',
          prompt: 'A neglected hot spot spoils the top 2 ft of grain in a bin 30 ft across. Corn sells for $4.20 a bushel. About what is the loss? Use 0.8 bushel per cu ft.',
          answer: 4750,
          tolerance: 25,
          unit: 'dollars',
          hints: [
            'Volume = 3.1416 × 15 × 15 × 2 = 1,414 cu ft.',
            'Bushels = 1,414 × 0.8 = 1,131. Multiply by $4.20.',
          ],
          solution: 'Volume = 3.1416 × 225 × 2 = 1,414 cu ft. Bushels = 1,414 × 0.8 = 1,131. Loss = 1,131 × $4.20 = $4,750.',
          after: 'Fifty dollars of fan time against nearly five thousand of corn. That is the case for the log.',
        },
      },
      {
        say: 'The memo to Lena: short, with owners and asks in it.',
        board: {
          title: 'The memo',
          lines: [
            'Subject: the bin plan for the season',
            'What is checked each week, and by whom',
            'The entry rule in five lines, posted on each bin',
            'Cost: fans about $47 a cycle a bin',
            'What I need from you: locks, harnesses, a date',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these belongs in the memo to Lena?',
          replies: ['A long history of grain storage', 'The entry rule posted on every bin, and who checks the bins each week', 'A guess that the bins are probably fine', 'Your opinion of the new hand'],
          right: 1,
          why: 'A manager needs actions, owners and the rule. History and guesses waste her time, and remarks about a person do not belong in a plan.',
        },
      },
      { say: 'Ethics on the job: never sign off on an entry you think is unsafe. Stopping the work is your right, and the right call.' },
      {
        explain: {
          ask: 'In your own words: what must be in place before anyone enters Lena’s bins?',
          look: ['permit', 'lockout', 'harness', 'observer', 'lifeline'],
          model: 'A written permit; every auger, fan and sweep locked out, tagged and tested; a body harness on a lifeline; an observer outside with rescue gear; and the air tested if it may be bad. Nobody walks down grain.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a solar proposal, and how to read a farm’s electric bill.' },
    ],
    recap: [
      'Log each bin weekly in fall and spring: temperatures, moisture, smell, the top, fan hours and actions.',
      'Before entry: a permit, lockout of all equipment, a harness and lifeline, an observer, and no walking down grain.',
      'One person, one lock, one key; test that it cannot start before going in.',
      'Put costs side by side in the memo: about $47 of fan time against $4,750 of spoiled corn.',
    ],
    words: [
      { term: 'entry permit', means: 'a signed form that lists the hazards and the steps taken before someone enters a bin' },
      { term: 'observer', means: 'a person who stays outside the bin, watching, ready to call for rescue' },
      { term: 'lifeline', means: 'a rope from a body harness to a fixed point that keeps a worker from sinking' },
      { term: 'walking down grain', means: 'walking on grain to make it flow, a banned and deadly practice' },
      { term: 'disconnect', means: 'the switch that cuts all power to a piece of equipment' },
    ],
    homework: {
      deed: 'Write a one-page bin entry checklist and a weekly log sheet',
      how: '1) Read OSHA’s grain handling page. 2) Write a one-page entry checklist in your own words: the permit, lockout, harness and lifeline, the observer, the air, no walking down grain. 3) Make a weekly log sheet with columns for date, bin, temperatures, moisture, the top, fan hours and action. 4) Save both as a file or a printout you could hand a farm. This is paperwork only: never enter a bin.',
      link: 'https://www.osha.gov/grain-handling',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agen302-11',
    title: 'On the job: a solar proposal from the electric bill',
    minutes: 14,
    goals: [
      'Read a farm electric bill: energy, demand and fixed charges',
      'Estimate what a solar array saves and its simple payback',
      'Write an honest proposal and know who must sign off',
    ],
    steps: [
      {
        say: 'A dairy owner, Maria, got a solar pitch from a salesman. She asks you to check it. You start with her bills, not with panels.',
        board: {
          title: 'AGEN 302 · Lesson 11: A solar proposal',
          lines: [
            'Twelve months of bills',
            'The parts: energy, demand, fixed charges',
            'Size and output from PVWatts',
            'Savings, cost and payback, honestly',
          ],
        },
      },
      { say: 'A good check takes an hour, and it can save her from a bad twenty-year decision.' },
      {
        say: 'A farm bill on a commercial rate has several parts. Solar mostly cuts only the first.',
        board: {
          title: 'Reading the bill',
          lines: [
            'Energy: kWh used × the rate per kWh',
            'Demand: the month’s highest kW × a rate per kW',
            'Fixed: a customer charge, paid no matter what',
            'Taxes and riders on top',
          ],
        },
      },
      { say: 'A demand charge is set by the busiest 15 or 30 minutes of the month. Solar may not cut it, since the cows are milked before sunrise too.' },
      { say: 'So value solar savings at the energy rate only, unless the utility’s tariff says otherwise. That keeps your estimate honest.' },
      { say: 'Ask for twelve months of bills, or better twenty-four. One month tells you nothing about a dairy’s year.' },
      {
        lab: {
          title: 'Reading Maria’s bills',
          at: 0,
          intro: 'Come to the demonstration table. Here is a year of Maria’s bills, laid out on cards, with a highlighter.',
          steps: [
            {
              do: 'Add up the year’s kWh',
              see: 'The twelve months add up to 96,000 kWh. Summer months are highest, when the barn fans and milk cooling run hard.',
            },
            {
              do: 'Find the rates',
              see: 'The energy line reads $0.105 per kWh. The demand line reads $9 per kW, on a monthly peak near 40 kW.',
            },
            {
              do: 'Split the year’s cost',
              ask: 'About what does the energy part cost for the year?',
              replies: ['About $10,080', 'About $4,320', 'About $96'],
              right: 0,
              why: '96,000 × $0.105 = $10,080. Demand is about 40 kW × $9 × 12 = $4,320 more, which solar may not touch.',
            },
            {
              do: 'Read the net metering card',
              see: 'Her utility credits extra solar power at a lower rate than it charges, and the credits do not carry past a year. Every utility differs.',
            },
            {
              do: 'Judge the salesman’s claim',
              ask: 'The salesman says solar will wipe out her whole bill. Is that right?',
              replies: ['No: fixed and demand charges stay, and exports earn less', 'Yes, always', 'Only in winter'],
              right: 0,
              why: 'Solar cuts energy bought. The customer charge stays, demand may stay, and power sent out may earn less than power bought. Promise only what the tariff says.',
            },
          ],
          record: 'In your own words: which parts of Maria’s bill can solar cut, and which may it not?',
          after: 'Read the tariff before you believe any savings number. Hers is not her neighbor’s.',
        },
      },
      {
        say: 'Now the estimate. Size the array to cover part of the year’s use, not more, so little is sold back at the low credit.',
        board: {
          title: 'The estimate',
          lines: [
            'Size: 60 kW; PVWatts gives 1,350 kWh per kW',
            'Output: 60 × 1,350 = 81,000 kWh a year',
            'Saving: 81,000 × $0.105 = $8,505 a year',
            'Installed cost: from written quotes',
          ],
        },
      },
      {
        solve: {
          title: 'Simple payback for Maria',
          prompt: 'The 60 kW array makes 81,000 kWh a year, valued at $0.105 per kWh. Quotes say it costs $150,000 installed. What is the simple payback, in years?',
          answer: 17.6,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Yearly saving = 81,000 × $0.105 = $8,505.',
            'Payback = $150,000 ÷ $8,505.',
          ],
          solution: 'Saving = 81,000 × 0.105 = $8,505 a year. Payback = 150,000 ÷ 8,505 = 17.6 years.',
          after: 'Long, but panels last 25 years or more. Now see what help with the cost does.',
        },
      },
      {
        solve: {
          title: 'Payback with a grant',
          prompt: 'Same project. Suppose a grant paid 40% of the $150,000 cost. With the same $8,505 saving a year, what is the payback now?',
          answer: 10.6,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'Her share = 60% of $150,000 = $90,000.',
            'Payback = $90,000 ÷ $8,505.',
          ],
          solution: 'Her cost = 150,000 × 0.60 = $90,000. Payback = 90,000 ÷ 8,505 = 10.6 years.',
          after: 'A grant can turn a weak project into a fair one. But only if it is really open to her.',
        },
      },
      { say: 'Grants and tax credits for farm solar have changed often. Check what is open today with USDA Rural Development and a tax professional.' },
      { say: 'Panels lose a little output each year, often about half a percent, and inverters may need replacing in 10 to 15 years. Put both in.' },
      {
        check: {
          ask: 'Which statement to Maria is most honest?',
          replies: ['Your bill will be zero', 'About $8,500 a year saved on energy; demand and fixed charges stay', 'Solar pays for itself in two years', 'Solar adds value; the numbers do not matter'],
          right: 1,
          why: 'It names the saving, what it rests on and what stays. An honest proposal survives her accountant’s questions.',
        },
      },
      {
        say: 'Know who does what. You check the numbers; licensed people design and build it.',
        board: {
          title: 'Who signs off',
          lines: [
            'Wiring: a licensed electrician, to the electrical code',
            'Interconnection: the utility’s application and approval',
            'Roof mounts: an engineer may check the structure',
            'Permits: the local building and electrical office',
          ],
        },
      },
      { say: 'Before roof mounting, someone qualified checks that the roof can carry the panels, often 3 to 4 psf, plus the wind’s pull on them.' },
      {
        check: {
          ask: 'Maria’s barn roof is old and sagging. What do you write?',
          replies: ['Mount the panels there anyway', 'Have the roof checked by an engineer, or price a ground mount', 'The panels will hold the roof up', 'Skip the permit to save time'],
          right: 1,
          why: 'A sagging roof may not carry panels plus snow, and repairs after mounting cost more. A ground mount may be the better buy.',
        },
      },
      { say: 'Ethics: you work for Maria, not the seller. If a pitch oversells, say so plainly, with numbers, and without insulting anyone.' },
      {
        explain: {
          ask: 'In your own words: why do you value solar at the energy rate and not the whole bill?',
          look: ['energy', 'demand', 'fixed', 'tariff', 'export'],
          model: 'Solar reduces the kWh she buys, so it saves the energy rate. The customer charge stays, demand peaks may come before sunrise, and power sent out may earn a lower credit. Only the energy part is sure.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: a safety walk-through of a barn and shop, and the report that follows it.' },
    ],
    recap: [
      'A farm bill has energy, demand and fixed charges; solar reliably cuts only the energy part.',
      'Read the net metering tariff: exports may earn less, and credits may expire.',
      'Saving = kWh made × energy rate; payback = installed cost ÷ saving; grants change it, so check what is open now.',
      'Electricians, the utility, engineers and permits sign off; you work for the client, not the seller.',
    ],
    words: [
      { term: 'demand charge', means: 'a charge set by the highest kW a customer draws in the month' },
      { term: 'customer charge', means: 'a fixed monthly fee paid no matter how much power is used' },
      { term: 'tariff', means: 'a utility’s official rules and prices for a class of customer' },
      { term: 'interconnection', means: 'the utility’s approval and rules for connecting a generator to its grid' },
      { term: 'degradation', means: 'the small loss of a solar panel’s output each year' },
    ],
    homework: {
      deed: 'Check a solar estimate against a real electric bill',
      how: '1) With permission, take a household electric bill (or a sample bill from your utility’s website) and find the kWh, the energy rate and the fixed charge. 2) In PVWatts, enter the address and a system size that would make about 70% of a year’s use. 3) Work out the yearly saving at the energy rate only. 4) Assume a price per watt from a real recent quote or a published average, and work out the simple payback. 5) Write one honest paragraph to the owner. Keep the page.',
      link: 'https://pvwatts.nrel.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agen302-12',
    title: 'On the job: a farm safety walk-through and report',
    minutes: 14,
    goals: [
      'Walk a barn and shop with an electrical and fire checklist',
      'Rank hazards by likelihood and severity',
      'Write a short report a farm owner will act on',
    ],
    steps: [
      {
        say: 'Last job of the unit. An insurer asks for a safety walk-through of a family farm’s barn and shop before it renews the policy.',
        board: {
          title: 'AGEN 302 · Lesson 12: The walk-through',
          lines: [
            'A checklist, a camera and a notebook',
            'Look; never open panels or fix wiring',
            'Rank each hazard: likelihood × severity',
            'A short report, the top fixes first',
          ],
        },
      },
      { say: 'Insurers, extension services and safety councils all use checklists like this, and many publish theirs free.' },
      { say: 'You are an observer here, not a repairman. Look, photograph, score and report.' },
      {
        say: 'Here is the electrical and fire part of the checklist.',
        board: {
          title: 'Electrical and fire checklist',
          lines: [
            'GFCIs in wet areas, tested monthly',
            'No extension cords used as permanent wiring',
            'Panels: 36 in clear in front, covers on, labeled',
            'Fixtures rated for damp, dusty barns',
            'Heat lamps chained and guarded; extinguishers',
          ],
        },
      },
      { say: 'Look for chewed wire. Rodents gnaw insulation in barns, and bare wire in dry hay and dust is a fire waiting to start.' },
      { say: 'Note the energy side too: lights on in daylight, a heater running with doors open, fans with broken shutters. Waste is a finding.' },
      {
        lab: {
          title: 'Spot the hazards in Ruth’s corner',
          at: 1,
          intro: 'Come to the engine frame. Ruth has staged a barn corner beside it. Walk it with the checklist and call out what you see.',
          steps: [
            {
              do: 'Look at the outlet by the wash bay',
              see: 'A plain outlet with no test button sits a foot above a wet floor. A pressure washer is plugged into it.',
            },
            {
              do: 'Decide what to report',
              ask: 'What should the report say about that outlet?',
              replies: ['Have an electrician add GFCI protection', 'Fine as it is', 'Wrap it in tape'],
              right: 0,
              why: 'Wet locations need GFCI protection. The report names the hazard and the fix; a licensed electrician does the work.',
            },
            {
              do: 'Follow the cord to the heater',
              see: 'An orange extension cord runs through a doorway, pinched by the door, to a 1,500 W heater. The cord is marked 16 AWG, 13 A.',
            },
            {
              do: 'Judge the cord',
              ask: 'A 1,500 W heater at 120 V draws how much, and is this setup safe?',
              replies: ['12.5 A: near the cord’s limit, and a pinched cord can overheat', '25 A: far over', '1.25 A: no problem'],
              right: 0,
              why: '1,500 ÷ 120 = 12.5 A, close to the cord’s 13 A, through a pinched spot. The report’s fix: a proper outlet near the heater, and no cords as wiring.',
            },
            {
              do: 'Look up at the light over the hay',
              see: 'A bare bulb with no globe hangs over loose hay, its socket furred with dust and cobwebs.',
            },
          ],
          record: 'In your own words: which of the three hazards would you list first, and why?',
          after: 'Three hazards in two minutes is normal in a barn. The report decides which is fixed first.',
        },
      },
      {
        say: 'Rank them, because no farm fixes everything at once. Score each from 1 to 5 and multiply.',
        board: {
          title: 'Ranking hazards',
          lines: [
            'Likelihood: 1 rare to 5 almost certain',
            'Severity: 1 minor to 5 a death or a lost building',
            'Risk = likelihood × severity',
            'Fix the highest first; 15 or more right away',
          ],
        },
      },
      {
        solve: {
          title: 'The hazard to fix first',
          prompt: 'You score three hazards. The bulb over the hay: likelihood 3, severity 5. The wash bay outlet: likelihood 4, severity 5. A worn stair tread: likelihood 2, severity 3. What is the score of the hazard you fix first?',
          answer: 20,
          hints: [
            'Multiply each pair: 3 × 5, 4 × 5, 2 × 3.',
            'The scores are 15, 20 and 6. Which is highest?',
          ],
          solution: 'Bulb: 3 × 5 = 15. Outlet: 4 × 5 = 20. Stair: 2 × 3 = 6. The outlet, at 20, comes first; the bulb, at 15, also needs fixing right away.',
          after: 'Two of the three are 15 or more. Both go on page one.',
        },
      },
      {
        check: {
          ask: 'Which fix leads the report?',
          replies: ['Repaint the shop', 'The wash bay outlet, scored 20', 'The worn stair tread, scored 6', 'Buy a new tractor'],
          right: 1,
          why: 'The highest score leads: likely, and deadly when it happens. The tread matters too, but it waits behind the shock hazard.',
        },
      },
      { say: 'Photos help, but ask first, and never post a client’s farm online. The report goes to the owner and the insurer only.' },
      {
        say: 'The report is short. From the first page, the owner should know what to fix this week.',
        board: {
          title: 'The report',
          lines: [
            'Top three fixes, each with who does it',
            'A table: hazard, place, score, fix, photo',
            'Energy waste found, with a rough cost',
            'What you did not check, said plainly',
          ],
        },
      },
      { say: 'Say what you did not check. You looked; you did not open panels or test wiring. A licensed electrician should inspect the service.' },
      { say: 'Give energy waste a number too. A 1,500 W heater left on with the doors open can cost a hundred dollars or more a winter.' },
      {
        code: {
          title: 'Write the report’s summary',
          kind: 'write',
          prompt: 'Write a short summary to the farm owner of your walk-through: the top hazard and its fix, who should do it, the next fixes, and one thing you did not check. Plain words, no jargon, no blame.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Names the outlet or GFCI', uses: 'GFCI|outlet', flags: 'i' },
            { name: 'Says an electrician does the work', uses: 'electrician', flags: 'i' },
            { name: 'Says what you did not check', uses: 'did not|didn’t|didn\'t|not check|not inspect|not open', flags: 'i' },
            { name: 'No blame or insults', lacks: '\\b(obviously|stupid|careless|you should have)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the top hazard: the plain outlet by the wash bay, above a wet floor.',
            'Say who fixes it (a licensed electrician) and when, then the next two fixes.',
            'End with what you did not check: the panel and the wiring inside it.',
          ],
          solution: 'Thank you for walking the barn with me. The most urgent hazard is the plain outlet by the wash bay, a foot above a wet floor. Please have a licensed electrician add GFCI protection this week. Next, put the light over the hay in a closed globe and replace the pinched extension cord with a proper outlet near the heater. I looked but did not open the panel or test any wiring, so an electrician should inspect the service too.',
          review: 'A good summary leads with the highest-scored hazard and its fix, names who does the work, lists the next fixes briefly, states plainly what was not checked, and stays polite.',
          after: 'That is a summary an owner acts on the same week.',
        },
      },
      {
        check: {
          ask: 'What does the report say about the panel you did not open?',
          replies: ['Nothing, to look thorough', 'That it is fine', 'That you did not open it, and an electrician should inspect it', 'That it will surely catch fire'],
          right: 2,
          why: 'Say plainly what you did not check. Claiming more than you saw puts the owner, and you, at risk.',
        },
      },
      { say: 'Ethics: report what you see, even when it is awkward. A hazard left out of a report you signed is your hazard too.' },
      {
        note: {
          prompt: 'Write the five checklist items you would look at first in a barn or shop you know.',
          example: 'GFCIs in wet areas, cords used as wiring, panel space and covers, lights over hay, heat lamps.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the job unit. Next, your own project: an energy and safety audit of a building you use.' },
    ],
    recap: [
      'Walk with a checklist: GFCIs, cords as wiring, panel space, damp-rated fixtures, heat lamps, chewed wire, extinguishers.',
      'Score each hazard: likelihood × severity, 1 to 5 each; fix the highest first, 15 or more right away.',
      'You observe and report; licensed electricians fix wiring.',
      'The report: top fixes and who does them, a table, energy waste and what you did not check.',
    ],
    words: [
      { term: 'walk-through', means: 'an inspection on foot with a checklist, looking but not repairing' },
      { term: 'likelihood', means: 'how probable it is that a hazard causes harm, scored 1 to 5' },
      { term: 'severity', means: 'how bad the harm would be if it happened, scored 1 to 5' },
      { term: 'risk score', means: 'likelihood times severity, used to rank hazards' },
      { term: 'damp-rated fixture', means: 'a light fitting made and listed for wet or humid places' },
    ],
    homework: {
      deed: 'Walk a building with a safety checklist and score three findings',
      how: '1) With the owner’s permission, walk your home, a garage or a shop with the checklist from this lesson. 2) Press the test button on each GFCI outlet and reset it. Do not open any panel, cover or fixture. 3) Write three findings: where, what, likelihood, severity, score and the fix (and who does it). 4) Write a five-sentence summary for the owner, ending with what you did not check. Keep the page.',
    },
  },

  // ═════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agen302-13',
    title: 'Your project: plan an energy and safety audit',
    minutes: 13,
    goals: [
      'Choose a building and set the audit’s goal with a number and a date',
      'Find the baseline from twelve months of bills',
      'Plan the load sheet, the tools and the safety limits',
    ],
    steps: [
      {
        say: 'Your project runs four lessons. You audit the energy and safety of one building you use, and improve one thing in real life.',
        board: {
          title: 'AGEN 302 · Lesson 13: Plan the audit',
          lines: [
            'Pick the building: home, apartment, garage or farm shop',
            'Goal: a number, by a date',
            'Baseline: twelve months of bills',
            'A load sheet and a safety checklist',
            'Limits: look and measure; never open or rewire',
          ],
        },
      },
      { say: 'Pick a building you can reach often and have permission to study. Your home or apartment is fine. A farm shop is better, if the owner says yes.' },
      { say: 'Write a goal with a number: cut my garage’s electricity 10 percent in a month, or find and rank every hazard in the shop.' },
      { say: 'A safety audit counts too. The best projects do both: the energy budget and a hazard list for the same building.' },
      {
        say: 'Start with the baseline: what the building uses now. Twelve months of bills show the seasons.',
        board: {
          title: 'The baseline',
          lines: [
            'Most utilities show 12 months online',
            'Write each month’s kWh and cost',
            'Yearly total and monthly average',
            'The highest and lowest months, and why',
          ],
        },
      },
      { say: 'If you rent with utilities included, ask whether you may see the building’s bills, or measure only your own plug loads. Say which in your plan.' },
      {
        solve: {
          title: 'Your baseline, by example',
          prompt: 'A home used 10,200 kWh last year and paid $1,632 for that energy, not counting fixed charges. What was the average price per kWh?',
          answer: 0.16,
          tolerance: 0.002,
          unit: 'dollars per kWh',
          hints: [
            'Price per kWh = dollars ÷ kWh.',
            '$1,632 ÷ 10,200 = ?',
          ],
          solution: '$1,632 ÷ 10,200 kWh = $0.16 per kWh. Use your own bill’s energy rate if it prints one.',
          after: 'That rate goes at the top of your load sheet. Every dollar on it comes from that number.',
        },
      },
      {
        say: 'The load sheet is your main tool. Build it today, in a spreadsheet or on paper.',
        board: {
          title: 'The load sheet',
          lines: [
            'Load, room, watts (from the label or a meter)',
            'Hours a day, days a month',
            'kWh a month = watts × hours × days ÷ 1,000',
            'Cost = kWh × your rate',
          ],
        },
      },
      {
        solve: {
          title: 'One row of the load sheet',
          prompt: 'A fridge is measured at 150 W on average and runs all day, every day. How many kWh does it use in a 30-day month?',
          answer: 108,
          unit: 'kWh',
          hints: [
            'kWh = watts × hours × days ÷ 1,000.',
            '150 × 24 × 30 ÷ 1,000 = ?',
          ],
          solution: '150 W × 24 h × 30 days = 108,000 Wh = 108 kWh.',
          after: 'One row done. A home has thirty or forty, and a few of them are most of the bill.',
        },
      },
      { say: 'Tools: your eyes, a phone camera, a flashlight, the bills, and if you can, a plug-in watt meter. Many public libraries lend them free.' },
      { say: 'No meter? Use the label watts and honest hour estimates, and mark them as estimates on the sheet.' },
      {
        check: {
          ask: 'Which goal is best for your project?',
          replies: ['Save energy somehow', 'Cut my garage’s monthly kWh 10% by the end of next month', 'Learn about electricity', 'Be safer'],
          right: 1,
          why: 'It has a building, a number and a date, so you will know whether you reached it. The others cannot be checked.',
        },
      },
      {
        say: 'Now the limits. They are part of the plan, written at the top.',
        board: {
          title: 'Safety limits for this project',
          lines: [
            'Look and measure only; never open a panel or fixture',
            'No ladders, no roof work, no crawl spaces',
            'Plug-in meters only on ordinary 120 V outlets',
            'Hazards go to the owner; fixes to an electrician',
          ],
        },
      },
      {
        check: {
          ask: 'During the audit you find a breaker that is warm and buzzing. What does your plan say?',
          replies: ['Open the panel and tighten it', 'Note it, tell the owner today, and have an electrician look', 'Leave it for the final report', 'Switch breakers around to test it'],
          right: 1,
          why: 'A warm, buzzing breaker can mean a loose connection and a fire risk. You do not open the panel. Tell the owner the same day; an electrician fixes it.',
        },
      },
      {
        lab: {
          title: 'Start a load sheet in Ruth’s corner',
          at: 1,
          intro: 'Come to the engine frame. Ruth’s staged shop corner has a fridge, an air compressor, lights and a heater. Start your load sheet here.',
          steps: [
            {
              do: 'Read the compressor’s nameplate',
              see: 'It reads 120 V, 15 A, 1.5 hp. Ruth says it cycles about an hour a day when the shop is busy.',
            },
            {
              do: 'Find its watts',
              ask: 'From the nameplate, what is the most power it can draw?',
              replies: ['About 1,800 W', 'About 135 W', 'About 30 W'],
              right: 0,
              why: '120 V × 15 A = 1,800 W. Nameplate amps are the most it draws; a meter tells what it really uses, often less.',
            },
            {
              do: 'Count the lights',
              see: 'Eight four-foot fixtures, two tubes each, 32 W a tube. The switch is by the door, and the lights were on when you came in.',
            },
            {
              do: 'Find the lighting watts',
              ask: 'How many watts do the lights draw, tubes only?',
              replies: ['512 W', '256 W', '64 W'],
              right: 0,
              why: '8 × 2 × 32 W = 512 W, plus a little for the ballasts. Lights on in an empty shop are often the first easy finding.',
            },
            {
              do: 'Write the rows',
              see: 'Your sheet now has four rows, fridge, compressor, lights and heater, with watts filled in and the hours marked to measure.',
            },
          ],
          record: 'In your own words: which load in this corner do you expect to cost the most, and why?',
          after: 'That is a real start. Hours come next, and they need measuring, not guessing.',
        },
      },
      { say: 'The plan sheet is one page. If it runs longer, your project is too big; shrink it to one building or one room.' },
      { say: 'Set a timeline: this week the bills and the sheet; next week the measuring; then one change and a second measure; then the report.' },
      {
        explain: {
          ask: 'In your own words: what are your project’s building, goal, baseline and safety limits?',
          look: ['building', 'goal', 'baseline', 'kWh', 'limit'],
          model: 'My garage. Cut its electricity 10 percent by the end of next month. Baseline: 1,150 kWh a year from the bills. I only look and use a plug-in meter; anything wired goes to the owner and an electrician.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: you do the audit. Measure every load and walk the checklist.' },
    ],
    recap: [
      'One building you may study, a goal with a number and a date, and a one-page plan.',
      'The baseline is twelve months of kWh and cost; price per kWh = dollars ÷ kWh.',
      'The load sheet: watts × hours × days ÷ 1,000 = kWh, × your rate = dollars.',
      'Limits first: look and measure only; hazards go to the owner, fixes to an electrician.',
    ],
    words: [
      { term: 'energy audit', means: 'a study of where a building uses energy and how it could use less' },
      { term: 'baseline', means: 'how much a building uses before any change, to compare against' },
      { term: 'load sheet', means: 'a table of every electrical load with its watts, hours, kWh and cost' },
      { term: 'scope', means: 'exactly what a project covers, and what it leaves out' },
    ],
    homework: {
      deed: 'Write your one-page audit plan with a goal and a year of kWh',
      how: '1) Choose the building and get the owner’s OK if it is not yours. 2) From your utility account or paper bills, write twelve months of kWh and cost, the total and the average, and the price per kWh. 3) Write a goal with a number and a date. 4) Start a load sheet with every load you can see. 5) Write the safety limits at the top. Keep it to one page.',
      link: 'https://www.energy.gov/energysaver/do-it-yourself-home-energy-assessments',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agen302-14',
    title: 'Your project: measure the loads and walk the checklist',
    minutes: 14,
    goals: [
      'Measure or estimate every load and fill in the load sheet',
      'Find the standby loads and how much of the bill you explained',
      'Walk the safety checklist and record each finding',
    ],
    steps: [
      {
        say: 'Today you do the audit. Measure what you can, estimate the rest, walk the checklist, and write everything down as you go.',
        board: {
          title: 'AGEN 302 · Lesson 14: Do the audit',
          lines: [
            'Meter the big loads for a day or more',
            'Estimate the rest: label watts × honest hours',
            'Find the standby loads that never sleep',
            'Add it up and compare it to the bill',
            'Walk the checklist room by room',
          ],
        },
      },
      { say: 'Meter loads that cycle, like fridges, freezers and stock tank heaters, for at least a day. A one-minute reading misses the cycling.' },
      { say: 'The meter’s kWh over a day is better than its watts. Divide the kWh by the hours it ran to get the average.' },
      { say: 'Write the date and the hours on every reading. A number with no time on it cannot be checked later.' },
      {
        solve: {
          title: 'A freezer over a day',
          prompt: 'A plug-in meter on a chest freezer reads 1.32 kWh after 30 hours. What is the freezer’s average draw, in watts?',
          answer: 44,
          unit: 'watts',
          hints: [
            'Average kW = kWh ÷ hours = 1.32 ÷ 30.',
            '0.044 kW. Multiply by 1,000 for watts.',
          ],
          solution: '1.32 kWh ÷ 30 h = 0.044 kW = 44 W on average.',
          after: 'So about 32 kWh a month. Now you know, instead of guessing.',
        },
      },
      {
        say: 'Standby loads are small draws that never stop: chargers, routers, TVs, a battery tender. Together they add up.',
        board: {
          title: 'Standby loads',
          lines: [
            'Measure each with the device switched off',
            'Total the watts',
            'kWh a year = watts × 8,760 ÷ 1,000',
            'Often 5 to 10 percent of a home’s use',
          ],
        },
      },
      {
        solve: {
          title: 'Standby for a year',
          prompt: 'The standby loads you measured add up to 38 W, around the clock all year. How many kWh a year is that?',
          answer: 332.9,
          tolerance: 0.5,
          unit: 'kWh',
          hints: [
            'A year has 8,760 hours.',
            '38 × 8,760 ÷ 1,000 = ?',
          ],
          solution: '38 W × 8,760 h = 332,880 Wh = 332.9 kWh a year.',
          after: 'At $0.16 a kWh that is about $53 a year, for things nobody was using.',
        },
      },
      { say: 'Unplug or switch off only what is yours to switch off, and put it back as you found it.' },
      {
        say: 'Now add up the sheet and compare it to the bill for the same month. The share you explained tells you how good the audit is.',
        board: {
          title: 'How much did you explain?',
          lines: [
            'Share = your sheet’s kWh ÷ the bill’s kWh',
            'Above 80 percent: a good audit',
            'Under 60 percent: a big load is missing',
            'Check heating, water heating and the well pump',
          ],
        },
      },
      {
        solve: {
          title: 'The share you explained',
          prompt: 'Your load sheet adds up to 612 kWh for a month. The bill for that month shows 820 kWh. What percent of the bill did you explain?',
          answer: 74.6,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'Share = 612 ÷ 820.',
            '0.746. Times 100 for percent.',
          ],
          solution: '612 ÷ 820 = 0.746, so you explained 74.6 percent of the month.',
          after: 'Not bad, but not done. Something is still missing.',
        },
      },
      { say: 'At 75 percent, look again. An electric water heater, a space heater or a basement dehumidifier is the usual missing piece.' },
      { say: 'Heating and cooling swing with the weather, so note the month’s temperatures too. You will need them next lesson.' },
      {
        check: {
          ask: 'Your sheet explains only 45 percent of the bill. What is the best next step?',
          replies: ['Call it done', 'Look for a big load you missed, like water heating or a heater', 'Lower the bill’s numbers', 'Double every row'],
          right: 1,
          why: 'A gap that big means something large is not on the sheet. Find it before you change anything, or you will improve the wrong thing.',
        },
      },
      {
        lab: {
          title: 'A cycling load on the meter',
          at: 0,
          intro: 'Come to the demonstration table. A small fridge is plugged into a watt meter and has run since yesterday. Let us read it.',
          steps: [
            {
              do: 'Read the watts right now',
              see: 'The meter reads 0 W. The compressor is off and the fridge is quiet.',
            },
            {
              do: 'Wait and read again',
              see: 'A click, a hum, and the meter reads 92 W. A minute later it still reads 92.',
            },
            {
              do: 'Choose the number for the sheet',
              ask: 'Which number belongs on your load sheet?',
              replies: ['The kWh over a full day, as an average', '0 W, since it was off', '92 W, all day'],
              right: 0,
              why: 'A cycling load is on only part of the time. The kWh over a day counts the on and the off. 92 W all day overstates it, and 0 W understates it.',
            },
            {
              do: 'Read the day’s total',
              see: 'The meter shows 0.96 kWh over the last 24 hours.',
            },
            {
              do: 'Find the average',
              ask: 'What is the fridge’s average draw?',
              replies: ['40 W', '92 W', '960 W'],
              right: 0,
              why: '0.96 kWh ÷ 24 h = 0.04 kW = 40 W. The compressor runs a little less than half the time.',
            },
          ],
          record: 'In your own words: why is a single watt reading wrong for a fridge?',
          after: 'Read kWh over time for anything that cycles. Your sheet will be right the first time.',
        },
      },
      {
        say: 'Then walk the checklist, room by room: one line a finding, with a photo if the owner allows it.',
        board: {
          title: 'Recording a finding',
          lines: [
            'Where it is',
            'What you saw, in plain words',
            'Likelihood and severity, 1 to 5',
            'The fix, and who should do it',
          ],
        },
      },
      {
        check: {
          ask: 'You find a space heater on an extension cord behind a couch. How do you record it?',
          replies: ['Skip it; it works', 'Heater on a cord behind the couch; 3 × 5; plug it into the wall and clear the space', 'Move it yourself and say nothing', 'Write: bad'],
          right: 1,
          why: 'Say where, what, the scores and the fix. A space heater belongs plugged straight into a wall outlet, with clear space all around it.',
        },
      },
      { say: 'Fire services agree: plug a space heater straight into a wall outlet, never a cord or power strip, and keep three feet clear around it.' },
      { say: 'Keep the sheet and the findings together. Next lesson you choose your change from both.' },
      {
        note: {
          prompt: 'Write your three biggest loads by kWh a month, and the safety finding with the highest score.',
          example: 'Water heater 210 kWh, fridge 45, freezer 32. Top hazard: a space heater on a cord, scored 15.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: you make one change, measure again, and see whether it worked.' },
    ],
    recap: [
      'Meter cycling loads over a day or more and use the average: kWh ÷ hours.',
      'Standby loads run all year: watts × 8,760 ÷ 1,000 = kWh; they are often 5 to 10 percent of a home’s use.',
      'Compare the sheet to the bill: above 80 percent is good; a big gap means a missing load.',
      'Record each finding: where, what, scores, the fix and who does it.',
    ],
    words: [
      { term: 'standby load', means: 'power a device draws while switched off or idle' },
      { term: 'cycling load', means: 'a load that switches on and off by itself, like a fridge' },
      { term: 'average draw', means: 'the energy used over a time divided by that time' },
      { term: 'finding', means: 'one recorded hazard or waste, with where, what and the fix' },
    ],
    homework: {
      deed: 'Fill your load sheet, find your standby total and log three findings',
      how: '1) Meter at least two cycling loads for a day each, or use label watts and honest hours. 2) Measure or estimate the standby loads and their yearly kWh. 3) Add the sheet and compare it to the same month’s bill; write the percent explained. 4) Walk the checklist and record at least three findings with scores. Do not open any panel or fixture. 5) Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agen302-15',
    title: 'Your project: make one change and measure it again',
    minutes: 14,
    goals: [
      'Choose one change from your audit by saving, cost and safety',
      'Measure before and after in the same way',
      'Adjust for the weather with degree days and judge the result',
    ],
    steps: [
      {
        say: 'Today you improve. Pick one change, make it, measure again in the same way, and see honestly whether it worked.',
        board: {
          title: 'AGEN 302 · Lesson 15: Check and improve',
          lines: [
            'Pick one change: big saving, low cost, safe',
            'Measure before and after the same way',
            'Adjust for the weather with degree days',
            'Fix the top hazard, or see that it is fixed',
          ],
        },
      },
      { say: 'One change at a time. Change three things at once and you cannot tell which one worked.' },
      { say: 'See to the top safety finding too: tell the owner, and make sure someone qualified fixes it.' },
      {
        say: 'Rank your options as a consultant would: by saving, cost and ease.',
        board: {
          title: 'Choosing the change',
          lines: [
            'Yearly saving in dollars',
            'Cost to make the change',
            'Payback = cost ÷ saving',
            'Can you do it safely yourself?',
          ],
        },
      },
      { say: 'Good changes: LED bulbs, a timer or thermostat plug on a heater, a smart strip for standby loads, or a lower thermostat setting.' },
      { say: 'Anything wired, like a new circuit, a hard-wired fixture or a 240 volt thermostat, goes to an electrician or the owner, not to you.' },
      {
        solve: {
          title: 'Savings from a thermostat plug',
          prompt: 'A 1,500 W stock tank heater runs 24 hours a day. A thermostat plug cuts it to 9 hours a day on average over 90 winter days. At $0.14 per kWh, how much is saved?',
          answer: 283.5,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Hours saved a day = 24 − 9 = 15. kWh saved = 1.5 × 15 × 90.',
            '2,025 kWh. Multiply by $0.14.',
          ],
          solution: 'Hours saved = 15 a day. kWh saved = 1.5 × 15 × 90 = 2,025. Dollars = 2,025 × 0.14 = $283.50.',
          after: 'A plug that costs a few dollars, paid back in days. Those are the changes to look for.',
        },
      },
      {
        say: 'The weather changes use. A colder month uses more heat, so compare kWh per degree day, not raw kWh.',
        board: {
          title: 'Adjusting for weather',
          lines: [
            'HDD for a day = 65°F minus its mean (0 if warmer)',
            'Add the days: the month’s heating degree days',
            'kWh per HDD = kWh ÷ HDD',
            'Compare before and after per HDD',
            'Free HDD data: weather sites and some utilities',
          ],
        },
      },
      {
        solve: {
          title: 'Before and after, per degree day',
          prompt: 'Before the change: 420 kWh in a month with 600 HDD. After: 380 kWh in a month with 700 HDD. By what percent did kWh per HDD fall?',
          answer: 22.4,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'Before: 420 ÷ 600 = 0.70. After: 380 ÷ 700 = 0.543.',
            'Fall = (0.70 − 0.543) ÷ 0.70.',
          ],
          solution: 'Before = 0.700 kWh per HDD. After = 0.543. Fall = 0.157 ÷ 0.700 = 0.224, or 22.4 percent.',
          after: 'Raw kWh fell about 10 percent. Per degree day it fell 22. The cold hid half the win.',
        },
      },
      { say: 'For cooling, use cooling degree days the same way: the day’s mean temperature above 65°F.' },
      {
        check: {
          ask: 'Your kWh rose 5 percent after the change, but the month had 30 percent more degree days. What is the honest reading?',
          replies: ['The change failed', 'The change likely helped: per degree day, use fell', 'Weather never matters', 'Delete that month'],
          right: 1,
          why: 'Per degree day, use fell: 1.05 ÷ 1.30 is about 0.81, so about 19 percent less. Report both numbers and say how you adjusted.',
        },
      },
      {
        lab: {
          title: 'An LED and an old bulb on the meter',
          at: 0,
          intro: 'Come to the demonstration table. Two lamps: one with an old 60 W bulb, one with an LED giving the same light, and a watt meter.',
          steps: [
            {
              do: 'Meter the old bulb',
              see: 'The meter reads 59 W. After a minute the bulb is too hot to touch.',
            },
            {
              do: 'Meter the LED',
              see: 'The meter reads 9 W. The light on the card looks the same. The LED’s base is warm, not hot.',
            },
            {
              do: 'Work out a year',
              ask: 'Each is on 5 hours a day all year. About how many kWh a year does the LED save?',
              replies: ['About 91 kWh', 'About 50 kWh', 'About 9 kWh'],
              right: 0,
              why: '59 − 9 = 50 W saved. 0.05 kW × 5 h × 365 = 91 kWh a year. 50 is the watts saved, not kWh, and 9 is only the LED’s own draw.',
            },
            {
              do: 'Read the LED’s box',
              see: 'It lists 800 lumens, 9 W and an expected life of 15,000 hours. The old bulb’s box said about 1,000 hours.',
            },
          ],
          record: 'In your own words: besides the kWh, what else did the LED change?',
          after: 'Less power, less heat, fewer replacements. That is why lighting is the first change most audits make.',
        },
      },
      {
        say: 'Record the change the way the report will show it.',
        board: {
          title: 'Before and after',
          lines: [
            'What changed, and the date',
            'Before: kWh, days and HDD; per day or per HDD',
            'After: the same, measured the same way',
            'The change in percent, and in dollars a year',
          ],
        },
      },
      {
        check: {
          ask: 'Which way of measuring after the change is fair?',
          replies: ['A shorter, warmer week than before', 'The same meter and length of time, adjusted for weather', 'Whatever looks best', 'The label this time instead of the meter'],
          right: 1,
          why: 'Fair means measured as before: the same tool, the same span, adjusted for the weather. Change the method and you change the answer.',
        },
      },
      { say: 'Did the change miss? Say so. A result that did not work, explained well, is honest work and still a good project.' },
      { say: 'Write down what you would try next with more time or money. That one line shows judgment.' },
      {
        explain: {
          ask: 'In your own words: why do you compare kWh per degree day instead of raw kWh?',
          look: ['weather', 'colder', 'degree day', 'fair', 'heating'],
          model: 'Colder weather uses more heat, so raw kWh mixes my change with the weather. Dividing by degree days puts both months on the same footing, so what is left is the change I made.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the last lesson: you finish the report, write your résumé line and say it aloud.' },
    ],
    recap: [
      'Make one change at a time, chosen by saving, cost and whether you can do it safely.',
      'Measure before and after the same way: the same tool and span.',
      'Adjust for weather: kWh per heating degree day; HDD = 65°F minus the day’s mean, summed.',
      'Report a miss as honestly as a win, with what you would try next.',
    ],
    words: [
      { term: 'heating degree day', means: 'a day’s mean temperature below 65°F, counted in degrees, to measure heating need' },
      { term: 'cooling degree day', means: 'a day’s mean temperature above 65°F, counted in degrees, to measure cooling need' },
      { term: 'normalize', means: 'adjust a number so two periods can be compared fairly' },
      { term: 'thermostat plug', means: 'a plug-in switch that turns a heater on only below a set temperature' },
    ],
    homework: {
      deed: 'Make one safe change, measure it again, and adjust for the weather',
      how: '1) Choose one change you can make safely and without wiring (bulbs, a timer, a thermostat plug, a smart strip, a setting). 2) Make it and note the date. 3) Measure the same way as before for the same length of time. 4) If the load depends on the weather (heating, cooling, a tank heater), look up degree days for both periods and work out kWh per degree day before and after; if not (lights, standby), compare kWh per day. 5) Write the percent change and the dollars a year. Keep the page.',
      link: 'https://www.degreedays.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agen302-16',
    title: 'Your project: finish the report and show it',
    minutes: 13,
    goals: [
      'Package the audit as a one-page report',
      'Write a résumé line and a four-beat interview answer',
      'Know where this work leads and what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You finish the audit, turn it into a page someone can read in a minute, and learn to talk about it.',
        board: {
          title: 'AGEN 302 · Lesson 16: Show your work',
          lines: [
            'One page: goal, baseline, findings, change, result',
            'A résumé line: verb, what, number, result',
            'An interview answer in four beats',
            'Where this leads next',
          ],
        },
      },
      {
        say: 'The page has the parts a client’s report has. Numbers go in a small table, not in long sentences.',
        board: {
          title: 'The one-page report',
          lines: [
            'Building, dates, your name; no address if shared',
            'Goal and baseline from the bills',
            'Top loads and top hazards, ranked',
            'The change: before, after, percent, dollars',
            'Next steps, and what you did not check',
          ],
        },
      },
      { say: 'Keep private things private. Leave out the address, account numbers and anything about people, and ask before sharing a photo of a home.' },
      {
        solve: {
          title: 'A yearly dollar figure',
          prompt: 'Your change cut use by 26 kWh a week. Your rate is $0.15 per kWh. About how much does it save in a year of 52 weeks?',
          answer: 202.8,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'kWh a year = 26 × 52.',
            '1,352 kWh. Multiply by $0.15.',
          ],
          solution: '26 × 52 = 1,352 kWh a year. 1,352 × $0.15 = $202.80.',
          after: 'Dollars a year is the number owners remember. Put it in the table.',
        },
      },
      {
        say: 'Now the résumé line: a verb, what you did and its size, and a number for the result.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: audited, measured, ranked, cut',
            'Say what and how big: a 1,100 sq ft home, a shop',
            'Add a number: kWh, percent, dollars',
            'Weak: Learned about energy',
            'Strong: Cut a shop’s lighting use 80% after an audit',
          ],
        },
      },
      { say: 'Use only numbers you measured. If an interviewer asks how you got 22 percent, you should walk through the degree days without notes.' },
      {
        say: 'Interviews like a story. Four beats, kept short.',
        board: {
          title: 'Four beats',
          lines: [
            'Situation: the building and its bills',
            'Task: the goal, with a number',
            'Action: measured, ranked, changed one thing',
            'Result: percent and dollars, adjusted for weather',
          ],
        },
      },
      { say: 'Finish with what you learned, or what you would do next. That last line is where they hear your judgment.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did an energy project', 'Responsible for saving energy at home', 'Audited a 1,100 sq ft home, ranked 12 loads and cut use 18% per degree day', 'Helped with lights'],
          right: 2,
          why: 'It starts with a verb, names the size of the work and gives a measured result. The others say nothing a reader can check.',
        },
      },
      {
        say: 'Who does this work for a living? More people than you would think.',
        board: {
          title: 'Where this leads',
          lines: [
            'Energy auditors and energy managers',
            'Farm energy auditors for USDA REAP projects',
            'Solar site assessors and sales engineers',
            'Extension, conservation and farm safety staff',
            'Ag engineers designing buildings and systems',
          ],
        },
      },
      { say: 'Credentials to look up: AEE’s Certified Energy Manager, NABCEP’s PV Associate, BPI’s home energy certifications and an OSHA 10-hour card.' },
      { say: 'A Professional Engineer needs an accredited degree, exams and years of experience. Most states license electricians after an apprenticeship.' },
      { say: 'Also in this hall: AGEN 301, precision agriculture technology and farm data. Your load and energy skills sit under all of it.' },
      {
        check: {
          ask: 'An interviewer asks how you know your change worked. What is the best answer?',
          replies: ['I just felt it did', 'I measured the same way before and after, adjusted for weather: use fell 18% per HDD', 'The bill was lower once', 'Everyone says LEDs work'],
          right: 1,
          why: 'It shows the method and the number. A fair comparison, adjusted for the weather, is what makes a result believable.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your audit. Start with a verb, say what you audited and its size, and give a measured number and result. Use your own numbers; for practice only, you may use the sample: a 1,100 sq ft home, 12 loads ranked, use down 18% per degree day.',
          starter: '',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(audited|measured|ranked|cut|reduced|surveyed|analyzed|found|led|built)\\b', flags: 'i' },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Is about energy or safety', uses: 'energy|kWh|electric|load|audit|watt|hazard', flags: 'i' },
            { name: 'Avoids weak phrases like helped or worked on', lacks: '\\b(helped|responsible for|worked on|assisted)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Audited, Measured or Cut.',
            'Say what and how big: the electricity of a 1,100 sq ft home, 12 loads.',
            'End with a measured result: use fell 18% per heating degree day.',
          ],
          solution: 'Audited the electricity use of a 1,100 sq ft home, ranked 12 loads by kWh and cut use 18% per heating degree day with a heater timer and LED bulbs.',
          review: 'A good bullet starts with a strong verb, states the size of the work and ends with a measured, weather-adjusted result. It must be honest and defensible from his own load sheet.',
          after: 'That line is real because the work was real. Put it on your résumé.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the story of your audit in four beats.',
          look: ['situation', 'goal', 'measured', 'change', 'result'],
          model: 'My garage’s bill was high in winter. I set a goal to cut it 10 percent. I measured every load and found the tank heater was the biggest, so I put it on a thermostat plug. Use fell 22 percent per degree day.',
        },
      },
      { pause: PAUSE },
      { say: 'That is AGEN 302. Buildings that hold, air that moves, grain that keeps, power that is safe and paid for. Go measure something. Well done.' },
    ],
    recap: [
      'The one-page report: goal, baseline, findings, the change with before and after, next steps, what you did not check.',
      'A résumé bullet: a verb, what and how big, and a measured number and result.',
      'An interview answer in four beats: situation, task, action, result, then what you would do next.',
      'Paths: energy auditing, farm energy and solar work, extension and safety, ag engineering; credentials like CEM and NABCEP.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'résumé bullet', means: 'one line on a résumé that states what you did and what it achieved' },
      { term: 'four beats', means: 'situation, task, action and result: a short way to tell a story in an interview' },
      { term: 'credential', means: 'a certificate or license showing you passed a test of a skill' },
    ],
    homework: {
      deed: 'Finish your one-page audit report and write your résumé line',
      how: '1) Gather your plan, load sheet, findings and before-and-after numbers. 2) Write the one-page report: goal, baseline, top loads and hazards, the change, the result in percent and dollars, next steps, and what you did not check. 3) Write one résumé bullet with a verb, the size of the work and a measured number. 4) Say the four-beat answer aloud twice. 5) Save it all in one folder, leaving out addresses and account numbers.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A pole barn has posts 8 ft apart. Each carries a strip 20 ft long. The roof design load is 30 psf. What load does a post carry?',
    replies: ['4,800 lb', '2,400 lb', '9,600 lb', '600 lb'],
    right: 0,
    why: 'Tributary area = 20 × 8 = 160 sq ft. 160 × 30 psf = 4,800 lb.',
  },
  {
    ask: 'Why does the bottom chord matter in a roof truss?',
    replies: ['It looks neat', 'It holds the shingles', 'It keeps the ends from spreading apart', 'It lifts the peak'],
    right: 2,
    why: 'The sloping top members push outward on the supports. The bottom chord is in tension and ties the ends together. Without it the truss folds flat.',
  },
  {
    ask: 'A post carries 3,000 lb on soil rated at 1,500 psf. What footing area do you need at least?',
    replies: ['0.5 sq ft', '1 sq ft', '4,500 sq ft', '2 sq ft'],
    right: 3,
    why: '3,000 ÷ 1,500 = 2 sq ft. Dividing the other way gives 0.5, and adding the numbers gives nonsense.',
  },
  {
    ask: 'The power is out in January and you want to run a portable generator for the barn. What is the safe way?',
    replies: ['In the barn doorway with the door cracked open', 'Plugged into a dryer outlet with a homemade cord', 'In the shop with the exhaust fan running', 'Outdoors, away from openings, through a transfer switch'],
    right: 3,
    why: 'Engines make carbon monoxide, so run it outdoors well away from openings. A transfer switch keeps power from back-feeding onto the utility lines and hurting a lineworker.',
  },
  {
    ask: 'A 2 kW heater runs 6 hours a day for 30 days. Electricity costs $0.15 per kWh. About what is the monthly cost?',
    replies: ['$1.80', '$54', '$9', '$540'],
    right: 1,
    why: 'kWh = 2 kW × 6 h × 30 days = 360 kWh. 360 × $0.15 = $54. Leaving out the hours or the days gives the too-small $9 or $1.80.',
  },
  {
    ask: 'A barn exhausts 800 cfm. It is 20°F outside and 60°F inside. How much heat does warming that air take?',
    replies: ['34,560 BTU/hr', '17,280 BTU/hr', '51,840 BTU/hr', '8,640 BTU/hr'],
    right: 0,
    why: 'ΔT = 40°F. Q = 1.08 × 800 × 40 = 34,560 BTU/hr.',
  },
  {
    ask: 'You must store corn through the summer. Which moisture content is the right target?',
    replies: ['16 to 17 percent', '18 to 20 percent', '13 to 14 percent', '22 to 25 percent'],
    right: 2,
    why: 'Corn held through warm months needs about 13 to 14 percent. Corn at about 15 percent keeps only until spring, and wetter corn must be dried before it is binned.',
  },
  {
    ask: 'A grain bin top is crusted and the grain beneath will not flow. What should you do?',
    replies: ['Walk in with a pole', 'Run the auger while you step on it', 'Stay out, lock out the power and get trained help', 'Send in a helper on a rope with no watcher'],
    right: 2,
    why: 'A crust can hide a cavity. Flowing grain can bury a person in seconds. Stay out, lock out and tag the power, and bring a trained team or use remote tools.',
  },
  {
    ask: 'A wind turbine sits in 5 m/s wind. If the wind doubles to 10 m/s, about how much more power is in the wind?',
    replies: ['2 times', '4 times', '6 times', '8 times'],
    right: 3,
    why: 'Wind power goes with the cube of the speed. Doubling gives 2 × 2 × 2 = 8 times.',
  },
  {
    ask: 'A farm uses 18,000 kWh a year. A kilowatt of panels makes 1,200 kWh a year there. What system size covers the use?',
    replies: ['10 kW', '15 kW', '20 kW', '21,600 kW'],
    right: 1,
    why: '18,000 ÷ 1,200 = 15 kW. Multiplying by 1,200 gives the nonsense 21,600.',
  },
  {
    ask: 'A shed is 60 ft wide with sidewall posts 10 ft apart. The dead load is 6 psf and the roof snow is 30 psf. What does one sidewall post carry?',
    replies: ['10,800 lb', '21,600 lb', '9,000 lb', '1,800 lb'],
    right: 0,
    why: 'Tributary area = 30 × 10 = 300 sq ft. Design load = 6 + 30 = 36 psf. 300 × 36 = 10,800 lb. The full width doubles it; snow alone gives 9,000.',
  },
  {
    ask: 'A barn of 40 dairy cows needs about 470 cfm a cow in summer. Each fan moves 9,500 cfm at working pressure. How many fans should be installed?',
    replies: ['1', '2', '3', '4'],
    right: 1,
    why: '40 × 470 = 18,800 cfm. 18,800 ÷ 9,500 = 1.98, rounded up to 2 fans. Size fans by their rating at working pressure, not at zero.',
  },
  {
    ask: 'A winter fan pulls 2,400 cfm, and the inlets are designed for about 800 feet per minute. What inlet area should be open?',
    replies: ['30 sq ft', '0.33 sq ft', '3 sq ft', '1,920 sq ft'],
    right: 2,
    why: 'Inlet area = cfm ÷ speed = 2,400 ÷ 800 = 3 sq ft. Far more inlet lets cold air drop onto the animals; far less starves the fan.',
  },
  {
    ask: 'A round bin 24 ft across holds grain leveled 18 ft deep. About how many bushels is that, at 0.8 bushel per cubic foot?',
    replies: ['26,058', '8,143', '4,071', '6,514'],
    right: 3,
    why: 'Radius 12 ft: 3.1416 × 144 × 18 = 8,143 cu ft. × 0.8 = 6,514 bu. Using the diameter as the radius gives four times too much.',
  },
  {
    ask: 'An aeration fan gives 0.2 cfm per bushel. About how long does one cooling cycle take?',
    replies: ['About 75 hours', 'About 3 hours', 'About 150 hours', 'About 750 hours'],
    right: 0,
    why: 'Cooling hours ≈ 15 ÷ cfm per bushel = 15 ÷ 0.2 = 75 hours. Half the airflow, 0.1, would take 150.',
  },
  {
    ask: '10,000 lb of corn at 20% moisture is dried to 15%. About how many pounds of water are removed?',
    replies: ['500 lb', '588 lb', '1,500 lb', '850 lb'],
    right: 1,
    why: 'Dried = 10,000 × 80 ÷ 85 = 9,412 lb, so 588 lb of water leave. Subtracting the 5 points gives 500, which forgets that the base shrinks.',
  },
  {
    ask: 'Under OSHA’s grain handling rules, which must be in place before a worker enters a bin from the top?',
    replies: ['The auger running to loosen the grain', 'Someone walking down the grain to make it flow', 'Equipment locked out, a harness and lifeline, and an observer', 'The worker alone, so fewer people are at risk'],
    right: 2,
    why: 'Lock out every auger and fan, wear a body harness on a lifeline, and keep an observer outside with rescue gear, under a written permit. Walking down grain is banned.',
  },
  {
    ask: 'A farm’s bill has energy, demand and fixed charges. Which does a solar array most reliably cut?',
    replies: ['The fixed customer charge', 'The demand charge set while milking before dawn', 'Only the taxes', 'The energy charge for the kWh bought'],
    right: 3,
    why: 'Solar reduces the kWh bought. The customer charge stays, and the month’s demand peak may come when the sun is down.',
  },
  {
    ask: 'An upgrade costs $4,500 installed and saves 12,500 kWh a year at $0.12 per kWh. What is its simple payback?',
    replies: ['3 years', '37.5 years', '0.33 years', '1.2 years'],
    right: 0,
    why: 'Saving = 12,500 × $0.12 = $1,500 a year. Payback = 4,500 ÷ 1,500 = 3 years. Dividing the other way gives 0.33.',
  },
  {
    ask: 'Before a change: 500 kWh in a month of 500 heating degree days. After: 480 kWh in a month of 600. What is the honest result?',
    replies: ['Use fell 4%', 'Use fell 20% per degree day', 'Use rose 20%', 'No change at all'],
    right: 1,
    why: 'Before: 1.0 kWh per HDD. After: 480 ÷ 600 = 0.8. That is 20 percent less per degree day; raw kWh fell only 4 percent because the month was colder.',
  },
];
