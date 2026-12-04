// AUTO 303 — Electric Vehicles & Vehicle Systems. Professor Adaeze Okonjo, the
// Torque Room, in the Proving Works at Ironhold. Four lessons and the final
// test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'auto303-1',
    title: 'Battery cells and packs',
    minutes: 13,
    goals: [
      'Calculate a cell’s energy, and the voltage and capacity of a pack',
      'Size a battery pack for a target range',
      'Say why a battery management system is needed',
    ],
    steps: [
      {
        say: "Welcome to the electric car. Everything in it starts with the battery. We begin small, with one cell, and build up to a whole pack.",
        board: {
          title: 'Battery Cells and Packs',
          lines: [
            'Energy (Wh) = voltage × amp-hours',
            'Series adds voltage; parallel adds capacity',
            'Chemistries: NMC and LFP',
            'The battery management system',
          ],
        },
      },
      { say: "A lithium-ion cell stores energy by moving lithium ions. Charging pushes them into the graphite side. Discharging lets them flow back." },
      { say: "That outside wire is your motor. Ions travel through the cell, electrons are forced around through the car, and the electrons do the work." },
      {
        say: "Three numbers describe a cell. Voltage, capacity in amp-hours, and from them the energy, in watt-hours.",
        board: {
          title: 'One cell',
          lines: [
            'Nominal voltage: about 3.6 V (NMC), 3.2 V (LFP)',
            'Capacity: amp-hours (Ah), the charge it holds',
            'Energy (Wh) = V × Ah',
            'A 21700 cell: 5 Ah × 3.6 V = 18 Wh',
          ],
        },
      },
      {
        say: "One cell is tiny. Cars connect hundreds or thousands. In series, voltages add. In parallel, capacities add and voltage stays.",
        board: {
          title: 'Series and parallel',
          lines: [
            'Series (s): voltage adds, capacity stays',
            'Parallel (p): capacity adds, voltage stays',
            '96s40p: 96 in series, 40 such strings in parallel',
            'Voltage: 96 × 3.6 = 346 V.  Capacity: 40 × 5 = 200 Ah',
            'Energy: 346 V × 200 Ah = 69.1 kWh  (3,840 cells)',
          ],
        },
      },
      {
        check: {
          ask: 'A module has 3 cells in series, and two such strings in parallel. Each cell is 3.6 V and 5 Ah. What are its voltage and capacity?',
          replies: ['10.8 V and 10 Ah', '7.2 V and 15 Ah', '21.6 V and 5 Ah', '10.8 V and 30 Ah'],
          right: 0,
          why: 'Three in series: 3 × 3.6 = 10.8 V, still 5 Ah. Two strings in parallel: capacity doubles to 10 Ah, voltage stays 10.8 V. Energy: 10.8 × 10 = 108 Wh.',
        },
      },
      { say: "Let’s see this on the table. There are four small cells and a meter. Wire them up and watch the numbers." },
      {
        lab: {
          title: 'Wiring a battery module',
          at: 0,
          intro: "Come to the demonstration table. We have four 3.7-volt cells, a multimeter, and a battery management board.",
          steps: [
            { do: 'Measure one cell', see: 'The meter reads about 3.7 V on a cell at half charge. A cell is full at about 4.2 V and empty near 3.0 V.' },
            {
              do: 'Wire all four in series and measure',
              ask: 'What voltage should the string show?',
              replies: ['3.7 V', '14.8 V', '7.4 V'],
              right: 1,
              why: 'Series voltages add: 4 × 3.7 = 14.8 V. The capacity of the string is still that of one cell.',
            },
            {
              do: 'Rewire the four in parallel and measure',
              ask: 'What happens to the voltage and the capacity?',
              replies: ['Voltage 14.8 V, capacity the same', 'Voltage 3.7 V, capacity four times as great', 'Both fall to a quarter'],
              right: 1,
              why: 'Parallel cells share the same voltage, and their charges add. It is like four tanks joined at the bottom: the level is the same, the volume four times as much.',
            },
            {
              do: 'Swap one series cell for a worn one, 20 percent weaker',
              ask: 'The string is discharged until the meter stops it. Which cell empties first, and why does the whole string stop?',
              replies: ['The weak one; all share the same current', 'The strongest one', 'They empty together'],
              right: 0,
              why: 'In series every cell carries the same current, so the weakest one runs out first. The pack must stop then, or that cell is damaged. One weak cell limits the whole pack.',
            },
          ],
          record: 'In your own words: how do series and parallel connections change a battery’s voltage and capacity?',
          after: 'A real pack is exactly this on a large scale, with a computer watching every group of cells.',
        },
      },
      {
        say: "That computer is the battery management system. It measures every group’s voltage and temperature, balances the cells, and limits current.",
        board: {
          title: 'Battery management system (BMS)',
          lines: [
            'Measures voltage and temperature of every cell group',
            'Estimates state of charge (the fuel gauge)',
            'Balances cells so none runs ahead',
            'Opens contactors if something goes wrong',
          ],
        },
      },
      {
        say: "Two chemistries dominate. NMC packs more energy in less weight. LFP, lithium iron phosphate, is cheaper, lasts more cycles, and is calmer in heat.",
        board: {
          title: 'NMC versus LFP',
          lines: [
            'NMC: nickel, manganese, cobalt. Higher energy per kg',
            'LFP: iron phosphate. Cheaper, no cobalt, long cycle life',
            'LFP: lower voltage (3.2 V), less range for the weight',
            'Cells today: roughly 150 to 250 Wh per kg',
          ],
        },
      },
      { say: "A pack holds less per kilogram than its cells, because of the case, cooling and wiring." },
      { say: "Gasoline holds about 12 kilowatt-hours a kilogram, but an engine wastes most of it, and a motor wastes little." },
      {
        check: {
          ask: 'A maker wants a cheaper pack with long life and does not need maximum range. Which chemistry is the natural pick?',
          replies: ['NMC', 'Lead-acid', 'LFP', 'Nickel-metal hydride'],
          right: 2,
          why: 'LFP is cheaper (no cobalt or much nickel) and survives more charge cycles, at the cost of energy per kilogram. That is why many standard-range cars use it.',
        },
      },
      {
        say: "Now size a pack. Start with the range you want and the energy each kilometer costs, then allow for the part of the pack you will not use.",
        board: {
          title: 'Sizing a pack',
          lines: [
            'Energy needed = range × consumption',
            '400 km × 17 kWh/100 km = 68 kWh usable',
            'Usable is about 90% of the total',
            'Pack size = 68 ÷ 0.9 = 75.6 kWh',
            'Cells needed = 75,600 Wh ÷ 18 Wh = 4,200',
          ],
        },
      },
      { say: "Batteries age. Heat, deep cycling and long periods at 100 percent all wear them." },
      { say: "Many makers warrant packs for eight years or 100,000 miles in the U.S. Check the warranty of any car you buy." },
      { pause: 'Any questions so far? Watt-hours and the series-parallel arithmetic are the base for everything else.' },
      {
        solve: {
          title: 'Pack for a target range',
          prompt: 'A car should go 350 km on a charge and uses 16 kWh per 100 km. Only 90 percent of the pack’s energy is usable. How big, in kWh, must the whole pack be?',
          answer: 62.2,
          unit: 'kWh',
          tolerance: 0.3,
          hints: [
            'Usable energy: 350 km × 16 kWh per 100 km = 56 kWh.',
            'That is 90 percent of the pack. Divide 56 by 0.9.',
          ],
          solution: 'Usable energy = 3.5 × 16 = 56 kWh. Pack = 56 ÷ 0.9 = 62.2 kWh. With 18 Wh cells, that is about 3,460 cells.',
          after: 'That is the size of battery in a typical mid-range car. Notice that range and pack size grow together, and so does weight.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is the battery management system needed, and what could happen without it?',
          example: 'Cells differ a little. Without a BMS, one cell could be overcharged or run empty or overheat while the pack looks fine, which damages it or starts a fire. The BMS watches every group and limits current.',
        },
      },
    ],
    recap: [
      'A cell’s energy is volts × amp-hours. A pack wires cells in series for voltage and in parallel for capacity.',
      'In series, the weakest cell limits the whole string, so a BMS watches and balances every group.',
      'NMC gives more energy per kilogram; LFP is cheaper and lasts longer. Today’s cells hold about 150 to 250 Wh per kg.',
      'Size a pack as range × consumption, divided by the usable fraction.',
    ],
    words: [
      { term: 'cell', means: 'the basic unit of a battery, a few volts and a few amp-hours' },
      { term: 'amp-hour (Ah)', means: 'a unit of charge: one amp flowing for one hour' },
      { term: 'watt-hour (Wh)', means: 'a unit of energy: volts × amp-hours; 1,000 Wh is a kWh' },
      { term: 'series / parallel', means: 'series adds voltage; parallel adds capacity' },
      { term: 'BMS', means: 'battery management system: watches, balances and protects the pack' },
      { term: 'state of charge (SOC)', means: 'how full the battery is, as a percent' },
    ],
    homework: {
      deed: 'Size a pack for your own commute and compare it with a real car',
      how: 'Pick a distance you want per charge (your weekly driving, with a margin). Use 17 kWh per 100 km (27 kWh per 100 miles) as consumption and divide by 0.9 for usable energy. Compare your result with the pack size of two real EVs on the manufacturer’s site, and note their EPA-rated range.',
      link: 'https://www.fueleconomy.gov/feg/evtech.shtml',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'auto303-2',
    title: 'Traction motors and inverters',
    minutes: 13,
    goals: [
      'Explain how an electric motor makes torque and what limits its speed',
      'Calculate motor power from torque and speed, and synchronous speed from frequency',
      'Explain how an inverter turns battery DC into a rotating field',
    ],
    steps: [
      {
        say: "The battery stores the energy. The motor turns it into motion. And between them sits the inverter, the quiet clever part. Let’s meet all three.",
        board: {
          title: 'Motors and Inverters',
          lines: [
            'How a motor makes torque',
            'Torque, speed and power: P = T × ω',
            'The inverter: DC to three-phase AC',
            'Synchronous speed: n = 120 f ÷ p',
          ],
        },
      },
      { say: "A motor works because a wire carrying current in a magnetic field feels a force." },
      { say: "Wind many wires on a ring, put a magnet on a shaft inside it, switch the currents in turn, and the shaft follows." },
      { say: "Torque is set by the current. Double the current and you get roughly double the torque. That is why an electric car can punch from a standstill." },
      { say: "But a spinning magnet also induces a voltage in the wires, called back-EMF, proportional to speed." },
      { say: "It opposes the battery. Near the speed where they match, the current, and so the torque, fades." },
      {
        lab: {
          title: 'The motor on the dynamometer',
          at: 0,
          intro: "Come to the demonstration table. A traction motor is bolted to a dynamometer, a brake that loads it. A display shows torque, speed and power.",
          steps: [
            {
              do: 'Hold 3,000 rpm and load it to 100 N·m',
              ask: 'The display shows power. About what should it read?',
              replies: ['31 kW', '100 kW', '300 kW'],
              right: 0,
              why: 'ω = 3,000 × 0.1047 = 314 rad/s. P = T × ω = 100 × 314 = 31.4 kW. Torque times rpm without converting is the usual wrong answer.',
            },
            { do: 'Raise the speed to 6,000 rpm', see: 'Torque falls to about 50 N·m, and the power stays at 31 kW. Above its base speed the motor runs at roughly constant power.' },
            {
              do: 'Raise the speed to 9,000 rpm at the same power',
              ask: 'About what torque will it make now?',
              replies: ['100 N·m', '33 N·m', '17 N·m'],
              right: 1,
              why: 'P = T × ω, so T = 31,400 ÷ 942 rad/s = 33 N·m. Constant power means torque falls in proportion as speed rises.',
            },
            { do: 'Let the dynamometer drive the shaft', see: 'The current reverses. The motor now acts as a generator and pushes power back into the supply. This is regenerative braking.' },
          ],
          record: 'In your own words: how do torque and power change as a motor’s speed rises past its base speed?',
          after: 'Strong torque from zero, then constant power. That curve is why an EV needs only one gear.',
        },
      },
      {
        say: "Power is torque times angular speed. Use radians per second: rpm times 2π over 60. It is the same formula we used for engines.",
        board: {
          title: 'Motor power',
          lines: [
            'P = T × ω,   ω = rpm × 2π ÷ 60',
            '250 N·m at 3,000 rpm: ω = 314 rad/s',
            'P = 250 × 314 = 78.5 kW',
            'Motor efficiency: roughly 90 to 97% in good conditions',
          ],
        },
      },
      {
        say: "Most EV motors are permanent-magnet synchronous motors. Others, induction motors, have no magnets and a rotor that lags the field a little.",
        board: {
          title: 'Kinds of traction motor',
          lines: [
            'Permanent-magnet synchronous: efficient, compact, uses magnets',
            'Induction: no magnets, rugged, a rotor that lags the field',
            'Both: a stator with three sets of windings',
            'Both: need an inverter to run from a battery',
          ],
        },
      },
      {
        check: {
          ask: 'A motor makes 120 N·m at 5,000 rpm. Power is torque times angular speed. About what power is that?',
          replies: ['12 kW', '25 kW', '63 kW', '600 kW'],
          right: 2,
          why: 'ω = 5,000 × 0.1047 = 524 rad/s. P = 120 × 524 = 62.8 kW. Taking rpm straight gives 600,000, which is not even in the right units.',
        },
      },
      {
        say: "Here is the problem. A battery gives steady DC. A motor wants three alternating currents, each a third of a cycle apart. The inverter makes them.",
        board: {
          title: 'The inverter',
          lines: [
            'Six power switches (IGBT or silicon-carbide MOSFET)',
            'They switch on and off thousands of times a second (PWM)',
            'The average of the pulses forms three sine waves',
            'The three waves are 120° apart: a rotating magnetic field',
          ],
        },
      },
      { say: "It controls two things. How fast the pattern repeats sets the field’s speed. How wide the pulses are sets the voltage, so the current and torque." },
      {
        say: "The rotor follows the field. Its speed depends on the frequency and the number of poles. Count poles, divide, and you know the rpm.",
        board: {
          title: 'Synchronous speed',
          lines: [
            'n = 120 × f ÷ p     (n in rpm, f in hertz, p = poles)',
            '4 poles, 100 Hz:  n = 120 × 100 ÷ 4 = 3,000 rpm',
            'More frequency, more speed',
            'More poles, less speed for the same frequency',
          ],
        },
      },
      {
        check: {
          ask: 'A car must go faster, on the same motor. What must the inverter do?',
          replies: ['Lower the frequency', 'Raise the frequency', 'Add more poles', 'Reverse the battery'],
          right: 1,
          why: 'n = 120 f ÷ p, and p is built into the motor, so only f can change. A higher frequency makes the field and the rotor spin faster.',
        },
      },
      { say: "A single reduction gear, usually about 8 or 10 to 1, links the motor to the wheels." },
      { say: "At road speed a motor can spin at 12,000 rpm or more, far faster than a wheel." },
      { pause: 'Any questions so far? Torque, power and speed are one relationship, so ask until it is clear.' },
      {
        solve: {
          title: 'Speed of the field',
          prompt: 'A traction motor has 6 poles. The inverter drives it at 350 Hz. What is its synchronous speed in rpm? Use `n = 120 × f ÷ p`.',
          answer: 7000,
          unit: 'rpm',
          tolerance: 20,
          hints: [
            'Multiply 120 by the frequency: 120 × 350.',
            '120 × 350 = 42,000. Divide by the number of poles, 6.',
          ],
          solution: 'n = 120 × f ÷ p = 120 × 350 ÷ 6 = 42,000 ÷ 6 = 7,000 rpm. With a 9 to 1 reduction gear, that is about 780 rpm at the wheels.',
          after: 'And that is how the pedal becomes motion: the computer picks a frequency and a current.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what an inverter does and why an electric car needs one.',
          look: ['DC', 'AC', 'three', 'frequency', 'speed', 'torque', 'current'],
          model: 'The battery gives DC, but the motor needs three alternating currents that make a rotating magnetic field. The inverter switches the DC very fast to build them. Its frequency sets the speed and the current sets the torque.',
        },
      },
    ],
    recap: [
      'A motor’s torque follows its current. Back-EMF grows with speed, so torque falls and power levels off above base speed.',
      'Power is P = T × ω, with ω in radians per second. Good traction motors are 90 to 97 percent efficient.',
      'An inverter turns DC into three AC waves, 120° apart, using fast switches. Frequency sets speed; current sets torque.',
      'Synchronous speed is n = 120 f ÷ p. The same motor works as a generator in regenerative braking.',
    ],
    words: [
      { term: 'traction motor', means: 'the electric motor that drives the wheels' },
      { term: 'back-EMF', means: 'the voltage a spinning motor makes, which opposes the supply and grows with speed' },
      { term: 'inverter', means: 'a set of switches that turns DC from the battery into three-phase AC for the motor' },
      { term: 'three-phase', means: 'three alternating currents, each a third of a cycle apart' },
      { term: 'synchronous speed', means: 'the speed of the rotating field: 120 × frequency ÷ poles, in rpm' },
      { term: 'PWM', means: 'pulse-width modulation: switching on and off fast so the average acts like a smooth wave' },
    ],
    homework: {
      deed: 'Read a real EV motor’s specs and check the power arithmetic',
      how: 'Find a real electric car’s motor specs: peak power in kW and peak torque in N·m (a manufacturer’s site). Work out the speed at which power = torque × ω would just be reached, using ω = P ÷ T and rpm = ω × 60 ÷ 2π. Is it a believable motor speed? Write one sentence about why the torque falls above it.',
      link: 'https://www.energy.gov/eere/vehicles/how-do-all-electric-cars-work',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'auto303-3',
    title: 'Charging, range and regeneration',
    minutes: 13,
    goals: [
      'Estimate charging time from energy and charger power',
      'Calculate drag and rolling forces, and say what drives range',
      'Explain regenerative braking and its limits',
    ],
    steps: [
      {
        say: "Now the questions every EV owner asks. How long to charge? How far will it go? And where does the energy of braking go? One lesson, three answers.",
        board: {
          title: 'Charging, Range and Regeneration',
          lines: [
            'Charging time = energy ÷ (power × efficiency)',
            'Fast charging and its taper',
            'Drag and rolling resistance set range',
            'Regeneration returns braking energy',
          ],
        },
      },
      {
        say: "There are three kinds of charging. The wall in a house is slow, a 240-volt outlet is routine, and a roadside DC charger is fast.",
        board: {
          title: 'Levels of charging',
          lines: [
            'Level 1: 120 V outlet, about 1.4 kW',
            'Level 2: 240 V, about 7 to 11 kW for most home units',
            'DC fast: 50 to 350 kW, a roadside station',
            'AC chargers feed the car’s onboard charger; DC goes direct',
          ],
        },
      },
      {
        say: "Charging time is energy over power, with a loss factor for the wires and the onboard charger. About 90 percent gets through on AC.",
        board: {
          title: 'Charging time',
          lines: [
            't = E ÷ (P × η)',
            'Add 50 kWh at 7.2 kW (30 A × 240 V), η = 0.9',
            't = 50 ÷ (7.2 × 0.9) = 50 ÷ 6.48',
            't = 7.7 hours: overnight',
          ],
        },
      },
      {
        lab: {
          title: 'Charging a cell module',
          at: 0,
          intro: "Back to the demonstration table. A charger is connected to a battery module, with a display showing its voltage and current.",
          steps: [
            { do: 'Start charging an empty module', see: 'The current is held at a steady, set value while the voltage creeps up. This first phase is constant current.' },
            {
              do: 'Wait until each cell reaches 4.2 V',
              ask: 'The charger now holds the voltage and the current falls away. Why?',
              replies: ['The cells are full enough that they accept less and less current', 'The charger is broken', 'The cells have gotten colder'],
              right: 0,
              why: 'At 4.2 V per cell the limit is reached. The charger holds that voltage, and as the cells fill, the current they take shrinks. That is the constant-voltage phase.',
            },
            { do: 'Compare with a fast-charge session', see: 'At first the power is very high, often over 100 kW in a car. Past about 80 percent, the charger lowers it sharply to protect the cells.' },
          ],
          record: 'In your own words: why does a fast charger slow down once the battery is mostly full?',
          after: 'That is why the usual benchmark is 10 to 80 percent. The last 20 percent can take as long as the first 70.',
        },
      },
      { say: "In the U.S., older cars use the J1772 plug for AC and CCS for DC. The industry is moving to NACS, standardized as SAE J3400." },
      { say: "EPA labels electric cars in MPGe: miles per 33.7 kilowatt-hours, the energy in a gallon of gasoline. It lets you compare cars fairly." },
      { say: "Now range. On the road a car fights two forces: air drag, which grows with the square of speed, and rolling resistance of the tires. Both are simple." },
      {
        say: "Drag is half the air density times the drag coefficient, the frontal area and the speed squared. Rolling resistance is a small fraction of weight.",
        board: {
          title: 'Forces at 30 m/s (108 km/h)',
          lines: [
            'Drag = ½ ρ Cd A v²  (ρ = 1.2 kg/m³, Cd = 0.25, A = 2.3 m²)',
            'Drag = 0.5 × 1.2 × 0.25 × 2.3 × 900 = 310 N',
            'Rolling = Crr m g = 0.01 × 1,800 × 9.81 = 177 N',
            'Total 487 N.  Power = 487 × 30 = 14.6 kW at the wheels',
          ],
        },
      },
      {
        check: {
          ask: 'A driver goes from 80 km/h to 120 km/h on the highway. The speed is 1.5 times as high. By roughly what factor does the drag force grow?',
          replies: ['1.5', '2.25', '3.4', '4'],
          right: 1,
          why: 'Drag goes with speed squared: 1.5² = 2.25. Power, which is force times speed, grows with the cube: 1.5³ = 3.4. That is why highway speed eats range.',
        },
      },
      { say: "So at 108 km/h this car needs 14.6 kilowatts at the wheels. Divide by the speed: about 13.5 kWh per 100 km." },
      { say: "Add drivetrain losses of about ten percent and it is 15 kWh per 100 km. That is in line with efficient real cars at this speed." },
      { say: "Other things matter. Cold slows the chemistry and the heater draws power, so range can drop by a fifth or more in freezing weather." },
      { say: "Weight and hills count too. Preheating the car while it is plugged in helps." },
      {
        say: "Finally, regeneration. Braking can run the motor as a generator, with the car’s motion as its input. Part of that energy returns to the battery.",
        board: {
          title: 'Regenerative braking',
          lines: [
            'Motor acts as a generator while slowing the car',
            'Returns roughly 60 to 70% of braking energy to the battery',
            'Limited by the battery: full or cold, it cannot accept it',
            'Friction brakes blend in for hard stops',
          ],
        },
      },
      {
        check: {
          ask: 'A driver parks at the top of a long hill with a full battery, then descends. Why might regeneration be weak at the start of the descent?',
          replies: ['The motor is too small', 'A full battery cannot accept much charge', 'The brakes are cold', 'Downhill adds drag'],
          right: 1,
          why: 'Regeneration needs somewhere to put the energy. A battery at or near 100 percent limits how much current it takes, so the friction brakes help until it has room.',
        },
      },
      { pause: 'Any questions so far? Time to put numbers on charging.' },
      {
        solve: {
          title: 'How long to fill up',
          prompt: 'A car needs 40 kWh added. A wall charger supplies 11 kW and the overall efficiency is 90 percent. How many hours will it take? Use `t = E ÷ (P × η)`.',
          answer: 4.04,
          unit: 'hours',
          tolerance: 0.05,
          hints: [
            'Multiply the charger’s power by the efficiency: 11 × 0.9 = 9.9 kW into the battery.',
            'Divide the energy, 40 kWh, by 9.9.',
          ],
          solution: 't = E ÷ (P × η) = 40 ÷ (11 × 0.9) = 40 ÷ 9.9 = 4.04 hours. About four hours: overnight with time to spare.',
          after: 'Efficiency costs you electricity too: the grid supplies 40 ÷ 0.9 = 44.4 kWh to put 40 into the battery.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three things that affect how far an electric car goes on a charge, and which you can control.',
          example: 'Speed (drag grows with speed squared), temperature and heater use, and weight or tire pressure. I control speed, preheating while plugged in, and tire pressure.',
        },
      },
    ],
    recap: [
      'Charging time is t = E ÷ (P × η). Level 1 is about 1.4 kW, Level 2 about 7 to 11 kW, DC fast 50 to 350 kW.',
      'Charging is constant current, then constant voltage. Fast chargers slow down after about 80 percent to protect the cells.',
      'Drag grows with speed squared and power with its cube, so highway speed costs range. Cold and weight cost range too.',
      'Regenerative braking returns roughly 60 to 70 percent of braking energy, if the battery can take it.',
    ],
    words: [
      { term: 'Level 2 charging', means: 'charging from a 240-volt supply, typically 7 to 11 kW' },
      { term: 'DC fast charging', means: 'a roadside charger that feeds direct current straight to the battery' },
      { term: 'constant current / constant voltage', means: 'the two phases of charging a lithium-ion cell' },
      { term: 'drag coefficient (Cd)', means: 'a number for how slippery a shape is in the air' },
      { term: 'rolling resistance', means: 'the force that tires lose to flexing as they roll' },
      { term: 'MPGe', means: 'miles per gallon equivalent: miles per 33.7 kWh, gasoline’s energy in a gallon' },
    ],
    homework: {
      deed: 'Estimate your own charging time and cost for a week of driving',
      how: 'Estimate your weekly miles. Use 0.3 kWh per mile as an average EV. Multiply for kWh per week. Find your electricity price per kWh on your utility bill and compute weekly cost. Then divide the weekly kWh by a Level 2 charger’s 7.2 kW (times 0.9) to get the hours of charging needed.',
      link: 'https://www.fueleconomy.gov/feg/evsbs.shtml',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'auto303-4',
    title: 'Safety systems and vehicle software',
    minutes: 13,
    goals: [
      'Say what each driver-assist sensor measures, and how they are combined',
      'Calculate time to collision and the braking distance a system needs',
      'Describe the levels of driving automation and how vehicle software is kept safe',
    ],
    steps: [
      {
        say: "A modern car is a computer network on wheels. Today we look at how it senses the road, how it decides to help you, and how that software is kept safe.",
        board: {
          title: 'Safety Systems and Software',
          lines: [
            'Sensors: camera, radar, ultrasonic, lidar',
            'Sensor fusion and time to collision',
            'Levels of automation',
            'ECUs, the CAN bus and safe software',
          ],
        },
      },
      {
        say: "Driver-assist features are common now. A few of them do most of the work, and each rides on the same sensors.",
        board: {
          title: 'Driver-assist features',
          lines: [
            'Automatic emergency braking (AEB)',
            'Adaptive cruise control: holds a gap to the car ahead',
            'Lane keeping: nudges the steering at the lane line',
            'Blind-spot warning, and parking sensors',
          ],
        },
      },
      { say: "These are assist systems. The driver stays responsible." },
      { say: "Major automakers committed to make automatic emergency braking standard on nearly all new cars by 2022." },
      {
        lab: {
          title: 'The sensor bench',
          at: 0,
          intro: "Come to the demonstration table. A sensor bench has an ultrasonic sensor, a radar module and a camera, with a target on a rail.",
          steps: [
            {
              do: 'Read the ultrasonic sensor: echo after 11.7 ms',
              ask: 'Sound travels 343 m/s, and the echo goes out and back. How far is the target?',
              replies: ['4.0 m', '2.0 m', '0.5 m'],
              right: 1,
              why: 'Distance = speed × time ÷ 2, since the sound goes there and back: 343 × 0.0117 ÷ 2 = 2.0 m. Forgetting to halve gives 4.0 m.',
            },
            { do: 'Roll the target toward the radar at 30 m/s (scaled)', see: 'A 77 GHz radar reads a frequency shift of about 15.4 kHz: the Doppler effect. The shift gives the closing speed directly, plus the range from echo time.' },
            {
              do: 'Cover the radar with a plastic panel and spray mist',
              ask: 'What does the radar still measure well?',
              replies: ['Distance and speed of the target', 'The color of a traffic light', 'The text on a sign'],
              right: 0,
              why: 'Radio waves pass through plastic bumpers, rain and fog, and the Doppler shift gives speed. But radar shows little detail. Reading a light or a sign is a job for the camera.',
            },
            { do: 'Shine a bright lamp into the camera', see: 'The picture washes out. A camera reads lane lines, signs and colors well, but low sun and glare can blind it. That is why systems combine sensors.' },
          ],
          record: 'In your own words: what is each of these three sensors good at, and what is it weak at?',
          after: 'Ultrasonic for close and slow, radar for range and speed in any weather, camera for what things are. Lidar adds a 3D map from laser pulses.',
        },
      },
      {
        say: "No sensor is perfect, so the computer combines them. That is sensor fusion: radar says something is 60 meters ahead, the camera says it is a car.",
        board: {
          title: 'Sensor fusion',
          lines: [
            'Radar: range and speed, any weather, little detail',
            'Camera: lanes, signs, colors, shapes; hurt by glare',
            'Ultrasonic: a few meters; parking',
            'Lidar: laser pulses, a 3D point map; used on some vehicles',
          ],
        },
      },
      {
        say: "Now the decision. Time to collision is the gap divided by the closing speed. The car also needs room to stop: the distance from our braking lesson.",
        board: {
          title: 'Time to collision and stopping',
          lines: [
            'TTC = gap ÷ closing speed',
            'Gap 60 m, closing at 25 m/s:  TTC = 60 ÷ 25 = 2.4 s',
            'Braking distance = v² ÷ (2 a)',
            'At 25 m/s with a = 8 m/s²:  625 ÷ 16 = 39 m',
          ],
        },
      },
      {
        check: {
          ask: 'A car closes on a stopped vehicle 50 m ahead at 20 m/s. What is the time to collision?',
          replies: ['0.4 s', '2.5 s', '10 s', '1,000 s'],
          right: 1,
          why: 'TTC = gap ÷ closing speed = 50 ÷ 20 = 2.5 s. Multiplying instead of dividing gives 1,000.',
        },
      },
      { say: "An AEB system first warns the driver. If there is still no reaction and time is nearly gone, it brakes hard." },
      { say: "It has to be right. A false stop is dangerous too, so designers tune the system for both." },
      {
        say: "How much help is the car offering? Engineers use SAE’s six levels of driving automation, from 0 to 5. The key question is who is responsible.",
        board: {
          title: 'Levels of driving automation (SAE)',
          lines: [
            '0: none, warnings only.   1: steering OR speed assist',
            '2: steering AND speed assist. The driver must supervise',
            '3: drives in set conditions, hands back when asked',
            '4: drives itself in a defined area.  5: anywhere, any time',
          ],
        },
      },
      { say: "Most cars sold today are at Level 1 or 2. You are responsible all the time." },
      { say: "Level 4 vehicles run in limited areas of some cities. Level 5 does not exist yet." },
      {
        check: {
          ask: 'A car holds its lane and its speed, but the manual says the driver must watch the road and be ready to take over at any time. What level is it?',
          replies: ['Level 1', 'Level 2', 'Level 4', 'Level 5'],
          right: 1,
          why: 'Steering and speed both assisted, with the driver supervising throughout: that is Level 2. Level 3 and above let the system be responsible in some conditions.',
        },
      },
      {
        say: "Behind all this is software, and plenty of it. A modern car has dozens to over a hundred small computers, called ECUs, talking over networks like CAN.",
        board: {
          title: 'Vehicle software',
          lines: [
            'ECU: electronic control unit, a small computer for one job',
            'CAN bus: shared wires carrying short messages',
            'Over-the-air (OTA) updates fix software remotely',
            'ISO 26262: the standard for functional safety',
          ],
        },
      },
      { say: "Safety-critical software is built differently. Parts are rated by how bad a failure would be." },
      { say: "The riskiest get duplicate computers, built-in checks and heavy testing." },
      { pause: 'Any questions so far? The levels of automation cause the most confusion, so ask.' },
      {
        solve: {
          title: 'Room to stop',
          prompt: 'A car travels at 25 m/s. The braking system can slow it at 8 m/s². How far, in meters, does the car need to stop? Use `d = v² ÷ (2a)`.',
          answer: 39,
          unit: 'm',
          tolerance: 0.5,
          hints: [
            'Square the speed: 25 × 25 = 625.',
            'Divide by twice the deceleration, 2 × 8 = 16.',
          ],
          solution: 'd = v² ÷ (2a) = 625 ÷ 16 = 39 m. Add the system’s own delay, say 0.2 s × 25 m/s = 5 m, and it needs about 44 m of warning. Radar sees well beyond that.',
          after: 'That is the number the engineers work from: sensors must see farther than the car needs to stop.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why driver-assist systems use several kinds of sensor together.',
          look: ['radar', 'camera', 'weather', 'fusion', 'weakness', 'combine'],
          model: 'Each sensor has strengths and weaknesses. Radar measures range and speed in any weather but sees little detail; a camera recognizes lanes and signs but is hurt by glare. Combining them covers each one’s gaps.',
        },
      },
    ],
    recap: [
      'Radar measures range and speed in any weather, cameras recognize shapes and signs, ultrasonic covers close range, lidar maps in 3D.',
      'Sensor fusion combines them. Time to collision is gap ÷ closing speed, and the system needs braking distance v² ÷ (2a).',
      'SAE levels run 0 to 5. At Levels 1 and 2 the driver is always responsible; most cars sold today are there.',
      'A car has dozens to over a hundred ECUs on networks like CAN. Safety-critical software follows standards such as ISO 26262.',
    ],
    words: [
      { term: 'ADAS', means: 'advanced driver-assistance systems: automatic braking, lane keeping, adaptive cruise' },
      { term: 'radar', means: 'a sensor using radio waves to measure distance and speed' },
      { term: 'lidar', means: 'a sensor using laser pulses to build a 3D map of the surroundings' },
      { term: 'sensor fusion', means: 'combining several sensors so each covers the others’ weaknesses' },
      { term: 'time to collision', means: 'the gap divided by the closing speed' },
      { term: 'ECU', means: 'electronic control unit: a small computer in a car, one for each job' },
      { term: 'CAN bus', means: 'the shared network carrying messages between a car’s computers' },
    ],
    homework: {
      deed: 'Find out which driver-assist features a real car has, and what level it is',
      how: 'Pick a car (yours, a family member’s, or one you are curious about). On the manufacturer’s site or in the manual, list its driver-assist features and the sensors each uses (camera, radar, ultrasonic). Decide its SAE level, and note where the manual says the driver must stay in control. Check its IIHS or NHTSA safety ratings.',
      link: 'https://www.nhtsa.gov/vehicle-safety/driver-assistance-technologies',
    },
  },
];

// ───────────────────────── THE FINAL TEST ─────────────────────────
export const EXAM = [
  {
    ask: "A battery cell is 3.6 V and 4 Ah. How much energy does it store?",
    replies: ["0.9 Wh", "1.1 Wh", "144 Wh", "14.4 Wh"],
    right: 3,
    why: "Energy in watt-hours is volts × amp-hours: 3.6 × 4 = 14.4 Wh. Dividing instead of multiplying gives 0.9.",
  },
  {
    ask: "A pack is wired 100 cells in series, each 3.6 V and 5 Ah. What are its voltage and capacity?",
    replies: ["3.6 V and 500 Ah", "360 V and 5 Ah", "360 V and 500 Ah", "36 V and 50 Ah"],
    right: 1,
    why: "Series adds voltage: 100 × 3.6 = 360 V. Capacity stays that of one cell, 5 Ah. Only parallel strings add capacity.",
  },
  {
    ask: "Why can one weak cell limit the whole series string?",
    replies: ["The same current flows through every cell, so the weakest empties first", "It has the highest voltage", "It heats the others", "Series cells share capacity equally"],
    right: 0,
    why: "Cells in series carry the same current. The cell with the least capacity runs empty first, and the string must stop to avoid damaging it.",
  },
  {
    ask: "An EV is to travel 300 km at 16 kWh per 100 km, using 90 percent of its pack. What pack size does it need?",
    replies: ["43 kWh", "48 kWh", "53 kWh", "58 kWh"],
    right: 2,
    why: "Usable energy = 3 × 16 = 48 kWh. Divide by 0.9 for the whole pack: 53.3 kWh. Stopping at 48 forgets the unused 10 percent.",
  },
  {
    ask: "A traction motor makes 200 N·m at 4,000 rpm. About what power is it delivering?",
    replies: ["84 kW", "8 kW", "26 kW", "800 kW"],
    right: 0,
    why: "ω = 4,000 × 0.1047 = 419 rad/s. P = 200 × 419 = 83.8 kW, about 84 kW. Skipping the conversion to radians gives 800,000.",
  },
  {
    ask: "What does the inverter do in an electric car?",
    replies: ["Converts AC from the wall to DC for the battery", "Steps the voltage down for the radio", "Reverses the direction of the car", "Converts DC from the battery to three-phase AC for the motor"],
    right: 3,
    why: "The battery supplies DC, but the motor needs three alternating currents that make a rotating field. The inverter creates them by fast switching. The onboard charger does the AC-to-DC job.",
  },
  {
    ask: "A motor has 4 poles. The inverter runs it at 200 Hz. What is the synchronous speed?",
    replies: ["1,500 rpm", "6,000 rpm", "3,000 rpm", "12,000 rpm"],
    right: 1,
    why: "n = 120 × f ÷ p = 120 × 200 ÷ 4 = 6,000 rpm. Using the number of pole pairs instead of poles would give 12,000.",
  },
  {
    ask: "A car adds 36 kWh from a 6 kW charger at 90 percent efficiency. About how long does it take?",
    replies: ["5 h", "6 h", "6.7 h", "7.4 h"],
    right: 2,
    why: "t = 36 ÷ (6 × 0.9) = 36 ÷ 5.4 = 6.7 hours. Leaving out the efficiency gives 6 hours, which is too short.",
  },
  {
    ask: "A car’s speed rises by 20 percent (a factor of 1.2). By about how much does its aerodynamic drag force rise?",
    replies: ["20 percent", "33 percent", "73 percent", "44 percent"],
    right: 3,
    why: "Drag goes with speed squared: 1.2² = 1.44, a 44 percent rise. Power would rise with the cube, 1.73, or 73 percent.",
  },
  {
    ask: "A radar reports a stopped car 80 m ahead while you close at 20 m/s. About what is the time to collision?",
    replies: ["0.25 s", "4 s", "16 s", "1,600 s"],
    right: 1,
    why: "TTC = gap ÷ closing speed = 80 ÷ 20 = 4 s. Multiplying gives 1,600; the numbers must be divided to get seconds.",
  },
];
