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
      link: 'https://www.fueleconomy.gov/',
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'auto303-5',
    title: 'Pack design: configuration, C-rate and heat',
    minutes: 13,
    goals: [
      'Choose a series and parallel layout from voltage and energy targets',
      'Work out C-rate and the current each cell must carry',
      'Estimate pack resistance and the heat it makes at peak power',
    ],
    steps: [
      {
        say: "Unit one gave you the parts. Now we practice: design a pack from targets, the way an engineer does, then check that it will not cook itself.",
        board: {
          title: 'Designing a Pack',
          lines: [
            'Start from three targets: voltage, energy, power',
            'Series count sets the voltage',
            'Parallel count sets the capacity',
            'Then check C-rate and heat before you trust it',
          ],
        },
      },
      { say: "A brief: the pack sits near 360 volts, holds about 75 kilowatt-hours and delivers 150 kilowatts at peak. The cell is 3.6 volts and 5 amp-hours." },
      {
        say: "Voltage first: target ÷ cell voltage. Capacity next: energy ÷ voltage. Then divide by the cell’s amp-hours to count the strings in parallel.",
        board: {
          title: 'Worked: the layout',
          lines: [
            'Series: 360 V ÷ 3.6 V = 100 cells',
            'Pack capacity: 75,000 Wh ÷ 360 V = 208 Ah',
            'Strings: 208 Ah ÷ 5 Ah = 41.7, so 42 in parallel',
            'Layout: 100s42p = 4,200 cells',
            'Check: 360 V × 210 Ah = 75.6 kWh',
          ],
        },
      },
      { say: "Round the parallel count up. Round it down and the pack comes in short of the energy target, and you cannot add capacity back later." },
      { say: "Now power. Engineers describe how hard a battery works with its C-rate: the current divided by the capacity. One C would empty the pack in one hour." },
      {
        say: "Current is power divided by voltage. Divide that by the pack’s amp-hours for the C-rate, and by the strings for the load on each cell.",
        board: {
          title: 'Worked: C-rate',
          lines: [
            'Current = 150,000 W ÷ 360 V = 417 A',
            'C-rate = 417 A ÷ 210 Ah = 2.0 C',
            'Per cell: 417 A ÷ 42 strings = 9.9 A',
            'The datasheet must allow at least 9.9 A continuous',
            'Leave a margin: do not run a cell at its limit',
          ],
        },
      },
      {
        check: {
          ask: 'A pack needs 288 V nominal from 3.6 V cells. How many cells in series?',
          replies: ['60', '72', '80', '288'],
          right: 2,
          why: '288 ÷ 3.6 = 80 cells in series. The parallel count comes later, from the energy. Using 288 would treat every cell as one volt.',
        },
      },
      { say: "A real pack is not a perfect source. Each cell has internal resistance, a few thousandths of an ohm." },
      { say: "Resistance adds along a series string, and parallel strings share the current, so more strings means less resistance for the whole pack." },
      {
        say: "Resistance matters because current flows through it. The voltage sags by current times resistance, and the heat is current squared times resistance.",
        board: {
          title: 'Worked: sag and heat',
          lines: [
            'Cell: 25 mΩ.  Pack: 100 × 25 mΩ ÷ 42 = 60 mΩ',
            'Sag at 417 A: 417 × 0.060 = 25 V',
            'Heat: I² × R = 417² × 0.060 = 10.4 kW',
            'About 7% of the 150 kW becomes heat',
            'The cooling system must carry that away',
          ],
        },
      },
      {
        check: {
          ask: 'Two packs use the same cells, but pack B has twice as many strings in parallel. Which has the lower total resistance?',
          replies: ['Pack A', 'Pack B', 'They are equal', 'It depends on the voltage'],
          right: 1,
          why: 'Strings in parallel share the current, so the pack’s resistance falls as strings are added. More parallel strings means less sag and less heat at the same power.',
        },
      },
      { say: "Heat grows with the square of current: halve the current and heat falls to a quarter. Hard driving and fast charging both demand good cooling." },
      {
        lab: {
          title: 'A module under load',
          at: 0,
          intro: "Come to the demonstration table. A four-cell module is wired to a meter and a load, so we can measure its resistance the way a test lab does.",
          steps: [
            { do: 'Measure the voltage with no load', see: 'The meter reads 14.8 V. This is the open-circuit voltage, with no current flowing.' },
            {
              do: 'Connect a 10 A load and read again',
              ask: 'The meter now shows 14.1 V. Why is it lower?',
              replies: ['Internal resistance drops some voltage', 'The cells lost 5% of their charge', 'The meter is wrong'],
              right: 0,
              why: 'Current flowing through the cells’ own resistance drops voltage, just as it does in any wire. The charge in the cells has barely changed in a few seconds.',
            },
            {
              do: 'Work out the module’s resistance',
              ask: 'The voltage fell 0.7 V at 10 A. What is the resistance?',
              replies: ['0.07 Ω', '0.7 Ω', '7 Ω'],
              right: 0,
              why: 'R = voltage drop ÷ current = 0.7 ÷ 10 = 0.07 Ω. This is how test labs measure it: a known current, and the drop it causes.',
            },
            { do: 'Feel the module after a minute under load', see: 'It is warm. The heat is I² × R = 10² × 0.07 = 7 W. At 400 A, in a full pack, the same effect is far larger.' },
          ],
          record: 'In your own words: how do you measure a battery’s internal resistance, and why does it matter?',
          after: 'That drop and that heat are the reason a pack has a power limit, and why cold, high-resistance cells deliver less.',
        },
      },
      { say: "Now the real mistakes. One: treating 3.6 volts as constant, when a cell runs from 4.2 full to about 3.0 empty. Two: mixing up series and parallel." },
      { say: "Three: forgetting heat. A layout can meet every voltage and energy target and still be unbuildable because it cannot shed its own heat." },
      {
        check: {
          ask: 'A pack delivers 90 kW and holds 60 kWh. What is its C-rate at that moment?',
          replies: ['0.67 C', '1.5 C', '6 C', '150 C'],
          right: 1,
          why: 'C-rate is power ÷ energy when both are in the same units: 90 kW ÷ 60 kWh = 1.5 C. It would empty in 40 minutes at that rate.',
        },
      },
      { say: "Check your work three ways: multiply back to the energy, confirm cells equal series times parallel, and see that voltage lands near target." },
      { pause: 'Any questions so far? The layout, the C-rate and the heat all come from the same few numbers, so ask until the chain is clear.' },
      {
        solve: {
          title: 'Size a 400 V pack',
          prompt: 'A pack must be near 400 V and hold about 60 kWh. Use 3.6 V, 4 Ah cells. Put 110 cells in series (396 V), and round the parallel count up. How many cells in all?',
          answer: 4180,
          unit: 'cells',
          tolerance: 10,
          hints: [
            'Capacity needed: 60,000 Wh ÷ 396 V = 151.5 Ah.',
            'Strings: 151.5 Ah ÷ 4 Ah = 37.9, so round up to 38. Then multiply 110 by 38.',
          ],
          solution: '60,000 ÷ 396 = 151.5 Ah. 151.5 ÷ 4 = 37.9, rounded up to 38 strings. Cells = 110 × 38 = 4,180. Check: 396 V × 152 Ah = 60.2 kWh.',
          after: 'That is a 110s38p pack. Checking it by multiplying back is the habit that saves a design review.',
        },
      },
      {
        solve: {
          title: 'Heat at peak current',
          prompt: 'A pack is 96 cells in series and 40 strings in parallel. Each cell has 30 mΩ resistance. It carries 300 A. How much heat does it make, in kilowatts?',
          answer: 6.48,
          unit: 'kW',
          tolerance: 0.05,
          hints: [
            'Pack resistance = 96 × 0.030 Ω ÷ 40.',
            'That is 0.072 Ω. Heat = current² × resistance = 300² × 0.072.',
          ],
          solution: 'R = 96 × 0.030 ÷ 40 = 0.072 Ω. Heat = I² × R = 300² × 0.072 = 90,000 × 0.072 = 6,480 W = 6.48 kW.',
          after: 'Almost 6.5 kilowatts of heat from a battery. Now you see why cars have cooling plates and pumps in the pack.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the numbers you must settle before choosing cells for a pack, and the order you would work them out.',
          example: 'Target voltage, so cells in series. Target energy, so capacity and strings in parallel. Peak power, so current and C-rate. Then cell resistance, so sag and heat.',
        },
      },
    ],
    recap: [
      'Series = target voltage ÷ cell voltage. Parallel = energy ÷ voltage ÷ cell amp-hours, rounded up.',
      'C-rate is current ÷ capacity, and current ÷ strings is the load on each cell. It must stay within the datasheet.',
      'Pack resistance falls as parallel strings are added. Heat is I² × R, so halving current quarters the heat.',
      'Always check by multiplying back to the energy, confirming the cell count, and testing voltage against the target.',
    ],
    words: [
      { term: 'C-rate', means: 'current divided by capacity; 1 C empties the pack in an hour' },
      { term: 'internal resistance', means: 'the small resistance inside a cell that drops voltage and makes heat' },
      { term: 'open-circuit voltage', means: 'the voltage with no current flowing' },
      { term: 'voltage sag', means: 'the drop in a battery’s voltage under load: current × resistance' },
      { term: 'string', means: 'a group of cells wired in series; strings are joined in parallel' },
      { term: 'derating', means: 'running a part below its limit to leave a safety margin' },
    ],
    homework: {
      deed: 'Build a pack-sizing spreadsheet and size a pack for a delivery van',
      how: '1. Open a spreadsheet (Excel or Google Sheets).\n2. Make input cells for target voltage, energy in kWh, peak power in kW, cell voltage, cell amp-hours and cell resistance.\n3. Write formulas for series count, parallel count (use ROUNDUP), total cells, pack kWh, peak current, C-rate, current per cell, pack resistance and heat.\n4. Try a van: 350 V, 60 kWh, 120 kW, with a 3.6 V, 5 Ah, 25 mΩ cell.\n5. Save it and write one sentence on whether the cell can carry the current.',
      link: 'https://batteryuniversity.com/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'auto303-6',
    title: 'From motor shaft to road: gearing and force',
    minutes: 13,
    goals: [
      'Turn motor torque into force at the tire using the gear ratio',
      'Turn motor rpm into road speed',
      'Explain why pulling force falls as speed rises at constant power',
    ],
    steps: [
      {
        say: "Unit one gave you torque, power and the single reduction gear. Today you follow one number from the motor shaft to the road, and back.",
        board: {
          title: 'From Motor to Wheel',
          lines: [
            'The gear ratio multiplies torque and divides speed',
            'Wheel torque = motor torque × ratio × efficiency',
            'Force = wheel torque ÷ tire radius',
            'Speed = wheel rpm × circumference',
          ],
        },
      },
      {
        say: "Start with force. A motor makes 250 newton-meters, a 9 to 1 reduction gear is 97 percent efficient, and the tire radius is 0.34 meters.",
        board: {
          title: 'Worked: force at the road',
          lines: [
            'Wheel torque = 250 × 9 × 0.97 = 2,183 N·m',
            'Force = 2,183 ÷ 0.34 = 6,420 N',
            'Mass 1,900 kg: a = 6,420 ÷ 1,900 = 3.4 m/s²',
            'That is the push before drag and grip limits',
          ],
        },
      },
      { say: "That 3.4 m/s² is the most the motor could push this car at full torque. In real life, tire grip and battery power set limits too." },
      { say: "Tire size is a trap. Use the radius, half the diameter. The rolling radius, with the car’s weight on it, is a little less than unloaded." },
      {
        check: {
          ask: 'A tire measures 0.68 m across. Which number goes into force = wheel torque ÷ radius?',
          replies: ['0.68 m', '0.34 m', '1.07 m', '0.17 m'],
          right: 1,
          why: 'Force at the road comes from torque divided by radius, and the radius is half the diameter: 0.34 m. Using the diameter would halve your force.',
        },
      },
      {
        say: "Now speed, the other direction. The gear divides the motor’s rpm, and the tire turns that into distance. Convert rpm to radians a second first.",
        board: {
          title: 'Worked: road speed',
          lines: [
            'Motor 12,000 rpm, ratio 9:1',
            'Wheel: 12,000 ÷ 9 = 1,333 rpm',
            'ω = 1,333 × 0.1047 = 139.6 rad/s',
            'v = ω × r = 139.6 × 0.34 = 47.5 m/s',
            '47.5 × 3.6 = 171 km/h',
          ],
        },
      },
      { say: "A tire code such as 235/45 R18 means 235 mm wide, a sidewall 45 percent of that, on an 18 inch rim. That makes a diameter near 669 mm." },
      { say: "So the radius is about 0.33 meters. Reading the tire code is how you find it when no spec sheet will tell you." },
      { say: "That is the speed the motor could reach at its limit. Many cars stop well short of it with a software limit that protects the motor and the tires." },
      {
        check: {
          ask: 'The same motor is given a 12 to 1 ratio instead of 9 to 1. What happens to top speed and wheel force?',
          replies: ['Speed falls, force rises', 'Speed rises, force rises', 'Both fall', 'Neither changes'],
          right: 0,
          why: 'A bigger ratio multiplies torque more and divides speed more. The same motor rpm now gives a lower road speed and a stronger pull.',
        },
      },
      {
        say: "Force does not stay at its peak. Above the motor’s base speed it runs at about constant power, and force equals power divided by speed.",
        board: {
          title: 'Constant power',
          lines: [
            'Force = power ÷ speed',
            '100 kW at 27.8 m/s (100 km/h): 3,600 N',
            'Drag + rolling there: about 440 N',
            'Net 3,160 N: a = 3,160 ÷ 1,900 = 1.7 m/s²',
            'At 200 km/h the same power gives half the force',
          ],
        },
      },
      { say: "So the pull is enormous from a stop and tapers as speed rises. That is why the start of a launch feels stronger than the end." },
      {
        lab: {
          title: 'Why an engine needs a gearbox',
          at: 1,
          intro: "Come to the engine stand. The cutaway engine has its torque curve on a display, and a motor’s curve is drawn beside it.",
          steps: [
            { do: 'Read the engine’s torque curve', see: 'Torque is weak below 1,500 rpm, peaks near 4,000 rpm and drops past 6,000. The engine only works well inside that band.' },
            {
              do: 'Compare a car at 20 km/h and at 120 km/h',
              ask: 'With one fixed gear, wheel speed rises six times. What happens to the engine?',
              replies: ['It spins six times faster and leaves its band', 'It stays at the same speed', 'It spins slower'],
              right: 0,
              why: 'A fixed gear locks engine speed to wheel speed. A six-times range of road speeds would carry the engine out of its useful band, so engines need several gears.',
            },
            { do: 'Look at the motor’s curve', see: 'Strong torque from zero, then constant power out past 12,000 rpm. One ratio covers the whole range of road speeds.' },
            {
              do: 'Imagine adding a second ratio to the motor',
              ask: 'What would a second gear give an electric car?',
              replies: ['Better efficiency and top speed, at a cost in weight', 'Twice the torque at every speed', 'Regenerative braking'],
              right: 0,
              why: 'A few performance EVs use two speeds. It helps at high speed and costs weight, cost and complexity, so most carmakers choose the single gear.',
            },
          ],
          record: 'In your own words: why does a gasoline car need a gearbox while most electric cars do not?',
          after: 'The motor’s wide, flat power band is what lets a simple single gear do the work.',
        },
      },
      { say: "Time to check your work. These are the mistakes that wreck a drivetrain calculation, and each one is easy to catch." },
      {
        say: "Look at the units in every line. Use radius, not diameter, and count efficiency once. Then compare with the car’s published figures.",
        board: {
          title: 'Checking your work',
          lines: [
            'Units: N·m, rad/s, m/s, newtons',
            'Radius, not diameter',
            'Efficiency counted once',
            'Compare with the published top speed and 0–100 time',
          ],
        },
      },
      {
        check: {
          ask: 'At constant power a car doubles its speed from 15 to 30 m/s. What happens to the motor’s pulling force?',
          replies: ['It doubles', 'It stays the same', 'It falls to a quarter', 'It halves'],
          right: 3,
          why: 'Force = power ÷ speed. Double the speed at the same power and the force is half. Power and speed are what you can buy, and force follows.',
        },
      },
      { pause: 'Any questions so far? Force, speed and the ratio are one chain, so tell me where it feels loose.' },
      { say: "Two to try. Write each step down as you go, and check the units at the end." },
      {
        solve: {
          title: 'Force at the wheels',
          prompt: 'A motor makes 200 N·m. The reduction is 10 to 1, drivetrain efficiency is 0.95, and the tire radius is 0.33 m. What force reaches the road, in newtons?',
          answer: 5758,
          unit: 'N',
          tolerance: 30,
          hints: [
            'Wheel torque = 200 × 10 × 0.95 = 1,900 N·m.',
            'Divide that by the radius, 0.33 m.',
          ],
          solution: 'Wheel torque = 200 × 10 × 0.95 = 1,900 N·m. Force = 1,900 ÷ 0.33 = 5,758 N.',
          after: 'Nearly six kilonewtons. On a 1,800 kilogram car that is more than 3 meters per second squared, if the tires hold.',
        },
      },
      {
        solve: {
          title: 'Speed from motor rpm',
          prompt: 'A motor turns 9,000 rpm through a 9 to 1 reduction. The tire radius is 0.34 m. How fast is the car going, in km/h?',
          answer: 128,
          unit: 'km/h',
          tolerance: 1.5,
          hints: [
            'Wheel rpm = 9,000 ÷ 9 = 1,000. Convert to rad/s: × 0.1047.',
            'ω = 104.7 rad/s. Speed = ω × 0.34 m = 35.6 m/s. Multiply by 3.6.',
          ],
          solution: 'Wheel speed = 1,000 rpm = 104.7 rad/s. v = 104.7 × 0.34 = 35.6 m/s. 35.6 × 3.6 = 128 km/h.',
          after: 'And that is how you read a car’s speed straight from the motor, the way its computer does.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three steps that take a motor’s torque to force at the road, and name one mistake to avoid.',
          example: 'Multiply by the ratio and the efficiency for wheel torque, divide by the tire radius for force, divide by the mass for acceleration. Avoid using diameter instead of radius.',
        },
      },
    ],
    recap: [
      'Wheel torque = motor torque × ratio × efficiency. Force at the road = wheel torque ÷ tire radius.',
      'Road speed = motor rpm ÷ ratio, converted to rad/s and multiplied by the tire radius.',
      'At constant power, force = power ÷ speed, so the pull tapers as speed rises.',
      'Check units, use radius not diameter, count efficiency once, and compare with the published figures.',
    ],
    words: [
      { term: 'gear ratio', means: 'how many times the motor turns for one turn of the wheel' },
      { term: 'rolling radius', means: 'the tire’s radius with the car’s weight on it' },
      { term: 'drivetrain efficiency', means: 'the share of motor power that reaches the wheels' },
      { term: 'base speed', means: 'the motor speed above which power stays about constant' },
      { term: 'newton (N)', means: 'the unit of force; 1 N gives 1 kg an acceleration of 1 m/s²' },
    ],
    homework: {
      deed: 'Check a real EV’s motor, gear ratio and top speed against the numbers',
      how: '1. Choose a production EV and find its motor peak torque, final-drive ratio, tire size and top speed (a spec sheet or a review site).\n2. Find the tire radius: the sidewall code gives width, aspect ratio and rim size.\n3. Compute wheel force at peak torque and the motor rpm at the top speed.\n4. Compare with the published top speed. If it differs, write down the likely reason.\n5. Save the numbers and your working in a page or spreadsheet.',
      link: 'https://www.fueleconomy.gov/feg/evtech.shtml',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'auto303-7',
    title: 'Building an energy budget and checking range',
    minutes: 14,
    goals: [
      'Build a complete power budget at a steady speed',
      'Turn it into consumption and range, and adjust it for cold',
      'Test an estimate against a measurement and a sanity check',
    ],
    steps: [
      {
        say: "In unit one you found forces at one speed. Today you build the whole budget, line by line as in an engineer’s spreadsheet, then turn it into range.",
        board: {
          title: 'Energy Budgets and Range',
          lines: [
            'Budget the power: drag, rolling, losses, extras',
            'Energy per distance = power ÷ speed',
            'Range = usable energy ÷ consumption',
            'Test it against a measurement and the weather',
          ],
        },
      },
      {
        say: "Take the car from unit one at 100 kilometers an hour, or 27.8 meters a second. Work out each force, then the power, then add the losses.",
        board: {
          title: 'Worked: power at 100 km/h',
          lines: [
            'Drag: 0.5 × 1.2 × 0.25 × 2.3 × 27.8² = 266 N',
            'Rolling: 0.01 × 1,800 × 9.81 = 177 N',
            'Wheel power: 443 N × 27.8 m/s = 12.3 kW',
            'Battery power: 12.3 ÷ 0.90 = 13.7 kW',
            'Add 0.5 kW for lights and computers: 14.2 kW',
          ],
        },
      },
      { say: "Power is a rate. Divide power by speed for energy per distance: 14.2 kW for one hour at 100 km/h is 14.2 kWh for 100 km." },
      {
        say: "Now range. Take the usable energy and divide it by that consumption. The usable part is about 90 percent of the pack, as in unit one.",
        board: {
          title: 'Worked: range',
          lines: [
            'Pack 75 kWh, usable 90%: 67.5 kWh',
            'Consumption: 14.2 kWh per 100 km',
            'Range = 67.5 ÷ 14.2 × 100 = 475 km',
            'Hills, wind and weather will change this',
            'A label range is a test result, not a promise',
          ],
        },
      },
      { say: "Notice: at highway speed most power fights drag. Slow down 10 percent and drag energy per kilometer falls by about a fifth." },
      {
        check: {
          ask: 'A car uses 15 kWh per 100 km. About how many kWh per 100 miles is that?',
          replies: ['9.3', '15', '24', '40'],
          right: 2,
          why: '100 miles is about 161 km, so a longer distance needs more energy: 15 × 1.61 = 24 kWh. Dividing instead of multiplying gives 9.3.',
        },
      },
      { say: "Now winter. A 4 kW heater adds 4 kWh for every hour of driving, which at 100 km/h is 4 kWh for every 100 km." },
      {
        say: "Add the heater to the budget and the range drops. Cold also trims the usable energy and raises the air’s density, so real losses are even larger.",
        board: {
          title: 'Worked: a cold day',
          lines: [
            'Heater: +4 kWh per 100 km at 100 km/h',
            'Consumption: 14.2 + 4 = 18.2 kWh/100 km',
            'Range: 67.5 ÷ 18.2 × 100 = 371 km',
            'That is 22% less than 475 km',
            'Leave margin: use measured winter figures when you have them',
          ],
        },
      },
      {
        check: {
          ask: 'Which one is NOT a reason an electric car’s range falls in freezing weather?',
          replies: ['The cabin heater draws from the pack', 'Cold air is denser, so drag rises', 'Cold cells give up less usable energy', 'Regenerative braking makes the cells hotter'],
          right: 3,
          why: 'Heating, denser air and weaker cold cells all cost range. Regeneration does not heat the cells in a way that costs range. In the cold it is often limited, which hurts, but that is a different cause.',
        },
      },
      {
        lab: {
          title: 'A coast-down test',
          at: 0,
          intro: "Come to the demonstration table. A car sits on rollers, and a display shows its speed as it coasts with the motor off.",
          steps: [
            { do: 'Spin the rollers to 100 km/h and release', see: 'The speed falls from 100 to 90 km/h in 12 seconds. That is a loss of 2.78 m/s in 12 s, or 0.23 m/s².' },
            {
              do: 'Find the average road load from the slowdown',
              ask: 'The car’s mass is 1,800 kg. What force slows it? Use F = m × a.',
              replies: ['4.2 N', '417 N', '4,170 N'],
              right: 1,
              why: 'F = 1,800 × 0.23 = 417 N. This is the drag and rolling resistance together, and it is close to the 443 N in our budget, which is a good check.',
            },
            { do: 'Pump the tires from 30 to 40 psi and repeat', see: 'The car now coasts a little longer: rolling resistance is lower. Engineers use coast-downs to measure road load, and tire pressure shows in the result.' },
          ],
          record: 'In your own words: how does a coast-down test tell you the forces on a car?',
          after: 'A measurement beside a calculation is how engineers earn their confidence.',
        },
      },
      { say: "Hills cost energy: lifting 1,800 kg up 100 m takes m × g × h, about 1.77 million joules or 0.49 kWh. Regeneration returns part on the way down." },
      { say: "Labels in the U.S. use MPGe. Divide 33.7 kilowatt-hours by the car’s kilowatt-hours per mile. A car using 0.28 kWh a mile is about 120 MPGe." },
      { say: "Put your assumptions beside every number: speed, mass, air density, tires, temperature. A budget with no assumptions cannot be checked or improved." },
      { say: "In the U.S., EPA range labels come from standard tests, adjusted downward for real driving. Your calculation is a model, not a replacement for them." },
      {
        say: "Before you trust any estimate, run it past a few real-world numbers. Experienced engineers do this without thinking, and now you can too.",
        board: {
          title: 'Checking an estimate',
          lines: [
            'Cars use about 12 to 25 kWh per 100 km',
            'So 1 kWh buys about 4 to 8 km',
            '800 km from 60 kWh would be 13 km/kWh: too good',
            'Check the units before the numbers',
          ],
        },
      },
      {
        check: {
          ask: 'The same 1,800 kg car climbs 200 m instead of 100 m. About how much energy does lifting it take?',
          replies: ['0.25 kWh', '0.98 kWh', '9.8 kWh', '98 kWh'],
          right: 1,
          why: 'Energy = m × g × h = 1,800 × 9.81 × 200 = 3.5 million joules. Divide by 3.6 million joules per kWh to get 0.98 kWh. Doubling the height doubles the energy.',
        },
      },
      { say: "A good spreadsheet keeps inputs in one place and formulas in another, so you can change the speed and watch the range move." },
      { pause: 'Any questions so far? A budget is just forces, power and a division, so ask about any step that feels fuzzy.' },
      {
        solve: {
          title: 'Winter range',
          prompt: 'A car uses 17 kWh per 100 km at 90 km/h, with a 60 kWh pack that is 90 percent usable. A 3 kW heater runs the whole trip. What is its range at 90 km/h, in km?',
          answer: 266,
          unit: 'km',
          tolerance: 3,
          hints: [
            'At 90 km/h, 100 km takes 1.11 hours. The heater uses 3 × 1.11 kWh.',
            'Consumption = 17 + 3.33 = 20.33 kWh/100 km. Usable energy is 54 kWh.',
          ],
          solution: '100 km takes 100 ÷ 90 = 1.11 h, so the heater adds 3 × 1.11 = 3.33 kWh. Consumption = 20.33 kWh/100 km. Usable = 60 × 0.9 = 54 kWh. Range = 54 ÷ 20.33 × 100 = 266 km.',
          after: 'The heater costs about a sixth of the range. That is why preheating while plugged in is good advice.',
        },
      },
      {
        solve: {
          title: 'Efficiency on the label',
          prompt: 'A car uses 28 kWh per 100 miles. One gallon of gasoline holds 33.7 kWh of energy. What is its efficiency in MPGe?',
          answer: 120,
          unit: 'MPGe',
          tolerance: 1,
          hints: [
            'First find miles per kWh: 100 ÷ 28.',
            'That is 3.57 miles per kWh. Multiply by 33.7.',
          ],
          solution: 'Miles per kWh = 100 ÷ 28 = 3.57. MPGe = 3.57 × 33.7 = 120.',
          after: 'That is the number printed on the window sticker.',
        },
      },
      {
        explain: {
          ask: 'A friend says a car with a 60 kWh battery will drive 800 km. Explain how you would check that claim.',
          look: ['consumption', 'kWh', 'per', 'usable', 'range', 'divide'],
          model: 'Divide the usable energy by the car’s consumption. 800 km from about 54 kWh usable means 6.75 kWh per 100 km, far below any real car’s 12 to 25. So the claim is too good, and I would ask what speed and conditions it assumes.',
        },
      },
    ],
    recap: [
      'Build the budget in steps: drag, rolling, wheel power, losses, extras. Divide power by speed for energy per distance.',
      'Range = usable energy ÷ consumption. A 4 kW heater at 100 km/h adds 4 kWh/100 km and cuts the example range by about a fifth.',
      'Test estimates: a coast-down measures road load, labels give MPGe, and a sanity check catches impossible claims.',
      'Lifting energy is m × g × h: 1,800 kg up 100 m is about 0.49 kWh.',
    ],
    words: [
      { term: 'consumption', means: 'energy used per distance, in kWh per 100 km or per mile' },
      { term: 'road load', means: 'the total of drag and rolling resistance on a car' },
      { term: 'coast-down test', means: 'a test that measures road load by timing how a car slows with no power' },
      { term: 'MPGe', means: 'miles per gallon equivalent: miles per 33.7 kWh' },
      { term: 'usable energy', means: 'the part of a battery’s energy the car lets you use' },
    ],
    homework: {
      deed: 'Build a range calculator and test it against a real car’s label',
      how: '1. Open a spreadsheet and create inputs for speed, mass, drag coefficient, frontal area, rolling coefficient, drivetrain efficiency, accessory power, heater power and pack size.\n2. Write formulas for drag, rolling, battery power, consumption and range.\n3. Use the specs of one real EV from its maker or fueleconomy.gov.\n4. Compare your highway range with the EPA label and note the gap.\n5. Add a cold-day column with a 4 kW heater and save the sheet.',
      link: 'https://www.fueleconomy.gov/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'auto303-8',
    title: 'Stopping distance and driver-assist numbers',
    minutes: 13,
    goals: [
      'Compute stopping distance from speed, grip and reaction time',
      'Work out when an automatic braking system must act',
      'Convert units correctly and catch the usual mistakes',
    ],
    steps: [
      {
        say: "Safety systems are numbers before they are features. Today you do the arithmetic that decides when a car must warn, and when it must brake.",
        board: {
          title: 'Stopping and Assist Numbers',
          lines: [
            'Reaction distance = speed × reaction time',
            'Braking distance = v² ÷ (2 μ g)',
            'Time to collision = gap ÷ closing speed',
            'Convert units first: km/h ÷ 3.6 = m/s',
          ],
        },
      },
      { say: "Unit one gave you d = v² ÷ 2a. Now a comes from grip: the friction coefficient mu times g is the best slowing the tires can deliver." },
      {
        say: "On dry asphalt mu is about 0.8. On a wet road it is about 0.5, and on ice it can fall below 0.1. Work out a stop from 90 kilometers an hour.",
        board: {
          title: 'Worked: stopping from 90 km/h',
          lines: [
            '90 km/h ÷ 3.6 = 25 m/s',
            'Dry: a = 0.8 × 9.81 = 7.85 m/s²',
            'd = 25² ÷ (2 × 7.85) = 625 ÷ 15.7 = 39.8 m',
            'Wet: a = 0.5 × 9.81 = 4.9 m/s²',
            'd = 625 ÷ 9.81 = 63.7 m',
          ],
        },
      },
      { say: "A driver takes about 1.5 seconds to see, decide and press the pedal. At 25 meters a second that is 37.5 meters before the brakes act." },
      {
        check: {
          ask: 'A driver goes 108 km/h. What is that in meters per second?',
          replies: ['30', '108', '389', '3.0'],
          right: 0,
          why: 'Divide km/h by 3.6: 108 ÷ 3.6 = 30 m/s. Multiplying by 3.6 gives 389, and the stopping formulas need meters and seconds.',
        },
      },
      { say: "Reaction time varies. A tired or distracted driver takes longer, and at highway speed each extra half second adds more than 12 meters." },
      {
        say: "An automatic system reacts in a fraction of a second, but must see far enough ahead to use it. Put the numbers side by side.",
        board: {
          title: 'Human against system, 25 m/s, dry',
          lines: [
            'Human: 37.5 m reaction + 39.8 m braking = 77 m',
            'System: 0.2 s × 25 = 5 m + 39.8 m = 45 m',
            'The system saves about 32 m',
            'Wet road: human 101 m, system 69 m',
            'Sensors must see farther than the stopping distance',
          ],
        },
      },
      { say: "That saved distance is why automatic braking cuts rear-end crashes in insurance data. It cannot beat physics, so still keep your distance." },
      {
        check: {
          ask: 'The road turns from dry (μ = 0.8) to wet (μ = 0.5). About how much longer is the braking distance?',
          replies: ['1.6 times as long', 'The same', '0.6 times as long', '2.5 times as long'],
          right: 0,
          why: 'Braking distance goes as 1 ÷ μ. The ratio is 0.8 ÷ 0.5 = 1.6, so a wet stop takes about 60 percent farther, whatever the speed.',
        },
      },
      {
        lab: {
          title: 'A braking trigger test',
          at: 0,
          intro: "Come to the demonstration table. A test rig runs a car model at a stopped target while the braking logic is watched.",
          steps: [
            { do: 'Run at 20 m/s toward a target 100 m ahead', see: 'The system chimes a warning at 2.5 seconds to collision, about 50 m from the target, and the driver does not react.' },
            {
              do: 'Let the system brake at 1.2 s to collision (24 m) at 8 m/s²',
              ask: 'Braking from 24 m at 8 m/s². About how fast is the car going on impact?',
              replies: ['0, it stops in time', '4 m/s', '20 m/s'],
              right: 1,
              why: 'Stopping from 20 m/s needs 25 m, but only 24 m remain. v² = 400 − 2 × 8 × 24 = 16, so about 4 m/s. Automatic braking often reduces a crash’s speed rather than preventing it.',
            },
            {
              do: 'Repeat on a wet surface, slowing only at 5 m/s²',
              ask: 'About how fast is the car going on impact now?',
              replies: ['4 m/s', '13 m/s', '20 m/s'],
              right: 1,
              why: 'v² = 400 − 2 × 5 × 24 = 160, so about 12.6 m/s. A small loss of grip makes a big difference, which is why designers tune the trigger point for conditions.',
            },
            { do: 'Move the trigger earlier, to 1.8 s to collision', see: 'The car now stops with room to spare, but the system brakes for more harmless situations. Every trigger point trades missed events against false ones.' },
          ],
          record: 'In your own words: why can an automatic braking system not simply brake as early as possible?',
          after: 'That trade between late and false is the whole craft of tuning these systems.',
        },
      },
      { say: "Sensors have a range too. A front radar sees about 200 meters, a camera less. At 30 m/s a stopped car 100 meters ahead is only 3.3 seconds away." },
      { say: "Speed matters more than it feels. Stopping distance grows with the square of speed, so going 20 percent faster needs 44 percent more road." },
      { say: "False braking is a safety problem too. A system that stops the car for a shadow or a sign overhead is dangerous when someone is close behind." },
      { say: "So makers require agreement. Radar and camera must both see the obstacle, or the system waits. That is sensor fusion doing real work." },
      {
        say: "Check your own work. The commonest mistakes are in units, not in physics. Run down this list before you trust any number a calculation gives you.",
        board: {
          title: 'Checking safety arithmetic',
          lines: [
            'Convert km/h to m/s before using any formula',
            'Square the speed, then divide by 2μg',
            'Add the reaction distance separately',
            'Does it look sane? 90 km/h dry: about 40 m braking',
          ],
        },
      },
      {
        check: {
          ask: 'Why do engineers often want radar and a camera to agree before the car brakes hard?',
          replies: ['Each can be fooled alone, and a false stop is dangerous', 'Radar cannot measure distance', 'Cameras are cheaper than radar', 'The law requires two sensors for every feature'],
          right: 0,
          why: 'Radar can mistake overhead metal for an obstacle and a camera can be blinded. Agreement cuts false braking. The other answers are not true.',
        },
      },
      { pause: 'Any questions so far? Grip, reaction time and sensor range all feed one stopping number, so ask about any that is still loose.' },
      { say: "Two to work. Convert the units first, then add the pieces." },
      {
        solve: {
          title: 'Braking on a wet road',
          prompt: 'A car travels at 20 m/s on a wet road where μ = 0.5. Take g = 9.81 m/s². What is the braking distance in meters? Use `d = v² ÷ (2 × μ × g)`.',
          answer: 40.8,
          unit: 'm',
          tolerance: 0.5,
          hints: [
            'The slowing is a = 0.5 × 9.81 = 4.9 m/s².',
            'd = 20² ÷ (2 × 4.9) = 400 ÷ 9.81.',
          ],
          solution: 'a = μg = 0.5 × 9.81 = 4.905 m/s². d = v² ÷ (2a) = 400 ÷ 9.81 = 40.8 m.',
          after: 'Forty meters at only 72 km/h. A wet road makes that a long way.',
        },
      },
      {
        solve: {
          title: 'A human driver’s stop',
          prompt: 'A driver goes 30 m/s on a dry road (μ = 0.8) with a 1.5 s reaction time. What is the total stopping distance, in meters?',
          answer: 102.3,
          unit: 'm',
          tolerance: 1,
          hints: [
            'Reaction distance = 30 × 1.5 = 45 m.',
            'Braking distance = 900 ÷ (2 × 0.8 × 9.81) = 900 ÷ 15.7.',
          ],
          solution: 'Reaction: 30 × 1.5 = 45 m. Braking: 900 ÷ 15.696 = 57.3 m. Total = 102.3 m, about 112 yards, longer than a 100-yard football field.',
          after: 'Now you can see why following distance matters more than any feature.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the three distances or times you would add up for a full stop, and one thing that makes them longer.',
          example: 'Reaction distance, braking distance, and the system’s own delay. A wet road or worn tires makes braking longer; a distracted driver makes reaction longer.',
        },
      },
    ],
    recap: [
      'Braking distance = v² ÷ (2 μ g), with speed in meters per second. A wet road (μ ≈ 0.5) needs about 1.6 times the dry distance.',
      'Total stop = reaction distance (speed × time) + braking distance. A system reacts in a fraction of a second; a driver takes about 1.5.',
      'Braking triggers trade missed events against false ones. Fusion, with radar and camera agreeing, cuts false stops.',
      'Check units first (km/h ÷ 3.6), then ask whether the answer looks sane.',
    ],
    words: [
      { term: 'friction coefficient (μ)', means: 'how well the tire grips: about 0.8 dry, 0.5 wet, under 0.1 on ice' },
      { term: 'reaction distance', means: 'how far the car travels before braking begins' },
      { term: 'AEB', means: 'automatic emergency braking: warns, then brakes if the driver does not' },
      { term: 'false positive', means: 'a system acting when there was no real danger' },
      { term: 'trigger point', means: 'the time to collision at which the system warns or brakes' },
    ],
    homework: {
      deed: 'Measure your reaction time and work out your own stopping distances',
      how: '1. Do the free online reaction-time test five times and note your average.\n2. Work out the reaction distance at 30, 50 and 70 mph (convert to m/s first).\n3. Work out the braking distance at the same speeds for a dry road (μ = 0.8) and a wet one (μ = 0.5).\n4. Put all three speeds and both roads in one table.\n5. Write two sentences on what you will change about your following distance.',
      link: 'https://humanbenchmark.com/tests/reactiontime',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'auto303-9',
    title: 'On the job: comparing two cells from their datasheets',
    minutes: 14,
    goals: [
      'Read a cell datasheet and tell typical values from limits',
      'Compare two cells in a spreadsheet and weigh energy against life',
      'Write a short recommendation a manager can act on',
    ],
    steps: [
      {
        say: "Unit three is the job. Priya, a program manager, needs a cell for a delivery-van pack. She asks you to compare two candidates and choose.",
        board: {
          title: 'On the Job: Choosing a Cell',
          lines: [
            'A program manager asks you to compare two cells',
            'Your tools: two datasheets and a spreadsheet',
            'The result: a short recommendation email',
            'The safety rules of working near cells and packs',
          ],
        },
      },
      { say: "Each cell has a manufacturer’s datasheet. You put the two side by side in a spreadsheet. These numbers are illustrative, not a real product." },
      {
        say: "Here are the two cells, as their datasheets might read. Cell A is an NMC cell. Cell B is an LFP cell, bigger and heavier.",
        board: {
          title: 'The two datasheets',
          lines: [
            'Cell A (NMC): 3.6 V, 4.8 Ah, 69 g',
            'A: 10 A max continuous, 800 cycles to 80%',
            'Cell B (LFP): 3.2 V, 15 Ah, 300 g',
            'B: 30 A max continuous, 3,000 cycles to 80%',
            'Illustrative numbers, not a real product',
          ],
        },
      },
      { say: "Read a datasheet the way you read a contract. The headline numbers come with conditions. Capacity is quoted at one temperature and one discharge rate." },
      { say: "Three kinds of number: typical values describe a normal cell, recommended limits are what you design to, absolute maximums are damage limits." },
      {
        say: "Now the spreadsheet. A few formulas turn the datasheets into numbers you can compare: energy, specific energy, C-rate and years of daily use.",
        board: {
          title: 'The spreadsheet',
          lines: [
            'Energy: A = 3.6 × 4.8 = 17.3 Wh;  B = 3.2 × 15 = 48 Wh',
            'Specific energy: A = 17.3 ÷ 0.069 = 250 Wh/kg',
            'B = 48 ÷ 0.300 = 160 Wh/kg',
            'Max discharge: A = 10 ÷ 4.8 = 2.1 C;  B = 30 ÷ 15 = 2.0 C',
            'Daily cycling, 250 days a year: A lasts 3.2 years, B 12',
          ],
        },
      },
      {
        check: {
          ask: 'Cell A is rated for 800 cycles to 80 percent. A van charges once on each of 250 working days a year. About how long does A last?',
          replies: ['1.0 years', '3.2 years', '8 years', '12 years'],
          right: 1,
          why: '800 cycles ÷ 250 cycles a year = 3.2 years. The 12 years belong to Cell B, which is rated for 3,000 cycles. Years of life is often what a fleet cares about most.',
        },
      },
      { say: "Now apply it. A 60 kWh pack is 240 kg of Cell A and 375 kg of Cell B, counting cells only. Cell B is heavier, but it should outlast the van." },
      { say: "Weight is a real cost. It adds energy use and cuts payload. But a pack replaced after three years costs far more than 135 extra kilograms." },
      {
        check: {
          ask: 'A pack of Cell A is 97 in series and 36 strings in parallel. The van peaks at 120 kW and 350 V, so 343 A. About how much current does each cell carry?',
          replies: ['9.5 A, close to the 10 A limit', '3.5 A, plenty of margin', '343 A, far over the limit', '12 A, over the limit'],
          right: 0,
          why: '343 A ÷ 36 strings = 9.5 A per cell. That is inside the 10 A limit but with only about 5 percent margin, which a careful engineer would flag.',
        },
      },
      { say: "Safety is part of the job. A cell stores a lot of energy in a small space. Never puncture, crush, short or overcharge one." },
      {
        say: "Pack-level work has its own rules. Vehicle standards call anything above 60 volts DC high voltage, and the people who work on it are trained for it.",
        board: {
          title: 'Safety around cells and packs',
          lines: [
            'Above 60 V DC counts as high voltage in vehicle standards',
            'Orange cables mean high voltage: do not touch or cut',
            'Only trained people open or service a pack',
            'Shipping lithium cells follows UN 38.3 test rules',
            'A damaged or hot cell: step away and call for help',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a datasheet at the bench',
          at: 0,
          intro: "Come to the demonstration table. A battery module sits beside the datasheet of its cells. Let’s check what the paper really promises.",
          steps: [
            {
              do: 'Find the capacity line: 2.5 Ah at 0.2 C and 25 °C',
              ask: 'You will use the cell at 1 C and at 0 °C. What capacity should you expect?',
              replies: ['Less than 2.5 Ah', 'More than 2.5 Ah', 'Exactly 2.5 Ah'],
              right: 0,
              why: 'Capacity is quoted at a gentle rate and a mild temperature. Faster discharge and cold both reduce what you can draw out, so plan on less and ask for curves.',
            },
            {
              do: 'Read limits: recommended 4.2 V, absolute max 4.25 V',
              ask: 'Which voltage do you design the charger to stop at?',
              replies: ['4.25 V, the maximum', '4.2 V, the recommendation', '4.5 V, for extra capacity'],
              right: 1,
              why: 'The absolute maximum is where damage starts, not a target. You design to the recommended limit and leave margin below the maximum.',
            },
            {
              do: 'Find the charging temperature window: 0 to 45 °C',
              ask: 'The car has sat overnight at −10 °C. Can it fast-charge right away?',
              replies: ['Yes, a strong charger copes', 'No: charging below 0 °C can damage cells, so the pack must warm first', 'Yes, if the charge is below 80%'],
              right: 1,
              why: 'Charging cold cells can plate metallic lithium on the graphite, which harms them and can be unsafe. That is why cars precondition the pack before a fast charge.',
            },
            { do: 'Check the cycle-life footnote', see: 'The 800 cycles were counted at 25 °C, a 1 C charge and 1 C discharge, to 80% of the starting capacity. Different use, different life.' },
          ],
          record: 'In your own words: name three conditions a datasheet’s headline number depends on.',
          after: 'The footnotes are where the real answer lives. Experienced engineers read them first.',
        },
      },
      { say: "The result matters as much as the analysis. Priya will read an email, not your spreadsheet. Lead with the recommendation, then reasons and one risk." },
      { say: "Never invent a datasheet number. Quote the document, name its version, and say which numbers are test conditions, not promises about your van." },
      {
        check: {
          ask: 'A datasheet says 3,000 cycles. What is the most useful question to ask about that number?',
          replies: ['Nothing, it is an exact guarantee', 'What does the supplier charge for it?', 'Under what rate, depth and temperature was it measured?', 'Is it printed in a bigger font than the rest?'],
          right: 2,
          why: 'A cycle life is only meaningful with its test conditions. Deeper cycles, faster charging and heat all shorten life, so the footnote decides whether it applies to your van.',
        },
      },
      { pause: 'Any questions so far? Datasheets, the spreadsheet formulas and the email all follow one chain, so ask about any link that feels weak.' },
      {
        solve: {
          title: 'Cell weight for the pack',
          prompt: 'Cell B stores 160 Wh per kg. How many kilograms of cells does a 60 kWh pack need, counting cells only?',
          answer: 375,
          unit: 'kg',
          tolerance: 2,
          hints: [
            'Convert the pack to watt-hours: 60 kWh = 60,000 Wh.',
            'Divide by the specific energy: 60,000 ÷ 160.',
          ],
          solution: '60 kWh = 60,000 Wh. Mass = 60,000 ÷ 160 = 375 kg. The case, cooling and wiring add more, so the whole pack is heavier.',
          after: 'That is the number Priya will compare with the 240 kilograms for Cell A.',
        },
      },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'Write the email to Priya in 60 to 140 words. Recommend a cell, give a reason from life and one from weight, and name one risk or assumption.',
          starter: 'Priya, pick Cell B.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the cell you recommend', uses: 'Cell B|Cell A|LFP|NMC' },
            { name: 'Gives a reason from cycle life or years', uses: 'cycle|year|life', flags: 'i' },
            { name: 'Mentions weight', uses: 'kg|kilogram|weight|heav', flags: 'i' },
            { name: 'Names a risk or an assumption', uses: 'risk|assum|however|caveat', flags: 'i' },
          ],
          hints: [
            'Open with the recommendation: I recommend Cell B for the van, because …',
            'Give the cycle-life reason (12 years against 3), then the weight cost (about 135 kg more), then one risk: the ratings come from lab tests.',
          ],
          solution: 'Priya, I recommend Cell B, the LFP cell, for the delivery van. It is rated for 3,000 cycles to 80 percent, so daily charging should last about 12 years, against about 3 years for Cell A. The cost is weight: a 60 kWh pack of Cell B is about 135 kg heavier. The risk is that these ratings come from lab tests at set temperatures, so I suggest we ask the supplier for cold-weather data before we commit.',
          review: 'Look for a clear recommendation first, a reason from life with numbers, the weight trade-off named honestly, and one real risk. No invented figures.',
          after: 'That is an email a manager can act on. Keep the shape: recommendation, reasons, risk.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write three questions you will ask of any number you read on a datasheet.',
          example: 'What conditions was it measured under? Is it a typical value, a recommended limit or an absolute maximum? Does my use match those conditions?',
        },
      },
    ],
    recap: [
      'A datasheet’s headline numbers come with conditions. Design to recommended limits, never to absolute maximums.',
      'In a spreadsheet, energy = V × Ah, specific energy = Wh ÷ kg, C-rate = current ÷ Ah, and years = cycles ÷ cycles per year.',
      'Weigh energy against life honestly: a lighter cell that wears out in three years may cost more than a heavier one that lasts twelve.',
      'Above 60 V DC is high voltage. Only trained people service it, and an email to a manager leads with the recommendation, reasons and one risk.',
    ],
    words: [
      { term: 'datasheet', means: 'the manufacturer’s document of a part’s ratings, limits and test conditions' },
      { term: 'absolute maximum rating', means: 'the limit where damage begins: never a design target' },
      { term: 'cycle life', means: 'how many charge and discharge cycles a cell lasts, under stated conditions' },
      { term: 'specific energy', means: 'energy per kilogram, in Wh/kg' },
      { term: 'high voltage', means: 'above 60 V DC in vehicle standards' },
      { term: 'precondition', means: 'warm or cool the pack to a good temperature before charging or driving hard' },
    ],
    homework: {
      deed: 'Compare two real cell datasheets and write a recommendation email',
      how: '1. Search a manufacturer’s site for the datasheets of two different cylindrical cells (try 21700 cells, one NMC and one LFP if you can find them). Study only; do not buy, open or charge loose cells.\n2. In a spreadsheet record voltage, capacity, mass, max continuous discharge and cycle life, with the test conditions beside each.\n3. Calculate energy in Wh, specific energy in Wh/kg and the C-rate at the maximum discharge.\n4. Write a 100-word email to an imaginary manager recommending one for a delivery van. Name one risk.\n5. Save the sheet and the email.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'auto303-10',
    title: 'On the job: advising a customer on home charging',
    minutes: 14,
    goals: [
      'Work out a customer’s daily energy, charge time and monthly cost',
      'Size the circuit for a charger and know when to call an electrician',
      'Write a clear email that gives the finding, the cost and the next step',
    ],
    steps: [
      {
        say: "Dana has ordered an EV. She asks you, the dealership’s advisor, whether she needs a home charger, what it costs, and what installing it involves.",
        board: {
          title: 'On the Job: A Home Charger Quote',
          lines: [
            'Dana is buying an EV and asks about home charging',
            'Tools: the car’s label, her utility rate, a charger spec',
            'Rules: the electrical code and a licensed electrician',
            'The result: a short email she can act on',
          ],
        },
      },
      { say: "Start with her driving: 40 miles a day. The car’s label says 28 kWh per 100 miles, measured at the wall, so charging losses are counted." },
      {
        say: "Her daily need is simple multiplication. Then compare the charging speeds you could offer, and see whether any of them is too slow.",
        board: {
          title: 'Her daily need',
          lines: [
            '40 mi × 0.28 kWh/mi = 11.2 kWh from the wall',
            'Level 1 (1.4 kW): 11.2 ÷ 1.4 = 8 hours',
            'Level 2, 32 A (7.7 kW): 11.2 ÷ 7.7 = 1.5 hours',
            'Both fit inside a night at home',
            'So the question is convenience and cost',
          ],
        },
      },
      { say: "That is an honest finding. A plain wall outlet can recover her whole day overnight. A Level 2 charger buys speed and spare capacity, not a necessity." },
      {
        check: {
          ask: 'Her label energy, 11.2 kWh, is measured at the wall. A charger delivers 7.7 kW. About how long does it take?',
          replies: ['1.2 hours', '1.5 hours', '1.6 hours', '8 hours'],
          right: 1,
          why: '11.2 ÷ 7.7 = 1.5 hours. The label already counts charging losses, so dividing by an efficiency again (1.6 hours) double-counts them. Only a battery-side figure needs dividing by about 0.9.',
        },
      },
      { say: "A charger does not push power at the car. The two talk, and the charger signals the most current the car may draw." },
      { say: "If she wants Level 2, the code matters. In the U.S., the National Electrical Code treats charging as a continuous load, rated at 125 percent." },
      {
        say: "Take the charger’s current, multiply by 1.25, and round up to the next standard breaker. Power is volts times amps.",
        board: {
          title: 'Breaker sizes (continuous load)',
          lines: [
            'Circuit rating = charger current × 1.25',
            '32 A charger → 40 A breaker (7.7 kW at 240 V)',
            '40 A charger → 50 A breaker (9.6 kW)',
            '48 A charger → 60 A breaker (11.5 kW)',
            'Power = volts × amps: 32 × 240 = 7,680 W',
          ],
        },
      },
      {
        check: {
          ask: 'Dana picks a 32 A charger. What size circuit breaker does the 125 percent rule call for?',
          replies: ['32 A', '36 A', '40 A', '60 A'],
          right: 2,
          why: '32 × 1.25 = 40 A, which is a standard breaker size. A 32 A breaker would trip on a long charge, because charging counts as a continuous load.',
        },
      },
      { say: "Can her house carry it? That takes a load calculation of the panel and service by a licensed electrician. You never promise it will fit." },
      { say: "The electrician pulls a permit where local code requires one, and an inspector checks the work. Ask about both, and about rebates." },
      {
        lab: {
          title: 'A charger and a car, talking',
          at: 0,
          intro: "Come to the demonstration table. A charger is connected to a car model, with a display showing what each side is saying.",
          steps: [
            { do: 'Plug the charger into the car model', see: 'The display shows a signal from the charger telling the car the maximum current on offer. The car sets its draw to that limit or below.' },
            {
              do: 'Install the 48 A charger on a 40 A breaker',
              ask: 'Is that a safe setup as it stands?',
              replies: ['Yes, the car limits itself', 'No: it needs a 60 A circuit, or the charger set down to 32 A', 'Yes, a 40 A breaker covers a 48 A load'],
              right: 1,
              why: 'A 48 A charger is a continuous 48 A, which needs a 60 A circuit. On a 40 A breaker it must be set to 32 A, and a licensed electrician should confirm the wiring too.',
            },
            {
              do: 'Run the charger at 32 A on the 40 A circuit',
              ask: 'At 240 V, how much power does it deliver?',
              replies: ['7.7 kW', '9.6 kW', '11.5 kW'],
              right: 0,
              why: 'Power = 240 V × 32 A = 7,680 W, about 7.7 kW. The 40 A in the breaker is the 125 percent allowance, not the current the charger draws.',
            },
            { do: 'Check the plug and cable after an hour', see: 'Warm is normal. A plug that is hot, discolored or smells of plastic means a loose connection. Unplug and call an electrician. Never keep charging. Level 1 also needs a good grounded outlet and no extension cord.' },
          ],
          record: 'In your own words: why does a 32 A charger need a 40 A circuit?',
          after: 'Charging runs for hours, and the code is written for loads that run for hours.',
        },
      },
      { say: "Now the money. Electricity is priced per kilowatt-hour. Some utilities charge less overnight on a time-of-use plan. Dana should look up her own rates." },
      {
        say: "Multiply her daily energy by thirty days, then by the price. Compare with the gasoline car she is replacing, using prices she can check.",
        board: {
          title: 'Her monthly cost',
          lines: [
            '11.2 kWh × 30 days = 336 kWh a month',
            'At $0.16 per kWh: 336 × 0.16 = $53.76',
            'Off-peak at $0.10: $33.60',
            'A 30 mpg gasoline car at $3.50 a gallon: about $140',
            'These prices are illustrative: use hers',
          ],
        },
      },
      {
        check: {
          ask: 'Dana asks whether her panel can take a new 60 A circuit. Who should answer that?',
          replies: ['You, from the car’s spec sheet', 'The charger’s manufacturer', 'Her neighbor who owns an EV', 'A licensed electrician, after a load calculation'],
          right: 3,
          why: 'Only the house’s own panel, service and wiring can answer it, and the code requires a qualified person to do the calculation and the work. An advisor points the way.',
        },
      },
      { say: "Write so she can act. Give the finding first, then the cost, then the next step. Say what you do not know, such as her actual rate and her panel." },
      { pause: 'Any questions so far? The energy, the circuit and the cost each have their own rules, so ask where they blur together.' },
      {
        solve: {
          title: 'Dana’s monthly cost',
          prompt: 'Dana uses 11.2 kWh a day from the wall. A month has 30 days, and her electricity costs $0.16 per kWh. What does charging cost her for the month, in dollars?',
          answer: 53.76,
          unit: 'dollars',
          tolerance: 0.5,
          hints: [
            'Monthly energy = 11.2 × 30 = 336 kWh.',
            'Multiply by the price: 336 × 0.16.',
          ],
          solution: 'Energy = 11.2 × 30 = 336 kWh. Cost = 336 × $0.16 = $53.76.',
          after: 'About fifty-four dollars a month. A good email gives her that and the number she should replace with her own rate.',
        },
      },
      {
        code: {
          title: 'Write the email to Dana',
          kind: 'write',
          prompt: 'Write to Dana in 70 to 150 words. Give your finding on Level 1 or Level 2, the monthly cost in kWh and dollars, and the next step, naming who does the electrical work.',
          starter: 'Dana, buy a charger.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Says which level of charging', uses: 'Level 1|Level 2' },
            { name: 'Gives the energy in kWh', uses: 'kWh' },
            { name: 'Gives a cost', uses: '\\$|dollar|cost', flags: 'i' },
            { name: 'Names the electrician as the next step', uses: 'electrician', flags: 'i' },
          ],
          hints: [
            'Lead with the finding: a Level 1 outlet gives 8 hours of charging, enough for her 40 miles.',
            'Then the cost (336 kWh, about $54 a month) and the next step: a licensed electrician if she wants Level 2.',
          ],
          solution: 'Hi Dana, good news: your 40 miles a day needs about 11.2 kWh, and a standard Level 1 outlet can supply that overnight in about 8 hours. A Level 2 charger would cut it to 1.5 hours, which is convenient but not required. At your rate of about $0.16 per kWh, charging is roughly 336 kWh and $54 a month. If you want Level 2, please have a licensed electrician check your panel and pull any permit. I have not seen your panel or your actual rate, so please confirm both.',
          review: 'Look for the finding first, the numbers with units, an honest note that Level 1 may be enough, and the electrician named for the electrical work. Nothing promised about the panel.',
          after: 'That is a message a customer can act on, and it tells her what you do not know.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the four numbers you need from a customer before you can advise on charging.',
          example: 'Miles driven a day, the car’s kWh per mile, the price per kWh and whether she has a panel and a place to install it.',
        },
      },
    ],
    recap: [
      'Daily energy = miles × kWh per mile. Charge time = energy from the wall ÷ charger power; a label’s kWh already counts losses.',
      'In the U.S., the code treats charging as a continuous load: the circuit is 125 percent of the charger’s current (32 A needs 40 A, 48 A needs 60 A).',
      'Only a licensed electrician decides whether a panel can carry a new circuit and does the work, with any permit the local code requires.',
      'Lead an email with the finding, give the cost with units, name the next step and say what you do not know.',
    ],
    words: [
      { term: 'Level 1 / Level 2', means: 'charging from a 120 V outlet (about 1.4 kW) or from 240 V (about 7 to 11 kW)' },
      { term: 'continuous load', means: 'a load running for three hours or more; circuits are rated at 125 percent for it' },
      { term: 'load calculation', means: 'an electrician’s sum of what a house’s panel and service can carry' },
      { term: 'time-of-use plan', means: 'an electric rate that changes with the hour, often cheaper overnight' },
      { term: 'permit', means: 'a local approval for electrical work, usually followed by an inspection' },
    ],
    homework: {
      deed: 'Work out the home charging cost for a real EV and write the email',
      how: '1. Choose a real EV and find its kWh per 100 miles on fueleconomy.gov.\n2. Find your electric utility’s price per kWh on its website or a bill. Use a family member’s with permission, or a typical price.\n3. For 40 miles a day, calculate daily energy, monthly cost, and the hours on Level 1 (1.4 kW) and Level 2 (7.7 kW).\n4. Write a 100-word email to an imaginary customer with the finding, the cost and the next step.\n5. Do no electrical work yourself. A real installation needs a licensed electrician.',
      link: 'https://afdc.energy.gov/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'auto303-11',
    title: 'On the job: a fleet electrification pitch',
    minutes: 14,
    goals: [
      'Test whether a van fits a route on its worst day',
      'Plan depot charging and avoid a needless demand peak',
      'Compare costs honestly and recommend a small first step',
    ],
    steps: [
      {
        say: "Marcus owns a bakery with six delivery vans on fixed routes. He asks if going electric makes sense. You answer with numbers and a recommendation.",
        board: {
          title: 'On the Job: A Fleet Pitch',
          lines: [
            'A bakery runs six vans on set routes',
            'Tools: a route log, a spreadsheet, the utility’s rate sheet',
            'Questions: range, charging, cost and risk',
            'The result: a recommendation to the owner',
          ],
        },
      },
      { say: "Fleets are the best case for EVs. Routes are fixed, the vans return to one depot each night, and the miles are many, so fuel savings add up." },
      {
        say: "Begin with the route and the van. Test the worst day, which for a battery is a winter day, not the average one.",
        board: {
          title: 'The route and the van',
          lines: [
            '110 km a day per van, 300 days a year',
            'Van uses 28 kWh/100 km on average, 35 in winter',
            'Usable battery: 72 kWh',
            'Winter day: 110 × 0.35 = 38.5 kWh',
            'Winter range: 72 ÷ 0.35 = 206 km, nearly double the route',
          ],
        },
      },
      { say: "Always size for the worst day. A route that works in July but strands a van in January is not a route that works." },
      {
        check: {
          ask: 'Another route is 160 km. In winter at 35 kWh per 100 km, how much of the van’s 72 kWh usable battery does it use?',
          replies: ['45 kWh, 63%', '56 kWh, 78%', '72 kWh, 100%', '112 kWh, 156%'],
          right: 1,
          why: '160 km × 0.35 kWh/km = 56 kWh, and 56 ÷ 72 = 78 percent. It fits, but a driver who detours or idles has less spare than on the shorter route.',
        },
      },
      { say: "Charging next. The vans are parked 12 hours, from 6 PM to 6 AM. A van needs 38.5 kWh on a winter night, and a 7.7 kW charger supplies that in 5 hours." },
      { say: "Six chargers at once draw 46 kW. Many utilities bill businesses for their highest peak, a demand charge, so when you charge matters." },
      {
        say: "The fix is to stagger the vans. Two groups of three halve the peak, and the night is long enough for both. Software can do this for you.",
        board: {
          title: 'The charging plan',
          lines: [
            '6 chargers × 7.7 kW = 46 kW if all start together',
            'Two groups of three: 23 kW peak',
            'Each van needs 5 h, two groups take 10 h',
            'The depot is free for 12 h: 2 h to spare',
            'Smart charging software can schedule it automatically',
          ],
        },
      },
      {
        lab: {
          title: 'The depot’s power meter',
          at: 2,
          intro: "Come to the turbine bench. Rosalind, the grid operator, keeps a meter here that shows how a business’s load looks from the utility’s side.",
          steps: [
            { do: 'Plug in all six vans at 6 PM', see: 'The meter jumps to 46 kW in a minute. Rosalind: “To the grid, that is a spike. We have to be ready for the peak, not the average.”' },
            {
              do: 'Start only three vans, then the other three five hours later',
              ask: 'What is the depot’s peak now?',
              replies: ['23 kW', '46 kW', '7.7 kW'],
              right: 0,
              why: 'Three chargers of 7.7 kW draw 23 kW. The peak is half as high, and the same energy goes in. Demand charges follow the peak, so the bill falls.',
            },
            {
              do: 'Check the clock: two groups, five hours each',
              ask: 'Do both groups finish inside the 12-hour night?',
              replies: ['Yes, with about 2 hours to spare', 'No, they run past 6 AM', 'Only if the chargers are doubled'],
              right: 0,
              why: 'Ten hours fits inside twelve. But two hours of slack is thin, and charging losses of about 10 percent, not counted here, would use about an hour of it.',
            },
            { do: 'Ask Rosalind why the utility cares', see: 'She says the grid is built for its peak. Charging overnight, when demand is low, helps everyone, which is why many utilities offer cheaper night rates.' },
          ],
          record: 'In your own words: why can the same energy cost more if it is drawn all at once?',
          after: 'Power and energy are different things, and a utility bills for both.',
        },
      },
      {
        check: {
          ask: 'Which change lowers the bakery’s demand charge without changing the energy the vans take?',
          replies: ['Charge them all at the same moment', 'Stagger the start times of the chargers', 'Buy a larger battery for each van', 'Drive the vans more slowly'],
          right: 1,
          why: 'A demand charge follows the highest peak in power. Spreading the start times lowers the peak, while the total kilowatt-hours stay the same.',
        },
      },
      { say: "The depot’s electrical service may need an upgrade the utility must approve. That can take months, so ask early. Some utilities have programs to help." },
      { say: "Now the money. A fuel van on this route burns about 13 dollars of fuel a day. The electric one uses 30.8 kWh at 12 cents, about 3.70 dollars." },
      {
        say: "Multiply by 300 working days to get a year, then compare the extra purchase price against the yearly saving to find the payback.",
        board: {
          title: 'The money, per van',
          lines: [
            'Fuel: $13.00 a day × 300 = $3,900 a year',
            'Electricity: $3.70 × 300 = $1,110 a year',
            'Savings: about $2,790 a year per van',
            'Premium $15,000: payback = 15,000 ÷ 2,790 = 5.4 years',
            'These prices are illustrative: use the owner’s own',
          ],
        },
      },
      { say: "Be honest about what is missing. Maintenance, insurance, incentives, charging losses and resale all change the answer. Say what you assumed." },
      {
        check: {
          ask: 'What is the best first recommendation for Marcus?',
          replies: ['Replace all six vans at once', 'Try one van for a winter month and log every kWh', 'Wait until gasoline costs more', 'Buy the van with the biggest battery'],
          right: 1,
          why: 'A one-van trial costs little and answers the real questions with his own routes, winters and drivers. A good pitch makes the first step small and the data his.',
        },
      },
      { say: "A good pitch ends on a decision. Say what to do first, what to measure, and what result would make you recommend the rest of the fleet." },
      { pause: 'Any questions so far? Range, charging and cost fit together in one story, so ask where the chain of reasoning breaks for you.' },
      {
        solve: {
          title: 'Savings per van',
          prompt: 'A gasoline van costs $13.00 a day in fuel. The electric version uses 30.8 kWh a day at $0.12 per kWh. Over 300 days, how much does one van save a year, in dollars?',
          answer: 2791,
          unit: 'dollars',
          tolerance: 5,
          hints: [
            'Electric cost a day = 30.8 × 0.12 = $3.70.',
            'Saving a day = 13.00 − 3.70. Multiply by 300.',
          ],
          solution: 'Electric: 30.8 × $0.12 = $3.696 a day. Saving: 13.00 − 3.696 = $9.304 a day. Over 300 days: 9.304 × 300 = $2,791.',
          after: 'About twenty-eight hundred a year. Divide the extra purchase price by this for the payback.',
        },
      },
      {
        code: {
          title: 'Write the recommendation to Marcus',
          kind: 'write',
          prompt: 'Write to Marcus in 70 to 150 words. Say whether a van fits the route in winter, give the payback in years, name the charger plan, and recommend a small first step.',
          starter: 'Marcus, go electric.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Mentions winter', uses: 'winter', flags: 'i' },
            { name: 'Gives the payback in years', uses: 'payback|years', flags: 'i' },
            { name: 'Names the charging plan', uses: 'charg', flags: 'i' },
            { name: 'Recommends a pilot or trial of one van', uses: 'pilot|trial|one van|first van', flags: 'i' },
          ],
          hints: [
            'Open with the fit: even on a winter day the van uses 38.5 kWh of its 72 kWh, so range is fine.',
            'Then payback (about 5 years), staggered charging to hold the peak at 23 kW, and a one-van pilot.',
          ],
          solution: 'Marcus, an electric van fits your 110 km route even in winter: it needs about 38.5 kWh from a 72 kWh battery. Each van saves roughly $2,800 a year in fuel, so a $15,000 price premium pays back in about 5 years, before incentives and maintenance, which I have not counted. I suggest charging the vans in two groups overnight to keep the peak near 23 kW. My recommendation is a pilot: run one van for a winter month, log every kWh, and decide on the other five from your own numbers.',
          review: 'Look for a worst-day check with numbers, an honest payback with what is missing, the staggered charging, and a small first step. No invented figures beyond those in the lesson.',
          after: 'That is a pitch an owner can say yes to, because the first step is small and the numbers are his own.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the three questions to answer before recommending an electric van for any route.',
          example: 'Does it have range on the worst winter day? Can it charge in the time it is parked without a big peak? Does the cost add up with the assumptions stated?',
        },
      },
    ],
    recap: [
      'Size for the worst day: winter consumption, not the average. Winter range = usable kWh ÷ winter kWh per km.',
      'Charging power sets time, but stagger the chargers to cut the demand charge; the same energy at a lower peak costs less.',
      'Payback = extra price ÷ yearly saving, and the answer depends on assumptions you state: rates, maintenance, incentives.',
      'Recommend a small first step, such as a one-van pilot, so the decision rests on the owner’s own data.',
    ],
    words: [
      { term: 'depot charging', means: 'charging a fleet where it is parked overnight' },
      { term: 'demand charge', means: 'a fee based on a customer’s highest peak in power, not on the energy used' },
      { term: 'payback period', means: 'the extra cost divided by the yearly saving' },
      { term: 'pilot', means: 'a small trial run before committing to the whole plan' },
      { term: 'smart charging', means: 'software that schedules when each charger runs' },
    ],
    homework: {
      deed: 'Model an electric vehicle for a real local route and write a pitch',
      how: '1. Pick a route you know: a school bus loop, a delivery route, a paper route or a family errand loop. Use a map app to get the daily distance.\n2. Choose an EV and use its kWh per 100 miles from fueleconomy.gov; add 25% for winter.\n3. Calculate the winter energy and range margin, the charging hours at 7.7 kW and the yearly fuel saving with prices you look up.\n4. Write a 100-word pitch with a payback and a small first step.\n5. Save the numbers and the pitch.',
      link: 'https://www.fueleconomy.gov/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'auto303-12',
    title: 'On the job: the service bay, high voltage and recalls',
    minutes: 14,
    goals: [
      'Say what to test first when an EV shows a high-voltage warning',
      'Describe the safe order of work around high-voltage parts',
      'Write a repair note and check a car for recalls',
    ],
    steps: [
      {
        say: "Ms. Ortiz brings in an EV. The dash says to service the high-voltage system and shows reduced power. You are the service advisor.",
        board: {
          title: 'On the Job: The Service Bay',
          lines: [
            'A customer’s EV shows a high-voltage warning',
            'Tools: a scan tool, a multimeter, the service manual',
            'Rules: high-voltage safety and written records',
            'The result: a repair-order note and a clear call',
          ],
        },
      },
      { say: "An EV has two batteries. The big pack runs the motor. A small 12 volt battery runs the computers, lights and the relays that join the pack." },
      { say: "That small battery causes many odd faults. If it is weak, controllers can lose power for a moment and set codes. So technicians test it first." },
      {
        say: "A resting reading tells a lot. The voltage of a healthy lead-acid battery falls as it discharges, and a low one can set many unrelated codes.",
        board: {
          title: 'A 12 V battery at rest (lead-acid)',
          lines: [
            '12.6 V: about full',
            '12.2 V: about half charged',
            '11.8 V or less: nearly flat',
            'A weak 12 V battery can set many unrelated codes',
            'Some cars use lithium 12 V: check the manual',
          ],
        },
      },
      {
        check: {
          ask: 'The 12 V battery reads 11.5 V at rest, and the dash shows a high-voltage warning. What should you suspect first?',
          replies: ['A failed motor magnet', 'A low 12 V battery upsetting the controllers', 'A pack with no energy left', 'A broken tire sensor'],
          right: 1,
          why: 'A nearly flat 12 V battery can leave controllers without proper power and set many codes. It is cheap to test, so you test it before looking for expensive causes.',
        },
      },
      { say: "Next, the scan tool. It plugs into the diagnostic port and reads stored codes, each with a short description and freeze-frame data saved when it set." },
      { say: "A code points to a circuit, not always a part. A good technician confirms the cause with a test before replacing anything, and records the test." },
      {
        check: {
          ask: 'A scan tool shows a code that names a sensor circuit. What is the right next step?',
          replies: ['Replace the sensor at once', 'Clear the code and see if it returns', 'Test the circuit to confirm the cause, then repair', 'Tell the customer it is fine'],
          right: 2,
          why: 'A code is a clue. Testing the wiring, connector and sensor finds the real cause. Replacing parts blindly wastes money, and clearing the code hides the problem.',
        },
      },
      { say: "Now the part that can hurt people. The pack and its orange cables carry hundreds of volts. Only trained technicians work on them." },
      {
        say: "The procedure follows an order, and the order is the safety. Skipping a step, or doing them out of order, is how people are injured.",
        board: {
          title: 'High-voltage safety order',
          lines: [
            '1. Wear inspected insulated gloves, rated 1,000 V (Class 0)',
            '2. Switch the car off and remove the service disconnect',
            '3. Wait the time the manual gives for the system to discharge',
            '4. Verify zero volts with a rated meter before touching',
            '5. Keep the disconnect with you and tag the car',
          ],
        },
      },
      {
        lab: {
          title: 'A service-bay walk-through',
          at: 0,
          intro: "Come to the demonstration table. A car’s battery module and a scan tool are set out as they would be in a service bay.",
          steps: [
            { do: 'Plug the scan tool into the diagnostic port', see: 'It lists one stored code with a short text, and the freeze-frame data: speed, 12 V reading and pack temperature when the fault set.' },
            {
              do: 'Measure the 12 V battery at rest: 11.5 V',
              ask: 'What does that tell you?',
              replies: ['It is nearly flat, which can cause odd faults', 'It is normal for a healthy battery', 'The high-voltage pack is empty'],
              right: 0,
              why: 'A healthy lead-acid battery rests near 12.6 V. At 11.5 V it is close to empty, and a flat 12 V battery can upset the controllers while the pack is fine.',
            },
            {
              do: 'Ask the technician how to start work on an orange part',
              ask: 'Which sequence is right?',
              replies: ['Gloves, disconnect, wait, verify zero volts, then work', 'Remove the gloves for dexterity, then cut the cable', 'Wait a minute, then touch the part to check it'],
              right: 0,
              why: 'Protection first, then isolation, then waiting, then proving it is safe with a meter. You never trust that a part is dead without measuring it.',
            },
            { do: 'Look the car up by its VIN on the recall site', see: 'The site lists one open recall on a software update, with the remedy. A recall repair is free to the owner, and the dealer must do it.' },
          ],
          record: 'In your own words: why does a technician measure zero volts instead of assuming a part is dead?',
          after: 'Test before touch is the rule that keeps technicians alive.',
        },
      },
      { say: "The advisor’s job is the record: what the customer said, what was found, what was done. Many shops use three words: concern, cause, correction." },
      { say: "Check recalls on every visit. In the U.S., NHTSA’s lookup is free: enter the VIN for open safety recalls. Recall repairs are free to owners." },
      {
        say: "Here is the shape of a good repair note. It tells the next person the whole story without making them ask anyone.",
        board: {
          title: 'A repair order',
          lines: [
            'Concern: what the customer reports',
            'Cause: what testing found, and how',
            'Correction: what was done, and the road test',
            'Recalls checked by VIN: yes or no',
            'Anything left to do, and why',
          ],
        },
      },
      { say: "Driver-assist cameras need recalibrating after a windshield replacement or an alignment. Skip it and lane keeping can aim the wrong way." },
      {
        check: {
          ask: 'A customer’s windshield is replaced, and the car has a lane-keeping camera behind the glass. What must happen afterward?',
          replies: ['Nothing, glass does not matter', 'The camera is recalibrated to the maker’s procedure', 'The camera is turned off for good', 'The tires are replaced'],
          right: 1,
          why: 'The camera’s view depends on its exact position and angle. A new windshield can move it slightly, so the maker calls for a recalibration, and the shop records it.',
        },
      },
      { pause: 'Any questions so far? The test order, the safety order and the record are one habit, so ask about whichever step feels unclear.' },
      {
        solve: {
          title: 'A parked car’s 12 V battery',
          prompt: 'A 45 Ah 12 V battery is full. A parked car draws 0.1 A all day for its clocks and alarm. How many days until half the battery is used up?',
          answer: 9.4,
          unit: 'days',
          tolerance: 0.2,
          hints: [
            'Half of 45 Ah is 22.5 Ah. The draw per day is 0.1 A × 24 h.',
            'That is 2.4 Ah a day. Divide 22.5 by 2.4.',
          ],
          solution: 'Half the battery is 22.5 Ah. The daily draw is 0.1 × 24 = 2.4 Ah. Days = 22.5 ÷ 2.4 = 9.4 days.',
          after: 'About nine days. That is why a car left parked for weeks can come back with a flat 12 V battery and strange warnings.',
        },
      },
      {
        code: {
          title: 'Write the repair-order note',
          kind: 'write',
          prompt: 'Write the note for Ms. Ortiz’s car in 40 to 110 words. Use the three headings Concern, Cause and Correction, and say that recalls were checked.',
          starter: 'Fixed it.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Has a Concern heading', uses: 'Concern', flags: 'i' },
            { name: 'Has a Cause heading', uses: 'Cause', flags: 'i' },
            { name: 'Has a Correction heading', uses: 'Correction', flags: 'i' },
            { name: 'Says recalls were checked', uses: 'recall', flags: 'i' },
          ],
          hints: [
            'Concern: what Ms. Ortiz reported: the high-voltage warning and reduced power.',
            'Cause: the 12 V battery at 11.5 V and no pack fault stored. Correction: what was done, plus a road test and the recall check by VIN.',
          ],
          solution: 'Concern: Customer reports a service high-voltage warning and reduced power. Cause: The 12 V battery tested at 11.5 V at rest, enough to upset the controllers. No high-voltage isolation fault was stored. Correction: Replaced the 12 V battery, cleared the code and road tested 10 miles with no warning. Checked the VIN for recalls: one open software recall, scheduled with the customer.',
          review: 'Look for the three headings, a cause that names the test and the reading, a correction that says what was done and verified, and the recall check recorded.',
          after: 'That is a note the next technician can trust: what, why and what was done.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the order of work you would follow before touching any high-voltage part.',
          example: 'Gloves on and inspected, car off, service disconnect removed and kept with me, wait the time the manual gives, measure zero volts with a rated meter, then begin.',
        },
      },
    ],
    recap: [
      'Test the 12 V battery first: it powers the controllers, and a weak one causes many odd faults. 12.6 V is full for lead-acid.',
      'A scan tool code is a clue, not a verdict: confirm the cause by testing before replacing parts, and record the test.',
      'High-voltage work follows an order: insulated gloves, disconnect, wait, verify zero volts, then work. Only trained technicians do it.',
      'Write the repair order as concern, cause and correction, check recalls by VIN (free to owners), and recalibrate cameras after glass work.',
    ],
    words: [
      { term: 'diagnostic trouble code', means: 'a stored code that points a technician to a faulty circuit' },
      { term: 'service disconnect', means: 'the plug or switch that isolates the high-voltage pack' },
      { term: 'freeze-frame data', means: 'readings saved at the moment a fault was set' },
      { term: 'recall', means: 'a maker’s fix for a safety defect, free to the owner' },
      { term: 'VIN', means: 'the vehicle identification number that names one car' },
      { term: 'calibration', means: 'setting a sensor’s position and angle exactly after repair' },
    ],
    homework: {
      deed: 'Check a car’s recalls by VIN and read its manual’s warning and emergency pages',
      how: '1. Find the VIN of a car you or a family member owns (at the base of the windshield or on the door jamb).\n2. Enter it on the NHTSA recall lookup and save a screenshot of the result.\n3. Find that car’s owner’s manual online and read its pages on warning lights, jump-starting and the emergency response guide.\n4. Write a repair-order note for an imaginary warning-light visit, with concern, cause and correction.\n5. Do no work on any car’s high-voltage system. Only trained technicians do that.',
      link: 'https://www.nhtsa.gov/recalls',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'auto303-13',
    title: 'Your project: plan an EV decision file',
    minutes: 13,
    goals: [
      'Turn a vague wish into a question, a decision rule and a list of inputs',
      'Find your own design day from a week of logged miles',
      'Write a one-page project brief you can finish in four sittings',
    ],
    steps: [
      {
        say: "For the last unit you do one real project, start to finish: an EV decision file for your own household. It is yours to keep, show and put on a résumé.",
        board: {
          title: 'Your Project: The EV Decision File',
          lines: [
            'The question: could an EV replace one of our cars?',
            'The product: a spreadsheet and a two-page memo',
            'Four sittings: plan, build, check, finish',
            'It costs nothing but time. You buy nothing.',
          ],
        },
      },
      { say: "Projects start with a question and a decision rule, not a spreadsheet. Ours: could an EV replace a car of ours without stranding us or costing more?" },
      {
        say: "A good brief fits on one page. It says what you are asking, what you must measure, what you will produce, and what result means yes.",
        board: {
          title: 'A good project brief',
          lines: [
            'Question: one sentence',
            'Inputs: what you must measure or look up',
            'Output: the numbers and a recommendation',
            'Decision rule: what result means yes',
            'Done means: what you will hand over',
          ],
        },
      },
      { say: "Write the decision rule before you collect any data. Otherwise you will quietly pick the rule that agrees with what you already wanted." },
      { say: "For example: yes if the car covers my longest regular winter day with 20 percent to spare, can charge where it parks, and repays its price in time." },
      {
        say: "Now the inputs. You will gather these over the next sittings. Most come from your own life, and the rest from public pages.",
        board: {
          title: 'The inputs to gather',
          lines: [
            'Miles driven each day for seven days',
            'Your longest regular trip, and your longest rare one',
            'Where the car parks overnight: can it plug in?',
            'Current car: miles per gallon, and the local fuel price',
            'Candidate EV: kWh per 100 miles, battery, price',
          ],
        },
      },
      { say: "Measure first. A week of your own logged miles beats any guess, and two weeks is better. Note anything odd, such as a trip you rarely make." },
      {
        check: {
          ask: 'Your week of miles is 30, 28, 35, 95, 30, 25, 40. The 95 is a trip you make every week. Which number do you check the EV’s winter range against first?',
          replies: ['The average, 40.4', 'The shortest day, 25', 'The longest regular day, 95', 'The total, 283'],
          right: 2,
          why: 'The car must cope with its hardest regular day, not the average one. The average, 40.4, would pass a car that cannot make the 95-mile day you drive every week.',
        },
      },
      { say: "Rare trips, like a 400-mile holiday drive, are a different question. Plan them with a fast-charging stop or a rental, but do not size around them." },
      { say: "Write your assumptions down too: the winter penalty, electricity price, fuel price, how long you keep the car. Each gets its own labeled cell later." },
      { say: "Time-box it. Four sittings of 15 to 45 minutes each is enough. A finished plain project beats an unfinished perfect one." },
      {
        say: "Here is the plan for all four sittings. Each lesson’s homework is one of them, done in real life.",
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: brief, rule, data to gather, assumptions',
            '14 Build: log your miles and make the spreadsheet',
            '15 Check: test the numbers, vary the assumptions',
            '16 Finish: the memo, the chart, and showing it',
            'Each homework is that sitting’s work',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a decision rule written before collecting data?',
          replies: ['Yes if it covers my longest winter day with 20% to spare and repays its price in time', 'I will decide when I see the numbers', 'Yes, because EVs are the future', 'Whatever my friend picked'],
          right: 0,
          why: 'A rule names what you will measure and what result means yes, so the data cannot be bent to fit a wish. The others decide first and reason later.',
        },
      },
      { say: "A word on privacy. A driving log shows where you go. Keep it private, and share only the summary, never a map of your home and routes." },
      {
        check: {
          ask: 'Which is the best definition of done for this project?',
          replies: ['A two-page memo and a spreadsheet someone else could follow', 'The longest spreadsheet possible', 'Buying the car', 'Reading ten reviews'],
          right: 0,
          why: 'Done is something you can hand over: a short memo with the answer, and a file another person can check. Length and buying are not the measure.',
        },
      },
      { pause: 'Any questions so far? The question, the rule and the inputs are the foundation, so ask now rather than after you have built on them.' },
      {
        solve: {
          title: 'The winter design day',
          prompt: 'Your longest regular day is 95 miles. The EV uses 0.30 kWh per mile, and you add 25 percent for winter. How much energy does that day need, in kWh?',
          answer: 35.6,
          unit: 'kWh',
          tolerance: 0.3,
          hints: [
            'Energy on a normal day: 95 × 0.30 = 28.5 kWh.',
            'Add 25 percent: multiply by 1.25.',
          ],
          solution: '95 × 0.30 = 28.5 kWh. Winter: 28.5 × 1.25 = 35.6 kWh. A battery with 64 kWh usable would use just over half of it.',
          after: 'That is your design day, the number the range rule will be tested against.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write your brief in 60 to 140 words: the question, how you will gather miles, the winter allowance, your decision rule, and what done means.',
          starter: 'I want to look at EVs.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'States the question', uses: 'question|whether', flags: 'i' },
            { name: 'Mentions miles', uses: 'miles', flags: 'i' },
            { name: 'Allows for winter', uses: 'winter', flags: 'i' },
            { name: 'Gives a decision rule', uses: 'rule|yes if', flags: 'i' },
            { name: 'Says what done means', uses: 'done|memo|spreadsheet', flags: 'i' },
          ],
          hints: [
            'Start with the question: whether an electric car could replace one of our cars.',
            'Then how you will log miles, the winter allowance, a rule that starts “yes if …”, and what you will hand over.',
          ],
          solution: 'My question is whether an electric car could replace our second car without stranding us or costing more. I will log our miles for seven days, find the longest regular day and add 25 percent for winter. My rule: yes if the battery covers that day with at least 20 percent to spare, the car can charge where it parks, and the fuel savings repay the extra price within eight years. I will look up the electricity price, our fuel price and one real EV. Done means a spreadsheet and a two-page memo.',
          review: 'Look for one clear question, a measured input, a winter allowance, a decision rule written before data and a concrete hand-over. No claim of an answer yet.',
          after: 'That is your plan. Keep it: in three lessons you will check your work against it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you write the decision rule before you gather the data?',
          example: 'Because once I see numbers I might choose a rule that gives the answer I wanted. Writing it first keeps me honest, and lets someone else check my reasoning.',
        },
      },
    ],
    recap: [
      'A project begins with one question, a decision rule written before any data, a list of inputs, and a definition of done.',
      'Size the car for your longest regular day in winter, not the average, and treat rare trips as a separate question.',
      'Write your assumptions down: winter penalty, electricity and fuel prices, how long you keep the car. Keep the log private.',
      'Time-box the work: four sittings, plan, build, check, finish, with the homework as each sitting.',
    ],
    words: [
      { term: 'decision rule', means: 'the result that will mean yes, written before the data is gathered' },
      { term: 'design day', means: 'the hardest regular day a vehicle must handle' },
      { term: 'assumption', means: 'a number or condition you choose and state, not measure' },
      { term: 'definition of done', means: 'what you will hand over to call the project finished' },
      { term: 'time-box', means: 'to limit a task to a fixed amount of time' },
    ],
    homework: {
      deed: 'Write your EV project brief and start a seven-day mileage log',
      how: '1. Write a one-page brief: your question, your decision rule, the inputs you need, your assumptions and what done means.\n2. Start a seven-day log: each evening, write down the day’s miles from the odometer or a map app. Keep it private.\n3. Note your longest regular trip and your longest rare one.\n4. Look up one real EV on fueleconomy.gov and write its kWh per 100 miles, battery size and price, with the date.\n5. Save the brief and the log in one folder.',
      link: 'https://www.fueleconomy.gov/',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'auto303-14',
    title: 'Your project: build the spreadsheet model',
    minutes: 14,
    goals: [
      'Lay out a spreadsheet with separate inputs, calculations and summary',
      'Compute energy, running cost, winter margin, charge time and payback',
      'Keep every number live so changing an input changes every answer',
    ],
    steps: [
      {
        say: "Today you build the model. The aim is a spreadsheet you can change: type a new price or mileage, and every answer follows.",
        board: {
          title: 'Building the Model',
          lines: [
            'Inputs on one sheet, one labeled cell each',
            'Calculations that only point at the inputs',
            'A summary of the numbers the memo will quote',
            'Units written beside every number',
          ],
        },
      },
      { say: "Start with your mileage log: seven days of miles from the odometer or a map app. Do it before the next lesson, so the model has real data." },
      {
        say: "Use three sheets. Each has one job, and anyone opening the file can see which cells they may change.",
        board: {
          title: 'Spreadsheet layout',
          lines: [
            'Sheet 1, Inputs: one labeled cell per assumption, with units',
            'Sheet 2, Calc: formulas only, pointing at the inputs',
            'Sheet 3, Summary: the five numbers the memo will quote',
            'Color the input cells; leave formulas plain',
            'Never type a number into a formula: point to a cell',
          ],
        },
      },
      { say: "Color the input cells, say pale yellow, and leave the formulas plain. A stranger can then see at a glance what is a choice and what is a result." },
      { say: "The golden rule: never type a number inside a formula. Point to the cell that holds it. When the price changes, you change it once." },
      {
        say: "Here is a worked example with a sample household. Your own numbers will differ. Work from yearly miles to energy to cost.",
        board: {
          title: 'Worked: energy and cost',
          lines: [
            'Yearly miles: 320 × 52 = 16,640',
            'EV energy: 16,640 × 0.30 kWh/mi = 4,992 kWh',
            'EV cost: 4,992 × $0.15 = $749 a year',
            'Gas: 16,640 ÷ 28 mpg × $3.60 = $2,139 a year',
            'Saving: about $1,391 a year',
          ],
        },
      },
      { say: "Check each line as you write it. U.S. cars typically drive roughly 10,000 to 15,000 miles a year, and EV energy comes out in the thousands of kWh." },
      {
        check: {
          ask: 'Which of these belongs on the Inputs sheet, not the Calc sheet?',
          replies: ['Yearly EV energy in kWh', 'The price of electricity per kWh', 'The yearly saving', 'The payback in years'],
          right: 1,
          why: 'A price is a choice you can change, so it is an input in a labeled cell. Energy, saving and payback are results that formulas compute from the inputs.',
        },
      },
      {
        say: "Now the tests from your decision rule. Each is a single formula: the winter margin, the charge time and the payback.",
        board: {
          title: 'Worked: the decision tests',
          lines: [
            'Winter design day: 95 × 0.30 × 1.25 = 35.6 kWh',
            'Battery 64 kWh usable: 56% used, a 44% margin: pass',
            'Average day 13.7 kWh on Level 1: 13.7 ÷ 1.4 = 9.8 h',
            'Payback on an $8,000 premium: 8,000 ÷ 1,391 = 5.8 years',
            'Range and charging pass; payback misses a 5-year rule',
          ],
        },
      },
      { say: "Notice the verdict is mixed. A model that can answer no, or not yet, is a model you can trust. One that always says yes is a sales brochure." },
      {
        check: {
          ask: 'Premium $8,000 and a saving of $1,391 a year. About how many years to pay back?',
          replies: ['1.7 years', '5.8 years', '11.6 years', '8.0 years'],
          right: 1,
          why: 'Payback = premium ÷ yearly saving = 8,000 ÷ 1,391 = 5.75, about 5.8 years. Dividing the other way gives 0.17, and doubling the answer has no basis.',
        },
      },
      { say: "Save copies as you go, with dates in the name, like ev-model-v1. If you break something, you can go back." },
      {
        lab: {
          title: 'The model as a test rig',
          at: 0,
          intro: "Come to the demonstration table. The sample model is open on the display. Let’s see how a well-built one behaves when we change it.",
          steps: [
            { do: 'Read the Summary sheet', see: 'Yearly EV energy 4,992 kWh, EV cost $749, gas cost $2,139, saving $1,391, payback 5.8 years. Every number traces to an input.' },
            {
              do: 'Change the electricity price to $0.30',
              ask: 'What does the yearly saving become? (Gas costs $2,139.)',
              replies: ['$642', '$1,391', '$0'],
              right: 0,
              why: 'EV cost = 4,992 × $0.30 = $1,498. Saving = 2,139 − 1,498 = $641, about $642 with rounding. The model recalculated everything from one change.',
            },
            { do: 'Type 749 over the EV cost formula, then change price', see: 'The EV cost no longer moves. A number typed over a formula looks right and silently breaks the model. Press undo and keep the formula live.' },
            {
              do: 'Check the units column beside the winter factor',
              ask: 'The cell says 1.25 with no unit. What should it say?',
              replies: ['Nothing, 1.25 is obvious', 'A multiplier: 25% extra energy in winter', 'Dollars'],
              right: 1,
              why: 'Every input should say what it is and what unit it is in. A bare 1.25 could be a price, a ratio or a percent, and the next reader should not have to guess.',
            },
          ],
          record: 'In your own words: why should every number in a model sit in one labeled cell?',
          after: 'A model is only as good as your ability to see inside it. Labels and live formulas are how you can.',
        },
      },
      { say: "The EV’s figures come from its spec page: kWh per 100 miles, usable battery, price. Write the source and date beside each, because prices change." },
      { say: "Keep the model small. One screen of inputs, one of calculations and one summary is a project. A hundred tabs is a mess." },
      {
        check: {
          ask: 'A classmate typed 4,992 straight into the EV cost formula. What is wrong with that?',
          replies: ['It is the wrong number', 'It will not update when the inputs change', 'Formulas cannot hold numbers', 'Nothing, it saves time'],
          right: 1,
          why: 'A number typed into a formula is frozen. Change the miles or the price and the answer stays the same, which hides errors. Point to the input cell instead.',
        },
      },
      { pause: 'Any questions so far? Layout, formulas and the tests all come from one plan, so ask about any step you are not sure how to build.' },
      {
        solve: {
          title: 'Yearly electricity cost',
          prompt: 'A household drives 12,000 miles a year. The EV uses 0.32 kWh per mile, and electricity costs $0.14 per kWh. What does a year of charging cost, in dollars?',
          answer: 537.6,
          unit: 'dollars',
          tolerance: 1,
          hints: [
            'Yearly energy = 12,000 × 0.32 kWh.',
            'That is 3,840 kWh. Multiply by $0.14.',
          ],
          solution: 'Energy = 12,000 × 0.32 = 3,840 kWh. Cost = 3,840 × $0.14 = $537.60.',
          after: 'About fifty dollars a month. That is one row of your Calc sheet.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the inputs on your own Inputs sheet, each with its unit and where the number came from.',
          example: 'Yearly miles (miles; my log × 52). EV kWh per mile (kWh/mi; fueleconomy.gov, today’s date). Electricity price ($/kWh; my utility bill). Fuel price ($/gal; local average).',
        },
      },
    ],
    recap: [
      'Use three sheets: Inputs (labeled, with units), Calc (formulas only) and Summary (the numbers the memo quotes).',
      'Never type a number into a formula. Point to its cell so every answer follows when an input changes.',
      'Your decision rule becomes formulas: winter design-day energy against usable battery, charge time on Level 1, payback = premium ÷ yearly saving.',
      'A good model can say no. Write the source and date beside every looked-up number, and save dated copies as you go.',
    ],
    words: [
      { term: 'input cell', means: 'a cell holding a number you choose or look up, never a formula' },
      { term: 'live formula', means: 'a formula that points to cells, so it updates when they change' },
      { term: 'hard-coded number', means: 'a number typed into a formula, which will not update' },
      { term: 'payback', means: 'the extra price divided by the yearly saving' },
      { term: 'source and date', means: 'where a looked-up number came from, and when you read it' },
    ],
    homework: {
      deed: 'Build your EV decision spreadsheet with your own mileage and one real EV',
      how: '1. Finish your seven-day mileage log and work out yearly miles and your longest regular day.\n2. Open a spreadsheet with three sheets: Inputs, Calc and Summary.\n3. On Inputs put every assumption in its own labeled cell with units and a source: miles, EV kWh per mile, electricity price, fuel price, mpg, winter factor, EV premium.\n4. On Calc write formulas that point at Inputs: yearly energy and cost, gas cost, saving, winter design-day energy, margin, Level 1 charge time and payback.\n5. Put the five key numbers on Summary and save a dated copy.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'auto303-15',
    title: 'Your project: test, stress and improve it',
    minutes: 14,
    goals: [
      'Test a model with hand cases, extremes and an outside check',
      'Change one input at a time and find the breakeven price',
      'Get a review and keep a change log of what you fixed',
    ],
    steps: [
      {
        say: "A model you have not tested is a guess in a nice layout. Today you try to break yours, then learn which assumptions matter most.",
        board: {
          title: 'Testing the Model',
          lines: [
            'Test it with cases you can work by hand',
            'Test the extremes: zero, doubled, absurd',
            'Change one input at a time and watch the answer',
            'Find the breakeven: where the answer flips',
          ],
        },
      },
      { say: "First, hand cases. Choose inputs that make the arithmetic easy, such as 10,000 miles at 0.30 kWh a mile, and check the sheet against your own head." },
      { say: "Second, extremes. Zero miles should cost nothing. A doubled price should double a cost. A result that moves the wrong way points to a broken formula." },
      {
        say: "Here is the checklist, with one outside check. The fuel economy site shows an annual fuel cost for each car, and yours should be in the same area.",
        board: {
          title: 'Sanity tests',
          lines: [
            '10,000 mi × 0.30 kWh/mi = 3,000 kWh by hand',
            'Zero miles: every cost should be zero',
            'Double the price: the cost doubles, the saving falls',
            'Compare with the annual fuel cost on fueleconomy.gov',
            'A $14,000 yearly saving? Look for a mistake',
          ],
        },
      },
      { say: "Write every test down, including the ones that pass. A passed test is evidence, and you will want it when someone asks why to trust the numbers." },
      {
        check: {
          ask: 'Your sheet says the EV saves $14,000 a year on 16,000 miles. What do you do first?',
          replies: ['Put it in the memo, it is great news', 'Round it down and use it', 'Hunt for a unit or formula mistake', 'Ask a dealer to confirm it'],
          right: 2,
          why: 'Running costs for a car are a few thousand dollars a year, so $14,000 cannot be a saving. An absurd result nearly always means a wrong unit, a typed-over number or a broken formula.',
        },
      },
      { say: "Now sensitivity. Change one input at a time, low and high, and record the answer. It shows which assumption your conclusion really rests on." },
      {
        say: "Here is the sample household, moving fuel and electricity prices. Notice how much the payback swings with a price you do not control.",
        board: {
          title: 'Sensitivity: the payback',
          lines: [
            'Fuel $3.00: saves $1,034 a year, payback 7.7 years',
            'Fuel $3.60 (base): saves $1,391, payback 5.8 years',
            'Fuel $4.50: saves $1,926, payback 4.2 years',
            'Electricity $0.30 (base fuel): saves $642, payback 12.5 years',
            'The answer depends most on prices: say so in the memo',
          ],
        },
      },
      { say: "The breakeven asks what price would flip the answer. It turns a vague worry into one number the reader can judge for themselves." },
      {
        say: "Find the electricity price at which the EV costs the same to run as the gasoline car. Everything below it favors the EV.",
        board: {
          title: 'Worked: breakeven electricity price',
          lines: [
            'Gas cost per mile: $3.60 ÷ 28 = $0.129',
            'EV energy per mile: 0.30 kWh',
            'Breakeven: 0.129 ÷ 0.30 = $0.43 per kWh',
            'Below $0.43, the EV is cheaper to run',
            'Your electricity at $0.15 is far below it',
          ],
        },
      },
      {
        check: {
          ask: 'A gas car gets 28 mpg with fuel at $4.20. An EV uses 0.30 kWh per mile. At what electricity price do their running costs match?',
          replies: ['$0.15 per kWh', '$0.28 per kWh', '$0.50 per kWh', '$1.26 per kWh'],
          right: 2,
          why: 'Gas costs 4.20 ÷ 28 = $0.15 a mile. The EV costs 0.30 × price a mile, so the price is 0.15 ÷ 0.30 = $0.50. Multiplying 4.20 by 0.30 gives the $1.26 trap.',
        },
      },
      {
        lab: {
          title: 'Stress-testing the model',
          at: 0,
          intro: "Come to the demonstration table. The sample model is open again. This time we push it until something gives.",
          steps: [
            {
              do: 'Set yearly miles to zero',
              ask: 'What should the yearly running costs read?',
              replies: ['Zero', 'A monthly fee', 'Unchanged'],
              right: 0,
              why: 'Fuel and electricity cost both scale with miles, so zero miles means zero cost. If any cost stays, a number is typed into a formula or a fixed charge is hiding.',
            },
            { do: 'Set the electricity price to $0.43', see: 'The yearly saving drops to about zero. You have found the breakeven price: above it, the sample EV costs more to run than the gas car.' },
            {
              do: 'Raise the winter factor from 1.25 to 1.5',
              ask: 'What is the 95-mile design day now, at 0.30 kWh per mile?',
              replies: ['35.6 kWh', '42.8 kWh', '28.5 kWh'],
              right: 1,
              why: '95 × 0.30 = 28.5 kWh, and × 1.5 = 42.8 kWh. A harsher winter allowance raises the energy for the same trip, so the margin shrinks.',
            },
            {
              do: 'Cut the usable battery to 40 kWh',
              ask: 'Does the range rule still pass?',
              replies: ['No: 42.8 kWh needed exceeds the 40 kWh battery', 'Yes, 40 is bigger than 35.6', 'Yes, margins do not matter'],
              right: 0,
              why: 'The design day needs more energy than the battery holds, so the car would not make its hardest day. This is what a stress test is for: it finds where the answer flips.',
            },
          ],
          record: 'In your own words: which input did your own model care about most, and how did you find out?',
          after: 'You now know where your answer is solid and where it is fragile, and that is worth more than the answer.',
        },
      },
      { say: "Then ask someone else to read it. Pick a person who knows nothing about EVs. Where they get lost, a reader of your memo will get lost too." },
      { say: "Fix one thing at a time and rerun your tests. Change three things at once and you will not know which one moved the answer." },
      { say: "Keep a short change log: what you found, what you changed and why. It shows your work was checked, and interviewers like to hear about it." },
      {
        check: {
          ask: 'You change the fuel price from $3.60 to $3.00, but the Summary does not change. What does that suggest?',
          replies: ['Fuel price does not matter', 'A hard-coded number or a broken link in the Summary', 'The spreadsheet is too small', 'The EV is perfect'],
          right: 1,
          why: 'Cost depends on fuel price, so a Summary that does not move has a frozen number or a cell pointing at the wrong place. Changing one input at a time is how you catch it.',
        },
      },
      { pause: 'Any questions so far? Testing, sensitivity and the breakeven are the habits that make a number trustworthy, so ask about whichever is least clear.' },
      {
        solve: {
          title: 'Your own breakeven price',
          prompt: 'A gas car gets 30 mpg and fuel costs $4.20 a gallon. An EV uses 0.28 kWh per mile. What electricity price makes their running costs equal, in dollars per kWh?',
          answer: 0.5,
          unit: 'dollars per kWh',
          tolerance: 0.01,
          hints: [
            'Gas cost per mile = 4.20 ÷ 30 = $0.14.',
            'Set 0.28 × price equal to $0.14 and divide.',
          ],
          solution: 'Gas: 4.20 ÷ 30 = $0.14 a mile. EV: 0.28 × price a mile. Equal when price = 0.14 ÷ 0.28 = $0.50 per kWh.',
          after: 'Fifty cents is far above what most homes pay, which is why running costs usually favor an EV.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would test a spreadsheet model before trusting its answer.',
          look: ['hand', 'extreme', 'zero', 'one input', 'outside', 'review', 'breakeven'],
          model: 'I would check a case by hand, test extremes such as zero miles, change one input at a time to see the answer move correctly, compare with an outside number like the EPA fuel cost, find the breakeven, and ask someone else to review it.',
        },
      },
    ],
    recap: [
      'Test with hand cases, extremes (zero and doubled) and an outside number. An absurd result nearly always means a mistake.',
      'Sensitivity: change one input at a time and record the effect, to see which assumption your conclusion rests on.',
      'The breakeven is the price where the answer flips: gas cost per mile ÷ EV kWh per mile gives the electricity price.',
      'Get a reader who knows nothing about EVs, and keep a change log of what you tested and fixed.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that a result is the right size' },
      { term: 'sensitivity analysis', means: 'changing one input at a time to see how much the answer moves' },
      { term: 'breakeven', means: 'the value of an input at which the answer flips' },
      { term: 'stress test', means: 'pushing a model to extremes to find where it breaks' },
      { term: 'change log', means: 'a short record of what you found and changed, and why' },
    ],
    homework: {
      deed: 'Test your EV model, find its breakeven price and have someone review it',
      how: '1. Run three tests: a hand case, zero miles, and a doubled price. Write each result down.\n2. Compare your gasoline-car cost with the annual fuel cost for that car on fueleconomy.gov.\n3. Make a sensitivity table: change fuel price, electricity price and the winter factor one at a time, low and high, and record the payback.\n4. Work out the breakeven electricity price for your own numbers.\n5. Ask a family member or friend to read your sheet for ten minutes, and keep a change log of what you fixed.',
      link: 'https://www.fueleconomy.gov/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'auto303-16',
    title: 'Your project: the memo, the chart and showing it',
    minutes: 14,
    goals: [
      'Write a two-page memo that gives the answer first',
      'Draw an honest chart and quote numbers you can defend',
      'Describe the project on a résumé and in a one-minute interview story',
    ],
    steps: [
      {
        say: "Today you finish. A project left in a folder helps no one. You turn the model into a two-page memo, then into words for a résumé and an interview.",
        board: {
          title: 'Finishing and Showing',
          lines: [
            'The memo: answer first, three numbers, one chart',
            'The résumé: one bullet with a verb and numbers',
            'The portfolio: the memo and a cleaned spreadsheet',
            'The interview: a one-minute story',
          ],
        },
      },
      { say: "The memo is for a busy reader. Put the answer in the first two lines, then the evidence. Most readers stop after that." },
      {
        say: "Here is the shape of the memo. It is only two pages, and everything in it traces back to a cell in your model.",
        board: {
          title: 'A two-page memo',
          lines: [
            'Line 1: the answer, with the key number',
            'Three numbers: winter margin, charge time, yearly saving',
            'One chart that shows the cost comparison',
            'Assumptions, and what could change the answer',
            'Next step: what you would do or ask',
          ],
        },
      },
      { say: "A chart should be honest. Start the bar axis at zero, label the units, name each bar plainly, and say where the numbers come from." },
      {
        say: "Here is the sample household’s chart, described as you would build it. Two bars, labeled directly, with nothing that changes their size.",
        board: {
          title: 'An honest chart',
          lines: [
            'Bars start at zero',
            'Units on the axis: dollars per year',
            'Direct labels: $2,139 gas, $749 EV',
            'Source and date under the chart',
            'No decoration that changes the size of anything',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the memo?',
          replies: ['This memo describes my project.', 'An EV covers our winter day, costs 65% less to run, and repays in 5.8 years.', 'EVs are the future.', 'I made a spreadsheet with three sheets.'],
          right: 1,
          why: 'The best opening is the answer with its key numbers, so a busy reader gets it in two lines. The others describe the work or state an opinion without evidence.',
        },
      },
      { say: "Work out the numbers you will quote. Gas costs $2,139 a year and the EV $749, so the EV costs about 65 percent less to run. Say that, and the payback." },
      { say: "Be honest even when it is mixed: 65 percent cheaper to run, but an $8,000 premium pays back in 5.8 years, so it depends how long you keep it." },
      {
        check: {
          ask: 'Why should a bar chart of yearly cost start its axis at zero?',
          replies: ['It looks tidier', 'A cut axis makes a small difference look big', 'Spreadsheets require it', 'It makes the bars longer'],
          right: 1,
          why: 'Bar length stands for the quantity, so a cut axis exaggerates differences and misleads the reader. Starting at zero keeps the picture honest, which is what a good analyst owes the reader.',
        },
      },
      { say: "Now the résumé. A good bullet starts with a verb, says what you did, and ends with a result or a number. One line, two at most." },
      {
        say: "Here is the anatomy of a bullet for this project. Every part is something you really did, and nothing is claimed that you did not.",
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb: Built, Modeled, Analyzed',
            'What: a spreadsheet model of an EV against a gasoline car',
            'Scope: range, charging and five-year cost',
            'Result: the finding, with a number',
            'Never claim more than you did',
          ],
        },
      },
      { say: "For a portfolio, share the memo and a copy of the spreadsheet with private details removed. Take out your address, your routes and any real names." },
      { say: "In an interview, tell it in a minute: the situation, your task, what you did and what happened. Use numbers, and name one thing you would change." },
      {
        say: "That four-part shape is the standard way to tell a work story. Here it is, filled in for this project.",
        board: {
          title: 'A one-minute story',
          lines: [
            'Situation: our family was weighing an EV',
            'Task: decide with numbers, not feelings',
            'Action: logged miles, built and tested a model',
            'Result: range and charging pass, payback 5.8 years',
            'Next time: log two weeks, ask the utility about rates',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: ['Worked on EV stuff', 'Responsible for an electric vehicle project', 'Modeled an EV against a gas car, finding 65% lower running cost and a 5.8-year payback', 'Expert in electric cars'],
          right: 2,
          why: 'It begins with a verb, says what was built, and ends with numbers a reader can check. The others are vague or claim more than a single project proves.',
        },
      },
      { say: "What next? Vehicle dynamics and engines in this hall, or the grid and storage class. Technicians can aim for ASE’s hybrid and electric test." },
      { say: "Engineering students can join a team such as Formula SAE, which has an electric class. Hands-on work on a real build teaches more than any reading." },
      { pause: 'Any questions so far? Whether it is the memo, the chart, the résumé line or the story, ask now, and then go and finish it.' },
      {
        solve: {
          title: 'The percentage you will quote',
          prompt: 'Gas costs $2,139 a year to run and the EV $749. About what percent less does the EV cost to run? Round to the nearest whole percent.',
          answer: 65,
          unit: 'percent',
          tolerance: 0.6,
          hints: [
            'The difference is 2,139 − 749 = $1,390.',
            'Divide the difference by the gas cost: 1,390 ÷ 2,139, then multiply by 100.',
          ],
          solution: 'Difference = 2,139 − 749 = $1,390. Percent = 1,390 ÷ 2,139 × 100 = 65 percent.',
          after: 'Sixty-five percent is the kind of number a memo’s first line can carry.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet of 20 to 50 words that starts with a verb, says what you built, and ends with a number from your results.',
          starter: 'I did a school project about cars.',
          tests: [
            { name: 'Between 20 and 50 words', words: [20, 50] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Modeled|Analyzed|Designed|Compared|Created|Calculated|Developed|Evaluated)' },
            { name: 'Mentions a spreadsheet or model', uses: 'spreadsheet|model', flags: 'i' },
            { name: 'Mentions an EV or electric car', uses: 'EV|electric', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'One or two sentences', sentences: [1, 2] },
          ],
          hints: [
            'Start with a verb: Built a spreadsheet model comparing …',
            'Say what it compared and end with the finding as a number, such as 65% lower running cost or a 5.8-year payback.',
          ],
          solution: 'Built a spreadsheet model comparing a household’s gasoline car with an EV, covering winter range, charging time and five-year cost for 16,600 miles a year; found 65% lower running cost and a 5.8-year payback on the price premium.',
          review: 'Look for a verb first, a clear object built, the scope, and a real number from the results. It must claim only what the project did.',
          after: 'That is a line you can put on a résumé today, as long as you have really done the project.',
        },
      },
      {
        explain: {
          ask: 'Explain your project in your own words, as you would in the first minute of an interview.',
          look: ['situation', 'model', 'winter', 'payback', 'tested', 'result', 'number'],
          model: 'Our family was weighing an electric car, so I logged a week of miles and built a spreadsheet model. I tested it, checked winter range and charging time, and found the EV would cost 65 percent less to run but take about six years to repay. Next time I would log two weeks of miles.',
        },
      },
    ],
    recap: [
      'A memo gives the answer first, with its key numbers, then three numbers, one honest chart, the assumptions and a next step.',
      'An honest chart starts at zero, labels its units and source, and does nothing to change the size of a bar.',
      'A résumé bullet starts with a verb, says what you built and ends with a result you can defend. Never claim more than you did.',
      'Tell the project as situation, task, action, result, with numbers, and say what you would do differently. Remove private details before sharing.',
    ],
    words: [
      { term: 'memo', means: 'a short document that gives the answer first, then the evidence' },
      { term: 'portfolio', means: 'a collection of your work to show to others' },
      { term: 'résumé bullet', means: 'one line naming what you did and its result' },
      { term: 'honest chart', means: 'a chart whose axes, units and source do not mislead' },
      { term: 'situation, task, action, result', means: 'the four parts of a work story told in an interview' },
    ],
    homework: {
      deed: 'Finish your EV decision file: memo, chart, résumé bullet and one-minute story',
      how: '1. Write the two-page memo: the answer and the key number in the first two lines, three numbers, assumptions and a next step.\n2. Make one honest bar chart (axis from zero, units, labels, source) of yearly running cost.\n3. Write one résumé bullet with a verb and a number, and a 60-second story: situation, task, action, result.\n4. Remove your address and routes from a copy of the spreadsheet, and save the memo as a PDF.\n5. Show it to one real person and ask what they would change.',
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
  {
    ask: "A pack must hold about 40 kWh at 320 V, using 3.2 V, 4 Ah cells. How should it be laid out?",
    replies: ["100s31p", "100s32p", "320s4p", "100s125p"],
    right: 1,
    why: "320 ÷ 3.2 = 100 in series. 40,000 ÷ 320 = 125 Ah, and 125 ÷ 4 = 31.25, so round up to 32 strings. Rounding down would leave the pack short of its energy target.",
  },
  {
    ask: "A pack’s total resistance is 0.05 Ω and it carries 200 A. About how much heat does it make?",
    replies: ["2 kW", "10 W", "10 kW", "40 kW"],
    right: 0,
    why: "Heat = I² × R = 200² × 0.05 = 40,000 × 0.05 = 2,000 W, or 2 kW. Multiplying current by resistance gives the voltage drop, 10 V, not the heat.",
  },
  {
    ask: "A motor makes 300 N·m through an 8 to 1 reduction at 0.95 efficiency. The tire radius is 0.30 m. What force reaches the road?",
    replies: ["2,280 N", "8,000 N", "760 N", "7,600 N"],
    right: 3,
    why: "Wheel torque = 300 × 8 × 0.95 = 2,280 N·m. Force = torque ÷ radius = 2,280 ÷ 0.30 = 7,600 N. Leaving out efficiency gives 8,000 N, and 2,280 is the torque, not the force.",
  },
  {
    ask: "A depot starts six 7.7 kW chargers at once. If it staggers them in two groups of three, what is the peak?",
    replies: ["46 kW", "23 kW", "7.7 kW", "15 kW"],
    right: 1,
    why: "Three chargers of 7.7 kW draw 23 kW, half of 46 kW. The same energy goes in over a longer time, and a demand charge follows the peak, so the bill falls.",
  },
  {
    ask: "An EV shows a high-voltage warning, and its 12 V battery reads 11.5 V at rest. What is the sensible first step?",
    replies: ["Replace the traction motor", "Replace the high-voltage pack", "Test and charge the 12 V battery, then recheck", "Cut the orange cables to isolate it"],
    right: 2,
    why: "A flat 12 V battery can upset the controllers and set many codes, and it is cheap to test. Orange cables are never cut, and expensive parts are not replaced on a guess.",
  },
  {
    ask: "A 3 kW cabin heater runs while a car drives at 60 km/h. About how many kWh per 100 km does it add?",
    replies: ["1.8", "3.0", "9.0", "5.0"],
    right: 3,
    why: "100 km at 60 km/h takes 1.67 hours, so the heater uses 3 × 1.67 = 5.0 kWh. Slower driving gives the heater more time per kilometer, so it costs more range.",
  },
  {
    ask: "A car travels at 15 m/s on a wet road where the friction coefficient is 0.5. About how far does it need to brake?",
    replies: ["22.9 m", "11.5 m", "45.9 m", "115 m"],
    right: 0,
    why: "d = v² ÷ (2μg) = 225 ÷ (2 × 0.5 × 9.81) = 225 ÷ 9.81 = 22.9 m. Using μ = 1 would give 11.5 m, and the reaction distance is extra.",
  },
  {
    ask: "A cell’s datasheet gives a recommended charge limit of 4.20 V and an absolute maximum of 4.25 V. Where should the charger stop?",
    replies: ["4.25 V, the maximum", "4.20 V, the recommended limit", "4.35 V, to test the margin", "3.0 V, the empty voltage"],
    right: 1,
    why: "You design to the recommended limit. The absolute maximum is where damage begins, so it is a boundary to stay well away from, never a target.",
  },
  {
    ask: "A customer will use a 40 A home charger as a continuous load under the U.S. code. What size breaker does the 125 percent rule call for?",
    replies: ["40 A", "45 A", "50 A", "60 A"],
    right: 2,
    why: "40 × 1.25 = 50 A, a standard breaker size. A 40 A breaker would be loaded to its limit for hours. A licensed electrician must also confirm the wiring and panel.",
  },
  {
    ask: "Your EV model says the car saves $14,000 a year on 15,000 miles. What should you do first?",
    replies: ["Put it in the memo", "Round it down to $10,000", "Ask a dealer to confirm it", "Hunt for a unit or formula error before trusting it"],
    right: 3,
    why: "Running costs for a car are a few thousand dollars a year, so the result is absurd. Such answers almost always come from a wrong unit, a typed-over number or a broken formula.",
  },
];
