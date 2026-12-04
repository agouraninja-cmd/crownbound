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
];
