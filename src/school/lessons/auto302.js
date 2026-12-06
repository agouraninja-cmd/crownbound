// AUTO 302 — Engines & Powertrains. Professor Adaeze Okonjo, the Torque Room,
// in the Proving Works at Ironhold. Sixteen lessons in four units and the final test; the shape
// is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'auto302-1',
    title: 'The four-stroke cycle and engine maps',
    minutes: 13,
    goals: [
      'Follow the four strokes and say when each valve is open',
      'Calculate displacement, compression ratio and ideal Otto efficiency',
      'Read torque, power and efficiency off an engine map',
    ],
    steps: [
      {
        say: "Welcome to Engines and Powertrains. An engine is a machine that turns the heat of burning fuel into a spinning shaft. We begin with its heartbeat.",
        board: {
          title: 'The Four-Stroke Cycle',
          lines: [
            'Intake, compression, power, exhaust',
            'Displacement and compression ratio',
            'Ideal efficiency: η = 1 − 1 ÷ r^(γ−1)',
            'Power = torque × speed. The engine map',
          ],
        },
      },
      { say: "Four strokes make one cycle. Down to draw in air and fuel, up to squeeze it, down when the spark lights it, and up to push out the exhaust." },
      {
        say: "Each stroke is one trip of the piston, half a turn of the crankshaft. So one full cycle takes two complete turns.",
        board: {
          title: 'One cycle = 720° of crank',
          lines: [
            '1. Intake      piston down, intake valve open',
            '2. Compression piston up, both valves shut',
            '3. Power       spark, piston pushed down, valves shut',
            '4. Exhaust     piston up, exhaust valve open',
          ],
        },
      },
      { say: "Only one stroke in four makes power. The other three are paid for by that one and by the flywheel’s momentum. That is why more cylinders run smoother." },
      {
        lab: {
          title: 'Turning the cutaway engine',
          at: 1,
          intro: "Come over to the engine stand. Dev has the cutaway engine ready. You turn the crankshaft by hand and watch what moves.",
          steps: [
            { do: 'Turn the crank half a turn from the top', see: 'Piston 1 slides down. The intake cam lobe lifts the intake valve open, and air rushes in behind the piston.' },
            {
              do: 'Keep turning another half turn',
              ask: 'The piston is rising and both valves are shut. What stroke is this?',
              replies: ['Compression', 'Exhaust', 'Intake'],
              right: 0,
              why: 'With both valves shut and the piston rising, the trapped mixture is squeezed. Exhaust would have the exhaust valve open.',
            },
            { do: 'Turn on through the third half turn', see: 'At the top, the spark plug fires. The piston is shoved down, turning the crank. Both valves stay shut during this power stroke.' },
            {
              do: 'Count turns for cylinder 1',
              ask: 'How many crankshaft turns pass between one power stroke and the next, in one cylinder?',
              replies: ['One', 'Two', 'Four'],
              right: 1,
              why: 'Four strokes at half a turn each is two turns, 720 degrees. The camshaft turns once for every two crank turns for the same reason.',
            },
            {
              do: 'Count the engine’s power strokes',
              ask: 'A four-cylinder engine spins at 6,000 rpm. About how many power strokes does the whole engine make each second?',
              replies: ['50', '100', '200'],
              right: 2,
              why: '6,000 rpm is 100 turns a second. Each turn, four cylinders make two power strokes in all (one per cylinder per two turns). So 200 a second.',
            },
          ],
          record: 'In your own words: what are the four strokes, and which valves are open in each?',
          after: 'That rhythm is in every gasoline engine on the road. A camshaft, driven at half the crank speed, keeps the valves in step with it.',
        },
      },
      {
        say: "Now size. Displacement is the volume the pistons sweep: the piston’s area times its stroke, times the number of cylinders.",
        board: {
          title: 'Displacement',
          lines: [
            'V = (π ÷ 4) × bore² × stroke × cylinders',
            'bore 86 mm, stroke 86 mm, 4 cylinders',
            '(π ÷ 4) × 8.6² × 8.6 = 500 cm³ a cylinder',
            '4 × 500 = 2,000 cm³ = 2.0 liters',
          ],
        },
      },
      {
        check: {
          ask: 'An engine has four cylinders, each with a bore of 80 mm and a stroke of 90 mm. What is its displacement?',
          replies: ['1.2 liters', '1.8 liters', '2.3 liters', '7.2 liters'],
          right: 1,
          why: 'One cylinder: (π ÷ 4) × 8.0² × 9.0 = 452 cm³. Four of them: 1,810 cm³, or 1.8 liters. Leaving out the π ÷ 4 gives 2.3 liters, the usual slip.',
        },
      },
      {
        say: "The compression ratio compares the cylinder’s biggest volume to its smallest, at the top. A higher ratio squeezes the mixture harder.",
        board: {
          title: 'Compression ratio and efficiency',
          lines: [
            'r = (V swept + V clearance) ÷ V clearance',
            'V swept 450 cm³, V clearance 50 cm³:  r = 500 ÷ 50 = 10',
            'Ideal Otto efficiency: η = 1 − 1 ÷ r^0.4  (air, γ = 1.4)',
            'r = 10:  η = 1 − 1 ÷ 2.51 = 0.60, or 60%',
          ],
        },
      },
      { say: "That 60 percent is the ideal. A real gasoline engine does far worse: friction, heat lost to the coolant, and a mixture that does not burn instantly." },
      { say: "The best real engines peak at about 35 to 40 percent. In everyday driving, an engine averages more like 20 to 30." },
      { say: "Why not a ratio of 20? Knock. Squeeze the mixture too hard and it ignites by itself before the spark, which can wreck an engine." },
      { say: "Higher octane fuel resists knock. In the U.S. that is the difference between the 87 and the 91 on the pump." },
      {
        check: {
          ask: 'A designer raises the compression ratio from 8 to 11, with the same fuel. What happens to ideal Otto efficiency, and to the risk of knock?',
          replies: ['Efficiency falls, knock risk falls', 'Efficiency falls, knock risk rises', 'Efficiency rises, knock risk falls', 'Efficiency rises, knock risk rises'],
          right: 3,
          why: 'η = 1 − 1 ÷ r^0.4 increases with r. But the harder squeeze heats the mixture, so knock becomes likelier. That tension limits road engines to about 10 to 13.',
        },
      },
      {
        say: "Now to power. Torque is the twist the shaft gives. Power is how fast it does work: torque times angular speed, with speed in radians per second.",
        board: {
          title: 'Power = torque × angular speed',
          lines: [
            'P = T × ω,   ω = rpm × 2π ÷ 60',
            'T = 200 N·m at 3,000 rpm',
            'ω = 3,000 × 0.1047 = 314 rad/s',
            'P = 200 × 314 = 62.8 kW  (about 84 horsepower)',
          ],
        },
      },
      {
        say: "An engine map plots torque and power against rpm. Torque is highest mid-range; power keeps climbing past it, because speed keeps rising.",
        board: {
          title: 'Reading an engine map',
          lines: [
            'Torque peaks mid-range, around 3,000 to 4,500 rpm',
            'Power peaks higher, near the top of the range',
            'An efficiency map shows an island of best use',
            'The island is mid-speed, high load: not idling, not flat out',
          ],
        },
      },
      {
        check: {
          ask: 'An engine makes 150 N·m at 4,000 rpm. About what power is that?',
          replies: ['37.5 kW', '62.8 kW', '600 kW', '1.6 kW'],
          right: 1,
          why: 'ω = 4,000 × 0.1047 = 419 rad/s. P = 150 × 419 = 62.8 kW. Using rpm directly, without converting to radians per second, gives 600,000: wrong units.',
        },
      },
      { pause: 'Any questions so far? The radians conversion catches many people, so say so if it is not clear.' },
      {
        solve: {
          title: 'Ideal Otto efficiency',
          prompt: 'An engine has a compression ratio of 9. Using `η = 1 − 1 ÷ r^0.4`, what is the ideal Otto efficiency, as a percent? (9^0.4 is about 2.408.)',
          answer: 58.5,
          unit: '%',
          tolerance: 0.5,
          hints: [
            'Use 9^0.4 = 2.408 and take 1 divided by it.',
            '1 ÷ 2.408 = 0.415. Subtract from 1, then turn it into a percent.',
          ],
          solution: 'η = 1 − 1 ÷ 9^0.4 = 1 − 1 ÷ 2.408 = 1 − 0.415 = 0.585, or 58.5 percent. A real engine at that ratio would do 30 to 35 percent at best.',
          after: 'Ideal and real are different numbers. The gap is the work of the rest of this course.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a real engine’s efficiency far below the ideal Otto number?',
          example: 'Some heat goes to the cooling system and the exhaust, there is friction in the moving parts, and the fuel does not burn instantly at the ideal moment. Pumping air costs work too.',
        },
      },
    ],
    recap: [
      'A four-stroke engine takes two crank turns per cycle: intake, compression, power, exhaust. Only the power stroke makes work.',
      'Displacement is (π ÷ 4) × bore² × stroke × cylinders. Compression ratio is total volume over clearance volume.',
      'Ideal Otto efficiency is η = 1 − 1 ÷ r^0.4. Real engines reach 35 to 40 percent at best, and knock limits r.',
      'Power is torque times angular speed. An engine map shows where the engine is strongest and most efficient.',
    ],
    words: [
      { term: 'four-stroke cycle', means: 'intake, compression, power and exhaust, spread over two turns of the crankshaft' },
      { term: 'displacement', means: 'the total volume the pistons sweep, usually in liters' },
      { term: 'compression ratio', means: 'the largest cylinder volume divided by the smallest' },
      { term: 'Otto cycle', means: 'the ideal model of a spark-ignition engine' },
      { term: 'knock', means: 'fuel igniting by itself under compression; it can damage an engine' },
      { term: 'engine map', means: 'a chart of an engine’s torque, power or efficiency over speed and load' },
    ],
    homework: {
      deed: 'Find your car’s bore, stroke and compression ratio and check them',
      how: 'Look up a car’s engine specs (the owner’s manual or a manufacturer’s site): bore, stroke, cylinders, compression ratio, peak torque and the rpm it occurs at. Compute the displacement from bore and stroke and see if it matches the stated one. Then compute the ideal Otto efficiency, and the power at the torque peak using P = T × ω.',
      link: 'https://www.fueleconomy.gov/feg/atv.shtml',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'auto302-2',
    title: 'Fuel, air and emissions control',
    minutes: 13,
    goals: [
      'Use the air-fuel ratio and lambda to say how rich or lean a mixture is',
      'Calculate the air and fuel an engine uses',
      'Explain how a three-way catalytic converter cleans exhaust',
    ],
    steps: [
      {
        say: "An engine breathes air and burns fuel. Today we ask how much of each, and what comes out the tailpipe, and how we clean it.",
        board: {
          title: 'Fuel, Air and Emissions',
          lines: [
            'Air-fuel ratio and lambda',
            'How much air an engine drinks',
            'What comes out: CO₂, CO, HC, NOx',
            'The three-way catalytic converter',
          ],
        },
      },
      {
        say: "Burning gasoline needs oxygen, and air supplies it. The perfect mix, with nothing left over, is about 14.7 kilograms of air per kilogram of fuel.",
        board: {
          title: 'Air-fuel ratio and lambda',
          lines: [
            'Stoichiometric: 14.7 kg air per 1 kg gasoline',
            'lambda (λ) = actual air-fuel ratio ÷ 14.7',
            'λ < 1: rich (extra fuel).  λ > 1: lean (extra air)',
            'λ = 1: stoichiometric',
          ],
        },
      },
      { say: "The fuel is sprayed by injectors. The computer sets how long each one stays open, and that pulse width sets the amount of fuel." },
      { say: "Rich runs cooler and gives a bit more power at full load. Lean saves fuel but burns hot. The computer picks the mix many times a second." },
      {
        say: "How much air? It follows from displacement, speed and volumetric efficiency, the fraction of its volume each cylinder really fills.",
        board: {
          title: 'Air and fuel flow',
          lines: [
            'air volume/s = V × (rpm ÷ 2 ÷ 60) × volumetric efficiency',
            '2.0 L, 3,000 rpm, VE 85%: 0.002 × 25 × 0.85 = 0.0425 m³/s',
            'air mass = 0.0425 × 1.2 kg/m³ = 0.051 kg/s = 51 g/s',
            'fuel = 51 ÷ 14.7 = 3.5 g/s',
          ],
        },
      },
      {
        check: {
          ask: 'A sensor reads an air-fuel ratio of 13.2 kg per kg. Compared with 14.7, is this mixture rich or lean, and what is lambda?',
          replies: ['Lean, λ = 1.11', 'Rich, λ = 0.90', 'Rich, λ = 1.11', 'Lean, λ = 0.90'],
          right: 1,
          why: 'Less air per kilogram of fuel means more fuel: rich. λ = 13.2 ÷ 14.7 = 0.90. A lambda under 1 is rich.',
        },
      },
      {
        say: "Burning fuel makes mostly water and carbon dioxide. But combustion is never perfect, and the hot air itself reacts. So three pollutants matter.",
        board: {
          title: 'What comes out',
          lines: [
            'CO₂: the main product of burning, and a greenhouse gas',
            'CO: carbon monoxide, from partial burning; poisonous',
            'HC: unburned hydrocarbons, from fuel that escaped burning',
            'NOx: nitrogen oxides, formed by high temperature; smog',
          ],
        },
      },
      { say: "Notice a surprise. A gallon of gasoline weighs about 2.8 kilograms." },
      { say: "But burning it makes about 8.9 kilograms of carbon dioxide. The extra weight is oxygen, taken from the air." },
      {
        lab: {
          title: 'Tailpipe gas analyzer',
          at: 1,
          intro: "Back at the engine stand. Dev has a test engine running with a gas analyzer on its exhaust, and a ceramic catalyst we can pass around.",
          steps: [
            { do: 'Hold up the catalyst core', see: 'A ceramic block of thousands of tiny square channels, about 400 to the square inch, coated with platinum, palladium and rhodium. Exhaust runs through every channel.' },
            {
              do: 'Run the engine rich, λ about 0.95',
              ask: 'Which pollutants does the analyzer show high?',
              replies: ['Carbon monoxide and unburned hydrocarbons', 'Nitrogen oxides only', 'None of them'],
              right: 0,
              why: 'With too little air, some fuel burns partway to CO and some does not burn at all. NOx is lower, because rich burning runs cooler and oxygen-poor.',
            },
            { do: 'Run the engine lean, λ about 1.1', see: 'CO and HC fall to low values, but NOx climbs. There is plenty of oxygen and the flame is hot, so nitrogen and oxygen in the air react.' },
            {
              do: 'Hold λ at 1 and let the catalyst warm up',
              ask: 'What does the oxygen sensor ahead of the catalyst tell the computer?',
              replies: ['The engine’s speed', 'Whether exhaust is rich or lean, so it can trim the fuel', 'The temperature of the coolant'],
              right: 1,
              why: 'It reads leftover oxygen in the exhaust. The computer adds or cuts fuel a little, many times a second, to keep λ at about 1. That is closed-loop control.',
            },
            {
              do: 'Check the catalyst temperature just after starting cold',
              ask: 'When does an engine produce most of its pollution?',
              replies: ['At steady highway cruising', 'In the first minutes after a cold start', 'At idle when fully warm'],
              right: 1,
              why: 'A catalyst works only above about 250 to 300 °C, its light-off temperature. Until then, nearly everything passes through. That is why engines are tuned to heat it fast.',
            },
          ],
          record: 'In your own words: why must the mixture stay close to λ = 1 for a catalytic converter to work?',
          after: 'A hot catalyst on a well-controlled engine removes well over 90 percent of all three pollutants. That is why a modern tailpipe is so clean.',
        },
      },
      {
        say: "Why does it work only near λ = 1? Because it must do two opposite jobs at once, which is why it is called three-way.",
        board: {
          title: 'The three-way catalytic converter',
          lines: [
            'Reduces NOx back to nitrogen (N₂) and oxygen',
            'Oxidizes CO to carbon dioxide (CO₂)',
            'Oxidizes HC to carbon dioxide and water',
            'All three only work together in a narrow window about λ = 1',
          ],
        },
      },
      { say: "Too rich, and there is too little oxygen to burn the CO and HC." },
      { say: "Too lean, and there is too much oxygen for the NOx to be stripped. That is why the control loop matters." },
      {
        check: {
          ask: 'An exhaust leak lets extra air in ahead of the oxygen sensor, so the sensor reads lean. The computer reacts. What happens?',
          replies: ['It leans the mixture further', 'It adds fuel, making the engine run rich', 'It shuts the engine off', 'It lights the check-engine lamp only'],
          right: 1,
          why: 'The computer believes the engine is lean and adds fuel to compensate, so the real mixture goes rich. That is why leaks near a sensor give odd fuel trims.',
        },
      },
      {
        say: "Other tools help. EGR feeds some exhaust back in to cool the flame and cut NOx. Diesels run lean, so they use a soot filter and urea-spraying SCR.",
        board: {
          title: 'Other emission tools',
          lines: [
            'EGR: exhaust fed back to cool the flame, less NOx',
            'Evaporative system: traps fuel vapor from the tank',
            'Diesel: particulate filter for soot',
            'Diesel: SCR, urea (DEF) sprayed in to break down NOx',
          ],
        },
      },
      { pause: 'Any questions so far? Lambda and the three-way idea are the ones to nail before we move on.' },
      {
        solve: {
          title: 'How much fuel does it drink?',
          prompt: 'A 1.5 L engine runs at 4,000 rpm with a volumetric efficiency of 90 percent. Air density is 1.2 kg/m³ and the mixture is stoichiometric (14.7 to 1). What is the fuel flow in grams per second? Air volume per second is `V × (rpm ÷ 2 ÷ 60) × VE`.',
          answer: 3.67,
          unit: 'g/s',
          tolerance: 0.05,
          hints: [
            'Air volume per second: 0.0015 × 33.33 × 0.9 = 0.045 m³/s. Multiply by 1.2 for kilograms.',
            'Air = 0.054 kg/s = 54 g/s. Now divide by 14.7.',
          ],
          solution: 'Air volume/s = 0.0015 × (4,000 ÷ 2 ÷ 60) × 0.9 = 0.0015 × 33.33 × 0.9 = 0.045 m³/s. Air mass = 0.045 × 1.2 = 0.054 kg/s = 54 g/s. Fuel = 54 ÷ 14.7 = 3.67 g/s, about 18 liters of gasoline an hour at that load.',
          after: 'The computer does this arithmetic from the air sensor’s reading, and sets the injectors to match.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a three-way catalytic converter and the oxygen sensor work together.',
          look: ['lambda', 'oxygen', 'rich', 'lean', 'NOx', 'CO', 'sensor'],
          model: 'The oxygen sensor tells the computer if exhaust is rich or lean, and it trims fuel to hold lambda near 1. In that narrow window the catalyst can both oxidize CO and HC and reduce NOx, so all three are cut at once.',
        },
      },
    ],
    recap: [
      'The ideal mix is 14.7 kg of air per kg of gasoline. Lambda is the actual ratio divided by 14.7: under 1 is rich, over 1 is lean.',
      'Air flow comes from displacement, speed and volumetric efficiency; fuel is the air divided by the ratio.',
      'The pollutants are CO, unburned hydrocarbons and NOx. Burning a gallon of gasoline makes about 8.9 kg of CO₂.',
      'A three-way catalyst cuts all three, but only warm and only near λ = 1, so the oxygen sensor holds the mixture there.',
    ],
    words: [
      { term: 'stoichiometric', means: 'the exact mix of air and fuel with nothing left over: 14.7 to 1 for gasoline' },
      { term: 'lambda (λ)', means: 'the actual air-fuel ratio divided by the stoichiometric one' },
      { term: 'volumetric efficiency', means: 'how full the cylinders get compared with their full volume' },
      { term: 'NOx', means: 'nitrogen oxides, made when combustion is hot; a cause of smog' },
      { term: 'catalytic converter', means: 'a ceramic honeycomb with precious metals that converts exhaust gases' },
      { term: 'closed loop', means: 'the computer adjusts the fuel from the oxygen sensor’s reading' },
    ],
    homework: {
      deed: 'Work out a year of your driving’s CO₂',
      how: 'Look up a car’s combined fuel economy at fueleconomy.gov (yours, or one you might buy). Estimate a year’s miles (the U.S. average is roughly 11,000 to 13,000). Gallons = miles ÷ mpg. Then multiply gallons by 8.89 kg of CO₂ per gallon of gasoline (EPA). Compare two cars and write down the difference.',
      link: 'https://www.fueleconomy.gov',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'auto302-3',
    title: 'Transmissions and drivelines',
    minutes: 13,
    goals: [
      'Explain why a car needs gears, and how a gear ratio trades speed for torque',
      'Calculate wheel force and the gear ratio needed for a cruising speed',
      'Explain what a differential does and where it falls short',
    ],
    steps: [
      {
        say: "An engine turns fast and twists gently. Wheels need to turn slowly and push hard. The transmission and the driveline are the bridge between the two.",
        board: {
          title: 'Transmissions and Drivelines',
          lines: [
            'Gear ratio: trade speed for torque',
            'Overall ratio = gear ratio × final drive',
            'The differential',
            'Manual, automatic, CVT, dual-clutch',
          ],
        },
      },
      { say: "Why a gearbox at all? An engine works well only in a narrow range of speeds, and it cannot push from rest at zero rpm." },
      { say: "Gears let the engine stay in its range while the car’s speed changes a great deal." },
      {
        say: "Two meshing gears give a ratio of driven teeth over driver teeth. Speed is divided by it and torque multiplied by it, less friction.",
        board: {
          title: 'Gear ratio',
          lines: [
            'ratio = driven teeth ÷ driver teeth',
            'output speed = input speed ÷ ratio',
            'output torque = input torque × ratio  (× about 0.9 to 0.97)',
            'Power stays the same, less losses: speed down, torque up',
          ],
        },
      },
      {
        lab: {
          title: 'Gears and the differential',
          at: 1,
          intro: "Come back to the engine stand. Dev has a cutaway gearbox, and a differential that we can turn by hand, one side held.",
          steps: [
            {
              do: 'Mesh a 10-tooth gear with a 30-tooth gear',
              ask: 'The 10-tooth gear drives the 30-tooth one. How does the output turn?',
              replies: ['Three times faster', 'A third as fast, with more torque', 'The same speed'],
              right: 1,
              why: 'The ratio is 30 ÷ 10 = 3. Speed is divided by 3 and torque is multiplied by about 3. A low gear is a big ratio.',
            },
            { do: 'Select first gear in the gearbox and turn the input shaft', see: 'The input turns 3.6 times for each turn of the output. Output torque is about 3.6 times the input, a little less after friction.' },
            { do: 'Hold the left axle; turn the housing at 60 turns a minute', see: 'The right axle spins at 120 turns a minute. The two axles always average to the speed of the housing: left plus right equals twice the housing.' },
            {
              do: 'Let the left wheel spin free, like one on ice',
              ask: 'In an open differential, what limits the torque both wheels get?',
              replies: ['The wheel with less grip', 'The wheel with more grip', 'The engine’s horsepower'],
              right: 0,
              why: 'An open differential sends equal torque to each side. The slipping wheel cannot take more than the ice gives, so neither can the other. Limited-slip and locking differentials fix this.',
            },
          ],
          record: 'In your own words: why does a car need a differential when it turns a corner?',
          after: 'On a turn the outer wheel travels farther than the inner, so it must spin faster. The differential allows that and still shares the engine’s torque.',
        },
      },
      {
        say: "A car has two stages. The gearbox gives a ratio that changes, and the final drive gives a fixed one. Multiply them to get the overall ratio.",
        board: {
          title: 'Force at the wheels',
          lines: [
            'Overall ratio = gear ratio × final drive',
            'T wheel = T engine × overall ratio  (× about 0.9)',
            'F = T wheel ÷ tire radius',
            '200 N·m, 1st gear 3.6, final 3.5, radius 0.32 m',
            'T wheel = 2,520 N·m.  F = 2,520 ÷ 0.32 = 7,875 N  (ideal)',
          ],
        },
      },
      { say: "That is the ideal figure. Subtract about ten percent for the friction in the gearbox and the differential." },
      { say: "After the 10 percent loss that is about 7,100 N. It could push a 1,500 kilogram car at nearly 5 m/s², if the tires hold. In top gear, far less." },
      {
        check: {
          ask: 'The engine and tires stay the same. Compared with 1st gear, what does 5th gear give at the wheels?',
          replies: ['More force and more speed', 'Less force and more speed', 'More force and less speed', 'Less force and less speed'],
          right: 1,
          why: 'A smaller overall ratio divides engine speed less, so the car goes faster for the same revolutions, and multiplies torque less, so there is less pushing force.',
        },
      },
      {
        say: "Going the other way: wheel speed gives engine speed. This is how designers pick the top gear for cruising.",
        board: {
          title: 'Choosing the top gear',
          lines: [
            'wheel rpm = v ÷ (2π r) × 60',
            '100 km/h = 27.8 m/s, r = 0.32 m',
            'wheel rpm = 27.8 ÷ 2.01 × 60 = 829',
            'Want 2,000 rpm engine: ratio = 2,000 ÷ 829 = 2.41',
          ],
        },
      },
      { say: "The friction between meshing teeth costs a few percent at each stage. A good gearbox is 90 to 97 percent efficient overall." },
      { say: "A taller top gear means lower engine speed on the highway. The engine runs at higher load, where it is more efficient, and it is quieter." },
      {
        say: "There are several ways to build the gearbox. The choice changes the driving feel more than the physics.",
        board: {
          title: 'Kinds of transmission',
          lines: [
            'Manual: driver clutch and shifter, cheap and efficient',
            'Automatic: planetary gears and a torque converter',
            'CVT: belt and cones, ratio changes smoothly',
            'Dual-clutch: two clutches, fast shifts',
          ],
        },
      },
      { say: "Electric cars usually have one fixed ratio, not five." },
      { say: "A motor makes full torque from zero speed and spins over a wide range. We will see why in the next class." },
      {
        check: {
          ask: 'Drive wheels: front, rear or all four. Which driveline shifts the most weight away from the driven wheels when accelerating hard?',
          replies: ['Front-wheel drive', 'Rear-wheel drive', 'All-wheel drive', 'None of them'],
          right: 0,
          why: 'Accelerating moves weight rearward, just as braking moves it forward. A front-wheel-drive car loses load on its driven wheels, while a rear-wheel-drive car gains it.',
        },
      },
      { pause: 'Any questions so far? Ratios feel backward at first: a bigger ratio means lower speed and more force.' },
      {
        solve: {
          title: 'The cruising gear',
          prompt: 'A car should cruise at 110 km/h with the engine at 2,200 rpm in top gear. The tires have a radius of 0.33 m. What overall ratio (engine rpm ÷ wheel rpm) does the top gear and final drive need? 110 km/h is 30.56 m/s.',
          answer: 2.49,
          tolerance: 0.03,
          hints: [
            'Wheel speed: ω = v ÷ r = 30.56 ÷ 0.33 = 92.6 rad/s. In rpm, multiply by 60 ÷ 2π (9.549).',
            'Wheel rpm is about 884. Divide the engine speed, 2,200, by it.',
          ],
          solution: 'ω wheel = 30.56 ÷ 0.33 = 92.6 rad/s. Wheel rpm = 92.6 × 9.549 = 884. Overall ratio = 2,200 ÷ 884 = 2.49. For example, a top gear of 0.71 with a final drive of 3.5 gives 2.49.',
          after: 'And that is how the gearing of a real car is chosen: a target speed, an engine speed, and a tire.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how a gear ratio trades speed for torque, and an example with a low gear and a high gear.',
          example: 'A low gear has a big ratio: the wheels turn slowly but get a lot of pushing force, good for starting. A high gear has a small ratio: the wheels spin faster for the same engine speed, good for cruising.',
        },
      },
    ],
    recap: [
      'A gear ratio divides speed and multiplies torque by the same number. Low gears give force, high gears give speed.',
      'Overall ratio is gear ratio times final drive. Wheel force is engine torque × ratio × efficiency ÷ tire radius.',
      'The top gear is picked from the cruising speed and the engine speed you want.',
      'An open differential lets the wheels turn at different speeds in a corner, but its torque is limited by the wheel with less grip.',
    ],
    words: [
      { term: 'gear ratio', means: 'driven teeth divided by driver teeth; it divides speed and multiplies torque' },
      { term: 'final drive', means: 'the last, fixed gear reduction before the differential' },
      { term: 'differential', means: 'a gear set that lets the two drive wheels turn at different speeds' },
      { term: 'torque converter', means: 'a fluid coupling that lets an automatic stop without stalling' },
      { term: 'CVT', means: 'continuously variable transmission, which changes ratio smoothly without steps' },
      { term: 'limited-slip differential', means: 'a differential that sends more torque to the wheel with grip' },
    ],
    homework: {
      deed: 'Find a car’s engine speed at 65 mph and check it against its gears',
      how: 'Look up a car’s tire size, top gear ratio and final drive ratio (a manufacturer’s spec page). Radius ≈ the tire’s overall diameter ÷ 2 (many sites list it). Compute wheel rpm at 65 mph (29.06 m/s), multiply by the overall ratio for engine rpm, and compare with the rpm you see on a tachometer when riding in a car.',
      link: 'https://www.sae.org/learn',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'auto302-4',
    title: 'Hybrid powertrains',
    minutes: 13,
    goals: [
      'Say what a hybrid gains over an engine alone',
      'Tell series, parallel and power-split hybrids apart',
      'Calculate the energy braking can put back in the battery',
    ],
    steps: [
      {
        say: "An engine is least efficient at light loads, where you drive most. A motor is the opposite. A hybrid pairs them so each does its best work.",
        board: {
          title: 'Hybrid Powertrains',
          lines: [
            'Engine plus motor plus battery',
            'Series, parallel, power-split',
            'Mild, full and plug-in hybrids',
            'Regenerative braking',
          ],
        },
      },
      { say: "The idea works through three gains: the engine stays in its efficient range, the motor covers where it is poor, and braking energy is saved." },
      {
        say: "Hybrids differ in how the engine and motor connect to the wheels. There are three basic ways.",
        board: {
          title: 'Three arrangements',
          lines: [
            'Series: engine → generator → battery/motor → wheels',
            'Parallel: engine and motor both turn the wheels',
            'Power-split: a gear set blends both paths',
            'Power-split is in the Toyota Prius family',
          ],
        },
      },
      { say: "In a series hybrid the engine never drives the wheels. It runs a generator, so it can sit in its best range." },
      { say: "The cost: every watt passes through two machines, and each loses a little." },
      { say: "In a parallel hybrid, both can push the wheels at once. Fewer conversions, but the engine’s speed is tied to the car’s." },
      { say: "The power-split blends both ideas with one gear set, and lets the engine speed vary freely." },
      {
        check: {
          ask: 'In a hybrid, the engine turns only a generator and the motor alone drives the wheels. Which type is it?',
          replies: ['Parallel', 'Series', 'Mild', 'Plug-in only'],
          right: 1,
          why: 'No mechanical path from engine to wheels, just engine, generator, electricity and motor: that is a series hybrid.',
        },
      },
      {
        lab: {
          title: 'The bench hybrid',
          at: 0,
          intro: "Come to the demonstration table. A bench hybrid: engine-generator, battery, a motor on a dynamometer, and a screen of power flows.",
          steps: [
            {
              do: 'Start from rest with the engine off',
              ask: 'Why does a hybrid move off on the motor alone?',
              replies: ['A motor has full torque from zero speed, and the engine is poor at low load', 'The engine cannot be turned off', 'The battery is empty'],
              right: 0,
              why: 'An electric motor makes its maximum torque at zero rpm, and an engine at light load wastes most of its fuel. So the engine stays off.',
            },
            { do: 'Press the pedal hard', see: 'The engine starts. The screen shows the generator’s power joining the battery’s, both feeding the motor, so the car has more power than either alone.' },
            {
              do: 'Hold a steady cruise and watch the screen',
              ask: 'The engine makes more power than the wheels need, and the surplus goes into the battery. Why do this?',
              replies: ['To waste fuel', 'To load the engine into its efficient range and bank the energy', 'To warm the cabin'],
              right: 1,
              why: 'An engine is most efficient at a fairly high load. Running it there and storing the surplus, then using it later with the engine off, beats running it lightly all the time.',
            },
            {
              do: 'Lift off and brake',
              ask: 'In regenerative braking, where does the energy flowing into the battery come from?',
              replies: ['The engine', 'The car’s motion', 'The fuel tank'],
              right: 1,
              why: 'The motor acts as a generator. The car’s kinetic energy turns it, and the electricity charges the battery instead of becoming brake heat.',
            },
          ],
          record: 'In your own words: three ways a hybrid saves fuel compared with an engine alone.',
          after: 'Engine in its efficient range, motor where the engine is poor, and braking energy saved. Those are the three gains of every hybrid.',
        },
      },
      {
        say: "Hybrids come in sizes. The bigger the battery and motor, the more of the work they do.",
        board: {
          title: 'Mild, full, plug-in',
          lines: [
            'Mild: small 48-volt motor; stop-start and boost, no solo drive',
            'Full: can drive on the motor alone, for short distances',
            'Plug-in: bigger battery, charged from the grid',
            'Plug-in range is tens of miles, then it acts as a full hybrid',
          ],
        },
      },
      { say: "Plug-ins blur into electric cars. Short trips run on grid electricity, and long ones fall back on gasoline, so there is no range worry." },
      {
        say: "Now regeneration in numbers. A moving car holds kinetic energy of one half m v squared. Braking can return a part of it to the battery.",
        board: {
          title: 'Regenerative braking',
          lines: [
            'KE = ½ m v²',
            '1,500 kg at 20 m/s: ½ × 1,500 × 400 = 300,000 J',
            '1 kWh = 3,600,000 J, so 300 kJ = 0.083 kWh',
            'If 60% is recovered: 0.050 kWh',
          ],
        },
      },
      { say: "That seems tiny, but a city drive stops and starts dozens of times, and the savings add up." },
      { say: "That is why hybrids do best in town, and gain little at steady highway speed." },
      {
        check: {
          ask: 'Compare a hybrid with its gasoline-only twin. Where is the hybrid’s advantage in fuel economy usually greatest?',
          replies: ['Steady highway driving', 'Stop-and-go city driving', 'Towing a trailer uphill', 'Idling in a driveway'],
          right: 1,
          why: 'City driving has frequent stops to recover energy from, low loads where engines are poor, and idling the hybrid can switch off. Highway cruising has none of those.',
        },
      },
      { pause: 'Any questions so far? The three arrangements are easy to mix up, so ask now.' },
      {
        solve: {
          title: 'Energy back in the battery',
          prompt: 'A 1,400 kg hybrid slows from 25 m/s to a stop. Assume 60 percent of its kinetic energy goes into the battery. How many kilowatt-hours is that? (1 kWh = 3,600,000 J; KE = ½ m v².)',
          answer: 0.073,
          unit: 'kWh',
          tolerance: 0.002,
          hints: [
            'KE = ½ × 1,400 × 25² = 437,500 J.',
            'Take 60 percent: 262,500 J. Divide by 3,600,000 to get kilowatt-hours.',
          ],
          solution: 'KE = ½ × 1,400 × 625 = 437,500 J. Recovered: 0.6 × 437,500 = 262,500 J. In kilowatt-hours: 262,500 ÷ 3,600,000 = 0.073 kWh.',
          after: 'About the energy of running a light bulb for an hour. Ten stops like that bank about 0.7 kilowatt-hours the engine never has to make.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between a series hybrid and a parallel hybrid.',
          look: ['series', 'parallel', 'generator', 'wheels', 'engine', 'motor'],
          model: 'In a series hybrid the engine only turns a generator, and an electric motor drives the wheels. In a parallel hybrid the engine and the motor can both turn the wheels directly.',
        },
      },
    ],
    recap: [
      'A hybrid saves fuel by running the engine in its efficient range, letting a motor handle low loads, and recovering braking energy.',
      'Series: engine to generator to motor. Parallel: engine and motor both drive the wheels. Power-split: a gear set blends the two.',
      'Mild hybrids assist the engine; full hybrids can drive on the motor alone; plug-ins have a bigger battery charged from the grid.',
      'Kinetic energy is ½ m v², and regenerative braking returns part of it. The gains are biggest in stop-and-go driving.',
    ],
    words: [
      { term: 'hybrid', means: 'a vehicle that uses both an engine and an electric motor' },
      { term: 'series hybrid', means: 'the engine only runs a generator; a motor drives the wheels' },
      { term: 'parallel hybrid', means: 'the engine and the motor can both turn the wheels' },
      { term: 'power-split', means: 'a hybrid that blends the two paths through a planetary gear set' },
      { term: 'plug-in hybrid', means: 'a hybrid with a larger battery that can be charged from the grid' },
      { term: 'regenerative braking', means: 'using the motor as a generator to turn braking energy into electricity' },
    ],
    homework: {
      deed: 'Compare a hybrid with its gasoline twin and explain the gap',
      how: 'On fueleconomy.gov pick a model sold both as a hybrid and a gasoline-only car (many sedans and SUVs are). Write down city and highway mpg for each. Compute the percent gain in each case, and write two sentences on why the gain is bigger in one of them, using what you learned today.',
      link: 'https://www.fueleconomy.gov/feg/hybridtech.shtml',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'auto302-5',
    title: 'Practice: BMEP, BSFC and the engine map',
    minutes: 13,
    goals: [
      'Compare engines of different sizes with brake mean effective pressure',
      'Work out brake specific fuel consumption from a dyno reading',
      'Turn BSFC into efficiency and catch the usual unit slips',
    ],
    steps: [
      {
        say: "Unit two is practice. You learned the four strokes, torque, power and the engine map. Now we use them on real numbers until they are second nature.",
        board: {
          title: 'Practice: Comparing Engines',
          lines: [
            'BMEP: how hard each liter is worked',
            'BSFC: grams of fuel for each kilowatt-hour',
            'Efficiency from BSFC',
            'Where on the map an engine really runs',
          ],
        },
      },
      { say: "A big engine makes more torque than a small one simply because it is big. To compare them fairly, we divide the size out." },
      {
        say: "Brake mean effective pressure does that. It is the steady pressure that, pushing on the pistons, would give the measured torque.",
        board: {
          title: 'BMEP, four-stroke',
          lines: [
            'BMEP = 4π × T ÷ Vd   (T in N·m, Vd in m³)',
            '2.0 L, 200 N·m: 4π × 200 ÷ 0.002 = 1,257,000 Pa',
            '= 12.6 bar',
            'Non-turbo gasoline: about 10 to 13 bar',
            'Modern turbo gasoline: about 18 to 25 bar',
          ],
        },
      },
      { say: "The 4π is there because a four-stroke fires each cylinder once every two turns, which is 4π radians. A two-stroke would use 2π." },
      { say: "A diesel truck engine often runs 20 bar or more. A racing engine without a turbo may reach 14. The number tells you how much is asked of the metal." },
      {
        check: {
          ask: 'Engine A is 1.5 L and makes 250 N·m. Engine B is 3.0 L and makes 300 N·m. Which works each liter harder?',
          replies: ['B, it makes more torque', 'A, about 21 bar against 12.6', 'They are equal', 'B, about 25 bar against 12.6'],
          right: 1,
          why: 'A: 4π × 250 ÷ 0.0015 = 2.09 MPa, about 21 bar. B: 4π × 300 ÷ 0.003 = 1.26 MPa, 12.6 bar. A is a small turbo engine, doing more with each liter.',
        },
      },
      {
        say: "Next, how thirsty an engine is. Brake specific fuel consumption, BSFC, is the fuel burned per hour divided by the power made.",
        board: {
          title: 'BSFC',
          lines: [
            'BSFC = fuel flow ÷ power   (g/kWh)',
            'Dyno: 40 kW, fuel scale 10.0 kg/h = 10,000 g/h',
            'BSFC = 10,000 ÷ 40 = 250 g/kWh',
            'Lower is better. Best modern gasoline: about 210 to 240',
          ],
        },
      },
      {
        say: "BSFC turns straight into efficiency, if you know the fuel’s energy. Gasoline holds about 43 megajoules per kilogram, its lower heating value.",
        board: {
          title: 'Efficiency from BSFC',
          lines: [
            'η = 3,600 ÷ (BSFC × LHV)',
            'BSFC in g/kWh, LHV in MJ/kg',
            '250 g/kWh, 43 MJ/kg: 3,600 ÷ 10,750 = 0.335',
            'About 33.5% of the fuel’s energy reaches the shaft',
          ],
        },
      },
      { say: "Where does the 3,600 come from? One kilowatt-hour is 3.6 megajoules, and the grams and kilo- prefixes cancel to give it." },
      { say: "Work one yourself before the dyno. A BSFC of 300 grams per kilowatt-hour gives 3,600 divided by 12,900: about 28 percent." },
      { say: "Notice the pattern. Every 10 grams off the BSFC is worth about one point of efficiency in this range. Small numbers, big fuel bills." },
      {
        lab: {
          title: 'A run on the dynamometer',
          at: 1,
          intro: "Come to the engine stand. Dev has the engine coupled to the dynamometer. We hold it at a few points and read what it does.",
          steps: [
            { do: 'Hold 2,000 rpm at 120 N·m', see: 'The dyno screen shows 120 N·m and 2,000 rpm. The fuel scale beside it reads a flow of 6.5 kilograms an hour.' },
            {
              do: 'Work out the power at this point',
              ask: 'What power is the engine making?',
              replies: ['25.1 kW', '240 kW', '12.6 kW'],
              right: 0,
              why: 'ω = 2,000 × 0.1047 = 209 rad/s. P = 120 × 209 = 25.1 kW. Forgetting the 2π ÷ 60 gives 240,000 W: about ten times too big.',
            },
            {
              do: 'Work out the BSFC',
              ask: 'Fuel is 6.5 kg/h and power 25.1 kW. What is the BSFC?',
              replies: ['159 g/kWh', '259 g/kWh', '3.9 g/kWh'],
              right: 1,
              why: '6,500 g/h ÷ 25.1 kW = 259 g/kWh. A good mid-load figure for a gasoline engine.',
            },
            { do: 'Now hold 4,000 rpm at 60 N·m', see: 'The same 25 kW, but the throttle is barely open. The fuel scale now reads 7.6 kilograms an hour: about 300 g/kWh.' },
            {
              do: 'Compare the two points',
              ask: 'Why is the same power cheaper at low speed and high load?',
              replies: ['Less friction and less pumping against a nearly shut throttle', 'The spark is stronger at low speed', 'The dyno reads wrong at high speed'],
              right: 0,
              why: 'Friction grows with speed, and a nearly closed throttle makes the pistons pull against a vacuum. Low speed, high load sits nearer the map’s best island.',
            },
          ],
          record: 'In your own words: why did the same 25 kW cost more fuel at 4,000 rpm than at 2,000?',
          after: 'That is the whole case for tall gears and downsized turbo engines: run the engine slow and loaded, near its best island.',
        },
      },
      { say: "Now the mistakes people really make, so you can catch them in your own work." },
      {
        say: "Check every answer for size. If a car engine comes out at 600 kW or 3 percent efficient, a unit has slipped somewhere.",
        board: {
          title: 'Catching your own slips',
          lines: [
            'rpm must become rad/s: × 2π ÷ 60',
            'Liters must become m³: ÷ 1,000',
            'Fuel in kg/h must become g/h: × 1,000',
            'Sense check: cars 50 to 300 kW, 20 to 40 percent',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate finds an engine’s BSFC is 0.25. What is the most likely slip?',
          replies: ['Nothing, 0.25 is normal', 'The power should be in watts', 'Fuel was left in kg/h, so it is 0.25 kg/kWh, which is 250 g/kWh', 'The engine is broken'],
          right: 2,
          why: '0.25 kg/kWh is the same as 250 g/kWh. The number is fine; the unit was left off. Always write units on every line, and the slip shows itself.',
        },
      },
      { say: "One more trap: some sheets use the higher heating value, which counts the heat in the water vapor. It gives a lower efficiency. Say which you used." },
      { pause: 'Any questions so far? BMEP and BSFC are the two numbers engine engineers quote most, so make sure both feel solid.' },
      {
        solve: {
          title: 'From BSFC to efficiency',
          prompt: 'An engine’s best point has a BSFC of 240 g/kWh. Gasoline’s lower heating value is 43 MJ/kg. Using `η = 3,600 ÷ (BSFC × LHV)`, what is its efficiency, as a percent?',
          answer: 34.9,
          unit: '%',
          tolerance: 0.3,
          hints: [
            'Multiply first: 240 × 43 = 10,320.',
            '3,600 ÷ 10,320 = 0.349. Now make it a percent.',
          ],
          solution: 'BSFC × LHV = 240 × 43 = 10,320. η = 3,600 ÷ 10,320 = 0.349, or 34.9 percent. That is a good modern gasoline engine at its best island.',
          after: 'Right. An efficiency in the thirties for a gasoline engine at its best point: the sense check passes too.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what do BMEP and BSFC each tell you, and why divide by size or power?',
          example: 'BMEP tells how hard each liter is worked, so big and small engines can be compared. BSFC tells how much fuel each kilowatt-hour costs, so it shows efficiency at any size.',
        },
      },
    ],
    recap: [
      'BMEP = 4π × T ÷ Vd for a four-stroke. It compares engines of any size: about 10 to 13 bar without a turbo, 18 to 25 with one.',
      'BSFC is fuel flow divided by power, in g/kWh. Lower is better; the best gasoline engines reach about 210 to 240.',
      'Efficiency = 3,600 ÷ (BSFC × LHV). At 250 g/kWh and 43 MJ/kg that is about 33.5 percent.',
      'Write units on every line and sense-check the size of every answer. Most wrong answers are a unit that slipped.',
    ],
    words: [
      { term: 'BMEP', means: 'brake mean effective pressure: torque per unit of displacement, expressed as a pressure' },
      { term: 'BSFC', means: 'brake specific fuel consumption: grams of fuel per kilowatt-hour of shaft work' },
      { term: 'lower heating value', means: 'the energy a fuel releases when burned, not counting the heat in its water vapor' },
      { term: 'dynamometer', means: 'a machine that loads an engine and measures its torque and speed' },
      { term: 'pumping loss', means: 'work an engine spends pulling air past a partly closed throttle' },
    ],
    homework: {
      deed: 'Work out BMEP and peak efficiency for two real engines',
      how: '1. Pick two engines from makers’ spec pages: one without a turbo and one small turbo engine.\n2. Write down each one’s displacement and peak torque.\n3. Compute BMEP = 4π × T ÷ Vd for each, in bar (1 bar = 100,000 Pa).\n4. Search for a published best BSFC or peak thermal efficiency for either (makers often quote one), and convert between the two with η = 3,600 ÷ (BSFC × 43).\n5. Write three sentences on which engine works its liters harder, and why.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'auto302-6',
    title: 'Practice: mixture, fuel trims and the catalyst',
    minutes: 13,
    goals: [
      'Work out fuel flow from a mass airflow reading at any lambda',
      'Read short- and long-term fuel trims and say what they mean',
      'Tell a healthy catalyst from a worn one by its oxygen sensors',
    ],
    steps: [
      {
        say: "Today we practice the mixture: the numbers a technician or a calibrator reads off a scan tool, and what they say about the engine.",
        board: {
          title: 'Practice: Reading the Mixture',
          lines: [
            'Fuel from the mass airflow sensor',
            'Fuel trims: how hard the computer is correcting',
            'Two oxygen sensors and the catalyst',
            'Checking a reading against common sense',
          ],
        },
      },
      { say: "In lesson two you worked out airflow from displacement and speed. A real engine measures it directly, with a mass airflow sensor, the MAF." },
      {
        say: "Fuel follows from air. At lambda 1 the ratio is 14.7. At any other lambda, multiply 14.7 by lambda first to get the real ratio.",
        board: {
          title: 'Fuel from airflow',
          lines: [
            'Air-fuel ratio = λ × 14.7',
            'fuel = air ÷ air-fuel ratio',
            'MAF 20 g/s at λ = 1: 20 ÷ 14.7 = 1.36 g/s',
            'MAF 20 g/s at λ = 0.85: 20 ÷ 12.5 = 1.60 g/s',
            'Full-load enrichment uses about 18% more fuel here',
          ],
        },
      },
      { say: "That last line is why hard driving is so costly. Near full load many engines run rich, partly to keep the catalyst and valves from overheating." },
      {
        check: {
          ask: 'The MAF reads 12 g/s at idle in a warm engine, and lambda is 1. About how much fuel is injected each second?',
          replies: ['176 g/s', '0.82 g/s', '12 g/s', '8.2 g/s'],
          right: 1,
          why: '12 ÷ 14.7 = 0.82 g/s. Multiplying instead of dividing gives 176, which would empty a tank in a few minutes.',
        },
      },
      {
        say: "Now fuel trims. The computer has a base fuel table. When the oxygen sensor says the mix is off, it adds or takes away a percentage. That is the trim.",
        board: {
          title: 'Fuel trims',
          lines: [
            'Short-term trim (STFT): changes many times a second',
            'Long-term trim (LTFT): learned and kept over time',
            'Positive: adding fuel, so the engine read lean',
            'Negative: taking fuel away, so it read rich',
            'Healthy: total within about ±10 percent',
          ],
        },
      },
      { say: "Add the two for the total correction. Short-term +4 and long-term +16 means the computer adds about 20 percent more fuel than its table says." },
      { say: "A big positive total says air is getting in that the MAF never measured, or fuel is not arriving. Look at when it happens to tell which." },
      { say: "A leak is a fixed trickle of air, so it shows worst at idle. A weak fuel pump falls behind at high load, so that fault shows worst at speed." },
      { say: "A big negative total says too much fuel: a leaking injector, high fuel pressure, or a sensor reading wrong. Test before you replace anything." },
      {
        check: {
          ask: 'Total trim is +22% at idle but only +3% at 2,500 rpm. What is the most likely cause?',
          replies: ['A weak fuel pump', 'A clogged catalyst', 'A vacuum leak after the MAF', 'A rich mixture'],
          right: 2,
          why: 'A leak lets in a fixed trickle of unmeasured air. At idle that trickle is a large share of the total; at speed it is lost in the flow. A weak pump shows worst at high load instead.',
        },
      },
      {
        lab: {
          title: 'Scan tool on the running engine',
          at: 1,
          intro: "Back to the engine stand. Dev has a scan tool plugged into the engine computer. We watch the trims and the oxygen sensors live.",
          steps: [
            { do: 'Read the trims at a warm idle', see: 'Short-term trim flickers between −2 and +3 percent. Long-term trim reads +1 percent. A healthy engine, close to its base table.' },
            { do: 'Dev loosens a small vacuum hose', see: 'Within seconds short-term trim jumps to +15 percent. Over a minute, long-term trim climbs and short-term settles back toward zero.' },
            {
              do: 'Read the total now',
              ask: 'Short-term is +2 and long-term +14. What is the total correction?',
              replies: ['+12 percent', '+16 percent', '+28 percent'],
              right: 1,
              why: 'The two add: 2 + 14 = 16 percent more fuel than the base table. Long-term has learned the leak, so short-term no longer has to do the work.',
            },
            { do: 'Watch both oxygen sensors, hose refitted', see: 'The upstream sensor swings between about 0.1 and 0.9 volts, twice a second. The downstream one sits steady near 0.6 volts.' },
            {
              do: 'Read the downstream sensor',
              ask: 'Why is the downstream sensor steady while the upstream one swings?',
              replies: ['The downstream sensor is broken', 'A healthy catalyst stores oxygen and smooths the swings out', 'The engine has stopped trimming'],
              right: 1,
              why: 'A working catalyst stores and releases oxygen, so its outlet is steady. When it wears out, the downstream signal starts to copy the upstream one, and the computer sets a code.',
            },
          ],
          record: 'In your own words: how did the trims tell you about the leak, and how did long-term trim learn it?',
          after: 'That is exactly how a technician finds a vacuum leak: trims first, then a smoke test to see where the smoke comes out.',
        },
      },
      {
        say: "The computer watches the catalyst with that second sensor. When the downstream signal copies the upstream one, it sets a code, usually P0420.",
        board: {
          title: 'Two sensors, one verdict',
          lines: [
            'Upstream sensor: swings rich-lean, the control signal',
            'Downstream healthy: steady, the catalyst stores oxygen',
            'Downstream copying upstream: the catalyst is worn',
            'P0420: catalyst efficiency below threshold, bank 1',
          ],
        },
      },
      { say: "Never replace a catalyst on the code alone. A misfire, an exhaust leak or a lazy sensor can fake it, and a catalyst costs hundreds of dollars or more." },
      { say: "Check the order of work: misfires first, then exhaust leaks ahead of the sensors, then the sensors themselves, and only then the catalyst." },
      { say: "Last, check your reading against common sense. A warm engine at idle drawing 50 grams of air a second is not idling; recheck the sensor or the units." },
      { pause: 'Any questions so far? Trims confuse people because positive means the engine was lean. Ask if that sign still feels backward.' },
      {
        solve: {
          title: 'Fuel at a rich lambda',
          prompt: 'At full throttle the MAF reads 30 g/s and the engine runs at λ = 0.90. How much fuel is it injecting, in grams per second? (Use 14.7 for the stoichiometric ratio.)',
          answer: 2.27,
          unit: 'g/s',
          tolerance: 0.02,
          hints: [
            'The real air-fuel ratio is λ × 14.7 = 0.90 × 14.7.',
            'That is 13.23. Divide the 30 g/s of air by it.',
          ],
          solution: 'Air-fuel ratio = 0.90 × 14.7 = 13.23. Fuel = 30 ÷ 13.23 = 2.27 g/s. At λ = 1 it would be 30 ÷ 14.7 = 2.04 g/s, so running rich costs about 11 percent more fuel.',
          after: 'Good. Multiply lambda into the ratio first, then divide the air by it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a positive long-term fuel trim means, and one thing that could cause it.',
          look: ['lean', 'adding', 'fuel', 'leak', 'air', 'oxygen sensor'],
          model: 'A positive trim means the computer is adding fuel beyond its base table because the oxygen sensor reads lean. Unmeasured air from a vacuum leak, or too little fuel from a weak pump or dirty injectors, can cause it.',
        },
      },
    ],
    recap: [
      'Fuel = air ÷ (λ × 14.7). Rich running near full load can use about a tenth to a fifth more fuel than λ = 1.',
      'Fuel trims are the computer’s correction. Positive means it is adding fuel because it saw lean. Add short- and long-term for the total.',
      'A lean fault worst at idle points to a vacuum leak; worst at high load points to fuel delivery.',
      'A healthy catalyst keeps the downstream oxygen sensor steady. Check misfires and leaks before blaming the catalyst for P0420.',
    ],
    words: [
      { term: 'MAF sensor', means: 'mass airflow sensor: measures the grams of air entering the engine each second' },
      { term: 'fuel trim', means: 'the percentage the engine computer adds to or takes from its base fuel amount' },
      { term: 'vacuum leak', means: 'air entering the engine after the MAF, so it is never measured' },
      { term: 'oxygen storage', means: 'a catalyst’s ability to hold and release oxygen, smoothing the mixture' },
      { term: 'P0420', means: 'the common OBD-II code for catalyst efficiency below threshold on bank 1' },
    ],
    homework: {
      deed: 'Diagnose three fuel-trim cases on paper and check them against a guide',
      how: '1. On paper, make three cases: total trim +20% at idle and +3% at speed; +4% at idle and +18% under load; −15% everywhere.\n2. For each, write whether the engine read lean or rich, and two likely causes.\n3. Look up fuel trims in a free online guide or a repair manual from your library, and check your answers.\n4. Write one line on why you would test before replacing any part.\nStudy only: do not disconnect hoses on a running car.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'auto302-7',
    title: 'Practice: choosing gear ratios for a job',
    minutes: 14,
    goals: [
      'Find the overall ratio a vehicle needs to climb a given grade',
      'Space the gears between first and top by their ratio spread',
      'Check a gearing choice against speed, grade and engine limits',
    ],
    steps: [
      {
        say: "Today you pick gears for a vehicle, the way a powertrain engineer does. Lesson three gave you the tools: ratio, wheel force and road speed.",
        board: {
          title: 'Practice: Gearing a Vehicle',
          lines: [
            'First gear: set by the steepest climb and the launch',
            'Top gear: set by cruising speed and engine rpm',
            'The gears between: set by the ratio spread',
            'Then check every choice against the limits',
          ],
        },
      },
      { say: "Start with first gear. It must give enough force at the wheels to pull the loaded vehicle up the steepest hill it will meet, from a stop." },
      {
        say: "The force a hill needs is weight times the slope, plus rolling resistance. On a 20 percent grade, the sine of the angle is about 0.196.",
        board: {
          title: 'Force needed on a grade',
          lines: [
            'F = m g (sin θ + Crr cos θ)',
            '1,500 kg, 20% grade: sin θ ≈ 0.196, cos θ ≈ 0.98',
            'Crr = 0.012 (car tires on pavement)',
            'F = 1,500 × 9.81 × (0.196 + 0.012) ≈ 3,060 N',
          ],
        },
      },
      { say: "A 20 percent grade means 20 meters up for 100 across. It is not 20 degrees. That slip, using the percent as an angle, is common and costly." },
      { say: "Rolling resistance is small beside the hill. For car tires on pavement, Crr is about 0.01, so it adds about one percent of the weight." },
      {
        say: "Now turn force into a ratio. Wheel force is engine torque times overall ratio times efficiency, divided by wheel radius. Solve it for the ratio.",
        board: {
          title: 'The ratio first gear needs',
          lines: [
            'F = T × G × η ÷ r,  so  G = F × r ÷ (T × η)',
            'T = 200 N·m, r = 0.32 m, η = 0.90',
            'G = 3,060 × 0.32 ÷ (200 × 0.90) = 5.4',
            'That is the least for a steady climb. Real first gears:',
            'about 10 to 15 overall, for launch and spare margin',
          ],
        },
      },
      {
        check: {
          ask: 'A loaded van needs 5,000 N at its wheels on its steepest hill. Torque is 300 N·m, wheel radius 0.35 m, efficiency 0.90. What overall ratio at least?',
          replies: ['4.2', '6.5', '0.15', '17'],
          right: 1,
          why: 'G = 5,000 × 0.35 ÷ (300 × 0.90) = 1,750 ÷ 270 = 6.5. A real first gear would be lower still, so it can start on that hill with a load.',
        },
      },
      { say: "Top gear you met in lesson three: pick the cruising rpm you want at highway speed, near the efficient island, and solve for the ratio." },
      {
        say: "The gears between are spaced so each shift drops the engine by about the same fraction. The ratio spread is first divided by top.",
        board: {
          title: 'Spacing the gears',
          lines: [
            'Spread = first ÷ top',
            'Step between gears ≈ spread^(1 ÷ (n − 1))',
            'Six speeds, 4.0 to 0.64: spread 6.25, step 1.44',
            'Gears: 4.00, 2.78, 1.93, 1.34, 0.93, 0.64',
            'Ten-speed automatics: spread near 10, steps near 1.3',
          ],
        },
      },
      { say: "More gears means smaller steps, so the engine stays nearer its best island at every speed. That is why modern automatics have eight to ten." },
      { say: "Trucks go further: a heavy truck may carry 10 to 18 gears, because its engine has a narrow speed band and its load varies so much." },
      { say: "Write your own gearing as a small table: gear, ratio, overall ratio, road speed at peak power rpm. Mistakes jump out of a table." },
      {
        lab: {
          title: 'Counting the gearbox on the stand',
          at: 1,
          intro: "Come to the engine stand. A manual gearbox is bolted behind the cutaway engine, its case cut open. We count teeth and check the ratios.",
          steps: [
            { do: 'Count first gear’s teeth', see: 'The small input gear has 13 teeth. The big gear it drives has 46. A tag on the case says the final drive is 4.1.' },
            {
              do: 'Work out first gear’s overall ratio',
              ask: 'What is the overall ratio in first, gearbox times final drive?',
              replies: ['3.54', '14.5', '7.6'],
              right: 1,
              why: '46 ÷ 13 = 3.54 in the gearbox. Times the 4.1 final drive: 3.54 × 4.1 = 14.5 overall, in the usual range for a car’s first gear.',
            },
            { do: 'Turn the input 14.5 times in first', see: 'Dev counts with you. The output flange, standing in for the wheels, turns exactly once.' },
            {
              do: 'Shift to top and count its teeth',
              ask: 'Top is 0.70 in the gearbox. What is the spread, first ÷ top?',
              replies: ['5.1', '2.5', '10.2'],
              right: 0,
              why: '3.54 ÷ 0.70 = 5.06, about 5.1. A five- or six-speed manual typically spreads 5 to 6.',
            },
          ],
          record: 'In your own words: how does counting teeth tell you a gear’s ratio, and how do you get the overall ratio?',
          after: 'Ratios are just tooth counts divided. Check them by turning the shaft whenever you can.',
        },
      },
      { say: "Last, check the choice against every limit. Does first gear spin the tires? Does top gear hold highway speed into a headwind without dropping a gear?" },
      { say: "And check the engine. In first at peak rpm, is the road speed sensible? In top at the speed limit, is the engine above its lugging speed?" },
      {
        check: {
          ask: 'You choose a very tall top gear for low cruising rpm. What is the most likely problem?',
          replies: ['The engine over-revs on the highway', 'First gear will be too weak', 'Small hills force a downshift, so the gain is partly lost', 'The tires wear faster'],
          right: 2,
          why: 'At low rpm in a tall gear there is little force in reserve. A small grade or headwind needs more, so the transmission drops a gear and the engine spins faster after all.',
        },
      },
      { pause: 'Any questions so far? Grade force and the ratio spread are the two new pieces today. Ask about either.' },
      {
        solve: {
          title: 'The least first-gear ratio',
          prompt: 'A 1,200 kg car must climb a hill needing 2,500 N at the wheels. Its engine gives 160 N·m, wheel radius is 0.30 m and the driveline is 90 percent efficient. Using `G = F × r ÷ (T × η)`, what overall ratio does it need at least?',
          answer: 5.21,
          tolerance: 0.05,
          hints: [
            'Top line: 2,500 × 0.30 = 750.',
            'Bottom line: 160 × 0.90 = 144. Now divide.',
          ],
          solution: 'G = 2,500 × 0.30 ÷ (160 × 0.90) = 750 ÷ 144 = 5.21. A real first gear would be about twice that, to launch briskly and carry a load.',
          after: 'Right. That is the floor. Real designs add margin above it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what sets first gear, what sets top gear, and what sets the gears in between?',
          example: 'First gear is set by the steepest hill and a brisk launch. Top gear by the rpm I want at highway speed. The rest are spaced by the spread so each shift drops the rpm by a similar fraction.',
        },
      },
    ],
    recap: [
      'The force to climb a grade is m g (sin θ + Crr cos θ). A 20 percent grade is a slope of 0.2, not 20 degrees.',
      'The least ratio for a climb is G = F × r ÷ (T × η). Real first gears carry about twice that for launch and load.',
      'Ratio spread is first ÷ top. Gears are spaced by a step of about spread^(1 ÷ (n − 1)).',
      'A very tall top gear saves fuel only if the engine has enough reserve to hold it on hills and in wind.',
    ],
    words: [
      { term: 'grade', means: 'the rise over the run of a road, as a percent: 20 percent is 20 m up per 100 m across' },
      { term: 'overall ratio', means: 'the gearbox ratio times the final drive ratio' },
      { term: 'ratio spread', means: 'first gear’s ratio divided by top gear’s' },
      { term: 'rolling resistance', means: 'the drag of tires flexing as they roll, about 1 percent of weight for a car' },
      { term: 'gear step', means: 'the ratio between two neighboring gears' },
    ],
    homework: {
      deed: 'Check a real car’s first gear against a steep hill and its gear spacing',
      how: '1. Find a car’s gear ratios, final drive, tire size and peak torque from its maker’s spec sheet or a published review.\n2. Compute the overall ratio in first and the force at the wheels: F = T × G × 0.9 ÷ r.\n3. Work out the steepest grade it could climb at that force (with its weight), and compare with a steep local hill’s published grade.\n4. Compute the spread and the average gear step, and list the actual steps.\n5. Write two sentences on whether the gears are evenly spaced.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'auto302-8',
    title: 'Practice: hybrid energy accounting',
    minutes: 13,
    goals: [
      'Work out fuel saved with gallons per mile, not miles per gallon',
      'Follow energy through a hybrid, counting every loss',
      'Explain load-point shifting and when it pays',
    ],
    steps: [
      {
        say: "Last practice lesson. You know the hybrid layouts from lesson four. Now we account for the energy and the fuel, the way a hybrid team does.",
        board: {
          title: 'Practice: Hybrid Accounting',
          lines: [
            'Fuel saved: count gallons, not mpg',
            'Every pass through the battery costs energy',
            'Load-point shifting: run the engine where it is good',
            'Check the claim against the losses',
          ],
        },
      },
      { say: "First a trap that catches buyers and engineers alike. Miles per gallon is upside down for comparing fuel used." },
      { say: "Count fuel the way the pump does, in gallons. Then the right comparison is obvious, and the wrong one stops fooling you." },
      {
        say: "Fuel used is miles divided by mpg. So going from 10 to 20 mpg saves far more fuel than going from 30 to 50, over the same miles.",
        board: {
          title: 'The mpg illusion',
          lines: [
            '10,000 miles at 10 mpg: 1,000 gallons; at 20: 500',
            'Saved: 500 gallons',
            '10,000 miles at 30 mpg: 333 gallons; at 50: 200',
            'Saved: 133 gallons',
            'Europe uses liters per 100 km for this reason',
          ],
        },
      },
      {
        check: {
          ask: 'A fleet can upgrade one vehicle. Which saves more fuel over 15,000 miles?',
          replies: ['A van from 15 to 20 mpg', 'A car from 40 to 55 mpg', 'They save the same', 'It cannot be told'],
          right: 0,
          why: 'Van: 1,000 − 750 = 250 gallons saved. Car: 375 − 273 = 102 gallons. The bigger jump in mpg saves less, because the car used little fuel to begin with.',
        },
      },
      {
        say: "Now follow the energy. Each time power goes into the battery and back out, losses take a share: the generator, the inverter, the battery, the motor.",
        board: {
          title: 'The round trip through the battery',
          lines: [
            'Generator 0.93 × inverter 0.97 × battery in 0.97',
            '× battery out 0.97 × inverter 0.97 × motor 0.93',
            'Round trip ≈ 0.76',
            'About a quarter is lost on the way through',
          ],
        },
      },
      { say: "So a hybrid should send power straight from engine to wheels when it can, and store energy only when that gains more than the round trip loses." },
      { say: "Real numbers vary by design, but a round trip of 70 to 85 percent is typical. Use the maker’s data when you have it, and say what you assumed." },
      {
        say: "Here is when it gains. At light load a gasoline engine is poor, maybe 400 grams per kilowatt-hour. Near its island it is perhaps 250.",
        board: {
          title: 'Load-point shifting',
          lines: [
            'Car needs 10 kW. Engine alone: BSFC 400 g/kWh',
            'Instead run the engine at 25 kW: BSFC 250 g/kWh',
            'Extra 15 kW charges the battery',
            'Later the car runs on battery, engine off',
            'Pays if 250 ÷ 0.76 still beats 400: 329 < 400',
          ],
        },
      },
      { say: "That inequality is the whole idea. Stored energy costs the island’s BSFC divided by the round trip. If that beats light-load BSFC, store it." },
      { say: "Work the example: 250 divided by 0.76 is 329 grams per kilowatt-hour. That beats 400, so storing pays here, by about a sixth." },
      {
        check: {
          ask: 'At highway cruise the engine already runs at 260 g/kWh. Round trip is 0.76. Does load-point shifting pay?',
          replies: ['Yes, always', 'No: 260 ÷ 0.76 is 342, worse than 260 straight to the wheels', 'Yes: 260 × 0.76 is 198', 'Only uphill'],
          right: 1,
          why: 'Stored energy would cost 342 g/kWh, more than the 260 of driving directly. So on the highway a hybrid mostly drives from the engine, and gains little.',
        },
      },
      {
        say: "Braking energy is the free kind: it cost nothing extra to make. That, plus engine-off at stops, gives most of a hybrid’s city gain.",
        board: {
          title: 'Where the city gain comes from',
          lines: [
            'Braking energy recovered: free fuel',
            'Engine off at stops and crawling: no idle fuel',
            'Light loads on the motor: no poor-BSFC running',
            'Smaller engine on an efficient cycle (Atkinson)',
          ],
        },
      },
      { say: "Check every hybrid claim this way. Ask where the energy came from, how many times it went through the battery, and what each pass cost." },
      { say: "A claim of 90 percent saved in town deserves doubt. Where did that energy come from? Usually a plug: a plug-in’s story, not a plain hybrid’s." },
      { pause: 'Any questions so far? The mpg illusion and the round trip are the two ideas to keep. Ask about either.' },
      {
        solve: {
          title: 'Gallons saved in a year',
          prompt: 'A driver covers 12,000 miles a year. Her current car gets 30 mpg; the hybrid version gets 50 mpg. How many gallons a year would she save?',
          answer: 160,
          unit: 'gallons',
          hints: [
            'Gallons now: 12,000 ÷ 30.',
            'That is 400. Gallons with the hybrid: 12,000 ÷ 50 = 240. Subtract.',
          ],
          solution: 'Now: 12,000 ÷ 30 = 400 gallons. Hybrid: 12,000 ÷ 50 = 240 gallons. Saved: 400 − 240 = 160 gallons a year. At $3.50 a gallon, about $560.',
          after: 'Right. Gallons, not mpg, are what the wallet and the air feel.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words when a hybrid should store engine power in its battery, and when it should not.',
          look: ['light load', 'BSFC', 'round trip', 'losses', 'battery', 'efficient'],
          model: 'Store it when the engine would otherwise run at a light, inefficient load: running harder near the island and storing the extra costs less fuel, even after round-trip losses. Do not when the engine is already efficient, as on the highway.',
        },
      },
    ],
    recap: [
      'Fuel used is miles ÷ mpg. Compare in gallons per mile or liters per 100 km; big mpg gains on thrifty cars save less than they seem.',
      'Each pass through the battery loses energy; a round trip near 0.76 is typical. Send power straight to the wheels when you can.',
      'Load-point shifting pays when island BSFC ÷ round-trip efficiency beats light-load BSFC.',
      'Most city gains come from braking energy, engine-off at stops, and never running the engine lightly loaded.',
    ],
    words: [
      { term: 'mpg illusion', means: 'the mistake of judging fuel saved by mpg instead of by gallons used' },
      { term: 'round-trip efficiency', means: 'the share of energy that comes back out after being stored and released' },
      { term: 'load-point shifting', means: 'running the engine harder than needed and storing the extra, to keep it efficient' },
      { term: 'Atkinson cycle', means: 'an engine that closes its intake valve late, trading power for efficiency; common in hybrids' },
    ],
    homework: {
      deed: 'Work out the yearly gallons and cost of two cars in your own life',
      how: '1. Choose two real models you could drive (yours, a family car, or two you might buy), and look up each one’s combined mpg on fueleconomy.gov.\n2. Estimate your yearly miles (from an odometer over a month, or a guess you write down).\n3. Compute gallons a year for each, the gallons saved, and the cost at your local fuel price.\n4. Repeat with a hybrid version if one exists.\n5. Write two lines on whether the mpg gap or the gallons gap would decide it.',
      link: 'https://www.fueleconomy.gov/feg/findacar.shtml',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'auto302-9',
    title: 'On the job: a dyno test and its report',
    minutes: 14,
    goals: [
      'Plan a fair before-and-after test on an engine dynamometer',
      'Correct power to standard air and judge a gain against run-to-run scatter',
      'Write a short test report that claims only what the data shows',
    ],
    steps: [
      {
        say: "Unit three is the job. Marcus runs a small performance shop. A customer asks: did the new intake really add power? You are the test engineer.",
        board: {
          title: 'On the Job: The Dyno Test',
          lines: [
            'The request: did the new intake add power?',
            'The tools: a dynamometer, a test plan, a spreadsheet',
            'The standard: SAE J1349, power corrected to standard air',
            'The result: a short test report Marcus can act on',
          ],
        },
      },
      { say: "Real engines are tested on a dynamometer. An engine dyno holds the bare engine on a stand; a chassis dyno has the whole car drive rollers." },
      { say: "Either way the dyno loads the engine like a hill would, while a computer records torque, speed, temperatures and pressures many times a second." },
      { say: "Before any run you write a test plan. It names what changes, what stays the same, how many runs, and what result counts as a real gain." },
      { say: "Writing the threshold first keeps you honest. Decide now that a gain must beat the scatter between runs, before you see the after numbers." },
      {
        say: "The plan matters because engines drift. Hot air, a warm intake, even a different tank of fuel all move the numbers a little.",
        board: {
          title: 'A fair test plan',
          lines: [
            'Change one thing only: the intake',
            'Same fuel, same coolant temperature, same rpm sweep',
            'At least three runs before, three after',
            'Log air temperature, pressure and humidity',
            'Decide the threshold for a real gain in advance',
          ],
        },
      },
      {
        say: "Air matters most. Hot or thin air holds less oxygen, so the engine makes less. SAE J1349 corrects power to standard air, 25 °C and 99 kPa dry.",
        board: {
          title: 'Correcting to standard air',
          lines: [
            'Corrected power = observed power × correction factor',
            'SAE J1349 standard: 25 °C, 99 kPa dry air',
            'Hot afternoon: factor above 1. Cool morning: below 1',
            'Always say which standard a number is corrected to',
          ],
        },
      },
      {
        check: {
          ask: 'The before runs were on a cool morning and the after runs on a hot afternoon. What happens if you compare raw, uncorrected power?',
          replies: ['Nothing, air does not matter', 'The intake looks better than it is', 'The intake looks worse than it is', 'The dyno breaks'],
          right: 2,
          why: 'Hot air holds less oxygen, so the after runs lose power for reasons that have nothing to do with the intake. Correct both to standard air, or the test is unfair.',
        },
      },
      { say: "Test cells are dangerous places, so the job comes with rules. Spinning couplings, hot exhaust and fuel all sit within reach." },
      {
        say: "Follow the cell’s rules every run. Most shops post them by the door and train you before you may run the dyno alone.",
        board: {
          title: 'Test cell safety',
          lines: [
            'Exhaust extraction on before the engine starts',
            'Guards on every coupling; never stand in line with it',
            'Hearing protection; fire extinguisher at hand',
            'Know where the emergency stop is before you start',
          ],
        },
      },
      {
        lab: {
          title: 'Three runs before, three after',
          at: 1,
          intro: "Come to the engine stand. Dev has the dyno ready, the intake swap done, and the six runs logged. Let’s read them as an engineer would.",
          steps: [
            { do: 'Read the corrected peak power, before', see: 'Three runs with the old intake: 148, 150 and 149 kW, corrected to SAE J1349. Their average is 149 kW.' },
            { do: 'Read the corrected peak power, after', see: 'Three runs with the new intake: 152, 151 and 153 kW. Their average is 152 kW.' },
            {
              do: 'Work out the gain',
              ask: 'The averages are 149 and 152 kW. What is the gain as a percent?',
              replies: ['3 percent', '2.0 percent', '0.2 percent'],
              right: 1,
              why: '152 − 149 = 3 kW. 3 ÷ 149 = 0.020, or 2.0 percent. The 3 is in kilowatts, not percent.',
            },
            {
              do: 'Compare with the scatter',
              ask: 'Runs within each set differ by about ±1 kW. Is the 3 kW gain real?',
              replies: ['Yes: the two sets do not overlap, though the gain is small', 'No: any gain under 10 kW is noise', 'It cannot be told from six runs'],
              right: 0,
              why: 'The lowest after run, 151, beats the highest before run, 150. So the gain is likely real. It is small, and the report should say so plainly.',
            },
          ],
          record: 'In your own words: why do you need several runs, and how did you decide the gain was real?',
          after: 'That is honest testing: corrected, repeated, and compared with the scatter. Many advertised gains would not pass it.',
        },
      },
      { say: "Now the report. Marcus will read the first two lines and maybe nothing else. Put the answer and the number there." },
      { say: "Keep the raw runs and the corrected ones in the spreadsheet you hand over. Anyone should be able to check your arithmetic from them." },
      {
        say: "Then the method in one line, the data in a small table, and the limits: what you did not test, such as fuel economy or the part at full heat.",
        board: {
          title: 'A short test report',
          lines: [
            'Answer first: a 2 percent gain, about 3 kW',
            'Method: six runs, corrected to SAE J1349',
            'Data: a table of each run',
            'Limits: what was not tested',
          ],
        },
      },
      { say: "Never round a small gain up into a big claim. If the customer later finds it was 2 percent, not 10, the shop’s name pays for it." },
      {
        check: {
          ask: 'The gain is 2.0 percent. Marcus wants the shop’s ad to say “up to 10 percent more power.” What do you tell him?',
          replies: ['Fine, “up to” covers it', 'Our tests showed about 2 percent, so the ad should say that, or nothing', 'Say 5 percent as a compromise', 'Leave the number out but imply a big gain'],
          right: 1,
          why: 'A claim must rest on the data. Advertising a gain you measured as 2 percent as “up to 10” is misleading, and false advertising can bring legal trouble as well as lost trust.',
        },
      },
      { pause: 'Any questions so far? Correction, repeats and honest reporting are the whole job here. Ask about any of them.' },
      {
        solve: {
          title: 'Correcting a hot-day run',
          prompt: 'A run on a hot afternoon reads 140 kW observed. The dyno’s SAE J1349 correction factor for that air is 1.04. What is the corrected power, in kW?',
          answer: 145.6,
          unit: 'kW',
          tolerance: 0.3,
          hints: [
            'Corrected = observed × correction factor.',
            '140 × 1.04.',
          ],
          solution: 'Corrected = 140 × 1.04 = 145.6 kW. The hot air cost the engine about 5.6 kW that the standard-air number gives back.',
          after: 'Good. Correct every run the same way before you compare any of them.',
        },
      },
      {
        code: {
          title: 'The test report email',
          kind: 'write',
          prompt: 'Write the report to Marcus in 60 to 140 words: the answer and the gain first, how you tested, and one limit of the test.',
          starter: 'Marcus, the intake is great.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives the gain as a number', uses: '2(\\.0)? ?(percent|%)|3 ?kW', flags: 'i' },
            { name: 'Says how many runs', uses: 'three|six|3 runs|6 runs', flags: 'i' },
            { name: 'Names the correction standard', uses: 'J1349|correct', flags: 'i' },
            { name: 'States a limit', uses: 'limit|did not|not test|only', flags: 'i' },
          ],
          hints: [
            'Open with the answer: The new intake added about 2 percent, roughly 3 kW at peak.',
            'Then: three runs before and three after, corrected to SAE J1349, no overlap between sets. Then one thing you did not test, such as fuel economy.',
          ],
          solution: 'Marcus, the new intake added about 2 percent at peak, roughly 3 kW, from 149 to 152 kW. We ran three pulls before and three after on the engine dyno, all corrected to SAE J1349 standard air. Runs in each set agreed within about 1 kW, and the sets did not overlap, so the gain looks real but small. We did not test fuel economy or heat soak after long driving, so I would not claim anything about either. I suggest the shop quote 2 percent.',
          review: 'Look for the answer and the number first, a one-line method with repeats and correction, honest wording about the size, and a stated limit.',
          after: 'That is a report a shop can stand behind. Keep that order: answer, method, data, limits.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four things a fair before-and-after engine test must have.',
          example: 'Only one change, several runs each way, power corrected to a standard like SAE J1349, and a threshold for a real gain chosen before the test.',
        },
      },
    ],
    recap: [
      'A fair test changes one thing, repeats runs, logs the air and decides in advance what counts as a real gain.',
      'Correct power to standard air (SAE J1349: 25 °C, 99 kPa dry) before comparing runs from different days.',
      'A gain is likely real when the two sets of runs do not overlap. Report its true size, even when it is small.',
      'In the test cell: extraction on, guards on, hearing protection, and know the emergency stop. Reports lead with the answer.',
    ],
    words: [
      { term: 'engine dynamometer', means: 'a stand that loads a bare engine and measures its torque and speed' },
      { term: 'chassis dynamometer', means: 'rollers the whole vehicle drives on, measuring power at the wheels' },
      { term: 'correction factor', means: 'a multiplier that adjusts measured power to standard air conditions' },
      { term: 'SAE J1349', means: 'the SAE standard for rating engine power, corrected to 25 °C and 99 kPa dry air' },
      { term: 'test plan', means: 'a written plan of what is changed, held constant and measured, and what result counts' },
      { term: 'scatter', means: 'the spread between repeated measurements of the same thing' },
    ],
    homework: {
      deed: 'Critique a published dyno claim and write a fair test plan for it',
      how: '1. Find a published before-and-after dyno chart for an engine part (a magazine test or a maker’s page).\n2. Write down what it claims, and check: how many runs, what correction standard, what else changed.\n3. Write a one-page test plan that would test the claim fairly: one change, repeats, air logged, the threshold for a real gain.\n4. Write three lines on whether the published claim would pass your plan.\nPaper work only: dyno runs are done by trained people in a proper test cell.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'auto302-10',
    title: 'On the job: a check-engine light in the service bay',
    minutes: 14,
    goals: [
      'Use an OBD-II scan tool, its codes, freeze frame and fuel trims to find a fault',
      'Follow the service bay’s safety rules and get a customer’s approval first',
      'Write a repair order a customer can understand: concern, cause, correction',
    ],
    steps: [
      {
        say: "Today you are a technician. Ms. Alvarez drives in: her check-engine light is on and the car idles roughly. She wants to know what is wrong.",
        board: {
          title: 'On the Job: The Check-Engine Light',
          lines: [
            'The customer: a light on and a rough idle',
            'The tools: a scan tool, freeze frame, a smoke machine',
            'The rules: safety in the bay, approval before work',
            'The result: a repair order she can understand',
          ],
        },
      },
      { say: "In the U.S. every car and light truck since the 1996 model year has OBD-II: a standard plug under the dash and standard codes." },
      {
        say: "You plug in the scan tool and read three things before touching anything else: the codes, the freeze frame and the live data.",
        board: {
          title: 'What the scan tool tells you',
          lines: [
            'Codes: P0171, system too lean, bank 1',
            'Freeze frame: idle, warm engine, when it was set',
            'Live data: total trim +24% at idle, +4% at 2,500 rpm',
            'Readiness monitors: which self-tests have run',
          ],
        },
      },
      { say: "A code is a symptom, not a diagnosis. P0171 means the computer ran out of room to add fuel. It does not say why." },
      { say: "Lean can come from a vacuum leak, a dirty airflow sensor, a weak fuel pump or a clogged injector. The data narrows it; a test proves it." },
      {
        check: {
          ask: 'The trims are +24% at idle and +4% at 2,500 rpm. Which test do you do next?',
          replies: ['Replace the oxygen sensor', 'A smoke test for a vacuum leak', 'Replace the catalytic converter', 'Clear the code and send her home'],
          right: 1,
          why: 'Lean worst at idle points to unmeasured air, as you practiced in lesson six. A smoke test shows a leak directly. Replacing parts on a guess costs her money and may not fix it.',
        },
      },
      { say: "A steady light means a fault to fix soon. A flashing light means a severe misfire now: stop driving, or the catalyst can overheat and fail." },
      { say: "Before any test with the engine running, the bay’s safety rules apply. Exhaust gas is carbon monoxide, which you cannot see or smell." },
      {
        say: "These are the rules most shops post and train every new technician on. Follow them even when you are in a hurry.",
        board: {
          title: 'Safety in the service bay',
          lines: [
            'Engine running: exhaust hose on the tailpipe, or outdoors',
            'Never run an engine in a closed garage',
            'Parking brake on, wheels chocked, in park or neutral',
            'Keep hands clear: cooling fans can start by themselves',
            'Manifolds and exhaust burn: let them cool first',
          ],
        },
      },
      {
        lab: {
          title: 'Smoke testing the intake',
          at: 1,
          intro: "Come to the engine stand. Dev has fitted the smoke machine to the intake. It fills the intake with a harmless visible vapor at low pressure.",
          steps: [
            { do: 'Seal the intake opening and start the smoke', see: 'Pale vapor fills the intake. After a few seconds a thin wisp curls out from under a rubber hose behind the throttle body.' },
            {
              do: 'Trace the wisp',
              ask: 'The wisp comes from a split in the hose to the crankcase vent valve. Why does that make the engine run lean?',
              replies: ['Air leaks in after the MAF, so it is never measured', 'Fuel leaks out of it', 'It blocks the exhaust'],
              right: 0,
              why: 'Air sucked through the split skips the airflow sensor, so the computer injects too little fuel for the real air. That is the lean condition the trims showed.',
            },
            { do: 'Fit a new hose and recheck', see: 'No smoke escapes anywhere. Started again, the idle is smooth; total trim falls to about +3 percent within a few minutes.' },
            {
              do: 'Decide what to do with the code',
              ask: 'The repair is done. What do you do with the stored code?',
              replies: ['Leave it, it will go away someday', 'Clear it, then confirm the fix with a test drive and the monitors', 'Clear it before the repair'],
              right: 1,
              why: 'Clear it after the fix, then verify: a drive, normal trims and the monitors complete. Clearing before fixing only hides the fault and erases the freeze frame.',
            },
          ],
          record: 'In your own words: how did the scan data point you to the smoke test, and how did you prove the fix?',
          after: 'Test, find, fix, verify. That order separates a technician from a parts replacer.',
        },
      },
      { say: "Now the customer side. Before any repair you give an estimate and get her approval. In many states the law requires a written estimate; check yours." },
      { say: "If the job turns out bigger than the estimate, you stop and call her before going on. Never do and bill work she did not approve." },
      {
        say: "The repair order tells the story in three parts, the three Cs. Write them so she can follow, without jargon she cannot check.",
        board: {
          title: 'The repair order: three Cs',
          lines: [
            'Concern: what she noticed, in her words',
            'Cause: what you found and how you found it',
            'Correction: what you did, and how you verified it',
            'Plain words; codes in brackets for the next technician',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best line for the cause on her repair order?',
          replies: ['Bad sensor', 'P0171', 'Split crankcase vent hose let in unmeasured air; found by smoke test', 'Engine issue, fixed'],
          right: 2,
          why: 'It says what was wrong and how it was found, in words she can follow. A bare code or “bad sensor” tells her nothing and invites distrust.',
        },
      },
      { say: "Shops also check technical service bulletins, the maker’s notes on known problems, and recalls by VIN. A free recall repair beats a paid one." },
      { say: "Technicians prove their skill with ASE certification in the U.S.: written tests plus work experience. Many shops pay more for it." },
      { pause: 'Any questions so far? Scan data, safety, approval and the three Cs make up the whole visit. Ask about any of them.' },
      {
        solve: {
          title: 'The estimate',
          prompt: 'The shop charges $140 an hour. Diagnosis took 1.0 hour, replacing the hose takes 0.5 hour, and the hose costs $38. What is the total estimate before tax, in dollars?',
          answer: 248,
          unit: 'dollars',
          hints: [
            'Labor hours: 1.0 + 0.5 = 1.5.',
            '1.5 × 140 = 210. Add the part.',
          ],
          solution: 'Labor: 1.5 hours × $140 = $210. Part: $38. Total: $210 + $38 = $248 before tax.',
          after: 'Right. Show her the labor and the part on separate lines, so she sees where the money goes.',
        },
      },
      {
        code: {
          title: 'The repair order',
          kind: 'write',
          prompt: 'Write Ms. Alvarez’s repair order in 50 to 120 words, under the headings Concern, Cause and Correction, in plain words.',
          starter: 'Fixed the car.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Has a Concern', uses: 'Concern', flags: 'i' },
            { name: 'Has a Cause', uses: 'Cause', flags: 'i' },
            { name: 'Has a Correction', uses: 'Correction', flags: 'i' },
            { name: 'Says how the fix was verified', uses: 'verif|test drive|confirm|recheck', flags: 'i' },
          ],
          hints: [
            'Concern: check-engine light on and a rough idle, as she told you.',
            'Cause: the split vent hose, found by a smoke test after the scan tool showed a lean code. Correction: new hose, code cleared, verified by a drive and normal trims.',
          ],
          solution: 'Concern: Customer reports the check-engine light is on and the engine idles roughly.\n\nCause: The scan tool showed a lean code (P0171), worst at idle. A smoke test found a split in the crankcase vent hose, letting in air the engine could not measure.\n\nCorrection: Replaced the vent hose. Cleared the code, then verified the repair with a test drive; the idle is smooth and the fuel trims are back to normal.',
          review: 'Look for the three headings, plain words a customer can follow, the code kept for the next technician, and a clear statement of how the fix was verified.',
          after: 'Clear, honest and checkable. Customers come back to shops that write like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what four steps take you from a check-engine light to a car you can hand back?',
          example: 'Read the codes, freeze frame and live data. Test to find the real cause. Get approval and fix it. Clear the code and verify with a drive and the trims.',
        },
      },
    ],
    recap: [
      'OBD-II (U.S. cars since 1996) gives codes, freeze frame and live data. A code is a symptom; test to find the cause.',
      'Running engines need exhaust extraction or open air, never a closed garage. Chock the wheels and mind fans and hot exhaust.',
      'Give an estimate and get approval before work; stop and call if the job grows. Many states require a written estimate.',
      'Write the repair order as concern, cause and correction, and verify the fix before you hand the car back.',
    ],
    words: [
      { term: 'OBD-II', means: 'the standard on-board diagnostics on U.S. cars and light trucks since 1996' },
      { term: 'freeze frame', means: 'a snapshot of engine data stored when a fault code was set' },
      { term: 'readiness monitor', means: 'a self-test the engine computer runs; inspections check that they are complete' },
      { term: 'smoke test', means: 'filling the intake with harmless vapor to see where air leaks in' },
      { term: 'three Cs', means: 'concern, cause and correction: how a repair order tells the job' },
      { term: 'technical service bulletin', means: 'a maker’s note to shops about a known problem and its fix' },
    ],
    homework: {
      deed: 'Write a three-Cs repair order for a real fault code and check its recalls',
      how: '1. If a car you drive has its check-engine light on, many U.S. parts stores will read the code free; otherwise pick P0171 or P0420.\n2. Look up the code’s meaning and three common causes in a free online guide or a library repair manual.\n3. Write a repair order with Concern, Cause and Correction for the likeliest cause, in plain words.\n4. Look up the car’s open recalls by its VIN on nhtsa.gov (or a sample car’s) and note any.\nDo not run an engine in a garage or repair anything yourself unless you are trained.',
      link: 'https://www.nhtsa.gov/recalls',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'auto302-11',
    title: 'On the job: re-gearing a delivery fleet',
    minutes: 14,
    goals: [
      'Work out how an axle ratio change moves cruise rpm and wheel force',
      'Estimate fuel saved and payback in a spreadsheet, with a pilot to test it',
      'Write a memo that recommends a decision and names its risks',
    ],
    steps: [
      {
        say: "Dana manages forty delivery vans that spend most of the day on the highway. A supplier says a taller axle ratio will save fuel. She asks you to check.",
        board: {
          title: 'On the Job: Re-gearing a Fleet',
          lines: [
            'The request: will a taller axle ratio save fuel?',
            'The tools: specs, a spreadsheet, a pilot test',
            'The checks: hills, loads, warranty, the speedometer',
            'The result: a memo with a recommendation',
          ],
        },
      },
      { say: "Taller means a numerically lower ratio. Swapping 4.10 gears for 3.55 in the rear axle turns the engine slower at every road speed." },
      { say: "On many vans and pickups the axle ratio is a factory option, and a shop can swap the gear set later. It is a real, common choice." },
      {
        say: "Engine speed at a given road speed is proportional to the overall ratio. So the new rpm is the old one times the ratio of the two axles.",
        board: {
          title: 'What the change does',
          lines: [
            'New rpm = old rpm × 3.55 ÷ 4.10',
            '2,400 rpm at 65 mph becomes about 2,080',
            'Wheel force in every gear also falls by 13 percent',
            'Lower rpm: less friction, nearer the island',
            'Less force: slower climbs, more downshifts',
          ],
        },
      },
      {
        check: {
          ask: 'The vans cruise at 2,400 rpm with 4.10 gears. About what will they cruise at with 3.73 gears?',
          replies: ['2,640 rpm', '2,180 rpm', '1,900 rpm', '2,400 rpm'],
          right: 1,
          why: '2,400 × 3.73 ÷ 4.10 = 2,183 rpm. Engine speed scales with the ratio; a lower numeric ratio means a lower rpm.',
        },
      },
      { say: "Next, the real question: fuel. The engine map from unit one and the practice in lesson seven both say lower cruise rpm usually helps, but by how much?" },
      { say: "Published results for axle changes on highway trucks are often a few percent. Treat any supplier’s figure as a claim to test, not a fact." },
      { say: "Where would a saving come from? Less friction at lower rpm, and a better spot on the map. If it already cruises near its island, little is left." },
      {
        say: "Put it in a spreadsheet, one labeled cell for each input, so Dana can change any of them and see the answer move.",
        board: {
          title: 'The spreadsheet',
          lines: [
            'Gallons a van a year: 3,000',
            'Fuel saved: 4 percent (the claim, to be tested)',
            'Fuel price: $3.50 a gallon',
            'Cost to re-gear one van: $1,800, parts and labor',
            'Payback = cost ÷ yearly savings',
          ],
        },
      },
      { say: "Then the checks a careful engineer makes. With full loads, can the vans still climb the steepest hill on their routes without laboring?" },
      {
        say: "There is more than fuel to check. Each item here has stopped a fleet change that looked good on paper.",
        board: {
          title: 'Checks before any change',
          lines: [
            'Hills and full loads: is there force enough?',
            'Speedometer and shift points: must be reprogrammed',
            'Warranty: ask the maker before changing the axle',
            'Drivers: will they drive differently?',
          ],
        },
      },
      { say: "That speedometer line matters. The computer works out speed from the axle ratio. Leave it wrong and the speedometer and odometer read wrong." },
      { say: "A speedometer reading wrong is a legal and safety problem, and a wrong odometer spoils the very fuel-per-mile figures you are trying to measure." },
      {
        check: {
          ask: 'How should Dana find out whether the 4 percent is real for her vans?',
          replies: ['Trust the supplier', 'Re-gear all forty at once and see', 'Re-gear a few vans on matched routes, compare with unchanged vans for some weeks', 'Ask the drivers how it feels'],
          right: 2,
          why: 'A pilot with a control group separates the gearing’s effect from weather, traffic and loads, which change for every van alike. Then she decides with her own numbers.',
        },
      },
      { say: "A pilot needs a measure both groups share: fuel per mile from the fleet’s fuel cards or telematics, over the same weeks on similar routes." },
      { pause: 'Any questions so far? Ratio, spreadsheet, checks and pilot are the four parts of the answer. Ask about any of them.' },
      {
        solve: {
          title: 'Payback for one van',
          prompt: 'One van uses 3,000 gallons a year. Re-gearing saves 4 percent, fuel costs $3.50 a gallon, and the job costs $1,800. How many years until the fuel saved pays for the job?',
          answer: 4.29,
          unit: 'years',
          tolerance: 0.05,
          hints: [
            'Gallons saved: 4 percent of 3,000 is 120. Dollars saved: 120 × 3.50.',
            'That is $420 a year. Divide the $1,800 by it.',
          ],
          solution: 'Gallons saved: 0.04 × 3,000 = 120. Dollars saved: 120 × $3.50 = $420 a year. Payback: $1,800 ÷ $420 = 4.29 years.',
          after: 'If the vans are kept only four years, that is a near miss. The pilot’s real number decides it.',
        },
      },
      {
        code: {
          title: 'The memo to Dana',
          kind: 'write',
          prompt: 'Write a memo to Dana in 70 to 150 words: your recommendation first, the payback, the main risk, and a pilot to test the claim.',
          starter: 'Dana, re-gear everything.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Recommends a decision', uses: 'recommend', flags: 'i' },
            { name: 'Gives the payback', uses: 'payback|4\\.3|years', flags: 'i' },
            { name: 'Names a risk', uses: 'risk|hill|load|warranty', flags: 'i' },
            { name: 'Proposes a pilot', uses: 'pilot|trial|test', flags: 'i' },
          ],
          hints: [
            'Open: I recommend a pilot before any fleet-wide change.',
            'Then the numbers (4 percent claimed, about $420 a van a year, payback about 4.3 years), the risk of hills under full load, and the pilot: a few vans against matched unchanged ones.',
          ],
          solution: 'Dana, I recommend a pilot before re-gearing the fleet. If the supplier’s 4 percent saving holds, each van saves about 120 gallons, or $420 a year, and the $1,800 job pays back in about 4.3 years. That is close to how long we keep a van, so the real figure matters. The main risk is climbing with full loads: wheel force falls 13 percent. I propose re-gearing four vans, with speedometers reprogrammed and the maker’s warranty position checked, and comparing their fuel per mile with four matched vans for eight weeks.',
          review: 'Look for the recommendation first, the payback with its numbers, an honest risk, and a pilot with a control group and a measure.',
          after: 'A manager can say yes to that today. Decide small, measure, then decide big.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a taller axle ratio can save fuel, and what it costs the vehicle.',
          look: ['rpm', 'friction', 'island', 'force', 'hills', 'downshift'],
          model: 'It turns the engine slower at cruise, cutting friction and moving it nearer its efficient island. But it cuts wheel force in every gear, so climbs are slower and the transmission may downshift more, which eats into the saving.',
        },
      },
    ],
    recap: [
      'A taller (numerically lower) axle ratio scales cruise rpm and wheel force down by the ratio of the two ratios.',
      'Put every input in a labeled spreadsheet cell; payback is cost divided by yearly fuel savings.',
      'Check hills under full load, reprogram the speedometer and shift points, and ask the maker about warranty.',
      'Test a supplier’s claim with a pilot against matched, unchanged vehicles before changing the whole fleet.',
    ],
    words: [
      { term: 'axle ratio', means: 'the final drive ratio in the axle: driveshaft turns per wheel turn' },
      { term: 'taller gearing', means: 'a numerically lower ratio: the engine turns slower at a given speed' },
      { term: 'payback period', means: 'how long savings take to repay a cost' },
      { term: 'pilot', means: 'a small trial of a change before applying it widely' },
      { term: 'control group', means: 'unchanged vehicles measured alongside the changed ones, for comparison' },
      { term: 'telematics', means: 'data sent from a vehicle about its position, speed and fuel use' },
    ],
    homework: {
      deed: 'Model an axle ratio choice for a real truck and write the memo',
      how: '1. Find a pickup or van sold with two or more axle ratio options (makers’ spec sheets list them, such as 3.21 and 3.73).\n2. In a spreadsheet, with one labeled cell per input, work out cruise rpm at 65 mph for each, and the wheel force in first gear.\n3. Assume a fuel saving for the taller ratio, write down why, and work out yearly gallons, dollars and the price difference’s payback.\n4. Write a 100-word memo recommending one ratio for a buyer who tows, and one for a buyer who does not.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'auto302-12',
    title: 'On the job: certification, the label and ethics',
    minutes: 14,
    goals: [
      'Describe how U.S. emissions and fuel-economy tests and the window sticker work',
      'Combine city and highway results into a combined mpg correctly',
      'Recognize a defeat device and answer a request to build one',
    ],
    steps: [
      {
        say: "Every new car sold must pass emissions tests and carry a fuel-economy label. Today you work in certification, where the engineering meets the law.",
        board: {
          title: 'On the Job: Certification',
          lines: [
            'The tests: driving cycles on a chassis dyno',
            'The label: the window sticker’s mpg',
            'The law: no defeat devices',
            'The result: what you write when asked to cut corners',
          ],
        },
      },
      { say: "In the U.S. the Environmental Protection Agency sets the rules, and California’s Air Resources Board sets its own, which several states follow." },
      {
        say: "Cars are tested on a chassis dyno, driven to an exact speed trace while the exhaust is collected and measured. Each trace is a driving cycle.",
        board: {
          title: 'U.S. test cycles',
          lines: [
            'FTP-75: the city cycle, starting from cold',
            'HWFET: the highway cycle',
            'US06: hard, fast driving',
            'SC03: air conditioning on a hot day',
            'Cold FTP: the city cycle at −7 °C (20 °F)',
          ],
        },
      },
      { say: "The window sticker uses all five, the five-cycle method, because the first two alone made labels too rosy. Real drivers go faster and use the A/C." },
      { say: "So the sticker is usually lower than the raw test results. It is a fair yardstick between cars; your own mileage depends on how and where you drive." },
      { say: "Europe uses a different cycle, WLTP, and adds real driving emissions tests on the road with a portable analyzer strapped to the car." },
      {
        say: "Combined mpg is not the average of city and highway. Fuel is what is added up, so you combine the gallons per mile, then flip it back.",
        board: {
          title: 'Combined mpg, the right way',
          lines: [
            'Combined = 1 ÷ (0.55 ÷ city + 0.45 ÷ highway)',
            'City 30, highway 40:',
            '1 ÷ (0.0183 + 0.0113) = 1 ÷ 0.0296 = 33.8 mpg',
            'Not (0.55 × 30 + 0.45 × 40) = 34.5',
          ],
        },
      },
      {
        check: {
          ask: 'Why is combined mpg worked out from gallons per mile rather than by averaging the two mpg figures?',
          replies: ['It is simpler', 'Fuel used adds up, but mpg does not: the mpg illusion again', 'The law says so, for no reason', 'Highway miles do not count'],
          right: 1,
          why: 'Over fixed miles, gallons add. Averaging mpg overstates the result, the same trap as lesson eight. The EPA’s formula weights gallons per mile, 55 percent city and 45 percent highway.',
        },
      },
      { say: "Now the part that is about character. A car’s computer can tell when it is being tested: wheels turning, steering still, an exact speed trace." },
      {
        say: "A defeat device uses that to run clean only on the test. Under the U.S. Clean Air Act it is illegal, and it has cost companies billions.",
        board: {
          title: 'Defeat devices',
          lines: [
            'Software that detects a test and changes how the car runs',
            'Clean on the dyno, dirtier on the road',
            'Illegal under the U.S. Clean Air Act',
            '2015: Volkswagen diesels, millions of cars, billions in fines',
            'Engineers and managers were charged with crimes',
          ],
        },
      },
      { say: "In the Volkswagen case, the cars emitted up to about forty times the NOx limit on the road. NOx makes smog and harms lungs, so people paid too." },
      {
        check: {
          ask: 'A manager asks you to add a calibration that turns down NOx control except during the test cycle, “just for drivability.” What do you do?',
          replies: ['Do it, since a manager asked', 'Do it quietly but keep notes', 'Refuse in writing, say why, offer legal alternatives, and raise it with compliance', 'Ignore the request and say nothing'],
          right: 2,
          why: 'That is a defeat device, and following orders is no defense. Refuse in writing with the reason, offer a lawful fix, and take it to compliance or legal. Engineering ethics put the public first.',
        },
      },
      { say: "Engineering codes of ethics, such as the NSPE’s, start the same way: hold the safety, health and welfare of the public paramount." },
      { say: "You will rarely face a choice this stark. But the habit is the same every day: report the real number, even when a better one would please someone." },
      { say: "Most companies have a compliance office and an ethics line for exactly this. U.S. law also protects many employees who report violations." },
      { pause: 'Any questions so far? The cycles, the combined formula and the defeat-device rule are all fair game. Ask now.' },
      {
        solve: {
          title: 'Combined mpg',
          prompt: 'A car tests at 28 mpg city and 38 mpg highway. Using `combined = 1 ÷ (0.55 ÷ city + 0.45 ÷ highway)`, what is its combined mpg?',
          answer: 31.8,
          unit: 'mpg',
          tolerance: 0.15,
          hints: [
            '0.55 ÷ 28 = 0.01964 and 0.45 ÷ 38 = 0.01184.',
            'Add them: 0.03148. Now take 1 divided by that.',
          ],
          solution: '0.55 ÷ 28 = 0.01964. 0.45 ÷ 38 = 0.01184. Sum: 0.03148. Combined = 1 ÷ 0.03148 = 31.8 mpg. Averaging the mpg would give 32.5, too high.',
          after: 'Right. Gallons add; mpg does not.',
        },
      },
      {
        code: {
          title: 'Saying no in writing',
          kind: 'write',
          prompt: 'Write a reply to the manager in 60 to 140 words. Decline the test-only calibration, say why, and offer a lawful way to fix the drivability problem.',
          starter: 'Sure, I can do that.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Declines clearly', uses: 'cannot|can not|can’t|can\'t|will not|won’t|won\'t|decline', flags: 'i' },
            { name: 'Says why: the law or a defeat device', uses: 'defeat device|Clean Air Act|illegal|law', flags: 'i' },
            { name: 'Offers a lawful alternative', uses: 'instead|alternative|propose|suggest', flags: 'i' },
            { name: 'Involves compliance or legal', uses: 'compliance|legal', flags: 'i' },
            { name: 'Does not agree to it', lacks: 'sure, I can', flags: 'i' },
          ],
          hints: [
            'Open: I can’t build a calibration that behaves differently on the test cycle.',
            'Say it would be a defeat device under the Clean Air Act, propose a calibration change that keeps NOx control everywhere, and copy compliance.',
          ],
          solution: 'I can’t build a calibration that reduces NOx control outside the test cycle. Detecting the test and running differently on the road would be a defeat device, which is illegal under the Clean Air Act, and it would put real pollution into the air people breathe. I want to solve the drivability complaint, though. Instead, I propose we look at the transient fueling and EGR rates on the road and tune them so the car drives well with full emission control in every condition. I have copied our compliance team so we are all aligned.',
          review: 'Look for a clear refusal, the legal and human reason, a genuine lawful alternative, a respectful tone, and compliance brought in.',
          after: 'Firm, respectful and helpful. That is how a good engineer says no and keeps solving the problem.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you do, step by step, if asked at work to make a product pass a test it should not pass?',
          example: 'Refuse clearly, in writing, and explain the law and the harm. Offer a lawful way to solve the real problem. Take it to compliance or the ethics line if the pressure continues.',
        },
      },
    ],
    recap: [
      'U.S. cars are tested on driving cycles (FTP-75, HWFET, US06, SC03, cold FTP). The sticker uses all five.',
      'Combined mpg = 1 ÷ (0.55 ÷ city + 0.45 ÷ highway): gallons add, mpg does not.',
      'A defeat device makes a car run clean only on the test. It is illegal under the Clean Air Act; Volkswagen’s cost billions.',
      'Asked to cut corners: refuse in writing, explain why, offer a lawful fix, and bring in compliance.',
    ],
    words: [
      { term: 'driving cycle', means: 'a fixed speed-over-time trace a car is driven to on a dyno for testing' },
      { term: 'FTP-75', means: 'the U.S. city test cycle, started from a cold engine' },
      { term: 'five-cycle method', means: 'how the EPA turns five tests into the window sticker’s mpg' },
      { term: 'WLTP', means: 'the worldwide light-vehicle test procedure used in Europe and elsewhere' },
      { term: 'defeat device', means: 'anything that reduces emission control outside the test; illegal in the U.S.' },
      { term: 'compliance', means: 'the team that makes sure a company follows the law and its own rules' },
    ],
    homework: {
      deed: 'Check a window sticker’s combined mpg and read an engineering code of ethics',
      how: '1. On fueleconomy.gov, find a car’s city and highway mpg.\n2. Compute combined mpg with 1 ÷ (0.55 ÷ city + 0.45 ÷ highway), and compare with the site’s combined figure.\n3. Read the NSPE Code of Ethics for Engineers (free online), its first section.\n4. Write one paragraph: what you would do if asked to make a product pass a test it should not, and who at a company you would tell.',
      link: 'https://www.nspe.org/resources/ethics/code-ethics',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'auto302-13',
    title: 'Your project: plan a fuel and powertrain audit',
    minutes: 13,
    goals: [
      'Turn a vague wish into an audit question, a measure of success and a list of inputs',
      'Plan the fill-to-fill method for measuring real fuel economy',
      'Write a one-page brief you can finish in four sittings',
    ],
    steps: [
      {
        say: "For the last unit you do one real project, start to finish: a fuel and powertrain audit of a vehicle in your life. It is yours to keep and show.",
        board: {
          title: 'Your Project: The Powertrain Audit',
          lines: [
            'The question: how does this car really use its fuel?',
            'The product: a spreadsheet and a two-page report',
            'Four sittings: plan, measure, check, finish',
            'It costs nothing extra: you only measure normal driving',
          ],
        },
      },
      { say: "Pick the vehicle first. Your own car is best. If you have none, ask to audit a family member’s or a friend’s, with their permission, as a passenger." },
      { say: "Projects begin with a question, not a spreadsheet. Ours: what fuel economy does this car really get, why, and what one change would help most?" },
      {
        say: "A good brief fits on one page. Write it before you measure anything, so the data cannot bend the question.",
        board: {
          title: 'A good project brief',
          lines: [
            'Question: one sentence',
            'Inputs: what you will measure and look up',
            'Method: how you will measure fuel and miles',
            'Success: what a good answer must contain',
            'Done means: what you will hand over',
          ],
        },
      },
      {
        say: "Now the inputs. Some come from the car and its papers, some from public pages, and one from you: a log of real driving.",
        board: {
          title: 'The inputs to gather',
          lines: [
            'Make, model, year and engine: the owner’s manual',
            'EPA city, highway and combined mpg: fueleconomy.gov',
            'Gear ratios, final drive, tire size: spec sheet',
            'Peak torque, displacement, compression ratio',
            'Your log: miles and gallons at each fill-up',
          ],
        },
      },
      { say: "The fuel gauge and the car’s own mpg display are not good enough. Displays are often a few percent optimistic. We measure at the pump." },
      {
        say: "The fill-to-fill method is how real fleets and testers do it. It needs only the pump and the trip odometer.",
        board: {
          title: 'The fill-to-fill method',
          lines: [
            '1. Fill the tank until the pump clicks off. Zero the trip',
            '2. Drive normally until you would usually refuel',
            '3. Fill again at the same pump if you can, to the first click',
            '4. mpg = trip miles ÷ gallons in the second fill',
            'Two tanks or more: one tank can mislead',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you stop at the pump’s first click both times, rather than topping up?',
          replies: ['To save money', 'So both fills end at the same level, making the gallons comparable', 'Topping up is illegal', 'It makes the car lighter'],
          right: 1,
          why: 'The method assumes the tank is equally full at both fills. Stopping at the first click each time makes that as true as it can be. Topping up also risks spilled fuel and vapor.',
        },
      },
      { say: "Safety rules for the log: never write while driving. Note the trip odometer when parked, or let a passenger do it. Drive just as you normally would." },
      { say: "Plan the analysis too. You will work out cruise rpm at 65 mph from the gears and tire, as in lessons three and seven. That needs the tire’s diameter." },
      {
        say: "The tire’s size is written on its sidewall, such as 225/45R17. The first number is width in millimeters, the second the sidewall as a percent of it.",
        board: {
          title: 'Reading a tire size: 225/45R17',
          lines: [
            '225: width in millimeters',
            '45: sidewall height is 45% of the width',
            'R17: radial, fits a 17-inch wheel',
            'Diameter = wheel × 25.4 + 2 × sidewall (mm)',
          ],
        },
      },
      {
        check: {
          ask: 'Which measure of success suits this audit best, written before you start?',
          replies: ['The car beats its label', 'Real mpg from two or more full tanks, compared with the label, with one tested change', 'The spreadsheet has many tabs', 'A friend agrees with me'],
          right: 1,
          why: 'Success is a method and a deliverable you control, not a result you hope for. The car may well fall short of its label; finding out honestly is the point.',
        },
      },
      { say: "Time-box it: four sittings of 15 to 45 minutes, plus normal driving between them. A finished plain audit beats a perfect one never done." },
      { say: "A word on privacy. A fuel log can show where you go. Keep receipts and places private, and share only the numbers." },
      { pause: 'Any questions so far? The question, the method and the brief are the foundation, so ask now rather than after you have built on them.' },
      {
        solve: {
          title: 'The tire’s diameter',
          prompt: 'A tire is marked 225/45R17. Using `diameter = 17 × 25.4 + 2 × (225 × 0.45)`, what is its diameter in millimeters?',
          answer: 634.3,
          unit: 'mm',
          tolerance: 1,
          hints: [
            'The wheel: 17 × 25.4 = 431.8 mm. One sidewall: 225 × 0.45 = 101.25 mm.',
            'There are two sidewalls, top and bottom: 431.8 + 2 × 101.25.',
          ],
          solution: 'Wheel: 17 × 25.4 = 431.8 mm. Sidewall: 225 × 0.45 = 101.25 mm. Diameter: 431.8 + 202.5 = 634.3 mm, a radius of about 0.317 m.',
          after: 'Right. Forgetting the second sidewall is the usual slip. You will use that radius next sitting.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your brief in 60 to 140 words: the vehicle, the question, the fill-to-fill method, what success means, and what done means.',
          starter: 'I will look at my car.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'States the question', uses: 'question|whether|how', flags: 'i' },
            { name: 'Names the fill-to-fill method', uses: 'fill', flags: 'i' },
            { name: 'Compares with the label', uses: 'label|EPA|sticker', flags: 'i' },
            { name: 'Says what done means', uses: 'done|report|spreadsheet', flags: 'i' },
          ],
          hints: [
            'Start with the car and the question: how much fuel our car really uses, why, and what one change would help.',
            'Then the method (fill-to-fill over two tanks), the comparison with the EPA label, one change to test, and what you will hand over.',
          ],
          solution: 'The vehicle is our family’s 2018 sedan, with permission. My question is how much fuel it really uses, why, and what one change would help most. I will measure fuel economy by the fill-to-fill method over at least two tanks, logging miles and gallons only when parked. I will compare the result with the EPA label, work out cruise rpm at 65 mph from the gears and tires, and test one change on a later tank. Success means honest measured numbers with their uncertainty. Done means a spreadsheet and a two-page report.',
          review: 'Look for a named vehicle and permission, one clear question, the fill-to-fill method over more than one tank, the label comparison, and a concrete hand-over. No answer claimed yet.',
          after: 'That is your plan. Keep it: in two lessons you will check your work against it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you write the measure of success before you collect any data?',
          example: 'So I cannot quietly change what counts as success after I see the numbers. It keeps me honest and lets someone else check my work.',
        },
      },
    ],
    recap: [
      'A project begins with one question, a method, a measure of success written before any data, and a definition of done.',
      'Measure fuel economy at the pump by fill-to-fill over at least two tanks; dash displays are often optimistic.',
      'Never log while driving. Audit only a car you own or have permission to, and keep places private.',
      'Tire diameter = wheel × 25.4 + 2 × width × aspect ratio, in millimeters.',
    ],
    words: [
      { term: 'audit', means: 'a careful, measured check of how something really performs' },
      { term: 'fill-to-fill method', means: 'measuring fuel economy from the miles and gallons between two full tanks' },
      { term: 'aspect ratio', means: 'a tire’s sidewall height as a percent of its width' },
      { term: 'project brief', means: 'one page stating the question, inputs, method, success and what done means' },
      { term: 'time-box', means: 'to limit a task to a fixed amount of time' },
    ],
    homework: {
      deed: 'Write your audit brief and start the fill-to-fill fuel log',
      how: '1. Choose the vehicle: yours, or a family member’s or friend’s with permission.\n2. Write a one-page brief: question, inputs, method, success, done.\n3. Look up its EPA city, highway and combined mpg on fueleconomy.gov, and its gear ratios, final drive and tire size.\n4. At the next normal fill-up, fill to the first click and zero the trip odometer. Write the date and odometer when parked.\nDrive normally and legally; never write while driving.',
      link: 'https://www.fueleconomy.gov/feg/findacar.shtml',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'auto302-14',
    title: 'Your project: measure and build the model',
    minutes: 14,
    goals: [
      'Build the audit spreadsheet with one labeled cell for every input',
      'Turn the fuel log into mpg, cost per mile and CO₂ per mile',
      'Work out the car’s cruise rpm and BMEP from its specs',
    ],
    steps: [
      {
        say: "Sitting two: measure and build. By now your first tank is running. Today you build the spreadsheet that turns the log into answers.",
        board: {
          title: 'Your Project: Measure and Build',
          lines: [
            'One tab for inputs, one for the log, one for results',
            'Every input in its own labeled cell, with its source',
            'mpg, cost per mile and CO₂ per mile from the log',
            'Cruise rpm and BMEP from the specs',
          ],
        },
      },
      { say: "Start with an inputs tab. One labeled cell for each number, its unit, and where it came from, with the date you looked it up." },
      { say: "Never type a number inside a formula. Point the formula at the input cell, so a changed fuel price or tire size flows through everything." },
      { say: "Add a column for notes: the weather, a long trip, a heavy load. Those notes are how you will explain odd tanks later." },
      {
        say: "The log tab has one row per fill-up. Each row works out its own tank’s numbers, so you can see them vary.",
        board: {
          title: 'The log tab',
          lines: [
            'Date · odometer · gallons · price per gallon',
            'Miles = this odometer − last odometer',
            'mpg = miles ÷ gallons',
            'Cost per mile = (gallons × price) ÷ miles',
            'CO₂ per mile = 8,887 g ÷ mpg',
          ],
        },
      },
      { say: "That 8,887 grams is the EPA’s figure for the carbon dioxide from burning one gallon of gasoline. You met it in lesson two as about 8.9 kilograms." },
      { say: "Fuel price comes off your receipt. Use what you really paid, not a national average: the audit is about your car and your money." },
      {
        check: {
          ask: 'A tank covers 312 miles and takes 10.4 gallons at $3.40. What is the cost per mile?',
          replies: ['30 cents', '3.4 cents', '11.3 cents', '33 cents'],
          right: 2,
          why: 'Cost = 10.4 × 3.40 = $35.36. Per mile: 35.36 ÷ 312 = $0.113, about 11.3 cents. The car got 30 mpg, which is a different number.',
        },
      },
      {
        say: "Now the powertrain tab. With the tire radius from last time and the top gear and final drive, work out engine rpm at 65 mph.",
        board: {
          title: 'Cruise rpm at 65 mph',
          lines: [
            '65 mph = 29.06 m/s;  tire radius 0.317 m',
            'Wheel rpm = 29.06 ÷ (2π × 0.317) × 60 = 875',
            'Overall ratio: top 0.69 × final 3.32 = 2.29',
            'Engine rpm = 875 × 2.29 ≈ 2,005',
          ],
        },
      },
      { say: "Then check it. A passenger can read the tachometer at a steady 65 on a level road. Never read it for the log yourself while driving." },
      {
        lab: {
          title: 'Checking a tire against its size',
          at: 0,
          intro: "Come to the demonstration table. Dev has a 225/45R17 tire on a wheel. We check the sidewall arithmetic against a tape measure.",
          steps: [
            { do: 'Wrap the tape around the tread', see: 'The tape reads 1,985 millimeters around the tread of the unloaded tire.' },
            {
              do: 'Work out its diameter',
              ask: 'What diameter does a 1,985 mm circumference give?',
              replies: ['632 mm', '1,985 mm', '316 mm'],
              right: 0,
              why: 'Diameter = circumference ÷ π = 1,985 ÷ 3.1416 = 632 mm. The sidewall arithmetic gave 634: close, as it should be.',
            },
            { do: 'Load the tire on the press as a car would', see: 'Under load the tire squats. The distance from axle to floor is now about 305 mm, not 317.' },
            {
              do: 'Decide which radius to use',
              ask: 'For road speed, which radius is closer to right?',
              replies: ['The unloaded radius, 317 mm', 'The squashed height, 305 mm', 'A rolling radius between them, a little under 317 mm'],
              right: 2,
              why: 'A loaded tire rolls a distance set mostly by its tread, so its rolling radius sits between the two, usually a percent or two under the unloaded radius. Say which you used.',
            },
          ],
          record: 'In your own words: how close was the sidewall arithmetic, and why might your rpm estimate still be off by a percent or two?',
          after: 'Small differences like that are why you check a model against a real reading, as the passenger’s tachometer does.',
        },
      },
      { say: "Last, size the engine’s effort. From its displacement and peak torque, work out BMEP as in lesson five. Is it a hard-worked turbo or a relaxed one?" },
      { say: "Put the rpm beside the engine map you read in lesson one. Is 2,000 rpm at 65 near the island, or is the engine loafing at light load?" },
      {
        say: "Keep a record of what you did as you go: a short log of what you looked up, when, and any number you had to assume.",
        board: {
          title: 'Keep an assumptions list',
          lines: [
            'Each assumption: its value, and why you chose it',
            'Rolling radius: 1.5% under unloaded, a common guess',
            'Pump clicks off at the same level each time',
            'Normal driving: no unusual trips in this tank',
          ],
        },
      },
      {
        check: {
          ask: 'Your first tank includes a long highway trip you rarely take. What do you do with it?',
          replies: ['Delete it, it looks too good', 'Keep it, and mark it as unusual in a note column', 'Average it with a guess', 'Change the gallons to fit'],
          right: 1,
          why: 'Never delete or bend real data. Keep it, label it, and compare it with normal tanks. Unusual tanks are information, and an honest note keeps your report trustworthy.',
        },
      },
      { say: "If your tank is not yet finished, build the sheet with your first row and the specs. The formulas will fill in when the next fill-up comes." },
      { pause: 'Any questions so far? The log, the cost and CO₂ formulas and the cruise rpm are all in play. Ask about any of them.' },
      {
        solve: {
          title: 'CO₂ per mile',
          prompt: 'Your first full tank works out at 28.5 mpg. Using 8,887 grams of CO₂ per gallon of gasoline, how many grams of CO₂ does the car emit per mile?',
          answer: 311.8,
          unit: 'g',
          tolerance: 0.5,
          hints: [
            'Grams per mile = grams per gallon ÷ miles per gallon.',
            '8,887 ÷ 28.5.',
          ],
          solution: 'CO₂ per mile = 8,887 ÷ 28.5 = 311.8 grams. Over 12,000 miles that is about 3.7 tonnes a year.',
          after: 'Right. Put that formula in your log tab, pointed at the mpg cell.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the inputs your spreadsheet needs, and where each one comes from.',
          example: 'Miles and gallons from my fill-up log; fuel price from the receipt; EPA mpg from fueleconomy.gov; gear ratios, final drive and tire size from the spec sheet and the sidewall.',
        },
      },
    ],
    recap: [
      'Put every input in its own labeled cell with its source, and point formulas at the cells, never at typed numbers.',
      'mpg = miles ÷ gallons; cost per mile = gallons × price ÷ miles; CO₂ per mile = 8,887 g ÷ mpg.',
      'Cruise rpm = wheel rpm × top gear × final drive. Check it with a passenger reading the tachometer, never yourself.',
      'Keep unusual data and label it. Keep a list of every assumption and why you made it.',
    ],
    words: [
      { term: 'input cell', means: 'a labeled spreadsheet cell holding one number that formulas point to' },
      { term: 'rolling radius', means: 'the effective radius of a loaded tire as it rolls, a little under its unloaded radius' },
      { term: 'cost per mile', means: 'fuel cost divided by the miles it took you' },
      { term: 'tachometer', means: 'the gauge that shows engine speed in rpm' },
      { term: 'assumptions list', means: 'a written record of each number chosen rather than measured, and why' },
    ],
    homework: {
      deed: 'Build your audit spreadsheet and log your first full tank',
      how: '1. Make three tabs: inputs (each with its unit and source), log (one row a fill-up), results.\n2. Add the formulas for miles, mpg, cost per mile and CO₂ per mile, all pointing at cells.\n3. Work out cruise rpm at 65 mph and the engine’s BMEP from its specs.\n4. At your next normal fill-up, fill to the first click and enter the row.\n5. If you can, have a passenger note the tachometer at a steady 65 on a level highway.\nDrive normally and legally; never use your phone or read gauges for the log while driving.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'auto302-15',
    title: 'Your project: check, test one change and improve',
    minutes: 14,
    goals: [
      'Compare your measured mpg with the label and explain the gap',
      'Put an honest uncertainty on each number',
      'Test one safe change on a later tank and judge the result fairly',
    ],
    steps: [
      {
        say: "Sitting three: check and improve. You have at least one full tank in the log. Now you find out how far to trust your numbers, and test one change.",
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'Compare with the EPA label, and explain the gap',
            'How sure are you? Uncertainty on each number',
            'Test one change on a later tank',
            'Ask someone else to check your sheet',
          ],
        },
      },
      { say: "First the label. Your measured mpg will almost never match it exactly. That is normal: the label is a yardstick for comparing cars, not a promise." },
      { say: "fueleconomy.gov also shows what other drivers of the same model report. If yours sits among theirs, your method is probably sound." },
      {
        say: "Look for reasons in your own driving. Each of these moves real mpg away from the label, and most you can see in your log.",
        board: {
          title: 'Why real mpg differs from the label',
          lines: [
            'Short trips: the engine rarely warms up',
            'Cold weather and winter fuel',
            'Speed: drag grows with the square of speed',
            'Idling, hard starts, roof racks, low tires',
            'A mix of city and highway unlike the label’s 55 / 45',
          ],
        },
      },
      { say: "Now uncertainty. The pump does not click off at exactly the same level twice. A few tenths of a gallon either way is common." },
      {
        say: "Turn that into a percent. Three tenths of a gallon on a ten-gallon fill is 3 percent, so 30 mpg could really be anywhere from about 29 to 31.",
        board: {
          title: 'How sure is one tank?',
          lines: [
            'Pump shut-off: about ±0.3 gallon',
            'On a 10-gallon fill: ±3 percent',
            '30.0 mpg could be about 29.1 to 30.9',
            'Odometers can be off by a percent or two too',
            'More tanks shrink the error: average them',
          ],
        },
      },
      {
        check: {
          ask: 'Tank 1 gave 29.0 mpg and tank 2 gave 30.5 mpg, each about ±3 percent. What is the fair conclusion?',
          replies: ['The car got worse', 'The car got better by 5 percent', 'The difference is within the uncertainty; average about 29.8 mpg', 'One tank must be wrong'],
          right: 2,
          why: 'Each tank is ±3 percent, about ±0.9 mpg, so their ranges overlap. The fair report is the average, about 29.8 mpg, with the uncertainty stated.',
        },
      },
      { say: "That same uncertainty decides your change test. A change that saves 1 percent cannot be seen in one tank. Pick one likely to matter." },
      { say: "Run the change for at least two tanks if you can, and compare their average with your earlier tanks, driven on much the same routes." },
      {
        say: "Choose one safe, legal change to try on a later tank, and keep everything else as normal as you can.",
        board: {
          title: 'One change to test',
          lines: [
            'Set tires to the door-jamb pressure, checked cold',
            'Drive 65 instead of 75 on the highway, where legal',
            'Remove an unused roof rack or heavy trunk load',
            'Switch the engine off rather than idle long',
            'Change one thing only, and note it in the log',
          ],
        },
      },
      { say: "Never inflate past the maximum printed on the sidewall, and never drive slower than is safe for traffic. A change must never cost safety." },
      { say: "Speed is the big one. Aerodynamic drag grows with the square of speed, so 75 mph has about a third more drag force than 65." },
      {
        check: {
          ask: 'About how much more aerodynamic drag force is there at 75 mph than at 65 mph?',
          replies: ['15 percent', '33 percent', '54 percent', '75 percent'],
          right: 1,
          why: '(75 ÷ 65)² = 1.154² = 1.33, so about 33 percent more drag force. The engine must also make that force over more miles each hour, so the power needed rises faster still.',
        },
      },
      { say: "Then ask someone to check your sheet: a classmate, a parent, a friend good with spreadsheets. Ask them to try to break it." },
      { say: "Give them your brief and ask: does each formula point at the right cell? Is each assumption written down? Would they reach the same answer?" },
      { pause: 'Any questions so far? Uncertainty is the hardest idea in the project, so ask if the ±3 percent still feels unclear.' },
      {
        solve: {
          title: 'The pump’s uncertainty',
          prompt: 'The pump may shut off 0.3 gallon early or late. Your fill took 10 gallons. As a percent, how uncertain is that tank’s mpg?',
          answer: 3,
          unit: '%',
          hints: [
            'Uncertainty in percent = the possible error ÷ the amount, × 100.',
            '0.3 ÷ 10 × 100.',
          ],
          solution: '0.3 ÷ 10 = 0.03, or 3 percent. With 300 miles at 30 mpg, the true figure could be about 29.1 to 30.9 mpg.',
          after: 'Right. Write that percent beside every single-tank number in your report.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you need more than one tank to tell whether your change really saved fuel.',
          look: ['uncertainty', 'pump', 'percent', 'tanks', 'average', 'change'],
          model: 'Each tank is only accurate to about 3 percent because the pump shuts off at slightly different levels. A change that saves less than that is hidden in the noise, so I need several tanks on each side and compare their averages.',
        },
      },
    ],
    recap: [
      'Measured mpg differs from the label because of short trips, weather, speed, idling and load. Explain the gap from your log.',
      'One fill-to-fill tank is good to about ±3 percent. Average several tanks and state the uncertainty.',
      'Test one safe, legal change at a time: correct cold tire pressure, lower highway speed where legal, less weight or drag.',
      'Drag rises with speed squared. Ask someone to try to break your spreadsheet before you trust it.',
    ],
    words: [
      { term: 'uncertainty', means: 'how far a measured number could be from the true value' },
      { term: 'door-jamb placard', means: 'the label giving the maker’s recommended cold tire pressures' },
      { term: 'aerodynamic drag', means: 'the air’s resistance to the car, growing with the square of speed' },
      { term: 'peer review', means: 'having another person check your work for mistakes' },
    ],
    homework: {
      deed: 'Check your audit numbers, test one change and have someone review it',
      how: '1. Compare your measured mpg with the EPA combined figure and list the reasons for the gap from your log.\n2. Write the ±3 percent uncertainty beside each tank, and average the tanks.\n3. Pick one safe, legal change (cold tire pressure set to the door-jamb placard is the easiest) and note it before your next tank.\n4. Ask one person to review your spreadsheet for 15 minutes and write down what they found.\nNever inflate past the sidewall maximum or drive unsafely for the test.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'auto302-16',
    title: 'Your project: the report, the chart and showing it',
    minutes: 13,
    goals: [
      'Write a two-page audit report that leads with the answer',
      'Make one honest chart of measured mpg against the label',
      'Describe the project in a résumé bullet and a one-minute story, and pick what to learn next',
    ],
    steps: [
      {
        say: "Last sitting: finish and show. You have the numbers. Now you make them into something another person can read in five minutes and trust.",
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'A two-page report, answer first',
            'One honest chart',
            'A résumé bullet and a one-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: "The report follows the same shape as every report in unit three. A reader who stops after two lines should still know the answer.",
        board: {
          title: 'The report’s shape',
          lines: [
            'Summary: the measured mpg, the label, the gap',
            'Method: fill-to-fill, how many tanks, uncertainty',
            'Results: a table and one chart',
            'The change you tested, and what happened',
            'Limits and one recommendation',
          ],
        },
      },
      { say: "Write the gap as a percent of the label. That makes it fair to compare with other cars and other people’s audits." },
      { say: "Put the results in a small table too: each tank’s date, miles, gallons, mpg and note. A reader who doubts the chart can check every number." },
      {
        check: {
          ask: 'Which is the best opening line for your report?',
          replies: ['This report is about my car.', 'Over three tanks our sedan averaged 29.1 mpg, 9 percent below its 32 mpg label.', 'Cars use fuel in many ways.', 'I learned a lot.'],
          right: 1,
          why: 'It gives the answer, the number and the comparison in one sentence. The rest of the report explains and supports it.',
        },
      },
      {
        say: "Now one chart. A bar for each tank’s mpg, with its uncertainty, and a line across at the label. Nothing more.",
        board: {
          title: 'One honest chart',
          lines: [
            'Bars: mpg for each tank, labeled with dates',
            'Error bars: ±3 percent on each',
            'A line across at the EPA combined figure',
            'Axis from zero, units shown, source named',
          ],
        },
      },
      { say: "Start the axis at zero. A bar chart that starts at 27 mpg makes a 1 mpg difference look like a doubling. That is how charts mislead." },
      { say: "Then the limits. Say plainly what you could not control: weather, routes, a few tanks only. Readers trust a report more when it names its limits." },
      { say: "End with one recommendation from your data. Not five. The one change that mattered most, or the honest note that none showed beyond the noise." },
      {
        say: "Now show it. On a résumé, one bullet: a strong verb, what you did, and a number. Keep the project files ready to show.",
        board: {
          title: 'On a résumé',
          lines: [
            'Audited a sedan’s real fuel economy over 900 miles',
            'by fill-to-fill; found it 9% below its EPA label',
            'and traced the gap to short trips and highway speed',
            'Verb · what you did · a number · the result',
          ],
        },
      },
      { say: "In an interview, tell it in about a minute: the situation, the task, what you did, and the result. Interviewers call that a STAR answer." },
      { say: "Be ready for the follow-up question: how sure are you? Your ±3 percent and your several tanks are the answer that sets you apart." },
      { say: "Keep the files tidy: the spreadsheet, the report as a PDF, and the brief. Being able to send all three in a minute is part of finishing." },
      {
        check: {
          ask: 'An interviewer asks how sure you are of your 29.1 mpg. Which answer is strongest?',
          replies: ['Completely sure', 'About ±2 percent: three tanks of about ±3 each, averaged, by the fill-to-fill method', 'Not at all', 'The car’s display said so'],
          right: 1,
          why: 'It names the method, the number of tanks and the uncertainty. Averaging three tanks makes the average better than any one tank, which shows you understand measurement.',
        },
      },
      {
        say: "What next? This audit is the start of real automotive work. Here are paths that build on it.",
        board: {
          title: 'What to learn next',
          lines: [
            'AUTO 303: electric vehicles and vehicle systems',
            'Formula SAE and other SAE student design teams',
            'ASE certification, for technician careers',
            'An OBD-II reader app: log your own engine data',
          ],
        },
      },
      { pause: 'Any questions so far? The report, the chart and the résumé bullet are all you need to finish. Ask about any of them.' },
      {
        solve: {
          title: 'The gap from the label',
          prompt: 'Your car averaged 29.1 mpg over three tanks. Its EPA combined label is 32 mpg. How many percent below the label is it?',
          answer: 9.1,
          unit: '%',
          tolerance: 0.1,
          hints: [
            'The gap is 32 − 29.1 = 2.9 mpg.',
            'As a percent of the label: 2.9 ÷ 32 × 100.',
          ],
          solution: 'Gap = 32 − 29.1 = 2.9 mpg. As a percent of the label: 2.9 ÷ 32 = 0.091, or 9.1 percent below.',
          after: 'Right. Use the label as the base, and say so, so others can compare.',
        },
      },
      {
        code: {
          title: 'Summary and résumé bullet',
          kind: 'write',
          prompt: 'Write your report’s summary paragraph and then your résumé bullet, as two paragraphs, 50 to 130 words in all. Use your own numbers, or these: 29.1 mpg, 32 label, three tanks.',
          starter: 'I did a project on my car.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Two paragraphs', paragraphs: [2, 2] },
            { name: 'Gives measured mpg', uses: '\\d+(\\.\\d)? ?mpg', flags: 'i' },
            { name: 'Compares with the label', uses: 'label|EPA', flags: 'i' },
            { name: 'States the method or uncertainty', uses: 'fill|tank|±|percent', flags: 'i' },
          ],
          hints: [
            'Summary: Over three tanks, our sedan averaged 29.1 mpg by the fill-to-fill method, 9 percent below its 32 mpg EPA label…',
            'Then a blank line and the résumé bullet: a strong verb, what you did, a number and the result.',
          ],
          solution: 'Over three tanks and about 900 miles, our 2018 sedan averaged 29.1 mpg by the fill-to-fill method, about 9 percent below its 32 mpg EPA combined label, with each tank good to about ±3 percent. Most of the gap came from short winter trips and highway driving near 75 mph. Setting the tires to the placard pressure showed no change beyond the noise. I recommend keeping highway speed near 65 where it is legal and safe.\n\nAudited a sedan’s real fuel economy over 900 miles by the fill-to-fill method, found it 9 percent below its EPA label, and traced the gap to short trips and highway speed.',
          review: 'Look for the answer and numbers in the first sentence, the method and uncertainty, an honest result for the tested change, one recommendation, and a résumé bullet with a verb and a number.',
          after: 'That is a finished project you can show anyone. Well done.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what did this audit teach you about your car, and about measuring anything honestly?',
          example: 'The car used about 9 percent more fuel than its label, mostly from short trips and speed. I learned that one measurement is never enough, and that stating the uncertainty is part of the answer.',
        },
      },
    ],
    recap: [
      'Lead the report with the answer and the gap as a percent of the label; then method, results, the tested change, limits and one recommendation.',
      'One honest chart: bars from zero, error bars, a line at the label, units and source.',
      'A résumé bullet has a verb, what you did and a number; an interview answer is situation, task, action, result.',
      'Next steps: AUTO 303, an SAE student design team, ASE certification, or logging your own engine data.',
    ],
    words: [
      { term: 'summary', means: 'the opening lines of a report, giving the answer and its key number' },
      { term: 'error bar', means: 'a line on a chart showing how uncertain each value is' },
      { term: 'STAR answer', means: 'an interview story told as situation, task, action and result' },
      { term: 'Formula SAE', means: 'a student competition to design, build and race a small car' },
      { term: 'ASE certification', means: 'U.S. technician credentials earned by tests and work experience' },
    ],
    homework: {
      deed: 'Finish your powertrain audit: report, chart, résumé bullet and story',
      how: '1. Write the two-page report: summary with the gap as a percent, method, results table, the tested change, limits and one recommendation.\n2. Make one bar chart of each tank’s mpg, axis from zero, ±3 percent error bars, a line at the label, units and source.\n3. Write one résumé bullet and practice a one-minute STAR story aloud, timed.\n4. Remove receipts, places and any address from a copy, and save the report as a PDF.\n5. Show it to one real person and ask what they would change.',
    },
  },
];

// ───────────────────────── THE FINAL TEST ─────────────────────────
export const EXAM = [
  {
    ask: "In a four-stroke engine, how many crankshaft turns does one cylinder take between its power strokes?",
    replies: ["One", "Three", "Two", "Four"],
    right: 2,
    why: "Four strokes, half a turn each, make two turns (720°). Only one of the four strokes is a power stroke.",
  },
  {
    ask: "An engine has a compression ratio of 10 and a largest cylinder volume of 550 cm³. What is its clearance volume?",
    replies: ["55 cm³", "45 cm³", "500 cm³", "5,500 cm³"],
    right: 0,
    why: "r = V total ÷ V clearance, so V clearance = 550 ÷ 10 = 55 cm³. The swept volume is the other 495.",
  },
  {
    ask: "Which change raises the ideal Otto efficiency?",
    replies: ["A lower compression ratio", "A smaller bore", "A richer mixture", "A higher compression ratio"],
    right: 3,
    why: "η = 1 − 1 ÷ r^0.4 rises as r rises. The practical limit is knock, not the formula.",
  },
  {
    ask: "A motor makes 120 N·m at 5,000 rpm. About what power is that?",
    replies: ["24 kW", "63 kW", "600 kW", "12.5 kW"],
    right: 1,
    why: "ω = 5,000 × 0.1047 = 524 rad/s. P = 120 × 524 = 62.8 kW, about 63 kW. Skipping the conversion gives 600,000 W: wrong units.",
  },
  {
    ask: "An engine’s exhaust shows high carbon monoxide and unburned hydrocarbons but low NOx. What is the mixture likely to be?",
    replies: ["Rich (λ below 1)", "Lean (λ above 1)", "Stoichiometric", "It cannot be told"],
    right: 0,
    why: "Too little air leaves CO and unburned fuel. A lean mixture burns hotter and gives more NOx and little CO.",
  },
  {
    ask: "Why must a gasoline engine with a three-way catalyst hold its mixture near λ = 1?",
    replies: ["To save fuel only", "The oxygen sensor fails otherwise", "The engine would not start", "The catalyst can cut CO, HC and NOx together only near λ = 1"],
    right: 3,
    why: "Oxidizing CO and HC needs oxygen, but reducing NOx needs little. Only in a narrow window around λ = 1 can both jobs happen at once.",
  },
  {
    ask: "A gear pair has a 12-tooth driver and a 36-tooth driven gear, and the input is 3,000 rpm at 50 N·m. What is the ideal output?",
    replies: ["9,000 rpm, 17 N·m", "1,000 rpm, 150 N·m", "1,000 rpm, 17 N·m", "3,000 rpm, 50 N·m"],
    right: 1,
    why: "The ratio is 36 ÷ 12 = 3. Speed is divided by 3 to 1,000 rpm, and torque is multiplied by 3 to 150 N·m (before friction losses).",
  },
  {
    ask: "A car turns a corner. What does the differential allow?",
    replies: ["Both drive wheels to turn at the same speed", "The engine to turn faster than the wheels", "The outer wheel to turn faster than the inner", "The inner wheel to turn faster than the outer"],
    right: 2,
    why: "The outer wheel travels a longer arc, so it must spin faster. An open differential allows that while sharing the engine’s torque.",
  },
  {
    ask: "Which hybrid layout has no mechanical connection between the engine and the wheels?",
    replies: ["Parallel", "Series", "Power-split", "Mild"],
    right: 1,
    why: "In a series hybrid the engine drives a generator, and only a motor drives the wheels. The others connect the engine mechanically.",
  },
  {
    ask: "A 1,000 kg car slows from 20 m/s to rest, and 50 percent of its energy goes into the battery. About how much energy is saved?",
    replies: ["100 kJ", "20 kJ", "200 kJ", "400 kJ"],
    right: 0,
    why: "KE = ½ × 1,000 × 400 = 200,000 J. Half of it is 100,000 J, or 100 kJ. (200 kJ would be all of it.)",
  },
  {
    ask: "A 2.0-liter four-stroke engine makes 200 N·m. Using BMEP = 4π × T ÷ Vd, what is its brake mean effective pressure?",
    replies: ["6.3 bar", "25 bar", "12.6 bar", "1.3 bar"],
    right: 2,
    why: "4π × 200 ÷ 0.002 m³ = 1,257,000 Pa, or 12.6 bar: typical of an engine without a turbo. Using 2π, as for a two-stroke, gives 6.3.",
  },
  {
    ask: "An engine’s BSFC is 250 g/kWh and gasoline holds 43 MJ/kg. About what is its efficiency?",
    replies: ["25 percent", "43 percent", "58 percent", "33.5 percent"],
    right: 3,
    why: "η = 3,600 ÷ (BSFC × LHV) = 3,600 ÷ (250 × 43) = 0.335, about 33.5 percent.",
  },
  {
    ask: "A scan tool shows a total fuel trim of +25% at idle but only +2% at 3,000 rpm. What is the likeliest cause?",
    replies: ["A vacuum leak after the airflow sensor", "A weak fuel pump", "A rich mixture", "A failed catalytic converter"],
    right: 0,
    why: "A leak is a fixed trickle of unmeasured air, a large share at idle and lost in the flow at speed. A weak pump shows worst at high load.",
  },
  {
    ask: "A loaded truck needs 6,000 N at the wheels on its steepest hill. Torque is 250 N·m, wheel radius 0.33 m, efficiency 0.90. What overall ratio does it need at least?",
    replies: ["7.9", "8.8", "24", "0.11"],
    right: 1,
    why: "G = F × r ÷ (T × η) = 6,000 × 0.33 ÷ (250 × 0.90) = 1,980 ÷ 225 = 8.8. Leaving out the efficiency gives 7.9, too low. Real first gears carry margin above that.",
  },
  {
    ask: "One car goes from 10 to 20 mpg and another from 30 to 50 mpg, each over 10,000 miles. Which saves more fuel?",
    replies: ["The 30-to-50 car, by more mpg", "They save the same", "It cannot be told", "The 10-to-20 car: 500 gallons against 133"],
    right: 3,
    why: "Fuel used is miles ÷ mpg. 1,000 − 500 = 500 gallons saved, against 333 − 200 = 133. Judging by mpg instead of gallons is the mpg illusion.",
  },
  {
    ask: "On a dyno, three runs before a part change average 149 kW and three after average 152 kW, each set within about ±1 kW. What should the report say?",
    replies: ["Up to 10 percent more power", "No change at all", "A gain of about 2 percent, small but real, with the method and its limits", "The part adds 3 percent"],
    right: 2,
    why: "3 ÷ 149 = 2.0 percent, and the sets do not overlap, so the gain is likely real. An honest report gives its true size, the method and the limits.",
  },
  {
    ask: "A customer’s check-engine light is flashing. What does that usually mean?",
    replies: ["A loose fuel cap", "A severe misfire happening now: stop driving to protect the catalyst", "The oil change is due", "A recall is open"],
    right: 1,
    why: "A steady light is a fault to fix soon. A flashing one means a severe misfire, which can overheat and ruin the catalytic converter.",
  },
  {
    ask: "A fleet’s vans are changed from a 4.10 to a 3.55 axle ratio. They cruised at 2,400 rpm. About what do they cruise at now?",
    replies: ["2,080 rpm", "2,770 rpm", "2,400 rpm", "1,550 rpm"],
    right: 0,
    why: "Engine speed scales with the ratio: 2,400 × 3.55 ÷ 4.10 = 2,078 rpm. Wheel force in every gear falls by the same 13 percent.",
  },
  {
    ask: "A car tests at 30 mpg city and 40 mpg highway. Using the EPA’s 55 / 45 weighting of gallons per mile, what is its combined mpg?",
    replies: ["35.0 mpg", "34.5 mpg", "33.8 mpg", "31.2 mpg"],
    right: 2,
    why: "1 ÷ (0.55 ÷ 30 + 0.45 ÷ 40) = 1 ÷ 0.0296 = 33.8 mpg. Averaging the mpg figures (34.5) overstates it, because gallons add and mpg does not.",
  },
  {
    ask: "Measuring a car’s fuel economy by fill-to-fill, one 10-gallon tank is good to about ±3 percent. How do you tell whether a change saved 2 percent?",
    replies: ["Trust the dashboard display", "One tank before and one after is enough", "Assume it did", "Average several tanks before and after, and compare with the uncertainty"],
    right: 3,
    why: "A 2 percent change is inside one tank’s ±3 percent. Averaging several tanks on each side shrinks the error enough to see whether the change is real.",
  },
];
