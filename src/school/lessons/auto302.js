// AUTO 302 — Engines & Powertrains. Professor Adaeze Okonjo, the Torque Room,
// in the Proving Works at Ironhold. Four lessons and the final test; the shape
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
];
