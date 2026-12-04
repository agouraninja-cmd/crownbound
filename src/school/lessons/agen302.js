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
];
