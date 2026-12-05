// AGEN 201 — Ag Machinery & Power Systems. Professor Henrik Eidsvaag, the Machine
// Shed (the Mill & Machine Shed). How an engine makes power, how a tractor gets
// that power to the wheels, the hitch and the hydraulics, how tillage, planting and
// harvesting machines do their jobs, and what a machine costs to keep and run.
// Its stations: 0 the demonstration table (the three-point hitch on stands, a
// planter row unit), 1 the engine frame (Ruth: the cutaway diesel), 2 the
// irrigation model (Arjun; not used here — AGEN 202's ground). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agen201-1',
    title: 'Engines: gasoline, diesel and how they make power',
    minutes: 13,
    goals: [
      'Name the four strokes and say what a diesel does differently',
      'Explain why a diesel ignites without a spark plug',
      'Turn torque and engine speed into horsepower',
    ],
    steps: [
      {
        say: "Welcome to the Machine Shed. I'm Professor Eidsvaag. Boots on, sleeves down, and do not lean on anything that might be hot.",
        board: {
          title: 'AGEN 201 · Lesson 1: Engines',
          lines: [
            'Four strokes: intake, compression, power, exhaust',
            'Gasoline: spark lights the fuel',
            'Diesel: squeezed air lights the fuel',
            'Power = torque × speed',
          ],
        },
      },
      { say: 'I ran a dealer’s service department for years. Every tractor that came in on a trailer had the same question: where is the power going?' },
      { say: 'Start with the heart. Fuel holds energy. An engine burns it inside a cylinder, and the hot gas shoves a piston down. That push is the work.' },
      {
        say: 'One piston, four strokes, over and over. A stroke is one trip of the piston, top to bottom or bottom to top.',
        board: {
          title: 'The four-stroke cycle',
          lines: [
            '1. Intake: piston down, intake valve open, air comes in',
            '2. Compression: both valves shut, piston squeezes the air',
            '3. Power: fuel burns, hot gas drives the piston down',
            '4. Exhaust: piston up, exhaust valve open, gas leaves',
            'Two turns of the crankshaft for one power stroke',
          ],
        },
      },
      { say: 'Four strokes, and each is half a turn of the crankshaft. So you get one power stroke for every two turns. The other three strokes just cost energy.' },
      {
        check: {
          ask: 'A single-cylinder engine spins at 3,000 rpm. About how many power strokes does it make each second?',
          replies: ['25', '50', '12.5', '100'],
          right: 0,
          why: '3,000 rpm is 50 turns a second. One power stroke takes two turns, so 25 a second. That is why single cylinders shake: the push comes in bursts.',
        },
      },
      {
        say: 'Now the two families. A gasoline engine mixes fuel and air, squeezes them, and a spark plug lights it. A diesel does it differently.',
        board: {
          title: 'Gasoline vs diesel',
          lines: [
            'Gasoline: air and fuel mixed, spark plug ignites',
            'Diesel: only air is squeezed; fuel is sprayed in late',
            'Compression ratio: gasoline about 8–12 : 1',
            'Diesel about 15–20 : 1, so heavier parts',
            'Diesel: no spark plug; heat of compression does it',
          ],
        },
      },
      { say: 'Squeeze air hard enough and it gets hot. Squeeze it sixteen to one and it is far hotter than the point where diesel fuel lights on its own.' },
      { say: 'So a diesel compresses only air. Near the top of the stroke, an injector sprays fuel in at very high pressure. It meets the hot air and burns.' },
      { say: 'Gasoline squeezed that hard would light early and knock; octane guards against it. Diesel fuel has the opposite rating, cetane: how easily it lights.' },
      {
        lab: {
          title: 'Turning the cutaway diesel over',
          at: 1,
          intro: 'Come over to the engine frame. Ruth has hand-cranked the cutaway so you can watch every stroke. Take the crank.',
          steps: [
            {
              do: 'Turn the crank from top',
              see: 'The piston drops and the intake valve lifts. A paper streamer on the port gets pulled in. Air only: no fuel is mixed in at this point.',
            },
            {
              do: 'Keep turning through compression',
              see: 'Both valves are shut and the crank gets harder to turn. The piston crown rises until almost nothing is left of the space above it.',
            },
            {
              do: 'Look at the cylinder head',
              ask: 'Find the part sticking into the top of the cylinder. What is it?',
              replies: ['A spark plug', 'A fuel injector', 'An exhaust valve'],
              right: 1,
              why: "This is a diesel, so there is no spark plug. The injector sprays a fine mist of fuel into the air that compression has already heated.",
            },
            {
              do: 'Turn through the power stroke',
              see: 'The piston now travels down with the valves shut. Ruth says this is where the burning gas does the pushing: one stroke in four does all the work the engine delivers.',
            },
            {
              do: 'Count the crank turns',
              ask: 'From one power stroke to the next in this one cylinder, how many full turns did you make?',
              replies: ['One', 'Two', 'Four'],
              right: 1,
              why: 'Four strokes at half a turn each is two full turns. The other three strokes cost energy. A multi-cylinder engine staggers its cylinders so a power stroke arrives often.',
            },
          ],
          record: 'In your own words: how does a diesel light its fuel with no spark?',
          after: "That's the engine in your tractor. Same four strokes, a lot more squeeze.",
        },
      },
      {
        say: 'Now the number on the brochure. Torque is twisting force, in pound-feet. Power is how fast you can deliver it. Power equals torque times speed.',
        board: {
          title: 'Horsepower from torque',
          lines: [
            'hp = torque (lb-ft) × rpm ÷ 5,252',
            '300 lb-ft at 2,000 rpm: 300 × 2,000 ÷ 5,252 = 114.2 hp',
            '250 lb-ft at 2,500 rpm: 250 × 2,500 ÷ 5,252 = 119.0 hp',
            'Less torque, more speed, more power',
          ],
        },
      },
      { say: 'The 5,252 comes from the definition of a horsepower: 33,000 foot-pounds a minute, divided by two pi. You do not need to derive it. You need to use it.' },
      {
        check: {
          ask: 'Engine A makes 400 lb-ft at 1,500 rpm. Engine B makes 300 lb-ft at 2,300 rpm. Which makes more horsepower?',
          replies: ['A: more torque means more power', 'B, by about 17 hp', 'They are equal', 'B, by about 3 hp'],
          right: 1,
          why: 'A: 400 × 1,500 ÷ 5,252 = 114.2 hp. B: 300 × 2,300 ÷ 5,252 = 131.4 hp. B wins by about 17 hp. Torque alone never tells you the power.',
        },
      },
      {
        solve: {
          title: 'Horsepower from torque',
          prompt: 'A tractor engine makes 400 lb-ft of torque at 1,800 rpm. How many horsepower is that? Use hp = torque × rpm ÷ 5,252.',
          answer: 137.1,
          tolerance: 0.3,
          unit: 'hp',
          hints: [
            'Multiply torque by rpm first: 400 × 1,800 = ?',
            '400 × 1,800 = 720,000. Now divide by 5,252.',
          ],
          solution: '400 lb-ft × 1,800 rpm = 720,000. 720,000 ÷ 5,252 = 137.1 hp.',
          after: 'Tractors are built to make their torque low in the rev range, where they do most of their work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between how a gasoline engine and a diesel engine light their fuel?',
          look: ['spark', 'compression', 'air', 'heat', 'inject'],
          model: 'A gasoline engine squeezes a fuel-and-air mix and a spark plug lights it. A diesel squeezes only air, so hard that it gets hot, and then an injector sprays fuel in. The hot air lights the fuel with no spark.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we follow that power out of the engine, down the driveline and into the ground.' },
    ],
    recap: [
      'A four-stroke engine runs intake, compression, power, exhaust: two turns of the crank for each power stroke.',
      'Gasoline engines light a fuel-and-air mix with a spark. Diesels squeeze only air until it is hot, then inject fuel.',
      'A diesel runs at a much higher compression ratio, which is why its parts are built heavier.',
      'Horsepower = torque in lb-ft × rpm ÷ 5,252.',
    ],
    words: [
      { term: 'stroke', means: 'one trip of the piston up or down the cylinder' },
      { term: 'compression ratio', means: 'how much the cylinder squeezes the air, as the volume at the bottom over the volume at the top' },
      { term: 'injector', means: 'the nozzle that sprays fuel into a diesel cylinder at high pressure' },
      { term: 'torque', means: 'twisting force, measured in pound-feet' },
      { term: 'horsepower', means: 'a rate of doing work: 33,000 foot-pounds per minute' },
      { term: 'octane', means: 'a rating for gasoline: how well it resists lighting too early and knocking' },
      { term: 'cetane', means: 'a rating for diesel fuel: how readily it lights when sprayed into hot, compressed air' },
    ],
    homework: {
      deed: 'Find the engine specs of a tractor and compute its horsepower',
      how: "Look up any tractor's spec sheet from a maker's website (or a dealer's page). Find the rated horsepower, the peak torque and the rpm where that torque comes. Use hp = torque × rpm ÷ 5,252 with those two numbers. It will come out below the rated horsepower. Write down both numbers and why: peak torque comes at a lower speed than peak power.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agen201-2',
    title: 'Tractors, drivetrains and hydraulics',
    minutes: 13,
    goals: [
      'Trace power from the engine to the wheels, the PTO and the hitch',
      'Use pressure and piston area to find the force of a hydraulic cylinder',
      'Explain why a pulled implement puts weight on the rear wheels',
    ],
    steps: [
      {
        say: 'An engine on a stand makes noise. A tractor makes it useful. Today is the path from the crankshaft to the ground.',
        board: {
          title: 'AGEN 201 · Lesson 2: Tractors',
          lines: [
            'Engine → clutch → transmission → axle → wheels',
            'The PTO: a spinning shaft out the back',
            'Hydraulics: oil under pressure moves cylinders',
            'The hitch and the pull of a plow',
          ],
        },
      },
      { say: "Power leaves the engine at the flywheel. A clutch, or a torque converter or hydraulic drive, connects it to the transmission." },
      { say: 'The transmission trades speed for twisting force. Low gear: slow and strong. High gear: fast and light. Same engine power either way.' },
      {
        say: 'From the transmission, power goes to the rear axle and differential, then to a final drive at each wheel. Front-wheel assist adds a front shaft.',
        board: {
          title: 'Where the power goes',
          lines: [
            'Engine → transmission → rear axle and differential',
            'Final drives: last gear reduction at each wheel',
            'MFWD: a shaft sends power to the front wheels too',
            'PTO: a separate shaft, 540 or 1,000 rpm',
            'Hydraulic pump: runs off the engine, feeds the valves',
          ],
        },
      },
      { say: 'The PTO, power take-off, is a splined shaft at the rear. A mower or baler plugs in. Standard speeds are 540 and 1,000 rpm. Always check the match.' },
      { say: 'The wheels do the pulling, and they can lose grip. Wheel slip is how much of a turn is wasted: the wheel spins, but the tractor goes less far.' },
      {
        check: {
          ask: 'A tractor in low gear pulls a heavy tillage tool at 3 mph. Same engine speed, but you shift up and it stalls. Why?',
          replies: ['The PTO is spinning too fast', 'Fuel flow dropped when you shifted', 'Higher gear gives less twisting force at the wheels', 'Diesel has less torque in high gear'],
          right: 2,
          why: 'A transmission trades speed for force. In a higher gear the same engine power gives more speed and less pull at the wheels, so the load wins and the engine lugs down.',
        },
      },
      {
        say: 'Pull has a power too: drawbar horsepower. It is less than the engine makes, because the driveline and tires lose some along the way.',
        board: {
          title: 'Drawbar power',
          lines: [
            'drawbar hp = pull (lb) × speed (mph) ÷ 375',
            '8,000 lb at 5 mph: 40,000 ÷ 375 = 106.7 hp',
            '6,000 lb at 4 mph: 24,000 ÷ 375 = 64 hp',
            'Typical tillage tires slip about 8–15 percent',
          ],
        },
      },
      { say: 'Now the muscle of the machine: hydraulics. Oil can barely be squeezed. Push on it in one place and the push shows up everywhere in the line, equally.' },
      {
        say: 'A pump gives the oil pressure. A valve sends it to a cylinder. Pressure on the piston is force. A bigger piston gives more force at the same pressure.',
        board: {
          title: 'Hydraulic force',
          lines: [
            'force (lb) = pressure (psi) × piston area (in²)',
            'area = π × (diameter ÷ 2)²',
            '2 in bore: area 3.14 in², at 1,500 psi = 4,712 lb',
            '3 in bore: area 7.07 in², at 1,500 psi = 10,603 lb',
            'Doubling the diameter quadruples the force',
          ],
        },
      },
      {
        lab: {
          title: 'The three-point hitch',
          at: 0,
          intro: "Come to the demonstration table. A tractor’s three-point hitch stands here with a plow hung on it and a pressure gauge on the lift cylinder.",
          steps: [
            {
              do: 'Move the hydraulic lever up',
              see: 'The lift arms rise and the plow comes up off the floor. The gauge needle climbs while the lever is held, then holds steady once the arms stop.',
            },
            {
              do: 'Look at the three arms',
              see: 'Two lower links reach out to the plow on each side, and one top link reaches up from the middle. Together they hold the plow steady and let it rise and fall.',
            },
            {
              do: 'Hang a heavy test weight on the plow',
              ask: 'The load on the plow doubles. What does the gauge show at the same lift position?',
              replies: ['About half the pressure', 'The same pressure', 'About double the pressure'],
              right: 2,
              why: 'Force = pressure × area, and the area of the cylinder stays the same. Twice the load needs twice the pressure to hold it.',
            },
            {
              do: 'Pull the plow forward on its track',
              see: 'As the plow is dragged, its pull comes back through the lower links into the tractor. The rear spring scale under the tractor model reads heavier and the front one lighter.',
            },
            {
              do: 'Think about the rear tires',
              ask: 'Why is it a help that the pull moves weight to the rear wheels?',
              replies: ['More weight on drive tires means more grip', 'It makes the tractor go faster', 'It helps the front tires steer'],
              right: 0,
              why: 'Grip comes from weight pressing the tire into the soil. The plow\'s own pull loads the drive tires, so the tractor can pull harder before it slips.',
            },
          ],
          record: 'In your own words: what happens to the weight on the tractor when it pulls a plow, and why does that help?',
          after: 'That shift is built into the design of the hitch. Good operators know to add ballast when it still is not enough.',
        },
      },
      {
        solve: {
          title: 'Force of a lift cylinder',
          prompt: 'A lift cylinder has a 3 in bore (piston diameter) and the system pressure is 2,000 psi. How many pounds of force can it push? Use area = π × (d ÷ 2)².',
          answer: 14137,
          tolerance: 40,
          unit: 'lb',
          hints: [
            'Radius is 1.5 in. Area = π × 1.5² = π × 2.25 = ?',
            'Area is about 7.069 in². Multiply by 2,000 psi.',
          ],
          solution: 'Radius 1.5 in; area = π × 1.5² = 7.069 in². Force = 2,000 psi × 7.069 in² = 14,137 lb.',
          after: 'Seven tons from a cylinder you can hold in one hand. That is why a lift arm can raise a plow.',
        },
      },
      {
        check: {
          ask: 'You swap a 2 in cylinder for a 4 in cylinder on the same 1,500 psi system. How does the push change?',
          replies: ['It doubles', 'It quadruples', 'It stays the same', 'It halves'],
          right: 1,
          why: 'Area grows with the square of the diameter. Double the diameter and the area is four times larger: 3.14 in² becomes 12.57 in², so 4,712 lb becomes 18,850 lb.',
        },
      },
      { say: 'The price of a big cylinder is that it needs more oil to move the same distance. Force costs oil volume, and oil volume is flow from the pump.' },
      { say: 'Hydraulics also run the steering, the brakes on many tractors, and the remote valves that raise a loader or fold a planter. One pump, many jobs.' },
      {
        note: {
          prompt: 'Draw the power path of a tractor from the engine to the tires and the PTO, in your own labeled sketch or list.',
          example: 'Engine → transmission → rear axle → final drives → tires. Second path: engine → PTO shaft → implement. Third: engine → hydraulic pump → valve → cylinder.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, what hangs behind all this: the machines that till, plant and harvest.' },
    ],
    recap: [
      'Power goes from the engine through the transmission and axle to the wheels, and by a separate shaft to the PTO.',
      'Gears trade speed for pulling force; drawbar hp = pull in lb × mph ÷ 375.',
      'Hydraulic force = pressure × piston area, and area grows with the square of the diameter.',
      'A pulled implement shifts weight to the drive tires, giving them more grip.',
    ],
    words: [
      { term: 'PTO', means: 'power take-off: a rotating shaft at the rear that runs an implement, usually 540 or 1,000 rpm' },
      { term: 'drawbar', means: 'the tractor’s pulling bar, where it hitches to a towed tool' },
      { term: 'three-point hitch', means: 'two lower links and a top link that mount and lift an implement' },
      { term: 'wheel slip', means: 'the share of a wheel’s turning that is wasted because the tire spins on the soil' },
      { term: 'psi', means: 'pounds per square inch: the pressure of a hydraulic system' },
      { term: 'ballast', means: 'weight added to a tractor, like wheel weights, to give its tires more grip' },
    ],
    homework: {
      deed: 'Find a tractor’s PTO speeds, hitch category and hydraulic flow',
      how: "Pick a tractor on any maker's or dealer's site. Write down its PTO speeds, its three-point hitch category (1 to 4) and its hydraulic pump flow in gallons per minute and pressure in psi. Then compute the force of a 3 in bore cylinder at that pressure.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agen201-3',
    title: 'Tillage, planting and harvesting machines',
    minutes: 14,
    goals: [
      'Tell primary tillage from secondary tillage and no-till',
      'Explain what a planter row unit does, and find seed spacing',
      'Describe how a combine harvests, threshes and cleans grain',
    ],
    steps: [
      {
        say: 'Three jobs run a crop year: prepare the seedbed, plant the seed, harvest the grain. Each has its own family of machines.',
        board: {
          title: 'AGEN 201 · Lesson 3: Field machines',
          lines: [
            'Tillage: loosen and shape the soil',
            'Planting: one seed at a time, at the right depth',
            'Harvest: cut, thresh, separate, clean',
            'Capacity: acres per hour',
          ],
        },
      },
      { say: 'Tillage works the soil. Primary tillage is the deep, rough work: a moldboard plow flips a slice over, a chisel plow loosens without flipping.' },
      { say: 'Secondary tillage is the smoothing: a disk or field cultivator breaks clods and levels the bed. No-till skips both.' },
      { say: 'Tillage buries weeds and warms soil. It also costs fuel, hours, and soil loss to erosion. That is why no-till grew. It is a trade, not a rule.' },
      {
        say: 'Planting is where precision matters most. A planter drops each seed at the same depth and spacing, with a row unit for every row.',
        board: {
          title: 'A planter row unit',
          lines: [
            'Opener discs cut a V-shaped furrow',
            'Gauge wheels set the depth',
            'The seed meter picks up one seed at a time',
            'A tube drops the seed in the furrow',
            'Closing wheels cover it and press the soil',
          ],
        },
      },
      {
        lab: {
          title: 'Watching a planter drop seed',
          at: 0,
          intro: "Come to the demonstration table. Here's a cutaway planter row unit with a hand wheel that turns the seed meter. Turn it a few times.",
          steps: [
            {
              do: 'Turn the meter wheel slowly',
              see: 'A disc with small holes sweeps through the seed in the hopper. Each hole picks up one corn seed and carries it round to the drop point.',
            },
            {
              do: 'Watch the seed release',
              see: 'Each seed falls through the seed tube and lands in the trench, one after another, about evenly spaced on the paper strip below.',
            },
            {
              do: 'Spin the wheel much faster',
              ask: 'You spin it to simulate a much higher speed. What happens to the spacing on the strip?',
              replies: ['Seeds bounce and space unevenly', 'It stays perfectly even', 'Seeds stop dropping'],
              right: 0,
              why: 'Seeds bounce in the tube and skip or double at high speed. Precision planting is slower than you would think. Many planters now use vacuum or air systems to keep it even.',
            },
            {
              do: 'Set the depth wheels',
              see: 'You drop the gauge wheels a notch lower against the opener discs. The discs ride higher and the trench gets shallower. Corn is usually planted 1.5 to 2 inches deep, deeper in dry soil.',
            },
            {
              do: 'Check the closing wheels',
              ask: 'The closing wheels leave the furrow open with seed showing. What is the risk?',
              replies: ['Birds eat seed and it dries out', 'The seed grows faster', 'Nothing, the seed will cover itself'],
              right: 0,
              why: 'Seed needs contact with moist soil to take up water and germinate. Open furrow means exposed seed, poor germination and a gappy stand.',
            },
          ],
          record: 'In your own words: why do seed spacing and depth matter so much for yield?',
          after: 'That is why a farmer watches the planter monitor like a hawk on planting day.',
        },
      },
      {
        say: 'A target is a population, seeds per acre. From it you can find the gap between seeds in a row. It all comes from how many square inches an acre holds.',
        board: {
          title: 'Seed spacing',
          lines: [
            '1 acre = 43,560 ft² = 6,272,640 in²',
            'spacing (in) = 6,272,640 ÷ (row width in × seeds/acre)',
            'Corn 34,000 seeds/ac, 30 in rows: 6.15 in apart',
            'Soybeans 140,000 seeds/ac, 30 in: 1.49 in apart',
          ],
        },
      },
      {
        check: {
          ask: 'You want 36,000 corn seeds per acre in 30 in rows. About how far apart should seeds fall in the row?',
          replies: ['5.8 in', '6.9 in', '7.2 in', '4.6 in'],
          right: 0,
          why: '6,272,640 ÷ (30 × 36,000) = 6,272,640 ÷ 1,080,000 = 5.8 in. More seeds per acre means closer spacing.',
        },
      },
      {
        say: 'Now harvest. A combine does four jobs in one pass: it cuts the crop, threshes it, separates grain from straw, and cleans the grain.',
        board: {
          title: 'Inside a combine',
          lines: [
            'Header cuts the crop and feeds it in',
            'Threshing: cylinder or rotor and concave rub the grain out',
            'Separation: straw is shaken or spun away',
            'Cleaning: sieves and a fan blow the chaff out',
            'Clean grain climbs to the tank',
          ],
        },
      },
      { say: 'Threshing means loosening the grain from the head or cob. The crop is dragged between a spinning drum and a curved grate called a concave.' },
      { say: 'The cleaning shoe is sieves and a fan. Light chaff blows away, heavy grain falls through. Set the fan too high and you blow grain out the back.' },
      { say: 'Operators watch grain loss. Drive too fast, and the machine is overloaded: grain leaves with the straw. Speed is a trade against loss.' },
      {
        say: 'One more number you will use all the time: field capacity, acres per hour. The 8.25 is 43,560 square feet in an acre over 5,280 feet in a mile.',
        board: {
          title: 'Field capacity',
          lines: [
            'ac/hr = width (ft) × speed (mph) × efficiency ÷ 8.25',
            'Efficiency allows for turns, overlap and stops',
            '20 ft at 5 mph, 80%: 20 × 5 × 0.8 ÷ 8.25 = 9.7 ac/hr',
            '30 ft at 6 mph, 75%: 30 × 6 × 0.75 ÷ 8.25 = 16.4 ac/hr',
          ],
        },
      },
      {
        solve: {
          title: 'How fast can this tool cover ground?',
          prompt: 'A field cultivator is 24 ft wide and works at 6 mph with a field efficiency of 75 percent. How many acres per hour? Use width × speed × efficiency ÷ 8.25.',
          answer: 13.09,
          tolerance: 0.05,
          unit: 'acres per hour',
          hints: [
            'Write the efficiency as 0.75. Multiply 24 × 6 × 0.75.',
            '24 × 6 × 0.75 = 108. Divide by 8.25.',
          ],
          solution: '24 ft × 6 mph = 144. × 0.75 efficiency = 108. 108 ÷ 8.25 = 13.09 acres an hour.',
          after: 'At that pace, a 160-acre field is a bit over twelve hours of work. Capacity is how a farm plans its days.',
        },
      },
      {
        check: {
          ask: 'A combine operator speeds up to finish before rain, and soon the monitor shows more grain loss. What is the best explanation?',
          replies: ['The grain is drier at speed', 'The header cut it differently', 'Faster feeding overloads threshing and cleaning', 'Diesel power drops at speed'],
          right: 2,
          why: 'More crop per second overloads the cylinder, separator and sieves, so more grain leaves with the straw. The cure is to ease off until loss drops to an acceptable level.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, list the jobs of a combine in order, with one line on how each is done.',
          example: 'Cut at the header. Thresh between cylinder and concave. Separate straw from grain. Clean with sieves and fan. Carry clean grain to the tank.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the part nobody puts on a brochure: keeping all this running, safely, at a cost you can afford.' },
    ],
    recap: [
      'Primary tillage is deep and rough, secondary is smoothing, and no-till skips both and plants through residue.',
      'A planter row unit opens a furrow, meters one seed at a time, drops it and closes the furrow. Spacing = 6,272,640 ÷ (row width × seeds/acre).',
      'A combine cuts, threshes, separates and cleans. Going too fast raises grain loss.',
      'Field capacity in acres per hour = width × speed × efficiency ÷ 8.25.',
    ],
    words: [
      { term: 'tillage', means: 'working the soil with machines to prepare a seedbed' },
      { term: 'no-till', means: 'planting directly into last season’s residue without plowing' },
      { term: 'row unit', means: 'the set of parts that plants one row: openers, seed meter, tube and closing wheels' },
      { term: 'population', means: 'the number of seeds or plants per acre' },
      { term: 'concave', means: 'the curved grate under a combine’s threshing cylinder' },
      { term: 'field efficiency', means: 'the share of ideal work rate you actually get, after turns, overlap and stops' },
    ],
    homework: {
      deed: 'Plan the machine hours for a 160-acre field',
      how: "Pick a field size (160 acres works) and a tool. Look up the tool's working width and a realistic speed. Compute acres per hour with a field efficiency of about 75 to 85 percent, then hours for the whole field. Compare two tools and write which you would use and why.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agen201-4',
    title: 'Maintenance, safety and machine costs',
    minutes: 13,
    goals: [
      'Walk a daily pre-start check and name what each point protects',
      'List the rules that prevent the worst tractor accidents',
      'Estimate an hourly cost for owning and running a machine',
    ],
    steps: [
      {
        say: 'Ruth said it better than me: a breakdown in planting season costs a day you cannot buy back. Today is how to keep that from happening.',
        board: {
          title: 'AGEN 201 · Lesson 4: Keep it running',
          lines: [
            'Daily checks and service intervals',
            'Safety: rollovers, PTO, lockout',
            'Ownership costs and operating costs',
            'Cost per hour and per acre',
          ],
        },
      },
      { say: 'Maintenance is cheap, sometimes just ten minutes with a flashlight. A repair costs parts, labor, and the day the crop was waiting for you.' },
      {
        say: 'A walk-around before starting is the habit that earns its keep. Look and listen, then check fluids and tires, and grease the points that wear.',
        board: {
          title: 'The daily walk-around',
          lines: [
            'Engine oil and coolant level',
            'Fuel, and DEF if the engine uses it',
            'Hydraulic oil level and any wet spots',
            'Tires, bolts, guards and lights',
            'Grease fittings; air filter indicator',
          ],
        },
      },
      { say: 'Service intervals are in hours, not months, and they are in the operator’s manual. Oil and filter changes come around every few hundred hours.' },
      { say: 'Modern diesels often use diesel exhaust fluid, DEF, a urea solution that cleans the exhaust. Run out and the engine cuts its power. Keep it topped up.' },
      {
        lab: {
          title: 'Walking the engine with Ruth',
          at: 1,
          intro: 'Back to the engine frame. Ruth has set up three faults for you to find, the way a mechanic would, before anyone starts the engine.',
          steps: [
            {
              do: 'Pull the dipstick and wipe it',
              see: 'Dip, wipe, dip again. The oil mark sits at the bottom of the hatched area, and the oil is dark but clean. Ruth says it needs a top-up, not a change.',
            },
            {
              do: 'Check the air filter gauge',
              see: 'The restriction indicator is showing red. Ruth taps the housing: the paper element is caked with dust.',
            },
            {
              do: 'Decide what red means',
              ask: 'The air filter gauge is red. What do you do?',
              replies: ['Ignore it until the next oil change', 'Clean or replace the filter before running', 'Open the throttle to push through'],
              right: 1,
              why: 'A clogged filter starves the engine of air, so it runs rich, smokes and loses power. Dust that gets past a bad filter wears the cylinders. Fix it first.',
            },
            {
              do: 'Look under the engine',
              see: 'A damp patch glistens under the hydraulic hose fitting. Ruth wipes a finger across it: thin, amber oil.',
            },
            {
              do: 'Decide what to do about the leak',
              ask: 'What is the safe way to find and fix a small hydraulic leak?',
              replies: ['Run your hand along the hose while it is under pressure', 'Shut down, relieve the pressure, then inspect and tighten', 'Wrap a rag around it and keep working'],
              right: 1,
              why: 'Hydraulic oil at high pressure can pierce skin from a pinhole leak and cause a serious injury. Never use your hand to find one. Shut down and relieve the pressure first.',
            },
          ],
          record: 'In your own words: which of the three faults would you have missed, and what would it have cost?',
          after: 'Ruth walks every machine like that before it moves. That is the whole trick of keeping a shop quiet.',
        },
      },
      {
        say: 'Safety next. Tractor rollovers are among the leading causes of farm deaths. A tractor with a rollover bar and a seat belt makes them survivable.',
        board: {
          title: 'The rules that save lives',
          lines: [
            'Keep the ROPS up and the seat belt on',
            'Hitch only to the drawbar, never higher',
            'Never step over a turning PTO shaft; keep shields on',
            'Shut down and lock out before you service',
            'No riders. Slow down on slopes and turns',
          ],
        },
      },
      { say: 'Why only the drawbar? Hitched high, a stuck load pulls the front up and can flip the tractor backwards before you can react.' },
      { say: 'A spinning PTO shaft grabs loose clothes, hair and laces. It wraps faster than a person can pull away. That is why the shield stays on.' },
      {
        check: {
          ask: 'A chain is hooked to the axle housing to pull out a stump, and the tractor rears up. What was the mistake?',
          replies: ['The chain was too short', 'The chain pulled above the drawbar', 'The tires were too wide', 'The engine was too powerful'],
          right: 1,
          why: 'Pulling from a point above the drawbar raises the pull line and tips the tractor back over its rear wheels. Pull from the drawbar only, and keep the pull low and level.',
        },
      },
      {
        say: 'Now the money. A machine costs you whether it runs or not, and costs more when it does. Split costs in two: ownership and operating.',
        board: {
          title: 'Hourly machine cost',
          lines: [
            'Ownership (yearly): depreciation + interest + insurance/housing',
            'Depreciation = (price − trade-in value) ÷ years',
            'Interest = average value × rate; average = (price + trade) ÷ 2',
            'Operating (per hour): fuel + oil + repairs (+ labor)',
            'Hourly = yearly ownership ÷ hours per year + operating',
          ],
        },
      },
      {
        say: 'Example: $100,000 machine, worth $40,000 in ten years. Depreciation $6,000 a year. Interest, 5% on $70,000: $3,500. Housing and insurance: $1,000.',
      },
      { say: 'That is $10,500 a year. Used 300 hours: $35 an hour just to own it. Used 100 hours: $105 an hour. Hours are how an owner earns a machine back.' },
      {
        solve: {
          title: 'The cost of an hour in the tractor',
          prompt: 'A $150,000 tractor will be worth $60,000 in 10 years. Interest is 6% on average value. Insurance and housing are $1,500 a year. It runs 400 hours a year, burns 10 gal of $3.50 fuel and $9 of repairs per hour. Cost per hour?',
          answer: 86,
          tolerance: 0.5,
          unit: 'dollars per hour',
          hints: [
            'Depreciation = (150,000 − 60,000) ÷ 10 = 9,000. Average value is 105,000, so interest = 0.06 × 105,000.',
            'Yearly ownership = 9,000 + 6,300 + 1,500 = 16,800. ÷ 400 hours = 42 an hour. Operating = 35 fuel + 9 repairs.',
          ],
          solution: 'Depreciation 9,000 + interest 6,300 + housing 1,500 = 16,800 a year. ÷ 400 h = $42/h. Operating: 10 × 3.50 = $35 fuel + $9 repairs = $44/h. Total $86/h.',
          after: 'Add a driver and it is more. Now divide by acres an hour and you have a cost per acre.',
        },
      },
      {
        check: {
          ask: 'The tractor in that example works 200 hours a year instead of 400, same everything else. What happens to its hourly cost?',
          replies: ['It halves', 'It is unchanged', 'It rises, since ownership spreads over fewer hours', 'It drops, since it wears less'],
          right: 2,
          why: 'Ownership is $16,800 a year, so over 200 hours that is $84 an hour, not $42. Add $44 of operating cost and the hour costs $128. Unused machines are expensive.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a machine that works few hours a year cost so much for each hour it does run?',
          look: ['hours', 'ownership', 'depreciation', 'repairs', 'spread'],
          model: 'Ownership costs, like depreciation and interest, come every year whether the machine runs or not. If it works few hours, those costs are spread over little work, so each hour is expensive.',
        },
      },
      { pause: PAUSE },
      { say: 'Do the math before the purchase, not after. If you will not use the machine enough, rent one or hire the work done.' },
    ],
    recap: [
      'A ten-minute daily walk-around beats a repair. Service by hours, as the manual says.',
      'Keep the rollover bar up and the belt on, hitch only to the drawbar, keep PTO shields on, lock out before service.',
      'Ownership: depreciation + interest + insurance/housing. Operating: fuel, oil, repairs.',
      'Hourly cost = yearly ownership ÷ hours per year + operating cost per hour.',
    ],
    words: [
      { term: 'ROPS', means: 'rollover protective structure: the frame or cab that protects an operator if the tractor rolls over' },
      { term: 'lockout', means: 'shutting a machine off and removing the key so nobody can start it while you are working on it' },
      { term: 'depreciation', means: 'the value a machine loses over time, spread across its years of use' },
      { term: 'ownership cost', means: 'costs that come whether or not the machine runs: depreciation, interest, insurance, housing' },
      { term: 'operating cost', means: 'costs that come from running it: fuel, oil and repairs' },
      { term: 'DEF', means: 'diesel exhaust fluid: a urea solution that cleans the exhaust of modern diesels' },
    ],
    homework: {
      deed: 'Work out the hourly cost of a machine you could actually buy',
      how: "Find a real price for a used tractor or mower, and guess a trade-in value 10 years out. Use the lesson's ownership and operating formulas with 100, 300 and 500 hours a year. Write down the hourly cost at each, and the hours at which owning beats hiring the job done at $40 an hour.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agen201-5',
    title: 'Engine power and fuel use on real jobs',
    minutes: 12,
    goals: [
      'Read a spec sheet and tell engine, PTO and drawbar power apart',
      'Estimate the fuel an engine burns in an hour at a given load',
      'Turn fuel use into a fuel cost per acre',
    ],
    steps: [
      {
        say: 'Welcome back to the Shed. In unit one you learned how an engine works. Now you use it the way an owner does: how much power, and what does it burn?',
        board: {
          title: 'AGEN 201 · Lesson 5: Power and fuel',
          lines: [
            'Engine hp, PTO hp and drawbar hp are three different numbers',
            'Load: the share of full power the job is asking for',
            'Fuel per hour = hp × load × fuel per hp-hour',
            'Fuel cost per acre = fuel cost per hour ÷ acres per hour',
          ],
        },
      },
      { say: 'Start with a trap in every brochure. The big horsepower number is usually measured at the engine. Your implement never sees that number.' },
      { say: 'Some power goes to the transmission, the hydraulic pump, the cooling fan and the alternator. What is left at the PTO shaft is PTO horsepower.' },
      {
        say: 'Then the tires and the ground take another share. What is left at the hitch is drawbar horsepower, the number that pulls a plow or a disk.',
        board: {
          title: 'Three kinds of horsepower',
          lines: [
            'Engine hp: measured at the crankshaft, before the driveline',
            'PTO hp: what reaches the rear shaft, a bit lower',
            'Drawbar hp: what reaches the hitch, lower again',
            'On firm ground drawbar is often about 75–80% of PTO',
            'Soft or loose ground wastes more in slip',
          ],
        },
      },
      { say: 'Those percentages are rules of thumb, not promises. A maker’s tested numbers beat them. When you compare tractors, compare the same kind of hp.' },
      {
        check: {
          ask: 'A mower runs off the PTO. Which spec number tells you most about what it will get?',
          replies: ['Drawbar horsepower', 'Engine horsepower', 'PTO horsepower', 'Hitch weight in pounds'],
          right: 2,
          why: 'A PTO-driven tool is fed by the PTO shaft, so PTO horsepower is the number that matters. Engine hp overstates it, and drawbar hp is about pulling.',
        },
      },
      { say: 'Now fuel. A diesel engine burns fuel in proportion to the work it does. A rough measure is pounds of fuel per horsepower-hour: about 0.4 at full load.' },
      {
        say: 'Diesel fuel weighs close to seven pounds a gallon. Pounds per hour divided by seven gives gallons per hour. Load is the share of full power in use.',
        board: {
          title: 'Fuel per hour, worked',
          lines: [
            '200 hp engine at 60% load = 120 hp in use',
            '120 hp × 0.4 lb per hp-hour = 48 lb of fuel an hour',
            '48 lb ÷ 7 lb per gallon = 6.9 gallons an hour',
            'At $3.50 a gallon that is about $24 an hour',
          ],
        },
      },
      { say: 'Notice the load. Mowing a road ditch uses a fraction of the power that deep tillage does, so the same tractor can burn very different amounts.' },
      {
        solve: {
          title: 'Fuel burned in an hour',
          prompt: 'A 160 hp diesel tractor runs at 70 percent load. Fuel use is 0.4 lb per hp-hour, and diesel weighs 7 lb per gallon. How many gallons does it burn in one hour?',
          answer: 6.4,
          tolerance: 0.1,
          unit: 'gallons per hour',
          hints: [
            'First find the horsepower in use: 160 × 0.7.',
            '112 hp × 0.4 lb = 44.8 lb of fuel an hour. Now divide by 7 lb per gallon.',
          ],
          solution: '160 × 0.70 = 112 hp in use. 112 × 0.4 = 44.8 lb an hour. 44.8 ÷ 7 = 6.4 gallons an hour.',
          after: 'Good. Keep that 6.4 in mind; you will meet it again in a minute.',
        },
      },
      {
        say: 'Gallons an hour are interesting. Dollars per acre are useful. To get there, divide fuel cost per hour by the acres covered in that hour.',
        board: {
          title: 'Fuel cost per acre',
          lines: [
            'Fuel cost an hour = gallons an hour × price a gallon',
            'Acres an hour = width × mph × efficiency ÷ 8.25',
            'Cost per acre = cost an hour ÷ acres an hour',
            'Use it to compare two ways to do the same job',
          ],
        },
      },
      {
        check: {
          ask: 'A tractor burns $23 of fuel an hour and covers 8 acres an hour. What is the fuel cost per acre?',
          replies: ['$2.88', '$184', '$0.35', '$15'],
          right: 0,
          why: 'Cost per acre is dollars per hour divided by acres per hour: 23 ÷ 8 = $2.88. Multiplying gives $184, which is not a cost per acre.',
        },
      },
      {
        solve: {
          title: 'Fuel cost per acre',
          prompt: 'The tractor from the last problem burns 6.4 gallons an hour. Diesel costs $3.60 a gallon. The job covers 8 acres an hour. What is the fuel cost per acre?',
          answer: 2.88,
          tolerance: 0.02,
          unit: 'dollars per acre',
          hints: [
            'Fuel cost per hour is gallons per hour times price per gallon.',
            '6.4 × 3.60 = $23.04 an hour. Divide by 8 acres.',
          ],
          solution: '6.4 gal × $3.60 = $23.04 an hour. $23.04 ÷ 8 acres = $2.88 per acre.',
          after: 'Under three dollars an acre. Fuel is real money, but it is rarely the biggest cost of a pass. Repairs and labor usually outrun it.',
        },
      },
      {
        say: 'One more habit. Overloading hurts: an engine lugging below its torque peak wastes fuel and runs hot. Running far under load wastes fuel too.',
      },
      { say: 'The usual advice is to load the tractor well and shift up a gear while throttling back. Same speed, less engine noise, less fuel for the same work.' },
      {
        note: {
          prompt: 'Write down the three horsepower numbers in order, highest to lowest, and which one a mower and which one a plow cares about.',
          example: 'Engine, PTO, drawbar. A PTO mower cares about PTO; a plow about drawbar.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we follow power down the driveline with numbers: slip, drawbar horsepower and the force in a hydraulic cylinder.' },
    ],
    recap: [
      'Engine, PTO and drawbar horsepower are different numbers. Compare the same kind on both machines.',
      'Fuel per hour = horsepower in use × about 0.4 lb per hp-hour ÷ 7 lb per gallon.',
      'Horsepower in use is the engine rating times the load the job demands.',
      'Fuel cost per acre = fuel cost per hour ÷ acres per hour.',
    ],
    words: [
      { term: 'PTO horsepower', means: 'power that reaches the power take-off shaft, lower than the engine rating' },
      { term: 'drawbar horsepower', means: 'power available at the hitch for pulling' },
      { term: 'load', means: 'the share of an engine’s full power that the work is asking for' },
      { term: 'fuel per hp-hour', means: 'pounds of fuel an engine burns for each horsepower it delivers for an hour' },
      { term: 'rule of thumb', means: 'a handy estimate that is usually close, not an exact figure' },
    ],
    homework: {
      deed: 'Work out the fuel cost per acre for one real machine and job',
      how: "1. Pick a tractor or mower and find its rated horsepower on a maker's spec sheet (or use a 100 hp example).\n2. Pick a job and guess its load (a light job 40 percent, a heavy one 80).\n3. Use fuel per hour = hp × load × 0.4 ÷ 7 and today's diesel price from a local fuel site or the news.\n4. Guess acres an hour for the job. Divide fuel cost per hour by acres per hour.\n5. Save your four lines in a note or spreadsheet. Show the result: a fuel cost per acre.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agen201-6',
    title: 'Wheel slip, drawbar power and hydraulic force',
    minutes: 13,
    goals: [
      'Calculate wheel slip from the distance a tractor should and did travel',
      'Find drawbar horsepower from pull and speed',
      'Find the force a hydraulic cylinder pushes with',
    ],
    steps: [
      {
        say: 'Today is three skills a good operator and a good mechanic both use: measuring slip, working out drawbar power, and reading a hydraulic cylinder.',
        board: {
          title: 'AGEN 201 · Lesson 6: The numbers at the ground',
          lines: [
            'Slip % = (should-travel − did-travel) ÷ should-travel × 100',
            'Drawbar hp = pull (lb) × speed (mph) ÷ 375',
            'Force (lb) = pressure (psi) × piston area (in²)',
            'Piston area = π × radius², and radius is half the bore',
          ],
        },
      },
      { say: 'Slip first. Roll a tire on pavement and each turn moves it one circumference. In soil it pushes the dirt back a little, so it goes less far.' },
      { say: 'That lost distance is slip. A tractor needs some: with no slip there is no traction. But too much just burns fuel and polishes the tires.' },
      {
        say: 'Mark a tire, drive a measured stretch, and count turns. Then compare the distance the turns should have covered with the distance you really went.',
        board: {
          title: 'Slip, worked',
          lines: [
            'Tire circumference 18 ft; 10 turns should cover 180 ft',
            'You measured 165 ft on the ground',
            'Lost: 180 − 165 = 15 ft',
            'Slip = 15 ÷ 180 × 100 = 8.3%',
          ],
        },
      },
      { say: 'Typical working slip runs about 8 to 15 percent, depending on the soil. Much higher means too much load or too little weight on the drive wheels.' },
      { say: 'Very low slip is a clue too. It can mean the tractor carries more ballast than it needs, which costs fuel and packs the soil.' },
      {
        check: {
          ask: 'A tractor with 25 percent slip is pulling a tillage tool. Which fix is most likely to help?',
          replies: ['Run the engine at higher rpm', 'Add weight to the drive wheels or lighten the load', 'Inflate the tires to maximum', 'Switch to a higher gear'],
          right: 1,
          why: 'Slip that high means the tires cannot hold the pull. More weight on the drive wheels gives more grip, and a lighter load asks for less. Revs and a higher gear do not add grip.',
        },
      },
      {
        solve: {
          title: 'Wheel slip',
          prompt: 'A tire has a 20 ft circumference. It turns 10 times, which should cover 200 ft. You measure 184 ft on the ground. What is the slip, in percent?',
          answer: 8,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Find the distance lost: 200 − 184.',
            '16 ft lost. Divide by the distance it should have gone, 200, then multiply by 100.',
          ],
          solution: '200 − 184 = 16 ft lost. 16 ÷ 200 = 0.08, which is 8 percent.',
          after: 'Eight percent: right in the healthy range.',
        },
      },
      { say: 'Next, drawbar power. A drawbar meter, or a published test, gives the pull in pounds. Multiply by speed in miles per hour and divide by 375.' },
      {
        say: 'Why 375? One horsepower is 33,000 foot-pounds a minute. Convert miles per hour to feet a minute and the constant that falls out is 375.',
        board: {
          title: 'Where 375 comes from',
          lines: [
            '1 hp = 33,000 ft-lb a minute',
            '1 mph = 88 feet a minute',
            '33,000 ÷ 88 = 375 lb-mph per horsepower',
            'So hp = pull × mph ÷ 375',
          ],
        },
      },
      { say: 'Power at the drawbar is what pays for the work. Two tractors with the same engine rating can pull very differently if one wastes more in slip.' },
      {
        solve: {
          title: 'Drawbar horsepower',
          prompt: 'A tractor pulls a chisel plow with 7,500 lb of pull at 4.5 mph. What drawbar horsepower is it delivering? Use pull × mph ÷ 375.',
          answer: 90,
          tolerance: 0.5,
          unit: 'hp',
          hints: [
            'Multiply pull by speed: 7,500 × 4.5.',
            '7,500 × 4.5 = 33,750. Now divide by 375.',
          ],
          solution: '7,500 × 4.5 = 33,750. 33,750 ÷ 375 = 90 hp at the drawbar.',
          after: 'If this tractor’s PTO power were 115 hp, drawbar would be near 78 percent of it, right where a good one sits.',
        },
      },
      { say: 'Last, hydraulics. A cylinder’s push is pressure times piston area. The area is the face of the circle, so it grows with the square of the bore.' },
      {
        say: 'The mistake I see most is using the diameter in place of the radius. That makes the area four times too big. Always halve the bore first.',
        board: {
          title: 'Cylinder force, worked',
          lines: [
            'Bore (diameter) 3.5 in, so radius 1.75 in',
            'Area = π × 1.75² = 9.62 in²',
            'At 2,000 psi, force = 2,000 × 9.62 = 19,242 lb',
            'Rod side has less area: it pulls with less force than it pushes',
          ],
        },
      },
      {
        check: {
          ask: 'A cylinder with a 2 in bore is swapped for one with a 4 in bore, at the same pressure. What happens to the force?',
          replies: ['It doubles', 'It stays the same', 'It halves', 'It quadruples'],
          right: 3,
          why: 'Area grows with the square of the radius. Doubling the bore means four times the area, so four times the force at the same pressure. It is also why a big cylinder lifts a heavy tool.',
        },
      },
      {
        solve: {
          title: 'Lift cylinder force',
          prompt: 'A hydraulic cylinder has a 3.5 in bore and works at 2,000 psi. How many pounds of force can it push with? (Radius is half the bore.)',
          answer: 19242,
          tolerance: 60,
          unit: 'pounds',
          hints: [
            'Radius is 1.75 in. Area = π × 1.75 × 1.75.',
            'Area is about 9.62 in². Multiply by 2,000 psi.',
          ],
          solution: 'Radius = 3.5 ÷ 2 = 1.75 in. Area = 3.1416 × 1.75² = 9.62 in². Force = 2,000 × 9.62 = 19,242 lb.',
          after: 'That would lift a heavy mounted tool. Remember: hydraulic oil at this pressure can injure a person, so never feel for a leak with a hand.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a tractor need some wheel slip, and what does too much slip tell you?',
          look: ['traction', 'grip', 'weight', 'load', 'waste'],
          model: 'Some slip is how tires push against soil to make traction. Too much slip means the tires cannot hold the pull: the load is too heavy or too little weight is on the drive wheels. The extra slip wastes fuel and wears tires.',
        },
      },
      { pause: PAUSE },
      { say: 'Do these on paper once and they stick. Next time we take the same habit to the field: how many acres a machine covers, and how a planter is set.' },
    ],
    recap: [
      'Slip = (distance it should go − distance it went) ÷ the distance it should go × 100. About 8 to 15 percent is normal.',
      'Too much slip means too much load or too little weight on the drive wheels.',
      'Drawbar hp = pull in pounds × mph ÷ 375.',
      'Cylinder force = pressure × piston area, and area uses the radius, not the diameter.',
    ],
    words: [
      { term: 'slip', means: 'the share of a wheel’s travel lost because the tire pushes the soil backward' },
      { term: 'ballast', means: 'weight added to a tractor, such as wheel weights, to give the drive tires more grip' },
      { term: 'bore', means: 'the inside diameter of a hydraulic cylinder' },
      { term: 'psi', means: 'pounds per square inch, a measure of pressure' },
      { term: 'drawbar meter', means: 'an instrument that measures the pull at the tractor’s hitch' },
    ],
    homework: {
      deed: 'Measure the slip of a wheel on a bike, a cart or a lawn mower',
      how: "1. Use a bike you can pedal. The rear tire is the driven wheel, as on a tractor (a pushed wheel does not slip the same way).\n2. Put a chalk mark on a tire and measure its circumference with a tape.\n3. Roll or push it through 10 turns on the ground you want to test, and measure the distance covered.\n4. Compare with 10 times the circumference. Compute slip = (should − did) ÷ should × 100.\n5. Try pavement and then grass or loose soil. Write the two percentages and a sentence on the difference.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agen201-7',
    title: 'Field capacity and calibrating a planter',
    minutes: 13,
    goals: [
      'Find how many acres an hour a machine really covers',
      'Work out seed spacing for a target population',
      'Check a planter by counting seeds in a measured length of row',
    ],
    steps: [
      {
        say: 'A planter set wrong costs you the whole season. Today we do two jobs: how much ground a machine covers, and how to set and check a planter.',
        board: {
          title: 'AGEN 201 · Lesson 7: Capacity and calibration',
          lines: [
            'Acres/hour = width (ft) × mph × efficiency ÷ 8.25',
            'Seeds/acre = 43,560 ÷ (row ft × seed spacing ft)',
            'Check: count seeds in a measured length of row',
            'Do it before the field, not after',
          ],
        },
      },
      { say: 'Start with capacity. A machine that is 30 feet wide and drives 6 mph covers 180 feet-miles an hour, and 8.25 of those make an acre per hour.' },
      {
        say: 'That is the best case. Turning, filling the tank and waiting for a truck cost time. Field efficiency is the share left: often 70 to 85 percent.',
        board: {
          title: 'Field capacity, worked',
          lines: [
            '30 ft disk, 6 mph, 80% efficiency',
            '30 × 6 × 0.80 = 144',
            '144 ÷ 8.25 = 17.5 acres an hour',
            'Theoretical (100%): 30 × 6 ÷ 8.25 = 21.8 acres an hour',
          ],
        },
      },
      {
        check: {
          ask: 'A machine’s theoretical capacity is 20 acres an hour and its field efficiency is 75 percent. What is its effective capacity?',
          replies: ['26.7 acres an hour', '15 acres an hour', '5 acres an hour', '12 acres an hour'],
          right: 1,
          why: 'Effective capacity is theoretical times efficiency: 20 × 0.75 = 15 acres an hour. Dividing by 0.75 gives the wrong direction, 26.7.',
        },
      },
      {
        solve: {
          title: 'Planter acres an hour',
          prompt: 'A 24-row planter has rows 30 inches apart, so it is 60 ft wide. It runs 5 mph at 75 percent field efficiency. How many acres an hour does it plant? Use width × mph × efficiency ÷ 8.25.',
          answer: 27.3,
          tolerance: 0.2,
          unit: 'acres per hour',
          hints: [
            'Multiply the width, speed and efficiency: 60 × 5 × 0.75.',
            '60 × 5 × 0.75 = 225. Divide by 8.25.',
          ],
          solution: '60 × 5 = 300; × 0.75 = 225. 225 ÷ 8.25 = 27.3 acres an hour.',
          after: 'At 27 acres an hour, 480 acres is a bit under 18 hours of planting: two good days.',
        },
      },
      { say: 'Plan with the effective number, not the theoretical one. Promise a deadline from the ideal figure and the weather will make a liar of you.' },
      { say: 'Now the setting. A target population is seeds per acre. The planter makes it by how far apart seeds fall in a row.' },
      {
        say: 'An acre has 43,560 square feet. Divide by the row spacing in feet times the target seeds, and you have the spacing in feet. Times 12 is inches.',
        board: {
          title: 'Seed spacing, worked',
          lines: [
            '30 in rows = 2.5 ft. Target 34,000 seeds an acre',
            'Spacing = 43,560 ÷ (2.5 × 34,000) = 0.512 ft',
            '0.512 ft × 12 = 6.15 inches between seeds',
            'Wider spacing means fewer seeds an acre',
          ],
        },
      },
      {
        say: 'You can run it the other way too. If you know the spacing, you can find the population, and check it against what the seed company recommends.',
        board: {
          title: 'Population from spacing',
          lines: [
            'Seeds an acre = 43,560 ÷ (row ft × spacing ft)',
            '30 in rows (2.5 ft), spacing 6 in (0.5 ft)',
            '43,560 ÷ (2.5 × 0.5) = 34,848 seeds an acre',
            'Check it matches the target before you plant',
          ],
        },
      },
      {
        solve: {
          title: 'Seed spacing for a target',
          prompt: 'Rows are 30 in (2.5 ft) apart and you want 34,000 seeds an acre. How many inches apart should the seeds fall? Use 43,560 ÷ (row ft × seeds an acre) for feet, then times 12.',
          answer: 6.15,
          tolerance: 0.05,
          unit: 'inches',
          hints: [
            'Row spacing in feet is 2.5. Multiply 2.5 × 34,000.',
            '2.5 × 34,000 = 85,000. 43,560 ÷ 85,000 = 0.512 ft. Now × 12.',
          ],
          solution: '2.5 × 34,000 = 85,000. 43,560 ÷ 85,000 = 0.5124 ft. × 12 = 6.15 in.',
          after: 'About 6 and a sixth inches. That is the number you will test in the field.',
        },
      },
      { say: 'Calibrating means testing. Do not trust the chart in the manual alone. Seed size, speed and wear change what really falls.' },
      { say: 'Speed matters most. A disc built to drop one seed per cell at 5 mph will skip and double if you push it to 8. Test at the speed you will drive.' },
      {
        lab: {
          title: 'Checking a planter row unit',
          at: 0,
          intro: 'Come to the demonstration table. A planter row unit is set up over a strip of sticky tape, the way you check one before planting.',
          steps: [
            {
              do: 'Measure out 10 feet of tape',
              see: 'You mark 10 feet along the tape under the row unit. At 6.5 inch spacing that should hold about 18 seeds.',
            },
            {
              do: 'Run the unit across the tape',
              see: 'The seed disc turns and drops seeds onto the tape. Some are close together, a gap or two shows, and one cell is empty.',
            },
            {
              do: 'Count the seeds on the tape',
              ask: 'You count 18 seeds on 10 feet, set for 6.5 inch spacing. What do you conclude?',
              replies: ['It is close to the target, so the setting looks right', 'The planter is empty', 'Spacing is far too wide', 'Spacing is far too tight'],
              right: 0,
              why: '120 inches ÷ 6.5 inches is about 18.5 seeds. A count of 18 is on target. Check more than one 10-foot stretch before you trust it.',
            },
            {
              do: 'Look at the gaps and doubles',
              ask: 'What does a pattern of many doubles and skips mostly suggest?',
              replies: ['A worn or dirty seed disc, or the wrong speed', 'The ground is too flat', 'The planter is too wide', 'Seed was bought too cheaply'],
              right: 0,
              why: 'Good spacing needs one seed per cell at a speed the disc can handle. Doubles and skips point to a worn or dirty disc, the wrong disc for the seed, or driving too fast.',
            },
            {
              do: 'Record your check',
              see: 'Ruth writes the date, the row, the count and the speed in a log beside the planter. Next season she will compare.',
            },
          ],
          record: 'In your own words: why do you test a planter on tape or ground before you plant a whole field?',
          after: 'Ten minutes with tape can save a season. That is the whole job.',
        },
      },
      { say: 'Depth is the other half of planting. Corn is commonly put about one and a half to two inches deep. Too shallow dries out; too deep emerges late.' },
      { say: 'Write the result down. Your check log, with the date, the row, the count and the speed, lets you spot a unit wearing out before it costs a crop.' },
      {
        check: {
          ask: 'Your test shows 12 seeds in 10 feet where the target is 18. What is the likely cost if you plant the field like that?',
          replies: ['Nothing: fewer seeds always yield more', 'A thin stand that may leave yield on the table', 'The planter will break', 'The seed will not grow'],
          right: 1,
          why: 'A population a third too low leaves gaps in the stand. Each missing plant is yield you paid land, fertilizer and time for but do not get.',
        },
      },
      {
        note: {
          prompt: 'Write down the planter calibration steps you would follow before planting, in order.',
          example: 'Pick the disc for the seed, set the spacing, run it over tape, count 10 feet, adjust, count again, log it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time a machine breaks, and we find out why. Diagnosis is a method, and a method you can learn.' },
    ],
    recap: [
      'Acres an hour = width in feet × mph × efficiency ÷ 8.25. Real efficiency is often 70 to 85 percent.',
      'Seed spacing in feet = 43,560 ÷ (row spacing in feet × target seeds an acre).',
      'Check the planter by counting seeds in 10 feet before the field, and write it down.',
      'Doubles and skips point to a worn disc, the wrong disc or too much speed.',
    ],
    words: [
      { term: 'field efficiency', means: 'the share of ideal capacity a machine achieves once turns, stops and filling are counted' },
      { term: 'effective capacity', means: 'acres per hour a machine really covers after losses' },
      { term: 'population', means: 'the number of plants or seeds per acre' },
      { term: 'seed disc', means: 'the plate in a planter that picks up one seed per hole and drops it' },
      { term: 'calibration', means: 'testing and adjusting a machine so it applies the amount you want' },
    ],
    homework: {
      deed: 'Do a seed-spacing check on a garden row or a paper model',
      how: "1. Choose a seed packet (any vegetable or flower) and read its recommended spacing.\n2. Measure 10 feet of string or tape and lay it out in a garden or yard, or on a long table.\n3. Place seeds, or dried beans standing in for them, at that spacing by eye.\n4. Count what you placed. Compute what you should have: 120 inches ÷ spacing in inches.\n5. Write both numbers and what you would adjust. Photograph the row.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agen201-8',
    title: 'Diagnosing a machine: from symptom to cause',
    minutes: 13,
    goals: [
      'Follow a simple method from symptom to cause',
      'Read exhaust smoke and a rise in fuel use as clues',
      'Keep a baseline so you can tell when something has changed',
    ],
    steps: [
      {
        say: 'Ruth can tell you what is wrong with an engine from across the shed. It looks like magic. It is a method, and today you learn it.',
        board: {
          title: 'AGEN 201 · Lesson 8: Diagnosis',
          lines: [
            '1. Hear and see the symptom; ask what changed',
            '2. Check the cheap and easy things first',
            '3. Change one thing at a time',
            '4. Write down what you found and did',
          ],
        },
      },
      { say: 'Step one is to ask the person who drove it. When did it start? Under load or idle? After fuel, rain, a new filter? The answer often points at it.' },
      { say: 'Step two is to check the cheap and easy things first. Is there fuel? Is the filter clean? Is the oil right? Many big problems are small ones.' },
      {
        say: 'An engine needs three things to run: air, fuel and compression, and for a diesel enough heat of compression. Sort your symptom into one of them.',
        board: {
          title: 'What a diesel needs',
          lines: [
            'Air: clean filter, no leaks in the intake',
            'Fuel: clean tank, filter, lines, injectors, no air in lines',
            'Compression: sealed cylinders, good valves and rings',
            'Heat: glow plugs or block heater in the cold',
          ],
        },
      },
      {
        check: {
          ask: 'A diesel will not start on a freezing morning. It turns over fine but never lights. What is the cheapest thing to check first?',
          replies: ['Rebuild the injectors', 'Replace the pistons', 'Fuel and cold-start aids such as glow plugs or a block heater', 'Reset the hydraulic valve'],
          right: 2,
          why: 'A cold diesel needs clean, flowing fuel and enough heat. Waxed fuel, a weak glow plug or no block heater are far likelier and cheaper than an engine rebuild.',
        },
      },
      { say: 'Hydraulics follow the same method. A slow lift is often low oil or a plugged filter long before it is a worn pump. Check the cheap things first.' },
      { say: 'Exhaust smoke is a clue, not a verdict. White smoke often means fuel not burning, as in a cold start. Black means too much fuel or not enough air.' },
      {
        say: 'Blue smoke means oil is burning. Black smoke on a loaded tractor often traces to a clogged air filter. Check it before you blame the injectors.',
        board: {
          title: 'Reading the smoke',
          lines: [
            'White: fuel not burning (cold, low heat, water)',
            'Black: too rich: clogged air filter, overload, injectors',
            'Blue: oil burning: worn rings or seals',
            'Clear or faint gray is normal once warm',
          ],
        },
      },
      {
        lab: {
          title: 'Diagnosing a rough-running engine',
          at: 1,
          intro: 'Back to the engine frame. Ruth has a rough-running engine with a complaint on the work order: black smoke and low power under load.',
          steps: [
            {
              do: 'Read the work order and ask the operator',
              see: 'It started a week ago while disking in dusty ground. Power is down, there is black smoke on the hills, and fuel use looks higher.',
            },
            {
              do: 'Check the air filter gauge',
              see: 'The restriction indicator is red. Ruth opens the housing: the paper element is packed with dust and one seam is torn.',
            },
            {
              do: 'Decide the likely cause',
              ask: 'Black smoke and low power in dust, plus a red gauge. What is the most likely cause?',
              replies: ['Burning oil from worn rings', 'A clogged and damaged air filter starving the engine of air', 'Water in the fuel tank', 'A cracked hydraulic hose'],
              right: 1,
              why: 'A blocked filter gives too little air for the fuel, so the engine runs rich and smokes black. The tear also lets dust in, which wears the engine. Replace the element and check the seal.',
            },
            {
              do: 'Replace the element and run it',
              see: 'With a new element the gauge goes green. Under load the smoke clears and the engine pulls cleanly.',
            },
            {
              do: 'Write the repair order line',
              ask: 'Which line best records what you found and did?',
              replies: ['Fixed engine.', 'Smoke and low power; torn filter; new element, load test.', 'Changed some parts.', 'Runs better now, maybe the injectors.'],
              right: 1,
              why: 'A good record names the complaint, the cause and the correction, and the test. The next mechanic can trust it, and a customer can see what they paid for.',
            },
          ],
          record: 'In your own words: which check solved it, and what would you have wasted if you had skipped it?',
          after: 'A ten-dollar element, found in ten minutes. A great many repairs look exactly like that.',
        },
      },
      { say: 'Smell and touch help too, with care. A burnt smell, a hot bearing or a damp hose each point somewhere. Never touch a hot part or a hydraulic leak.' },
      { say: 'Step three is the hard one: change one thing at a time. If you change three parts at once and it runs, you do not know which fixed it.' },
      { say: 'Step four is to write it down. Hours, fuel burned and symptoms, kept over time, are your baseline. A change from it shows trouble early.' },
      {
        say: 'A baseline is a few numbers. Hours on the meter, fuel added, and a note on how the machine felt. A page in a notebook is enough to start.',
        board: {
          title: 'A simple machine log',
          lines: [
            'Date and hour-meter reading',
            'Job done and fuel added (gallons)',
            'Gallons an hour = fuel added ÷ hours run',
            'Anything odd: noise, smoke, slow lift, smell',
          ],
        },
      },
      {
        check: {
          ask: 'A tractor loses lift power only after it warms up. You change the hydraulic filter and the oil together and it works. What did you learn?',
          replies: ['The filter was the cause', 'The oil was the cause', 'Only that one of the two, or both, was the cause', 'Nothing was wrong'],
          right: 2,
          why: 'Changing two things at once fixed it but hid which one mattered. Change one, test, then change the next so you learn the real cause.',
        },
      },
      {
        solve: {
          title: 'Spotting a rise in fuel use',
          prompt: 'This tractor normally burns 6.4 gallons an hour on a job. Today it used 39 gallons in 5 hours on the same job. By what percent is its fuel use above normal? Round to the nearest whole percent.',
          answer: 22,
          tolerance: 1,
          unit: 'percent',
          hints: [
            'Fuel per hour today is 39 ÷ 5.',
            '7.8 gallons an hour. Take the difference, 7.8 − 6.4, and divide by 6.4.',
          ],
          solution: '39 ÷ 5 = 7.8 gal an hour. 7.8 − 6.4 = 1.4. 1.4 ÷ 6.4 = 0.219, which is about 22 percent.',
          after: 'Twenty-two percent more is a clue worth chasing, maybe a clogged filter, a leak, or the engine lugging.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check the cheap and easy things first, and why change only one thing at a time?',
          look: ['cheap', 'simple', 'cause', 'one', 'know'],
          model: 'Cheap, easy checks like filters, fuel and oil fix a lot of problems and cost little to rule out. Changing one thing at a time tells you which change fixed it, so you learn the real cause and do not waste parts.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit three takes you onto the job. You will meet real work orders, quotes and service records, as the people paid to do this write them.' },
    ],
    recap: [
      'Method: hear the symptom, check the cheap and easy things first, change one thing at a time, write it down.',
      'An engine needs air, fuel and compression, and heat for a diesel. Sort the symptom into one.',
      'White, black and blue smoke point in different directions; black often means a clogged air filter.',
      'A baseline of fuel use and hours shows trouble early. Record complaint, cause and correction.',
    ],
    words: [
      { term: 'symptom', means: 'what you see, hear or feel that tells you something is wrong' },
      { term: 'baseline', means: 'the normal record of a machine’s fuel use, hours and behavior' },
      { term: 'glow plug', means: 'a heater that warms the cylinder of a cold diesel so it can light' },
      { term: 'restriction indicator', means: 'a gauge that shows when an air filter is too clogged' },
      { term: 'work order', means: 'the written record of a repair: the complaint, the cause and what was done' },
    ],
    homework: {
      deed: 'Diagnose a small problem on your own appliance or tool with the method',
      how: "1. Pick a small problem on something of yours that is safe to look at: a bike, a lawn mower (engine off and cold, key out), a vacuum, a fan.\n2. Write the symptom and when it began.\n3. List three cheap, easy things to check first and check them (unplugged, cold, stopped).\n4. Change only one thing and test. Write what happened.\n5. Finish with a note in three lines: complaint, cause, correction. If it is beyond you, say so and who you would call.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agen201-9',
    title: 'The pre-season inspection and the service record',
    minutes: 13,
    goals: [
      'Use an operator’s manual and a service log to find what is due',
      'Walk a machine through a pre-season inspection in order',
      'Report what you found to a manager in a short handoff',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Our first case: it is March, and the farm manager, Dana, has three tractors that must be ready for planting.',
        board: {
          title: 'AGEN 201 · Lesson 9: Pre-season inspection',
          lines: [
            'The operator’s manual says what is due and when',
            'The service log says what was done and when',
            'Hour meter now − last service = hours since',
            'Report: what is done, what is due, what needs a part',
          ],
        },
      },
      { say: 'Dana does not want a speech. She wants to know which machines can go to the field tomorrow, and what the others still need.' },
      { say: 'You start with paper, not wrenches. Every machine has an operator’s manual, and in it a service table that says what to do at which hours.' },
      {
        say: 'The numbers vary by model, so the manual is the authority. These are typical intervals; read your own machine’s table before you trust them.',
        board: {
          title: 'A typical service table (check yours)',
          lines: [
            'Every 10 hours or daily: walk-around, grease points',
            'Every 250 hours: engine oil and filter',
            'Every 500 hours: hydraulic and fuel filters',
            'Every 1,000–2,000 hours: coolant, hydraulic oil, valve check',
          ],
        },
      },
      { say: 'Next is the service log: a notebook, a card in the cab, or a Google Sheets file. Each line has a date, an hour reading, and what was done.' },
      { say: 'A log also protects the farm. A dealer asks for service records when a warranty claim comes in, and a buyer pays more for a machine that has them.' },
      { say: 'Without a log you are guessing. With one, the hour meter on the dash tells you in ten seconds what is due and what is overdue.' },
      {
        check: {
          ask: 'A tractor’s hour meter reads 2,010. Its log shows an oil change at 1,700, and the interval is 250 hours. What is the status?',
          replies: ['Due in 40 hours', 'Not due until 2,200', 'It is current', 'Overdue by 60 hours'],
          right: 3,
          why: 'The change was due at 1,700 + 250 = 1,950. The meter now reads 2,010, so it is 60 hours overdue. Subtracting the other way gives a wrong picture.',
        },
      },
      {
        solve: {
          title: 'How many hours until the next service?',
          prompt: 'A tractor’s meter reads 1,930 hours. Its last oil change was at 1,700 and the interval is 250 hours. How many hours are left before the oil change is due?',
          answer: 20,
          unit: 'hours',
          hints: [
            'Find when it is due: 1,700 + 250.',
            'Due at 1,950. The meter reads 1,930, so subtract.',
          ],
          solution: 'Due at 1,700 + 250 = 1,950 hours. 1,950 − 1,930 = 20 hours left.',
          after: 'Twenty hours is about three days of work. Better to do it before planting than in the middle of it.',
        },
      },
      {
        lab: {
          title: 'The pre-season inspection',
          at: 1,
          intro: 'Come to the engine frame. Ruth has a work tractor tagged for spring, with its log clipped to the frame. We will inspect it the way Dana expects.',
          steps: [
            {
              do: 'Read the hour meter against the log',
              see: 'The meter reads 2,010. The log shows oil and filter at 1,700, hydraulic filter at 1,520, and no entry for the air filter.',
            },
            {
              do: 'Decide what the oil needs',
              ask: 'The oil interval is 250 hours. What do you write on the list?',
              replies: ['Nothing, it is current', 'Change oil and filter now; overdue by 60 hours', 'Top up only', 'Wait until 2,200'],
              right: 1,
              why: 'It was due at 1,950, so it is 60 hours past. Oil and filter go on the list for now, before the machine works hard.',
            },
            {
              do: 'Check coolant and belts',
              see: 'A coolant tester shows protection to about minus 34 degrees Fahrenheit, which is fine. The belt is cracked on its inside face.',
            },
            {
              do: 'Decide about the belt',
              ask: 'The belt is cracked. What is the right call?',
              replies: ['Replace it before the season', 'Ignore it until it breaks', 'Spray it with belt dressing', 'Tighten it harder'],
              right: 0,
              why: 'A cracked belt will fail under load, probably in the field and at the worst time. Replacing it is cheap next to a breakdown in planting season.',
            },
            {
              do: 'Inspect tires and hoses, engine off',
              see: 'The tires are sound at the correct pressure. A hydraulic hose near the loader shows a rubbed patch where it contacts the frame. Ruth ties a rag round it and flags it for a new hose.',
            },
          ],
          record: 'In your own words: which find would have cost the most if the machine had gone to the field as it was?',
          after: 'Four items found in twenty minutes, all fixable in the shop. That is the point of an inspection.',
        },
      },
      { say: 'You do not need a running engine to find most of this, so the machine stays cold, the key stays out, and nothing can surprise you.' },
      { say: 'Always inspect with the engine off. Beyond that, write each find as one line: what, where, and what it needs. A part number saves a phone call.' },
      {
        say: 'A line like this can be handed to a parts counter or a mechanic without another word. Specific beats vague every time.',
        board: {
          title: 'A find, written as one line',
          lines: [
            'Vague: belt looks bad',
            'Specific: alternator belt, inside face cracked, replace',
            'Vague: leak somewhere',
            'Specific: loader hose rubbing frame, left side, new hose',
          ],
        },
      },
      {
        say: 'Now the handoff. Dana reads on her phone between jobs. Lead with the answer, then list the work. Keep it short and put dates on it.',
        board: {
          title: 'A short handoff note',
          lines: [
            'Hi Dana: Tractor 2 can run after one service.',
            'Done: greased, checked tires, coolant OK.',
            'Needs: oil and filter (60 h overdue), belt, one hose.',
            'Parts ordered Monday; ready Thursday.',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for a manager who reads on her phone?',
          replies: ['I looked at the tractors and many things came up.', 'Tractor 2 can run once its oil, belt and hose are done by Thursday.', 'See the attached notes for everything.', 'The hose was rubbed and the belt was cracked and the oil was due.'],
          right: 1,
          why: 'It gives the answer and the date first. A manager can act on it at once, and the detail follows below.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you ask first about any machine before touching it: what the meter says, what the log says, and what the manual says.',
          example: 'Meter now? Last service per the log? Next due per the manual?',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: a customer with a broken tractor and a work order to write.' },
    ],
    recap: [
      'The operator’s manual says what is due and when. The service log says what was done. The hour meter connects them.',
      'Hours overdue = meter now minus (last service plus the interval).',
      'Inspect with the engine off, the key out and the machine cold, and write each find as one line.',
      'A handoff leads with the answer: which machines can go, and what the others need and by when.',
    ],
    words: [
      { term: 'service interval', means: 'the number of hours or miles between a machine’s routine services' },
      { term: 'service log', means: 'the record of every service done to a machine, with dates and hour readings' },
      { term: 'hour meter', means: 'the gauge that counts the hours an engine has run' },
      { term: 'overdue', means: 'past the hour reading when a service was due' },
      { term: 'handoff', means: 'a short report that tells the next person what was done and what is left' },
    ],
    homework: {
      deed: 'Build a service log for a real machine and list what is due',
      how: "1. Pick a machine you can read about: a family car, a lawn mower, a bike, or a tractor model from a maker's website.\n2. Find its owner's manual (many makers post a free PDF) and copy its service table: five intervals and tasks.\n3. Make a log in a notebook or spreadsheet with columns: date, meter reading, task, notes.\n4. Enter one real or example service and work out what is due next and when.\n5. Write a three-line handoff note to a made-up manager. Save the log and the note.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agen201-10',
    title: 'The dealer service counter: work orders and quotes',
    minutes: 13,
    goals: [
      'Write a work order as complaint, cause and correction',
      'Build a repair quote from parts, labor and supplies',
      'Explain a repair to a customer in plain, honest words',
    ],
    steps: [
      {
        say: 'Our second case is a dealer’s service counter. A customer, Mr. Alvarez, drops off a tractor whose three-point hitch will not lift a full load.',
        board: {
          title: 'AGEN 201 · Lesson 10: The service counter',
          lines: [
            'Work order: complaint, cause, correction',
            'Quote: parts + labor + supplies',
            'Get the customer’s approval before the work',
            'Tell the customer in plain words',
          ],
        },
      },
      { say: 'This is where my years in the service department come in. A good counter person writes the order well, because everyone downstream works from it.' },
      { say: 'The complaint is what the customer says, in his words and without your theory. “Hitch will not lift the disk fully; slow to rise.”' },
      { say: 'The cause is what you find after you check. It needs a test behind it, not a guess. A pressure gauge on the lift circuit beats a hunch.' },
      {
        say: 'The correction is what you did to fix it, and the test that proved it. These three lines are the heart of the record.',
        board: {
          title: 'A work order, written well',
          lines: [
            'Complaint: hitch slow to lift, will not raise disk fully',
            'Cause: lift pump low on pressure; filter plugged',
            'Correction: new filter, oil and pump seals; pump tested at spec',
            'Tested: lifted the disk to full height in 4 seconds',
          ],
        },
      },
      {
        check: {
          ask: 'A work order line reads: “Cause: probably the pump.” What is wrong with it?',
          replies: ['It is too short', 'It names no part', 'It states a guess with no test behind it', 'It is in plain words'],
          right: 2,
          why: 'A cause should rest on something you measured or saw. A guess in the record can send the customer’s money on the wrong part.',
        },
      },
      { say: 'Now the quote. Most dealers price a repair from three lines: the parts, the labor, and a small charge for shop supplies.' },
      {
        say: 'Labor is the hours times the shop’s hourly rate. Shops use a guide called flat rate, which sets standard hours for each job, or they bill actual time.',
        board: {
          title: 'Building a quote',
          lines: [
            'Parts: $412.50 (pump seals, filter, oil)',
            'Labor: 3.5 hours × $120 = $420.00',
            'Shop supplies: 5% of labor = $21.00',
            'Total: $412.50 + $420.00 + $21.00 = $853.50',
          ],
        },
      },
      {
        solve: {
          title: 'The repair quote',
          prompt: 'Parts come to $286.40. Labor is 2.5 hours at $115 an hour. Shop supplies are charged at 5 percent of the labor. What is the total quote?',
          answer: 588.28,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'Labor = 2.5 × 115. Supplies = 5 percent of that.',
            'Labor is $287.50, supplies $14.375. Add parts, labor and supplies.',
          ],
          solution: 'Labor 2.5 × 115 = $287.50. Supplies 0.05 × 287.50 = $14.38. Total 286.40 + 287.50 + 14.38 = $588.28.',
          after: 'Total $588.28. Check the arithmetic twice: a customer will check yours.',
        },
      },
      {
        say: 'Next the rules that keep a counter honest. Get the customer’s approval before work starts, and call again if the price will go up.',
        board: {
          title: 'An honest counter',
          lines: [
            'Approval before work starts',
            'A new problem means a new call and a new price',
            'Check warranty terms before charging',
            'Explain it plainly; keep old parts if asked',
          ],
        },
      },
      { say: 'If you find a second problem, you stop and ask. You never fix something extra and send the bill afterward. That is how customers are lost.' },
      {
        check: {
          ask: 'Mid-repair you find a worn seal that will add about $300 to a quote the customer approved. What is the first thing you do?',
          replies: ['Fix it quietly and add it to the bill', 'Stop and call the customer with the new price before continuing', 'Leave it out and say nothing', 'Cancel the whole job'],
          right: 1,
          why: 'The customer approved one price. A change in the price needs a fresh yes, or you are billing for work he never agreed to.',
        },
      },
      { say: 'Be honest about warranty too. If a part is under warranty, check the terms before you charge. If it is not, say so plainly and show why.' },
      { say: 'Last, you explain it to the customer without jargon. Say what was wrong, what you did, what it costs and what to watch for next.' },
      {
        code: {
          title: 'Explain the repair to Mr. Alvarez',
          kind: 'write',
          prompt: 'Write a short message to Mr. Alvarez: the hitch was slow because a plugged filter and low oil starved the lift pump. The repair costs $853.50. Say what you found and what you did, give the price, and ask for his approval.',
          starter: 'Your tractor is fixed.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Says what was wrong with the hydraulics or the hitch', uses: 'hydraulic|hitch|lift|pump|filter', flags: 'i' },
            { name: 'Gives the price with a dollar sign', uses: '\\$\\s?\\d' },
            { name: 'Asks for his approval or his okay', uses: 'approv|okay|\\bOK\\b|go ahead|permission|authoriz', flags: 'i' },
            { name: 'Is at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with what you found in plain words: a plugged filter and low oil.',
            'Then what you will do, the total of $853.50, and a question asking if he approves.',
          ],
          solution: 'Hello Mr. Alvarez. Your tractor’s hitch was slow to lift because a plugged filter and low oil were starving the lift pump. It is not a worn pump. We will replace the filter, the oil and the pump seals, then test the lift under load. The total is $853.50. Do you approve the repair so we can start today?',
          review: 'Plain words, no jargon; what was wrong, what will be done, the price, and a clear question asking for approval.',
          after: 'Plain, specific and ready for a yes or a no. That is what a customer wants.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write the cause only after a test, and why do you ask before any extra work?',
          look: ['test', 'guess', 'approve', 'price', 'trust'],
          model: 'A cause backed by a test points the money at the real problem; a guess can waste it. Asking before extra work means the customer agreed to every dollar, which is honest and keeps his trust.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, safety on the job: the checks that keep people from becoming the story.' },
    ],
    recap: [
      'A work order has three parts: complaint (customer’s words), cause (found by a test), correction (what was done, and the proof).',
      'A quote is parts + labor (hours × rate) + shop supplies. Check the arithmetic twice.',
      'Get approval before work, and call again before any change in price.',
      'Explain the repair in plain words: what was wrong, what you did, what it costs.',
    ],
    words: [
      { term: 'work order', means: 'the written record of a repair job: complaint, cause and correction' },
      { term: 'quote', means: 'a price given before the work, built from parts, labor and supplies' },
      { term: 'flat rate', means: 'a guide that sets standard hours for each job, used to price labor' },
      { term: 'shop supplies', means: 'a small charge for rags, cleaners and other small items used on a job' },
      { term: 'warranty', means: 'the maker’s promise to fix certain failures, within stated terms' },
    ],
    homework: {
      deed: 'Write a work order and quote for a small repair of your own',
      how: "1. Pick a real small repair: a flat bike tire, a loose door hinge, a wobbly chair.\n2. Write a work order with complaint, cause and correction, including how you tested it.\n3. Look up two real part prices from a store's website. Pick a labor rate of your own and a time in hours.\n4. Compute a quote: parts + labor + 5 percent of labor.\n5. Write the plain-words message to the owner (you or a friend), asking for approval. Save all of it.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agen201-11',
    title: 'Hazard check: working safely around farm machines',
    minutes: 13,
    goals: [
      'Write a short job hazard check for a machine task',
      'Lock out a machine and release stored energy before service',
      'Plan safe road travel with a tractor and an implement',
    ],
    steps: [
      {
        say: 'Third case: a new hire, Sam, is told to clear a plugged mower and then to move the tractor down the road to another field. Both can hurt him.',
        board: {
          title: 'AGEN 201 · Lesson 11: Hazard check',
          lines: [
            'Steps of the job, hazards in each, controls for each',
            'Lockout: shut off, key out, stored energy released',
            'Entanglement, crush, rollover, hydraulic injection',
            'Road travel: emblem, lights, speed, distance',
          ],
        },
      },
      { say: 'Farm machinery is among the most dangerous work in the country. Most of the injuries I saw came from a rushed shortcut, not from bad luck.' },
      { say: 'Professionals use a simple tool: a job hazard check. List the steps of the task, the hazard in each, and what you will do about it.' },
      {
        say: 'Take Sam’s first task, a plugged mower. Cleaning it looks harmless, but the blades and the lift both store energy.',
        board: {
          title: 'Job hazard check: clearing a plugged mower',
          lines: [
            'Step: stop and park. Hazard: runaway. Control: brake, off',
            'Step: shut down. Hazard: start-up. Control: key in pocket',
            'Step: reach in. Hazard: blades. Control: wait for full stop',
            'Step: raised deck. Hazard: crush. Control: lower or block',
          ],
        },
      },
      { say: 'Lockout means the machine cannot move or start while your hands are in it. Shut it off, take the key, and wait for every moving part to stop.' },
      { say: 'Then release the stored energy. Lower raised tools to the ground or block them. Relieve hydraulic pressure the way the manual says.' },
      {
        check: {
          ask: 'Sam shuts off the tractor and leaves the key in the switch while he clears the PTO mower. What is wrong?',
          replies: ['Nothing, it is off', 'Someone could start it; the key should be out', 'The mower should be spinning', 'The engine should be warm'],
          right: 1,
          why: 'Lockout means nobody can start the machine while you work. The key goes in your pocket so the person who walks past cannot start it.',
        },
      },
      {
        say: 'Entanglement is the quiet killer. A spinning PTO shaft or a belt catches a sleeve, a lace or hair, and pulls faster than a person can react.',
        board: {
          title: 'Staying out of the machine',
          lines: [
            'Shields on, always; report a missing one',
            'Snug clothes, no loose cords or laces',
            'Long hair tied back',
            'Never step over a turning shaft',
          ],
        },
      },
      { say: 'So the shields stay on. You wear snug clothes, tie back long hair, and never step over a turning shaft. If a shield is missing, you report it.' },
      {
        lab: {
          title: 'Hitching an implement the safe way',
          at: 0,
          intro: 'Come to the demonstration table. A tractor’s hitch stands here with a mounted implement beside it. We will walk the hitching in order.',
          steps: [
            {
              do: 'Set the brake and shut the tractor down',
              see: 'The brake is set and the key is out. Ruth says nobody walks between a tractor and an implement until it is off.',
            },
            {
              do: 'Check the tractor’s hitch and the shields',
              ask: 'The PTO shield is cracked and flapping. What do you do?',
              replies: ['Ignore it for this job', 'Report it and fix or replace it before using the PTO', 'Tape it', 'Remove it for a better view'],
              right: 1,
              why: 'The shield is the barrier between you and a shaft that can wrap in a second. A damaged one must be fixed or replaced before the PTO turns.',
            },
            {
              do: 'Hitch only to the drawbar for a pulled load',
              see: 'The chain is attached to the drawbar, low and close to the axle. A load hooked higher can pull the front of a tractor up and back over.',
            },
            {
              do: 'Raise the implement and check it',
              ask: 'The implement is raised for the job. What do you do before you reach under it?',
              replies: ['Reach under quickly', 'Lower it, or support it with stands, and shut down', 'Ask someone to hold the lever', 'Trust the hydraulics'],
              right: 1,
              why: 'Hydraulic systems can leak down. A raised implement can come down on you. Lower it or support it on stands before any part of you goes under.',
            },
          ],
          record: 'In your own words: which hitching step feels most tempting to skip, and what stops you?',
          after: 'Every one of those steps is a minute. Every skipped one is a story you do not want to be in.',
        },
      },
      { say: 'Hydraulics add a hazard. A pinhole leak at high pressure can inject oil through skin. It looks minor but is a medical emergency, so get care at once.' },
      { say: 'Never feel for a leak with your hand. Use a piece of cardboard, with the machine off and pressure released, and then inspect.' },
      {
        say: 'Now the road. Sam must take the tractor to the next field. On public roads a slow-moving vehicle needs an emblem and lights, as your state requires.',
        board: {
          title: 'Moving machinery on the road',
          lines: [
            'Slow-moving vehicle emblem visible, clean and not faded',
            'Lights and flashers on, as your state requires',
            'Drive slow, keep to the right, mind the width',
            'Brakes and speed: a load behind needs a longer stop',
          ],
        },
      },
      {
        solve: {
          title: 'How far before you even touch the brake?',
          prompt: 'A tractor with a wagon rolls at 15 mph. In 1.5 seconds of reaction time before the brakes even start, how many feet does it travel? (15 mph is about 22 feet a second.)',
          answer: 33,
          tolerance: 0.5,
          unit: 'feet',
          hints: [
            '15 mph is about 22 feet every second.',
            'Multiply 22 feet a second by 1.5 seconds.',
          ],
          solution: '22 ft a second × 1.5 seconds = 33 feet before the brakes begin to work.',
          after: 'Thirty-three feet gone before the stop even starts. That is why slow, wide and heavy loads need space and patience.',
        },
      },
      {
        check: {
          ask: 'A rollover bar folds down for a low shed. Sam leaves it down for the field and skips the belt “since it is quick.” What is the problem?',
          replies: ['None, a quick job is safe', 'He should only use the belt on roads', 'Without the bar up and the belt on, a rollover is far more dangerous', 'The bar causes rollovers'],
          right: 2,
          why: 'A rollover bar only protects you when it is up, and only with the belt on to keep you inside it. Quick jobs and short trips are where people get hurt.',
        },
      },
      {
        note: {
          prompt: 'Write your own job hazard check for one task you do: its steps, a hazard in each, and the control for each.',
          example: 'Step: mowing. Hazard: rock thrown. Control: clear the area first, keep people away.',
        },
      },
      { pause: PAUSE },
      { say: 'Next case: the question every farm asks, which is whether to buy, rent or hire the work done.' },
    ],
    recap: [
      'A job hazard check lists each step of the task, its hazard and its control.',
      'Lockout: shut off, key in your pocket, wait for a full stop, release stored energy: lower or block tools and relieve pressure.',
      'Keep shields on, wear snug clothes, never step over a turning shaft, and treat a hydraulic injection as an emergency.',
      'On the road: emblem, lights, slow speed, and room to stop, because the reaction distance alone is long.',
    ],
    words: [
      { term: 'job hazard check', means: 'a short list of a task’s steps, the hazards in each and how to control them' },
      { term: 'lockout', means: 'making a machine unable to start or move while you work on it' },
      { term: 'stored energy', means: 'force still held in a raised tool, a spring or pressurized oil after the engine is off' },
      { term: 'entanglement', means: 'being caught and pulled by moving parts such as a PTO shaft or a belt' },
      { term: 'slow-moving vehicle emblem', means: 'the orange triangle that warns drivers a machine travels slowly' },
    ],
    homework: {
      deed: 'Write a job hazard check for a real task at home or at a job',
      how: "1. Pick a task you do that has a machine or a tool in it: mowing, a bike repair, a kitchen appliance, or a farm job you help with.\n2. List the steps of the task in order.\n3. Beside each step write one hazard and one control. Include the lockout step (power off, unplugged, key out).\n4. Check your list against the maker's own safety page or manual. Add anything you missed.\n5. Keep the page and use it the next time you do the task.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agen201-12',
    title: 'Buy, rent or hire it done: the machine decision memo',
    minutes: 13,
    goals: [
      'Compare owning a machine with hiring the job done',
      'Find the break-even acres for a purchase',
      'Write a decision as a short, honest memo',
    ],
    steps: [
      {
        say: 'Last case of the unit. Dana runs 600 acres and her baler is worn out. She asks: should we buy a new one, rent one, or hire the baling done?',
        board: {
          title: 'AGEN 201 · Lesson 12: Buy, rent or hire',
          lines: [
            'Ownership cost: depreciation, interest, insurance, housing',
            'Operating cost: fuel, oil, repairs, twine or supplies',
            'Custom rate: what a hired operator charges per acre',
            'Break-even acres = ownership ÷ (custom rate − operating)',
          ],
        },
      },
      { say: 'This is the cost lesson from unit one turned into a decision. Dana does not need a formula. She needs a number and a recommendation.' },
      {
        say: 'Start with what owning costs you each year, whether the machine runs or not: depreciation, interest, insurance and housing.',
        board: {
          title: 'Two kinds of cost',
          lines: [
            'Yearly, even if idle: depreciation, interest, insurance',
            'Yearly: a shed or housing for it',
            'Per acre, only when it runs: fuel, repairs, twine',
            'Add your own labor hours as a third line',
          ],
        },
      },
      { say: 'Then what it costs each acre you run it: fuel, repairs, twine and supplies. Those only come when the machine works.' },
      {
        say: 'Now the other side. Custom operators charge by the acre. Many state extension offices publish a survey of those rates, so you can look up local ones.',
        board: {
          title: 'Break-even, worked',
          lines: [
            'Ownership: $18,000 a year',
            'Operating: $6 an acre',
            'Custom rate: $26 an acre',
            'Break-even = 18,000 ÷ (26 − 6) = 900 acres a year',
          ],
        },
      },
      { say: 'Read it plainly. Each acre you do yourself saves $20 against hiring, because you avoid the $26 and spend $6. It takes 900 acres to repay the $18,000.' },
      {
        check: {
          ask: 'Ownership is $12,000 a year, operating is $4 an acre, and the custom rate is $20 an acre. How many acres break even?',
          replies: ['600 acres', '750 acres', '3,000 acres', '480 acres'],
          right: 1,
          why: 'Each acre you do yourself saves $20 − $4 = $16. Break-even is 12,000 ÷ 16 = 750 acres. Above that, owning is cheaper.',
        },
      },
      {
        solve: {
          title: 'Break-even acres',
          prompt: 'A baler costs $18,000 a year to own and $6 an acre to run. A custom operator charges $26 an acre. How many acres a year make owning break even?',
          answer: 900,
          unit: 'acres',
          hints: [
            'The saving on each acre you do yourself is 26 − 6.',
            'Saving is $20 an acre. Divide $18,000 by 20.',
          ],
          solution: 'Saving per acre: 26 − 6 = $20. Break-even = 18,000 ÷ 20 = 900 acres.',
          after: 'Dana has 600 acres, below 900. The number already leans toward hiring.',
        },
      },
      {
        solve: {
          title: 'What owning costs at Dana’s acres',
          prompt: 'On 600 acres, the baler costs $18,000 a year to own and $6 an acre to run. Hiring costs $26 an acre. How many dollars a year more does owning cost than hiring?',
          answer: 6000,
          unit: 'dollars a year',
          hints: [
            'Owning per acre = 18,000 ÷ 600 + 6.',
            'Owning is $36 an acre against $26 hired. Multiply the $10 gap by 600.',
          ],
          solution: 'Owning: 18,000 ÷ 600 = $30, plus $6 = $36 an acre. Hiring: $26. Difference $10 × 600 acres = $6,000 a year.',
          after: 'Six thousand dollars a year is the price of owning that baler at this size.',
        },
      },
      { say: 'The number is not the whole answer. Timeliness matters: hay cut and left in the rain loses quality, and a hired crew has other customers.' },
      { say: 'Labor matters too. Your own baler needs your own hours, and those hours cost something even if nobody sends you a bill.' },
      { say: 'Risk matters as well. A new machine can break at the worst week, and a hired crew carries that risk for you, which has real value.' },
      {
        check: {
          ask: 'The math says hiring is $6,000 cheaper, but the nearest custom baler is booked for two weeks. Which statement is most accurate?',
          replies: ['Always hire, the math is final', 'Always buy, math does not matter', 'Weigh the savings against the cost of late hay, and say so in the memo', 'Rent forever'],
          right: 2,
          why: 'Money is one input. If late baling costs more in lost hay quality than the savings, ownership can win. A good memo puts both numbers side by side.',
        },
      },
      { say: 'Renting is a third option. For a machine you need only a few days a year, you pay a daily or hourly fee and carry no ownership cost at all.' },
      {
        say: 'Now write the memo. A manager reads the top lines and then decides whether to read on, so put the recommendation first.',
        board: {
          title: 'A decision memo',
          lines: [
            'Recommendation: hire the baling this year',
            'Why: owning costs $36 an acre; hiring costs $26',
            'Saves about $6,000 a year at 600 acres',
            'Risk: crew availability; book by April 1',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the number of acres decide whether owning beats hiring?',
          look: ['acres', 'fixed', 'spread', 'ownership', 'custom'],
          model: 'Ownership costs are fixed each year, so more acres spread them thinner. Past the break-even acres each acre costs less to do yourself than to hire; below it, hiring is cheaper.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit four is your own project. Start thinking about which real machine you want to study.' },
    ],
    recap: [
      'Compare yearly ownership cost and per-acre operating cost with the custom rate for hired work.',
      'Break-even acres = yearly ownership ÷ (custom rate − operating cost per acre).',
      'Timeliness and labor are real costs, so weigh them beside the dollars.',
      'A decision memo leads with the recommendation, then the numbers, then the risk.',
    ],
    words: [
      { term: 'custom rate', means: 'the price per acre or per hour charged by someone you hire to do a field job' },
      { term: 'break-even', means: 'the amount of use at which two choices cost the same' },
      { term: 'fixed cost', means: 'a cost that comes each year however much the machine is used' },
      { term: 'timeliness', means: 'the cost of doing a field job late, such as lost hay quality or yield' },
      { term: 'memo', means: 'a short written note that gives a decision and the reasons for it' },
    ],
    homework: {
      deed: 'Write a one-page buy-or-hire memo for a machine job',
      how: "1. Pick a machine job: baling, spraying, mowing a large lawn, or snow clearing.\n2. Find a real price for the machine, and a real custom or hire rate from a local ad, or from a state extension custom rate survey.\n3. Guess yearly ownership cost with the unit-one method, and operating cost per acre or hour.\n4. Compute break-even use and compare it with the acres or hours you really have.\n5. Write a memo that gives the recommendation first, then the numbers, then one risk. Save it.",
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agen201-13',
    title: 'Your project: plan a machine cost-and-care binder',
    minutes: 13,
    goals: [
      'Choose one real machine and a question about it you can answer',
      'List the sources and assumptions your numbers will rest on',
      'Split the project into four sittings with something to show at each',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build one thing and keep it: a cost-and-care binder, a short file that tells the truth about one machine.',
        board: {
          title: 'AGEN 201 · Lesson 13: Plan the binder',
          lines: [
            'The binder answers two questions about one machine',
            'What must be done to it, and when?',
            'What does an hour of owning and running it cost?',
            'Four sittings: plan, build, check, finish',
          ],
        },
      },
      { say: 'You do not need a tractor. Choose any real machine you can learn about: a lawn tractor, a push mower, a family truck, or a farm tractor.' },
      { say: 'If it belongs to someone else, ask permission before you use their numbers. A neighbor or an uncle is usually glad to be asked.' },
      {
        say: 'Good projects are small. A machine you can read the manual for, with a price you can find, and a few hours of use you can guess at or know.',
        board: {
          title: 'Choosing the machine',
          lines: [
            'One machine, not a fleet',
            'You can get its operator’s manual (most makers post it)',
            'You can find a real price, new or used',
            'You know or can reasonably guess its hours a year',
          ],
        },
      },
      { say: 'Then write the question in one sentence. “What does an hour on our lawn tractor cost, and what service does it need this year?”' },
      {
        check: {
          ask: 'Which project question is the best fit for four short sittings?',
          replies: ['How do all tractors work?', 'What does an hour on one named lawn tractor cost, and what service is due?', 'Is farming profitable?', 'Which tractor brand is best?'],
          right: 1,
          why: 'It names one machine and asks something you can calculate from a manual, a price and your hours. The others are far too big or are only opinions.',
        },
      },
      { say: 'Now sources. Every number needs a source: the manual for service, a listing for price, a fuel site for diesel or gas, your own log for hours.' },
      {
        say: 'Where you cannot find a number, you assume one and write it down. An honest binder shows which numbers are known and which are guesses.',
        board: {
          title: 'Sources and assumptions',
          lines: [
            'Known: price, service table, fuel price (with where from)',
            'Assumed: trade-in value, years, hours a year',
            'Write each assumption and why you chose it',
            'A reader can change an assumption and see the result',
          ],
        },
      },
      {
        solve: {
          title: 'A first number for the plan',
          prompt: 'A lawn tractor costs $3,200. You assume it will be worth $1,000 after 8 years. What is the depreciation per year?',
          answer: 275,
          unit: 'dollars a year',
          hints: [
            'Depreciation is price minus trade-in, divided by years.',
            '3,200 − 1,000 = 2,200. Divide by 8.',
          ],
          solution: '(3,200 − 1,000) ÷ 8 = 2,200 ÷ 8 = $275 a year.',
          after: 'That is the first line of your cost sheet, and you can already defend it.',
        },
      },
      { say: 'Keep the binder small enough to finish. A short binder that is checked and finished beats a long one that stays half done in a drawer.' },
      { say: 'Next, how the four sittings divide. Each ends with something you could show a person, so you always know where you stand.' },
      {
        say: 'Sitting one is this plan. Sitting two builds the sheet. Sitting three checks it and fixes it. Sitting four finishes it and shows it.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: machine, question, sources, assumptions',
            '14 Build: service schedule and cost sheet',
            '15 Check: sanity checks, sensitivity, a reader',
            '16 Finish: one-page summary, résumé line, talk',
          ],
        },
      },
      { say: 'Stay safe. Do your reading and your inspection with the machine off, cold and the key out, and never do repairs you are not trained for.' },
      {
        check: {
          ask: 'You cannot find the trade-in value of a 10-year-old machine. What should the binder do?',
          replies: ['Leave the cost sheet blank', 'Pick a number, write it as an assumption, and say why', 'Use the new price as the trade-in value', 'Hide the number'],
          right: 1,
          why: 'A reasoned, labeled guess is honest and useful. A reader can change it. A blank sheet is no help, and hiding a guess makes the binder untrustworthy.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in a short paragraph: which machine, the question you will answer, where your numbers will come from, and one assumption you will make with the hours a year.',
          starter: 'My project is about a tractor.',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Names where numbers will come from (manual, listing or log)', uses: 'manual|listing|price|log|website', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Mentions hours', uses: 'hour', flags: 'i' },
            { name: 'Includes at least one number', uses: '\\d' },
          ],
          hints: [
            'Start with the machine and the question in one sentence.',
            'Then the sources, then an assumption like: I will assume 100 hours a year.',
          ],
          solution: 'My project is about our family’s 2015 lawn tractor. I want to know what an hour of owning and running it costs, and what service it needs this year. I will take the service schedule from its operator’s manual, the price from a used listing, and fuel prices from a local gas station. I will assume 100 hours of use a year, because I mow about two hours a week for most of the summer.',
          review: 'A named machine, a clear question, sources for each number, and one stated assumption about hours.',
          after: 'That is a plan a stranger could read and follow. Keep it at the top of your binder.',
        },
      },
      {
        note: {
          prompt: 'Write the one-sentence question your binder will answer, and the one number you are most unsure of.',
          example: 'What does an hour on the lawn tractor cost? Least sure: hours per year.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you build it. Bring the manual and the price.' },
    ],
    recap: [
      'The binder answers two questions about one real machine: what service is due, and what an hour costs.',
      'Choose a machine you can read the manual for, find a price for, and estimate hours for.',
      'Every number needs a source or a labeled assumption.',
      'Four sittings: plan, build, check, finish, each leaving something you can show.',
    ],
    words: [
      { term: 'binder', means: 'the short file you keep about one machine: its service plan and its costs' },
      { term: 'assumption', means: 'a number you guess and label, because you cannot look it up' },
      { term: 'source', means: 'where a number came from, written beside it' },
      { term: 'scope', means: 'how much a project tries to cover; small enough to finish' },
    ],
    homework: {
      deed: 'Pick your machine, find its manual and a price, and write the plan',
      how: "1. Choose one machine you can learn about (your own, a family member's with permission, or a model from a maker's website).\n2. Find its operator's manual online, usually a free PDF on the maker's site, and save it.\n3. Find a real price (a listing or a dealer page) and a fuel price.\n4. Write the plan paragraph: machine, question, sources, and your assumptions for trade-in value, years and hours a year.\n5. Save it as the first page of your binder.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agen201-14',
    title: 'Your project: build the service schedule and cost sheet',
    minutes: 13,
    goals: [
      'Turn a manual’s service table into a schedule with hours and dates',
      'Build a cost sheet with the ownership and operating formulas',
      'Show every assumption as an input a reader can change',
    ],
    steps: [
      {
        say: 'Sitting two. You have your plan, your manual and a price. Today you build the two pages that are the heart of the binder.',
        board: {
          title: 'AGEN 201 · Lesson 14: Build it',
          lines: [
            'Page 1: the service schedule from the manual',
            'Page 2: the cost sheet with inputs and formulas',
            'Inputs at the top, formulas below, results last',
            'Use Google Sheets, Excel or a paper table',
          ],
        },
      },
      { say: 'Start with the service schedule. Open the manual, find the maintenance table, and copy the tasks and their intervals into a table of your own.' },
      {
        say: 'Add columns for the last time it was done, the meter reading then, the next due, and the hours left. The sheet does the subtraction for you.',
        board: {
          title: 'The service schedule',
          lines: [
            'Task | Every | Last done | Next due | Hours left',
            'Oil and filter | 50 h | 100 | 150 | 150 − now',
            'Air filter | 100 h | 50 | 150 | 150 − now',
            'Grease points | 10 h | 140 | 150 | 150 − now',
          ],
        },
      },
      {
        lab: {
          title: 'Finding the service points on a machine',
          at: 1,
          intro: 'Come to the engine frame. Ruth will show how a manual’s service table matches the real machine, so your schedule is of real places, not just words.',
          steps: [
            {
              do: 'Find the oil fill and the dipstick',
              see: 'The yellow dipstick handle sits on the left of the block; the fill cap is on the valve cover. The manual calls them both out on its first page.',
            },
            {
              do: 'Find the filters',
              ask: 'The manual lists three filters: oil, fuel and air. Where would the air filter be?',
              replies: ['Inside the hydraulic reservoir', 'In the housing on the intake side, with the gauge on it', 'Under the seat cushion', 'On the exhaust pipe'],
              right: 1,
              why: 'The air filter sits in a housing on the intake, so air is cleaned before it reaches the engine. Its restriction gauge is mounted on or near it.',
            },
            {
              do: 'Find the grease points',
              see: 'Small grease fittings sit at each pivot of the front axle and the steering. The manual shows them with arrows and says every 10 hours.',
            },
            {
              do: 'Match a task to its interval',
              ask: 'The manual says to check the oil level every 10 hours and change it every 250. Which goes on the daily walk-around?',
              replies: ['Both changes', 'The level check', 'Neither', 'The change only'],
              right: 1,
              why: 'A level check is quick and keeps the engine from running low. The change itself is a bigger job, done at the longer interval. The schedule should have both lines.',
            },
          ],
          record: 'In your own words: which service point on your own machine would be hardest to find, and where could you look?',
          after: 'A schedule that matches the real machine is one a person can actually follow.',
        },
      },
      { say: 'Now page two, the cost sheet. Put your inputs at the top: price, trade-in, years, hours a year, interest rate, fuel price and fuel burned an hour.' },
      {
        say: 'Below the inputs go the formulas. In Sheets you write them with an equals sign and cell names, so changing an input changes every result.',
        board: {
          title: 'The cost sheet',
          lines: [
            'Depreciation = (price − trade-in) ÷ years',
            'Interest = (price + trade-in) ÷ 2 × rate',
            'Ownership a year = depreciation + interest + housing',
            'Hourly = ownership ÷ hours + fuel + repairs per hour',
          ],
        },
      },
      {
        check: {
          ask: 'In your sheet the price is in cell B2 and the trade-in is in B3. Which formula for the average value is right?',
          replies: ['=B2*B3', '=(B2+B3)/2', '=B2-B3', '=B2/B3'],
          right: 1,
          why: 'Average value is the price plus the trade-in, divided by two. Interest is charged on that average. Multiplying or dividing the two cells has no meaning here.',
        },
      },
      {
        solve: {
          title: 'The yearly interest',
          prompt: 'The machine costs $3,200 and you assume a $1,000 trade-in. Interest is charged at 5 percent on the average of the two values. What is the interest for one year?',
          answer: 105,
          unit: 'dollars',
          hints: [
            'Average value = (3,200 + 1,000) ÷ 2.',
            'The average is $2,100. Multiply by 0.05.',
          ],
          solution: '(3,200 + 1,000) ÷ 2 = 2,100. 2,100 × 0.05 = $105 a year.',
          after: 'That is the second line of ownership.',
        },
      },
      {
        solve: {
          title: 'The hourly cost',
          prompt: 'Yearly ownership is $480 (depreciation, interest and housing). The machine runs 150 hours a year. Fuel and repairs are $2.10 an hour. What is the cost of one hour of owning and running it?',
          answer: 5.3,
          tolerance: 0.02,
          unit: 'dollars an hour',
          hints: [
            'Ownership per hour = 480 ÷ 150.',
            '480 ÷ 150 = $3.20. Add the $2.10 of operating cost.',
          ],
          solution: '480 ÷ 150 = $3.20 an hour of ownership. Plus $2.10 fuel and repairs = $5.30 an hour.',
          after: 'Five dollars thirty an hour. Hold on to that for checking next time.',
        },
      },
      { say: 'Housing and insurance are the quiet line. If the machine sits in your own shed, give that space a small yearly figure, and say what you chose.' },
      { say: 'Operating cost is fuel plus repairs. Your fuel use you can estimate from the horsepower and load; repairs you can guess from a share of the price.' },
      { say: 'Label every cell. “B4” means nothing to a reader a year from now. “Hours per year” does. Color the inputs one way and the formulas another.' },
      { say: 'Put the date and your sources in a corner of the sheet. A binder that says where its numbers came from is worth far more than one that does not.' },
      {
        say: 'Keep a copy as you go. Save a dated version before big changes, so a bad edit can be undone and you can show how the sheet grew.',
        board: {
          title: 'Habits for a trustworthy sheet',
          lines: [
            'Label every cell in plain words',
            'Color inputs apart from formulas',
            'Date the sheet and list its sources',
            'Save dated copies before big changes',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you color input cells apart from formula cells?',
          replies: ['Only for looks', 'So a reader knows which cells to change and which to leave alone', 'To make the file smaller', 'Formulas will not work otherwise'],
          right: 1,
          why: 'A reader should see at once where the sheet takes his choices and where it calculates. Changing a formula cell by mistake would break the sheet.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why put every assumption in an input cell instead of typing the number into a formula?',
          look: ['change', 'input', 'update', 'reader', 'see'],
          model: 'An input cell can be changed in one place, and every formula that uses it updates. A reader can try other numbers and see the result. A number buried inside a formula is hard to find and easy to forget.',
        },
      },
      { pause: PAUSE },
      { say: 'Inputs first, formulas second, results last. A reader should be able to read the page from top to bottom like a short story.' },
      { say: 'Next sitting you check it, which is where a draft becomes something you can trust.' },
    ],
    recap: [
      'Page one is the service schedule: each task, its interval, when it was last done, when it is next due, and the hours left.',
      'Page two is the cost sheet: inputs at the top, formulas below, results last.',
      'Interest is charged on the average value: (price + trade-in) ÷ 2 × rate.',
      'Label every cell, color inputs apart from formulas, and write the date and sources on the sheet.',
    ],
    words: [
      { term: 'input cell', means: 'a spreadsheet cell that holds a number you choose, which formulas then use' },
      { term: 'formula', means: 'a spreadsheet cell that calculates from other cells, starting with an equals sign' },
      { term: 'schedule', means: 'the list of service tasks with their intervals and due dates' },
      { term: 'average value', means: 'the price plus the trade-in value divided by two, used to charge interest' },
    ],
    homework: {
      deed: 'Build your service schedule and your cost sheet',
      how: "1. In a spreadsheet (Google Sheets or Excel) or on paper, make page one: copy five or more service tasks and intervals from your manual, with columns for last done, next due and hours left.\n2. Make page two: inputs at the top (price, trade-in, years, hours a year, interest rate, fuel and repair costs an hour).\n3. Write the formulas for depreciation, interest, yearly ownership and hourly cost.\n4. Label every cell and write the date and your sources in a corner.\n5. Save the file. Photograph or export it so you can show it.",
      link: 'https://www.google.com/sheets/about/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agen201-15',
    title: 'Your project: check it, test it and make it better',
    minutes: 13,
    goals: [
      'Test your binder’s numbers against what is plausible',
      'Change one input at a time to see how much each one matters',
      'Fix what a second reader finds and note what you changed',
    ],
    steps: [
      {
        say: 'Sitting three. A draft is not a result. Today you check what you built the way a professional does before anyone relies on it.',
        board: {
          title: 'AGEN 201 · Lesson 15: Check it',
          lines: [
            'Sanity check: is the answer plausible?',
            'Units check: hours with hours, dollars with dollars',
            'Sensitivity: change one input, watch the result',
            'A second reader finds what you cannot see',
          ],
        },
      },
      { say: 'Start with plausibility. Ask whether the answer could be true. A lawn tractor that costs twelve cents an hour to own and run is not believable.' },
      { say: 'Compare your hourly cost with something real: a rental rate, a custom rate or a published figure. You should be in the same neighborhood.' },
      { say: 'Ask the same question of every figure: could this be true, and what would I expect? Experts do this by habit before they trust a number.' },
      { say: 'Being a little different is fine, because your machine is your own. Being ten times different means something is wrong.' },
      {
        say: 'Second, check your units. Most spreadsheet mistakes are a number in the wrong unit: hours a month used as hours a year, or cents as dollars.',
        board: {
          title: 'Common mistakes to look for',
          lines: [
            'Hours a month where hours a year belongs',
            'Cents typed as dollars, or the reverse',
            'Diameter used where the radius belongs',
            'A formula that points at the wrong cell',
          ],
        },
      },
      {
        lab: {
          title: 'Auditing a sample cost sheet',
          at: 0,
          intro: 'Come to the demonstration table. Ruth has printed a sample cost sheet with some mistakes in it. Your job is to find them, as a reviewer would.',
          steps: [
            {
              do: 'Read the inputs and the result',
              see: 'The sheet shows price $3,200, trade-in $1,000, 8 years, 150 hours, yearly ownership $480, fuel and repairs $2.10 an hour, and an hourly cost of $2.42. Ruth raises an eyebrow.',
            },
            {
              do: 'Apply the plausibility check',
              ask: 'Ownership of $480 over 150 hours is about $3.20 an hour by itself, and running it adds $2.10. Is $2.42 an hour for owning and running plausible?',
              replies: ['Yes, it is very cheap', 'No, it should be about $5.30, more than double that', 'Yes, because the tractor is small', 'It cannot be checked'],
              right: 1,
              why: 'Ownership per hour (480 ÷ 150 = $3.20) plus $2.10 to run gives about $5.30. A result less than half of that signals an error in the sheet.',
            },
            {
              do: 'Trace the formula',
              see: 'The ownership line reads =ownership ÷ hours, but hours was typed as 1,500 in the input cell, not 150. A stray zero.',
            },
            {
              do: 'Name the mistake',
              ask: 'What kind of error is that?',
              replies: ['A units or typing error in an input', 'A bad price', 'A wrong rate', 'A software bug'],
              right: 0,
              why: 'A single stray digit in an input cell made the hours ten times too large, which made the ownership cost per hour ten times too small. A sanity check catches it at once.',
            },
            {
              do: 'Fix it and recompute',
              see: 'With 150 hours, ownership is $3.20 an hour and the total comes to $5.30. Ruth circles the cell and writes the fix beside it in the change log.',
            },
          ],
          record: 'In your own words: which check would have caught the stray zero fastest?',
          after: 'One extra digit would have sent a very wrong number to a real decision. That is why checks exist.',
        },
      },
      {
        say: 'Third, test sensitivity. Change one input at a time and watch the result. The inputs that move it most are the ones to be most careful with.',
        board: {
          title: 'Sensitivity, worked',
          lines: [
            'Yearly ownership $480; operating $2.10 an hour',
            'At 150 hours: 480 ÷ 150 + 2.10 = $5.30 an hour',
            'At 75 hours: 480 ÷ 75 + 2.10 = $8.50 an hour',
            'Hours a year matters more than the fuel price',
          ],
        },
      },
      {
        solve: {
          title: 'What if the machine runs half as much?',
          prompt: 'Yearly ownership is $480 and operating cost is $2.10 an hour. If the machine runs only 75 hours a year, what is the cost of one hour?',
          answer: 8.5,
          tolerance: 0.02,
          unit: 'dollars an hour',
          hints: [
            'Ownership per hour = 480 ÷ 75.',
            '480 ÷ 75 = $6.40. Add the $2.10.',
          ],
          solution: '480 ÷ 75 = $6.40 an hour of ownership. Plus $2.10 operating = $8.50 an hour.',
          after: 'Half the hours made the hour cost 60 percent more. That is why hours a year is the input to defend.',
        },
      },
      {
        check: {
          ask: 'Which input will probably change your hourly cost the most if it is off by a third?',
          replies: ['The fuel price', 'The hours a year, since ownership is divided by it', 'The date on the sheet', 'The color of the cells'],
          right: 1,
          why: 'Ownership cost is divided by hours, so a big change in hours moves the largest part of the result. A small change in fuel price barely shows.',
        },
      },
      {
        say: 'The inputs that move the result most are the ones to defend. Spend your care on hours a year before you fuss over a few cents of fuel.',
        board: {
          title: 'Where to spend your care',
          lines: [
            'Big movers: hours a year, price, years of life',
            'Small movers: fuel price, rounding, housing',
            'Defend the big ones with a source',
            'Label the small ones as estimates',
          ],
        },
      },
      { say: 'Fourth, get a second reader. Hand the binder to someone who does not know the machine and ask what they would do with it.' },
      { say: 'If they stumble, that is the binder’s fault, not theirs. Add a line, a label or a note, and thank them. Keep a short change log.' },
      {
        check: {
          ask: 'A friend reads your binder and asks what “B6” is. What is the best response?',
          replies: ['Tell them to figure it out', 'Rename the label to “Hours per year” and note the change', 'Delete that cell', 'Say it is obvious'],
          right: 1,
          why: 'If a reader is confused, the sheet is unclear. A plain label fixes it for everyone. Keeping a change log shows what you improved.',
        },
      },
      {
        note: {
          prompt: 'Write three checks you will apply to your own binder this week, and what you would do if one failed.',
          example: 'Compare to a rental rate. Check hours units. Ask a friend to read it. If it fails, fix and note it.',
        },
      },
      { pause: PAUSE },
      { say: 'Check the service schedule too. Does every interval match the manual, and does each task say what to do and where on the machine?' },
      { say: 'Next sitting is the last: finish it, and show it.' },
    ],
    recap: [
      'Check plausibility: the answer must be believable and in the neighborhood of real rates.',
      'Check units, and trace formulas: a stray digit or a wrong cell does the most damage.',
      'Test sensitivity by changing one input at a time. Hours a year usually matters most to an hourly cost.',
      'Get a second reader, fix what confuses them, and keep a short change log.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test of whether an answer is believable' },
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'change log', means: 'a short list of what you changed and why' },
      { term: 'audit', means: 'a careful check of a piece of work for mistakes' },
    ],
    homework: {
      deed: 'Check your binder three ways and fix what you find',
      how: "1. Compare your hourly cost with something real: a rental or custom rate from an ad or a state extension survey, or a published figure. Write how close it is.\n2. Check the units in every input, and trace each formula to the right cells.\n3. Change hours a year to half and to double. Record the hourly cost each time.\n4. Ask one person to read the binder and say what confused them. Fix it.\n5. Write a short change log of three or more fixes. Save it with the binder.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agen201-16',
    title: 'Your project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Write a one-page summary that a manager could use',
      'Describe the project honestly on a résumé, in a portfolio and in an interview',
      'Choose what to learn next from here',
    ],
    steps: [
      {
        say: 'Sitting four, the last. Your binder works and has been checked. Now you finish it and learn to show it, because work nobody sees does not help you.',
        board: {
          title: 'AGEN 201 · Lesson 16: Finish and show',
          lines: [
            'One page: the answer first, then the support',
            'A résumé line with an action, a number and a result',
            'A portfolio entry: the page, the sheet, a photo',
            'A 60-second story for an interview',
          ],
        },
      },
      { say: 'Start with the one-page summary. A busy person reads the top, so put the answer there: what an hour costs, and what service is due next.' },
      {
        say: 'Below the answer, give the three assumptions that matter most, and what would change the answer. Keep it to a page that prints cleanly.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Top: $5.30 an hour to own and run; oil change due in 20 hours',
            'Assumptions: 150 hours a year, 8 years, $1,000 trade-in',
            'Biggest risk: hours a year; at 75 it is $8.50',
            'Sources and date; a link to the full sheet',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the main answer go on the summary page?',
          replies: ['In a footnote', 'At the very top, in one line', 'After all the formulas', 'On a second page'],
          right: 1,
          why: 'A reader may only read the first line. Lead with the answer and put the support underneath for those who want it.',
        },
      },
      { say: 'Now how to say it on a résumé. A good line starts with a strong verb, says what you did, and gives a number and a result. It claims nothing untrue.' },
      {
        say: 'Compare these. “Responsible for a tractor project” says nothing. “Built a cost model for a lawn tractor, finding $5.30 an hour” says a lot.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: Responsible for a project on tractors',
            'Strong: Built a cost-and-service binder for a lawn tractor',
            'Add a number: $5.30 an hour; a 12-task schedule',
            'Only claim what you did, in your own words',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your binder. Start with an action verb, say what you built, and include a real number from it. Do not say “responsible for.”',
          starter: 'Responsible for doing a project about tractors.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Created|Calculated|Developed|Designed|Compiled|Analyzed|Prepared|Wrote|Produced|Tracked|Planned)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Does not say "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'Is one or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Begin with Built, Created or Calculated, then what it is.',
            'Add a number from your binder, like an hourly cost or the number of service tasks.',
          ],
          solution: 'Built a cost-and-service binder for a lawn tractor, calculating an hourly cost of $5.30 and a 12-task maintenance schedule from the operator’s manual.',
          review: 'An action verb, a specific thing built, a real number, no vague phrases.',
          after: 'Short, specific and true. That is what a hiring manager scans for.',
        },
      },
      { say: 'For a portfolio, collect three things: the one-page summary, the spreadsheet and a photo of the machine. Add two lines on what you learned.' },
      { say: 'Keep your files where you can find them in a year: one folder, with a plain name, and a copy in a second place such as a cloud drive.' },
      { say: 'An interview wants a story. Use four beats: the problem, what you did, the result, and what you would do differently. About sixty seconds.' },
      {
        check: {
          ask: 'An interviewer asks about the binder. Which opening is best?',
          replies: ['It was kind of a school thing.', 'I wanted to know what an hour on our tractor costs, so I built a sheet from the manual.', 'I do not remember the details.', 'It is in my folder somewhere.'],
          right: 1,
          why: 'It starts with the problem and shows initiative, specifically and briefly. Vague or dismissive openings leave an interviewer with nothing to ask about.',
        },
      },
      { say: 'Practice it out loud once or twice. A story that sounds fine in your head often wanders when you first say it to a person.' },
      { say: 'Be honest about limits. If your hours were a guess, say so. Interviewers trust a person who names the weak spot more than one who hides it.' },
      {
        say: 'What next? The classes around this one go deeper: water, precision technology and farm structures and energy. Each builds on what you did here.',
        board: {
          title: 'Where to go from here',
          lines: [
            'AGEN 202: soil, water and irrigation',
            'AGEN 301: GPS, sensors and variable rate',
            'AGEN 302: structures, energy and electrical safety',
            'Also: a tractor safety course through a local extension office',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did the binder teach you about a machine that a brochure would not?',
          look: ['cost', 'hours', 'service', 'assumption', 'true'],
          model: 'A brochure sells power. The binder showed what a machine costs each hour over its life, how much that depends on hours used, and which service must be done when. It also showed which numbers are known and which are assumed.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. You leave with a binder, a résumé line and a story. Use all three.' },
    ],
    recap: [
      'A one-page summary leads with the answer, then the main assumptions, the biggest risk and the sources.',
      'A résumé line starts with an action verb, names what you built, gives a real number and claims only what is true.',
      'A portfolio entry holds the summary, the sheet and a photo, with two lines of what you learned.',
      'An interview story runs: the problem, what you did, the result, what you would change. Name the weak spot honestly.',
    ],
    words: [
      { term: 'summary', means: 'a short page that gives the answer first and the support beneath it' },
      { term: 'portfolio', means: 'a collection of your work that you can show to someone' },
      { term: 'action verb', means: 'a strong verb like built or calculated that opens a résumé line' },
      { term: 'résumé bullet', means: 'one short line that states what you did and the result' },
    ],
    homework: {
      deed: 'Finish the binder: one-page summary, résumé line and a 60-second talk',
      how: "1. Write the one-page summary: the answer first (hourly cost and next service due), then three main assumptions, the biggest risk and your sources.\n2. Write one résumé bullet with an action verb and a real number.\n3. Put the summary, the sheet and a photo into one folder or a shared link.\n4. Tell the 60-second story out loud to a person, or record it on your phone, with the four beats.\n5. Keep the folder: it is your portfolio piece, and you can update it with real numbers any time.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A four-stroke engine turns at 2,400 rpm. How many times does each cylinder have a power stroke each second?',
    replies: ['40', '20', '10', '80'],
    right: 1,
    why: '2,400 rpm is 40 turns a second. Each cylinder has one power stroke per two turns, so 20 a second.',
  },
  {
    ask: 'Why does a diesel engine run without a spark plug?',
    replies: ['Its fuel burns at room temperature', 'The injector includes a spark inside it', 'Squeezing the air makes it hot enough to light the fuel', 'The exhaust gas lights the new fuel'],
    right: 2,
    why: 'A diesel compresses only air, to about one-fifteenth to one-twentieth of its volume, which heats it well past the fuel’s ignition point. The injector then sprays the fuel in and it lights.',
  },
  {
    ask: 'An engine makes 350 lb-ft of torque at 2,100 rpm. About how many horsepower is that?',
    replies: ['140 hp', '167 hp', '98 hp', '210 hp'],
    right: 0,
    why: '350 × 2,100 = 735,000. Divided by 5,252 it is 139.9 hp, so about 140.',
  },
  {
    ask: 'A tractor pulls 9,000 lb at 4 mph. What drawbar horsepower is it delivering?',
    replies: ['96 hp', '36 hp', '135 hp', '24 hp'],
    right: 0,
    why: 'Drawbar hp = pull × mph ÷ 375 = 9,000 × 4 ÷ 375 = 96 hp.',
  },
  {
    ask: 'A hydraulic cylinder has a 4 in piston and the system runs at 2,000 psi. About how much force can it push?',
    replies: ['8,000 lb', '12,566 lb', '25,133 lb', '100,531 lb'],
    right: 2,
    why: 'Area = π × 2² = 12.57 in². Force = 2,000 × 12.57 = 25,133 lb. Using the diameter as the radius gives a wrong answer by a factor of four.',
  },
  {
    ask: 'Why does the pull of a plow on a tractor’s hitch usually help the tractor grip?',
    replies: ['It lifts weight off the rear wheels', 'It shifts weight onto the rear drive tires', 'It makes the front tires turn faster', 'It reduces wheel slip to zero'],
    right: 1,
    why: 'The pull on the hitch loads the rear tires. More weight on drive tires means more grip, so the tractor can pull harder before slipping.',
  },
  {
    ask: 'You plant 32,000 corn seeds per acre in 30 in rows. How far apart does each seed land in the row?',
    replies: ['6.5 in', '7.8 in', '5.4 in', '6.5 ft'],
    right: 0,
    why: '6,272,640 ÷ (30 × 32,000) = 6,272,640 ÷ 960,000 = 6.5 in. The acre has 6,272,640 square inches.',
  },
  {
    ask: 'On a combine, which part drags the crop between a spinning drum and a curved grate to free the grain?',
    replies: ['The cleaning sieve', 'The grain tank', 'The header', 'The threshing cylinder and concave'],
    right: 3,
    why: 'Threshing is done between the cylinder or rotor and the concave. Sieves and the fan clean the grain afterward.',
  },
  {
    ask: 'A planter is 40 ft wide, runs at 5 mph with 80 percent efficiency. About how many acres an hour does it cover?',
    replies: ['24.2', '16.0', '32.0', '19.4'],
    right: 3,
    why: '40 × 5 × 0.8 = 160. 160 ÷ 8.25 = 19.4 acres an hour. The raw product of width and speed, 200, is not acres.',
  },
  {
    ask: 'A machine has $12,000 of ownership cost a year. Used 300 hours, then 600 hours. What happens to its ownership cost per hour?',
    replies: ['It rises from $20 to $40', 'It stays at $40', 'It falls from $40 to $20', 'It falls from $60 to $30'],
    right: 2,
    why: '$12,000 ÷ 300 = $40 an hour. $12,000 ÷ 600 = $20 an hour. More hours spread the fixed cost thinner.',
  },
  {
    ask: 'A 120 hp diesel runs at 50 percent load and burns 0.4 lb of fuel per hp-hour. Diesel weighs 7 lb a gallon. About how many gallons an hour does it burn?',
    replies: ['6.9 gallons', '3.4 gallons', '24 gallons', '1.7 gallons'],
    right: 1,
    why: 'Horsepower in use is 120 × 0.5 = 60. 60 × 0.4 = 24 lb an hour. 24 ÷ 7 = 3.4 gallons. Ignoring the load gives 6.9, and 24 is pounds, not gallons.',
  },
  {
    ask: 'A tire with a 15 ft circumference turns 10 times, so it should cover 150 ft. You measure 135 ft on the ground. What is the slip?',
    replies: ['10 percent', '11.1 percent', '15 percent', '90 percent'],
    right: 0,
    why: 'Lost distance is 150 − 135 = 15 ft. Slip is 15 ÷ 150 = 10 percent. Dividing by the distance you actually went gives 11.1, which is the usual mistake.',
  },
  {
    ask: 'An implement is 20 ft wide, runs 6 mph and has 80 percent field efficiency. About how many acres an hour does it cover?',
    replies: ['14.5 acres', '9.6 acres', '11.6 acres', '7.4 acres'],
    right: 2,
    why: '20 × 6 × 0.80 = 96. 96 ÷ 8.25 = 11.6 acres an hour. Leaving out the efficiency gives 14.5, which is the theoretical figure.',
  },
  {
    ask: 'Rows are 30 in (2.5 ft) apart and you want 36,000 seeds an acre. About how far apart should the seeds fall in the row?',
    replies: ['4.8 inches', '7.2 inches', '6.5 inches', '5.8 inches'],
    right: 3,
    why: '43,560 ÷ (2.5 × 36,000) = 0.484 ft. × 12 = 5.8 inches. More seeds an acre means they fall closer together.',
  },
  {
    ask: 'A tractor loses power and puffs black smoke while disking in dust. What is the cheapest sensible first check?',
    replies: ['Replace the injectors', 'The air filter element and its restriction gauge', 'Rebuild the engine', 'Replace the pistons'],
    right: 1,
    why: 'Black smoke with low power in dust often means the engine is starved of air by a clogged filter. Check the cheap, easy thing before the expensive ones.',
  },
  {
    ask: 'A quote has $150 of parts, 2 hours of labor at $100 an hour, and shop supplies at 5 percent of the labor. What is the total?',
    replies: ['$360', '$350', '$365', '$310'],
    right: 0,
    why: 'Labor is $200. Supplies are 5 percent of that, $10. 150 + 200 + 10 = $360. Forgetting supplies gives $350.',
  },
  {
    ask: 'Which is the right order before you reach into a plugged PTO mower to clear it?',
    replies: ['Slow the engine and clear it as it coasts', 'Shut it off, leave the key in, and reach in', 'Raise the deck for a better look and reach under', 'Shut off, take the key, wait for a full stop, then lower or block the deck'],
    right: 3,
    why: 'Lockout means nobody can start it, every moving part has stopped, and stored energy in a raised deck is released. Anything less leaves a way to be hurt.',
  },
  {
    ask: 'A baler costs $9,000 a year to own and $3 an acre to run. A hired operator charges $18 an acre. How many acres a year break even?',
    replies: ['500 acres', '1,500 acres', '600 acres', '3,000 acres'],
    right: 2,
    why: 'Each acre you do yourself saves $18 − $3 = $15. Break-even is 9,000 ÷ 15 = 600 acres. Above that, owning is cheaper.',
  },
  {
    ask: 'Your cost sheet says a lawn tractor costs $0.12 an hour to own and run, though fuel alone is about $1 an hour. What is the best next step?',
    replies: ['Doubt it and recheck the inputs and units', 'Report it, since it shows great savings', 'Raise the price of the tractor', 'Delete the fuel line'],
    right: 0,
    why: 'A total cannot be less than one of its parts. A result that implausible points to an error, often a stray digit in hours or a unit mix-up.',
  },
  {
    ask: 'Yearly ownership is $480 and operating cost is $2 an hour. The machine runs 120 hours a year. What does one hour cost?',
    replies: ['$2.40', '$6.00', '$4.00', '$482'],
    right: 1,
    why: 'Ownership per hour is 480 ÷ 120 = $4. Add the $2 of operating cost and an hour costs $6.',
  },
];
